import { ALL_QUESTIONS, CHAPTER_BY_ID } from '../data';
import { Question, SubjectId } from '../types/ncert';
import { getTodayKey } from './storage';

const DAILY_CHALLENGE_STORAGE_KEY = 'know-your-ncert-daily-10-v1';

export interface DailyChallengeRecord {
  dateKey: string;
  completedAtIso: string;
  attempted: number;
  correct: number;
  score: number;
  maxScore: number;
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates a deterministic daily set of 10 high-yield "NCERT Trap" questions
 * balanced across Biology, Chemistry, and Physics (favoring Assertion-Reason,
 * NCERT Liners, and PYQs). Everyone gets the same set on a given calendar day.
 */
export function getDailyTenTrapQuestions(dateKey: string = getTodayKey()): Question[] {
  const rng = mulberry32(hashSeed(`kyn-daily-10-traps-${dateKey}`));

  const bySubject: Record<SubjectId, Question[]> = {
    zoology: [],
    botany: [],
    chemistry: [],
    physics: [],
  };

  for (const q of ALL_QUESTIONS) {
    const subj: SubjectId = CHAPTER_BY_ID[q.chapterId]?.subject ?? 'zoology';
    bySubject[subj].push(q);
  }

  // Prioritize trap-heavy sections (Assertion-Reason & PYQs first, then MCQs/Liners)
  const sortWithDailyShuffle = (list: Question[]): Question[] => {
    const scored = list.map((q) => {
      const sectionWeight =
        q.section === 'ar'
          ? 0.25
          : q.section === 'pyq'
          ? 0.2
          : q.section === 'liners'
          ? 0.1
          : 0;
      return { q, key: rng() - sectionWeight };
    });
    scored.sort((a, b) => a.key - b.key);
    return scored.map((s) => s.q);
  };

  const quotas: [SubjectId, number][] = [
    ['zoology', 3],
    ['botany', 3],
    ['chemistry', 2],
    ['physics', 2],
  ];

  const selected: Question[] = [];
  const usedIds = new Set<string>();

  for (const [subj, count] of quotas) {
    const pool = sortWithDailyShuffle(bySubject[subj]);
    for (const q of pool) {
      if (selected.filter((s) => (CHAPTER_BY_ID[s.chapterId]?.subject ?? 'zoology') === subj).length >= count) {
        break;
      }
      if (!usedIds.has(q.id)) {
        usedIds.add(q.id);
        selected.push(q);
      }
    }
  }

  // Fill up to 10 if any subject pool is small
  if (selected.length < 10) {
    const fallback = sortWithDailyShuffle(ALL_QUESTIONS);
    for (const q of fallback) {
      if (selected.length >= 10) break;
      if (!usedIds.has(q.id)) {
        usedIds.add(q.id);
        selected.push(q);
      }
    }
  }

  return selected.slice(0, 10);
}

export function loadTodayDailyChallengeResult(
  dateKey: string = getTodayKey()
): DailyChallengeRecord | null {
  try {
    const raw = localStorage.getItem(DAILY_CHALLENGE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, DailyChallengeRecord>;
    return parsed[dateKey] ?? null;
  } catch {
    return null;
  }
}

export function saveTodayDailyChallengeResult(record: DailyChallengeRecord): void {
  try {
    const raw = localStorage.getItem(DAILY_CHALLENGE_STORAGE_KEY);
    const parsed: Record<string, DailyChallengeRecord> = raw
      ? (JSON.parse(raw) as Record<string, DailyChallengeRecord>)
      : {};
    parsed[record.dateKey] = record;
    // Keep only last 30 days
    const keys = Object.keys(parsed).sort().slice(-30);
    const trimmed: Record<string, DailyChallengeRecord> = {};
    for (const k of keys) trimmed[k] = parsed[k];
    localStorage.setItem(DAILY_CHALLENGE_STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearDailyChallengeResults(): void {
  try {
    localStorage.removeItem(DAILY_CHALLENGE_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
