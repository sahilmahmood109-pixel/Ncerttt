import type { SubjectId, UserProgressState } from '../types/ncert';

const STUDY_PATH_STORAGE_KEY = 'kyn_study_path_records_v1';

export interface StudyPathLessonRecord {
  lessonId: string;
  completedCount: number;
  bestMarks: number;
  bestAccuracy: number;
  bestTimeSec: number;
  xpEarnedTotal: number;
  lastCompletedAtIso: string;
}

export interface StudyPathStore {
  records: Record<string, StudyPathLessonRecord>;
  totalXp: number;
  lastSubject?: SubjectId;
  lastLessonId?: string;
}

export function loadStudyPathStore(): StudyPathStore {
  if (typeof window === 'undefined') {
    return { records: {}, totalXp: 0 };
  }
  try {
    const raw = window.localStorage.getItem(STUDY_PATH_STORAGE_KEY);
    if (!raw) return { records: {}, totalXp: 0 };
    const parsed = JSON.parse(raw) as Partial<StudyPathStore>;
    return {
      records: parsed.records && typeof parsed.records === 'object' ? parsed.records : {},
      totalXp: typeof parsed.totalXp === 'number' && Number.isFinite(parsed.totalXp) ? parsed.totalXp : 0,
      lastSubject: parsed.lastSubject,
      lastLessonId: parsed.lastLessonId,
    };
  } catch {
    return { records: {}, totalXp: 0 };
  }
}

export function saveStudyPathStore(store: StudyPathStore): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STUDY_PATH_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearStudyPathStore(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STUDY_PATH_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function computeEffectiveTotalXp(
  progress: UserProgressState,
  store: StudyPathStore
): number {
  const attempts = Object.values(progress.attempts);
  const derivedBaseXp = attempts.reduce((acc, a) => acc + (a.isCorrect ? 8 : 2), 0);
  return Math.max(store.totalXp, derivedBaseXp + Math.round(store.totalXp * 0.35));
}
