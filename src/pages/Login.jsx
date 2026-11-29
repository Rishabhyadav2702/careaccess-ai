import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AlertCircle, ArrowLeft, Eye, EyeOff, HeartPulse, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { authApi } from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotMessage, setForgotMessage] = useState("");
  const [forgotSubmitting, setForgotSubmitting] = useState(false);

  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath = location.state?.from || "/dashboard";

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter both your email address and password.");
      return;
    }

    setSubmitting(true);
    try {
      await login({ email: email.trim(), password, rememberMe });
      showToast("Welcome back to CareAccess AI.", "success");
      navigate(redirectPath, { replace: true });
    } catch (err) {
      setError(err.message || "Unable to sign in. Please check your credentials.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotSubmit = async (event) => {
    event.preventDefault();
    setForgotMessage("");
    if (!forgotEmail.trim()) {
      setForgotMessage("Please enter a valid email address.");
      return;
    }
    setForgotSubmitting(true);
    try {
      const res = await authApi.forgotPassword(forgotEmail.trim());
      setForgotMessage(res.message);
    } catch (err) {
      setForgotMessage(err.message || "Unable to process request.");
    } finally {
      setForgotSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link
          to="/"
          className="btn btn-ghost btn-sm"
          style={{ paddingLeft: 0, marginBottom: 16 }}
        >
          <ArrowLeft size={15} /> Back to Home
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <span className="logo-icon">
            <HeartPulse size={18} />
          </span>
          <span style={{ fontWeight: 700, fontSize: 18 }}>CareAccess AI</span>
        </div>

        <h1 style={{ fontSize: 25, marginBottom: 6 }}>Welcome Back</h1>
        <p style={{ fontSize: 14, color: "var(--color-text-muted)", marginBottom: 22 }}>
          Sign in to access your AI Health Assistant, symptom logs, and personal health
          records.
        </p>

        {error && (
          <div className="alert alert-danger" style={{ marginBottom: 18 }} role="alert">
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="login-email">Email Address</label>
            <input
              id="login-email"
              type="email"
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="login-password">Password</label>
            <div className="input-with-icon">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="input-icon-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              marginBottom: 20,
              fontSize: 13,
            }}
          >
            <label style={{ display: "flex", alignItems: "center", gap: 7, cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Keep me signed in (7 days)</span>
            </label>

            <button
              type="button"
              onClick={() => {
                setForgotEmail(email);
                setForgotMessage("");
                setForgotOpen(true);
              }}
              style={{
                background: "none",
                border: "none",
                color: "var(--color-primary-dark)",
                fontWeight: 600,
                cursor: "pointer",
                fontSize: 13,
              }}
            >
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: "100%" }}
            disabled={submitting}
          >
            {submitting ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p
          style={{
            marginTop: 20,
            textAlign: "center",
            fontSize: 14,
            color: "var(--color-text-muted)",
          }}
        >
          Don&apos;t have an account?{" "}
          <Link
            to="/signup"
            style={{ color: "var(--color-primary-dark)", fontWeight: 600, textDecoration: "none" }}
          >
            Create an account
          </Link>
        </p>
      </div>

      {forgotOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="forgot-title"
          onClick={() => setForgotOpen(false)}
        >
          <div className="modal-panel" style={{ maxWidth: 440 }} onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <h2 id="forgot-title" style={{ fontSize: 19 }}>
                Password Recovery
              </h2>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setForgotOpen(false)}
                aria-label="Close password recovery dialog"
              >
                <X size={18} />
              </button>
            </div>
            <p style={{ fontSize: 14, color: "var(--color-text-muted)", marginBottom: 16 }}>
              Enter the email address associated with your account.
            </p>
            {forgotMessage && (
              <div className="alert alert-info" style={{ marginBottom: 14 }}>
                <span>{forgotMessage}</span>
              </div>
            )}
            <form onSubmit={handleForgotSubmit}>
              <div className="form-field">
                <label htmlFor="forgot-email">Email Address</label>
                <input
                  id="forgot-email"
                  type="email"
                  className="input"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setForgotOpen(false)}
                >
                  Close
                </button>
                <button type="submit" className="btn btn-primary" disabled={forgotSubmitting}>
                  {forgotSubmitting ? "Checking..." : "Request Reset"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Login;
