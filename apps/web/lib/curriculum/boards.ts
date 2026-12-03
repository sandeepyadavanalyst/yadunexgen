import type { Board, Subject } from "./types";

export const BOARDS: Board[] = [
  {
    id: "cbse",
    short: "CBSE",
    name: "Central Board of Secondary Education",
    exam: "All India Secondary School Examination (Std 10)",
    textbooks: "NCERT textbooks",
    marking: "80 marks board theory + 20 marks internal assessment per main subject (Std 10)",
    mediums: ["English", "Hindi"],
    subjectNotes: {
      hindi: "Hindi Course A / Course B in Std 9–10",
      sanskrit: "Third language in Std 6–8 (R3); optional second language in Std 9–10",
      computer: "Information Technology (Code 402) as the skill subject in Std 9–10",
      vocational: "Kaushal Bodh projects in Std 6–8; skill subject replaces it from Std 9",
    },
    description: "National board followed across India and abroad. Syllabus is built around NCERT textbooks with competency-based questions.",
  },
  {
    id: "msbshse",
    short: "Maharashtra",
    name: "Maharashtra State Board of Secondary & Higher Secondary Education (MSBSHSE)",
    exam: "Secondary School Certificate — SSC (Std 10)",
    textbooks: "Balbharati textbooks",
    marking: "80 marks written + 20 marks internal / oral per subject (Std 10)",
    mediums: ["Marathi", "English", "Hindi", "Urdu"],
    subjectNotes: {
      maths: "One book in Std 6–8; Mathematics Part 1 (Algebra) and Part 2 (Geometry) in Std 9–10",
      science: "General Science in Std 6–8; Science & Technology (Part 1 and Part 2 in Std 10)",
      sst: "History & Civics and Geography in Std 6–8; History & Political Science and Geography in Std 9–10",
      english: "English Balbharati (second language)",
      hindi: "Hindi Sulabhbharati in Std 6–8; Hindi Lokbharati / Lokvani in Std 9–10",
      marathi: "Marathi Balbharati / Kumarbharati (first language)",
    },
    description: "State board for Maharashtra, offering instruction in several mediums with Balbharati textbooks.",
  },
];

export const SUBJECTS: Subject[] = [
  { id: "maths", name: "Mathematics", kind: "core", accent: "blue", icon: "calculator", answerStyle: "steps" },
  { id: "science", name: "Science", kind: "core", accent: "green", icon: "flask", answerStyle: "points" },
  { id: "sst", name: "Social Science", kind: "core", accent: "amber", icon: "globe", answerStyle: "points" },
  { id: "english", name: "English", kind: "language", accent: "violet", icon: "languages", answerStyle: "points" },
  { id: "marathi", name: "Marathi", kind: "language", accent: "violet", icon: "scroll", answerStyle: "points" },
  { id: "hindi", name: "Hindi", kind: "language", accent: "blue", icon: "book", answerStyle: "points" },
  { id: "sanskrit", name: "Sanskrit", kind: "language", accent: "amber", icon: "scroll", answerStyle: "points" },
  { id: "computer", name: "Computer / IT", kind: "skill", accent: "violet", icon: "monitor", answerStyle: "points" },
  { id: "art", name: "Art Education", kind: "activity", accent: "green", icon: "palette", answerStyle: "points" },
  { id: "pe", name: "Physical Education", kind: "activity", accent: "blue", icon: "activity", answerStyle: "points" },
  { id: "vocational", name: "Vocational (Kaushal Bodh)", kind: "skill", accent: "amber", icon: "wrench", answerStyle: "points" },
];

export const boardById = (id: string) => BOARDS.find((b) => b.id === id);
export const subjectById = (id: string) => SUBJECTS.find((s) => s.id === id);
