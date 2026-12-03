"use client";

import { Badge, Button, EmptyState, Input, PageHeader, PageSkeleton } from "@yadunex/ui";
import { CheckCircle2, ChevronDown, Eye, EyeOff, RotateCcw, Search, SearchX, XCircle } from "lucide-react";
import { Suspense, useEffect, useId, useMemo, useState } from "react";
import { Chips, PillSelect, useBoard, useQueryState } from "@/components/learning";
import {
  BOARDS,
  CLASSES,
  type ClassNo,
  type Difficulty,
  DIFFICULTY_LABEL,
  type QuestionRef,
  type QuestionType,
  type QuestionSource,
  boardById,
  isClassNo,
  questionsFor,
  subjectById,
  subjectsForBoard,
  subjectsForClass,
  syllabusFor,
} from "@/lib/curriculum";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
const PAGE = 15;
const TYPE_LABEL: Record<QuestionType, string> = { mcq: "MCQ", short: "Short answer", long: "Long answer" };
const DIFF_TONE: Record<Difficulty, "success" | "warning" | "danger"> = { basic: "success", moderate: "warning", hard: "danger" };

export default function QuestionsPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <QuestionBank />
    </Suspense>
  );
}

function QuestionBank() {
  const q = useQueryState();
  const [board, setBoard] = useBoard(q.get("board"));
  const cls = Number(q.get("class"));
  const classNo: ClassNo | "all" = isClassNo(cls) ? cls : "all";
  const offered = classNo === "all" ? subjectsForBoard(board) : subjectsForClass(board, classNo);
  const wanted = subjectById(q.get("subject") ?? "")?.id;
  const subject = wanted && offered.some((s) => s.id === wanted) ? wanted : "all";
  const source = (q.get("source") ?? "all") as QuestionSource | "all";
  const chapter = q.get("chapter") ?? "";
  const type = (q.get("type") ?? "all") as QuestionType | "all";
  const difficulty = (q.get("difficulty") ?? "all") as Difficulty | "all";
  const [search, setSearch] = useState(q.get("q") ?? "");
  const [limit, setLimit] = useState(PAGE);
  const [revealAll, setRevealAll] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  // Debounce the search box into the URL.
  useEffect(() => {
    const t = setTimeout(() => {
      if ((q.get("q") ?? "") !== search) q.set({ q: search || null });
    }, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const chapters = classNo !== "all" && subject !== "all" ? (syllabusFor(board, classNo, subject)?.chapters ?? []) : [];

  const results = useMemo(() => {
    const term = search.trim().toLowerCase();
    return questionsFor(board).filter(
      (x) =>
        (source === "all" || (source === "textbook" ? x.source === "textbook" : x.source !== "textbook")) &&
        (classNo === "all" || x.classNo === classNo) &&
        (subject === "all" || x.subject === subject) &&
        (!chapter || x.chapterId === chapter) &&
        (type === "all" || x.type === type) &&
        (difficulty === "all" || x.difficulty === difficulty) &&
        (!term || `${x.question} ${x.answer.join(" ")} ${x.chapterTitle} ${(x.options ?? []).join(" ")}`.toLowerCase().includes(term)),
    );
  }, [board, source, classNo, subject, chapter, type, difficulty, search]);

  useEffect(() => setLimit(PAGE), [board, source, classNo, subject, chapter, type, difficulty, search]);

  const attempted = results.filter((x) => x.type === "mcq" && answers[x.id] !== undefined);
  const correct = attempted.filter((x) => answers[x.id] === x.correct).length;
  const chapterTitle = chapters.find((c) => c.id === chapter)?.title;

  return (
    <>
      <PageHeader
        title="Question bank"
        subtitle={[
          boardById(board)?.short,
          classNo === "all" ? "Std 6–10" : `Std ${classNo}`,
          subject === "all" ? "All subjects" : subjectById(subject)?.name,
          chapterTitle,
        ]
          .filter(Boolean)
          .join(" · ")}
        actions={
          <Button variant="secondary" onClick={() => setRevealAll((r) => !r)} aria-pressed={revealAll}>
            {revealAll ? <EyeOff aria-hidden size={16} /> : <Eye aria-hidden size={16} />}
            {revealAll ? "Hide answers" : "Show all answers"}
          </Button>
        }
      />

      <section aria-label="Filters" className="mb-5 flex flex-col gap-3 rounded-xl border border-border bg-surface p-3 shadow-xs sm:p-4">
        <Chips
          label="Board"
          options={BOARDS.map((b) => ({ value: b.id, label: b.short }))}
          value={board}
          onChange={(v) => {
            setBoard(v);
            q.set({ board: v, chapter: null });
          }}
        />
        <Chips
          label="Class"
          options={[{ value: "all" as const, label: "All classes" }, ...CLASSES.map((c) => ({ value: c, label: `Std ${c}` }))]}
          value={classNo}
          onChange={(v) => q.set({ class: v === "all" ? null : v, chapter: null })}
        />
        <Chips
          label="Subject"
          options={[{ value: "all", label: "All subjects" }, ...offered.map((s) => ({ value: s.id as string, label: s.name }))]}
          value={subject}
          onChange={(v) => q.set({ subject: v === "all" ? null : v, chapter: null })}
        />
        <Chips
          label="Source"
          options={[
            { value: "all", label: "All questions" },
            { value: "textbook", label: "Textbook exercises" },
            { value: "practice", label: "Extra practice" },
          ]}
          value={source}
          onChange={(v) => q.set({ source: v === "all" ? null : v })}
        />
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <label className="relative sm:col-span-2 lg:col-span-1">
            <span className="sr-only">Search questions</span>
            <Search aria-hidden size={16} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-text-muted" />
            <Input type="search" placeholder="Search questions…" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
          </label>
          <PillSelect label="Chapter" value={chapter} onChange={(v) => q.set({ chapter: v || null })}>
            <option value="">{chapters.length ? "All chapters" : "Pick class & subject for chapters"}</option>
            {chapters.map((c) => (
              <option key={c.id} value={c.id}>
                {c.no}. {c.title}
              </option>
            ))}
          </PillSelect>
          <PillSelect label="Question type" value={type} onChange={(v) => q.set({ type: v === "all" ? null : v })}>
            <option value="all">All types</option>
            <option value="mcq">MCQ</option>
            <option value="short">Short answer</option>
            <option value="long">Long answer</option>
          </PillSelect>
          <PillSelect label="Difficulty" value={difficulty} onChange={(v) => q.set({ difficulty: v === "all" ? null : v })}>
            <option value="all">All levels</option>
            <option value="basic">Basic</option>
            <option value="moderate">Moderate</option>
            <option value="hard">Hard</option>
          </PillSelect>
        </div>
      </section>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm text-text-muted" aria-live="polite">
        <span>
          {results.length} question{results.length === 1 ? "" : "s"}
        </span>
        {attempted.length ? (
          <span className="flex items-center gap-3">
            <span>
              MCQ score: <strong className="text-text tabular-nums">{correct}</strong> / {attempted.length}
            </span>
            <button type="button" onClick={() => setAnswers({})} className="inline-flex items-center gap-1 text-brand hover:underline">
              <RotateCcw aria-hidden size={14} /> Reset
            </button>
          </span>
        ) : null}
      </div>

      {results.length === 0 ? (
        <EmptyState icon={<SearchX size={28} />} title="No questions match">
          Try another chapter, type or search term.
        </EmptyState>
      ) : (
        <>
          <ol className="flex flex-col gap-3">
            {results.slice(0, limit).map((x, i) => (
              <QuestionCard
                key={x.id}
                n={i + 1}
                q={x}
                reveal={revealAll}
                picked={answers[x.id]}
                onPick={(o) => setAnswers((a) => ({ ...a, [x.id]: o }))}
              />
            ))}
          </ol>
          {limit < results.length ? (
            <div className="mt-4 flex justify-center">
              <Button variant="secondary" onClick={() => setLimit((l) => l + PAGE)}>
                Show more ({results.length - limit} left)
              </Button>
            </div>
          ) : null}
        </>
      )}
    </>
  );
}

function QuestionCard({ n, q, reveal, picked, onPick }: { n: number; q: QuestionRef; reveal: boolean; picked?: number; onPick: (i: number) => void }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const shown = reveal || open || picked !== undefined;
  const subject = subjectById(q.subject)!;
  const lang = q.subject === "hindi" ? "hi" : q.subject === "sanskrit" ? "sa" : q.subject === "marathi" ? "mr" : undefined;
  const steps = subject.answerStyle === "steps";
  return (
    <li className="rounded-xl border border-border bg-surface p-4 shadow-xs sm:p-5">
      <div className="mb-2 flex flex-wrap items-center gap-1.5 text-xs">
        {q.source === "textbook" ? <Badge tone="brand">Textbook{q.ref ? ` · ${q.ref}` : ""}</Badge> : null}
        <Badge tone="info">{TYPE_LABEL[q.type]}</Badge>
        <Badge tone={DIFF_TONE[q.difficulty]}>{DIFFICULTY_LABEL[q.difficulty]}</Badge>
        <Badge tone="neutral">
          {q.marks} mark{q.marks === 1 ? "" : "s"}
        </Badge>
        <span className="text-text-muted">
          Std {q.classNo} · {subject.name} · Ch {q.chapterNo}: {q.chapterTitle}
        </span>
      </div>
      <p id={`${id}-q`} className="font-medium text-text" lang={lang}>
        <span className="mr-1 text-text-muted tabular-nums">Q{n}.</span>
        {q.question}
      </p>

      {q.type === "mcq" && q.options ? (
        <div role="radiogroup" aria-labelledby={`${id}-q`} className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {q.options.map((o, i) => {
            const isPicked = picked === i;
            const isRight = q.correct === i;
            const state = picked === undefined && !reveal ? "idle" : isRight ? "right" : isPicked ? "wrong" : "idle";
            return (
              <button
                key={o}
                type="button"
                role="radio"
                aria-checked={isPicked}
                disabled={picked !== undefined}
                onClick={() => onPick(i)}
                lang={lang}
                className={cx(
                  "flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-sm transition-colors disabled:cursor-default",
                  state === "right" && "border-success bg-success-soft text-text",
                  state === "wrong" && "border-danger bg-danger-soft text-text",
                  state === "idle" && "border-border hover:border-brand hover:bg-brand-soft/40",
                )}
              >
                <span
                  aria-hidden
                  className={cx(
                    "flex size-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                    state === "right" ? "border-success text-success" : state === "wrong" ? "border-danger text-danger" : "border-border-strong text-text-muted",
                  )}
                >
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="flex-1">{o}</span>
                {state === "right" ? <CheckCircle2 aria-label="Correct answer" size={18} className="text-success" /> : null}
                {state === "wrong" ? <XCircle aria-label="Your answer, incorrect" size={18} className="text-danger" /> : null}
              </button>
            );
          })}
        </div>
      ) : null}

      {q.type !== "mcq" || picked === undefined ? (
        <button
          type="button"
          aria-expanded={shown}
          aria-controls={`${id}-a`}
          onClick={() => setOpen((o) => !o)}
          disabled={reveal}
          className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline disabled:no-underline disabled:opacity-60"
        >
          {shown ? "Hide answer" : q.type === "mcq" ? "Show answer" : "Show model answer"}
          <ChevronDown aria-hidden size={16} className={cx("transition-transform", shown && "rotate-180")} />
        </button>
      ) : null}

      <div id={`${id}-a`} hidden={!shown} className="mt-3 rounded-lg border-l-4 border-success bg-success-soft/60 px-4 py-3 text-sm">
        {q.type === "mcq" && q.options && q.correct !== undefined ? (
          <p className="mb-1 font-semibold text-text" lang={lang}>
            {picked !== undefined ? (picked === q.correct ? "Correct! " : "Not quite. ") : ""}Answer: {String.fromCharCode(65 + q.correct)}. {q.options[q.correct]}
          </p>
        ) : (
          <p className="mb-1 text-xs font-semibold tracking-wide text-success uppercase">{steps ? "Solution" : "Answer"}</p>
        )}
        {steps ? (
          <ol className="mt-2 flex flex-col gap-1.5 text-text" lang={lang} aria-label="Step-by-step solution">
            {q.answer.map((line, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="mt-px inline-flex h-5 shrink-0 items-center rounded-md bg-surface px-1.5 text-[11px] font-semibold text-success tabular-nums ring-1 ring-success/30">
                  Step {i + 1}
                </span>
                <span className="min-w-0 flex-1 break-words">{line}</span>
              </li>
            ))}
          </ol>
        ) : (
          <ul className="mt-1 flex list-disc flex-col gap-1 pl-5 text-text marker:text-success" lang={lang}>
            {q.answer.map((line, i) => (
              <li key={i} className="break-words">
                {line}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
