import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Edit2, Plus, ShieldAlert, Trash2, X } from "lucide-react";
import { useToast } from "../context/ToastContext";
import { healthApi, symptomApi } from "../services/api";

const CATEGORIES = ["All", "Note", "Allergy", "Condition", "Medication", "Visit Summary"];

function getTodayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}

const emptyForm = {
  title: "",
  category: "Note",
  allergiesText: "",
  conditionsText: "",
  medicationsText: "",
  notes: "",
  recordedDate: "",
};

function parseCommaList(text) {
  return text
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function HealthRecords() {
  const [records, setRecords] = useState([]);
  const [assessments, setAssessments] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const { showToast } = useToast();

  const loadRecords = useCallback(async () => {
    setLoading(true);
    try {
      const [recRes, symRes] = await Promise.all([
        healthApi.list(activeCategory),
        symptomApi.getHistory(),
      ]);
      setRecords(recRes.records || []);
      setAssessments(symRes.assessments || []);
    } catch (err) {
      setError(err.message || "Unable to load health records.");
    } finally {
      setLoading(false);
    }
  }, [activeCategory]);

  useEffect(() => {
    let active = true;
    Promise.all([healthApi.list(activeCategory), symptomApi.getHistory()])
      .then(([recRes, symRes]) => {
        if (!active) return;
        setRecords(recRes.records || []);
        setAssessments(symRes.assessments || []);
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load health records.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [activeCategory]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm({
      ...emptyForm,
      recordedDate: getTodayIsoDate(),
    });
    setModalOpen(true);
  };

  const openEditModal = (rec) => {
    setEditingId(rec._id);
    setForm({
      title: rec.title || "",
      category: rec.category || "Note",
      allergiesText: (rec.allergies || []).join(", "),
      conditionsText: (rec.existingConditions || []).join(", "),
      medicationsText: (rec.currentMedications || []).join(", "),
      notes: rec.notes || "",
      recordedDate: rec.recordedDate
        ? new Date(rec.recordedDate).toISOString().slice(0, 10)
        : getTodayIsoDate(),
    });
    setModalOpen(true);
  };

  const handleSave = async (event) => {
    event.preventDefault();
    if (form.title.trim().length < 2) {
      showToast("Please enter a title (at least 2 characters).", "error");
      return;
    }

    setSaving(true);
    const payload = {
      title: form.title.trim(),
      category: form.category,
      allergies: parseCommaList(form.allergiesText),
      existingConditions: parseCommaList(form.conditionsText),
      currentMedications: parseCommaList(form.medicationsText),
      notes: form.notes.trim(),
      recordedDate: form.recordedDate,
    };

    try {
      if (editingId) {
        await healthApi.update(editingId, payload);
        showToast("Health record updated.", "success");
      } else {
        await healthApi.create(payload);
        showToast("Health record added.", "success");
      }
      setModalOpen(false);
      await loadRecords();
    } catch (err) {
      showToast(err.message || "Unable to save record.", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await healthApi.remove(id);
      setRecords((prev) => prev.filter((r) => r._id !== id));
      showToast("Health record deleted.", "info");
    } catch (err) {
      showToast(err.message || "Unable to delete record.", "error");
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Personal Health History</h1>
          <p>
            Keep optional health notes, allergies, conditions, medications, and past
            symptom assessments organized in one private place.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openCreateModal}>
          <Plus size={17} />
          Add Health Record
        </button>
      </div>

      <div className="alert alert-info" style={{ marginBottom: 20 }}>
        <ShieldAlert size={19} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>Personal Reference Only:</strong> These notes help you prepare for
          medical visits and are not a substitute for official clinical records or
          professional care.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          marginBottom: 20,
        }}
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`chip-btn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {error && (
        <div className="alert alert-danger" style={{ marginBottom: 18 }}>
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="grid-2" style={{ marginBottom: 28 }}>
          <div className="skeleton-card">
            <div className="skeleton skeleton-title" />
            <div className="skeleton skeleton-line" />
          </div>
          <div className="skeleton-card">
            <div className="skeleton skeleton-title" />
            <div className="skeleton skeleton-line" />
          </div>
        </div>
      ) : records.length === 0 ? (
        <div className="empty-state" style={{ marginBottom: 28 }}>
          <h3>No health records in this view</h3>
          <p>
            Record optional allergies, existing conditions, current medications, or
            appointment summaries whenever you want them handy.
          </p>
          <button type="button" className="btn btn-primary" onClick={openCreateModal}>
            <Plus size={16} /> Add Your First Record
          </button>
        </div>
      ) : (
        <div className="grid-2" style={{ marginBottom: 32 }}>
          {records.map((rec) => (
            <article className="card" key={rec._id}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 10,
                  marginBottom: 10,
                }}
              >
                <div>
                  <span className="badge badge-teal">{rec.category}</span>
                  <h2 style={{ fontSize: 18, marginTop: 8 }}>{rec.title}</h2>
                  <p style={{ fontSize: 12, color: "var(--color-text-muted)" }}>
                    {new Date(rec.recordedDate || rec.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div style={{ display: "flex", gap: 6 }}>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => openEditModal(rec)}
                    aria-label={`Edit ${rec.title}`}
                  >
                    <Edit2 size={15} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => handleDelete(rec._id)}
                    aria-label={`Delete ${rec.title}`}
                  >
                    <Trash2 size={15} color="var(--color-danger)" />
                  </button>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 13 }}>
                {rec.allergies?.length > 0 && (
                  <p>
                    <strong>Allergies:</strong> {rec.allergies.join(", ")}
                  </p>
                )}
                {rec.existingConditions?.length > 0 && (
                  <p>
                    <strong>Existing Conditions:</strong>{" "}
                    {rec.existingConditions.join(", ")}
                  </p>
                )}
                {rec.currentMedications?.length > 0 && (
                  <p>
                    <strong>Current Medications:</strong>{" "}
                    {rec.currentMedications.join(", ")}
                  </p>
                )}
                {rec.notes && (
                  <p style={{ color: "var(--color-text-secondary)", marginTop: 4 }}>
                    {rec.notes}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Previous Saved Symptom Assessments */}
      <div className="card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 14,
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          <h2 style={{ fontSize: 18 }}>Previous Saved Symptom Assessments</h2>
          <Link to="/dashboard/symptoms" className="btn btn-outline-primary btn-sm">
            New Symptom Check
          </Link>
        </div>

        {assessments.length === 0 ? (
          <p style={{ fontSize: 14, color: "var(--color-text-muted)" }}>
            No symptom assessments logged yet.
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {assessments.map((item) => (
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
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <p style={{ fontWeight: 600, fontSize: 14 }}>
                    {item.symptoms.join(", ")}
                  </p>
                  <p style={{ fontSize: 12, color: "var(--color-text-muted)" }}>
                    {item.severity} · {item.duration} ·{" "}
                    {new Date(item.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span className="badge badge-neutral">
                  {item.guidance?.urgencyLevel === "urgent-emergency"
                    ? "Urgent Flag"
                    : item.guidance?.urgencyLevel === "prompt-care"
                    ? "Prompt Care"
                    : "Routine"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="record-modal-title"
          onClick={() => setModalOpen(false)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 16,
              }}
            >
              <h2 id="record-modal-title" style={{ fontSize: 20 }}>
                {editingId ? "Edit Health Record" : "Add Health Record"}
              </h2>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave}>
              <div className="form-field">
                <label htmlFor="rec-title">Title *</label>
                <input
                  id="rec-title"
                  type="text"
                  className="input"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g., Seasonal Allergy List or Primary Care Visit"
                  required
                />
              </div>

              <div className="grid-2" style={{ gap: 12 }}>
                <div className="form-field">
                  <label htmlFor="rec-category">Category</label>
                  <select
                    id="rec-category"
                    className="select"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="rec-date">Date</label>
                  <input
                    id="rec-date"
                    type="date"
                    className="input"
                    value={form.recordedDate}
                    onChange={(e) => setForm({ ...form, recordedDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="rec-allergies">Allergies (optional, comma-separated)</label>
                <input
                  id="rec-allergies"
                  type="text"
                  className="input"
                  value={form.allergiesText}
                  onChange={(e) => setForm({ ...form, allergiesText: e.target.value })}
                  placeholder="e.g., Penicillin, Peanuts"
                />
              </div>

              <div className="form-field">
                <label htmlFor="rec-conditions">
                  Existing Conditions (optional, comma-separated)
                </label>
                <input
                  id="rec-conditions"
                  type="text"
                  className="input"
                  value={form.conditionsText}
                  onChange={(e) => setForm({ ...form, conditionsText: e.target.value })}
                  placeholder="e.g., Mild asthma"
                />
              </div>

              <div className="form-field">
                <label htmlFor="rec-meds">
                  Current Medications (optional, comma-separated)
                </label>
                <input
                  id="rec-meds"
                  type="text"
                  className="input"
                  value={form.medicationsText}
                  onChange={(e) => setForm({ ...form, medicationsText: e.target.value })}
                  placeholder="e.g., Vitamin D3"
                />
              </div>

              <div className="form-field">
                <label htmlFor="rec-notes">Health Notes (optional)</label>
                <textarea
                  id="rec-notes"
                  className="textarea"
                  rows={4}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Questions for your doctor, accessibility notes, or personal reminders..."
                />
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? "Saving..." : editingId ? "Save Changes" : "Save Record"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default HealthRecords;
