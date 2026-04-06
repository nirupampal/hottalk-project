import { useState } from "react";
import VerifiedPlatformNote from "./VerifiedPlatformNote.jsx";
import "./WelcomePage.css";
import FloatingLoveBackdrop from "./FloatingLoveBackdrop.jsx";

const POLICY_ROWS = [
  {
    label: "Privacy Policy",
    icon: "\uD83D\uDD10",
    accentClassName: "is-gold",
    actionKey: "privacy-policy"
  },
  {
    label: "Terms & Conditions",
    icon: "\uD83D\uDCDC",
    accentClassName: "is-peach",
    actionKey: "terms-and-conditions"
  },
  {
    label: "Community Guidelines",
    icon: "\uD83D\uDC65",
    accentClassName: "is-violet",
    actionKey: "community-guidelines"
  },
  {
    label: "Children & Minors Policy",
    icon: "\uD83D\uDC76",
    accentClassName: "is-amber",
    actionKey: "children-minors-policy"
  },
  {
    label: "Shipping Policy",
    icon: "\uD83D\uDCE6",
    accentClassName: "is-bronze",
    actionKey: "shipping-policy"
  },
  {
    label: "Usage Policy",
    icon: "\uD83D\uDCC4",
    accentClassName: "is-silver",
    actionKey: "usage-policy"
  },
  {
    label: "Contact Us",
    icon: "\uD83D\uDCDE",
    accentClassName: "is-pink",
    actionKey: "contact-us"
  }
];

export default function WelcomePage({
  onContinue,
  onOpenUser,
  onOpenPrivacyPolicy,
  onOpenTermsConditions,
  onOpenCommunityGuidelines,
  onOpenChildrenMinorsPolicy,
  onOpenShippingPolicy,
  onOpenUsagePolicy,
  onOpenContactUs
}) {
  const [logoSrc, setLogoSrc] = useState("/logo_2.png");

  return (
    <section className="welcome-page-screen welcome-flow-page-shell" aria-label="Welcome page">
      <FloatingLoveBackdrop variant="welcome" />

      <div className="welcome-page-content">
        <div className="welcome-page-top-actions">
          <button
            type="button"
            className="welcome-page-button welcome-page-user-button"
            onClick={onOpenUser}
          >
            User Login
          </button>
        </div>

        <h1 className="welcome-page-title">Welcome to HOTTALK App</h1>
        <p className="welcome-page-kicker">Connect with real people</p>

        <div className="welcome-page-logo-frame">
          <div className="welcome-page-logo-glow" />
          <img
            className="welcome-page-logo-image"
            src={logoSrc}
            alt="HOT TALK logo"
            onError={() => setLogoSrc("/logo.png")}
          />
        </div>

        <section className="welcome-page-legal" aria-label="Policies and legal">
          <h2 className="welcome-page-legal-title">Policies &amp; Legal</h2>
          <span className="welcome-page-legal-line" aria-hidden="true" />

          <div className="welcome-page-legal-list">
            {POLICY_ROWS.map((row) => (
              <button
                key={row.label}
                type="button"
                className="welcome-page-legal-row welcome-page-legal-row-button"
                onClick={() => {
                  if (row.actionKey === "privacy-policy") {
                    onOpenPrivacyPolicy();
                    return;
                  }

                  if (row.actionKey === "terms-and-conditions") {
                    onOpenTermsConditions();
                    return;
                  }

                  if (row.actionKey === "community-guidelines") {
                    onOpenCommunityGuidelines();
                    return;
                  }

                  if (row.actionKey === "children-minors-policy") {
                    onOpenChildrenMinorsPolicy();
                    return;
                  }

                  if (row.actionKey === "shipping-policy") {
                    onOpenShippingPolicy();
                    return;
                  }

                  if (row.actionKey === "usage-policy") {
                    onOpenUsagePolicy();
                    return;
                  }

                  onOpenContactUs();
                }}
              >
                <span
                  className={`welcome-page-legal-icon ${row.accentClassName}`}
                  aria-hidden="true"
                >
                  {row.icon}
                </span>
                <span className="welcome-page-legal-label">{row.label}</span>
              </button>
            ))}
          </div>
        </section>

        <VerifiedPlatformNote />

        <button type="button" className="welcome-page-button" onClick={onContinue}>
          Enter Website
        </button>
      </div>
    </section>
  );
}
