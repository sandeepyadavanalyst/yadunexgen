"use client";

import { IconTile } from "@yadunex/ui";
import { Activity, BookOpen, Calculator, FlaskConical, Globe2, Languages, Monitor, Palette, ScrollText, Wrench } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { BOARDS, type BoardId, type Subject } from "@/lib/curriculum";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
const BOARD_KEY = "yx.board";

/** The chosen board follows the learner across pages (and the dashboard) in this browser. */
export function useBoard(initial?: string | null): [BoardId, (b: BoardId) => void] {
  const valid = (v: string | null | undefined): v is BoardId => !!v && BOARDS.some((b) => b.id === v);
  const [board, setBoard] = useState<BoardId>(valid(initial) ? initial : "cbse");
  useEffect(() => {
    if (valid(initial)) return;
    const saved = window.localStorage.getItem(BOARD_KEY);
    if (valid(saved)) setBoard(saved);
  }, [initial]);
  const update = useCallback((b: BoardId) => {
    setBoard(b);
    window.localStorage.setItem(BOARD_KEY, b);
  }, []);
  return [board, update];
}

/** Read / write filters in the URL so a filtered view can be bookmarked and shared. */
export function useQueryState() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const set = useCallback(
    (patch: Record<string, string | number | null | undefined>) => {
      const next = new URLSearchParams(params.toString());
      for (const [k, v] of Object.entries(patch)) {
        if (v === null || v === undefined || v === "") next.delete(k);
        else next.set(k, String(v));
      }
      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [params, pathname, router],
  );
  return { get: (k: string) => params.get(k), set };
}

/** Single-choice pill group (radio semantics, arrow keys move the selection). */
export function Chips<T extends string | number>({
  label,
  options,
  value,
  onChange,
  className,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (i: number) => {
    const n = (i + options.length) % options.length;
    onChange(options[n]!.value);
    refs.current[n]?.focus();
  };
  return (
    <div role="radiogroup" aria-label={label} className={cx("flex flex-wrap gap-1.5", className)}>
      {options.map((o, i) => {
        const on = o.value === value;
        return (
          <button
            key={String(o.value)}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                e.preventDefault();
                move(i + 1);
              }
              if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                e.preventDefault();
                move(i - 1);
              }
            }}
            className={cx(
              "shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors",
              on ? "border-brand bg-brand text-on-brand" : "border-border bg-surface text-text hover:border-border-strong hover:bg-surface-sunken",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/** Compact select styled like the "This Month" pills in card headers. */
export function PillSelect({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  children: ReactNode;
}) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-lg border border-border bg-surface py-1.5 pr-8 pl-3 text-sm text-text shadow-xs hover:border-border-strong"
    >
      {children}
    </select>
  );
}

const SUBJECT_ICONS: Record<string, typeof BookOpen> = {
  calculator: Calculator,
  flask: FlaskConical,
  globe: Globe2,
  languages: Languages,
  book: BookOpen,
  scroll: ScrollText,
  monitor: Monitor,
  palette: Palette,
  activity: Activity,
  wrench: Wrench,
};

export function SubjectIcon({ subject, size = "md" }: { subject: Subject; size?: "sm" | "md" | "lg" }) {
  const Icon = SUBJECT_ICONS[subject.icon] ?? BookOpen;
  return (
    <IconTile accent={subject.accent} size={size}>
      <Icon size={size === "sm" ? 18 : 22} strokeWidth={1.75} />
    </IconTile>
  );
}
