/** Std 6–10 learning content: boards → classes → subjects → chapters (syllabus) → questions with answers. */

export type BoardId = "cbse" | "msbshse";
export type ClassNo = 6 | 7 | 8 | 9 | 10;
export type SubjectId = "maths" | "science" | "sst" | "english" | "hindi" | "sanskrit" | "computer" | "art" | "pe" | "vocational" | "marathi";
export type SubjectKind = "core" | "language" | "skill" | "activity";
export type QuestionType = "mcq" | "short" | "long";
export type Difficulty = "basic" | "moderate" | "hard";
export const DIFFICULTIES: Difficulty[] = ["basic", "moderate", "hard"];
export const DIFFICULTY_LABEL: Record<Difficulty, string> = { basic: "Basic", moderate: "Moderate", hard: "Hard" };

export const CLASSES: ClassNo[] = [6, 7, 8, 9, 10];

export interface Board {
  id: BoardId;
  short: string;
  name: string;
  /** Board-level exam taken at the end of Std 10. */
  exam: string;
  textbooks: string;
  marking: string;
  mediums: string[];
  /** How this board names or splits the common subjects. */
  subjectNotes: Partial<Record<SubjectId, string>>;
  description: string;
}

export interface Subject {
  id: SubjectId;
  name: string;
  kind: SubjectKind;
  accent: "blue" | "green" | "violet" | "amber";
  icon: string;
  /** How answers are laid out: numbered working steps (Maths) or key points (everything else). */
  answerStyle: "steps" | "points";
}

export interface Question {
  id: string;
  type: QuestionType;
  difficulty: Difficulty;
  marks: number;
  question: string;
  /** MCQ only. */
  options?: string[];
  /** MCQ: index into options. */
  correct?: number;
  /** Worked solution: ordered steps for Maths, key points for other subjects. */
  answer: string[];
  /** "textbook": an exercise question from the prescribed textbook; otherwise extra practice. */
  source?: QuestionSource;
  /** Where it appears in the textbook ("Exercise 3.2", "Practice Set 4.1"). */
  ref?: string;
}

export type QuestionSource = "textbook" | "practice";

/** Revision notes for one chapter: what it is about, what to remember, and key terms / full forms / formulae. */
export interface Learn {
  summary: string;
  keyPoints: string[];
  /** "Term – meaning" pairs: full forms, definitions and formulae worth memorising. */
  terms?: [string, string][];
  /** True when the notes were compiled from the chapter's own solved questions rather than written by hand. */
  auto?: boolean;
}

export interface Chapter {
  id: string;
  /** Chapter number as printed in its book (restarts in Part 2 unless the book numbers continuously). */
  no: number;
  title: string;
  /** Book part or strand ("Part 1", "History", "Grammar"…). */
  part?: string;
  questions: Question[];
  learn?: Learn;
}

export interface Syllabus {
  board: BoardId;
  classNo: ClassNo;
  subject: SubjectId;
  /** Prescribed textbook(s) for the 2026–27 session. */
  book: string;
  /** Extra context shown above the chapter list. */
  note?: string;
  chapters: Chapter[];
}

export interface QuestionRef extends Question {
  board: BoardId;
  classNo: ClassNo;
  subject: SubjectId;
  chapterId: string;
  chapterNo: number;
  chapterTitle: string;
}
