// import mongoose from "mongoose";
// import bcrypt from "bcryptjs";
// import connectUserDB from "../config/userDb.js";
// import {
//   buildUserAuthPayload,
//   calculateAgeFromDob,
//   formatDisplayName,
// } from "../middleware/userAuth.js";

// const hottalkUserSchema = new mongoose.Schema(
//   {
//     userId: {
//       type: String,
//       required: true,
//       unique: true,
//       trim: true,
//     },
//     firstName: {
//       type: String,
//       required: true,
//       trim: true,
//     },
//     lastName: {
//       type: String,
//       default: "",
//       trim: true,
//     },
//     email: {
//       type: String,
//       required: true,
//       unique: true,
//       lowercase: true,
//       trim: true,
//       immutable: true,
//     },
//     phone: {
//       type: String,
//       required: true,
//       unique: true,
//       trim: true,
//       immutable: true,
//     },
//     countryCode: {
//       type: String,
//       default: "+91",
//       trim: true,
//       immutable: true,
//     },
//     dob: {
//       type: Date,
//       default: null,
//     },
//     gender: {
//       type: String,
//       enum: ["male", "female", "others", ""],
//       default: "",
//     },
//     password: {
//       type: String,
//       required: true,
//       minlength: 8,
//       select: false,
//     },
//     avatar: {
//       type: String,
//       default: "",
//       trim: true,
//     },
//     points: {
//       type: Number,
//       default: 18,
//     },
//     blocked: {
//       type: Boolean,
//       default: false,
//     },
//     isOnline: {
//       type: Boolean,
//       default: false,
//     },
//     lastSeenAt: {
//       type: Date,
//       default: null,
//     },
//     lastLoginAt: {
//       type: Date,
//       default: null,
//     },
//   },
//   {
//     collection: "users",
//     timestamps: true,
//   }
// );

// hottalkUserSchema.index({
//   blocked: 1,
//   isOnline: -1,
//   lastSeenAt: -1,
//   createdAt: -1,
// });

// hottalkUserSchema.pre("save", async function savePassword(next) {
//   if (!this.isModified("password")) {
//     return next();
//   }

//   const salt = await bcrypt.genSalt(12);
//   this.password = await bcrypt.hash(this.password, salt);
//   next();
// });

// hottalkUserSchema.methods.comparePassword = async function comparePassword(
//   candidatePassword
// ) {
//   return bcrypt.compare(candidatePassword, this.password);
// };

// hottalkUserSchema.methods.toPublicJSON = function toPublicJSON() {
//   const payload = this.toObject();
//   delete payload.password;

//   return {
//     ...payload,
//     name: formatDisplayName(payload),
//     age: calculateAgeFromDob(payload.dob),
//   };
// };

// export const getHottalkUserModel = async () => {
//   const connection = await connectUserDB();

//   return (
//     connection.models.HottalkUser ||
//     connection.model("HottalkUser", hottalkUserSchema)
//   );
// };

// export const mapHottalkUserToClient = (user) => buildUserAuthPayload(user);

//host-talker
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import connectUserDB from "../config/userDb.js";
import {
  buildUserAuthPayload,
  calculateAgeFromDob,
  formatDisplayName,
} from "../utils/userAuthUtils.js";

const hottalkUserSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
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
      immutable: true,
    },
    phone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      immutable: true,
    },
    countryCode: {
      type: String,
      default: "+91",
      trim: true,
      immutable: true,
    },
    dob: {
      type: Date,
      default: null,
    },
    gender: {
      type: String,
      enum: ["male", "female", "others", ""],
      default: "",
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },
    avatar: {
      type: String,
      default: "",
      trim: true,
    },
    points: {
      type: Number,
      default: 18,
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
    lastLoginAt: {
      type: Date,
      default: null,
    },
  },
  {
    collection: "users",
    timestamps: true,
  },
);

hottalkUserSchema.index({
  blocked: 1,
  isOnline: -1,
  lastSeenAt: -1,
  createdAt: -1,
});

hottalkUserSchema.pre("save", async function savePassword(next) {
  if (!this.isModified("password")) {
    return next();
  }

  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

hottalkUserSchema.methods.comparePassword = async function comparePassword(
  candidatePassword,
) {
  return bcrypt.compare(candidatePassword, this.password);
};

hottalkUserSchema.methods.toPublicJSON = function toPublicJSON() {
  const payload = this.toObject();
  delete payload.password;

  return {
    ...payload,
    name: formatDisplayName(payload),
    age: calculateAgeFromDob(payload.dob),
  };
};

export const getHottalkUserModel = async () => {
  const connection = await connectUserDB();

  return (
    connection.models.HottalkUser ||
    connection.model("HottalkUser", hottalkUserSchema)
  );
};

export const mapHottalkUserToClient = (user) => buildUserAuthPayload(user);
