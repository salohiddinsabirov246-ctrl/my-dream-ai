
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  GraduationCap,
  Languages,
  Newspaper,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { Chart } from "@/components/Chart";
import { useAuth } from "@/lib/auth";
import { useStore } from "@/lib/store";
import { TOURNAMENT_DAY_LABELS } from "@/lib/tournament";
import { DAYS } from "@/lib/types";
import {
  clamp,
  dueLabel,
  formatTime,
  greeting,
  initials,
  longDate,
  priorityStyle,
  subjectStyle,
} from "@/lib/utils";
import { ProgressRing, StatCard, SectionTitle } from "@/components/ui";

const NEWS_TONE: Record<string, string> = {
  "e'lon": "bg-blue-50 text-blue-700",
  tadbir: "bg-violet-50 text-violet-700",
  muhim: "bg-rose-50 text-rose-700",
};

function dayIndexFrom(date: Date): number {
  const raw = (date.getDay() + 6) % 7;
  return raw > 5 ? 0 : raw;
}

export default function DashboardPage() {
  const { data, currentStudent, hydrated } = useStore();
  const { session } = useAuth();
  const isTeacher = session?.role === "admin";
  const displayFirstName = session?.firstName ?? currentStudent?.firstName ?? "O'quvchi";
  const displayLastName = session?.lastName ?? currentStudent?.lastName ?? "";
  const displayClass = isTeacher ? "O'qituvchi" : `${currentStudent?.className ?? session?.group ?? ""} sinf`;

  const completed = data.homework.filter((h) => h.completed).length;
  const total = data.homework.length;
  const completion = total ? Math.round((completed / total) * 100) : 0;
  const englishPct = data.englishResults.length
    ? Math.round(
        (data.englishResults.reduce((sum, r) => sum + (r.score / r.total) * 100, 0) / data.englishResults.length),
      )
    : 0;
  const gpa = clamp(((englishPct / 100) * 5 + ((currentStudent?.attendance ?? 90) / 100) * 5) / 2, 0, 5).toFixed(1);

  // Vaqtga bog'liq matnlar faqat gidratatsiyadan keyin ko'rsatiladi,
  // aks holda build vaqti bilan ko'rish vaqti farq qilib, gidratatsiya buziladi.
  const dayIndex = hydrated ? dayIndexFrom(new Date()) : -1;
  const todayLessons = dayIndex >= 0
    ? data.schedule.filter((s) => s.day === dayIndex).sort((a, b) => a.start.localeCompare(b.start))
    : [];

  const pending = data.homework
    .filter((h) => !h.completed)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 4);

  const subjectCounts = Object.entries(
    data.homework.reduce<Record<string, number>>((acc, h) => {
      acc[h.subject] = (acc[h.subject] ?? 0) + 1;
      return acc;
    }, {}),
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const maxCount = Math.max(...subjectCounts.map(([, count]) => count), 1);

  const tournamentChart = TOURNAMENT_DAY_LABELS.map((label, i) => {
    const rows = data.tournamentResults.filter((r) => r.day === i + 1);
    return { label, value: rows.length ? Math.max(...rows.map((r) => r.score)) : 0 };
  });

  return (
    <div className="space-y-6">
      {/* Hero */}
      <section className="hero-gradient relative animate-fade-up overflow-hidden rounded-3xl p-6 text-white shadow-float sm:p-9">
        <div className="grid-pattern pointer-events-none absolute inset-0 opacity-70" />
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 animate-float rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-violet-500/25 blur-3xl" />

        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-blue-100 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              2026/2027 O'QUV YILI · MY DREAM AI
            </div>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              {hydrated ? greeting() : "Xush kelibsiz"}, {displayFirstName} <span className="inline-block origin-bottom animate-float">👋</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-blue-100/80 sm:text-base">
              {isTeacher
                ? "Ustoz sifatida xush kelibsiz! Uy vazifalari, yangiliklar va o'quvchilar boshqaruvi — hammasi bitta joyda."
                : "Bugun ham bilimga bir qadam yaqinroqsiz. Darslar, vazifalar va AI yordamchingiz — hammasi bitta joyda."}
            </p>
            <p className="mt-2 min-h-4 text-xs font-medium text-blue-200/60">{hydrated ? longDate() : ""}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/ai-teacher" className="btn bg-white text-navy-800 shadow-soft hover:bg-blue-50">
                <Bot className="h-4 w-4" /> AI o'qituvchi bilan suhbat
              </Link>
              <Link to="/homework" className="btn border border-white/20 bg-white/5 text-white backdrop-blur hover:bg-white/15">
                Vazifalarni ko'rish <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-center lg:justify-end">
            <div className="relative rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
              <div className="absolute -right-3 -top-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-400 text-navy-950 shadow-lg">
                <Target className="h-5 w-5" />
              </div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-blue-200/70">Bugungi maqsad</p>
              <div className="mt-3 flex items-center gap-4">
                <ProgressRing value={completion} size={104} label={`${completion}%`} sublabel="bajarildi" />
                <div className="space-y-2 text-xs">
                  <p className="flex items-center gap-2 text-blue-100"><CheckCircle2 className="h-4 w-4 text-emerald-300" /> {completed} ta vazifa bajarildi</p>
                  <p className="flex items-center gap-2 text-blue-100"><Clock3 className="h-4 w-4 text-cyan-300" /> {total - completed} tasi kutmoqda</p>
                  <p className="flex items-center gap-2 text-blue-100"><GraduationCap className="h-4 w-4 text-violet-300" /> Baho: {gpa}/5.0</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard index={0} label="O'rtacha baho" value={`${gpa} / 5.0`} hint="Davomat va natijalar asosida" icon={GraduationCap} tone="blue" progress={Number(gpa) * 20} />
        <StatCard index={1} label="Bajarilgan vazifalar" value={`${completed}/${total}`} hint={`${completion}% vazifa yakunlangan`} icon={CheckCircle2} tone="emerald" progress={completion} />
        <StatCard index={2} label="Ingliz tili" value={`${englishPct}%`} hint="Oxirgi testlar bo'yicha" icon={Languages} tone="violet" progress={englishPct} />
        <StatCard index={3} label="Haftalik darslar" value={String(data.schedule.length)} hint="6 kunlik jadval bo'yicha" icon={CalendarDays} tone="amber" progress={Math.min(100, data.schedule.length * 5)} />
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <section className="card animate-fade-up p-5 sm:p-6" style={{ animationDelay: "120ms" } as CSSProperties}>
            <SectionTitle
              title="Bugungi dars jadvali"
              subtitle={`${dayIndex >= 0 ? DAYS[dayIndex] : ""} · ${todayLessons.length} ta dars`}
              action={<Link to="/schedule" className="flex items-center gap-1 text-xs font-semibold text-navy-600 hover:text-navy-800">To'liq jadval <ChevronRight className="h-4 w-4" /></Link>}
            />
            {todayLessons.length === 0 ? (
              <div className="rounded-2xl bg-slate-50 px-5 py-10 text-center text-sm text-slate-500">
                Bugun dars yo'q. Yaxshi dam oling! 🌿
              </div>
            ) : (
              <div className="space-y-2.5">
                {todayLessons.map((lesson) => {
                  const style = subjectStyle(lesson.subject);
                  return (
                    <div key={lesson.id} className="group flex items-center gap-3 rounded-2xl border border-slate-100 p-3.5 transition hover:border-navy-100 hover:bg-navy-50/40 sm:gap-4">
                      <div className="w-14 shrink-0 text-center">
                        <p className="text-xs font-bold text-ink">{formatTime(lesson.start)}</p>
                        <p className="text-[10px] text-slate-400">{formatTime(lesson.end)}</p>
                      </div>
                      <div className={`h-10 w-1 shrink-0 rounded-full ${style.dot}`} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-ink">{lesson.subject}</p>
                        <p className="truncate text-xs text-slate-500">{lesson.teacher} · Xona {lesson.room}</p>
                      </div>
                      <span className={`hidden rounded-lg px-2.5 py-1 text-[10px] font-semibold sm:block ${style.bg} ${style.text}`}>{lesson.subject}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <section className="card animate-fade-up p-5 sm:p-6" style={{ animationDelay: "180ms" } as CSSProperties}>
            <SectionTitle title="Fanlar kesimi" subtitle="Vazifalar fanlar bo'yicha taqsimlanishi" />
            <div className="space-y-3.5">
              {subjectCounts.map(([subject, count]) => {
                const style = subjectStyle(subject);
                return (
                  <div key={subject} className="flex items-center gap-3">
                    <span className={`w-32 shrink-0 truncate text-xs font-semibold ${style.text}`}>{subject}</span>
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div className={`h-full rounded-full transition-all duration-700 ${style.bar}`} style={{ width: `${(count / maxCount) * 100}%` }} />
                    </div>
                    <span className="w-6 text-right text-xs font-bold text-slate-500">{count}</span>
                  </div>
                );
              })}
              {subjectCounts.length === 0 && <p className="py-6 text-center text-sm text-slate-400">Hali vazifalar yo'q</p>}
            </div>
          </section>

          <section className="card animate-fade-up p-5 sm:p-6" style={{ animationDelay: "200ms" } as CSSProperties}>
            <SectionTitle
              title="Ingliz tili turniri grafigi"
              subtitle="7 kunlik eng yuqori natijalar (maksimum 60 ball)"
              action={<Link to="/english" className="flex items-center gap-1 text-xs font-semibold text-navy-600 hover:text-navy-800">Turnirga o'tish <ChevronRight className="h-4 w-4" /></Link>}
            />
            <Chart data={tournamentChart} variant="line" className="mt-4" />
          </section>
        </div>

        <div className="space-y-6">
          <section className="card animate-fade-up p-5 sm:p-6" style={{ animationDelay: "160ms" } as CSSProperties}>
            <SectionTitle
              title="Yaqinlashayotgan vazifalar"
              subtitle="Muhimlar birinchi"
              action={<Link to="/homework" className="text-xs font-semibold text-navy-600 hover:text-navy-800">Barchasi</Link>}
            />
            <div className="space-y-2.5">
              {pending.map((task) => {
                const due = hydrated ? dueLabel(task.dueDate) : { text: "", tone: "ok" as const };
                const p = priorityStyle(task.priority);
                const style = subjectStyle(task.subject);
                return (
                  <Link key={task.id} to="/homework" className="block rounded-2xl border border-slate-100 p-3.5 transition hover:-translate-y-0.5 hover:border-navy-100 hover:shadow-soft">
                    <div className="flex items-start gap-3">
                      <span className={`mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full ${style.dot}`} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-ink">{task.title}</p>
                        <p className="mt-0.5 text-[11px] text-slate-500">{task.subject}</p>
                      </div>
                      <span className={`chip shrink-0 ${due.tone === "danger" ? "bg-rose-50 text-rose-600 ring-rose-100" : due.tone === "warn" ? "bg-amber-50 text-amber-700 ring-amber-100" : "bg-emerald-50 text-emerald-700 ring-emerald-100"}`}>
                        {due.text}
                      </span>
                    </div>
                    <div className="mt-2.5 flex items-center gap-2 pl-[22px]">
                      <span className={`chip ring-0 ${p.chip}`}>{task.priority}</span>
                      <span className="text-[10px] text-slate-400">{task.description.slice(0, 44)}{task.description.length > 44 ? "..." : ""}</span>
                    </div>
                  </Link>
                );
              })}
              {pending.length === 0 && (
                <div className="rounded-2xl bg-emerald-50 px-4 py-8 text-center text-sm font-medium text-emerald-700">
                  🎉 Barcha vazifalar bajarilgan!
                </div>
              )}
            </div>
          </section>

          <section className="card animate-fade-up p-5 sm:p-6" style={{ animationDelay: "220ms" } as CSSProperties}>
            <SectionTitle title="Tezkor harakatlar" />
            <div className="grid grid-cols-3 gap-2">
              {[
                { href: "/ai-teacher", icon: Bot, label: "AI savol", color: "bg-blue-50 text-blue-600 hover:bg-blue-100" },
                { href: "/english", icon: BookOpen, label: "Ingliz darsi", color: "bg-violet-50 text-violet-600 hover:bg-violet-100" },
                { href: "/news", icon: Newspaper, label: "Yangiliklar", color: "bg-amber-50 text-amber-600 hover:bg-amber-100" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.href} to={item.href} className={`flex flex-col items-center gap-2 rounded-2xl p-3 text-center transition hover:-translate-y-1 ${item.color}`}>
                    <Icon className="h-5 w-5" />
                    <span className="text-[10px] font-bold leading-tight">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* News */}
      <section className="animate-fade-up" style={{ animationDelay: "260ms" } as CSSProperties}>
        <SectionTitle
          title="Maktab yangiliklari"
          subtitle="Eng so'nggi e'lonlar va tadbirlar"
          action={<Link to="/news" className="flex items-center gap-1 text-xs font-semibold text-navy-600 hover:text-navy-800">Hammasini ko'rish <ArrowRight className="h-4 w-4" /></Link>}
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {data.news.slice(0, 3).map((item) => (
            <Link key={item.id} to="/news" className="card card-hover group overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-navy-500 via-blue-500 to-cyan-400" />
              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className={`chip ring-0 ${NEWS_TONE[item.category] ?? "bg-slate-100 text-slate-600"}`}>{item.category}</span>
                  <span className="text-[11px] text-slate-400">{hydrated ? item.date : ""}</span>
                </div>
                <h4 className="mt-3 line-clamp-2 text-sm font-bold leading-snug text-ink transition group-hover:text-navy-600">{item.title}</h4>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500">{item.body}</p>
                <p className="mt-4 flex items-center gap-1 text-[11px] font-semibold text-navy-600">
                  Batafsil <ChevronRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer className="flex flex-col items-center justify-between gap-2 border-t border-slate-200 pt-6 text-center text-[11px] text-slate-400 sm:flex-row sm:text-left">
        <p>© 2026 My Dream AI · Ta'limning yangi avlodi</p>
        <p className="flex items-center gap-1.5">
          <TrendingUp className="h-3.5 w-3.5" /> {displayFirstName} {displayLastName} · {initials(displayFirstName, displayLastName || "A")} · {displayClass}
        </p>
      </footer>
    </div>
  );
}
