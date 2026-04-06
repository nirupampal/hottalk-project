import bcrypt from "bcryptjs";
import { Router } from "express";
import jwt from "jsonwebtoken";
import userProtect from "../middleware/userAuth.js";
import {
  getHottalkUserModel,
  mapHottalkUserToClient,
} from "../models/HottalkUser.js";
import { getUserOtpSessionModel } from "../models/UserOtpSession.js";
import { sendOtpToPhone, verifyOtpCode } from "../utils/userOtp.js";
import { isRecordOnline, markRecordOffline, markRecordOnline } from "../utils/presence.js";
import {
  OTP_MAX_ATTEMPTS,
  USER_AUTH_COOKIE_NAME,
  USER_ID_PREFIX,
  buildE164PhoneNumber,
  buildUserToken,
  clearUserAuthCookie,
  generateOtpSessionToken,
  generateUniqueHottalkUserId,
  getOtpExpiryDate,
  getOtpSessionExpiryDate,
  getResendAvailableAt,
  getUserJwtSecret,
  maskPhoneNumber,
  normalizeCountryCode,
  normalizePhoneNumber,
  setUserAuthCookie,
} from "../middleware/userAuth.js";

const router = Router();
const OTP_PURPOSE_LOGIN = "login";
const OTP_PURPOSE_PASSWORD_RESET = "password_reset";
const PASSWORD_SALT_ROUNDS = 12;

const getTokenFromRequest = (req) => {
  if (req.cookies?.[USER_AUTH_COOKIE_NAME]) {
    return req.cookies[USER_AUTH_COOKIE_NAME];
  }

  if (typeof req.body?.token === "string" && req.body.token.trim()) {
    return req.body.token.trim();
  }

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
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

    const decoded = jwt.verify(token, getUserJwtSecret());
    const HottalkUser = await getHottalkUserModel();
    return HottalkUser.findById(decoded.id);
  } catch {
    return null;
  }
};

const getOtpSessionPurpose = (otpSession) =>
  otpSession?.purpose || OTP_PURPOSE_LOGIN;

const getActiveOtpSession = async (
  sessionToken,
  { includePendingPasswordHash = false } = {}
) => {
  const UserOtpSession = await getUserOtpSessionModel();

  let query = UserOtpSession.findOne({
    sessionToken,
    consumedAt: null,
    expiresAt: { $gt: new Date() },
  });

  if (includePendingPasswordHash) {
    query = query.select("+pendingPasswordHash");
  }

  return query;
};

const invalidateActiveOtpSessions = async (UserOtpSession, userId, purpose) => {
  const now = new Date();

  await UserOtpSession.updateMany(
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
    }
  );
};

const buildOtpSessionResponse = (
  otpSession,
  message = "OTP sent successfully."
) => ({
  success: true,
  message,
  otpSessionId: otpSession.sessionToken,
  maskedPhone: maskPhoneNumber(otpSession.phone),
  expiresAt: otpSession.otpExpiresAt,
  resendAvailableAt: otpSession.resendAvailableAt,
  purpose: getOtpSessionPurpose(otpSession),
});

const sendUserTokenResponse = async (user, statusCode, res) => {
  user.lastLoginAt = new Date();
  await user.save();
  const updatedUser = (await markRecordOnline(await getHottalkUserModel(), user._id)) || user;

  const token = buildUserToken(user);
  setUserAuthCookie(res, token);

  res.status(statusCode).json({
    success: true,
    token,
    user: mapHottalkUserToClient(updatedUser),
  });
};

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

router.post("/signup", async (req, res) => {
  try {
    const HottalkUser = await getHottalkUserModel();
    const {
      firstName,
      lastName = "",
      email,
      phone,
      countryCode = "+91",
      dob,
      gender = "",
      password,
    } = req.body;

    const normalizedEmail = String(email || "").trim().toLowerCase();
    const normalizedPhone = normalizePhoneNumber(phone);
    const normalizedCountryCode = normalizeCountryCode(countryCode);

    if (!firstName || !normalizedEmail || !normalizedPhone || !password || !dob) {
      return res.status(400).json({
        success: false,
        message:
          "First name, email, phone, date of birth, and password are required.",
      });
    }

    if (normalizedPhone.length !== 10) {
      return res.status(400).json({
        success: false,
        message: "Phone number must be exactly 10 digits.",
      });
    }

    if (String(password).length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters long.",
      });
    }

    const parsedDob = new Date(dob);

    if (Number.isNaN(parsedDob.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid date of birth.",
      });
    }

    const existingUser = await HottalkUser.findOne({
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

    const userId = await generateUniqueHottalkUserId(HottalkUser);

    const user = await HottalkUser.create({
      userId,
      firstName: String(firstName).trim(),
      lastName: String(lastName).trim(),
      email: normalizedEmail,
      phone: normalizedPhone,
      countryCode: normalizedCountryCode,
      dob: parsedDob,
      gender,
      password,
    });

    res.status(201).json({
      success: true,
      message: `User account created successfully with ID ${userId}.`,
      user: mapHottalkUserToClient(user),
      meta: {
        database: process.env.USER_MONGODB_DB_NAME || "hottalk_user",
        collection: "users",
        userIdPrefix: USER_ID_PREFIX,
      },
    });
  } catch (error) {
    console.error("User signup error:", error);
    res.status(500).json({
      success: false,
      message: "Could not create the user account.",
    });
  }
});

router.post("/login", async (req, res) => {
  try {
    const HottalkUser = await getHottalkUserModel();
    const UserOtpSession = await getUserOtpSessionModel();
    const normalizedPhone = normalizePhoneNumber(req.body.phone);
    const { password } = req.body;

    if (!normalizedPhone || !password) {
      return res.status(400).json({
        success: false,
        message: "Phone number and password are required.",
      });
    }

    const user = await HottalkUser.findOne({ phone: normalizedPhone }).select(
      "+password"
    );

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid phone number or password.",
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

    await invalidateActiveOtpSessions(
      UserOtpSession,
      user._id,
      OTP_PURPOSE_LOGIN
    );

    const otpSession = await UserOtpSession.create({
      sessionToken: generateOtpSessionToken(),
      userId: user._id,
      phone: user.phone,
      countryCode: user.countryCode || "+91",
      purpose: OTP_PURPOSE_LOGIN,
      expiresAt: getOtpSessionExpiryDate(),
    });

    res.json({
      success: true,
      message: "Credentials verified. Send OTP to continue login.",
      otpSessionId: otpSession.sessionToken,
      maskedPhone: maskPhoneNumber(user.phone),
      userId: user.userId,
      expiresAt: otpSession.expiresAt,
      purpose: OTP_PURPOSE_LOGIN,
    });
  } catch (error) {
    console.error("User login error:", error);
    res.status(500).json({
      success: false,
      message: "Could not start the user login flow.",
    });
  }
});

router.post("/forgot-password/otp/send", async (req, res) => {
  try {
    const HottalkUser = await getHottalkUserModel();
    const UserOtpSession = await getUserOtpSessionModel();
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

    if (newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: "New password must be at least 8 characters long.",
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "New password and confirm password must match.",
      });
    }

    const user = await HottalkUser.findOne({ phone: normalizedPhone });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "No user found with this phone number.",
      });
    }

    if (user.blocked) {
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked.",
      });
    }

    await invalidateActiveOtpSessions(
      UserOtpSession,
      user._id,
      OTP_PURPOSE_PASSWORD_RESET
    );

    const pendingPasswordHash = await bcrypt.hash(
      newPassword,
      PASSWORD_SALT_ROUNDS
    );

    const otpSession = await UserOtpSession.create({
      sessionToken: generateOtpSessionToken(),
      userId: user._id,
      phone: user.phone,
      countryCode: user.countryCode || "+91",
      purpose: OTP_PURPOSE_PASSWORD_RESET,
      pendingPasswordHash,
      expiresAt: getOtpSessionExpiryDate(),
    });

    try {
      await sendOtpForSession(otpSession);
    } catch (otpError) {
      otpSession.consumedAt = new Date();
      await otpSession.save().catch(() => {});
      throw otpError;
    }

    res.status(201).json(
      buildOtpSessionResponse(
        otpSession,
        "OTP sent to your registered mobile number."
      )
    );
  } catch (error) {
    console.error("Forgot password OTP send error:", error);
    res.status(500).json({
      success: false,
      message: "Could not start the password reset flow.",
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
        message: "OTP session not found or expired. Please start again.",
      });
    }

    if (
      otpSession.resendAvailableAt &&
      otpSession.resendAvailableAt > new Date()
    ) {
      return res.status(429).json({
        success: false,
        message: "Please wait before requesting another OTP.",
        resendAvailableAt: otpSession.resendAvailableAt,
      });
    }

    await sendOtpForSession(otpSession);

    res.json(buildOtpSessionResponse(otpSession));
  } catch (error) {
    console.error("User OTP send error:", error);
    res.status(500).json({
      success: false,
      message: "Could not send the OTP.",
    });
  }
});

router.post("/otp/verify", async (req, res) => {
  const timeoutId = setTimeout(() => {
    if (!res.headersSent) {
      res.status(504).json({
        success: false,
        message: "OTP verification took too long. Please try again.",
      });
    }
  }, 10 * 1000); // ← Reduced to 10s; parallel ops save ~1-2s

  try {
    const HottalkUser = await getHottalkUserModel();
    const { otpSessionId, otp } = req.body;

    if (!otpSessionId || !otp) {
      clearTimeout(timeoutId);
      return res.status(400).json({
        success: false,
        message: "OTP session ID and OTP are required.",
      });
    }

    const otpSession = await getActiveOtpSession(String(otpSessionId));

    if (!otpSession) {
      clearTimeout(timeoutId);
      return res.status(404).json({
        success: false,
        message: "OTP session not found or expired. Please log in again.",
      });
    }

    if (getOtpSessionPurpose(otpSession) !== OTP_PURPOSE_LOGIN) {
      clearTimeout(timeoutId);
      return res.status(400).json({
        success: false,
        message: "This OTP session is not valid for login verification.",
      });
    }

    const verificationResult = await verifyOtpSessionCode(otpSession, otp);

    if (!verificationResult.success) {
      clearTimeout(timeoutId);
      return res.status(verificationResult.statusCode).json({
        success: false,
        message: verificationResult.message,
      });
    }

    const [user, _] = await Promise.all([
      HottalkUser.findById(otpSession.userId),
      (async () => {
        otpSession.verifiedAt = new Date();
        otpSession.consumedAt = new Date();
        return otpSession.save();
      })(),
    ]);

    if (!user) {
      clearTimeout(timeoutId);
      return res.status(404).json({
        success: false,
        message: "User account not found.",
      });
    }

    if (user.blocked) {
      clearTimeout(timeoutId);
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked.",
      });
    }

    clearTimeout(timeoutId);
    await sendUserTokenResponse(user, 200, res);
  } catch (error) {
    clearTimeout(timeoutId);
    if (error.message?.includes("not found")) {
      return res.status(400).json({
        success: false,
        message: "OTP expired or no longer valid. Please request a new OTP.",
      });
    }

    console.error("User OTP verify error:", error);
    res.status(500).json({
      success: false,
      message: "Could not verify the OTP.",
    });
  }
});

router.post("/forgot-password/otp/verify", async (req, res) => {
  const timeoutId = setTimeout(() => {
    if (!res.headersSent) {
      res.status(504).json({
        success: false,
        message: "OTP verification took too long. Please try again.",
      });
    }
  }, 10 * 1000); // ← Reduced to 10s; parallel ops save ~1-2s

  try {
    const HottalkUser = await getHottalkUserModel();
    const { otpSessionId, otp } = req.body;

    if (!otpSessionId || !otp) {
      clearTimeout(timeoutId);
      return res.status(400).json({
        success: false,
        message: "OTP session ID and OTP are required.",
      });
    }

    const otpSession = await getActiveOtpSession(String(otpSessionId), {
      includePendingPasswordHash: true,
    });

    if (!otpSession) {
      clearTimeout(timeoutId);
      return res.status(404).json({
        success: false,
        message:
          "OTP session not found or expired. Please restart forgot password.",
      });
    }

    if (getOtpSessionPurpose(otpSession) !== OTP_PURPOSE_PASSWORD_RESET) {
      clearTimeout(timeoutId);
      return res.status(400).json({
        success: false,
        message: "This OTP session is not valid for password reset.",
      });
    }

    if (!otpSession.pendingPasswordHash) {
      clearTimeout(timeoutId);
      return res.status(400).json({
        success: false,
        message: "Password reset session is invalid. Please try again.",
      });
    }

    const verificationResult = await verifyOtpSessionCode(otpSession, otp);

    if (!verificationResult.success) {
      clearTimeout(timeoutId);
      return res.status(verificationResult.statusCode).json({
        success: false,
        message: verificationResult.message,
      });
    }

    const user = await HottalkUser.findById(otpSession.userId);

    if (!user) {
      clearTimeout(timeoutId);
      return res.status(404).json({
        success: false,
        message: "User account not found.",
      });
    }

    if (user.blocked) {
      clearTimeout(timeoutId);
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked.",
      });
    }

    // Parallelize password update and session save
    otpSession.pendingPasswordHash = "";
    otpSession.verifiedAt = new Date();
    otpSession.consumedAt = new Date();

    await Promise.all([
      HottalkUser.updateOne(
        { _id: user._id },
        {
          $set: {
            password: otpSession.pendingPasswordHash,
          },
        }
      ),
      otpSession.save(),
    ]);

    clearUserAuthCookie(res);

    clearTimeout(timeoutId);
    res.json({
      success: true,
      message: "Password updated successfully. Please log in again.",
      purpose: OTP_PURPOSE_PASSWORD_RESET,
    });
  } catch (error) {
    clearTimeout(timeoutId);
    if (error.message?.includes("not found")) {
      return res.status(400).json({
        success: false,
        message: "OTP expired or no longer valid. Please request a new OTP.",
      });
    }

    console.error("Forgot password OTP verify error:", error);
    res.status(500).json({
      success: false,
      message: "Could not verify the OTP for password reset.",
    });
  }
});

router.get("/me", userProtect, async (req, res) => {
  const HottalkUser = await getHottalkUserModel();
  const user = (await markRecordOnline(HottalkUser, req.user._id)) || req.user;

  res.json({
    success: true,
    user: mapHottalkUserToClient(user),
  });
});

router.post("/presence/heartbeat", userProtect, async (req, res) => {
  try {
    const HottalkUser = await getHottalkUserModel();
    const user = await markRecordOnline(HottalkUser, req.user._id);

    res.json({
      success: true,
      isOnline: isRecordOnline(user),
      lastSeenAt: user?.lastSeenAt || null,
    });
  } catch (error) {
    console.error("User presence heartbeat error:", error);
    res.status(500).json({
      success: false,
      message: "Could not update user presence.",
    });
  }
});

router.post("/presence/offline", async (req, res) => {
  try {
    const user = await getOptionalAuthenticatedUser(req);

    if (user?._id) {
      const HottalkUser = await getHottalkUserModel();
      await markRecordOffline(HottalkUser, user._id);
    }

    res.json({
      success: true,
      isOnline: false,
    });
  } catch (error) {
    console.error("User presence offline error:", error);
    res.status(500).json({
      success: false,
      message: "Could not update user presence.",
    });
  }
});

router.post("/logout", async (req, res) => {
  const user = await getOptionalAuthenticatedUser(req);

  if (user?._id) {
    const HottalkUser = await getHottalkUserModel();
    await markRecordOffline(HottalkUser, user._id).catch(() => {});
  }

  clearUserAuthCookie(res);

  res.json({
    success: true,
    message: "User logged out successfully.",
  });
});

export default router;
