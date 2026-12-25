
import { useState, type CSSProperties, type FormEvent } from "react";
import {
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardList,
  ListFilter,
  Plus,
  Trash2,
  TriangleAlert,
} from "lucide-react";
import { EmptyState, Modal, PageHeader, StatCard } from "@/components/ui";
import { useAuth } from "@/lib/auth";
import { useStore } from "@/lib/store";
import { SUBJECTS, type Priority, type Subject } from "@/lib/types";
import { cn, dateOffset, dueLabel, formatDate, priorityStyle, subjectStyle, todayISO, uid } from "@/lib/utils";

type StatusFilter = "all" | "pending" | "done";

export default function HomeworkPage() {
  const { data, hydrated, addHomework, toggleHomework, removeHomework } = useStore();
  const { session } = useAuth();
  const isTeacher = session?.role === "admin";
  const [subject, setSubject] = useState<Subject | "Barcha">("Barcha");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    subject: "Matematika" as Subject,
    description: "",
    dueDate: dateOffset(1),
    priority: "o'rta" as Priority,
  });

  const completed = data.homework.filter((h) => h.completed).length;
  const pending = data.homework.length - completed;
  const overdue = hydrated ? data.homework.filter((h) => !h.completed && h.dueDate < todayISO()).length : 0;

  const filtered = data.homework.filter((h) => {
    const subjectOk = subject === "Barcha" || h.subject === subject;
    const statusOk = status === "all" || (status === "done" ? h.completed : !h.completed);
    return subjectOk && statusOk;
  });

  const grouped = SUBJECTS.map((s) => ({ subject: s, items: filtered.filter((h) => h.subject === s) })).filter((g) => g.items.length > 0);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!isTeacher || !form.title.trim()) return;
    addHomework({
      title: form.title.trim(),
      subject: form.subject,
      description: form.description.trim() || "Tavsif qo'shilmagan",
      dueDate: form.dueDate,
      priority: form.priority,
    });
    setForm({ title: "", subject: "Matematika", description: "", dueDate: dateOffset(1), priority: "o'rta" });
    setModalOpen(false);
  }

  return (
    <div>
      <PageHeader
        title="Uy vazifalari"
        description="Barcha vazifalaringizni fanlar bo'yicha tartiblang, muddatlarni kuzating va bajarilganlarini belgilang."
        icon={ClipboardList}
        actions={
          isTeacher
            ? <button onClick={() => setModalOpen(true)} className="btn-primary"><Plus className="h-4 w-4" /> Yangi vazifa</button>
            : undefined
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard index={0} label="Jami vazifalar" value={String(data.homework.length)} hint="Barcha fanlar bo'yicha" icon={ClipboardList} tone="blue" />
        <StatCard index={1} label="Bajarilgan" value={String(completed)} hint="Tabriklaymiz!" icon={CheckCircle2} tone="emerald" progress={data.homework.length ? (completed / data.homework.length) * 100 : 0} />
        <StatCard index={2} label="Kutmoqda" value={String(pending)} hint="Ishni boshlash vaqti" icon={CalendarClock} tone="amber" />
        <StatCard index={3} label="Muddati o'tgan" value={String(overdue)} hint="Diqqat talab qiladi" icon={TriangleAlert} tone="violet" />
      </div>

      <div className="card mb-5 p-4">
        <div className="flex flex-col gap-4">
          <div>
            <p className="label mb-2 flex items-center gap-1.5"><ListFilter className="h-3.5 w-3.5" /> Fan bo'yicha</p>
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
              {(["Barcha", ...SUBJECTS] as Array<Subject | "Barcha">).map((s) => (
                <button
                  key={s}
                  onClick={() => setSubject(s)}
                  className={cn(
                    "shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition",
                    subject === s ? "bg-navy-600 text-white shadow-soft" : "bg-slate-50 text-slate-500 hover:bg-navy-50 hover:text-navy-700",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
            <span className="mr-1 text-xs font-semibold text-slate-400">Holat:</span>
            {([
              ["all", "Barchasi"],
              ["pending", "Bajarilmagan"],
              ["done", "Bajarilgan"],
            ] as Array<[StatusFilter, string]>).map(([id, label]) => (
              <button
                key={id}
                onClick={() => setStatus(id)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-semibold transition",
                  status === id ? "bg-navy-50 text-navy-700 ring-1 ring-navy-100" : "text-slate-500 hover:bg-slate-50",
                )}
              >
                {label}
              </button>
            ))}
            <span className="ml-auto text-[11px] text-slate-400">{filtered.length} ta vazifa topildi</span>
          </div>
        </div>
      </div>

      {grouped.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={ClipboardList}
            title="Vazifalar topilmadi"
            description={isTeacher ? "Hozircha vazifa yo'q. Yangi uy vazifasi qo'shing." : "Hozircha uy vazifalari berilmagan. O'qituvchi qo'shganda shu yerda ko'rinadi."}
            action={isTeacher ? <button onClick={() => setModalOpen(true)} className="btn-primary"><Plus className="h-4 w-4" /> Yangi vazifa qo'shish</button> : undefined}
          />
        </div>
      ) : (
        <div className="space-y-6">
          {grouped.map((group, gi) => {
            const style = subjectStyle(group.subject);
            return (
              <section key={group.subject} className="animate-fade-up" style={{ animationDelay: `${gi * 60}ms` } as CSSProperties}>
                <div className="mb-3 flex items-center gap-3">
                  <span className={cn("h-6 w-1.5 rounded-full", style.dot)} />
                  <h3 className="text-base font-bold text-ink">{group.subject}</h3>
                  <span className="chip bg-slate-100 text-slate-500 ring-slate-200">{group.items.length}</span>
                </div>
                <div className="space-y-2.5">
                  {group.items.map((task) => {
                    const due = hydrated ? dueLabel(task.dueDate) : { text: "", tone: "ok" as const };
                    const p = priorityStyle(task.priority);
                    return (
                      <div key={task.id} className={cn(
                        "card group flex items-start gap-3 p-4 transition sm:gap-4 sm:p-5",
                        task.completed ? "opacity-70" : "hover:-translate-y-0.5 hover:shadow-float",
                      )}>
                        <button
                          onClick={() => toggleHomework(task.id)}
                          aria-label={task.completed ? "Bajarilmagan deb belgilash" : "Bajarilgan deb belgilash"}
                          className={cn(
                            "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition",
                            task.completed ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-300 hover:border-navy-400",
                          )}
                        >
                          {task.completed && <Check className="h-4 w-4" />}
                        </button>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className={cn("text-sm font-bold text-ink", task.completed && "line-through decoration-slate-400")}>{task.title}</p>
                            <span className={cn("chip ring-0", p.chip)}>{task.priority}</span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-slate-500">{task.description}</p>
                          <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[11px]">
                            <span className={cn(
                              "inline-flex items-center gap-1.5 font-semibold",
                              due.tone === "danger" && !task.completed ? "text-rose-600" : due.tone === "warn" ? "text-amber-600" : "text-slate-500",
                            )}>
                              <CalendarClock className="h-3.5 w-3.5" /> {due.text} · {hydrated ? formatDate(task.dueDate) : ""}
                            </span>
                            <span className={cn("chip ring-0", style.bg, style.text)}>{task.subject}</span>
                          </div>
                        </div>
                        {isTeacher && (
                          <button
                            onClick={() => { if (window.confirm(`"${task.title}" vazifasini o'chirishni xohlaysizmi?`)) removeHomework(task.id); }}
                            className="rounded-xl p-2 text-slate-300 transition hover:bg-rose-50 hover:text-rose-500"
                            aria-label="Vazifani o'chirish"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Yangi uy vazifasi" description="Vazifa ma'lumotlarini to'ldiring va saqlang.">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="label">Vazifa nomi</label>
            <input className="input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Masalan: Kvadrat tenglamalar" />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Fan</label>
              <select className="input" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value as Subject })}>
                {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Topshirish sanasi</label>
              <input type="date" className="input" required value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="label">Tavsif</label>
            <textarea className="input min-h-24 resize-none" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Nima qilish kerak?" />
          </div>
          <div>
            <label className="label">Muhimlik darajasi</label>
            <div className="flex gap-2">
              {(["past", "o'rta", "yuqori"] as Priority[]).map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => setForm({ ...form, priority: p })}
                  className={cn("flex-1 rounded-xl border px-3 py-2 text-xs font-semibold transition", form.priority === p ? "border-navy-400 bg-navy-50 text-navy-700" : "border-slate-200 text-slate-500 hover:bg-slate-50")}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-ghost">Bekor qilish</button>
            <button type="submit" className="btn-primary"><Plus className="h-4 w-4" /> Vazifani qo'shish</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
