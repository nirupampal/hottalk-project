import "./ContactUsPage.css";
import FloatingLoveBackdrop from "./FloatingLoveBackdrop.jsx";

const EMAILS = [
  "care@biswabanglasocialnetworkingservices.com",
  "customercare@biswabanglasocialnetworkingservices.com",
  "customercarebiswabanglasocial@gmail.com"
];

const SUPPORT_HOURS = [
  "Monday - Friday: 9:00 AM - 6:00 PM IST",
  "Saturday: 10:00 AM - 4:00 PM IST",
  "Sunday: Closed"
];

export default function ContactUsPage({ onBack }) {
  return (
    <section className="contact-us-page-screen welcome-flow-page-shell" aria-label="Contact us page">
      <FloatingLoveBackdrop />

      <div className="welcome-flow-page-content">
        <header className="contact-us-page-topbar">
          <button type="button" className="contact-us-page-back" onClick={onBack}>
            <span aria-hidden="true">{"\u2190"}</span>
            <span>Back</span>
          </button>
        </header>

        <div className="contact-us-page-hero">
          <h1>Contact Us</h1>
          <span className="contact-us-page-hero-line" aria-hidden="true" />
        </div>

        <article className="contact-us-page-card">
          <section className="contact-us-page-intro" aria-label="Get in touch">
            <h2>Get In Touch</h2>
            <p>
              Biswa Bangla Social Networking Services is an online friendship and social
              networking platform strictly for users aged 18 years and above.
            </p>
          </section>

          <section className="contact-us-page-section">
            <h2>Contact Information</h2>

            <div className="contact-us-page-contact-block">
              <h3>Registered Address</h3>
              <p>Building No. Unit No- 11/W/2, Room 2</p>
              <p>Road Street - Action Area II/04, Street No. 373</p>
              <p>Manicasadona, Newtown</p>
              <p>Kolkata, West Bengal - 700161</p>
            </div>

            <div className="contact-us-page-contact-block">
              <h3>Email Support</h3>
              {EMAILS.map((email) => (
                <a key={email} href={`mailto:${email}`}>
                  {email}
                </a>
              ))}
            </div>

            <div className="contact-us-page-contact-block">
              <h3>Customer Care</h3>
              <a href="tel:+917439529471" className="contact-us-page-phone">
                +91 7439529471
              </a>
            </div>
          </section>

          <section className="contact-us-page-section">
            <h2>Customer Support Hours</h2>
            <p>Our customer support team is available:</p>
            <ul>
              {SUPPORT_HOURS.map((entry) => (
                <li key={entry}>{entry}</li>
              ))}
            </ul>
            <p>For urgent queries, please email us and we'll respond within 24-48 hours.</p>
          </section>

          <section className="contact-us-page-alert" aria-label="Age restriction notice">
            <h2>Age Restriction Notice</h2>
            <p>
              Warning: This platform is strictly for users 18 years of age or older.
              Children and minors are prohibited from using this service.
            </p>
          </section>
        </article>
      </div>
    </section>
  );
}
