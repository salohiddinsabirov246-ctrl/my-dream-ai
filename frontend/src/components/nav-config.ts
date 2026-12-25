import {
  Bot,
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  Newspaper,
  ShieldCheck,
  UserRound,
  Languages,
  Video,
  Award,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  description: string;
  group: "asosiy" | "talim" | "hisob";
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Bosh sahifa", icon: LayoutDashboard, description: "Umumiy ko'rinish va statistika", group: "asosiy" },
  { href: "/ai-teacher", label: "AI o'qituvchi", icon: Bot, description: "Sun'iy intellekt bilan suhbat", group: "asosiy" },
  { href: "/english", label: "Ingliz murabbiysi", icon: Languages, description: "So'zlar, grammatika va testlar", group: "asosiy" },
  { href: "/homework", label: "Uy vazifalari", icon: ClipboardList, description: "Vazifalaringizni boshqaring", group: "talim" },
  { href: "/schedule", label: "Dars jadvali", icon: CalendarDays, description: "Haftalik darslar jadvali", group: "talim" },
  { href: "/news", label: "Maktab yangiliklari", icon: Newspaper, description: "E'lonlar va tadbirlar", group: "talim" },
  { href: "/videos", label: "Videolar", icon: Video, description: "O'quvchilar videolari", group: "talim" },
  { href: "/results", label: "Natijalar", icon: Award, description: "O'quvchilar baho va natijalari", group: "hisob" },
  { href: "/profile", label: "O'quvchi profili", icon: UserRound, description: "Natijalar va yutuqlar", group: "hisob" },
  { href: "/admin", label: "Admin panel", icon: ShieldCheck, description: "Tizimni boshqarish", group: "hisob" },
];

export const GROUP_LABELS: Record<NavItem["group"], string> = {
  asosiy: "ASOSIY",
  talim: "TA'LIM",
  hisob: "HISOB",
};

export function pageTitle(pathname: string): string {
  return NAV_ITEMS.find((item) => item.href === pathname)?.label ?? "My Dream AI";
}
