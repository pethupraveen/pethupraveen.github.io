// Per-route metadata. Used by the client for document.title on navigation and
// by scripts/prerender.mjs to write real <title>, description and canonical
// tags into each pre-rendered HTML file.

import { roles, DEFAULT_ROLE } from "./roles.js";

export const SITE_URL = "https://pethupraveen.github.io";

const NAME = "Praveen Kumar Pethumanickam";

// One entry per page. Home takes its title and description from the role.
const PAGES = [
  {
    page: "",
    title: (role) => `${NAME} — ${role.title}`,
    description: (role) => role.seoDescription,
  },
  {
    page: "about",
    title: () => `About — ${NAME}`,
    description: () =>
      "Career journey and professional experience of Praveen Kumar Pethumanickam across Jamsticks India, Sony Pictures, Star India and Guild Digital Network, with core competencies and education.",
  },
  {
    page: "skills",
    title: () => `Skills — ${NAME}`,
    description: () =>
      "Marketplace management, Shopify operations, product listing, inventory and procurement, MIS reporting, advanced Excel, pricing management, advertising campaign reporting and AI-assisted web tool development.",
  },
  {
    page: "projects",
    title: () => `Projects — ${NAME}`,
    description: () =>
      "Five e-commerce MIS case studies: sales dashboard, inventory and procurement tracker, mobile model launch tracker, product compatibility checker and marketplace operations.",
  },
  {
    page: "reporting",
    title: () => `Excel & Reporting — ${NAME}`,
    description: () =>
      "Six interactive dashboards covering sales MIS, inventory, SKU performance, pricing, product launches and product compatibility. All figures are clearly labelled sample data.",
  },
  {
    page: "contact",
    title: () => `Contact — ${NAME}`,
    description: () =>
      "Get in touch with Praveen Kumar Pethumanickam — email, LinkedIn, GitHub and resume download.",
  },
];

// Every role × every page becomes a route with its own pre-rendered file.
// The default role is served at the root AND at its own slug, so a link sent
// with an application keeps working after DEFAULT_ROLE changes. Only the root
// copy is indexed by search engines; slug copies are noindex to avoid
// duplicate-content penalties, and they are what you send to recruiters.
function buildRoutes() {
  const out = [];
  const bases = [["", DEFAULT_ROLE]];
  for (const id of Object.keys(roles)) bases.push([`/${roles[id].slug}`, id]);

  for (const [base, roleId] of bases) {
    const role = roles[roleId];
    for (const pg of PAGES) {
      const path = pg.page ? `${base}/${pg.page}` : base || "/";
      const folder = [base.slice(1), pg.page].filter(Boolean).join("/");
      out.push({
        path,
        file: folder ? `${folder}/index.html` : "index.html",
        title: pg.title(role),
        description: pg.description(role),
        roleId,
        indexable: base === "",
        priority: pg.page === "" ? "1.0" : "0.8",
      });
    }
  }
  return out;
}

export const routes = buildRoutes();

export const titleByPath = Object.fromEntries(
  routes.map((r) => [r.path, r.title])
);

// Look up a title for a live pathname. GitHub Pages serves folders with a
// trailing slash (/about/), so normalise before the lookup.
export function titleFor(pathname) {
  const key = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return titleByPath[key] ?? DEFAULT_TITLE;
}

export const DEFAULT_TITLE = routes[0].title;
