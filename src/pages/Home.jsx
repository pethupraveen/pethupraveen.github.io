import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import {
  Download,
  ArrowRight,
  Mail,
  Store,
  ShoppingBag,
  Boxes,
  FileSpreadsheet,
  Tags,
  Sparkles,
} from "lucide-react";
import { Linkedin, Github } from "../components/BrandIcons.jsx";
import { profile, marketplaces, experience } from "../data/profile.js";
import { projects } from "../data/projects.js";
import { SAMPLE_NOTICE } from "../data/sampleData.js";
import {
  Section,
  SectionTitle,
  Card,
  SampleBadge,
  Pill,
  Reveal,
  ColumnRuler,
} from "../components/ui.jsx";

const HeroChart = lazy(() => import("../components/HeroChart.jsx"));

const focusAreas = profile.subtitle.split("|").map((s) => s.trim());

// Every value here comes from the resume data — nothing invented.
const reportingSince = experience.at(-1).period.slice(0, 4);
const currentRole = experience.find((e) => e.current);
const heroFacts = [
  ["Location", profile.location.split(",")[0]],
  ["Channels", String(marketplaces.length)],
  ["Reporting since", reportingSince],
  ["Current", currentRole ? currentRole.company.replace(/( India)? Pvt Ltd$/, "") : "—"],
];

const capabilities = [
  {
    icon: Store,
    title: "Marketplace operations",
    body: "Listings, catalog updates and channel-wise listing health across Amazon, Flipkart and Myntra.",
  },
  {
    icon: Boxes,
    title: "Inventory & procurement",
    body: "SKU-level stock monitoring, replenishment needs and purchase order tracking through to availability.",
  },
  {
    icon: FileSpreadsheet,
    title: "MIS reporting",
    body: "Excel reports and dashboards covering sales, inventory and listing status for operational review.",
  },
  {
    icon: Tags,
    title: "Pricing management",
    body: "Competitor price monitoring with manual and automated price updates coordinated across channels.",
  },
  {
    icon: ShoppingBag,
    title: "Shopify operations",
    body: "Product management, theme customization for product pages and gift-box bundle configuration.",
  },
  {
    icon: Sparkles,
    title: "AI-assisted tooling",
    body: "Internal web tools for operational tracking, inventory visibility and product compatibility checking.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero — a light "sheet": column ruler, grid paper, facts as a data row */}
      <section className="relative overflow-hidden border-b border-grid-strong bg-white">
        <ColumnRuler />
        <div className="grid-paper absolute inset-x-0 bottom-0 top-6" aria-hidden="true" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.08fr_1fr]">
          <div>
            <p className="eyebrow-rule animate-fade-in text-brand-600">
              {profile.title}
            </p>

            <h1 className="mt-5 animate-fade-up text-4xl font-semibold leading-[1.04] text-ink-950 sm:text-5xl lg:text-[3.75rem]">
              {profile.name}
            </h1>

            <ul className="mt-5 flex animate-fade-up flex-wrap gap-1.5" aria-label="Focus areas">
              {focusAreas.map((area) => (
                <li
                  key={area}
                  className="rounded-sm border border-grid-strong bg-sheet-header px-2 py-1 font-mono text-[11px] text-ink-700"
                >
                  {area}
                </li>
              ))}
            </ul>

            <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-ink-600">
              {profile.summary}
            </p>

            {/* Key facts, laid out like one row of a sheet. All from the resume. */}
            <dl className="mt-8 grid animate-fade-up grid-cols-2 overflow-hidden rounded-md border border-grid-strong bg-white sm:grid-cols-4">
              {heroFacts.map(([label, value], i) => (
                <div
                  key={label}
                  className={[
                    "px-4 py-3",
                    i % 2 === 1 ? "border-l border-grid" : "",
                    i >= 2 ? "border-t border-grid sm:border-t-0" : "",
                    i === 2 ? "sm:border-l" : "",
                  ].join(" ")}
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink-500">
                    {label}
                  </dt>
                  <dd className="figure mt-1 truncate text-lg font-medium text-ink-950">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex animate-fade-up flex-col gap-3 sm:flex-row">
              <a
                href={profile.resumePath}
                download={profile.resumeFileName}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
              >
                <Download size={16} aria-hidden="true" />
                Download Resume
              </a>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-grid-strong bg-white px-5 py-3 text-sm font-semibold text-ink-900 transition-colors hover:border-brand-600 hover:text-brand-700"
              >
                Explore My Projects
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[13px]">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 text-ink-600 transition-colors hover:text-brand-700"
              >
                <Mail size={14} aria-hidden="true" />
                {profile.email}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-ink-600 transition-colors hover:text-brand-700"
              >
                <Linkedin size={14} aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-ink-600 transition-colors hover:text-brand-700"
              >
                <Github size={14} aria-hidden="true" />
                GitHub
              </a>
            </div>
          </div>

          {/* Workbook window: title bar, formula bar, chart, sheet tabs */}
          <figure className="animate-fade-up">
            <div className="overflow-hidden rounded-lg border border-grid-strong bg-white shadow-2">
              <div className="flex items-center justify-between gap-3 border-b border-grid bg-sheet-header px-4 py-2.5">
                <div className="flex items-center gap-2 font-mono text-xs text-ink-700">
                  <FileSpreadsheet size={14} className="text-brand-600" aria-hidden="true" />
                  channel_sales_trend.xlsx
                </div>
                <SampleBadge />
              </div>

              <div
                className="flex items-center border-b border-grid font-mono text-[11px] text-ink-500"
                aria-hidden="true"
              >
                <span className="border-r border-grid px-3 py-1.5 italic text-ink-400">fx</span>
                <span className="truncate px-3 py-1.5">
                  =SUMIFS(Units, Channel, &quot;Amazon&quot;, Week, &quot;W1:W12&quot;)
                </span>
              </div>

              <div className="px-5 pt-4">
                <figcaption className="text-sm font-semibold text-ink-900">
                  Weekly units by marketplace
                </figcaption>
                <div className="mt-3 h-52" aria-hidden="true">
                  <Suspense
                    fallback={<div className="h-full w-full animate-pulse rounded-md bg-ink-50" />}
                  >
                    <HeroChart />
                  </Suspense>
                </div>
              </div>

              <div className="mt-3 flex border-t border-grid font-mono text-[11px]" aria-hidden="true">
                {["Sales", "Inventory", "SKU", "Pricing"].map((tab, i) => (
                  <span
                    key={tab}
                    className={
                      i === 0
                        ? "-mt-px border-r border-t-2 border-r-grid border-t-brand-600 bg-white px-4 py-2 font-medium text-brand-700"
                        : "border-r border-grid bg-sheet-header px-4 py-2 text-ink-500"
                    }
                  >
                    {tab}
                  </span>
                ))}
                <span className="flex-1 bg-sheet-header" />
              </div>
            </div>
            <p className="mt-3 font-mono text-[11px] leading-relaxed text-ink-500">
              {SAMPLE_NOTICE}
            </p>
          </figure>
        </div>
      </section>

      {/* Marketplace expertise */}
      <Section>
        <Reveal>
          <SectionTitle
            eyebrow="Marketplace expertise"
            title="Operating the same catalog across four platforms"
            intro="Each channel has its own catalog rules, stock handling and campaign tools. Day-to-day work keeps listings correct, in stock and priced consistently on all of them."
          />
        </Reveal>
        {/* One divided panel rather than four separate cards: the channels are
            facets of a single catalog, and the page already has two card grids. */}
        <Reveal
          delay={80}
          className="mt-10 overflow-hidden rounded-lg border border-grid-strong"
        >
          <dl className="grid gap-px bg-grid-strong sm:grid-cols-2 lg:grid-cols-4">
            {marketplaces.map((m) => (
              <div
                key={m.name}
                className="bg-white p-6 transition-colors hover:bg-ink-50"
              >
                <dt className="text-base font-bold tracking-tight text-navy-900">
                  {m.name}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-700">
                  {m.detail}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Section>

      {/* Capabilities */}
      <section className="border-y border-ink-100 bg-ink-50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <Reveal>
            <SectionTitle
              eyebrow="What I do"
              title="Reporting, inventory and marketplace operations"
              intro="The work sits between the marketplace back ends and the people who need to act on what they say."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={(i % 3) * 70} className="h-full">
              <Card hover className="h-full">
                <span className="grid h-9 w-9 place-items-center rounded-md border border-brand-100 bg-brand-50 text-brand-600">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <p className="mt-4 text-base font-bold tracking-tight text-navy-900">
                  {title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-700">{body}</p>
              </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Project teaser */}
      <Section>
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle
            eyebrow="Selected work"
            title="Dashboards and tools built for daily operations"
          />
          <Link
            to="/projects"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            View all case studies
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {projects.slice(0, 3).map((p, i) => (
            <Reveal key={p.id} delay={i * 70} className="h-full">
            <Card hover className="flex h-full flex-col">
              <div className="flex items-center justify-between">
                <span className="figure text-xs text-ink-400">
                  {p.number}
                </span>
                <Pill tone="blue">{p.category}</Pill>
              </div>
              <p className="mt-4 text-lg font-bold leading-snug tracking-tight text-navy-900">
                {p.title}
              </p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-700">
                {p.tagline}
              </p>
              <Link
                to={`/projects#${p.id}`}
                className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
              >
                Read the case study
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Contact CTA */}
      <Section className="pt-0">
        <Reveal className="relative overflow-hidden rounded-3xl bg-navy-900 px-6 py-12 text-white sm:px-12 sm:py-14">
          <div className="grid-backdrop absolute inset-0" aria-hidden="true" />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">
                Looking for an MIS analyst who knows marketplace operations?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-300 sm:text-base">
                Open to e-commerce MIS, marketplace operations and inventory
                analytics roles. The full resume is one click away.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a
                href={profile.resumePath}
                download={profile.resumeFileName}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-500"
              >
                <Download size={17} aria-hidden="true" />
                Download Resume
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-white/20 transition-colors hover:bg-white/15"
              >
                Get in touch
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
