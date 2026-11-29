import { Accessibility, Ear, Eye, MoveRight } from "lucide-react";

function AccessibilitySection({ activeFilter, onSelectFilter }) {
  const accessibilityNeeds = [
    {
      id: "wheelchair",
      icon: Accessibility,
      title: "Wheelchair Access",
      description: "Step-free entrances, doorways, and accessible restroom pathways.",
    },
    {
      id: "ramp",
      icon: MoveRight,
      title: "Mobility & Ramp Support",
      description: "Gradual ramps, elevators, and seating near reception areas.",
    },
    {
      id: "eye",
      icon: Eye,
      title: "Vision Support",
      description: "Clear signage, contrast guidance, and accessible eye care services.",
    },
    {
      id: "all",
      icon: Ear,
      title: "Hearing & Communication",
      description: "Facilities offering supportive communication and intake options.",
    },
  ];

  return (
    <section className="section section-alt" id="accessibility">
      <div className="container">
        <div className="section-header">
          <p className="section-label">Accessibility First</p>
          <h2>Care Navigation Designed Around Real Needs</h2>
          <p>
            Select an accessibility focus to filter the sample facilities below and
            preview how CareAccess AI highlights physical and sensory readiness.
          </p>
        </div>

        <div className="grid-4">
          {accessibilityNeeds.map((need) => {
            const Icon = need.icon;
            const isActive = activeFilter === need.id && need.id !== "all";
            return (
              <button
                type="button"
                key={need.title}
                onClick={() => onSelectFilter?.(need.id)}
                className="card card-hover"
                style={{
                  textAlign: "left",
                  cursor: "pointer",
                  borderColor: isActive ? "var(--color-primary)" : undefined,
                  backgroundColor: isActive ? "var(--color-primary-soft)" : undefined,
                }}
              >
                <div className="icon-box">
                  <Icon size={22} />
                </div>
                <h3 style={{ fontSize: 17, marginBottom: 8, color: "var(--color-text)" }}>
                  {need.title}
                </h3>
                <p style={{ fontSize: 14, color: "var(--color-text-muted)" }}>
                  {need.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AccessibilitySection;
