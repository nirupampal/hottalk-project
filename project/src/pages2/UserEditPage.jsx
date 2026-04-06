import { useEffect, useRef, useState } from "react";
import { useNavigate } from "../userRouter.jsx";
import { assetPath, resolveAssetUrl } from "../utils/assetPath.js";
// import {
//   DEFAULT_USER_PROFILE,
//   getStoredUserProfile,
//   userProfileAPI
// } from '../userApi.js';
import {
  DEFAULT_USER_PROFILE,
  getStoredUserProfile,
  userProfileAPI,
} from "../utils/userApi.js";

const HomeIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="m4 10 7-6 7 6v8.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5V10Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.5 20V12h5v8"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const UserIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M6.2 18.4c.7-2.3 2.7-3.9 5.3-3.9s4.6 1.6 5.3 3.9"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const BotIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <rect
      x="5"
      y="7"
      width="14"
      height="10"
      rx="3"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <path
      d="M9 17v1.5a3 3 0 0 0 6 0V17"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <circle cx="10" cy="12" r="1" fill="currentColor" />
    <circle cx="14" cy="12" r="1" fill="currentColor" />
    <path
      d="M12 4v3"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const WalletIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M4 7.5h13.5a2 2 0 0 1 2 2v6.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8.5Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M4 7.5V6a2 2 0 0 1 2-2h9"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <circle cx="16.5" cy="13" r="1.2" fill="currentColor" />
  </svg>
);

const legacyDefaultAvatars = new Set([
  "image.png",
  "/image.png",
  "logo21.png",
  "/logo21.png",
  assetPath("logo21.png"),
  "logo_2.png",
  "/logo_2.png",
  assetPath("logo_2.png"),
]);

const MAX_AVATAR_BYTES = 2 * 1024 * 1024;

const resolveProfileAvatar = (avatar) =>
  !avatar || legacyDefaultAvatars.has(avatar)
    ? ""
    : resolveAssetUrl(avatar, "");

const buildEditForm = (profile = {}) => ({
  name: profile.name || DEFAULT_USER_PROFILE.name,
  age: profile.age || "",
  gender: profile.gender || "",
  phone: profile.phone || "",
  email: profile.email || "",
  avatar: resolveProfileAvatar(profile.avatar),
});

const normalizeGenderForApi = (value = "") => {
  const normalized = String(value).trim().toLowerCase();

  if (
    normalized === "male" ||
    normalized === "female" ||
    normalized === "others"
  ) {
    return normalized;
  }

  return "";
};

export default function EditPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [form, setForm] = useState(() => {
    const storedProfile = getStoredUserProfile();
    return buildEditForm(storedProfile || DEFAULT_USER_PROFILE);
  });
  const [pendingAvatar, setPendingAvatar] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const syncProfile = async () => {
      try {
        const response = await userProfileAPI.get();

        if (!isMounted) {
          return;
        }

        setForm(buildEditForm(response.user));
      } catch {
        const storedProfile = getStoredUserProfile();

        if (!isMounted) {
          return;
        }

        setForm(buildEditForm(storedProfile || DEFAULT_USER_PROFILE));
      }
    };

    syncProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("Please choose a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_AVATAR_BYTES) {
      setError("Image too large. Please upload an image up to 2MB.");
      event.target.value = "";
      return;
    }

    setError("");

    const reader = new FileReader();
    reader.onload = () => {
      const avatar = typeof reader.result === "string" ? reader.result : "";
      setPendingAvatar(avatar);
      setForm((prev) => ({ ...prev, avatar }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    if (isSaving) {
      return;
    }

    const trimmedName = form.name.trim();
    const normalizedGender = normalizeGenderForApi(form.gender);

    if (!trimmedName) {
      setError("Name is required.");
      return;
    }

    if (form.gender.trim() && !normalizedGender) {
      setError("Please enter Male, Female, or Others for gender.");
      return;
    }

    setIsSaving(true);
    setError("");

    try {
      if (pendingAvatar !== null) {
        const avatarResponse = await userProfileAPI.updateAvatar(pendingAvatar);
        setForm(buildEditForm(avatarResponse.user));
        setPendingAvatar(null);
      }

      const response = await userProfileAPI.update({
        name: trimmedName,
        gender: normalizedGender,
      });

      setForm(buildEditForm(response.user));
      navigate("/account", { replace: true });
    } catch (saveError) {
      setError(saveError.message || "Could not update your profile right now.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="edit-page">
      <header className="edit-hero">
        <div className="hero-logo">
          <img src={assetPath("logo_12.png")} alt="HotTalk logo" />
        </div>
        <div className="hero-wallet" aria-label="Balance">
          <WalletIcon />
          <span>&#8377;</span>
        </div>
      </header>

      <main className="edit-shell">
        <section className="edit-profile">
          <div
            className={`edit-avatar${form.avatar ? "" : " is-empty"}`}
            aria-label={form.avatar ? "Profile" : "No profile photo uploaded"}
          >
            {form.avatar ? <img src={form.avatar} alt="Profile" /> : null}
          </div>
          <button
            className="upload-btn"
            type="button"
            onClick={handleUploadClick}
          >
            Upload
          </button>
          <input
            ref={fileInputRef}
            className="file-input"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
          />
        </section>

        <form className="edit-form">
          <label>
            Name <span className="req">*</span>
            <input
              type="text"
              value={form.name}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, name: e.target.value }))
              }
            />
          </label>
          <label>
            Age <span className="req">*</span>
            <input type="text" value={form.age} disabled readOnly />
          </label>
          <label>
            Gender <span className="req">*</span>
            <input
              type="text"
              value={form.gender}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, gender: e.target.value }))
              }
            />
          </label>
          <label>
            Phone <span className="req">*</span>
            <input type="text" value={form.phone} disabled readOnly />
          </label>
          <label>
            Email <span className="req">*</span>
            <input type="email" value={form.email} disabled readOnly />
          </label>
        </form>

        {error ? (
          <div className="edit-error" role="alert">
            {error}
          </div>
        ) : null}

        <button className="save-btn" type="button" onClick={handleSave}>
          {isSaving ? "Saving..." : "Save"}
        </button>

        <div className="edit-footer">@2026 HOTTALK All rights reserved</div>
      </main>

      <nav className="edit-nav" aria-label="Primary">
        <button
          className="nav-btn"
          type="button"
          onClick={() => navigate("/home")}
        >
          <HomeIcon />
          <span>Home</span>
        </button>
        <button
          className="nav-btn active"
          type="button"
          onClick={() => navigate("/account")}
        >
          <UserIcon />
          <span>Account</span>
        </button>
        <button
          className="nav-btn"
          type="button"
          onClick={() => navigate("/chatbot")}
        >
          <BotIcon />
          <span>Assistent</span>
        </button>
      </nav>
    </div>
  );
}
