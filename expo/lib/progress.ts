import { chapters, lessonById, lessons, type Step } from "./content/course";

/** A lesson left midway: which steps are still to come, and where the person is. */
export type Session = { queue: number[]; pos: number; missed: number[] };
export type Progress = {
  done: Record<string, { perfect: boolean }>;
  /** XP by local day, "2026-12-29". */
  days: Record<string, number>;
  goal: number;
  /** Questions to revise, "3a#4". */
  mistakes: string[];
  draft: ({ id: string } & Session) | null;
  reminder: { on: boolean; hour: number; minute: number };
};

export const empty: Progress = { done: {}, days: {}, goal: 20, mistakes: [], draft: null, reminder: { on: false, hour: 19, minute: 0 } };

export const LESSON_XP = 10;
export const PERFECT_XP = 5;

export const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Days in a row with XP, up to today. A run that reached yesterday still counts until today is over. */
export function streak(days: Progress["days"], now: Date): number {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!days[dayKey(d)]) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days[dayKey(d)]) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

/** The next lesson to take, or undefined once every one is done. */
export const nextLesson = (p: Progress) => lessons.find((l) => !p.done[l.id]);
export const isOpen = (p: Progress, id: string) => !!p.done[id] || nextLesson(p)?.id === id;
/** How full each of the 12 houses is, 0 to 1. */
export const houseFill = (p: Progress) => chapters.map((c) => c.lessons.filter((l) => p.done[l.id]).length / c.lessons.length);

export const startSession = (steps: Step[]): Session => ({ queue: steps.map((_, i) => i), pos: 0, missed: [] });

/** Moves on. A missed question comes back at the end of the lesson. */
export function advance(s: Session, right: boolean): Session {
  const at = s.queue[s.pos];
  return right
    ? { ...s, pos: s.pos + 1 }
    : { queue: [...s.queue, at], pos: s.pos + 1, missed: s.missed.includes(at) ? s.missed : [...s.missed, at] };
}

export const lessonXp = (missed: number) => LESSON_XP + (missed === 0 ? PERFECT_XP : 0);

const addXp = (p: Progress, xp: number, now: Date) => ({ ...p.days, [dayKey(now)]: (p.days[dayKey(now)] ?? 0) + xp });

export function finishLesson(p: Progress, id: string, missed: number[], now: Date): Progress {
  const mistakes = [...new Set([...p.mistakes, ...missed.map((i) => `${id}#${i}`)])];
  return {
    ...p,
    done: { ...p.done, [id]: { perfect: missed.length === 0 || !!p.done[id]?.perfect } },
    days: addXp(p, lessonXp(missed.length), now),
    mistakes,
    draft: null,
  };
}

/** Revision clears the questions answered right the first time. */
export function finishRevision(p: Progress, cleared: string[], now: Date): Progress {
  return { ...p, mistakes: p.mistakes.filter((m) => !cleared.includes(m)), days: addXp(p, LESSON_XP, now) };
}

export function mistakeStep(key: string): Step | undefined {
  const [id, i] = key.split("#");
  return lessonById(id)?.steps[Number(i)];
}
