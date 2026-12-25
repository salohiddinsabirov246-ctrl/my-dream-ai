
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { X, Sparkles, ChevronRight } from "lucide-react";
import { Logo } from "./Logo";
import { GROUP_LABELS, NAV_ITEMS, type NavItem } from "./nav-config";
import { useAuth } from "@/lib/auth";
import { useStore } from "@/lib/store";
import { cn, initials } from "@/lib/utils";

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = useLocation().pathname;
  const { currentStudent, adminUnlocked } = useStore();
  const { session } = useAuth();
  const isTeacher = session?.role === "admin";
  const displayFirstName = session?.firstName ?? currentStudent?.firstName ?? "O'quvchi";
  const displayLastName = session?.lastName ?? currentStudent?.lastName ?? "";

  const groups: NavItem["group"][] = ["asosiy", "talim", "hisob"];

  return (
    <>
      {open && (
        <button
          aria-label="Menyuni yopish"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-navy-950/60 backdrop-blur-sm lg:hidden"
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[272px] flex-col overflow-hidden border-r border-white/5 bg-navy-950 text-white transition-transform duration-300 ease-out lg:translate-x-0",
          open ? "translate-x-0 shadow-float" : "-translate-x-full",
        )}
      >
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-navy-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-64 w-64 rounded-full bg-violet-600/20 blur-3xl" />

        <div className="relative flex items-center justify-between px-6 pb-7 pt-6">
          <Link to="/" onClick={onClose}>
            <Logo dark />
          </Link>
          <button
            onClick={onClose}
            aria-label="Yopish"
            className="rounded-lg p-1.5 text-blue-200 transition hover:bg-white/10 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="relative flex-1 overflow-y-auto px-3 pb-4">
          {groups.map((group) => (
            <div key={group} className="mb-6">
              <p className="mb-2 px-4 text-[10px] font-bold tracking-[.18em] text-blue-300/60">{GROUP_LABELS[group]}</p>
              <div className="space-y-1">
                {NAV_ITEMS.filter((item) => item.group === group).map((item) => {
                  const active = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={onClose}
                      className={cn(
                        "group relative flex items-center gap-3 rounded-xl px-4 py-2.5 text-[13px] font-medium transition-all duration-200",
                        active
                          ? "bg-white/12 text-white shadow-soft ring-1 ring-white/10"
                          : "text-blue-100/70 hover:bg-white/5 hover:text-white",
                      )}
                    >
                      {active && <span className="absolute -left-3 top-1/2 h-7 w-1 -translate-y-1/2 rounded-r-full bg-cyan-300" />}
                      <Icon className={cn("h-[18px] w-[18px]", active ? "text-cyan-300" : "text-blue-300/70 group-hover:text-cyan-200")} />
                      <span className="flex-1">{item.label}</span>
                      {item.href === "/admin" && adminUnlocked && (
                        <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                      )}
                      {!active && <ChevronRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-60" />}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="relative space-y-3 p-4">
          <Link
            to="/ai-teacher"
            onClick={onClose}
            className="block rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-cyan-300/40 hover:bg-white/10"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <Sparkles className="h-4 w-4 text-cyan-300" /> AI yordamchisi
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-blue-100/60">
              Har qanday fan bo'yicha savol bering — darhol tushuntirib beradi.
            </p>
          </Link>

          <div className="flex items-center gap-3 rounded-2xl bg-white/5 px-3 py-3 ring-1 ring-white/10">
            <div className={cn("flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br text-xs font-bold text-white", isTeacher ? "from-cyan-500 to-blue-600" : currentStudent?.color ?? "from-blue-500 to-indigo-600")}>
              {initials(displayFirstName, displayLastName || (isTeacher ? "A" : "Q"))}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-white">
                {displayFirstName} {displayLastName}
              </p>
              <p className="text-[11px] text-blue-200/60">{isTeacher ? "O'qituvchi · Admin" : `${currentStudent?.className ?? ""} · O'quvchi`}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
