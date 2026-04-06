import "./ChildrenMinorsPolicyPage.css";
import FloatingLoveBackdrop from "./FloatingLoveBackdrop.jsx";

const POLICY_SECTIONS = [
  {
    title: "1. Age Verification",
    paragraphs: [
      "This platform is intended only for individuals who are 18 years of age or older.",
      "By accessing or using this service, users confirm that they are at least 18 years old."
    ],
    emphasis:
      "Important: This is a legal requirement and violation may result in legal consequences."
  },
  {
    title: "Why This Restriction Exists",
    paragraphs: ["This age restriction is in place to:"],
    bullets: [
      "Protect children from inappropriate online content and interactions",
      "Support legal compliance for adult-only networking services",
      "Maintain a safe environment for adult-focused conversations",
      "Reduce privacy risks and misuse of personal information"
    ]
  },
  {
    title: "Account Termination",
    emphasis:
      "Any account found to be operated by a minor may be suspended or terminated without notice.",
    paragraphs: ["If we discover that a user is under 18 years old:"],
    bullets: [
      "The account will be immediately suspended",
      "Associated account data may be removed",
      "No refunds will be provided for paid services",
      "The matter may be reported to the appropriate authorities when required",
      "Parents or guardians may be notified if contact information is available"
    ]
  },
  {
    title: "Legal Compliance",
    paragraphs: ["This policy is in compliance with:"],
    bullets: [
      "Technology Act, 2000 and other applicable Indian digital-service laws",
      "POCSO-related child-protection requirements",
      "Child safety regulations designed to protect minors online",
      "Personal data protection obligations relating to children"
    ]
  },
  {
    title: "Parental Responsibility",
    paragraphs: ["We urge parents and guardians to monitor children's online activities:"],
    bullets: [
      "Ensure children do not access adult-oriented platforms",
      "Use parental-control software and monitoring tools where needed",
      "Educate children about online safety and privacy",
      "Report any suspected underage usage immediately"
    ],
    note:
      "For Parents: If you discover your child has created an account, please contact us immediately so we can remove it and prevent future access."
  },
  {
    title: "Reporting Underage Users",
    paragraphs: ["If you suspect a user is under 18 years old, please report it immediately:"],
    bullets: [
      "Use the in-app reporting feature",
      "Contact our support team with details",
      "Email us at customercare@biswabanglasocialnetworkingservices.com"
    ],
    closing: "All reports are taken seriously and investigated promptly."
  },
  {
    title: "Verification Process",
    paragraphs: ["We employ various methods to verify user age:"],
    bullets: [
      "Date-of-birth verification during registration",
      "Government ID verification for selected features when needed",
      "Behavioral analysis and pattern detection",
      "Community reporting and moderation review"
    ]
  },
  {
    title: "Educational Purpose",
    paragraphs: [
      "This policy exists to educate users, guardians, and the broader community about the importance of keeping minors away from adult-only social networking environments."
    ]
  },
  {
    title: "Our Commitment",
    paragraphs: [
      "Biswa Bangla Social Networking Services is committed to maintaining a safe, adult-only environment:"
    ],
    bullets: [
      "We continuously improve our age-verification systems",
      "We cooperate fully with law enforcement when necessary",
      "We educate our community about child safety",
      "We take immediate action on reported violations",
      "We maintain strict policies against child exploitation"
    ]
  }
];

const CONTACT_EMAILS = [
  "customercare@biswabanglasocialnetworkingservices.com",
  "customercarebiswabanglasocial@gmail.com"
];

export default function ChildrenMinorsPolicyPage({ onBack }) {
  return (
    <section
      className="children-minors-page-screen welcome-flow-page-shell"
      aria-label="Children and Minors Policy page"
    >
      <FloatingLoveBackdrop />

      <div className="welcome-flow-page-content">
        <header className="children-minors-page-topbar">
          <button type="button" className="children-minors-page-back" onClick={onBack}>
            <span aria-hidden="true">{"\u2190"}</span>
            <span>Back</span>
          </button>
        </header>

        <div className="children-minors-page-hero">
          <h1>Children and Minors Prohibited</h1>
          <span className="children-minors-page-hero-line" aria-hidden="true" />
        </div>

        <article className="children-minors-page-card">
          <section className="children-minors-page-primary-alert" aria-label="Strictly 18 plus">
            <h2>Strictly 18+ Only</h2>
            <p>
              Children and minors are strictly prohibited from using Biswa Bangla Social
              Networking Services and the online friendship website.
            </p>
          </section>

          {POLICY_SECTIONS.map((section) => (
            <section key={section.title} className="children-minors-page-section">
              <h2>{section.title}</h2>

              {section.emphasis ? (
                <p className="children-minors-page-emphasis">{section.emphasis}</p>
              ) : null}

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

              {section.note ? <p className="children-minors-page-note">{section.note}</p> : null}
              {section.closing ? <p>{section.closing}</p> : null}
            </section>
          ))}

          <section className="children-minors-page-risk" aria-label="Understanding the risks">
            <h2>Understanding the Risks</h2>
            <p>Social networking platforms designed for adults can expose children to:</p>
            <ul>
              <li>Inappropriate content and conversations</li>
              <li>Potential predators and harmful individuals</li>
              <li>Privacy breaches and identity theft</li>
              <li>Psychological impact from adult-oriented interactions</li>
              <li>Cyberbullying and online harassment</li>
            </ul>
          </section>

          <section className="children-minors-page-zero" aria-label="Zero tolerance policy">
            <h2>Zero Tolerance Policy</h2>
            <p>
              We have a zero-tolerance policy for underage usage. Any attempt to circumvent
              age verification or misrepresent age will result in immediate account
              termination and may be reported to authorities.
            </p>
          </section>

          <section className="children-minors-page-alert" aria-label="Age restriction notice">
            <h2>Age Restriction Notice</h2>
            <p>
              Warning: This platform is strictly for users 18 years of age or older.
              Children and minors are prohibited from using this service.
            </p>
          </section>

          <section className="children-minors-page-contact" aria-label="Contact information">
            <h2>Contact Information</h2>
            <p className="children-minors-page-contact-name">
              Biswa Bangla Social Networking Club
            </p>
            <p>Building No. Unit No- 11/W/2, Room 2</p>
            <p>Road Street - Action Area II/04, Street No. 373</p>
            <p>Manicasadona, Newtown</p>
            <p>Kolkata, West Bengal - 700161</p>
            {CONTACT_EMAILS.map((email) => (
              <a key={email} href={`mailto:${email}`}>
                {email}
              </a>
            ))}
          </section>
        </article>
      </div>
    </section>
  );
}
