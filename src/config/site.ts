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
  paymentMethods: [
    { label: "Visa", logo: "/brand/payments/visa.svg" },
    { label: "Mastercard", logo: "/brand/payments/mastercard.svg" },
    { label: "Discover", logo: "/brand/payments/discover.svg" },
    { label: "American Express", logo: "/brand/payments/american-express.svg" },
    { label: "PayPal", logo: "/brand/payments/paypal.svg" },
  ],
  hero: {
    headline: "See the country together.",
    subheadline:
      "Motor coaches, sleeper coaches, and vans for schools, teams, churches, companies, weddings, and tours, in all 50 states.",
  },
  stats: {
    visible: false,
    passengersTransported: "250K+",
    tripsCompleted: "10K+",
    milesTraveled: "7.5M+",
  },
} as const;

export type SiteConfig = typeof siteConfig;
