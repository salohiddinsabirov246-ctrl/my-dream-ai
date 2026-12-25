
import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Clock3, DoorOpen, GraduationCap, ShieldCheck, UserRound } from "lucide-react";
import { EmptyState, PageHeader, StatCard } from "@/components/ui";
import { useStore } from "@/lib/store";
import { DAYS } from "@/lib/types";
import { cn, formatTime, initials, subjectStyle } from "@/lib/utils";

function currentDayIndex(): number {
  const raw = (new Date().getDay() + 6) % 7;
  return raw > 5 ? 0 : raw;
}

export default function SchedulePage() {
  const { data, hydrated, adminUnlocked } = useStore();
  const [selectedDay, setSelectedDay] = useState(0);
  const today = hydrated ? currentDayIndex() : -1;

  useEffect(() => {
    if (hydrated) setSelectedDay(currentDayIndex());
  }, [hydrated]);

  const teachers = new Set(data.schedule.map((s) => s.teacher)).size;
  const subjects = new Set(data.schedule.map((s) => s.subject)).size;
  const dayLessons = data.schedule.filter((s) => s.day === selectedDay).sort((a, b) => a.start.localeCompare(b.start));

  const lessonCard = (lesson: (typeof data.schedule)[number], compact = false) => {
    const style = subjectStyle(lesson.subject);
    return (
      <div key={lesson.id} className={cn(
        "group rounded-2xl border border-slate-100 bg-white p-3.5 shadow-soft transition hover:-translate-y-0.5 hover:border-navy-200 hover:shadow-card",
        compact ? "w-full" : "",
      )}>
        <div className="flex items-center justify-between gap-2">
          <span className={cn("truncate rounded-lg px-2 py-1 text-[10px] font-bold", style.bg, style.text)}>{lesson.subject}</span>
          <span className="flex items-center gap-1 text-[10px] font-semibold text-slate-400"><Clock3 className="h-3 w-3" />{formatTime(lesson.start)}</span>
        </div>
        <p className="mt-3 text-[11px] font-semibold text-slate-500">{formatTime(lesson.start)} – {formatTime(lesson.end)}</p>
        <div className="mt-2.5 flex items-center gap-2 border-t border-slate-100 pt-2.5">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-[9px] font-bold text-navy-600">
            {initials(lesson.teacher.split(" ")[0] ?? "O", lesson.teacher.split(" ")[1] ?? "Q")}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] font-semibold text-ink">{lesson.teacher}</p>
            <p className="flex items-center gap-1 text-[10px] text-slate-400"><DoorOpen className="h-3 w-3" /> Xona {lesson.room}</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <PageHeader
        title="Dars jadvali"
        description="Haftalik dars jadvali, fan nomlari, o'qituvchilar va dars vaqtlari. Bugungi darslaringizni tezda toping."
        icon={CalendarDays}
        actions={
          adminUnlocked
            ? <Link to="/admin" className="btn-soft"><ShieldCheck className="h-4 w-4" /> Jadvalni tahrirlash</Link>
            : <span className="hidden rounded-xl bg-slate-100 px-3 py-2 text-[11px] font-semibold text-slate-500 sm:inline-flex">Tahrirlash uchun admin panel</span>
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard index={0} label="Haftalik darslar" value={String(data.schedule.length)} hint="6 kun bo'yicha" icon={CalendarDays} tone="blue" />
        <StatCard index={1} label="Fanlar soni" value={String(subjects)} hint="Turli fanlar" icon={GraduationCap} tone="violet" />
        <StatCard index={2} label="O'qituvchilar" value={String(teachers)} hint="Dars beruvchilar" icon={UserRound} tone="emerald" />
        <StatCard index={3} label="Bugungi darslar" value={String(data.schedule.filter((s) => s.day === today).length)} hint="Bugun uchun" icon={Clock3} tone="amber" />
      </div>

      {/* Mobil kun tanlagich */}
      <div className="mb-5 lg:hidden">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {DAYS.map((day, i) => (
            <button
              key={day}
              onClick={() => setSelectedDay(i)}
              className={cn(
                "shrink-0 rounded-xl px-4 py-2.5 text-xs font-bold transition",
                selectedDay === i ? "bg-navy-600 text-white shadow-soft" : "bg-white text-slate-500 ring-1 ring-slate-200",
              )}
            >
              {day.slice(0, 3)}
              {i === today && <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-cyan-400" />}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop haftalik jadval */}
      <section className="card hidden overflow-x-auto p-5 lg:block">
        <div className="grid min-w-[900px] grid-cols-6 gap-3">
          {DAYS.map((day, i) => {
            const lessons = data.schedule.filter((s) => s.day === i).sort((a, b) => a.start.localeCompare(b.start));
            return (
              <div key={day} className={cn("rounded-2xl p-3", i === today ? "bg-navy-50/70 ring-1 ring-navy-100" : "bg-slate-50/60")}>
                <div className="mb-3 flex items-center justify-between px-1">
                  <div>
                    <p className={cn("text-xs font-extrabold", i === today ? "text-navy-700" : "text-ink")}>{day}</p>
                    <p className="text-[10px] text-slate-400">{lessons.length} ta dars</p>
                  </div>
                  {i === today && <span className="chip bg-navy-600 text-white ring-navy-600">Bugun</span>}
                </div>
                <div className="space-y-2.5">
                  {lessons.map((lesson) => lessonCard(lesson))}
                  {lessons.length === 0 && <p className="rounded-xl bg-white px-2 py-6 text-center text-[11px] text-slate-400">Dars yo'q</p>}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mobil ro'yxat */}
      <section className="lg:hidden">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="section-title">{DAYS[selectedDay]}</h3>
          {selectedDay === today && <span className="chip bg-navy-50 text-navy-700 ring-navy-100">Bugun</span>}
        </div>
        {dayLessons.length === 0 ? (
          <div className="card">
            <EmptyState icon={CalendarDays} title="Bu kun dars yo'q" description="Boshqa kunni tanlang yoki dam oling." />
          </div>
        ) : (
          <div className="space-y-3">
            {dayLessons.map((lesson, i) => (
              <div key={lesson.id} className="animate-fade-up" style={{ animationDelay: `${i * 50}ms` } as CSSProperties}>
                {lessonCard(lesson, true)}
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { time: "08:30 – 09:45", label: "1-dars", color: "bg-blue-500" },
          { time: "10:00 – 11:15", label: "2-dars", color: "bg-violet-500" },
          { time: "11:30 – 12:45", label: "3-dars", color: "bg-cyan-500" },
        ].map((slot) => (
          <div key={slot.label} className="card flex items-center gap-3 p-4">
            <span className={cn("h-9 w-1.5 rounded-full", slot.color)} />
            <div>
              <p className="text-xs font-bold text-ink">{slot.label}</p>
              <p className="text-[11px] text-slate-500">{slot.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
