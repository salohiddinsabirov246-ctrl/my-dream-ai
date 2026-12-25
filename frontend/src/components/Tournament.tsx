
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  ChevronLeft,
  Crown,
  Gift,
  Medal,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { Chart } from "./Chart";
import type { QuizQuestion } from "@/lib/english-data";
import { useAuth } from "@/lib/auth";
import { useStore } from "@/lib/store";
import {
  QUESTIONS_PER_DAY,
  TOURNAMENT_DAYS,
  TOURNAMENT_DAY_LABELS,
  getTournamentQuestions,
} from "@/lib/tournament";
import type { TournamentResult } from "@/lib/types";
import { cn } from "@/lib/utils";

export function Tournament() {
  const { session } = useAuth();
  const { data, currentStudent, addTournamentResult } = useStore();

  const [day, setDay] = useState(1);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const [savedResult, setSavedResult] = useState<TournamentResult | null>(null);

  const leaderboard = useMemo(() => {
    const bestByStudent = new Map<string, TournamentResult>();
    for (const row of data.tournamentResults.filter((r) => r.day === day)) {
      const prev = bestByStudent.get(row.studentId);
      if (!prev || row.score > prev.score) bestByStudent.set(row.studentId, row);
    }
    return [...bestByStudent.values()].sort((a, b) => b.score - a.score).slice(0, 10);
  }, [data.tournamentResults, day]);

  const chartData = useMemo(
    () =>
      Array.from({ length: TOURNAMENT_DAYS }, (_, i) => {
        const rows = data.tournamentResults.filter((r) => r.day === i + 1);
        return { label: `${i + 1}-kun`, value: rows.length ? Math.max(...rows.map((r) => r.score)) : 0 };
      }),
    [data.tournamentResults],
  );

  const me =
    session?.role === "student"
      ? { firstName: session.firstName, lastName: session.lastName, group: session.group, studentId: "me" }
      : {
          firstName: session?.firstName ?? currentStudent?.firstName ?? "O'quvchi",
          lastName: session?.lastName ?? currentStudent?.lastName ?? "",
          group: session?.group ?? currentStudent?.className ?? "",
          studentId: currentStudent?.id ?? "me",
        };

  function start() {
    setQuestions(getTournamentQuestions(day));
    setIndex(0);
    setSelected(null);
    setAnswers([]);
    setFinished(false);
    setSavedResult(null);
  }

  function reset() {
    setQuestions([]);
    setIndex(0);
    setSelected(null);
    setAnswers([]);
    setFinished(false);
    setSavedResult(null);
  }

  function answer() {
    if (selected === null) return;
    const nextAnswers = [...answers];
    nextAnswers[index] = selected;
    setAnswers(nextAnswers);

    if (index + 1 >= questions.length) {
      const score = questions.reduce((sum, q, i) => sum + (nextAnswers[i] === q.answer ? 1 : 0), 0);
      const result = addTournamentResult({
        day,
        studentId: me.studentId,
        firstName: me.firstName,
        lastName: me.lastName,
        group: me.group,
        score,
        total: questions.length,
        percent: Math.round((score / questions.length) * 100),
      });
      setSavedResult(result);
      setFinished(true);
    } else {
      setIndex(index + 1);
      setSelected(null);
    }
  }

  return (
    <section className="animate-fade-up space-y-5">
      <div className="hero-gradient relative overflow-hidden rounded-3xl p-6 text-white shadow-float sm:p-8">
        <div className="grid-pattern pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-violet-500/30 blur-3xl" />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-200">
              <Trophy className="h-4 w-4" /> 7 kunlik ingliz tili turniri
            </div>
            <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl">Har kuni 60 savol · Bitta g'olib</h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-blue-100/80">
              Har kuni 60 ta ingliz tili savoliga javob bering. Kunning eng yuqori ball to'plagan ishtirokchisi
              1-o'ringa chiqadi va <b className="text-white">sirli sovg'a</b> yutadi.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <div className="rounded-2xl bg-white/10 px-5 py-4 text-center ring-1 ring-white/20 backdrop-blur">
              <p className="text-3xl font-extrabold">{TOURNAMENT_DAYS}</p>
              <p className="text-[11px] font-semibold text-blue-100/70">kun</p>
            </div>
            <div className="rounded-2xl bg-white/10 px-5 py-4 text-center ring-1 ring-white/20 backdrop-blur">
              <p className="text-3xl font-extrabold">{QUESTIONS_PER_DAY}</p>
              <p className="text-[11px] font-semibold text-blue-100/70">savol / kun</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="section-title">Turnir kuni</h3>
            <p className="mt-1 text-xs text-slate-500">Qaysi kun uchun sinov topshirishni xohlayotganingizni tanlang.</p>
          </div>
          {!questions.length && (
            <button data-testid="tournament-start" onClick={start} className="btn-primary">
              <Play className="h-4 w-4" /> Turnirni boshlash
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {TOURNAMENT_DAY_LABELS.map((label, i) => (
            <button
              key={label}
              data-testid="day-selector"
              disabled={questions.length > 0 && !finished}
              onClick={() => { setDay(i + 1); if (finished) reset(); }}
              className={cn(
                "flex min-w-[74px] flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition sm:flex-none",
                day === i + 1
                  ? "border-navy-500 bg-navy-600 text-white shadow-soft"
                  : "border-slate-200 bg-white text-slate-500 hover:border-navy-200 hover:text-navy-700",
                questions.length > 0 && !finished && "cursor-not-allowed opacity-60",
              )}
            >
              {leaderboard[i]?.giftWon ? <Crown className="h-3.5 w-3.5 text-amber-300" /> : null}
              {label}
            </button>
          ))}
        </div>
      </div>

      {questions.length > 0 && !finished && (
        <div data-testid="tournament-run" className="card mx-auto max-w-3xl p-6 sm:p-8">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                {TOURNAMENT_DAY_LABELS[day - 1]} · Savol {index + 1} / {questions.length}
              </p>
              <p className="mt-1 text-[11px] text-slate-500">{questions[index].type === "grammar" ? "Grammatika" : "Lug'at"}</p>
            </div>
            <span className="chip bg-amber-50 text-amber-700 ring-amber-100"><Gift className="h-3.5 w-3.5" /> Sirli sovg'a</span>
          </div>
          <div className="mb-6 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-navy-500 to-violet-500 transition-all duration-300"
              style={{ width: `${((index + 1) / questions.length) * 100}%` }}
            />
          </div>
          <h3 className="text-lg font-bold leading-relaxed text-ink">{questions[index].question}</h3>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {questions[index].options.map((option, i) => (
              <button
                key={option}
                data-testid="tournament-option"
                data-correct={i === questions[index].answer ? "true" : "false"}
                onClick={() => setSelected(i)}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition",
                  selected === i
                    ? "border-navy-400 bg-navy-50 text-navy-800 ring-4 ring-navy-50"
                    : "border-slate-200 text-slate-600 hover:border-navy-200 hover:bg-slate-50",
                )}
              >
                <span className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold",
                  selected === i ? "bg-navy-600 text-white" : "bg-slate-100 text-slate-500",
                )}>
                  {String.fromCharCode(65 + i)}
                </span>
                {option}
              </button>
            ))}
          </div>
          <div className="mt-7 flex items-center justify-between gap-3">
            <button
              onClick={() => { if (index > 0) { setIndex(index - 1); setSelected(answers[index - 1] ?? null); } }}
              disabled={index === 0}
              className="btn-ghost"
            >
              <ChevronLeft className="h-4 w-4" /> Oldingi
            </button>
            <button data-testid="tournament-next" onClick={answer} disabled={selected === null} className="btn-primary">
              {index + 1 === questions.length ? "Natijani yuborish" : "Keyingi savol"} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {finished && savedResult && (
        <div data-testid="tournament-result" className="card mx-auto max-w-3xl overflow-hidden">
          <div className={cn("relative overflow-hidden p-8 text-center text-white", savedResult.giftWon ? "hero-gradient" : "bg-navy-800")}>
            <div className="grid-pattern pointer-events-none absolute inset-0 opacity-40" />
            <div className="relative">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
                {savedResult.giftWon ? <Gift className="h-8 w-8 text-amber-300" /> : <Trophy className="h-8 w-8 text-cyan-300" />}
              </div>
              <h3 className="mt-4 text-2xl font-extrabold">
                {savedResult.score} / {savedResult.total} · {savedResult.percent}%
              </h3>
              <p className="mt-1 text-sm text-blue-100/80">{TOURNAMENT_DAY_LABELS[day - 1]} natijangiz saqlandi.</p>
              {savedResult.giftWon ? (
                <p data-testid="tournament-gift" className="mx-auto mt-4 max-w-md rounded-2xl bg-amber-400/20 px-4 py-3 text-sm font-bold text-amber-100 ring-1 ring-amber-300/40">
                  🎉 Tabriklaymiz! Siz kunning eng yuqori ballini to'pladingiz va sirli sovg'a yutib oldingiz!
                </p>
              ) : (
                <p className="mx-auto mt-4 max-w-md rounded-2xl bg-white/10 px-4 py-3 text-xs text-blue-100/80">
                  Bu kunlik sovg'aning egasi: <b className="text-white">{leaderboard.find((r) => r.giftWon)?.firstName ?? "—"}</b>.
                  Qayta urinib, 1-o'ringa chiqishingiz mumkin.
                </p>
              )}
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3 p-5">
            <button onClick={start} className="btn-primary"><RotateCcw className="h-4 w-4" /> Qayta urinish</button>
            <button onClick={reset} className="btn-soft">Turnir jadvaliga qaytish</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <div className="card p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="section-title">{TOURNAMENT_DAY_LABELS[day - 1]} · Eng yaxshi 10</h3>
              <p className="mt-1 text-xs text-slate-500">Eng yuqori ball olgan ishtirokchi 1-o'rin va sirli sovg'a egasi.</p>
            </div>
            <span className="chip bg-navy-50 text-navy-700 ring-navy-100"><Users className="h-3.5 w-3.5" /> {leaderboard.length} ishtirokchi</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wide text-slate-400">
                  <th className="pb-3 pl-1 font-bold">O'rin</th>
                  <th className="pb-3 font-bold">Ishtirokchi</th>
                  <th className="pb-3 font-bold">Guruh</th>
                  <th className="pb-3 font-bold">Ball</th>
                  <th className="pb-3 pr-1 text-right font-bold">Sovg'a</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((row, i) => (
                  <tr
                    key={row.id}
                    data-testid="leaderboard-row"
                    className={cn("border-b border-slate-50 last:border-0", i === 0 && "bg-amber-50/60")}
                  >
                    <td className="py-3 pl-1">
                      <span className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-lg text-xs font-extrabold",
                        i === 0 ? "bg-amber-400 text-white" : i === 1 ? "bg-slate-300 text-white" : i === 2 ? "bg-amber-700 text-white" : "bg-slate-100 text-slate-500",
                      )}>
                        {i === 0 ? <Crown className="h-4 w-4" /> : i + 1}
                      </span>
                    </td>
                    <td className="py-3 font-semibold text-ink">{row.firstName} {row.lastName}</td>
                    <td className="py-3 text-xs text-slate-500">{row.group}</td>
                    <td className="py-3">
                      <span className="font-extrabold text-navy-700">{row.score}</span>
                      <span className="text-xs text-slate-400">/{row.total}</span>
                    </td>
                    <td className="py-3 pr-1 text-right">
                      {row.giftWon ? <Gift data-testid="gift-winner" className="ml-auto h-4 w-4 text-amber-500" /> : <span className="text-slate-300">—</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {leaderboard.length === 0 && <p className="py-8 text-center text-sm text-slate-400">Bu kun uchun natija yo'q.</p>}
        </div>

        <div className="card p-5 sm:p-6">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="section-title">7 kunlik natijalar grafigi</h3>
              <p className="mt-1 text-xs text-slate-500">Har kungi eng yuqori ball (maksimum {QUESTIONS_PER_DAY}).</p>
            </div>
            <span className="chip bg-violet-50 text-violet-700 ring-violet-100"><Sparkles className="h-3.5 w-3.5" /> TOP</span>
          </div>
          <Chart data={chartData} variant="bar" className="mt-4" suffix="" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="card flex items-center gap-3 p-4">
          <Award className="h-5 w-5 shrink-0 text-amber-500" />
          <p className="text-xs text-slate-600"><b className="text-ink">1-o'rin</b> — sirli sovg'a egasi</p>
        </div>
        <div className="card flex items-center gap-3 p-4">
          <Medal className="h-5 w-5 shrink-0 text-navy-500" />
          <p className="text-xs text-slate-600"><b className="text-ink">Top 10</b> — kunning eng yaxshilari</p>
        </div>
        <div className="card flex items-center gap-3 p-4">
          <Trophy className="h-5 w-5 shrink-0 text-violet-500" />
          <p className="text-xs text-slate-600"><b className="text-ink">7 kun</b> — yakuniy turnir jadvali</p>
        </div>
      </div>

    </section>
  );
}
