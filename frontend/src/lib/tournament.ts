import { QUESTION_POOL, type QuizQuestion } from "./english-data";

export const TOURNAMENT_DAYS = 7;
export const QUESTIONS_PER_DAY = 60;

export const TOURNAMENT_DAY_LABELS = Array.from({ length: TOURNAMENT_DAYS }, (_, i) => `${i + 1}-kun`);

// Deterministik tasodifiy sonlar generatori: bir kun uchun savollar har safar bir xil bo'ladi.
function mulberry32(seed: number): () => number {
  let state = seed | 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getTournamentQuestions(day: number): QuizQuestion[] {
  const safeDay = Math.min(TOURNAMENT_DAYS, Math.max(1, Math.round(day)));
  const random = mulberry32(safeDay * 7919 + 13);
  const pool = [...QUESTION_POOL];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, QUESTIONS_PER_DAY).map((question, index) => ({
    ...question,
    id: `d${safeDay}-q${index + 1}-${question.id}`,
  }));
}
