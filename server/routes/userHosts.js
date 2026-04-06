// import mongoose from "mongoose";
// import { Router } from "express";
// import userProtect from "../middleware/userAuth.js";
// import User from "../models/User.js";
// import Upload from "../models/Upload.js";
// import { isUserOnline } from "../utils/presence.js";

// const router = Router();
// const HOST_MEDIA_TYPES = ["image", "video", "audition"];

// const calculateAge = (dob) => {
//   if (!dob) {
//     return null;
//   }

//   const parsedDob = new Date(dob);

//   if (Number.isNaN(parsedDob.getTime())) {
//     return null;
//   }

//   const now = new Date();
//   let age = now.getFullYear() - parsedDob.getFullYear();
//   const hasHadBirthdayThisYear =
//     now.getMonth() > parsedDob.getMonth() ||
//     (now.getMonth() === parsedDob.getMonth() &&
//       now.getDate() >= parsedDob.getDate());

//   if (!hasHadBirthdayThisYear) {
//     age -= 1;
//   }

//   return age >= 0 ? age : null;
// };

// const buildHostName = (user) => {
//   const fullName = [user.firstName, user.lastName].filter(Boolean).join(" ").trim();

//   return fullName || user.username || "HotTalk Host";
// };

// const buildUploadPayload = (upload) => ({
//   id: String(upload._id),
//   type: upload.type,
//   originalName: upload.originalName,
//   mimeType: upload.mimeType,
//   size: upload.size,
//   createdAt: upload.createdAt,
//   url: `/api/uploads/public/${upload._id}`,
// });

// const groupUploadsByUserId = (uploads) =>
//   uploads.reduce((groupedUploads, upload) => {
//     const userId = String(upload.userId);

//     if (!groupedUploads.has(userId)) {
//       groupedUploads.set(userId, {
//         images: [],
//         videos: [],
//         auditionVideos: [],
//       });
//     }

//     const userUploads = groupedUploads.get(userId);
//     const uploadPayload = buildUploadPayload(upload);

//     if (upload.type === "image") {
//       userUploads.images.push(uploadPayload);
//     } else {
//       userUploads.videos.push(uploadPayload);

//       if (upload.type === "audition") {
//         userUploads.auditionVideos.push(uploadPayload);
//       }
//     }

//     return groupedUploads;
//   }, new Map());

// const buildHostPayload = (user, uploadsByUserId) => {
//   const groupedUploads = uploadsByUserId.get(String(user._id)) || {
//     images: [],
//     videos: [],
//     auditionVideos: [],
//   };
//   const online = !user.blocked && isUserOnline(user);
//   const age = calculateAge(user.dob);
//   const primaryVideo =
//     groupedUploads.auditionVideos[0] || groupedUploads.videos[0] || null;

//   return {
//     id: String(user._id),
//     username: user.username || "",
//     name: buildHostName(user),
//     firstName: user.firstName || "",
//     lastName: user.lastName || "",
//     avatar: user.avatar || "",
//     bio: user.bio || "",
//     hobbies: user.hobbies || "",
//     gender: user.gender || "",
//     age,
//     isOnline: online,
//     status: online ? "online" : "offline",
//     statusLabel: online ? "Online" : "Offline",
//     lastSeenAt: user.lastSeenAt || null,
//     images: groupedUploads.images,
//     videos: groupedUploads.videos,
//     auditionVideos: groupedUploads.auditionVideos,
//     primaryVideo,
//     coverImage: groupedUploads.images[0] || null,
//     mediaCounts: {
//       images: groupedUploads.images.length,
//       videos: groupedUploads.videos.length,
//       auditionVideos: groupedUploads.auditionVideos.length,
//     },
//   };
// };

// const buildHostSummary = (host) => ({
//   id: host.id,
//   username: host.username,
//   name: host.name,
//   avatar: host.avatar,
//   age: host.age,
//   isOnline: host.isOnline,
//   status: host.status,
//   statusLabel: host.statusLabel,
//   lastSeenAt: host.lastSeenAt,
//   primaryVideo: host.primaryVideo,
//   coverImage: host.coverImage,
//   mediaCounts: host.mediaCounts,
// });

// const getHostsWithUploads = async (hostFilter = {}, userId = null) => {
//   const query = {
//     blocked: false,
//     ...hostFilter,
//   };

//   const users = userId
//     ? await User.findOne(query)
//         .select(
//           "firstName lastName username avatar bio hobbies dob gender blocked isOnline lastSeenAt createdAt"
//         )
//         .lean()
//     : await User.find(query)
//         .select(
//           "firstName lastName username avatar bio hobbies dob gender blocked isOnline lastSeenAt createdAt"
//         )
//         .sort({ isOnline: -1, lastSeenAt: -1, createdAt: -1 })
//         .lean();

//   const userList = Array.isArray(users) ? users : users ? [users] : [];

//   if (!userList.length) {
//     return userId ? null : [];
//   }

//   const uploads = await Upload.find(
//     {
//       userId: { $in: userList.map((user) => user._id) },
//       type: { $in: HOST_MEDIA_TYPES },
//     },
//     { data: 0 }
//   )
//     .sort({ createdAt: -1 })
//     .lean();

//   const uploadsByUserId = groupUploadsByUserId(uploads);
//   const hosts = userList
//     .map((user) => buildHostPayload(user, uploadsByUserId))
//     .sort(
//       (left, right) =>
//         Number(right.isOnline) - Number(left.isOnline) ||
//         new Date(right.lastSeenAt || 0).getTime() - new Date(left.lastSeenAt || 0).getTime()
//     );

//   return userId ? hosts[0] : hosts;
// };

// router.get("/", userProtect, async (req, res) => {
//   try {
//     res.set("Cache-Control", "no-store");
//     const hosts = await getHostsWithUploads();

//     res.json({
//       success: true,
//       hosts: hosts.map(buildHostSummary),
//     });
//   } catch (error) {
//     console.error("Get user hosts error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Could not load hosts.",
//     });
//   }
// });

// router.get("/:hostId", userProtect, async (req, res) => {
//   try {
//     res.set("Cache-Control", "no-store");
//     const { hostId } = req.params;

//     if (!mongoose.isValidObjectId(hostId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid host ID.",
//       });
//     }

//     const host = await getHostsWithUploads({ _id: hostId }, hostId);

//     if (!host) {
//       return res.status(404).json({
//         success: false,
//         message: "Host not found.",
//       });
//     }

//     res.json({
//       success: true,
//       host,
//     });
//   } catch (error) {
//     console.error("Get user host detail error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Could not load host details.",
//     });
//   }
// });

// export default router;

//user-video call
import mongoose from "mongoose";
import { Router } from "express";
import userProtect from "../middleware/userAuth.js";
import User from "../models/User.js";
import Upload from "../models/Upload.js";
import { isUserOnline } from "../utils/presence.js";

const router = Router();
const HOST_MEDIA_TYPES = ["image", "video", "audition"];
const HOST_LIST_SELECT =
  "firstName lastName username avatar bio hobbies dob gender blocked isOnline lastSeenAt createdAt";
const HOST_LIST_CACHE_TTL_MS = 60 * 1000; // ← Increased from 15s to 60s for better cache hit rate
const HOST_DETAIL_CACHE_TTL_MS = 60 * 1000; // ← Increased from 15s to 60s
const HOST_LIST_LIMIT = Number(process.env.USER_HOSTS_LIST_LIMIT || 200);

const hostListCache = {
  expiresAt: 0,
  payload: null,
};

const hostDetailCache = new Map();

const getCachedPayload = (cacheEntry) =>
  cacheEntry && cacheEntry.expiresAt > Date.now() ? cacheEntry.payload : null;

const setCachedPayload = (cacheEntry, payload, ttlMs) => {
  cacheEntry.expiresAt = Date.now() + ttlMs;
  cacheEntry.payload = payload;
  return payload;
};

const calculateAge = (dob) => {
  if (!dob) {
    return null;
  }

  const parsedDob = new Date(dob);

  if (Number.isNaN(parsedDob.getTime())) {
    return null;
  }

  const now = new Date();
  let age = now.getFullYear() - parsedDob.getFullYear();
  const hasHadBirthdayThisYear =
    now.getMonth() > parsedDob.getMonth() ||
    (now.getMonth() === parsedDob.getMonth() &&
      now.getDate() >= parsedDob.getDate());

  if (!hasHadBirthdayThisYear) {
    age -= 1;
  }

  return age >= 0 ? age : null;
};

const buildHostName = (user) => {
  const fullName = [user.firstName, user.lastName]
    .filter(Boolean)
    .join(" ")
    .trim();

  return fullName || user.username || "HotTalk Host";
};

const buildUploadPayload = (upload) => ({
  id: String(upload._id),
  type: upload.type,
  originalName: upload.originalName,
  mimeType: upload.mimeType,
  size: upload.size,
  createdAt: upload.createdAt,
  url: `/api/uploads/public/${upload._id}`,
});

const groupUploadsByUserId = (uploads) =>
  uploads.reduce((groupedUploads, upload) => {
    const userId = String(upload.userId);

    if (!groupedUploads.has(userId)) {
      groupedUploads.set(userId, {
        images: [],
        videos: [],
        auditionVideos: [],
      });
    }

    const userUploads = groupedUploads.get(userId);
    const uploadPayload = buildUploadPayload(upload);

    if (upload.type === "image") {
      userUploads.images.push(uploadPayload);
    } else {
      userUploads.videos.push(uploadPayload);

      if (upload.type === "audition") {
        userUploads.auditionVideos.push(uploadPayload);
      }
    }

    return groupedUploads;
  }, new Map());

const buildHostPayload = (user, uploadsByUserId) => {
  const groupedUploads = uploadsByUserId.get(String(user._id)) || {
    images: [],
    videos: [],
    auditionVideos: [],
  };
  const online = !user.blocked && isUserOnline(user);
  const age = calculateAge(user.dob);
  const primaryVideo =
    groupedUploads.auditionVideos[0] || groupedUploads.videos[0] || null;

  return {
    id: String(user._id),
    username: user.username || "",
    name: buildHostName(user),
    firstName: user.firstName || "",
    lastName: user.lastName || "",
    avatar: user.avatar || "",
    bio: user.bio || "",
    hobbies: user.hobbies || "",
    gender: user.gender || "",
    age,
    isOnline: online,
    status: online ? "online" : "offline",
    statusLabel: online ? "Online" : "Offline",
    lastSeenAt: user.lastSeenAt || null,
    images: groupedUploads.images,
    videos: groupedUploads.videos,
    auditionVideos: groupedUploads.auditionVideos,
    primaryVideo,
    coverImage: groupedUploads.images[0] || null,
    mediaCounts: {
      images: groupedUploads.images.length,
      videos: groupedUploads.videos.length,
      auditionVideos: groupedUploads.auditionVideos.length,
    },
  };
};

const buildHostSummary = (host) => ({
  id: host.id,
  username: host.username,
  name: host.name,
  avatar: host.avatar,
  age: host.age,
  isOnline: host.isOnline,
  status: host.status,
  statusLabel: host.statusLabel,
  lastSeenAt: host.lastSeenAt,
  primaryVideo: host.primaryVideo,
  coverImage: host.coverImage,
  mediaCounts: host.mediaCounts,
});

const buildHostSummaryFromUser = (user, mediaSummary = {}) => {
  const images = mediaSummary.images || [];
  const videos = mediaSummary.videos || [];
  const auditionVideos = mediaSummary.auditionVideos || [];
  const online = !user.blocked && isUserOnline(user);
  const age = calculateAge(user.dob);
  const primaryVideo = auditionVideos[0] || videos[0] || null;

  return {
    id: String(user._id),
    username: user.username || "",
    name: buildHostName(user),
    avatar: user.avatar || "",
    age,
    isOnline: online,
    status: online ? "online" : "offline",
    statusLabel: online ? "Online" : "Offline",
    lastSeenAt: user.lastSeenAt || null,
    primaryVideo,
    coverImage: images[0] || null,
    mediaCounts: {
      images: Number(mediaSummary.imageCount) || 0,
      videos: Number(mediaSummary.videoCount) || 0,
      auditionVideos: Number(mediaSummary.auditionVideoCount) || 0,
    },
  };
};

const getHostListSummaries = async (hostFilter = {}) => {
  const users = await User.find({
    blocked: false,
    ...hostFilter,
  })
    .select(HOST_LIST_SELECT)
    .sort({ isOnline: -1, lastSeenAt: -1, createdAt: -1 })
    .limit(HOST_LIST_LIMIT)
    .lean();

  if (!users.length) {
    return [];
  }

  const userIds = users.map((user) => user._id);
  const uploadStats = await Upload.aggregate([
    {
      $match: {
        userId: { $in: userIds },
        type: { $in: HOST_MEDIA_TYPES },
      },
    },
    { $sort: { createdAt: -1 } },
    {
      $group: {
        _id: {
          userId: "$userId",
          type: "$type",
        },
        count: { $sum: 1 },
        firstUpload: {
          $first: {
            _id: "$_id",
            type: "$type",
            originalName: "$originalName",
            mimeType: "$mimeType",
            size: "$size",
            createdAt: "$createdAt",
          },
        },
      },
    },
    { $limit: userIds.length * 3 },
  ]).allowDiskUse(true);

  const mediaSummaryByUserId = new Map();

  uploadStats.forEach((item) => {
    const userId = String(item?._id?.userId || "");
    const type = String(item?._id?.type || "");

    if (!userId || !type) {
      return;
    }

    const existing = mediaSummaryByUserId.get(userId) || {
      imageCount: 0,
      videoOnlyCount: 0,
      auditionVideoCount: 0,
      firstImage: null,
      firstVideo: null,
      firstAudition: null,
    };

    if (type === "image") {
      existing.imageCount = Number(item.count) || 0;
      existing.firstImage = item.firstUpload || null;
    } else if (type === "video") {
      existing.videoOnlyCount = Number(item.count) || 0;
      existing.firstVideo = existing.firstVideo || item.firstUpload || null;
    } else if (type === "audition") {
      existing.auditionVideoCount = Number(item.count) || 0;
      existing.firstAudition = item.firstUpload || null;
      existing.firstVideo = existing.firstVideo || item.firstUpload || null;
    }

    mediaSummaryByUserId.set(userId, existing);
  });

  return users.map((user) =>
    buildHostSummaryFromUser(user, (() => {
      const summary = mediaSummaryByUserId.get(String(user._id));
      if (!summary) {
        return undefined;
      }

      return {
        imageCount: summary.imageCount,
        videoCount: summary.videoOnlyCount + summary.auditionVideoCount,
        auditionVideoCount: summary.auditionVideoCount,
        images: summary.firstImage ? [buildUploadPayload(summary.firstImage)] : [],
        videos: summary.firstVideo ? [buildUploadPayload(summary.firstVideo)] : [],
        auditionVideos: summary.firstAudition
          ? [buildUploadPayload(summary.firstAudition)]
          : [],
      };
    })()),
  );
};

const getHostsWithUploads = async (hostFilter = {}, userId = null) => {
  const query = {
    blocked: false,
    ...hostFilter,
  };

  const users = userId
    ? await User.findOne(query)
        .select(HOST_LIST_SELECT)
        .lean()
    : await User.find(query)
        .select(HOST_LIST_SELECT)
        .sort({ isOnline: -1, lastSeenAt: -1, createdAt: -1 })
        .lean();

  const userList = Array.isArray(users) ? users : users ? [users] : [];

  if (!userList.length) {
    return userId ? null : [];
  }

  const uploads = await Upload.find(
    {
      userId: { $in: userList.map((user) => user._id) },
      type: { $in: HOST_MEDIA_TYPES },
    },
    { data: 0 },
  )
    .sort({ createdAt: -1 })
    .limit(userId ? 20 : 300)
    .lean();

  const uploadsByUserId = groupUploadsByUserId(uploads);
  const hosts = userList
    .map((user) => buildHostPayload(user, uploadsByUserId))
    .sort(
      (left, right) =>
        Number(right.isOnline) - Number(left.isOnline) ||
        new Date(right.lastSeenAt || 0).getTime() -
          new Date(left.lastSeenAt || 0).getTime(),
    );

  return userId ? hosts[0] : hosts;
};

router.get("/", userProtect, async (req, res) => {
  try {
    const cachedPayload = getCachedPayload(hostListCache);

    res.set("Cache-Control", "private, max-age=30, stale-while-revalidate=60"); // ← Increased from 15 to 30 (stale 60s)

    if (cachedPayload) {
      return res.json(cachedPayload);
    }

    const hosts = await getHostListSummaries();
    const payload = {
      success: true,
      hosts,
    };

    setCachedPayload(hostListCache, payload, HOST_LIST_CACHE_TTL_MS);
    res.json(payload);
  } catch (error) {
    const stalePayload = hostListCache.payload;
    if (stalePayload?.success) {
      return res.json(stalePayload);
    }

    console.error("Get user hosts error:", error);
    res.status(500).json({
      success: false,
      message: "Could not load hosts.",
    });
  }
});

router.get("/:hostId", userProtect, async (req, res) => {
  try {
    const { hostId } = req.params;

    const cachedPayload = getCachedPayload(hostDetailCache.get(hostId));

    res.set("Cache-Control", "private, max-age=30, stale-while-revalidate=60"); // ← Increased for better hit rate

    if (cachedPayload) {
      return res.json(cachedPayload);
    }

    if (!mongoose.isValidObjectId(hostId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid host ID.",
      });
    }

    const host = await getHostsWithUploads({ _id: hostId }, hostId);

    if (!host) {
      return res.status(404).json({
        success: false,
        message: "Host not found.",
      });
    }

    const payload = {
      success: true,
      host,
    };

    hostDetailCache.set(hostId, {
      expiresAt: Date.now() + HOST_DETAIL_CACHE_TTL_MS,
      payload,
    });

    res.json(payload);
  } catch (error) {
    console.error("Get user host detail error:", error);
    res.status(500).json({
      success: false,
      message: "Could not load host details.",
    });
  }
});

export default router;
