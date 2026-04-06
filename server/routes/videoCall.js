/**
 * routes/videoCall.js
 * ─────────────────────────────────────────────────────────────────────────────
 * REST endpoint  →  POST /api/video-call/token
 * Socket.IO namespace  →  handled by initVideoCallSocket(io)
 *
 * FIXES APPLIED:
 *  1. anyAuth middleware — accepts EITHER host JWT (protect) OR user JWT
 *     (userProtect) so both hosts and users can fetch Agora tokens.
 *  2. call:request — routes call:incoming to "host_<hostId>" room instead
 *     of the user's channelName room (host was never in that room).
 *  3. call:accept — host joins the actual call channel room before emitting
 *     call:accepted, and accepts { callChannel } payload from the client.
 *  4. call:reject / call:end / call:signal — all updated to work with the
 *     correct room model: host lives in "host_<hostId>", calls live in
 *     "call_<hostId>_<userId>".
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { Router } from "express";
import jwt from "jsonwebtoken";
import agoraToken from "agora-access-token";
import User from "../models/User.js";
import { getHottalkUserModel } from "../models/HottalkUser.js";
import { getUserJwtSecret } from "../middleware/userAuth.js";

const { RtcTokenBuilder, RtcRole } = agoraToken;
const router = Router();

// ── Agora credentials ────────────────────────────────────────────────────────
const AGORA_APP_ID =
  process.env.AGORA_APP_ID || "1b9847836c7a4002bf02dc44c99263b3";
const AGORA_APP_CERT =
  process.env.AGORA_APP_CERT || "d82c5a441d5e430da5f0f769ec83ecba";
const TOKEN_EXPIRY_SECONDS = 3600; // 1 hour

const getAuthTokenFromRequest = (req) => {
  if (req.cookies?.token) {
    return req.cookies.token;
  }

  if (req.cookies?.userToken) {
    return req.cookies.userToken;
  }

  if (typeof req.body?.token === "string" && req.body.token.trim()) {
    return req.body.token.trim();
  }

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    return req.headers.authorization.split(" ")[1];
  }

  return "";
};

const authenticateVideoCallRequest = async (req) => {
  const token = getAuthTokenFromRequest(req);

  if (!token) {
    return null;
  }

  const hostSecret = process.env.JWT_SECRET;
  const userSecret = getUserJwtSecret();

  try {
    const decoded = jwt.verify(token, hostSecret);
    const host = await User.findById(decoded.id);

    if (host && !host.blocked) {
      return { kind: "host", account: host };
    }
  } catch {
    // Fall through to user authentication.
  }

  try {
    const decoded = jwt.verify(token, userSecret);
    const HottalkUser = await getHottalkUserModel();
    const user = await HottalkUser.findById(decoded.id);

    if (user && !user.blocked) {
      return { kind: "user", account: user };
    }
  } catch {
    return null;
  }

  return null;
};

// ── POST /api/video-call/token ────────────────────────────────────────────────
// Body: { channelName, uid? }
// Returns: { success, token, appId, channelName, uid }
router.post("/token", async (req, res) => {
  const authResult = await authenticateVideoCallRequest(req);

  if (!authResult) {
    return res.status(401).json({ success: false, message: "Not authenticated." });
  }

  const { channelName, uid = 0 } = req.body;
  const normalizedUid = Number.isFinite(Number(uid))
    ? Math.max(0, Math.floor(Number(uid)))
    : 0;

  if (!channelName) {
    return res
      .status(400)
      .json({ success: false, message: "channelName is required." });
  }

  const expireAt = Math.floor(Date.now() / 1000) + TOKEN_EXPIRY_SECONDS;

  const token = RtcTokenBuilder.buildTokenWithUid(
    AGORA_APP_ID,
    AGORA_APP_CERT,
    channelName,
    normalizedUid,
    RtcRole.PUBLISHER,
    expireAt,
  );

  return res.json({
    success: true,
    token,
    appId: AGORA_APP_ID,
    channelName,
    uid: normalizedUid,
  });
});

export default router;

// ─────────────────────────────────────────────────────────────────────────────
// Socket.IO signalling layer
// Call initVideoCallSocket(io) once from server.js after io is created.
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Room model (FIXED):
 *
 *   Host socket  → joins room  "host_<hostId>"
 *                  This is a permanent "mailbox" room for the host.
 *                  Any user who wants to call this host sends call:request
 *                  to this room.
 *
 *   User socket  → joins room  "call_<hostId>_<userId>"
 *                  This is the actual call channel.  When the host accepts,
 *                  it also joins this room so both sides are in the same room.
 *
 * sessions[callChannel] = { hostSocketId, userSocketId, callChannel, startedAt }
 */
const sessions = {};

const findSessionByHostSocketId = (hostSocketId) =>
  Object.entries(sessions).find(([, session]) => session.hostSocketId === hostSocketId);

export function initVideoCallSocket(io) {
  const ns = io.of("/video-call");

  ns.on("connection", (socket) => {
    const { userId, role, channelName } = socket.handshake.query;
    // role        → "host" | "user"
    // channelName → for host: "host_<hostId>"
    //               for user: "call_<hostId>_<userId>"

    if (!channelName || !role) {
      socket.disconnect(true);
      return;
    }

    // Every socket joins its own declared room immediately
    socket.join(channelName);
    console.log(`[VideoCall] ${role} (${userId}) joined room "${channelName}"`);

    // ── HOST: register as ready ───────────────────────────────────────────────
    // Fired by HostVideoCallListener right after connect.
    // No extra action needed — socket is already in "host_<hostId>" room.
    socket.on("call:host-ready", () => {
      if (role !== "host") return;
      console.log(
        `[VideoCall] Host ${userId} is ready in room "${channelName}"`,
      );
    });

    // ── USER: request a call ─────────────────────────────────────────────────
    // channelName here is  "call_<hostId>_<userId>"
    // hostId is sent in the payload so we can route to "host_<hostId>"
    socket.on("call:request", ({ hostId, userName, userAvatar }) => {
      if (role !== "user") return;

      const callChannel = channelName; // "call_<hostId>_<userId>"
      const hostRoom = `host_${hostId}`; // "host_<hostId>"

      // Store session keyed by the actual call channel
      sessions[callChannel] = {
        callChannel,
        hostRoom,
        hostSocketId: null,
        userSocketId: socket.id,
        startedAt: null,
      };

      console.log(
        `[VideoCall] User ${userId} calling host room "${hostRoom}" via channel "${callChannel}"`,
      );
      console.log(
        `[VideoCall] Active session created: ${JSON.stringify({
          callChannel,
          hostRoom,
          userSocketId: socket.id,
        })}`,
      );

      // ✅ FIX: emit to the HOST's room, not to the user's call channel.
      // The host socket is in "host_<hostId>" and would never see an event
      // emitted to "call_<hostId>_<userId>" before it joins that room.
      ns.to(hostRoom).emit("call:incoming", {
        callChannel, // ← the actual Agora / call channel name
        userName,
        userAvatar,
        userId,
        hostId,
      });
    });

    // ── HOST: accept the call ─────────────────────────────────────────────────
    // Payload: { callChannel }  — the actual "call_<hostId>_<userId>" room
    socket.on("call:accept", ({ callChannel } = {}) => {
      if (role !== "host") return;
      if (!callChannel) return;

      // ✅ FIX: host joins the actual call channel room so both sides share it.
      socket.join(callChannel);

      if (sessions[callChannel]) {
        sessions[callChannel].hostSocketId = socket.id;
        sessions[callChannel].startedAt = new Date();
      }

      console.log(
        `[VideoCall] Host ${userId} accepted — joined room "${callChannel}"`,
      );
      console.log(
        `[VideoCall] Session state on accept: ${JSON.stringify(
          sessions[callChannel] || null,
        )}`,
      );

      // Emit to the call channel; both user (already there) and host (just joined) receive it.
      ns.to(callChannel).emit("call:accepted", { callChannel });
    });

    // ── HOST: reject the call ─────────────────────────────────────────────────
    // Payload: { callChannel }
    socket.on("call:reject", ({ callChannel } = {}) => {
      if (role !== "host") return;
      if (!callChannel) return;

      ns.to(callChannel).emit("call:rejected", { callChannel });
      delete sessions[callChannel];

      console.log(`[VideoCall] Host ${userId} rejected call "${callChannel}"`);
    });

    // ── EITHER SIDE: end the call ─────────────────────────────────────────────
    // For the user the room IS channelName ("call_<hostId>_<userId>").
    // For the host the room is passed as payload.callChannel.
    socket.on(
      "call:end",
      ({ reason = "ended", callChannel: payloadChannel } = {}) => {
        // Determine the correct call channel:
        //   • user  → always their own channelName query param
        //   • host  → must pass callChannel in the payload (they may be in multiple rooms)
        const targetChannel =
          role === "user" ? channelName : payloadChannel || channelName;

        ns.to(targetChannel).emit("call:ended", {
          callChannel: targetChannel,
          reason,
          endedBy: role,
        });
        delete sessions[targetChannel];

        console.log(
          `[VideoCall] Call "${targetChannel}" ended by ${role}. Reason: ${reason}`,
        );
      },
    );

    // ── EITHER SIDE: signal passthrough ──────────────────────────────────────
    // For chat messages, ICE candidates, etc.
    // User is in the call channel; host joins the call channel on accept,
    // so socket.to(channelName) correctly broadcasts to the other peer.
    socket.on("call:signal", (payload = {}) => {
      const hostSession = role === "host" ? findSessionByHostSocketId(socket.id) : null;
      const targetChannel =
        payload.callChannel ||
        (role === "user" ? channelName : hostSession?.[0]);

      if (!targetChannel) {
        console.warn(
          `[VideoCall] Dropping signal from ${role} (${userId}) because no target channel was resolved.`,
          payload,
        );
        return;
      }

      // For chat and other signalling we always forward into the active call room.
      socket.to(targetChannel).emit("call:signal", payload);
      console.log(
        `[VideoCall] Forwarded signal "${payload.type || "unknown"}" from ${role} (${userId}) to "${targetChannel}"`,
      );
    });

    // ── Disconnect cleanup ────────────────────────────────────────────────────
    socket.on("disconnect", () => {
      console.log(
        `[VideoCall] ${role} (${userId}) disconnected from room "${channelName}"`,
      );

      // Determine if this socket was part of an active call
      // User: channelName IS the call channel
      // Host: iterate sessions to find their socket
      if (role === "user") {
        const session = sessions[channelName];
        if (session) {
          ns.to(channelName).emit("call:ended", {
            callChannel: channelName,
            reason: "peer-disconnected",
            endedBy: "user",
          });
          delete sessions[channelName];
        }
      } else {
        // Host disconnected — find any session they were part of
        for (const [callChannel, session] of Object.entries(sessions)) {
          if (session.hostSocketId === socket.id) {
            ns.to(callChannel).emit("call:ended", {
              callChannel,
              reason: "peer-disconnected",
              endedBy: "host",
            });
            delete sessions[callChannel];
            break;
          }
        }
      }
    });
  });

  console.log("[VideoCall] Socket.IO /video-call namespace ready.");
}
