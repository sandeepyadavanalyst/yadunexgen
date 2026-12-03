import { type ChapterDraft, syllabus } from "../build";
import type { ClassNo, SubjectId, Syllabus } from "../types";

/** A Maharashtra State Board (Balbharati) syllabus. */
export const mh = (classNo: ClassNo, subject: SubjectId, book: string, chapters: ChapterDraft[], opts: { note?: string; continuous?: boolean } = {}): Syllabus =>
  syllabus(classNo, subject, book, chapters, { ...opts, board: "msbshse" });
