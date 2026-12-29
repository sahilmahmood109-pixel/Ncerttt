import { CHAPTER_BY_ID, QUESTION_BY_ID } from './index';
import { ClassLevel, SubjectId, UserProgressState } from '../types/ncert';

export type FlashcardDeckSubject =
  | SubjectId
  | 'mistakes'
  | 'bookmarks';

export interface FlashcardItem {
  id: string;
  subject: SubjectId;
  classLevel: ClassLevel;
  chapterCode: string;
  chapterTitle: string;
  linkedChapterId?: string;
  category:
    | 'Formula'
    | 'NCERT Table'
    | 'Scientist & Year'
    | 'Exception / Fact'
    | 'Graph'
    | 'Mistake Review'
    | 'Bookmarked';
  frontPrompt: string;
  backAnswer: string;
  formulaOrEquation?: string;
  memoryTip?: string;
  ncertRef: string;
}

export interface FlashcardsManifestChapter {
  subject: SubjectId;
  classLevel: ClassLevel;
  chapterCode: string;
  chapterTitle: string;
  count: number;
}

export interface FlashcardsManifest {
  totalCards: number;
  bySubject: Partial<Record<SubjectId, number>>;
  byChapter: Record<string, FlashcardsManifestChapter>;
  generatedAt?: string;
}

// Old hardcoded curated flashcards removed per user request.
// Chapter-wise NCERT flashcards (Biology, Chemistry, Physics) load from /data/flashcards/*.json.
export const CURATED_NCERT_FLASHCARDS: FlashcardItem[] = [];

const subjectCache: Partial<Record<SubjectId, FlashcardItem[]>> = {};
const subjectPending: Partial<Record<SubjectId, Promise<FlashcardItem[]>>> = {};
let manifestCache: FlashcardsManifest | null = null;
let manifestPending: Promise<FlashcardsManifest | null> | null = null;

export function getCachedFlashcardsManifest(): FlashcardsManifest | null {
  return manifestCache;
}

export function getCachedSubjectFlashcards(subject: SubjectId): FlashcardItem[] | null {
  return subjectCache[subject] ?? null;
}

export function getCachedAllFlashcards(): FlashcardItem[] {
  const out: FlashcardItem[] = [];
  for (const s of ['zoology', 'botany', 'chemistry', 'physics'] as SubjectId[]) {
    if (subjectCache[s]) out.push(...(subjectCache[s] as FlashcardItem[]));
  }
  return out;
}

export async function loadFlashcardsManifest(): Promise<FlashcardsManifest | null> {
  if (manifestCache) return manifestCache;
  if (manifestPending) return manifestPending;
  manifestPending = fetch('/data/flashcards/manifest.json')
    .then(async (res) => {
      if (!res.ok) return null;
      const data = (await res.json()) as FlashcardsManifest;
      manifestCache = data;
      return data;
    })
    .catch(() => null)
    .finally(() => {
      manifestPending = null;
    });
  return manifestPending;
}

export async function loadSubjectFlashcards(subject: SubjectId): Promise<FlashcardItem[]> {
  if (subjectCache[subject]) return subjectCache[subject] as FlashcardItem[];
  if (subjectPending[subject]) return subjectPending[subject] as Promise<FlashcardItem[]>;
  const promise = fetch(`/data/flashcards/${subject}.json`)
    .then(async (res) => {
      if (!res.ok) return [];
      const data = (await res.json()) as FlashcardItem[];
      const clean = Array.isArray(data) ? data : [];
      subjectCache[subject] = clean;
      return clean;
    })
    .catch(() => [])
    .finally(() => {
      delete subjectPending[subject];
    });
  subjectPending[subject] = promise;
  return promise;
}

export async function loadAllFlashcardsPacks(): Promise<FlashcardItem[]> {
  const subjects: SubjectId[] = ['zoology', 'botany', 'chemistry', 'physics'];
  const lists = await Promise.all(subjects.map((s) => loadSubjectFlashcards(s)));
  return lists.flat();
}

/**
 * Dynamically converts the student's active Mistake Notebook and Bookmarked questions
 * into active-recall flashcards so they can drill their own weak spots in Flashcard Mode.
 */
export function buildPersonalFlashcards(
  progress: UserProgressState
): {
  mistakeCards: FlashcardItem[];
  bookmarkCards: FlashcardItem[];
} {
  const mistakeCards: FlashcardItem[] = [];
  const bookmarkCards: FlashcardItem[] = [];

  for (const entry of Object.values(progress.mistakes)) {
    if (entry.status === 'mastered') continue;
    const q = QUESTION_BY_ID[entry.questionId];
    if (!q) continue;
    const chapter = CHAPTER_BY_ID[q.chapterId];
    const correctOption = q.options[q.correctIndex] ?? '';
    const promptText =
      q.section === 'ar' && (q.assertion || q.reason)
        ? `Assertion (A): ${q.assertion || ''}\nReason (R): ${q.reason || ''}`
        : q.prompt;

    mistakeCards.push({
      id: `fc-mistake-${q.id}`,
      subject: chapter?.subject ?? 'zoology',
      classLevel: chapter?.classLevel ?? 'Class XI',
      chapterCode: chapter?.code ?? '01',
      chapterTitle: chapter?.shortTitle ?? 'NCERT Chapter',
      linkedChapterId: q.chapterId,
      category: 'Mistake Review',
      frontPrompt: promptText,
      backAnswer: `Correct Answer: (${String.fromCharCode(65 + q.correctIndex)}) ${correctOption}${
        q.explanation ? `\n\nExplanation: ${q.explanation}` : ''
      }`,
      memoryTip: entry.note ? `Your Note: ${entry.note}` : undefined,
      ncertRef: q.ncertRef || `${chapter?.shortTitle ?? 'NCERT'} · Q#${q.number}`,
    });
  }

  for (const qId of progress.bookmarks) {
    const q = QUESTION_BY_ID[qId];
    if (!q) continue;
    const chapter = CHAPTER_BY_ID[q.chapterId];
    const correctOption = q.options[q.correctIndex] ?? '';
    const promptText =
      q.section === 'ar' && (q.assertion || q.reason)
        ? `Assertion (A): ${q.assertion || ''}\nReason (R): ${q.reason || ''}`
        : q.prompt;

    bookmarkCards.push({
      id: `fc-bookmark-${q.id}`,
      subject: chapter?.subject ?? 'zoology',
      classLevel: chapter?.classLevel ?? 'Class XI',
      chapterCode: chapter?.code ?? '01',
      chapterTitle: chapter?.shortTitle ?? 'NCERT Chapter',
      linkedChapterId: q.chapterId,
      category: 'Bookmarked',
      frontPrompt: promptText,
      backAnswer: `Correct Answer: (${String.fromCharCode(65 + q.correctIndex)}) ${correctOption}${
        q.explanation ? `\n\nExplanation: ${q.explanation}` : ''
      }`,
      memoryTip: progress.notes[q.id]
        ? `Your Note: ${progress.notes[q.id]}`
        : undefined,
      ncertRef: q.ncertRef || `${chapter?.shortTitle ?? 'NCERT'} · Q#${q.number}`,
    });
  }

  return { mistakeCards, bookmarkCards };
}
