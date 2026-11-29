import { Link } from "react-router-dom";
import { ArrowRight, Search, ShieldCheck, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const QUICK_FILTERS = [
  { id: "all", label: "All Sample Facilities" },
  { id: "wheelchair", label: "Wheelchair Entrance" },
  { id: "ramp", label: "Ramp Access" },
  { id: "lift", label: "Elevator / Lift" },
  { id: "eye", label: "Eye Care" },
];

function Hero({ searchQuery, onSearchChange, activeFilter, onFilterChange, onSearchSubmit }) {
  const { isAuthenticated } = useAuth();

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearchSubmit?.();
  };

  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-eyebrow">
          <Sparkles size={15} />
          <span>Accessible AI Healthcare Guidance Platform</span>
        </div>

        <h1>
          Calm, Accessible <span>Healthcare Guidance</span> Within Reach
        </h1>

        <p className="hero-subtitle">
          Understand symptoms with clear educational context, ask our AI health
          assistant, organize your personal health history, and check facility
          accessibility features before you travel.
        </p>

        <div className="hero-cta-group">
          <Link
            to={isAuthenticated ? "/dashboard" : "/signup"}
            className="btn btn-primary btn-lg"
          >
            {isAuthenticated ? "Open Your Dashboard" : "Get Started Free"}
            <ArrowRight size={17} />
          </Link>
          <a href="#features" className="btn btn-secondary btn-lg">
            Explore Features
          </a>
        </div>

        <form className="hero-search-bar" onSubmit={handleSubmit} role="search">
          <Search size={20} className="hero-search-icon" aria-hidden="true" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search sample facilities by care or accessibility (e.g., Eye Care, ramp, lift)..."
            aria-label="Search sample facilities by care need or accessibility"
          />
          <button type="submit" className="btn btn-primary">
            Find Facilities
          </button>
        </form>

        <div className="hero-filter-chips" role="group" aria-label="Accessibility quick filters">
          {QUICK_FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`chip-btn ${activeFilter === filter.id ? "active" : ""}`}
              onClick={() => onFilterChange(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <p
          style={{
            marginTop: 18,
            fontSize: 13,
            color: "var(--color-text-muted)",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <ShieldCheck size={15} color="var(--color-primary)" />
          Educational guidance only — not a substitute for professional medical care or emergency services.
        </p>
      </div>
    </section>
  );
}

export default Hero;
