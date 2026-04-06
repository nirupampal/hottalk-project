import { useMemo, useRef, useState } from "react";
import { assetPath } from "../utils/assetPath.js";
import { useNavigate } from "../userRouter.jsx";
// import { userAuthAPI } from '../userApi.js';

import { userAuthAPI } from "../utils/userApi.js";
const ArrowIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M5 12h14m0 0-5.5-5.5M19 12l-5.5 5.5"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CalendarIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <rect
      x="4"
      y="5.5"
      width="16"
      height="14"
      rx="3"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <path
      d="M8 3.5v4M16 3.5v4M4 9.5h16"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16h.01M12 16h.01M15.5 16h.01"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

const formatDobDigits = (digits) => {
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)} - ${digits.slice(2)}`;
  return `${digits.slice(0, 2)} - ${digits.slice(2, 4)} - ${digits.slice(4, 8)}`;
};

const toIsoDob = (digits) => {
  if (digits.length !== 8) return "";
  const day = Number(digits.slice(0, 2));
  const month = Number(digits.slice(2, 4));
  const year = Number(digits.slice(4, 8));
  const currentYear = new Date().getFullYear();
  const parsed = new Date(year, month - 1, day);

  if (
    Number.isNaN(parsed.getTime()) ||
    year < 1900 ||
    year > currentYear ||
    parsed.getDate() !== day ||
    parsed.getMonth() !== month - 1 ||
    parsed.getFullYear() !== year ||
    parsed > new Date()
  ) {
    return "";
  }

  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
};

const formatIsoDob = (value) => {
  if (!value) return "";
  const [year, month, day] = value.split("-");
  if (!year || !month || !day) return "";
  return `${day} - ${month} - ${year}`;
};

export default function SignupPage() {
  const navigate = useNavigate();
  const todayStr = useMemo(() => new Date().toISOString().split("T")[0], []);
  const dobPickerRef = useRef(null);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    dob: "",
    gender: "",
    password: "",
    confirm: "",
  });
  const [dobText, setDobText] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "radio") {
      if (checked) setForm((f) => ({ ...f, gender: value }));
      return;
    }
    if (name === "phone") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setForm((f) => ({ ...f, phone: digitsOnly }));
      return;
    }
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleDobTextChange = (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 8);
    setDobText(formatDobDigits(digits));
    setForm((f) => ({
      ...f,
      dob: toIsoDob(digits),
    }));
  };

  const handleDobPickerChange = (e) => {
    const nextValue = e.target.value;
    setForm((f) => ({
      ...f,
      dob: nextValue,
    }));
    setDobText(formatIsoDob(nextValue));
  };

  const openDobPicker = () => {
    const picker = dobPickerRef.current;
    if (!picker) return;

    if (typeof picker.showPicker === "function") {
      picker.showPicker();
      return;
    }

    picker.click();
  };

  const age = useMemo(() => {
    const dob = new Date(form.dob);
    if (Number.isNaN(dob.getTime())) return 0;
    const now = new Date();
    let years = now.getFullYear() - dob.getFullYear();
    const hasHadBirthdayThisYear =
      now.getMonth() > dob.getMonth() ||
      (now.getMonth() === dob.getMonth() && now.getDate() >= dob.getDate());
    if (!hasHadBirthdayThisYear) years -= 1;
    return years;
  }, [form.dob]);

  const isValid =
    form.firstName &&
    form.lastName &&
    form.phone.length === 10 &&
    form.email &&
    form.dob &&
    form.gender &&
    form.password.length >= 8 &&
    form.confirm &&
    form.password === form.confirm &&
    age >= 18;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid || isSubmitting) return;

    setError("");
    setIsSubmitting(true);

    try {
      const response = await userAuthAPI.signup({
        firstName: form.firstName,
        lastName: form.lastName,
        phone: form.phone,
        email: form.email,
        dob: form.dob,
        gender: form.gender,
        password: form.password,
      });

      navigate("/login", {
        replace: true,
        state: {
          phone: form.phone,
          signupMessage: response.message,
        },
      });
    } catch (submitError) {
      setError(submitError.message || "Could not create your account.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-card">
        <div className="signup-topbar">
          <button
            type="button"
            className="signup-close"
            onClick={() => navigate("/login")}
          >
            Close
          </button>
        </div>

        <div className="login-logo">
          <img src={assetPath("logo_12.png")} alt="HotTalk logo" />
        </div>
        <h1>Sign Up</h1>
        <p className="subtitle">Join us to find your partner</p>

        <div className="section-head">
          <h2>Create Account</h2>
          <p className="muted">Sign up to find your date</p>
        </div>

        <form className="signup-form" onSubmit={handleSubmit}>
          <div className="field-row two">
            <label className="field">
              <span className="field-caption">First Name</span>
              <span className="field-control">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  autoComplete="given-name"
                  value={form.firstName}
                  onChange={handleChange}
                />
              </span>
            </label>
            <label className="field">
              <span className="field-caption">Last Name</span>
              <span className="field-control">
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  autoComplete="family-name"
                  value={form.lastName}
                  onChange={handleChange}
                />
              </span>
            </label>
          </div>

          <label className="field phone-field">
            <span className="field-caption">Phone Number</span>
            <span className="field-control">
              <span className="phone-code" aria-hidden="true">
                +91
              </span>
              <input
                type="tel"
                name="phone"
                placeholder="Phone"
                inputMode="numeric"
                autoComplete="tel"
                maxLength={10}
                pattern="[0-9]{10}"
                value={form.phone}
                onChange={handleChange}
              />
            </span>
          </label>

          <label className="field">
            <span className="field-caption">Email Address</span>
            <span className="field-control">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
              />
            </span>
          </label>

          <label className="field dob-field">
            <span className="field-caption">Date Of Birth</span>
            <span className="field-control">
              <input
                type="text"
                name="dobText"
                placeholder="dd - mm - yyyy"
                inputMode="numeric"
                autoComplete="bday"
                maxLength={14}
                value={dobText}
                onChange={handleDobTextChange}
                aria-label="Date of birth"
              />
              <button
                className="dob-calendar-btn"
                type="button"
                onClick={openDobPicker}
                aria-label="Open calendar"
              >
                <CalendarIcon />
              </button>
              <input
                ref={dobPickerRef}
                className="dob-native-input"
                type="date"
                tabIndex={-1}
                aria-hidden="true"
                max={todayStr}
                value={form.dob}
                onChange={handleDobPickerChange}
              />
            </span>
          </label>

          <div className="gender-group">
            <span className="field-caption">Gender</span>
            <div className="gender-row">
              <label className="radio">
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={form.gender === "male"}
                  onChange={handleChange}
                />
                <span>Male</span>
              </label>
              <label className="radio">
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={form.gender === "female"}
                  onChange={handleChange}
                />
                <span>Female</span>
              </label>
              <label className="radio">
                <input
                  type="radio"
                  name="gender"
                  value="others"
                  checked={form.gender === "others"}
                  onChange={handleChange}
                />
                <span>Others</span>
              </label>
            </div>
          </div>

          <label className="field">
            <span className="field-caption">Password</span>
            <span className="field-control">
              <input
                type="password"
                name="password"
                placeholder="Password"
                autoComplete="new-password"
                minLength={8}
                value={form.password}
                onChange={handleChange}
              />
            </span>
          </label>

          <label className="field">
            <span className="field-caption">Confirm Password</span>
            <span className="field-control">
              <input
                type="password"
                name="confirm"
                placeholder="Re-Enter Password"
                autoComplete="new-password"
                value={form.confirm}
                onChange={handleChange}
              />
            </span>
          </label>

          <button
            type="submit"
            className="btn signup-btn"
            disabled={!isValid || isSubmitting}
          >
            {isSubmitting ? "Creating..." : "Create Account"}
            <span className="arrow-circle" aria-hidden="true">
              <ArrowIcon />
            </span>
          </button>

          <p className="signin-prompt">
            Already have an account ?{" "}
            <button
              type="button"
              className="signin-link"
              onClick={() => navigate("/login")}
            >
              Sign in
            </button>
          </p>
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
