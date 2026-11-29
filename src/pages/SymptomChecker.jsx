import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  Check,
  Plus,
  Search,
  ShieldAlert,
  Stethoscope,
  Trash2,
} from "lucide-react";
import { useToast } from "../context/ToastContext";
import { symptomApi } from "../services/api";

const DURATIONS = [
  "Less than 24 hours",
  "1-3 days",
  "4-7 days",
  "1-2 weeks",
  "More than 2 weeks",
];

const SEVERITIES = ["Mild", "Moderate", "Severe"];

function SymptomChecker() {
  const [catalog, setCatalog] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [customSymptom, setCustomSymptom] = useState("");
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [duration, setDuration] = useState("1-3 days");
  const [severity, setSeverity] = useState("Mild");
  const [notes, setNotes] = useState("");

  const [history, setHistory] = useState([]);
  const [activeResult, setActiveResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const { showToast } = useToast();

  useEffect(() => {
    const loadInitial = async () => {
      try {
        const [catRes, histRes] = await Promise.all([
          symptomApi.getCatalog(),
          symptomApi.getHistory(),
        ]);
        setCatalog(catRes.catalog || []);
        setHistory(histRes.assessments || []);
      } catch (err) {
        setError(err.message || "Unable to load symptom catalog.");
      } finally {
        setLoading(false);
      }
    };
    loadInitial();
  }, []);

  const filteredCatalog = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return catalog;
    return catalog
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => item.toLowerCase().includes(q)),
      }))
      .filter((group) => group.items.length > 0);
  }, [catalog, searchTerm]);

  const toggleSymptom = (symptom) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom]
    );
  };

  const addCustomSymptom = () => {
    const clean = customSymptom.trim();
    if (!clean) return;
    if (!selectedSymptoms.includes(clean)) {
      setSelectedSymptoms((prev) => [...prev, clean]);
    }
    setCustomSymptom("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (selectedSymptoms.length === 0) {
      setError("Please select or add at least one symptom.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await symptomApi.analyze({
        symptoms: selectedSymptoms,
        duration,
        severity,
        notes: notes.trim(),
      });
      setActiveResult(res.assessment);
      setHistory((prev) => [res.assessment, ...prev]);
      showToast("Symptom assessment saved to your history.", "success");
    } catch (err) {
      setError(err.message || "Unable to analyze symptoms.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await symptomApi.remove(id);
      setHistory((prev) => prev.filter((item) => item._id !== id));
      if (activeResult?._id === id) {
        setActiveResult(null);
      }
      showToast("Symptom assessment deleted.", "info");
    } catch (err) {
      showToast(err.message || "Could not delete assessment.", "error");
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Symptom Information &amp; Checker</h1>
          <p>
            Select symptoms, duration, and severity to get structured educational guidance
            and questions to share with a clinician.
          </p>
        </div>
      </div>

      <div className="alert alert-warning" style={{ marginBottom: 22 }}>
        <ShieldAlert size={19} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>Educational Guide — Not a Medical Diagnosis:</strong> This tool does
          not calculate disease probabilities or replace clinical evaluation. For severe
          or sudden red-flag symptoms, seek emergency care immediately.
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: "start" }}>
        {/* Symptom Form */}
        <form className="card" onSubmit={handleSubmit}>
          <h2 style={{ fontSize: 18, marginBottom: 14 }}>1. Select Symptoms</h2>

          {error && (
            <div className="alert alert-danger" style={{ marginBottom: 16 }}>
              <span>{error}</span>
            </div>
          )}

          <div className="form-field">
            <label htmlFor="symptom-search">Search Symptom List</label>
            <div className="input-with-icon">
              <input
                id="symptom-search"
                type="text"
                className="input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter symptoms (e.g., headache, cough, fever)..."
              />
              <Search
                size={16}
                style={{
                  position: "absolute",
                  right: 12,
                  color: "var(--color-text-muted)",
                  pointerEvents: "none",
                }}
              />
            </div>
          </div>

          {loading ? (
            <div className="skeleton skeleton-line" style={{ height: 120 }} />
          ) : (
            <div
              style={{
                maxHeight: 250,
                overflowY: "auto",
                border: "1px solid var(--color-border)",
                borderRadius: 10,
                padding: 12,
                marginBottom: 16,
              }}
            >
              {filteredCatalog.map((group) => (
                <div key={group.category} style={{ marginBottom: 14 }}>
                  <p
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      color: "var(--color-text-muted)",
                      marginBottom: 8,
                    }}
                  >
                    {group.category}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {group.items.map((item) => {
                      const active = selectedSymptoms.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          className={`chip-btn ${active ? "active" : ""}`}
                          onClick={() => toggleSymptom(item)}
                        >
                          {active && <Check size={13} />}
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="form-field">
            <label htmlFor="custom-symptom">Add Other Symptom (optional)</label>
            <div style={{ display: "flex", gap: 8 }}>
              <input
                id="custom-symptom"
                type="text"
                className="input"
                value={customSymptom}
                onChange={(e) => setCustomSymptom(e.target.value)}
                placeholder="e.g., mild ear fullness"
              />
              <button
                type="button"
                className="btn btn-secondary"
                onClick={addCustomSymptom}
              >
                <Plus size={16} /> Add
              </button>
            </div>
          </div>

          {selectedSymptoms.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <p style={{ fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
                Selected ({selectedSymptoms.length}):
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {selectedSymptoms.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="badge badge-teal"
                    style={{ cursor: "pointer" }}
                    onClick={() => toggleSymptom(s)}
                    title="Click to remove"
                  >
                    {s} ×
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="grid-2" style={{ gap: 12 }}>
            <div className="form-field">
              <label htmlFor="symptom-duration">Duration</label>
              <select
                id="symptom-duration"
                className="select"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              >
                {DURATIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="symptom-severity">Severity</label>
              <select
                id="symptom-severity"
                className="select"
                value={severity}
                onChange={(e) => setSeverity(e.target.value)}
              >
                {SEVERITIES.map((sev) => (
                  <option key={sev} value={sev}>
                    {sev}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="symptom-notes">Additional Notes (optional)</label>
            <textarea
              id="symptom-notes"
              className="textarea"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any context like triggers, fever readings, or what improves/worsens symptoms..."
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: "100%" }}
            disabled={submitting}
          >
            <Stethoscope size={17} />
            {submitting ? "Generating Guidance..." : "Get Educational Guidance"}
          </button>
        </form>

        {/* Guidance Output & History */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {activeResult ? (
            <div className="card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 10,
                  marginBottom: 14,
                }}
              >
                <div>
                  <span
                    className={`badge ${
                      activeResult.guidance.urgencyLevel === "urgent-emergency"
                        ? "badge-danger"
                        : activeResult.guidance.urgencyLevel === "prompt-care"
                        ? "badge-warning"
                        : "badge-teal"
                    }`}
                  >
                    {activeResult.guidance.urgencyLabel}
                  </span>
                  <h2 style={{ fontSize: 19, marginTop: 8 }}>
                    Informational Guidance Summary
                  </h2>
                </div>
              </div>

              {activeResult.guidance.redFlagsDetected && (
                <div className="alert alert-danger" style={{ marginBottom: 14 }}>
                  <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    Please seek immediate emergency care or call local emergency
                    services.{" "}
                    <Link
                      to="/dashboard/emergency"
                      style={{ fontWeight: 700, textDecoration: "underline" }}
                    >
                      Open Emergency Guide
                    </Link>
                  </div>
                </div>
              )}

              <p style={{ fontSize: 14, marginBottom: 14 }}>{activeResult.guidance.summary}</p>

              <div style={{ display: "flex", flexDirection: "column", gap: 14, fontSize: 14 }}>
                <div>
                  <h3 style={{ fontSize: 14, marginBottom: 6 }}>General Educational Context</h3>
                  <ul style={{ paddingLeft: 18, color: "var(--color-text-secondary)" }}>
                    {activeResult.guidance.educationalContext.map((line) => (
                      <li key={line} style={{ marginBottom: 4 }}>
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 style={{ fontSize: 14, marginBottom: 6 }}>Supportive Considerations</h3>
                  <ul style={{ paddingLeft: 18, color: "var(--color-text-secondary)" }}>
                    {activeResult.guidance.selfCareConsiderations.map((line) => (
                      <li key={line} style={{ marginBottom: 4 }}>
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 style={{ fontSize: 14, marginBottom: 6 }}>When to Seek Professional Care</h3>
                  <ul style={{ paddingLeft: 18, color: "var(--color-text-secondary)" }}>
                    {activeResult.guidance.whenToSeekCare.map((line) => (
                      <li key={line} style={{ marginBottom: 4 }}>
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 style={{ fontSize: 14, marginBottom: 6 }}>Questions to Ask Your Doctor</h3>
                  <ul style={{ paddingLeft: 18, color: "var(--color-text-secondary)" }}>
                    {activeResult.guidance.questionsForDoctor.map((line) => (
                      <li key={line} style={{ marginBottom: 4 }}>
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p
                style={{
                  marginTop: 14,
                  paddingTop: 12,
                  borderTop: "1px solid var(--color-border)",
                  fontSize: 12,
                  color: "var(--color-text-muted)",
                }}
              >
                {activeResult.guidance.disclaimer}
              </p>
            </div>
          ) : (
            <div className="empty-state">
              <h3>Select symptoms to preview guidance</h3>
              <p>
                After submitting, your structured educational guidance and saved
                assessment summary will appear here.
              </p>
            </div>
          )}

          {/* Saved Symptom Assessments */}
          <div className="card">
            <h2 style={{ fontSize: 18, marginBottom: 14 }}>Saved Symptom Assessments</h2>
            {history.length === 0 ? (
              <p style={{ fontSize: 14, color: "var(--color-text-muted)" }}>
                No saved symptom assessments yet.
              </p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {history.map((item) => (
                  <div
                    key={item._id}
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
                    <button
                      type="button"
                      onClick={() => setActiveResult(item)}
                      style={{
                        background: "none",
                        border: "none",
                        textAlign: "left",
                        cursor: "pointer",
                        flex: 1,
                      }}
                    >
                      <p style={{ fontWeight: 600, fontSize: 14, color: "var(--color-text)" }}>
                        {item.symptoms.join(", ")}
                      </p>
                      <p style={{ fontSize: 12, color: "var(--color-text-muted)" }}>
                        {item.severity} · {item.duration} ·{" "}
                        {new Date(item.createdAt).toLocaleDateString()}
                      </p>
                    </button>

                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => handleDelete(item._id)}
                      aria-label="Delete assessment"
                    >
                      <Trash2 size={15} color="var(--color-danger)" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SymptomChecker;
