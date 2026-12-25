import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { findAcademyStudent } from "./roster";
import { useStore } from "./store";

export type Role = "admin" | "student";

export interface AuthSession {
  role: Role;
  group: string;
  firstName: string;
  lastName: string;
}

interface LoginInput extends Omit<AuthSession, "role"> {
  code: string;
}

interface AuthContextValue {
  session: AuthSession | null;
  hydrated: boolean;
  error: string;
  login: (input: LoginInput) => Promise<boolean>;
  logout: () => void;
  clearError: () => void;
}

const AUTH_KEY = "my-dream-ai:auth:v2";
const ADMIN_KEY = "my-dream-ai:admin";
const TEACHER_ADMIN_NAME = "aqilbek";

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [error, setError] = useState("");
  const { data, hydrated: storeHydrated, addStudent, selectStudent, unlockAdmin, lockAdmin } = useStore();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<AuthSession>;
        if (
          parsed &&
          (parsed.role === "admin" || parsed.role === "student") &&
          typeof parsed.group === "string" &&
          typeof parsed.firstName === "string" &&
          typeof parsed.lastName === "string"
        ) {
          const validGroup = /^(((1|2|3|4|5)-sinf|(1|2|3|4|5)\s+(Oxford|Stanford|Academy))|(Oxford|Stanford|Academy))$/i.test(parsed.group.trim());
          const isTeacherAdmin =
            parsed.role === "admin" && parsed.firstName.trim().toLocaleLowerCase() === TEACHER_ADMIN_NAME;
          const academyOk =
            parsed.role !== "student" ||
            !/academy$/i.test(parsed.group.trim()) ||
            Boolean(findAcademyStudent(parsed.firstName, parsed.lastName));
          if ((parsed.role === "admin" ? isTeacherAdmin : validGroup) && academyOk) {
            setSession({
              role: parsed.role,
              group: parsed.group,
              firstName: parsed.firstName,
              lastName: parsed.lastName,
            });
          }
        }
      }
    } catch {
      // Saqlangan sessiya buzilgan bo'lsa, kirish ekrani ko'rsatiladi.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!session || !storeHydrated) return;
    try {
      localStorage.setItem(ADMIN_KEY, String(session.role === "admin"));
    } catch {
      // ignore
    }
    if (session.role === "admin") {
      unlockAdmin();
      return;
    }
    lockAdmin();

    const sameName = (s: (typeof data.students)[number]) =>
      s.firstName.toLocaleLowerCase() === session.firstName.toLocaleLowerCase() &&
      s.lastName.toLocaleLowerCase() === session.lastName.toLocaleLowerCase();
    const existing =
      data.students.find((s) => sameName(s) && s.className.toLocaleLowerCase() === session.group.toLocaleLowerCase()) ??
      data.students.find(sameName);
    if (existing) {
      if (data.currentStudentId !== existing.id) selectStudent(existing.id);
    } else {
      const id = addStudent({
        firstName: session.firstName,
        lastName: session.lastName,
        className: session.group,
        attendance: 95,
      });
      selectStudent(id);
    }
  }, [session, storeHydrated, data.students, data.currentStudentId, addStudent, selectStudent, unlockAdmin, lockAdmin]);

  const login = useCallback(async (input: LoginInput): Promise<boolean> => {
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const json = (await response.json().catch(() => ({}))) as {
        session?: AuthSession;
        error?: string;
      };
      if (!response.ok || !json.session) {
        setError(json.error || "Kirish xatosi.");
        return false;
      }
      setSession(json.session);
      setError("");
      try {
        localStorage.setItem(AUTH_KEY, JSON.stringify(json.session));
      } catch {
        // ignore
      }
      return true;
    } catch {
      setError("Serverga ulanib bo‘lmadi. Backend (localhost:5000) ishlayotganini tekshiring.");
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    setSession(null);
    setError("");
    try {
      localStorage.removeItem(AUTH_KEY);
      localStorage.setItem(ADMIN_KEY, "false");
    } catch {
      // ignore
    }
    lockAdmin();
  }, [lockAdmin]);

  const clearError = useCallback(() => setError(""), []);

  const value = useMemo<AuthContextValue>(
    () => ({ session, hydrated, error, login, logout, clearError }),
    [session, hydrated, error, login, logout, clearError],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth faqat AuthProvider ichida ishlatilishi kerak");
  return context;
}
