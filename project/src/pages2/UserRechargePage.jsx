import { useState } from "react";
import { useNavigate } from "../userRouter.jsx";
// import { userProfileAPI } from '../userApi.js';
import { userProfileAPI } from "../utils/userApi.js";
import { assetPath } from "../utils/assetPath.js";

const DEFAULT_POINTS = 18;
const INR_SYMBOL = "\u20B9";

const MailIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M4 6.5h16a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 16V8A1.5 1.5 0 0 1 4 6.5Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="m3.5 8 7.2 4.5a2 2 0 0 0 2.1 0L20 8"
      stroke="currentColor"
      strokeWidth="1.6"
    />
  </svg>
);

const WalletIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M4 7.5h13.5a2 2 0 0 1 2 2v6.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8.5Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M4 7.5V6a2 2 0 0 1 2-2h9"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <circle cx="16.5" cy="13" r="1.2" fill="currentColor" />
  </svg>
);

const HomeIcon = () => (
  <svg
    width="19"
    height="19"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="m4 10 7-6 7 6v8.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5V10Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.5 20V12h5v8"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const UserIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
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
  <svg
    width="19"
    height="19"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <rect
      x="5"
      y="7"
      width="14"
      height="10"
      rx="3"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <path
      d="M9 17v1.5a3 3 0 0 0 6 0V17"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <circle cx="10" cy="12" r="1" fill="currentColor" />
    <circle cx="14" cy="12" r="1" fill="currentColor" />
    <path
      d="M12 4v3"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const WhatsAppIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M12 3.3A8.7 8.7 0 0 0 4.2 17.6L3 21l3.5-1.1A8.7 8.7 0 1 0 12 3.3Z"
      stroke="#0ea35c"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="white"
    />
    <path
      d="M8.7 9.4c0 2.5 3 5.6 5.5 5.6.8 0 1.3-.2 1.7-.4.2-.1.5 0 .7.2l1 .9c.2.2.2.5 0 .7-.5.6-1.5 1.4-3 1.4-3.6 0-7.5-3.8-7.5-7.4 0-1.7.8-2.8 1.4-3.3.2-.2.5-.2.7 0l1 .9c.2.2.3.5.2.7-.2.5-.4 1-.4 1.5Z"
      fill="#0ea35c"
    />
  </svg>
);

const plans = [
  { id: 1, label: "3 min talktime", price: 99 },
  { id: 2, label: "7 min talktime", price: 200 },
  { id: 3, label: "15 min talktime", price: 400 },
  { id: 4, label: "32 min talktime", price: 800 },
  { id: 5, label: "70 min talktime", price: 1600 },
  { id: 6, label: "weekly subscription", price: 7999 },
];

const demoHosts = [
  { id: "host-1", name: "Aisha Khan", meta: "ID 10231 · Online" },
  { id: "host-2", name: "Zara Ali", meta: "ID 10874 · Available now" },
  { id: "host-3", name: "Sana Roy", meta: "ID 11208 · Top host" },
  { id: "host-4", name: "Riya Das", meta: "ID 11657 · New profile" },
  { id: "host-5", name: "Meher Noor", meta: "ID 11940 · Popular this week" },
  { id: "host-6", name: "Naina Kapoor", meta: "ID 12312 · Fast response" },
  { id: "host-7", name: "Simran Gill", meta: "ID 12689 · Video active" },
  { id: "host-8", name: "Anaya Sen", meta: "ID 13044 · Premium host" },
];

export default function RechargePage() {
  const navigate = useNavigate();
  const [points, setPoints] = useState(() => {
    const storedPoints = Number(localStorage.getItem("hottalkPoints"));
    return Number.isFinite(storedPoints) && storedPoints >= 0
      ? storedPoints
      : DEFAULT_POINTS;
  });
  const [showHostModal, setShowHostModal] = useState(false);
  const [selectedHostId, setSelectedHostId] = useState("");
  const [payingPlanId, setPayingPlanId] = useState(null);
  const [paymentFeedback, setPaymentFeedback] = useState({
    type: "",
    message: "",
  });

  const handlePlanPay = async (plan) => {
    if (payingPlanId !== null) {
      return;
    }

    setPaymentFeedback({
      type: "",
      message: "",
    });
    setPayingPlanId(plan.id);

    try {
      const response = await userProfileAPI.recharge(plan.price);
      const nextPoints = Number(response.user?.points);

      if (Number.isFinite(nextPoints) && nextPoints >= 0) {
        localStorage.setItem("hottalkPoints", String(nextPoints));
        setPoints(nextPoints);
      } else {
        setPoints((currentPoints) => {
          const updatedPoints = currentPoints + plan.price;
          localStorage.setItem("hottalkPoints", String(updatedPoints));
          return updatedPoints;
        });
      }

      setPaymentFeedback({
        type: "success",
        message:
          response.message ||
          `Recharge successful. ${plan.price} added to your balance.`,
      });

      if (plan.price === 7999) {
        setSelectedHostId("");
        setShowHostModal(true);
      }
    } catch (error) {
      setPaymentFeedback({
        type: "error",
        message: error.message || "Could not complete the recharge.",
      });
    } finally {
      setPayingPlanId(null);
    }
  };

  return (
    <div className="recharge-screen">
      <div className="recharge-shell">
        <header className="home-hero recharge-hero">
          <div className="brand">
            <img src={assetPath("logo_12.png")} alt="HotTalk logo" />
          </div>
          <div className="hero-actions">
            <button
              className="icon-btn balance-btn"
              type="button"
              aria-label={`Balance ${points} points`}
            >
              <WalletIcon />
              <span className="balance-currency-symbol" aria-hidden="true">
                {INR_SYMBOL}
              </span>
              <span>{points}</span>
            </button>
          </div>
        </header>

        <section className="recharge-note">
          <div className="note-title">Note :</div>
          <p>
            HotTalk uses secure UPI payment systems to process transactions
            safely. We do not store sensitive banking details. User payment
            information is encrypted and protected, ensuring privacy,
            transparency, and secure digital payments for all users. If someone
            takes weekly subscription for a particular host then he or she will
            get unlimited talktime for a week.
          </p>
        </section>

        {paymentFeedback.message ? (
          <div
            className={`recharge-status recharge-status-${paymentFeedback.type || "info"}`}
            role={paymentFeedback.type === "error" ? "alert" : "status"}
          >
            {paymentFeedback.message}
          </div>
        ) : null}

        <div className="plans-grid">
          {plans.map((plan) => (
            <article className="plan-card" key={plan.id}>
              <div className="plan-icon">
                <MailIcon />
              </div>
              <div className="plan-points">{plan.label}</div>
              <button
                className="plan-pay-btn"
                type="button"
                disabled={payingPlanId !== null}
                aria-busy={payingPlanId === plan.id}
                data-selected={payingPlanId === plan.id}
                onClick={() => handlePlanPay(plan)}
              >
                {payingPlanId === plan.id
                  ? "Processing..."
                  : `Pay ₹${plan.price}`}
              </button>
            </article>
          ))}
        </div>

        <section className="prime-plan">
          <div className="prime-title">
            <span className="prime-stars" aria-hidden="true">
              ***
            </span>
            <span>Prime Plan Section</span>
            <span className="prime-stars" aria-hidden="true">
              ***
            </span>
          </div>
          <a
            className="prime-contact"
            href="https://wa.me/7439529471"
            target="_blank"
            rel="noreferrer"
            aria-label="Open WhatsApp chat"
          >
            <WhatsAppIcon />
            <span>Whatsapp</span>
          </a>
        </section>
      </div>

      {showHostModal && (
        <div
          className="host-modal-backdrop"
          role="presentation"
          onClick={() => setShowHostModal(false)}
        >
          <div
            className="host-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="select-host-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="host-modal-head">
              <h2 id="select-host-title">Select your host</h2>
              <button
                className="host-modal-close"
                type="button"
                onClick={() => setShowHostModal(false)}
              >
                Close
              </button>
            </div>

            <div className="host-list" role="listbox" aria-label="Demo hosts">
              {demoHosts.map((host) => {
                const isSelected = selectedHostId === host.id;

                return (
                  <button
                    key={host.id}
                    className={`host-option${isSelected ? " selected" : ""}`}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setSelectedHostId(host.id)}
                  >
                    <div className="host-avatar">{host.name.charAt(0)}</div>
                    <div className="host-copy">
                      <strong>{host.name}</strong>
                      <span>{host.meta}</span>
                    </div>
                    <span className="host-check" aria-hidden="true">
                      {isSelected ? "Selected" : "Select"}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              className="host-done-btn"
              type="button"
              disabled={!selectedHostId}
              onClick={() => setShowHostModal(false)}
            >
              Done
            </button>
          </div>
        </div>
      )}

      <div className="recharge-footer">@2026 HOTTALK All rights reserved</div>

      <nav className="bottom-nav" aria-label="Primary">
        <button
          className="nav-btn"
          type="button"
          onClick={() => navigate("/home")}
        >
          <HomeIcon />
          <span>Home</span>
        </button>
        <button
          className="nav-btn"
          type="button"
          onClick={() => navigate("/account")}
        >
          <UserIcon />
          <span>Account</span>
        </button>
        <button
          className="nav-btn"
          type="button"
          onClick={() => navigate("/chatbot")}
        >
          <BotIcon />
          <span>Assistent</span>
        </button>
      </nav>
    </div>
  );
}
