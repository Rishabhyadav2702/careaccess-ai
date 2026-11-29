function AccessibilitySection() {
  const accessibilityNeeds = [
    {
      icon: "♿",
      title: "Wheelchair Access",
      description: "Accessible entrances, ramps and pathways",
    },
    {
      icon: "🦽",
      title: "Mobility Support",
      description: "Facilities suitable for mobility needs",
    },
    {
      icon: "👁",
      title: "Vision Support",
      description: "Supportive facilities for visual accessibility",
    },
    {
      icon: "👂",
      title: "Hearing Support",
      description: "Facilities with hearing accessibility options",
    },
  ];

  return (
    <section className="accessibility-section">
      <div className="accessibility-container">

        <div className="section-heading">
          <p className="section-label">Accessibility First</p>

          <h2>Find Care That Works for You</h2>

          <p>
            Choose an accessibility need to find healthcare
            facilities that better match your requirements.
          </p>
        </div>

        <div className="accessibility-grid">
          {accessibilityNeeds.map((need) => (
            <div className="accessibility-card" key={need.title}>
              <div className="accessibility-icon">
                {need.icon}
              </div>

              <h3>{need.title}</h3>

              <p>{need.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default AccessibilitySection;