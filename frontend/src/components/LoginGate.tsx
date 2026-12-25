
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { BookOpen, Eye, EyeOff, GraduationCap, KeyRound, Languages, Loader2, ShieldCheck, Sparkles, TriangleAlert, Trophy, UserRound, Users } from "lucide-react";
import { Logo } from "./Logo";
import { useAuth } from "@/lib/auth";
import { GRADES, GROUP_NAMES } from "@/lib/roster";

export function LoginGate({ children }: { children: ReactNode }) {
  const { session, hydrated, error, login, clearError } = useAuth();
  const [grade, setGrade] = useState("");
  const [groupName, setGroupName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [code, setCode] = useState("");
  const [showCode, setShowCode] = useState(false);
  const [pending, setPending] = useState(false);
  const [entering, setEntering] = useState<{ role: "student" | "admin"; name: string; group: string } | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (!entering) return;
    setPct(0);
    setLeaving(false);
    const iv = setInterval(() => {
      setPct((p) => Math.min(100, p + Math.ceil(Math.random() * 5)));
    }, 45);
    const fade = setTimeout(() => setLeaving(true), 2000);
    const done = setTimeout(() => setEntering(null), 2400);
    return () => {
      clearInterval(iv);
      clearTimeout(fade);
      clearTimeout(done);
    };
  }, [entering]);

  const enteringOverlay = entering ? (
    <div
      data-testid="entering-overlay"
      className={`hero-gradient fixed inset-0 z-[100] flex animate-gradient-pan flex-col items-center justify-center overflow-hidden px-4 transition-opacity duration-500 ${leaving ? "opacity-0" : "opacity-100"}`}
    >
      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 animate-float rounded-full bg-violet-500/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 animate-float rounded-full bg-cyan-400/20 blur-3xl [animation-delay:800ms]" />
      <div className="relative flex animate-scale-in flex-col items-center text-center">
        <div className="relative">
          <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-[1.7rem]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="My Dream AI logotipi"
            className="relative h-28 w-28 rounded-[1.7rem] object-contain shadow-float"
          />
        </div>
        <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-white">
          {entering.role === "admin" ? "Admin panelga kirilmoqda" : "O'quvchi sahifasiga kirilmoqda"}
          <span className="animate-pulse">...</span>
        </h2>
        <p className="mt-2 text-sm font-medium text-blue-100/80">
          {[entering.name, entering.group].filter(Boolean).join(" · ")}
        </p>
        <div className="mt-6 h-2 w-64 max-w-[80vw] overflow-hidden rounded-full bg-white/15 ring-1 ring-white/20">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-navy-300 to-violet-400 transition-[width] duration-100 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-3 flex w-64 max-w-[80vw] items-center justify-between text-[11px] font-bold uppercase tracking-widest text-blue-100/70">
          <span>
            {pct < 40
              ? "Ma'lumotlar tekshirilmoqda"
              : pct < 85
                ? entering.role === "admin"
                  ? "Admin panel tayyorlanmoqda"
                  : "O'quvchi sahifasi tayyorlanmoqda"
                : "Xush kelibsiz!"}
          </span>
          <span className="font-mono text-cyan-200">{pct}%</span>
        </div>
      </div>
    </div>
  ) : null;

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy-950">
        <div className="animate-pulse"><Logo dark /></div>
      </div>
    );
  }

  if (session) {
    return (
      <>
        {children}
        {enteringOverlay}
      </>
    );
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (pending) return;
    setPending(true);
    const group = `${grade} ${groupName}`.trim();
    const ok = await login({ group, firstName, lastName, code });
    setPending(false);
    if (ok) {
      const rawName = firstName.trim();
      const isAdmin = rawName.toLocaleLowerCase() === "aqilbek";
      const displayName = isAdmin ? "Aqilbek" : `${rawName} ${lastName}`.trim();
      setEntering({
        role: isAdmin ? "admin" : "student",
        name: displayName,
        group: isAdmin ? "Admin" : group,
      });
    }
  }

  return (
    <div data-testid="login-gate" className="hero-gradient relative flex min-h-screen animate-gradient-pan items-start justify-center overflow-hidden px-4 pb-12 pt-6 sm:pt-8">
      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 animate-float rounded-full bg-violet-500/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
      <svg aria-hidden className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 animate-float text-white/10" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="50" cy="50" r="36" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 4" />
        <circle cx="50" cy="50" r="24" stroke="currentColor" strokeWidth="0.8" />
      </svg>
      <svg aria-hidden className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 text-white/10 [animation-delay:900ms]" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="50" cy="50" r="34" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 4" />
      </svg>
      <div aria-hidden className="pointer-events-none absolute left-[9%] top-[18%] hidden h-14 w-14 animate-float items-center justify-center rounded-2xl bg-white/10 text-cyan-200 shadow-float ring-1 ring-white/25 backdrop-blur lg:flex">
        <BookOpen className="h-6 w-6" />
      </div>
      <div aria-hidden className="pointer-events-none absolute right-[9%] top-[26%] hidden h-14 w-14 animate-float items-center justify-center rounded-2xl bg-white/10 text-amber-200 shadow-float ring-1 ring-white/25 backdrop-blur [animation-delay:500ms] lg:flex">
        <Trophy className="h-6 w-6" />
      </div>
      <div aria-hidden className="pointer-events-none absolute bottom-[16%] left-[13%] hidden h-12 w-12 animate-float items-center justify-center rounded-2xl bg-white/10 text-violet-200 shadow-float ring-1 ring-white/25 backdrop-blur [animation-delay:1000ms] lg:flex">
        <Languages className="h-5 w-5" />
      </div>
      <div aria-hidden className="pointer-events-none absolute bottom-[22%] right-[13%] hidden h-12 w-12 animate-float items-center justify-center rounded-2xl bg-white/10 text-white shadow-float ring-1 ring-white/25 backdrop-blur [animation-delay:1500ms] lg:flex">
        <Sparkles className="h-5 w-5" />
      </div>

      <div className="relative w-full max-w-md animate-scale-in">
        <div className="relative">
          <div aria-hidden className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-violet-600/45 via-navy-500/35 to-cyan-400/45 blur-2xl" />
          <div className="relative overflow-hidden rounded-3xl bg-white shadow-float ring-1 ring-white/40">
            <div aria-hidden className="h-1.5 bg-gradient-to-r from-violet-500 via-navy-500 to-cyan-400" />
          <div className="border-b border-slate-100 px-6 py-4 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="My Dream AI logotipi"
              className="mx-auto h-16 w-16 rounded-2xl object-contain shadow-soft"
            />
            <h1 className="gradient-text mt-2.5 text-xl font-extrabold tracking-tight">Platformaga kirish</h1>
            <p className="mx-auto mt-1 text-sm text-slate-500">
              Sinf yoki guruhingizni tanlab, kod bilan kiring.
            </p>
          </div>

          <form onSubmit={submit} className="space-y-3.5 px-6 py-5">
            <div className="space-y-2 rounded-2xl bg-slate-50 p-2.5 ring-1 ring-slate-200/80">
              <div className="flex items-center gap-2">
                <span className="flex w-16 shrink-0 items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  <Users className="h-3.5 w-3.5" /> Sinf
                </span>
                <div className="flex flex-1 gap-1.5" role="group" aria-label="Sinf">
                  {GRADES.map((g) => (
                    <button
                      key={g}
                      type="button"
                      aria-label={`${g}-sinf`}
                      aria-pressed={grade === g}
                      onClick={() => { setGrade(g); clearError(); }}
                      className={`flex-1 rounded-lg py-1.5 text-sm font-bold transition-all active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-navy-100 ${
                        grade === g
                          ? "bg-navy-600 text-white shadow-soft"
                          : "bg-white text-slate-500 ring-1 ring-slate-200 hover:text-navy-700 hover:ring-navy-200"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex w-16 shrink-0 items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  <GraduationCap className="h-3.5 w-3.5" /> Guruh
                </span>
                <div className="flex flex-1 gap-1.5" role="group" aria-label="Guruh">
                  {GROUP_NAMES.map((g) => (
                    <button
                      key={g}
                      type="button"
                      aria-pressed={groupName === g}
                      onClick={() => { setGroupName(g); clearError(); }}
                      className={`flex-1 truncate rounded-lg py-1.5 text-xs font-bold transition-all active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-navy-100 sm:text-sm ${
                        groupName === g
                          ? "bg-navy-600 text-white shadow-soft"
                          : "bg-white text-slate-500 ring-1 ring-slate-200 hover:text-navy-700 hover:ring-navy-200"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
              <p className="pt-0.5 text-center text-[10px] text-slate-400">
                Sinf yoki guruhdan birini tanlash yetarli
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="login-first" className="label flex items-center gap-2"><UserRound className="h-3.5 w-3.5" /> Ism</label>
                <input
                  id="login-first"
                  aria-label="Ism"
                  className="input"
                  placeholder="Masalan: Aziza"
                  value={firstName}
                  onChange={(e) => { setFirstName(e.target.value); clearError(); }}
                  autoComplete="given-name"
                  required
                />
              </div>
              <div>
                <label htmlFor="login-last" className="label flex items-center gap-2"><UserRound className="h-3.5 w-3.5" /> Familiya</label>
                <input
                  id="login-last"
                  aria-label="Familiya"
                  className="input"
                  placeholder="Ixtiyoriy"
                  value={lastName}
                  onChange={(e) => { setLastName(e.target.value); clearError(); }}
                  autoComplete="family-name"
                />
              </div>
            </div>

            <div>
              <label htmlFor="login-code" className="label flex items-center gap-2"><KeyRound className="h-3.5 w-3.5" /> Kirish kodi</label>
              <div className="relative">
                <input
                  id="login-code"
                  aria-label="Kod"
                  type={showCode ? "text" : "password"}
                  className="input pr-11 font-mono tracking-widest"
                  placeholder="Kodni kiriting"
                  value={code}
                  onChange={(e) => { setCode(e.target.value); clearError(); }}
                  autoComplete="off"
                  required
                />
                <button
                  type="button"
                  aria-label={showCode ? "Kodini yashirish" : "Kodini ko'rsatish"}
                  onClick={() => setShowCode((v) => !v)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition hover:text-navy-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-navy-100"
                >
                  {showCode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="flex items-center gap-2 rounded-xl bg-rose-50 px-3 py-2.5 text-xs font-semibold text-rose-700">
                <TriangleAlert className="h-4 w-4 shrink-0" /> {error}
              </p>
            )}

            <button type="submit" disabled={pending} className="btn-primary w-full justify-center py-3 disabled:opacity-70">
              {pending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Tekshirilmoqda...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" /> Kirish
                </>
              )}
            </button>

            <p className="text-center text-[11px] text-slate-400">
              Kod ustozingizda · Academy — faqat ro‘yxatdagilar uchun
            </p>
          </form>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-blue-100/70">© 2026 My Dream AI · Ta'limning yangi avlodi</p>
      </div>
      {enteringOverlay}
    </div>
  );
}
