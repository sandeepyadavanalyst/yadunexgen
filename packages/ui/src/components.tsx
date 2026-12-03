"use client";

import {
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  useEffect,
  useId,
  useRef,
} from "react";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

type Variant = "primary" | "secondary" | "danger" | "ghost";
const VARIANTS: Record<Variant, string> = {
  primary: "bg-brand text-on-brand hover:bg-brand-strong",
  secondary: "border border-border bg-surface text-text hover:bg-surface-sunken",
  danger: "bg-danger text-on-danger hover:opacity-90",
  ghost: "text-text-muted hover:bg-surface-sunken",
};

export function Button({
  variant = "primary",
  busy,
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; busy?: boolean }) {
  return (
    <button
      {...rest}
      disabled={rest.disabled || busy}
      aria-busy={busy || undefined}
      className={cx(
        "inline-flex min-h-9 items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium",
        "disabled:cursor-not-allowed disabled:opacity-50",
        VARIANTS[variant],
        className,
      )}
    >
      {busy ? <Spinner /> : null}
      {children}
    </button>
  );
}

export function Spinner() {
  return (
    <span
      role="status"
      aria-label="Loading"
      className="inline-block size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
    />
  );
}

export function Field({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: (props: { id: string; "aria-invalid"?: boolean; "aria-describedby"?: string }) => ReactNode;
}) {
  const id = useId();
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-text">
        {label}
      </label>
      {children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}
      {error ? (
        <p id={`${id}-err`} className="text-sm text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-sm text-text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

const control =
  "w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text placeholder:text-text-disabled aria-[invalid]:border-danger";

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cx(control, props.className)} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={cx(control, props.className)} />;
}

export function Card({
  title,
  subtitle,
  actions,
  children,
  className,
}: {
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cx("min-w-0 rounded-xl border border-border bg-surface p-4 shadow-xs sm:p-5", className)}>
      {title || actions ? (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
          {title ? (
            <div className="min-w-0">
              <h2 className="text-base font-semibold text-text">{title}</h2>
              {subtitle ? <p className="text-xs text-text-muted">{subtitle}</p> : null}
            </div>
          ) : (
            <span />
          )}
          {actions}
        </div>
      ) : null}
      {children}
    </section>
  );
}

const TONES = {
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
  info: "bg-info-soft text-info",
  neutral: "bg-surface-sunken text-text-muted",
  brand: "bg-brand-soft text-brand-strong",
} as const;
export type Tone = keyof typeof TONES;

const STATUS_TONES: Record<string, Tone> = {
  active: "success",
  enabled: "success",
  trialing: "info",
  invited: "info",
  pending: "warning",
  suspended: "warning",
  inactive: "neutral",
  disabled: "neutral",
  archived: "neutral",
  ended: "neutral",
  deactivated: "danger",
};

export function Badge({ tone, children }: { tone?: Tone; children: ReactNode }) {
  const t = tone ?? (typeof children === "string" ? (STATUS_TONES[children] ?? "neutral") : "neutral");
  return (
    <span className={cx("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium", TONES[t])}>
      {children}
    </span>
  );
}

export function Banner({ tone = "info", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <div role={tone === "danger" ? "alert" : "status"} className={cx("rounded-md px-4 py-3 text-sm", TONES[tone])}>
      {children}
    </div>
  );
}

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-xl font-bold text-text sm:text-2xl">{title}</h1>
        {subtitle ? <p className="mt-1 text-sm text-text-muted">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex gap-2">{actions}</div> : null}
    </div>
  );
}

export function EmptyState({
  children,
  title,
  icon,
  action,
}: {
  children?: ReactNode;
  title?: string;
  icon?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border px-6 py-10 text-center text-sm text-text-muted">
      {icon ? <span className="text-text-disabled">{icon}</span> : null}
      {title ? <p className="text-base font-medium text-text">{title}</p> : null}
      {children ? <div>{children}</div> : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}

export type Accent = "blue" | "green" | "violet" | "amber";
const ACCENTS: Record<Accent, string> = {
  blue: "bg-accent-blue-soft text-accent-blue",
  green: "bg-accent-green-soft text-accent-green",
  violet: "bg-accent-violet-soft text-accent-violet",
  amber: "bg-accent-amber-soft text-accent-amber",
};

/** Rounded square holding an icon on a soft accent fill (KPI tiles, list rows). */
export function IconTile({ accent = "blue", size = "md", children }: { accent?: Accent; size?: "sm" | "md" | "lg"; children: ReactNode }) {
  return (
    <span
      aria-hidden
      className={cx(
        "inline-flex shrink-0 items-center justify-center rounded-xl",
        { sm: "size-9", md: "size-11", lg: "size-12 sm:size-14" }[size],
        ACCENTS[accent],
      )}
    >
      {children}
    </span>
  );
}

/** KPI tile: icon tile, label, big value, optional trend / context line. Links drill down when `href` is set. */
export function StatCard({
  label,
  value,
  hint,
  icon,
  accent = "blue",
  trend,
  href,
  renderLink,
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  icon?: ReactNode;
  accent?: Accent;
  trend?: { value: string; direction: "up" | "down" | "flat"; good?: boolean };
  href?: string;
  renderLink?: (href: string, children: ReactNode, className: string) => ReactNode;
}) {
  const body = (
    <div className="flex items-start gap-3 sm:gap-4">
      {icon ? (
        <IconTile accent={accent} size="lg">
          {icon}
        </IconTile>
      ) : null}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-text">{label}</p>
        <p className="mt-0.5 text-2xl leading-tight font-bold tabular-nums text-text sm:text-[1.75rem]">{value}</p>
        {trend || hint ? (
          <p className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-text-muted">
            {trend ? (
              <span className={cx("font-semibold", trend.good === undefined ? "text-text-muted" : trend.good ? "text-success" : "text-danger")}>
                {trend.direction === "up" ? "↑" : trend.direction === "down" ? "↓" : "■"} {trend.value}
              </span>
            ) : null}
            {hint}
          </p>
        ) : null}
      </div>
    </div>
  );
  const cls = "block min-w-0 rounded-xl border border-border bg-surface p-4 shadow-xs sm:p-5";
  return href && renderLink
    ? renderLink(href, body, cx(cls, "transition hover:-translate-y-0.5 hover:border-border-strong hover:shadow-sm"))
    : <div className={cls}>{body}</div>;
}

/** Accessible modal built on the native <dialog> element (focus trap + Esc handled by the browser). */
export function Dialog({
  open,
  title,
  onClose,
  children,
  footer,
  size = "md",
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby={titleId}
      className={cx(
        "m-auto w-[calc(100%-2rem)] rounded-lg border border-border bg-surface-raised p-0 text-text shadow-xl backdrop:bg-overlay",
        { sm: "max-w-sm", md: "max-w-lg", lg: "max-w-2xl", xl: "max-w-4xl" }[size],
      )}
    >
      <div className="max-h-[75vh] overflow-y-auto p-5">
        <h2 id={titleId} className="mb-3 text-lg font-semibold">
          {title}
        </h2>
        {children}
      </div>
      {footer ? <div className="flex justify-end gap-2 border-t border-border px-5 py-3">{footer}</div> : null}
    </dialog>
  );
}

/** Usage vs limit meter. `limit` null = unlimited; `used` null = not measured yet. */
export function UsageMeter({ label, used, limit, unit }: { label: string; used: number | null; limit: number | null; unit?: string }) {
  const pct = used !== null && limit ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const tone = limit === null || used === null ? "bg-brand" : pct >= 100 ? "bg-danger" : pct >= 80 ? "bg-warning" : "bg-brand";
  const text =
    used === null ? (limit === null ? "Unlimited" : `${limit.toLocaleString()} ${unit ?? ""}`.trim())
      : `${used.toLocaleString()} of ${limit === null ? "unlimited" : limit.toLocaleString()}`;
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm">
        <span className="text-text">{label}</span>
        <span className="tabular-nums text-text-muted">{text}</span>
      </div>
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={limit ?? undefined}
        aria-valuenow={used ?? undefined}
        className="h-2 overflow-hidden rounded-full bg-surface-sunken"
      >
        <div className={cx("h-full rounded-full", tone)} style={{ width: `${limit === null ? 0 : pct}%` }} />
      </div>
    </div>
  );
}

export function formatMoney(amount: string | number | null | undefined, currency: string): string {
  if (amount === null || amount === undefined) return "—";
  return new Intl.NumberFormat(undefined, { style: "currency", currency }).format(Number(amount));
}

export function formatDate(iso: string | null | undefined): string {
  return iso ? new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "—";
}
