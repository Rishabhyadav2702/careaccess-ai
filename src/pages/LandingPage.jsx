import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  AlertTriangle,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Lock,
  MessageSquareHeart,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserCheck,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AccessibilitySection from "../components/AccessibilitySection";
import NearbyFacilities from "../components/NearbyFacilities";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

const PLATFORM_FEATURES = [
  {
    icon: MessageSquareHeart,
    title: "AI Health Assistant",
    description:
      "Ask everyday health questions in plain language with safety guardrails, suggested prompts, and transparent Demo or Live AI mode.",
    accent: "teal",
  },
  {
    icon: Stethoscope,
    title: "Symptom Information Tool",
    description:
      "Log symptoms, duration, and severity to review general educational context, red-flag awareness, and doctor-visit questions.",
    accent: "blue",
  },
  {
    icon: ClipboardList,
    title: "Personal Health History",
    description:
      "Securely organize allergies, existing conditions, medications, and visit notes in one private personal workspace.",
    accent: "teal",
  },
  {
    icon: BookOpen,
    title: "Credible Health Library",
    description:
      "Browse searchable articles covering preventive care, hydration, sleep hygiene, mental wellbeing, and clinic accessibility.",
    accent: "blue",
  },
  {
    icon: AlertTriangle,
    title: "Emergency Warning Guide",
    description:
      "Quick access to urgent red-flag symptoms and practical guidance on contacting local emergency services without delay.",
    accent: "teal",
  },
  {
    icon: Activity,
    title: "Accessibility-First Navigation",
    description:
      "Preview facility accessibility readiness—wheelchair entrances, ramps, lifts, and sensory support—before you travel.",
    accent: "blue",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Create Your Private Account",
    description:
      "Sign up with strong password hashing and secure cookie-based sessions. Optionally note your accessibility preferences.",
  },
  {
    step: "02",
    title: "Explore Symptoms or Ask Questions",
    description:
      "Use the Symptom Information tool or AI Health Assistant to organize what you are experiencing in clear language.",
  },
  {
    step: "03",
    title: "Keep Health Notes Ready",
    description:
      "Save medications, allergies, and symptom assessments so you arrive prepared for appointments with real clinicians.",
  },
  {
    step: "04",
    title: "Take Informed Next Steps",
    description:
      "Know when routine monitoring, a doctor visit, or immediate emergency care is appropriate.",
  },
];

const FAQS = [
  {
    q: "Is CareAccess AI a doctor or medical diagnostic tool?",
    a: "No. CareAccess AI provides general educational health information and personal organization tools. It does not diagnose medical conditions, prescribe medications, or replace licensed healthcare professionals.",
  },
  {
    q: "What happens if I enter urgent or dangerous symptoms?",
    a: "Both the AI Health Assistant and Symptom Information tool check for common emergency warning signs (such as chest pain or trouble breathing) and immediately advise contacting local emergency services or visiting the nearest emergency department.",
  },
  {
    q: "Does the AI Health Assistant require an external API key?",
    a: "If a Gemini or OpenAI API key is configured on the backend server, the assistant uses that live model. If no key is configured, it runs transparently in Demo Educational Mode and clearly labels responses as demo guidance.",
  },
  {
    q: "How is my account and health history protected?",
    a: "Passwords are hashed with bcryptjs, sessions use HttpOnly cookies with CSRF verification, and every API query scopes records strictly to the authenticated user. Please note this platform is for educational and personal organization purposes and does not claim HIPAA or GDPR certification.",
  },
];

function LandingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [openFaq, setOpenFaq] = useState(0);
  const { isAuthenticated } = useAuth();

  const scrollToFacilities = () => {
    document.getElementById("facilities")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleFilterSelect = (filterId) => {
    setActiveFilter(filterId);
    scrollToFacilities();
  };

  return (
    <div>
      <Navbar />

      <Hero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        onSearchSubmit={scrollToFacilities}
      />

      {/* Platform Features */}
      <section className="section section-alt" id="features">
        <div className="container">
          <div className="section-header">
            <p className="section-label">Platform Capabilities</p>
            <h2>Thoughtful Tools Built for Everyday Health Clarity</h2>
            <p>
              Everything you need to understand general health topics, prepare for
              clinical visits, and keep your health notes organized.
            </p>
          </div>

          <div className="grid-3">
            {PLATFORM_FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div className="card card-hover" key={feature.title}>
                  <div
                    className={`icon-box ${
                      feature.accent === "blue" ? "icon-box-blue" : ""
                    }`}
                  >
                    <Icon size={22} />
                  </div>
                  <h3 style={{ fontSize: 18, marginBottom: 8 }}>{feature.title}</h3>
                  <p style={{ fontSize: 14, color: "var(--color-text-muted)" }}>
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section" id="how-it-works">
        <div className="container">
          <div className="section-header">
            <p className="section-label">How It Works</p>
            <h2>Simple, Calm Guidance in Four Steps</h2>
            <p>
              Designed to be intuitive for everyone—whether you are preparing for a
              checkup or checking general health information.
            </p>
          </div>

          <div className="grid-4">
            {HOW_IT_WORKS.map((item) => (
              <div className="card" key={item.step}>
                <span
                  style={{
                    display: "inline-block",
                    fontSize: 12,
                    fontWeight: 700,
                    color: "var(--color-primary-dark)",
                    background: "var(--color-primary-soft)",
                    padding: "4px 10px",
                    borderRadius: 999,
                    marginBottom: 14,
                  }}
                >
                  Step {item.step}
                </span>
                <h3 style={{ fontSize: 17, marginBottom: 8 }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: "var(--color-text-muted)" }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Assistance Introduction */}
      <section className="section section-alt">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center" }}>
            <div>
              <p className="section-label">Responsible AI Assistance</p>
              <h2 style={{ fontSize: "clamp(26px, 3vw, 34px)", marginBottom: 14 }}>
                Clear Health Education Without False Claims
              </h2>
              <p style={{ color: "var(--color-text-secondary)", marginBottom: 18 }}>
                CareAccess AI helps translate complex health concepts into calm,
                actionable questions for your doctor. It never pretends to diagnose
                conditions or prescribe medication.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14 }}>
                  <ShieldCheck size={18} color="var(--color-primary)" />
                  <span>Automatic emergency red-flag awareness and urgent care prompts</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14 }}>
                  <Sparkles size={18} color="var(--color-primary)" />
                  <span>Transparent Demo Educational Mode when no LLM API key is set</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14 }}>
                  <UserCheck size={18} color="var(--color-primary)" />
                  <span>Saved conversation & assessment history under your control</span>
                </div>
              </div>
              <Link
                to={isAuthenticated ? "/dashboard/assistant" : "/signup"}
                className="btn btn-primary"
              >
                {isAuthenticated ? "Open AI Assistant" : "Try CareAccess AI"}
              </Link>
            </div>

            <div className="card" style={{ background: "var(--color-primary-soft)", borderColor: "var(--color-primary-border)" }}>
              <span className="badge badge-teal" style={{ marginBottom: 12 }}>
                Example Conversation Preview
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div
                  style={{
                    alignSelf: "flex-end",
                    background: "var(--color-primary)",
                    color: "#fff",
                    padding: "10px 14px",
                    borderRadius: 12,
                    fontSize: 14,
                    maxWidth: "85%",
                  }}
                >
                  What should I ask my doctor about recurring afternoon headaches?
                </div>
                <div
                  style={{
                    background: "#ffffff",
                    border: "1px solid var(--color-border)",
                    padding: "12px 14px",
                    borderRadius: 12,
                    fontSize: 14,
                    color: "var(--color-text-secondary)",
                  }}
                >
                  Consider sharing timing, hydration, screen time, and sleep patterns,
                  and ask what triggers to rule out and which warning signs warrant
                  earlier follow-up.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AccessibilitySection
        activeFilter={activeFilter}
        onSelectFilter={handleFilterSelect}
      />

      <NearbyFacilities
        searchQuery={searchQuery}
        activeFilter={activeFilter}
        onResetFilters={() => {
          setSearchQuery("");
          setActiveFilter("all");
        }}
      />

      {/* Privacy & Security */}
      <section className="section section-alt" id="privacy">
        <div className="container">
          <div className="section-header">
            <p className="section-label">Privacy & Security</p>
            <h2>Built With Sensible Data Protection Practices</h2>
            <p>
              Your personal health notes belong to you. We apply standard web security
              controls while staying transparent about platform scope.
            </p>
          </div>

          <div className="grid-3">
            <div className="card">
              <div className="icon-box">
                <Lock size={22} />
              </div>
              <h3 style={{ fontSize: 17, marginBottom: 8 }}>Hashed Passwords & HttpOnly Sessions</h3>
              <p style={{ fontSize: 14, color: "var(--color-text-muted)" }}>
                Account passwords are salted and hashed with bcryptjs, and session
                tokens stay in HttpOnly cookies rather than browser localStorage.
              </p>
            </div>

            <div className="card">
              <div className="icon-box icon-box-blue">
                <ShieldCheck size={22} />
              </div>
              <h3 style={{ fontSize: 17, marginBottom: 8 }}>Strict User Ownership</h3>
              <p style={{ fontSize: 14, color: "var(--color-text-muted)" }}>
                Every health record, symptom assessment, and chat message is verified
                against your authenticated user ID on the server.
              </p>
            </div>

            <div className="card">
              <div className="icon-box">
                <AlertTriangle size={22} />
              </div>
              <h3 style={{ fontSize: 17, marginBottom: 8 }}>Honest Scope & Limitations</h3>
              <p style={{ fontSize: 14, color: "var(--color-text-muted)" }}>
                CareAccess AI is an educational tool and personal tracker—not a
                HIPAA-certified electronic health record or clinical system.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq">
        <div className="container">
          <div className="section-header">
            <p className="section-label">Questions & Answers</p>
            <h2>Frequently Asked Questions</h2>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className="faq-item" key={item.q}>
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && <div className="faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default LandingPage;
