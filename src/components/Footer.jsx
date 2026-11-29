import { Link } from "react-router-dom";
import { HeartPulse } from "lucide-react";

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col">
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <span className="logo-icon" aria-hidden="true">
              <HeartPulse size={18} />
            </span>
            <span style={{ fontSize: 18, fontWeight: 700, color: "#ffffff" }}>
              CareAccess AI
            </span>
          </div>
          <p style={{ fontSize: 14, color: "#94a3b8", lineHeight: 1.65 }}>
            Accessible AI-powered health education, symptom guidance, and personal
            health organization designed for clarity and peace of mind.
          </p>
        </div>

        <div className="footer-col">
          <h4>Platform</h4>
          <ul>
            <li><a href="/#features">Features</a></li>
            <li><a href="/#how-it-works">How It Works</a></li>
            <li><a href="/#facilities">Facility Preview</a></li>
            <li><a href="/#faq">FAQ</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Care Tools</h4>
          <ul>
            <li><Link to="/dashboard/assistant">AI Health Assistant</Link></li>
            <li><Link to="/dashboard/symptoms">Symptom Information</Link></li>
            <li><Link to="/dashboard/health-records">Health History</Link></li>
            <li><Link to="/resources">Health Library</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Safety & Account</h4>
          <ul>
            <li><Link to="/emergency">Emergency Guidance</Link></li>
            <li><Link to="/login">Sign In</Link></li>
            <li><Link to="/signup">Create Account</Link></li>
            <li><a href="/#privacy">Privacy & Limitations</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {CURRENT_YEAR} CareAccess AI. Educational healthcare assistance platform.</p>
        <p>Not a medical device, clinician, or emergency service.</p>
      </div>
    </footer>
  );
}

export default Footer;
