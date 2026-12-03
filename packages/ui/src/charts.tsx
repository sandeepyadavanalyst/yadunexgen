"use client";

import { type ReactNode, useId, useState } from "react";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

export interface Datum {
  label: string;
  value: number;
  /** Optional link for drill-down. */
  href?: string;
}

/** Categorical slots in fixed order (tokens.css). A chart with one series uses slot 1. */
export const CHART_COLORS = [1, 2, 3, 4, 5, 6].map((i) => `var(--color-chart-${i})`);

function niceMax(max: number): number {
  if (max <= 0) return 1;
  const exp = 10 ** Math.floor(Math.log10(max));
  const f = max / exp;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * exp;
}

const fmt = (n: number) => n.toLocaleString();

/**
 * Chart frame: title (names the single series, so no legend), optional description, and a "Show as table"
 * toggle so every value is reachable without the graphic (keyboard, screen readers, low-contrast slots).
 */
function ChartFrame({
  title,
  description,
  data,
  valueLabel,
  children,
  actions,
}: {
  title: string;
  description?: string;
  data: Datum[];
  valueLabel: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  const [table, setTable] = useState(false);
  const id = useId();
  return (
    <figure aria-labelledby={`${id}-t`} className="flex flex-col gap-3">
      <div className="flex flex-wrap items-start justify-between gap-x-2 gap-y-2">
        <div className="min-w-0">
          <figcaption id={`${id}-t`} className="text-base font-semibold text-text">
            {title}
          </figcaption>
          {description ? <p className="text-sm text-text-muted">{description}</p> : null}
        </div>
        <div className="flex items-center gap-2" data-print="hide">
          {actions}
          <button
            type="button"
            onClick={() => setTable((t) => !t)}
            aria-pressed={table}
            className="rounded-md px-2 py-1 text-xs whitespace-nowrap text-text-muted hover:bg-surface-sunken"
          >
            {table ? "Show chart" : "Show as table"}
          </button>
        </div>
      </div>
      {table ? (
        <table className="w-full text-sm">
          <thead className="text-left text-text-muted">
            <tr>
              <th scope="col" className="py-1 font-medium">
                {title}
              </th>
              <th scope="col" className="py-1 text-right font-medium">
                {valueLabel}
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.label} className="border-t border-border">
                <td className="py-1.5 text-text">{d.label}</td>
                <td className="py-1.5 text-right tabular-nums text-text">{fmt(d.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        children
      )}
    </figure>
  );
}

function Tip({ children }: { children: ReactNode }) {
  return (
    <span
      role="tooltip"
      className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 rounded-md border border-border bg-surface-raised px-2.5 py-1.5 text-xs whitespace-nowrap text-text shadow-md group-hover:block group-focus-visible:block"
    >
      {children}
    </span>
  );
}

/** Horizontal bars for categories with long names (sections, levels, campuses). One series, one hue. */
export function BarList({
  title,
  description,
  data,
  valueLabel = "Count",
  empty = "No data yet.",
  actions,
}: {
  title: string;
  description?: string;
  data: Datum[];
  valueLabel?: string;
  empty?: ReactNode;
  actions?: ReactNode;
}) {
  const max = niceMax(Math.max(0, ...data.map((d) => d.value)));
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <ChartFrame title={title} description={description} data={data} valueLabel={valueLabel} actions={actions}>
      {data.length === 0 ? (
        <p className="text-sm text-text-muted">{empty}</p>
      ) : (
        <ul className="flex flex-col gap-2.5" aria-label={`${title}: ${data.length} items`}>
          {data.map((d) => {
            const pct = total ? Math.round((d.value / total) * 100) : 0;
            const body = (
              <>
                <span className="w-28 shrink-0 truncate text-sm text-text sm:w-36" title={d.label}>
                  {d.label}
                </span>
                <span className="relative flex h-4 flex-1 items-center">
                  <span
                    aria-hidden
                    className="h-3 rounded-r-[4px]"
                    style={{ width: `${max ? (d.value / max) * 100 : 0}%`, minWidth: d.value > 0 ? 3 : 0, background: CHART_COLORS[0] }}
                  />
                  <span className="ml-2 text-sm tabular-nums text-text">{fmt(d.value)}</span>
                </span>
                <Tip>
                  <strong className="tabular-nums">{fmt(d.value)}</strong> {d.label} · {pct}%
                </Tip>
              </>
            );
            return (
              <li key={d.label}>
                {d.href ? (
                  <a href={d.href} className="group relative flex items-center gap-3 rounded py-0.5 hover:bg-surface-sunken">
                    {body}
                  </a>
                ) : (
                  <div tabIndex={0} className="group relative flex items-center gap-3 rounded py-0.5 hover:bg-surface-sunken focus-visible:outline-2 focus-visible:outline-focus">
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </ChartFrame>
  );
}

/** Vertical columns for an ordered axis (days, weeks, months, grades). One series, one hue. */
export function ColumnChart({
  title,
  description,
  data,
  valueLabel = "Count",
  height = 180,
  empty = "No data yet.",
  actions,
  max: fixedMax,
}: {
  title: string;
  description?: string;
  data: Datum[];
  valueLabel?: string;
  height?: number;
  empty?: ReactNode;
  actions?: ReactNode;
  /** Fixed top of the axis (e.g. 100 for percentages) instead of a rounded data maximum. */
  max?: number;
}) {
  const max = fixedMax ?? niceMax(Math.max(0, ...data.map((d) => d.value)));
  const ticks = [0, max / 2, max];
  const best = data.reduce((m, d) => Math.max(m, d.value), 0);
  return (
    <ChartFrame title={title} description={description} data={data} valueLabel={valueLabel} actions={actions}>
      {data.length === 0 ? (
        <p className="text-sm text-text-muted">{empty}</p>
      ) : (
        <div className="flex gap-2 pt-5">
          <div aria-hidden className="relative w-8 shrink-0 text-right text-xs tabular-nums text-text-muted" style={{ height }}>
            {ticks.map((t) => (
              <span key={t} className="absolute right-0 -translate-y-1/2" style={{ bottom: `${(t / max) * 100}%` }}>
                {fmt(t)}
              </span>
            ))}
          </div>
          <div className="min-w-0 flex-1">
            <div className="relative" style={{ height }}>
              {ticks.map((t) => (
                <span
                  key={t}
                  aria-hidden
                  className="absolute inset-x-0 h-px"
                  style={{ bottom: `${(t / max) * 100}%`, background: "var(--color-chart-grid)" }}
                />
              ))}
              <ul className="absolute inset-0 flex items-end gap-[2px]" aria-label={`${title}: ${data.length} values`}>
                {data.map((d) => (
                  <li key={d.label} className="flex h-full flex-1 justify-center">
                    <div
                      tabIndex={0}
                      aria-label={`${d.label}: ${fmt(d.value)}`}
                      className="group relative flex h-full w-full max-w-10 flex-col items-center justify-end rounded-t focus-visible:outline-2 focus-visible:outline-focus"
                    >
                      {/* Selective labels: only the peak carries its value on the cap. */}
                      {d.value > 0 && (data.length <= 12 || d.value === best) ? (
                        <span className="mb-1 text-xs font-medium tabular-nums text-text">{fmt(d.value)}</span>
                      ) : null}
                      <span
                        aria-hidden
                        className="w-full rounded-t-md"
                        style={{ height: `${(d.value / max) * 100}%`, minHeight: d.value > 0 ? 3 : 0, background: CHART_COLORS[0] }}
                      />
                      <Tip>
                        <strong className="tabular-nums">{fmt(d.value)}</strong> {d.label}
                      </Tip>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div aria-hidden className="mt-1 flex gap-[2px] text-[11px] text-text-muted">
              {data.map((d, i) => (
                <span key={d.label} className={cx("flex-1 truncate text-center", data.length > 12 && i % 2 === 1 && "invisible")}>
                  {d.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </ChartFrame>
  );
}

/**
 * Line + soft area for an ordered axis (classes, weeks). The stroke is drawn in a stretched SVG with a
 * non-scaling stroke; points and value labels are HTML so they stay round and crisp at any width.
 */
export function LineChart({
  title,
  description,
  data,
  valueLabel = "Count",
  height = 220,
  empty = "No data yet.",
  actions,
  format = fmt,
}: {
  title: string;
  description?: string;
  data: Datum[];
  valueLabel?: string;
  height?: number;
  empty?: ReactNode;
  actions?: ReactNode;
  format?: (n: number) => string;
}) {
  const gradId = useId().replace(/:/g, "");
  const max = niceMax(Math.max(0, ...data.map((d) => d.value)));
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * max);
  const n = data.length;
  // Points sit in the middle of equal-width slots, so the first/last labels never clip.
  const x = (i: number) => ((i + 0.5) / n) * 100;
  const y = (v: number) => 100 - (v / max) * 100;
  const line = data.map((d, i) => `${i ? "L" : "M"}${x(i)},${y(d.value)}`).join(" ");
  const area = n ? `${line} L${x(n - 1)},100 L${x(0)},100 Z` : "";
  return (
    <ChartFrame title={title} description={description} data={data} valueLabel={valueLabel} actions={actions}>
      {n === 0 ? (
        <p className="text-sm text-text-muted">{empty}</p>
      ) : (
        <div className="flex gap-2 pt-4">
          <div aria-hidden className="relative w-9 shrink-0 text-right text-[11px] tabular-nums text-text-muted" style={{ height }}>
            {ticks.map((t) => (
              <span key={t} className="absolute right-0 translate-y-1/2" style={{ bottom: `${(t / max) * 100}%` }}>
                {format(t)}
              </span>
            ))}
          </div>
          <div className="min-w-0 flex-1">
            <div className="relative" style={{ height }}>
              {ticks.map((t) => (
                <span
                  key={t}
                  aria-hidden
                  className="absolute inset-x-0 border-t border-dashed"
                  style={{ bottom: `${(t / max) * 100}%`, borderColor: "var(--color-chart-grid)" }}
                />
              ))}
              <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
                <defs>
                  <linearGradient id={gradId} x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <path d={area} fill={`url(#${gradId})`} />
                <path d={line} fill="none" stroke="var(--color-chart-1)" strokeWidth="2.25" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
              </svg>
              <ul className="absolute inset-0" aria-label={`${title}: ${n} values`}>
                {data.map((d, i) => (
                  <li key={d.label} className="absolute" style={{ left: `${x(i)}%`, top: `${y(d.value)}%` }}>
                    <div
                      tabIndex={0}
                      aria-label={`${d.label}: ${format(d.value)}`}
                      className="group relative -translate-x-1/2 -translate-y-1/2 rounded-full p-1.5 focus-visible:outline-2 focus-visible:outline-focus"
                    >
                      <span aria-hidden className="block size-2.5 rounded-full border-2 border-surface" style={{ background: "var(--color-chart-1)" }} />
                      <span aria-hidden className="absolute bottom-full left-1/2 -translate-x-1/2 text-[11px] font-semibold whitespace-nowrap tabular-nums text-text">
                        {format(d.value)}
                      </span>
                      <Tip>
                        <strong className="tabular-nums">{format(d.value)}</strong> {d.label}
                      </Tip>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div aria-hidden className="mt-2 flex text-[11px] text-text-muted">
              {data.map((d) => (
                <span key={d.label} className="flex-1 truncate text-center">
                  {d.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </ChartFrame>
  );
}

/** Part-to-whole ring with the total in the centre and a legend that carries every value and share. */
export function DonutChart({
  title,
  description,
  data,
  valueLabel = "Count",
  centerLabel = "Total",
  actions,
  format = fmt,
}: {
  title: string;
  description?: string;
  data: Datum[];
  valueLabel?: string;
  centerLabel?: string;
  actions?: ReactNode;
  format?: (n: number) => string;
}) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const r = 15.9155; // circumference 100 → dash lengths are percentages
  let offset = 25; // start at 12 o'clock
  const slices = data.map((d, i) => {
    const pct = total ? (d.value / total) * 100 : 0;
    const s = { d, pct, color: CHART_COLORS[i % CHART_COLORS.length]!, dash: `${Math.max(0, pct - 0.6)} ${100 - Math.max(0, pct - 0.6)}`, offset };
    offset -= pct;
    return s;
  });
  return (
    <ChartFrame title={title} description={description} data={data} valueLabel={valueLabel} actions={actions}>
      {total === 0 ? (
        <p className="text-sm text-text-muted">No data yet.</p>
      ) : (
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-around">
          <div className="relative size-44 shrink-0 sm:size-48">
            <svg viewBox="0 0 42 42" className="size-full" aria-hidden>
              {slices.map((s) => (
                <circle
                  key={s.d.label}
                  cx="21"
                  cy="21"
                  r={r}
                  fill="none"
                  stroke={s.color}
                  strokeWidth="7"
                  strokeDasharray={s.dash}
                  strokeDashoffset={s.offset}
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-xs text-text-muted">{centerLabel}</span>
              <span className="text-xl font-bold tabular-nums text-text">{format(total)}</span>
            </div>
          </div>
          <ul className="flex w-full max-w-60 flex-col gap-2.5">
            {slices.map((s) => (
              <li key={s.d.label} className="flex items-center gap-2.5 text-sm">
                <span aria-hidden className="size-2.5 shrink-0 rounded-full" style={{ background: s.color }} />
                <span className="flex-1 truncate text-text">{s.d.label}</span>
                <span className="tabular-nums text-text-muted">{format(s.d.value)}</span>
                <span className="w-10 text-right font-medium tabular-nums text-text">{Math.round(s.pct)}%</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </ChartFrame>
  );
}

/** Rows of label + thin progress track + percentage ("User by devices" style). */
export function ProgressList({
  data,
  icons,
  format = (v: number, pct: number) => `${pct}%`,
}: {
  data: Datum[];
  icons?: Record<string, ReactNode>;
  format?: (value: number, pct: number) => string;
}) {
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <ul className="flex flex-col gap-4">
      {data.map((d) => {
        const pct = total ? Math.round((d.value / total) * 100) : 0;
        return (
          <li key={d.label} className="flex items-center gap-3">
            {icons?.[d.label] ? <span className="text-text-muted">{icons[d.label]}</span> : null}
            <div className="min-w-0 flex-1">
              <p className="mb-1.5 truncate text-sm text-text">{d.label}</p>
              <div
                role="meter"
                aria-label={d.label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={pct}
                className="h-2 overflow-hidden rounded-full bg-surface-sunken"
              >
                <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
              </div>
            </div>
            <span className="shrink-0 self-end text-right text-sm whitespace-nowrap tabular-nums text-text-muted">{format(d.value, pct)}</span>
          </li>
        );
      })}
    </ul>
  );
}
