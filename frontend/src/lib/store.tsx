import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { createSeedData } from "./seed";
import type {
  ChatMessage,
  EnglishResult,
  Homework,
  NewsItem,
  ScheduleItem,
  SchoolData,
  Student,
  StudentResult,
  TournamentResult,
  VideoItem,
} from "./types";
import { todayISO, uid } from "./utils";

const ADMIN_KEY = "my-dream-ai:admin";

type NewHomework = Omit<Homework, "id" | "completed" | "createdAt">;
type NewNews = Omit<NewsItem, "id">;
type NewSchedule = Omit<ScheduleItem, "id">;
type NewStudent = Omit<Student, "id" | "color">;
type NewVideo = Omit<VideoItem, "id" | "date">;
type NewResult = Omit<StudentResult, "id" | "date" | "teacher">;

interface StoreContextValue {
  data: SchoolData;
  hydrated: boolean;
  adminUnlocked: boolean;
  currentStudent: Student;
  addHomework: (input: NewHomework) => void;
  toggleHomework: (id: string) => void;
  removeHomework: (id: string) => void;
  addNews: (input: NewNews) => void;
  removeNews: (id: string) => void;
  addVideo: (input: NewVideo) => void;
  removeVideo: (id: string) => void;
  addResult: (input: NewResult, id?: string) => void;
  removeResult: (id: string) => void;
  addSchedule: (input: NewSchedule) => void;
  updateSchedule: (item: ScheduleItem) => void;
  removeSchedule: (id: string) => void;
  addStudent: (input: NewStudent) => string;
  removeStudent: (id: string) => void;
  selectStudent: (id: string) => void;
  updateStudent: (student: Student) => void;
  addEnglishResult: (result: Omit<EnglishResult, "id" | "date">) => void;
  addTournamentResult: (result: Omit<TournamentResult, "id" | "date" | "giftWon">) => TournamentResult;
  addChatMessage: (message: Omit<ChatMessage, "id" | "createdAt">) => void;
  setChat: (messages: ChatMessage[]) => void;
  clearChat: () => void;
  unlockAdmin: () => void;
  lockAdmin: () => void;
  resetData: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const COLORS = [
  "from-blue-500 to-indigo-600",
  "from-violet-500 to-fuchsia-600",
  "from-cyan-500 to-blue-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
  "from-rose-500 to-pink-600",
];

// Express API ga yuboriladi (Vite /api ni localhost:5000 ga proksilaydi).
function send(path: string, method = "POST", body?: unknown): Promise<Response | null> {
  return fetch(`/api${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  }).catch(() => null);
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SchoolData>(() => createSeedData());
  const [hydrated, setHydrated] = useState(false);
  const [adminUnlocked, setAdminUnlocked] = useState(false);

  useEffect(() => {
    try {
      setAdminUnlocked(localStorage.getItem(ADMIN_KEY) === "true");
    } catch {
      // ignore
    }
  }, []);

  // Ma'lumotlar MongoDB dan Express API orqali yuklanadi.
  useEffect(() => {
    let active = true;
    fetch("/api/data")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("API xatosi"))))
      .then((json: SchoolData) => {
        if (active) setData(json);
      })
      .catch(() => {
        // Backend ishlamasa, demo ma'lumotlar bilan davom etamiz.
      })
      .finally(() => {
        if (active) setHydrated(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(ADMIN_KEY, String(adminUnlocked));
    } catch {
      // ignore
    }
  }, [adminUnlocked, hydrated]);

  const currentStudent = useMemo(
    () => data.students.find((s) => s.id === data.currentStudentId) ?? data.students[0],
    [data.students, data.currentStudentId],
  );

  const addHomework = useCallback((input: NewHomework) => {
    const item: Homework = { ...input, id: uid(), completed: false, createdAt: todayISO() };
    setData((prev) => ({ ...prev, homework: [item, ...prev.homework] }));
    void send("/homework", "POST", item);
  }, []);

  const toggleHomework = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      homework: prev.homework.map((h) => (h.id === id ? { ...h, completed: !h.completed } : h)),
    }));
    void send(`/homework/${id}/toggle`, "PATCH");
  }, []);

  const removeHomework = useCallback((id: string) => {
    setData((prev) => ({ ...prev, homework: prev.homework.filter((h) => h.id !== id) }));
    void send(`/homework/${id}`, "DELETE");
  }, []);

  const addNews = useCallback((input: NewNews) => {
    const item: NewsItem = { ...input, id: uid() };
    setData((prev) => ({ ...prev, news: [item, ...prev.news] }));
    void send("/news", "POST", item);
  }, []);

  const removeNews = useCallback((id: string) => {
    setData((prev) => ({ ...prev, news: prev.news.filter((n) => n.id !== id) }));
    void send(`/news/${id}`, "DELETE");
  }, []);

  const addVideo = useCallback((input: NewVideo) => {
    const item: VideoItem = { ...input, id: uid(), date: todayISO() };
    setData((prev) => ({ ...prev, videos: [item, ...(prev.videos ?? [])] }));
    void send("/videos", "POST", item);
  }, []);

  const removeVideo = useCallback((id: string) => {
    setData((prev) => ({ ...prev, videos: (prev.videos ?? []).filter((v) => v.id !== id) }));
    void send(`/videos/${id}`, "DELETE");
  }, []);

  const addResult = useCallback((input: NewResult, id?: string) => {
    const item: StudentResult = {
      ...input,
      id: id ?? uid(),
      date: todayISO(),
      teacher: "Aqilbek",
    };
    setData((prev) => {
      const list = prev.results ?? [];
      return {
        ...prev,
        results: [item, ...list.filter((r) => r.id !== item.id)],
      };
    });
    void send("/results", "POST", item);
  }, []);

  const removeResult = useCallback((id: string) => {
    setData((prev) => ({ ...prev, results: (prev.results ?? []).filter((r) => r.id !== id) }));
    void send(`/results/${id}`, "DELETE");
  }, []);

  const addSchedule = useCallback((input: NewSchedule) => {
    const item: ScheduleItem = { ...input, id: uid() };
    setData((prev) => ({ ...prev, schedule: [...prev.schedule, item] }));
    void send("/schedule", "POST", item);
  }, []);

  const updateSchedule = useCallback((item: ScheduleItem) => {
    setData((prev) => ({
      ...prev,
      schedule: prev.schedule.map((s) => (s.id === item.id ? item : s)),
    }));
    void send(`/schedule/${item.id}`, "PUT", item);
  }, []);

  const removeSchedule = useCallback((id: string) => {
    setData((prev) => ({ ...prev, schedule: prev.schedule.filter((s) => s.id !== id) }));
    void send(`/schedule/${id}`, "DELETE");
  }, []);

  const addStudent = useCallback((input: NewStudent) => {
    const id = uid();
    const color = COLORS[id.charCodeAt(0) % COLORS.length];
    setData((prev) => ({
      ...prev,
      students: [...prev.students, { ...input, id, color }],
    }));
    void send("/students", "POST", { ...input, id, color });
    return id;
  }, []);

  const removeStudent = useCallback(
    (id: string) => {
      const students = data.students.filter((s) => s.id !== id);
      const fallback = data.currentStudentId === id ? (students[0]?.id ?? "") : data.currentStudentId;
      setData((prev) => ({ ...prev, students, currentStudentId: fallback }));
      void send(`/students/${id}`, "DELETE");
      void send("/state/current", "POST", { studentId: fallback });
    },
    [data.students, data.currentStudentId],
  );

  const selectStudent = useCallback((id: string) => {
    setData((prev) => ({ ...prev, currentStudentId: id }));
    void send("/state/current", "POST", { studentId: id });
  }, []);

  const updateStudent = useCallback((student: Student) => {
    setData((prev) => ({
      ...prev,
      students: prev.students.map((s) => (s.id === student.id ? student : s)),
    }));
    void send(`/students/${student.id}`, "PUT", student);
  }, []);

  const addEnglishResult = useCallback((result: Omit<EnglishResult, "id" | "date">) => {
    const item: EnglishResult = { ...result, id: uid(), date: todayISO() };
    setData((prev) => ({
      ...prev,
      englishResults: [{ ...item }, ...prev.englishResults].slice(0, 20),
    }));
    void send("/english-results", "POST", item);
  }, []);

  // Har kungi turnirda faqat bitta g'olib bo'ladi: eng yuqori ball olgan ishtirokchi.
  const addTournamentResult = useCallback(
    (input: Omit<TournamentResult, "id" | "date" | "giftWon">) => {
      const created: TournamentResult = { ...input, id: uid(), date: todayISO(), giftWon: false };
      const dayRows = [...data.tournamentResults.filter((r) => r.day === input.day), created];
      const bestScore = Math.max(...dayRows.map((r) => r.score));
      const winnerId = [...dayRows].reverse().find((r) => r.score === bestScore)?.id ?? created.id;
      const updated = dayRows.map((r) => ({ ...r, giftWon: r.id === winnerId }));
      const saved = updated.find((r) => r.id === created.id) ?? created;
      setData((prev) => ({
        ...prev,
        tournamentResults: [...prev.tournamentResults.filter((r) => r.day !== input.day), ...updated],
      }));
      void send(`/tournament/day/${input.day}`, "PUT", { rows: updated });
      return saved;
    },
    [data.tournamentResults],
  );

  const addChatMessage = useCallback((message: Omit<ChatMessage, "id" | "createdAt">) => {
    const item: ChatMessage = { ...message, id: uid(), createdAt: new Date().toISOString() };
    setData((prev) => ({ ...prev, chat: [...prev.chat, item] }));
    void send("/chat", "POST", item);
  }, []);

  const setChat = useCallback((messages: ChatMessage[]) => {
    setData((prev) => ({ ...prev, chat: messages }));
    void send("/chat", "PUT", { messages });
  }, []);

  const clearChat = useCallback(() => {
    const messages = createSeedData().chat;
    setData((prev) => ({ ...prev, chat: messages }));
    void send("/chat", "PUT", { messages });
  }, []);

  const unlockAdmin = useCallback(() => setAdminUnlocked(true), []);
  const lockAdmin = useCallback(() => setAdminUnlocked(false), []);

  const resetData = useCallback(() => {
    setData(createSeedData());
    setAdminUnlocked(false);
    void fetch("/api/reset", { method: "POST" })
      .then((res) => (res.ok ? res.json() : null))
      .then((json: SchoolData | null) => {
        if (json) setData(json);
      })
      .catch(() => {
        // Backend mavjud bo'lmasa, faqat lokal demo ma'lumot qoladi.
      });
  }, []);

  const value = useMemo<StoreContextValue>(
    () => ({
      data,
      hydrated,
      adminUnlocked,
      currentStudent,
      addHomework,
      toggleHomework,
      removeHomework,
      addNews,
      removeNews,
      addVideo,
      removeVideo,
      addResult,
      removeResult,
      addSchedule,
      updateSchedule,
      removeSchedule,
      addStudent,
      removeStudent,
      selectStudent,
      updateStudent,
      addEnglishResult,
      addTournamentResult,
      addChatMessage,
      setChat,
      clearChat,
      unlockAdmin,
      lockAdmin,
      resetData,
    }),
    [
      data, hydrated, adminUnlocked, currentStudent, addHomework, toggleHomework, removeHomework,
      addNews, removeNews, addVideo, removeVideo, addResult, removeResult, addSchedule, updateSchedule, removeSchedule, addStudent, removeStudent,
      selectStudent, updateStudent, addEnglishResult, addTournamentResult, addChatMessage, setChat, clearChat,
      unlockAdmin, lockAdmin, resetData,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore faqat StoreProvider ichida ishlatilishi kerak");
  return context;
}
