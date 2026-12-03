"use client";

import type { AppNotification, ApplicationRow, AuditEntry, MyClass, Page, StudentDetail, Transfer } from "@yadunex/api-client";
import { Badge, Card, ColumnChart, DonutChart, EmptyState, LineChart, PageHeader, ProgressList, Skeleton, StatCard } from "@yadunex/ui";
import { ArrowUpRight, Bell, BookOpen, CheckCircle2, ClipboardCheck, FileQuestion, GraduationCap, Inbox, Layers, Target, Users } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useMemo, useState } from "react";
import { PillSelect, useBoard, SubjectIcon } from "@/components/learning";
import { BOARDS, CLASSES, boardById, curriculumStats, questionsFor, subjectsForBoard, syllabiFor } from "@/lib/curriculum";
import { api } from "@/lib/api";
import { useApp } from "@/lib/context";
import { useLoad } from "@/lib/hooks";
import { timeAgo } from "@/lib/time";

interface StudentStats {
  active: number;
  unplaced: number;
  by_status: Record<string, number>;
  by_level: { label: string; value: number }[];
  admissions_by_month: { month: string; value: number }[];
}
interface ApplicationStats {
  by_status: Record<string, number>;
  awaiting_review: number;
  received_by_week: { week: string; value: number }[];
}

const none = <T,>(v: T) => Promise.resolve(v);
const link = (href: string, children: ReactNode, className: string) => (
  <Link href={href} className={className}>
    {children}
  </Link>
);
/** "Grade 7", "Std 7", "Class VII-A"… → 7, only for the standards this portal covers (6–10). */
const ROMAN: Record<string, number> = { VI: 6, VII: 7, VIII: 8, IX: 9, X: 10 };
function stdOf(label: string): number | null {
  const n = label.match(/\b(10|[6-9])\b/)?.[1] ?? null;
  if (n) return Number(n);
  const r = label.match(/\b(VIII|VII|VI|IX|X)\b/)?.[1];
  return r ? ROMAN[r]! : null;
}

/** Role-aware dashboard: every tile, list and chart appears only when the person holds the permission behind it. */
export default function Dashboard() {
  const { me, can } = useApp();
  const studentsOn = !!me.modules?.students?.enabled;
  const admissionsOn = !!me.modules?.admissions?.enabled;
  const family = (me.roles ?? []).some((r) => ["guardian", "student"].includes(r.role_code));
  const staffView = studentsOn && can("students.student.view") && !family;
  const canApproveTransfers = studentsOn && can("students.transfer.approve");
  const canReviewApps = admissionsOn && can("admissions.application.update");

  const studentStats = useLoad(() => (staffView ? api.get<StudentStats>("/students/stats") : none(null)), [staffView]);
  const appStats = useLoad(
    () => (admissionsOn && can("admissions.application.view") ? api.get<ApplicationStats>("/admissions/stats") : none(null)),
    [admissionsOn],
  );
  const transfers = useLoad(
    () => (canApproveTransfers ? api.get<Page<Transfer>>("/students/transfers", { status: "requested", page_size: 5 }) : none(null)),
    [canApproveTransfers],
  );
  const applications = useLoad(
    () => (canReviewApps ? api.get<Page<ApplicationRow>>("/admissions/applications", { status: "submitted", page_size: 5 }) : none(null)),
    [canReviewApps],
  );
  const notifications = useLoad(() => api.get<{ data: AppNotification[]; unread: number }>("/me/notifications", { limit: 5 }), []);
  const audit = useLoad(() => (can("audit.log.view") ? api.get<Page<AuditEntry>>("/audit/logs", { page_size: 6 }) : none(null)), []);
  const children = useLoad(() => (studentsOn && family ? api.get<Page<StudentDetail>>("/students/me") : none(null)), [studentsOn, family]);
  const teaching = useLoad(
    () => (me.modules?.academics?.enabled && can("academics.teaching.view") && (me.roles ?? []).some((r) => r.role_code === "teacher")
      ? api.get<{ data: unknown[] }>("/academics/me/teaching")
      : none(null)),
    [],
  );

  const registers = useLoad(
    () => (me.modules?.attendance?.enabled && can("attendance.record.create") ? api.get<{ data: MyClass[] }>("/attendance/my-classes") : none(null)),
    [],
  );
  const pendingTransfers = transfers.data?.data ?? [];
  const pendingApps = applications.data?.data ?? [];
  const pendingTotal = (transfers.data?.page?.total ?? pendingTransfers.length) + (applications.data?.page?.total ?? pendingApps.length);
  const today = new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });

  const [board, setBoard] = useBoard();
  const STATS = useMemo(() => curriculumStats(board), [board]);
  const ALL_QUESTIONS = useMemo(() => questionsFor(board), [board]);
  const SYLLABI = useMemo(() => syllabiFor(board), [board]);
  const SUBJECTS = useMemo(() => subjectsForBoard(board), [board]);
  const [lineSubject, setLineSubject] = useState("all");
  const [donutClass, setDonutClass] = useState("all");
  const [barSubject, setBarSubject] = useState("all");
  const byClass = useMemo(
    () => CLASSES.map((c) => ({ label: `Std ${c}`, value: ALL_QUESTIONS.filter((q) => q.classNo === c && (lineSubject === "all" || q.subject === lineSubject)).length })),
    [lineSubject, ALL_QUESTIONS],
  );
  const byType = useMemo(() => {
    const qs = ALL_QUESTIONS.filter((q) => donutClass === "all" || q.classNo === Number(donutClass));
    return [
      { label: "MCQ", value: qs.filter((q) => q.type === "mcq").length },
      { label: "Short answer", value: qs.filter((q) => q.type === "short").length },
      { label: "Long answer", value: qs.filter((q) => q.type === "long").length },
    ];
  }, [donutClass, ALL_QUESTIONS]);
  const chaptersByClass = useMemo(
    () =>
      CLASSES.map((c) => ({
        label: `Std ${c}`,
        value: SYLLABI.filter((s) => s.classNo === c && (barSubject === "all" || s.subject === barSubject)).reduce((n, s) => n + s.chapters.length, 0),
      })),
    [barSubject, SYLLABI],
  );
  // Live enrolment, folded into Std 6–10 (other grades are outside this portal's scope).
  const studentsByStd = useMemo(() => {
    const levels = studentStats.data?.by_level ?? [];
    const counts = new Map<number, number>();
    for (const l of levels) {
      const n = stdOf(l.label);
      if (n) counts.set(n, (counts.get(n) ?? 0) + l.value);
    }
    return counts.size ? CLASSES.map((c) => ({ label: `Std ${c}`, value: counts.get(c) ?? 0 })) : null;
  }, [studentStats.data]);
  const studentsInRange = studentsByStd ? studentsByStd.reduce((n, d) => n + d.value, 0) : null;

  return (
    <>
      <PageHeader
        title={`Welcome${me.profile?.display_name ? `, ${me.profile.display_name.split(" ")[0]}` : ""}`}
        subtitle={`Track syllabus, question bank and class performance for Std 6–10 · ${boardById(board)?.short} · ${today}`}
        actions={
          <PillSelect label="Board" value={board} onChange={(v) => setBoard(v as typeof board)}>
            {BOARDS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.short}
              </option>
            ))}
          </PillSelect>
        }
      />

      <section aria-label="Key figures" className="mb-5 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-4">
        {staffView ? (
          <StatCard
            label="Students (Std 6–10)"
            icon={<Users size={24} strokeWidth={1.75} />}
            accent="blue"
            value={studentStats.data ? (studentsInRange ?? studentStats.data.active).toLocaleString() : <Skeleton className="h-8 w-20" />}
            hint={studentStats.data ? (studentStats.data.unplaced ? `${studentStats.data.unplaced} not yet in a section` : "All placed in sections") : undefined}
            href="/students"
            renderLink={link}
          />
        ) : (
          <StatCard label="Subjects" icon={<BookOpen size={24} strokeWidth={1.75} />} accent="blue" value={STATS.subjects} hint={`${boardById(board)?.short} · Std 6–10`} href="/boards" renderLink={link} />
        )}
        <StatCard
          label="Question bank"
          icon={<FileQuestion size={24} strokeWidth={1.75} />}
          accent="green"
          value={STATS.questions.toLocaleString()}
          hint={`${STATS.textbook.toLocaleString()} textbook + practice, with model answers`}
          href="/questions"
          renderLink={link}
        />
        <StatCard
          label="Learn notes"
          icon={<Target size={24} strokeWidth={1.75} />}
          accent="violet"
          value={STATS.notes}
          hint="Chapter summaries, key points & full forms"
          href="/learn"
          renderLink={link}
        />
        <StatCard
          label="Chapters"
          icon={<Layers size={24} strokeWidth={1.75} />}
          accent="amber"
          value={STATS.chapters}
          hint={`${STATS.subjects} subjects · Std 6–10`}
          href="/syllabus"
          renderLink={link}
        />
      </section>

      <div className="mb-5 grid grid-cols-1 gap-5 xl:grid-cols-5">
        <Card className="xl:col-span-3">
          <LineChart
            title="Questions by class"
            description={lineSubject === "all" ? "All subjects" : SUBJECTS.find((x) => x.id === lineSubject)?.name}
            data={byClass}
            valueLabel="Questions"
            actions={
              <PillSelect label="Subject for questions by class" value={lineSubject} onChange={setLineSubject}>
                <option value="all">All subjects</option>
                {SUBJECTS.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.name}
                  </option>
                ))}
              </PillSelect>
            }
          />
        </Card>
        <Card className="xl:col-span-2">
          <DonutChart
            title="Questions by type"
            description={donutClass === "all" ? "Std 6–10" : `Std ${donutClass}`}
            data={byType}
            valueLabel="Questions"
            actions={
              <PillSelect label="Class for questions by type" value={donutClass} onChange={setDonutClass}>
                <option value="all">All classes</option>
                {CLASSES.map((c) => (
                  <option key={c} value={c}>
                    Std {c}
                  </option>
                ))}
              </PillSelect>
            }
          />
        </Card>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-3">
        <Card>
          <ColumnChart
            title="Chapters by class"
            description={barSubject === "all" ? "All subjects" : SUBJECTS.find((x) => x.id === barSubject)?.name}
            data={chaptersByClass}
            valueLabel="Chapters"
            height={200}
            actions={
              <PillSelect label="Subject for chapters by class" value={barSubject} onChange={setBarSubject}>
                <option value="all">All subjects</option>
                {SUBJECTS.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.name}
                  </option>
                ))}
              </PillSelect>
            }
          />
        </Card>
        <Card
          title={studentsByStd ? "Students by class" : "Questions by difficulty"}
          subtitle={studentsByStd ? "Active students placed in a section" : "Share of the question bank"}
        >
          {studentsByStd ? (
            <ProgressList data={studentsByStd} format={(v, pct) => `${v.toLocaleString()} · ${pct}%`} />
          ) : (
            <ProgressList
              data={[
                { label: "Basic", value: STATS.byDifficulty.basic },
                { label: "Moderate", value: STATS.byDifficulty.moderate },
                { label: "Hard", value: STATS.byDifficulty.hard },
              ]}
            />
          )}
        </Card>
        <Card
          title="Subjects overview"
          className="lg:col-span-2 xl:col-span-1"
          actions={
            <Link href="/syllabus" className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline">
              Syllabus <ArrowUpRight aria-hidden size={14} />
            </Link>
          }
        >
          <div className="-mx-1 max-h-80 overflow-auto" tabIndex={0} role="region" aria-label="Subjects overview, scrollable">
            <table className="w-full text-sm">
              <thead className="sticky top-0 z-10">
                <tr className="bg-surface-sunken text-left text-xs text-text-muted">
                  <th scope="col" className="rounded-l-md px-2 py-2 font-medium">
                    Subject
                  </th>
                  <th scope="col" className="px-2 py-2 text-right font-medium">
                    Questions
                  </th>
                  <th scope="col" className="rounded-r-md px-2 py-2 text-right font-medium">
                    Coverage
                  </th>
                </tr>
              </thead>
              <tbody>
                {STATS.bySubject.map((r) => (
                  <tr key={r.subject.id} className="border-b border-border last:border-0">
                    <th scope="row" className="px-2 py-2 text-left font-medium">
                      <Link href={`/questions?subject=${r.subject.id}`} className="flex items-center gap-2.5 hover:text-brand">
                        <SubjectIcon subject={r.subject} size="sm" />
                        <span className="min-w-0">
                          <span className="block truncate">{r.subject.name}</span>
                          <span className="block text-xs font-normal text-text-muted">{r.chapters} chapters</span>
                        </span>
                      </Link>
                    </th>
                    <td className="px-2 py-2 text-right tabular-nums">{r.questions}</td>
                    <td className="px-2 py-2 text-right font-semibold tabular-nums text-success">{r.chapters ? Math.round((r.covered / r.chapters) * 100) : 0}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {appStats.data || canApproveTransfers || (registers.data && registers.data.data.length) || teaching.data ? (
        <section aria-label="School operations" className="mb-6 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-4">
          {appStats.data ? (
            <StatCard
              label="Applications awaiting review"
              icon={<Inbox size={22} />}
              accent="amber"
              value={appStats.data.awaiting_review}
              hint={`${appStats.data.by_status.enrolled ?? 0} enrolled so far`}
              href="/admissions"
              renderLink={link}
            />
          ) : null}
          {canApproveTransfers ? (
            <StatCard
              label="Transfers to approve"
              icon={<ClipboardCheck size={22} />}
              accent="violet"
              value={transfers.data ? (transfers.data.page?.total ?? pendingTransfers.length) : <Skeleton className="h-7 w-10" />}
              href="/students"
              renderLink={link}
            />
          ) : null}
          {registers.data && registers.data.data.length ? (
            <StatCard
              label="Registers to take today"
              icon={<ClipboardCheck size={22} />}
              accent="green"
              value={registers.data.data.filter((r) => !r.taken).length}
              hint={`${registers.data.data.filter((r) => r.taken).length} of ${registers.data.data.length} done`}
              href="/attendance"
              renderLink={link}
            />
          ) : null}
          {teaching.data ? (
            <StatCard label="Classes you teach" icon={<GraduationCap size={22} />} accent="blue" value={teaching.data.data.length} href="/timetable" renderLink={link} />
          ) : null}
          <StatCard
            label="Unread notifications"
            icon={<Bell size={22} />}
            accent="blue"
            value={notifications.data ? notifications.data.unread : <Skeleton className="h-7 w-10" />}
            href="/notifications"
            renderLink={link}
          />
        </section>
      ) : null}

      {children.data && children.data.data.length > 0 ? (
        <div className="mb-6">
          <Card title={(me.roles ?? []).some((r) => r.role_code === "guardian") ? "My children" : "My record"}>
            <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {children.data.data.map((s) => (
                <li key={s.id} className="rounded-md border border-border p-3">
                  <Link className="font-medium text-brand hover:underline" href={`/students/${s.id}`}>
                    {s.profile.display_name}
                  </Link>
                  <p className="text-sm text-text-muted">{s.current ? `${s.current.section} · roll ${s.current.roll_no} · ${s.current.academic_year}` : "Not enrolled"}</p>
                  {me.modules?.attendance?.enabled ? (
                    <Link className="mt-1 inline-block text-sm text-brand hover:underline" href={`/attendance/students/${s.id}`}>
                      Attendance
                    </Link>
                  ) : null}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-6 xl:col-span-2">
          {canApproveTransfers || canReviewApps ? (
            <Card title="Waiting for you" actions={pendingTotal ? <Badge tone="warning">{pendingTotal}</Badge> : null}>
              {!transfers.data && !applications.data ? (
                <Skeleton className="h-16 w-full" />
              ) : pendingTotal === 0 ? (
                <EmptyState icon={<CheckCircle2 size={28} />} title="Nothing to approve">
                  New transfer requests and applications show up here.
                </EmptyState>
              ) : (
                <ul className="divide-y divide-border">
                  {pendingTransfers.map((t) => (
                    <li key={t.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                      <div>
                        <p className="text-sm font-medium">Transfer: {t.student_name}</p>
                        <p className="text-xs text-text-muted">
                          {t.from_section} → {t.to_section_name} · {timeAgo(t.created_at)}
                        </p>
                      </div>
                      <Link href={`/students/${t.student_id}`} className="text-sm text-brand hover:underline">
                        Review
                      </Link>
                    </li>
                  ))}
                  {pendingApps.map((a) => (
                    <li key={a.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                      <div>
                        <p className="text-sm font-medium">
                          Application: {a.first_name} {a.last_name}
                        </p>
                        <p className="text-xs text-text-muted">
                          {a.application_no} · {a.program_level} · {timeAgo(a.created_at)}
                        </p>
                      </div>
                      <Link href={`/admissions?application=${a.id}`} className="text-sm text-brand hover:underline">
                        Review
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          ) : null}

          {can("audit.log.view") ? (
            <Card
              title="Recent activity"
              actions={
                <Link href="/audit" className="text-sm text-brand hover:underline">
                  Audit log
                </Link>
              }
            >
              {audit.data ? (
                <ul className="divide-y divide-border text-sm">
                  {audit.data.data.map((e) => (
                    <li key={e.id} className="flex justify-between gap-3 py-2">
                      <span className="font-mono text-xs">{e.action}</span>
                      <time className="shrink-0 text-xs text-text-muted" dateTime={e.occurred_at}>
                        {timeAgo(e.occurred_at)}
                      </time>
                    </li>
                  ))}
                </ul>
              ) : (
                <Skeleton className="h-24 w-full" />
              )}
            </Card>
          ) : null}
        </div>

        <div className="flex flex-col gap-6">
          <Card
            title="Notifications"
            actions={
              <Link href="/notifications" className="text-sm text-brand hover:underline">
                View all
              </Link>
            }
          >
            {!notifications.data ? (
              <Skeleton className="h-20 w-full" />
            ) : notifications.data.data.length === 0 ? (
              <p className="text-sm text-text-muted">You&apos;re all caught up.</p>
            ) : (
              <ul className="flex flex-col gap-3">
                {notifications.data.data.map((n) => (
                  <li key={n.id} className="text-sm">
                    {n.link ? (
                      <Link href={n.link} className={`hover:underline ${n.read_at ? "" : "font-medium"}`}>
                        {n.title}
                      </Link>
                    ) : (
                      <span className={n.read_at ? "" : "font-medium"}>{n.title}</span>
                    )}
                    <p className="text-xs text-text-muted">{timeAgo(n.created_at)}</p>
                  </li>
                ))}
              </ul>
            )}
          </Card>
          <Card title="Your access">
            <ul className="flex flex-col gap-2 text-sm">
              {(me.roles ?? [])
                .filter((r, i, all) => all.findIndex((x) => x.role === r.role && x.scope.name === r.scope.name) === i)
                .map((r) => (
                <li key={r.assignment_id} className="flex items-center justify-between gap-2">
                  <span className="font-medium">{r.role}</span>
                  <Badge tone="info">{r.scope.type === "institute" ? "Whole institute" : r.scope.name}</Badge>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </>
  );
}
