import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle, ArrowLeft, Check, Eye, EyeOff, HeartPulse } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { evaluatePasswordStrength } from "../utils/password";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const strength = useMemo(() => evaluatePasswordStrength(password), [password]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (
      !strength.checks.length ||
      !strength.checks.lower ||
      !strength.checks.upper ||
      !strength.checks.number
    ) {
      setError(
        "Password must be at least 8 characters and include uppercase, lowercase, and a number."
      );
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!acceptedTerms) {
      setError("Please accept the Terms of Use and Privacy Notice to register.");
      return;
    }

    setSubmitting(true);
    try {
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
        acceptedTerms,
      });
      showToast("Account created! Welcome to CareAccess AI.", "success");
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.message || "Registration failed. Please review your details.");
    } finally {
      setSubmitting(false);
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

        <h1 style={{ fontSize: 25, marginBottom: 6 }}>Create Your Account</h1>
        <p style={{ fontSize: 14, color: "var(--color-text-muted)", marginBottom: 22 }}>
          Start organizing your health notes and accessing educational AI health guidance.
        </p>

        {error && (
          <div className="alert alert-danger" style={{ marginBottom: 18 }} role="alert">
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="signup-name">Full Name</label>
            <input
              id="signup-name"
              type="text"
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Morgan"
              autoComplete="name"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="signup-email">Email Address</label>
            <input
              id="signup-email"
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
            <label htmlFor="signup-password">Password</label>
            <div className="input-with-icon">
              <input
                id="signup-password"
                type={showPassword ? "text" : "password"}
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
                autoComplete="new-password"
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

            {password && (
              <div className="password-strength">
                <div className="strength-bars">
                  {[1, 2, 3, 4].map((step) => (
                    <div
                      key={step}
                      className={`strength-bar ${
                        strength.score >= step ? `active-${strength.className}` : ""
                      }`}
                    />
                  ))}
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 12,
                    color: "var(--color-text-muted)",
                    marginBottom: 6,
                  }}
                >
                  <span>Password strength: <strong>{strength.label}</strong></span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 12px", fontSize: 12 }}>
                  {[
                    ["8+ chars", strength.checks.length],
                    ["Uppercase", strength.checks.upper],
                    ["Lowercase", strength.checks.lower],
                    ["Number", strength.checks.number],
                  ].map(([label, ok]) => (
                    <span
                      key={label}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                        color: ok ? "var(--color-success)" : "var(--color-text-muted)",
                      }}
                    >
                      <Check size={12} /> {label}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="signup-confirm">Confirm Password</label>
            <input
              id="signup-confirm"
              type={showPassword ? "text" : "password"}
              className="input"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              required
            />
          </div>

          <label
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 9,
              fontSize: 13,
              color: "var(--color-text-secondary)",
              marginBottom: 20,
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              style={{ marginTop: 3 }}
            />
            <span>
              I understand CareAccess AI provides general educational health information
              only (not medical diagnosis or clinical records) and agree to the Privacy
              Notice.
            </span>
          </label>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: "100%" }}
            disabled={submitting}
          >
            {submitting ? "Creating Account..." : "Create Account"}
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
          Already have an account?{" "}
          <Link
            to="/login"
            style={{ color: "var(--color-primary-dark)", fontWeight: 600, textDecoration: "none" }}
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
