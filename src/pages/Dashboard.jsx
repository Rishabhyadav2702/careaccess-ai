import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  ClipboardList,
  MessageSquareHeart,
  ShieldAlert,
  Stethoscope,
  UserCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { resourceApi, userApi } from "../services/api";

function Dashboard() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    setLoading(true);
    setError("");
    try {
      const [dashRes, resRes] = await Promise.all([
        userApi.getDashboardSummary(),
        resourceApi.list(),
      ]);
      setSummary(dashRes.summary);
      setArticles((resRes.resources || []).slice(0, 3));
    } catch (err) {
      setError(err.message || "Unable to load your dashboard right now.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    Promise.all([userApi.getDashboardSummary(), resourceApi.list()])
      .then(([dashRes, resRes]) => {
        if (!active) return;
        setSummary(dashRes.summary);
        setArticles((resRes.resources || []).slice(0, 3));
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load your dashboard right now.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const quickActions = [
    {
      to: "/dashboard/assistant",
      icon: MessageSquareHeart,
      title: "AI Health Assistant",
      desc: "Ask general health questions & get clear educational guidance.",
      cta: "Start Chat",
    },
    {
      to: "/dashboard/symptoms",
      icon: Stethoscope,
      title: "Symptom Information",
      desc: "Check symptom duration, severity, and when to seek care.",
      cta: "Check Symptoms",
    },
    {
      to: "/dashboard/health-records",
      icon: ClipboardList,
      title: "Health History",
      desc: "Manage personal notes, allergies, conditions, and medications.",
      cta: "View History",
    },
    {
      to: "/dashboard/emergency",
      icon: AlertTriangle,
      title: "Emergency Guidance",
      desc: "Review urgent warning signs and immediate first-aid steps.",
      cta: "View Guide",
    },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Welcome back, {user?.name?.split(" ")[0] || "there"}</h1>
          <p>
            Here is your personal CareAccess AI workspace—your real saved records,
            symptom logs, and educational resources.
          </p>
        </div>
        <Link to="/dashboard/profile" className="btn btn-secondary btn-sm">
          <UserCircle size={16} />
          Edit Profile
        </Link>
      </div>

      {/* Emergency Banner */}
      <div className="alert alert-danger" style={{ marginBottom: 24 }}>
        <ShieldAlert size={20} style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ flex: 1 }}>
          <strong>Medical Emergency?</strong> CareAccess AI is for educational guidance
          only. If you have chest pain, trouble breathing, sudden weakness, or severe
          symptoms, contact your local emergency services or go to the nearest emergency
          department immediately.{" "}
          <Link
            to="/dashboard/emergency"
            style={{ fontWeight: 700, textDecoration: "underline" }}
          >
            Read Emergency Guidance
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-warning" style={{ marginBottom: 24 }}>
          <div style={{ flex: 1 }}>{error}</div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={loadDashboard}>
            Retry
          </button>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.to}
              to={action.to}
              className="card card-hover"
              style={{
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 14,
              }}
            >
              <div>
                <div className="icon-box">
                  <Icon size={21} />
                </div>
                <h2 style={{ fontSize: 16, marginBottom: 6 }}>{action.title}</h2>
                <p style={{ fontSize: 13, color: "var(--color-text-muted)" }}>
                  {action.desc}
                </p>
              </div>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--color-primary-dark)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                {action.cta} <ArrowRight size={14} />
              </span>
            </Link>
          );
        })}
      </div>

      {/* Account Overview & Activity Counts */}
      {loading ? (
        <div className="grid-2" style={{ marginBottom: 28 }}>
          <div className="skeleton-card">
            <div className="skeleton skeleton-title" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line short" />
          </div>
          <div className="skeleton-card">
            <div className="skeleton skeleton-title" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line short" />
          </div>
        </div>
      ) : (
        <>
          <div className="grid-3" style={{ marginBottom: 28 }}>
            <div className="card">
              <p style={{ fontSize: 13, color: "var(--color-text-muted)" }}>
                Saved Health Records
              </p>
              <p style={{ fontSize: 30, fontWeight: 700, marginTop: 4 }}>
                {summary?.counts?.healthRecords ?? 0}
              </p>
              <Link
                to="/dashboard/health-records"
                style={{ fontSize: 13, color: "var(--color-primary-dark)", fontWeight: 600 }}
              >
                Manage records
              </Link>
            </div>
            <div className="card">
              <p style={{ fontSize: 13, color: "var(--color-text-muted)" }}>
                Symptom Assessments
              </p>
              <p style={{ fontSize: 30, fontWeight: 700, marginTop: 4 }}>
                {summary?.counts?.symptomAssessments ?? 0}
              </p>
              <Link
                to="/dashboard/symptoms"
                style={{ fontSize: 13, color: "var(--color-primary-dark)", fontWeight: 600 }}
              >
                New assessment
              </Link>
            </div>
            <div className="card">
              <p style={{ fontSize: 13, color: "var(--color-text-muted)" }}>
                AI Questions Asked
              </p>
              <p style={{ fontSize: 30, fontWeight: 700, marginTop: 4 }}>
                {summary?.counts?.assistantQuestions ?? 0}
              </p>
              <Link
                to="/dashboard/assistant"
                style={{ fontSize: 13, color: "var(--color-primary-dark)", fontWeight: 600 }}
              >
                Open AI Assistant
              </Link>
            </div>
          </div>

          <div className="grid-2" style={{ marginBottom: 28 }}>
            {/* Recent Health History */}
            <div className="card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 16,
                }}
              >
                <h2 style={{ fontSize: 18 }}>Recent Health History</h2>
                <Link
                  to="/dashboard/health-records"
                  style={{ fontSize: 13, color: "var(--color-primary-dark)", fontWeight: 600 }}
                >
                  View all
                </Link>
              </div>

              {!summary?.recentRecords?.length ? (
                <div className="empty-state" style={{ padding: 24 }}>
                  <h3>No health records yet</h3>
                  <p>
                    Add optional allergies, conditions, medications, or visit notes to
                    keep your information organized.
                  </p>
                  <Link to="/dashboard/health-records" className="btn btn-primary btn-sm">
                    Add First Record
                  </Link>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {summary.recentRecords.map((rec) => (
                    <div
                      key={rec._id}
                      style={{
                        padding: 12,
                        borderRadius: 10,
                        border: "1px solid var(--color-border)",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 10,
                      }}
                    >
                      <div>
                        <p style={{ fontWeight: 600, fontSize: 14 }}>{rec.title}</p>
                        <p style={{ fontSize: 12, color: "var(--color-text-muted)" }}>
                          {new Date(rec.recordedDate || rec.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span className="badge badge-teal">{rec.category}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Symptom Assessments */}
            <div className="card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 16,
                }}
              >
                <h2 style={{ fontSize: 18 }}>Saved Symptom Assessments</h2>
                <Link
                  to="/dashboard/symptoms"
                  style={{ fontSize: 13, color: "var(--color-primary-dark)", fontWeight: 600 }}
                >
                  Check symptoms
                </Link>
              </div>

              {!summary?.recentAssessments?.length ? (
                <div className="empty-state" style={{ padding: 24 }}>
                  <h3>No symptom assessments yet</h3>
                  <p>
                    Use the Symptom Information tool to review general guidance and
                    save notes for your doctor.
                  </p>
                  <Link to="/dashboard/symptoms" className="btn btn-primary btn-sm">
                    Start Assessment
                  </Link>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {summary.recentAssessments.map((item) => (
                    <div
                      key={item._id}
                      style={{
                        padding: 12,
                        borderRadius: 10,
                        border: "1px solid var(--color-border)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: 8,
                          marginBottom: 4,
                        }}
                      >
                        <p style={{ fontWeight: 600, fontSize: 14 }}>
                          {item.symptoms.slice(0, 3).join(", ")}
                          {item.symptoms.length > 3 ? ` +${item.symptoms.length - 3}` : ""}
                        </p>
                        <span
                          className={`badge ${
                            item.guidance?.urgencyLevel === "urgent-emergency"
                              ? "badge-danger"
                              : item.guidance?.urgencyLevel === "prompt-care"
                              ? "badge-warning"
                              : "badge-teal"
                          }`}
                        >
                          {item.severity}
                        </span>
                      </div>
                      <p style={{ fontSize: 12, color: "var(--color-text-muted)" }}>
                        {item.duration} · {new Date(item.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Profile Summary & Health Education Articles */}
      <div className="grid-2">
        <div className="card">
          <h2 style={{ fontSize: 18, marginBottom: 12 }}>Your Care Profile</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 14 }}>
            <p>
              <strong>Name:</strong> {user?.name}
            </p>
            <p>
              <strong>Email:</strong> {user?.email}
            </p>
            <p>
              <strong>Preferred Language:</strong>{" "}
              {user?.profile?.preferredLanguage || "English"}
            </p>
            <p>
              <strong>Accessibility Preferences:</strong>{" "}
              {user?.profile?.accessibilityNeeds?.length
                ? user.profile.accessibilityNeeds.join(", ")
                : "None selected"}
            </p>
          </div>
          <div style={{ marginTop: 16 }}>
            <Link to="/dashboard/profile" className="btn btn-outline-primary btn-sm">
              Update Preferences
            </Link>
          </div>
        </div>

        <div className="card">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <h2 style={{ fontSize: 18 }}>Health Education Articles</h2>
            <Link
              to="/dashboard/resources"
              style={{ fontSize: 13, color: "var(--color-primary-dark)", fontWeight: 600 }}
            >
              Browse library
            </Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {articles.map((article) => (
              <Link
                key={article._id}
                to={`/dashboard/resources/${article.slug || article._id}`}
                style={{
                  textDecoration: "none",
                  padding: 12,
                  borderRadius: 10,
                  border: "1px solid var(--color-border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                }}
              >
                <div>
                  <p style={{ fontWeight: 600, fontSize: 14, color: "var(--color-text)" }}>
                    {article.title}
                  </p>
                  <p style={{ fontSize: 12, color: "var(--color-text-muted)" }}>
                    {article.category} · {article.readTime}
                  </p>
                </div>
                <BookOpen size={16} color="var(--color-primary)" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
