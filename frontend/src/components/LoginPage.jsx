import { useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function LoginPage({ onLogin }) {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors]     = useState({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading]   = useState(false);

  // ── Validation ─────────────────────────────────────────────────────
  function validate() {
    const e = {};
    if (!email.trim())
      e.email = "Please enter a valid email or phone number.";
    if (!password || password.length < 4)
      e.password = "Your password must contain between 4 and 60 characters.";
    return e;
  }

  // ── Submit ──────────────────────────────────────────────────────────
  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    setApiError("");
    try {
      const { data } = await axios.post(`${API_URL}/api/login`, { email, password });
      if (data.success) {
        sessionStorage.setItem("nf_token", data.token);
        onLogin(data.user);
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Something went wrong. Try again.";
      setApiError(msg);
    } finally {
      setLoading(false);
    }
  }

  function clearError(field) {
    setErrors(prev => { const n = { ...prev }; delete n[field]; return n; });
    setApiError("");
  }

  return (
    <div className="hero">
      <div className="hero-bg" />
      <div className="hero-overlay" />

      <nav className="navbar">
        <span className="logo">NETFLIX</span>
      </nav>

      <div className="content">
        <div className="login-card">
          <h1>Sign In</h1>

          {apiError && <div className="alert alert-error">{apiError}</div>}

          <form onSubmit={handleSubmit} noValidate>
            {/* Email */}
            <div className={`form-group ${errors.email ? "has-error" : ""}`}>
              <input
                type="text"
                id="email"
                value={email}
                onChange={e => { setEmail(e.target.value); clearError("email"); }}
                className={email ? "filled" : ""}
                autoComplete="email"
              />
              <label htmlFor="email">Email or phone number</label>
              {errors.email && <p className="field-error">⚠ {errors.email}</p>}
            </div>

            {/* Password */}
            <div className={`form-group ${errors.password ? "has-error" : ""}`}>
              <input
                type="password"
                id="password"
                value={password}
                onChange={e => { setPassword(e.target.value); clearError("password"); }}
                className={password ? "filled" : ""}
                autoComplete="current-password"
              />
              <label htmlFor="password">Password</label>
              {errors.password && <p className="field-error">⚠ {errors.password}</p>}
            </div>

            <button type="submit" className="btn-signin" disabled={loading}>
              {loading ? <span className="spinner" /> : "Sign In"}
            </button>
          </form>

          <div className="options-row">
            <label className="remember">
              <input type="checkbox" defaultChecked /> Remember me
            </label>
            <span className="help-link">Need help?</span>
          </div>

          <div className="signup-prompt">
            New to Netflix? <a href="#">Sign up now.</a>
          </div>

          <p className="captcha-note">
            This page is protected by Google reCAPTCHA to ensure you&apos;re not a bot.
          </p>
        </div>
      </div>
    </div>
  );
}