import type {
  AiMistakeNote,
  ChapterMeta,
  MistakeEntry,
  Question,
  QuestionAttempt,
  QuestionWhiteboard,
  SectionType,
  UserProgressState,
  WhiteboardBackground,
  WhiteboardPage,
  WhiteboardStroke,
  WhiteboardTool,
} from '../types/ncert';
import { hasWhiteboardContent } from './whiteboardPages.ts';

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
  whiteboards: {},
  sessions: [],
  dailyActivity: {},
  flashcardStatuses: {},
  aiMistakeNotes: [],
  aiAnalyzedMistakes: {},
  blitzHighScore: 0,
  blitzBestStreak: 0,
  blitzGamesPlayed: 0,
};

/**
 * Deterministic version fingerprint for a mistake entry.
 * Increments whenever the student gets the question wrong again,
 * while staying stable when the student later reviews it correctly.
 */
export function getMistakeFingerprint(
  entry: MistakeEntry,
  attempt?: QuestionAttempt
): string {
  const wrongCount = Math.max(attempt?.wrongCount ?? 0, entry.wrongStreak ?? 0);
  if (wrongCount > 0) {
    return `w:${wrongCount}`;
  }
  return `m:${entry.addedAt || 'manual'}`;
}

const LEGACY_REVISION_KEY = 'knowyourncert_revision_hub_v1';

interface LegacyRevisionLocalState {
  masteredCardIds?: string[];
  reviewCardIds?: string[];
  blitzHighScore?: number;
  blitzBestStreak?: number;
  blitzGamesPlayed?: number;
}

export function loadLegacyRevisionState(): {
  flashcardStatuses: Record<string, 'mastered' | 'review'>;
  blitzHighScore: number;
  blitzBestStreak: number;
  blitzGamesPlayed: number;
} {
  try {
    const raw = localStorage.getItem(LEGACY_REVISION_KEY);
    if (!raw) {
      return {
        flashcardStatuses: {},
        blitzHighScore: 0,
        blitzBestStreak: 0,
        blitzGamesPlayed: 0,
      };
    }
    const parsed = JSON.parse(raw) as LegacyRevisionLocalState;
    const flashcardStatuses: Record<string, 'mastered' | 'review'> = {};
    if (Array.isArray(parsed.reviewCardIds)) {
      for (const id of parsed.reviewCardIds) {
        if (typeof id === 'string' && id.length > 0) {
          flashcardStatuses[id] = 'review';
        }
      }
    }
    if (Array.isArray(parsed.masteredCardIds)) {
      for (const id of parsed.masteredCardIds) {
        if (typeof id === 'string' && id.length > 0) {
          flashcardStatuses[id] = 'mastered';
        }
      }
    }
    return {
      flashcardStatuses,
      blitzHighScore:
        typeof parsed.blitzHighScore === 'number' && Number.isFinite(parsed.blitzHighScore)
          ? Math.round(parsed.blitzHighScore)
          : 0,
      blitzBestStreak:
        typeof parsed.blitzBestStreak === 'number' && Number.isFinite(parsed.blitzBestStreak)
          ? Math.max(0, Math.round(parsed.blitzBestStreak))
          : 0,
      blitzGamesPlayed:
        typeof parsed.blitzGamesPlayed === 'number' && Number.isFinite(parsed.blitzGamesPlayed)
          ? Math.max(0, Math.round(parsed.blitzGamesPlayed))
          : 0,
    };
  } catch {
    return {
      flashcardStatuses: {},
      blitzHighScore: 0,
      blitzBestStreak: 0,
      blitzGamesPlayed: 0,
    };
  }
}

export function clearLegacyRevisionState(): void {
  try {
    localStorage.removeItem(LEGACY_REVISION_KEY);
  } catch {
    // ignore
  }
}

function sanitizeFlashcardStatuses(
  raw: unknown
): Record<string, 'mastered' | 'review'> {
  if (!raw || typeof raw !== 'object') return {};
  const result: Record<string, 'mastered' | 'review'> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (v === 'mastered' || v === 'review') {
      result[k] = v;
    }
  }
  return result;
}

function sanitizeAiAnalyzedMistakes(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== 'object') return {};
  const result: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof k === 'string' && k.length > 0 && typeof v === 'string' && v.length > 0) {
      result[k] = v.slice(0, 80);
    }
  }
  return result;
}

function sanitizeAiMistakeNotes(raw: unknown): AiMistakeNote[] {
  if (!Array.isArray(raw)) return [];
  const valid: AiMistakeNote[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Partial<AiMistakeNote>;
    if (
      typeof obj.id !== 'string' ||
      !obj.id ||
      typeof obj.title !== 'string' ||
      !Array.isArray(obj.chapterSections)
    ) {
      continue;
    }
    const scope =
      obj.subjectScope === 'zoology' ||
      obj.subjectScope === 'botany' ||
      obj.subjectScope === 'chemistry' ||
      obj.subjectScope === 'physics'
        ? obj.subjectScope
        : 'all';
    valid.push({
      id: obj.id,
      title: obj.title,
      subjectScope: scope,
      mistakeCount:
        typeof obj.mistakeCount === 'number' && Number.isFinite(obj.mistakeCount)
          ? Math.max(1, Math.round(obj.mistakeCount))
          : 1,
      chaptersCovered: Array.isArray(obj.chaptersCovered)
        ? obj.chaptersCovered.filter((c): c is string => typeof c === 'string')
        : [],
      executiveSummary: typeof obj.executiveSummary === 'string' ? obj.executiveSummary : '',
      chapterSections: obj.chapterSections,
      coveredMistakeVersions: sanitizeAiAnalyzedMistakes(obj.coveredMistakeVersions),
      generatedAtIso:
        typeof obj.generatedAtIso === 'string' && obj.generatedAtIso
          ? obj.generatedAtIso
          : new Date().toISOString(),
      viewedAtIso: typeof obj.viewedAtIso === 'string' ? obj.viewedAtIso : '',
      downloadedAtIso: typeof obj.downloadedAtIso === 'string' ? obj.downloadedAtIso : '',
    });
  }
  return valid.sort((a, b) => b.generatedAtIso.localeCompare(a.generatedAtIso));
}

const VALID_WB_BGS = new Set<WhiteboardBackground>(['plain', 'ruled', 'grid', 'dots', 'dark']);
const VALID_WB_TOOLS = new Set<WhiteboardTool>([
  'pen',
  'highlighter',
  'eraser',
  'line',
  'arrow',
  'rect',
  'circle',
]);

function sanitizeWhiteboardStrokes(rawStrokes: unknown): WhiteboardStroke[] {
  if (!Array.isArray(rawStrokes)) return [];
  const strokes: WhiteboardStroke[] = [];
  for (const s of rawStrokes.slice(0, 5000)) {
    if (!s || typeof s !== 'object') continue;
    const st = s as Partial<WhiteboardStroke>;
    if (typeof st.tool !== 'string' || !VALID_WB_TOOLS.has(st.tool as WhiteboardTool)) continue;
    if (!Array.isArray(st.pts) || st.pts.length < 2) continue;
    const pts: number[] = [];
    for (const v of st.pts.slice(0, 2000)) {
      if (typeof v === 'number' && Number.isFinite(v)) {
        pts.push(Math.max(0, Math.min(1000, Math.round(v))));
      }
    }
    if (pts.length < 2) continue;
    if (pts.length % 2 !== 0) pts.pop();
    const color =
      typeof st.color === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(st.color)
        ? st.color
        : '#18181B';
    const size =
      typeof st.size === 'number' && Number.isFinite(st.size)
        ? Math.max(1, Math.min(48, Math.round(st.size * 10) / 10))
        : 3;
    const stroke: WhiteboardStroke = {
      tool: st.tool as WhiteboardTool,
      color,
      size,
      pts,
    };
    if (
      typeof st.opacity === 'number' &&
      Number.isFinite(st.opacity) &&
      st.opacity > 0 &&
      st.opacity < 1
    ) {
      stroke.opacity = Math.round(st.opacity * 100) / 100;
    }
    strokes.push(stroke);
  }
  return strokes;
}

export function sanitizeWhiteboard(raw: unknown): QuestionWhiteboard | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Partial<QuestionWhiteboard>;
  const fallbackBg: WhiteboardBackground =
    typeof obj.bg === 'string' && VALID_WB_BGS.has(obj.bg as WhiteboardBackground)
      ? (obj.bg as WhiteboardBackground)
      : 'plain';

  const pages: WhiteboardPage[] = [];
  let totalStrokes = 0;

  if (Array.isArray(obj.pages) && obj.pages.length > 0) {
    // Unlimited pages: preserve every valid page without artificial page count caps
    for (let i = 0; i < obj.pages.length; i++) {
      const rawPage = obj.pages[i];
      if (!rawPage || typeof rawPage !== 'object') continue;
      const p = rawPage as Partial<WhiteboardPage>;
      const pageBg: WhiteboardBackground =
        typeof p.bg === 'string' && VALID_WB_BGS.has(p.bg as WhiteboardBackground)
          ? (p.bg as WhiteboardBackground)
          : fallbackBg;
      const pageStrokes = sanitizeWhiteboardStrokes(p.strokes);
      totalStrokes += pageStrokes.length;
      pages.push({
        id:
          typeof p.id === 'string' && p.id.trim().length > 0
            ? p.id.slice(0, 64)
            : `page-${pages.length + 1}`,
        bg: pageBg,
        strokes: pageStrokes,
      });
    }
  }

  if (pages.length === 0) {
    const legacyStrokes = sanitizeWhiteboardStrokes(obj.strokes);
    totalStrokes = legacyStrokes.length;
    if (totalStrokes === 0) return null;
    pages.push({
      id: 'page-1',
      bg: fallbackBg,
      strokes: legacyStrokes,
    });
  }

  if (totalStrokes === 0) return null;

  const rawActiveIdx =
    typeof obj.activePageIndex === 'number' && Number.isFinite(obj.activePageIndex)
      ? Math.floor(obj.activePageIndex)
      : 0;
  const activePageIndex = Math.max(0, Math.min(pages.length - 1, rawActiveIdx));

  return {
    bg: pages[0].bg,
    strokes: pages.length === 1 ? pages[0].strokes : [],
    pages,
    activePageIndex,
    updatedAt:
      typeof obj.updatedAt === 'string' && obj.updatedAt.length > 0
        ? obj.updatedAt.slice(0, 40)
        : new Date().toISOString(),
  };
}

export function sanitizeWhiteboards(raw: unknown): Record<string, QuestionWhiteboard> {
  if (!raw || typeof raw !== 'object') return {};
  const result: Record<string, QuestionWhiteboard> = {};
  for (const [qId, val] of Object.entries(raw as Record<string, unknown>)) {
    if (!qId) continue;
    const clean = sanitizeWhiteboard(val);
    if (clean) {
      result[qId] = clean;
    }
  }
  return result;
}

export function hasQuestionNoteOrWhiteboard(
  progress: UserProgressState,
  questionId: string
): boolean {
  const textNote = (
    progress.notes[questionId] ??
    progress.mistakes[questionId]?.note ??
    ''
  ).trim();
  if (textNote.length > 0) return true;
  const wb = progress.whiteboards?.[questionId];
  return hasWhiteboardContent(wb);
}

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const DEFAULT_DAILY_GOAL = 30;

export function loadProgress(): UserProgressState {
  const legacy = loadLegacyRevisionState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        ...EMPTY_PROGRESS,
        flashcardStatuses: legacy.flashcardStatuses,
        blitzHighScore: legacy.blitzHighScore,
        blitzBestStreak: legacy.blitzBestStreak,
        blitzGamesPlayed: legacy.blitzGamesPlayed,
      };
    }
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    const rawGoal = parsed.dailyGoal;
    const validGoal =
      typeof rawGoal === 'number' && Number.isFinite(rawGoal)
        ? Math.max(5, Math.min(500, Math.round(rawGoal)))
        : undefined;
    const parsedStatuses = sanitizeFlashcardStatuses(parsed.flashcardStatuses);
    const mergedStatuses = { ...legacy.flashcardStatuses, ...parsedStatuses };
    return {
      attempts: parsed.attempts ?? {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      mistakes: parsed.mistakes ?? {},
      notes: parsed.notes ?? {},
      whiteboards: sanitizeWhiteboards(parsed.whiteboards),
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      dailyActivity: parsed.dailyActivity ?? {},
      flashcardStatuses: mergedStatuses,
      aiMistakeNotes: sanitizeAiMistakeNotes(parsed.aiMistakeNotes),
      aiAnalyzedMistakes: sanitizeAiAnalyzedMistakes(parsed.aiAnalyzedMistakes),
      blitzHighScore: Math.max(
        legacy.blitzHighScore,
        typeof parsed.blitzHighScore === 'number' && Number.isFinite(parsed.blitzHighScore)
          ? Math.round(parsed.blitzHighScore)
          : 0
      ),
      blitzBestStreak: Math.max(
        legacy.blitzBestStreak,
        typeof parsed.blitzBestStreak === 'number' && Number.isFinite(parsed.blitzBestStreak)
          ? Math.max(0, Math.round(parsed.blitzBestStreak))
          : 0
      ),
      blitzGamesPlayed: Math.max(
        legacy.blitzGamesPlayed,
        typeof parsed.blitzGamesPlayed === 'number' && Number.isFinite(parsed.blitzGamesPlayed)
          ? Math.max(0, Math.round(parsed.blitzGamesPlayed))
          : 0
      ),
      lastVisitedChapterId: parsed.lastVisitedChapterId,
      lastVisitedQuestionId: parsed.lastVisitedQuestionId,
      dailyGoal: validGoal,
    };
  } catch {
    return {
      ...EMPTY_PROGRESS,
      flashcardStatuses: legacy.flashcardStatuses,
      blitzHighScore: legacy.blitzHighScore,
      blitzBestStreak: legacy.blitzBestStreak,
      blitzGamesPlayed: legacy.blitzGamesPlayed,
    };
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
      whiteboards: sanitizeWhiteboards(parsed.whiteboards),
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      dailyActivity: parsed.dailyActivity ?? {},
      flashcardStatuses: sanitizeFlashcardStatuses(parsed.flashcardStatuses),
      aiMistakeNotes: sanitizeAiMistakeNotes(parsed.aiMistakeNotes),
      aiAnalyzedMistakes: sanitizeAiAnalyzedMistakes(parsed.aiAnalyzedMistakes),
      blitzHighScore:
        typeof parsed.blitzHighScore === 'number' && Number.isFinite(parsed.blitzHighScore)
          ? Math.round(parsed.blitzHighScore)
          : 0,
      blitzBestStreak:
        typeof parsed.blitzBestStreak === 'number' && Number.isFinite(parsed.blitzBestStreak)
          ? Math.max(0, Math.round(parsed.blitzBestStreak))
          : 0,
      blitzGamesPlayed:
        typeof parsed.blitzGamesPlayed === 'number' && Number.isFinite(parsed.blitzGamesPlayed)
          ? Math.max(0, Math.round(parsed.blitzGamesPlayed))
          : 0,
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
    exactQuestionJump?: boolean;
  }
): ResumeResolution {
  if (questions.length === 0) {
    return { index: 0, resumed: false, reason: 'start' };
  }

  const {
    chapterId,
    progress,
    savedCursorQuestionId,
    explicitQuestionId,
    exactQuestionJump = false,
  } = options;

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

  // 1. Explicit question jump (e.g., Global Search, Admin Reports, or Resume button)
  if (explicitQuestionId) {
    const rawIdx = questions.findIndex((q) => q.id === explicitQuestionId);
    if (rawIdx >= 0) {
      const idx = exactQuestionJump ? rawIdx : adjustForAnswered(rawIdx);
      return {
        index: idx,
        resumed: !exactQuestionJump && idx > 0,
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
    // Fallback to light
  }
  return 'light';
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
