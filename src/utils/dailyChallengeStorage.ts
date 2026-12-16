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
