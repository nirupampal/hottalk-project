/**
 * middleware/userAuth.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Two responsibilities:
 *   1. Named utility exports — used by routes/auth.js & routes/userAuth.js
 *   2. Default export: userProtect middleware — JWT guard for HottalkUser routes
 * ─────────────────────────────────────────────────────────────────────────────
 */

import crypto from "crypto";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { getHottalkUserModel } from "../models/HottalkUser.js";
import { markRecordOffline } from "../utils/presence.js";

dotenv.config();

// ── Constants ─────────────────────────────────────────────────────────────────
export const USER_AUTH_COOKIE_NAME = "userToken";
export const USER_ID_PREFIX = process.env.USER_ID_PREFIX || "HTCU24";
export const USER_TOKEN_EXPIRES_IN = "7d";

export const OTP_EXPIRY_MINUTES = Number(
  process.env.USER_OTP_EXPIRY_MINUTES || 5,
);
export const OTP_RESEND_COOLDOWN_SECONDS = Number(
  process.env.USER_OTP_RESEND_COOLDOWN_SECONDS || 30,
);
export const OTP_SESSION_TTL_MINUTES = Number(
  process.env.USER_OTP_SESSION_TTL_MINUTES || 15,
);
export const OTP_MAX_ATTEMPTS = Number(process.env.USER_OTP_MAX_ATTEMPTS || 5);

// ── Phone / country helpers ───────────────────────────────────────────────────
export const normalizePhoneNumber = (value = "") =>
  String(value).replace(/\D/g, "").slice(-10);

export const normalizeCountryCode = (value = "") => {
  const cleaned = String(value || "")
    .trim()
    .replace(/[^\d+]/g, "");

  if (!cleaned) return "+91";
  if (cleaned.startsWith("+")) return cleaned;
  if (cleaned.startsWith("00")) return `+${cleaned.slice(2)}`;
  return `+${cleaned}`;
};

export const buildE164PhoneNumber = (countryCode = "+91", phone = "") =>
  `${normalizeCountryCode(countryCode)}${normalizePhoneNumber(phone)}`;

export const maskPhoneNumber = (phone = "") => {
  const digits = normalizePhoneNumber(phone);
  if (digits.length !== 10) return "91xxxx7896";
  return `${digits.slice(0, 2)}xxxx${digits.slice(-4)}`;
};

// ── Display helpers ───────────────────────────────────────────────────────────
export const formatDisplayName = ({ firstName = "", lastName = "" } = {}) =>
  [firstName, lastName].filter(Boolean).join(" ").trim();

export const calculateAgeFromDob = (dob) => {
  if (!dob) return "";
  const parsedDob = new Date(dob);
  if (Number.isNaN(parsedDob.getTime())) return "";
  const now = new Date();
  let age = now.getFullYear() - parsedDob.getFullYear();
  const hasHadBirthdayThisYear =
    now.getMonth() > parsedDob.getMonth() ||
    (now.getMonth() === parsedDob.getMonth() &&
      now.getDate() >= parsedDob.getDate());
  if (!hasHadBirthdayThisYear) age -= 1;
  return age >= 0 ? String(age) : "";
};

// ── JWT helpers ───────────────────────────────────────────────────────────────
export const getUserJwtSecret = () =>
  process.env.USER_JWT_SECRET || process.env.JWT_SECRET;

export const buildUserToken = (user) =>
  jwt.sign({ id: user._id, type: "hottalk_user" }, getUserJwtSecret(), {
    expiresIn: USER_TOKEN_EXPIRES_IN,
  });

// ── Cookie helpers ────────────────────────────────────────────────────────────
export const setUserAuthCookie = (res, token) => {
  res.cookie(USER_AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

export const clearUserAuthCookie = (res) => {
  res.cookie(USER_AUTH_COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    expires: new Date(0),
  });
};

// ── OTP session helpers ───────────────────────────────────────────────────────
export const generateOtpSessionToken = () =>
  crypto.randomBytes(32).toString("hex");

export const getOtpExpiryDate = () =>
  new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

export const getOtpSessionExpiryDate = () =>
  new Date(Date.now() + OTP_SESSION_TTL_MINUTES * 60 * 1000);

export const getResendAvailableAt = () =>
  new Date(Date.now() + OTP_RESEND_COOLDOWN_SECONDS * 1000);

// ── User ID generator ─────────────────────────────────────────────────────────
export const generateUniqueHottalkUserId = async (UserModel) => {
  for (let i = 0; i < 100; i++) {
    const suffix = crypto.randomInt(0, 10000).toString().padStart(4, "0");
    const nextUserId = `${USER_ID_PREFIX}${suffix}`;
    const exists = await UserModel.exists({ userId: nextUserId });
    if (!exists) return nextUserId;
  }
  throw new Error("Could not generate a unique user ID.");
};

// ── userProtect middleware (default export) ───────────────────────────────────
const userProtect = async (req, res, next) => {
  try {
    let token = req.cookies?.[USER_AUTH_COOKIE_NAME] || "";

    if (
      !token &&
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated. Please log in to continue.",
      });
    }

    const decoded = jwt.verify(token, getUserJwtSecret());
    const HottalkUser = await getHottalkUserModel();
    const user = await HottalkUser.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User account no longer exists.",
      });
    }

    if (user.blocked) {
      await markRecordOffline(HottalkUser, user._id).catch(() => {});
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked.",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired user token.",
    });
  }
};

export default userProtect;
