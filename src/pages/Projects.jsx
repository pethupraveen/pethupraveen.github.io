import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  BarChart3,
  Boxes,
  Smartphone,
  SearchCheck,
  Store,
  ArrowRight,
  Check,
} from "lucide-react";
import { projectCategories } from "../data/projects.js";
import { useRole, useRolePath } from "../role.jsx";
import { PageHeader, Section, Card, Pill, Reveal } from "../components/ui.jsx";

const ICONS = { BarChart3, Boxes, Smartphone, SearchCheck, Store };

export default function Projects() {
  const [active, setActive] = useState("All");
  const role = useRole();
  const rp = useRolePath();
  const projects = role.projects;
  // Numbers follow the role's order, so the lead case study is always 01.
  const numberOf = (id) =>
    String(projects.findIndex((p) => p.id === id) + 1).padStart(2, "0");

  const visible = useMemo(
    () =>
      active === "All"
        ? projects
        : projects.filter((p) => p.category === active),
    [active, projects]
  );

  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Five case studies from marketplace operations"
        intro="Each one describes the problem, what the tool or report shows, and the workflow behind it. No sales figures or employer results appear here; the interactive versions on the Excel & Reporting page run on clearly labelled sample data."
      />

      <Section>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {projectCategories.map((cat) => {
            const isActive = cat === active;
            const count =
              cat === "All"
                ? projects.length
                : projects.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                aria-pressed={isActive}
                className={[
                  "rounded-md px-4 py-2 text-sm font-semibold transition-colors",
                  isActive
                    ? "bg-navy-900 text-white"
                    : "border border-ink-100 bg-white text-ink-700 hover:border-brand-300 hover:text-navy-900",
                ].join(" ")}
              >
                {cat}
                <span
                  className={isActive ? "ml-2 text-brand-300" : "ml-2 text-ink-300"}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filtering replaces the list silently for sighted users; say what
            happened for everyone else. */}
        <p aria-live="polite" className="sr-only">
          {visible.length} {visible.length === 1 ? "case study" : "case studies"}{" "}
          shown{active === "All" ? "" : ` in ${active}`}.
        </p>

        {/* Keyed on the filter so a change re-runs the reveal rather than
            swapping the content in place. */}
        <div key={active} className="mt-10 space-y-8">
          {visible.map((p, i) => {
            const Icon = ICONS[p.icon] ?? BarChart3;
            return (
              <Reveal as="article" key={p.id} id={p.id} delay={Math.min(i, 3) * 60}>
                <Card className="overflow-hidden p-0">
                  <div className="grid lg:grid-cols-[1fr_1.15fr]">
                    {/* Left: identity */}
                    <div className="relative overflow-hidden bg-navy-900 p-7 text-white sm:p-9">
                      <div className="grid-backdrop absolute inset-0" aria-hidden="true" />
                      <div className="relative">
                        <div className="flex items-center justify-between gap-3">
                          <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
                            <Icon size={20} aria-hidden="true" />
                          </span>
                          <span className="figure text-2xl font-medium text-white/25">
                            {numberOf(p.id)}
                          </span>
                        </div>

                        <h2 className="mt-5 text-xl font-bold leading-snug tracking-tight text-balance sm:text-2xl">
                          {p.title}
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-brand-300">
                          {p.tagline}
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-ink-300">
                          {p.context}
                        </p>

                        <div className="mt-6 flex flex-wrap gap-2">
                          {p.stack.map((s) => (
                            <span
                              key={s}
                              className="rounded-sm bg-white/10 px-2 py-1 font-mono text-[11px] text-white ring-1 ring-white/15"
                            >
                              {s}
                            </span>
                          ))}
                        </div>

                        {p.demo && (
                          <Link
                            to={rp(`/reporting#${p.demo}`)}
                            className="mt-7 inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-500"
                          >
                            Open the sample dashboard
                            <ArrowRight size={15} aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </div>

                    {/* Right: detail */}
                    <div className="p-7 sm:p-9">
                      <Pill tone="blue">{p.category}</Pill>

                      <h3 className="mt-5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-500">
                        What it shows
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {p.shows.map((s) => (
                          <li
                            key={s}
                            className="flex gap-2.5 text-sm leading-relaxed text-ink-700"
                          >
                            <Check
                              size={15}
                              className="mt-0.5 shrink-0 text-brand-500"
                              aria-hidden="true"
                            />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>

                      <h3 className="mt-7 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-500">
                        Workflow
                      </h3>
                      <ol className="mt-3 space-y-3">
                        {p.workflow.map((w, i) => (
                          <li key={w} className="flex gap-3 text-sm leading-relaxed text-ink-700">
                            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-sm border border-grid-strong bg-sheet-header font-mono text-[11px] font-medium text-ink-900">
                              {i + 1}
                            </span>
                            <span>{w}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Section>
    </>
  );
}
