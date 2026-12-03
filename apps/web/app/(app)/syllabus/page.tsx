"use client";

import { Banner, EmptyState, PageHeader, PageSkeleton, StatCard } from "@yadunex/ui";
import { BookOpen, BookOpenCheck, ChevronRight, FileQuestion, GraduationCap, Layers } from "lucide-react";
import Link from "next/link";
import { Suspense, useMemo } from "react";
import { Chips, PillSelect, SubjectIcon, useBoard, useQueryState } from "@/components/learning";
import { BOARDS, CLASSES, type ClassNo, DIFFICULTIES, DIFFICULTY_LABEL, type SubjectId, boardById, isClassNo, subjectById, subjectsForClass, syllabusFor } from "@/lib/curriculum";

export default function SyllabusPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Syllabus />
    </Suspense>
  );
}

function Syllabus() {
  const q = useQueryState();
  const [board, setBoard] = useBoard(q.get("board"));
  const cls = Number(q.get("class"));
  const classNo: ClassNo = isClassNo(cls) ? cls : 10;
  const offered = subjectsForClass(board, classNo);
  const wanted = subjectById(q.get("subject") ?? "")?.id;
  // A subject not taught in this class (e.g. Vocational in Std 9) falls back to the first one that is.
  const subjectId = (wanted && offered.some((s) => s.id === wanted) ? wanted : (offered[0]?.id ?? "maths")) as SubjectId;
  const subject = subjectById(subjectId)!;
  const b = boardById(board)!;
  const syl = syllabusFor(board, classNo, subjectId);

  const groups = useMemo(() => {
    const out = new Map<string, NonNullable<typeof syl>["chapters"]>();
    for (const c of syl?.chapters ?? []) out.set(c.part ?? "", [...(out.get(c.part ?? "") ?? []), c]);
    return [...out.entries()];
  }, [syl]);

  const total = syl?.chapters.length ?? 0;
  const questions = syl?.chapters.reduce((n, c) => n + c.questions.length, 0) ?? 0;
  const textbook = syl?.chapters.reduce((n, c) => n + c.questions.filter((x) => x.source === "textbook").length, 0) ?? 0;
  const notes = syl?.chapters.filter((c) => c.learn).length ?? 0;
  const fullNotes = syl?.chapters.filter((c) => c.learn && !c.learn.auto).length ?? 0;

  return (
    <>
      <PageHeader
        title="Syllabus"
        subtitle={`${b.short} · Std ${classNo} · ${subject.name}`}
        actions={
          <PillSelect
            label="Board"
            value={board}
            onChange={(v) => {
              setBoard(v as typeof board);
              q.set({ board: v });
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
        <Chips label="Class" options={CLASSES.map((c) => ({ value: c, label: `Std ${c}` }))} value={classNo} onChange={(v) => q.set({ class: v })} />
        <Chips label="Subject" options={offered.map((s) => ({ value: s.id, label: s.name }))} value={subjectId} onChange={(v) => q.set({ subject: v })} />
      </div>

      {syl ? (
        <div className="mb-5 flex flex-col gap-1 rounded-xl border border-border bg-surface px-4 py-3 text-sm shadow-xs sm:px-5">
          <p>
            <span className="text-text-muted">Textbook (2026–27): </span>
            <span className="font-medium">{syl.book}</span>
          </p>
          <p className="text-text-muted">
            Answers are given as {subject.answerStyle === "steps" ? "numbered step-by-step solutions" : "key points"}.
            {syl.note ? ` ${syl.note}` : ""}
          </p>
        </div>
      ) : null}

      {b.subjectNotes[subjectId] ? (
        <div className="mb-5">
          <Banner tone="info">
            <strong>{b.short}:</strong> {b.subjectNotes[subjectId]}.
          </Banner>
        </div>
      ) : null}

      <section aria-label="Summary" className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Chapters" value={total} icon={<Layers size={22} />} accent="blue" hint={`${subject.name}, Std ${classNo}`} />
        <StatCard label="Questions" value={questions} icon={<FileQuestion size={22} />} accent="green" hint={`${textbook} textbook · rest Basic, Moderate, Hard practice`} />
        <StatCard label="Chapter notes" value={`${notes}/${total}`} icon={<GraduationCap size={22} />} accent="violet" hint={fullNotes ? `${fullNotes} full notes · ${notes - fullNotes} quick revision` : "Quick revision: key Q&A and full forms"} />
      </section>

      {!syl || total === 0 ? (
        <EmptyState icon={<BookOpenCheck size={28} />} title="No syllabus yet">
          Chapters for this class and subject haven&apos;t been added.
        </EmptyState>
      ) : (
        <div className="flex flex-col gap-5">
          {groups.map(([part, chapters]) => (
            <section key={part || "all"} aria-label={part || `${subject.name} chapters`} className="rounded-xl border border-border bg-surface shadow-xs">
              <header className="flex items-center gap-3 border-b border-border px-4 py-3 sm:px-5">
                <SubjectIcon subject={subject} size="sm" />
                <div>
                  <h2 className="text-base font-semibold">{part || `${subject.name} — Std ${classNo}`}</h2>
                  <p className="text-xs text-text-muted">
                    {chapters.length} chapter{chapters.length === 1 ? "" : "s"}
                  </p>
                </div>
              </header>
              <ol className="divide-y divide-border">
                {chapters.map((c) => (
                  <li key={c.id} className="flex items-stretch">
                    <Link
                      href={`/questions?board=${board}&class=${classNo}&subject=${subjectId}&chapter=${c.id}`}
                      className="group flex min-w-0 flex-1 items-center gap-3 px-4 py-3 hover:bg-surface-sunken sm:px-5"
                    >
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-sm font-semibold tabular-nums text-brand-strong">
                        {c.no}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium text-text">{c.title}</span>
                        <span className="block text-xs text-text-muted">
                          {c.questions.length
                            ? `${c.questions.length} question${c.questions.length === 1 ? "" : "s"} · ${c.questions.filter((x) => x.source === "textbook").length} Textbook · ${DIFFICULTIES.map((d) => `${c.questions.filter((x) => x.source !== "textbook" && x.difficulty === d).length} ${DIFFICULTY_LABEL[d]}`).join(" · ")}`
                            : "Practice questions coming soon"}
                        </span>
                      </span>
                      <span className="hidden text-sm font-medium text-brand group-hover:underline sm:inline">Practice</span>
                      <ChevronRight aria-hidden size={18} className="text-text-muted" />
                    </Link>
                    {c.learn ? (
                      <Link
                        href={`/learn?board=${board}&class=${classNo}&subject=${subjectId}&chapter=${c.id}`}
                        className="flex shrink-0 items-center gap-1.5 border-l border-border px-3 text-sm font-medium text-brand hover:bg-surface-sunken sm:px-4"
                        aria-label={`Learn: ${c.title}`}
                      >
                        <BookOpen aria-hidden size={16} />
                        <span className="hidden sm:inline">Learn</span>
                      </Link>
                    ) : null}
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      )}
    </>
  );
}
