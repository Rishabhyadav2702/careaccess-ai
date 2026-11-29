
import facilities from "../data/facilities";
import FacilityCard from "./FacilityCard";

function NearbyFacilities() {
  return (
    <section className="nearby-section">
      <div className="nearby-container">

        <div className="nearby-heading">
          <div>
            <p className="section-label">
              Healthcare Around You
            </p>

            <h2>Nearby Facilities</h2>

            <p>
              Explore healthcare options and their
              accessibility information.
            </p>
          </div>

          <span className="demo-label">
            Sample facilities
          </span>
        </div>

        <div className="facility-grid">
          {facilities.map((facility) => (
            <FacilityCard
              key={facility.id}
              facility={facility}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default NearbyFacilities;
