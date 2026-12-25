
import { useState, type CSSProperties, type FormEvent } from "react";
import {
  Award,
  BookOpenCheck,
  CalendarCheck2,
  CheckCircle2,
  Flame,
  GraduationCap,
  Languages,
  Pencil,
  RotateCcw,
  Star,
  TrendingUp,
  UserRound,
  Users,
} from "lucide-react";
import { Modal, PageHeader, ProgressRing, StatCard } from "@/components/ui";
import { useStore } from "@/lib/store";
import { cn, clamp, formatDate, initials } from "@/lib/utils";

export default function ProfilePage() {
  const { data, hydrated, currentStudent, updateStudent, selectStudent, resetData } = useStore();
  const [editOpen, setEditOpen] = useState(false);
  const [form, setForm] = useState({
    firstName: currentStudent?.firstName ?? "",
    lastName: currentStudent?.lastName ?? "",
    className: currentStudent?.className ?? "",
    attendance: currentStudent?.attendance ?? 0,
  });

  const completed = data.homework.filter((h) => h.completed).length;
  const completion = data.homework.length ? Math.round((completed / data.homework.length) * 100) : 0;
  const bestEnglish = data.englishResults.length
    ? Math.max(...data.englishResults.map((r) => Math.round((r.score / r.total) * 100)))
    : 0;
  const gpa = clamp(((bestEnglish / 100) * 5 + ((currentStudent?.attendance ?? 90) / 100) * 5) / 2, 0, 5).toFixed(1);
  const attendance = currentStudent?.attendance ?? 0;

  const achievements = [
    { icon: Flame, label: "Ishqiboz", desc: "5+ vazifa bajarildi", earned: completed >= 5, color: "from-orange-400 to-rose-500" },
    { icon: Languages, label: "Poliglot", desc: "Test topshirildi", earned: data.englishResults.length >= 1, color: "from-violet-500 to-fuchsia-500" },
    { icon: Star, label: "A'lochi", desc: "80%+ natija", earned: bestEnglish >= 80, color: "from-amber-400 to-yellow-500" },
    { icon: CalendarCheck2, label: "Intizomli", desc: "Davomat 95%+", earned: attendance >= 95, color: "from-emerald-400 to-teal-500" },
    { icon: BookOpenCheck, label: "Bilimdon", desc: "10+ vazifa", earned: data.homework.length >= 10, color: "from-blue-500 to-indigo-500" },
    { icon: Award, label: "Yutuq", desc: "3+ test", earned: data.englishResults.length >= 3, color: "from-cyan-500 to-blue-500" },
  ];

  function openEdit() {
    setForm({
      firstName: currentStudent?.firstName ?? "",
      lastName: currentStudent?.lastName ?? "",
      className: currentStudent?.className ?? "",
      attendance: currentStudent?.attendance ?? 0,
    });
    setEditOpen(true);
  }

  function save(e: FormEvent) {
    e.preventDefault();
    if (!currentStudent || !form.firstName.trim() || !form.lastName.trim()) return;
    updateStudent({ ...currentStudent, ...form, attendance: clamp(Number(form.attendance)) });
    setEditOpen(false);
  }

  return (
    <div>
      <PageHeader
        title="O'quvchi profili"
        description="Shaxsiy ma'lumotlar, o'quv natijalari, bajarilgan vazifalar va ingliz tili ko'rsatkichlari."
        icon={UserRound}
        actions={<button onClick={openEdit} className="btn-soft"><Pencil className="h-4 w-4" /> Ma'lumotlarni tahrirlash</button>}
      />

      <section className="hero-gradient relative animate-fade-up overflow-hidden rounded-3xl p-6 text-white shadow-float sm:p-8">
        <div className="grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 animate-float rounded-full bg-violet-500/25 blur-3xl" />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className={cn("flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br text-2xl font-extrabold shadow-float ring-4 ring-white/20", currentStudent?.color ?? "from-blue-500 to-indigo-600")}>
            {initials(currentStudent?.firstName ?? "O", currentStudent?.lastName ?? "Q")}
          </div>
          <div className="flex-1">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-200">O'quvchi profili</p>
            <h3 className="mt-1 text-2xl font-extrabold sm:text-3xl">{currentStudent?.firstName} {currentStudent?.lastName}</h3>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-blue-100/80">
              <span className="rounded-lg bg-white/10 px-2.5 py-1 font-semibold ring-1 ring-white/15">{currentStudent?.className}-sinf</span>
              <span className="flex items-center gap-1.5"><GraduationCap className="h-4 w-4 text-cyan-300" /> O'rtacha baho: {gpa}/5.0</span>
              <span className="flex items-center gap-1.5"><Flame className="h-4 w-4 text-amber-300" /> Davomat: {attendance}%</span>
            </div>
          </div>
          <div className="shrink-0 rounded-2xl border border-white/15 bg-white/10 px-5 py-4 text-center backdrop-blur">
            <p className="text-[10px] font-bold uppercase tracking-widest text-blue-200">Talaba ID</p>
            <p className="mt-1 font-mono text-lg font-bold tracking-wider">MD-{String(data.students.findIndex((s) => s.id === currentStudent?.id) + 1).padStart(3, "0")}</p>
          </div>
        </div>
      </section>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard index={0} label="O'rtacha baho" value={`${gpa}/5`} hint="Umumiy ko'rsatkich" icon={GraduationCap} tone="blue" progress={Number(gpa) * 20} />
        <StatCard index={1} label="Davomat" value={`${attendance}%`} hint="Darslarga qatnashish" icon={CalendarCheck2} tone="emerald" progress={attendance} />
        <StatCard index={2} label="Bajarilgan vazifa" value={`${completed}/${data.homework.length}`} hint={`${completion}% yakunlangan`} icon={CheckCircle2} tone="violet" progress={completion} />
        <StatCard index={3} label="Ingliz tili" value={`${bestEnglish}%`} hint="Eng yaxshi test natijasi" icon={Languages} tone="amber" progress={bestEnglish} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <section className="card p-6 xl:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="section-title">Ingliz tili natijalari</h3>
              <p className="mt-0.5 text-xs text-slate-500">Topshirilgan testlar dinamikasi</p>
            </div>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-navy-600"><TrendingUp className="h-4 w-4" /> {data.englishResults.length} ta test</span>
          </div>
          {data.englishResults.length === 0 ? (
            <div className="rounded-2xl bg-slate-50 py-12 text-center text-sm text-slate-400">Hali test topshirilmagan</div>
          ) : (
            <div className="flex h-56 items-end gap-3 border-b border-slate-100 px-2">
              {[...data.englishResults].reverse().map((result, i) => {
                const pct = Math.round((result.score / result.total) * 100);
                return (
                  <div key={result.id} className="group flex h-full flex-1 flex-col items-center justify-end gap-2">
                    <span className="text-[11px] font-bold text-navy-700 opacity-0 transition group-hover:opacity-100">{pct}%</span>
                    <div
                      className="w-full max-w-14 rounded-t-xl bg-gradient-to-t from-navy-600 to-blue-400 transition-all duration-700 group-hover:from-violet-600 group-hover:to-violet-400"
                      style={{ height: `${Math.max(8, pct)}%`, animationDelay: `${i * 80}ms` }}
                    />
                    <span className="text-[10px] text-slate-400">{hydrated ? formatDate(result.date).slice(0, 5) : ""}</span>
                  </div>
                );
              })}
            </div>
          )}
          <div className="mt-5 space-y-2">
            {data.englishResults.slice(0, 3).map((r) => (
              <div key={r.id} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-2.5">
                <div>
                  <p className="text-xs font-semibold text-ink">{r.title}</p>
                  <p className="text-[10px] text-slate-400">{hydrated ? formatDate(r.date) : ""}</p>
                </div>
                <span className={cn("chip ring-0", r.score / r.total >= 0.8 ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700")}>
                  {r.score}/{r.total} · {Math.round((r.score / r.total) * 100)}%
                </span>
              </div>
            ))}
          </div>
        </section>

        <div className="space-y-6">
          <section className="card flex flex-col items-center p-6">
            <h3 className="section-title self-start">Umumiy taraqqiyot</h3>
            <div className="my-5"><ProgressRing value={Math.round((completion + attendance + bestEnglish) / 3)} size={140} /></div>
            <div className="w-full space-y-3">
              {[
                { label: "Vazifalar", value: completion, color: "bg-blue-500" },
                { label: "Davomat", value: attendance, color: "bg-emerald-500" },
                { label: "Ingliz tili", value: bestEnglish, color: "bg-violet-500" },
              ].map((row) => (
                <div key={row.label} className="flex items-center gap-3">
                  <span className="w-20 shrink-0 text-[11px] font-semibold text-slate-500">{row.label}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100"><div className={cn("h-full rounded-full transition-all duration-700", row.color)} style={{ width: `${row.value}%` }} /></div>
                  <span className="w-8 text-right text-[11px] font-bold text-slate-600">{row.value}%</span>
                </div>
              ))}
            </div>
          </section>

          <section className="card p-6">
            <h3 className="section-title mb-4">O'quvchilarni almashtirish</h3>
            <div className="space-y-2">
              {data.students.map((student) => (
                <button
                  key={student.id}
                  onClick={() => selectStudent(student.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition",
                    student.id === currentStudent?.id ? "bg-navy-50 ring-1 ring-navy-100" : "hover:bg-slate-50",
                  )}
                >
                  <span className={cn("flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br text-[10px] font-bold text-white", student.color)}>
                    {initials(student.firstName, student.lastName)}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-xs font-semibold text-ink">{student.firstName} {student.lastName}</span>
                  <span className="text-[10px] text-slate-400">{student.className}</span>
                  {student.id === currentStudent?.id && <CheckCircle2 className="h-4 w-4 text-navy-600" />}
                </button>
              ))}
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-[10px] text-slate-400"><Users className="h-3 w-3" /> Profilni almashtirish demo maqsadida</p>
          </section>
        </div>
      </div>

      <section className="mt-6">
        <h3 className="section-title mb-4">Yutuqlar va nishonlar</h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {achievements.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className={cn("card animate-fade-up p-4 text-center", !item.earned && "opacity-45 grayscale")} style={{ animationDelay: `${i * 50}ms` } as CSSProperties}>
                <div className={cn("mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-soft", item.color)}>
                  <Icon className="h-6 w-6" />
                </div>
                <p className="mt-3 text-xs font-bold text-ink">{item.label}</p>
                <p className="mt-1 text-[10px] leading-tight text-slate-500">{item.desc}</p>
                <p className={cn("mt-2 text-[10px] font-bold", item.earned ? "text-emerald-600" : "text-slate-400")}>{item.earned ? "Qo'lga kiritildi" : "Qulflangan"}</p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
        <p className="text-[11px] text-slate-500">Ma'lumotlaringiz ushbu qurilmada saqlanadi. Tizimni dastlabki holatga qaytarish mumkin.</p>
        <button
          onClick={() => { if (window.confirm("Barcha ma'lumotlar o'chirilib, demo ma'lumotlar qaytariladi. Davom etasizmi?")) resetData(); }}
          className="btn-danger"
        >
          <RotateCcw className="h-4 w-4" /> Ma'lumotlarni tiklash
        </button>
      </div>

      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Profilni tahrirlash" description="Shaxsiy ma'lumotlaringizni yangilang.">
        <form onSubmit={save} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div><label className="label">Ism</label><input className="input" required value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} /></div>
            <div><label className="label">Familiya</label><input className="input" required value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} /></div>
            <div><label className="label">Sinf</label><input className="input" required value={form.className} onChange={(e) => setForm({ ...form, className: e.target.value })} /></div>
            <div><label className="label">Davomat (%)</label><input type="number" min={0} max={100} className="input" value={form.attendance} onChange={(e) => setForm({ ...form, attendance: Number(e.target.value) })} /></div>
          </div>
          <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
            <button type="button" onClick={() => setEditOpen(false)} className="btn-ghost">Bekor qilish</button>
            <button type="submit" className="btn-primary">Saqlash</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
