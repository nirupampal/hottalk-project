import { useNavigate } from '../userRouter.jsx';
import { assetPath } from '../utils/assetPath.js';

const faqItems = [
  {
    id: 1,
    question: 'What is Hottalk?',
    paragraphs: [
      'Hottalk is a modern video dating app that helps users connect with real people nearby through live chat, video calls, and interactive features. It is designed to make meeting new friends and potential partners easy, safe, and fun.'
    ]
  },
  {
    id: 2,
    question: 'How do I create an account on Hottalk?',
    paragraphs: ['Creating an account is simple:'],
    points: [
      'Download the Hottalk app',
      'Sign up using your mobile number or email',
      'Verify your account with OTP',
      'Complete your profile (photo, bio, interests)',
      'Once done, you can start exploring and connecting instantly.'
    ]
  },
  {
    id: 3,
    question: 'Is Hottalk safe to use?',
    paragraphs: ['Yes, Hottalk prioritizes user safety:'],
    points: [
      'Profile verification system',
      'Report and block features',
      'Secure chat and video call environment',
      'Moderation to prevent fake or abusive users',
      'Users are also encouraged to follow safety guidelines while interacting.'
    ]
  },
  {
    id: 4,
    question: 'How can I connect with other users?',
    paragraphs: ['You can connect on Hottalk by:'],
    points: [
      'Browsing profiles based on your preferences',
      'Sending chat requests',
      'Starting video calls',
      'Matching with users who share similar interests',
      'The app focuses on real-time interaction to build genuine connections.'
    ]
  },
  {
    id: 5,
    question: 'Is Hottalk free to use?',
    paragraphs: ['Hottalk offers both free and premium features:'],
    points: [
      'Free: Profile creation, browsing, basic chat',
      'Premium: Unlimited video calls, advanced filters, priority matching',
      'Users can upgrade anytime for a better experience.'
    ]
  },
  {
    id: 6,
    question: 'What should I do if I face any issues?',
    paragraphs: ['If you encounter any problems:'],
    points: [
      'Go to the Help/Support section in the app',
      'Contact customer support via email or in-app chat',
      'Report technical issues or user behavior',
      'The support team responds quickly to ensure smooth usage.'
    ]
  },
  {
    id: 7,
    question: 'How can I delete my account?',
    paragraphs: ['To delete your account:'],
    points: [
      'Go to Settings',
      'Select "Delete Account"',
      'Confirm your request',
      'All your data will be removed as per the privacy policy.'
    ]
  }
];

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

const HelpIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M9.7 9.4a2.6 2.6 0 1 1 4.2 2.1c-.9.7-1.7 1.2-1.7 2.3"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="17.2" r="1" fill="currentColor" />
  </svg>
);

const faqLogoSrc = assetPath('logo_12.png');

export default function FaqPage() {
  const navigate = useNavigate();

  return (
    <div className="faq-page">
      <header className="faq-hero">
        <button className="faq-back" type="button" onClick={() => navigate('/account')}>
          <BackIcon />
          <span>Back</span>
        </button>
        <div className="faq-brand">
          <div className="faq-brand-mark">
            <img src={faqLogoSrc} alt="HotTalk logo" />
          </div>
          <div className="faq-brand-copy">
            <strong>FAQs</strong>
          </div>
        </div>
      </header>

      <main className="faq-shell">
        <section className="faq-intro">
          <div className="faq-intro-badge">
            <HelpIcon />
            <span>Quick Answers</span>
          </div>
          <h1>Frequently Asked Questions</h1>
          <p>
            Here are the most common questions about using Hottalk, account setup, safety, premium
            features, and support.
          </p>
        </section>

        <section className="faq-list" aria-label="Frequently asked questions">
          {faqItems.map((item) => (
            <article className="faq-card" key={item.id}>
              <div className="faq-number">0{item.id}</div>
              <div className="faq-content">
                <h2>{item.question}</h2>
                {item.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {item.points ? (
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
