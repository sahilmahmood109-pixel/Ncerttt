import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import {
  OperationType,
  auth,
  db,
  handleFirestoreError,
  isFirestoreWriteQuotaExhausted,
  isQuotaExceededError,
} from '../firebase';
import {
  LineWiseChapter,
  LineWiseSubject,
  UserLineWiseChapterState,
} from '../types/linewise';
import { SEED_LINEWISE_CHAPTERS } from '../data/linewiseSeed';

const LOCAL_CHAPTERS_KEY = 'kyn_linewise_chapters_v1';
const LOCAL_PROGRESS_PREFIX = 'kyn_linewise_progress_v2_';

function getProgressStorageKey(chapterId: string, uid?: string | null): string {
  const resolvedUid =
    (typeof uid === 'string' ? uid.trim() : '') ||
    (auth.currentUser?.uid ? auth.currentUser.uid.trim() : '') ||
    'guest';
  return `${LOCAL_PROGRESS_PREFIX}${resolvedUid}_${chapterId}`;
}

function safeJsonParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadLocalLineWiseChapters(): Record<string, LineWiseChapter> {
  if (typeof window === 'undefined') return {};
  try {
    const parsed = safeJsonParse<Record<string, LineWiseChapter>>(
      window.localStorage.getItem(LOCAL_CHAPTERS_KEY),
      {}
    );
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveLocalLineWiseChapter(chapter: LineWiseChapter): void {
  if (typeof window === 'undefined') return;
  try {
    const existing = loadLocalLineWiseChapters();
    existing[chapter.chapterId] = {
      ...chapter,
      updatedAtIso: chapter.updatedAtIso || new Date().toISOString(),
    };
    window.localStorage.setItem(LOCAL_CHAPTERS_KEY, JSON.stringify(existing));
  } catch (err) {
    console.warn('[LineWise] Could not persist chapter to localStorage:', err);
  }
}

export function deleteLocalLineWiseChapter(chapterId: string): void {
  if (typeof window === 'undefined') return;
  try {
    const existing = loadLocalLineWiseChapters();
    delete existing[chapterId];
    window.localStorage.setItem(LOCAL_CHAPTERS_KEY, JSON.stringify(existing));
  } catch {
    // ignore storage errors
  }
}

export function loadLocalLineWiseProgress(
  chapterId: string,
  uid?: string | null
): UserLineWiseChapterState {
  const fallback: UserLineWiseChapterState = {
    chapterId,
    lastPageNo: 1,
    revealedKeys: [],
    blockOverrides: {},
    updatedAtIso: '',
  };
  if (typeof window === 'undefined') return fallback;
  let rawStored: string | null = null;
  try {
    rawStored = window.localStorage.getItem(getProgressStorageKey(chapterId, uid));
  } catch {
    return fallback;
  }
  const parsed = safeJsonParse<Partial<UserLineWiseChapterState>>(rawStored, {});
  return {
    chapterId,
    lastPageNo:
      typeof parsed.lastPageNo === 'number' && parsed.lastPageNo >= 1
        ? Math.round(parsed.lastPageNo)
        : 1,
    revealedKeys: Array.isArray(parsed.revealedKeys)
      ? parsed.revealedKeys.filter((k): k is string => typeof k === 'string').slice(0, 2000)
      : [],
    blockOverrides:
      parsed.blockOverrides && typeof parsed.blockOverrides === 'object'
        ? (parsed.blockOverrides as Record<string, string>)
        : {},
    updatedAtIso: typeof parsed.updatedAtIso === 'string' ? parsed.updatedAtIso : '',
  };
}

export function saveLocalLineWiseProgress(
  state: UserLineWiseChapterState,
  uid?: string | null
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      getProgressStorageKey(state.chapterId, uid),
      JSON.stringify(state)
    );
  } catch {
    // ignore storage errors
  }
}

function normalizeChapterFromDoc(raw: Record<string, unknown>): LineWiseChapter | null {
  const chapterId = typeof raw.chapterId === 'string' ? raw.chapterId.trim() : '';
  const title = typeof raw.title === 'string' ? raw.title.trim() : '';
  const rawSubject = typeof raw.subject === 'string' ? raw.subject : 'Biology';
  const subject: LineWiseSubject =
    rawSubject === 'Chemistry' || rawSubject === 'Physics' ? rawSubject : 'Biology';
  const classLevel = raw.classLevel === 12 ? 12 : 11;
  const chapterNumber =
    typeof raw.chapterNumber === 'number' && Number.isFinite(raw.chapterNumber)
      ? Math.round(raw.chapterNumber)
      : 1;
  const pages = Array.isArray(raw.pages) ? raw.pages : [];
  if (!chapterId || !title || pages.length === 0) return null;

  return {
    chapterId,
    classLevel,
    subject,
    chapterNumber,
    title,
    pages: pages as LineWiseChapter['pages'],
    updatedAtIso: typeof raw.updatedAtIso === 'string' ? raw.updatedAtIso : undefined,
    source: 'cloud',
  };
}

/**
 * Fetches published NCERT LineWise chapters from Firestore (bounded by limit(100)),
 * merges with local extracted chapters and built-in Chapter 1 seed, sorted cleanly.
 */
export async function loadAllLineWiseChapters(): Promise<LineWiseChapter[]> {
  const merged = new Map<string, LineWiseChapter>();

  // 1. Seed starter chapters
  for (const ch of SEED_LINEWISE_CHAPTERS) {
    merged.set(ch.chapterId, { ...ch, source: 'seed' });
  }

  // 2. Local chapters (overrides seed if user re-extracted or edited)
  const localMap = loadLocalLineWiseChapters();
  for (const ch of Object.values(localMap)) {
    if (ch && ch.chapterId && Array.isArray(ch.pages) && ch.pages.length > 0) {
      merged.set(ch.chapterId, { ...ch, source: ch.source || 'local' });
    }
  }

  // 3. Published Firestore chapters (cloud takes precedence over seed, and over older local)
  if (!isFirestoreWriteQuotaExhausted()) {
    const colPath = 'linewiseChapters';
    try {
      const q = query(
        collection(db, colPath),
        where('status', '==', 'published'),
        limit(100)
      );
      const snap = await getDocs(q);
      snap.forEach((docSnap) => {
        const parsed = normalizeChapterFromDoc(docSnap.data() as Record<string, unknown>);
        if (parsed) {
          const prev = merged.get(parsed.chapterId);
          if (
            !prev ||
            prev.source === 'seed' ||
            (parsed.updatedAtIso && (!prev.updatedAtIso || parsed.updatedAtIso >= prev.updatedAtIso))
          ) {
            merged.set(parsed.chapterId, parsed);
          }
        }
      });
    } catch (err) {
      if (!isQuotaExceededError(err)) {
        console.warn('[LineWise] Cloud chapter fetch fell back to local cache:', err);
      }
    }
  }

  return Array.from(merged.values()).sort((a, b) => {
    if (a.subject !== b.subject) return a.subject.localeCompare(b.subject);
    if ((a.classLevel ?? 11) !== (b.classLevel ?? 11)) {
      return (a.classLevel ?? 11) - (b.classLevel ?? 11);
    }
    return a.chapterNumber - b.chapterNumber;
  });
}

/**
 * Persists an extracted or admin-edited chapter to localStorage immediately,
 * and publishes to Firestore `/linewiseChapters/{chapterId}` when signed in as admin.
 */
export async function saveLineWiseChapter(
  chapter: LineWiseChapter,
  options?: { uid?: string | null; isAdmin?: boolean }
): Promise<{ savedCloud: boolean; error?: string }> {
  const nowIso = new Date().toISOString();
  const sanitizedChapterId =
    chapter.chapterId.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 64) || 'chapter-1';
  const normalized: LineWiseChapter = {
    chapterId: sanitizedChapterId,
    classLevel: chapter.classLevel === 12 ? 12 : 11,
    subject:
      chapter.subject === 'Chemistry' || chapter.subject === 'Physics'
        ? chapter.subject
        : 'Biology',
    chapterNumber: Math.max(1, Math.min(50, Math.round(chapter.chapterNumber || 1))),
    title: chapter.title.trim().slice(0, 180) || `Chapter ${chapter.chapterNumber}`,
    pages: chapter.pages.slice(0, 80),
    updatedAtIso: nowIso,
    source: options?.isAdmin && options?.uid ? 'cloud' : 'local',
  };

  // Always save locally first so zero work is ever lost
  saveLocalLineWiseChapter(normalized);

  if (!options?.isAdmin || !options?.uid || isFirestoreWriteQuotaExhausted()) {
    return { savedCloud: false };
  }

  const docPath = `linewiseChapters/${normalized.chapterId}`;
  try {
    const ref = doc(db, 'linewiseChapters', normalized.chapterId);
    const existing = await getDoc(ref);
    const payload = {
      chapterId: normalized.chapterId,
      classLevel: normalized.classLevel,
      subject: normalized.subject,
      chapterNumber: normalized.chapterNumber,
      title: normalized.title,
      pages: normalized.pages,
      pageCount: normalized.pages.length,
      status: 'published',
      updatedByUid: options.uid,
      updatedAtIso: nowIso,
      createdAt:
        existing.exists() && existing.data()?.createdAt
          ? existing.data()!.createdAt
          : serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, payload);
    return { savedCloud: true };
  } catch (err) {
    try {
      handleFirestoreError(err, OperationType.WRITE, docPath);
    } catch (wrapped) {
      return {
        savedCloud: false,
        error: wrapped instanceof Error ? wrapped.message : 'Saved locally; cloud sync skipped.',
      };
    }
    return { savedCloud: false };
  }
}

export async function deleteLineWiseChapter(
  chapterId: string,
  options?: { isAdmin?: boolean }
): Promise<void> {
  deleteLocalLineWiseChapter(chapterId);
  if (!options?.isAdmin || isFirestoreWriteQuotaExhausted()) return;
  const docPath = `linewiseChapters/${chapterId}`;
  try {
    await deleteDoc(doc(db, 'linewiseChapters', chapterId));
  } catch (err) {
    try {
      handleFirestoreError(err, OperationType.DELETE, docPath);
    } catch {
      // local deletion already succeeded
    }
  }
}

/**
 * Loads user's LineWise progress + custom mask edits for a chapter (Firestore + localStorage merge).
 */
export async function loadUserLineWiseProgress(
  chapterId: string,
  uid?: string | null
): Promise<UserLineWiseChapterState> {
  const local = loadLocalLineWiseProgress(chapterId, uid);
  if (!uid || isFirestoreWriteQuotaExhausted()) return local;

  const docPath = `users/${uid}/linewiseProgress/${chapterId}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid, 'linewiseProgress', chapterId));
    if (!snap.exists()) return local;
    const data = snap.data() as Record<string, unknown>;
    const cloudUpdated = typeof data.updatedAtIso === 'string' ? data.updatedAtIso : '';
    const cloudState: UserLineWiseChapterState = {
      chapterId,
      lastPageNo:
        typeof data.lastPageNo === 'number' && data.lastPageNo >= 1
          ? Math.round(data.lastPageNo)
          : local.lastPageNo,
      revealedKeys: Array.isArray(data.revealedKeys)
        ? (data.revealedKeys as string[]).slice(0, 2000)
        : local.revealedKeys,
      blockOverrides:
        data.blockOverrides && typeof data.blockOverrides === 'object'
          ? (data.blockOverrides as Record<string, string>)
          : local.blockOverrides,
      updatedAtIso: cloudUpdated,
    };

    if (!local.updatedAtIso || cloudUpdated >= local.updatedAtIso) {
      saveLocalLineWiseProgress(cloudState, uid);
      return cloudState;
    }
    return local;
  } catch (err) {
    if (!isQuotaExceededError(err)) {
      console.warn(`[LineWise] Progress load fallback on ${docPath}:`, err);
    }
    return local;
  }
}

/**
 * Saves user's LineWise reveal progress & custom mask edits to localStorage and Firestore.
 */
export async function saveUserLineWiseProgress(
  state: UserLineWiseChapterState,
  uid?: string | null
): Promise<void> {
  const nowIso = new Date().toISOString();
  const boundedOverrides: Record<string, string> = {};
  for (const [k, v] of Object.entries(state.blockOverrides).slice(0, 500)) {
    if (typeof v === 'string' && v.length <= 5000) {
      boundedOverrides[k] = v;
    }
  }
  const cleanState: UserLineWiseChapterState = {
    chapterId: state.chapterId.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 64) || 'chapter-1',
    lastPageNo: Math.max(1, Math.min(80, Math.round(state.lastPageNo || 1))),
    revealedKeys: Array.from(new Set(state.revealedKeys)).slice(0, 2000),
    blockOverrides: boundedOverrides,
    updatedAtIso: nowIso,
  };

  saveLocalLineWiseProgress(cleanState, uid);

  if (!uid || isFirestoreWriteQuotaExhausted()) return;
  const docPath = `users/${uid}/linewiseProgress/${cleanState.chapterId}`;
  try {
    const ref = doc(db, 'users', uid, 'linewiseProgress', cleanState.chapterId);
    const existing = await getDoc(ref);
    await setDoc(ref, {
      uid,
      chapterId: cleanState.chapterId,
      lastPageNo: cleanState.lastPageNo,
      revealedKeys: cleanState.revealedKeys,
      blockOverrides: cleanState.blockOverrides,
      updatedAtIso: nowIso,
      createdAt:
        existing.exists() && existing.data()?.createdAt
          ? existing.data()!.createdAt
          : serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    try {
      handleFirestoreError(err, OperationType.WRITE, docPath);
    } catch {
      // localStorage already persisted safely
    }
  }
}
