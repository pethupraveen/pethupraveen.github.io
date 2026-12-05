import React, { useEffect, useRef, useId, forwardRef } from "react";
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
      <ColumnRuler />
      <div className="grid-paper absolute inset-x-0 bottom-0 top-6" aria-hidden="true" />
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
    </section>
  );
}

const RULER_COLUMNS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

// Spreadsheet column header strip (A, B, C…). Purely decorative.
export function ColumnRuler({ className = "" }) {
  return (
    <div className={`col-ruler ${className}`} aria-hidden="true">
      {RULER_COLUMNS.map((c) => (
        <span key={c}>{c}</span>
      ))}
    </div>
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
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="section-title-eyebrow eyebrow-rule">
          {eyebrow}
        </p>
      )}
      <h2 id={headingId} className="section-title-heading animate-fade-up">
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
      className={`flex items-start gap-2.5 rounded-md border-l-2 border-brand-600 bg-brand-50 px-4 py-3 text-xs leading-relaxed text-brand-700 ${className}`}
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
      className={`inline-flex items-center rounded-sm bg-brand-50 px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-brand-700 ring-1 ring-brand-100 ${className}`}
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

// Button base component with forwardRef for asChild pattern
const ButtonBase = forwardRef((props, ref) => {
  const { children, className = "", ...rest } = props;
  return <button ref={ref} className={className} {...rest}>{children}</button>;
});

ButtonBase.displayName = "ButtonBase";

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
    // Use forwardRef to properly pass ref to child component (e.g., Link, RouterLink)
    return <ButtonBase ref={props.ref} className={classNameStr} {...props}>{children}</ButtonBase>;
  }

  return <ButtonBase ref={props.ref} className={classNameStr} {...props}>{children}</ButtonBase>;
}

const LinkButtonBase = forwardRef((props, ref) => {
  const { children, className = "", ...rest } = props;
  return <a ref={ref} className={className} {...rest}>{children}</a>;
});

LinkButtonBase.displayName = "LinkButtonBase";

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
    <LinkButtonBase ref={props.ref} className={classNameStr} href={to} {...props}>
      {children}
    </LinkButtonBase>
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
export const th = "border-b border-ink-100 px-3 py-2.5 text-left font-mono text-[10.5px] font-medium uppercase tracking-[0.06em] text-ink-500 whitespace-nowrap";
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
  ariaLabel,
}) {
  // Generate stable IDs from index to avoid requiring tabs to have id
  const tabIds = tabs.map((_, i) => `tab-${i}`);
  const panelIds = tabs.map((_, i) => `panel-${i}`);
  const activeIndex = tabs.findIndex((t) => t.id === activeTab) || 0;

  const handleKeyDown = (e, index) => {
    let newIndex = index;
    switch (e.key) {
      case "ArrowRight":
        newIndex = (index + 1) % tabs.length;
        break;
      case "ArrowLeft":
        newIndex = (index - 1 + tabs.length) % tabs.length;
        break;
      case "Home":
        newIndex = 0;
        break;
      case "End":
        newIndex = tabs.length - 1;
        break;
      default:
        return;
    }
    e.preventDefault();
    onChange(tabs[newIndex].id);
    // Focus will be handled by the component re-rendering
  };

  return (
    <div className={className} role="tablist" aria-label={ariaLabel || tabs[0]?.label || "Tabs"}>
      <div className="tabs-list" role="presentation">
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            id={tabIds[index]}
            role="tab"
            aria-selected={index === activeIndex}
            aria-controls={panelIds[index]}
            tabIndex={index === activeIndex ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className="tab"
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        id={panelIds[activeIndex]}
        role="tabpanel"
        aria-labelledby={tabIds[activeIndex]}
        tabIndex={0}
        className="tab-panel"
      >
        {tabs[activeIndex]?.children}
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

// ==========================================================================
// ARIA LIVE REGION — For dynamic content announcements
// ==========================================================================
export function LiveRegion({ children, politeness = "polite" }) {
  return (
    <div role="status" aria-live={politeness} aria-atomic="true" className="sr-only">
      {children}
    </div>
  );
}

// ==========================================================================
// FOCUS TRAP — For modals, drawers, dropdowns
// ==========================================================================
export function FocusTrap({ children, active = true, onDeactivate }) {
  const containerRef = useRef(null);
  const previousActiveElement = useRef(null);

  useEffect(() => {
    if (!active) return;
    const container = containerRef.current;
    if (!container) return;

    previousActiveElement.current = document.activeElement;

    const focusableSelectors = [
      'a[href]', 'button', 'textarea', 'input', 'select',
      '[tabindex]:not([tabindex="-1"])', '[contenteditable="true"]'
    ].join(', ');

    const focusableElements = container.querySelectorAll(focusableSelectors);
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    // Focus first element
    if (firstFocusable) firstFocusable.focus();

    const handleKeyDown = (e) => {
      if (e.key !== "Tab") return;
      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable?.focus();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable?.focus();
        }
      }
    };

    container.addEventListener("keydown", handleKeyDown);
    return () => {
      container.removeEventListener("keydown", handleKeyDown);
      if (onDeactivate) onDeactivate();
      // Restore focus to trigger element
      if (previousActiveElement.current && previousActiveElement.current !== document.body) {
        previousActiveElement.current.focus();
      }
    };
  }, [active, onDeactivate]);

  return <div ref={containerRef}>{children}</div>;
}

// ==========================================================================
// DIALOG / MODAL — Accessible dialog with focus management
// ==========================================================================
export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  className = "",
  size = "md",
}) {
  if (!open) return null;

  const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    full: "max-w-[90vw]",
  };

  return (
    <FocusTrap active onDeactivate={onClose}>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[var(--z-modal-backdrop)] bg-ink-950/60 animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      {/* Dialog */}
      <div
        className={`
          fixed inset-0 z-[var(--z-modal)] flex items-center justify-center p-4
          animate-scale-in ${sizeClasses[size]}
        `}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? "dialog-title" : undefined}
        aria-describedby={description ? "dialog-description" : undefined}
      >
        <div className={`w-full ${className} card bg-surface-0 shadow-4`}>
          {(title || description) && (
            <div className="chart-card-header">
              {title && <h2 id="dialog-title" className="text-lg font-bold text-ink-900">{title}</h2>}
              {description && <p id="dialog-description" className="text-sm text-ink-600 mt-1">{description}</p>}
            </div>
          )}
          <div className="p-6">{children}</div>
        </div>
      </div>
    </FocusTrap>
  );
}

// ==========================================================================
// ALERT / TOAST — Accessible notifications
// ==========================================================================
export function Alert({
  variant = "info",
  title,
  children,
  onDismiss,
  dismissible = true,
  className = "",
}) {
  const variantClasses = {
    info: "border-info-200 bg-info-50 text-info-900",
    success: "border-success-200 bg-success-50 text-success-900",
    warning: "border-warning-200 bg-warning-50 text-warning-900",
    error: "border-error-200 bg-error-50 text-error-900",
  };

  const icons = {
    info: <Info size={20} aria-hidden="true" />,
    success: <span role="img" aria-label="Success">✓</span>,
    warning: <span role="img" aria-label="Warning">⚠</span>,
    error: <span role="img" aria-label="Error">✕</span>,
  };

  return (
    <div
      className={`flex gap-3 p-4 rounded-xl border ${variantClasses[variant]} ${className}`}
      role="alert"
      aria-live={variant === "error" ? "assertive" : "polite"}
    >
      <div className="flex-shrink-0">{icons[variant]}</div>
      <div className="flex-1 min-w-0">
        {title && <p className="font-semibold">{title}</p>}
        <p className="text-sm mt-1">{children}</p>
      </div>
      {dismissible && onDismiss && (
        <button
          onClick={onDismiss}
          className="flex-shrink-0 p-1 rounded hover:bg-black/10 transition-colors"
          aria-label="Dismiss"
        >
          <span aria-hidden="true">×</span>
        </button>
      )}
    </div>
  );
}

// ==========================================================================
// FORM FIELD WRAPPER — Consistent form field with validation
// ==========================================================================
export function FormField({
  label,
  required = false,
  error,
  helpText,
  children,
  className = "",
  id,
}) {
  const fieldId = id || useId();
  const errorId = error ? `${fieldId}-error` : undefined;
  const helpId = helpText ? `${fieldId}-help` : undefined;
  const describedBy = [errorId, helpId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`form-field ${className}`}>
      <label htmlFor={fieldId} className="label">
        {label}
        {required && <span className="text-error-500 ml-1" aria-hidden="true">*</span>}
      </label>
      {React.isValidElement(children) ? (
        React.cloneElement(children, {
          id: fieldId,
          "aria-invalid": error ? "true" : "false",
          "aria-describedby": describedBy,
          "aria-required": required ? "true" : "false",
        })
      ) : (
        children
      )}
      {error && (
        <p id={errorId} className="error-text" role="alert">
          {error}
        </p>
      )}
      {helpText && !error && (
        <p id={helpId} className="help-text">{helpText}</p>
      )}
    </div>
  );
}

// ==========================================================================
// SELECT COMPONENT — Accessible select wrapper
// ==========================================================================
export function Select({
  label,
  required = false,
  error,
  helpText,
  options,
  placeholder,
  className = "",
  ...props
}) {
  const fieldId = props.id || useId();
  const errorId = error ? `${fieldId}-error` : undefined;
  const helpId = helpText ? `${fieldId}-help` : undefined;
  const describedBy = [errorId, helpId].filter(Boolean).join(" ") || undefined;

  return (
    <FormField label={label} required={required} error={error} helpText={helpText} id={fieldId}>
      <select
        id={fieldId}
        className={`input select ${error ? "input-error" : ""} ${className}`}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={describedBy}
        aria-required={required ? "true" : "false"}
        {...props}
      >
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </FormField>
  );
}

// ==========================================================================
// CHECKBOX / RADIO — Accessible form controls
// ==========================================================================
export function Checkbox({
  label,
  required = false,
  error,
  helpText,
  className = "",
  ...props
}) {
  const fieldId = props.id || useId();
  const errorId = error ? `${fieldId}-error` : undefined;
  const helpId = helpText ? `${fieldId}-help` : undefined;
  const describedBy = [errorId, helpId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="form-field">
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id={fieldId}
          className="mt-1 h-4 w-4 rounded border-ink-300 text-brand-600 focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
          aria-invalid={error ? "true" : "false"}
          aria-describedby={describedBy}
          aria-required={required ? "true" : "false"}
          {...props}
        />
        <div className="flex-1">
          <label htmlFor={fieldId} className="label cursor-pointer">
            {label}
            {required && <span className="text-error-500 ml-1" aria-hidden="true">*</span>}
          </label>
          {helpText && !error && <p className="help-text mt-1">{helpText}</p>}
          {error && <p id={errorId} className="error-text mt-1" role="alert">{error}</p>}
        </div>
      </div>
    </div>
  );
}

export function RadioGroup({
  label,
  required = false,
  error,
  helpText,
  options,
  value,
  onChange,
  className = "",
  name,
  orientation = "vertical",
}) {
  const groupId = name || useId();
  const errorId = error ? `${groupId}-error` : undefined;
  const helpId = helpText ? `${groupId}-help` : undefined;
  const describedBy = [errorId, helpId].filter(Boolean).join(" ") || undefined;

  return (
    <fieldset className={`form-field ${className}`} role="radiogroup" aria-labelledby={`${groupId}-label`} aria-describedby={describedBy} aria-required={required ? "true" : "false"}>
      <legend id={`${groupId}-label`} className="label">
        {label}
        {required && <span className="text-error-500 ml-1" aria-hidden="true">*</span>}
      </legend>
      <div className={orientation === "horizontal" ? "flex flex-wrap gap-4" : "space-y-2"}>
        {options.map((option) => (
          <label key={option.value} className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name={groupId}
              value={option.value}
              checked={value === option.value}
              onChange={(e) => onChange(e.target.value)}
              className="h-4 w-4 rounded-full border-ink-300 text-brand-600 focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
              aria-invalid={error ? "true" : "false"}
            />
            <span className="text-sm text-ink-700">{option.label}</span>
          </label>
        ))}
      </div>
      {helpText && !error && <p id={`${groupId}-help`} className="help-text">{helpText}</p>}
      {error && <p id={errorId} className="error-text" role="alert">{error}</p>}
    </fieldset>
  );
}

// ==========================================================================
// VISUALLY HIDDEN — For screen reader only content
// ==========================================================================
export function VisuallyHidden({ children }) {
  return <span className="sr-only">{children}</span>;
}

