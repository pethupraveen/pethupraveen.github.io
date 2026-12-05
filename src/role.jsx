// Role engine: turns an entry in data/roles.js into everything a page needs,
// and lets any component ask "which role am I rendering for?".
import { createContext, useContext } from "react";
import { roles, DEFAULT_ROLE } from "./data/roles.js";
import { projects } from "./data/projects.js";
import { skillGroups } from "./data/profile.js";

// Page folders every role gets. A role slug must not reuse one of these.
export const PAGE_SLUGS = ["about", "skills", "projects", "reporting", "contact"];

// Resume files that actually exist in public/resume/, injected by vite.config.
// If a role's PDF is missing, the default role's PDF is served instead (and
// the build prints a warning), so a download link never 404s.
/* global __RESUME_FILES__ */
const RESUME_FILES =
  typeof __RESUME_FILES__ !== "undefined" ? __RESUME_FILES__ : null;

export const roleIds = Object.keys(roles);

// URL prefix for a role inside the site: "" for the root copy, "/<slug>" otherwise.
export function slugBase(roleId) {
  return `/${roles[roleId].slug}`;
}

// Listed items first, in the role's order, then anything the role didn't list,
// so adding a new project or skill group never makes it disappear.
function ordered(items, order, key) {
  const rank = new Map(order.map((k, i) => [k, i]));
  return [...items].sort(
    (a, b) => (rank.get(a[key]) ?? Infinity) - (rank.get(b[key]) ?? Infinity)
  );
}

function resumeFor(role) {
  const fallback = roles[DEFAULT_ROLE].resumeFile;
  const file =
    !RESUME_FILES || RESUME_FILES.includes(role.resumeFile)
      ? role.resumeFile
      : fallback;
  return { path: `/resume/${file}`, fileName: file };
}

export function resolveRole(roleId, base) {
  const role = roles[roleId];
  return {
    id: roleId,
    ...role,
    base,
    resume: resumeFor(role),
    projects: ordered(projects, role.projectOrder ?? [], "id"),
    skillGroups: ordered(skillGroups, role.skillOrder ?? [], "name"),
  };
}

// Prefix a site path ("/projects", "/projects#id", "/") with the role base.
export function withBase(base, path) {
  if (!base) return path;
  // No trailing slash on the role root: NavLink's exact match ("end") treats
  // "/slug/" as a different path from the "/slug" it is compared against.
  return path === "/" ? base : `${base}${path}`;
}

const RoleContext = createContext(resolveRole(DEFAULT_ROLE, ""));

export function RoleProvider({ roleId, base, children }) {
  return (
    <RoleContext.Provider value={resolveRole(roleId, base)}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  return useContext(RoleContext);
}

// Returns p("/projects") → "/ecommerce-specialist/projects" inside that role.
export function useRolePath() {
  const { base } = useRole();
  return (path) => withBase(base, path);
}

// Build-time sanity checks. Returns a list of problems (empty when all good).
export function validateRoles({ resumeFiles, ogFiles } = {}) {
  const errors = [];
  const warnings = [];
  const projectIds = new Set(projects.map((p) => p.id));
  const skillNames = new Set(skillGroups.map((g) => g.name));
  const slugs = new Set();

  if (!roles[DEFAULT_ROLE]) errors.push(`DEFAULT_ROLE "${DEFAULT_ROLE}" is not in roles`);

  for (const [id, r] of Object.entries(roles)) {
    const where = `roles.${id}`;
    for (const field of ["slug", "title", "summary", "seoDescription", "resumeFile"]) {
      if (!r[field]) errors.push(`${where}: missing "${field}"`);
    }
    if (!r.cta?.heading || !r.cta?.body) errors.push(`${where}: missing cta.heading or cta.body`);
    if (!Array.isArray(r.focusAreas) || !r.focusAreas.length)
      errors.push(`${where}: focusAreas must list at least one item`);
    if (r.slug && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.slug))
      errors.push(`${where}: slug "${r.slug}" must be lowercase words joined by hyphens`);
    if (PAGE_SLUGS.includes(r.slug))
      errors.push(`${where}: slug "${r.slug}" clashes with a page name`);
    if (slugs.has(r.slug)) errors.push(`${where}: slug "${r.slug}" is used twice`);
    slugs.add(r.slug);
    for (const pid of r.projectOrder ?? [])
      if (!projectIds.has(pid)) errors.push(`${where}: projectOrder has unknown project "${pid}"`);
    for (const name of r.skillOrder ?? [])
      if (!skillNames.has(name)) errors.push(`${where}: skillOrder has unknown skill group "${name}"`);
    if (resumeFiles && r.resumeFile && !resumeFiles.includes(r.resumeFile))
      warnings.push(
        `${where}: public/resume/${r.resumeFile} not found — using the default role's resume until it is added`
      );
    if (ogFiles && !ogFiles.includes(`${r.slug}.png`))
      warnings.push(`${where}: public/og/${r.slug}.png not found — run \`npm run og\``);
  }
  return { errors, warnings };
}
