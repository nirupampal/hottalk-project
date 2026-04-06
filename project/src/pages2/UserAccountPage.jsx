import { useEffect, useState } from "react";
import { assetPath, resolveAssetUrl } from "../utils/assetPath.js";
import { useNavigate } from "../userRouter.jsx";
// import {
//   DEFAULT_USER_PROFILE,
//   getStoredUserProfile,
//   userAuthAPI,
//   userProfileAPI
// } from '../userApi.js';
import {
  DEFAULT_USER_PROFILE,
  getStoredUserProfile,
  userAuthAPI,
  userProfileAPI,
} from "../utils/userApi.js";

const DEFAULT_POINTS = 18;
const DEMO_USER_ID = "HT-718641230";
const INR_SYMBOL = "\u20B9";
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

const resolveProfileAvatar = (avatar) =>
  !avatar || legacyDefaultAvatars.has(avatar)
    ? ""
    : resolveAssetUrl(avatar, "");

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

const CardIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <rect
      x="3"
      y="6.5"
      width="18"
      height="11"
      rx="2.2"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <path d="M3 10h18" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

const AlertIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M12 7.5v6"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="12" cy="16.8" r="1" fill="currentColor" />
  </svg>
);

export default function AccountPage() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(() => {
    const storedProfile = getStoredUserProfile();
    return storedProfile
      ? {
          ...DEFAULT_USER_PROFILE,
          ...storedProfile,
          avatar: resolveProfileAvatar(storedProfile.avatar),
        }
      : DEFAULT_USER_PROFILE;
  });
  const profileUserId = profile.userId || DEMO_USER_ID;
  const [points, setPoints] = useState(() => {
    const storedPoints = Number(localStorage.getItem("hottalkPoints"));
    return Number.isFinite(storedPoints) && storedPoints >= 0
      ? storedPoints
      : DEFAULT_POINTS;
  });
  const [showTransactionModal, setShowTransactionModal] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const syncProfile = async () => {
      try {
        const response = await userProfileAPI.get();

        if (!isMounted) {
          return;
        }

        setProfile({
          ...DEFAULT_USER_PROFILE,
          ...response.user,
          avatar: resolveProfileAvatar(response.user.avatar),
        });

        if (Number.isFinite(Number(response.user?.points))) {
          setPoints(Number(response.user.points));
        }
      } catch {
        // Keep stored profile snapshot if the API request fails.
      }
    };

    syncProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleLogout = async () => {
    await userAuthAPI.logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="account-page">
      <header className="account-hero">
        <div className="hero-logo">
          <img src={assetPath("logo_12.png")} alt="HotTalk logo" />
        </div>
        <button
          className="hero-wallet"
          type="button"
          aria-label={`Balance ${points} points`}
          onClick={() => navigate("/recharge")}
        >
          <WalletIcon />
          <span className="hero-wallet-currency-symbol" aria-hidden="true">
            {INR_SYMBOL}
          </span>
          <span>{points}</span>
        </button>
      </header>

      <main className="account-shell">
        <section className="account-profile">
          <div
            className={`profile-avatar${profile.avatar ? "" : " is-empty"}`}
            aria-label={
              profile.avatar ? "Profile" : "No profile photo uploaded"
            }
          >
            {profile.avatar ? (
              <img src={profile.avatar} alt={profile.name} />
            ) : null}
          </div>
          <button
            className="edit-btn"
            type="button"
            onClick={() => navigate("/edit")}
          >
            Edit
          </button>
          <div className="profile-copy">
            <div className="profile-name">{profile.name}</div>
            <div className="profile-id">User ID: {profileUserId}</div>
          </div>
        </section>

        <section className="info-card">
          <h3>Personal Details</h3>
          <div className="info-row">
            <span>Age</span>
            <span>{profile.age}</span>
          </div>
          <div className="info-row">
            <span>Gender</span>
            <span>{profile.gender}</span>
          </div>
        </section>

        <section className="info-card">
          <h3>Contact Details</h3>
          <div className="info-row">
            <span>Phone</span>
            <span>{profile.phone}</span>
          </div>
          <div className="info-row">
            <span>Email</span>
            <span>{profile.email}</span>
          </div>
        </section>

        <h3 className="section-title">Control</h3>
        <section className="control-panel">
          <button
            className="control-item"
            type="button"
            onClick={() => setShowTransactionModal(true)}
          >
            <span className="control-icon">
              <CardIcon />
            </span>
            <span>TalkTime Transaction</span>
          </button>
          <button
            className="control-item"
            type="button"
            onClick={() => navigate("/recharge")}
          >
            <span className="control-icon">
              <CardIcon />
            </span>
            <span>TalkTime</span>
          </button>
          <button
            className="control-item"
            type="button"
            onClick={() => navigate("/report")}
          >
            <span className="control-icon alert">
              <AlertIcon />
            </span>
            <span>Report</span>
          </button>
          <button
            className="control-item"
            type="button"
            onClick={() => navigate("/faq")}
          >
            <span className="control-icon help">?</span>
            <span>FAQ / HELP</span>
          </button>
        </section>

        <button className="logout-btn" type="button" onClick={handleLogout}>
          Log Out
        </button>

        <div className="account-footer">@2026 HOTTALK All rights reserved</div>
      </main>

      {showTransactionModal && (
        <div
          className="account-modal-backdrop"
          role="presentation"
          onClick={() => setShowTransactionModal(false)}
        >
          <div
            className="account-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="transaction-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="account-modal-icon">
              <AlertIcon />
            </div>
            <h4 id="transaction-modal-title">Data not found</h4>
            <p>We couldn&apos;t find any TalkTime transactions right now.</p>
            <button
              className="account-modal-btn"
              type="button"
              onClick={() => setShowTransactionModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <nav className="account-nav" aria-label="Primary">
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
