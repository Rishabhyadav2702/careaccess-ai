import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, KeyRound, LogOut, Save, UserCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { userApi } from "../services/api";
import { evaluatePasswordStrength } from "../utils/password";

const ACCESSIBILITY_OPTIONS = [
  "Wheelchair Access",
  "Step-Free / Ramp Entrance",
  "Elevator / Lift Required",
  "Vision Support / Large Print",
  "Hearing Support / Visual Alerts",
  "Quiet Waiting Area",
];

function Profile() {
  const { user, setUser, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.profile?.phone || "");
  const [ageGroup, setAgeGroup] = useState(user?.profile?.ageGroup || "");
  const [preferredLanguage, setPreferredLanguage] = useState(
    user?.profile?.preferredLanguage || "English"
  );
  const [accessibilityNeeds, setAccessibilityNeeds] = useState(
    user?.profile?.accessibilityNeeds || []
  );
  const [careNotes, setCareNotes] = useState(user?.profile?.careNotes || "");
  const [emergencyName, setEmergencyName] = useState(
    user?.profile?.emergencyContact?.name || ""
  );
  const [emergencyRelation, setEmergencyRelation] = useState(
    user?.profile?.emergencyContact?.relationship || ""
  );
  const [savingProfile, setSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [changingPassword, setChangingPassword] = useState(false);

  const strength = useMemo(() => evaluatePasswordStrength(newPassword), [newPassword]);

  const toggleAccessibility = (option) => {
    setAccessibilityNeeds((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  const handleProfileSave = async (event) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      showToast("Full name must be at least 2 characters.", "error");
      return;
    }

    setSavingProfile(true);
    try {
      const res = await userApi.updateProfile({
        name: name.trim(),
        profile: {
          phone: phone.trim(),
          ageGroup,
          preferredLanguage: preferredLanguage.trim() || "English",
          accessibilityNeeds,
          careNotes: careNotes.trim(),
          emergencyContact: {
            name: emergencyName.trim(),
            relationship: emergencyRelation.trim(),
          },
        },
      });
      setUser(res.user);
      showToast("Profile updated successfully.", "success");
    } catch (err) {
      showToast(err.message || "Unable to update profile.", "error");
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordChange = async (event) => {
    event.preventDefault();
    if (!currentPassword) {
      showToast("Please enter your current password.", "error");
      return;
    }
    if (
      !strength.checks.length ||
      !strength.checks.lower ||
      !strength.checks.upper ||
      !strength.checks.number
    ) {
      showToast(
        "New password must be 8+ characters with uppercase, lowercase, and a number.",
        "error"
      );
      return;
    }
    if (newPassword !== confirmNewPassword) {
      showToast("New passwords do not match.", "error");
      return;
    }

    setChangingPassword(true);
    try {
      await userApi.changePassword({ currentPassword, newPassword });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
      showToast("Password changed successfully.", "success");
    } catch (err) {
      showToast(err.message || "Could not update password.", "error");
    } finally {
      setChangingPassword(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    showToast("Signed out of your account.", "info");
    navigate("/");
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Profile &amp; Account Settings</h1>
          <p>
            Manage your personal profile, accessibility preferences, password, and
            session.
          </p>
        </div>
        <button type="button" className="btn btn-secondary" onClick={handleLogout}>
          <LogOut size={16} />
          Sign Out
        </button>
      </div>

      <div className="grid-2" style={{ alignItems: "start" }}>
        {/* Profile Form */}
        <form className="card" onSubmit={handleProfileSave}>
          <h2
            style={{
              fontSize: 18,
              marginBottom: 16,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <UserCircle size={20} color="var(--color-primary)" /> Personal Details
          </h2>

          <div className="form-field">
            <label htmlFor="prof-name">Full Name</label>
            <input
              id="prof-name"
              type="text"
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="prof-email">Email Address</label>
            <input
              id="prof-email"
              type="email"
              className="input"
              value={user?.email || ""}
              disabled
              style={{ backgroundColor: "var(--color-surface-muted)" }}
            />
            <span className="field-hint">Email address is tied to your login credentials.</span>
          </div>

          <div className="grid-2" style={{ gap: 12 }}>
            <div className="form-field">
              <label htmlFor="prof-phone">Phone (optional)</label>
              <input
                id="prof-phone"
                type="tel"
                className="input"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Optional contact phone"
              />
            </div>

            <div className="form-field">
              <label htmlFor="prof-age">Age Group (optional)</label>
              <select
                id="prof-age"
                className="select"
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value)}
              >
                <option value="">Select...</option>
                <option value="18-29">18–29</option>
                <option value="30-44">30–44</option>
                <option value="45-59">45–59</option>
                <option value="60+">60+</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="prof-lang">Preferred Language</label>
            <input
              id="prof-lang"
              type="text"
              className="input"
              value={preferredLanguage}
              onChange={(e) => setPreferredLanguage(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label>Accessibility Preferences (optional)</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
              {ACCESSIBILITY_OPTIONS.map((option) => {
                const active = accessibilityNeeds.includes(option);
                return (
                  <button
                    key={option}
                    type="button"
                    className={`chip-btn ${active ? "active" : ""}`}
                    onClick={() => toggleAccessibility(option)}
                  >
                    {active && <Check size={13} />}
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid-2" style={{ gap: 12 }}>
            <div className="form-field">
              <label htmlFor="prof-emerg-name">Personal Contact Name (optional)</label>
              <input
                id="prof-emerg-name"
                type="text"
                className="input"
                value={emergencyName}
                onChange={(e) => setEmergencyName(e.target.value)}
                placeholder="Trusted family member or friend"
              />
            </div>
            <div className="form-field">
              <label htmlFor="prof-emerg-rel">Relationship (optional)</label>
              <input
                id="prof-emerg-rel"
                type="text"
                className="input"
                value={emergencyRelation}
                onChange={(e) => setEmergencyRelation(e.target.value)}
                placeholder="e.g., Spouse, Sibling"
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="prof-notes">Accessibility or Care Notes (optional)</label>
            <textarea
              id="prof-notes"
              className="textarea"
              rows={3}
              value={careNotes}
              onChange={(e) => setCareNotes(e.target.value)}
              placeholder="Optional reminders for clinic visits..."
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={savingProfile}>
            <Save size={16} />
            {savingProfile ? "Saving Changes..." : "Save Profile"}
          </button>
        </form>

        {/* Change Password & Account Info */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <form className="card" onSubmit={handlePasswordChange}>
            <h2
              style={{
                fontSize: 18,
                marginBottom: 16,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <KeyRound size={20} color="var(--color-primary)" /> Change Password
            </h2>

            <div className="form-field">
              <label htmlFor="curr-pass">Current Password</label>
              <input
                id="curr-pass"
                type="password"
                className="input"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="new-pass">New Password</label>
              <input
                id="new-pass"
                type="password"
                className="input"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                autoComplete="new-password"
                required
              />
              {newPassword && (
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
                  <span style={{ fontSize: 12, color: "var(--color-text-muted)" }}>
                    Strength: <strong>{strength.label}</strong>
                  </span>
                </div>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="confirm-new-pass">Confirm New Password</label>
              <input
                id="confirm-new-pass"
                type="password"
                className="input"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                autoComplete="new-password"
                required
              />
            </div>

            <button type="submit" className="btn btn-outline-primary" disabled={changingPassword}>
              {changingPassword ? "Updating Password..." : "Update Password"}
            </button>
          </form>

          <div className="card">
            <h2 style={{ fontSize: 17, marginBottom: 8 }}>Account Summary</h2>
            <p style={{ fontSize: 13, color: "var(--color-text-muted)", marginBottom: 6 }}>
              Role: <strong style={{ textTransform: "capitalize" }}>{user?.role || "user"}</strong>
            </p>
            <p style={{ fontSize: 13, color: "var(--color-text-muted)" }}>
              Member since:{" "}
              <strong>
                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Today"}
              </strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
