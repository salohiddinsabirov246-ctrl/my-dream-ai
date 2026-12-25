
import { useEffect, useState, type CSSProperties } from "react";
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Check,
  ChevronLeft,
  ClipboardList,
  GraduationCap,
  Lightbulb,
  Play,
  RefreshCw,
  RotateCw,
  Sparkles,
  Trophy,
  Volume2,
  X,
} from "lucide-react";
import { PageHeader, ProgressRing } from "@/components/ui";
import { Tournament } from "@/components/Tournament";
import { GRAMMAR, QUIZ, WORDS, type QuizQuestion } from "@/lib/english-data";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

type Tab = "words" | "grammar" | "quiz" | "turnir";
const LEARNED_KEY = "my-dream-ai:learned-words";

const TABS: Array<{ id: Tab; label: string; icon: typeof BookOpen }> = [
  { id: "words", label: "Yangi so'zlar", icon: BookMarked },
  { id: "grammar", label: "Grammatika", icon: BookOpen },
  { id: "quiz", label: "Test", icon: ClipboardList },
  { id: "turnir", label: "7 kunlik turnir", icon: Trophy },
];

function shuffle<T>(items: T[]): T[] {
  return [...items].sort(() => Math.random() - 0.5);
}

export default function EnglishPage() {
  const { data, addEnglishResult } = useStore();
  const [tab, setTab] = useState<Tab>("words");
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [learned, setLearned] = useState<string[]>([]);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LEARNED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setLearned(parsed.filter((x): x is string => typeof x === "string"));
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LEARNED_KEY, JSON.stringify(learned));
    } catch {
      // ignore
    }
  }, [learned]);

  const best = data.englishResults.length
    ? Math.max(...data.englishResults.map((r) => Math.round((r.score / r.total) * 100)))
    : 0;
  const correctCount = finished
    ? questions.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0)
    : 0;
  const scorePercent = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;

  function speak(word: string) {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = "en-US";
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  }

  function toggleLearned(id: string) {
    setLearned((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function startQuiz(count = 10) {
    setQuestions(shuffle(QUIZ).slice(0, Math.min(count, QUIZ.length)));
    setIndex(0);
    setSelected(null);
    setAnswers([]);
    setFinished(false);
    setSaved(false);
    setTab("quiz");
  }

  function nextQuestion() {
    if (selected === null) return;
    const nextAnswers = [...answers];
    nextAnswers[index] = selected;
    setAnswers(nextAnswers);
    if (index + 1 >= questions.length) {
      setFinished(true);
      if (!saved) {
        const correct = questions.reduce((sum, q, i) => sum + (nextAnswers[i] === q.answer ? 1 : 0), 0);
        addEnglishResult({ score: correct, total: questions.length, correct, title: "Ingliz tili testi" });
        setSaved(true);
      }
    } else {
      setIndex(index + 1);
      setSelected(null);
    }
  }

  return (
    <div>
      <PageHeader
        title="Ingliz tili murabbiysi"
        description="Yangi so'zlarni o'rganing, grammatika qoidalarini mustahkamlang, test topshiring va 7 kunlik turnirda sirli sovg'a yuting."
        icon={GraduationCap}
        actions={<button onClick={() => startQuiz(10)} className="btn-primary"><Play className="h-4 w-4" /> Testni boshlash</button>}
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="card flex items-center gap-4 p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-600"><BookMarked className="h-6 w-6" /></div>
          <div><p className="text-2xl font-extrabold text-ink">{learned.length}/{WORDS.length}</p><p className="text-xs text-slate-500">O'zlashtirilgan so'zlar</p></div>
        </div>
        <div className="card flex items-center gap-4 p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600"><Trophy className="h-6 w-6" /></div>
          <div><p className="text-2xl font-extrabold text-ink">{best}%</p><p className="text-xs text-slate-500">Eng yaxshi natija</p></div>
        </div>
        <div className="card flex items-center gap-4 p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600"><Sparkles className="h-6 w-6" /></div>
          <div><p className="text-2xl font-extrabold text-ink">{data.englishResults.length}</p><p className="text-xs text-slate-500">Topshirilgan testlar</p></div>
        </div>
      </div>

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

      {tab === "words" && (
        <section className="animate-fade-up">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="section-title">Kunlik so'zlar</h3>
              <p className="mt-1 text-xs text-slate-500">Kartaga bosing — tarjima va misol ko'rinadi. Ovozli talaffuz uchun 🔊 tugmasini bosing.</p>
            </div>
            <span className="chip bg-violet-50 text-violet-700 ring-violet-100">{learned.length} ta o'rganildi</span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {WORDS.map((word, i) => {
              const isFlipped = flipped[word.id];
              const isLearned = learned.includes(word.id);
              return (
                <div
                  key={word.id}
                  className="card card-hover group relative min-h-[184px] animate-fade-up cursor-pointer p-5"
                  style={{ animationDelay: `${i * 35}ms` } as CSSProperties}
                  onClick={() => setFlipped((prev) => ({ ...prev, [word.id]: !prev[word.id] }))}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="chip bg-slate-50 text-slate-500 ring-slate-100">{word.category}</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); speak(word.word); }}
                      className="rounded-lg p-1.5 text-navy-500 transition hover:bg-navy-50"
                      aria-label={`${word.word} talaffuzi`}
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  {!isFlipped ? (
                    <div className="mt-6 text-center">
                      <p className="text-2xl font-extrabold tracking-tight text-ink">{word.word}</p>
                      <p className="mt-1 text-xs text-slate-400">{word.transcription}</p>
                      <p className="mt-4 flex items-center justify-center gap-1 text-[11px] font-semibold text-navy-400">
                        <RotateCw className="h-3 w-3" /> Tarjimani ko'rish
                      </p>
                    </div>
                  ) : (
                    <div className="mt-5 text-center">
                      <p className="text-lg font-bold text-navy-700">{word.translation}</p>
                      <p className="mt-2 text-xs italic text-slate-500">“{word.example}”</p>
                      <p className="mt-1 text-[11px] text-slate-400">{word.exampleUz}</p>
                    </div>
                  )}
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleLearned(word.id); }}
                    className={cn(
                      "absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-lg border transition",
                      isLearned ? "border-emerald-200 bg-emerald-50 text-emerald-600" : "border-slate-200 bg-white text-slate-300 hover:border-emerald-200 hover:text-emerald-500",
                    )}
                    title={isLearned ? "O'rganilgan" : "O'rganilgan deb belgilash"}
                  >
                    <Check className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {tab === "grammar" && (
        <section className="grid grid-cols-1 gap-4 animate-fade-up lg:grid-cols-2">
          {GRAMMAR.map((item, i) => (
            <div key={item.id} className="card card-hover p-6" style={{ animationDelay: `${i * 60}ms` } as CSSProperties}>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-navy-600"><BookOpen className="h-5 w-5" /></span>
                <h3 className="text-base font-bold text-ink">{item.title}</h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">{item.rule}</p>
              <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
                <p className="text-sm font-semibold text-navy-800">{item.example}</p>
                <p className="mt-1 text-xs text-slate-500">{item.translation}</p>
              </div>
              <div className="mt-4 flex items-start gap-2 text-xs text-amber-700">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" /> {item.tip}
              </div>
            </div>
          ))}
        </section>
      )}

      {tab === "turnir" && <Tournament />}

      {tab === "quiz" && (
        <section className="animate-fade-up">
          {!questions.length && (
            <div className="card p-8 text-center">
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-navy-500 to-violet-600 text-white shadow-float">
                <Trophy className="h-9 w-9" />
              </div>
              <h3 className="text-xl font-extrabold text-ink">Bilimingizni sinab ko'ring</h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
                10 ta savol: lug'at va grammatika. Har bir to'g'ri javob uchun ball oling, natija profilingizga saqlanadi.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button onClick={() => startQuiz(5)} className="btn-soft">5 savol</button>
                <button onClick={() => startQuiz(10)} className="btn-primary"><Play className="h-4 w-4" /> 10 savol · Boshlash</button>
              </div>
            </div>
          )}

          {questions.length > 0 && !finished && (
            <div className="card mx-auto max-w-3xl p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Savol {index + 1} / {questions.length}</p>
                  <p className="mt-1 text-[11px] text-slate-500">{questions[index].type === "grammar" ? "Grammatika" : "Lug'at"}</p>
                </div>
                <span className="chip bg-navy-50 text-navy-700 ring-navy-100">{Math.round(((index) / questions.length) * 100)}% tugallandi</span>
              </div>
              <div className="mb-6 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-gradient-to-r from-navy-500 to-violet-500 transition-all duration-500" style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
              </div>
              <h3 className="text-lg font-bold leading-relaxed text-ink">{questions[index].question}</h3>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {questions[index].options.map((option, i) => {
                  const isSelected = selected === i;
                  return (
                    <button
                      key={option}
                      data-testid="quiz-option"
                      onClick={() => setSelected(i)}
                      className={cn(
                        "flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition",
                        isSelected
                          ? "border-navy-400 bg-navy-50 text-navy-800 ring-4 ring-navy-50"
                          : "border-slate-200 text-slate-600 hover:border-navy-200 hover:bg-slate-50",
                      )}
                    >
                      <span className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold",
                        isSelected ? "bg-navy-600 text-white" : "bg-slate-100 text-slate-500",
                      )}>
                        {String.fromCharCode(65 + i)}
                      </span>
                      {option}
                    </button>
                  );
                })}
              </div>
              <div className="mt-7 flex items-center justify-between gap-3">
                <button
                  onClick={() => { if (index > 0) { setIndex(index - 1); setSelected(answers[index - 1] ?? null); } }}
                  disabled={index === 0}
                  className="btn-ghost"
                >
                  <ChevronLeft className="h-4 w-4" /> Oldingi
                </button>
                <button onClick={nextQuestion} disabled={selected === null} className="btn-primary">
                  {index + 1 === questions.length ? "Natijani ko'rish" : "Keyingi savol"} <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {questions.length > 0 && finished && (
            <div className="mx-auto max-w-3xl space-y-5">
              <div className="card overflow-hidden">
                <div className="hero-gradient relative overflow-hidden p-8 text-center text-white">
                  <div className="grid-pattern pointer-events-none absolute inset-0 opacity-50" />
                  <div className="relative flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-8">
                    <ProgressRing value={scorePercent} size={120} />
                    <div className="text-left">
                      <p className="text-xs font-bold uppercase tracking-widest text-blue-200">Test yakunlandi</p>
                      <h3 className="mt-1 text-2xl font-extrabold">
                        {scorePercent >= 80 ? "Ajoyib natija! 🎉" : scorePercent >= 60 ? "Yaxshi ishladingiz! 👏" : "Yana mashq qiling 💪"}
                      </h3>
                      <p className="mt-2 text-sm text-blue-100/80">
                        {correctCount} / {questions.length} to'g'ri javob · Natija profilingizga saqlandi.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap justify-center gap-3 p-5">
                  <button onClick={() => startQuiz(10)} className="btn-primary"><RefreshCw className="h-4 w-4" /> Qayta sinash</button>
                  <button onClick={() => setQuestions([])} className="btn-soft">Testlar ro'yxatiga qaytish</button>
                </div>
              </div>

              <div className="card p-6">
                <h3 className="section-title mb-4">Javoblar tahlili</h3>
                <div className="space-y-3">
                  {questions.map((q, i) => {
                    const isCorrect = answers[i] === q.answer;
                    return (
                      <div key={q.id} className={cn("rounded-2xl border p-4", isCorrect ? "border-emerald-100 bg-emerald-50/40" : "border-rose-100 bg-rose-50/40")}>
                        <div className="flex items-start gap-3">
                          <span className={cn("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white", isCorrect ? "bg-emerald-500" : "bg-rose-500")}>
                            {isCorrect ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-ink">{q.question}</p>
                            <p className="mt-1 text-xs text-slate-500">
                              Siz: <b className={isCorrect ? "text-emerald-700" : "text-rose-700"}>{q.options[answers[i]] ?? "—"}</b>
                              {!isCorrect && <> · To'g'risi: <b className="text-emerald-700">{q.options[q.answer]}</b></>}
                            </p>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{q.explanation}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
