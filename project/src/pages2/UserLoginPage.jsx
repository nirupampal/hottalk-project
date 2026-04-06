import { useState } from "react";
import { assetPath } from "../utils/assetPath.js";
import { ROOT_NAVIGATE_EVENT } from "../rootNavigation.js";
import { useLocation, useNavigate } from "../userRouter.jsx";
// import { storeOtpSession, userAuthAPI } from '../userApi.js';
import { storeOtpSession, userAuthAPI } from "../utils/userApi.js";

const PhoneIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M16.2 15.4c-1 .9-1.7 1-2.7.5-1.2-.6-2.7-2-3.8-3.9-1-1.9-1.1-2.9-.3-4l.5-.7c.4-.6.3-1.4-.2-1.9L7.9 3.8c-.6-.6-1.6-.6-2.1.1l-.1.2c-1.3 1.8-.7 5 1.5 8.8 2.1 3.6 4.6 5.7 6.8 6.6 1.5.6 3 .6 4.1-.2l.1-.1c.6-.4.7-1.2.3-1.8l-1.2-1.8c-.4-.6-1.1-.8-1.7-.5l-.4.3Z"
      fill="currentColor"
    />
  </svg>
);

const LockIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M7 10V8a5 5 0 0 1 10 0v2"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <rect
      x="5"
      y="10"
      width="14"
      height="11"
      rx="2.2"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <circle cx="12" cy="15.5" r="1.3" fill="currentColor" />
    <path
      d="M12 16.8v1.7"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const EyeIcon = ({ open }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M2.5 12s3.2-6 9.5-6 9.5 6 9.5 6-3.2 6-9.5 6-9.5-6-9.5-6Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={open ? 1 : 0.7}
    />
    <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.6" />
    {!open && (
      <line
        x1="5"
        y1="19"
        x2="19"
        y2="5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    )}
  </svg>
);

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({
    phone: location.state?.phone || "",
    password: "",
    terms: false,
    privacy: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [infoMessage, setInfoMessage] = useState(
    location.state?.signupMessage || location.state?.passwordResetMessage || "",
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClose = () => {
    window.dispatchEvent(
      new CustomEvent(ROOT_NAVIGATE_EVENT, {
        detail: { path: "/" },
      }),
    );
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "phone") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setForm((prev) => ({ ...prev, phone: digitsOnly }));
      return;
    }
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const normalizedPhone = form.phone.replace(/\D/g, "");

    if (isSubmitting) {
      return;
    }

    if (normalizedPhone.length !== 10) {
      setError("Phone number must be exactly 10 digits.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (!form.terms || !form.privacy) {
      setError("Please agree to all checkboxes before signing in.");
      return;
    }

    setError("");
    setInfoMessage("");
    setIsSubmitting(true);

    try {
      const loginResponse = await userAuthAPI.login(
        normalizedPhone,
        form.password,
      );
      sessionStorage.setItem("hottalkOtpPhone", normalizedPhone);
      storeOtpSession(loginResponse);

      const otpResponse = await userAuthAPI.sendOtp(loginResponse.otpSessionId);
      const storedOtpSession = storeOtpSession({
        ...loginResponse,
        ...otpResponse,
      });

      navigate("/verify-otp", {
        state: {
          phone: normalizedPhone,
          otpSessionId:
            storedOtpSession?.otpSessionId || loginResponse.otpSessionId,
          maskedPhone:
            storedOtpSession?.maskedPhone || loginResponse.maskedPhone,
          resendAvailableAt: storedOtpSession?.resendAvailableAt || null,
          otpPurpose:
            storedOtpSession?.purpose || loginResponse.purpose || "login",
        },
      });
    } catch (submitError) {
      setError(submitError.message || "Could not continue with login.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-page user-login-page">
      <div className="login-card user-login-card">
        <div className="login-topbar">
          <button type="button" className="login-close" onClick={handleClose}>
            Close
          </button>
        </div>

        <div className="login-logo">
          <img src={assetPath("logo_12.png")} alt="HotTalk logo" />
        </div>
        <h1>User Login</h1>
        <form className="login-form" onSubmit={handleSubmit}>
          <label className="field">
            <span className="icon phone" aria-hidden="true">
              <PhoneIcon />
            </span>
            <input
              type="tel"
              name="phone"
              placeholder="Phone number"
              inputMode="tel"
              autoComplete="tel"
              maxLength={10}
              value={form.phone}
              onChange={handleChange}
              required
            />
          </label>

          <label className="field">
            <span className="icon lock" aria-hidden="true">
              <LockIcon />
            </span>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              className="eye"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((s) => !s)}
            >
              <EyeIcon open={showPassword} />
            </button>
          </label>

          <button
            type="button"
            className="link forgot"
            onClick={() => navigate("/forgot-password")}
          >
            Forget Password?
          </button>

          <label className="check">
            <input
              type="checkbox"
              name="terms"
              checked={form.terms}
              onChange={handleChange}
            />
            <span>I agree to the Terms &amp; Condition and Refund Policy</span>
          </label>

          <label className="check">
            <input
              type="checkbox"
              name="privacy"
              checked={form.privacy}
              onChange={handleChange}
            />
            <span>I agree to the Privacy Policy</span>
          </label>

          <button
            type="submit"
            className="btn primary login-submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending OTP..." : "Sign in"}
          </button>
          <p className="signup-prompt">
            Don&apos;t have an account ?{" "}
            <button
              type="button"
              className="signup-link"
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </button>
          </p>
        </form>
        {infoMessage && (
          <div className="success-message" role="status">
            {infoMessage}
          </div>
        )}
        {error && (
          <div className="error" role="alert">
            {error}
          </div>
        )}
        <p className="footer">
          @2026 HOTTALK
          <br />
          All rights reserved
        </p>
      </div>
    </div>
  );
}
