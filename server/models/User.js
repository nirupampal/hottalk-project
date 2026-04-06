import mongoose from "mongoose";
import bcrypt from "bcryptjs";

export const buildHostUsernameFromPhone = (phone) => {
  const digits = String(phone || "").replace(/\D/g, "").slice(0, 10);

  if (digits.length < 4) {
    return "";
  }

  return `HT24${digits.slice(-4)}`;
};

const userSchema = new mongoose.Schema(
  {
    googleId: {
      type: String,
      unique: true,
      sparse: true,
    },

    firstName: {
      type: String,
      required: true,
      trim: true,
    },

    lastName: {
      type: String,
      default: "",
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    username: {
      type: String,
      unique: true,
    },

    password: {
      type: String,
      minlength: 6,
      select: false,
    },

    phone: {
      type: String,
      default: "",
    },

    countryCode: {
      type: String,
      default: "+91",
    },

    dob: {
      type: String,
      default: "",
    },

    gender: {
      type: String,
      enum: ["male", "female", "others", ""],
      default: "",
    },

    agencyCode: {
      type: String,
      default: "512364",
    },

    // ✅ PROFILE FIELDS (IMPORTANT)
    avatar: {
      type: String,
      default: "",   // ✅ empty by default (no image)
    },

    bio: {
      type: String,
      default: "",   // ✅ empty
      trim: true,
    },

    hobbies: {
      type: String,
      default: "",   // ✅ empty
      trim: true,
    },

    // ✅ WALLET
    walletBalance: {
      type: Number,
      default: 0,
    },

    points: {
      type: Number,
      default: 0,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    // ✅ UPLOAD STATUS
    uploadStatus: {
      image: { type: String, default: "Pending" },
      video: { type: String, default: "Pending" },
      docs: { type: String, default: "Pending" },
      audition: { type: String, default: "Pending" },
      bank: { type: String, default: "Pending" },
    },

    blocked: {
      type: Boolean,
      default: false,
    },

    isOnline: {
      type: Boolean,
      default: false,
    },

    lastSeenAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// 🔐 HASH PASSWORD
userSchema.index({ blocked: 1, isOnline: -1, lastSeenAt: -1, createdAt: -1 });

userSchema.pre("save", async function (next) {
  if (!this.isModified("password") || !this.password) {
    return next();
  }
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// 🔐 COMPARE PASSWORD
userSchema.methods.comparePassword = async function (candidatePassword) {
  if (!this.password) return false;
  return bcrypt.compare(candidatePassword, this.password);
};

// 🚫 REMOVE PASSWORD FROM RESPONSE
userSchema.methods.toPublicJSON = function () {
  const obj = this.toObject();
  if (!obj.username) {
    obj.username = buildHostUsernameFromPhone(obj.phone);
  }
  delete obj.password;
  return obj;
};

const User = mongoose.model("User", userSchema);

export default User;
