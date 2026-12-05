// ============================================================================
// ROLE PROFILES — the one file to edit when tailoring the portfolio to a job.
//
// Every role gets its own copy of the whole site:
//   default role  →  https://pethupraveen.github.io/
//   other roles   →  https://pethupraveen.github.io/<slug>/
// Send each job application the link for the role it matches.
//
// RULE: a role may only reword and reorder facts that are on the resume.
// Never add experience, employers, dates, numbers or results here. Shared
// facts (experience, education, contact) live in profile.js and are the same
// for every role.
//
// Adding a role: copy an entry, give it a new key and slug, put its resume PDF
// in public/resume/, run `npm run og` to make its share image, then build.
// ============================================================================

// The role shown at the site root (/). Change this to switch the main site.
export const DEFAULT_ROLE = "mis-analyst";

export const roles = {
  "mis-analyst": {
    // URL folder for this role. The default role is also served at "/".
    slug: "mis-analyst",
    title: "E-commerce MIS Analyst",

    // Small tags under your name on the Home page.
    focusAreas: [
      "Marketplace Operations",
      "Inventory Management",
      "Advanced Excel",
      "Shopify Operations",
    ],

    // Main paragraph on Home and About.
    summary:
      "E-commerce and MIS professional experienced in marketplace operations, product listing, sales reporting, inventory and procurement tracking, pricing coordination, Shopify store updates, and AI-assisted web tool development. Skilled in Advanced Excel, SKU-level sales analysis, product launch tracking, and operational reporting across Amazon, Flipkart, Myntra, and Shopify.",

    // The call-to-action box at the bottom of Home.
    cta: {
      heading: "Looking for an MIS analyst who knows marketplace operations?",
      body: "Open to e-commerce MIS, marketplace operations and inventory analytics roles. The full resume is one click away.",
    },

    // One-line description used by Google and link previews.
    seoDescription:
      "Portfolio of Praveen Kumar Pethumanickam, E-commerce MIS Analyst in Bengaluru. Marketplace operations, inventory management, advanced Excel reporting and Shopify operations across Amazon, Flipkart, Myntra and Shopify.",

    // Order of case studies (ids from projects.js). The first three appear on Home.
    projectOrder: [
      "sales-mis-dashboard",
      "inventory-procurement-tracker",
      "mobile-launch-tracker",
      "compatibility-checker",
      "marketplace-operations",
    ],

    // Order of skill groups (names from profile.js skillGroups).
    skillOrder: [
      "Marketplace Management",
      "Shopify Operations",
      "Product Listing",
      "Inventory & Procurement",
      "MIS Reporting",
      "Advanced Excel",
      "Pricing Management",
      "Advertising Campaign Reporting",
      "AI-assisted Web Tool Development",
    ],

    // Resume PDF for this role, inside public/resume/.
    resumeFile: "Praveen-Kumar-Pethumanickam-Resume.pdf",
  },

  "ecommerce-specialist": {
    slug: "ecommerce-specialist",
    title: "E-commerce Specialist",
    focusAreas: [
      "Marketplace Listings & Catalog",
      "Marketplace Ads (PLA)",
      "Pricing Management",
      "Shopify Operations",
    ],
    // DRAFT — reworded from resume facts only. Review before sharing this link.
    summary:
      "E-commerce professional managing product listings, catalog updates, pricing and campaigns across Amazon, Flipkart, Myntra and Shopify. Experienced in Product Listing Ads on Myntra and Amazon, Flipkart Ads campaigns, competitor price monitoring, Shopify theme and gift-box bundle setup, and new product launch coordination, backed by SKU-level sales and inventory reporting in Advanced Excel.",
    cta: {
      heading: "Looking for an e-commerce specialist who runs marketplaces day to day?",
      body: "Open to e-commerce specialist, marketplace management and online store operations roles. The full resume is one click away.",
    },
    seoDescription:
      "Portfolio of Praveen Kumar Pethumanickam, E-commerce Specialist in Bengaluru. Product listings, catalog management, marketplace ads, pricing and Shopify operations across Amazon, Flipkart, Myntra and Shopify.",
    projectOrder: [
      "marketplace-operations",
      "mobile-launch-tracker",
      "compatibility-checker",
      "sales-mis-dashboard",
      "inventory-procurement-tracker",
    ],
    skillOrder: [
      "Marketplace Management",
      "Product Listing",
      "Advertising Campaign Reporting",
      "Pricing Management",
      "Shopify Operations",
      "Inventory & Procurement",
      "MIS Reporting",
      "Advanced Excel",
      "AI-assisted Web Tool Development",
    ],
    resumeFile: "Praveen-Kumar-Pethumanickam-Ecommerce-Specialist.pdf",
  },
};
