
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  Bot,
  BookOpen,
  Calculator,
  Check,
  FlaskConical,
  Info,
  Languages,
  Lightbulb,
  RotateCcw,
  Send,
  Sparkles,
  Atom,
  Code2,
  Trash2,
} from "lucide-react";
import { PageHeader } from "@/components/ui";
import { useStore } from "@/lib/store";
import { generateDemoReply } from "@/lib/demo-ai";
import { cn } from "@/lib/utils";

const SUGGESTIONS = [
  "25 × 4 + 10 = ?",
  "Kvadrat tenglamani qanday yechaman?",
  "Present Perfect qoidasini tushuntir",
  "Nyuton qonunlari nima?",
  "\"Achieve\" so'zining ma'nosi?",
  "Pifagor teoremasini tushuntir",
];

const SUBJECTS = [
  { icon: Calculator, label: "Matematika", color: "bg-blue-50 text-blue-600" },
  { icon: Languages, label: "Ingliz tili", color: "bg-violet-50 text-violet-600" },
  { icon: Atom, label: "Fizika", color: "bg-cyan-50 text-cyan-600" },
  { icon: FlaskConical, label: "Kimyo va biologiya", color: "bg-emerald-50 text-emerald-600" },
  { icon: BookOpen, label: "Tarix va adabiyot", color: "bg-amber-50 text-amber-600" },
  { icon: Code2, label: "Informatika", color: "bg-indigo-50 text-indigo-600" },
];

function timeLabel(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export default function AITeacherPage() {
  const { data, hydrated, addChatMessage, clearChat } = useStore();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"loading" | "demo" | "live">("loading");
  const [fallbackNotice, setFallbackNotice] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/ai")
      .then((res) => res.json())
      .then((json: { demo?: boolean }) => {
        if (active) setMode(json.demo ? "demo" : "live");
      })
      .catch(() => active && setMode("demo"));
    return () => { active = false; };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [data.chat, loading]);

  async function send(text?: string) {
    const message = (text ?? input).trim();
    if (!message || loading) return;

    const history = data.chat.slice(-10).map((m) => ({ role: m.role, content: m.content }));
    addChatMessage({ role: "user", content: message, subject: "savol" });
    setInput("");
    setLoading(true);
    setFallbackNotice(false);

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history }),
      });
      if (!response.ok) throw new Error("API xatosi");
      const json = (await response.json()) as {
        demo?: boolean;
        fallback?: boolean;
        reply?: { content?: string; subject?: string };
      };
      if (json.demo) setMode("demo");
      const content = json.reply?.content ?? generateDemoReply(message).content;
      addChatMessage({ role: "assistant", content, subject: json.reply?.subject ?? "AI" });
      if (json.fallback) setFallbackNotice(true);
    } catch {
      setMode("demo");
      const local = generateDemoReply(message);
      addChatMessage({ role: "assistant", content: local.content, subject: local.subject });
      setFallbackNotice(true);
    } finally {
      setLoading(false);
      textareaRef.current?.focus();
    }
  }

  const userCount = data.chat.filter((m) => m.role === "user").length;

  return (
    <div>
      <PageHeader
        title="AI o'qituvchi"
        description="Sun'iy intellekt bilan suhbatlashing. Matematika, ingliz tili va boshqa fanlar bo'yicha savol bering — tushunarli javob oling."
        icon={Bot}
        actions={
          <div className="flex items-center gap-2">
            <span className={cn(
              "inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold ring-1 ring-inset",
              mode === "live" ? "bg-emerald-50 text-emerald-700 ring-emerald-100" : "bg-amber-50 text-amber-700 ring-amber-100",
            )}>
              <span className={cn("h-2 w-2 rounded-full", mode === "live" ? "bg-emerald-500" : "animate-pulse bg-amber-500")} />
              {mode === "loading" ? "Holat tekshirilmoqda..." : mode === "live" ? "AI rejim · API ulangan" : "DEMO REJIM"}
            </span>
            <button
              onClick={() => {
                if (window.confirm("Suhbat tarixini o'chirishni xohlaysizmi?")) {
                  clearChat();
                  setFallbackNotice(false);
                }
              }}
              className="btn-ghost"
              title="Suhbatni tozalash"
            >
              <Trash2 className="h-4 w-4" /> <span className="hidden sm:inline">Tozalash</span>
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_300px]">
        <section className="card flex h-[calc(100vh-230px)] min-h-[560px] flex-col overflow-hidden">
          <div className="flex items-center gap-3 border-b border-slate-100 bg-gradient-to-r from-navy-50/70 to-white px-5 py-4">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-600 text-white shadow-soft">
              <Bot className="h-5 w-5" />
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-400" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-ink">MY DREAM AI o'qituvchi</p>
              <p className="text-[11px] text-slate-500">24/7 yordam · O'zbek tilida javob</p>
            </div>
            <Sparkles className="h-5 w-5 animate-pulse text-navy-300" />
          </div>

          {mode === "demo" && (
            <div className="flex items-start gap-2 border-b border-amber-100 bg-amber-50/80 px-5 py-2.5 text-[11px] leading-relaxed text-amber-800">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>
                <b>Demo rejim:</b> API kaliti ulanmagan. Javoblar qurilmadagi bilim bazasi va mahalliy hisoblagich yordamida yaratiladi. To'liq AI uchun <code className="rounded bg-white/70 px-1">OPENAI_API_KEY</code> ni serverga qo'ying.
              </span>
            </div>
          )}
          {fallbackNotice && (
            <div className="border-b border-rose-100 bg-rose-50 px-5 py-2 text-[11px] text-rose-700">
              API vaqtincha ishlamadi — javob demo rejimda yaratildi.
            </div>
          )}

          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-6">
            {data.chat.map((message) => (
              <div key={message.id} className={cn("message-enter flex gap-3", message.role === "user" && "flex-row-reverse")}>
                <div className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white",
                  message.role === "assistant" ? "bg-navy-600" : "bg-gradient-to-br from-blue-500 to-indigo-600",
                )}>
                  {message.role === "assistant" ? <Bot className="h-4 w-4" /> : <span className="text-[10px] font-bold">O'Q</span>}
                </div>
                <div className={cn("max-w-[82%] sm:max-w-[72%]", message.role === "user" && "text-right")}>
                  <div className={cn(
                    "inline-block rounded-2xl px-4 py-3 text-left text-[13px] leading-relaxed shadow-soft",
                    message.role === "assistant"
                      ? "rounded-tl-md border border-slate-100 bg-white text-ink"
                      : "rounded-tr-md bg-navy-600 text-white",
                  )}>
                    <p className="whitespace-pre-wrap">{message.content}</p>
                  </div>
                  <div className="mt-1 flex items-center gap-2 px-1 text-[10px] text-slate-400">
                    <span>{hydrated ? timeLabel(message.createdAt) : ""}</span>
                    {message.role === "assistant" && message.subject && <span>· {message.subject}</span>}
                    {message.role === "user" && <Check className="h-3 w-3 text-navy-400" />}
                  </div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="message-enter flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-navy-600 text-white"><Bot className="h-4 w-4" /></div>
                <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-md border border-slate-100 bg-white px-4 py-4 shadow-soft">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="typing-dot h-2 w-2 rounded-full bg-navy-400" style={{ animationDelay: `${i * 150}ms` }} />
                  ))}
                  <span className="ml-2 text-[11px] text-slate-400">Javob yozilmoqda...</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="border-t border-slate-100 bg-white px-4 py-3 sm:px-6">
            <div className="no-scrollbar mb-3 flex gap-2 overflow-x-auto">
              {SUGGESTIONS.map((item) => (
                <button
                  key={item}
                  onClick={() => send(item)}
                  disabled={loading}
                  className="shrink-0 rounded-full border border-navy-100 bg-navy-50 px-3 py-1.5 text-[11px] font-semibold text-navy-700 transition hover:bg-navy-100 disabled:opacity-50"
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50/60 p-2 focus-within:border-navy-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-navy-50">
              <textarea
                ref={textareaRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void send();
                  }
                }}
                placeholder="Savolingizni yozing... (Enter — yuborish)"
                className="max-h-32 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-slate-400"
              />
              <button
                onClick={() => void send()}
                disabled={!input.trim() || loading}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-600 text-white shadow-soft transition hover:bg-navy-700 disabled:opacity-40"
                aria-label="Yuborish"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-slate-400">
              AI javoblari o'quv maqsadi uchun mo'ljallangan · Javoblar o'zbek tilida
            </p>
          </div>
        </section>

        <aside className="space-y-5">
          <div className="card animate-slide-in p-5">
            <div className="mb-4 flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-amber-500" />
              <h3 className="section-title">Nima so'rash mumkin?</h3>
            </div>
            <div className="space-y-2.5">
              {SUBJECTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-slate-50">
                    <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${item.color}`}><Icon className="h-4 w-4" /></span>
                    <span className="text-xs font-semibold text-slate-600">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card animate-slide-in p-5" style={{ animationDelay: "100ms" } as CSSProperties}>
            <h3 className="section-title">Suhbat statistikasi</h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-navy-50 p-3 text-center">
                <p className="text-xl font-extrabold text-navy-700">{userCount}</p>
                <p className="text-[10px] font-semibold text-slate-500">Savollar</p>
              </div>
              <div className="rounded-2xl bg-violet-50 p-3 text-center">
                <p className="text-xl font-extrabold text-violet-700">{data.chat.length - userCount}</p>
                <p className="text-[10px] font-semibold text-slate-500">Javoblar</p>
              </div>
            </div>
            <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-800">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              {mode === "demo"
                ? "Demo rejimda murakkab masalalar cheklangan bo'lishi mumkin."
                : "AI rejim faol: istalgan mavzu bo'yicha chuqur savol bering."}
            </div>
          </div>

          <button
            onClick={() => { void send("Assalomu alaykum!"); }}
            className="btn-soft w-full"
          >
            <RotateCcw className="h-4 w-4" /> Suhbatni boshlash
          </button>
        </aside>
      </div>
    </div>
  );
}
