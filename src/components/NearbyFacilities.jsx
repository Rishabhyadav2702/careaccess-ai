import { useState } from "react";
import { Check, Clock, MapPin, X } from "lucide-react";
import facilities from "../data/facilities";
import FacilityCard from "./FacilityCard";

function NearbyFacilities({ searchQuery = "", activeFilter = "all", onResetFilters }) {
  const [selectedFacility, setSelectedFacility] = useState(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredFacilities = facilities.filter((facility) => {
    const matchesFilter =
      activeFilter === "all" ||
      (activeFilter === "wheelchair" && facility.accessibility.wheelchairEntrance) ||
      (activeFilter === "ramp" && facility.accessibility.ramp) ||
      (activeFilter === "lift" && facility.accessibility.lift) ||
      (activeFilter === "eye" &&
        facility.services.some((service) => service.toLowerCase().includes("eye")));

    if (!matchesFilter) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      facility.name,
      facility.category,
      facility.address,
      ...facility.services,
      facility.accessibility.wheelchairEntrance ? "wheelchair" : "",
      facility.accessibility.ramp ? "ramp" : "",
      facility.accessibility.lift ? "lift elevator" : "",
      facility.accessibility.accessibleToilet ? "toilet restroom" : "",
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  return (
    <section className="section" id="facilities">
      <div className="container">
        <div className="nearby-heading">
          <div>
            <p className="section-label">Healthcare Around You</p>
            <h2 style={{ fontSize: "clamp(26px, 3vw, 32px)", marginBottom: 8 }}>
              Accessible Facility Directory Preview
            </h2>
            <p style={{ color: "var(--color-text-muted)", maxWidth: 600 }}>
              Preview how CareAccess AI surfaces physical accessibility readiness before
              you leave home.
            </p>
          </div>
          <span className="badge badge-neutral">Sample demo directory (not live GPS)</span>
        </div>

        {filteredFacilities.length === 0 ? (
          <div className="empty-state">
            <h3>No sample facilities match your filter</h3>
            <p>
              Try clearing your search or selecting a different accessibility filter to
              view available sample clinics.
            </p>
            <button type="button" className="btn btn-secondary" onClick={onResetFilters}>
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid-3">
            {filteredFacilities.map((facility) => (
              <FacilityCard
                key={facility.id}
                facility={facility}
                onViewDetails={setSelectedFacility}
              />
            ))}
          </div>
        )}
      </div>

      {selectedFacility && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="facility-modal-title"
          onClick={() => setSelectedFacility(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 12,
                marginBottom: 16,
              }}
            >
              <div>
                <span className="badge badge-teal">{selectedFacility.category}</span>
                <h3 id="facility-modal-title" style={{ fontSize: 22, marginTop: 8 }}>
                  {selectedFacility.name}
                </h3>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setSelectedFacility(null)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 18 }}>
              <p style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14 }}>
                <MapPin size={16} color="var(--color-primary)" />
                {selectedFacility.address} ({selectedFacility.distance} sample distance)
              </p>
              <p style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14 }}>
                <Clock size={16} color="var(--color-primary)" />
                {selectedFacility.hours}
              </p>
            </div>

            <h4 style={{ fontSize: 14, marginBottom: 10 }}>Accessibility Checklist</h4>
            <div className="grid-2" style={{ gap: 10, marginBottom: 20 }}>
              {[
                ["Wheelchair Entrance", selectedFacility.accessibility.wheelchairEntrance],
                ["Ramp Access", selectedFacility.accessibility.ramp],
                ["Lift / Elevator", selectedFacility.accessibility.lift],
                ["Accessible Restroom", selectedFacility.accessibility.accessibleToilet],
                ["Vision Support", selectedFacility.accessibility.visionSupport],
                ["Hearing Support", selectedFacility.accessibility.hearingSupport],
              ].map(([label, available]) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "8px 10px",
                    borderRadius: 8,
                    background: "var(--color-surface-muted)",
                    fontSize: 13,
                  }}
                >
                  {available ? (
                    <Check size={15} color="var(--color-success)" />
                  ) : (
                    <X size={15} color="var(--color-text-muted)" />
                  )}
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <div className="alert alert-info" style={{ marginBottom: 18 }}>
              <span>
                This listing is a sample demonstration entry. Always call a real clinic
                directly to verify current hours and accessibility accommodations.
              </span>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setSelectedFacility(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default NearbyFacilities;
