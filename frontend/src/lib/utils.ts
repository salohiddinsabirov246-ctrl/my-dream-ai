import type { Priority, Subject } from "./types";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

export function dateOffset(days: number): string {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function formatDate(value: string): string {
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return value;
  return `${String(d).padStart(2, "0")}.${String(m).padStart(2, "0")}.${y}`;
}

export function todayISO(): string {
  return dateOffset(0);
}

export function dueLabel(value: string): { text: string; tone: "danger" | "warn" | "ok" } {
  const today = todayISO();
  if (value === today) return { text: "Bugun", tone: "danger" };
  if (value === dateOffset(1)) return { text: "Ertaga", tone: "warn" };
  if (value < today) return { text: "Muddati o'tgan", tone: "danger" };
  return { text: formatDate(value), tone: "ok" };
}

export function initials(first: string, last: string): string {
  return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
}

export function greeting(): string {
  const h = new Date().getHours();
  if (h < 6) return "Xayrli tun";
  if (h < 12) return "Xayrli tong";
  if (h < 17) return "Xayrli kun";
  return "Xayrli oqshom";
}

const UZ_MONTHS = [
  "yanvar", "fevral", "mart", "aprel", "may", "iyun",
  "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr",
];
const UZ_WEEKDAYS = ["yakshanba", "dushanba", "seshanba", "chorshanba", "payshanba", "juma", "shanba"];

export function longDate(): string {
  const d = new Date();
  return `${UZ_WEEKDAYS[d.getDay()]}, ${d.getDate()}-${UZ_MONTHS[d.getMonth()]} ${d.getFullYear()}-yil`;
}

const SUBJECT_STYLE: Record<string, { bg: string; text: string; dot: string; bar: string }> = {
  Matematika: { bg: "bg-blue-50", text: "text-blue-700", dot: "bg-blue-500", bar: "bg-blue-500" },
  "Ingliz tili": { bg: "bg-violet-50", text: "text-violet-700", dot: "bg-violet-500", bar: "bg-violet-500" },
  Fizika: { bg: "bg-cyan-50", text: "text-cyan-700", dot: "bg-cyan-500", bar: "bg-cyan-500" },
  Kimyo: { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500", bar: "bg-emerald-500" },
  Biologiya: { bg: "bg-green-50", text: "text-green-700", dot: "bg-green-500", bar: "bg-green-500" },
  Tarix: { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500", bar: "bg-amber-500" },
  Geografiya: { bg: "bg-teal-50", text: "text-teal-700", dot: "bg-teal-500", bar: "bg-teal-500" },
  Informatika: { bg: "bg-indigo-50", text: "text-indigo-700", dot: "bg-indigo-500", bar: "bg-indigo-500" },
  "O'zbek tili": { bg: "bg-rose-50", text: "text-rose-700", dot: "bg-rose-500", bar: "bg-rose-500" },
  "Jismoniy tarbiya": { bg: "bg-orange-50", text: "text-orange-700", dot: "bg-orange-500", bar: "bg-orange-500" },
};

export function subjectStyle(subject: Subject | string) {
  return SUBJECT_STYLE[subject] ?? { bg: "bg-slate-50", text: "text-slate-700", dot: "bg-slate-400", bar: "bg-slate-400" };
}

export function priorityStyle(priority: Priority) {
  if (priority === "yuqori") return { chip: "bg-rose-50 text-rose-700 ring-rose-100", dot: "bg-rose-500" };
  if (priority === "o'rta") return { chip: "bg-amber-50 text-amber-700 ring-amber-100", dot: "bg-amber-500" };
  return { chip: "bg-slate-50 text-slate-600 ring-slate-100", dot: "bg-slate-400" };
}

export function clamp(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, value));
}

export function formatTime(time: string): string {
  return time.slice(0, 5);
}
