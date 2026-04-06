import { useEffect, useRef, useState } from "react";
import UserVideoCallFlow from "../components/UserVideoCallFlow.jsx";
import { useLocation, useNavigate } from "../userRouter.jsx";
import { assetPath, resolveAssetUrl } from "../utils/assetPath.js";
// import { userHostsAPI } from '../userApi.js';
import {
  DEFAULT_USER_PROFILE,
  getStoredUserProfile,
  userHostsAPI,
} from "../utils/userApi.js";

const DEFAULT_POINTS = 18;
const LAST_VIEWED_HOST_KEY = "hottalkSelectedHostId";
const FOLLOW_COUNTS_KEY = "hottalkHostFollowCounts";
const FOLLOWED_HOSTS_KEY = "hottalkFollowedHosts";
const heroLogoSrc = assetPath("logo_12.png");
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

const resolveHostAvatar = (avatar) =>
  !avatar || legacyDefaultAvatars.has(avatar)
    ? fallbackAvatarSrc
    : resolveAssetUrl(avatar, fallbackAvatarSrc);

const readStoredMap = (storageKey) => {
  try {
    const storedValue = localStorage.getItem(storageKey);
    return storedValue ? JSON.parse(storedValue) : {};
  } catch {
    return {};
  }
};

const buildDefaultFollowerCount = (host = {}) => {
  const imageCount = Number(host.mediaCounts?.images) || 0;
  const videoCount = Number(host.mediaCounts?.videos) || 0;
  return imageCount + videoCount;
};

const normalizeHost = (host = {}) => ({
  ...host,
  avatarSrc: resolveHostAvatar(host.avatar),
  primaryVideoSrc:
    host.primaryVideo?.url || host.videos?.[0]?.url || fallbackVideoSrc,
  ageLabel: Number.isFinite(Number(host.age)) ? `${Number(host.age)}` : "N/A",
  images: host.images || [],
  videos: host.videos || [],
  mediaCounts: host.mediaCounts || {
    images: 0,
    videos: 0,
    auditionVideos: 0,
  },
});

const ChatIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M5 17.5 3.5 21l3.7-2.1H18a3.5 3.5 0 0 0 3.5-3.5v-7A3.5 3.5 0 0 0 18 5H6A3.5 3.5 0 0 0 2.5 8.5v7A2 2 0 0 0 5 17.5Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

const CallIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M16.2 15.4c-1 .9-1.7 1-2.7.5-1.2-.6-2.7-2-3.8-3.9-1-1.9-1.1-2.9-.3-4l.5-.7c.4-.6.3-1.4-.2-1.9L7.9 3.8c-.6-.6-1.6-.6-2.1.1l-.1.2c-1.3 1.8-.7 5 1.5 8.8 2.1 3.6 4.6 5.7 6.8 6.6 1.5.6 3 .6 4.1-.2l.1-.1c.6-.4.7-1.2.3-1.8l-1.2-1.8c-.4-.6-1.1-.8-1.7-.5l-.4.3Z"
      fill="currentColor"
    />
  </svg>
);

export default function BioPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const touchStartX = useRef(null);
  const storedUserProfile = getStoredUserProfile() || DEFAULT_USER_PROFILE;
  const [host, setHost] = useState(null);
  const [tab, setTab] = useState("bio");
  const [points, setPoints] = useState(() => {
    const storedPoints = Number(localStorage.getItem("hottalkPoints"));
    return Number.isFinite(storedPoints) && storedPoints >= 0
      ? storedPoints
      : DEFAULT_POINTS;
  });
  const [isLoadingHost, setIsLoadingHost] = useState(true);
  const [hostError, setHostError] = useState("");
  const [pendingProfile, setPendingProfile] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [followCount, setFollowCount] = useState(0);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    localStorage.setItem("hottalkPoints", String(points));
  }, [points]);

  useEffect(() => {
    if (!host?.id) {
      setFollowCount(0);
      setIsFollowing(false);
      return;
    }

    const storedCounts = readStoredMap(FOLLOW_COUNTS_KEY);
    const storedFollowedHosts = readStoredMap(FOLLOWED_HOSTS_KEY);
    const initialFollowCount = Number.isFinite(Number(storedCounts[host.id]))
      ? Number(storedCounts[host.id])
      : buildDefaultFollowerCount(host);

    setFollowCount(initialFollowCount);
    setIsFollowing(Boolean(storedFollowedHosts[host.id]));
  }, [host]);

  useEffect(() => {
    const selectedHostId =
      location.state?.hostId || sessionStorage.getItem(LAST_VIEWED_HOST_KEY);

    if (!selectedHostId) {
      navigate("/home", { replace: true });
      return undefined;
    }

    let isMounted = true;

    const loadHost = async () => {
      setIsLoadingHost(true);
      setHostError("");

      try {
        const response = await userHostsAPI.getById(selectedHostId);

        if (!isMounted) {
          return;
        }

        const nextHost = normalizeHost(response.host);
        setHost(nextHost);
        setTab("bio");
      } catch (error) {
        if (!isMounted) {
          return;
        }

        setHost(null);
        setHostError(error.message || "Could not load host details.");
      } finally {
        if (isMounted) {
          setIsLoadingHost(false);
        }
      }
    };

    loadHost();

    return () => {
      isMounted = false;
    };
  }, [location.state?.hostId, navigate]);

  const imageGallery = host?.images || [];
  const videoGallery = host?.videos || [];
  const galleryItems = [...imageGallery, ...videoGallery]
    .sort((leftItem, rightItem) => {
      const leftTime = new Date(leftItem.createdAt || 0).getTime();
      const rightTime = new Date(rightItem.createdAt || 0).getTime();
      return rightTime - leftTime;
    })
    .map((item) => ({
      ...item,
      mediaType:
        item.mimeType?.startsWith("video/") ||
        item.type === "video" ||
        item.type === "audition"
          ? "video"
          : "image",
    }));

  const handleRecharge = () => {
    setPendingProfile(null);
    navigate("/recharge");
  };

  const handleFollow = () => {
    if (!host?.id || isFollowing) {
      return;
    }

    const nextFollowCount = followCount + 1;
    const storedCounts = readStoredMap(FOLLOW_COUNTS_KEY);
    const storedFollowedHosts = readStoredMap(FOLLOWED_HOSTS_KEY);

    storedCounts[host.id] = nextFollowCount;
    storedFollowedHosts[host.id] = true;

    localStorage.setItem(FOLLOW_COUNTS_KEY, JSON.stringify(storedCounts));
    localStorage.setItem(
      FOLLOWED_HOSTS_KEY,
      JSON.stringify(storedFollowedHosts),
    );
    setFollowCount(nextFollowCount);
    setIsFollowing(true);
  };

  const showPrevImage = () => {
    setLightboxIndex((index) => {
      if (index === null || !imageGallery.length) {
        return null;
      }

      return index === 0 ? imageGallery.length - 1 : index - 1;
    });
  };

  const showNextImage = () => {
    setLightboxIndex((index) => {
      if (index === null || !imageGallery.length) {
        return null;
      }

      return index === imageGallery.length - 1 ? 0 : index + 1;
    });
  };

  useEffect(() => {
    if (lightboxIndex === null) {
      return undefined;
    }

    const handleKey = (event) => {
      if (event.key === "ArrowLeft") {
        showPrevImage();
      } else if (event.key === "ArrowRight") {
        showNextImage();
      } else if (event.key === "Escape") {
        setLightboxIndex(null);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex]);

  const onTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const onTouchEnd = (event) => {
    if (touchStartX.current === null) {
      return;
    }

    const delta = event.changedTouches[0].clientX - touchStartX.current;
    const threshold = 40;

    if (delta > threshold) {
      showPrevImage();
    } else if (delta < -threshold) {
      showNextImage();
    }

    touchStartX.current = null;
  };

  return (
    <div className="bio-page">
      <div className="bio-shell">
        <header className="bio-hero">
          <div className="hero-logo">
            <img src={heroLogoSrc} alt="HotTalk logo" />
          </div>
          <div className="hero-name">{host?.name || "Host Profile"}</div>
        </header>

        <section className="bio-profile">
          <div className="profile-avatar">
            <img
              src={host?.avatarSrc || fallbackAvatarSrc}
              alt={host?.name || "Host profile"}
            />
          </div>

          <div className="profile-id">
            Host ID : {host?.username || host?.id?.slice(-8) || "Unavailable"}
          </div>
          <div className="profile-lang">
            {host ? "Bio and gallery" : "Loading host profile"}
          </div>

          <div className="profile-stats">
            <div className="stat">
              <strong>{host?.ageLabel || "N/A"}</strong>
              <span>Age</span>
            </div>
            <div className="stat">
              <strong>{followCount}</strong>
              <span>Followers</span>
            </div>
            <div className="stat">
              <strong>{host?.mediaCounts?.images || 0}</strong>
              <span>Images</span>
            </div>
            <div className="stat">
              <strong>{host?.mediaCounts?.videos || 0}</strong>
              <span>Videos</span>
            </div>
          </div>

          <button
            className={`follow-btn ${isFollowing ? "following" : ""}`}
            type="button"
            onClick={handleFollow}
            disabled={isFollowing}
          >
            {isFollowing ? "Following" : "Follow"}
          </button>

          <div className="tabs">
            <button
              className={`tab ${tab === "bio" ? "active" : ""}`}
              onClick={() => setTab("bio")}
              type="button"
            >
              Bio
            </button>
            <button
              className={`tab ${tab === "gallery" ? "active" : ""}`}
              onClick={() => setTab("gallery")}
              type="button"
            >
              Gallery
            </button>
          </div>

          {tab === "bio" && (
            <div className="bio-card">
              {isLoadingHost ? (
                "Loading host details..."
              ) : hostError ? (
                hostError
              ) : (
                <div className="detail-list">
                  <div className="detail-row">
                    <strong>Name</strong>
                    <span>{host?.name || "Unavailable"}</span>
                  </div>
                  <div className="detail-row">
                    <strong>Gender</strong>
                    <span>{host?.gender || "Not shared"}</span>
                  </div>
                  <div className="detail-row detail-row-stack">
                    <strong>Bio</strong>
                    <span>
                      {host?.bio || "This host has not added a bio yet."}
                    </span>
                  </div>
                  <div className="detail-row detail-row-stack">
                    <strong>Hobbies</strong>
                    <span>{host?.hobbies || "Not shared yet"}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {!isLoadingHost &&
            !hostError &&
            tab === "gallery" &&
            (galleryItems.length ? (
              <div className="gallery-grid">
                {galleryItems.map((item, index) =>
                  item.mediaType === "video" ? (
                    <div className="gallery-item" key={item.id}>
                      <video
                        src={item.url}
                        controls
                        muted
                        playsInline
                        preload="metadata"
                      />
                    </div>
                  ) : (
                    <button
                      className="gallery-item"
                      key={item.id}
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          imageGallery.findIndex(
                            (image) => image.id === item.id,
                          ),
                        )
                      }
                      onKeyDown={(event) =>
                        event.key === "Enter" &&
                        setLightboxIndex(
                          imageGallery.findIndex(
                            (image) => image.id === item.id,
                          ),
                        )
                      }
                    >
                      <img
                        src={item.url}
                        alt={item.originalName || `Host image ${index + 1}`}
                        loading="lazy"
                      />
                    </button>
                  ),
                )}
              </div>
            ) : (
              <div className="bio-card">
                No gallery uploads by this host yet.
              </div>
            ))}
        </section>
      </div>

      <footer className="bio-footer">
        <button className="footer-btn" onClick={() => navigate("/message")}>
          <span className="dots" aria-hidden="true">
            ...
          </span>
          <span className="label">
            <ChatIcon />
            Say Hi
          </span>
        </button>
        <button
          className="footer-btn"
          onClick={() => host && setPendingProfile(host)}
        >
          <span className="dots" aria-hidden="true">
            ...
          </span>
          <span className="label">
            <CallIcon />
            Call Now
          </span>
        </button>
      </footer>

      {lightboxIndex !== null && imageGallery[lightboxIndex] && (
        <div
          className="gallery-lightbox-backdrop"
          role="presentation"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Expanded gallery image"
            onClick={(event) => event.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <button
              className="lightbox-close"
              type="button"
              aria-label="Close"
              onClick={() => setLightboxIndex(null)}
            >
              x
            </button>
            <button
              className="lightbox-nav left"
              type="button"
              aria-label="Previous image"
              onClick={showPrevImage}
            >
              {"<"}
            </button>
            <img src={imageGallery[lightboxIndex].url} alt="Expanded gallery" />
            <button
              className="lightbox-nav right"
              type="button"
              aria-label="Next image"
              onClick={showNextImage}
            >
              {">"}
            </button>
          </div>
        </div>
      )}

      <UserVideoCallFlow
        host={pendingProfile}
        onClose={() => setPendingProfile(null)}
        points={points}
        setPoints={setPoints}
        onRecharge={handleRecharge}
        currentUserName={storedUserProfile.name}
        currentUserAvatarSrc={storedUserProfile.avatar}
        currentUserId={storedUserProfile._id || storedUserProfile.userId || ""}
      />
    </div>
  );
}
