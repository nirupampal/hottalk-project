import "./PrivacyPolicyPage.css";
import FloatingLoveBackdrop from "./FloatingLoveBackdrop.jsx";

const PRIVACY_SECTIONS = [
  {
    title: "Introduction",
    paragraphs: [
      'Biswa Bangla Social Networking Services ("we", "our", "us", or "the Platform") respects the privacy of its users and is committed to protecting their personal information.',
      "This Privacy Policy explains how we collect, use, store, share, and protect user data when you access or use our social networking and online friendship services.",
      "By accessing or using our website, mobile application, or related services, you agree to the terms of this Privacy Policy."
    ]
  },
  {
    title: "2. Eligibility (18+ Only)",
    paragraphs: ["Our services are strictly intended for individuals who are 18 years of age or older."],
    bullets: [
      "You are at least 18 years old",
      "You have the legal capacity to enter into this agreement",
      "We do not knowingly collect data from minors. Accounts found to belong to users under 18 may be suspended or permanently deleted."
    ]
  },
  {
    title: "3. Information We Collect",
    groups: [
      {
        title: "a) Personal Information",
        bullets: [
          "Name or nickname",
          "Date of birth / age confirmation",
          "Gender",
          "Email address",
          "Phone number",
          "Profile photographs",
          "Location (city/state)"
        ]
      },
      {
        title: "b) Account & Usage Information",
        bullets: [
          "Login details",
          "Messages, chats, and interactions (subject to law)",
          "Preferences and interests",
          "Device information (IP address, browser type, operating system)"
        ]
      },
      {
        title: "c) Automatically Collected Information",
        bullets: [
          "Cookies and similar tracking technologies",
          "Log files",
          "App or website usage statistics"
        ]
      }
    ]
  },
  {
    title: "4. Purpose of Data Collection",
    paragraphs: ["We use your information to:"],
    bullets: [
      "Create and manage user accounts",
      "Provide social networking and friendship features",
      "Enable communication between users",
      "Improve platform functionality and user experience",
      "Ensure safety, security, and fraud prevention",
      "Comply with legal and regulatory requirements",
      "Respond to customer support queries"
    ]
  },
  {
    title: "5. Sharing of Information",
    paragraphs: [
      "We do not sell or rent personal data to third parties.",
      "Information may be shared only:"
    ],
    bullets: [
      "With service providers (hosting, payment, technical support)",
      "When required by law, court order, or government authority",
      "To protect our legal rights, safety, and platform integrity",
      "With user consent"
    ]
  },
  {
    title: "6. User Content & Communication",
    paragraphs: [
      "Users are responsible for the content they share, including messages, images, and profile details.",
      "We reserve the right to monitor, remove, or restrict content that:"
    ],
    bullets: [
      "Violates laws",
      "Is abusive, obscene, fraudulent, or harmful",
      "Breaches our terms or community guidelines"
    ]
  },
  {
    title: "7. Data Security",
    paragraphs: [
      "We implement reasonable technical and organizational security measures to protect user data against:"
    ],
    bullets: ["Unauthorized access", "Loss", "Misuse", "Alteration"],
    footer:
      "However, no online system is 100% secure, and users share information at their own risk."
  },
  {
    title: "8. User Rights",
    paragraphs: ["You have the right to:"],
    bullets: [
      "Access your personal data",
      "Update or correct information",
      "Request deletion of your account",
      "Withdraw consent (where applicable)"
    ],
    footer: "Requests can be made by contacting us at the email addresses below."
  },
  {
    title: "9. Refund Policy",
    paragraphs: [
      "Most payments made on the platform are non-refundable, except where required by law or when a verified technical error prevents service activation.",
      "Refund requests should be raised within 48 hours with valid payment proof and registered account details."
    ],
    bullets: [
      "No refund for change of mind or inactivity",
      "No refund for account suspension due to policy violation",
      "Approved refunds are sent back to the original payment method"
    ]
  }
];

export default function PrivacyPolicyPage({ onBack }) {
  return (
    <section
      className="privacy-policy-page-screen welcome-flow-page-shell"
      aria-label="Privacy Policy page"
    >
      <FloatingLoveBackdrop />

      <div className="welcome-flow-page-content">
        <header className="privacy-policy-page-topbar">
          <button type="button" className="privacy-policy-page-back" onClick={onBack}>
            <span aria-hidden="true">{"\u2190"}</span>
            <span>Back</span>
          </button>
        </header>

        <div className="privacy-policy-page-hero">
          <h1>Privacy Policy &amp; Refund Policy</h1>
          <p>For Users Above 18 Years of Age Only</p>
          <span className="privacy-policy-page-hero-line" aria-hidden="true" />
        </div>

        <article className="privacy-policy-page-card">
          {PRIVACY_SECTIONS.map((section) => (
            <section key={section.title} className="privacy-policy-page-section">
              <h2>{section.title}</h2>

              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              {section.groups?.map((group) => (
                <div key={group.title} className="privacy-policy-page-group">
                  <h3>{group.title}</h3>
                  <ul>
                    {group.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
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

          <section className="privacy-policy-page-alert" aria-label="Age restriction notice">
            <h2>Age Restriction Notice</h2>
            <p>
              Warning: This platform is strictly for users 18 years of age or older.
              Children and minors are prohibited from using this service.
            </p>
          </section>

          <section className="privacy-policy-page-contact" aria-label="Contact information">
            <h2>Contact Information</h2>
            <p className="privacy-policy-page-contact-name">
              Biswa Bangla Social Networking Club
            </p>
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
