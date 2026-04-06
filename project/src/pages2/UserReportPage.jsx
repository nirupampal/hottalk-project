import { useState } from 'react';
import { useNavigate } from '../userRouter.jsx';
import { assetPath } from '../utils/assetPath.js';
import { appendSharedReport } from '../sharedReports.js';

const DEFAULT_REPORT_PROFILE = {
  userId: 'HT-12345678',
  name: 'Jit Roy',
  phone: '1234567890',
  email: 'abcd@gmail.com'
};

const HomeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="m4 10 7-6 7 6v8.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5V10Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M9.5 20V12h5v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const UserIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M6.2 18.4c.7-2.3 2.7-3.9 5.3-3.9s4.6 1.6 5.3 3.9"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const BotIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="5" y="7" width="14" height="10" rx="3" stroke="currentColor" strokeWidth="1.6" />
    <path d="M9 17v1.5a3 3 0 0 0 6 0V17" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="10" cy="12" r="1" fill="currentColor" />
    <circle cx="14" cy="12" r="1" fill="currentColor" />
    <path d="M12 4v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const BackIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M15 6 9 12l6 6"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ReportIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M7 4.5h7l3 3V19a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 6 19V6A1.5 1.5 0 0 1 7.5 4.5Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M14 4.5V8h3" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M9 11h6M9 14h6M9 17h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

function getInitialReportForm() {
  const savedProfile = localStorage.getItem('hottalkProfile');

  if (!savedProfile) {
    return { ...DEFAULT_REPORT_PROFILE, report: '' };
  }

  try {
    const parsed = JSON.parse(savedProfile);
    return {
      userId: parsed.userId || DEFAULT_REPORT_PROFILE.userId,
      name: parsed.name || DEFAULT_REPORT_PROFILE.name,
      phone: parsed.phone || DEFAULT_REPORT_PROFILE.phone,
      email: parsed.email || DEFAULT_REPORT_PROFILE.email,
      report: ''
    };
  } catch {
    return { ...DEFAULT_REPORT_PROFILE, report: '' };
  }
}

export default function ReportPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(getInitialReportForm);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.report.trim()) {
      return;
    }

    appendSharedReport({
      userId: form.userId,
      name: form.name,
      phone: form.phone,
      email: form.email,
      report: form.report
    });
    setForm((prev) => ({ ...prev, report: '' }));
    setIsSubmitted(true);
  };

  return (
    <div className="report-page">
      <header className="report-hero">
        <button className="report-back" type="button" onClick={() => navigate('/account')}>
          <BackIcon />
          <span>Back</span>
        </button>
        <div className="report-logo">
          <img src={assetPath('logo_12.png')} alt="HotTalk logo" />
        </div>
      </header>

      <main className="report-shell">
        <section className="report-intro">
          <div className="report-badge">
            <ReportIcon />
            <span>Report Issue</span>
          </div>
          <h1>Send a Report</h1>
          <p>
            Share the problem in as much detail as you want. The report field below is a long-form
            text area, so you can write a full paragraph or more.
          </p>
        </section>

        <section className="report-card">
          <form className="report-form" onSubmit={handleSubmit}>
            <label>
              <span>User ID</span>
              <input
                type="text"
                name="userId"
                value={form.userId}
                onChange={handleChange}
                placeholder="User ID"
                required
              />
            </label>

            <label>
              <span>Name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Name"
                required
              />
            </label>

            <label>
              <span>Phone no</span>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone no"
                required
              />
            </label>

            <label>
              <span>Email ID</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email ID"
                required
              />
            </label>

            <label className="report-field">
              <span>Report</span>
              <textarea
                name="report"
                value={form.report}
                onChange={handleChange}
                placeholder="Write your report here. You can enter a full paragraph or as much detail as you need."
                rows={8}
                required
              />
            </label>

            <button className="report-submit" type="submit">
              Submit Report
            </button>
          </form>
        </section>
      </main>

      {isSubmitted && (
        <div className="report-success-backdrop" role="presentation" onClick={() => setIsSubmitted(false)}>
          <div
            className="report-success-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-success-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="report-success-modal-icon">
              <ReportIcon />
            </div>
            <h2 id="report-success-title">Report submitted</h2>
            <p>Your report has been recorded successfully.</p>
            <button className="report-success-modal-btn" type="button" onClick={() => setIsSubmitted(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      <nav className="report-nav" aria-label="Primary">
        <button className="nav-btn" type="button" onClick={() => navigate('/home')}>
          <HomeIcon />
          <span>Home</span>
        </button>
        <button className="nav-btn active" type="button" onClick={() => navigate('/account')}>
          <UserIcon />
          <span>Account</span>
        </button>
        <button className="nav-btn" type="button" onClick={() => navigate('/chatbot')}>
          <BotIcon />
          <span>Assistent</span>
        </button>
      </nav>
    </div>
  );
}
