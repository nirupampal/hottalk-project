import mongoose from "mongoose";
import connectUserDB from "../config/userDb.js";

const OTP_PURPOSES = ["login", "password_reset"];

const userOtpSessionSchema = new mongoose.Schema(
  {
    sessionToken: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      index: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    countryCode: {
      type: String,
      default: "+91",
      trim: true,
    },
    purpose: {
      type: String,
      enum: OTP_PURPOSES,
      default: "login",
      index: true,
    },
    providerVerificationSid: {
      type: String,
      default: "",
    },
    providerStatus: {
      type: String,
      default: "",
    },
    pendingPasswordHash: {
      type: String,
      default: "",
      select: false,
    },
    otpExpiresAt: {
      type: Date,
      default: null,
    },
    resendAvailableAt: {
      type: Date,
      default: null,
    },
    failedAttempts: {
      type: Number,
      default: 0,
    },
    lastSentAt: {
      type: Date,
      default: null,
    },
    verifiedAt: {
      type: Date,
      default: null,
    },
    consumedAt: {
      type: Date,
      default: null,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
  },
  {
    collection: "user_otp_sessions",
    timestamps: true,
  }
);

userOtpSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const getUserOtpSessionModel = async () => {
  const connection = await connectUserDB();

  return (
    connection.models.UserOtpSession ||
    connection.model("UserOtpSession", userOtpSessionSchema)
  );
};
