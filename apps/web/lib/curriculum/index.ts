import { BOARDS, SUBJECTS, boardById, subjectById } from "./boards";
import { ENGLISH, HINDI, SANSKRIT } from "./languages";
import { MATHS_MIDDLE } from "./maths-middle";
import { MATHS_SECONDARY } from "./maths-secondary";
import { SCIENCE } from "./science";
import { ART, COMPUTER, PE, VOCATIONAL } from "./skills";
import { BANKS } from "./banks";
import { TEXTBOOK } from "./textbook";
import { LEARN } from "./learn";
import { MSBSHSE } from "./msbshse";
import { withBank, withLearn } from "./build";
import { SST } from "./sst";
import { type BoardId, CLASSES, type ClassNo, type QuestionRef, type Subject, type SubjectId, type Syllabus } from "./types";

export * from "./types";
export { BOARDS, SUBJECTS, boardById, subjectById };

/** CBSE (NCERT textbooks). */
const CBSE: Syllabus[] = [
  ...MATHS_MIDDLE,
  ...MATHS_SECONDARY,
  ...SCIENCE,
  ...SST,
  ...ENGLISH,
  ...HINDI,
  ...SANSKRIT,
  ...COMPUTER,
  ...ART,
  ...PE,
  ...VOCATIONAL,
];

const key = (s: Syllabus) => `${s.board}-${s.classNo}-${s.subject}`;

/** Every syllabus of every board with its textbook questions, practice bank and learn notes merged in. */
export const SYLLABI: Syllabus[] = [...CBSE, ...MSBSHSE].map((s) => {
  const k = key(s);
  const bankKey = s.board === "cbse" ? `${s.classNo}-${s.subject}` : k;
  return withLearn(withBank(withBank(s, TEXTBOOK[k]), BANKS[bankKey]), LEARN[k]);
});

export const syllabusFor = (board: BoardId, classNo: ClassNo, subject: SubjectId) =>
  SYLLABI.find((s) => s.board === board && s.classNo === classNo && s.subject === subject);

export const syllabiFor = (board: BoardId) => SYLLABI.filter((s) => s.board === board);

/** Subjects a board teaches in a class, in SUBJECTS order. */
export const subjectsForClass = (board: BoardId, classNo: ClassNo): Subject[] => SUBJECTS.filter((s) => syllabusFor(board, classNo, s.id));

/** Subjects a board teaches in any of Std 6–10. */
export const subjectsForBoard = (board: BoardId): Subject[] => SUBJECTS.filter((s) => SYLLABI.some((x) => x.board === board && x.subject === s.id));

export const ALL_QUESTIONS: QuestionRef[] = SYLLABI.flatMap((s) =>
  s.chapters.flatMap((c) =>
    c.questions.map((q) => ({ ...q, board: s.board, classNo: s.classNo, subject: s.subject, chapterId: c.id, chapterNo: c.no, chapterTitle: c.title })),
  ),
);

export const questionsFor = (board: BoardId) => ALL_QUESTIONS.filter((q) => q.board === board);

export const isClassNo = (n: number): n is ClassNo => (CLASSES as number[]).includes(n);

export const classLabel = (n: ClassNo) => `Std ${n}`;

export function curriculumStats(board?: BoardId) {
  const syl = board ? syllabiFor(board) : SYLLABI;
  const qs = board ? questionsFor(board) : ALL_QUESTIONS;
  const subjects = board ? subjectsForBoard(board) : SUBJECTS;
  const chapters = syl.reduce((s, x) => s + x.chapters.length, 0);
  const withQuestions = syl.reduce((s, x) => s + x.chapters.filter((c) => c.questions.length > 0).length, 0);
  const withNotes = syl.reduce((s, x) => s + x.chapters.filter((c) => c.learn).length, 0);
  const byType = { mcq: 0, short: 0, long: 0 };
  const byDifficulty = { basic: 0, moderate: 0, hard: 0 };
  let textbook = 0;
  for (const q of qs) {
    byType[q.type] += 1;
    byDifficulty[q.difficulty] += 1;
    if (q.source === "textbook") textbook += 1;
  }
  return {
    boards: BOARDS.length,
    classes: CLASSES.length,
    subjects: subjects.length,
    chapters,
    questions: qs.length,
    textbook,
    notes: withNotes,
    coverage: chapters ? Math.round((withQuestions / chapters) * 100) : 0,
    byType,
    byDifficulty,
    byClass: CLASSES.map((c) => ({
      classNo: c,
      questions: qs.filter((q) => q.classNo === c).length,
      chapters: syl.filter((s) => s.classNo === c).reduce((n, s) => n + s.chapters.length, 0),
    })),
    bySubject: subjects.map((s) => ({
      subject: s,
      questions: qs.filter((q) => q.subject === s.id).length,
      chapters: syl.filter((x) => x.subject === s.id).reduce((n, x) => n + x.chapters.length, 0),
      covered: syl.filter((x) => x.subject === s.id).reduce((n, x) => n + x.chapters.filter((c) => c.questions.length).length, 0),
    })),
  };
}
