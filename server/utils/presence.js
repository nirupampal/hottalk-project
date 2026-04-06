// import User from "../models/User.js";

// export const markRecordOnline = (Model, userId) =>
//   Model.findByIdAndUpdate(
//     userId,
//     {
//       isOnline: true,
//       lastSeenAt: new Date(),
//     },
//     { new: true }
//   );

// export const markRecordOffline = (Model, userId) =>
//   Model.findByIdAndUpdate(
//     userId,
//     {
//       isOnline: false,
//       lastSeenAt: new Date(),
//     },
//     { new: true }
//   );

// export const isRecordOnline = (user, { now = Date.now() } = {}) => {
//   void now;
//   return Boolean(user && !user.blocked && user.isOnline);
// };

// export const markUserOnline = async (userId) =>
//   markRecordOnline(User, userId);

// export const markUserOffline = async (userId) =>
//   markRecordOffline(User, userId);

// export const isUserOnline = (user) => isRecordOnline(user);

//v2
// presence.js — fixed import path (was ../models/User.js, now ./User.js)
import User from "../models/User.js";

export const markRecordOnline = (Model, userId) =>
  Model.findByIdAndUpdate(
    userId,
    {
      isOnline: true,
      lastSeenAt: new Date(),
    },
    { new: true },
  );

export const markRecordOffline = (Model, userId) =>
  Model.findByIdAndUpdate(
    userId,
    {
      isOnline: false,
      lastSeenAt: new Date(),
    },
    { new: true },
  );

export const isRecordOnline = (user, { now = Date.now() } = {}) => {
  void now;
  return Boolean(user && !user.blocked && user.isOnline);
};

export const markUserOnline = async (userId) => markRecordOnline(User, userId);

export const markUserOffline = async (userId) =>
  markRecordOffline(User, userId);

export const isUserOnline = (user) => isRecordOnline(user);
