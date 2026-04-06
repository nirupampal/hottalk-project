// //v2
// import { Router } from "express";
// import multer from "multer";
// import Upload from "../models/Upload.js";
// import User from "../models/User.js";
// import BankDetails from "../models/BankDetails.js";
// import protect from "../middleware/auth.js";

// const router = Router();

// // Multer (memory storage)
// const storage = multer.memoryStorage();
// const upload = multer({
//   storage,
//   limits: { fileSize: 200 * 1024 * 1024 }, // 200MB
// });

// // ─── UPLOAD FILES ─────────────────────────────
// router.post("/", protect, (req, res) => {
//   upload.array("files", 20)(req, res, async (err) => {
//     try {
//       if (err) {
//         console.log("UPLOAD ERROR:", err.message);
//         return res.status(400).json({
//           success: false,
//           message: err.message,
//         });
//       }

//       console.log("USER:", req.user);
//       console.log("FILES:", req.files);
//       console.log("BODY:", req.body);

//       const { type } = req.body;

//       const validTypes = [
//         "image",
//         "video",
//         "document",
//         "audition",
//         "aadhaar_front",
//         "aadhaar_back",
//         "voter_front",
//         "voter_back",
//         "pan_front",
//         "pan_back",
//         "passbook",
//       ];

//       if (!type || !validTypes.includes(type)) {
//         return res.status(400).json({
//           success: false,
//           message: "Invalid upload type",
//         });
//       }

//       if (!req.files || req.files.length === 0) {
//         return res.status(400).json({
//           success: false,
//           message: "No files provided",
//         });
//       }

//       const userId = req.user?._id;
//       if (!userId) {
//         return res.status(401).json({
//           success: false,
//           message: "Unauthorized (user missing)",
//         });
//       }

//       const savedUploads = [];

//       for (const file of req.files) {
//         const newUpload = new Upload({
//           userId,
//           type,
//           filename: `${Date.now()}-${file.originalname}`,
//           originalName: file.originalname,
//           mimeType: file.mimetype,
//           size: file.size,
//           data: file.buffer,
//         });

//         await newUpload.save();

//         savedUploads.push({
//           _id: newUpload._id,
//           type: newUpload.type,
//           originalName: newUpload.originalName,
//           mimeType: newUpload.mimeType,
//           size: newUpload.size,
//           createdAt: newUpload.createdAt,
//         });
//       }

//       const statusTypeMap = {
//         image: "image",
//         video: "video",
//         document: "docs",
//         audition: "audition",
//       };

//       const statusKey = statusTypeMap[type];

//       if (statusKey) {
//         await User.findByIdAndUpdate(userId, {
//           [`uploadStatus.${statusKey}`]: "Uploaded",
//         });
//       }

//       res.json({
//         success: true,
//         message: `${savedUploads.length} file(s) saved in MongoDB`,
//         uploads: savedUploads,
//       });
//     } catch (error) {
//       console.error("UPLOAD ERROR:", error);
//       res.status(500).json({
//         success: false,
//         message: "Server error during upload",
//       });
//     }
//   });
// });

// // ─── GET SINGLE FILE ─────────────────────────
// router.get("/file/:id", protect, async (req, res) => {
//   try {
//     const uploadDoc = await Upload.findOne({
//       _id: req.params.id,
//       userId: req.user._id,
//     });

//     if (!uploadDoc) {
//       return res.status(404).json({
//         success: false,
//         message: "File not found",
//       });
//     }

//     res.json({
//       success: true,
//       upload: uploadDoc,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// });

// // ─── PUBLIC FILE BY ID (NO AUTH) ──────────────────────────────────────────
// router.get("/public/:id", async (req, res) => {
//   try {
//     const uploadDoc = await Upload.findById(req.params.id);
//     if (!uploadDoc) {
//       return res.status(404).json({
//         success: false,
//         message: "File not found",
//       });
//     }

//     res.setHeader(
//       "Content-Type",
//       uploadDoc.mimeType || "application/octet-stream",
//     );
//     res.setHeader(
//       "Content-Disposition",
//       `inline; filename="${uploadDoc.originalName || "file"}"`,
//     );
//     return res.send(uploadDoc.data);
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// });

// // ─── DASHBOARD: GET USER UPLOADS + BANK DETAILS (NO AUTH) ─────────────────
// router.get("/dashboard/user/:userId", async (req, res) => {
//   try {
//     const uploads = await Upload.find(
//       { userId: req.params.userId },
//       { data: 0 },
//     ).sort({ createdAt: -1 });

//     const bank = await BankDetails.findOne({
//       userId: req.params.userId,
//     }).select("holderName bankName accountNumber ifsc accountType");

//     res.json({
//       success: true,
//       uploads,
//       bank,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// });

// router.get("/:type", protect, async (req, res) => {
//   try {
//     const uploads = await Upload.find(
//       { userId: req.user._id, type: req.params.type },
//       { data: 0 },
//     ).sort({ createdAt: -1 });

//     res.json({
//       success: true,
//       uploads,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// });

// // ─── DELETE FILE ─────────────────────────────
// router.delete("/:id", protect, async (req, res) => {
//   try {
//     const uploadDoc = await Upload.findOneAndDelete({
//       _id: req.params.id,
//       userId: req.user._id,
//     });

//     if (!uploadDoc) {
//       return res.status(404).json({
//         success: false,
//         message: "File not found",
//       });
//     }

//     // Check remaining uploads of same type
//     const remaining = await Upload.countDocuments({
//       userId: req.user._id,
//       type: uploadDoc.type,
//     });

//     const statusTypeMap = {
//       image: "image",
//       video: "video",
//       document: "docs",
//       audition: "audition",
//     };

//     const statusKey = statusTypeMap[uploadDoc.type];

//     if (statusKey && remaining === 0) {
//       await User.findByIdAndUpdate(req.user._id, {
//         [`uploadStatus.${statusKey}`]: "Pending",
//       });
//     }

//     res.json({
//       success: true,
//       message: "File deleted successfully",
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// });

// export default router;
//v3 v4
// routes/uploads.js
import { Router } from "express";
import multer from "multer";
import Upload from "../models/Upload.js";
import User from "../models/User.js";
import BankDetails from "../models/BankDetails.js";
import protect from "../middleware/auth.js";

const router = Router();

// Multer (memory storage)
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 200 * 1024 * 1024 }, // 200 MB
});

// ─── UPLOAD FILES ──────────────────────────────────────────────────────────────
router.post("/", protect, (req, res) => {
  upload.array("files", 20)(req, res, async (err) => {
    try {
      if (err) {
        console.log("UPLOAD ERROR:", err.message);
        return res.status(400).json({
          success: false,
          message: err.message,
        });
      }

      console.log("USER:", req.user);
      console.log("FILES:", req.files);
      console.log("BODY:", req.body);

      const { type } = req.body;

      const validTypes = [
        "image",
        "video",
        "document",
        "audition",
        "aadhaar_front",
        "aadhaar_back",
        "voter_front",
        "voter_back",
        "pan_front",
        "pan_back",
        "passbook",
      ];

      if (!type || !validTypes.includes(type)) {
        return res.status(400).json({
          success: false,
          message: "Invalid upload type",
        });
      }

      if (!req.files || req.files.length === 0) {
        return res.status(400).json({
          success: false,
          message: "No files provided",
        });
      }

      const userId = req.user?._id;
      if (!userId) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized (user missing)",
        });
      }

      const savedUploads = [];

      for (const file of req.files) {
        const newUpload = new Upload({
          userId,
          type,
          filename: `${Date.now()}-${file.originalname}`,
          originalName: file.originalname,
          mimeType: file.mimetype,
          size: file.size,
          data: file.buffer,
        });

        await newUpload.save();

        savedUploads.push({
          _id: newUpload._id,
          type: newUpload.type,
          originalName: newUpload.originalName,
          mimeType: newUpload.mimeType,
          size: newUpload.size,
          createdAt: newUpload.createdAt,
        });
      }

      const statusTypeMap = {
        image: "image",
        video: "video",
        document: "docs",
        audition: "audition",
      };

      const statusKey = statusTypeMap[type];
      if (statusKey) {
        await User.findByIdAndUpdate(userId, {
          [`uploadStatus.${statusKey}`]: "Uploaded",
        });
      }

      res.json({
        success: true,
        message: `${savedUploads.length} file(s) saved in MongoDB`,
        uploads: savedUploads,
      });
    } catch (error) {
      console.error("UPLOAD ERROR:", error);
      res.status(500).json({
        success: false,
        message: "Server error during upload",
      });
    }
  });
});

// ─── GET SINGLE FILE (authenticated) ──────────────────────────────────────────
router.get("/file/:id", protect, async (req, res) => {
  try {
    const uploadDoc = await Upload.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!uploadDoc) {
      return res.status(404).json({
        success: false,
        message: "File not found",
      });
    }

    res.json({
      success: true,
      upload: uploadDoc,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ─── PUBLIC FILE BY ID — with HTTP Range / 206 Partial Content support ────────
//
// FIX: The old version used `res.send(uploadDoc.data)` which sent the entire
// binary in a single 200 response with no Range support.
//
// HTML <video> elements REQUIRE the server to handle "Range" requests so the
// browser can:
//   • Seek to any position in the video without downloading the whole file
//   • Start playback immediately (progressive download)
//   • Show the scrub bar correctly
//
// Without Range support the browser either shows a blank black video player
// or refuses to play the file entirely (especially on Chrome/Safari).
//
// This implementation:
//   1. Always sets  Accept-Ranges: bytes  so the browser knows we support it.
//   2. When the request has a Range header → responds 206 Partial Content
//      with only the requested byte slice.
//   3. When there is no Range header (e.g. direct download) → responds 200
//      with the full file, exactly as before.
// ──────────────────────────────────────────────────────────────────────────────
router.get("/public/:id", async (req, res) => {
  try {
    const uploadDoc = await Upload.findById(req.params.id);

    if (!uploadDoc) {
      return res.status(404).json({
        success: false,
        message: "File not found",
      });
    }

    const fileBuffer = uploadDoc.data; // Buffer stored in MongoDB
    const totalBytes = fileBuffer.length;
    const mimeType = uploadDoc.mimeType || "application/octet-stream";
    const fileName = uploadDoc.originalName || "file";

    // Always advertise Range support — required for <video> seek to work
    res.setHeader("Accept-Ranges", "bytes");
    res.setHeader("Content-Type", mimeType);
    res.setHeader("Content-Disposition", `inline; filename="${fileName}"`);

    const rangeHeader = req.headers.range;

    if (rangeHeader) {
      // ── Partial Content (206) ─────────────────────────────────────────────
      // Range header format:  "bytes=<start>-<end>"
      // <end> may be omitted, meaning "to the end of the file"
      const [startStr, endStr] = rangeHeader.replace(/bytes=/, "").split("-");

      const start = parseInt(startStr, 10);

      // If end is missing or invalid, default to the last byte
      const end =
        endStr && endStr.trim() !== ""
          ? Math.min(parseInt(endStr, 10), totalBytes - 1)
          : totalBytes - 1;

      // Guard against a malformed / out-of-range request
      if (
        Number.isNaN(start) ||
        Number.isNaN(end) ||
        start > end ||
        start < 0 ||
        end >= totalBytes
      ) {
        res.setHeader("Content-Range", `bytes */${totalBytes}`);
        return res.status(416).json({
          success: false,
          message: "Range Not Satisfiable",
        });
      }

      const chunkSize = end - start + 1;

      res.status(206);
      res.setHeader("Content-Range", `bytes ${start}-${end}/${totalBytes}`);
      res.setHeader("Content-Length", chunkSize);

      // slice() on a Node.js Buffer returns a view (no copy) — efficient
      return res.end(fileBuffer.slice(start, end + 1));
    }

    // ── Full file (200) ───────────────────────────────────────────────────────
    // No Range header — send the whole thing (e.g. direct download link)
    res.setHeader("Content-Length", totalBytes);
    return res.end(fileBuffer);
  } catch (error) {
    console.error("PUBLIC FILE SERVE ERROR:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ─── DASHBOARD: GET USER UPLOADS + BANK DETAILS (no auth) ─────────────────────
router.get("/dashboard/user/:userId", async (req, res) => {
  try {
    const uploads = await Upload.find(
      { userId: req.params.userId },
      { data: 0 }, // exclude binary payload from list response
    ).sort({ createdAt: -1 });

    const bank = await BankDetails.findOne({
      userId: req.params.userId,
    }).select("holderName bankName accountNumber ifsc accountType");

    res.json({ success: true, uploads, bank });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ─── LIST UPLOADS BY TYPE (authenticated) ─────────────────────────────────────
router.get("/:type", protect, async (req, res) => {
  try {
    const uploads = await Upload.find(
      { userId: req.user._id, type: req.params.type },
      { data: 0 },
    ).sort({ createdAt: -1 });

    res.json({ success: true, uploads });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ─── DELETE FILE ───────────────────────────────────────────────────────────────
router.delete("/:id", protect, async (req, res) => {
  try {
    const uploadDoc = await Upload.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!uploadDoc) {
      return res.status(404).json({
        success: false,
        message: "File not found",
      });
    }

    // If this was the last file of its type, revert the upload status flag
    const remaining = await Upload.countDocuments({
      userId: req.user._id,
      type: uploadDoc.type,
    });

    const statusTypeMap = {
      image: "image",
      video: "video",
      document: "docs",
      audition: "audition",
    };

    const statusKey = statusTypeMap[uploadDoc.type];
    if (statusKey && remaining === 0) {
      await User.findByIdAndUpdate(req.user._id, {
        [`uploadStatus.${statusKey}`]: "Pending",
      });
    }

    res.json({ success: true, message: "File deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
