import mongoose from "mongoose";

const HOST_OTP_PURPOSES = ["login", "password_reset"];

const hostOtpSessionSchema = new mongoose.Schema(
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
      enum: HOST_OTP_PURPOSES,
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
    collection: "host_otp_sessions",
    timestamps: true,
  }
);

hostOtpSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const HostOtpSession =
  mongoose.models.HostOtpSession ||
  mongoose.model("HostOtpSession", hostOtpSessionSchema);

export default HostOtpSession;
