import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { HeartPulse, Menu, PhoneCall, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const isHome = location.pathname === "/";

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo-icon" aria-hidden="true">
            <HeartPulse size={19} />
          </span>
          <span className="logo-text">CareAccess AI</span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {isHome ? (
            <>
              <a href="#features">Features</a>
              <a href="#how-it-works">How It Works</a>
              <a href="#facilities">Facilities</a>
              <a href="#faq">FAQ</a>
            </>
          ) : (
            <Link to="/">Home</Link>
          )}
          <Link to="/resources">Health Library</Link>
          <Link to="/emergency" style={{ color: "var(--color-danger)", fontWeight: 600 }}>
            Emergency Info
          </Link>
        </nav>

        <div className="nav-actions">
          {isAuthenticated ? (
            <Link to="/dashboard" className="btn btn-primary">
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost">
                Login
              </Link>
              <Link to="/signup" className="btn btn-primary">
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`mobile-nav-drawer ${mobileOpen ? "open" : ""}`}>
        {isHome ? (
          <>
            <a href="#features" onClick={closeMenu}>Features</a>
            <a href="#how-it-works" onClick={closeMenu}>How It Works</a>
            <a href="#facilities" onClick={closeMenu}>Facilities</a>
            <a href="#faq" onClick={closeMenu}>FAQ</a>
          </>
        ) : (
          <Link to="/" onClick={closeMenu}>Home</Link>
        )}
        <Link to="/resources" onClick={closeMenu}>Health Library</Link>
        <Link
          to="/emergency"
          onClick={closeMenu}
          style={{ color: "var(--color-danger)", display: "flex", alignItems: "center", gap: 6 }}
        >
          <PhoneCall size={15} /> Emergency Info
        </Link>
        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
          {isAuthenticated ? (
            <Link to="/dashboard" className="btn btn-primary" style={{ flex: 1 }} onClick={closeMenu}>
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary" style={{ flex: 1 }} onClick={closeMenu}>
                Login
              </Link>
              <Link to="/signup" className="btn btn-primary" style={{ flex: 1 }} onClick={closeMenu}>
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
