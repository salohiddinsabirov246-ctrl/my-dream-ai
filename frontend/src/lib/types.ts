export type Subject =
  | "Matematika"
  | "Ingliz tili"
  | "Fizika"
  | "Kimyo"
  | "Biologiya"
  | "Tarix"
  | "Geografiya"
  | "Informatika"
  | "O'zbek tili"
  | "Jismoniy tarbiya";

export const SUBJECTS: Subject[] = [
  "Matematika",
  "Ingliz tili",
  "Fizika",
  "Kimyo",
  "Biologiya",
  "Tarix",
  "Geografiya",
  "Informatika",
  "O'zbek tili",
  "Jismoniy tarbiya",
];

export type Priority = "yuqori" | "o'rta" | "past";
export type NewsCategory = "e'lon" | "tadbir" | "muhim";

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  className: string;
  attendance: number;
  color: string;
}

export interface Homework {
  id: string;
  title: string;
  subject: Subject;
  description: string;
  dueDate: string;
  priority: Priority;
  completed: boolean;
  createdAt: string;
}

export interface ScheduleItem {
  id: string;
  day: number; // 0 = Dushanba ... 5 = Shanba
  subject: Subject;
  teacher: string;
  start: string;
  end: string;
  room: string;
}

export interface NewsItem {
  id: string;
  title: string;
  body: string;
  category: NewsCategory;
  date: string;
  author: string;
}

export interface EnglishResult {
  id: string;
  score: number;
  total: number;
  correct: number;
  date: string;
  title: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
  subject?: string;
}

export interface TournamentResult {
  id: string;
  day: number; // 1..7
  studentId: string;
  firstName: string;
  lastName: string;
  group: string;
  score: number;
  total: number;
  percent: number;
  date: string;
  giftWon: boolean;
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  url: string;
  author: string;
  subject: string;
  date: string;
}

export interface StudentResult {
  id: string;
  studentId: string;
  firstName: string;
  lastName: string;
  className: string;
  subject: string;
  grade: number; // 1..5
  comment: string;
  date: string;
  teacher: string;
}

export interface SchoolData {
  version: number;
  tournamentResults: TournamentResult[];
  students: Student[];
  homework: Homework[];
  schedule: ScheduleItem[];
  news: NewsItem[];
  englishResults: EnglishResult[];
  chat: ChatMessage[];
  videos: VideoItem[];
  results: StudentResult[];
  currentStudentId: string;
}

export const DAYS = ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];

export const SHORT_DAYS = ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
