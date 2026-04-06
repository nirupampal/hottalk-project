import { useCallback, useEffect, useRef, useState } from "react";
import AgoraRTC from "agora-rtc-sdk-ng";
import { io } from "socket.io-client";
import { assetPath } from "../utils/assetPath.js";
import "../styles/video-call-user.css";

const AGORA_APP_ID = "1b9847836c7a4002bf02dc44c99263b3";
const HOST_EARNING_PER_MINUTE = 20;
const fallbackAvatar = assetPath("logo_31.png");

const getApiBaseUrl = () => {
  const rawBaseUrl = String(import.meta.env.VITE_API_URL || "").trim();
  return rawBaseUrl.replace(/\/+$/, "");
};

const buildApiUrl = (path) => `${getApiBaseUrl()}${path}`;

const logCallDebug = (message, details) => {
  if (details === undefined) {
    console.log(`[HostVideoCallListener] ${message}`);
    return;
  }

  console.log(`[HostVideoCallListener] ${message}`, details);
};

const getStoredAuthToken = () => {
  try {
    return (
      window.localStorage.getItem("hottalk_token") ||
      window.localStorage.getItem("hottalk_user_token") ||
      ""
    );
  } catch {
    return "";
  }
};

const fetchAgoraToken = async (callChannel, uid = 0) => {
  const authToken = getStoredAuthToken();
  const res = await fetch(buildApiUrl("/api/video-call/token"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
    },
    credentials: "include",
    body: JSON.stringify({ channelName: callChannel, uid }),
  });
  const data = await res.json();
  if (!data.success) {
    throw new Error(data.message || "Token request failed");
  }
  return data.token;
};

const fmt = (seconds) =>
  `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

const buildAgoraUid = (...parts) => {
  const seed = parts.filter(Boolean).join(":");
  let hash = 0;

  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) >>> 0;
  }

  return (hash % 2147483646) + 1;
};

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

const EndCallIcon = () => (
  <svg viewBox="0 0 64 64" fill="none">
    <path
      d="M18 34c7.7-3.8 20.3-3.8 28 0l2.2 1.1c1.2.6 1.8 2 1.4 3.3l-1.3 4.7c-.4 1.5-2 2.3-3.5 1.9l-4.5-1.2c-1.3-.3-2.2-1.5-2.2-2.9v-2.6c-3.4-.6-6.8-.6-10.2 0v2.6c0 1.4-.9 2.6-2.2 2.9l-4.5 1.2c-1.5.4-3.1-.4-3.5-1.9l-1.3-4.7c-.4-1.3.2-2.7 1.4-3.3L18 34Z"
      fill="currentColor"
    />
  </svg>
);

export default function HostVideoCallListener({
  currentHostId,
  currentHostName = "Host",
}) {
  const [incoming, setIncoming] = useState(null);
  const [callPhase, setCallPhase] = useState("idle");
  const [callSeconds, setCallSeconds] = useState(0);
  const [showMessages, setShowMessages] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [notice, setNotice] = useState("");

  const socketRef = useRef(null);
  const agoraClientRef = useRef(null);
  const localAudioRef = useRef(null);
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const localVideoElRef = useRef(null);
  const timerRef = useRef(null);
  const msgBodyRef = useRef(null);
  const callChannelRef = useRef("");

  const clearVideoContainers = useCallback(() => {
    if (localVideoElRef.current) {
      localVideoElRef.current.innerHTML = "";
    }
    if (remoteVideoRef.current) {
      remoteVideoRef.current.innerHTML = "";
    }
  }, []);

  const playTrackSafely = useCallback(async (label, playFn) => {
    try {
      await playFn();
    } catch (error) {
      console.error(`[HostVideoCallListener] ${label} failed`, error);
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
    if (!remoteVideoRef.current || !agoraClientRef.current) {
      return;
    }

    agoraClientRef.current.remoteUsers.forEach((remoteUser) => {
      if (remoteUser.videoTrack) {
        void playTrackSafely("remote video playback", () =>
          remoteUser.videoTrack.play(remoteVideoRef.current),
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
          if (remoteVideoRef.current) {
            if (remoteUser.videoTrack) {
              await playTrackSafely("existing remote video playback", () =>
                remoteUser.videoTrack.play(remoteVideoRef.current),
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

  const resetCallUi = useCallback(() => {
    setCallSeconds(0);
    setShowMessages(false);
    setMessages([]);
    setDraft("");
    setIsMuted(false);
    setIsCameraOn(true);
    callChannelRef.current = "";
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
      // Keep teardown silent for smoother close handling.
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

  const appendPeerMessage = useCallback((text, author = "host") => {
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

  useEffect(() => {
    if (!currentHostId) {
      return undefined;
    }

    const hostRoom = `host_${currentHostId}`;

    const socket = io(buildApiUrl("/video-call"), {
      query: { userId: currentHostId, role: "host", channelName: hostRoom },
      withCredentials: true,
      transports: ["websocket"],
    });
    socketRef.current = socket;

    socket.on("connect", () => {
      logCallDebug("Socket connected. Host listener ready.", {
        socketId: socket.id,
        hostRoom,
      });
      socket.emit("call:host-ready");
    });

    socket.on("connect_error", (error) => {
      console.error("[HostVideoCallListener] Socket connect error", error);
      setNotice("Could not connect the video call server.");
    });

    socket.on(
      "call:incoming",
      ({ callChannel, userName, userAvatar, userId, hostId }) => {
        logCallDebug("Incoming call received.", {
          callChannel,
          userId,
          hostId,
        });
        callChannelRef.current = callChannel;
        setIncoming({ callChannel, userName, userAvatar, userId, hostId });
        setMessages([
          {
            id: "sys",
            author: "system",
            text: `Host earning: Rs ${HOST_EARNING_PER_MINUTE}/min`,
          },
          {
            id: "user-intro",
            author: "host",
            text: `${userName || "User"} is calling. Live chat is available.`,
          },
        ]);
        setDraft("");
        setShowMessages(false);
        setCallPhase("ringing");
      },
    );

    socket.on("call:signal", ({ type, text } = {}) => {
      if (type !== "chat" || !text) {
        return;
      }
      logCallDebug("Chat message received from user.");
      appendPeerMessage(text, "user");
    });

    socket.on("call:ended", async ({ endedBy, reason } = {}) => {
      logCallDebug("Call ended event received.", { endedBy, reason });
      await leaveAgora();
      setCallPhase("ended");
      setNotice(
        endedBy === "user"
          ? "User ended the call."
          : reason === "balance-depleted"
            ? "Call ended because user balance was low."
            : "Call ended.",
      );
      setTimeout(() => {
        resetCallUi();
        setCallPhase("idle");
        setIncoming(null);
        setNotice("");
      }, 2500);
    });

    return () => {
      leaveAgora();
      socket.disconnect();
      socketRef.current = null;
    };
  }, [appendPeerMessage, currentHostId, leaveAgora, resetCallUi]);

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
  }, [playLocalPreview, callPhase]);

  useEffect(() => {
    if (callPhase !== "active") {
      return;
    }

    playRemotePreview();
  }, [callPhase, playRemotePreview]);

  const acceptCall = useCallback(async () => {
    if (!incoming?.callChannel) {
      return;
    }

    const { callChannel } = incoming;
    callChannelRef.current = callChannel;
    logCallDebug("Accepting incoming call.", { callChannel, currentHostId });
    socketRef.current?.emit("call:accept", { callChannel });
    setCallPhase("active");
    setNotice("Connecting call...");
    const hostUid = buildAgoraUid("host", currentHostId, callChannel);

    let token;
    try {
      token = await fetchAgoraToken(callChannel, hostUid);
      logCallDebug("Fetched Agora token.", { callChannel, hostUid });
    } catch (error) {
      console.error("[HostVideoCallListener] Token fetch failed:", error);
      setNotice("Could not get call token. Please try again.");
      socketRef.current?.emit("call:end", {
        reason: "host-token-fetch-failed",
        callChannel,
      });
      await leaveAgora();
      resetCallUi();
      setCallPhase("idle");
      setIncoming(null);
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
      if (mediaType === "video" && remoteVideoRef.current) {
        await playTrackSafely("remote video playback", () =>
          remoteUser.videoTrack.play(remoteVideoRef.current),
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
      await client.join(AGORA_APP_ID, callChannel, token, hostUid);
      logCallDebug("Joined Agora channel.", { callChannel, hostUid });
    } catch (error) {
      console.error("[HostVideoCallListener] Agora channel join failed:", error);
      setNotice("Could not connect the call. Please try again.");
      socketRef.current?.emit("call:end", {
        reason: "host-agora-join-failed",
        callChannel,
      });
      await leaveAgora();
      resetCallUi();
      setCallPhase("idle");
      setIncoming(null);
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
      console.error("[HostVideoCallListener] Camera track failed:", error);
      setIsCameraOn(false);
    }

    try {
      const audioTrack = await AgoraRTC.createMicrophoneAudioTrack();
      localAudioRef.current = audioTrack;
      tracksToPublish.push(audioTrack);
    } catch (error) {
      console.error("[HostVideoCallListener] Microphone track failed:", error);
      setIsMuted(true);
    }

    if (tracksToPublish.length) {
      await client.publish(tracksToPublish);
      logCallDebug("Published local media tracks.", {
        count: tracksToPublish.length,
      });
    } else {
      setNotice(
        "Call connected, but camera and microphone are unavailable on host.",
      );
    }

    await attachExistingRemoteTracks(client);
    playRemotePreview();
    scheduleRemoteAttach(client);

    setCallSeconds(0);
    timerRef.current = window.setInterval(
      () => setCallSeconds((seconds) => seconds + 1),
      1000,
    );
    setNotice("Call connected.");
  }, [
    attachExistingRemoteTracks,
    clearVideoContainers,
    incoming,
    leaveAgora,
    playLocalPreview,
    playRemotePreview,
    playTrackSafely,
    resetCallUi,
    scheduleRemoteAttach,
    currentHostId,
  ]);

  const rejectCall = useCallback(() => {
    if (!incoming?.callChannel) {
      return;
    }

    socketRef.current?.emit("call:reject", { callChannel: incoming.callChannel });
    logCallDebug("Rejected incoming call.", {
      callChannel: incoming.callChannel,
    });
    resetCallUi();
    setCallPhase("idle");
    setIncoming(null);
  }, [incoming, resetCallUi]);

  const endCall = useCallback(async () => {
    if (!callChannelRef.current) {
      return;
    }

    socketRef.current?.emit("call:end", {
      reason: "host-ended",
      callChannel: callChannelRef.current,
    });
    logCallDebug("Ending active call.", {
      callChannel: callChannelRef.current,
    });
    await leaveAgora();
    resetCallUi();
    setCallPhase("idle");
    setIncoming(null);
  }, [leaveAgora, resetCallUi]);

  const toggleMute = useCallback(async () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (!nextMuted && !localAudioRef.current && agoraClientRef.current) {
      try {
        const audioTrack = await AgoraRTC.createMicrophoneAudioTrack();
        localAudioRef.current = audioTrack;
        await agoraClientRef.current.publish([audioTrack]);
      } catch (error) {
        console.error("[HostVideoCallListener] Unable to enable microphone:", error);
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
        console.error("[HostVideoCallListener] Unable to enable camera:", error);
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
    if (!text || !callChannelRef.current) {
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
      callChannel: callChannelRef.current,
      type: "chat",
      text,
      from: currentHostName,
      fromRole: "host",
    });
    logCallDebug("Sent chat message to user.");
  }, [currentHostName, draft]);

  if (callPhase === "idle") {
    return null;
  }

  if (callPhase === "ringing") {
    return (
      <div className="video-call-dialog-backdrop">
        <div className="video-call-dialog" role="dialog" aria-modal="true">
          {incoming?.userAvatar ? (
            <img
              src={incoming.userAvatar}
              alt={incoming.userName}
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                objectFit: "cover",
                marginBottom: 12,
              }}
            />
          ) : null}
          <h3>Incoming call</h3>
          <p>
            <strong>{incoming?.userName || "A user"}</strong> wants to video
            call you.
          </p>
          <div className="video-call-dialog__actions">
            <button
              className="video-call-dialog__button video-call-dialog__button--ghost"
              onClick={rejectCall}
            >
              Decline
            </button>
            <button
              className="video-call-dialog__button video-call-dialog__button--primary"
              onClick={acceptCall}
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    );
  }

  const earnedMinutes = Math.floor(callSeconds / 60);
  const hostEarnings = earnedMinutes * HOST_EARNING_PER_MINUTE;
  const secondsToNextEarning = 60 - (callSeconds % 60 || 0);
  const nextEarningLabel = fmt(secondsToNextEarning === 0 ? 60 : secondsToNextEarning);

  if (callPhase === "active" || callPhase === "ended") {
    return (
      <div className="video-call-screen" role="dialog" aria-modal="true">
        <div className="video-call-screen__backdrop" />

        <section className="video-call-screen__stage">
          <div
            ref={remoteVideoRef}
            className="video-call-screen__remote-video"
            aria-label={`${incoming?.userName || "User"} video feed`}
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
                src={incoming?.userAvatar || fallbackAvatar}
                alt={incoming?.userName || "User"}
              />
              <div>
                <h2>{incoming?.userName || "User"}</h2>
                <p>Live now</p>
              </div>
            </div>
            <div className="video-call-screen__stats">
              <div className="video-call-chip video-call-chip--accent">
                {fmt(callSeconds)}
              </div>
              <div className="video-call-chip">Earned Rs {hostEarnings}</div>
              <div className="video-call-chip">Next earning {nextEarningLabel}</div>
            </div>
          </div>

          <div className="video-call-screen__center-copy">
            <div className="video-call-badge">
              Earn Rs {HOST_EARNING_PER_MINUTE} / min
            </div>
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
              onClick={endCall}
              aria-label="End call"
            >
              <EndCallIcon />
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="video-call-dialog-backdrop">
      <div className="video-call-dialog" role="dialog" aria-modal="true">
        <div className="video-call-dialog__icon">
          <VideoIcon />
        </div>
        <h3>Call ended</h3>
        <p>The video call has finished.</p>
      </div>
    </div>
  );
}
