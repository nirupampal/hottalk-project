// import mongoose from "mongoose";
// import { Router } from "express";
// import userProtect from "../middleware/userAuth.js";
// import {
//   getHottalkUserModel,
//   mapHottalkUserToClient,
// } from "../models/HottalkUser.js";
// import { isRecordOnline, markRecordOffline } from "../utils/presence.js";

// const router = Router();

// const ALLOWED_GENDERS = new Set(["male", "female", "others", ""]);
// const AVATAR_DATA_URI_PATTERN =
//   /^data:image\/(?:png|jpe?g|webp|gif);base64,[a-z0-9+/=\r\n]+$/i;
// const MAX_AVATAR_BYTES = Number(process.env.USER_AVATAR_MAX_BYTES || 2 * 1024 * 1024);

// const splitName = (value = "") => {
//   const normalized = String(value).trim().replace(/\s+/g, " ");

//   if (!normalized) {
//     return { firstName: "", lastName: "" };
//   }

//   const [firstName, ...lastNameParts] = normalized.split(" ");

//   return {
//     firstName,
//     lastName: lastNameParts.join(" "),
//   };
// };

// const getAvatarSizeInBytes = (dataUri = "") => {
//   const [, base64Payload = ""] = String(dataUri).split(",", 2);
//   return Buffer.byteLength(base64Payload, "base64");
// };

// router.get("/all", async (req, res) => {
//   try {
//     const HottalkUser = await getHottalkUserModel();
//     const users = await HottalkUser.find()
//       .select(
//         "userId firstName lastName email phone countryCode avatar points blocked isOnline lastSeenAt createdAt"
//       )
//       .sort({ isOnline: -1, lastSeenAt: -1, createdAt: -1 })
//       .lean();

//     const mappedUsers = users
//       .map((user) => ({
//         ...user,
//         name: [user.firstName, user.lastName].filter(Boolean).join(" ").trim() || "HotTalk User",
//         isOnline: isRecordOnline(user),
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
//     console.error("User list fetch error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Could not fetch users.",
//     });
//   }
// });

// router.put("/block/:id", async (req, res) => {
//   try {
//     const HottalkUser = await getHottalkUserModel();
//     const blocked = Boolean(req.body?.blocked);
//     const { id } = req.params;

//     if (!mongoose.isValidObjectId(id)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid user ID.",
//       });
//     }

//     const update = blocked
//       ? {
//           blocked: true,
//           isOnline: false,
//           lastSeenAt: new Date(),
//         }
//       : {
//           blocked: false,
//         };

//     const user = await HottalkUser.findByIdAndUpdate(id, update, {
//       new: true,
//       runValidators: true,
//     });

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found.",
//       });
//     }

//     if (blocked) {
//       await markRecordOffline(HottalkUser, user._id).catch(() => {});
//     }

//     res.json({
//       success: true,
//       blocked: user.blocked,
//       isOnline: isRecordOnline(user),
//     });
//   } catch (error) {
//     console.error("User block update error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Could not update the user status.",
//     });
//   }
// });

// router.delete("/:id", async (req, res) => {
//   try {
//     const HottalkUser = await getHottalkUserModel();
//     const { id } = req.params;

//     if (!mongoose.isValidObjectId(id)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid user ID.",
//       });
//     }

//     const user = await HottalkUser.findByIdAndDelete(id);

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found.",
//       });
//     }

//     res.json({
//       success: true,
//       message: "User deleted successfully.",
//     });
//   } catch (error) {
//     console.error("User delete error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Could not delete the user.",
//     });
//   }
// });

// router.use(userProtect);

// router.get("/", async (req, res) => {
//   try {
//     const HottalkUser = await getHottalkUserModel();
//     const user = await HottalkUser.findById(req.user._id);

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User profile not found.",
//       });
//     }

//     res.json({
//       success: true,
//       user: mapHottalkUserToClient(user),
//     });
//   } catch (error) {
//     console.error("User profile fetch error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Could not fetch the user profile.",
//     });
//   }
// });

// router.post("/recharge", async (req, res) => {
//   try {
//     const HottalkUser = await getHottalkUserModel();
//     const amountValue = Number(req.body?.amount);

//     if (!Number.isFinite(amountValue) || amountValue <= 0) {
//       return res.status(400).json({
//         success: false,
//         message: "Please provide a valid recharge amount.",
//       });
//     }

//     const rechargeAmount = Math.round(amountValue);
//     const user = await HottalkUser.findByIdAndUpdate(
//       req.user._id,
//       {
//         $inc: {
//           points: rechargeAmount,
//         },
//       },
//       {
//         new: true,
//         runValidators: true,
//       }
//     );

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User profile not found.",
//       });
//     }

//     res.json({
//       success: true,
//       message: `Recharge successful. ${rechargeAmount} added to your balance.`,
//       user: mapHottalkUserToClient(user),
//     });
//   } catch (error) {
//     console.error("User recharge error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Could not complete the recharge.",
//     });
//   }
// });

// router.put("/", async (req, res) => {
//   try {
//     const HottalkUser = await getHottalkUserModel();
//     const { email, phone, countryCode, avatar, firstName, lastName, name, gender, dob } =
//       req.body || {};

//     if (
//       email !== undefined ||
//       phone !== undefined ||
//       countryCode !== undefined
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Email ID and phone number cannot be changed.",
//       });
//     }

//     if (avatar !== undefined) {
//       return res.status(400).json({
//         success: false,
//         message: "Use the avatar upload API to update profile photos.",
//       });
//     }

//     const updates = {};

//     if (name !== undefined) {
//       const parsedName = splitName(name);

//       if (!parsedName.firstName) {
//         return res.status(400).json({
//           success: false,
//           message: "Name is required.",
//         });
//       }

//       updates.firstName = parsedName.firstName;
//       updates.lastName = parsedName.lastName;
//     } else {
//       if (firstName !== undefined) {
//         const normalizedFirstName = String(firstName).trim();

//         if (!normalizedFirstName) {
//           return res.status(400).json({
//             success: false,
//             message: "First name cannot be empty.",
//           });
//         }

//         updates.firstName = normalizedFirstName;
//       }

//       if (lastName !== undefined) {
//         updates.lastName = String(lastName).trim();
//       }
//     }

//     if (gender !== undefined) {
//       const normalizedGender = String(gender).trim().toLowerCase();

//       if (!ALLOWED_GENDERS.has(normalizedGender)) {
//         return res.status(400).json({
//           success: false,
//           message: "Please provide a valid gender value.",
//         });
//       }

//       updates.gender = normalizedGender;
//     }

//     if (dob !== undefined) {
//       if (!dob) {
//         updates.dob = null;
//       } else {
//         const parsedDob = new Date(dob);

//         if (Number.isNaN(parsedDob.getTime())) {
//           return res.status(400).json({
//             success: false,
//             message: "Please provide a valid date of birth.",
//           });
//         }

//         updates.dob = parsedDob;
//       }
//     }

//     if (Object.keys(updates).length === 0) {
//       const user = await HottalkUser.findById(req.user._id);

//       return res.json({
//         success: true,
//         message: "No editable profile fields were changed.",
//         user: mapHottalkUserToClient(user),
//       });
//     }

//     const user = await HottalkUser.findByIdAndUpdate(req.user._id, updates, {
//       new: true,
//       runValidators: true,
//     });

//     res.json({
//       success: true,
//       message: "Profile updated successfully.",
//       user: mapHottalkUserToClient(user),
//     });
//   } catch (error) {
//     console.error("User profile update error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Could not update the user profile.",
//     });
//   }
// });

// router.put("/avatar", async (req, res) => {
//   try {
//     const HottalkUser = await getHottalkUserModel();
//     const nextAvatar = req.body?.avatar;

//     if (typeof nextAvatar !== "string") {
//       return res.status(400).json({
//         success: false,
//         message: "Avatar must be provided as a string.",
//       });
//     }

//     const normalizedAvatar = nextAvatar.trim();

//     if (normalizedAvatar) {
//       if (!AVATAR_DATA_URI_PATTERN.test(normalizedAvatar)) {
//         return res.status(400).json({
//           success: false,
//           message: "Only PNG, JPG, JPEG, WEBP, and GIF images are allowed.",
//         });
//       }

//       if (getAvatarSizeInBytes(normalizedAvatar) > MAX_AVATAR_BYTES) {
//         return res.status(400).json({
//           success: false,
//           message: "Image too large. Please upload an image up to 2MB.",
//         });
//       }
//     }

//     const user = await HottalkUser.findByIdAndUpdate(
//       req.user._id,
//       { avatar: normalizedAvatar },
//       { new: true, runValidators: true }
//     );

//     res.json({
//       success: true,
//       message: normalizedAvatar
//         ? "Profile photo uploaded successfully."
//         : "Profile photo removed successfully.",
//       user: mapHottalkUserToClient(user),
//     });
//   } catch (error) {
//     console.error("User avatar update error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Could not update the profile photo.",
//     });
//   }
// });

// export default router;

//v2
import mongoose from "mongoose";
import { Router } from "express";
import userProtect from "../middleware/userAuth.js";
import { getHottalkUserModel, mapHottalkUserToClient } from "../models/HottalkUser.js";
import { isRecordOnline, markRecordOffline } from "../utils/presence.js";

const router = Router();

const ALLOWED_GENDERS = new Set(["male", "female", "others", ""]);
const AVATAR_DATA_URI_PATTERN =
  /^data:image\/(?:png|jpe?g|webp|gif);base64,[a-z0-9+/=\r\n]+$/i;
const MAX_AVATAR_BYTES = Number(
  process.env.USER_AVATAR_MAX_BYTES || 2 * 1024 * 1024,
);
const USER_LIST_CACHE_TTL_MS = 60 * 1000;

const userListCache = {
  expiresAt: 0,
  payload: null,
};

const getCachedPayload = (cacheEntry) =>
  cacheEntry && cacheEntry.expiresAt > Date.now() ? cacheEntry.payload : null;

const setCachedPayload = (cacheEntry, payload, ttlMs) => {
  cacheEntry.expiresAt = Date.now() + ttlMs;
  cacheEntry.payload = payload;
  return payload;
};

const splitName = (value = "") => {
  const normalized = String(value).trim().replace(/\s+/g, " ");

  if (!normalized) {
    return { firstName: "", lastName: "" };
  }

  const [firstName, ...lastNameParts] = normalized.split(" ");

  return {
    firstName,
    lastName: lastNameParts.join(" "),
  };
};

const getAvatarSizeInBytes = (dataUri = "") => {
  const [, base64Payload = ""] = String(dataUri).split(",", 2);
  return Buffer.byteLength(base64Payload, "base64");
};

router.get("/all", async (req, res) => {
  try {
    const cachedPayload = getCachedPayload(userListCache);
    res.set("Cache-Control", "private, max-age=30, stale-while-revalidate=60");

    if (cachedPayload) {
      return res.json(cachedPayload);
    }

    const HottalkUser = await getHottalkUserModel();
    const users = await HottalkUser.find()
      .select(
        "userId firstName lastName email phone countryCode avatar points blocked isOnline lastSeenAt createdAt",
      )
      .sort({ isOnline: -1, lastSeenAt: -1, createdAt: -1 })
      .lean();

    const mappedUsers = users
      .map((user) => ({
        ...user,
        name:
          [user.firstName, user.lastName].filter(Boolean).join(" ").trim() ||
          "HotTalk User",
        isOnline: isRecordOnline(user),
      }))
      .sort(
        (left, right) =>
          Number(right.isOnline) - Number(left.isOnline) ||
          new Date(right.lastSeenAt || 0).getTime() -
            new Date(left.lastSeenAt || 0).getTime(),
      );

    const payload = {
      success: true,
      users: mappedUsers,
    };

    setCachedPayload(userListCache, payload, USER_LIST_CACHE_TTL_MS);
    res.json(payload);
  } catch (error) {
    const stalePayload = userListCache.payload;
    if (stalePayload?.success) {
      return res.json(stalePayload);
    }

    console.error("User list fetch error:", error);
    res.status(500).json({
      success: false,
      message: "Could not fetch users.",
    });
  }
});

router.put("/block/:id", async (req, res) => {
  try {
    const HottalkUser = await getHottalkUserModel();
    const blocked = Boolean(req.body?.blocked);
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID.",
      });
    }

    const update = blocked
      ? {
          blocked: true,
          isOnline: false,
          lastSeenAt: new Date(),
        }
      : {
          blocked: false,
        };

    const user = await HottalkUser.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    if (blocked) {
      await markRecordOffline(HottalkUser, user._id).catch(() => {});
    }

    res.json({
      success: true,
      blocked: user.blocked,
      isOnline: isRecordOnline(user),
    });
  } catch (error) {
    console.error("User block update error:", error);
    res.status(500).json({
      success: false,
      message: "Could not update the user status.",
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const HottalkUser = await getHottalkUserModel();
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID.",
      });
    }

    const user = await HottalkUser.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    res.json({
      success: true,
      message: "User deleted successfully.",
    });
  } catch (error) {
    console.error("User delete error:", error);
    res.status(500).json({
      success: false,
      message: "Could not delete the user.",
    });
  }
});

router.use(userProtect);

router.get("/", async (req, res) => {
  try {
    const HottalkUser = await getHottalkUserModel();
    const user = await HottalkUser.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User profile not found.",
      });
    }

    res.json({
      success: true,
      user: mapHottalkUserToClient(user),
    });
  } catch (error) {
    console.error("User profile fetch error:", error);
    res.status(500).json({
      success: false,
      message: "Could not fetch the user profile.",
    });
  }
});

router.post("/recharge", async (req, res) => {
  try {
    const HottalkUser = await getHottalkUserModel();
    const amountValue = Number(req.body?.amount);

    if (!Number.isFinite(amountValue) || amountValue <= 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid recharge amount.",
      });
    }

    const rechargeAmount = Math.round(amountValue);
    const user = await HottalkUser.findByIdAndUpdate(
      req.user._id,
      {
        $inc: {
          points: rechargeAmount,
        },
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User profile not found.",
      });
    }

    res.json({
      success: true,
      message: `Recharge successful. ${rechargeAmount} added to your balance.`,
      user: mapHottalkUserToClient(user),
    });
  } catch (error) {
    console.error("User recharge error:", error);
    res.status(500).json({
      success: false,
      message: "Could not complete the recharge.",
    });
  }
});

router.put("/", async (req, res) => {
  try {
    const HottalkUser = await getHottalkUserModel();
    const {
      email,
      phone,
      countryCode,
      avatar,
      firstName,
      lastName,
      name,
      gender,
      dob,
    } = req.body || {};

    if (
      email !== undefined ||
      phone !== undefined ||
      countryCode !== undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Email ID and phone number cannot be changed.",
      });
    }

    if (avatar !== undefined) {
      return res.status(400).json({
        success: false,
        message: "Use the avatar upload API to update profile photos.",
      });
    }

    const updates = {};

    if (name !== undefined) {
      const parsedName = splitName(name);

      if (!parsedName.firstName) {
        return res.status(400).json({
          success: false,
          message: "Name is required.",
        });
      }

      updates.firstName = parsedName.firstName;
      updates.lastName = parsedName.lastName;
    } else {
      if (firstName !== undefined) {
        const normalizedFirstName = String(firstName).trim();

        if (!normalizedFirstName) {
          return res.status(400).json({
            success: false,
            message: "First name cannot be empty.",
          });
        }

        updates.firstName = normalizedFirstName;
      }

      if (lastName !== undefined) {
        updates.lastName = String(lastName).trim();
      }
    }

    if (gender !== undefined) {
      const normalizedGender = String(gender).trim().toLowerCase();

      if (!ALLOWED_GENDERS.has(normalizedGender)) {
        return res.status(400).json({
          success: false,
          message: "Please provide a valid gender value.",
        });
      }

      updates.gender = normalizedGender;
    }

    if (dob !== undefined) {
      if (!dob) {
        updates.dob = null;
      } else {
        const parsedDob = new Date(dob);

        if (Number.isNaN(parsedDob.getTime())) {
          return res.status(400).json({
            success: false,
            message: "Please provide a valid date of birth.",
          });
        }

        updates.dob = parsedDob;
      }
    }

    if (Object.keys(updates).length === 0) {
      const user = await HottalkUser.findById(req.user._id);

      return res.json({
        success: true,
        message: "No editable profile fields were changed.",
        user: mapHottalkUserToClient(user),
      });
    }

    const user = await HottalkUser.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      message: "Profile updated successfully.",
      user: mapHottalkUserToClient(user),
    });
  } catch (error) {
    console.error("User profile update error:", error);
    res.status(500).json({
      success: false,
      message: "Could not update the user profile.",
    });
  }
});

router.put("/avatar", async (req, res) => {
  try {
    const HottalkUser = await getHottalkUserModel();
    const nextAvatar = req.body?.avatar;

    if (typeof nextAvatar !== "string") {
      return res.status(400).json({
        success: false,
        message: "Avatar must be provided as a string.",
      });
    }

    const normalizedAvatar = nextAvatar.trim();

    if (normalizedAvatar) {
      if (!AVATAR_DATA_URI_PATTERN.test(normalizedAvatar)) {
        return res.status(400).json({
          success: false,
          message: "Only PNG, JPG, JPEG, WEBP, and GIF images are allowed.",
        });
      }

      if (getAvatarSizeInBytes(normalizedAvatar) > MAX_AVATAR_BYTES) {
        return res.status(400).json({
          success: false,
          message: "Image too large. Please upload an image up to 2MB.",
        });
      }
    }

    const user = await HottalkUser.findByIdAndUpdate(
      req.user._id,
      { avatar: normalizedAvatar },
      { new: true, runValidators: true },
    );

    res.json({
      success: true,
      message: normalizedAvatar
        ? "Profile photo uploaded successfully."
        : "Profile photo removed successfully.",
      user: mapHottalkUserToClient(user),
    });
  } catch (error) {
    console.error("User avatar update error:", error);
    res.status(500).json({
      success: false,
      message: "Could not update the profile photo.",
    });
  }
});

export default router;
