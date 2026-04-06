import "./CommunityGuidelinesPage.css";
import FloatingLoveBackdrop from "./FloatingLoveBackdrop.jsx";

const GUIDELINE_SECTIONS = [
  {
    title: "1. Age Requirement",
    paragraphs: [
      "Biswa Bangla Social Networking Services is strictly intended only for individuals who are 18 years of age or older.",
      "By accessing or using this platform, users confirm that they meet the minimum age requirement."
    ]
  },
  {
    title: "2. Responsible Use",
    paragraphs: ["Users are expected to:"],
    bullets: [
      "Use the platform respectfully and lawfully",
      "Avoid harassment, abuse, hate speech, or inappropriate behavior",
      "Share accurate information and refrain from misleading or fraudulent activity",
      "Respect the privacy and consent of other members",
      "Treat all users with dignity and courtesy",
      "Report any suspicious or harmful behavior immediately"
    ]
  },
  {
    title: "3. Prohibited Activities",
    paragraphs: ["The following activities are strictly not allowed:"],
    bullets: [
      "Use of the service by anyone under 18 years of age",
      "Posting or sharing illegal, obscene, or offensive content",
      "Impersonation, scams, or misuse of personal information",
      "Any activity that violates applicable laws or regulations",
      "Harassment, bullying, or threatening behavior",
      "Sharing explicit adult content or nudity",
      "Spam, commercial solicitation, or advertising",
      "Attempting to hack or compromise platform security"
    ],
    warning: "Violation of these rules may result in immediate account suspension or permanent termination."
  },
  {
    title: "4. Account Responsibility",
    paragraphs: [
      "Each user is responsible for maintaining the confidentiality of their account details and for all activities conducted through their account."
    ],
    bullets: [
      "Keep your password secure and do not share it with others",
      "You are responsible for all activity on your account, even if unauthorized",
      "Report any unauthorized access immediately to our support team"
    ]
  },
  {
    title: "5. Content Standards",
    paragraphs: ["When posting content or communicating:"],
    bullets: [
      "Be respectful and considerate of others",
      "Do not post misleading or false information",
      "Respect intellectual property rights",
      "Avoid posting personal information of others without consent",
      "Keep conversations friendly and appropriate"
    ]
  },
  {
    title: "6. Safety & Privacy",
    bullets: [
      "Never share OTP codes, passwords, bank details, or credit card information",
      "Be cautious when sharing personal information",
      "Report suspicious users or behavior immediately",
      "Use the platform's built-in features for communication and payments",
      "Do not arrange physical meetings without proper safety precautions"
    ]
  },
  {
    title: "7. Reporting & Support",
    paragraphs: [
      "For any queries, concerns, or complaints, users may contact customer support using the contact details provided below.",
      "If you encounter inappropriate behavior, use the Report feature or contact us immediately."
    ]
  },
  {
    title: "8. Enforcement",
    paragraphs: ["We reserve the right to:"],
    bullets: [
      "Remove any content that violates these guidelines",
      "Suspend or terminate accounts that breach our policies",
      "Report illegal activity to law enforcement",
      "Take legal action when necessary"
    ]
  },
  {
    title: "9. Changes to Guidelines",
    paragraphs: [
      "We may update these Community Guidelines from time to time. Continued use of the platform after changes constitutes acceptance of the updated guidelines."
    ]
  }
];

export default function CommunityGuidelinesPage({ onBack }) {
  return (
    <section
      className="community-guidelines-page-screen welcome-flow-page-shell"
      aria-label="Community Guidelines page"
    >
      <FloatingLoveBackdrop />

      <div className="welcome-flow-page-content">
        <header className="community-guidelines-page-topbar">
          <button type="button" className="community-guidelines-page-back" onClick={onBack}>
            <span aria-hidden="true">{"\u2190"}</span>
            <span>Back</span>
          </button>
        </header>

        <div className="community-guidelines-page-hero">
          <h1>Community Guidelines</h1>
          <span className="community-guidelines-page-hero-line" aria-hidden="true" />
        </div>

        <article className="community-guidelines-page-card">
          {GUIDELINE_SECTIONS.map((section) => (
            <section key={section.title} className="community-guidelines-page-section">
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

              {section.warning ? (
                <p className="community-guidelines-page-warning">{section.warning}</p>
              ) : null}
            </section>
          ))}

          <section
            className="community-guidelines-page-alert"
            aria-label="Age restriction notice"
          >
            <h2>Age Restriction Notice</h2>
            <p>
              Warning: This platform is strictly for users 18 years of age or older.
              Children and minors are prohibited from using this service.
            </p>
          </section>

          <section
            className="community-guidelines-page-contact"
            aria-label="Contact information"
          >
            <h2>Contact Information</h2>
            <p className="community-guidelines-page-contact-name">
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
