// import { Router } from "express";
// import User from "../models/User.js";
// import Withdrawal from "../models/Withdrawal.js";
// import protect from "../middleware/auth.js";

// const router = Router();

// // ─── GET WALLET INFO ─────────────────────────────────
// router.get("/", protect, async (req, res) => {
//   try {
//     const user = await User.findById(req.user._id);
//     res.json({
//       success: true,
//       wallet: {
//         balance: user.walletBalance,
//         points: user.points,
//       },
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Server error.",
//     });
//   }
// });

// // ─── WITHDRAW ────────────────────────────────────────
// router.post("/withdraw", protect, async (req, res) => {
//   try {
//     const { amount, upiId } = req.body;

//     const amountValue = parseFloat(amount);
//     if (!Number.isFinite(amountValue) || amountValue <= 0) {
//       return res.status(400).json({
//         success: false,
//         message: "Please enter a valid amount.",
//       });
//     }

//     if (!upiId || !upiId.includes("@") || upiId.trim().length < 5) {
//       return res.status(400).json({
//         success: false,
//         message: "Please enter a valid UPI ID.",
//       });
//     }

//     const user = await User.findById(req.user._id);
//     if (user.walletBalance < amountValue) {
//       return res.status(400).json({
//         success: false,
//         message: "Insufficient wallet balance.",
//       });
//     }

//     // Create withdrawal record
//     const withdrawal = await Withdrawal.create({
//       userId: req.user._id,
//       amount: amountValue,
//       upiId: upiId.trim(),
//       status: "pending",
//     });

//     // Deduct from wallet
//     user.walletBalance -= amountValue;
//     await user.save();

//     res.json({
//       success: true,
//       message: "Withdrawal request submitted successfully.",
//       withdrawal: {
//         id: withdrawal._id,
//         amount: withdrawal.amount,
//         upiId: withdrawal.upiId,
//         status: withdrawal.status,
//         createdAt: withdrawal.createdAt,
//       },
//       newBalance: user.walletBalance,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Server error.",
//     });
//   }
// });

// // ─── WITHDRAWAL HISTORY ──────────────────────────────
// router.get("/history", protect, async (req, res) => {
//   try {
//     const withdrawals = await Withdrawal.find({ userId: req.user._id })
//       .sort({ createdAt: -1 })
//       .limit(50);

//     res.json({
//       success: true,
//       withdrawals: withdrawals.map((w) => ({
//         id: w._id,
//         amount: w.amount,
//         upiId: w.upiId,
//         status: w.status,
//         createdAt: w.createdAt,
//       })),
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Server error.",
//     });
//   }
// });

// export default router;

//v4
import { Router } from "express";
import User from "../models/User.js";
import Withdrawal from "../models/Withdrawal.js";
import protect from "../middleware/auth.js";

const router = Router();

// ─── GET WALLET INFO ─────────────────────────────────
router.get("/", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({
      success: true,
      wallet: {
        balance: user.walletBalance,
        points: user.points,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error.",
    });
  }
});

// ─── WITHDRAW ────────────────────────────────────────
router.post("/withdraw", protect, async (req, res) => {
  try {
    const { amount, upiId } = req.body;

    const amountValue = parseFloat(amount);
    if (!Number.isFinite(amountValue) || amountValue <= 0) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid amount.",
      });
    }

    if (!upiId || !upiId.includes("@") || upiId.trim().length < 5) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid UPI ID.",
      });
    }

    const user = await User.findById(req.user._id);
    if (user.walletBalance < amountValue) {
      return res.status(400).json({
        success: false,
        message: "Insufficient wallet balance.",
      });
    }

    // Create withdrawal record
    const withdrawal = await Withdrawal.create({
      userId: req.user._id,
      amount: amountValue,
      upiId: upiId.trim(),
      status: "pending",
    });

    // Deduct from wallet
    user.walletBalance -= amountValue;
    await user.save();

    res.json({
      success: true,
      message: "Withdrawal request submitted successfully.",
      withdrawal: {
        id: withdrawal._id,
        amount: withdrawal.amount,
        upiId: withdrawal.upiId,
        status: withdrawal.status,
        createdAt: withdrawal.createdAt,
      },
      newBalance: user.walletBalance,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error.",
    });
  }
});

// ─── WITHDRAWAL HISTORY ──────────────────────────────
router.get("/history", protect, async (req, res) => {
  try {
    const withdrawals = await Withdrawal.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({
      success: true,
      withdrawals: withdrawals.map((w) => ({
        id: w._id,
        amount: w.amount,
        upiId: w.upiId,
        status: w.status,
        createdAt: w.createdAt,
      })),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error.",
    });
  }
});

export default router;
