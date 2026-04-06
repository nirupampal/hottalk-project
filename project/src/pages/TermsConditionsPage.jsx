import "./TermsConditionsPage.css";
import FloatingLoveBackdrop from "./FloatingLoveBackdrop.jsx";

const TERMS_SECTIONS = [
  {
    title: "Acceptance of Terms",
    paragraphs: [
      'By accessing or using Biswa Bangla Social Networking Services ("the Platform", "we", "us", "our"), you agree to comply with and be bound by these Terms & Conditions.'
    ],
    notice: "If you do not agree, please do not use our services."
  },
  {
    title: "2. Eligibility (18+ Only)",
    bullets: [
      "This Platform is strictly for individuals aged 18 years or above.",
      "By registering, you confirm that you are legally eligible to use the service.",
      "Accounts found to belong to users under 18 will be terminated without notice."
    ]
  },
  {
    title: "3. Nature of Service",
    bullets: [
      "The Platform provides social networking and online friendship services.",
      "We do not guarantee friendships, relationships, or personal outcomes.",
      "All interactions are voluntary and at the user's own discretion and risk."
    ]
  },
  {
    title: "4. User Responsibilities",
    paragraphs: ["Users agree:"],
    bullets: [
      "To provide accurate and truthful information",
      "Not to impersonate others",
      "Not to upload or share illegal, obscene, abusive, threatening, misleading, or harmful content",
      "Not to harass, exploit, or scam other users",
      "Not to misuse the platform for commercial, illegal, or fraudulent purposes"
    ],
    warning: "Violation of these rules may result in account suspension or permanent termination."
  },
  {
    title: "5. User Content",
    bullets: [
      "Users are solely responsible for the content they post or share.",
      "We reserve the right to remove any content that violates laws, morals, or platform guidelines.",
      "We are not responsible for user-generated content or offline interactions."
    ]
  },
  {
    title: "6. Account Suspension & Termination",
    paragraphs: ["We may suspend or terminate accounts:"],
    bullets: [
      "For violation of Terms & Conditions",
      "For false age or identity information",
      "For abusive or suspicious behavior",
      "For legal or regulatory compliance"
    ],
    footer: "No compensation will be provided for terminated accounts."
  },
  {
    title: "7. Payments & Subscriptions",
    bullets: [
      "Certain features may require paid subscriptions or one-time payments.",
      "Prices are displayed clearly before purchase.",
      "Payments once made are subject to our Refund Policy."
    ]
  },
  {
    title: "8. Limitation of Liability",
    bullets: [
      "We are not responsible for user behavior, communications, or offline meetings.",
      "We do not guarantee uninterrupted, error-free service.",
      "Use of the platform is at your own risk."
    ]
  }
];

const REFUND_SECTIONS = [
  {
    title: "1. General Policy",
    paragraphs: [
      "All payments made on the Platform are non-refundable except where required by law or explicitly stated otherwise."
    ]
  },
  {
    title: "2. No Refund Situations",
    paragraphs: ["Refunds will not be provided for:"],
    bullets: [
      "Change of mind after purchase",
      "Inactivity or lack of usage",
      "Account suspension or termination due to policy violations",
      "Dissatisfaction with matches, friendships, or interactions",
      "Failure to read Terms & Conditions before purchase"
    ]
  },
  {
    title: "3. Technical Errors",
    paragraphs: ["Refunds may be considered only if:"],
    bullets: [
      "A payment was deducted but the service was not activated due to a technical error",
      "The issue is reported within 48 hours of the transaction",
      "Proof of payment is provided"
    ],
    footer: "Approval of such refunds is at the sole discretion of management."
  },
  {
    title: "4. Refund Processing",
    paragraphs: ["If approved:"],
    bullets: [
      "Refunds will be processed to the original payment method",
      "Processing time may take 7-10 business days"
    ]
  }
];

export default function TermsConditionsPage({ onBack }) {
  return (
    <section
      className="terms-page-screen welcome-flow-page-shell"
      aria-label="Terms and Conditions page"
    >
      <FloatingLoveBackdrop />

      <div className="welcome-flow-page-content">
        <header className="terms-page-topbar">
          <button type="button" className="terms-page-back" onClick={onBack}>
            <span aria-hidden="true">{"\u2190"}</span>
            <span>Back</span>
          </button>
        </header>

        <div className="terms-page-hero">
          <h1>Terms &amp; Conditions And Refund Policy</h1>
          <p>For Users Above 18 Years of Age Only</p>
          <span className="terms-page-hero-line" aria-hidden="true" />
        </div>

        <article className="terms-page-card">
          {TERMS_SECTIONS.map((section) => (
            <section key={section.title} className="terms-page-section">
              <h2>{section.title}</h2>

              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              {section.bullets?.length ? (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}

              {section.notice ? <p className="terms-page-note">{section.notice}</p> : null}
              {section.warning ? <p className="terms-page-warning">{section.warning}</p> : null}
              {section.footer ? <p>{section.footer}</p> : null}
            </section>
          ))}

          <section className="terms-page-refund-header">
            <h2>Refund Policy</h2>
          </section>

          {REFUND_SECTIONS.map((section) => (
            <section key={section.title} className="terms-page-section">
              <h2>{section.title}</h2>

              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              {section.bullets?.length ? (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}

              {section.footer ? <p>{section.footer}</p> : null}
            </section>
          ))}

          <section className="terms-page-alert" aria-label="Age restriction notice">
            <h2>Age Restriction Notice</h2>
            <p>
              Warning: This platform is strictly for users 18 years of age or older.
              Children and minors are prohibited from using this service.
            </p>
          </section>

          <section className="terms-page-contact" aria-label="Contact information">
            <h2>Contact Information</h2>
            <p className="terms-page-contact-name">Biswa Bangla Social Networking Club</p>
            <p>Building No. Unit No- 11/W/2, Room 2</p>
            <p>Road Street - Action Area II/04, Street No. 373</p>
            <p>Manicasadona, Newtown</p>
            <p>Kolkata, West Bengal - 700161</p>
            <a href="mailto:customercare@biswabanglasocialnetworkingservices.com">
              customercare@biswabanglasocialnetworkingservices.com
            </a>
            <a href="mailto:customercarebiswabanglasocial@gmail.com">
              customercarebiswabanglasocial@gmail.com
            </a>
          </section>
        </article>
      </div>
    </section>
  );
}
