import {
  ChapterMeta,
  Question,
  SectionType,
  UserProgressState,
} from '../types/ncert';

const STORAGE_KEY = 'know-your-ncert-progress-v1';
const THEME_KEY = 'know-your-ncert-theme';
const RESUME_CURSORS_KEY_PREFIX = 'know-your-ncert-resume-cursors-v1';

export interface ResumeCursorEntry {
  questionId: string;
  updatedAt: number;
}

export interface ResumeResolution {
  index: number;
  resumed: boolean;
  questionId?: string;
  reason: 'explicit' | 'cursor' | 'checkpoint' | 'next-unattempted' | 'start';
}

export interface ChapterResumePreview {
  index: number;
  questionNumber: number;
  questionId?: string;
  section: SectionType;
  total: number;
  canResume: boolean;
}

export const EMPTY_PROGRESS: UserProgressState = {
  attempts: {},
  bookmarks: [],
  mistakes: {},
  notes: {},
  sessions: [],
  dailyActivity: {},
};

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const DEFAULT_DAILY_GOAL = 30;

export function loadProgress(): UserProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    const rawGoal = parsed.dailyGoal;
    const validGoal =
      typeof rawGoal === 'number' && Number.isFinite(rawGoal)
        ? Math.max(5, Math.min(500, Math.round(rawGoal)))
        : undefined;
    return {
      attempts: parsed.attempts ?? {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      mistakes: parsed.mistakes ?? {},
      notes: parsed.notes ?? {},
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      dailyActivity: parsed.dailyActivity ?? {},
      lastVisitedChapterId: parsed.lastVisitedChapterId,
      lastVisitedQuestionId: parsed.lastVisitedQuestionId,
      dailyGoal: validGoal,
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

export function saveProgress(state: UserProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

const USER_BACKUP_KEY_PREFIX = 'know-your-ncert-user-backup-v1';

export function loadUserBackup(uid: string): UserProgressState {
  if (!uid) return EMPTY_PROGRESS;
  try {
    const raw = localStorage.getItem(`${USER_BACKUP_KEY_PREFIX}:${uid}`);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    const rawGoal = parsed.dailyGoal;
    const validGoal =
      typeof rawGoal === 'number' && Number.isFinite(rawGoal)
        ? Math.max(5, Math.min(500, Math.round(rawGoal)))
        : undefined;
    return {
      attempts: parsed.attempts ?? {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      mistakes: parsed.mistakes ?? {},
      notes: parsed.notes ?? {},
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      dailyActivity: parsed.dailyActivity ?? {},
      lastVisitedChapterId: parsed.lastVisitedChapterId,
      lastVisitedQuestionId: parsed.lastVisitedQuestionId,
      dailyGoal: validGoal,
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

export function saveUserBackup(uid: string, state: UserProgressState): void {
  if (!uid) return;
  try {
    localStorage.setItem(`${USER_BACKUP_KEY_PREFIX}:${uid}`, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function clearUserBackup(uid: string): void {
  if (!uid) return;
  try {
    localStorage.removeItem(`${USER_BACKUP_KEY_PREFIX}:${uid}`);
  } catch {
    // Ignore
  }
}

function getCursorStorageKey(scopeKey: string): string {
  return `${RESUME_CURSORS_KEY_PREFIX}:${scopeKey || 'guest'}`;
}

export function makeResumeCursorKey(
  source: 'chapter' | 'mistakes' | 'bookmarks' | 'custom',
  chapterId: string | undefined,
  section: SectionType | 'all'
): string {
  return `${source}:${chapterId ?? 'all'}:${section}`;
}

export function loadResumeCursors(
  scopeKey = 'guest'
): Record<string, ResumeCursorEntry> {
  try {
    const raw = localStorage.getItem(getCursorStorageKey(scopeKey));
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, ResumeCursorEntry>;
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed;
  } catch {
    return {};
  }
}

export function saveResumeCursor(
  scopeKey: string,
  cursorKey: string,
  questionId: string
): void {
  try {
    const current = loadResumeCursors(scopeKey);
    if (current[cursorKey]?.questionId === questionId) return;
    current[cursorKey] = { questionId, updatedAt: Date.now() };
    localStorage.setItem(getCursorStorageKey(scopeKey), JSON.stringify(current));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function removeResumeCursor(scopeKey: string, cursorKey: string): void {
  try {
    const current = loadResumeCursors(scopeKey);
    if (!(cursorKey in current)) return;
    delete current[cursorKey];
    localStorage.setItem(getCursorStorageKey(scopeKey), JSON.stringify(current));
  } catch {
    // Ignore
  }
}

export function clearResumeCursors(scopeKey: string): void {
  try {
    localStorage.removeItem(getCursorStorageKey(scopeKey));
  } catch {
    // Ignore
  }
}

export function resolveResumeStartIndex(
  questions: Question[],
  options: {
    chapterId?: string;
    progress: UserProgressState;
    savedCursorQuestionId?: string;
    explicitQuestionId?: string;
  }
): ResumeResolution {
  if (questions.length === 0) {
    return { index: 0, resumed: false, reason: 'start' };
  }

  const { chapterId, progress, savedCursorQuestionId, explicitQuestionId } =
    options;

  // If the user answered the recorded question and exited before pressing Next,
  // advance smoothly to the next unattempted question right after it.
  const adjustForAnswered = (idx: number): number => {
    if (idx < 0 || idx >= questions.length) return -1;
    const q = questions[idx];
    const nextQ = questions[idx + 1];
    if (progress.attempts[q.id] && nextQ && !progress.attempts[nextQ.id]) {
      return idx + 1;
    }
    return idx;
  };

  // 1. Explicit question jump (e.g., global Resume button)
  if (explicitQuestionId) {
    const rawIdx = questions.findIndex((q) => q.id === explicitQuestionId);
    if (rawIdx >= 0) {
      const idx = adjustForAnswered(rawIdx);
      return {
        index: idx,
        resumed: idx > 0,
        questionId: questions[idx].id,
        reason: 'explicit',
      };
    }
  }

  // 2. Local per-chapter / per-section cursor
  if (savedCursorQuestionId) {
    const rawIdx = questions.findIndex((q) => q.id === savedCursorQuestionId);
    if (rawIdx >= 0) {
      const idx = adjustForAnswered(rawIdx);
      return {
        index: idx,
        resumed: idx > 0,
        questionId: questions[idx].id,
        reason: 'cursor',
      };
    }
  }

  // 3. Cross-device cloud checkpoint on /users/{uid}
  if (
    chapterId &&
    progress.lastVisitedChapterId === chapterId &&
    progress.lastVisitedQuestionId
  ) {
    const rawIdx = questions.findIndex(
      (q) => q.id === progress.lastVisitedQuestionId
    );
    if (rawIdx >= 0) {
      const idx = adjustForAnswered(rawIdx);
      return {
        index: idx,
        resumed: idx > 0,
        questionId: questions[idx].id,
        reason: 'checkpoint',
      };
    }
  }

  // 4. Cross-device attempt inference: find the next unattempted question after the most recent attempt
  let latestAttemptIdx = -1;
  let latestAttemptTs = '';
  let attemptedCount = 0;

  for (let i = 0; i < questions.length; i++) {
    const att = progress.attempts[questions[i].id];
    if (att) {
      attemptedCount++;
      if (att.lastAttemptedAt >= latestAttemptTs) {
        latestAttemptTs = att.lastAttemptedAt;
        latestAttemptIdx = i;
      }
    }
  }

  if (attemptedCount > 0 && attemptedCount < questions.length) {
    let targetIdx = -1;
    for (let i = latestAttemptIdx + 1; i < questions.length; i++) {
      if (!progress.attempts[questions[i].id]) {
        targetIdx = i;
        break;
      }
    }
    if (targetIdx === -1) {
      targetIdx = questions.findIndex((q) => !progress.attempts[q.id]);
    }
    if (targetIdx >= 0) {
      return {
        index: targetIdx,
        resumed: targetIdx > 0,
        questionId: questions[targetIdx].id,
        reason: 'next-unattempted',
      };
    }
  }

  return {
    index: 0,
    resumed: false,
    questionId: questions[0]?.id,
    reason: 'start',
  };
}

export function getChapterResumePreview(
  chapter: ChapterMeta,
  progress: UserProgressState,
  cursors: Record<string, ResumeCursorEntry>,
  section: SectionType | 'all' = 'all'
): ChapterResumePreview {
  const list =
    section === 'all'
      ? chapter.questions
      : chapter.questions.filter((q) => q.section === section);
  const cursorKey = makeResumeCursorKey('chapter', chapter.id, section);
  const res = resolveResumeStartIndex(list, {
    chapterId: chapter.id,
    progress,
    savedCursorQuestionId: cursors[cursorKey]?.questionId,
  });
  const targetQ = list[res.index] ?? list[0];
  return {
    index: res.index,
    questionNumber: res.index + 1,
    questionId: targetQ?.id,
    section: targetQ?.section ?? 'liners',
    total: list.length,
    canResume: res.resumed,
  };
}

export function loadTheme(): 'dark' | 'light' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Fallback to dark
  }
  return 'dark';
}

export function saveTheme(theme: 'dark' | 'light'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${String(secs).padStart(2, '0')}s`;
}

export function formatShortDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
