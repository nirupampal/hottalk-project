import "./UsagePolicyPage.css";
import FloatingLoveBackdrop from "./FloatingLoveBackdrop.jsx";

const POLICY_SECTIONS = [
  {
    title: "Introduction",
    paragraphs: [
      "This policy governs the access and use of the Biswa Bangla Social Networking Website and related services operated by Biswa Bangla Social Networking Club.",
      "By accessing or using our platform, users agree to comply with this policy and all applicable laws and regulations."
    ]
  },
  {
    title: "2. Eligibility",
    bullets: [
      "Users must be at least 18 years of age to register and use the platform.",
      "By creating an account, users confirm that the information provided is accurate and truthful."
    ]
  },
  {
    title: "3. User Responsibilities",
    paragraphs: ["Users agree to:"],
    bullets: [
      "Use the platform only for lawful and ethical purposes.",
      "Respect other users and avoid abusive, defamatory, hateful, or misleading content.",
      "Not post or share content that is obscene, harmful, threatening, or violates any law.",
      "Not impersonate any individual, organization, or authority.",
      "Maintain the confidentiality of their login credentials."
    ]
  },
  {
    title: "4. Prohibited Activities",
    paragraphs: ["The following activities are strictly prohibited:"],
    bullets: [
      "Posting false, misleading, or fraudulent information.",
      "Harassment, stalking, or bullying of other users.",
      "Sharing content that promotes violence, discrimination, or illegal activities.",
      "Uploading viruses, malware, or attempting to disrupt the website's functionality.",
      "Unauthorized collection or misuse of personal data of other users."
    ],
    warning:
      "Warning: Violation of these prohibitions may result in immediate account suspension or termination."
  },
  {
    title: "5. Content Ownership and Rights",
    bullets: [
      "Users retain ownership of the content they post but grant Biswa Bangla Social Networking Club a non-exclusive right to display, distribute, and promote such content on the platform.",
      "The platform reserves the right to remove any content that violates this policy without prior notice."
    ]
  },
  {
    title: "6. Privacy and Data Protection",
    bullets: [
      "User data will be handled in accordance with applicable data protection laws.",
      "Personal information will not be shared with third parties without user consent, except where required by law."
    ],
    note:
      "Your Privacy Matters: We are committed to protecting your personal data. For more details, please review our Privacy Policy."
  },
  {
    title: "7. Account Suspension or Termination",
    paragraphs: [
      "Biswa Bangla Social Networking Club reserves the right to suspend or terminate any account:"
    ],
    bullets: [
      "For violation of this policy.",
      "For providing false information.",
      "For engaging in activities harmful to the platform or its users."
    ],
    emphasis: "Such action may be taken without prior notice."
  },
  {
    title: "8. Limitation of Liability",
    paragraphs: [
      "The platform is provided on an 'as-is' basis. Biswa Bangla Social Networking Club shall not be responsible for:"
    ],
    bullets: [
      "User-generated content.",
      "Any loss, damage, or dispute arising from the use of the platform."
    ]
  },
  {
    title: "9. Policy Updates",
    paragraphs: [
      "This policy may be updated or modified at any time. Continued use of the website after changes indicates acceptance of the revised policy."
    ],
    note:
      "Stay Informed: We recommend reviewing this policy periodically to stay updated on any changes."
  }
];

const CONTACT_EMAILS = [
  "customercare@biswabanglasocialnetworkingservices.com",
  "customercarebiswabanglasocial@gmail.com"
];

export default function UsagePolicyPage({ onBack }) {
  return (
    <section
      className="usage-policy-page-screen welcome-flow-page-shell"
      aria-label="Usage policy page"
    >
      <FloatingLoveBackdrop />

      <div className="welcome-flow-page-content">
        <header className="usage-policy-page-topbar">
          <button type="button" className="usage-policy-page-back" onClick={onBack}>
            <span aria-hidden="true">{"\u2190"}</span>
            <span>Back</span>
          </button>
        </header>

        <div className="usage-policy-page-hero">
          <h1>Policy for Using Biswa Bangla Social Networking Website</h1>
          <span className="usage-policy-page-hero-line" aria-hidden="true" />
        </div>

        <article className="usage-policy-page-card">
          {POLICY_SECTIONS.map((section) => (
            <section key={section.title} className="usage-policy-page-section">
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

              {section.warning ? <p className="usage-policy-page-warning">{section.warning}</p> : null}
              {section.note ? <p className="usage-policy-page-note">{section.note}</p> : null}
              {section.emphasis ? (
                <p className="usage-policy-page-emphasis">{section.emphasis}</p>
              ) : null}
            </section>
          ))}

          <section className="usage-policy-page-alert" aria-label="Age restriction notice">
            <h2>Age Restriction Notice</h2>
            <p>
              Warning: This platform is strictly for users 18 years of age or older.
              Children and minors are prohibited from using this service.
            </p>
          </section>

          <section className="usage-policy-page-contact" aria-label="Contact information">
            <h2>Contact Information</h2>
            <p className="usage-policy-page-contact-name">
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
