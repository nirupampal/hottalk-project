import { useEffect, useMemo, useRef, useState } from "react";
import { assetPath } from "../utils/assetPath.js";
import { useLocation, useNavigate } from "../userRouter.jsx";
// import {
//   clearOtpSession,
//   getStoredOtpSession,
//   persistUserSession,
//   storeOtpSession,
//   userAuthAPI
// } from '../userApi.js';
import {
  clearOtpSession,
  getStoredOtpSession,
  persistUserSession,
  storeOtpSession,
  userAuthAPI,
} from "../utils/userApi.js";

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;
const getSecondsLeft = (resendAvailableAt) => {
  if (!resendAvailableAt) {
    return RESEND_SECONDS;
  }

  const difference = new Date(resendAvailableAt).getTime() - Date.now();
  return Math.max(0, Math.ceil(difference / 1000));
};

function maskPhoneNumber(phone) {
  const digits = String(phone || "")
    .replace(/\D/g, "")
    .slice(0, 10);

  if (digits.length === 10) {
    return `${digits.slice(0, 2)}xxxx${digits.slice(-4)}`;
  }

  return "91xxxx7896";
}

export default function OtpVerificationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const inputRefs = useRef([]);
  const redirectTimeoutRef = useRef(null);
  const initialOtpSession = useMemo(
    () =>
      storeOtpSession({
        ...(getStoredOtpSession() || {}),
        ...(location.state?.otpSessionId
          ? { otpSessionId: location.state.otpSessionId }
          : {}),
        ...(location.state?.maskedPhone
          ? { maskedPhone: location.state.maskedPhone }
          : {}),
        ...(location.state?.otpPurpose
          ? { purpose: location.state.otpPurpose }
          : {}),
        ...(location.state?.resendAvailableAt
          ? { resendAvailableAt: location.state.resendAvailableAt }
          : {}),
      }),
    [location.state],
  );
  const [otp, setOtp] = useState(() => Array(OTP_LENGTH).fill(""));
  const [otpSession, setOtpSession] = useState(initialOtpSession);
  const [secondsLeft, setSecondsLeft] = useState(() =>
    getSecondsLeft(initialOtpSession?.resendAvailableAt),
  );
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const otpPurpose =
    otpSession?.purpose || location.state?.otpPurpose || "login";

  const displayedPhone = useMemo(() => {
    const savedPhone = sessionStorage.getItem("hottalkOtpPhone");
    return (
      otpSession?.maskedPhone ||
      maskPhoneNumber(location.state?.phone || savedPhone || "")
    );
  }, [location.state?.phone, otpSession?.maskedPhone]);
  const isOtpComplete = otp.every(Boolean);

  useEffect(() => {
    if (!otpSession?.otpSessionId) {
      navigate(
        otpPurpose === "password_reset" ? "/forgot-password" : "/login",
        {
          replace: true,
        },
      );
    }
  }, [navigate, otpPurpose, otpSession?.otpSessionId]);

  useEffect(
    () => () => {
      if (redirectTimeoutRef.current) {
        window.clearTimeout(redirectTimeoutRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    if (secondsLeft === 0) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [secondsLeft]);

  const handleOtpChange = (index, value) => {
    const nextDigit = value.replace(/\D/g, "").slice(-1);

    setOtp((prev) => {
      const next = [...prev];
      next[index] = nextDigit;
      return next;
    });

    if (nextDigit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, event) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (event) => {
    const pastedDigits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);

    if (!pastedDigits) {
      return;
    }

    event.preventDefault();

    const nextOtp = Array.from(
      { length: OTP_LENGTH },
      (_, index) => pastedDigits[index] || "",
    );
    setOtp(nextOtp);
    inputRefs.current[Math.min(pastedDigits.length, OTP_LENGTH) - 1]?.focus();
  };

  const handleVerify = async (event) => {
    event.preventDefault();

    if (!isOtpComplete || !otpSession?.otpSessionId || isVerifying) {
      return;
    }

    setError("");
    setMessage("");
    setIsVerifying(true);

    try {
      const response =
        otpPurpose === "password_reset"
          ? await userAuthAPI.verifyPasswordResetOtp(
              otpSession.otpSessionId,
              otp.join(""),
            )
          : await userAuthAPI.verifyOtp(otpSession.otpSessionId, otp.join(""));

      if (otpPurpose === "password_reset") {
        const successMessage =
          response.message ||
          "Password updated successfully. Redirecting to login...";

        setMessage(successMessage);
        clearOtpSession();
        sessionStorage.removeItem("hottalkOtpPhone");
        redirectTimeoutRef.current = window.setTimeout(() => {
          navigate("/login", {
            replace: true,
            state: {
              passwordResetMessage: successMessage,
            },
          });
        }, 1200);
        return;
      }

      persistUserSession(response);
      clearOtpSession();
      sessionStorage.removeItem("hottalkOtpPhone");
      navigate("/home", { replace: true });
    } catch (verifyError) {
      setError(verifyError.message || "Could not verify the OTP.");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    if (!otpSession?.otpSessionId || isResending) {
      return;
    }

    setError("");
    setMessage("");
    setIsResending(true);

    try {
      const response = await userAuthAPI.sendOtp(otpSession.otpSessionId);
      const nextOtpSession = storeOtpSession({
        ...otpSession,
        ...response,
      });

      setOtp(Array(OTP_LENGTH).fill(""));
      setOtpSession(nextOtpSession);
      setSecondsLeft(getSecondsLeft(response.resendAvailableAt));
      setMessage(response.message || "OTP resent successfully.");
      inputRefs.current[0]?.focus();
    } catch (resendError) {
      setError(resendError.message || "Could not resend the OTP.");
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="login-page otp-page">
      <div className="login-card otp-card">
        <div className="login-logo">
          <img src={assetPath("logo_12.png")} alt="HotTalk logo" />
        </div>

        <div className="otp-copy">
          <h1>Verify OTP</h1>
          <p>
            Enter the {OTP_LENGTH}-digit verification code we sent to your
            mobile <strong>{displayedPhone}</strong>
          </p>
        </div>

        <form className="otp-form" onSubmit={handleVerify}>
          <div className="otp-code-group" onPaste={handleOtpPaste}>
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(element) => {
                  inputRefs.current[index] = element;
                }}
                className="otp-slot"
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? "one-time-code" : "off"}
                maxLength={1}
                aria-label={`OTP digit ${index + 1}`}
                value={digit}
                onChange={(event) => handleOtpChange(index, event.target.value)}
                onKeyDown={(event) => handleOtpKeyDown(index, event)}
              />
            ))}
          </div>

          <div className="otp-resend-row">
            {secondsLeft > 0 ? (
              <span className="otp-resend-timer">
                Resend button available in {secondsLeft}s
              </span>
            ) : (
              <button
                className="otp-resend-btn"
                type="button"
                onClick={handleResend}
                disabled={isResending}
              >
                {isResending ? "Sending..." : "Resend OTP"}
              </button>
            )}
          </div>

          <button
            type="submit"
            className="btn primary otp-verify-btn"
            disabled={!isOtpComplete || isVerifying}
          >
            {isVerifying ? "Verifying..." : "Verify"}
          </button>
        </form>
        {message && (
          <div className="success-message" role="status">
            {message}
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
