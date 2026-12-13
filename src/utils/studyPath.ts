import {
  BOTANY_CHAPTERS,
  CHEMISTRY_CHAPTERS,
  PHYSICS_CHAPTERS,
  ZOOLOGY_CHAPTERS,
} from '../data';
import {
  ChapterMeta,
  Question,
  SECTION_SHORT_LABELS,
  SectionType,
  SubjectId,
  UserProgressState,
} from '../types/ncert';

export const STUDY_PATH_LESSON_SIZE = 8;
const STUDY_PATH_STORAGE_KEY = 'kyn_study_path_records_v1';

export interface StudyPathLesson {
  id: string;
  unitId: string;
  chapterId: string;
  chapterTitle: string;
  chapterShortTitle: string;
  subject: SubjectId;
  section: SectionType;
  title: string;
  subtitle: string;
  indexInUnit: number; // 1-based
  totalInUnit: number;
  questions: Question[];
}

export interface StudyPathUnit {
  id: string;
  chapter: ChapterMeta;
  subject: SubjectId;
  unitNumber: number; // 1-based within subject
  lessons: StudyPathLesson[];
  totalLessons: number;
}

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

export interface StudyPathLessonStatus {
  completed: boolean;
  attemptedCount: number;
  correctCount: number;
  accuracy: number;
  stars: 0 | 1 | 2 | 3;
  bestMarks: number | null;
  record: StudyPathLessonRecord | null;
}

export interface StudyPathRankTier {
  name: string;
  minXp: number;
  nextXp: number | null;
  accent: string;
}

const SECTION_ORDER: SectionType[] = ['liners', 'ar', 'mcq', 'pyq', 'module'];

export const RANK_TIERS: StudyPathRankTier[] = [
  { name: 'NCERT Explorer', minXp: 0, nextXp: 250, accent: 'text-emerald-600 dark:text-emerald-400' },
  { name: 'Lab Intern', minXp: 250, nextXp: 750, accent: 'text-sky-600 dark:text-sky-400' },
  { name: 'Clinical Cadet', minXp: 750, nextXp: 1800, accent: 'text-indigo-600 dark:text-indigo-400' },
  { name: 'Ward Resident', minXp: 1800, nextXp: 3500, accent: 'text-violet-600 dark:text-violet-400' },
  { name: 'AIIMS Contender', minXp: 3500, nextXp: 7000, accent: 'text-amber-600 dark:text-amber-400' },
  { name: 'AIR-1 Legend', minXp: 7000, nextXp: null, accent: 'text-rose-600 dark:text-rose-400' },
];

export function getRankTierForXp(xp: number): {
  current: StudyPathRankTier;
  progressPct: number;
  xpToNext: number;
} {
  let current = RANK_TIERS[0];
  for (const tier of RANK_TIERS) {
    if (xp >= tier.minXp) {
      current = tier;
    }
  }
  if (current.nextXp === null) {
    return { current, progressPct: 100, xpToNext: 0 };
  }
  const span = Math.max(1, current.nextXp - current.minXp);
  const progressPct = Math.min(100, Math.max(0, Math.round(((xp - current.minXp) / span) * 100)));
  return {
    current,
    progressPct,
    xpToNext: Math.max(0, current.nextXp - xp),
  };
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

export function calculateLessonXp(params: {
  correct: number;
  total: number;
  maxCombo: number;
  accuracy: number;
  isFirstCompletion: boolean;
}): number {
  const baseXp = Math.max(5, params.correct * 10 + (params.total - params.correct) * 2);
  const comboBonus = Math.min(25, Math.max(0, params.maxCombo - 1) * 3);
  const perfectBonus = params.accuracy === 100 && params.total > 0 ? 15 : params.accuracy >= 80 ? 8 : 0;
  const firstBonus = params.isFirstCompletion ? 10 : 0;
  return baseXp + comboBonus + perfectBonus + firstBonus;
}

export function recordStudyPathLessonCompletion(
  prev: StudyPathStore,
  lesson: StudyPathLesson,
  result: {
    marks: number;
    accuracy: number;
    timeSec: number;
    xpEarned: number;
  }
): StudyPathStore {
  const existing = prev.records[lesson.id];
  const nextRecord: StudyPathLessonRecord = {
    lessonId: lesson.id,
    completedCount: (existing?.completedCount ?? 0) + 1,
    bestMarks: existing ? Math.max(existing.bestMarks, result.marks) : result.marks,
    bestAccuracy: existing ? Math.max(existing.bestAccuracy, result.accuracy) : result.accuracy,
    bestTimeSec: existing ? Math.min(existing.bestTimeSec, result.timeSec) : result.timeSec,
    xpEarnedTotal: (existing?.xpEarnedTotal ?? 0) + result.xpEarned,
    lastCompletedAtIso: new Date().toISOString(),
  };

  const nextStore: StudyPathStore = {
    records: {
      ...prev.records,
      [lesson.id]: nextRecord,
    },
    totalXp: prev.totalXp + result.xpEarned,
    lastSubject: lesson.subject,
    lastLessonId: lesson.id,
  };
  saveStudyPathStore(nextStore);
  return nextStore;
}

export function getSubjectChapters(subject: SubjectId): ChapterMeta[] {
  if (subject === 'chemistry') return CHEMISTRY_CHAPTERS;
  if (subject === 'physics') return PHYSICS_CHAPTERS;
  if (subject === 'botany') return BOTANY_CHAPTERS;
  return ZOOLOGY_CHAPTERS;
}

export function buildUnitsForSubject(
  subject: SubjectId,
  classFilter: 'all' | 'Class XI' | 'Class XII' = 'all'
): StudyPathUnit[] {
  const chapters = getSubjectChapters(subject).filter((ch) =>
    classFilter === 'all' ? true : ch.classLevel === classFilter
  );

  return chapters.map((chapter, unitIdx) => {
    const grouped: Record<SectionType, Question[]> = {
      liners: [],
      ar: [],
      mcq: [],
      pyq: [],
      module: [],
    };
    for (const q of chapter.questions) {
      grouped[q.section].push(q);
    }

    const rawChunks: Array<{
      section: SectionType;
      sectionChunkIdx: number;
      sectionTotalChunks: number;
      questions: Question[];
    }> = [];

    for (const sec of SECTION_ORDER) {
      const list = grouped[sec];
      if (list.length === 0) continue;
      const chunkCount = Math.ceil(list.length / STUDY_PATH_LESSON_SIZE);
      for (let i = 0; i < chunkCount; i++) {
        const slice = list.slice(i * STUDY_PATH_LESSON_SIZE, (i + 1) * STUDY_PATH_LESSON_SIZE);
        // Merge a tiny tail of 1-2 leftover questions into the previous lesson chunk for a smoother feel
        if (slice.length <= 2 && rawChunks.length > 0 && rawChunks[rawChunks.length - 1].section === sec) {
          rawChunks[rawChunks.length - 1].questions = [
            ...rawChunks[rawChunks.length - 1].questions,
            ...slice,
          ];
          continue;
        }
        rawChunks.push({
          section: sec,
          sectionChunkIdx: i + 1,
          sectionTotalChunks: chunkCount,
          questions: slice,
        });
      }
    }

    // Recompute sectionTotalChunks after any tail merge
    const finalCountsBySec: Partial<Record<SectionType, number>> = {};
    for (const c of rawChunks) {
      finalCountsBySec[c.section] = (finalCountsBySec[c.section] ?? 0) + 1;
    }
    const runningIdxBySec: Partial<Record<SectionType, number>> = {};

    const totalLessons = rawChunks.length;
    const lessons: StudyPathLesson[] = rawChunks.map((chunk, idx) => {
      const secIdx = (runningIdxBySec[chunk.section] ?? 0) + 1;
      runningIdxBySec[chunk.section] = secIdx;
      const secTotal = finalCountsBySec[chunk.section] ?? 1;
      const secLabel = SECTION_SHORT_LABELS[chunk.section];
      const title = secTotal > 1 ? `${secLabel} · Part ${secIdx}` : secLabel;
      const qStart = chunk.questions[0]?.number ?? 1;
      const qEnd = chunk.questions[chunk.questions.length - 1]?.number ?? chunk.questions.length;
      const subtitle = `Q.${qStart}–Q.${qEnd} (${chunk.questions.length} Qs)`;

      return {
        id: `sp:${chapter.id}:${chunk.section}:${secIdx}`,
        unitId: chapter.id,
        chapterId: chapter.id,
        chapterTitle: chapter.title,
        chapterShortTitle: chapter.shortTitle,
        subject,
        section: chunk.section,
        title,
        subtitle,
        indexInUnit: idx + 1,
        totalInUnit: totalLessons,
        questions: chunk.questions,
      };
    });

    return {
      id: chapter.id,
      chapter,
      subject,
      unitNumber: unitIdx + 1,
      lessons,
      totalLessons,
    };
  });
}

export function getLessonStatus(
  lesson: StudyPathLesson,
  progress: UserProgressState,
  store: StudyPathStore
): StudyPathLessonStatus {
  const record = store.records[lesson.id] ?? null;
  let attemptedCount = 0;
  let correctCount = 0;

  for (const q of lesson.questions) {
    const att = progress.attempts[q.id];
    if (att) {
      attemptedCount++;
      if (att.isCorrect) correctCount++;
    }
  }

  const allQuestionsAttempted =
    lesson.questions.length > 0 && attemptedCount >= lesson.questions.length;
  const completed = Boolean(record) || allQuestionsAttempted;
  const derivedAccuracy =
    attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;
  const accuracy = record
    ? Math.max(record.bestAccuracy, allQuestionsAttempted ? derivedAccuracy : 0)
    : derivedAccuracy;

  const stars: 0 | 1 | 2 | 3 = !completed
    ? 0
    : accuracy >= 85
    ? 3
    : accuracy >= 60
    ? 2
    : 1;

  const bestMarks = record
    ? record.bestMarks
    : allQuestionsAttempted
    ? correctCount * 4 - (attemptedCount - correctCount)
    : null;

  return {
    completed,
    attemptedCount,
    correctCount,
    accuracy,
    stars,
    bestMarks,
    record,
  };
}

export function computeEffectiveTotalXp(
  progress: UserProgressState,
  store: StudyPathStore
): number {
  const attempts = Object.values(progress.attempts);
  const derivedBaseXp = attempts.reduce((acc, a) => acc + (a.isCorrect ? 8 : 2), 0);
  // Combine earned Study Path bonus XP with baseline question XP cleanly without double-counting harshly
  return Math.max(store.totalXp, derivedBaseXp + Math.round(store.totalXp * 0.35));
}

export function computeStudyStreakDays(progress: UserProgressState): number {
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < 365; i++) {
    const check = new Date(today);
    check.setDate(today.getDate() - i);
    const key = `${check.getFullYear()}-${String(check.getMonth() + 1).padStart(2, '0')}-${String(
      check.getDate()
    ).padStart(2, '0')}`;
    if ((progress.dailyActivity[key]?.attempted ?? 0) > 0) {
      streak++;
    } else if (i > 0) {
      break;
    }
  }
  return streak;
}

export function formatElapsedClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}
