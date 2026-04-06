import { useNavigate } from "../userRouter.jsx";
import { useState } from "react";
import { assetPath } from "../utils/assetPath.js";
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

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === "phone") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setForm((prev) => ({ ...prev, phone: digitsOnly }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const normalizedPhone = form.phone.replace(/\D/g, "");

    if (isSubmitting) {
      return;
    }

    if (normalizedPhone.length !== 10) {
      setError("Phone number must be exactly 10 digits.");
      return;
    }

    if (form.password.length < 8) {
      setError("New password must be at least 8 characters long.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      sessionStorage.setItem("hottalkOtpPhone", normalizedPhone);
      const response = await userAuthAPI.requestPasswordResetOtp({
        phone: normalizedPhone,
        newPassword: form.password,
        confirmPassword: form.confirmPassword,
      });
      const storedOtpSession = storeOtpSession({
        ...response,
        purpose: response.purpose || "password_reset",
      });

      navigate("/verify-otp", {
        state: {
          phone: normalizedPhone,
          otpSessionId: storedOtpSession?.otpSessionId || response.otpSessionId,
          maskedPhone: storedOtpSession?.maskedPhone || response.maskedPhone,
          resendAvailableAt: storedOtpSession?.resendAvailableAt || null,
          otpPurpose:
            storedOtpSession?.purpose || response.purpose || "password_reset",
        },
      });
    } catch (submitError) {
      setError(submitError.message || "Could not start password reset.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <img src={assetPath("logo_12.png")} alt="HotTalk logo" />
        </div>
        <h1>Forget Password</h1>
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
              placeholder="Enter new password"
              autoComplete="new-password"
              value={form.password}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              className="eye"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((prev) => !prev)}
            >
              <EyeIcon open={showPassword} />
            </button>
          </label>

          <label className="field">
            <span className="icon lock" aria-hidden="true">
              <LockIcon />
            </span>
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm password"
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              className="eye"
              aria-label={
                showConfirmPassword ? "Hide password" : "Show password"
              }
              onClick={() => setShowConfirmPassword((prev) => !prev)}
            >
              <EyeIcon open={showConfirmPassword} />
            </button>
          </label>

          <button type="submit" className="btn primary" disabled={isSubmitting}>
            {isSubmitting ? "Sending OTP..." : "Update Password"}
          </button>
        </form>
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
