import { useMemo, useState, type CSSProperties, type FormEvent } from "react";
import {
  Award,
  CalendarDays,
  ClipboardCheck,
  GraduationCap,
  Pencil,
  Plus,
  Search,
  Trash2,
  UserRound,
} from "lucide-react";
import { EmptyState, Modal, PageHeader, StatCard } from "@/components/ui";
import { useAuth } from "@/lib/auth";
import { useStore } from "@/lib/store";
import { SUBJECTS, type Student, type StudentResult } from "@/lib/types";
import { clamp, cn, formatDate, initials } from "@/lib/utils";

const GRADES = [5, 4, 3, 2, 1];
const EMPTY_FORM = { studentId: "", subject: "Matematika", grade: 5, comment: "", attendance: 95 };

function gradeTone(grade: number): string {
  if (grade >= 5) return "bg-emerald-50 text-emerald-700 ring-emerald-100";
  if (grade === 4) return "bg-blue-50 text-blue-700 ring-blue-100";
  if (grade === 3) return "bg-amber-50 text-amber-700 ring-amber-100";
  return "bg-rose-50 text-rose-700 ring-rose-100";
}

export default function ResultsPage() {
  const { data, hydrated, currentStudent, addResult, removeResult, updateStudent } = useStore();
  const { session } = useAuth();
  const isTeacher = session?.role === "admin";
  const results = data.results ?? [];

  const [scope, setScope] = useState<"academy" | "all">("academy");
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>();
  const [form, setForm] = useState(EMPTY_FORM);

  const academyStudents = useMemo(
    () => data.students.filter((s) => s.className.toLocaleLowerCase() === "academy"),
    [data.students],
  );
  const listedStudents = useMemo(
    () =>
      (scope === "academy" ? academyStudents : data.students).filter((s) =>
        `${s.firstName} ${s.lastName} ${s.className}`.toLowerCase().includes(query.toLowerCase().trim()),
      ),
    [scope, academyStudents, data.students, query],
  );

  const myResults = useMemo(
    () => results.filter((r) => r.studentId === currentStudent?.id),
    [results, currentStudent?.id],
  );
  const myAverage = myResults.length
    ? (myResults.reduce((sum, r) => sum + r.grade, 0) / myResults.length).toFixed(1)
    : "—";

  const recorded = useMemo(() => {
    if (isTeacher) {
      const ids = new Set(listedStudents.map((s) => s.id));
      return results.filter((r) => ids.has(r.studentId));
    }
    return myResults;
  }, [isTeacher, listedStudents, results, myResults]);

  function averageFor(studentId: string): string {
    const rows = results.filter((r) => r.studentId === studentId);
    return rows.length ? (rows.reduce((sum, r) => sum + r.grade, 0) / rows.length).toFixed(1) : "—";
  }

  function openAdd(student?: Student, existing?: StudentResult) {
    const target = student ?? data.students.find((s) => s.id === existing?.studentId);
    setEditingId(existing?.id);
    setForm({
      studentId: target?.id ?? academyStudents[0]?.id ?? data.students[0]?.id ?? "",
      subject: existing?.subject ?? "Matematika",
      grade: existing?.grade ?? 5,
      comment: existing?.comment ?? "",
      attendance: target?.attendance ?? 95,
    });
    setModalOpen(true);
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!isTeacher || !form.studentId) return;
    const student = data.students.find((s) => s.id === form.studentId);
    if (!student) return;
    addResult(
      {
        studentId: student.id,
        firstName: student.firstName,
        lastName: student.lastName,
        className: student.className,
        subject: form.subject,
        grade: clamp(Number(form.grade), 1, 5),
        comment: form.comment.trim() || "Izoh yo'q",
      },
      editingId,
    );
    const attendance = clamp(Number(form.attendance));
    if (attendance !== student.attendance) {
      updateStudent({ ...student, attendance });
    }
    setModalOpen(false);
    setEditingId(undefined);
  }

  return (
    <div>
      <PageHeader
        title="Natijalar"
        description={
          isTeacher
            ? "O'quvchilarning baho va natijalarini ko'ring, yozing va tahrirlang. Ma'lumotlar MongoDB da saqlanadi."
            : "O'qituvchi yozgan baholaringiz va izohlar shu yerda ko'rinadi."
        }
        icon={Award}
        actions={
          isTeacher
            ? <button onClick={() => openAdd(academyStudents[0])} className="btn-primary"><Plus className="h-4 w-4" /> Natija yozish</button>
            : undefined
        }
      />

      {isTeacher ? (
        <>
          <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard index={0} label="Academy o'quvchilari" value={String(academyStudents.length)} hint="Siz kiritgan ro'yxat" icon={UserRound} tone="blue" />
            <StatCard index={1} label="Yozilgan natijalar" value={String(results.length)} hint="Barcha o'quvchilar bo'yicha" icon={ClipboardCheck} tone="emerald" />
            <StatCard index={2} label="O'rtacha baho" value={results.length ? (results.reduce((s, r) => s + r.grade, 0) / results.length).toFixed(1) : "—"} hint="5 ballik tizimda" icon={GraduationCap} tone="violet" />
            <StatCard index={3} label="Jami o'quvchilar" value={String(data.students.length)} hint="Tizimdagi barcha profillar" icon={Award} tone="amber" />
          </div>

          <div className="card mb-5 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-2">
                <button
                  onClick={() => setScope("academy")}
                  className={cn("rounded-xl px-4 py-2 text-xs font-bold transition", scope === "academy" ? "bg-navy-600 text-white shadow-soft" : "bg-slate-50 text-slate-500 hover:bg-navy-50")}
                >
                  Academy ({academyStudents.length})
                </button>
                <button
                  onClick={() => setScope("all")}
                  className={cn("rounded-xl px-4 py-2 text-xs font-bold transition", scope === "all" ? "bg-navy-600 text-white shadow-soft" : "bg-slate-50 text-slate-500 hover:bg-navy-50")}
                >
                  Barcha o'quvchilar ({data.students.length})
                </button>
              </div>
              <div className="relative flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="O'quvchi qidirish..."
                  className="w-48 bg-transparent text-sm outline-none placeholder:text-slate-400"
                />
              </div>
            </div>
          </div>

          {listedStudents.length === 0 ? (
            <div className="card mb-6"><EmptyState icon={UserRound} title="O'quvchi topilmadi" description="Qidiruv yoki filtrni o'zgartiring." /></div>
          ) : (
            <div className="mb-6 grid grid-cols-1 gap-3 xl:grid-cols-2">
              {listedStudents.map((student, i) => {
                const rows = results.filter((r) => r.studentId === student.id);
                return (
                  <div
                    key={student.id}
                    className="card card-hover animate-fade-up flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
                    style={{ animationDelay: `${i * 25}ms` } as CSSProperties}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-xs font-bold text-white", student.color)}>
                        {initials(student.firstName, student.lastName || "O")}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-ink">{student.firstName} {student.lastName}</p>
                        <p className="mt-0.5 text-[11px] text-slate-400">{student.className} · Davomat {student.attendance}% · {rows.length} ta natija</p>
                        {rows.length > 0 && (
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            {rows.slice(0, 4).map((r) => (
                              <span key={r.id} className={cn("chip ring-1 ring-inset text-[10px]", gradeTone(r.grade))}>
                                {r.subject.split(" ")[0]}: {r.grade}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <div className="text-right">
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">O'rtacha</p>
                        <p className="text-lg font-extrabold text-navy-700">{averageFor(student.id)}</p>
                      </div>
                      <button onClick={() => openAdd(student)} className="btn-soft px-3 py-2 text-xs">
                        <Plus className="h-3.5 w-3.5" /> Natija yozish
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div>
            <h3 className="section-title mb-1">Yozilgan natijalar</h3>
            <p className="mb-4 text-xs text-slate-500">{recorded.length} ta natija · tahrirlash yoki o'chirish mumkin</p>
            {recorded.length === 0 ? (
              <div className="card"><EmptyState icon={ClipboardCheck} title="Hali natija yozilmagan" description="O'quvchi qatoridagi «Natija yozish» tugmasidan foydalaning." /></div>
            ) : (
              <div className="card overflow-hidden">
                <div className="divide-y divide-slate-100">
                  {recorded.map((r) => (
                    <div key={r.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5 transition hover:bg-slate-50/60">
                      <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ring-1 ring-inset", gradeTone(r.grade))}>{r.grade}</span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-ink">{r.firstName} {r.lastName} <span className="font-medium text-slate-400">· {r.subject}</span></p>
                        <p className="mt-0.5 text-xs text-slate-500">{r.comment}</p>
                      </div>
                      <span className="hidden items-center gap-1 text-[11px] text-slate-400 sm:flex"><CalendarDays className="h-3.5 w-3.5" />{hydrated && formatDate(r.date)}</span>
                      <div className="flex items-center gap-1">
                        <button onClick={() => openAdd(undefined, r)} className="rounded-lg p-2 text-slate-400 transition hover:bg-navy-50 hover:text-navy-600" aria-label="Tahrirlash"><Pencil className="h-4 w-4" /></button>
                        <button onClick={() => { if (window.confirm("Bu natijani o'chirishni xohlaysizmi?")) removeResult(r.id); }} className="rounded-lg p-2 text-slate-300 transition hover:bg-rose-50 hover:text-rose-500" aria-label="O'chirish"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </>
      ) : (
        <>
          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard index={0} label="O'rtacha baho" value={`${myAverage}/5`} hint="O'qituvchi baholari" icon={GraduationCap} tone="blue" />
            <StatCard index={1} label="Natijalar soni" value={String(myResults.length)} hint="Yozilgan baholar" icon={ClipboardCheck} tone="emerald" />
            <StatCard index={2} label="Davomat" value={`${currentStudent?.attendance ?? 0}%`} hint="Darslarga qatnashish" icon={Award} tone="violet" />
          </div>
          {myResults.length === 0 ? (
            <div className="card"><EmptyState icon={Award} title="Hali baholar yo'q" description="O'qituvchi natija yozganda shu yerda paydo bo'ladi." /></div>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
              {myResults.map((r, i) => (
                <div key={r.id} className="card animate-fade-up p-5" style={{ animationDelay: `${i * 50}ms` } as CSSProperties}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{r.subject}</p>
                      <p className="mt-1 text-3xl font-extrabold text-ink">{r.grade}<span className="text-sm font-semibold text-slate-400">/5</span></p>
                    </div>
                    <span className={cn("chip ring-1 ring-inset", gradeTone(r.grade))}>Baho</span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-500">{r.comment}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-400">
                    <span>{r.teacher}</span>
                    <span>{hydrated && formatDate(r.date)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? "Natijani tahrirlash" : "Natija yozish"} description="Baho, izoh va davomatni saqlang.">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="label">O'quvchi</label>
            <select
              className="input"
              required
              disabled={Boolean(editingId)}
              value={form.studentId}
              onChange={(e) => {
                const student = data.students.find((s) => s.id === e.target.value);
                setForm({ ...form, studentId: e.target.value, attendance: student?.attendance ?? 95 });
              }}
            >
              {academyStudents.map((s) => <option key={s.id} value={s.id}>{s.firstName} {s.lastName} · Academy</option>)}
              {data.students.filter((s) => !academyStudents.some((a) => a.id === s.id)).map((s) => (
                <option key={s.id} value={s.id}>{s.firstName} {s.lastName} · {s.className}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Fan</label>
              <select className="input" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
                {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Davomat (%)</label>
              <input type="number" min={0} max={100} className="input" value={form.attendance} onChange={(e) => setForm({ ...form, attendance: Number(e.target.value) })} />
            </div>
          </div>
          <div>
            <label className="label">Baho (1–5)</label>
            <div className="flex gap-2">
              {GRADES.map((g) => (
                <button
                  type="button"
                  key={g}
                  onClick={() => setForm({ ...form, grade: g })}
                  className={cn("flex-1 rounded-xl border py-2.5 text-sm font-extrabold transition", form.grade === g ? "border-navy-400 bg-navy-600 text-white" : "border-slate-200 text-slate-500 hover:bg-slate-50")}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="label">Izoh</label>
            <textarea className="input min-h-24 resize-none" value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} placeholder="Masalan: Darsda faol qatnashdi, mashqlarni to'g'ri bajardi..." />
          </div>
          <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-ghost">Bekor qilish</button>
            <button type="submit" className="btn-primary"><Plus className="h-4 w-4" /> Saqlash</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
