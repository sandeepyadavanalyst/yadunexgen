"use client";

import { Badge, IconTile, PageHeader } from "@yadunex/ui";
import { ArrowRight, CheckCircle2, Landmark } from "lucide-react";
import Link from "next/link";
import { SubjectIcon, useBoard } from "@/components/learning";
import { ALL_QUESTIONS, BOARDS, CLASSES, SUBJECTS, SYLLABI, boardById, curriculumStats, subjectsForBoard } from "@/lib/curriculum";

export default function BoardsPage() {
  const [board, setBoard] = useBoard();
  const chapters = SYLLABI.reduce((n, s) => n + s.chapters.length, 0);
  const subjects = subjectsForBoard(board);
  return (
    <>
      <PageHeader title="Boards" subtitle={`Std 6–10 · ${BOARDS.length} boards · ${chapters} chapters · ${ALL_QUESTIONS.length} questions`} />

      <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {BOARDS.map((b) => {
          const active = b.id === board;
          return (
            <li key={b.id}>
              <article
                className={`flex h-full flex-col rounded-xl border bg-surface p-5 shadow-xs transition ${active ? "border-brand ring-2 ring-brand/20" : "border-border"}`}
              >
                <div className="mb-3 flex items-start gap-3">
                  <IconTile accent={b.id === "cbse" ? "blue" : "amber"}>
                    <Landmark size={22} strokeWidth={1.75} />
                  </IconTile>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg font-bold text-text">{b.short}</h2>
                    <p className="text-sm text-text-muted">{b.name}</p>
                  </div>
                  {active ? (
                    <Badge tone="info">
                      <CheckCircle2 aria-hidden size={12} className="mr-1" />
                      Selected
                    </Badge>
                  ) : null}
                </div>
                <p className="mb-4 text-sm text-text">{b.description}</p>
                <BoardCounts id={b.id} />
                <dl className="mb-4 grid grid-cols-1 gap-2.5 text-sm">
                  <div>
                    <dt className="text-xs font-medium tracking-wide text-text-muted uppercase">Std 10 exam</dt>
                    <dd className="text-text">{b.exam}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium tracking-wide text-text-muted uppercase">Textbooks</dt>
                    <dd className="text-text">{b.textbooks}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium tracking-wide text-text-muted uppercase">Assessment</dt>
                    <dd className="text-text">{b.marking}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium tracking-wide text-text-muted uppercase">Medium of instruction</dt>
                    <dd className="mt-1 flex flex-wrap gap-1.5">
                      {b.mediums.map((m) => (
                        <Badge key={m} tone="neutral">
                          {m}
                        </Badge>
                      ))}
                    </dd>
                  </div>
                </dl>
                {Object.keys(b.subjectNotes).length ? (
                  <ul className="mb-4 flex flex-col gap-1.5 rounded-lg bg-surface-sunken p-3 text-xs text-text-muted">
                    {Object.entries(b.subjectNotes).map(([k, note]) => (
                      <li key={k}>
                        <span className="font-semibold text-text">{SUBJECTS.find((s) => s.id === k)?.name}:</span> {note}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <div className="mt-auto flex flex-wrap gap-2">
                  {!active ? (
                    <button
                      type="button"
                      onClick={() => setBoard(b.id)}
                      className="rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-surface-sunken"
                    >
                      Use this board
                    </button>
                  ) : null}
                  <Link
                    href={`/syllabus?board=${b.id}`}
                    onClick={() => setBoard(b.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-2 text-sm font-medium text-on-brand hover:bg-brand-strong"
                  >
                    View syllabus <ArrowRight aria-hidden size={16} />
                  </Link>
                </div>
              </article>
            </li>
          );
        })}
      </ul>

      <section aria-labelledby="matrix" className="mt-6 rounded-xl border border-border bg-surface p-4 shadow-xs sm:p-5">
        <h2 id="matrix" className="mb-1 text-base font-semibold">
          Subjects by class · {boardById(board)?.short}
        </h2>
        <p className="mb-4 text-xs text-text-muted">Chapters / questions available for each standard. Select a cell to open that syllabus.</p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-text-muted">
                <th scope="col" className="py-2 pr-3 font-medium">
                  Subject
                </th>
                {CLASSES.map((c) => (
                  <th key={c} scope="col" className="px-2 py-2 text-center font-medium">
                    Std {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {subjects.map((s) => (
                <tr key={s.id} className="border-b border-border last:border-0">
                  <th scope="row" className="py-2.5 pr-3 text-left font-medium">
                    <span className="flex items-center gap-2.5">
                      <SubjectIcon subject={s} size="sm" />
                      {s.name}
                    </span>
                  </th>
                  {CLASSES.map((c) => {
                    const syl = SYLLABI.find((x) => x.board === board && x.classNo === c && x.subject === s.id);
                    const q = ALL_QUESTIONS.filter((x) => x.board === board && x.classNo === c && x.subject === s.id).length;
                    return (
                      <td key={c} className="px-2 py-2.5 text-center">
                        {!syl ? (
                          <span className="text-text-muted" aria-label={`${s.name} is not taught in Std ${c}`}>
                            —
                          </span>
                        ) : (
                        <Link
                          href={`/syllabus?board=${board}&class=${c}&subject=${s.id}`}
                          className="inline-block rounded-md px-2 py-1 tabular-nums hover:bg-brand-soft hover:text-brand-strong"
                          aria-label={`${s.name}, Std ${c}: ${syl?.chapters.length ?? 0} chapters, ${q} questions`}
                        >
                          {syl?.chapters.length ?? 0} / <span className="text-text-muted">{q}</span>
                        </Link>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function BoardCounts({ id }: { id: (typeof BOARDS)[number]["id"] }) {
  const st = curriculumStats(id);
  const items = [
    ["Subjects", st.subjects],
    ["Chapters", st.chapters],
    ["Questions", st.questions],
    ["Textbook Qs", st.textbook],
  ] as const;
  return (
    <dl className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
      {items.map(([label, value]) => (
        <div key={label} className="rounded-lg bg-surface-sunken px-3 py-2">
          <dt className="text-[11px] font-medium tracking-wide text-text-muted uppercase">{label}</dt>
          <dd className="text-lg font-bold text-text tabular-nums">{value.toLocaleString("en-IN")}</dd>
        </div>
      ))}
    </dl>
  );
}
