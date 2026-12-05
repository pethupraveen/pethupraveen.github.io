import { useEffect } from "react";
import { Routes, Route, useLocation, Navigate, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Skills from "./pages/Skills.jsx";
import Projects from "./pages/Projects.jsx";
import Reporting from "./pages/Reporting.jsx";
import Contact from "./pages/Contact.jsx";
import { titleFor } from "./data/seo.js";
import { DEFAULT_ROLE } from "./data/roles.js";
import { RoleProvider, roleIds, slugBase } from "./role.jsx";

// Pages are imported eagerly so every route can be pre-rendered to real HTML
// at build time and hydrated without a content flash. The heavy chart library
// stays out of the entry bundle: HeroChart and the dashboards load on demand.

function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = titleFor(pathname);
  }, [pathname]);

  useEffect(() => {
    // A client-side route change does not make the browser act on the hash,
    // so deep links such as /projects#sales-mis-dashboard have to scroll
    // themselves. Everything else lands at the top, instantly: animating a
    // long page back up on every navigation only delays the new page.
    if (hash) {
      // A hash that matches nothing (the Reporting tabs use one to record the
      // open tab) must leave the scroll position alone, not jump to the top.
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

// One copy of the site per role. The layout provides the role to every page,
// the navbar and the footer, so links stay inside the role's own URL prefix.
function RoleLayout({ roleId, base }) {
  return (
    <RoleProvider roleId={roleId} base={base}>
      <Navbar />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </RoleProvider>
  );
}

function roleRoutes(roleId, base) {
  return (
    <Route
      key={base || "root"}
      path={base || "/"}
      element={<RoleLayout roleId={roleId} base={base} />}
    >
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="skills" element={<Skills />} />
      <Route path="projects" element={<Projects />} />
      <Route path="reporting" element={<Reporting />} />
      <Route path="contact" element={<Contact />} />
      <Route path="*" element={<Navigate to={base ? `${base}/` : "/"} replace />} />
    </Route>
  );
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <RouteEffects />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink-950 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Routes>
        {roleRoutes(DEFAULT_ROLE, "")}
        {roleIds.map((id) => roleRoutes(id, slugBase(id)))}
      </Routes>
    </div>
  );
}
