// import { Router } from "express";
// import User, { buildHostUsernameFromPhone } from "../models/User.js";
// import Upload from "../models/Upload.js";
// import BankDetails from "../models/BankDetails.js";
// import protect from "../middleware/auth.js";
// import { isUserOnline } from "../utils/presence.js";

// const router = Router();

// // ─── GET PROFILE ─────────────────────────────────────
// router.get("/", protect, async (req, res) => {
//   try {
//     const user = await User.findById(req.user._id).select("-password");

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     res.json({
//       success: true,
//       profile: {
//         name: `${user.firstName} ${user.lastName}`.trim(),
//         firstName: user.firstName,
//         lastName: user.lastName,
//         email: user.email,
//         phone: user.phone,
//         countryCode: user.countryCode,
//         dob: user.dob,
//         gender: user.gender,
//         bio: user.bio,
//         hobbies: user.hobbies,
//         avatar: user.avatar,
//         username: user.username || buildHostUsernameFromPhone(user.phone),
//         points: user.points,
//         walletBalance: user.walletBalance,
//         uploadStatus: user.uploadStatus,
//         agencyCode: user.agencyCode,
//         createdAt: user.createdAt,
//       },
//     });
//   } catch (error) {
//     console.error("Get profile error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// });

// // ─── UPDATE PROFILE ──────────────────────────────────
// router.put("/", protect, async (req, res) => {
//   try {
//     const allowedFields = [
//       "firstName",
//       "lastName",
//       "phone",
//       "dob",
//       "gender",
//       "bio",
//       "hobbies",
//     ];

//     const updates = {};

//     for (const field of allowedFields) {
//       if (req.body[field] !== undefined) {
//         updates[field] = req.body[field];
//       }
//     }

//     const user = await User.findByIdAndUpdate(
//       req.user._id,
//       updates,
//       { new: true, runValidators: true }
//     ).select("-password");

//     res.json({
//       success: true,
//       profile: {
//         name: `${user.firstName} ${user.lastName}`.trim(),
//         username: user.username || buildHostUsernameFromPhone(user.phone),
//         firstName: user.firstName,
//         lastName: user.lastName,
//         email: user.email,
//         phone: user.phone,
//         countryCode: user.countryCode,
//         dob: user.dob,
//         gender: user.gender,
//         bio: user.bio,
//         hobbies: user.hobbies,
//         avatar: user.avatar,
//         points: user.points,
//         walletBalance: user.walletBalance,
//         uploadStatus: user.uploadStatus,
//         agencyCode: user.agencyCode,
//       },
//     });
//   } catch (error) {
//     console.error("Update profile error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// });

// // ─── UPDATE AVATAR ───────────────────────────────────
// router.put("/avatar", protect, async (req, res) => {
//   try {
//     const { avatar } = req.body;

//     if (!avatar) {
//       return res.status(400).json({
//         success: false,
//         message: "No avatar provided",
//       });
//     }

//     if (!avatar.startsWith("data:image/")) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid image format",
//       });
//     }

//     const MAX_SIZE = 5 * 1024 * 1024;
//     if (avatar.length > MAX_SIZE) {
//       return res.status(400).json({
//         success: false,
//         message: "Image too large (max 5MB)",
//       });
//     }

//     const user = await User.findByIdAndUpdate(
//       req.user._id,
//       { avatar },
//       { new: true }
//     );

//     res.json({
//       success: true,
//       avatar: user.avatar,
//     });
//   } catch (error) {
//     console.error("Avatar error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// });

// // ─── GET AVATAR ──────────────────────────────────────
// router.get("/avatar", protect, async (req, res) => {
//   try {
//     const user = await User.findById(req.user._id);

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     res.json({
//       success: true,
//       avatar: user.avatar || "",
//     });
//   } catch (error) {
//     console.error("Get avatar error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// });

// // ─── UPDATE UPLOAD STATUS ────────────────────────────
// router.put("/upload-status", protect, async (req, res) => {
//   try {
//     const { type, status } = req.body;

//     const validTypes = ["image", "video", "docs", "audition", "bank"];
//     const validStatuses = ["Pending", "Uploaded"];

//     if (!validTypes.includes(type) || !validStatuses.includes(status)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid type or status",
//       });
//     }

//     const user = await User.findByIdAndUpdate(
//       req.user._id,
//       { [`uploadStatus.${type}`]: status },
//       { new: true }
//     );

//     res.json({
//       success: true,
//       uploadStatus: user.uploadStatus,
//     });
//   } catch (error) {
//     console.error("Upload status error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// });

// // ─── GET ALL USERS ───────────────────────────────────
// router.get("/all", async (req, res) => {
//   try {
//     const users = await User.find()
//       .select(
//         "firstName lastName email phone countryCode avatar username blocked walletBalance points isOnline lastSeenAt"
//       )
//       .sort({ isOnline: -1, lastSeenAt: -1, createdAt: -1 })
//       .lean();

//     const mappedUsers = users
//       .map((user) => ({
//         ...user,
//         username: user.username || buildHostUsernameFromPhone(user.phone),
//         isOnline: user.blocked ? false : isUserOnline(user),
//       }))
//       .sort(
//         (left, right) =>
//           Number(right.isOnline) - Number(left.isOnline) ||
//           new Date(right.lastSeenAt || 0).getTime() - new Date(left.lastSeenAt || 0).getTime()
//       );

//     res.json({
//       success: true,
//       users: mappedUsers,
//     });
//   } catch (error) {
//     console.error("Get users error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// });

// // ─── BLOCK/UNBLOCK USER ──────────────────────────────
// router.put("/block/:id", async (req, res) => {
//   try {
//     const blocked = Boolean(req.body?.blocked);
//     const user = await User.findByIdAndUpdate(
//       req.params.id,
//       blocked
//         ? {
//             blocked: true,
//             isOnline: false,
//             lastSeenAt: new Date(),
//           }
//         : {
//             blocked: false,
//           },
//       { new: true }
//     );

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     res.json({
//       success: true,
//       blocked: user.blocked,
//       isOnline: isUserOnline(user),
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// });

// // ─── DELETE USER ─────────────────────────────────────
// router.delete("/:id", async (req, res) => {
//   try {
//     const user = await User.findByIdAndDelete(req.params.id);
//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     await Upload.deleteMany({ userId: user._id });
//     await BankDetails.deleteMany({ userId: user._id });

//     res.json({
//       success: true,
//       message: "User deleted",
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// });

// export default router;

//v2
import { Router } from "express";
import User, { buildHostUsernameFromPhone } from "../models/User.js";
import Upload from "../models/Upload.js";
import BankDetails from "../models/BankDetails.js";
import protect from "../middleware/auth.js";
import { isUserOnline } from "../utils/presence.js";

const router = Router();

// ─── GET PROFILE ─────────────────────────────────────
router.get("/", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      profile: {
        name: `${user.firstName} ${user.lastName}`.trim(),
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        countryCode: user.countryCode,
        dob: user.dob,
        gender: user.gender,
        bio: user.bio,
        hobbies: user.hobbies,
        avatar: user.avatar,
        username: user.username || buildHostUsernameFromPhone(user.phone),
        points: user.points,
        walletBalance: user.walletBalance,
        uploadStatus: user.uploadStatus,
        agencyCode: user.agencyCode,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// ─── UPDATE PROFILE ──────────────────────────────────
router.put("/", protect, async (req, res) => {
  try {
    const allowedFields = [
      "firstName",
      "lastName",
      "phone",
      "dob",
      "gender",
      "bio",
      "hobbies",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    }).select("-password");

    res.json({
      success: true,
      profile: {
        name: `${user.firstName} ${user.lastName}`.trim(),
        username: user.username || buildHostUsernameFromPhone(user.phone),
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        countryCode: user.countryCode,
        dob: user.dob,
        gender: user.gender,
        bio: user.bio,
        hobbies: user.hobbies,
        avatar: user.avatar,
        points: user.points,
        walletBalance: user.walletBalance,
        uploadStatus: user.uploadStatus,
        agencyCode: user.agencyCode,
      },
    });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// ─── UPDATE AVATAR ───────────────────────────────────
router.put("/avatar", protect, async (req, res) => {
  try {
    const { avatar } = req.body;

    if (!avatar) {
      return res.status(400).json({
        success: false,
        message: "No avatar provided",
      });
    }

    if (!avatar.startsWith("data:image/")) {
      return res.status(400).json({
        success: false,
        message: "Invalid image format",
      });
    }

    const MAX_SIZE = 5 * 1024 * 1024;
    if (avatar.length > MAX_SIZE) {
      return res.status(400).json({
        success: false,
        message: "Image too large (max 5MB)",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { avatar },
      { new: true },
    );

    res.json({
      success: true,
      avatar: user.avatar,
    });
  } catch (error) {
    console.error("Avatar error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// ─── GET AVATAR ──────────────────────────────────────
router.get("/avatar", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      avatar: user.avatar || "",
    });
  } catch (error) {
    console.error("Get avatar error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// ─── UPDATE UPLOAD STATUS ────────────────────────────
router.put("/upload-status", protect, async (req, res) => {
  try {
    const { type, status } = req.body;

    const validTypes = ["image", "video", "docs", "audition", "bank"];
    const validStatuses = ["Pending", "Uploaded"];

    if (!validTypes.includes(type) || !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid type or status",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { [`uploadStatus.${type}`]: status },
      { new: true },
    );

    res.json({
      success: true,
      uploadStatus: user.uploadStatus,
    });
  } catch (error) {
    console.error("Upload status error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// ─── GET ALL USERS ───────────────────────────────────
router.get("/all", async (req, res) => {
  try {
    const users = await User.find()
      .select(
        "firstName lastName email phone countryCode avatar username blocked walletBalance points isOnline lastSeenAt",
      )
      .sort({ isOnline: -1, lastSeenAt: -1, createdAt: -1 })
      .lean();

    const mappedUsers = users
      .map((user) => ({
        ...user,
        username: user.username || buildHostUsernameFromPhone(user.phone),
        isOnline: user.blocked ? false : isUserOnline(user),
      }))
      .sort(
        (left, right) =>
          Number(right.isOnline) - Number(left.isOnline) ||
          new Date(right.lastSeenAt || 0).getTime() -
            new Date(left.lastSeenAt || 0).getTime(),
      );

    res.json({
      success: true,
      users: mappedUsers,
    });
  } catch (error) {
    console.error("Get users error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// ─── BLOCK/UNBLOCK USER ──────────────────────────────
router.put("/block/:id", async (req, res) => {
  try {
    const blocked = Boolean(req.body?.blocked);
    const user = await User.findByIdAndUpdate(
      req.params.id,
      blocked
        ? {
            blocked: true,
            isOnline: false,
            lastSeenAt: new Date(),
          }
        : {
            blocked: false,
          },
      { new: true },
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      blocked: user.blocked,
      isOnline: isUserOnline(user),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// ─── DELETE USER ─────────────────────────────────────
router.delete("/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    await Upload.deleteMany({ userId: user._id });
    await BankDetails.deleteMany({ userId: user._id });

    res.json({
      success: true,
      message: "User deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

export default router;
