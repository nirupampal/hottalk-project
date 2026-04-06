import { useCallback, useEffect, useRef, useState } from "react";
import AgoraRTC from "agora-rtc-sdk-ng";
import { io } from "socket.io-client";
import { assetPath } from "../utils/assetPath.js";
import "../styles/video-call-user.css";

const AGORA_APP_ID = "1b9847836c7a4002bf02dc44c99263b3";
const CALL_RATE_PER_MINUTE = 20;
const MINIMUM_CALL_BALANCE = CALL_RATE_PER_MINUTE;

const fallbackAvatar = assetPath("logo_31.png");

const getApiBaseUrl = () => {
  const rawBaseUrl = String(import.meta.env.VITE_API_URL || "").trim();
  return rawBaseUrl.replace(/\/+$/, "");
};

const buildApiUrl = (path) => `${getApiBaseUrl()}${path}`;

const logCallDebug = (message, details) => {
  if (details === undefined) {
    console.log(`[UserVideoCallFlow] ${message}`);
    return;
  }

  console.log(`[UserVideoCallFlow] ${message}`, details);
};

const getStoredAuthToken = () => {
  try {
    return (
      window.localStorage.getItem("hottalk_user_token") ||
      window.localStorage.getItem("hottalk_token") ||
      ""
    );
  } catch {
    return "";
  }
};

const buildChannel = (hostId, userId) => `call_${hostId}_${userId}`;

const buildAgoraUid = (...parts) => {
  const seed = parts.filter(Boolean).join(":");
  let hash = 0;

  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) >>> 0;
  }

  return (hash % 2147483646) + 1;
};

const fetchAgoraToken = async (channelName, uid = 0) => {
  const authToken = getStoredAuthToken();
  const res = await fetch(buildApiUrl("/api/video-call/token"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
    },
    credentials: "include",
    body: JSON.stringify({ channelName, uid }),
  });
  const data = await res.json();
  if (!data.success) {
    throw new Error(data.message || "Failed to get Agora token");
  }
  return data.token;
};

const fmt = (seconds) =>
  `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

const MicIcon = ({ muted = false }) => (
  <svg viewBox="0 0 24 24" fill="none">
    <path
      d="M12 4.5a2.5 2.5 0 0 1 2.5 2.5v4.5a2.5 2.5 0 0 1-5 0V7A2.5 2.5 0 0 1 12 4.5Z"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7.5 10.5a4.5 4.5 0 1 0 9 0"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
    <path
      d="M12 15v4"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
    <path
      d="M9.5 19h5"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
    {muted ? (
      <path
        d="M5 5l14 14"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    ) : null}
  </svg>
);

const CameraIcon = ({ off = false }) => (
  <svg viewBox="0 0 24 24" fill="none">
    <rect
      x="3.5"
      y="7"
      width="11"
      height="10"
      rx="2.2"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <path
      d="M14.5 10.5 20 8v8l-5.5-2.5"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
    {off ? (
      <path
        d="M5 5l14 14"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    ) : null}
  </svg>
);

const ChatIcon = () => (
  <svg viewBox="0 0 24 24" fill="none">
    <path
      d="M5 17.5 3.5 21l3.7-2.1H18a3.5 3.5 0 0 0 3.5-3.5v-7A3.5 3.5 0 0 0 18 5H6A3.5 3.5 0 0 0 2.5 8.5v7A2 2 0 0 0 5 17.5Z"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
  </svg>
);

const VideoIcon = () => (
  <svg viewBox="0 0 24 24" fill="none">
    <rect
      x="3"
      y="6.5"
      width="12"
      height="11"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <path
      d="M15 10.5 20 8v8l-5-2.5"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>
);

const WalletIcon = () => (
  <svg viewBox="0 0 24 24" fill="none">
    <path
      d="M4 7.5h13.5a2 2 0 0 1 2 2v6.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8.5Z"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path
      d="M4 7.5V6a2 2 0 0 1 2-2h9"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <circle cx="16.5" cy="13" r="1.2" fill="currentColor" />
  </svg>
);

const EndCallIcon = () => (
  <svg viewBox="0 0 64 64" fill="none">
    <path
      d="M18 34c7.7-3.8 20.3-3.8 28 0l2.2 1.1c1.2.6 1.8 2 1.4 3.3l-1.3 4.7c-.4 1.5-2 2.3-3.5 1.9l-4.5-1.2c-1.3-.3-2.2-1.5-2.2-2.9v-2.6c-3.4-.6-6.8-.6-10.2 0v2.6c0 1.4-.9 2.6-2.2 2.9l-4.5 1.2c-1.5.4-3.1-.4-3.5-1.9l-1.3-4.7c-.4-1.3.2-2.7 1.4-3.3L18 34Z"
      fill="currentColor"
    />
  </svg>
);

export default function UserVideoCallFlow({
  host,
  onClose,
  points,
  setPoints,
  onRecharge,
  currentUserName = "You",
  currentUserAvatarSrc = "",
  currentUserId = "",
}) {
  const [phase, setPhase] = useState("closed");
  const [callSeconds, setCallSeconds] = useState(0);
  const [chargedMinutes, setChargedMinutes] = useState(0);
  const [showMessages, setShowMessages] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [notice, setNotice] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const agoraClientRef = useRef(null);
  const localAudioRef = useRef(null);
  const localVideoRef = useRef(null);
  const remoteVideoElRef = useRef(null);
  const localVideoElRef = useRef(null);

  const socketRef = useRef(null);
  const channelRef = useRef("");
  const billedRef = useRef(0);
  const msgBodyRef = useRef(null);
  const timerRef = useRef(null);

  const clearVideoContainers = useCallback(() => {
    if (localVideoElRef.current) {
      localVideoElRef.current.innerHTML = "";
    }
    if (remoteVideoElRef.current) {
      remoteVideoElRef.current.innerHTML = "";
    }
  }, []);

  const playTrackSafely = useCallback(async (label, playFn) => {
    try {
      await playFn();
    } catch (error) {
      console.error(`[UserVideoCallFlow] ${label} failed`, error);
    }
  }, []);

  const playLocalPreview = useCallback(() => {
    if (!localVideoRef.current || !localVideoElRef.current || !isCameraOn) {
      return;
    }
    void playTrackSafely("local video playback", () =>
      localVideoRef.current.play(localVideoElRef.current),
    );
  }, [isCameraOn, playTrackSafely]);

  const playRemotePreview = useCallback(() => {
    if (!remoteVideoElRef.current || !agoraClientRef.current) {
      return;
    }

    agoraClientRef.current.remoteUsers.forEach((remoteUser) => {
      if (remoteUser.videoTrack) {
        void playTrackSafely("remote video playback", () =>
          remoteUser.videoTrack.play(remoteVideoElRef.current),
        );
      }
    });
  }, [playTrackSafely]);

  const attachExistingRemoteTracks = useCallback(async (client) => {
    if (!client) {
      return;
    }

    const remoteUsers = Array.isArray(client.remoteUsers)
      ? client.remoteUsers
      : [];

    await Promise.all(
      remoteUsers.map(async (remoteUser) => {
        if (remoteUser.hasVideo) {
          await client.subscribe(remoteUser, "video").catch(() => {});
          if (remoteVideoElRef.current) {
            if (remoteUser.videoTrack) {
              await playTrackSafely("existing remote video playback", () =>
                remoteUser.videoTrack.play(remoteVideoElRef.current),
              );
            }
          }
        }

        if (remoteUser.hasAudio) {
          await client.subscribe(remoteUser, "audio").catch(() => {});
          if (remoteUser.audioTrack) {
            await playTrackSafely("existing remote audio playback", () =>
              remoteUser.audioTrack.play(),
            );
          }
        }
      }),
    );
  }, [playTrackSafely]);

  const scheduleRemoteAttach = useCallback((client) => {
    [120, 420, 1200].forEach((delayMs) => {
      window.setTimeout(async () => {
        await attachExistingRemoteTracks(client);
        playRemotePreview();
      }, delayMs);
    });
  }, [attachExistingRemoteTracks, playRemotePreview]);

  const resetState = useCallback(() => {
    setCallSeconds(0);
    setChargedMinutes(0);
    setShowMessages(false);
    setMessages([]);
    setDraft("");
    setIsMuted(false);
    setIsCameraOn(true);
    setNotice("");
    setErrorMsg("");
    billedRef.current = 0;
  }, []);

  const leaveAgora = useCallback(async () => {
    clearInterval(timerRef.current);

    const client = agoraClientRef.current;
    const localAudioTrack = localAudioRef.current;
    const localVideoTrack = localVideoRef.current;

    try {
      if (client) {
        const publishedTracks = [localAudioTrack, localVideoTrack].filter(Boolean);
        if (publishedTracks.length) {
          await client.unpublish(publishedTracks).catch(() => {});
        }
        client.remoteUsers?.forEach((remoteUser) => {
          remoteUser.audioTrack?.stop();
          remoteUser.videoTrack?.stop();
        });
        await client.leave().catch(() => {});
        client.removeAllListeners?.();
      }
    } catch (_) {
      // Keep cleanup quiet so the flow can close safely.
    } finally {
      localAudioTrack?.stop();
      localAudioTrack?.getMediaStreamTrack?.()?.stop();
      localAudioTrack?.close();
      localVideoTrack?.stop();
      localVideoTrack?.getMediaStreamTrack?.()?.stop();
      localVideoTrack?.close();
      localAudioRef.current = null;
      localVideoRef.current = null;
      agoraClientRef.current = null;
      clearVideoContainers();
    }
  }, [clearVideoContainers]);

  const disconnectSocket = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null;
    }
  }, []);

  const teardown = useCallback(async () => {
    await leaveAgora();
    disconnectSocket();
  }, [disconnectSocket, leaveAgora]);

  const closeFlow = useCallback(async () => {
    await teardown();
    setPhase("closed");
    onClose?.();
  }, [onClose, teardown]);

  useEffect(() => {
    if (!host) {
      setPhase("closed");
      return undefined;
    }

    resetState();
    setPhase("request");
    setMessages([
      {
        id: "sys",
        author: "system",
        text: `Rate: Rs ${CALL_RATE_PER_MINUTE}/min`,
      },
      {
        id: "host",
        author: "host",
        text: `Hi, I'm ${host.name}. Live chat is on during the call.`,
      },
    ]);

    return () => {
      teardown();
    };
  }, [host, resetState, teardown]);

  useEffect(() => {
    if (phase !== "active") {
      return;
    }

    const completedMinutes = Math.floor(callSeconds / 60);
    if (!completedMinutes || completedMinutes <= billedRef.current) {
      return;
    }

    const dueMinutes = completedMinutes - billedRef.current;
    const charge = dueMinutes * CALL_RATE_PER_MINUTE;

    if (points < charge) {
      socketRef.current?.emit("call:end", {
        reason: "balance-depleted",
        callChannel: channelRef.current,
      });
      setPhase("insufficient");
      teardown();
      return;
    }

    billedRef.current = completedMinutes;
    setChargedMinutes(completedMinutes);
    setPoints((currentPoints) => Math.max(0, currentPoints - charge));
    setNotice(`Rs ${charge} charged for minute ${completedMinutes}.`);
  }, [callSeconds, phase, points, setPoints, teardown]);

  useEffect(() => {
    if (!notice) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => setNotice(""), 2600);
    return () => window.clearTimeout(timeoutId);
  }, [notice]);

  useEffect(() => {
    if (showMessages && msgBodyRef.current) {
      msgBodyRef.current.scrollTop = msgBodyRef.current.scrollHeight;
    }
  }, [messages, showMessages]);

  useEffect(() => {
    playLocalPreview();
  }, [playLocalPreview, phase]);

  useEffect(() => {
    if (phase !== "active") {
      return;
    }

    playRemotePreview();
  }, [phase, playRemotePreview]);

  const appendPeerMessage = useCallback((text, author) => {
    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: `${author}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        author,
        text,
      },
    ]);
    setShowMessages(true);
  }, []);

  const joinCall = useCallback(async () => {
    if (!host?.id || !currentUserId) {
      setErrorMsg("Could not start the call. Please login again.");
      setPhase("error");
      return;
    }

    if (points < MINIMUM_CALL_BALANCE) {
      setPhase("insufficient");
      return;
    }

    const channel = buildChannel(host.id, currentUserId);
    channelRef.current = channel;
    logCallDebug("Starting call request.", {
      hostId: host.id,
      userId: currentUserId,
      channel,
    });

    const socket = io(buildApiUrl("/video-call"), {
      query: { userId: currentUserId, role: "user", channelName: channel },
      withCredentials: true,
      transports: ["websocket"],
    });
    socketRef.current = socket;

    socket.on("call:accepted", async ({ callChannel }) => {
      const resolvedChannel = callChannel || channel;
      channelRef.current = resolvedChannel;
      setPhase("active");
      setNotice("Connecting call...");
      logCallDebug("Call accepted by host.", { resolvedChannel });
      const userUid = buildAgoraUid("user", currentUserId, resolvedChannel);

      let token;
      try {
        token = await fetchAgoraToken(resolvedChannel, userUid);
        logCallDebug("Fetched Agora token.", { resolvedChannel, userUid });
      } catch (_) {
        setErrorMsg("Could not get call token. Please try again.");
        setPhase("error");
        socket.emit("call:end", {
          reason: "user-token-fetch-failed",
          callChannel: resolvedChannel,
        });
        await teardown();
        return;
      }

      const client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
      agoraClientRef.current = client;

      client.on("user-published", async (remoteUser, mediaType) => {
        logCallDebug("Remote user published media.", {
          uid: remoteUser.uid,
          mediaType,
        });
        await client.subscribe(remoteUser, mediaType);
        if (mediaType === "video" && remoteVideoElRef.current) {
          await playTrackSafely("remote video playback", () =>
            remoteUser.videoTrack.play(remoteVideoElRef.current),
          );
        }
        if (mediaType === "audio") {
          await playTrackSafely("remote audio playback", () =>
            remoteUser.audioTrack.play(),
          );
        }
      });

      client.on("user-joined", async (remoteUser) => {
        logCallDebug("Remote user joined Agora channel.", { uid: remoteUser.uid });
        await attachExistingRemoteTracks(client);
        playRemotePreview();
        scheduleRemoteAttach(client);
      });

      client.on("user-left", (remoteUser, reason) => {
        logCallDebug("Remote user left Agora channel.", {
          uid: remoteUser?.uid,
          reason,
        });
        remoteUser?.audioTrack?.stop();
        remoteUser?.videoTrack?.stop();
        clearVideoContainers();
        playLocalPreview();
      });

      client.on("user-unpublished", (remoteUser, mediaType) => {
        logCallDebug("Remote user unpublished media.", {
          uid: remoteUser.uid,
          mediaType,
        });
        if (mediaType === "video") {
          remoteUser.videoTrack?.stop();
        }
        if (mediaType === "audio") {
          remoteUser.audioTrack?.stop();
        }
      });

      client.on("connection-state-change", (currentState, previousState, reason) => {
        logCallDebug("Agora connection state changed.", {
          previousState,
          currentState,
          reason,
        });
      });

      try {
        await client.join(AGORA_APP_ID, resolvedChannel, token, userUid);
        logCallDebug("Joined Agora channel.", { resolvedChannel, userUid });
      } catch (error) {
        console.error("[UserVideoCallFlow][Agora join]", error);
        setErrorMsg("Could not connect the call. Please try again.");
        setPhase("error");
        socket.emit("call:end", {
          reason: "user-agora-join-failed",
          callChannel: resolvedChannel,
        });
        await teardown();
        return;
      }

      const tracksToPublish = [];

      try {
        const videoTrack = await AgoraRTC.createCameraVideoTrack();
        localVideoRef.current = videoTrack;
        tracksToPublish.push(videoTrack);
        if (localVideoElRef.current) {
          await playTrackSafely("local video preview", () =>
            videoTrack.play(localVideoElRef.current),
          );
        }
      } catch (error) {
        console.error("[UserVideoCallFlow] Camera track failed", error);
        setIsCameraOn(false);
      }

      try {
        const audioTrack = await AgoraRTC.createMicrophoneAudioTrack();
        localAudioRef.current = audioTrack;
        tracksToPublish.push(audioTrack);
      } catch (error) {
        console.error("[UserVideoCallFlow] Microphone track failed", error);
        setIsMuted(true);
      }

      if (tracksToPublish.length) {
        await client.publish(tracksToPublish);
        logCallDebug("Published local media tracks.", {
          count: tracksToPublish.length,
        });
      } else {
        setNotice("Connected in listen-only mode. Enable camera/mic permissions.");
      }

      await attachExistingRemoteTracks(client);
      playRemotePreview();
      scheduleRemoteAttach(client);

      timerRef.current = window.setInterval(
        () => setCallSeconds((seconds) => seconds + 1),
        1000,
      );
      setNotice(`Call connected. Rs ${CALL_RATE_PER_MINUTE} charged per minute.`);
    });

    socket.on("call:rejected", () => {
      logCallDebug("Call rejected by host.");
      setNotice("Host declined the call.");
      disconnectSocket();
      setPhase("closed");
      onClose?.();
    });

    socket.on("call:ended", async ({ endedBy } = {}) => {
      logCallDebug("Call ended event received.", { endedBy });
      await teardown();
      setPhase("closed");
      setNotice(endedBy === "host" ? "Host ended the call." : "Call ended.");
      onClose?.();
    });

    socket.on("call:signal", ({ type, text } = {}) => {
      if (type !== "chat" || !text) {
        return;
      }
      logCallDebug("Chat message received from host.");
      appendPeerMessage(text, "host");
    });

    socket.on("connect", () => {
      logCallDebug("Socket connected. Sending call request.", {
        socketId: socket.id,
      });
      socket.emit("call:request", {
        hostId: host.id,
        userName: currentUserName,
        userAvatar: currentUserAvatarSrc,
      });
    });

    socket.on("connect_error", (error) => {
      console.error("[UserVideoCallFlow] Socket connect error", error);
      setErrorMsg("Could not connect the video call server.");
      setPhase("error");
    });

    setPhase("ringing");
  }, [
    appendPeerMessage,
    currentUserAvatarSrc,
    currentUserId,
    currentUserName,
    disconnectSocket,
    host,
    leaveAgora,
    onClose,
    points,
    playLocalPreview,
    playTrackSafely,
    attachExistingRemoteTracks,
    teardown,
    playRemotePreview,
    scheduleRemoteAttach,
    clearVideoContainers,
  ]);

  const toggleMute = useCallback(async () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (!nextMuted && !localAudioRef.current && agoraClientRef.current) {
      try {
        const audioTrack = await AgoraRTC.createMicrophoneAudioTrack();
        localAudioRef.current = audioTrack;
        await agoraClientRef.current.publish([audioTrack]);
      } catch (error) {
        console.error("[UserVideoCallFlow] Unable to enable microphone", error);
        setIsMuted(true);
        setNotice("Microphone is unavailable.");
        return;
      }
    }

    await localAudioRef.current?.setEnabled(!nextMuted);
  }, [isMuted]);

  const toggleCamera = useCallback(async () => {
    const nextCameraState = !isCameraOn;
    setIsCameraOn(nextCameraState);

    if (nextCameraState && !localVideoRef.current && agoraClientRef.current) {
      try {
        const videoTrack = await AgoraRTC.createCameraVideoTrack();
        localVideoRef.current = videoTrack;
        await agoraClientRef.current.publish([videoTrack]);
      } catch (error) {
        console.error("[UserVideoCallFlow] Unable to enable camera", error);
        setIsCameraOn(false);
        setNotice("Camera is unavailable.");
        return;
      }
    }

    await localVideoRef.current?.setEnabled(nextCameraState);
    if (nextCameraState) {
      window.setTimeout(() => {
        playLocalPreview();
      }, 0);
    } else {
      localVideoRef.current?.stop();
    }
  }, [isCameraOn, playLocalPreview]);

  const sendMessage = useCallback(() => {
    const text = draft.trim();
    if (!text) {
      return;
    }

    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: `me-${Date.now()}`,
        author: "me",
        text,
      },
    ]);
    setDraft("");
    setShowMessages(true);

    socketRef.current?.emit("call:signal", {
      callChannel: channelRef.current,
      type: "chat",
      text,
      from: currentUserName,
      fromRole: "user",
    });
  }, [currentUserName, draft]);

  const handleEndCall = useCallback(async () => {
    socketRef.current?.emit("call:end", {
      reason: "user-ended",
      callChannel: channelRef.current,
    });
    await closeFlow();
  }, [closeFlow]);

  const chargedAmount = chargedMinutes * CALL_RATE_PER_MINUTE;
  const secondsToNextCharge = 60 - (callSeconds % 60 || 0);
  const nextChargeLabel = fmt(secondsToNextCharge === 0 ? 60 : secondsToNextCharge);

  if (!host || phase === "closed") {
    return null;
  }

  if (phase === "request") {
    return (
      <div
        className="video-call-dialog-backdrop"
        role="presentation"
        onClick={closeFlow}
      >
        <div
          className="video-call-dialog"
          role="dialog"
          aria-modal="true"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="video-call-dialog__icon">
            <VideoIcon />
          </div>
          <h3>Start a video call with {host.name}?</h3>
          <p>
            Full-screen video with live chat. Billing is Rs {CALL_RATE_PER_MINUTE}{" "}
            per minute.
          </p>
          <p className="video-call-dialog__meta">
            Minimum balance: Rs {MINIMUM_CALL_BALANCE}
          </p>
          <div className="video-call-dialog__actions">
            <button
              className="video-call-dialog__button video-call-dialog__button--ghost"
              onClick={closeFlow}
            >
              Cancel
            </button>
            <button
              className="video-call-dialog__button video-call-dialog__button--primary"
              onClick={joinCall}
            >
              <VideoIcon />
              <span>Start Call</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "ringing") {
    return (
      <div className="video-call-dialog-backdrop" role="presentation">
        <div className="video-call-dialog" role="dialog" aria-modal="true">
          <div
            className="video-call-dialog__icon"
            style={{ animation: "pulse 1s infinite" }}
          >
            <VideoIcon />
          </div>
          <h3>Calling {host.name}...</h3>
          <p>Waiting for the host to accept your call.</p>
          <div className="video-call-dialog__actions">
            <button
              className="video-call-dialog__button video-call-dialog__button--ghost"
              onClick={closeFlow}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "insufficient") {
    return (
      <div
        className="video-call-dialog-backdrop"
        role="presentation"
        onClick={closeFlow}
      >
        <div
          className="video-call-dialog video-call-dialog--wallet"
          role="dialog"
          aria-modal="true"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="video-call-dialog__icon">
            <WalletIcon />
          </div>
          <h3>Balance too low</h3>
          <p>
            You need at least Rs {MINIMUM_CALL_BALANCE} to call {host.name}.
          </p>
          <div className="video-call-dialog__actions">
            <button
              className="video-call-dialog__button video-call-dialog__button--ghost"
              onClick={closeFlow}
            >
              Close
            </button>
            <button
              className="video-call-dialog__button video-call-dialog__button--primary"
              onClick={() => {
                closeFlow();
                onRecharge?.();
              }}
            >
              Recharge
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "error") {
    return (
      <div
        className="video-call-dialog-backdrop"
        role="presentation"
        onClick={closeFlow}
      >
        <div
          className="video-call-dialog"
          role="dialog"
          aria-modal="true"
          onClick={(event) => event.stopPropagation()}
        >
          <h3>Call Error</h3>
          <p>{errorMsg || "Something went wrong."}</p>
          <div className="video-call-dialog__actions">
            <button
              className="video-call-dialog__button video-call-dialog__button--ghost"
              onClick={closeFlow}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="video-call-screen" role="dialog" aria-modal="true">
      <div className="video-call-screen__backdrop" />

      <section className="video-call-screen__stage">
        <div
          ref={remoteVideoElRef}
          className="video-call-screen__remote-video"
          aria-label={`${host.name} video feed`}
          style={{
            width: "100%",
            height: "100%",
            background: "#000",
            position: "absolute",
            inset: 0,
          }}
        />

        <div className="video-call-screen__topbar">
          <div className="video-call-screen__identity">
            <img
              className="video-call-screen__host-avatar"
              src={host.avatarSrc || fallbackAvatar}
              alt={host.name}
            />
            <div>
              <h2>{host.name}</h2>
              <p>Live now</p>
            </div>
          </div>
          <div className="video-call-screen__stats">
            <div className="video-call-chip video-call-chip--accent">
              {fmt(callSeconds)}
            </div>
            <div className="video-call-chip">Balance Rs {points}</div>
            <div className="video-call-chip">Spent Rs {chargedAmount}</div>
            <div className="video-call-chip">Next charge {nextChargeLabel}</div>
          </div>
        </div>

        <div className="video-call-screen__center-copy">
          <div className="video-call-badge">Rs {CALL_RATE_PER_MINUTE} / min</div>
          <div className="video-call-badge video-call-badge--muted">
            Live chat enabled
          </div>
        </div>

        <aside className={`video-call-chat${showMessages ? " is-open" : ""}`}>
          <div className="video-call-chat__head">
            <div>
              <strong>Live chat</strong>
              <span>Chat during the call</span>
            </div>
            <button
              type="button"
              onClick={() => setShowMessages(false)}
              aria-label="Close"
            >
              x
            </button>
          </div>
          <div className="video-call-chat__body" ref={msgBodyRef}>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`video-call-message video-call-message--${message.author}`}
              >
                {message.text}
              </div>
            ))}
          </div>
          <div className="video-call-chat__composer">
            <input
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  sendMessage();
                }
              }}
              placeholder="Type a message"
            />
            <button type="button" onClick={sendMessage}>
              Send
            </button>
          </div>
        </aside>

        <div className="video-call-screen__local-preview">
          {isCameraOn ? (
            <>
              <div
                ref={localVideoElRef}
                className="video-call-screen__local-video"
              />
              <span>You</span>
            </>
          ) : (
            <div className="video-call-screen__camera-off">
              <CameraIcon off />
              <span>Camera off</span>
            </div>
          )}
        </div>

        {notice ? (
          <div className="video-call-notice" aria-live="polite">
            {notice}
          </div>
        ) : null}

        <div className="video-call-screen__controls">
          <button
            className={`video-call-control${isMuted ? " is-muted" : ""}`}
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute" : "Mute"}
          >
            <MicIcon muted={isMuted} />
          </button>
          <button
            className={`video-call-control${!isCameraOn ? " is-muted" : ""}`}
            type="button"
            onClick={toggleCamera}
            aria-label="Toggle camera"
          >
            <CameraIcon off={!isCameraOn} />
          </button>
          <button
            className={`video-call-control${showMessages ? " is-active" : ""}`}
            type="button"
            onClick={() => setShowMessages((value) => !value)}
            aria-label="Live chat"
          >
            <ChatIcon />
          </button>
          <button
            className="video-call-control video-call-control--end"
            type="button"
            onClick={handleEndCall}
            aria-label="End call"
          >
            <EndCallIcon />
          </button>
        </div>
      </section>
    </div>
  );
}
