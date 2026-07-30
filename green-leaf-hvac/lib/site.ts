/**
 * SITE CONFIG — single source of truth.
 *
 * Edit this one file to rebrand or re-target the page. Phone, NAP,
 * offer, and service areas here feed the visible UI *and* the
 * LocalBusiness schema, keeping NAP consistent for local SEO.
 */

export const site = {
  name: "Green Leaf HVAC",
  legalName: "Green Leaf HVAC LLC",
  tagline: "Seattle's Trusted HVAC Cleaning Experts",

  // ── Contact (replace with your tracking number for Google Ads) ──
  phone: "(206) 555-0148",
  phoneHref: "tel:+12065550148",
  email: "service@greenleafhvac.com",

  // ── NAP ──
  address: {
    street: "4700 Aurora Ave N, Suite 210",
    city: "Seattle",
    state: "WA",
    zip: "98103",
  },

  // ── Production URL (used for canonical, OG, sitemap, schema) ──
  url: "https://www.greenleafhvac.com",

  hours: "Open 7 Days · 7 AM – 9 PM · 24/7 Emergency Line",
  license: "WA Lic# GREENLH771KA",

  // ── Trust numbers (keep honest — these render in schema) ──
  rating: 4.9,
  reviewCount: 517,
  yearsInBusiness: 14,
  jobsCompleted: 12400,
  avgResponse: "Under 2 hours",

  // ── THE OFFER — the page's single promotional message ──
  offer: {
    price: "$199",
    priceNumber: 199,
    name: "Complete Home HVAC Cleaning Special",
    shortName: "$199 Special",
    includes: [
      { service: "Furnace Cleaning", solo: "$149" },
      { service: "Air Duct Cleaning", solo: "$179" },
      { service: "Dryer Vent Cleaning", solo: "$89" },
    ],
    separateValue: "$417",
    duration: "One visit · about 90 minutes",
  },

  serviceAreas: [
    "Seattle",
    "Ballard",
    "West Seattle",
    "Shoreline",
    "Bellevue",
    "Renton",
    "Burien",
    "Bremerton",
    "Silverdale",
    "Port Orchard",
    "Bainbridge Island",
    "Tacoma",
  ],

  geo: { lat: 47.6615, lng: -122.3474 },
} as const;

export type Site = typeof site;
