// import { Router } from "express";
// import BankDetails from "../models/BankDetails.js";
// import User from "../models/User.js";
// import protect from "../middleware/auth.js";

// const router = Router();

// // ─── GET BANK DETAILS ────────────────────────────────
// router.get("/", protect, async (req, res) => {
//   try {
//     const bank = await BankDetails.findOne({ userId: req.user._id });
//     if (!bank) {
//       return res.json({
//         success: true,
//         bank: null,
//       });
//     }

//     res.json({
//       success: true,
//       bank: {
//         holderName: bank.holderName,
//         bankName: bank.bankName,
//         accountNumber: bank.accountNumber,
//         ifsc: bank.ifsc,
//         accountType: bank.accountType,
//       },
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Server error.",
//     });
//   }
// });

// // ─── SAVE/UPDATE BANK DETAILS ────────────────────────
// router.post("/", protect, async (req, res) => {
//   try {
//     const { holderName, bankName, accountNumber, ifsc, accountType } = req.body;

//     if (!holderName || !bankName || !accountNumber || !ifsc || !accountType) {
//       return res.status(400).json({
//         success: false,
//         message: "All bank detail fields are required.",
//       });
//     }

//     const bank = await BankDetails.findOneAndUpdate(
//       { userId: req.user._id },
//       {
//         userId: req.user._id,
//         holderName,
//         bankName,
//         accountNumber,
//         ifsc,
//         accountType,
//       },
//       { upsert: true, new: true, runValidators: true }
//     );

//     // keep upload status in sync so it persists after re-login
//     try {
//       await User.findByIdAndUpdate(req.user._id, {
//         "uploadStatus.bank": "Uploaded",
//       });
//     } catch {}

//     res.json({
//       success: true,
//       message: "Bank details saved successfully.",
//       bank: {
//         holderName: bank.holderName,
//         bankName: bank.bankName,
//         accountNumber: bank.accountNumber,
//         ifsc: bank.ifsc,
//         accountType: bank.accountType,
//       },
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Server error.",
//     });
//   }
// });

// export default router;

//v3
import { Router } from "express";
import BankDetails from "../models/BankDetails.js";
import User from "../models/User.js";
import protect from "../middleware/auth.js";

const router = Router();

// ─── GET BANK DETAILS ────────────────────────────────
router.get("/", protect, async (req, res) => {
  try {
    const bank = await BankDetails.findOne({ userId: req.user._id });
    if (!bank) {
      return res.json({
        success: true,
        bank: null,
      });
    }

    res.json({
      success: true,
      bank: {
        holderName: bank.holderName,
        bankName: bank.bankName,
        accountNumber: bank.accountNumber,
        ifsc: bank.ifsc,
        accountType: bank.accountType,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error.",
    });
  }
});

// ─── SAVE/UPDATE BANK DETAILS ────────────────────────
router.post("/", protect, async (req, res) => {
  try {
    const { holderName, bankName, accountNumber, ifsc, accountType } = req.body;

    if (!holderName || !bankName || !accountNumber || !ifsc || !accountType) {
      return res.status(400).json({
        success: false,
        message: "All bank detail fields are required.",
      });
    }

    const bank = await BankDetails.findOneAndUpdate(
      { userId: req.user._id },
      {
        userId: req.user._id,
        holderName,
        bankName,
        accountNumber,
        ifsc,
        accountType,
      },
      { upsert: true, new: true, runValidators: true },
    );

    // keep upload status in sync
    try {
      await User.findByIdAndUpdate(req.user._id, {
        "uploadStatus.bank": "Uploaded",
      });
    } catch {}

    res.json({
      success: true,
      message: "Bank details saved successfully.",
      bank: {
        holderName: bank.holderName,
        bankName: bank.bankName,
        accountNumber: bank.accountNumber,
        ifsc: bank.ifsc,
        accountType: bank.accountType,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error.",
    });
  }
});

export default router;
