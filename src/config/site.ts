/**
 * DUMMY DATA — every value marked `dummy` below must be replaced with the real
 * business details before deploying to production. See "Hardcoded data" in
 * CLAUDE.md for the full pre-deploy checklist.
 */
export const siteConfig = {
  name: "Credence Charter Bus",
  legalName: "Credence Charter Bus LLC",
  stateRegistrationNumber: "L26000318019",
  tagline: "Charter Bus & Coach Rentals Nationwide",
  url: "https://www.credencecharterbus.com", // dummy
  phone: {
    display: "(772) 202-3921",
    tel: "+17722023921",
  },
  operationsPhone: {
    display: "(772) 255-0716",
    tel: "+17722550716",
  },
  email: "info@credencecharterbus.com", // dummy
  address: {
    street: "7901 4th St N, Ste 31686",
    city: "St. Petersburg",
    state: "FL",
    zip: "33702",
  },
  hero: {
    mediaType: "image" as "image" | "video",
    mediaSrc: "",
    slideshowImages: [
      "/fleet/charter-bus-exterior.webp",
      "/hero/blue-ridge-parkway.webp",
      "/hero/big-sur-bixby-bridge.webp",
      "/hero/mountain-pass.webp",
      "/hero/pacific-coast-curve.webp",
    ],
    fallbackHeadline: "Reliable Charter\u00A0Bus Services, Coast to Coast",
    fallbackSubheadline:
      "Charter buses, mini buses, and sprinter vans for groups of every size — with clear pricing and a team you can reach.",
  },
  stats: {
    passengersTransported: "250K+",
    tripsCompleted: "10K+",
    milesTraveled: "7.5M+",
  },
} as const;

export type SiteConfig = typeof siteConfig;
