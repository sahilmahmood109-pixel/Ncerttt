import type { UserProgressState } from '../types/ncert';
import { sanitizeWhiteboards } from './storage.ts';

const KNOWN_BACKUP_KEYS = [
  'attempts',
  'bookmarks',
  'mistakes',
  'notes',
  'sessions',
  'dailyActivity',
  'flashcardStatuses',
  'aiMistakeNotes',
  'aiAnalyzedMistakes',
  'blitzHighScore',
  'blitzBestStreak',
  'blitzGamesPlayed',
  'dailyGoal',
  'lastVisitedChapterId',
  'lastVisitedQuestionId',
  'whiteboards',
] as const;

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

export function parseValidatedBackupProgress(
  raw: unknown
): { ok: true; data: UserProgressState } | { ok: false; error: string } {
  if (!isPlainRecord(raw)) {
    return { ok: false, error: 'Invalid backup file: expected a JSON object.' };
  }

  const keys = Object.keys(raw);
  if (keys.length === 0) {
    return { ok: false, error: 'Backup file is empty ({}).' };
  }

  const hasKnownKey = KNOWN_BACKUP_KEYS.some((k) => k in raw);
  if (!hasKnownKey) {
    return {
      ok: false,
      error: 'Unrecognized JSON file: no NEET progress fields found.',
    };
  }

  if ('attempts' in raw && !isPlainRecord(raw.attempts)) {
    return { ok: false, error: 'Invalid backup: "attempts" must be an object.' };
  }
  if (
    'bookmarks' in raw &&
    (!Array.isArray(raw.bookmarks) ||
      raw.bookmarks.some((b) => typeof b !== 'string'))
  ) {
    return {
      ok: false,
      error: 'Invalid backup: "bookmarks" must be an array of IDs.',
    };
  }
  if ('mistakes' in raw && !isPlainRecord(raw.mistakes)) {
    return { ok: false, error: 'Invalid backup: "mistakes" must be an object.' };
  }
  if ('notes' in raw && !isPlainRecord(raw.notes)) {
    return { ok: false, error: 'Invalid backup: "notes" must be an object.' };
  }
  if ('sessions' in raw && !Array.isArray(raw.sessions)) {
    return { ok: false, error: 'Invalid backup: "sessions" must be an array.' };
  }
  if ('dailyActivity' in raw && !isPlainRecord(raw.dailyActivity)) {
    return {
      ok: false,
      error: 'Invalid backup: "dailyActivity" must be an object.',
    };
  }
  if (
    'flashcardStatuses' in raw &&
    raw.flashcardStatuses !== undefined &&
    !isPlainRecord(raw.flashcardStatuses)
  ) {
    return {
      ok: false,
      error: 'Invalid backup: "flashcardStatuses" must be an object.',
    };
  }
  if (
    'aiMistakeNotes' in raw &&
    raw.aiMistakeNotes !== undefined &&
    !Array.isArray(raw.aiMistakeNotes)
  ) {
    return {
      ok: false,
      error: 'Invalid backup: "aiMistakeNotes" must be an array.',
    };
  }
  if (
    'aiAnalyzedMistakes' in raw &&
    raw.aiAnalyzedMistakes !== undefined &&
    !isPlainRecord(raw.aiAnalyzedMistakes)
  ) {
    return {
      ok: false,
      error: 'Invalid backup: "aiAnalyzedMistakes" must be an object.',
    };
  }

  const parsed = raw as Partial<UserProgressState>;
  const restored: UserProgressState = {
    attempts: isPlainRecord(parsed.attempts) ? parsed.attempts : {},
    bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
    mistakes: isPlainRecord(parsed.mistakes) ? parsed.mistakes : {},
    notes: isPlainRecord(parsed.notes) ? parsed.notes : {},
    sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
    dailyActivity: isPlainRecord(parsed.dailyActivity) ? parsed.dailyActivity : {},
    flashcardStatuses: isPlainRecord(parsed.flashcardStatuses)
      ? parsed.flashcardStatuses
      : {},
    aiMistakeNotes: Array.isArray(parsed.aiMistakeNotes)
      ? parsed.aiMistakeNotes
      : [],
    aiAnalyzedMistakes: isPlainRecord(parsed.aiAnalyzedMistakes)
      ? parsed.aiAnalyzedMistakes
      : {},
    blitzHighScore:
      typeof parsed.blitzHighScore === 'number' &&
      Number.isFinite(parsed.blitzHighScore)
        ? Math.round(parsed.blitzHighScore)
        : 0,
    blitzBestStreak:
      typeof parsed.blitzBestStreak === 'number' &&
      Number.isFinite(parsed.blitzBestStreak)
        ? Math.max(0, Math.round(parsed.blitzBestStreak))
        : 0,
    blitzGamesPlayed:
      typeof parsed.blitzGamesPlayed === 'number' &&
      Number.isFinite(parsed.blitzGamesPlayed)
        ? Math.max(0, Math.round(parsed.blitzGamesPlayed))
        : 0,
    dailyGoal:
      typeof parsed.dailyGoal === 'number' &&
      Number.isFinite(parsed.dailyGoal) &&
      parsed.dailyGoal >= 5 &&
      parsed.dailyGoal <= 500
        ? Math.round(parsed.dailyGoal)
        : undefined,
    lastVisitedChapterId:
      typeof parsed.lastVisitedChapterId === 'string'
        ? parsed.lastVisitedChapterId
        : undefined,
    lastVisitedQuestionId:
      typeof parsed.lastVisitedQuestionId === 'string'
        ? parsed.lastVisitedQuestionId
        : undefined,
    whiteboards: sanitizeWhiteboards(parsed.whiteboards),
  };

  return { ok: true, data: restored };
}
