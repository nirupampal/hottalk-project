import "./ShippingPolicyPage.css";
import FloatingLoveBackdrop from "./FloatingLoveBackdrop.jsx";

const SHIPPING_SECTIONS = [
  {
    title: "Physical Products",
    bullets: [
      "We do not sell, ship, or deliver any physical products.",
      "There is no shipping policy, as no physical goods are offered or dispatched.",
      "All services provided are online and virtual in nature only.",
      "Therefore, shipping, delivery timelines, courier services, or logistics do not apply."
    ]
  },
  {
    title: "Delivery",
    paragraphs: [
      "All features, subscriptions, and services are delivered instantly through our online platform."
    ],
    bullets: [
      "Instant access after payment",
      "No waiting for physical delivery",
      "Available 24/7 online"
    ]
  },
  {
    title: "Refund Policy",
    paragraphs: [
      "All payments made on the platform are non-refundable, except where required by law or explicitly stated otherwise."
    ]
  },
  {
    title: "No Refund Situations",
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
    title: "Technical Errors",
    paragraphs: ["Refunds may be considered only if:"],
    bullets: [
      "A payment was deducted but the service was not activated due to a technical error",
      "The issue is reported within 48 hours of the transaction",
      "Proof of payment is provided"
    ],
    closing: "Approval of such refunds is at the sole discretion of management."
  },
  {
    title: "Cancellation Policy",
    paragraphs: ["Users may cancel their subscription at any time. However:"],
    bullets: [
      "No refunds will be provided for unused portions of subscriptions",
      "Cancellation takes effect at the end of the current billing period",
      "Access to premium features continues until the period ends"
    ]
  },
  {
    title: "Age Restriction",
    emphasis:
      "This platform is strictly intended only for individuals who are 18 years of age or older. Children and minors are not permitted to use this service."
  }
];

const CONTACT_EMAILS = [
  "customercare@biswabanglasocialnetworkingservices.com",
  "customercarebiswabanglasocial@gmail.com"
];

export default function ShippingPolicyPage({ onBack }) {
  return (
    <section
      className="shipping-policy-page-screen welcome-flow-page-shell"
      aria-label="Shipping policy page"
    >
      <FloatingLoveBackdrop />

      <div className="welcome-flow-page-content">
        <header className="shipping-policy-page-topbar">
          <button type="button" className="shipping-policy-page-back" onClick={onBack}>
            <span aria-hidden="true">{"\u2190"}</span>
            <span>Back</span>
          </button>
        </header>

        <div className="shipping-policy-page-hero">
          <h1>Delivery, Cancellation &amp; Refund Policy</h1>
          <span className="shipping-policy-page-hero-line" aria-hidden="true" />
        </div>

        <article className="shipping-policy-page-card">
          <section className="shipping-policy-page-digital" aria-label="Digital only platform">
            <h2>Digital-Only Platform</h2>
            <p>
              Biswa Bangla Social Networking Services is a digital-only platform that
              provides online access to services and subscriptions.
            </p>
          </section>

          {SHIPPING_SECTIONS.map((section) => (
            <section key={section.title} className="shipping-policy-page-section">
              <h2>{section.title}</h2>

              {section.emphasis ? (
                <p className="shipping-policy-page-emphasis">{section.emphasis}</p>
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

              {section.closing ? <p>{section.closing}</p> : null}
            </section>
          ))}

          <section className="shipping-policy-page-alert" aria-label="Age restriction notice">
            <h2>Age Restriction Notice</h2>
            <p>
              Warning: This platform is strictly for users 18 years of age or older.
              Children and minors are prohibited from using this service.
            </p>
          </section>

          <section className="shipping-policy-page-contact" aria-label="Contact information">
            <h2>Contact Information</h2>
            <p className="shipping-policy-page-contact-name">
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
