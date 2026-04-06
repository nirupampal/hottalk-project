import "./VerifiedPlatformNote.css";

export default function VerifiedPlatformNote({ className = "" }) {
  const classes = ["verified-platform-note", className].filter(Boolean).join(" ");

  return (
    <div className={classes} aria-label="Verified and certified platform">
      <p className="verified-platform-note-title">Verified &amp; Certified Platform</p>
      <p className="verified-platform-note-copy">
        <span>@2026 HOTTALK</span>
        <span>All rights reserved</span>
      </p>
    </div>
  );
}
