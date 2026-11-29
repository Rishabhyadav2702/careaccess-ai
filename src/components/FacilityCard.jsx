import { Check, MapPin, ShieldAlert, ShieldCheck, Star, X } from "lucide-react";

function FacilityCard({ facility, onViewDetails }) {
  const { accessibility } = facility;

  const features = [
    { label: "Wheelchair entrance", enabled: accessibility.wheelchairEntrance },
    { label: "Ramp", enabled: accessibility.ramp },
    { label: "Lift / Elevator", enabled: accessibility.lift },
    { label: "Accessible toilet", enabled: accessibility.accessibleToilet },
  ];

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    facility.name
  )}`;

  return (
    <article className="card card-hover facility-card">
      <div>
        <div className="facility-card-top">
          <div>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                color: "var(--color-primary-dark)",
              }}
            >
              {facility.category}
            </span>
            <h3 style={{ fontSize: 18, marginTop: 4, color: "var(--color-text)" }}>
              {facility.name}
            </h3>
          </div>

          <span className="badge badge-warning">
            <Star size={12} fill="currentColor" /> {facility.rating}
          </span>
        </div>

        <p
          style={{
            marginTop: 10,
            fontSize: 13,
            color: "var(--color-text-muted)",
            display: "flex",
            alignItems: "center",
            gap: 5,
          }}
        >
          <MapPin size={14} /> {facility.distance} away · {facility.address}
        </p>

        <div className="facility-services" style={{ marginTop: 14 }}>
          {facility.services.map((service) => (
            <span className="badge badge-teal" key={service}>
              {service}
            </span>
          ))}
        </div>
      </div>

      <div>
        <div className="facility-accessibility">
          {features.map((item) => (
            <div className="facility-accessibility-item" key={item.label}>
              {item.enabled ? (
                <Check size={15} color="var(--color-success)" />
              ) : (
                <X size={15} color="var(--color-text-muted)" />
              )}
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 8,
            margin: "14px 0",
            fontSize: 12,
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              color: facility.verified ? "var(--color-success)" : "var(--color-warning)",
              fontWeight: 600,
            }}
          >
            {facility.verified ? <ShieldCheck size={14} /> : <ShieldAlert size={14} />}
            {facility.verified ? "Sample Verified" : "Unverified Sample"}
          </span>
          <span style={{ color: "var(--color-text-muted)" }}>{facility.lastVerified}</span>
        </div>

        <div className="facility-actions">
          <button
            type="button"
            className="btn btn-outline-primary btn-sm"
            onClick={() => onViewDetails?.(facility)}
          >
            View Details
          </button>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            Map Search
          </a>
        </div>
      </div>
    </article>
  );
}

export default FacilityCard;
