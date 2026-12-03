import { useEffect, useRef, useId } from "react";
import { Info, ChevronDown } from "lucide-react";

/**
 * Reveals its children once they scroll into view. The visible state is a
 * class rather than React state, so nothing re-renders and the pre-rendered
 * markup hydrates unchanged. See the .reveal rules in index.css.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Anything already on screen (or sitting below a short page that never
    // scrolls) is shown on the first callback, which fires immediately.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add("is-visible");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function PageHeader({ eyebrow, title, intro }) {
  return (
    <section className="page-header" aria-labelledby="page-title">
      <div className="grid-backdrop absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -right-24 -top-32 h-80 w-80 rounded-full bg-brand-600/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="page-header-content">
        {eyebrow && (
          <p id="page-eyebrow" className="page-header-eyebrow eyebrow-rule animate-fade-in">
            {eyebrow}
          </p>
        )}
        <h1 id="page-title" className="page-header-title animate-fade-up">
          {title}
        </h1>
        {intro && (
          <p className="page-header-intro animate-fade-up">
            {intro}
          </p>
        )}
      </div>
      {/* Hairline that fades out, instead of a hard border against the page. */}
      <div
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}

export function Section({ children, className = "", id }) {
  return (
    <section className={`section ${className}`} id={id} aria-labelledby={id ? `${id}-heading` : undefined}>
      {children}
    </section>
  );
}

export function SectionTitle({ eyebrow, title, intro, align = "left", id }) {
  const centered = align === "center";
  const headingId = id || useId();

  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} role="heading" aria-level={2} id={headingId}>
      {eyebrow && (
        <p className="section-title-eyebrow eyebrow-rule">
          {eyebrow}
        </p>
      )}
      <h2 className="section-title-heading animate-fade-up">
        {title}
      </h2>
      {intro && (
        <p className="section-title-intro animate-fade-up">
          {intro}
        </p>
      )}
    </div>
  );
}

export function Card({ children, hover = false, className = "", as: Tag = "div", ...rest }) {
  return (
    <Tag
      className={[
        "card",
        hover && "card-interactive",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function SampleDataNotice({ children, className = "" }) {
  return (
    <p
      className={`flex items-start gap-2.5 rounded-xl bg-brand-50 px-4 py-3 text-xs leading-relaxed text-brand-700 ring-1 ring-brand-100 ${className}`}
      role="note"
    >
      <Info size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function SampleBadge({ className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-700 ring-1 ring-brand-100 ${className}`}
      aria-label="Sample data indicator"
    >
      Sample data
    </span>
  );
}

export function Stat({ label, value, sub }) {
  return (
    <div className="stat" role="img" aria-label={`${label}: ${value}${sub ? `, ${sub}` : ''}`}>
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>
      {sub && <p className="stat-sub">{sub}</p>}
    </div>
  );
}

const PILL_TONES = {
  neutral: "badge-neutral",
  blue: "badge-blue",
  navy: "badge-navy",
  amber: "badge-amber",
  red: "badge-red",
  green: "badge-green",
};

export function Pill({ children, tone = "neutral", className = "" }) {
  return (
    <span
      className={`badge ${PILL_TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  asChild = false,
  ...props
}) {
  const baseClass = "btn";
  const variantClass = `btn-${variant}`;
  const sizeClass = `btn-${size}`;

  const classNameStr = [baseClass, variantClass, sizeClass, className].filter(Boolean).join(" ");

  if (asChild) {
    // When used as child, we expect the child to be a Link or similar
    return (
      <span className={classNameStr} {...props}>
        {children}
      </span>
    );
  }

  return (
    <button className={classNameStr} {...props}>
      {children}
    </button>
  );
}

export function LinkButton({
  children,
  variant = "primary",
  size = "md",
  className = "",
  to,
  ...props
}) {
  const baseClass = "btn";
  const variantClass = `btn-${variant}`;
  const sizeClass = `btn-${size}`;

  const classNameStr = [baseClass, variantClass, sizeClass, className].filter(Boolean).join(" ");

  return (
    <a className={classNameStr} href={to} {...props}>
      {children}
    </a>
  );
}

export function Input({
  id,
  label,
  error,
  helpText,
  className = "",
  ...props
}) {
  const inputId = id || useId();
  const errorId = error ? `${inputId}-error` : undefined;
  const helpId = helpText ? `${inputId}-help` : undefined;
  const describedBy = [errorId, helpId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="form-field">
      {label && (
        <label htmlFor={inputId} className="label">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`input ${error ? "input-error" : ""} ${className}`}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={describedBy}
        {...props}
      />
      {error && (
        <p id={errorId} className="error-text" role="alert">
          {error}
        </p>
      )}
      {helpText && !error && (
        <p id={helpId} className="help-text">
          {helpText}
        </p>
      )}
    </div>
  );
}

export function SelectFilter({
  id,
  label,
  value,
  onChange,
  options,
  className = "",
}) {
  const selectId = id || useId();

  return (
    <div className="select-filter">
      <label htmlFor={selectId} className="select-filter-label">
        {label}
      </label>
      <select
        id={selectId}
        value={value}
        onChange={onChange}
        className={`select select-filter-select ${className}`}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

export function SearchFilter({
  id,
  label,
  value,
  onChange,
  placeholder,
  className = "",
}) {
  const inputId = id || useId();

  return (
    <div className="search-filter">
      <label htmlFor={inputId} className="search-filter-label">
        {label}
      </label>
      <input
        id={inputId}
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className={`input search-filter-input ${className}`}
      />
    </div>
  );
}

export function FilterBar({ children }) {
  return (
    <div className="filter-bar" role="search" aria-label="Dashboard filters">
      {children}
    </div>
  );
}

export function ToggleGroup({
  label,
  value,
  onChange,
  options,
  className = "",
}) {
  return (
    <div className={`toggle-group ${className}`} role="group" aria-label={label}>
      <p className="toggle-group-label">{label}</p>
      <div className="toggle-group-options">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-pressed={opt.value === value}
            className="toggle-option"
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function TableWrap({ children, caption }) {
  return (
    <div className="table-wrap">
      <table className="table">
        {caption && <caption>{caption}</caption>}
        {children}
      </table>
    </div>
  );
}

// Table cell class constants
export const th = "border-b border-ink-100 px-3 py-2.5 text-left text-[10px] font-bold uppercase tracking-[0.14em] text-ink-500 whitespace-nowrap";
export const thNum = `${th} numeric`;
export const td = "border-b border-ink-50 px-3 py-2.5 text-ink-700 align-middle";
export const tdNum = `${td} numeric`;
export const tdStrong = `${td} strong`;

// Tone mappings for status badges
export const STATUS_TONE = {
  Live: "green",
  "Low stock": "amber",
  "Out of stock": "red",
};

export const URGENCY_TONE = {
  Critical: "red",
  High: "amber",
  Medium: "neutral",
};

export const PO_TONE = {
  Closed: "green",
  "Partially received": "amber",
  "In transit": "blue",
  "Awaiting dispatch": "neutral",
};

export const LAUNCH_TONE = {
  Live: "green",
  Passed: "green",
  Received: "green",
  "Partially live": "amber",
  "Partially received": "amber",
  "Sample approved": "amber",
  "Sample stage": "amber",
  "PO raised": "blue",
  "In development": "blue",
  Draft: "neutral",
  Pending: "amber",
  "Not created": "neutral",
  "Not started": "neutral",
};

export function ChartCard({
  children,
  title,
  subtitle,
  className = "",
  height = 288,
  chartWidth = "100%",
  chartHeight = "100%",
}) {
  return (
    <div className={`chart-card ${className}`}>
      {(title || subtitle) && (
        <div className="chart-card-header">
          {title && <h3 className="chart-card-title">{title}</h3>}
          {subtitle && <p className="chart-card-subtitle">{subtitle}</p>}
        </div>
      )}
      <div className="chart-card-body" style={{ height }}>
        <div style={{ width: chartWidth, height: chartHeight }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export const chartDefaults = {
  margin: { top: 4, right: 8, left: -18, bottom: 0 },
  axisProps: {
    tick: { fontSize: 11, fill: "#64748b" },
    tickLine: false,
    axisLine: { stroke: "#e2e8f0" },
  },
  chartTooltip: {
    contentStyle: {
      borderRadius: 12,
      border: "1px solid #e2e8f0",
      fontSize: 12,
      boxShadow: "0 8px 24px rgba(15,23,42,0.08)",
    },
    cursor: { fill: "rgba(37,99,235,0.06)" },
  },
  gridProps: { strokeDasharray: "3 3", stroke: "#e2e8f0", vertical: false },
};

export function DashboardLayout({
  children,
  filters,
  stats,
  className = "",
}) {
  return (
    <div className={`dashboard-layout ${className}`}>
      {filters && <FilterBar>{filters}</FilterBar>}
      {stats && (
        <div className="dashboard-stats" role="region" aria-label="Key metrics">
          {stats.map((stat, i) => (
            <Stat key={i} {...stat} />
          ))}
        </div>
      )}
      {children}
    </div>
  );
}

export function Tabs({
  tabs,
  activeTab,
  onChange,
  className = "",
}) {
  const tabIds = tabs.map((t) => `tab-${t.id}`);
  const panelIds = tabs.map((t) => `panel-${t.id}`);

  return (
    <div className={className} role="tablist" aria-label={tabs[0]?.label || "Tabs"}>
      <div className="tabs-list">
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            id={tabIds[index]}
            role="tab"
            aria-selected={tab.id === activeTab}
            aria-controls={panelIds[index]}
            tabIndex={tab.id === activeTab ? 0 : -1}
            onClick={() => onChange(tab.id)}
            className="tab"
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        id={panelIds[tabs.findIndex((t) => t.id === activeTab)]}
        role="tabpanel"
        aria-labelledby={tabIds[tabs.findIndex((t) => t.id === activeTab)]}
        tabIndex={-1}
        className="tab-panel"
      >
        {tabs.find((t) => t.id === activeTab)?.children}
      </div>
    </div>
  );
}

export function Skeleton({ className = "", ...props }) {
  return (
    <div className={`skeleton ${className}`} aria-hidden="true" {...props} />
  );
}

export function SkipLink({ href = "#main" }) {
  return (
    <a href={href} className="skip-link">
      Skip to main content
    </a>
  );
}