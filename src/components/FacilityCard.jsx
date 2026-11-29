
function FacilityCard({ facility }) {
  const { accessibility } = facility;

  return (
    <article className="facility-card">
      <div className="facility-card-top">
        <div>
          <span className="facility-category">
            Healthcare Facility
          </span>

          <h3>{facility.name}</h3>
        </div>

        <span className="facility-rating">
          ★ {facility.rating}
        </span>
      </div>

      <p className="facility-distance">
        📍 {facility.distance} away
      </p>

      <div className="facility-services">
        {facility.services.map((service) => (
          <span className="service-tag" key={service}>
            {service}
          </span>
        ))}
      </div>

      <div className="facility-accessibility">
        <p>
          {accessibility.wheelchairEntrance ? "✓" : "✕"}
          {" "}Wheelchair entrance
        </p>

        <p>
          {accessibility.ramp ? "✓" : "✕"} Ramp
        </p>

        <p>
          {accessibility.lift ? "✓" : "✕"} Lift
        </p>

        <p>
          {accessibility.accessibleToilet ? "✓" : "✕"}
          {" "}Accessible toilet
        </p>
      </div>

      <div className="facility-verification">
        <span>
          {facility.verified ? "✓ Verified" : "⚠ Unverified"}
        </span>

        <span>{facility.lastVerified}</span>
      </div>

      <div className="facility-actions">
        <button className="details-button">
          View Details
        </button>

        <button className="directions-button">
          Get Directions
        </button>
      </div>
    </article>
  );
}

export default FacilityCard;
