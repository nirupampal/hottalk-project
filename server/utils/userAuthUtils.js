/**
 * userAuthUtils.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Shared utilities for HottalkUser (app-user) authentication.
 *
 * Exports used by:
 *   - userAuth.js      → USER_AUTH_COOKIE_NAME, getUserJwtSecret
 *   - HottalkUser.js   → buildUserAuthPayload, calculateAgeFromDob, formatDisplayName
 */

import dotenv from "dotenv";
dotenv.config();

// ── Auth cookie / token config ────────────────────────────────────────────────

/**
 * The localStorage key the frontend stores the JWT in.
 * Must match USER_TOKEN_KEY in userApi.js  →  "hottalk_user_token"
 */
export const USER_AUTH_COOKIE_NAME = "hottalk_user_token";

/**
 * Returns the JWT secret used to sign / verify HottalkUser tokens.
 * Set USER_JWT_SECRET in your .env file.
 */
export const getUserJwtSecret = () => {
  const secret = process.env.USER_JWT_SECRET;
  if (!secret) {
    console.warn(
      "[userAuthUtils] USER_JWT_SECRET is not set — using insecure fallback. " +
        "Add USER_JWT_SECRET=<long-random-string> to your .env file.",
    );
    return "hottalk-user-jwt-secret-fallback-change-me";
  }
  return secret;
};

// ── Profile helpers ───────────────────────────────────────────────────────────

/**
 * Returns the user's age in years from their date-of-birth,
 * or null if dob is missing / invalid.
 */
export const calculateAgeFromDob = (dob) => {
  if (!dob) return null;

  const parsedDob = new Date(dob);
  if (Number.isNaN(parsedDob.getTime())) return null;

  const now = new Date();
  let age = now.getFullYear() - parsedDob.getFullYear();
  const hasHadBirthdayThisYear =
    now.getMonth() > parsedDob.getMonth() ||
    (now.getMonth() === parsedDob.getMonth() &&
      now.getDate() >= parsedDob.getDate());

  if (!hasHadBirthdayThisYear) age -= 1;

  return age >= 0 ? age : null;
};

/**
 * Builds a human-readable display name from a user document.
 * Falls back to userId, then "HotTalk User".
 */
export const formatDisplayName = (user = {}) => {
  const full = [user.firstName, user.lastName].filter(Boolean).join(" ").trim();
  return full || user.userId || "HotTalk User";
};

// ── Public payload builder ────────────────────────────────────────────────────

/**
 * buildUserAuthPayload
 *
 * Converts a HottalkUser Mongoose document (or plain object) into the
 * safe, client-facing JSON shape that the frontend expects.
 *
 * Key points:
 *   - _id is included as a string so UserVideoCallFlow can build the
 *     Socket.IO channel name: "call_<hostId>_<userId>"
 *   - password is NEVER included
 *   - age is computed from dob
 *   - name is the formatted display name
 */
export const buildUserAuthPayload = (user) => {
  if (!user) return null;

  const plain = typeof user.toObject === "function" ? user.toObject() : user;

  return {
    _id: String(plain._id || ""),
    userId: plain.userId || "",
    firstName: plain.firstName || "",
    lastName: plain.lastName || "",
    name: formatDisplayName(plain),
    email: plain.email || "",
    phone: plain.phone || "",
    countryCode: plain.countryCode || "+91",
    dob: plain.dob ? String(plain.dob).slice(0, 10) : "",
    gender: plain.gender || "",
    avatar: plain.avatar || "",
    points: typeof plain.points === "number" ? plain.points : 0,
    blocked: Boolean(plain.blocked),
    isOnline: Boolean(plain.isOnline),
    lastSeenAt: plain.lastSeenAt || null,
    lastLoginAt: plain.lastLoginAt || null,
    age: calculateAgeFromDob(plain.dob),
    createdAt: plain.createdAt || null,
    updatedAt: plain.updatedAt || null,
  };
};
