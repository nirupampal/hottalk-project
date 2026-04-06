import mongoose from "mongoose";

const bankDetailsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    holderName: {
      type: String,
      required: true,
      trim: true,
    },
    bankName: {
      type: String,
      required: true,
      trim: true,
    },
    accountNumber: {
      type: String,
      required: true,
      trim: true,
    },
    ifsc: {
      type: String,
      required: true,
      trim: true,
    },
    accountType: {
      type: String,
      enum: ["savings", "current", "salary"],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const BankDetails = mongoose.model("BankDetails", bankDetailsSchema);

export default BankDetails;
