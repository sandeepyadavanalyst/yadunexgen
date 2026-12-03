import type { BoardId, Chapter, ClassNo, Difficulty, Learn, Question, SubjectId, Syllabus } from "./types";
import { termsIn } from "./learn/glossary";

/** Question without an id: ids are assigned from the chapter's position when the syllabus is built. */
export type Draft = Omit<Question, "id">;

/** MCQ with its explanation (steps for Maths, points elsewhere). */
export const mcq = (question: string, options: string[], correct: number, answer: string[], difficulty: Difficulty = "basic"): Draft => ({
  type: "mcq",
  difficulty,
  marks: 1,
  question,
  options,
  correct,
  answer,
});
export const short = (question: string, answer: string[], difficulty: Difficulty = "moderate", marks = 2): Draft => ({
  type: "short",
  difficulty,
  marks,
  question,
  answer,
});
export const long = (question: string, answer: string[], difficulty: Difficulty = "hard", marks = 5): Draft => ({
  type: "long",
  difficulty,
  marks,
  question,
  answer,
});

export interface ChapterDraft {
  title: string;
  part?: string;
  questions: Draft[];
}
export const ch = (title: string, questions: Draft[] = [], part?: string): ChapterDraft => ({ title, part, questions });

/** Give every chapter in a list the same part label. */
export const part = (label: string, chapters: ChapterDraft[]): ChapterDraft[] => chapters.map((c) => ({ ...c, part: c.part ?? label }));

export function syllabus(
  classNo: ClassNo,
  subject: SubjectId,
  book: string,
  chapters: ChapterDraft[],
  opts: { note?: string; continuous?: boolean; board?: BoardId } = {},
): Syllabus {
  let n = 0;
  let prevPart: string | undefined;
  const board = opts.board ?? "cbse";
  // CBSE ids stay as they were ("8-maths-9") so saved links keep working; other boards are prefixed.
  const prefix = board === "cbse" ? "" : `${board}-`;
  return {
    board,
    classNo,
    subject,
    book,
    note: opts.note,
    chapters: chapters.map((c, i): Chapter => {
      // Numbering restarts with each book part or strand ("Part 2, Chapter 1"; "Geography, Chapter 1") unless the book numbers continuously.
      if (i > 0 && c.part !== prevPart && !opts.continuous) n = 0;
      prevPart = c.part;
      n += 1;
      const id = `${prefix}${classNo}-${subject}-${i + 1}`;
      return { id, no: n, title: c.title, part: c.part, questions: [...c.questions].sort(byOrder).map((q, j) => ({ ...q, id: `${id}-q${j + 1}` })) };
    }),
  };
}

const RANK = { basic: 0, moderate: 1, hard: 2 } as const;
/** Textbook exercise questions first, then practice from Basic → Moderate → Hard (stable within a level). */
const byOrder = (x: Draft, y: Draft) =>
  (x.source === "textbook" ? 0 : 1) - (y.source === "textbook" ? 0 : 1) || RANK[x.difficulty] - RANK[y.difficulty];

/** Mark a question as a textbook exercise question, optionally with where it appears ("Exercise 2.1"). */
export const tx = (q: Draft, ref?: string): Draft => ({ ...q, source: "textbook", ref });

/** Learn notes: summary, points to remember, and "term – meaning" pairs (full forms, formulae, definitions). */
export const L = (summary: string, keyPoints: string[], terms?: [string, string][]): Learn => ({ summary, keyPoints, terms });
export type LearnBank = Record<string, Learn>;

/** Attach learn notes to chapters by title; chapters without hand-written notes get notes compiled from their questions. */
export function withLearn(s: Syllabus, notes: LearnBank | undefined): Syllabus {
  return {
    ...s,
    chapters: s.chapters.map((c) => {
      const text = [c.title, ...c.questions.flatMap((q) => [q.question, ...(q.options ?? []), ...q.answer])].join("\n");
      const found = termsIn(text, s.subject);
      const own = notes?.[c.title];
      if (own) {
        const have = new Set((own.terms ?? []).map(([k]) => k.toLowerCase()));
        const terms = [...(own.terms ?? []), ...found.filter(([k]) => !have.has(k.toLowerCase()))].slice(0, 14);
        return { ...c, learn: { ...own, terms: terms.length ? terms : undefined } };
      }
      return { ...c, learn: autoLearn(c, found) };
    }),
  };
}

const clip = (t: string, n = 220) => (t.length > n ? `${t.slice(0, n - 1).trimEnd()}…` : t);

/** Quick revision notes from a chapter's textbook, Basic and Moderate questions: each becomes "question → answer". */
function autoLearn(c: Chapter, terms: [string, string][]): Learn {
  const seen = new Set<string>();
  const keyPoints: string[] = [];
  for (const q of c.questions) {
    if (q.difficulty === "hard" || keyPoints.length >= 7) continue;
    const ans = (q.type === "mcq" && q.options && q.correct !== undefined ? q.options[q.correct] : undefined) ?? q.answer.slice(0, 3).join(" ");
    if (seen.has(ans)) continue; // the same fact asked twice (MCQ and fill-in)
    seen.add(ans);
    keyPoints.push(clip(`${q.question.replace(/\s+/g, " ")} → ${ans}`));
  }
  const where = c.part ? ` (${c.part})` : "";
  return {
    summary: `Chapter ${c.no}${where}: ${c.title}. Revise the points below — each is a key question from this chapter with its answer — then try the full set in Practice.`,
    keyPoints,
    terms: terms.length ? terms : undefined,
    auto: true,
  };
}

/** Extra practice questions for one class + subject, keyed by chapter title. */
export type Bank = Record<string, Draft[]>;

/** Append bank questions to matching chapters and give every question a stable id. */
export function withBank(s: Syllabus, bank: Bank | undefined): Syllabus {
  if (!bank) return s;
  return {
    ...s,
    chapters: s.chapters.map((c) => {
      const extra = bank[c.title] ?? [];
      const start = c.questions.length;
      const merged = [...c.questions, ...extra.map((q, j) => ({ ...q, id: `${c.id}-q${start + j + 1}` }))];
      // Basic → Moderate → Hard, so practice builds up step by step (sort is stable within a level).
      return { ...c, questions: merged.sort(byOrder) };
    }),
  };
}
