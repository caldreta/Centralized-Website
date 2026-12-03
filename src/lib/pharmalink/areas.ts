/**
 * The three pilot areas, used when a visitor doesn't share their exact location.
 * The coordinates are the approximate town centres, so distances measured from
 * them are labelled "from <area>" and never shown as the visitor's own position.
 */
export const AREAS = [
  { name: "Trece Martires", latitude: 14.2805, longitude: 120.867 },
  { name: "Tanza", latitude: 14.3943, longitude: 120.8508 },
  { name: "General Trias", latitude: 14.3869, longitude: 120.8808 },
] as const;

export type Area = (typeof AREAS)[number];
