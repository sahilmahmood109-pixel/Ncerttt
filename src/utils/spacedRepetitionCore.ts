import { MistakeEntry, UserProgressState } from '../types/ncert';

/**
 * Leitner / SM-2 inspired review intervals (in days) indexed by correctStreak.
 * 0 -> 1 day, 1 -> 3 days, 2 -> 7 days, 3+ -> 21 days.
 */
export const SPACED_REPETITION_INTERVALS_DAYS = [1, 3, 7, 21] as const;

const DAY_MS = 24 * 60 * 60 * 1000;

export function getIntervalDaysForMistake(entry: MistakeEntry): number {
  const streak = Math.max(0, Math.floor(entry.correctStreak ?? 0));
  const idx = Math.min(streak, SPACED_REPETITION_INTERVALS_DAYS.length - 1);
  return SPACED_REPETITION_INTERVALS_DAYS[idx];
}

export function getMistakeReferenceTimestamp(entry: MistakeEntry): number {
  const raw = entry.lastReviewedAt || entry.addedAt;
  const parsed = Date.parse(raw);
  return Number.isFinite(parsed) ? parsed : Date.now();
}

export function getMistakeNextReviewAtMs(entry: MistakeEntry): number {
  const refMs = getMistakeReferenceTimestamp(entry);
  const intervalDays = getIntervalDaysForMistake(entry);
  if (entry.status === 'needs-review' && (entry.correctStreak ?? 0) === 0 && !entry.lastReviewedAt) {
    return refMs + 12 * 60 * 60 * 1000;
  }
  return refMs + intervalDays * DAY_MS;
}

export function isMistakeDue(entry: MistakeEntry, nowMs: number = Date.now()): boolean {
  if (entry.status === 'mastered') return false;
  return nowMs >= getMistakeNextReviewAtMs(entry);
}

export function getMistakeReviewMeta(
  entry: MistakeEntry,
  nowMs: number = Date.now()
): {
  isDue: boolean;
  overdueDays: number;
  daysUntilDue: number;
  intervalDays: number;
  stageLabel: string;
  dueLabel: string;
} {
  const intervalDays = getIntervalDaysForMistake(entry);
  const stageIdx = Math.min(
    Math.max(0, Math.floor(entry.correctStreak ?? 0)),
    SPACED_REPETITION_INTERVALS_DAYS.length - 1
  );
  const stageLabel = `Box ${stageIdx + 1} (${intervalDays}d)`;

  if (entry.status === 'mastered') {
    return {
      isDue: false,
      overdueDays: 0,
      daysUntilDue: 0,
      intervalDays,
      stageLabel: 'Mastered',
      dueLabel: 'Mastered',
    };
  }

  const nextMs = getMistakeNextReviewAtMs(entry);
  const diffMs = nextMs - nowMs;

  if (diffMs <= 0) {
    const overdueDays = Math.floor(Math.abs(diffMs) / DAY_MS);
    return {
      isDue: true,
      overdueDays,
      daysUntilDue: 0,
      intervalDays,
      stageLabel,
      dueLabel: overdueDays >= 1 ? `Overdue ${overdueDays}d` : 'Due today',
    };
  }

  const hoursLeft = Math.ceil(diffMs / (60 * 60 * 1000));
  const daysUntilDue = Math.ceil(diffMs / DAY_MS);
  const dueLabel =
    hoursLeft < 24 ? `Due in ${hoursLeft}h` : `Due in ${daysUntilDue}d`;

  return {
    isDue: false,
    overdueDays: 0,
    daysUntilDue,
    intervalDays,
    stageLabel,
    dueLabel,
  };
}

export interface DueMistakeEntryMeta {
  entry: MistakeEntry;
  overdueDays: number;
  intervalDays: number;
  dueLabel: string;
  stageLabel: string;
}

/**
 * Lightweight version of due-mistake lookup that does not require loading
 * the full 16,000+ question bank (ideal for Dashboard badges & counters).
 */
export function getDueMistakeEntries(
  progress: UserProgressState,
  nowMs: number = Date.now()
): DueMistakeEntryMeta[] {
  const items: DueMistakeEntryMeta[] = [];
  for (const entry of Object.values(progress.mistakes)) {
    if (entry.status === 'mastered') continue;
    const meta = getMistakeReviewMeta(entry, nowMs);
    if (meta.isDue) {
      items.push({
        entry,
        overdueDays: meta.overdueDays,
        intervalDays: meta.intervalDays,
        dueLabel: meta.dueLabel,
        stageLabel: meta.stageLabel,
      });
    }
  }
  items.sort((a, b) => {
    if (b.overdueDays !== a.overdueDays) return b.overdueDays - a.overdueDays;
    return (b.entry.wrongStreak ?? 0) - (a.entry.wrongStreak ?? 0);
  });
  return items;
}
