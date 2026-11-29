import { useLocation } from "react-router-dom";
import { AlertTriangle, HeartHandshake, PhoneCall, ShieldAlert } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const WARNING_SIGNS = [
  "Chest pain, tightness, pressure, or pain spreading to the arm, jaw, or back",
  "Severe shortness of breath, gasping, or inability to speak in full sentences",
  "Sudden weakness or numbness in the face, arm, or leg—especially on one side",
  "Sudden slurred speech, confusion, severe dizziness, or loss of balance",
  "Severe allergic reaction (swelling of lips, tongue, or throat; hives with breathing difficulty)",
  "Heavy or uncontrolled bleeding, or coughing/vomiting blood",
  "Loss of consciousness, fainting, or sudden seizures",
  "Severe sudden headache ('worst headache of your life') or head injury with confusion",
  "Thoughts of self-harm, suicide, or hurting someone else",
];

const FIRST_AID_BASICS = [
  {
    title: "1. Call Local Emergency Services First",
    body: "Do not wait for severe symptoms to pass and do not drive yourself if you feel faint, dizzy, short of breath, or have chest pain.",
  },
  {
    title: "2. Ensure Scene Safety",
    body: "Before helping someone else, make sure the surrounding area is safe from traffic, electrical hazards, or fire.",
  },
  {
    title: "3. Share Clear Information",
    body: "Tell the dispatcher your exact location, what happened, the person's responsiveness and breathing status, and any known severe allergies.",
  },
  {
    title: "4. Supportive Positioning & Calm",
    body: "Keep the person comfortable and still. Do not move someone with a suspected neck or back injury unless they are in immediate danger.",
  },
];

function Emergency() {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");

  const content = (
    <div className={isDashboard ? "" : "container"} style={isDashboard ? {} : { padding: "48px 24px" }}>
      <div className="page-header">
        <div>
          <span className="badge badge-danger" style={{ marginBottom: 8 }}>
            Urgent Safety Information
          </span>
          <h1>Emergency Information &amp; Warning Signs</h1>
          <p>
            Know when to stop using informational tools and contact emergency medical
            services immediately.
          </p>
        </div>
      </div>

      <div className="alert alert-danger" style={{ marginBottom: 24 }}>
        <PhoneCall size={22} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong style={{ fontSize: 16 }}>
            If this is a medical emergency, contact your local emergency services or go
            to the nearest emergency department immediately.
          </strong>
          <p style={{ marginTop: 6 }}>
            Common national emergency numbers include <strong>911</strong> (US/Canada),{" "}
            <strong>112</strong> (European Union / India / international GSM standard),{" "}
            <strong>999</strong> (UK), or <strong>000</strong> (Australia). Always dial
            the official emergency number for your country or region. CareAccess AI
            cannot dispatch emergency responders or contact local hospitals.
          </p>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 24, alignItems: "start" }}>
        <div className="card">
          <h2
            style={{
              fontSize: 19,
              marginBottom: 14,
              display: "flex",
              alignItems: "center",
              gap: 8,
              color: "var(--color-danger)",
            }}
          >
            <AlertTriangle size={20} /> Warning Signs Requiring Immediate Care
          </h2>
          <ul style={{ paddingLeft: 20, display: "flex", flexDirection: "column", gap: 10 }}>
            {WARNING_SIGNS.map((sign) => (
              <li key={sign} style={{ fontSize: 14, color: "var(--color-text-secondary)" }}>
                {sign}
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h2
            style={{
              fontSize: 19,
              marginBottom: 14,
              display: "flex",
              alignItems: "center",
              gap: 8,
              color: "var(--color-primary-dark)",
            }}
          >
            <HeartHandshake size={20} /> General Emergency Readiness Principles
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {FIRST_AID_BASICS.map((item) => (
              <div
                key={item.title}
                style={{
                  padding: 12,
                  borderRadius: 10,
                  background: "var(--color-surface-muted)",
                }}
              >
                <h3 style={{ fontSize: 15, marginBottom: 4 }}>{item.title}</h3>
                <p style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <h2
          style={{
            fontSize: 18,
            marginBottom: 10,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <ShieldAlert size={19} color="var(--color-primary)" /> Mental Health &amp; Crisis Support
        </h2>
        <p style={{ fontSize: 14, color: "var(--color-text-secondary)" }}>
          If you or someone you know is in emotional distress or experiencing thoughts
          of self-harm, please call your local emergency number, go to the nearest
          hospital emergency department, or contact your country&apos;s official suicide
          &amp; crisis helpline (for example, dial or text <strong>988</strong> in the
          United States/Canada, or reach out to your local national crisis line).
        </p>
      </div>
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

export default Emergency;
