
const facilities = [
  {
    id: 1,
    name: "City Care Hospital",
    rating: 4.3,
    distance: "2.1 km",
    services: ["Eye Care", "General Medicine"],
    accessibility: {
      wheelchairEntrance: true,
      ramp: true,
      lift: false,
      accessibleToilet: true,
    },
    verified: true,
    lastVerified: "2 days ago",
  },
  {
    id: 2,
    name: "Sunrise Health Centre",
    rating: 4.1,
    distance: "3.4 km",
    services: ["General Medicine", "Eye Care"],
    accessibility: {
      wheelchairEntrance: true,
      ramp: false,
      lift: true,
      accessibleToilet: true,
    },
    verified: true,
    lastVerified: "5 days ago",
  },
  {
    id: 3,
    name: "Community Medical Clinic",
    rating: 3.9,
    distance: "4.2 km",
    services: ["General Medicine"],
    accessibility: {
      wheelchairEntrance: false,
      ramp: true,
      lift: false,
      accessibleToilet: false,
    },
    verified: false,
    lastVerified: "Not verified",
  },
];

export default facilities;
