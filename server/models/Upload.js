import mongoose from "mongoose";

const uploadSchema = new mongoose.Schema(
  {
    // ✅ Fix: allow safe fallback + ensure ObjectId
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    type: {
      type: String,
      enum: [
        "image",
        "video",
        "document",
        "audition",
        "avatar",
        "aadhaar_front",
        "aadhaar_back",
        "voter_front",
        "voter_back",
        "pan_front",
        "pan_back",
        "passbook",
      ],
      required: true,
    },

    filename: {
      type: String,
      required: true,
    },

    originalName: {
      type: String,
      required: true,
    },

    mimeType: {
      type: String,
      required: true,
    },

    size: {
      type: Number,
      required: true,
    },

    // ✅ Store raw binary to reduce size vs base64 strings
    data: {
      type: Buffer,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// ✅ Index for performance
uploadSchema.index({ userId: 1, type: 1 });
uploadSchema.index({ userId: 1, type: 1, createdAt: -1 });

// ✅ Prevent model overwrite error
const Upload =
  mongoose.models.Upload || mongoose.model("Upload", uploadSchema);

export default Upload;
