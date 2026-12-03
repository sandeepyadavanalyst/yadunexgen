"use client";

import { Badge, Banner, EmptyState, Input, PageHeader, PageSkeleton } from "@yadunex/ui";
import { BookOpenCheck, ChevronDown, Lightbulb, ListChecks, NotebookPen, Search } from "lucide-react";
import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { Chips, PillSelect, SubjectIcon, useBoard, useQueryState } from "@/components/learning";
import { BOARDS, CLASSES, type Chapter, type ClassNo, type SubjectId, boardById, isClassNo, subjectById, subjectsForClass, syllabusFor } from "@/lib/curriculum";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

export default function LearnPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Learn />
    </Suspense>
  );
}

function Learn() {
  const q = useQueryState();
  const [board, setBoard] = useBoard(q.get("board"));
  const cls = Number(q.get("class"));
  const classNo: ClassNo = isClassNo(cls) ? cls : 10;
  const offered = subjectsForClass(board, classNo);
  const wanted = subjectById(q.get("subject") ?? "")?.id;
  const subjectId = (wanted && offered.some((s) => s.id === wanted) ? wanted : (offered[0]?.id ?? "maths")) as SubjectId;
  const subject = subjectById(subjectId)!;
  const syl = syllabusFor(board, classNo, subjectId);
  const chapterId = q.get("chapter") ?? "";
  const [search, setSearch] = useState("");

  const chapters = useMemo(() => {
    const term = search.trim().toLowerCase();
    return (syl?.chapters ?? []).filter(
      (c) =>
        !term ||
        `${c.title} ${c.learn?.summary ?? ""} ${(c.learn?.keyPoints ?? []).join(" ")} ${(c.learn?.terms ?? []).flat().join(" ")}`.toLowerCase().includes(term),
    );
  }, [syl, search]);

  // Bring a chapter opened from the syllabus into view.
  useEffect(() => {
    if (!chapterId) return;
    const el = document.getElementById(`learn-${chapterId}`);
    el?.scrollIntoView({ block: "start" });
  }, [chapterId, syl]);

  const fullNotes = syl?.chapters.filter((c) => c.learn && !c.learn.auto).length ?? 0;

  return (
    <>
      <PageHeader
        title="Learn"
        subtitle={`${boardById(board)?.short} · Std ${classNo} · ${subject.name} · chapter summaries, points to remember and full forms`}
        actions={
          <PillSelect
            label="Board"
            value={board}
            onChange={(v) => {
              setBoard(v as typeof board);
              q.set({ board: v, chapter: null });
            }}
          >
            {BOARDS.map((x) => (
              <option key={x.id} value={x.id}>
                {x.short}
              </option>
            ))}
          </PillSelect>
        }
      />

      <div className="mb-5 flex flex-col gap-3 rounded-xl border border-border bg-surface p-3 shadow-xs sm:p-4">
        <Chips label="Class" options={CLASSES.map((c) => ({ value: c, label: `Std ${c}` }))} value={classNo} onChange={(v) => q.set({ class: v, chapter: null })} />
        <Chips label="Subject" options={offered.map((s) => ({ value: s.id, label: s.name }))} value={subjectId} onChange={(v) => q.set({ subject: v, chapter: null })} />
        <label className="relative">
          <span className="sr-only">Search notes</span>
          <Search aria-hidden size={16} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-text-muted" />
          <Input type="search" placeholder="Search notes, terms or full forms…" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </label>
      </div>

      {syl ? (
        <div className="mb-5">
          <Banner tone="info">
            <strong>{syl.book}</strong> · {syl.chapters.length} chapters{fullNotes ? `, ${fullNotes} with full notes` : ""}. {fullNotes < syl.chapters.length ? "Chapters marked Quick revision list the key questions and answers from that chapter. " : ""}Revise the summary, learn the points, then practise the chapter&apos;s questions.
          </Banner>
        </div>
      ) : null}

      {!syl || chapters.length === 0 ? (
        <EmptyState icon={<BookOpenCheck size={28} />} title={search ? "No notes match" : "No notes yet"}>
          {search ? "Try another word." : "Notes for this class and subject haven't been added."}
        </EmptyState>
      ) : (
        <ol className="flex flex-col gap-3">
          {chapters.map((c) => (
            <ChapterNotes
              key={c.id}
              c={c}
              open={!!search || c.id === chapterId}
              practice={`/questions?board=${board}&class=${classNo}&subject=${subjectId}&chapter=${c.id}`}
              lang={subjectId === "hindi" ? "hi" : subjectId === "sanskrit" ? "sa" : subjectId === "marathi" ? "mr" : undefined}
              subjectIcon={<SubjectIcon subject={subject} size="sm" />}
            />
          ))}
        </ol>
      )}
    </>
  );
}

function ChapterNotes({ c, open, practice, lang, subjectIcon }: { c: Chapter; open: boolean; practice: string; lang?: string; subjectIcon: React.ReactNode }) {
  const [expanded, setExpanded] = useState(open);
  useEffect(() => setExpanded(open), [open]);
  const n = c.learn;
  const textbook = c.questions.filter((x) => x.source === "textbook").length;
  return (
    <li id={`learn-${c.id}`} className="scroll-mt-24 rounded-xl border border-border bg-surface shadow-xs">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((e) => !e)}
        className="flex w-full items-center gap-3 px-4 py-3 text-left sm:px-5"
      >
        {subjectIcon}
        <span className="min-w-0 flex-1">
          <span className="block text-xs text-text-muted">
            {c.part ? `${c.part} · ` : ""}Chapter {c.no}
          </span>
          <span className="block font-semibold text-text" lang={lang}>
            {c.title}
          </span>
        </span>
        {n ? <span className="shrink-0"><Badge tone={n.auto ? "neutral" : "brand"}>{n.auto ? "Quick revision" : "Full notes"}</Badge></span> : null}
        <ChevronDown aria-hidden size={18} className={cx("shrink-0 text-text-muted transition-transform", expanded && "rotate-180")} />
      </button>
      {expanded ? (
        <div className="border-t border-border px-4 py-4 sm:px-5">
          {n ? (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <section aria-label="Summary" className="lg:col-span-2">
                <h3 className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-brand-strong">
                  <NotebookPen aria-hidden size={16} /> Chapter summary
                </h3>
                <p className="text-sm leading-relaxed text-text" lang={lang}>
                  {n.summary}
                </p>
              </section>
              <section aria-label="Points to remember" className="rounded-lg bg-surface-sunken p-3 sm:p-4">
                <h3 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-text">
                  <ListChecks aria-hidden size={16} className="text-success" /> {n.auto ? "Key questions and answers to remember" : "Important points to remember"}
                </h3>
                <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm text-text marker:text-success" lang={lang}>
                  {n.keyPoints.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </section>
              {n.terms?.length ? (
                <section aria-label="Key terms and full forms" className="rounded-lg bg-warning-soft/50 p-3 sm:p-4">
                  <h3 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-text">
                    <Lightbulb aria-hidden size={16} className="text-warning" /> Key terms, formulae &amp; full forms
                  </h3>
                  <dl className="flex flex-col divide-y divide-border/70 text-sm" lang={lang}>
                    {n.terms.map(([t, m]) => (
                      <div key={t} className="grid grid-cols-1 gap-0.5 py-1.5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-3">
                        <dt className="font-semibold text-text">{t}</dt>
                        <dd className="text-text-muted">{m}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ) : null}
            </div>
          ) : (
            <p className="text-sm text-text-muted">Notes for this chapter are coming soon.</p>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href={practice} className="inline-flex items-center rounded-lg bg-brand px-3 py-2 text-sm font-medium text-on-brand hover:bg-brand-strong">
              Practise {c.questions.length} questions{textbook ? ` (${textbook} textbook)` : ""}
            </Link>
          </div>
        </div>
      ) : null}
    </li>
  );
}
