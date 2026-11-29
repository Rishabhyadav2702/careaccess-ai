import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { resourceApi } from "../services/api";

const CATEGORIES = [
  "All",
  "Preventive Care",
  "Wellness & Sleep",
  "Nutrition & Hydration",
  "Mental Health",
  "Accessibility & Care Navigation",
];

function Resources() {
  const [resources, setResources] = useState([]);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");
  const basePath = isDashboard ? "/dashboard/resources" : "/resources";

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        const res = await resourceApi.list({ category, q: query });
        if (!controller.signal.aborted) {
          setResources(res.resources || []);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message || "Unable to load health resources.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 200);

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [category, query]);

  const content = (
    <div className={isDashboard ? "" : "container"} style={isDashboard ? {} : { padding: "48px 24px" }}>
      <div className="page-header">
        <div>
          <h1>Health Resources &amp; Education</h1>
          <p>
            Evidence-informed guides on preventive care, hydration, sleep, mental
            wellbeing, and accessible care navigation.
          </p>
        </div>
      </div>

      <div
        className="card"
        style={{
          marginBottom: 24,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div className="input-with-icon">
          <input
            type="text"
            className="input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search health topics (e.g., sleep, hydration, emergency, appointment)..."
            aria-label="Search health articles"
          />
          <Search
            size={17}
            style={{
              position: "absolute",
              right: 12,
              color: "var(--color-text-muted)",
              pointerEvents: "none",
            }}
          />
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip-btn ${category === cat ? "active" : ""}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="alert alert-danger" style={{ marginBottom: 20 }}>
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="grid-3">
          {[1, 2, 3].map((n) => (
            <div className="skeleton-card" key={n}>
              <div className="skeleton skeleton-title" />
              <div className="skeleton skeleton-line" />
              <div className="skeleton skeleton-line short" />
            </div>
          ))}
        </div>
      ) : resources.length === 0 ? (
        <div className="empty-state">
          <h3>No articles match your search</h3>
          <p>Try a different keyword or select &ldquo;All&rdquo; categories.</p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid-3">
          {resources.map((article) => (
            <article
              key={article._id}
              className="card card-hover"
              style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 12,
                  }}
                >
                  <span className="badge badge-teal">{article.category}</span>
                  <span style={{ fontSize: 12, color: "var(--color-text-muted)" }}>
                    {article.readTime}
                  </span>
                </div>
                <h2 style={{ fontSize: 18, marginBottom: 8 }}>{article.title}</h2>
                <p style={{ fontSize: 14, color: "var(--color-text-muted)" }}>
                  {article.summary}
                </p>
              </div>

              <Link
                to={`${basePath}/${article.slug || article._id}`}
                className="btn btn-outline-primary btn-sm"
                style={{ alignSelf: "flex-start" }}
              >
                <BookOpen size={15} />
                Read Article
                <ArrowRight size={14} />
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );

  if (isDashboard) {
    return content;
  }

  return (
    <div>
      <Navbar />
      {content}
      <Footer />
    </div>
  );
}

export default Resources;
