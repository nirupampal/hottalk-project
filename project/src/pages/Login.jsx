import { useEffect, useState } from 'react'
import './Login.css'

function MailIcon() {
  return (
    <svg
      className="field-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2.2" />
      <path d="M4.5 7.5 12 13l7.5-5.5" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg
      className="field-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 1 1 8 0v3" />
      <path d="M12 14.5v2.5" />
    </svg>
  )
}

function EyeIcon({ open }) {
  return (
    <svg
      className="field-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z" />
      <circle cx="12" cy="12" r="2.8" />
      {!open && <path d="M4 4l16 16" />}
    </svg>
  )
}

const LOGIN_OPTIONS = {
  agency: {
    label: 'Agency',
    email: 'hottalk@gmail.com',
    password: 'hottalk@123',
    dashboardRole: 'Agency account',
  },
  admin: {
    label: 'Admin',
    email: 'hottalkadmin@gmail.com',
    password: 'hottalkadmin@123',
    dashboardRole: 'Admin account',
  },
}

const getLoginLogoSrc = () => '/logo_2.png'

function Login({ onSuccess = () => {}, initialRole = '' }) {
  const [showPassword, setShowPassword] = useState(false)
  const [selectedRole, setSelectedRole] = useState(initialRole)
  const [agreements, setAgreements] = useState({
    terms: false,
    privacy: false,
  })
  const [form, setForm] = useState({
    email: '',
    password: '',
  })
  const [status, setStatus] = useState('')
  const [logoSrc, setLogoSrc] = useState(() => getLoginLogoSrc())

  useEffect(() => {
    setSelectedRole(initialRole || '')
    setStatus('')
    setLogoSrc(getLoginLogoSrc())
  }, [initialRole])

  const toggleAgreement = (key) => {
    setAgreements((current) => ({
      ...current,
      [key]: !current[key],
    }))
  }

  const onChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const selectRole = (roleKey) => {
    setSelectedRole(roleKey)
    setStatus('')
  }

  const canSubmit = agreements.terms && agreements.privacy && Boolean(selectedRole)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!selectedRole) {
      setStatus('Choose Agency or Admin before signing in.')
      return
    }
    if (!canSubmit) {
      setStatus('Please agree to both policies to continue.')
      return
    }
    const option = LOGIN_OPTIONS[selectedRole]
    if (form.email === option.email && form.password === option.password) {
      setStatus(`${option.label} login successful.`)
      onSuccess({ ...option, role: selectedRole })
    } else {
      setStatus('Invalid email or password.')
    }
  }

  return (
    <main className="login-page">
      <section className="login-shell" aria-label="Login">
        <div className="login-card">
          <div className="logo-wrap">
            <img
              className="logo-image"
              src={logoSrc}
              alt="Hottalk logo"
              onError={() => setLogoSrc('/logo.png')}
            />
          </div>

          <h1 className="login-title">Login</h1>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="field">
              <MailIcon />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                autoComplete="email"
                aria-label="Email address"
                value={form.email}
                onChange={onChange}
              />
            </div>

            <div className="field">
              <LockIcon />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password"
                autoComplete="current-password"
                aria-label="Password"
                value={form.password}
                onChange={onChange}
              />
              <button
                type="button"
                className="icon-button"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <EyeIcon open={showPassword} />
              </button>
            </div>

            <button type="button" className="forgot-link">
              Forget Password?
            </button>

            <div className="checkbox-group">
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={agreements.terms}
                  onChange={() => toggleAgreement('terms')}
                />
                <span>I agree to Terms &amp; Condition and Refund Policy</span>
              </label>

              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={agreements.privacy}
                  onChange={() => toggleAgreement('privacy')}
                />
                <span>I agree to the Privacy Policy</span>
              </label>
            </div>

            <div className="actions">
              <button type="submit" className="primary-button" disabled={!canSubmit}>
                Sign in
              </button>
              <div className="role-actions" aria-label="Choose account type">
                {Object.entries(LOGIN_OPTIONS).map(([roleKey, option]) => (
                  <button
                    key={roleKey}
                    type="button"
                    className={`role-button ${selectedRole === roleKey ? 'role-button--active' : ''}`}
                    onClick={() => selectRole(roleKey)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              {status && <p className="status-text">{status}</p>}
            </div>
          </form>
        </div>

        <p className="footer-text">
          @2026 HOTTALK
          <br />
          All rights reserved
        </p>
      </section>
    </main>
  )
}

export default Login
