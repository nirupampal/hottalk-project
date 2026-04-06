// import crypto from "crypto";
// import dotenv from "dotenv";

// dotenv.config();

// const TWILIO_MESSAGES_BASE_URL = "https://api.twilio.com/2010-04-01";
// const TWILIO_VERIFY_BASE_URL = "https://verify.twilio.com/v2";
// const OTP_EXPIRY_MINUTES = Number(process.env.USER_OTP_EXPIRY_MINUTES || 5);

// const getTwilioConfig = () => {
//   const accountSid = process.env.TWILIO_ACCOUNT_SID;
//   const authToken = process.env.TWILIO_AUTH_TOKEN;
//   const phoneNumber = process.env.TWILIO_PHONE_NUMBER;
//   const verifyServiceSid = process.env.TWILIO_VERIFY_SERVICE_SID;
//   const channel = process.env.TWILIO_VERIFY_CHANNEL || "sms";

//   if (!accountSid || !authToken || (!phoneNumber && !verifyServiceSid)) {
//     throw new Error(
//       "Twilio OTP is not configured. Add TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and TWILIO_PHONE_NUMBER or TWILIO_VERIFY_SERVICE_SID to server/.env."
//     );
//   }

//   return {
//     accountSid,
//     authToken,
//     phoneNumber,
//     verifyServiceSid,
//     channel,
//   };
// };

// const buildTwilioAuthHeader = ({ accountSid, authToken }) =>
//   `Basic ${Buffer.from(`${accountSid}:${authToken}`).toString("base64")}`;

// const buildOtpCode = () =>
//   crypto.randomInt(0, 1_000_000).toString().padStart(6, "0");

// const buildOtpDigest = ({ phone, otp, authToken }) =>
//   crypto
//     .createHmac("sha256", authToken)
//     .update(`${String(phone || "").trim()}:${String(otp || "").trim()}`)
//     .digest("hex");

// const isMatchingOtpDigest = ({ phone, otp, digest, authToken }) => {
//   const nextDigest = buildOtpDigest({ phone, otp, authToken });
//   const digestBuffer = Buffer.from(String(digest || ""), "hex");
//   const nextDigestBuffer = Buffer.from(nextDigest, "hex");

//   if (
//     !digestBuffer.length ||
//     digestBuffer.length !== nextDigestBuffer.length
//   ) {
//     return false;
//   }

//   return crypto.timingSafeEqual(digestBuffer, nextDigestBuffer);
// };

// const callTwilioMessagesApi = async ({ body }) => {
//   const config = getTwilioConfig();
//   const response = await fetch(
//     `${TWILIO_MESSAGES_BASE_URL}/Accounts/${config.accountSid}/Messages.json`,
//     {
//       method: "POST",
//       headers: {
//         Authorization: buildTwilioAuthHeader(config),
//         "Content-Type": "application/x-www-form-urlencoded",
//       },
//       body: new URLSearchParams(body),
//     }
//   );

//   const responseText = await response.text();
//   let payload = {};

//   try {
//     payload = responseText ? JSON.parse(responseText) : {};
//   } catch {
//     payload = responseText ? { message: responseText } : {};
//   }

//   if (!response.ok) {
//     throw new Error(
//       payload.message ||
//         `Twilio Messages request failed with status ${response.status}.`
//     );
//   }

//   return payload;
// };

// const callTwilioVerifyApi = async ({ path, body }) => {
//   const config = getTwilioConfig();
//   const response = await fetch(`${TWILIO_VERIFY_BASE_URL}${path}`, {
//     method: "POST",
//     headers: {
//       Authorization: buildTwilioAuthHeader(config),
//       "Content-Type": "application/x-www-form-urlencoded",
//     },
//     body: new URLSearchParams(body),
//   });

//   const responseText = await response.text();
//   let payload = {};

//   try {
//     payload = responseText ? JSON.parse(responseText) : {};
//   } catch {
//     payload = responseText ? { message: responseText } : {};
//   }

//   if (!response.ok) {
//     throw new Error(
//       payload.message ||
//         `Twilio Verify request failed with status ${response.status}.`
//     );
//   }

//   return payload;
// };

// export const sendOtpToPhone = async ({ phone }) => {
//   const { authToken, phoneNumber, verifyServiceSid, channel } =
//     getTwilioConfig();

//   if (phoneNumber) {
//     const otp = buildOtpCode();
//     const payload = await callTwilioMessagesApi({
//       body: {
//         To: phone,
//         From: phoneNumber,
//         Body: `Your HotTalk OTP is ${otp}. It expires in ${OTP_EXPIRY_MINUTES} minutes.`,
//       },
//     });

//     return {
//       sid: buildOtpDigest({ phone, otp, authToken }),
//       status: payload.status || "queued",
//     };
//   }

//   return callTwilioVerifyApi({
//     path: `/Services/${verifyServiceSid}/Verifications`,
//     body: {
//       To: phone,
//       Channel: channel,
//     },
//   });
// };

// export const verifyOtpCode = async ({ phone, verificationSid, otp }) => {
//   const { authToken, phoneNumber, verifyServiceSid } = getTwilioConfig();

//   if (phoneNumber) {
//     return {
//       status: isMatchingOtpDigest({
//         phone,
//         otp,
//         digest: verificationSid,
//         authToken,
//       })
//         ? "approved"
//         : "pending",
//     };
//   }

//   const body = {
//     Code: otp,
//   };

//   if (verificationSid) {
//     body.VerificationSid = verificationSid;
//   } else {
//     body.To = phone;
//   }

//   return callTwilioVerifyApi({
//     path: `/Services/${verifyServiceSid}/VerificationCheck`,
//     body,
//   });
// };

//user -otp
/**
 * utils/userOtp.js
 * ─────────────────────────────────────────────────────────────────────────────
 * OTP sending & verification.
 *
 * DEV MODE (NODE_ENV !== "production"):
 *   If TWILIO_ACCOUNT_SID starts with "AC" but Twilio rejects (trial account),
 *   falls back to a console-logged mock OTP so you can test locally without
 *   real SMS.
 *
 * PROD MODE:
 *   Uses Twilio Messages API (TWILIO_PHONE_NUMBER) or Verify API
 *   (TWILIO_VERIFY_SERVICE_SID) depending on which is configured.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config();

const TWILIO_MESSAGES_BASE_URL = "https://api.twilio.com/2010-04-01";
const TWILIO_VERIFY_BASE_URL = "https://verify.twilio.com/v2";
const OTP_EXPIRY_MINUTES = Number(process.env.USER_OTP_EXPIRY_MINUTES || 5);
const IS_DEV = process.env.NODE_ENV !== "production";
const TWILIO_VERIFY_TIMEOUT_MS = 8 * 1000; // ← 8s timeout for Twilio API calls to prevent slow lookups

// ── In-memory OTP store for dev/mock mode ─────────────────────────────────────
// key: phone (E.164), value: { otp, expiresAt }
const devOtpStore = new Map();

// ── Helpers ───────────────────────────────────────────────────────────────────
const buildOtpCode = () =>
  crypto.randomInt(0, 1_000_000).toString().padStart(6, "0");

const getTwilioConfig = () => {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const phoneNumber = process.env.TWILIO_PHONE_NUMBER;
  const verifyServiceSid = process.env.TWILIO_VERIFY_SERVICE_SID;
  const channel = process.env.TWILIO_VERIFY_CHANNEL || "sms";
  return { accountSid, authToken, phoneNumber, verifyServiceSid, channel };
};

const isTwilioConfigured = () => {
  const { accountSid, authToken, phoneNumber, verifyServiceSid } =
    getTwilioConfig();
  return !!(accountSid && authToken && (phoneNumber || verifyServiceSid));
};

const buildTwilioAuthHeader = ({ accountSid, authToken }) =>
  `Basic ${Buffer.from(`${accountSid}:${authToken}`).toString("base64")}`;

const buildOtpDigest = ({ phone, otp, authToken }) =>
  crypto
    .createHmac("sha256", authToken)
    .update(`${String(phone || "").trim()}:${String(otp || "").trim()}`)
    .digest("hex");

const isMatchingOtpDigest = ({ phone, otp, digest, authToken }) => {
  const nextDigest = buildOtpDigest({ phone, otp, authToken });
  const digestBuffer = Buffer.from(String(digest || ""), "hex");
  const nextDigestBuffer = Buffer.from(nextDigest, "hex");
  if (!digestBuffer.length || digestBuffer.length !== nextDigestBuffer.length)
    return false;
  return crypto.timingSafeEqual(digestBuffer, nextDigestBuffer);
};

// ── Twilio API callers ─────────────────────────────────────────────────────────
const callTwilioMessagesApi = async ({ body }) => {
  const config = getTwilioConfig();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TWILIO_VERIFY_TIMEOUT_MS);
  try {
    const response = await fetch(
      `${TWILIO_MESSAGES_BASE_URL}/Accounts/${config.accountSid}/Messages.json`,
      {
        method: "POST",
        headers: {
          Authorization: buildTwilioAuthHeader(config),
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams(body),
        signal: controller.signal,
      },
    );

    const responseText = await response.text();
    let payload = {};
    try {
      payload = responseText ? JSON.parse(responseText) : {};
    } catch {
      payload = responseText ? { message: responseText } : {};
    }

    if (!response.ok) {
      throw new Error(
        payload.message ||
          `Twilio Messages API failed with status ${response.status}.`,
      );
    }
    return payload;
  } finally {
    clearTimeout(timeoutId);
  }
};

const callTwilioVerifyApi = async ({ path, body }) => {
  const config = getTwilioConfig();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TWILIO_VERIFY_TIMEOUT_MS);
  try {
    const response = await fetch(`${TWILIO_VERIFY_BASE_URL}${path}`, {
      method: "POST",
      headers: {
        Authorization: buildTwilioAuthHeader(config),
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams(body),
      signal: controller.signal,
    });

    const responseText = await response.text();
    let payload = {};
    try {
      payload = responseText ? JSON.parse(responseText) : {};
    } catch {
      payload = responseText ? { message: responseText } : {};
    }

    if (!response.ok) {
      throw new Error(
        payload.message ||
          `Twilio Verify API failed with status ${response.status}.`,
      );
    }
    return payload;
  } finally {
    clearTimeout(timeoutId);
  }
};

// ── Mock OTP (dev fallback) ───────────────────────────────────────────────────
const sendMockOtp = (phone) => {
  const otp = buildOtpCode();
  const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);
  devOtpStore.set(phone, { otp, expiresAt });

  console.log("\n╔══════════════════════════════════════════╗");
  console.log("║         🔑 DEV MODE — OTP CODE           ║");
  console.log(`║   Phone : ${phone.padEnd(30)} ║`);
  console.log(`║   OTP   : ${otp.padEnd(30)} ║`);
  console.log(`║   Exp   : ${expiresAt.toLocaleTimeString().padEnd(30)} ║`);
  console.log("╚══════════════════════════════════════════╝\n");

  // Return a shape compatible with the real Twilio response
  return {
    sid: `MOCK_${otp}`, // encode otp in sid for verification
    status: "queued",
  };
};

const verifyMockOtp = (phone, otp) => {
  const record = devOtpStore.get(phone);

  if (!record) {
    return { status: "pending" }; // no OTP found
  }

  if (record.expiresAt < new Date()) {
    devOtpStore.delete(phone);
    return { status: "pending" }; // expired
  }

  if (String(record.otp) === String(otp).trim()) {
    devOtpStore.delete(phone); // consume it
    return { status: "approved" };
  }

  return { status: "pending" }; // wrong OTP
};

// ── Public API ────────────────────────────────────────────────────────────────

/**
 * sendOtpToPhone({ phone })
 * Returns { sid, status }
 */
export const sendOtpToPhone = async ({ phone }) => {
  // ── Dev mock mode ──────────────────────────────────────────────────────────
  if (IS_DEV) {
    if (!isTwilioConfigured()) {
      console.warn("[OTP] Twilio not configured — using mock OTP.");
      return sendMockOtp(phone);
    }

    // Try real Twilio but fall back to mock if it fails (e.g. trial restrictions)
    try {
      const { authToken, phoneNumber, verifyServiceSid, channel } =
        getTwilioConfig();

      if (phoneNumber) {
        const otp = buildOtpCode();
        const payload = await callTwilioMessagesApi({
          body: {
            To: phone,
            From: phoneNumber,
            Body: `Your HotTalk OTP is ${otp}. It expires in ${OTP_EXPIRY_MINUTES} minutes.`,
          },
        });
        return {
          sid: buildOtpDigest({ phone, otp, authToken }),
          status: payload.status || "queued",
        };
      }

      return callTwilioVerifyApi({
        path: `/Services/${verifyServiceSid}/Verifications`,
        body: { To: phone, Channel: channel },
      });
    } catch (twilioError) {
      console.warn(
        `[OTP] Twilio failed (${twilioError.message}) — falling back to mock OTP.`,
      );
      return sendMockOtp(phone);
    }
  }

  // ── Production: real Twilio only ───────────────────────────────────────────
  if (!isTwilioConfigured()) {
    throw new Error(
      "Twilio is not configured. Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, " +
        "and TWILIO_PHONE_NUMBER or TWILIO_VERIFY_SERVICE_SID in .env.",
    );
  }

  const { authToken, phoneNumber, verifyServiceSid, channel } =
    getTwilioConfig();

  if (phoneNumber) {
    const otp = buildOtpCode();
    const payload = await callTwilioMessagesApi({
      body: {
        To: phone,
        From: phoneNumber,
        Body: `Your HotTalk OTP is ${otp}. It expires in ${OTP_EXPIRY_MINUTES} minutes.`,
      },
    });
    return {
      sid: buildOtpDigest({ phone, otp, authToken }),
      status: payload.status || "queued",
    };
  }

  return callTwilioVerifyApi({
    path: `/Services/${verifyServiceSid}/Verifications`,
    body: { To: phone, Channel: channel },
  });
};

/**
 * verifyOtpCode({ phone, verificationSid, otp })
 * Returns { status: "approved" | "pending" }
 */
export const verifyOtpCode = async ({ phone, verificationSid, otp }) => {
  // ── Dev mock mode ──────────────────────────────────────────────────────────
  if (IS_DEV) {
    // If the sid starts with MOCK_ the OTP was sent via mock
    if (String(verificationSid || "").startsWith("MOCK_")) {
      return verifyMockOtp(phone, otp);
    }

    // Otherwise try real Twilio, fall back to mock store
    if (!isTwilioConfigured()) {
      return verifyMockOtp(phone, otp);
    }

    try {
      const {
        authToken,
        phoneNumber,
        verifyServiceSid: vsid,
      } = getTwilioConfig();

      if (phoneNumber) {
        return {
          status: isMatchingOtpDigest({
            phone,
            otp,
            digest: verificationSid,
            authToken,
          })
            ? "approved"
            : "pending",
        };
      }

      const body = { Code: otp };
      if (verificationSid) body.VerificationSid = verificationSid;
      else body.To = phone;

      return callTwilioVerifyApi({
        path: `/Services/${vsid}/VerificationCheck`,
        body,
      });
    } catch {
      return verifyMockOtp(phone, otp);
    }
  }

  // ── Production ─────────────────────────────────────────────────────────────
  const { authToken, phoneNumber, verifyServiceSid: vsid } = getTwilioConfig();

  if (phoneNumber) {
    return {
      status: isMatchingOtpDigest({
        phone,
        otp,
        digest: verificationSid,
        authToken,
      })
        ? "approved"
        : "pending",
    };
  }

  const body = { Code: otp };
  if (verificationSid) body.VerificationSid = verificationSid;
  else body.To = phone;

  return callTwilioVerifyApi({
    path: `/Services/${vsid}/VerificationCheck`,
    body,
  });
};
