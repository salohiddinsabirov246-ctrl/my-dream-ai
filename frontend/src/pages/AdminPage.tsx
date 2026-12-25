
import { useState, type CSSProperties, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Newspaper,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
  Users,
} from "lucide-react";
import { EmptyState, Modal, PageHeader, StatCard } from "@/components/ui";
import { useAuth } from "@/lib/auth";
import { useStore } from "@/lib/store";
import { DAYS, SUBJECTS, type NewsCategory, type Priority, type Student, type Subject } from "@/lib/types";
import { cn, dateOffset, formatDate, initials, subjectStyle } from "@/lib/utils";

type Tab = "overview" | "students" | "homework" | "schedule" | "news";

const TABS: Array<{ id: Tab; label: string; icon: typeof Users }> = [
  { id: "overview", label: "Umumiy", icon: LayoutDashboard },
  { id: "students", label: "O'quvchilar", icon: Users },
  { id: "homework", label: "Vazifalar", icon: ClipboardList },
  { id: "schedule", label: "Dars jadvali", icon: CalendarDays },
  { id: "news", label: "Yangiliklar", icon: Newspaper },
];

const EMPTY_HOMEWORK = { title: "", subject: "Matematika" as Subject, description: "", dueDate: dateOffset(1), priority: "o'rta" as Priority };
const EMPTY_SCHEDULE = { day: 0, subject: "Matematika" as Subject, teacher: "", start: "08:30", end: "09:45", room: "" };
const EMPTY_NEWS = { title: "", body: "", category: "e'lon" as NewsCategory, author: "Ma'muriyat" };
const EMPTY_STUDENT = { firstName: "", lastName: "", className: "8-A", attendance: 95 };

export default function AdminPage() {
  const {
    data,
    addHomework, removeHomework,
    addSchedule, updateSchedule, removeSchedule,
    addNews, removeNews,
    addStudent, removeStudent,
  } = useStore();
  const { session, logout } = useAuth();

  const [tab, setTab] = useState<Tab>("overview");
  const [homeworkOpen, setHomeworkOpen] = useState(false);
  const [homeworkForm, setHomeworkForm] = useState(EMPTY_HOMEWORK);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [scheduleForm, setScheduleForm] = useState({ ...EMPTY_SCHEDULE, id: "" });
  const [newsOpen, setNewsOpen] = useState(false);
  const [newsForm, setNewsForm] = useState(EMPTY_NEWS);
  const [studentOpen, setStudentOpen] = useState(false);
  const [studentForm, setStudentForm] = useState(EMPTY_STUDENT);

  function saveHomework(e: FormEvent) {
    e.preventDefault();
    if (!homeworkForm.title.trim()) return;
    addHomework({ ...homeworkForm, description: homeworkForm.description.trim() || "Tavsif qo'shilmagan" });
    setHomeworkForm(EMPTY_HOMEWORK);
    setHomeworkOpen(false);
  }

  function saveSchedule(e: FormEvent) {
    e.preventDefault();
    if (!scheduleForm.teacher.trim() || !scheduleForm.room.trim()) return;
    const payload = { day: Number(scheduleForm.day), subject: scheduleForm.subject, teacher: scheduleForm.teacher.trim(), start: scheduleForm.start, end: scheduleForm.end, room: scheduleForm.room.trim() };
    if (scheduleForm.id) updateSchedule({ id: scheduleForm.id, ...payload });
    else addSchedule(payload);
    setScheduleOpen(false);
    setScheduleForm({ ...EMPTY_SCHEDULE, id: "" });
  }

  function saveNews(e: FormEvent) {
    e.preventDefault();
    if (!newsForm.title.trim() || !newsForm.body.trim()) return;
    addNews({ ...newsForm, date: dateOffset(0) });
    setNewsForm(EMPTY_NEWS);
    setNewsOpen(false);
  }

  function saveStudent(e: FormEvent) {
    e.preventDefault();
    if (!studentForm.firstName.trim() || !studentForm.lastName.trim()) return;
    addStudent({ ...studentForm, attendance: Math.min(100, Math.max(0, Number(studentForm.attendance))) });
    setStudentForm(EMPTY_STUDENT);
    setStudentOpen(false);
  }

  if (session?.role !== "admin") {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="w-full max-w-md animate-scale-in">
          <div className="hero-gradient relative overflow-hidden rounded-3xl p-8 text-center text-white shadow-float">
            <div className="grid-pattern pointer-events-none absolute inset-0 opacity-60" />
            <div className="relative">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur">
                <ShieldCheck className="h-8 w-8 text-cyan-300" />
              </div>
              <h2 className="mt-5 text-2xl font-extrabold">Admin panel</h2>
              <p className="mt-2 text-sm text-blue-100/75">
                Bu bo'lim faqat administratorlar uchun. Ustoz sifatida qayta kiring.
              </p>
            </div>
          </div>
          <div className="card mt-4 p-6 text-center">
            <p className="text-sm text-slate-600">
              Hozirgi sessiya: <b>{session?.role === "student" ? "O'quvchi" : "Yo'q"}</b>
            </p>
            <button
              data-testid="logout"
              onClick={logout}
              className="btn-primary mt-4 w-full"
            >
              <LogOut className="h-4 w-4" /> Admin sifatida kirish
            </button>
            <Link to="/" className="mt-3 block text-xs font-semibold text-navy-600 hover:text-navy-800">
              Bosh sahifaga qaytish
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const pending = data.homework.filter((h) => !h.completed).length;

  return (
    <div>
      <PageHeader
        title="Admin panel"
        description="O'quvchilar, uy vazifalari, dars jadvali va maktab yangiliklarini bitta joydan boshqaring."
        icon={ShieldCheck}
        actions={
          <span className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 ring-1 ring-emerald-100">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Admin rejimi faol
          </span>
        }
      />

      <div className="mb-5 flex gap-1.5 overflow-x-auto rounded-2xl border border-slate-100 bg-white p-1.5 shadow-card">
        {TABS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={cn(
                "flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm",
                tab === item.id ? "bg-navy-600 text-white shadow-soft" : "text-slate-500 hover:bg-slate-50 hover:text-navy-700",
              )}
            >
              <Icon className="h-4 w-4" /> {item.label}
            </button>
          );
        })}
      </div>

      {tab === "overview" && (
        <div className="animate-fade-up space-y-6">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard index={0} label="O'quvchilar" value={String(data.students.length)} hint="Ro'yxatda" icon={Users} tone="blue" />
            <StatCard index={1} label="Vazifalar" value={String(data.homework.length)} hint={`${pending} ta kutmoqda`} icon={ClipboardList} tone="emerald" />
            <StatCard index={2} label="Dars jadvali" value={String(data.schedule.length)} hint="Haftalik darslar" icon={CalendarDays} tone="violet" />
            <StatCard index={3} label="Yangiliklar" value={String(data.news.length)} hint="E'lon qilingan" icon={Newspaper} tone="amber" />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TABS.filter((t) => t.id !== "overview").map((item, i) => {
              const Icon = item.icon;
              return (
                <button key={item.id} onClick={() => setTab(item.id)} className="card card-hover animate-fade-up flex items-center gap-3 p-5 text-left" style={{ animationDelay: `${i * 60}ms` } as CSSProperties}>
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-50 text-navy-600"><Icon className="h-5 w-5" /></span>
                  <span className="flex-1 text-sm font-bold text-ink">{item.label}</span>
                  <Plus className="h-4 w-4 text-slate-300" />
                </button>
              );
            })}
          </div>
          <div className="card p-6">
            <h3 className="section-title mb-4">So'nggi harakatlar</h3>
            <div className="space-y-3">
              {data.news.slice(0, 3).map((n) => (
                <div key={n.id} className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3">
                  <Newspaper className="h-4 w-4 text-navy-500" />
                  <p className="flex-1 truncate text-xs font-semibold text-ink">{n.title}</p>
                  <span className="text-[11px] text-slate-400">{formatDate(n.date)}</span>
                </div>
              ))}
              {data.homework.slice(0, 2).map((h) => (
                <div key={h.id} className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3">
                  <ClipboardList className="h-4 w-4 text-violet-500" />
                  <p className="flex-1 truncate text-xs font-semibold text-ink">{h.title}</p>
                  <span className="text-[11px] text-slate-400">{formatDate(h.dueDate)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "students" && (
        <section className="animate-fade-up">
          <div className="mb-4 flex items-center justify-between">
            <div><h3 className="section-title">O'quvchilar ro'yxati</h3><p className="mt-0.5 text-xs text-slate-500">{data.students.length} ta o'quvchi ro'yxatda</p></div>
            <button onClick={() => setStudentOpen(true)} className="btn-primary"><Plus className="h-4 w-4" /> O'quvchi qo'shish</button>
          </div>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-400">
                  <tr><th className="px-5 py-3 font-semibold">O'quvchi</th><th className="px-5 py-3 font-semibold">Sinf</th><th className="px-5 py-3 font-semibold">Davomat</th><th className="px-5 py-3 text-right font-semibold">Harakat</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.students.map((student: Student) => (
                    <tr key={student.id} className="transition hover:bg-slate-50/70">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className={cn("flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br text-[11px] font-bold text-white", student.color)}>{initials(student.firstName, student.lastName)}</span>
                          <span className="font-semibold text-ink">{student.firstName} {student.lastName}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-slate-500">{student.className}</td>
                      <td className="px-5 py-3.5"><span className={cn("chip ring-0", student.attendance >= 95 ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700")}>{student.attendance}%</span></td>
                      <td className="px-5 py-3.5 text-right">
                        <button onClick={() => { if (window.confirm(`${student.firstName} ${student.lastName} ni o'chirishni xohlaysizmi?`)) removeStudent(student.id); }} className="rounded-lg p-2 text-slate-300 transition hover:bg-rose-50 hover:text-rose-500" aria-label="O'chirish"><Trash2 className="h-4 w-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {data.students.length === 0 && <EmptyState icon={Users} title="O'quvchilar yo'q" description="Birinchi o'quvchini qo'shing." />}
          </div>
        </section>
      )}

      {tab === "homework" && (
        <section className="animate-fade-up">
          <div className="mb-4 flex items-center justify-between">
            <div><h3 className="section-title">Uy vazifalarini boshqarish</h3><p className="mt-0.5 text-xs text-slate-500">Yangi vazifa qo'shing yoki mavjudlarini o'chiring</p></div>
            <button onClick={() => setHomeworkOpen(true)} className="btn-primary"><Plus className="h-4 w-4" /> Vazifa qo'shish</button>
          </div>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            {data.homework.map((h) => {
              const style = subjectStyle(h.subject);
              return (
                <div key={h.id} className="card flex items-start gap-3 p-4">
                  <span className={cn("mt-1 h-2.5 w-2.5 shrink-0 rounded-full", style.dot)} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-ink">{h.title}</p>
                    <p className="mt-1 line-clamp-1 text-xs text-slate-500">{h.description}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className={cn("chip ring-0", style.bg, style.text)}>{h.subject}</span>
                      <span className="chip bg-slate-50 text-slate-500 ring-slate-100">{formatDate(h.dueDate)}</span>
                      {h.completed && <span className="chip bg-emerald-50 text-emerald-700 ring-emerald-100">Bajarilgan</span>}
                    </div>
                  </div>
                  <button onClick={() => { if (window.confirm("Vazifani o'chirishni xohlaysizmi?")) removeHomework(h.id); }} className="rounded-lg p-2 text-slate-300 transition hover:bg-rose-50 hover:text-rose-500" aria-label="O'chirish"><Trash2 className="h-4 w-4" /></button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {tab === "schedule" && (
        <section className="animate-fade-up">
          <div className="mb-4 flex items-center justify-between">
            <div><h3 className="section-title">Dars jadvalini boshqarish</h3><p className="mt-0.5 text-xs text-slate-500">Darslarni qo'shing, tahrirlang yoki o'chiring</p></div>
            <button onClick={() => { setScheduleForm({ ...EMPTY_SCHEDULE, id: "" }); setScheduleOpen(true); }} className="btn-primary"><Plus className="h-4 w-4" /> Dars qo'shish</button>
          </div>
          <div className="space-y-5">
            {DAYS.map((day, i) => {
              const lessons = data.schedule.filter((s) => s.day === i).sort((a, b) => a.start.localeCompare(b.start));
              return (
                <div key={day} className="card p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <h4 className="text-sm font-extrabold text-ink">{day}</h4>
                    <span className="chip bg-slate-50 text-slate-500 ring-slate-100">{lessons.length}</span>
                  </div>
                  {lessons.length === 0 ? (
                    <p className="rounded-xl bg-slate-50 py-4 text-center text-xs text-slate-400">Bu kun uchun dars yo'q</p>
                  ) : (
                    <div className="grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-3">
                      {lessons.map((lesson) => (
                        <div key={lesson.id} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3">
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-bold text-ink">{lesson.subject} <span className="font-normal text-slate-400">· {lesson.start}-{lesson.end}</span></p>
                            <p className="truncate text-[11px] text-slate-500">{lesson.teacher} · {lesson.room}</p>
                          </div>
                          <button onClick={() => { setScheduleForm({ ...lesson }); setScheduleOpen(true); }} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-navy-50 hover:text-navy-600" aria-label="Tahrirlash"><Pencil className="h-3.5 w-3.5" /></button>
                          <button onClick={() => { if (window.confirm("Bu darsni o'chirishni xohlaysizmi?")) removeSchedule(lesson.id); }} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-500" aria-label="O'chirish"><Trash2 className="h-3.5 w-3.5" /></button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {tab === "news" && (
        <section className="animate-fade-up">
          <div className="mb-4 flex items-center justify-between">
            <div><h3 className="section-title">Yangiliklarni boshqarish</h3><p className="mt-0.5 text-xs text-slate-500">E'lon qo'shing yoki eskilarini o'chiring</p></div>
            <button onClick={() => setNewsOpen(true)} className="btn-primary"><Plus className="h-4 w-4" /> Yangilik qo'shish</button>
          </div>
          <div className="space-y-3">
            {data.news.map((n) => (
              <div key={n.id} className="card flex items-start gap-3 p-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-bold text-ink">{n.title}</p>
                    <span className="chip bg-blue-50 text-blue-700 ring-blue-100">{n.category}</span>
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs text-slate-500">{n.body}</p>
                  <p className="mt-2 text-[10px] text-slate-400">{n.author} · {formatDate(n.date)}</p>
                </div>
                <button onClick={() => { if (window.confirm("Yangilikni o'chirishni xohlaysizmi?")) removeNews(n.id); }} className="rounded-lg p-2 text-slate-300 transition hover:bg-rose-50 hover:text-rose-500" aria-label="O'chirish"><Trash2 className="h-4 w-4" /></button>
              </div>
            ))}
          </div>
        </section>
      )}

      <Modal open={studentOpen} onClose={() => setStudentOpen(false)} title="Yangi o'quvchi qo'shish">
        <form onSubmit={saveStudent} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div><label className="label">Ism</label><input className="input" required value={studentForm.firstName} onChange={(e) => setStudentForm({ ...studentForm, firstName: e.target.value })} /></div>
            <div><label className="label">Familiya</label><input className="input" required value={studentForm.lastName} onChange={(e) => setStudentForm({ ...studentForm, lastName: e.target.value })} /></div>
            <div><label className="label">Sinf</label><input className="input" required value={studentForm.className} onChange={(e) => setStudentForm({ ...studentForm, className: e.target.value })} /></div>
            <div><label className="label">Davomat (%)</label><input type="number" min={0} max={100} className="input" value={studentForm.attendance} onChange={(e) => setStudentForm({ ...studentForm, attendance: Number(e.target.value) })} /></div>
          </div>
          <div className="flex justify-end gap-2 border-t border-slate-100 pt-4"><button type="button" onClick={() => setStudentOpen(false)} className="btn-ghost">Bekor qilish</button><button type="submit" className="btn-primary">Qo'shish</button></div>
        </form>
      </Modal>

      <Modal open={homeworkOpen} onClose={() => setHomeworkOpen(false)} title="Yangi uy vazifasi qo'shish">
        <form onSubmit={saveHomework} className="space-y-4">
          <div><label className="label">Vazifa nomi</label><input className="input" required value={homeworkForm.title} onChange={(e) => setHomeworkForm({ ...homeworkForm, title: e.target.value })} /></div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div><label className="label">Fan</label><select className="input" value={homeworkForm.subject} onChange={(e) => setHomeworkForm({ ...homeworkForm, subject: e.target.value as Subject })}>{SUBJECTS.map((s) => <option key={s}>{s}</option>)}</select></div>
            <div><label className="label">Topshirish sanasi</label><input type="date" className="input" required value={homeworkForm.dueDate} onChange={(e) => setHomeworkForm({ ...homeworkForm, dueDate: e.target.value })} /></div>
          </div>
          <div><label className="label">Tavsif</label><textarea className="input min-h-24 resize-none" value={homeworkForm.description} onChange={(e) => setHomeworkForm({ ...homeworkForm, description: e.target.value })} /></div>
          <div><label className="label">Muhimlik</label><select className="input" value={homeworkForm.priority} onChange={(e) => setHomeworkForm({ ...homeworkForm, priority: e.target.value as Priority })}><option value="past">Past</option><option value="o'rta">O'rta</option><option value="yuqori">Yuqori</option></select></div>
          <div className="flex justify-end gap-2 border-t border-slate-100 pt-4"><button type="button" onClick={() => setHomeworkOpen(false)} className="btn-ghost">Bekor qilish</button><button type="submit" className="btn-primary">Saqlash</button></div>
        </form>
      </Modal>

      <Modal open={scheduleOpen} onClose={() => setScheduleOpen(false)} title={scheduleForm.id ? "Darsni tahrirlash" : "Yangi dars qo'shish"}>
        <form onSubmit={saveSchedule} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div><label className="label">Kun</label><select className="input" value={scheduleForm.day} onChange={(e) => setScheduleForm({ ...scheduleForm, day: Number(e.target.value) })}>{DAYS.map((d, i) => <option key={d} value={i}>{d}</option>)}</select></div>
            <div><label className="label">Fan</label><select className="input" value={scheduleForm.subject} onChange={(e) => setScheduleForm({ ...scheduleForm, subject: e.target.value as Subject })}>{SUBJECTS.map((s) => <option key={s}>{s}</option>)}</select></div>
            <div><label className="label">Boshlanish</label><input type="time" className="input" required value={scheduleForm.start} onChange={(e) => setScheduleForm({ ...scheduleForm, start: e.target.value })} /></div>
            <div><label className="label">Tugash</label><input type="time" className="input" required value={scheduleForm.end} onChange={(e) => setScheduleForm({ ...scheduleForm, end: e.target.value })} /></div>
          </div>
          <div><label className="label">O'qituvchi</label><input className="input" required value={scheduleForm.teacher} onChange={(e) => setScheduleForm({ ...scheduleForm, teacher: e.target.value })} placeholder="Masalan: M. Abdullayeva" /></div>
          <div><label className="label">Xona</label><input className="input" required value={scheduleForm.room} onChange={(e) => setScheduleForm({ ...scheduleForm, room: e.target.value })} placeholder="Masalan: 204" /></div>
          <div className="flex justify-end gap-2 border-t border-slate-100 pt-4"><button type="button" onClick={() => setScheduleOpen(false)} className="btn-ghost">Bekor qilish</button><button type="submit" className="btn-primary">Saqlash</button></div>
        </form>
      </Modal>

      <Modal open={newsOpen} onClose={() => setNewsOpen(false)} title="Yangi yangilik qo'shish">
        <form onSubmit={saveNews} className="space-y-4">
          <div><label className="label">Sarlavha</label><input className="input" required placeholder="Masalan: Olimpiada natijalari" value={newsForm.title} onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })} /></div>
          <div><label className="label">Matn</label><textarea className="input min-h-28 resize-none" required placeholder="Xabar matni..." value={newsForm.body} onChange={(e) => setNewsForm({ ...newsForm, body: e.target.value })} /></div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div><label className="label">Kategoriya</label><select className="input" value={newsForm.category} onChange={(e) => setNewsForm({ ...newsForm, category: e.target.value as NewsCategory })}><option value="e'lon">E'lon</option><option value="tadbir">Tadbir</option><option value="muhim">Muhim xabar</option></select></div>
            <div><label className="label">Muallif</label><input className="input" value={newsForm.author} onChange={(e) => setNewsForm({ ...newsForm, author: e.target.value })} /></div>
          </div>
          <div className="flex justify-end gap-2 border-t border-slate-100 pt-4"><button type="button" onClick={() => setNewsOpen(false)} className="btn-ghost">Bekor qilish</button><button type="submit" className="btn-primary">E'lon qilish</button></div>
        </form>
      </Modal>

      <div className="mt-6 flex items-center gap-2 rounded-2xl border border-amber-100 bg-amber-50 px-4 py-3 text-[11px] text-amber-800">
        <CheckCircle2 className="h-4 w-4 shrink-0" /> Barcha o'zgarishlar avtomatik ravishda ushbu qurilmaning xotirasiga saqlanadi.
      </div>
    </div>
  );
}
