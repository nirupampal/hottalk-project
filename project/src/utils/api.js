// // ─── API Configuration ──────────────────────────────
// const API_BASE = "/api";

// // Get stored auth token
// const getToken = () => {
//   return localStorage.getItem("hottalk_token") || "";
// };

// // Set auth token
// export const setToken = (token) => {
//   if (token) {
//     localStorage.setItem("hottalk_token", token);
//   } else {
//     localStorage.removeItem("hottalk_token");
//   }
// };

// // Generic fetch wrapper
// const apiFetch = async (endpoint, options = {}) => {
//   const token = getToken();
//   const config = {
//     headers: {
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//       ...options.headers,
//     },
//     credentials: "include",
//     ...options,
//   };

//   // Don't override headers set above with spread
//   if (options.headers) {
//     config.headers = {
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//       ...options.headers,
//     };
//   }

//   const response = await fetch(`${API_BASE}${endpoint}`, config);
//   const data = await response.json();

//   if (!response.ok) {
//     throw new Error(data.message || "Something went wrong");
//   }

//   return data;
// };

// // ─── Auth API ───────────────────────────────────────
// export const authAPI = {
//   register: (formData) =>
//     apiFetch("/auth/register", {
//       method: "POST",
//       body: JSON.stringify(formData),
//     }),

//   login: (email, password) =>
//     apiFetch("/auth/login", {
//       method: "POST",
//       body: JSON.stringify({ email, password }),
//     }),

//   getMe: () => apiFetch("/auth/me"),

//   logout: () =>
//     apiFetch("/auth/logout", {
//       method: "POST",
//     }),

//   googleAuthUrl: `${API_BASE}/auth/google`,
// };

// // ─── Profile API ────────────────────────────────────
// export const profileAPI = {
//   get: () => apiFetch("/profile"),

//   update: (data) =>
//     apiFetch("/profile", {
//       method: "PUT",
//       body: JSON.stringify(data),
//     }),

//   uploadAvatar: (avatarDataUri) =>
//     apiFetch("/profile/avatar", {
//       method: "PUT",
//       body: JSON.stringify({ avatar: avatarDataUri }),
//     }),

//   getAvatar: () => apiFetch("/profile/avatar"),

//   updateUploadStatus: (type, status) =>
//     apiFetch("/profile/upload-status", {
//       method: "PUT",
//       body: JSON.stringify({ type, status }),
//     }),
// };

// // ─── Wallet API ─────────────────────────────────────
// export const walletAPI = {
//   get: () => apiFetch("/wallet"),

//   withdraw: (amount, upiId) =>
//     apiFetch("/wallet/withdraw", {
//       method: "POST",
//       body: JSON.stringify({ amount, upiId }),
//     }),

//   history: () => apiFetch("/wallet/history"),
// };

// // ─── Bank API ───────────────────────────────────────
// export const bankAPI = {
//   get: () => apiFetch("/bank"),

//   save: (data) =>
//     apiFetch("/bank", {
//       method: "POST",
//       body: JSON.stringify(data),
//     }),
// };

// // ─── Upload API ─────────────────────────────────────
// export const uploadAPI = {
//   // Upload files (images, videos, docs, audition, etc.)
//   upload: async (type, files) => {
//     const token = getToken();
//     const formData = new FormData();
//     formData.append("type", type);
//     for (const file of files) {
//       formData.append("files", file);
//     }
//     const response = await fetch(`${API_BASE}/uploads`, {
//       method: "POST",
//       headers: {
//         ...(token ? { Authorization: `Bearer ${token}` } : {}),
//       },
//       credentials: "include",
//       body: formData,
//     });
//     const data = await response.json();
//     if (!response.ok) {
//       throw new Error(data.message || "Upload failed");
//     }
//     return data;
//   },

//   // Get uploads by type
//   getByType: (type) => apiFetch(`/uploads/${type}`),

//   // Get single file with data
//   getFile: (id) => apiFetch(`/uploads/file/${id}`),

//   // Delete an upload
//   delete: (id) =>
//     apiFetch(`/uploads/${id}`, {
//       method: "DELETE",
//     }),
// };



























// 




const API_BASE = "/api";

// ─── TOKEN HANDLING ────────────────────────────────
const getToken = () => {
  return localStorage.getItem("hottalk_token") || "";
};

const sendJsonBeacon = (endpoint, payload = {}) => {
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

    return navigator.sendBeacon(`${API_BASE}${endpoint}`, body);
  } catch {
    return false;
  }
};

const sendOfflinePresenceBeacon = (endpoint, token) => {
  if (sendJsonBeacon(endpoint, token ? { token } : {})) {
    return true;
  }

  fetch(`${API_BASE}${endpoint}`, {
    method: "POST",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: "include",
    keepalive: true,
  }).catch(() => {});

  return false;
};

export const setToken = (token) => {
  if (token) {
    localStorage.setItem("hottalk_token", token);
  } else {
    localStorage.removeItem("hottalk_token");
  }
};

// ─── GENERIC FETCH ────────────────────────────────
const apiFetch = async (endpoint, options = {}) => {
  const token = getToken();
  const method = options.method || "GET";

  const config = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    credentials: "include",
    cache: options.cache,
    body: options.body,
  };

  const response = await fetch(`${API_BASE}${endpoint}`, config);

  let data;
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    if (response.status === 403 && data?.message === "Your account has been blocked.") {
      try {
        localStorage.setItem("hottalk_blocked_message", data.message);
      } catch {}
      setToken(null);
    }
    throw new Error(data.message || "Something went wrong");
  }

  return data;
};

// ─── AUTH API ─────────────────────────────────────
export const authAPI = {
  register: (formData) =>
    apiFetch("/auth/register", {
      method: "POST",
      body: JSON.stringify(formData),
    }),

  login: (phone, password) =>
    apiFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify({ phone, password }),
    }),

  sendOtp: (otpSessionId) =>
    apiFetch("/auth/otp/send", {
      method: "POST",
      body: JSON.stringify({ otpSessionId }),
    }),

  verifyOtp: (otpSessionId, otp) =>
    apiFetch("/auth/otp/verify", {
      method: "POST",
      body: JSON.stringify({ otpSessionId, otp }),
    }),

  sendForgotPasswordOtp: (phone, newPassword, confirmPassword) =>
    apiFetch("/auth/forgot-password/otp/send", {
      method: "POST",
      body: JSON.stringify({ phone, newPassword, confirmPassword }),
    }),

  verifyForgotPasswordOtp: (otpSessionId, otp) =>
    apiFetch("/auth/forgot-password/otp/verify", {
      method: "POST",
      body: JSON.stringify({ otpSessionId, otp }),
    }),

  getMe: () =>
    apiFetch("/auth/me", {
      cache: "no-store",
    }),

  heartbeatPresence: () =>
    apiFetch("/auth/presence/heartbeat", {
      method: "POST",
      cache: "no-store",
    }),

  setOffline: async ({ keepalive = false } = {}) => {
    const token = getToken();

    const response = await fetch(`${API_BASE}/auth/presence/offline`, {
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
      throw new Error(data.message || "Something went wrong");
    }

    return data;
  },

  sendOfflineBeacon: () =>
    sendOfflinePresenceBeacon("/auth/presence/offline", getToken()),

  logout: () =>
    apiFetch("/auth/logout", {
      method: "POST",
    }),

  googleAuthUrl: `${API_BASE}/auth/google`,
};

// ─── PROFILE API ──────────────────────────────────
export const profileAPI = {
  get: () => apiFetch("/profile"),

  update: (data) =>
    apiFetch("/profile", {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  uploadAvatar: (avatarDataUri) =>
    apiFetch("/profile/avatar", {
      method: "PUT",
      body: JSON.stringify({ avatar: avatarDataUri }),
    }),

  getAvatar: () => apiFetch("/profile/avatar"),

  updateUploadStatus: (type, status) =>
    apiFetch("/profile/upload-status", {
      method: "PUT",
      body: JSON.stringify({ type, status }),
    }),

  // ✅ NEW LINE ADDED (VERY IMPORTANT)
  getAllUsers: () => apiFetch("/profile/all"),

  blockUser: (id, blocked) =>
    apiFetch(`/profile/block/${id}`, {
      method: "PUT",
      body: JSON.stringify({ blocked }),
    }),

  deleteUser: (id) =>
    apiFetch(`/profile/${id}`, {
      method: "DELETE",
    }),
};

export const userManagementAPI = {
  getAllUsers: () => apiFetch("/user-profile/all"),

  blockUser: (id, blocked) =>
    apiFetch(`/user-profile/block/${id}`, {
      method: "PUT",
      body: JSON.stringify({ blocked }),
    }),

  deleteUser: (id) =>
    apiFetch(`/user-profile/${id}`, {
      method: "DELETE",
    }),
};

// ─── WALLET API ───────────────────────────────────
export const walletAPI = {
  get: () => apiFetch("/wallet"),

  withdraw: (amount, upiId) =>
    apiFetch("/wallet/withdraw", {
      method: "POST",
      body: JSON.stringify({ amount, upiId }),
    }),

  history: () => apiFetch("/wallet/history"),
};

// ─── BANK API ─────────────────────────────────────
export const bankAPI = {
  get: () => apiFetch("/bank"),

  save: (data) =>
    apiFetch("/bank", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

// ─── UPLOAD API ───────────────────────────────────
export const uploadAPI = {
  upload: async (type, files) => {
    const token = getToken();

    const formData = new FormData();
    formData.append("type", type);

    for (const file of files) {
      formData.append("files", file);
    }

    const response = await fetch(`${API_BASE}/uploads`, {
      method: "POST",
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      credentials: "include",
      body: formData,
    });

    let data;
    try {
      data = await response.json();
    } catch {
      data = {};
    }

    if (!response.ok) {
      throw new Error(data.message || "Upload failed");
    }

    return data;
  },

  getByType: (type) => apiFetch(`/uploads/${type}`),

  getFile: (id) => apiFetch(`/uploads/file/${id}`),

  getByUser: (userId) => apiFetch(`/uploads/dashboard/user/${userId}`),

  delete: (id) =>
    apiFetch(`/uploads/${id}`, {
      method: "DELETE",
    }),
};
