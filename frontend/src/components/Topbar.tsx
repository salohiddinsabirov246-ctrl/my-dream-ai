
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  ChevronDown,
  Command,
  LogOut,
  Menu,
  Moon,
  Search,
  Sun,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import { NAV_ITEMS, pageTitle } from "./nav-config";
import { useAuth } from "@/lib/auth";
import { useStore } from "@/lib/store";
import { cn, dateOffset, dueLabel, initials } from "@/lib/utils";

export function Topbar({ onMenu }: { onMenu: () => void }) {
  const pathname = useLocation().pathname;
  const router = useNavigate();
  const { data, hydrated, currentStudent, resetData } = useStore();
  const { session, logout } = useAuth();
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [darkMode, setDarkMode] = useState(
    () => typeof document !== "undefined" && document.documentElement.classList.contains("dark"),
  );
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    try {
      localStorage.setItem("my-dream-ai-theme", darkMode ? "dark" : "light");
    } catch {
      // ignore
    }
  }, [darkMode]);

  const alerts = useMemo(() => {
    const soon = hydrated
      ? data.homework
          .filter((h) => !h.completed && h.dueDate <= dateOffset(2))
          .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
      : [];
    return { homework: soon, news: data.news.slice(0, 2), count: soon.length };
  }, [data.homework, data.news, hydrated]);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
        setNotificationOpen(false);
        setProfileOpen(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
    else setQuery("");
  }, [searchOpen]);

  const results = NAV_ITEMS.filter((item) =>
    `${item.label} ${item.description}`.toLowerCase().includes(query.toLowerCase().trim()),
  );

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1500px] items-center gap-3 px-4 sm:px-6 lg:px-8">
          <button
            onClick={onMenu}
            aria-label="Menyuni ochish"
            className="rounded-xl p-2 text-navy-800 transition hover:bg-navy-50 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              MY DREAM <span className="text-slate-300">/</span> <span className="text-navy-500">AI</span>
            </div>
            <h1 className="truncate text-base font-bold tracking-tight text-ink sm:text-lg">{pageTitle(pathname)}</h1>
          </div>

          <button
            onClick={() => setSearchOpen(true)}
            className="hidden h-10 w-56 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-sm text-slate-400 transition hover:border-navy-200 hover:bg-white md:flex xl:w-72"
          >
            <Search className="h-4 w-4" />
            <span className="flex-1 text-left">Qidirish...</span>
            <span className="flex items-center gap-0.5 rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-400">
              <Command className="h-2.5 w-2.5" /> K
            </span>
          </button>

          <button
            onClick={() => setSearchOpen(true)}
            aria-label="Qidirish"
            className="rounded-xl p-2 text-slate-500 transition hover:bg-navy-50 md:hidden"
          >
            <Search className="h-5 w-5" />
          </button>

          <button
            onClick={() => setDarkMode((v) => !v)}
            aria-label={darkMode ? "Kunduzgi rejim" : "Tungi rejim"}
            title={darkMode ? "Kunduzgi rejim" : "Tungi rejim"}
            className="rounded-xl p-2 text-slate-500 transition hover:bg-navy-50 hover:text-navy-700"
          >
            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          <div className="relative">
            <button
              onClick={() => {
                setNotificationOpen((v) => !v);
                setProfileOpen(false);
              }}
              aria-label="Bildirishnomalar"
              className="relative rounded-xl p-2 text-slate-500 transition hover:bg-navy-50 hover:text-navy-700"
            >
              <Bell className="h-5 w-5" />
              {alerts.count > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white ring-2 ring-white">
                  {alerts.count}
                </span>
              )}
            </button>
            {notificationOpen && (
              <div className="absolute right-0 top-12 z-50 w-[min(90vw,360px)] animate-scale-in rounded-2xl border border-slate-100 bg-white p-3 shadow-float">
                <div className="mb-2 flex items-center justify-between px-1">
                  <p className="text-sm font-bold">Bildirishnomalar</p>
                  <button onClick={() => setNotificationOpen(false)} className="text-slate-400 hover:text-slate-700">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="max-h-80 space-y-1 overflow-y-auto">
                  {alerts.homework.map((h) => {
                    const due = hydrated ? dueLabel(h.dueDate) : { text: "", tone: "ok" as const };
                    return (
                      <Link
                        key={h.id}
                        to="/homework"
                        onClick={() => setNotificationOpen(false)}
                        className="flex gap-3 rounded-xl p-2.5 transition hover:bg-slate-50"
                      >
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-rose-500" />
                        <span>
                          <span className="block text-xs font-semibold text-ink">{h.title}</span>
                          <span className="text-[11px] text-slate-500">{h.subject} · {due.text}</span>
                        </span>
                      </Link>
                    );
                  })}
                  {alerts.news.map((n) => (
                    <Link
                      key={n.id}
                      to="/news"
                      onClick={() => setNotificationOpen(false)}
                      className="flex gap-3 rounded-xl p-2.5 transition hover:bg-slate-50"
                    >
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-500" />
                      <span>
                        <span className="block text-xs font-semibold text-ink">{n.title}</span>
                        <span className="text-[11px] text-slate-500">Maktab yangiligi</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => {
                setProfileOpen((v) => !v);
                setNotificationOpen(false);
              }}
              aria-label="Profil menyusi"
              className="flex items-center gap-2 rounded-xl p-1 pr-2 transition hover:bg-navy-50"
            >
              <div className={cn("flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br text-xs font-bold text-white shadow-soft", session?.role === "admin" ? "from-cyan-500 to-blue-600" : currentStudent?.color ?? "from-blue-500 to-indigo-600")}>
                {initials(session?.firstName ?? currentStudent?.firstName ?? "O", session?.lastName ?? currentStudent?.lastName ?? "Q")}
              </div>
              <ChevronDown className="hidden h-4 w-4 text-slate-400 sm:block" />
            </button>
            {profileOpen && (
              <div className="absolute right-0 top-12 z-50 w-64 animate-scale-in rounded-2xl border border-slate-100 bg-white p-2 shadow-float">
                <div className="border-b border-slate-100 px-3 py-3">
                  <p className="text-sm font-bold">{session?.firstName ?? currentStudent?.firstName} {session?.lastName ?? currentStudent?.lastName}</p>
                  <p className="text-xs text-slate-500">
                    {session?.group ?? currentStudent?.className} · {session?.role === "admin" ? "Admin" : "O'quvchi"}
                  </p>
                </div>
                <Link to="/profile" onClick={() => setProfileOpen(false)} className="mt-1 flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50">
                  <UserRound className="h-4 w-4" /> Mening profilim
                </Link>
                {session?.role === "admin" && (
                  <Link to="/admin" onClick={() => setProfileOpen(false)} className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50">
                    <ShieldCheck className="h-4 w-4" /> Admin panel
                  </Link>
                )}
                <button
                  data-testid="logout"
                  onClick={() => { logout(); setProfileOpen(false); router("/"); }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-rose-600 hover:bg-rose-50"
                >
                  <LogOut className="h-4 w-4" /> Tizimdan chiqish
                </button>
                <button
                  onClick={() => {
                    if (window.confirm("Barcha ma'lumotlarni dastlabki holatga qaytarishni xohlaysizmi?")) {
                      resetData();
                      setProfileOpen(false);
                      router("/");
                    }
                  }}
                  className="mt-1 w-full rounded-xl border border-slate-100 px-3 py-2 text-left text-xs font-semibold text-slate-400 hover:bg-slate-50"
                >
                  Ma'lumotlarni tiklash
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {searchOpen && (
        <div className="fixed inset-0 z-[80] flex items-start justify-center bg-navy-950/50 px-4 pt-[10vh] backdrop-blur-sm" onClick={() => setSearchOpen(false)}>
          <div className="w-full max-w-xl animate-scale-in overflow-hidden rounded-3xl bg-white shadow-float" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
              <Search className="h-5 w-5 text-navy-500" />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && results[0]) {
                    router(results[0].href);
                    setSearchOpen(false);
                  }
                }}
                placeholder="Sahifa yoki bo'lim qidirish..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
              <kbd className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-500">ESC</kbd>
            </div>
            <div className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && <p className="px-4 py-8 text-center text-sm text-slate-400">Hech narsa topilmadi</p>}
              {results.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.href}
                    onClick={() => { router(item.href); setSearchOpen(false); }}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition hover:bg-navy-50"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-50 text-navy-600"><Icon className="h-4 w-4" /></span>
                    <span className="flex-1">
                      <span className="block text-sm font-semibold text-ink">{item.label}</span>
                      <span className="block text-xs text-slate-500">{item.description}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
