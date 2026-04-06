/**
 * fix-imports.js  — v2
 * Run once from server/ folder:   node fix-imports.js
 *
 * For every managed file it:
 *   1. Reads the file
 *   2. Strips \r (Windows CRLF)
 *   3. Rewrites every  from "./flat-file.js"  to the correct relative path
 *      based on WHERE the file lives and WHERE the imported file lives.
 *   4. Writes back only if something changed
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.dirname(fileURLToPath(import.meta.url)); // = server/

// ── Canonical location of every flat file ────────────────────────────────────
// key = bare filename,  value = path relative to server/
const REAL_LOCATION = {
  // config
  "db.js": "config/db.js",
  "userDb.js": "config/userDb.js",
  "passport.js": "config/passport.js",

  // middleware
  "auth.js": "middleware/auth.js",
  "userAuth.js": "middleware/userAuth.js",

  // models
  "User.js": "models/User.js",
  "Upload.js": "models/Upload.js",
  "HottalkUser.js": "models/HottalkUser.js",
  "BankDetails.js": "models/BankDetails.js",
  "Withdrawal.js": "models/Withdrawal.js",
  "HostOtpSession.js": "models/HostOtpSession.js",
  "UserOtpSession.js": "models/UserOtpSession.js",

  // utils
  "presence.js": "utils/presence.js",
  "userAuthUtils.js": "utils/userAuthUtils.js",
  "userOtp.js": "utils/userOtp.js",
};

// ── Files to patch  (relative to server/) ────────────────────────────────────
const FILES_TO_PATCH = [
  "server.js",
  "config/passport.js",
  "middleware/auth.js",
  "middleware/userAuth.js",
  "models/HottalkUser.js",
  "routes/auth.js",
  "routes/profile.js",
  "routes/userAuth.js",
  "routes/userHosts.js",
  "routes/userProfile.js",
  "routes/wallet.js",
  "routes/bank.js",
  "routes/uploads.js",
  "routes/videoCall.js",
  "utils/presence.js",
];

// ── Core: compute the correct relative import path ───────────────────────────
// fromFile  = e.g. "routes/userHosts.js"
// toFile    = e.g. "models/User.js"
// returns   = e.g. "../models/User.js"
function relativeImport(fromFile, toFile) {
  const fromDir = path.dirname(path.join(ROOT, fromFile));
  const toAbs = path.join(ROOT, toFile);
  let rel = path.relative(fromDir, toAbs).replace(/\\/g, "/");
  if (!rel.startsWith(".")) rel = "./" + rel;
  return rel;
}

// ── Patch a single source string ─────────────────────────────────────────────
function patch(source, fromFile) {
  // Match:  from "./anything.js"  OR  from '../anything.js'
  // We only rewrite imports whose bare filename exists in REAL_LOCATION
  return source.replace(
    /from\s+(['"])(\.\.?\/[^'"]+\.js)\1/g,
    (match, quote, importPath) => {
      const bare = path.basename(importPath); // e.g. "User.js"
      const realRel = REAL_LOCATION[bare];
      if (!realRel) return match; // not managed — leave alone

      const correct = relativeImport(fromFile, realRel);
      return `from ${quote}${correct}${quote}`;
    },
  );
}

// ── Run ───────────────────────────────────────────────────────────────────────
let patched = 0,
  skipped = 0;

for (const file of FILES_TO_PATCH) {
  const abs = path.join(ROOT, file);
  if (!fs.existsSync(abs)) {
    console.warn(`  ⚠  NOT FOUND — skipping: ${file}`);
    skipped++;
    continue;
  }

  const original = fs.readFileSync(abs, "utf8");
  const noCR = original.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const fixed = patch(noCR, file);

  if (fixed === original) {
    console.log(`  ✅ unchanged : ${file}`);
    skipped++;
  } else {
    fs.writeFileSync(abs, fixed, "utf8");
    console.log(`  🔧 patched   : ${file}`);
    patched++;
  }
}

console.log(`\nFinished — ${patched} patched, ${skipped} unchanged/skipped.`);
console.log("Next step: npx nodemon server.js");
