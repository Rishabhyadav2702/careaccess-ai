import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, CheckCircle2, ShieldAlert } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { resourceApi } from "../services/api";

function ResourceDetail() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");
  const backPath = isDashboard ? "/dashboard/resources" : "/resources";

  useEffect(() => {
    const fetchArticle = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await resourceApi.getById(id);
        setArticle(res.resource);
      } catch (err) {
        setError(err.message || "Article not found.");
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
  }, [id]);

  const body = (
    <div
      className={isDashboard ? "" : "container"}
      style={isDashboard ? { maxWidth: 840 } : { maxWidth: 860, padding: "48px 24px" }}
    >
      <Link to={backPath} className="btn btn-ghost btn-sm" style={{ paddingLeft: 0, marginBottom: 18 }}>
        <ArrowLeft size={16} /> Back to Health Library
      </Link>

      {loading ? (
        <div className="skeleton-card">
          <div className="skeleton skeleton-title" />
          <div className="skeleton skeleton-line" />
          <div className="skeleton skeleton-line" />
          <div className="skeleton skeleton-line short" />
        </div>
      ) : error || !article ? (
        <div className="empty-state">
          <h3>Article unavailable</h3>
          <p>{error || "We could not find that health article."}</p>
          <Link to={backPath} className="btn btn-primary">
            Return to Library
          </Link>
        </div>
      ) : (
        <article className="card" style={{ padding: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 14 }}>
            <span className="badge badge-teal">{article.category}</span>
            <span style={{ fontSize: 13, color: "var(--color-text-muted)" }}>
              {article.readTime} · Reviewed {article.reviewedDate}
            </span>
          </div>

          <h1 style={{ fontSize: "clamp(24px, 3vw, 32px)", lineHeight: 1.25, marginBottom: 14 }}>
            {article.title}
          </h1>

          <p style={{ fontSize: 16, color: "var(--color-text-secondary)", marginBottom: 24 }}>
            {article.summary}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 28 }}>
            {article.content.map((paragraph, index) => (
              <p key={index} style={{ fontSize: 15, lineHeight: 1.75, color: "var(--color-text)" }}>
                {paragraph}
              </p>
            ))}
          </div>

          {article.keyTakeaways?.length > 0 && (
            <div
              style={{
                background: "var(--color-primary-soft)",
                border: "1px solid var(--color-primary-border)",
                borderRadius: 12,
                padding: 20,
                marginBottom: 24,
              }}
            >
              <h2
                style={{
                  fontSize: 16,
                  marginBottom: 12,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  color: "var(--color-primary-dark)",
                }}
              >
                <BookOpen size={17} /> Key Takeaways
              </h2>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
                {article.keyTakeaways.map((item) => (
                  <li
                    key={item}
                    style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 14 }}
                  >
                    <CheckCircle2
                      size={16}
                      color="var(--color-primary)"
                      style={{ flexShrink: 0, marginTop: 3 }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="alert alert-info">
            <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: 13 }}>
              <strong>Source &amp; Educational Note:</strong> {article.sourceNote} Always
              consult a qualified healthcare provider for advice specific to your
              health.
            </div>
          </div>
        </article>
      )}
    </div>
  );

  if (isDashboard) {
    return body;
  }

  return (
    <div>
      <Navbar />
      {body}
      <Footer />
    </div>
  );
}

export default ResourceDetail;
