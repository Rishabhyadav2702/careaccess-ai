function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <p className="hero-label">
          Healthcare Accessibility Intelligence
        </p>

        <h1>
          Healthcare <span>Within Reach</span>
        </h1>

        <p className="hero-description">
          Find healthcare facilities based on your healthcare
          needs and accessibility requirements — before you travel.
        </p>

        <div className="hero-search">

          <span className="search-icon">🔍</span>

          <input
            type="text"
            placeholder="Mere paas wheelchair hai aur mujhe eye checkup karwana hai..."
          />

          <button>Search</button>

        </div>

        <button className="location-button">
          📍 Location
        </button>

      </div>

    </section>
  );
}

export default Hero;