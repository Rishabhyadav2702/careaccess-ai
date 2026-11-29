function Login({ onBackHome }) {
  return (
    <div className="login-page">
      <div className="login-card">
        <button
          type="button"
          className="back-home-button"
          onClick={onBackHome}
        >
          ← Back to Home
        </button>

        <h1>Welcome Back</h1>

        <p className="login-description">
          Login to your CareAccess AI account
        </p>

        <form>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="login-submit">
            Login
          </button>
        </form>

        <p className="signup-prompt">
          Don't have an account? <a href="#signup">Sign up</a>
        </p>
      </div>
    </div>
  );
}

export default Login;