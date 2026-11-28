import { User } from 'firebase/auth';
import {
  Transaction,
  Unsubscribe,
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  OperationType,
  db,
  handleFirestoreError,
  isContentionError,
} from '../firebase';
import {
  DailyActivity,
  MistakeEntry,
  MistakeStatus,
  QuestionAttempt,
  SectionType,
  StudySession,
  UserProgressState,
} from '../types/ncert';

// Volumetric & format constraints synchronized verbatim with firebase-blueprint.json & firestore.rules
const MAX_DISPLAY_NAME = 120;
const MAX_PHOTO_URL = 500;
const MAX_CHAPTER_ID = 32;
const MAX_QUESTION_ID = 64;
const MAX_NOTE = 2000;
const MAX_CHAPTER_LABEL = 120;
const MAX_ISO = 40;
const ID_REGEX = /^[a-zA-Z0-9_-]+$/;
const DATE_REGEX = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;

// Tracks UIDs whose root /users/{uid} document has been confirmed on Firestore
const confirmedProfileUids = new Set<string>();
const inFlightProfilePromises = new Map<string, Promise<void>>();

// Concurrency limiter (caps simultaneous Firestore writes so speed-drilling never floods mobile connections)
const MAX_CONCURRENT_WRITES = 4;
let activeWriteCount = 0;
const waitingWriteResolvers: (() => void)[] = [];

async function runWithConcurrency<T>(fn: () => Promise<T>): Promise<T> {
  if (activeWriteCount >= MAX_CONCURRENT_WRITES) {
    await new Promise<void>((resolve) => waitingWriteResolvers.push(resolve));
  }
  activeWriteCount++;
  try {
    return await fn();
  } finally {
    activeWriteCount--;
    const next = waitingWriteResolvers.shift();
    if (next) next();
  }
}

// Per-document serialization queue so rapid writes to the same doc path never collide
const docKeyQueues = new Map<string, Promise<void>>();

function enqueueByKey<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const prev = docKeyQueues.get(key) ?? Promise.resolve();
  const nextPromise = prev.then(() => runWithConcurrency(fn));
  const settled = nextPromise.then(
    () => undefined,
    () => undefined
  );
  docKeyQueues.set(key, settled);
  void settled.finally(() => {
    if (docKeyQueues.get(key) === settled) {
      docKeyQueues.delete(key);
    }
  });
  return nextPromise;
}

async function runTransactionWithRetry(
  fn: (tx: Transaction) => Promise<void>,
  maxAttempts = 3
): Promise<void> {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      await runTransaction(db, fn);
      return;
    } catch (error) {
      if (isContentionError(error) && attempt < maxAttempts) {
        const delayMs = 120 * attempt + Math.floor(Math.random() * 100);
        await new Promise((r) => window.setTimeout(r, delayMs));
        continue;
      }
      throw error;
    }
  }
}

// Coalesced buffers for hot shared documents (dailyActivity & user checkpoint)
interface DailyDeltaBuffer {
  user: User;
  dateKey: string;
  attempted: number;
  correct: number;
  incorrect: number;
  scoreDelta: number;
  timer: number | null;
  onError?: (err: unknown) => void;
  onSuccess?: () => void;
}

interface CheckpointBuffer {
  user: User;
  chapterId: string;
  questionId: string;
  timer: number | null;
  onError?: (err: unknown) => void;
  onSuccess?: () => void;
}

const pendingDailyDeltas = new Map<string, DailyDeltaBuffer>();
const pendingCheckpoints = new Map<string, CheckpointBuffer>();

export function clearPendingCloudBuffers(uid?: string): void {
  for (const [key, buf] of pendingDailyDeltas.entries()) {
    if (!uid || buf.user.uid === uid) {
      if (buf.timer !== null) window.clearTimeout(buf.timer);
      pendingDailyDeltas.delete(key);
    }
  }
  for (const [key, buf] of pendingCheckpoints.entries()) {
    if (!uid || buf.user.uid === uid) {
      if (buf.timer !== null) window.clearTimeout(buf.timer);
      pendingCheckpoints.delete(key);
    }
  }
}

let activeBufferFlushCount = 0;

async function flushDailyBufferKey(key: string): Promise<void> {
  const buf = pendingDailyDeltas.get(key);
  if (!buf) return;
  if (buf.timer !== null) {
    window.clearTimeout(buf.timer);
  }
  pendingDailyDeltas.delete(key);

  const delta = {
    attempted: buf.attempted,
    correct: buf.correct,
    incorrect: buf.incorrect,
    scoreDelta: buf.scoreDelta,
  };
  if (delta.attempted === 0 && delta.correct === 0 && delta.incorrect === 0 && delta.scoreDelta === 0) {
    return;
  }

  activeBufferFlushCount++;
  try {
    await ensureProfileReady(buf.user);
    await incrementDailyActivityInCloud(buf.user.uid, buf.dateKey, delta);
  } catch (err) {
    buf.onError?.(err);
    return;
  } finally {
    activeBufferFlushCount = Math.max(0, activeBufferFlushCount - 1);
  }
  buf.onSuccess?.();
}

async function flushCheckpointBufferKey(uid: string): Promise<void> {
  const buf = pendingCheckpoints.get(uid);
  if (!buf) return;
  if (buf.timer !== null) {
    window.clearTimeout(buf.timer);
  }
  pendingCheckpoints.delete(uid);

  activeBufferFlushCount++;
  try {
    await ensureProfileReady(buf.user);
    await updateUserCheckpoint(buf.user, buf.chapterId, buf.questionId);
  } catch (err) {
    buf.onError?.(err);
    return;
  } finally {
    activeBufferFlushCount = Math.max(0, activeBufferFlushCount - 1);
  }
  buf.onSuccess?.();
}

export function queueDailyActivityDelta(
  user: User,
  dateKey: string,
  delta: {
    attempted: number;
    correct: number;
    incorrect: number;
    scoreDelta: number;
  },
  callbacks?: { onSuccess?: () => void; onError?: (err: unknown) => void }
): void {
  if (!isValidDateKey(dateKey)) return;
  const key = `${user.uid}:${dateKey}`;
  const existing = pendingDailyDeltas.get(key);
  if (existing) {
    existing.attempted += delta.attempted;
    existing.correct += delta.correct;
    existing.incorrect += delta.incorrect;
    existing.scoreDelta += delta.scoreDelta;
    existing.user = user;
    if (callbacks?.onError) existing.onError = callbacks.onError;
    if (callbacks?.onSuccess) existing.onSuccess = callbacks.onSuccess;
    if (existing.timer !== null) {
      window.clearTimeout(existing.timer);
    }
    existing.timer = window.setTimeout(() => {
      void flushDailyBufferKey(key);
    }, 700);
  } else {
    const buf: DailyDeltaBuffer = {
      user,
      dateKey,
      attempted: delta.attempted,
      correct: delta.correct,
      incorrect: delta.incorrect,
      scoreDelta: delta.scoreDelta,
      timer: null,
      onError: callbacks?.onError,
      onSuccess: callbacks?.onSuccess,
    };
    buf.timer = window.setTimeout(() => {
      void flushDailyBufferKey(key);
    }, 700);
    pendingDailyDeltas.set(key, buf);
  }
}

export function queueUserCheckpoint(
  user: User,
  chapterId: string,
  questionId: string,
  callbacks?: { onSuccess?: () => void; onError?: (err: unknown) => void }
): void {
  const uid = user.uid;
  const existing = pendingCheckpoints.get(uid);
  if (existing && existing.timer !== null) {
    window.clearTimeout(existing.timer);
  }
  const buf: CheckpointBuffer = {
    user,
    chapterId,
    questionId,
    timer: null,
    onError: callbacks?.onError,
    onSuccess: callbacks?.onSuccess,
  };
  buf.timer = window.setTimeout(() => {
    void flushCheckpointBufferKey(uid);
  }, 1000);
  pendingCheckpoints.set(uid, buf);
}

export async function flushPendingCloudBuffers(): Promise<void> {
  const dailyKeys = Array.from(pendingDailyDeltas.keys());
  const checkpointKeys = Array.from(pendingCheckpoints.keys());
  await Promise.all([
    ...dailyKeys.map((k) => flushDailyBufferKey(k)),
    ...checkpointKeys.map((k) => flushCheckpointBufferKey(k)),
  ]);
}

export function hasPendingCloudBuffers(): boolean {
  return (
    pendingDailyDeltas.size > 0 ||
    pendingCheckpoints.size > 0 ||
    activeBufferFlushCount > 0
  );
}

export function clearProfileReadyCache(uid?: string): void {
  clearPendingCloudBuffers(uid);
  if (uid) {
    confirmedProfileUids.delete(uid);
    inFlightProfilePromises.delete(uid);
  } else {
    confirmedProfileUids.clear();
    inFlightProfilePromises.clear();
  }
}

function clampInt(val: number, min: number, max: number): number {
  const rounded = Math.round(Number.isFinite(val) ? val : min);
  return Math.max(min, Math.min(max, rounded));
}

function cleanStr(val: string | null | undefined, maxLen: number): string {
  return String(val ?? '').slice(0, maxLen);
}

function isValidId(id: string, maxLen = 128): boolean {
  return id.length >= 1 && id.length <= maxLen && ID_REGEX.test(id);
}

function isValidDateKey(dateKey: string): boolean {
  return dateKey.length === 10 && DATE_REGEX.test(dateKey);
}

function sanitizeSection(section: unknown): SectionType {
  if (section === 'liners' || section === 'ar' || section === 'mcq') {
    return section;
  }
  return 'mcq';
}

function sanitizeMistakeStatus(status: unknown): MistakeStatus {
  if (status === 'practicing' || status === 'mastered') {
    return status;
  }
  return 'needs-review';
}

function sanitizeMistakeSource(source: unknown): 'auto' | 'manual' {
  return source === 'manual' ? 'manual' : 'auto';
}

function getProfileMeta(user: User) {
  return {
    displayName: cleanStr(
      user.displayName || user.email?.split('@')[0] || 'Student',
      MAX_DISPLAY_NAME
    ),
    photoURL: cleanStr(user.photoURL, MAX_PHOTO_URL),
  };
}

export async function ensureUserProfile(user: User): Promise<void> {
  const uid = user.uid;
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  const { displayName, photoURL } = getProfileMeta(user);

  return enqueueByKey(path, async () => {
    let op = OperationType.GET;
    try {
      await runTransactionWithRetry(async (tx) => {
        op = OperationType.GET;
        const snap = await tx.get(ref);
        if (!snap.exists()) {
          op = OperationType.CREATE;
          tx.set(ref, {
            uid,
            displayName,
            photoURL,
            lastVisitedChapterId: '',
            lastVisitedQuestionId: '',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else {
          op = OperationType.UPDATE;
          tx.update(ref, {
            displayName,
            photoURL,
            updatedAt: serverTimestamp(),
          });
        }
      });
      confirmedProfileUids.add(uid);
    } catch (error) {
      handleFirestoreError(error, op, path);
    }
  });
}

/**
 * Guarantees that /users/{uid} exists on Firestore before any subcollection read/write
 * (required by hasParentUser(userId) security rules). Deduplicates concurrent calls.
 */
export async function ensureProfileReady(user: User): Promise<void> {
  const uid = user.uid;
  if (confirmedProfileUids.has(uid)) {
    return;
  }
  const existingPromise = inFlightProfilePromises.get(uid);
  if (existingPromise) {
    await existingPromise;
    return;
  }
  const promise = ensureUserProfile(user).finally(() => {
    inFlightProfilePromises.delete(uid);
  });
  inFlightProfilePromises.set(uid, promise);
  await promise;
}

export async function updateUserCheckpoint(
  user: User,
  chapterId: string,
  questionId: string
): Promise<void> {
  const uid = user.uid;
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  const { displayName, photoURL } = getProfileMeta(user);
  const cleanChapterId = cleanStr(chapterId, MAX_CHAPTER_ID);
  const cleanQuestionId = cleanStr(questionId, MAX_QUESTION_ID);

  return enqueueByKey(path, async () => {
    let op = OperationType.GET;
    try {
      await runTransactionWithRetry(async (tx) => {
        op = OperationType.GET;
        const snap = await tx.get(ref);
        if (!snap.exists()) {
          op = OperationType.CREATE;
          tx.set(ref, {
            uid,
            displayName,
            photoURL,
            lastVisitedChapterId: cleanChapterId,
            lastVisitedQuestionId: cleanQuestionId,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else {
          op = OperationType.UPDATE;
          tx.update(ref, {
            lastVisitedChapterId: cleanChapterId,
            lastVisitedQuestionId: cleanQuestionId,
            updatedAt: serverTimestamp(),
          });
        }
      });
      confirmedProfileUids.add(uid);
    } catch (error) {
      handleFirestoreError(error, op, path);
    }
  });
}

export async function upsertAttemptInCloud(
  uid: string,
  attempt: QuestionAttempt
): Promise<void> {
  if (
    !isValidId(attempt.questionId, MAX_QUESTION_ID) ||
    !isValidId(attempt.chapterId, MAX_CHAPTER_ID)
  ) {
    return;
  }
  const path = `users/${uid}/attempts/${attempt.questionId}`;
  const ref = doc(db, 'users', uid, 'attempts', attempt.questionId);
  const safeSection = sanitizeSection(attempt.section);

  const mutableFields = {
    selectedIndex: clampInt(attempt.selectedIndex, 0, 3),
    isCorrect: Boolean(attempt.isCorrect),
    attemptsCount: clampInt(attempt.attemptsCount, 1, 10000),
    wrongCount: clampInt(attempt.wrongCount, 0, 10000),
    lastAttemptedAt: cleanStr(
      attempt.lastAttemptedAt || new Date().toISOString(),
      MAX_ISO
    ),
    updatedAt: serverTimestamp(),
  };

  return enqueueByKey(path, async () => {
    let op = OperationType.GET;
    try {
      await runTransactionWithRetry(async (tx) => {
        op = OperationType.GET;
        const snap = await tx.get(ref);
        if (snap.exists()) {
          op = OperationType.UPDATE;
          tx.update(ref, mutableFields);
        } else {
          op = OperationType.CREATE;
          tx.set(ref, {
            uid,
            questionId: attempt.questionId,
            chapterId: attempt.chapterId,
            section: safeSection,
            ...mutableFields,
            createdAt: serverTimestamp(),
          });
        }
      });
    } catch (error) {
      handleFirestoreError(error, op, path);
    }
  });
}

export async function incrementDailyActivityInCloud(
  uid: string,
  dateKey: string,
  delta: {
    attempted: number;
    correct: number;
    incorrect: number;
    scoreDelta: number;
  }
): Promise<void> {
  if (!isValidDateKey(dateKey)) return;
  const path = `users/${uid}/dailyActivity/${dateKey}`;
  const ref = doc(db, 'users', uid, 'dailyActivity', dateKey);

  return enqueueByKey(path, async () => {
    let op = OperationType.GET;
    try {
      await runTransactionWithRetry(async (tx) => {
        op = OperationType.GET;
        const snap = await tx.get(ref);
        if (snap.exists()) {
          const d = snap.data();
          op = OperationType.UPDATE;
          tx.update(ref, {
            attempted: clampInt((Number(d.attempted) || 0) + delta.attempted, 0, 10000),
            correct: clampInt((Number(d.correct) || 0) + delta.correct, 0, 10000),
            incorrect: clampInt((Number(d.incorrect) || 0) + delta.incorrect, 0, 10000),
            scoreDelta: clampInt(
              (Number(d.scoreDelta) || 0) + delta.scoreDelta,
              -10000,
              40000
            ),
            updatedAt: serverTimestamp(),
          });
        } else {
          op = OperationType.CREATE;
          tx.set(ref, {
            uid,
            date: dateKey,
            attempted: clampInt(delta.attempted, 0, 10000),
            correct: clampInt(delta.correct, 0, 10000),
            incorrect: clampInt(delta.incorrect, 0, 10000),
            scoreDelta: clampInt(delta.scoreDelta, -10000, 40000),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      });
    } catch (error) {
      handleFirestoreError(error, op, path);
    }
  });
}

export async function upsertDailyActivityInCloud(
  uid: string,
  day: DailyActivity
): Promise<void> {
  if (!isValidDateKey(day.date)) return;
  const path = `users/${uid}/dailyActivity/${day.date}`;
  const ref = doc(db, 'users', uid, 'dailyActivity', day.date);

  return enqueueByKey(path, async () => {
    let op = OperationType.GET;
    try {
      await runTransactionWithRetry(async (tx) => {
        op = OperationType.GET;
        const snap = await tx.get(ref);
        if (snap.exists()) {
          const d = snap.data();
          op = OperationType.UPDATE;
          tx.update(ref, {
            attempted: clampInt(
              Math.max(Number(d.attempted) || 0, day.attempted),
              0,
              10000
            ),
            correct: clampInt(
              Math.max(Number(d.correct) || 0, day.correct),
              0,
              10000
            ),
            incorrect: clampInt(
              Math.max(Number(d.incorrect) || 0, day.incorrect),
              0,
              10000
            ),
            scoreDelta: clampInt(
              Math.max(Number(d.scoreDelta) || 0, day.scoreDelta),
              -10000,
              40000
            ),
            updatedAt: serverTimestamp(),
          });
        } else {
          op = OperationType.CREATE;
          tx.set(ref, {
            uid,
            date: day.date,
            attempted: clampInt(day.attempted, 0, 10000),
            correct: clampInt(day.correct, 0, 10000),
            incorrect: clampInt(day.incorrect, 0, 10000),
            scoreDelta: clampInt(day.scoreDelta, -10000, 40000),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      });
    } catch (error) {
      handleFirestoreError(error, op, path);
    }
  });
}

export async function syncBookmarkInCloud(
  uid: string,
  questionId: string,
  shouldBookmark: boolean
): Promise<void> {
  if (!isValidId(questionId, MAX_QUESTION_ID)) return;
  const path = `users/${uid}/bookmarks/${questionId}`;
  const ref = doc(db, 'users', uid, 'bookmarks', questionId);

  return enqueueByKey(path, async () => {
    let op = shouldBookmark ? OperationType.GET : OperationType.DELETE;
    try {
      if (shouldBookmark) {
        await runTransactionWithRetry(async (tx) => {
          op = OperationType.GET;
          const snap = await tx.get(ref);
          if (!snap.exists()) {
            op = OperationType.CREATE;
            tx.set(ref, {
              uid,
              questionId,
              createdAt: serverTimestamp(),
            });
          }
        });
      } else {
        op = OperationType.DELETE;
        await deleteDoc(ref);
      }
    } catch (error) {
      handleFirestoreError(error, op, path);
    }
  });
}

export async function upsertMistakeInCloud(
  uid: string,
  entry: MistakeEntry
): Promise<void> {
  if (
    !isValidId(entry.questionId, MAX_QUESTION_ID) ||
    !isValidId(entry.chapterId, MAX_CHAPTER_ID)
  ) {
    return;
  }
  const path = `users/${uid}/mistakes/${entry.questionId}`;
  const ref = doc(db, 'users', uid, 'mistakes', entry.questionId);
  const nowIso = new Date().toISOString();

  const mutableFields = {
    lastReviewedAt: cleanStr(entry.lastReviewedAt || nowIso, MAX_ISO),
    status: sanitizeMistakeStatus(entry.status),
    note: cleanStr(entry.note, MAX_NOTE),
    source: sanitizeMistakeSource(entry.source),
    wrongStreak: clampInt(entry.wrongStreak, 0, 1000),
    correctStreak: clampInt(entry.correctStreak, 0, 1000),
    updatedAt: serverTimestamp(),
  };

  return enqueueByKey(path, async () => {
    let op = OperationType.GET;
    try {
      await runTransactionWithRetry(async (tx) => {
        op = OperationType.GET;
        const snap = await tx.get(ref);
        if (snap.exists()) {
          op = OperationType.UPDATE;
          tx.update(ref, mutableFields);
        } else {
          op = OperationType.CREATE;
          tx.set(ref, {
            uid,
            questionId: entry.questionId,
            chapterId: entry.chapterId,
            addedAt: cleanStr(entry.addedAt || nowIso, MAX_ISO),
            ...mutableFields,
            createdAt: serverTimestamp(),
          });
        }
      });
    } catch (error) {
      handleFirestoreError(error, op, path);
    }
  });
}

export async function deleteMistakeInCloud(
  uid: string,
  questionId: string
): Promise<void> {
  if (!isValidId(questionId, MAX_QUESTION_ID)) return;
  const path = `users/${uid}/mistakes/${questionId}`;
  return enqueueByKey(path, async () => {
    try {
      await deleteDoc(doc(db, 'users', uid, 'mistakes', questionId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  });
}

export async function upsertNoteInCloud(
  uid: string,
  questionId: string,
  note: string,
  syncMistakeNote: boolean
): Promise<void> {
  if (!isValidId(questionId, MAX_QUESTION_ID)) return;
  const cleanedNote = cleanStr(note, MAX_NOTE);
  const notePath = `users/${uid}/notes/${questionId}`;
  const noteRef = doc(db, 'users', uid, 'notes', questionId);

  await enqueueByKey(notePath, async () => {
    let op = OperationType.GET;
    try {
      await runTransactionWithRetry(async (tx) => {
        op = OperationType.GET;
        const snap = await tx.get(noteRef);
        if (snap.exists()) {
          op = OperationType.UPDATE;
          tx.update(noteRef, {
            note: cleanedNote,
            updatedAt: serverTimestamp(),
          });
        } else {
          op = OperationType.CREATE;
          tx.set(noteRef, {
            uid,
            questionId,
            note: cleanedNote,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      });
    } catch (error) {
      handleFirestoreError(error, op, notePath);
    }
  });

  if (syncMistakeNote) {
    const mistakePath = `users/${uid}/mistakes/${questionId}`;
    const mistakeRef = doc(db, 'users', uid, 'mistakes', questionId);
    await enqueueByKey(mistakePath, async () => {
      let mistakeOp = OperationType.GET;
      try {
        await runTransactionWithRetry(async (tx) => {
          mistakeOp = OperationType.GET;
          const mSnap = await tx.get(mistakeRef);
          if (mSnap.exists()) {
            mistakeOp = OperationType.UPDATE;
            tx.update(mistakeRef, {
              note: cleanedNote,
              updatedAt: serverTimestamp(),
            });
          }
        });
      } catch (error) {
        handleFirestoreError(error, mistakeOp, mistakePath);
      }
    });
  }
}

export async function saveSessionInCloud(
  uid: string,
  session: StudySession
): Promise<void> {
  const safeId = cleanStr(session.id.replace(/[^a-zA-Z0-9_-]/g, '-'), 64);
  if (!isValidId(safeId, 64)) return;
  const path = `users/${uid}/sessions/${safeId}`;
  const ref = doc(db, 'users', uid, 'sessions', safeId);

  return enqueueByKey(path, async () => {
    let op = OperationType.GET;
    try {
      await runTransactionWithRetry(async (tx) => {
        op = OperationType.GET;
        const snap = await tx.get(ref);
        if (!snap.exists()) {
          op = OperationType.CREATE;
          tx.set(ref, {
            uid,
            id: safeId,
            timestamp: cleanStr(
              session.timestamp || new Date().toISOString(),
              MAX_ISO
            ),
            chapterId: cleanStr(session.chapterId || 'mixed', MAX_CHAPTER_ID),
            chapterLabel: cleanStr(
              session.chapterLabel || 'Practice Session',
              MAX_CHAPTER_LABEL
            ),
            mode: session.mode === 'test' ? 'test' : 'study',
            totalQuestions: clampInt(session.totalQuestions, 0, 2000),
            attempted: clampInt(session.attempted, 0, 2000),
            correct: clampInt(session.correct, 0, 2000),
            incorrect: clampInt(session.incorrect, 0, 2000),
            score: clampInt(session.score, -2000, 8000),
            maxScore: clampInt(session.maxScore, 0, 8000),
            accuracy: clampInt(session.accuracy, 0, 100),
            durationSec: clampInt(session.durationSec, 0, 86400),
            createdAt: serverTimestamp(),
          });
        }
      });
    } catch (error) {
      handleFirestoreError(error, op, path);
    }
  });
}

export async function updateDailyGoalInCloud(
  user: User,
  dailyGoal: number
): Promise<void> {
  const uid = user.uid;
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  const { displayName, photoURL } = getProfileMeta(user);
  const safeGoal = clampInt(dailyGoal, 5, 500);

  return enqueueByKey(path, async () => {
    let op = OperationType.GET;
    try {
      await runTransactionWithRetry(async (tx) => {
        op = OperationType.GET;
        const snap = await tx.get(ref);
        if (!snap.exists()) {
          op = OperationType.CREATE;
          tx.set(ref, {
            uid,
            displayName,
            photoURL,
            lastVisitedChapterId: '',
            lastVisitedQuestionId: '',
            dailyGoal: safeGoal,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else {
          op = OperationType.UPDATE;
          tx.update(ref, {
            dailyGoal: safeGoal,
            updatedAt: serverTimestamp(),
          });
        }
      });
      confirmedProfileUids.add(uid);
    } catch (error) {
      handleFirestoreError(error, op, path);
    }
  });
}

export function hasAnyProgress(state: UserProgressState): boolean {
  return (
    Object.keys(state.attempts).length > 0 ||
    state.bookmarks.length > 0 ||
    Object.keys(state.mistakes).length > 0 ||
    Object.keys(state.notes).length > 0 ||
    state.sessions.length > 0 ||
    Object.keys(state.dailyActivity).length > 0 ||
    typeof state.dailyGoal === 'number'
  );
}

/**
 * Merges local browser progress into Firestore without losing existing cloud records.
 */
export async function mergeProgressToCloud(
  user: User,
  localState: UserProgressState
): Promise<void> {
  if (!hasAnyProgress(localState)) return;
  await ensureProfileReady(user);
  const uid = user.uid;

  const taskFactories: (() => Promise<void>)[] = [];

  for (const attempt of Object.values(localState.attempts)) {
    taskFactories.push(() => upsertAttemptInCloud(uid, attempt));
  }

  for (const qId of localState.bookmarks) {
    taskFactories.push(() => syncBookmarkInCloud(uid, qId, true));
  }

  for (const mistake of Object.values(localState.mistakes)) {
    taskFactories.push(() => upsertMistakeInCloud(uid, mistake));
  }

  for (const [qId, note] of Object.entries(localState.notes)) {
    if (note.trim().length > 0) {
      taskFactories.push(() => upsertNoteInCloud(uid, qId, note, false));
    }
  }

  for (const session of localState.sessions) {
    taskFactories.push(() => saveSessionInCloud(uid, session));
  }

  for (const day of Object.values(localState.dailyActivity)) {
    taskFactories.push(() => upsertDailyActivityInCloud(uid, day));
  }

  if (localState.lastVisitedChapterId) {
    const chId = localState.lastVisitedChapterId;
    const qId = localState.lastVisitedQuestionId ?? '';
    taskFactories.push(() => updateUserCheckpoint(user, chId, qId));
  }

  if (typeof localState.dailyGoal === 'number') {
    const goalVal = localState.dailyGoal;
    taskFactories.push(() => updateDailyGoalInCloud(user, goalVal));
  }

  // Execute in small parallel chunks (also throttled by runWithConcurrency)
  const CHUNK_SIZE = 8;
  for (let i = 0; i < taskFactories.length; i += CHUNK_SIZE) {
    await Promise.all(taskFactories.slice(i, i + CHUNK_SIZE).map((fn) => fn()));
  }
}

/**
 * Clears all study subcollections for a signed-in user in batched writes.
 */
export async function resetCloudProgress(user: User): Promise<void> {
  clearPendingCloudBuffers(user.uid);
  await ensureProfileReady(user);
  const uid = user.uid;
  const subcollections = [
    'attempts',
    'bookmarks',
    'mistakes',
    'notes',
    'sessions',
    'dailyActivity',
  ] as const;

  for (const sub of subcollections) {
    const colPath = `users/${uid}/${sub}`;
    try {
      const q = query(collection(db, 'users', uid, sub), where('uid', '==', uid));
      const snap = await getDocs(q);
      const docs = snap.docs;
      for (let i = 0; i < docs.length; i += 400) {
        const batch = writeBatch(db);
        for (const d of docs.slice(i, i + 400)) {
          batch.delete(d.ref);
        }
        await batch.commit();
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, colPath);
    }
  }

  await updateUserCheckpoint(user, '', '');
}

/**
 * Subscribes in real time to all user progress subcollections so changes sync across devices instantaneously.
 */
export function subscribeToUserProgress(
  uid: string,
  onProgress: (state: UserProgressState) => void,
  onError: (err: Error) => void
): () => void {
  const state: UserProgressState = {
    attempts: {},
    bookmarks: [],
    mistakes: {},
    notes: {},
    sessions: [],
    dailyActivity: {},
  };

  let readyMask = 0;
  const FULL_MASK = 0b1111111; // 7 listeners

  const emitIfReady = (bit: number) => {
    readyMask |= bit;
    if (readyMask === FULL_MASK) {
      onProgress({
        attempts: { ...state.attempts },
        bookmarks: [...state.bookmarks],
        mistakes: { ...state.mistakes },
        notes: { ...state.notes },
        sessions: [...state.sessions].sort((a, b) =>
          a.timestamp.localeCompare(b.timestamp)
        ),
        dailyActivity: { ...state.dailyActivity },
        lastVisitedChapterId: state.lastVisitedChapterId,
        lastVisitedQuestionId: state.lastVisitedQuestionId,
        dailyGoal: state.dailyGoal,
      });
    }
  };

  const handleListenerError = (path: string, op: OperationType) => (err: unknown) => {
    try {
      handleFirestoreError(err, op, path);
    } catch (wrapped) {
      onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
    }
  };

  const unsubscribers: Unsubscribe[] = [];

  // 1. User Profile checkpoint & dailyGoal
  unsubscribers.push(
    onSnapshot(
      doc(db, 'users', uid),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          state.lastVisitedChapterId = data.lastVisitedChapterId || undefined;
          state.lastVisitedQuestionId = data.lastVisitedQuestionId || undefined;
          state.dailyGoal =
            typeof data.dailyGoal === 'number' && Number.isFinite(data.dailyGoal)
              ? clampInt(data.dailyGoal, 5, 500)
              : undefined;
        }
        emitIfReady(1 << 0);
      },
      handleListenerError(`users/${uid}`, OperationType.GET)
    )
  );

  // 2. Attempts
  unsubscribers.push(
    onSnapshot(
      query(collection(db, 'users', uid, 'attempts'), where('uid', '==', uid)),
      (snap) => {
        const next: Record<string, QuestionAttempt> = {};
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          next[docSnap.id] = {
            questionId: d.questionId,
            chapterId: d.chapterId,
            section: d.section,
            selectedIndex: d.selectedIndex,
            isCorrect: d.isCorrect,
            attemptsCount: d.attemptsCount,
            wrongCount: d.wrongCount,
            lastAttemptedAt: d.lastAttemptedAt,
          };
        });
        state.attempts = next;
        emitIfReady(1 << 1);
      },
      handleListenerError(`users/${uid}/attempts`, OperationType.LIST)
    )
  );

  // 3. Bookmarks
  unsubscribers.push(
    onSnapshot(
      query(collection(db, 'users', uid, 'bookmarks'), where('uid', '==', uid)),
      (snap) => {
        const list: { id: string; createdMs: number }[] = [];
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          const createdMs =
            typeof d.createdAt?.toMillis === 'function' ? d.createdAt.toMillis() : 0;
          list.push({ id: d.questionId || docSnap.id, createdMs });
        });
        list.sort((a, b) => b.createdMs - a.createdMs);
        state.bookmarks = list.map((item) => item.id);
        emitIfReady(1 << 2);
      },
      handleListenerError(`users/${uid}/bookmarks`, OperationType.LIST)
    )
  );

  // 4. Mistakes
  unsubscribers.push(
    onSnapshot(
      query(collection(db, 'users', uid, 'mistakes'), where('uid', '==', uid)),
      (snap) => {
        const next: Record<string, MistakeEntry> = {};
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          next[docSnap.id] = {
            questionId: d.questionId,
            chapterId: d.chapterId,
            addedAt: d.addedAt,
            lastReviewedAt: d.lastReviewedAt,
            status: d.status,
            note: d.note ?? '',
            source: d.source,
            wrongStreak: d.wrongStreak ?? 0,
            correctStreak: d.correctStreak ?? 0,
          };
        });
        state.mistakes = next;
        emitIfReady(1 << 3);
      },
      handleListenerError(`users/${uid}/mistakes`, OperationType.LIST)
    )
  );

  // 5. Notes
  unsubscribers.push(
    onSnapshot(
      query(collection(db, 'users', uid, 'notes'), where('uid', '==', uid)),
      (snap) => {
        const next: Record<string, string> = {};
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          next[docSnap.id] = d.note ?? '';
        });
        state.notes = next;
        emitIfReady(1 << 4);
      },
      handleListenerError(`users/${uid}/notes`, OperationType.LIST)
    )
  );

  // 6. Study Sessions
  unsubscribers.push(
    onSnapshot(
      query(collection(db, 'users', uid, 'sessions'), where('uid', '==', uid)),
      (snap) => {
        const list: StudySession[] = [];
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          list.push({
            id: d.id || docSnap.id,
            timestamp: d.timestamp,
            chapterId: d.chapterId,
            chapterLabel: d.chapterLabel,
            mode: d.mode,
            totalQuestions: d.totalQuestions,
            attempted: d.attempted,
            correct: d.correct,
            incorrect: d.incorrect,
            score: d.score,
            maxScore: d.maxScore,
            accuracy: d.accuracy,
            durationSec: d.durationSec,
          });
        });
        state.sessions = list;
        emitIfReady(1 << 5);
      },
      handleListenerError(`users/${uid}/sessions`, OperationType.LIST)
    )
  );

  // 7. Daily Activity
  unsubscribers.push(
    onSnapshot(
      query(collection(db, 'users', uid, 'dailyActivity'), where('uid', '==', uid)),
      (snap) => {
        const next: Record<string, DailyActivity> = {};
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          next[docSnap.id] = {
            date: d.date || docSnap.id,
            attempted: d.attempted,
            correct: d.correct,
            incorrect: d.incorrect,
            scoreDelta: d.scoreDelta,
          };
        });
        state.dailyActivity = next;
        emitIfReady(1 << 6);
      },
      handleListenerError(`users/${uid}/dailyActivity`, OperationType.LIST)
    )
  );

  return () => {
    for (const unsub of unsubscribers) {
      unsub();
    }
  };
}
