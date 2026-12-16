import { MistakeEntry, Question, UserProgressState } from '../types/ncert';
import { QUESTION_BY_ID } from '../data';
import { getMistakeReviewMeta } from './spacedRepetitionCore';

export {
  SPACED_REPETITION_INTERVALS_DAYS,
  getIntervalDaysForMistake,
  getMistakeReferenceTimestamp,
  getMistakeNextReviewAtMs,
  isMistakeDue,
  getMistakeReviewMeta,
  getDueMistakeEntries,
  type DueMistakeEntryMeta,
} from './spacedRepetitionCore';

export interface DueMistakeItem {
  entry: MistakeEntry;
  question: Question;
  overdueDays: number;
  intervalDays: number;
  dueLabel: string;
  stageLabel: string;
}

export function getDueMistakes(
  progress: UserProgressState,
  nowMs: number = Date.now()
): DueMistakeItem[] {
  const items: DueMistakeItem[] = [];
  for (const entry of Object.values(progress.mistakes)) {
    if (entry.status === 'mastered') continue;
    const question = QUESTION_BY_ID[entry.questionId];
    if (!question) continue;
    const meta = getMistakeReviewMeta(entry, nowMs);
    if (meta.isDue) {
      items.push({
        entry,
        question,
        overdueDays: meta.overdueDays,
        intervalDays: meta.intervalDays,
        dueLabel: meta.dueLabel,
        stageLabel: meta.stageLabel,
      });
    }
  }
  // Most overdue + highest wrongStreak first
  items.sort((a, b) => {
    if (b.overdueDays !== a.overdueDays) return b.overdueDays - a.overdueDays;
    return (b.entry.wrongStreak ?? 0) - (a.entry.wrongStreak ?? 0);
  });
  return items;
}
