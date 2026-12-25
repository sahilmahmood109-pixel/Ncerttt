import { User } from 'firebase/auth';
import {
  Transaction,
  Unsubscribe,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  getDocsFromServer,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  OperationType,
  db,
  handleFirestoreError,
  isContentionError,
  isFirestoreWriteQuotaExhausted,
  isQuotaExceededError,
  isTransientNetworkError,
  markFirestoreWriteQuotaExhausted,
} from '../firebase';
import {
  ADMIN_EMAIL,
  AiMistakeChapterSection,
  AiMistakeNote,
  AiMistakeSubjectScope,
  AiUsageLogRecord,
  AiUsageStatus,
  AppAnnouncement,
  AuthProviderType,
  CustomQuestionRecord,
  DailyActivity,
  FlashcardStatus,
  MistakeEntry,
  MistakeStatus,
  QuestionAttempt,
  QuestionIssueType,
  QuestionOverride,
  QuestionReport,
  QuestionReportStatus,
  QuestionWhiteboard,
  SectionType,
  StudySession,
  UserProgressState,
  UserSignupRecord,
} from '../types/ncert';
import {
  PersistedChapterPdfMasks,
  sanitizeChapterPdfMasks,
} from '../data/biologyPdfChapters';
import { sanitizeWhiteboard } from './storage';
import {
  countWhiteboardStrokes,
  getWhiteboardPages,
  hasWhiteboardContent,
} from './whiteboardPages';

// Volumetric & format constraints synchronized verbatim with firebase-blueprint.json & firestore.rules
const MAX_DISPLAY_NAME = 120;
const MAX_PHOTO_URL = 500;
const MAX_CHAPTER_ID = 32;
const MAX_QUESTION_ID = 64;
const MAX_CARD_ID = 96;
const MAX_NOTE = 2000;
const MAX_CHAPTER_LABEL = 120;
const MAX_ISO = 40;
const ID_REGEX = /^[a-zA-Z0-9_-]+$/;
const DATE_REGEX = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;

// Tracks UIDs whose root /users/{uid} document has been confirmed on Firestore
const confirmedProfileUids = new Set<string>();
const inFlightProfilePromises = new Map<string, Promise<void>>();

// Tracks UIDs whose /userSignups/{uid} directory record has been confirmed on Firestore
const confirmedSignupUids = new Set<string>();
const inFlightSignupPromises = new Map<string, Promise<void>>();

// Tracks verified admin UIDs confirmed in /admins/{uid} (prevents repeated write transactions)
const confirmedAdminUids = new Set<string>();
const adminBootstrapDeniedUids = new Set<string>();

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
  if (isFirestoreWriteQuotaExhausted()) {
    return Promise.resolve(undefined as T);
  }
  const prev = docKeyQueues.get(key) ?? Promise.resolve();
  const nextPromise = prev.then(() => {
    if (isFirestoreWriteQuotaExhausted()) {
      return undefined as T;
    }
    return runWithConcurrency(fn);
  });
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
  if (isFirestoreWriteQuotaExhausted()) return;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      await runTransaction(db, fn);
      return;
    } catch (error) {
      if (isQuotaExceededError(error)) {
        markFirestoreWriteQuotaExhausted(true);
        clearPendingCloudBuffers();
        throw error;
      }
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
  if (isFirestoreWriteQuotaExhausted()) {
    return;
  }

  activeBufferFlushCount++;
  try {
    await ensureProfileReady(buf.user);
    await incrementDailyActivityInCloud(buf.user.uid, buf.dateKey, delta);
  } catch (err) {
    if (!isQuotaExceededError(err) && !isFirestoreWriteQuotaExhausted()) {
      const newer = pendingDailyDeltas.get(key);
      if (newer) {
        newer.attempted += delta.attempted;
        newer.correct += delta.correct;
        newer.incorrect += delta.incorrect;
        newer.scoreDelta += delta.scoreDelta;
      } else {
        const retryBuf: DailyDeltaBuffer = {
          user: buf.user,
          dateKey: buf.dateKey,
          attempted: delta.attempted,
          correct: delta.correct,
          incorrect: delta.incorrect,
          scoreDelta: delta.scoreDelta,
          timer: null,
          onError: buf.onError,
          onSuccess: buf.onSuccess,
        };
        pendingDailyDeltas.set(key, retryBuf);
      }
    }
    buf.onError?.(err);
    return;
  } finally {
    activeBufferFlushCount = Math.max(0, activeBufferFlushCount - 1);
  }
  if (!isFirestoreWriteQuotaExhausted()) {
    buf.onSuccess?.();
  }
}

async function flushCheckpointBufferKey(uid: string): Promise<void> {
  const buf = pendingCheckpoints.get(uid);
  if (!buf) return;
  if (buf.timer !== null) {
    window.clearTimeout(buf.timer);
  }
  pendingCheckpoints.delete(uid);

  if (isFirestoreWriteQuotaExhausted()) {
    return;
  }

  activeBufferFlushCount++;
  try {
    await ensureProfileReady(buf.user);
    await updateUserCheckpoint(buf.user, buf.chapterId, buf.questionId);
  } catch (err) {
    if (!isQuotaExceededError(err) && !isFirestoreWriteQuotaExhausted() && !pendingCheckpoints.has(uid)) {
      pendingCheckpoints.set(uid, {
        user: buf.user,
        chapterId: buf.chapterId,
        questionId: buf.questionId,
        timer: null,
        onError: buf.onError,
        onSuccess: buf.onSuccess,
      });
    }
    buf.onError?.(err);
    return;
  } finally {
    activeBufferFlushCount = Math.max(0, activeBufferFlushCount - 1);
  }
  if (!isFirestoreWriteQuotaExhausted()) {
    buf.onSuccess?.();
  }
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
  if (!isValidDateKey(dateKey) || isFirestoreWriteQuotaExhausted()) return;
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
    }, 300);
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
    }, 300);
    pendingDailyDeltas.set(key, buf);
  }
}

export function queueUserCheckpoint(
  user: User,
  chapterId: string,
  questionId: string,
  callbacks?: { onSuccess?: () => void; onError?: (err: unknown) => void }
): void {
  if (isFirestoreWriteQuotaExhausted()) return;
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
  }, 350);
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
    confirmedSignupUids.delete(uid);
    inFlightSignupPromises.delete(uid);
  } else {
    confirmedProfileUids.clear();
    inFlightProfilePromises.clear();
    confirmedSignupUids.clear();
    inFlightSignupPromises.clear();
  }
}

export async function waitForPendingSignupRegistrations(): Promise<void> {
  const pending = Array.from(inFlightSignupPromises.values());
  if (pending.length === 0) return;
  await Promise.allSettled(pending);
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
  if (
    section === 'liners' ||
    section === 'ar' ||
    section === 'mcq' ||
    section === 'pyq' ||
    section === 'module'
  ) {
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

export interface UserSyncOptions {
  providerHint?: AuthProviderType;
  displayNameOverride?: string;
}

function getProfileMeta(user: User, displayNameOverride?: string) {
  const candidateName = (
    displayNameOverride ||
    user.displayName ||
    user.email?.split('@')[0] ||
    'Student'
  ).trim();
  return {
    displayName: cleanStr(candidateName || 'Student', MAX_DISPLAY_NAME),
    photoURL: cleanStr(user.photoURL, MAX_PHOTO_URL),
  };
}

function detectAuthProvider(
  user: User,
  providerHint?: AuthProviderType
): AuthProviderType {
  if (providerHint === 'google' || providerHint === 'password') {
    return providerHint;
  }
  const providers = user.providerData || [];
  if (providers.some((p) => p?.providerId === 'google.com')) {
    return 'google';
  }
  if (providers.some((p) => p?.providerId === 'password')) {
    return 'password';
  }
  // In Know Your NCERT, non-Google email accounts are Email & Password sign-ins
  if (user.email && !user.isAnonymous) {
    return 'password';
  }
  return 'other';
}

function getCreationIso(user: User): string {
  try {
    if (user.metadata?.creationTime) {
      const parsed = new Date(user.metadata.creationTime);
      if (!Number.isNaN(parsed.getTime())) {
        return cleanStr(parsed.toISOString(), MAX_ISO);
      }
    }
  } catch {
    // ignore invalid date parsing
  }
  return cleanStr(new Date().toISOString(), MAX_ISO);
}

export async function syncUserSignupDirectoryRecord(
  user: User,
  options?: UserSyncOptions
): Promise<void> {
  const uid = user.uid;
  if (!isValidId(uid, 128)) return;
  const path = `userSignups/${uid}`;
  const ref = doc(db, 'userSignups', uid);
  const { displayName, photoURL } = getProfileMeta(
    user,
    options?.displayNameOverride
  );
  const safeDisplayName = displayName || 'Student';
  const email = cleanStr((user.email || '').trim(), 160);
  const authProvider = detectAuthProvider(user, options?.providerHint);
  const emailVerified = Boolean(user.emailVerified);
  const nowIso = cleanStr(new Date().toISOString(), MAX_ISO);
  const signedUpAt = getCreationIso(user) || nowIso;

  const createPayload = {
    uid,
    adminEmail: ADMIN_EMAIL,
    email,
    displayName: safeDisplayName,
    photoURL,
    authProvider,
    emailVerified,
    signedUpAt,
    lastSeenAt: nowIso,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const updatePayload = {
    email,
    displayName: safeDisplayName,
    photoURL,
    authProvider,
    emailVerified,
    lastSeenAt: nowIso,
    updatedAt: serverTimestamp(),
  };

  const task = enqueueByKey(path, async () => {
    let lastError: unknown = null;
    for (let attempt = 1; attempt <= 4; attempt++) {
      let op = OperationType.GET;
      try {
        // Ensure fresh Firebase Auth ID token is ready (especially right after Email/Password creation or sign-in)
        if (typeof user.getIdToken === 'function') {
          await user.getIdToken(attempt > 1).catch(() => undefined);
        }

        let docExists = false;
        let existingData: Record<string, unknown> | null = null;
        try {
          op = OperationType.GET;
          const snap = await getDoc(ref);
          docExists = snap.exists();
          existingData = docExists ? (snap.data() as Record<string, unknown>) : null;
        } catch (readErr) {
          if (isQuotaExceededError(readErr)) {
            throw readErr;
          }
          docExists = false;
        }

        if (!docExists) {
          try {
            op = OperationType.CREATE;
            await setDoc(ref, createPayload);
          } catch (createErr) {
            if (isQuotaExceededError(createErr)) throw createErr;
            // If the doc already exists on the server, allow create does not apply; retry as updateDoc
            op = OperationType.UPDATE;
            try {
              await updateDoc(ref, updatePayload);
            } catch {
              throw createErr;
            }
          }
        } else {
          // Skip no-op updateDoc when profile fields match and lastSeenAt was updated within 12 hours
          const prevLastSeenMs =
            typeof existingData?.lastSeenAt === 'string'
              ? Date.parse(existingData.lastSeenAt)
              : 0;
          const isRecentSeen = Number.isFinite(prevLastSeenMs) && Date.now() - prevLastSeenMs < 12 * 60 * 60 * 1000;
          const unchanged =
            existingData &&
            existingData.displayName === safeDisplayName &&
            existingData.email === email &&
            existingData.photoURL === photoURL &&
            existingData.emailVerified === emailVerified &&
            isRecentSeen;

          if (!unchanged) {
            try {
              op = OperationType.UPDATE;
              await updateDoc(ref, updatePayload);
            } catch (updateErr) {
              if (isQuotaExceededError(updateErr)) throw updateErr;
              const code = String((updateErr as { code?: string })?.code ?? '').toLowerCase();
              const msg = (
                updateErr instanceof Error ? updateErr.message : String(updateErr)
              ).toLowerCase();
              if (
                code === 'not-found' ||
                msg.includes('no document to update') ||
                msg.includes('not-found')
              ) {
                op = OperationType.CREATE;
                await setDoc(ref, createPayload);
              } else {
                throw updateErr;
              }
            }
          }
        }

        confirmedSignupUids.add(uid);
        return;
      } catch (error) {
        lastError = error;
        if (isQuotaExceededError(error)) {
          // Trip circuit breaker & stop Firestore SDK write-stream backoff loops until midnight Pacific
          markFirestoreWriteQuotaExhausted(true);
          clearPendingCloudBuffers();
          return;
        }
        if (attempt < 4) {
          await new Promise((r) => window.setTimeout(r, 300 * attempt));
          continue;
        }
        handleFirestoreError(error, op, path);
      }
    }
    if (lastError) {
      throw lastError;
    }
  });

  inFlightSignupPromises.set(uid, task);
  try {
    await task;
  } finally {
    if (inFlightSignupPromises.get(uid) === task) {
      inFlightSignupPromises.delete(uid);
    }
  }
}

export async function ensureUserSignupRegistered(
  user: User,
  options?: UserSyncOptions
): Promise<void> {
  const uid = user.uid;
  if (!isValidId(uid, 128)) return;
  if (
    confirmedSignupUids.has(uid) &&
    !options?.providerHint &&
    !options?.displayNameOverride
  ) {
    return;
  }
  const existingPromise = inFlightSignupPromises.get(uid);
  if (
    existingPromise &&
    !options?.providerHint &&
    !options?.displayNameOverride
  ) {
    await existingPromise;
    return;
  }
  await syncUserSignupDirectoryRecord(user, options);
}

export async function ensureUserProfile(
  user: User,
  options?: UserSyncOptions
): Promise<void> {
  const uid = user.uid;
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  const { displayName, photoURL } = getProfileMeta(
    user,
    options?.displayNameOverride
  );

  const createProfilePayload = {
    uid,
    displayName,
    photoURL,
    lastVisitedChapterId: '',
    lastVisitedQuestionId: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const updateProfilePayload = {
    displayName,
    photoURL,
    updatedAt: serverTimestamp(),
  };

  await enqueueByKey(path, async () => {
    let op = OperationType.GET;
    try {
      if (typeof user.getIdToken === 'function') {
        await user.getIdToken(false).catch(() => undefined);
      }
      let docExists = false;
      let existingProfile: Record<string, unknown> | null = null;
      try {
        op = OperationType.GET;
        const snap = await getDoc(ref);
        docExists = snap.exists();
        existingProfile = docExists ? (snap.data() as Record<string, unknown>) : null;
      } catch (readErr) {
        if (isQuotaExceededError(readErr)) {
          throw readErr;
        }
        docExists = false;
      }

      if (!docExists) {
        try {
          op = OperationType.CREATE;
          await setDoc(ref, createProfilePayload);
        } catch (createErr) {
          if (isQuotaExceededError(createErr)) throw createErr;
          op = OperationType.UPDATE;
          try {
            await updateDoc(ref, updateProfilePayload);
          } catch {
            throw createErr;
          }
        }
      } else {
        // Skip no-op profile updateDoc when displayName & photoURL are already identical (saves daily write units!)
        const profileUnchanged =
          existingProfile &&
          existingProfile.displayName === displayName &&
          existingProfile.photoURL === photoURL;

        if (!profileUnchanged) {
          try {
            op = OperationType.UPDATE;
            await updateDoc(ref, updateProfilePayload);
          } catch (updateErr) {
            if (isQuotaExceededError(updateErr)) throw updateErr;
            const code = String((updateErr as { code?: string })?.code ?? '').toLowerCase();
            const msg = (
              updateErr instanceof Error ? updateErr.message : String(updateErr)
            ).toLowerCase();
            if (
              code === 'not-found' ||
              msg.includes('no document to update') ||
              msg.includes('not-found')
            ) {
              op = OperationType.CREATE;
              await setDoc(ref, createProfilePayload);
            } else {
              throw updateErr;
            }
          }
        }
      }
      confirmedProfileUids.add(uid);
    } catch (error) {
      if (isQuotaExceededError(error)) {
        markFirestoreWriteQuotaExhausted(true);
        clearPendingCloudBuffers();
        return;
      }
      handleFirestoreError(error, op, path);
    }
  });

  // Also register/refresh basic sign-up entry in /userSignups/{uid} for the Admin User Directory
  await syncUserSignupDirectoryRecord(user, options).catch((err) => {
    if (!isQuotaExceededError(err)) {
      console.error('Could not sync /userSignups record:', err);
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
    if (!confirmedSignupUids.has(uid)) {
      void ensureUserSignupRegistered(user).catch((err) => {
        console.error('Retry /userSignups sync failed:', err);
      });
    }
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
          const cloudAttempted = Number(d.attempted) || 0;
          const cloudScore = Number(d.scoreDelta) || 0;
          const mergedScore =
            cloudAttempted === 0
              ? day.scoreDelta
              : day.attempted > cloudAttempted
                ? day.scoreDelta
                : cloudScore;
          op = OperationType.UPDATE;
          tx.update(ref, {
            attempted: clampInt(
              Math.max(cloudAttempted, day.attempted),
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
            scoreDelta: clampInt(mergedScore, -10000, 40000),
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

const MAX_WHITEBOARD_JSON_CHARS = 800000;

export async function upsertWhiteboardInCloud(
  uid: string,
  questionId: string,
  whiteboard: QuestionWhiteboard | null
): Promise<void> {
  if (!isValidId(questionId, MAX_QUESTION_ID)) return;
  const path = `users/${uid}/whiteboards/${questionId}`;
  const ref = doc(db, 'users', uid, 'whiteboards', questionId);

  const cleaned = whiteboard ? sanitizeWhiteboard(whiteboard) : null;
  if (!cleaned || !hasWhiteboardContent(cleaned)) {
    return enqueueByKey(path, async () => {
      try {
        await deleteDoc(ref);
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    });
  }

  // Deep-copy pages so any cloud-size compaction never mutates local state
  const pagesToSync = getWhiteboardPages(cleaned, cleaned.bg).map((p) => ({
    id: p.id,
    bg: p.bg,
    strokes: [...p.strokes],
  }));
  const activePageIndex = Math.max(
    0,
    Math.min(pagesToSync.length - 1, cleaned.activePageIndex ?? 0)
  );

  const serializePayload = () =>
    JSON.stringify({
      bg: pagesToSync[0]?.bg ?? cleaned.bg,
      pages: pagesToSync,
      activePageIndex,
      updatedAt: cleaned.updatedAt,
    });

  // Only trim oldest strokes on the cloud copy if a massive multi-page board exceeds Firestore's 800KB JSON budget
  let dataJson = serializePayload();
  while (dataJson.length > MAX_WHITEBOARD_JSON_CHARS) {
    const pageWithStrokes = pagesToSync.find((p) => p.strokes.length > 0);
    if (!pageWithStrokes) break;
    const dropCount = Math.max(1, Math.floor(pageWithStrokes.strokes.length * 0.2));
    pageWithStrokes.strokes.splice(0, dropCount);
    dataJson = serializePayload();
  }
  if (dataJson.length > MAX_WHITEBOARD_JSON_CHARS) {
    return;
  }

  const totalStrokes = pagesToSync.reduce((acc, p) => acc + p.strokes.length, 0);
  const strokeCount = clampInt(totalStrokes || countWhiteboardStrokes(cleaned), 0, 50000);
  const updatedAtIso = cleanStr(cleaned.updatedAt || new Date().toISOString(), MAX_ISO);

  return enqueueByKey(path, async () => {
    let op = OperationType.GET;
    try {
      await runTransactionWithRetry(async (tx) => {
        op = OperationType.GET;
        const snap = await tx.get(ref);
        if (snap.exists()) {
          op = OperationType.UPDATE;
          tx.update(ref, {
            dataJson,
            strokeCount,
            updatedAtIso,
            updatedAt: serverTimestamp(),
          });
        } else {
          op = OperationType.CREATE;
          tx.set(ref, {
            uid,
            questionId,
            dataJson,
            strokeCount,
            updatedAtIso,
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

const MAX_PDF_MASKS_JSON_CHARS = 150000;

export async function loadUserPdfMasksFromCloud(
  uid: string,
  chapterId: string
): Promise<PersistedChapterPdfMasks | null> {
  if (!isValidId(chapterId, 64)) return null;
  const path = `users/${uid}/pdfMasks/${chapterId}`;
  const ref = doc(db, 'users', uid, 'pdfMasks', chapterId);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    const raw = snap.data();
    if (!raw || typeof raw.dataJson !== 'string') return null;
    const parsed = JSON.parse(raw.dataJson);
    return sanitizeChapterPdfMasks(chapterId, parsed);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return null;
  }
}

export async function upsertUserPdfMasksInCloud(
  uid: string,
  chapterId: string,
  data: PersistedChapterPdfMasks
): Promise<void> {
  if (!isValidId(chapterId, 64)) return;
  const path = `users/${uid}/pdfMasks/${chapterId}`;
  const ref = doc(db, 'users', uid, 'pdfMasks', chapterId);

  const cleaned = sanitizeChapterPdfMasks(chapterId, data);
  const totalCount =
    cleaned.userMasks.length +
    cleaned.aiMasks.length +
    cleaned.dismissedSeedIds.length +
    cleaned.masteredIds.length;

  if (totalCount === 0 && (!cleaned.aiReplacedPages || cleaned.aiReplacedPages.length === 0)) {
    return enqueueByKey(path, async () => {
      try {
        await deleteDoc(ref);
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    });
  }

  let dataJson = JSON.stringify(cleaned);
  if (dataJson.length > MAX_PDF_MASKS_JSON_CHARS) {
    const trimmed = {
      ...cleaned,
      aiMasks: cleaned.aiMasks.slice(-200),
      userMasks: cleaned.userMasks.slice(-200),
    };
    dataJson = JSON.stringify(trimmed);
  }
  if (dataJson.length > MAX_PDF_MASKS_JSON_CHARS) return;

  const maskCount = clampInt(
    cleaned.userMasks.length + cleaned.aiMasks.length,
    0,
    2000
  );
  const updatedAtIso = cleanStr(cleaned.updatedAt || new Date().toISOString(), MAX_ISO);

  return enqueueByKey(path, async () => {
    let op = OperationType.GET;
    try {
      await runTransactionWithRetry(async (tx) => {
        op = OperationType.GET;
        const snap = await tx.get(ref);
        if (snap.exists()) {
          op = OperationType.UPDATE;
          tx.update(ref, {
            dataJson,
            maskCount,
            updatedAtIso,
            updatedAt: serverTimestamp(),
          });
        } else {
          op = OperationType.CREATE;
          tx.set(ref, {
            uid,
            chapterId,
            dataJson,
            maskCount,
            updatedAtIso,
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

export async function upsertFlashcardStatusInCloud(
  uid: string,
  cardId: string,
  status: FlashcardStatus
): Promise<void> {
  const safeCardId = cleanStr(cardId.replace(/[^a-zA-Z0-9_-]/g, '-'), MAX_CARD_ID);
  if (!isValidId(safeCardId, MAX_CARD_ID)) return;
  const safeStatus: FlashcardStatus = status === 'mastered' ? 'mastered' : 'review';
  const path = `users/${uid}/flashcards/${safeCardId}`;
  const ref = doc(db, 'users', uid, 'flashcards', safeCardId);

  return enqueueByKey(path, async () => {
    let op = OperationType.GET;
    try {
      await runTransactionWithRetry(async (tx) => {
        op = OperationType.GET;
        const snap = await tx.get(ref);
        if (snap.exists()) {
          op = OperationType.UPDATE;
          tx.update(ref, {
            status: safeStatus,
            updatedAt: serverTimestamp(),
          });
        } else {
          op = OperationType.CREATE;
          tx.set(ref, {
            uid,
            cardId: safeCardId,
            status: safeStatus,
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

export async function updateBlitzStatsInCloud(
  user: User,
  stats: {
    blitzHighScore: number;
    blitzBestStreak: number;
    blitzGamesPlayed: number;
  },
  mode: 'merge' | 'set' = 'merge'
): Promise<void> {
  const uid = user.uid;
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  const { displayName, photoURL } = getProfileMeta(user);
  const safeHigh = clampInt(stats.blitzHighScore, -5000, 50000);
  const safeStreak = clampInt(stats.blitzBestStreak, 0, 10000);
  const safeGames = clampInt(stats.blitzGamesPlayed, 0, 100000);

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
            blitzHighScore: safeHigh,
            blitzBestStreak: safeStreak,
            blitzGamesPlayed: safeGames,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else {
          const d = snap.data();
          op = OperationType.UPDATE;
          const nextHigh =
            mode === 'set'
              ? safeHigh
              : clampInt(
                  Math.max(
                    typeof d.blitzHighScore === 'number' ? d.blitzHighScore : -5000,
                    safeHigh
                  ),
                  -5000,
                  50000
                );
          const nextStreak =
            mode === 'set'
              ? safeStreak
              : clampInt(
                  Math.max(
                    typeof d.blitzBestStreak === 'number' ? d.blitzBestStreak : 0,
                    safeStreak
                  ),
                  0,
                  10000
                );
          const nextGames =
            mode === 'set'
              ? safeGames
              : clampInt(
                  Math.max(
                    typeof d.blitzGamesPlayed === 'number' ? d.blitzGamesPlayed : 0,
                    safeGames
                  ),
                  0,
                  100000
                );
          tx.update(ref, {
            blitzHighScore: nextHigh,
            blitzBestStreak: nextStreak,
            blitzGamesPlayed: nextGames,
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

function sanitizeAiSubjectScope(scope: unknown): AiMistakeSubjectScope {
  if (
    scope === 'zoology' ||
    scope === 'botany' ||
    scope === 'chemistry' ||
    scope === 'physics'
  ) {
    return scope;
  }
  return 'all';
}

function sanitizeAiChapterSections(raw: unknown): AiMistakeChapterSection[] {
  if (!Array.isArray(raw)) return [];
  const sections: AiMistakeChapterSection[] = [];
  for (const item of raw.slice(0, 40)) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const rawSubj = String(obj.subject ?? '');
    const subject: 'Zoology' | 'Botany' | 'Chemistry' | 'Physics' =
      rawSubj === 'Botany' ||
      rawSubj === 'Chemistry' ||
      rawSubj === 'Physics' ||
      rawSubj === 'Zoology'
        ? rawSubj
        : 'Zoology';
    const chapter = cleanStr(String(obj.chapter ?? ''), 150).trim();
    if (!chapter) continue;

    const rawFacts = Array.isArray(obj.correctedFacts) ? obj.correctedFacts : [];
    const correctedFacts = rawFacts
      .slice(0, 30)
      .filter((f): f is Record<string, unknown> => Boolean(f && typeof f === 'object'))
      .map((f) => {
        const concept = cleanStr(String(f.concept ?? ''), 90).trim();
        return {
          ...(concept ? { concept } : {}),
          statement: cleanStr(String(f.statement ?? ''), 600).trim(),
          ncertRef: cleanStr(String(f.ncertRef ?? ''), 140).trim(),
        };
      })
      .filter((f) => f.statement.length > 0);

    const rawExtras = Array.isArray(obj.extraNcertPoints) ? obj.extraNcertPoints : [];
    const extraNcertPoints = rawExtras
      .slice(0, 10)
      .map((p) => cleanStr(String(p ?? ''), 450).trim())
      .filter((p) => p.length > 0);

    const trapAlert = cleanStr(String(obj.trapAlert ?? ''), 360).trim();

    sections.push({
      subject,
      chapter,
      correctedFacts,
      extraNcertPoints,
      trapAlert,
    });
  }
  return sections;
}

export async function saveAiMistakeNoteInCloud(
  uid: string,
  note: AiMistakeNote
): Promise<void> {
  const safeId = cleanStr(note.id.replace(/[^a-zA-Z0-9_-]/g, '-'), 64);
  if (!isValidId(safeId, 64)) return;

  const safeChapters = (note.chaptersCovered.length > 0 ? note.chaptersCovered : ['NCERT Revision'])
    .slice(0, 60)
    .map((c) => cleanStr(c, 160).trim())
    .filter((c) => c.length > 0);
  if (safeChapters.length === 0) safeChapters.push('NCERT Revision');

  const safeSections = sanitizeAiChapterSections(note.chapterSections);
  if (safeSections.length === 0) return;

  const coveredEntries = Object.entries(note.coveredMistakeVersions ?? {})
    .filter(([k, v]) => isValidId(k, MAX_QUESTION_ID) && typeof v === 'string' && v.length > 0)
    .slice(0, 200);
  const safeCovered: Record<string, string> = {};
  for (const [k, v] of coveredEntries) {
    safeCovered[k] = cleanStr(v, 80);
  }
  if (Object.keys(safeCovered).length === 0) {
    safeCovered[safeId] = 'w:1';
  }

  const nowIso = cleanStr(new Date().toISOString(), MAX_ISO);
  const path = `users/${uid}/aiMistakeNotes/${safeId}`;
  const ref = doc(db, 'users', uid, 'aiMistakeNotes', safeId);

  return enqueueByKey(path, async () => {
    let op = OperationType.GET;
    try {
      await runTransactionWithRetry(async (tx) => {
        op = OperationType.GET;
        const snap = await tx.get(ref);
        if (snap.exists()) {
          op = OperationType.UPDATE;
          tx.update(ref, {
            viewedAtIso: cleanStr(note.viewedAtIso, MAX_ISO),
            downloadedAtIso: cleanStr(note.downloadedAtIso, MAX_ISO),
            updatedAt: serverTimestamp(),
          });
        } else {
          op = OperationType.CREATE;
          tx.set(ref, {
            uid,
            id: safeId,
            title: cleanStr(note.title || 'NCERT Mistake Revision Sheet', 200),
            subjectScope: sanitizeAiSubjectScope(note.subjectScope),
            mistakeCount: clampInt(note.mistakeCount || 1, 1, 500),
            chaptersCovered: safeChapters,
            executiveSummary: cleanStr(
              note.executiveSummary || 'Personalized NCERT revision note.',
              2000
            ),
            chapterSections: safeSections,
            coveredMistakeVersions: safeCovered,
            generatedAtIso: cleanStr(note.generatedAtIso || nowIso, MAX_ISO),
            viewedAtIso: cleanStr(note.viewedAtIso, MAX_ISO),
            downloadedAtIso: cleanStr(note.downloadedAtIso, MAX_ISO),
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

export async function updateAiMistakeNoteTimestampsInCloud(
  uid: string,
  noteId: string,
  patch: { viewedAtIso?: string; downloadedAtIso?: string }
): Promise<void> {
  const safeId = cleanStr(noteId.replace(/[^a-zA-Z0-9_-]/g, '-'), 64);
  if (!isValidId(safeId, 64)) return;
  const path = `users/${uid}/aiMistakeNotes/${safeId}`;
  const ref = doc(db, 'users', uid, 'aiMistakeNotes', safeId);

  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };
  if (typeof patch.viewedAtIso === 'string') {
    payload.viewedAtIso = cleanStr(patch.viewedAtIso, MAX_ISO);
  }
  if (typeof patch.downloadedAtIso === 'string') {
    payload.downloadedAtIso = cleanStr(patch.downloadedAtIso, MAX_ISO);
  }
  if (Object.keys(payload).length <= 1) return;

  return enqueueByKey(path, async () => {
    let op = OperationType.GET;
    try {
      await runTransactionWithRetry(async (tx) => {
        op = OperationType.GET;
        const snap = await tx.get(ref);
        if (snap.exists()) {
          op = OperationType.UPDATE;
          tx.update(ref, payload);
        }
      });
    } catch (error) {
      handleFirestoreError(error, op, path);
    }
  });
}

export async function deleteAiMistakeNoteInCloud(
  uid: string,
  noteId: string
): Promise<void> {
  const safeId = cleanStr(noteId.replace(/[^a-zA-Z0-9_-]/g, '-'), 64);
  if (!isValidId(safeId, 64)) return;
  const path = `users/${uid}/aiMistakeNotes/${safeId}`;
  return enqueueByKey(path, async () => {
    try {
      await deleteDoc(doc(db, 'users', uid, 'aiMistakeNotes', safeId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  });
}

export async function upsertAiAnalyzedMistakesInCloud(
  uid: string,
  entries: Record<string, string>,
  noteId: string,
  analyzedAtIso: string
): Promise<void> {
  const safeNoteId = cleanStr(noteId.replace(/[^a-zA-Z0-9_-]/g, '-'), 64);
  if (!isValidId(safeNoteId, 64)) return;
  const safeIso = cleanStr(analyzedAtIso || new Date().toISOString(), MAX_ISO);

  const validItems = Object.entries(entries).filter(
    ([qId, fp]) => isValidId(qId, MAX_QUESTION_ID) && typeof fp === 'string' && fp.length > 0
  );
  if (validItems.length === 0) return;

  const CHUNK_SIZE = 8;
  for (let i = 0; i < validItems.length; i += CHUNK_SIZE) {
    await Promise.all(
      validItems.slice(i, i + CHUNK_SIZE).map(([questionId, fingerprint]) => {
        const path = `users/${uid}/aiAnalyzedMistakes/${questionId}`;
        const ref = doc(db, 'users', uid, 'aiAnalyzedMistakes', questionId);
        const safeFp = cleanStr(fingerprint, 80);

        return enqueueByKey(path, async () => {
          let op = OperationType.GET;
          try {
            await runTransactionWithRetry(async (tx) => {
              op = OperationType.GET;
              const snap = await tx.get(ref);
              if (snap.exists()) {
                op = OperationType.UPDATE;
                tx.update(ref, {
                  fingerprint: safeFp,
                  noteId: safeNoteId,
                  analyzedAtIso: safeIso,
                  updatedAt: serverTimestamp(),
                });
              } else {
                op = OperationType.CREATE;
                tx.set(ref, {
                  uid,
                  questionId,
                  fingerprint: safeFp,
                  noteId: safeNoteId,
                  analyzedAtIso: safeIso,
                  createdAt: serverTimestamp(),
                  updatedAt: serverTimestamp(),
                });
              }
            });
          } catch (error) {
            handleFirestoreError(error, op, path);
          }
        });
      })
    );
  }
}

export function hasAnyProgress(state: UserProgressState): boolean {
  return (
    Object.keys(state.attempts).length > 0 ||
    state.bookmarks.length > 0 ||
    Object.keys(state.mistakes).length > 0 ||
    Object.keys(state.notes).length > 0 ||
    Object.keys(state.whiteboards ?? {}).length > 0 ||
    state.sessions.length > 0 ||
    Object.keys(state.dailyActivity).length > 0 ||
    Object.keys(state.flashcardStatuses ?? {}).length > 0 ||
    (state.aiMistakeNotes?.length ?? 0) > 0 ||
    Object.keys(state.aiAnalyzedMistakes ?? {}).length > 0 ||
    (state.blitzGamesPlayed ?? 0) > 0 ||
    (state.blitzHighScore ?? 0) > 0 ||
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

  for (const [qId, wb] of Object.entries(localState.whiteboards ?? {})) {
    if (hasWhiteboardContent(wb)) {
      taskFactories.push(() => upsertWhiteboardInCloud(uid, qId, wb));
    }
  }

  for (const session of localState.sessions) {
    taskFactories.push(() => saveSessionInCloud(uid, session));
  }

  for (const day of Object.values(localState.dailyActivity)) {
    taskFactories.push(() => upsertDailyActivityInCloud(uid, day));
  }

  for (const [cardId, status] of Object.entries(localState.flashcardStatuses ?? {})) {
    taskFactories.push(() => upsertFlashcardStatusInCloud(uid, cardId, status));
  }

  for (const aiNote of localState.aiMistakeNotes ?? []) {
    taskFactories.push(() => saveAiMistakeNoteInCloud(uid, aiNote));
  }

  if (Object.keys(localState.aiAnalyzedMistakes ?? {}).length > 0) {
    const analyzedEntries = { ...(localState.aiAnalyzedMistakes ?? {}) };
    const latestNoteId = localState.aiMistakeNotes?.[0]?.id ?? `sync-${Date.now()}`;
    const nowIso = new Date().toISOString();
    taskFactories.push(() =>
      upsertAiAnalyzedMistakesInCloud(uid, analyzedEntries, latestNoteId, nowIso)
    );
  }

  if (
    (localState.blitzGamesPlayed ?? 0) > 0 ||
    (localState.blitzHighScore ?? 0) > 0 ||
    (localState.blitzBestStreak ?? 0) > 0
  ) {
    const blitzPayload = {
      blitzHighScore: localState.blitzHighScore ?? 0,
      blitzBestStreak: localState.blitzBestStreak ?? 0,
      blitzGamesPlayed: localState.blitzGamesPlayed ?? 0,
    };
    taskFactories.push(() => updateBlitzStatsInCloud(user, blitzPayload, 'merge'));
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
    'whiteboards',
    'sessions',
    'dailyActivity',
    'flashcards',
    'aiMistakeNotes',
    'aiAnalyzedMistakes',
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
  await updateBlitzStatsInCloud(
    user,
    { blitzHighScore: 0, blitzBestStreak: 0, blitzGamesPlayed: 0 },
    'set'
  );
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

  let readyMask = 0;
  const FULL_MASK = 0b11111111111; // 11 listeners
  let hasEmittedInitial = false;
  let emitTimer: number | null = null;
  let disposed = false;

  const flushProgressSnapshot = () => {
    if (disposed) return;
    if (emitTimer !== null) {
      window.clearTimeout(emitTimer);
      emitTimer = null;
    }
    hasEmittedInitial = true;
    onProgress({
      attempts: { ...state.attempts },
      bookmarks: [...state.bookmarks],
      mistakes: { ...state.mistakes },
      notes: { ...state.notes },
      whiteboards: { ...(state.whiteboards ?? {}) },
      sessions: [...state.sessions].sort((a, b) =>
        a.timestamp.localeCompare(b.timestamp)
      ),
      dailyActivity: { ...state.dailyActivity },
      flashcardStatuses: { ...(state.flashcardStatuses ?? {}) },
      aiMistakeNotes: [...(state.aiMistakeNotes ?? [])].sort((a, b) =>
        b.generatedAtIso.localeCompare(a.generatedAtIso)
      ),
      aiAnalyzedMistakes: { ...(state.aiAnalyzedMistakes ?? {}) },
      blitzHighScore: state.blitzHighScore ?? 0,
      blitzBestStreak: state.blitzBestStreak ?? 0,
      blitzGamesPlayed: state.blitzGamesPlayed ?? 0,
      lastVisitedChapterId: state.lastVisitedChapterId,
      lastVisitedQuestionId: state.lastVisitedQuestionId,
      dailyGoal: state.dailyGoal,
    });
  };

  const emitIfReady = (bit: number) => {
    readyMask |= bit;
    if (readyMask === FULL_MASK) {
      if (!hasEmittedInitial) {
        flushProgressSnapshot();
        return;
      }
      if (emitTimer === null) {
        emitTimer = window.setTimeout(flushProgressSnapshot, 32);
      }
      return;
    }
    // Progressive hydration: once profile doc arrives, coalesce remaining initial subcollections within 120ms
    if ((readyMask & 1) !== 0 && emitTimer === null) {
      emitTimer = window.setTimeout(flushProgressSnapshot, 120);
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

  // 1. User Profile checkpoint, dailyGoal & Blitz stats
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
          state.blitzHighScore =
            typeof data.blitzHighScore === 'number' && Number.isFinite(data.blitzHighScore)
              ? clampInt(data.blitzHighScore, -5000, 50000)
              : 0;
          state.blitzBestStreak =
            typeof data.blitzBestStreak === 'number' && Number.isFinite(data.blitzBestStreak)
              ? clampInt(data.blitzBestStreak, 0, 10000)
              : 0;
          state.blitzGamesPlayed =
            typeof data.blitzGamesPlayed === 'number' && Number.isFinite(data.blitzGamesPlayed)
              ? clampInt(data.blitzGamesPlayed, 0, 100000)
              : 0;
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

  // 8. Flashcards Mastery
  unsubscribers.push(
    onSnapshot(
      query(collection(db, 'users', uid, 'flashcards'), where('uid', '==', uid)),
      (snap) => {
        const next: Record<string, FlashcardStatus> = {};
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          if (d.status === 'mastered' || d.status === 'review') {
            next[d.cardId || docSnap.id] = d.status;
          }
        });
        state.flashcardStatuses = next;
        emitIfReady(1 << 7);
      },
      handleListenerError(`users/${uid}/flashcards`, OperationType.LIST)
    )
  );

  // 9. AI Mistake Notes Archive
  unsubscribers.push(
    onSnapshot(
      query(collection(db, 'users', uid, 'aiMistakeNotes'), where('uid', '==', uid)),
      (snap) => {
        const list: AiMistakeNote[] = [];
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          const covered: Record<string, string> = {};
          if (d.coveredMistakeVersions && typeof d.coveredMistakeVersions === 'object') {
            for (const [k, v] of Object.entries(
              d.coveredMistakeVersions as Record<string, unknown>
            )) {
              if (typeof v === 'string') covered[k] = v;
            }
          }
          list.push({
            id: typeof d.id === 'string' && d.id ? d.id : docSnap.id,
            title: typeof d.title === 'string' ? d.title : 'NCERT Mistake Revision Sheet',
            subjectScope: sanitizeAiSubjectScope(d.subjectScope),
            mistakeCount:
              typeof d.mistakeCount === 'number' && Number.isFinite(d.mistakeCount)
                ? d.mistakeCount
                : 1,
            chaptersCovered: Array.isArray(d.chaptersCovered)
              ? d.chaptersCovered.filter((c): c is string => typeof c === 'string')
              : [],
            executiveSummary:
              typeof d.executiveSummary === 'string' ? d.executiveSummary : '',
            chapterSections: sanitizeAiChapterSections(d.chapterSections),
            coveredMistakeVersions: covered,
            generatedAtIso:
              typeof d.generatedAtIso === 'string'
                ? d.generatedAtIso
                : new Date().toISOString(),
            viewedAtIso: typeof d.viewedAtIso === 'string' ? d.viewedAtIso : '',
            downloadedAtIso:
              typeof d.downloadedAtIso === 'string' ? d.downloadedAtIso : '',
          });
        });
        state.aiMistakeNotes = list;
        emitIfReady(1 << 8);
      },
      handleListenerError(`users/${uid}/aiMistakeNotes`, OperationType.LIST)
    )
  );

  // 10. AI Analyzed Mistake Fingerprints
  unsubscribers.push(
    onSnapshot(
      query(collection(db, 'users', uid, 'aiAnalyzedMistakes'), where('uid', '==', uid)),
      (snap) => {
        const next: Record<string, string> = {};
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          const qId = typeof d.questionId === 'string' && d.questionId ? d.questionId : docSnap.id;
          if (typeof d.fingerprint === 'string' && d.fingerprint.length > 0) {
            next[qId] = d.fingerprint;
          }
        });
        state.aiAnalyzedMistakes = next;
        emitIfReady(1 << 9);
      },
      handleListenerError(`users/${uid}/aiAnalyzedMistakes`, OperationType.LIST)
    )
  );

  // 11. Question Whiteboards
  unsubscribers.push(
    onSnapshot(
      query(collection(db, 'users', uid, 'whiteboards'), where('uid', '==', uid)),
      (snap) => {
        const next: Record<string, QuestionWhiteboard> = {};
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          if (typeof d.dataJson === 'string' && d.dataJson.length >= 2) {
            try {
              const parsed = JSON.parse(d.dataJson) as unknown;
              const clean = sanitizeWhiteboard(parsed);
              if (clean) {
                next[docSnap.id] = clean;
              }
            } catch {
              // Ignore malformed whiteboard JSON
            }
          }
        });
        state.whiteboards = next;
        emitIfReady(1 << 10);
      },
      handleListenerError(`users/${uid}/whiteboards`, OperationType.LIST)
    )
  );

  return () => {
    disposed = true;
    if (emitTimer !== null) {
      window.clearTimeout(emitTimer);
      emitTimer = null;
    }
    for (const unsub of unsubscribers) {
      unsub();
    }
  };
}

// ============================================================================
// QUESTION ERROR REPORTING & ADMIN INBOX (exclusively visible to admin)
// ============================================================================

const MAX_REPORT_ID = 64;
const MAX_CHAPTER_TITLE = 160;
const MAX_QUESTION_PROMPT = 2000;
const MAX_CURRENT_ANSWER = 500;
const MAX_SUGGESTION = 1500;
const MAX_REPORTER_EMAIL = 160;

export function isAdminUser(user: User | null | undefined): boolean {
  if (!user || !user.email) return false;
  return user.email.trim().toLowerCase() === ADMIN_EMAIL;
}

function sanitizeIssueType(val: unknown): QuestionIssueType {
  if (
    val === 'wrong-answer' ||
    val === 'typo-prompt' ||
    val === 'typo-options' ||
    val === 'wrong-explanation' ||
    val === 'other'
  ) {
    return val;
  }
  return 'other';
}

function sanitizeReportStatus(val: unknown): QuestionReportStatus {
  if (
    val === 'pending' ||
    val === 'reviewed' ||
    val === 'resolved' ||
    val === 'dismissed'
  ) {
    return val;
  }
  return 'pending';
}

export async function ensureAdminRecordInCloud(user: User): Promise<void> {
  if (!isAdminUser(user) || !user.emailVerified) return;
  const uid = user.uid;
  if (confirmedAdminUids.has(uid) || adminBootstrapDeniedUids.has(uid)) return;

  const path = `admins/${uid}`;
  const ref = doc(db, 'admins', uid);

  return enqueueByKey(path, async () => {
    if (confirmedAdminUids.has(uid) || adminBootstrapDeniedUids.has(uid)) return;
    let op = OperationType.GET;
    try {
      // Read-only check first (0 write units!) — never start a write transaction when admin doc already exists
      const snap = await getDoc(ref);
      if (snap.exists()) {
        confirmedAdminUids.add(uid);
        return;
      }
      // Force-refresh ID token so Firestore evaluates rules with the latest email_verified claim
      await user.getIdToken(true).catch(() => undefined);
      op = OperationType.CREATE;
      await setDoc(ref, {
        uid,
        email: ADMIN_EMAIL,
        createdAt: serverTimestamp(),
      });
      confirmedAdminUids.add(uid);
    } catch (error) {
      // Bootstrapped admin rules already authorize via verified JWT email; never crash startup on quota, offline, or undeployed rules
      if (isQuotaExceededError(error)) {
        markFirestoreWriteQuotaExhausted(true);
        return;
      }
      if (isTransientNetworkError(error)) {
        return;
      }
      const code = String((error as { code?: string })?.code ?? '').toLowerCase();
      const msg = (error instanceof Error ? error.message : String(error)).toLowerCase();
      if (code === 'permission-denied' || msg.includes('missing or insufficient permissions')) {
        adminBootstrapDeniedUids.add(uid);
        console.warn(
          `[Firestore Admin Bootstrap] ${op} on ${path} was denied by Firestore rules. Deploy the latest firestore.rules to your Firebase project so /admins/${uid} can be registered.`
        );
        return;
      }
      handleFirestoreError(error, op, path);
    }
  });
}

export interface SubmitQuestionReportInput {
  questionId: string;
  chapterId: string;
  chapterTitle: string;
  section: SectionType;
  questionNumber: number;
  questionPrompt: string;
  currentAnswerText: string;
  issueType: QuestionIssueType;
  suggestedOptionIndex: number;
  suggestion: string;
}

export async function submitQuestionReportInCloud(
  user: User,
  input: SubmitQuestionReportInput
): Promise<void> {
  await ensureProfileReady(user);

  const safeQuestionId = cleanStr(
    input.questionId.replace(/[^a-zA-Z0-9_-]/g, '-'),
    MAX_QUESTION_ID
  );
  const safeChapterId = cleanStr(
    input.chapterId.replace(/[^a-zA-Z0-9_-]/g, '-'),
    MAX_CHAPTER_ID
  );
  if (!isValidId(safeQuestionId, MAX_QUESTION_ID) || !isValidId(safeChapterId, MAX_CHAPTER_ID)) {
    throw new Error('Invalid question or chapter identifier.');
  }

  const rawSuggestion = input.suggestion.trim();
  if (rawSuggestion.length < 3) {
    throw new Error('Please write at least 3 characters describing the correction.');
  }

  const randSuffix = Math.random().toString(36).slice(2, 8);
  const reportId = cleanStr(
    `rep_${Date.now()}_${user.uid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 10)}_${randSuffix}`,
    MAX_REPORT_ID
  );
  const path = `questionReports/${reportId}`;
  const ref = doc(db, 'questionReports', reportId);

  const reporterName =
    cleanStr(
      user.displayName || user.email?.split('@')[0] || 'Student',
      MAX_DISPLAY_NAME
    ) || 'Student';
  const reporterEmail = cleanStr(user.email || '', MAX_REPORTER_EMAIL);
  const chapterTitle =
    cleanStr(input.chapterTitle.trim(), MAX_CHAPTER_TITLE) || 'NCERT Chapter';
  const questionPrompt =
    cleanStr(input.questionPrompt.trim(), MAX_QUESTION_PROMPT) || 'Question';
  const currentAnswerText = cleanStr(
    input.currentAnswerText.trim(),
    MAX_CURRENT_ANSWER
  );

  await enqueueByKey(path, async () => {
    try {
      await setDoc(ref, {
        id: reportId,
        adminEmail: ADMIN_EMAIL,
        questionId: safeQuestionId,
        chapterId: safeChapterId,
        chapterTitle,
        section: sanitizeSection(input.section),
        questionNumber: clampInt(input.questionNumber, 0, 10000),
        questionPrompt,
        currentAnswerText,
        issueType: sanitizeIssueType(input.issueType),
        suggestedOptionIndex: clampInt(input.suggestedOptionIndex, -1, 3),
        suggestion: cleanStr(rawSuggestion, MAX_SUGGESTION),
        reporterUid: user.uid,
        reporterName,
        reporterEmail,
        status: 'pending',
        adminNote: '',
        reportedAt: cleanStr(new Date().toISOString(), MAX_ISO),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  });
}

export function subscribeToAdminQuestionReports(
  user: User,
  onReports: (reports: QuestionReport[]) => void,
  onError: (err: Error) => void
): () => void {
  if (!isAdminUser(user) || !user.emailVerified) {
    onReports([]);
    return () => undefined;
  }

  const colPath = 'questionReports';
  const q = query(
    collection(db, 'questionReports'),
    where('adminEmail', '==', ADMIN_EMAIL)
  );

  return onSnapshot(
    q,
    (snap) => {
      const list: QuestionReport[] = [];
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        list.push({
          id: String(d.id || docSnap.id),
          adminEmail: String(d.adminEmail || ADMIN_EMAIL),
          questionId: String(d.questionId || ''),
          chapterId: String(d.chapterId || ''),
          chapterTitle: String(d.chapterTitle || ''),
          section: sanitizeSection(d.section),
          questionNumber: Number(d.questionNumber) || 0,
          questionPrompt: String(d.questionPrompt || ''),
          currentAnswerText: String(d.currentAnswerText || ''),
          issueType: sanitizeIssueType(d.issueType),
          suggestedOptionIndex:
            typeof d.suggestedOptionIndex === 'number'
              ? clampInt(d.suggestedOptionIndex, -1, 3)
              : -1,
          suggestion: String(d.suggestion || ''),
          reporterUid: String(d.reporterUid || ''),
          reporterName: String(d.reporterName || 'Student'),
          reporterEmail: String(d.reporterEmail || ''),
          status: sanitizeReportStatus(d.status),
          adminNote: String(d.adminNote || ''),
          reportedAt: String(d.reportedAt || ''),
        });
      });
      list.sort((a, b) => b.reportedAt.localeCompare(a.reportedAt));
      onReports(list);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, colPath);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function updateQuestionReportByAdmin(
  reportId: string,
  updates: { status?: QuestionReportStatus; adminNote?: string }
): Promise<void> {
  if (!isValidId(reportId, MAX_REPORT_ID)) return;
  const path = `questionReports/${reportId}`;
  const ref = doc(db, 'questionReports', reportId);

  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };
  if (updates.status !== undefined) {
    payload.status = sanitizeReportStatus(updates.status);
  }
  if (updates.adminNote !== undefined) {
    payload.adminNote = cleanStr(updates.adminNote, MAX_SUGGESTION);
  }

  await enqueueByKey(path, async () => {
    try {
      await updateDoc(ref, payload);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  });
}

export async function deleteQuestionReportByAdmin(
  reportId: string
): Promise<void> {
  if (!isValidId(reportId, MAX_REPORT_ID)) return;
  const path = `questionReports/${reportId}`;
  const ref = doc(db, 'questionReports', reportId);

  await enqueueByKey(path, async () => {
    try {
      await deleteDoc(ref);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  });
}

// ============================================================================
// ADMIN LIVE QUESTION OVERRIDES (/questionOverrides/{questionId})
// ============================================================================

const MAX_ASSERTION_REASON = 1000;
const MAX_OPTION_TEXT = 600;
const MAX_NCERT_REF = 240;
const MAX_EXPLANATION = 3000;

export interface SaveQuestionOverrideInput {
  questionId: string;
  chapterId: string;
  section: SectionType;
  prompt: string;
  assertion?: string;
  reason?: string;
  options: string[];
  correctIndex: number;
  ncertRef?: string;
  explanation?: string;
}

export async function refreshAdminVerificationIfNeeded(
  user: User
): Promise<boolean> {
  if (!isAdminUser(user)) return false;
  if (user.emailVerified) return true;
  try {
    await user.reload();
    await user.getIdToken(true);
  } catch {
    // ignore transient token reload error
  }
  return Boolean(user.emailVerified);
}

export async function saveQuestionOverrideInCloud(
  user: User,
  input: SaveQuestionOverrideInput
): Promise<QuestionOverride> {
  const isVerifiedAdmin = await refreshAdminVerificationIfNeeded(user);
  if (!isVerifiedAdmin) {
    throw new Error(
      'Your admin email (sahilmahmood109@gmail.com) is not verified yet on Firebase Auth. Please click "Send Verification Link" above (or sign in via "Continue with Google") so your live fix can be published online.'
    );
  }

  await ensureAdminRecordInCloud(user).catch(() => undefined);

  const safeQuestionId = cleanStr(
    input.questionId.replace(/[^a-zA-Z0-9_-]/g, '-'),
    MAX_QUESTION_ID
  );
  const safeChapterId = cleanStr(
    input.chapterId.replace(/[^a-zA-Z0-9_-]/g, '-'),
    MAX_CHAPTER_ID
  );
  if (
    !isValidId(safeQuestionId, MAX_QUESTION_ID) ||
    !isValidId(safeChapterId, MAX_CHAPTER_ID)
  ) {
    throw new Error('Invalid question or chapter identifier.');
  }

  const safeSection = sanitizeSection(input.section);
  const safeAssertion = cleanStr((input.assertion ?? '').trim(), MAX_ASSERTION_REASON);
  const safeReason = cleanStr((input.reason ?? '').trim(), MAX_ASSERTION_REASON);

  let safePrompt = cleanStr(input.prompt.trim(), MAX_QUESTION_PROMPT);
  if (!safePrompt && safeSection === 'ar' && (safeAssertion || safeReason)) {
    safePrompt = cleanStr(
      `Assertion (A): ${safeAssertion}\nReason (R): ${safeReason}`,
      MAX_QUESTION_PROMPT
    );
  }
  if (!safePrompt) {
    throw new Error('Question prompt cannot be empty.');
  }

  const sanitizedOptions = (input.options || [])
    .slice(0, 4)
    .map((o, idx) => cleanStr(String(o ?? '').trim(), MAX_OPTION_TEXT) || `Option ${idx + 1}`);
  if (sanitizedOptions.length < 2) {
    throw new Error('A question must have between 2 and 4 options.');
  }

  const safeCorrectIndex = clampInt(
    input.correctIndex,
    0,
    sanitizedOptions.length - 1
  );
  const safeNcertRef = cleanStr((input.ncertRef ?? '').trim(), MAX_NCERT_REF);
  const safeExplanation = cleanStr(
    (input.explanation ?? '').trim(),
    MAX_EXPLANATION
  );
  const updatedAtIso = cleanStr(new Date().toISOString(), MAX_ISO);

  const overrideRecord: QuestionOverride = {
    questionId: safeQuestionId,
    chapterId: safeChapterId,
    section: safeSection,
    prompt: safePrompt,
    assertion: safeAssertion,
    reason: safeReason,
    options: sanitizedOptions,
    correctIndex: safeCorrectIndex,
    ncertRef: safeNcertRef,
    explanation: safeExplanation,
    status: 'published',
    updatedByUid: user.uid,
    updatedAtIso,
  };

  const path = `questionOverrides/${safeQuestionId}`;
  const ref = doc(db, 'questionOverrides', safeQuestionId);

  await enqueueByKey(path, async () => {
    let op = OperationType.GET;
    try {
      await runTransactionWithRetry(async (tx) => {
        op = OperationType.GET;
        const snap = await tx.get(ref);
        if (snap.exists()) {
          const existingCreatedAt = snap.data()?.createdAt ?? serverTimestamp();
          op = OperationType.UPDATE;
          tx.set(ref, {
            ...overrideRecord,
            createdAt: existingCreatedAt,
            updatedAt: serverTimestamp(),
          });
        } else {
          op = OperationType.CREATE;
          tx.set(ref, {
            ...overrideRecord,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      });
    } catch (error) {
      handleFirestoreError(error, op, path);
    }
  });

  return overrideRecord;
}

export async function deleteQuestionOverrideInCloud(
  user: User,
  questionId: string
): Promise<void> {
  const isVerifiedAdmin = await refreshAdminVerificationIfNeeded(user);
  if (!isVerifiedAdmin) {
    throw new Error(
      'Your admin email (sahilmahmood109@gmail.com) must be verified to revert question overrides.'
    );
  }
  const safeQuestionId = cleanStr(
    questionId.replace(/[^a-zA-Z0-9_-]/g, '-'),
    MAX_QUESTION_ID
  );
  if (!isValidId(safeQuestionId, MAX_QUESTION_ID)) return;

  const path = `questionOverrides/${safeQuestionId}`;
  const ref = doc(db, 'questionOverrides', safeQuestionId);

  await enqueueByKey(path, async () => {
    try {
      await deleteDoc(ref);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  });
}

export function subscribeToQuestionOverrides(
  onOverrides: (overridesMap: Record<string, QuestionOverride>) => void,
  onError: (err: Error) => void
): () => void {
  const colPath = 'questionOverrides';
  const q = query(
    collection(db, 'questionOverrides'),
    where('status', '==', 'published')
  );

  return onSnapshot(
    q,
    (snap) => {
      const map: Record<string, QuestionOverride> = {};
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        const qId = String(d.questionId || docSnap.id);
        const rawOptions = Array.isArray(d.options)
          ? d.options.map((x: unknown) => String(x ?? ''))
          : [];
        if (qId && rawOptions.length >= 2) {
          map[qId] = {
            questionId: qId,
            chapterId: String(d.chapterId || ''),
            section: sanitizeSection(d.section),
            prompt: String(d.prompt || ''),
            assertion: String(d.assertion || ''),
            reason: String(d.reason || ''),
            options: rawOptions,
            correctIndex:
              typeof d.correctIndex === 'number'
                ? clampInt(d.correctIndex, 0, rawOptions.length - 1)
                : 0,
            ncertRef: String(d.ncertRef || ''),
            explanation: String(d.explanation || ''),
            status: 'published',
            updatedByUid: String(d.updatedByUid || ''),
            updatedAtIso: String(d.updatedAtIso || ''),
          };
        }
      });
      onOverrides(map);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, colPath);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

// ============================================================================
// ADMIN USER SIGN-UPS DIRECTORY (/userSignups/{userId})
// ============================================================================

function sanitizeAuthProvider(val: unknown): AuthProviderType {
  if (val === 'google' || val === 'password') return val;
  return 'other';
}

function parseUserSignupSnapshot(
  snap: { forEach: (cb: (docSnap: { id: string; data: () => Record<string, unknown> }) => void) => void }
): UserSignupRecord[] {
  const list: UserSignupRecord[] = [];
  snap.forEach((docSnap) => {
    const d = docSnap.data();
    const email = String(d.email || '');
    const rawProvider = sanitizeAuthProvider(d.authProvider);
    // Normalize legacy 'other' records with an email address (non-Google) to 'password' when appropriate
    const normalizedProvider: AuthProviderType =
      rawProvider === 'other' && email && !String(d.photoURL || '')
        ? 'password'
        : rawProvider;
    list.push({
      uid: String(d.uid || docSnap.id),
      adminEmail: String(d.adminEmail || ADMIN_EMAIL),
      email,
      displayName: String(d.displayName || 'Student'),
      photoURL: String(d.photoURL || ''),
      authProvider: normalizedProvider,
      emailVerified: Boolean(d.emailVerified),
      signedUpAt: String(d.signedUpAt || ''),
      lastSeenAt: String(d.lastSeenAt || d.signedUpAt || ''),
    });
  });
  list.sort((a, b) => b.signedUpAt.localeCompare(a.signedUpAt));
  return list;
}

export async function fetchAdminUserSignups(
  user: User
): Promise<UserSignupRecord[]> {
  if (!isAdminUser(user) || !user.emailVerified) {
    return [];
  }
  const colPath = 'userSignups';
  const q = query(
    collection(db, 'userSignups'),
    where('adminEmail', '==', ADMIN_EMAIL)
  );
  try {
    const snap = await getDocsFromServer(q).catch(() => getDocs(q));
    return parseUserSignupSnapshot(snap);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, colPath);
  }
}

export async function fetchAdminUserSessions(
  adminUser: User,
  targetUid: string
): Promise<StudySession[]> {
  if (!isAdminUser(adminUser) || !adminUser.emailVerified || !targetUid) {
    return [];
  }
  const colPath = `users/${targetUid}/sessions`;
  const ref = collection(db, 'users', targetUid, 'sessions');
  try {
    const snap = await getDocsFromServer(ref).catch(() => getDocs(ref));
    const list: StudySession[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data() as Record<string, unknown>;
      list.push({
        id: typeof d.id === 'string' ? d.id : docSnap.id,
        timestamp: typeof d.timestamp === 'string' ? d.timestamp : '',
        chapterId: typeof d.chapterId === 'string' ? d.chapterId : '',
        chapterLabel: typeof d.chapterLabel === 'string' ? d.chapterLabel : 'Practice Session',
        mode: d.mode === 'test' ? 'test' : 'study',
        totalQuestions: Number(d.totalQuestions ?? 0) || 0,
        attempted: Number(d.attempted ?? 0) || 0,
        correct: Number(d.correct ?? 0) || 0,
        incorrect: Number(d.incorrect ?? 0) || 0,
        score: Number(d.score ?? 0) || 0,
        maxScore: Number(d.maxScore ?? 0) || 0,
        accuracy: Number(d.accuracy ?? 0) || 0,
        durationSec: Number(d.durationSec ?? 0) || 0,
      });
    });
    list.sort((a, b) => (b.timestamp || '').localeCompare(a.timestamp || ''));
    return list;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, colPath);
  }
}

export function subscribeToAdminUserSignups(
  user: User,
  onUsers: (users: UserSignupRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  if (!isAdminUser(user) || !user.emailVerified) {
    onUsers([]);
    return () => undefined;
  }

  const colPath = 'userSignups';
  const q = query(
    collection(db, 'userSignups'),
    where('adminEmail', '==', ADMIN_EMAIL)
  );

  return onSnapshot(
    q,
    (snap) => {
      onUsers(parseUserSignupSnapshot(snap));
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, colPath);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

// ============================================================================
// ADMIN LIVE ANNOUNCEMENTS & QUESTION OF THE DAY (/appAnnouncements/current)
// ============================================================================

const ANNOUNCEMENT_STORAGE_KEY = 'knowyourncert_app_announcement_v1';

export function loadCachedAppAnnouncement(): AppAnnouncement | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(ANNOUNCEMENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AppAnnouncement;
    return parsed && typeof parsed.id === 'string' ? parsed : null;
  } catch {
    return null;
  }
}

function saveCachedAppAnnouncement(ann: AppAnnouncement | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (!ann) {
      window.localStorage.removeItem(ANNOUNCEMENT_STORAGE_KEY);
    } else {
      window.localStorage.setItem(ANNOUNCEMENT_STORAGE_KEY, JSON.stringify(ann));
    }
  } catch {
    // ignore storage errors
  }
}

export function subscribeToAppAnnouncement(
  onAnnouncement: (ann: AppAnnouncement | null) => void,
  onError?: (err: Error) => void
): () => void {
  onAnnouncement(loadCachedAppAnnouncement());

  const ref = doc(db, 'appAnnouncements', 'current');

  return onSnapshot(
    ref,
    (snap) => {
      if (!snap.exists()) {
        saveCachedAppAnnouncement(null);
        onAnnouncement(null);
        return;
      }
      const d = snap.data();
      const ann: AppAnnouncement = {
        id: String(d.id || 'current'),
        title: String(d.title || 'Daily NEET Target'),
        message: String(d.message || ''),
        questionId: String(d.questionId || ''),
        status: 'published',
        updatedByUid: String(d.updatedByUid || ''),
        updatedAtIso: String(d.updatedAtIso || ''),
      };
      saveCachedAppAnnouncement(ann);
      onAnnouncement(ann);
    },
    (err) => {
      if (onError) {
        onError(err instanceof Error ? err : new Error(String(err)));
      }
    }
  );
}

export async function saveAppAnnouncementInCloud(
  user: User,
  input: {
    title: string;
    message: string;
    questionId: string;
  }
): Promise<AppAnnouncement> {
  const isVerifiedAdmin = await refreshAdminVerificationIfNeeded(user);
  if (!isVerifiedAdmin) {
    throw new Error(
      'Your admin email (sahilmahmood109@gmail.com) must be verified to publish announcements.'
    );
  }

  await ensureAdminRecordInCloud(user).catch(() => undefined);

  const safeTitle = cleanStr(input.title.trim() || 'Daily NEET Notice', 160);
  const safeMessage = cleanStr(input.message.trim(), 1000);
  const safeQuestionId = cleanStr(
    input.questionId.trim().replace(/[^a-zA-Z0-9_-]/g, ''),
    64
  );
  const updatedAtIso = cleanStr(new Date().toISOString(), MAX_ISO);

  const record: AppAnnouncement = {
    id: 'current',
    title: safeTitle,
    message: safeMessage,
    questionId: safeQuestionId,
    status: 'published',
    updatedByUid: user.uid,
    updatedAtIso,
  };

  const path = 'appAnnouncements/current';
  const ref = doc(db, 'appAnnouncements', 'current');

  await enqueueByKey(path, async () => {
    let op = OperationType.GET;
    try {
      await runTransactionWithRetry(async (tx) => {
        op = OperationType.GET;
        const snap = await tx.get(ref);
        if (snap.exists()) {
          const existingCreatedAt = snap.data()?.createdAt ?? serverTimestamp();
          op = OperationType.UPDATE;
          tx.set(ref, {
            ...record,
            createdAt: existingCreatedAt,
            updatedAt: serverTimestamp(),
          });
        } else {
          op = OperationType.CREATE;
          tx.set(ref, {
            ...record,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      });
    } catch (error) {
      handleFirestoreError(error, op, path);
    }
  });

  saveCachedAppAnnouncement(record);
  return record;
}

export async function deleteAppAnnouncementInCloud(user: User): Promise<void> {
  const isVerifiedAdmin = await refreshAdminVerificationIfNeeded(user);
  if (!isVerifiedAdmin) {
    throw new Error(
      'Your admin email (sahilmahmood109@gmail.com) must be verified to remove announcements.'
    );
  }

  const path = 'appAnnouncements/current';
  const ref = doc(db, 'appAnnouncements', 'current');

  await enqueueByKey(path, async () => {
    try {
      await deleteDoc(ref);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  });

  saveCachedAppAnnouncement(null);
}

// ============================================================================
// ADMIN AI API USAGE LOGS (/aiUsageLogs/{logId})
// ============================================================================

function sanitizeAiUsageStatus(val: unknown): AiUsageStatus {
  if (val === 'rate_limited' || val === 'error') return val;
  return 'success';
}

function getFallbackPacificDateKey(): string {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Los_Angeles',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(new Date());
    const y = parts.find((p) => p.type === 'year')?.value ?? '2026';
    const m = parts.find((p) => p.type === 'month')?.value ?? '01';
    const d = parts.find((p) => p.type === 'day')?.value ?? '01';
    return `${y}-${m}-${d}`;
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export interface RecordAiUsageLogInput {
  id?: string;
  model: string;
  subjectScope: AiMistakeSubjectScope;
  mistakesCount: number;
  promptTokens: number;
  outputTokens: number;
  totalTokens: number;
  latencyMs: number;
  status: AiUsageStatus;
  httpStatus: number;
  pacificDateKey?: string;
}

export async function recordAiUsageLogInCloud(
  user: User,
  input: RecordAiUsageLogInput
): Promise<void> {
  if (isFirestoreWriteQuotaExhausted()) return;
  await ensureProfileReady(user);
  if (isFirestoreWriteQuotaExhausted()) return;
  const rawId =
    input.id || `usage_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const safeId = cleanStr(rawId.replace(/[^a-zA-Z0-9_-]/g, '_'), 64);
  if (!isValidId(safeId, 64)) return;

  const { displayName } = getProfileMeta(user);
  const safeDateKey =
    input.pacificDateKey && isValidDateKey(input.pacificDateKey)
      ? input.pacificDateKey
      : getFallbackPacificDateKey();
  const nowIso = cleanStr(new Date().toISOString(), MAX_ISO);
  const path = `aiUsageLogs/${safeId}`;
  const ref = doc(db, 'aiUsageLogs', safeId);

  const payload = {
    id: safeId,
    adminEmail: ADMIN_EMAIL,
    userUid: user.uid,
    userName: cleanStr(displayName || 'Student', MAX_DISPLAY_NAME),
    userEmail: cleanStr((user.email || '').trim(), MAX_REPORTER_EMAIL),
    model: cleanStr(input.model || 'gemini-4-hydrogen', 64),
    subjectScope: sanitizeAiSubjectScope(input.subjectScope),
    mistakesCount: clampInt(input.mistakesCount, 0, 500),
    promptTokens: clampInt(input.promptTokens, 0, 2000000),
    outputTokens: clampInt(input.outputTokens, 0, 2000000),
    totalTokens: clampInt(input.totalTokens, 0, 4000000),
    latencyMs: clampInt(input.latencyMs, 0, 300000),
    status: sanitizeAiUsageStatus(input.status),
    httpStatus: clampInt(input.httpStatus, 200, 599),
    pacificDateKey: safeDateKey,
    occurredAtIso: nowIso,
    createdAt: serverTimestamp(),
  };

  await enqueueByKey(path, async () => {
    try {
      await setDoc(ref, payload);
    } catch (error) {
      if (isQuotaExceededError(error)) {
        markFirestoreWriteQuotaExhausted(true);
        return;
      }
      // Usage telemetry is best-effort and should never interrupt note viewing
      console.error('Could not record AI usage log:', error);
    }
  });
}

function mapAiUsageDoc(docId: string, d: Record<string, unknown>): AiUsageLogRecord {
  return {
    id: typeof d.id === 'string' && d.id ? d.id : docId,
    adminEmail: typeof d.adminEmail === 'string' ? d.adminEmail : ADMIN_EMAIL,
    userUid: typeof d.userUid === 'string' ? d.userUid : '',
    userName: typeof d.userName === 'string' ? d.userName : 'Student',
    userEmail: typeof d.userEmail === 'string' ? d.userEmail : '',
    model: typeof d.model === 'string' ? d.model : 'gemini-4-hydrogen',
    subjectScope: sanitizeAiSubjectScope(d.subjectScope),
    mistakesCount:
      typeof d.mistakesCount === 'number' && Number.isFinite(d.mistakesCount)
        ? d.mistakesCount
        : 0,
    promptTokens:
      typeof d.promptTokens === 'number' && Number.isFinite(d.promptTokens)
        ? d.promptTokens
        : 0,
    outputTokens:
      typeof d.outputTokens === 'number' && Number.isFinite(d.outputTokens)
        ? d.outputTokens
        : 0,
    totalTokens:
      typeof d.totalTokens === 'number' && Number.isFinite(d.totalTokens)
        ? d.totalTokens
        : 0,
    latencyMs:
      typeof d.latencyMs === 'number' && Number.isFinite(d.latencyMs) ? d.latencyMs : 0,
    status: sanitizeAiUsageStatus(d.status),
    httpStatus:
      typeof d.httpStatus === 'number' && Number.isFinite(d.httpStatus)
        ? d.httpStatus
        : 200,
    pacificDateKey:
      typeof d.pacificDateKey === 'string' ? d.pacificDateKey : getFallbackPacificDateKey(),
    occurredAtIso:
      typeof d.occurredAtIso === 'string' ? d.occurredAtIso : new Date().toISOString(),
  };
}

export function subscribeToAdminAiUsageLogs(
  user: User,
  onLogs: (logs: AiUsageLogRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  if (!isAdminUser(user) || !user.emailVerified) {
    onLogs([]);
    return () => {};
  }

  const q = query(
    collection(db, 'aiUsageLogs'),
    where('adminEmail', '==', ADMIN_EMAIL)
  );

  return onSnapshot(
    q,
    (snap) => {
      const list: AiUsageLogRecord[] = [];
      snap.forEach((docSnap) => {
        list.push(mapAiUsageDoc(docSnap.id, docSnap.data() as Record<string, unknown>));
      });
      list.sort((a, b) => b.occurredAtIso.localeCompare(a.occurredAtIso));
      onLogs(list);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, 'aiUsageLogs');
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function fetchAdminAiUsageLogs(user: User): Promise<AiUsageLogRecord[]> {
  if (!isAdminUser(user) || !user.emailVerified) return [];
  const q = query(
    collection(db, 'aiUsageLogs'),
    where('adminEmail', '==', ADMIN_EMAIL)
  );
  try {
    const snap = await getDocsFromServer(q);
    const list: AiUsageLogRecord[] = [];
    snap.forEach((docSnap) => {
      list.push(mapAiUsageDoc(docSnap.id, docSnap.data() as Record<string, unknown>));
    });
    list.sort((a, b) => b.occurredAtIso.localeCompare(a.occurredAtIso));
    return list;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'aiUsageLogs');
  }
}

export async function deleteAiUsageLogByAdmin(logId: string): Promise<void> {
  if (!isValidId(logId, 64)) return;
  const path = `aiUsageLogs/${logId}`;
  await enqueueByKey(path, async () => {
    try {
      await deleteDoc(doc(db, 'aiUsageLogs', logId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  });
}

// ============================================================================
// ADMIN-TYPED CUSTOM QUESTIONS (/customQuestions/{questionId})
// ============================================================================

export interface SaveCustomQuestionInput {
  questionId?: string;
  chapterId: string;
  section: SectionType;
  number: number;
  prompt: string;
  assertion?: string;
  reason?: string;
  options: string[];
  correctIndex: number;
  ncertRef?: string;
  explanation?: string;
}

export async function saveCustomQuestionInCloud(
  user: User,
  input: SaveCustomQuestionInput
): Promise<CustomQuestionRecord> {
  const isVerifiedAdmin = await refreshAdminVerificationIfNeeded(user);
  if (!isVerifiedAdmin) {
    throw new Error(
      'Your admin email (sahilmahmood109@gmail.com) is not verified yet on Firebase Auth. Please click "Send Verification Link" above (or sign in via "Continue with Google") to publish questions live.'
    );
  }

  await ensureAdminRecordInCloud(user).catch(() => undefined);

  const generatedId = `cq_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const rawQuestionId = (input.questionId || generatedId).replace(/[^a-zA-Z0-9_-]/g, '-');
  const safeQuestionId = cleanStr(rawQuestionId, MAX_QUESTION_ID);
  const safeChapterId = cleanStr(
    input.chapterId.replace(/[^a-zA-Z0-9_-]/g, '-'),
    MAX_CHAPTER_ID
  );

  if (
    !isValidId(safeQuestionId, MAX_QUESTION_ID) ||
    !isValidId(safeChapterId, MAX_CHAPTER_ID)
  ) {
    throw new Error('Invalid question or chapter identifier.');
  }

  const safeSection = sanitizeSection(input.section);
  const safeNumber = clampInt(input.number || 1, 1, 10000);
  const safeAssertion = cleanStr((input.assertion ?? '').trim(), MAX_ASSERTION_REASON);
  const safeReason = cleanStr((input.reason ?? '').trim(), MAX_ASSERTION_REASON);

  let safePrompt = cleanStr(input.prompt.trim(), MAX_QUESTION_PROMPT);
  if (!safePrompt && safeSection === 'ar' && (safeAssertion || safeReason)) {
    safePrompt = cleanStr(
      `Assertion (A): ${safeAssertion}\nReason (R): ${safeReason}`,
      MAX_QUESTION_PROMPT
    );
  }
  if (!safePrompt) {
    throw new Error('Question statement cannot be empty.');
  }

  const sanitizedOptions = (input.options || [])
    .slice(0, 4)
    .map((o, idx) => cleanStr(String(o ?? '').trim(), MAX_OPTION_TEXT) || `Option ${idx + 1}`);
  if (sanitizedOptions.length < 2) {
    throw new Error('A question must have between 2 and 4 options.');
  }

  const safeCorrectIndex = clampInt(
    input.correctIndex,
    0,
    sanitizedOptions.length - 1
  );
  const safeNcertRef = cleanStr((input.ncertRef ?? '').trim(), MAX_NCERT_REF);
  const safeExplanation = cleanStr(
    (input.explanation ?? '').trim(),
    MAX_EXPLANATION
  );
  const nowIso = cleanStr(new Date().toISOString(), MAX_ISO);

  const path = `customQuestions/${safeQuestionId}`;
  const ref = doc(db, 'customQuestions', safeQuestionId);

  let finalCreatedAtIso = nowIso;

  await enqueueByKey(path, async () => {
    let op = OperationType.GET;
    try {
      await runTransactionWithRetry(async (tx) => {
        op = OperationType.GET;
        const snap = await tx.get(ref);
        if (snap.exists()) {
          const existingData = snap.data();
          const existingCreatedAt = existingData?.createdAt ?? serverTimestamp();
          finalCreatedAtIso = cleanStr(
            typeof existingData?.createdAtIso === 'string' && existingData.createdAtIso
              ? existingData.createdAtIso
              : nowIso,
            MAX_ISO
          );
          op = OperationType.UPDATE;
          tx.set(ref, {
            questionId: safeQuestionId,
            chapterId: safeChapterId,
            section: safeSection,
            number: safeNumber,
            prompt: safePrompt,
            assertion: safeAssertion,
            reason: safeReason,
            options: sanitizedOptions,
            correctIndex: safeCorrectIndex,
            ncertRef: safeNcertRef,
            explanation: safeExplanation,
            status: 'published',
            updatedByUid: user.uid,
            createdAtIso: finalCreatedAtIso,
            updatedAtIso: nowIso,
            createdAt: existingCreatedAt,
            updatedAt: serverTimestamp(),
          });
        } else {
          op = OperationType.CREATE;
          tx.set(ref, {
            questionId: safeQuestionId,
            chapterId: safeChapterId,
            section: safeSection,
            number: safeNumber,
            prompt: safePrompt,
            assertion: safeAssertion,
            reason: safeReason,
            options: sanitizedOptions,
            correctIndex: safeCorrectIndex,
            ncertRef: safeNcertRef,
            explanation: safeExplanation,
            status: 'published',
            updatedByUid: user.uid,
            createdAtIso: nowIso,
            updatedAtIso: nowIso,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      });
    } catch (error) {
      handleFirestoreError(error, op, path);
    }
  });

  return {
    questionId: safeQuestionId,
    chapterId: safeChapterId,
    section: safeSection,
    number: safeNumber,
    prompt: safePrompt,
    assertion: safeAssertion,
    reason: safeReason,
    options: sanitizedOptions,
    correctIndex: safeCorrectIndex,
    ncertRef: safeNcertRef,
    explanation: safeExplanation,
    status: 'published',
    updatedByUid: user.uid,
    createdAtIso: finalCreatedAtIso,
    updatedAtIso: nowIso,
  };
}

export async function deleteCustomQuestionInCloud(
  user: User,
  questionId: string
): Promise<void> {
  const isVerifiedAdmin = await refreshAdminVerificationIfNeeded(user);
  if (!isVerifiedAdmin) {
    throw new Error(
      'Your admin email (sahilmahmood109@gmail.com) must be verified to delete custom questions.'
    );
  }
  const safeQuestionId = cleanStr(
    questionId.replace(/[^a-zA-Z0-9_-]/g, '-'),
    MAX_QUESTION_ID
  );
  if (!isValidId(safeQuestionId, MAX_QUESTION_ID)) return;

  const path = `customQuestions/${safeQuestionId}`;
  const ref = doc(db, 'customQuestions', safeQuestionId);

  await enqueueByKey(path, async () => {
    try {
      await deleteDoc(ref);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  });
}

export function subscribeToCustomQuestions(
  onQuestions: (records: CustomQuestionRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const colPath = 'customQuestions';
  const q = query(
    collection(db, 'customQuestions'),
    where('status', '==', 'published')
  );

  return onSnapshot(
    q,
    (snap) => {
      const list: CustomQuestionRecord[] = [];
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        const qId = String(d.questionId || docSnap.id);
        const rawOptions = Array.isArray(d.options)
          ? d.options.map((x: unknown) => String(x ?? ''))
          : [];
        if (qId && rawOptions.length >= 2) {
          list.push({
            questionId: qId,
            chapterId: String(d.chapterId || ''),
            section: sanitizeSection(d.section),
            number: clampInt(Number(d.number) || 1, 1, 10000),
            prompt: String(d.prompt || ''),
            assertion: String(d.assertion || ''),
            reason: String(d.reason || ''),
            options: rawOptions,
            correctIndex:
              typeof d.correctIndex === 'number'
                ? clampInt(d.correctIndex, 0, rawOptions.length - 1)
                : 0,
            ncertRef: String(d.ncertRef || ''),
            explanation: String(d.explanation || ''),
            status: 'published',
            updatedByUid: String(d.updatedByUid || ''),
            createdAtIso: String(d.createdAtIso || d.updatedAtIso || ''),
            updatedAtIso: String(d.updatedAtIso || ''),
          });
        }
      });
      list.sort((a, b) => (b.createdAtIso || '').localeCompare(a.createdAtIso || ''));
      onQuestions(list);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, colPath);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

