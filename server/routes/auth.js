// import bcrypt from "bcryptjs";
// import { Router } from "express";
// import jwt from "jsonwebtoken";
// import passport from "passport";
// import User from "../models/User.js";
// import HostOtpSession from "../models/HostOtpSession.js";
// import protect from "../middleware/auth.js";
// import { markUserOffline, markUserOnline } from "../utils/presence.js";
// import { sendOtpToPhone, verifyOtpCode } from "../utils/userOtp.js";
// import {
//   OTP_MAX_ATTEMPTS,
//   buildE164PhoneNumber,
//   generateOtpSessionToken,
//   getOtpExpiryDate,
//   getOtpSessionExpiryDate,
//   getResendAvailableAt,
//   maskPhoneNumber,
//   normalizeCountryCode,
//   normalizePhoneNumber,
// } from "../middleware/userAuth.js";

// const router = Router();
// const OTP_PURPOSE_LOGIN = "login";
// const OTP_PURPOSE_PASSWORD_RESET = "password_reset";
// const PASSWORD_SALT_ROUNDS = 12;

// const getTokenFromRequest = (req) => {
//   if (req.cookies?.token) {
//     return req.cookies.token;
//   }

//   if (typeof req.body?.token === "string" && req.body.token.trim()) {
//     return req.body.token.trim();
//   }

//   if (
//     req.headers.authorization &&
//     req.headers.authorization.startsWith("Bearer")
//   ) {
//     return req.headers.authorization.split(" ")[1];
//   }

//   return "";
// };

// const getOptionalAuthenticatedUser = async (req) => {
//   try {
//     const token = getTokenFromRequest(req);
//     if (!token) {
//       return null;
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     return User.findById(decoded.id);
//   } catch {
//     return null;
//   }
// };

// // ─── GENERATE UNIQUE USERNAME (HT24 + last 4 digits) ─────────────
// const generateUsername = async (phone) => {
//   let username;

//   // ✅ always extract last 4 digits properly
//   let last4 = "0000";

//   if (phone && phone.length >= 4) {
//     last4 = phone.slice(-4);
//   } else {
//     // fallback if phone missing
//     last4 = Math.floor(1000 + Math.random() * 9000).toString();
//   }

//   username = `HT24${last4}`;

//   // ✅ check if already exists
//   const user = await User.findOne({ username });

//   if (!user) {
//     return username; // ✅ perfect case
//   }

//   // ✅ if duplicate → generate random 4 digit
//   const randomNum = Math.floor(1000 + Math.random() * 9000);
//   return `HT24${randomNum}`;
// };

// // ─── SEND TOKEN ──────────────────────────────────────
// const sendTokenResponse = async (user, statusCode, res) => {
//   const updatedUser = (await markUserOnline(user._id)) || user;
//   const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
//     expiresIn: "7d",
//   });

//   res.cookie("token", token, {
//     httpOnly: true,
//     secure: process.env.NODE_ENV === "production",
//     sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
//     maxAge: 7 * 24 * 60 * 60 * 1000,
//   });

//   const publicUser = updatedUser.toPublicJSON
//     ? updatedUser.toPublicJSON()
//     : updatedUser.toObject();

//   res.status(statusCode).json({
//     success: true,
//     token,
//     user: publicUser,
//   });
// };

// const getOtpSessionPurpose = (otpSession) =>
//   otpSession?.purpose || OTP_PURPOSE_LOGIN;

// const getActiveOtpSession = (
//   sessionToken,
//   { includePendingPasswordHash = false } = {}
// ) => {
//   let query = HostOtpSession.findOne({
//     sessionToken,
//     consumedAt: null,
//     expiresAt: { $gt: new Date() },
//   });

//   if (includePendingPasswordHash) {
//     query = query.select("+pendingPasswordHash");
//   }

//   return query;
// };

// const invalidateActiveOtpSessions = async (userId, purpose) => {
//   const now = new Date();

//   await HostOtpSession.updateMany(
//     {
//       userId,
//       purpose,
//       consumedAt: null,
//       expiresAt: { $gt: now },
//     },
//     {
//       $set: {
//         consumedAt: now,
//       },
//     }
//   );
// };

// const buildOtpSessionResponse = (
//   otpSession,
//   message = "OTP sent successfully."
// ) => ({
//   success: true,
//   message,
//   otpSessionId: otpSession.sessionToken,
//   maskedPhone: maskPhoneNumber(otpSession.phone),
//   expiresAt: otpSession.otpExpiresAt,
//   resendAvailableAt: otpSession.resendAvailableAt,
//   purpose: getOtpSessionPurpose(otpSession),
// });

// const sendOtpForSession = async (otpSession) => {
//   const verification = await sendOtpToPhone({
//     phone: buildE164PhoneNumber(otpSession.countryCode, otpSession.phone),
//   });

//   otpSession.providerVerificationSid = verification.sid || "";
//   otpSession.providerStatus = verification.status || "pending";
//   otpSession.otpExpiresAt = getOtpExpiryDate();
//   otpSession.resendAvailableAt = getResendAvailableAt();
//   otpSession.lastSentAt = new Date();
//   otpSession.failedAttempts = 0;
//   await otpSession.save();

//   return otpSession;
// };

// const verifyOtpSessionCode = async (otpSession, otp) => {
//   if (!otpSession.providerVerificationSid || !otpSession.otpExpiresAt) {
//     return {
//       success: false,
//       statusCode: 400,
//       message: "Please request an OTP before verification.",
//     };
//   }

//   if (otpSession.otpExpiresAt <= new Date()) {
//     return {
//       success: false,
//       statusCode: 400,
//       message: "OTP has expired. Please request a new OTP.",
//     };
//   }

//   if (otpSession.failedAttempts >= OTP_MAX_ATTEMPTS) {
//     otpSession.consumedAt = new Date();
//     await otpSession.save();

//     return {
//       success: false,
//       statusCode: 429,
//       message: "Too many invalid OTP attempts. Please start again.",
//     };
//   }

//   const normalizedOtp = String(otp).replace(/\D/g, "").slice(0, 6);

//   if (normalizedOtp.length !== 6) {
//     return {
//       success: false,
//       statusCode: 400,
//       message: "OTP must be 6 digits.",
//     };
//   }

//   const verificationCheck = await verifyOtpCode({
//     phone: buildE164PhoneNumber(otpSession.countryCode, otpSession.phone),
//     verificationSid: otpSession.providerVerificationSid,
//     otp: normalizedOtp,
//   });

//   otpSession.providerStatus = verificationCheck.status || "";

//   if (verificationCheck.status !== "approved") {
//     otpSession.failedAttempts += 1;
//     await otpSession.save();

//     return {
//       success: false,
//       statusCode: 400,
//       message: "Invalid OTP. Please try again.",
//     };
//   }

//   return {
//     success: true,
//   };
// };

// // ─── REGISTER ────────────────────────────────────────
// router.post("/register", async (req, res) => {
//   try {
//     const {
//       firstName,
//       lastName = "",
//       email,
//       password,
//       phone,
//       countryCode = "+91",
//       dob,
//       gender = "",
//       agencyCode = "512364",
//     } = req.body;
//     const normalizedEmail = String(email || "").trim().toLowerCase();
//     const normalizedPhone = normalizePhoneNumber(phone);
//     const normalizedCountryCode = normalizeCountryCode(countryCode);

//     if (!firstName || !normalizedEmail || !password || !normalizedPhone) {
//       return res.status(400).json({
//         success: false,
//         message: "First name, email, phone number, and password are required.",
//       });
//     }

//     if (normalizedPhone.length !== 10) {
//       return res.status(400).json({
//         success: false,
//         message: "Phone number must be exactly 10 digits.",
//       });
//     }

//     if (password.length < 6) {
//       return res.status(400).json({
//         success: false,
//         message: "Password must be at least 6 characters.",
//       });
//     }

//     const existingUser = await User.findOne({
//       $or: [{ email: normalizedEmail }, { phone: normalizedPhone }],
//     });
//     if (existingUser) {
//       return res.status(409).json({
//         success: false,
//         message:
//           existingUser.phone === normalizedPhone
//             ? "An account with this phone number already exists."
//             : "An account with this email already exists.",
//       });
//     }

//     // ✅ FIX: pass phone here
//     const username = await generateUsername(normalizedPhone);

//     const user = await User.create({
//       firstName,
//       lastName,
//       email: normalizedEmail,
//       password,
//       phone: normalizedPhone,
//       countryCode: normalizedCountryCode,
//       dob: dob || "",
//       gender,
//       agencyCode,
//       username, // ✅ correct now
//     });

//     await sendTokenResponse(user, 201, res);
//   } catch (error) {
//     console.error("Register error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error. Could not create account.",
//     });
//   }
// });

// // ─── LOGIN ───────────────────────────────────────────
// router.post("/login", async (req, res) => {
//   try {
//     const normalizedPhone = normalizePhoneNumber(req.body.phone);
//     const { password } = req.body;

//     if (!normalizedPhone || !password) {
//       return res.status(400).json({
//         success: false,
//         message: "Phone number and password are required.",
//       });
//     }

//     if (normalizedPhone.length !== 10) {
//       return res.status(400).json({
//         success: false,
//         message: "Phone number must be exactly 10 digits.",
//       });
//     }

//     const user = await User.findOne({ phone: normalizedPhone }).select(
//       "+password"
//     );

//     if (!user) {
//       return res.status(401).json({
//         success: false,
//         message: "Invalid phone number or password.",
//       });
//     }

//     if (!user.password) {
//       return res.status(401).json({
//         success: false,
//         message: "Password login is not available for this account.",
//       });
//     }

//     if (user.blocked) {
//       return res.status(403).json({
//         success: false,
//         message: "Your account has been blocked.",
//       });
//     }

//     const isMatch = await user.comparePassword(password);

//     if (!isMatch) {
//       return res.status(401).json({
//         success: false,
//         message: "Invalid phone number or password.",
//       });
//     }

//     await invalidateActiveOtpSessions(user._id, OTP_PURPOSE_LOGIN);

//     const otpSession = await HostOtpSession.create({
//       sessionToken: generateOtpSessionToken(),
//       userId: user._id,
//       phone: user.phone,
//       countryCode: user.countryCode || "+91",
//       purpose: OTP_PURPOSE_LOGIN,
//       expiresAt: getOtpSessionExpiryDate(),
//     });

//     res.json({
//       success: true,
//       message: "Phone number verified. Send OTP to continue login.",
//       otpSessionId: otpSession.sessionToken,
//       maskedPhone: maskPhoneNumber(user.phone),
//       expiresAt: otpSession.expiresAt,
//       purpose: OTP_PURPOSE_LOGIN,
//     });
//   } catch (error) {
//     console.error("Login error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Could not start the host login flow.",
//     });
//   }
// });

// router.post("/otp/send", async (req, res) => {
//   try {
//     const { otpSessionId } = req.body;

//     if (!otpSessionId) {
//       return res.status(400).json({
//         success: false,
//         message: "OTP session ID is required.",
//       });
//     }

//     const otpSession = await getActiveOtpSession(String(otpSessionId));

//     if (!otpSession) {
//       return res.status(404).json({
//         success: false,
//         message: "OTP session not found or expired.",
//       });
//     }

//     if (
//       otpSession.resendAvailableAt &&
//       otpSession.resendAvailableAt > new Date()
//     ) {
//       return res.status(429).json({
//         success: false,
//         message: "Please wait before requesting a new OTP.",
//         resendAvailableAt: otpSession.resendAvailableAt,
//       });
//     }

//     await sendOtpForSession(otpSession);

//     res.json(buildOtpSessionResponse(otpSession));
//   } catch (error) {
//     console.error("Send host OTP error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Could not send the OTP.",
//     });
//   }
// });

// router.post("/otp/verify", async (req, res) => {
//   try {
//     const { otpSessionId, otp } = req.body;

//     if (!otpSessionId || !otp) {
//       return res.status(400).json({
//         success: false,
//         message: "OTP session ID and OTP are required.",
//       });
//     }

//     const otpSession = await getActiveOtpSession(String(otpSessionId));

//     if (!otpSession) {
//       return res.status(404).json({
//         success: false,
//         message: "OTP session not found or expired.",
//       });
//     }

//     if (getOtpSessionPurpose(otpSession) !== OTP_PURPOSE_LOGIN) {
//       return res.status(400).json({
//         success: false,
//         message: "This OTP session cannot be used for login.",
//       });
//     }

//     const verificationResult = await verifyOtpSessionCode(otpSession, otp);

//     if (!verificationResult.success) {
//       return res.status(verificationResult.statusCode).json({
//         success: false,
//         message: verificationResult.message,
//       });
//     }

//     const user = await User.findById(otpSession.userId);

//     if (!user) {
//       otpSession.consumedAt = new Date();
//       await otpSession.save();

//       return res.status(404).json({
//         success: false,
//         message: "Host account not found.",
//       });
//     }

//     if (user.blocked) {
//       otpSession.consumedAt = new Date();
//       await otpSession.save();

//       return res.status(403).json({
//         success: false,
//         message: "Your account has been blocked.",
//       });
//     }

//     otpSession.verifiedAt = new Date();
//     otpSession.consumedAt = new Date();
//     await otpSession.save();

//     await sendTokenResponse(user, 200, res);
//   } catch (error) {
//     console.error("Verify host OTP error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Could not verify the OTP.",
//     });
//   }
// });

// router.post("/forgot-password/otp/send", async (req, res) => {
//   try {
//     const normalizedPhone = normalizePhoneNumber(req.body.phone);
//     const newPassword = String(req.body.newPassword || "");
//     const confirmPassword = String(req.body.confirmPassword || "");

//     if (!normalizedPhone || !newPassword || !confirmPassword) {
//       return res.status(400).json({
//         success: false,
//         message:
//           "Phone number, new password, and confirm password are required.",
//       });
//     }

//     if (normalizedPhone.length !== 10) {
//       return res.status(400).json({
//         success: false,
//         message: "Phone number must be exactly 10 digits.",
//       });
//     }

//     if (newPassword.length < 6) {
//       return res.status(400).json({
//         success: false,
//         message: "Password must be at least 6 characters.",
//       });
//     }

//     if (newPassword !== confirmPassword) {
//       return res.status(400).json({
//         success: false,
//         message: "New password and confirm password must match.",
//       });
//     }

//     const user = await User.findOne({ phone: normalizedPhone }).select(
//       "+password"
//     );

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "No host account found with this phone number.",
//       });
//     }

//     if (user.blocked) {
//       return res.status(403).json({
//         success: false,
//         message: "Your account has been blocked.",
//       });
//     }

//     const pendingPasswordHash = await bcrypt.hash(
//       newPassword,
//       PASSWORD_SALT_ROUNDS
//     );

//     await invalidateActiveOtpSessions(user._id, OTP_PURPOSE_PASSWORD_RESET);

//     const otpSession = await HostOtpSession.create({
//       sessionToken: generateOtpSessionToken(),
//       userId: user._id,
//       phone: user.phone,
//       countryCode: user.countryCode || "+91",
//       purpose: OTP_PURPOSE_PASSWORD_RESET,
//       pendingPasswordHash,
//       expiresAt: getOtpSessionExpiryDate(),
//     });

//     try {
//       await sendOtpForSession(otpSession);
//     } catch (otpError) {
//       otpSession.consumedAt = new Date();
//       await otpSession.save().catch(() => {});
//       throw otpError;
//     }

//     res.json(
//       buildOtpSessionResponse(
//         otpSession,
//         "OTP sent successfully. Verify it to update your password."
//       )
//     );
//   } catch (error) {
//     console.error("Host forgot password OTP send error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Could not send the OTP for password reset.",
//     });
//   }
// });

// router.post("/forgot-password/otp/verify", async (req, res) => {
//   try {
//     const { otpSessionId, otp } = req.body;

//     if (!otpSessionId || !otp) {
//       return res.status(400).json({
//         success: false,
//         message: "OTP session ID and OTP are required.",
//       });
//     }

//     const otpSession = await getActiveOtpSession(String(otpSessionId), {
//       includePendingPasswordHash: true,
//     });

//     if (!otpSession) {
//       return res.status(404).json({
//         success: false,
//         message: "OTP session not found or expired.",
//       });
//     }

//     if (getOtpSessionPurpose(otpSession) !== OTP_PURPOSE_PASSWORD_RESET) {
//       return res.status(400).json({
//         success: false,
//         message: "This OTP session cannot be used for password reset.",
//       });
//     }

//     if (!otpSession.pendingPasswordHash) {
//       otpSession.consumedAt = new Date();
//       await otpSession.save();

//       return res.status(400).json({
//         success: false,
//         message: "Password reset session is invalid. Please start again.",
//       });
//     }

//     const verificationResult = await verifyOtpSessionCode(otpSession, otp);

//     if (!verificationResult.success) {
//       return res.status(verificationResult.statusCode).json({
//         success: false,
//         message: verificationResult.message,
//       });
//     }

//     const user = await User.findById(otpSession.userId);

//     if (!user) {
//       otpSession.consumedAt = new Date();
//       await otpSession.save();

//       return res.status(404).json({
//         success: false,
//         message: "Host account not found.",
//       });
//     }

//     await User.updateOne(
//       { _id: user._id },
//       {
//         $set: {
//           password: otpSession.pendingPasswordHash,
//         },
//       }
//     );

//     otpSession.pendingPasswordHash = "";
//     otpSession.verifiedAt = new Date();
//     otpSession.consumedAt = new Date();
//     await otpSession.save();

//     res.json({
//       success: true,
//       message: "Password updated successfully. Please login with the new password.",
//     });
//   } catch (error) {
//     console.error("Host forgot password OTP verify error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Could not verify the OTP for password reset.",
//     });
//   }
// });

// // ─── GOOGLE AUTH ─────────────────────────────────────
// router.get(
//   "/google",
//   passport.authenticate("google", {
//     scope: ["profile", "email"],
//     session: false,
//   })
// );

// router.get(
//   "/google/callback",
//   passport.authenticate("google", {
//     session: false,
//     failureRedirect: `${
//       process.env.CLIENT_URL || "http://localhost:5173"
//     }/?error=google_auth_failed`,
//   }),
//   async (req, res) => {
//     try {
//       // ✅ If username not exists (new Google user)
//       if (!req.user.username) {
//         const username = await generateUsername();
//         req.user.username = username;
//         await req.user.save();
//       }

//       const token = jwt.sign({ id: req.user._id }, process.env.JWT_SECRET, {
//         expiresIn: "7d",
//       });

//       await markUserOnline(req.user._id);

//       res.cookie("token", token, {
//         httpOnly: true,
//         secure: process.env.NODE_ENV === "production",
//         sameSite:
//           process.env.NODE_ENV === "production" ? "none" : "lax",
//         maxAge: 7 * 24 * 60 * 60 * 1000,
//       });

//       const clientURL =
//         process.env.CLIENT_URL || "http://localhost:5173";
//       res.redirect(`${clientURL}/?token=${token}`);
//     } catch (error) {
//       console.error("Google auth error:", error);
//       res.redirect(
//         `${
//           process.env.CLIENT_URL || "http://localhost:5173"
//         }/?error=server_error`
//       );
//     }
//   }
// );

// // ─── GET ME ──────────────────────────────────────────
// router.get("/me", protect, async (req, res) => {
//   try {
//     res.set("Cache-Control", "no-store");
//     const user = (await markUserOnline(req.user._id)) || req.user;
//     res.json({
//       success: true,
//       user: user.toPublicJSON(),
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Server error.",
//     });
//   }
// });

// // ─── LOGOUT ──────────────────────────────────────────
// router.post("/presence/heartbeat", protect, async (req, res) => {
//   try {
//     res.set("Cache-Control", "no-store");
//     const user = await markUserOnline(req.user._id);

//     res.json({
//       success: true,
//       isOnline: Boolean(user?.isOnline),
//       lastSeenAt: user?.lastSeenAt || null,
//     });
//   } catch (error) {
//     console.error("Presence heartbeat error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Could not update presence.",
//     });
//   }
// });

// router.post("/presence/offline", async (req, res) => {
//   try {
//     const user = await getOptionalAuthenticatedUser(req);

//     if (user?._id) {
//       await markUserOffline(user._id);
//     }

//     res.json({
//       success: true,
//       isOnline: false,
//     });
//   } catch (error) {
//     console.error("Presence offline error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Could not update presence.",
//     });
//   }
// });

// router.post("/logout", async (req, res) => {
//   const user = await getOptionalAuthenticatedUser(req);
//   if (user?._id) {
//     await markUserOffline(user._id);
//   }

//   res.cookie("token", "", {
//     httpOnly: true,
//     expires: new Date(0),
//   });
//   res.json({
//     success: true,
//     message: "Logged out successfully.",
//   });
// });

// export default router;

//v2
import bcrypt from "bcryptjs";
import { Router } from "express";
import jwt from "jsonwebtoken";
import passport from "passport";
import User from "../models/User.js";
import HostOtpSession from "../models/HostOtpSession.js";
import protect from "../middleware/auth.js";
import { markUserOffline, markUserOnline } from "../utils/presence.js";
import { sendOtpToPhone, verifyOtpCode } from "../utils/userOtp.js";
import {
  OTP_MAX_ATTEMPTS,
  buildE164PhoneNumber,
  generateOtpSessionToken,
  getOtpExpiryDate,
  getOtpSessionExpiryDate,
  getResendAvailableAt,
  maskPhoneNumber,
  normalizeCountryCode,
  normalizePhoneNumber,
} from "../middleware/userAuth.js";

const router = Router();
const OTP_PURPOSE_LOGIN = "login";
const OTP_PURPOSE_PASSWORD_RESET = "password_reset";
const PASSWORD_SALT_ROUNDS = 12;

const getTokenFromRequest = (req) => {
  if (req.cookies?.token) {
    return req.cookies.token;
  }

  if (typeof req.body?.token === "string" && req.body.token.trim()) {
    return req.body.token.trim();
  }

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    return req.headers.authorization.split(" ")[1];
  }

  return "";
};

const getOptionalAuthenticatedUser = async (req) => {
  try {
    const token = getTokenFromRequest(req);
    if (!token) {
      return null;
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return User.findById(decoded.id);
  } catch {
    return null;
  }
};

// ─── GENERATE UNIQUE USERNAME (HT24 + last 4 digits) ─────────────
const generateUsername = async (phone) => {
  let username;

  // ✅ always extract last 4 digits properly
  let last4 = "0000";

  if (phone && phone.length >= 4) {
    last4 = phone.slice(-4);
  } else {
    // fallback if phone missing
    last4 = Math.floor(1000 + Math.random() * 9000).toString();
  }

  username = `HT24${last4}`;

  // ✅ check if already exists
  const user = await User.findOne({ username });

  if (!user) {
    return username; // ✅ perfect case
  }

  // ✅ if duplicate → generate random 4 digit
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `HT24${randomNum}`;
};

// ─── SEND TOKEN ──────────────────────────────────────
const sendTokenResponse = async (user, statusCode, res) => {
  const updatedUser = (await markUserOnline(user._id)) || user;
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  const publicUser = updatedUser.toPublicJSON
    ? updatedUser.toPublicJSON()
    : updatedUser.toObject();

  // ✅ FIX: Derive role from agencyCode field.
  // Default agencyCode "512364" → "admin". Change this logic to match your role rules.
  const derivedRole =
    publicUser.agencyCode && publicUser.agencyCode !== "512364"
      ? "agency"
      : "admin";

  const derivedDashboardRole =
    derivedRole === "agency" ? "Agency account" : "Admin account";

  const derivedLabel =
    [publicUser.firstName, publicUser.lastName]
      .filter(Boolean)
      .join(" ")
      .trim() ||
    publicUser.username ||
    publicUser.email ||
    "Host";

  res.status(statusCode).json({
    success: true,
    token,
    user: {
      ...publicUser,
      // ✅ FIX: Ensure _id is a plain string (not a Mongoose ObjectId object).
      // writeDashboardSession needs this to save to sessionStorage so
      // HostVideoCallListener can build the correct socket room: "host_<_id>".
      _id: String(publicUser._id),
      role: derivedRole,
      dashboardRole: derivedDashboardRole,
      label: derivedLabel,
    },
  });
};

const getOtpSessionPurpose = (otpSession) =>
  otpSession?.purpose || OTP_PURPOSE_LOGIN;

const getActiveOtpSession = (
  sessionToken,
  { includePendingPasswordHash = false } = {},
) => {
  let query = HostOtpSession.findOne({
    sessionToken,
    consumedAt: null,
    expiresAt: { $gt: new Date() },
  });

  if (includePendingPasswordHash) {
    query = query.select("+pendingPasswordHash");
  }

  return query;
};

const invalidateActiveOtpSessions = async (userId, purpose) => {
  const now = new Date();

  await HostOtpSession.updateMany(
    {
      userId,
      purpose,
      consumedAt: null,
      expiresAt: { $gt: now },
    },
    {
      $set: {
        consumedAt: now,
      },
    },
  );
};

const buildOtpSessionResponse = (
  otpSession,
  message = "OTP sent successfully.",
) => ({
  success: true,
  message,
  otpSessionId: otpSession.sessionToken,
  maskedPhone: maskPhoneNumber(otpSession.phone),
  expiresAt: otpSession.otpExpiresAt,
  resendAvailableAt: otpSession.resendAvailableAt,
  purpose: getOtpSessionPurpose(otpSession),
});

const sendOtpForSession = async (otpSession) => {
  const verification = await sendOtpToPhone({
    phone: buildE164PhoneNumber(otpSession.countryCode, otpSession.phone),
  });

  otpSession.providerVerificationSid = verification.sid || "";
  otpSession.providerStatus = verification.status || "pending";
  otpSession.otpExpiresAt = getOtpExpiryDate();
  otpSession.resendAvailableAt = getResendAvailableAt();
  otpSession.lastSentAt = new Date();
  otpSession.failedAttempts = 0;
  await otpSession.save();

  return otpSession;
};

const verifyOtpSessionCode = async (otpSession, otp) => {
  if (!otpSession.providerVerificationSid || !otpSession.otpExpiresAt) {
    return {
      success: false,
      statusCode: 400,
      message: "Please request an OTP before verification.",
    };
  }

  if (otpSession.otpExpiresAt <= new Date()) {
    return {
      success: false,
      statusCode: 400,
      message: "OTP has expired. Please request a new OTP.",
    };
  }

  if (otpSession.failedAttempts >= OTP_MAX_ATTEMPTS) {
    otpSession.consumedAt = new Date();
    await otpSession.save();

    return {
      success: false,
      statusCode: 429,
      message: "Too many invalid OTP attempts. Please start again.",
    };
  }

  const normalizedOtp = String(otp).replace(/\D/g, "").slice(0, 6);

  if (normalizedOtp.length !== 6) {
    return {
      success: false,
      statusCode: 400,
      message: "OTP must be 6 digits.",
    };
  }

  const verificationCheck = await verifyOtpCode({
    phone: buildE164PhoneNumber(otpSession.countryCode, otpSession.phone),
    verificationSid: otpSession.providerVerificationSid,
    otp: normalizedOtp,
  });

  otpSession.providerStatus = verificationCheck.status || "";

  if (verificationCheck.status !== "approved") {
    otpSession.failedAttempts += 1;
    await otpSession.save();

    return {
      success: false,
      statusCode: 400,
      message: "Invalid OTP. Please try again.",
    };
  }

  return {
    success: true,
  };
};

// ─── REGISTER ────────────────────────────────────────
router.post("/register", async (req, res) => {
  try {
    const {
      firstName,
      lastName = "",
      email,
      password,
      phone,
      countryCode = "+91",
      dob,
      gender = "",
      agencyCode = "512364",
    } = req.body;
    const normalizedEmail = String(email || "")
      .trim()
      .toLowerCase();
    const normalizedPhone = normalizePhoneNumber(phone);
    const normalizedCountryCode = normalizeCountryCode(countryCode);

    if (!firstName || !normalizedEmail || !password || !normalizedPhone) {
      return res.status(400).json({
        success: false,
        message: "First name, email, phone number, and password are required.",
      });
    }

    if (normalizedPhone.length !== 10) {
      return res.status(400).json({
        success: false,
        message: "Phone number must be exactly 10 digits.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters.",
      });
    }

    const existingUser = await User.findOne({
      $or: [{ email: normalizedEmail }, { phone: normalizedPhone }],
    });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message:
          existingUser.phone === normalizedPhone
            ? "An account with this phone number already exists."
            : "An account with this email already exists.",
      });
    }

    // ✅ FIX: pass phone here
    const username = await generateUsername(normalizedPhone);

    const user = await User.create({
      firstName,
      lastName,
      email: normalizedEmail,
      password,
      phone: normalizedPhone,
      countryCode: normalizedCountryCode,
      dob: dob || "",
      gender,
      agencyCode,
      username, // ✅ correct now
    });

    await sendTokenResponse(user, 201, res);
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({
      success: false,
      message: "Server error. Could not create account.",
    });
  }
});

// ─── LOGIN ───────────────────────────────────────────
router.post("/login", async (req, res) => {
  try {
    const normalizedPhone = normalizePhoneNumber(req.body.phone);
    const { password } = req.body;

    if (!normalizedPhone || !password) {
      return res.status(400).json({
        success: false,
        message: "Phone number and password are required.",
      });
    }

    if (normalizedPhone.length !== 10) {
      return res.status(400).json({
        success: false,
        message: "Phone number must be exactly 10 digits.",
      });
    }

    const user = await User.findOne({ phone: normalizedPhone }).select(
      "+password",
    );

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid phone number or password.",
      });
    }

    if (!user.password) {
      return res.status(401).json({
        success: false,
        message: "Password login is not available for this account.",
      });
    }

    if (user.blocked) {
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked.",
      });
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid phone number or password.",
      });
    }

    await invalidateActiveOtpSessions(user._id, OTP_PURPOSE_LOGIN);

    const otpSession = await HostOtpSession.create({
      sessionToken: generateOtpSessionToken(),
      userId: user._id,
      phone: user.phone,
      countryCode: user.countryCode || "+91",
      purpose: OTP_PURPOSE_LOGIN,
      expiresAt: getOtpSessionExpiryDate(),
    });

    res.json({
      success: true,
      message: "Phone number verified. Send OTP to continue login.",
      otpSessionId: otpSession.sessionToken,
      maskedPhone: maskPhoneNumber(user.phone),
      expiresAt: otpSession.expiresAt,
      purpose: OTP_PURPOSE_LOGIN,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      message: "Could not start the host login flow.",
    });
  }
});

router.post("/otp/send", async (req, res) => {
  try {
    const { otpSessionId } = req.body;

    if (!otpSessionId) {
      return res.status(400).json({
        success: false,
        message: "OTP session ID is required.",
      });
    }

    const otpSession = await getActiveOtpSession(String(otpSessionId));

    if (!otpSession) {
      return res.status(404).json({
        success: false,
        message: "OTP session not found or expired.",
      });
    }

    if (
      otpSession.resendAvailableAt &&
      otpSession.resendAvailableAt > new Date()
    ) {
      return res.status(429).json({
        success: false,
        message: "Please wait before requesting a new OTP.",
        resendAvailableAt: otpSession.resendAvailableAt,
      });
    }

    await sendOtpForSession(otpSession);

    res.json(buildOtpSessionResponse(otpSession));
  } catch (error) {
    console.error("Send host OTP error:", error);
    res.status(500).json({
      success: false,
      message: "Could not send the OTP.",
    });
  }
});

router.post("/otp/verify", async (req, res) => {
  try {
    const { otpSessionId, otp } = req.body;

    if (!otpSessionId || !otp) {
      return res.status(400).json({
        success: false,
        message: "OTP session ID and OTP are required.",
      });
    }

    const otpSession = await getActiveOtpSession(String(otpSessionId));

    if (!otpSession) {
      return res.status(404).json({
        success: false,
        message: "OTP session not found or expired.",
      });
    }

    if (getOtpSessionPurpose(otpSession) !== OTP_PURPOSE_LOGIN) {
      return res.status(400).json({
        success: false,
        message: "This OTP session cannot be used for login.",
      });
    }

    const verificationResult = await verifyOtpSessionCode(otpSession, otp);

    if (!verificationResult.success) {
      return res.status(verificationResult.statusCode).json({
        success: false,
        message: verificationResult.message,
      });
    }

    // Parallelize user lookup and session save to reduce latency
    otpSession.verifiedAt = new Date();
    otpSession.consumedAt = new Date();

    const [user, _] = await Promise.all([
      User.findById(otpSession.userId),
      otpSession.save(),
    ]);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Host account not found.",
      });
    }

    if (user.blocked) {
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked.",
      });
    }

    await sendTokenResponse(user, 200, res);
  } catch (error) {
    console.error("Verify host OTP error:", error);
    res.status(500).json({
      success: false,
      message: "Could not verify the OTP.",
    });
  }
});

router.post("/forgot-password/otp/send", async (req, res) => {
  try {
    const normalizedPhone = normalizePhoneNumber(req.body.phone);
    const newPassword = String(req.body.newPassword || "");
    const confirmPassword = String(req.body.confirmPassword || "");

    if (!normalizedPhone || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message:
          "Phone number, new password, and confirm password are required.",
      });
    }

    if (normalizedPhone.length !== 10) {
      return res.status(400).json({
        success: false,
        message: "Phone number must be exactly 10 digits.",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters.",
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "New password and confirm password must match.",
      });
    }

    const user = await User.findOne({ phone: normalizedPhone }).select(
      "+password",
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "No host account found with this phone number.",
      });
    }

    if (user.blocked) {
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked.",
      });
    }

    const pendingPasswordHash = await bcrypt.hash(
      newPassword,
      PASSWORD_SALT_ROUNDS,
    );

    // Parallelize invalidation and session creation
    const [_, otpSession] = await Promise.all([
      invalidateActiveOtpSessions(user._id, OTP_PURPOSE_PASSWORD_RESET),
      (async () => {
        return await HostOtpSession.create({
          sessionToken: generateOtpSessionToken(),
          userId: user._id,
          phone: user.phone,
          countryCode: user.countryCode || "+91",
          purpose: OTP_PURPOSE_PASSWORD_RESET,
          pendingPasswordHash,
          expiresAt: getOtpSessionExpiryDate(),
        });
      })(),
    ]);

    if (!otpSession) {
      return res.status(400).json({
        success: false,
        message: "Could not create OTP session.",
      });
    }

    try {
      await sendOtpForSession(otpSession);
    } catch (otpError) {
      otpSession.consumedAt = new Date();
      await otpSession.save().catch(() => {});
      throw otpError;
    }

    res.json(
      buildOtpSessionResponse(
        otpSession,
        "OTP sent successfully. Verify it to update your password.",
      ),
    );
  } catch (error) {
    console.error("Host forgot password OTP send error:", error);
    res.status(500).json({
      success: false,
      message: "Could not send the OTP for password reset.",
    });
  }
});

router.post("/forgot-password/otp/verify", async (req, res) => {
  try {
    const { otpSessionId, otp } = req.body;

    if (!otpSessionId || !otp) {
      return res.status(400).json({
        success: false,
        message: "OTP session ID and OTP are required.",
      });
    }

    const otpSession = await getActiveOtpSession(String(otpSessionId), {
      includePendingPasswordHash: true,
    });

    if (!otpSession) {
      return res.status(404).json({
        success: false,
        message: "OTP session not found or expired.",
      });
    }

    if (getOtpSessionPurpose(otpSession) !== OTP_PURPOSE_PASSWORD_RESET) {
      return res.status(400).json({
        success: false,
        message: "This OTP session cannot be used for password reset.",
      });
    }

    if (!otpSession.pendingPasswordHash) {
      otpSession.consumedAt = new Date();
      await otpSession.save();

      return res.status(400).json({
        success: false,
        message: "Password reset session is invalid. Please start again.",
      });
    }

    const verificationResult = await verifyOtpSessionCode(otpSession, otp);

    if (!verificationResult.success) {
      return res.status(verificationResult.statusCode).json({
        success: false,
        message: verificationResult.message,
      });
    }

    const user = await User.findById(otpSession.userId);

    if (!user) {
      otpSession.consumedAt = new Date();
      await otpSession.save();

      return res.status(404).json({
        success: false,
        message: "Host account not found.",
      });
    }

    // Parallelize password update and session save
    otpSession.pendingPasswordHash = "";
    otpSession.verifiedAt = new Date();
    otpSession.consumedAt = new Date();

    await Promise.all([
      User.updateOne(
        { _id: user._id },
        {
          $set: {
            password: otpSession.pendingPasswordHash,
          },
        },
      ),
      otpSession.save(),
    ]);

    res.json({
      success: true,
      message:
        "Password updated successfully. Please login with the new password.",
    });
  } catch (error) {
    console.error("Host forgot password OTP verify error:", error);
    res.status(500).json({
      success: false,
      message: "Could not verify the OTP for password reset.",
    });
  }
});

// ─── GOOGLE AUTH ─────────────────────────────────────
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    session: false,
  }),
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: `${
      process.env.CLIENT_URL || "http://localhost:5173"
    }/?error=google_auth_failed`,
  }),
  async (req, res) => {
    try {
      // ✅ If username not exists (new Google user)
      if (!req.user.username) {
        const username = await generateUsername();
        req.user.username = username;
        await req.user.save();
      }

      const token = jwt.sign({ id: req.user._id }, process.env.JWT_SECRET, {
        expiresIn: "7d",
      });

      await markUserOnline(req.user._id);

      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      const clientURL = process.env.CLIENT_URL || "http://localhost:5173";
      res.redirect(`${clientURL}/?token=${token}`);
    } catch (error) {
      console.error("Google auth error:", error);
      res.redirect(
        `${
          process.env.CLIENT_URL || "http://localhost:5173"
        }/?error=server_error`,
      );
    }
  },
);

// ─── GET ME ──────────────────────────────────────────
router.get("/me", protect, async (req, res) => {
  try {
    res.set("Cache-Control", "no-store");
    const user = (await markUserOnline(req.user._id)) || req.user;
    res.json({
      success: true,
      user: user.toPublicJSON(),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error.",
    });
  }
});

// ─── LOGOUT ──────────────────────────────────────────
router.post("/presence/heartbeat", protect, async (req, res) => {
  try {
    res.set("Cache-Control", "no-store");
    const user = await markUserOnline(req.user._id);

    res.json({
      success: true,
      isOnline: Boolean(user?.isOnline),
      lastSeenAt: user?.lastSeenAt || null,
    });
  } catch (error) {
    console.error("Presence heartbeat error:", error);
    res.status(500).json({
      success: false,
      message: "Could not update presence.",
    });
  }
});

router.post("/presence/offline", async (req, res) => {
  try {
    const user = await getOptionalAuthenticatedUser(req);

    if (user?._id) {
      await markUserOffline(user._id);
    }

    res.json({
      success: true,
      isOnline: false,
    });
  } catch (error) {
    console.error("Presence offline error:", error);
    res.status(500).json({
      success: false,
      message: "Could not update presence.",
    });
  }
});

router.post("/logout", async (req, res) => {
  const user = await getOptionalAuthenticatedUser(req);
  if (user?._id) {
    await markUserOffline(user._id);
  }

  res.cookie("token", "", {
    httpOnly: true,
    expires: new Date(0),
  });
  res.json({
    success: true,
    message: "Logged out successfully.",
  });
});

export default router;
