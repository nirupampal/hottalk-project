// /**
//  * server.js — Hot Talk API Server
//  * Fixed import paths to match real folder structure:
//  *   config/   → db.js, userDb.js, passport.js
//  *   middleware/ → auth.js, userAuth.js
//  *   routes/   → auth.js, profile.js, userAuth.js, userHosts.js,
//  *               userProfile.js, wallet.js, bank.js, uploads.js, videoCall.js
//  *   utils/    → presence.js (used internally by routes)
//  */

// import http from "http";
// import express from "express";
// import { Server as SocketIOServer } from "socket.io";
// import cors from "cors";
// import cookieParser from "cookie-parser";
// import passport from "passport";
// import dotenv from "dotenv";
// import path from "path";
// import { fileURLToPath } from "url";

// // ── Config ───────────────────────────────────────────────────────────────────
// import connectDB from "./config/db.js";
// import connectUserDB from "./config/userDb.js";
// import configurePassport from "./config/passport.js";

// // ── Routes ───────────────────────────────────────────────────────────────────
// import authRoutes from "./middleware/auth.js";
// import userAuthRoutes from "./middleware/userAuth.js";
// import protect from "./middleware/auth.js";
// import userProtect from "./middleware/userAuth.js";
// // import authRoutes from "./middleware/auth.js";
// import profileRoutes from "./routes/profile.js";
// // import userAuthRoutes from "./middleware/userAuth.js";
// import userHostsRoutes from "./routes/userHosts.js";
// import userProfileRoutes from "./routes/userProfile.js";
// import walletRoutes from "./routes/wallet.js";
// import bankRoutes from "./routes/bank.js";
// import uploadRoutes from "./routes/uploads.js";
// import videoCallRoutes, { initVideoCallSocket } from "./routes/videoCall.js";

// // ── Bootstrap ─────────────────────────────────────────────────────────────────
// dotenv.config();

// connectDB();
// connectUserDB();
// configurePassport();

// const app = express();
// const httpServer = http.createServer(app);

// // ── Socket.IO ─────────────────────────────────────────────────────────────────
// const io = new SocketIOServer(httpServer, {
//   cors: {
//     origin: process.env.CLIENT_URL || "http://localhost:5173",
//     credentials: true,
//   },
// });

// initVideoCallSocket(io);

// // ── Server config ─────────────────────────────────────────────────────────────
// const PORT = process.env.PORT || 5000;

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // Adjust these paths to wherever your built frontend dist folders are
// const hostAppDistDir = path.resolve(__dirname, "../project/dist");
// const userAppDistDir = path.resolve(__dirname, "../../user_project/dist");

// // ── Middleware ────────────────────────────────────────────────────────────────
// const corsOptions = {
//   origin: process.env.CLIENT_URL || "http://localhost:5173",
//   credentials: true,
// };
// app.use(cors(corsOptions));
// app.use(express.json({ limit: "50mb" }));
// app.use(express.urlencoded({ extended: true, limit: "50mb" }));
// app.use(cookieParser());
// app.use(passport.initialize());

// // ── REST Routes ───────────────────────────────────────────────────────────────
// app.use("/api/auth", authRoutes);
// app.use("/api/user-auth", userAuthRoutes);
// app.use("/api/user-hosts", userHostsRoutes);
// app.use("/api/user-profile", userProfileRoutes);
// app.use("/api/profile", profileRoutes);
// app.use("/api/wallet", walletRoutes);
// app.use("/api/bank", bankRoutes);
// app.use("/api/uploads", uploadRoutes);
// app.use("/api/video-call", videoCallRoutes);

// // ── Static + SPA ──────────────────────────────────────────────────────────────
// app.use("/user", express.static(userAppDistDir));
// app.use(express.static(hostAppDistDir));

// app.get("/api/health", (_req, res) =>
//   res.json({
//     success: true,
//     message: "Hot Talk API is running",
//     timestamp: new Date().toISOString(),
//   }),
// );

// app.get("/user/*", (_req, res) =>
//   res.sendFile(path.join(userAppDistDir, "index.html")),
// );
// app.get("*", (_req, res) =>
//   res.sendFile(path.join(hostAppDistDir, "index.html")),
// );

// // ── Error handlers ────────────────────────────────────────────────────────────
// app.use((req, res) =>
//   res
//     .status(404)
//     .json({ success: false, message: `Route ${req.originalUrl} not found` }),
// );
// app.use((err, _req, res, _next) => {
//   console.error("Server Error:", err);
//   res.status(500).json({ success: false, message: "Internal server error" });
// });

// // ── Start ─────────────────────────────────────────────────────────────────────
// httpServer.listen(PORT, () => {
//   console.log(`
//   ╔═══════════════════════════════════════════╗
//   ║   🔥 Hot Talk API Server                  ║
//   ║   Running on port ${PORT}                   ║
//   ║   Socket.IO  ✓  Agora Token  ✓            ║
//   ║   ${new Date().toISOString()}   ║
//   ╚═══════════════════════════════════════════╝
//   `);
// });

// export default app;

//v3
/**
 * server.js — Hot Talk API Server
 * Fixed import paths to match real folder structure:
 *   config/   → db.js, userDb.js, passport.js
 *   middleware/ → auth.js, userAuth.js
 *   routes/   → auth.js, profile.js, userAuth.js, userHosts.js,
 *               userProfile.js, wallet.js, bank.js, uploads.js, videoCall.js
 *   utils/    → presence.js (used internally by routes)
 */

/**
 * server.js — Hot Talk API Server
 *   config/   → db.js, userDb.js, passport.js
 *   middleware/ → auth.js (protect), userAuth.js (userProtect)  ← guards only
 *   routes/   → auth.js, userAuth.js, profile.js, userHosts.js,
 *               userProfile.js, wallet.js, bank.js, uploads.js, videoCall.js
 */

import http from "http";
import express from "express";
import { Server as SocketIOServer } from "socket.io";
import cors from "cors";
import cookieParser from "cookie-parser";
import passport from "passport";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// ── Config ────────────────────────────────────────────────────────────────────
import connectDB from "./config/db.js";
import connectUserDB from "./config/userDb.js";
import configurePassport from "./config/passport.js";

// ── Middleware (JWT guards — NOT used as routers) ─────────────────────────────
import protect from "./middleware/auth.js"; // host JWT guard
import userProtect from "./middleware/userAuth.js"; // user JWT guard

// ── Route handlers (Express Routers) ─────────────────────────────────────────
import authRoutes from "./routes/auth.js"; // ✅ /api/auth/*
import userAuthRoutes from "./routes/userAuth.js"; // ✅ /api/user-auth/*
import profileRoutes from "./routes/profile.js";
import userHostsRoutes from "./routes/userHosts.js";
import userProfileRoutes from "./routes/userProfile.js";
import walletRoutes from "./routes/wallet.js";
import bankRoutes from "./routes/bank.js";
import uploadRoutes from "./routes/uploads.js";
import videoCallRoutes, { initVideoCallSocket } from "./routes/videoCall.js";

// ── Bootstrap ──────────────────────────────────────────────────────────────────
dotenv.config();

connectDB();
connectUserDB();
configurePassport();

const app = express();
const httpServer = http.createServer(app);

// ── Socket.IO ──────────────────────────────────────────────────────────────────
const io = new SocketIOServer(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  },
});

initVideoCallSocket(io);

// ── Server config ──────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const hostAppDistDir = path.resolve(__dirname, "../project/dist");
const userAppDistDir = path.resolve(__dirname, "../../user_project/dist");

// ── Global Middleware ──────────────────────────────────────────────────────────
const corsOptions = {
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
};
app.use(cors(corsOptions));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(cookieParser());
app.use(passport.initialize());

// ── REST Routes ────────────────────────────────────────────────────────────────
app.use("/api/auth", authRoutes); // ✅ host login/signup/OTP
app.use("/api/user-auth", userAuthRoutes); // ✅ user signup/login/OTP
app.use("/api/user-hosts", userHostsRoutes);
app.use("/api/user-profile", userProfileRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/wallet", walletRoutes);
app.use("/api/bank", bankRoutes);
app.use("/api/uploads", uploadRoutes);
app.use("/api/video-call", videoCallRoutes);

// ── Health check ───────────────────────────────────────────────────────────────
app.get("/api/health", (_req, res) =>
  res.json({
    success: true,
    message: "Hot Talk API is running",
    timestamp: new Date().toISOString(),
  }),
);

// ── Static + SPA ───────────────────────────────────────────────────────────────
app.use("/user", express.static(userAppDistDir));
app.use(express.static(hostAppDistDir));

app.get("/user/*", (_req, res) =>
  res.sendFile(path.join(userAppDistDir, "index.html")),
);
app.get("*", (_req, res) =>
  res.sendFile(path.join(hostAppDistDir, "index.html")),
);

// ── Error handlers ─────────────────────────────────────────────────────────────
app.use((req, res) =>
  res
    .status(404)
    .json({ success: false, message: `Route ${req.originalUrl} not found` }),
);
app.use((err, _req, res, _next) => {
  console.error("Server Error:", err);
  res.status(500).json({ success: false, message: "Internal server error" });
});

// ── Start ──────────────────────────────────────────────────────────────────────
httpServer.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════╗
  ║   🔥 Hot Talk API Server                  ║
  ║   Running on port ${PORT}                   ║
  ║   Socket.IO  ✓  Agora Token  ✓            ║
  ║   ${new Date().toISOString()}   ║
  ╚═══════════════════════════════════════════╝
  `);
});

export default app;
