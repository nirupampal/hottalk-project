// const USER_AUTH_API_BASE = "/api/user-auth";
// const USER_HOSTS_API_BASE = "/api/user-hosts";
// const USER_PROFILE_API_BASE = "/api/user-profile";
// const USER_TOKEN_KEY = "hottalk_user_token";
// const USER_PROFILE_KEY = "hottalkProfile";
// const USER_POINTS_KEY = "hottalkPoints";
// const USER_OTP_SESSION_KEY = "hottalkUserOtpSession";

// const genderLabels = {
//   male: "Male",
//   female: "Female",
//   others: "Others",
// };

// export const DEFAULT_USER_PROFILE = {
//   userId: "",
//   firstName: "",
//   lastName: "",
//   name: "HotTalk User",
//   age: "",
//   gender: "",
//   phone: "",
//   email: "",
//   avatar: "",
//   dob: "",
// };

// const getUserToken = () => {
//   try {
//     return window.localStorage.getItem(USER_TOKEN_KEY) || "";
//   } catch {
//     return "";
//   }
// };

// const sendJsonBeacon = (path, payload = {}) => {
//   if (
//     typeof navigator === "undefined" ||
//     typeof navigator.sendBeacon !== "function"
//   ) {
//     return false;
//   }

//   try {
//     const body = new Blob([JSON.stringify(payload)], {
//       type: "application/json",
//     });

//     return navigator.sendBeacon(path, body);
//   } catch {
//     return false;
//   }
// };

// const sendOfflinePresenceBeacon = (basePath, token) => {
//   if (sendJsonBeacon(`${basePath}/presence/offline`, token ? { token } : {})) {
//     return true;
//   }

//   fetch(`${basePath}/presence/offline`, {
//     method: "POST",
//     headers: {
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     },
//     credentials: "include",
//     keepalive: true,
//   }).catch(() => {});

//   return false;
// };

// const normalizeUserProfile = (user = {}) => {
//   const fallbackName = [user.firstName, user.lastName].filter(Boolean).join(" ").trim();

//   return {
//     ...DEFAULT_USER_PROFILE,
//     userId: user.userId || "",
//     firstName: user.firstName || "",
//     lastName: user.lastName || "",
//     name: user.name || fallbackName || DEFAULT_USER_PROFILE.name,
//     age: user.age || "",
//     gender: genderLabels[user.gender] || user.gender || "",
//     phone: user.phone || "",
//     email: user.email || "",
//     avatar: user.avatar || "",
//     dob: user.dob ? String(user.dob).slice(0, 10) : "",
//   };
// };

// const apiFetch = async (basePath, endpoint = "", options = {}) => {
//   const token = getUserToken();
//   const method = options.method || "GET";
//   const response = await fetch(`${basePath}${endpoint}`, {
//     method,
//     headers: {
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//       ...(options.headers || {}),
//     },
//     credentials: "include",
//     cache: options.cache,
//     body: options.body,
//   });

//   let data;
//   try {
//     data = await response.json();
//   } catch {
//     data = {};
//   }

//   if (!response.ok) {
//     if (response.status === 403 && data?.message === "Your account has been blocked.") {
//       try {
//         window.localStorage.setItem("hottalk_user_blocked_message", data.message);
//       } catch {
//         // Ignore storage failures.
//       }

//       clearUserSession();
//     }

//     const error = new Error(data.message || "Something went wrong");
//     error.status = response.status;
//     error.payload = data;
//     throw error;
//   }

//   return data;
// };

// const userAuthFetch = (endpoint, options = {}) =>
//   apiFetch(USER_AUTH_API_BASE, endpoint, options);

// const userHostsFetch = (endpoint = "", options = {}) =>
//   apiFetch(USER_HOSTS_API_BASE, endpoint, options);

// const userProfileFetch = (endpoint = "", options = {}) =>
//   apiFetch(USER_PROFILE_API_BASE, endpoint, options);

// export const hasStoredUserToken = () => Boolean(getUserToken());

// export const getStoredOtpSession = () => {
//   try {
//     const stored = window.sessionStorage.getItem(USER_OTP_SESSION_KEY);
//     return stored ? JSON.parse(stored) : null;
//   } catch {
//     return null;
//   }
// };

// export const storeOtpSession = (session) => {
//   if (!session?.otpSessionId) {
//     return null;
//   }

//   const existingSession = getStoredOtpSession() || {};
//   const nextSession = {
//     ...existingSession,
//     otpSessionId: session.otpSessionId,
//     maskedPhone: session.maskedPhone || "",
//     resendAvailableAt: session.resendAvailableAt || null,
//     expiresAt: session.expiresAt || null,
//     purpose: session.purpose || existingSession.purpose || "login",
//   };

//   try {
//     window.sessionStorage.setItem(USER_OTP_SESSION_KEY, JSON.stringify(nextSession));
//   } catch {
//     return nextSession;
//   }

//   return nextSession;
// };

// export const clearOtpSession = () => {
//   try {
//     window.sessionStorage.removeItem(USER_OTP_SESSION_KEY);
//   } catch {
//     // Ignore storage failures.
//   }
// };

// export const getStoredUserProfile = () => {
//   try {
//     const stored = window.localStorage.getItem(USER_PROFILE_KEY);
//     return stored ? JSON.parse(stored) : null;
//   } catch {
//     return null;
//   }
// };

// export const persistUserProfile = (user) => {
//   const normalizedProfile = normalizeUserProfile(user);

//   try {
//     window.localStorage.setItem(
//       USER_PROFILE_KEY,
//       JSON.stringify(normalizedProfile)
//     );

//     if (Number.isFinite(Number(user?.points))) {
//       window.localStorage.setItem(USER_POINTS_KEY, String(Number(user.points)));
//     }
//   } catch {
//     // Ignore storage failures.
//   }

//   return normalizedProfile;
// };

// export const persistUserSession = ({ token, user }) => {
//   if (!user) {
//     return;
//   }

//   try {
//     if (token) {
//       window.localStorage.setItem(USER_TOKEN_KEY, token);
//     }
//   } catch {
//     // Ignore storage failures.
//   }

//   persistUserProfile(user);
// };

// export const clearUserSession = () => {
//   try {
//     window.localStorage.removeItem(USER_TOKEN_KEY);
//     window.localStorage.removeItem(USER_PROFILE_KEY);
//     window.localStorage.removeItem(USER_POINTS_KEY);
//     window.sessionStorage.removeItem("hottalkOtpPhone");
//     window.sessionStorage.removeItem(USER_OTP_SESSION_KEY);
//   } catch {
//     // Ignore storage failures.
//   }
// };

// export const userAuthAPI = {
//   signup: (payload) =>
//     userAuthFetch("/signup", {
//       method: "POST",
//       body: JSON.stringify(payload),
//     }),

//   login: (phone, password) =>
//     userAuthFetch("/login", {
//       method: "POST",
//       body: JSON.stringify({ phone, password }),
//     }),

//   sendOtp: (otpSessionId) =>
//     userAuthFetch("/otp/send", {
//       method: "POST",
//       body: JSON.stringify({ otpSessionId }),
//     }),

//   requestPasswordResetOtp: ({ phone, newPassword, confirmPassword }) =>
//     userAuthFetch("/forgot-password/otp/send", {
//       method: "POST",
//       body: JSON.stringify({ phone, newPassword, confirmPassword }),
//     }),

//   verifyOtp: (otpSessionId, otp) =>
//     userAuthFetch("/otp/verify", {
//       method: "POST",
//       body: JSON.stringify({ otpSessionId, otp }),
//     }),

//   verifyPasswordResetOtp: (otpSessionId, otp) =>
//     userAuthFetch("/forgot-password/otp/verify", {
//       method: "POST",
//       body: JSON.stringify({ otpSessionId, otp }),
//     }),

//   getMe: () => userAuthFetch("/me"),

//   heartbeatPresence: () =>
//     userAuthFetch("/presence/heartbeat", {
//       method: "POST",
//     }),

//   setOffline: async ({ keepalive = false } = {}) => {
//     const token = getUserToken();
//     const response = await fetch(`${USER_AUTH_API_BASE}/presence/offline`, {
//       method: "POST",
//       headers: {
//         ...(token ? { Authorization: `Bearer ${token}` } : {}),
//       },
//       credentials: "include",
//       keepalive,
//     });

//     let data;
//     try {
//       data = await response.json();
//     } catch {
//       data = {};
//     }

//     if (!response.ok) {
//       const error = new Error(data.message || "Something went wrong");
//       error.status = response.status;
//       error.payload = data;
//       throw error;
//     }

//     return data;
//   },

//   sendOfflineBeacon: () =>
//     sendOfflinePresenceBeacon(USER_AUTH_API_BASE, getUserToken()),

//   logout: async () => {
//     try {
//       await userAuthFetch("/logout", { method: "POST" });
//     } finally {
//       clearUserSession();
//     }
//   },
// };

// export const userProfileAPI = {
//   get: async () => {
//     const response = await userProfileFetch();
//     persistUserProfile(response.user);
//     return response;
//   },

//   recharge: async (amount) => {
//     const response = await userProfileFetch("/recharge", {
//       method: "POST",
//       body: JSON.stringify({ amount }),
//     });

//     persistUserProfile(response.user);
//     return response;
//   },

//   update: async (payload) => {
//     const response = await userProfileFetch("", {
//       method: "PUT",
//       body: JSON.stringify(payload),
//     });

//     persistUserProfile(response.user);
//     return response;
//   },

//   updateAvatar: async (avatar) => {
//     const response = await userProfileFetch("/avatar", {
//       method: "PUT",
//       body: JSON.stringify({ avatar }),
//     });

//     persistUserProfile(response.user);
//     return response;
//   },
// };

// export const userHostsAPI = {
//   list: () =>
//     userHostsFetch("", {
//       cache: "no-store",
//     }),

//   getById: (hostId) =>
//     userHostsFetch(`/${hostId}`, {
//       cache: "no-store",
//     }),
// };

//v2 ==
const USER_AUTH_API_BASE = "/api/user-auth";
const USER_HOSTS_API_BASE = "/api/user-hosts";
const USER_PROFILE_API_BASE = "/api/user-profile";
const USER_TOKEN_KEY = "hottalk_user_token";
const USER_PROFILE_KEY = "hottalkProfile";
const USER_POINTS_KEY = "hottalkPoints";
const USER_OTP_SESSION_KEY = "hottalkUserOtpSession";

const genderLabels = {
  male: "Male",
  female: "Female",
  others: "Others",
};

// ─────────────────────────────────────────────────────────────────────────────
// DEFAULT_USER_PROFILE
//
// CHANGE: Added `_id: ""`
//
// Why:  MongoDB returns the user document with an `_id` field (ObjectId string).
//       The old DEFAULT_USER_PROFILE had no `_id` key, so when the API response
//       was spread into the profile object, `_id` was silently dropped.
//       This meant `profile._id` was always undefined in React state and in
//       localStorage — so UserVideoCallFlow received an empty currentUserId,
//       making it impossible for Socket.IO to build the correct call channel
//       name: "call_<hostId>_<userId>".
// ─────────────────────────────────────────────────────────────────────────────
export const DEFAULT_USER_PROFILE = {
  _id: "", // ← NEW — MongoDB ObjectId string, used for video call channel
  userId: "",
  firstName: "",
  lastName: "",
  name: "HotTalk User",
  age: "",
  gender: "",
  phone: "",
  email: "",
  avatar: "",
  dob: "",
};

const getUserToken = () => {
  try {
    return window.localStorage.getItem(USER_TOKEN_KEY) || "";
  } catch {
    return "";
  }
};

const sendJsonBeacon = (path, payload = {}) => {
  if (
    typeof navigator === "undefined" ||
    typeof navigator.sendBeacon !== "function"
  ) {
    return false;
  }

  try {
    const body = new Blob([JSON.stringify(payload)], {
      type: "application/json",
    });

    return navigator.sendBeacon(path, body);
  } catch {
    return false;
  }
};

const sendOfflinePresenceBeacon = (basePath, token) => {
  if (sendJsonBeacon(`${basePath}/presence/offline`, token ? { token } : {})) {
    return true;
  }

  fetch(`${basePath}/presence/offline`, {
    method: "POST",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: "include",
    keepalive: true,
  }).catch(() => {});

  return false;
};

// ─────────────────────────────────────────────────────────────────────────────
// normalizeUserProfile
//
// CHANGE: Added `_id: String(user._id || user.id || "")` as the first field.
//
// Before this fix:
//   The spread `...DEFAULT_USER_PROFILE` would only include keys that existed
//   in DEFAULT_USER_PROFILE. Since `_id` was not in the default, the MongoDB
//   `_id` from the server response was always thrown away.
//
// After this fix:
//   profile._id  →  "64f3abc..."   (real MongoDB ObjectId, e.g. from User.js)
//   profile.userId → "HT0001"      (human-readable ID, unchanged)
//
// How it flows to the video call:
//   userProfileAPI.get()
//     → server returns { user: { _id: "64f3abc...", ... } }
//     → normalizeUserProfile saves _id into localStorage via persistUserProfile
//     → UserHomePage reads profile._id from state
//     → passes it as currentUserId to <UserVideoCallFlow>
//     → UserVideoCallFlow passes it to Socket.IO query: ?userId=64f3abc...
//     → Socket.IO builds channel: "call_<hostId>_64f3abc..."
//     → HostVideoCallListener receives the call on the correct channel
// ─────────────────────────────────────────────────────────────────────────────
const normalizeUserProfile = (user = {}) => {
  const fallbackName = [user.firstName, user.lastName]
    .filter(Boolean)
    .join(" ")
    .trim();

  return {
    ...DEFAULT_USER_PROFILE,
    _id: String(user._id || user.id || ""), // ← THE ONLY FIX
    userId: user.userId || "",
    firstName: user.firstName || "",
    lastName: user.lastName || "",
    name: user.name || fallbackName || DEFAULT_USER_PROFILE.name,
    age: user.age || "",
    gender: genderLabels[user.gender] || user.gender || "",
    phone: user.phone || "",
    email: user.email || "",
    avatar: user.avatar || "",
    dob: user.dob ? String(user.dob).slice(0, 10) : "",
  };
};

const apiFetch = async (basePath, endpoint = "", options = {}) => {
  const token = getUserToken();
  const method = options.method || "GET";
  const response = await fetch(`${basePath}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    credentials: "include",
    cache: options.cache,
    body: options.body,
    signal: options.signal,
  });

  let data;
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    if (
      response.status === 403 &&
      data?.message === "Your account has been blocked."
    ) {
      try {
        window.localStorage.setItem(
          "hottalk_user_blocked_message",
          data.message,
        );
      } catch {
        // Ignore storage failures.
      }

      clearUserSession();
    }

    const error = new Error(data.message || "Something went wrong");
    error.status = response.status;
    error.payload = data;
    throw error;
  }

  return data;
};

const userAuthFetch = (endpoint, options = {}) =>
  apiFetch(USER_AUTH_API_BASE, endpoint, options);

const userHostsFetch = (endpoint = "", options = {}) =>
  apiFetch(USER_HOSTS_API_BASE, endpoint, options);

const userProfileFetch = (endpoint = "", options = {}) =>
  apiFetch(USER_PROFILE_API_BASE, endpoint, options);

export const hasStoredUserToken = () => Boolean(getUserToken());

export const getStoredOtpSession = () => {
  try {
    const stored = window.sessionStorage.getItem(USER_OTP_SESSION_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

export const storeOtpSession = (session) => {
  if (!session?.otpSessionId) {
    return null;
  }

  const existingSession = getStoredOtpSession() || {};
  const nextSession = {
    ...existingSession,
    otpSessionId: session.otpSessionId,
    maskedPhone: session.maskedPhone || "",
    resendAvailableAt: session.resendAvailableAt || null,
    expiresAt: session.expiresAt || null,
    purpose: session.purpose || existingSession.purpose || "login",
  };

  try {
    window.sessionStorage.setItem(
      USER_OTP_SESSION_KEY,
      JSON.stringify(nextSession),
    );
  } catch {
    return nextSession;
  }

  return nextSession;
};

export const clearOtpSession = () => {
  try {
    window.sessionStorage.removeItem(USER_OTP_SESSION_KEY);
  } catch {
    // Ignore storage failures.
  }
};

export const getStoredUserProfile = () => {
  try {
    const stored = window.localStorage.getItem(USER_PROFILE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

export const persistUserProfile = (user) => {
  const normalizedProfile = normalizeUserProfile(user);

  try {
    window.localStorage.setItem(
      USER_PROFILE_KEY,
      JSON.stringify(normalizedProfile),
    );

    if (Number.isFinite(Number(user?.points))) {
      window.localStorage.setItem(USER_POINTS_KEY, String(Number(user.points)));
    }
  } catch {
    // Ignore storage failures.
  }

  return normalizedProfile;
};

export const persistUserSession = ({ token, user }) => {
  if (!user) {
    return;
  }

  try {
    if (token) {
      window.localStorage.setItem(USER_TOKEN_KEY, token);
    }
  } catch {
    // Ignore storage failures.
  }

  persistUserProfile(user);
};

export const clearUserSession = () => {
  try {
    window.localStorage.removeItem(USER_TOKEN_KEY);
    window.localStorage.removeItem(USER_PROFILE_KEY);
    window.localStorage.removeItem(USER_POINTS_KEY);
    window.sessionStorage.removeItem("hottalkOtpPhone");
    window.sessionStorage.removeItem(USER_OTP_SESSION_KEY);
  } catch {
    // Ignore storage failures.
  }
};

export const userAuthAPI = {
  signup: (payload) =>
    userAuthFetch("/signup", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  login: (phone, password) =>
    userAuthFetch("/login", {
      method: "POST",
      body: JSON.stringify({ phone, password }),
    }),

  sendOtp: (otpSessionId) =>
    userAuthFetch("/otp/send", {
      method: "POST",
      body: JSON.stringify({ otpSessionId }),
    }),

  requestPasswordResetOtp: ({ phone, newPassword, confirmPassword }) =>
    userAuthFetch("/forgot-password/otp/send", {
      method: "POST",
      body: JSON.stringify({ phone, newPassword, confirmPassword }),
    }),

  verifyOtp: (otpSessionId, otp) =>
    userAuthFetch("/otp/verify", {
      method: "POST",
      body: JSON.stringify({ otpSessionId, otp }),
    }),

  verifyPasswordResetOtp: (otpSessionId, otp) =>
    userAuthFetch("/forgot-password/otp/verify", {
      method: "POST",
      body: JSON.stringify({ otpSessionId, otp }),
    }),

  getMe: () => userAuthFetch("/me"),

  heartbeatPresence: () =>
    userAuthFetch("/presence/heartbeat", {
      method: "POST",
    }),

  setOffline: async ({ keepalive = false } = {}) => {
    const token = getUserToken();
    const response = await fetch(`${USER_AUTH_API_BASE}/presence/offline`, {
      method: "POST",
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      credentials: "include",
      keepalive,
    });

    let data;
    try {
      data = await response.json();
    } catch {
      data = {};
    }

    if (!response.ok) {
      const error = new Error(data.message || "Something went wrong");
      error.status = response.status;
      error.payload = data;
      throw error;
    }

    return data;
  },

  sendOfflineBeacon: () =>
    sendOfflinePresenceBeacon(USER_AUTH_API_BASE, getUserToken()),

  logout: async () => {
    try {
      await userAuthFetch("/logout", { method: "POST" });
    } finally {
      clearUserSession();
    }
  },
};

export const userProfileAPI = {
  get: async () => {
    const response = await userProfileFetch();
    persistUserProfile(response.user);
    return response;
  },

  recharge: async (amount) => {
    const response = await userProfileFetch("/recharge", {
      method: "POST",
      body: JSON.stringify({ amount }),
    });

    persistUserProfile(response.user);
    return response;
  },

  update: async (payload) => {
    const response = await userProfileFetch("", {
      method: "PUT",
      body: JSON.stringify(payload),
    });

    persistUserProfile(response.user);
    return response;
  },

  updateAvatar: async (avatar) => {
    const response = await userProfileFetch("/avatar", {
      method: "PUT",
      body: JSON.stringify({ avatar }),
    });

    persistUserProfile(response.user);
    return response;
  },
};

export const userHostsAPI = {
  list: (options = {}) =>
    userHostsFetch("", {
      ...options,
    }),

  getById: (hostId, options = {}) =>
    userHostsFetch(`/${hostId}`, {
      ...options,
    }),
};
