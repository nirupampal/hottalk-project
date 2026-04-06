// user home page
import { useEffect, useRef, useState } from "react";
import UserVideoCallFlow from "../components/UserVideoCallFlow.jsx";
import { assetPath, resolveAssetUrl } from "../utils/assetPath.js";
import { useNavigate } from "../userRouter.jsx";
import {
  DEFAULT_USER_PROFILE,
  getStoredUserProfile,
  userAuthAPI,
  userHostsAPI,
  userProfileAPI,
} from "../utils/userApi.js";

const DEFAULT_POINTS = 18;
const INR_SYMBOL = "\u20B9";
const LAST_VIEWED_HOST_KEY = "hottalkSelectedHostId";
const HOSTS_CACHE_KEY = "hottalkUserHomeHosts";
const HOSTS_CACHE_MAX_AGE_MS = 5 * 60 * 1000;
const HOSTS_REQUEST_TIMEOUT_MS = 15 * 1000; // ← Increased from 10s to 15s to match server cache warmup time

const HOSTS_REFRESH_INTERVAL_MS = 30 * 1000;

const headerLogoSrc = assetPath("logo_12.png");
const fallbackAvatarSrc = assetPath("logo21.png");
const fallbackVideoSrc = assetPath("video_1.mp4");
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

const resolveHostAvatar = (avatar) =>
  !avatar || legacyDefaultAvatars.has(avatar)
    ? fallbackAvatarSrc
    : resolveAssetUrl(avatar, fallbackAvatarSrc);

const normalizeHostForUi = (host = {}) => ({
  ...host,
  avatarSrc: resolveHostAvatar(host.avatar),
  primaryVideoSrc:
    host.primaryVideo?.url || host.videos?.[0]?.url || fallbackVideoSrc,
  ageLabel: Number.isFinite(Number(host.age))
    ? `Age ${Number(host.age)}`
    : "Age not available",
  mediaLabel:
    Number(host.mediaCounts?.videos) > 0
      ? `${Number(host.mediaCounts.videos)} video${Number(host.mediaCounts.videos) === 1 ? "" : "s"}`
      : "No videos yet",
});

const readCachedHosts = () => {
  try {
    const stored = window.localStorage.getItem(HOSTS_CACHE_KEY);

    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored);
    const cachedAt = Number(parsed?.cachedAt);
    const hosts = Array.isArray(parsed?.hosts) ? parsed.hosts : [];

    if (!hosts.length) {
      return [];
    }

    if (!Number.isFinite(cachedAt) || Date.now() - cachedAt > HOSTS_CACHE_MAX_AGE_MS) {
      return [];
    }

    return hosts.map(normalizeHostForUi);
  } catch {
    return [];
  }
};

const persistCachedHosts = (hosts) => {
  try {
    window.localStorage.setItem(
      HOSTS_CACHE_KEY,
      JSON.stringify({
        cachedAt: Date.now(),
        hosts,
      }),
    );
  } catch {
    // Ignore storage failures.
  }
};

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

const LogoutIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M14 7.5V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5a2 2 0 0 0 2-2v-1.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10 12h10m0 0-3-3m3 3-3 3"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const HomeIcon = () => (
  <svg
    width="19"
    height="19"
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
    width="18"
    height="18"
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
    width="19"
    height="19"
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

export default function HomePage() {
  const navigate = useNavigate();

  // ── Wallet points ──────────────────────────────────────────────────────────
  const [points, setPoints] = useState(() => {
    const storedPoints = Number(localStorage.getItem("hottalkPoints"));
    return Number.isFinite(storedPoints) && storedPoints >= 0
      ? storedPoints
      : DEFAULT_POINTS;
  });

  // ── User profile ───────────────────────────────────────────────────────────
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

  const [hosts, setHosts] = useState(() => readCachedHosts());
  const [hostsError, setHostsError] = useState("");
  const [isLoadingHosts, setIsLoadingHosts] = useState(() => readCachedHosts().length === 0);
  const [pendingProfile, setPendingProfile] = useState(null);
  const videoRefs = useRef({});
  const cardStackRef = useRef(null);
  const [isAvatarDragging, setIsAvatarDragging] = useState(false);
  const avatarStripRef = useRef(null);
  const avatarDrag = useRef({ active: false, startX: 0, scrollStart: 0 });

  // ── Persist points to localStorage ────────────────────────────────────────
  useEffect(() => {
    localStorage.setItem("hottalkPoints", String(points));
  }, [points]);

  // ── Load profile + hosts ───────────────────────────────────────────────────
  useEffect(() => {
    let isMounted = true;

    const syncProfile = async () => {
      const profileResult = await Promise.allSettled([userProfileAPI.get()]);
      if (!isMounted) return;
      const [result] = profileResult;
      if (result.status === "fulfilled") {
        setProfile({
          ...DEFAULT_USER_PROFILE,
          ...result.value.user,
          avatar: resolveProfileAvatar(result.value.user.avatar),
        });
        if (Number.isFinite(Number(result.value.user?.points))) {
          setPoints(Number(result.value.user.points));
        }
      }
    };

    const syncHosts = async ({ showLoader = false } = {}) => {
      // ── FIX #2: Only show the full-page loader on the very first fetch.
      //           Background refreshes (every 30 s) update hosts silently —
      //           no spinner, no layout shift, page stays usable instantly.
      if (showLoader) {
        setIsLoadingHosts(true);
      }

      setHostsError("");
      const controller = new AbortController();
      const timeoutId = window.setTimeout(
        () => controller.abort(),
        HOSTS_REQUEST_TIMEOUT_MS,
      );

      try {
        const hostsResult = await userHostsAPI.list({ signal: controller.signal });
        if (!isMounted) return;
        const nextHosts = (hostsResult.hosts || []).map(normalizeHostForUi);
        setHosts(nextHosts);
        persistCachedHosts(hostsResult.hosts || []);
      } catch (err) {
        if (!isMounted) return;
        const hasCachedHosts = readCachedHosts().length > 0;

        if (!hasCachedHosts) {
          setHosts([]);
        }

        setHostsError(
          err?.name === "AbortError"
            ? hasCachedHosts
              ? ""
              : "Hosts are taking too long to load. Please try again."
            : err?.message || "Could not load hosts right now.",
        );
      } finally {
        window.clearTimeout(timeoutId);
        if (isMounted && showLoader) {
          setIsLoadingHosts(false);
        }
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        syncHosts({ showLoader: false });
      }
    };

    syncProfile();
    syncHosts({ showLoader: true });

    const interval = window.setInterval(() => {
      syncHosts({ showLoader: false });
    }, HOSTS_REFRESH_INTERVAL_MS);

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      isMounted = false;
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // ── Avatar strip drag handlers
  const startAvatarDrag = (pageX) => {
    if (!avatarStripRef.current) return;
    avatarDrag.current = {
      active: true,
      startX: pageX,
      scrollStart: avatarStripRef.current.scrollLeft,
    };
    setIsAvatarDragging(true);
  };

  const moveAvatarDrag = (pageX) => {
    if (!avatarDrag.current.active || !avatarStripRef.current) return;
    const delta = avatarDrag.current.startX - pageX;
    avatarStripRef.current.scrollLeft = avatarDrag.current.scrollStart + delta;
  };

  const endAvatarDrag = () => {
    avatarDrag.current.active = false;
    setIsAvatarDragging(false);
  };

  const openVideoFullscreen = (id) => {
    const video = videoRefs.current[id];
    if (!video) return;
    video.play().catch(() => {});
    if (video.requestFullscreen) {
      video.requestFullscreen().catch(() => {});
    } else if (video.webkitRequestFullscreen) {
      video.webkitRequestFullscreen();
    } else if (video.msRequestFullscreen) {
      video.msRequestFullscreen();
    }
  };

  const openHostDetail = (host) => {
    if (!host?.id) return;
    sessionStorage.setItem(LAST_VIEWED_HOST_KEY, host.id);
    navigate("/bio", { state: { hostId: host.id } });
  };

  const handleRecharge = () => {
    setPendingProfile(null);
    navigate("/recharge");
  };

  const handleLogout = async () => {
    await userAuthAPI.logout();
    navigate("/login", { replace: true });
  };

  // ── The logged-in user's unique ID
  const currentUserId = profile._id || profile.userId || "";

  return (
    <div className="home-screen">
      <div className="home-shell">
        <header className="home-hero">
          <div className="brand">
            <img src={headerLogoSrc} alt="HotTalk logo" />
          </div>
          <div className="hero-actions">
            <div className="home-user-card">
              <div className="home-user-top">
                {profile.avatar ? (
                  <img
                    className="home-user-avatar"
                    src={profile.avatar}
                    alt={profile.name}
                  />
                ) : (
                  <div
                    className="home-user-avatar is-empty"
                    aria-hidden="true"
                  />
                )}
                <div className="home-user-copy">
                  <span className="home-user-name">{profile.name}</span>
                  <button
                    className="home-user-logout"
                    type="button"
                    onClick={handleLogout}
                  >
                    <LogoutIcon />
                    <span>Log out</span>
                  </button>
                </div>
              </div>
            </div>
            <button
              className="icon-btn balance-btn"
              aria-label={`Balance ${points} points`}
              onClick={() => navigate("/recharge")}
            >
              <WalletIcon />
              <span className="balance-currency-symbol" aria-hidden="true">
                {INR_SYMBOL}
              </span>
              <span>{points}</span>
            </button>
          </div>
        </header>

        <section className="section-headline">
          <h2>Top Picks For You</h2>
          <button
            className="link-btn"
            type="button"
            onClick={() =>
              cardStackRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              })
            }
          >
            View All
          </button>
        </section>

        <div className="avatar-card">
          {hosts.length ? (
            <div
              className={`avatar-strip${isAvatarDragging ? " dragging" : ""}`}
              role="list"
              ref={avatarStripRef}
              onMouseDown={(event) => startAvatarDrag(event.pageX)}
              onMouseMove={(event) => {
                if (avatarDrag.current.active) {
                  event.preventDefault();
                  moveAvatarDrag(event.pageX);
                }
              }}
              onMouseUp={endAvatarDrag}
              onMouseLeave={endAvatarDrag}
              onTouchStart={(event) => startAvatarDrag(event.touches[0].pageX)}
              onTouchMove={(event) => moveAvatarDrag(event.touches[0].pageX)}
              onTouchEnd={endAvatarDrag}
            >
              {hosts.map((host) => (
                <div
                  key={host.id}
                  className="avatar"
                  role="button"
                  tabIndex={0}
                  onClick={() => openHostDetail(host)}
                  onKeyDown={(event) =>
                    event.key === "Enter" && openHostDetail(host)
                  }
                  aria-label={host.name}
                >
                  <div
                    className="avatar-img"
                    style={{ backgroundImage: `url(${host.avatarSrc})` }}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="home-feedback">
              {isLoadingHosts
                ? "Loading hosts..."
                : hostsError || "No hosts available yet."}
            </div>
          )}
        </div>

        <div className="card-stack" ref={cardStackRef}>
          {hosts.map((host) => (
            <article className="profile-card" key={host.id}>
              <div className="card-main">
                <div
                  className="avatar large"
                  style={{ backgroundImage: `url(${host.avatarSrc})` }}
                  aria-hidden="true"
                  role="button"
                  tabIndex={0}
                  onClick={() => openHostDetail(host)}
                  onKeyDown={(event) =>
                    event.key === "Enter" && openHostDetail(host)
                  }
                />
                <div className="info">
                  <h3>{host.name}</h3>
                  <p>
                    {host.ageLabel} - {host.mediaLabel}
                  </p>
                </div>
                <div className="status-stack">
                  <span className={`status-pill ${host.status}`}>
                    {host.statusLabel}
                  </span>
                  <button
                    className="talk-pill"
                    type="button"
                    onClick={() => setPendingProfile(host)}
                    aria-label={`Start video call with ${host.name}`}
                  >
                    Talk Now
                  </button>
                </div>
              </div>
              <div className="card-divider">
                <video
                  ref={(element) => {
                    if (element) {
                      videoRefs.current[host.id] = element;
                    }
                  }}
                  src={host.primaryVideoSrc}
                  muted
                  loop
                  playsInline
                  controls
                  preload="none"
                  onClick={() => openVideoFullscreen(host.id)}
                />
              </div>
            </article>
          ))}

          {!hosts.length && !isLoadingHosts && !hostsError && (
            <p className="home-feedback">
              No hosts are available on the home page yet.
            </p>
          )}
        </div>
      </div>

      <nav className="bottom-nav" aria-label="Primary">
        <button className="nav-btn active" type="button">
          <HomeIcon />
          <span>Home</span>
        </button>
        <button
          className="nav-btn"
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

      <UserVideoCallFlow
        host={pendingProfile}
        onClose={() => setPendingProfile(null)}
        points={points}
        setPoints={setPoints}
        onRecharge={handleRecharge}
        currentUserName={profile.name}
        currentUserAvatarSrc={profile.avatar}
        currentUserId={currentUserId}
      />
    </div>
  );
}
