import { Capacitor } from './capacitorBridge';
import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  where,
} from 'firebase/firestore';
import {
  PcbSubject,
  SHORT_NOTE_CHAPTERS,
  ShortNoteBranch,
} from '../data/shortNotes';
import {
  OperationType,
  db,
  ensureFirestoreNetworkEnabled,
  handleFirestoreError,
  isFirestoreWriteQuotaExhausted,
  isTransientNetworkError,
} from '../firebase';
import { ClassLevel } from '../types/ncert';
import {
  ensureAdminRecordInCloud,
  refreshAdminVerificationIfNeeded,
} from './cloudSync';
import { extractValidPdfBytes } from './pdfjsLoader';

export interface ShortNotePdfMeta {
  noteId: string;
  code: string;
  title: string;
  subject: PcbSubject;
  branch: ShortNoteBranch | string;
  classLevel: ClassLevel;
  neetUnit: string;
  linkedChapterId: string;
  fileName: string;
  fileSizeBytes: number;
  chunkCount: number;
  status: 'published';
  updatedByUid: string;
  updatedAtIso: string;
  isBuiltIn?: boolean;
}

export interface UploadShortNotePdfInput {
  noteId: string;
  code: string;
  title: string;
  subject: PcbSubject;
  branch: string;
  classLevel: ClassLevel;
  neetUnit: string;
  linkedChapterId?: string;
  file: File;
}

const META_STORAGE_KEY = 'knowyourncert_short_note_pdfs_meta_v1';
const IDB_NAME = 'knowyourncert_pdf_cache_v1';
const IDB_STORE = 'pdfs';

// 491,520 raw bytes (divisible by 3) -> exactly 655,360 base64 characters per chunk (well under 800,000 limit)
const RAW_BYTES_PER_CHUNK = 480 * 1024;
const MAX_CHUNKS = 200;

const memoryBlobCache = new Map<string, { updatedAtIso: string; blob: Blob }>();

function cleanStr(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.slice(0, maxLen);
}

function clampInt(val: unknown, min: number, max: number): number {
  const n = typeof val === 'number' && Number.isFinite(val) ? Math.trunc(val) : min;
  return Math.min(max, Math.max(min, n));
}

function isValidId(id: string, maxLen = 64): boolean {
  return (
    typeof id === 'string' &&
    id.length >= 1 &&
    id.length <= maxLen &&
    /^[a-zA-Z0-9_-]+$/.test(id)
  );
}

function sanitizeSubject(val: unknown): PcbSubject {
  if (val === 'physics' || val === 'chemistry' || val === 'biology') return val;
  return 'chemistry';
}

function sanitizeClassLevel(val: unknown): ClassLevel {
  return val === 'Class XII' ? 'Class XII' : 'Class XI';
}

export const BUILT_IN_MOLE_CONCEPT_PDF: ShortNotePdfMeta = {
  noteId: 'note-chem-01',
  code: '01',
  title: 'Some Basic Concepts of Chemistry (Mole Concept)',
  subject: 'chemistry',
  branch: 'Physical',
  classLevel: 'Class XI',
  neetUnit: 'Unit 1 · Physical Chemistry',
  linkedChapterId: 'chem-ch1',
  fileName: 'Mole_Concept_Cyan_Short_Notes.pdf',
  fileSizeBytes: 18432,
  chunkCount: 1,
  status: 'published',
  updatedByUid: 'admin',
  updatedAtIso: '2026-11-30T00:00:00.000Z',
  isBuiltIn: true,
};

export function loadCachedShortNotePdfsMeta(): Record<string, ShortNotePdfMeta> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(META_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, ShortNotePdfMeta>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveCachedShortNotePdfsMeta(map: Record<string, ShortNotePdfMeta>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(META_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

export function mergeWithBuiltInShortNotePdfs(
  cloudMap: Record<string, ShortNotePdfMeta>
): ShortNotePdfMeta[] {
  const combined: Record<string, ShortNotePdfMeta> = {
    [BUILT_IN_MOLE_CONCEPT_PDF.noteId]: BUILT_IN_MOLE_CONCEPT_PDF,
    ...cloudMap,
  };
  return Object.values(combined).sort((a, b) => {
    if (a.subject !== b.subject) return a.subject.localeCompare(b.subject);
    if (a.classLevel !== b.classLevel) return a.classLevel.localeCompare(b.classLevel);
    return a.code.localeCompare(b.code, undefined, { numeric: true });
  });
}

// ============================================================================
// IndexedDB Binary PDF Cache (Instant 0ms repeat opens & offline access)
// ============================================================================

interface CachedPdfRecord {
  noteId: string;
  updatedAtIso: string;
  bytes: ArrayBuffer;
}

let cachedPdfDbPromise: Promise<IDBDatabase | null> | null = null;

function openPdfCacheDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  if (cachedPdfDbPromise) return cachedPdfDbPromise;

  cachedPdfDbPromise = new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const database = req.result;
        if (!database.objectStoreNames.contains(IDB_STORE)) {
          database.createObjectStore(IDB_STORE, { keyPath: 'noteId' });
        }
      };
      req.onsuccess = () => {
        const database = req.result;
        database.onversionchange = () => {
          database.close();
          cachedPdfDbPromise = null;
        };
        database.onclose = () => {
          cachedPdfDbPromise = null;
        };
        resolve(database);
      };
      req.onerror = () => {
        cachedPdfDbPromise = null;
        resolve(null);
      };
    } catch {
      cachedPdfDbPromise = null;
      resolve(null);
    }
  });
  return cachedPdfDbPromise;
}

async function readPdfFromIdb(
  noteId: string,
  expectedUpdatedAtIso: string
): Promise<ArrayBuffer | null> {
  const database = await openPdfCacheDb();
  if (!database) return null;
  return new Promise((resolve) => {
    try {
      const tx = database.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const req = store.get(noteId);
      req.onsuccess = () => {
        const res = req.result as CachedPdfRecord | undefined;
        if (res && res.updatedAtIso === expectedUpdatedAtIso && res.bytes) {
          resolve(res.bytes);
        } else {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function writePdfToIdb(
  noteId: string,
  updatedAtIso: string,
  bytes: ArrayBuffer
): Promise<void> {
  const database = await openPdfCacheDb();
  if (!database) return;
  return new Promise((resolve) => {
    try {
      const tx = database.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      store.put({ noteId, updatedAtIso, bytes } satisfies CachedPdfRecord);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

async function deletePdfFromIdb(noteId: string): Promise<void> {
  const database = await openPdfCacheDb();
  if (!database) return;
  return new Promise((resolve) => {
    try {
      const tx = database.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      store.delete(noteId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

// ============================================================================
// Base64 <-> Uint8Array Fast Conversion Helpers
// ============================================================================

function uint8ToBase64(bytes: Uint8Array): string {
  let binary = '';
  const step = 0x8000;
  for (let i = 0; i < bytes.length; i += step) {
    const sub = bytes.subarray(i, i + step);
    binary += String.fromCharCode(...sub);
  }
  return window.btoa(binary);
}

function base64ToUint8(b64: string): Uint8Array {
  const binary = window.atob(b64);
  const len = binary.length;
  const out = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

// ============================================================================
// Firestore Live Subscription, Upload, Fetch & Delete
// ============================================================================

export function subscribeToShortNotePdfs(
  onUpdate: (pdfs: ShortNotePdfMeta[]) => void,
  onError?: (err: Error) => void
): () => void {
  // Emit cached + built-in immediately for 0ms startup
  const cachedMap = loadCachedShortNotePdfsMeta();
  onUpdate(mergeWithBuiltInShortNotePdfs(cachedMap));

  const colPath = 'shortNotePdfs';
  const q = query(
    collection(db, 'shortNotePdfs'),
    where('status', '==', 'published')
  );

  return onSnapshot(
    q,
    (snap) => {
      const nextMap: Record<string, ShortNotePdfMeta> = {};
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        const noteId = String(d.noteId || docSnap.id);
        if (!noteId) return;
        nextMap[noteId] = {
          noteId,
          code: String(d.code || '01'),
          title: String(d.title || 'Short Notes PDF'),
          subject: sanitizeSubject(d.subject),
          branch: String(d.branch || 'General'),
          classLevel: sanitizeClassLevel(d.classLevel),
          neetUnit: String(d.neetUnit || 'New NMC NEET Syllabus'),
          linkedChapterId: String(d.linkedChapterId || ''),
          fileName: String(d.fileName || `${noteId}.pdf`),
          fileSizeBytes: Number(d.fileSizeBytes) || 0,
          chunkCount: Number(d.chunkCount) || 1,
          status: 'published',
          updatedByUid: String(d.updatedByUid || ''),
          updatedAtIso: String(d.updatedAtIso || ''),
        };
      });
      saveCachedShortNotePdfsMeta(nextMap);
      onUpdate(mergeWithBuiltInShortNotePdfs(nextMap));
    },
    (err) => {
      if (onError) {
        onError(err instanceof Error ? err : new Error(String(err)));
      }
    }
  );
}

export function formatShortNotePdfError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err ?? '');
  if (!raw) return 'Something went wrong with the PDF. Please try again.';

  // Unwrap structured FirestoreErrorInfo JSON thrown by handleFirestoreError
  let innerMsg = raw;
  if (raw.trim().startsWith('{') && raw.includes('"operationType"')) {
    try {
      const parsed = JSON.parse(raw) as { error?: string; operationType?: string; path?: string };
      if (parsed.error) innerMsg = parsed.error;
    } catch {
      // keep raw
    }
  }

  const lower = innerMsg.toLowerCase();
  if (lower.includes('permission') || lower.includes('insufficient')) {
    return 'Permission denied by Firestore. Please make sure you are signed in with the verified admin account (sahilmahmood109@gmail.com) and try again.';
  }
  if (lower.includes('quota') || lower.includes('resource-exhausted')) {
    return 'Daily Firestore free-tier quota limit reached (resets at midnight Pacific). Please try again after quota reset.';
  }
  if (lower.includes('offline') || lower.includes('unavailable') || lower.includes('network')) {
    return 'Could not reach the server. Please check your internet connection and retry.';
  }
  return innerMsg;
}

async function runWithTransientRetry<T>(fn: () => Promise<T>, maxAttempts = 3): Promise<T> {
  let lastErr: unknown = null;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      if (attempt < maxAttempts && isTransientNetworkError(err)) {
        await new Promise((r) => window.setTimeout(r, 450 * attempt));
        continue;
      }
      throw err;
    }
  }
  throw lastErr;
}

export async function uploadShortNotePdfToCloud(
  user: User,
  input: UploadShortNotePdfInput,
  onProgress?: (percent: number) => void
): Promise<ShortNotePdfMeta> {
  const isVerifiedAdmin = await refreshAdminVerificationIfNeeded(user);
  if (!isVerifiedAdmin) {
    throw new Error(
      'Your admin email (sahilmahmood109@gmail.com) must be verified to publish Short Note PDFs.'
    );
  }

  await ensureFirestoreNetworkEnabled();
  await ensureAdminRecordInCloud(user).catch(() => undefined);

  const safeNoteId = cleanStr(
    input.noteId.trim().replace(/[^a-zA-Z0-9_-]/g, '-'),
    64
  );
  if (!isValidId(safeNoteId, 64)) {
    throw new Error('Invalid Short Note identifier.');
  }

  const rawArrayBuffer = await input.file.arrayBuffer();
  const validBytes = extractValidPdfBytes(new Uint8Array(rawArrayBuffer));
  if (!validBytes || validBytes.byteLength === 0) {
    throw new Error(
      'This file is not a valid PDF document (missing %PDF- header). Please select a valid .pdf file.'
    );
  }
  const allBytes = validBytes;
  const cleanArrayBuffer = allBytes.buffer.slice(
    allBytes.byteOffset,
    allBytes.byteOffset + allBytes.byteLength
  );

  if (allBytes.byteLength > 45 * 1024 * 1024) {
    throw new Error('PDF file exceeds 45 MB limit. Please compress the PDF slightly.');
  }

  const totalChunks = Math.max(
    1,
    Math.ceil(allBytes.byteLength / RAW_BYTES_PER_CHUNK)
  );
  if (totalChunks > MAX_CHUNKS) {
    throw new Error('PDF file has too many chunks. Please upload a smaller PDF.');
  }

  if (isFirestoreWriteQuotaExhausted()) {
    throw new Error(
      'Daily Firestore free-tier write quota limit reached (resets at midnight Pacific). Please try uploading Short Note PDFs after quota reset.',
    );
  }
  onProgress?.(5);

  // 1. Upload binary chunks in small parallel batches with automatic transient retry
  let completedChunks = 0;
  const chunkIndices = Array.from({ length: totalChunks }, (_, i) => i);
  const BATCH_SIZE = 2;

  for (let i = 0; i < chunkIndices.length; i += BATCH_SIZE) {
    const slice = chunkIndices.slice(i, i + BATCH_SIZE);
    await Promise.all(
      slice.map(async (chunkIndex) => {
        const start = chunkIndex * RAW_BYTES_PER_CHUNK;
        const end = Math.min(allBytes.byteLength, start + RAW_BYTES_PER_CHUNK);
        const subBytes = allBytes.subarray(start, end);
        const dataBase64 = uint8ToBase64(subBytes);
        const chunkId = `chunk_${String(chunkIndex).padStart(4, '0')}`;
        const chunkPath = `shortNotePdfs/${safeNoteId}/chunks/${chunkId}`;
        const chunkRef = doc(db, 'shortNotePdfs', safeNoteId, 'chunks', chunkId);

        let op = OperationType.GET;
        try {
          await runWithTransientRetry(async () => {
            await runTransaction(db, async (tx) => {
              op = OperationType.GET;
              const snap = await tx.get(chunkRef);
              if (snap.exists()) {
                const existingCreatedAt = snap.data()?.createdAt ?? serverTimestamp();
                op = OperationType.UPDATE;
                tx.set(chunkRef, {
                  noteId: safeNoteId,
                  chunkId,
                  chunkIndex,
                  dataBase64,
                  createdAt: existingCreatedAt,
                  updatedAt: serverTimestamp(),
                });
              } else {
                op = OperationType.CREATE;
                tx.set(chunkRef, {
                  noteId: safeNoteId,
                  chunkId,
                  chunkIndex,
                  dataBase64,
                  createdAt: serverTimestamp(),
                  updatedAt: serverTimestamp(),
                });
              }
            });
          });
        } catch (err) {
          handleFirestoreError(err, op, chunkPath);
        }

        completedChunks += 1;
        const pct = Math.min(
          92,
          Math.round(5 + (completedChunks / totalChunks) * 85)
        );
        onProgress?.(pct);
      })
    );
  }

  // 2. Write parent metadata document (strictly <= 180 chars for fileName even after appending .pdf)
  const updatedAtIso = cleanStr(new Date().toISOString(), 40);
  const rawBaseFileName = (input.file.name || safeNoteId)
    .replace(/\.pdf$/i, '')
    .replace(/[^\w.\- ()]/g, '_')
    .trim();
  const finalFileName = `${cleanStr(rawBaseFileName || safeNoteId, 176)}.pdf`;

  const metaRecord: ShortNotePdfMeta = {
    noteId: safeNoteId,
    code: cleanStr(input.code.trim() || '01', 16),
    title: cleanStr(input.title.trim() || 'Short Notes PDF', 180),
    subject: sanitizeSubject(input.subject),
    branch: cleanStr(input.branch.trim() || 'General', 64),
    classLevel: sanitizeClassLevel(input.classLevel),
    neetUnit: cleanStr(input.neetUnit.trim() || 'New NMC NEET Syllabus', 120),
    linkedChapterId: cleanStr((input.linkedChapterId ?? '').trim(), 32),
    fileName: finalFileName,
    fileSizeBytes: clampInt(allBytes.byteLength, 1, 50000000),
    chunkCount: clampInt(totalChunks, 1, MAX_CHUNKS),
    status: 'published',
    updatedByUid: user.uid,
    updatedAtIso,
  };

  const metaPath = `shortNotePdfs/${safeNoteId}`;
  const metaRef = doc(db, 'shortNotePdfs', safeNoteId);
  let oldChunkCount = 0;
  let metaOp = OperationType.GET;

  try {
    await runWithTransientRetry(async () => {
      await runTransaction(db, async (tx) => {
        metaOp = OperationType.GET;
        const snap = await tx.get(metaRef);
        if (snap.exists()) {
          oldChunkCount = Number(snap.data()?.chunkCount) || 0;
          const existingCreatedAt = snap.data()?.createdAt ?? serverTimestamp();
          metaOp = OperationType.UPDATE;
          tx.set(metaRef, {
            ...metaRecord,
            createdAt: existingCreatedAt,
            updatedAt: serverTimestamp(),
          });
        } else {
          metaOp = OperationType.CREATE;
          tx.set(metaRef, {
            ...metaRecord,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      });
    });
  } catch (err) {
    handleFirestoreError(err, metaOp, metaPath);
  }

  // Clean up any leftover trailing chunks if previous upload had more chunks
  if (oldChunkCount > totalChunks) {
    for (let idx = totalChunks; idx < oldChunkCount; idx++) {
      const staleChunkId = `chunk_${String(idx).padStart(4, '0')}`;
      await deleteDoc(
        doc(db, 'shortNotePdfs', safeNoteId, 'chunks', staleChunkId)
      ).catch(() => undefined);
    }
  }

  // 3. Cache metadata & binary immediately in localStorage, memory & IndexedDB
  const cachedMetaMap = loadCachedShortNotePdfsMeta();
  cachedMetaMap[safeNoteId] = metaRecord;
  saveCachedShortNotePdfsMeta(cachedMetaMap);

  const blob = new Blob([cleanArrayBuffer], { type: 'application/pdf' });
  memoryBlobCache.set(safeNoteId, { updatedAtIso, blob });
  await writePdfToIdb(safeNoteId, updatedAtIso, cleanArrayBuffer);

  onProgress?.(100);
  return metaRecord;
}

export async function deleteShortNotePdfFromCloud(
  user: User,
  noteId: string
): Promise<void> {
  const isVerifiedAdmin = await refreshAdminVerificationIfNeeded(user);
  if (!isVerifiedAdmin) {
    throw new Error(
      'Your admin email (sahilmahmood109@gmail.com) must be verified to delete Short Note PDFs.'
    );
  }

  if (isFirestoreWriteQuotaExhausted()) {
    throw new Error(
      'Daily Firestore free-tier write quota limit reached (resets at midnight Pacific). Please try deleting after quota reset.',
    );
  }

  const safeNoteId = cleanStr(noteId.replace(/[^a-zA-Z0-9_-]/g, '-'), 64);
  if (!isValidId(safeNoteId, 64)) return;

  const chunksQuery = query(
    collection(db, 'shortNotePdfs', safeNoteId, 'chunks'),
    where('noteId', '==', safeNoteId)
  );
  const chunksSnap = await getDocs(chunksQuery).catch(() => null);
  if (chunksSnap) {
    await Promise.all(
      chunksSnap.docs.map((d) => deleteDoc(d.ref).catch(() => undefined))
    );
  }

  const metaPath = `shortNotePdfs/${safeNoteId}`;
  try {
    await deleteDoc(doc(db, 'shortNotePdfs', safeNoteId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, metaPath);
  }

  const cachedMap = loadCachedShortNotePdfsMeta();
  if (safeNoteId in cachedMap) {
    delete cachedMap[safeNoteId];
    saveCachedShortNotePdfsMeta(cachedMap);
  }
  memoryBlobCache.delete(safeNoteId);
  await deletePdfFromIdb(safeNoteId);
}

/**
 * Resolves the actual PDF Blob for viewing or downloading.
 * Uses 3-tier caching:
 *  1. In-memory Blob cache (0ms)
 *  2. Browser IndexedDB binary cache (~2ms, works offline, verified %PDF- header)
 *  3. Built-in generator (for default Mole Concept PDF) OR Firestore chunk assembly
 */
export async function resolveShortNotePdfBlob(
  meta: ShortNotePdfMeta,
  onProgress?: (percent: number) => void
): Promise<Blob> {
  const mem = memoryBlobCache.get(meta.noteId);
  if (mem && mem.updatedAtIso === meta.updatedAtIso) {
    onProgress?.(100);
    return mem.blob;
  }

  const idbBytes = await readPdfFromIdb(meta.noteId, meta.updatedAtIso);
  if (idbBytes) {
    const validCached = extractValidPdfBytes(new Uint8Array(idbBytes));
    if (validCached) {
      const cleanCachedBuf = validCached.buffer.slice(
        validCached.byteOffset,
        validCached.byteOffset + validCached.byteLength
      );
      const blob = new Blob([cleanCachedBuf], { type: 'application/pdf' });
      memoryBlobCache.set(meta.noteId, {
        updatedAtIso: meta.updatedAtIso,
        blob,
      });
      onProgress?.(100);
      return blob;
    }
    // Purge stale/corrupt IndexedDB entry so it re-downloads cleanly
    await deletePdfFromIdb(meta.noteId);
  }

  if (meta.isBuiltIn) {
    onProgress?.(35);
    const chapter = SHORT_NOTE_CHAPTERS.find((c) => c.id === meta.noteId);
    if (!chapter) {
      throw new Error('Short Note chapter template not found.');
    }
    const { buildShortNotePdfBlob } = await import('./shortNotesPdfGenerator');
    const { blob } = await buildShortNotePdfBlob(chapter);
    const buf = await blob.arrayBuffer();
    memoryBlobCache.set(meta.noteId, {
      updatedAtIso: meta.updatedAtIso,
      blob,
    });
    await writePdfToIdb(meta.noteId, meta.updatedAtIso, buf);
    onProgress?.(100);
    return blob;
  }

  await ensureFirestoreNetworkEnabled();
  onProgress?.(15);
  const chunksColPath = `shortNotePdfs/${meta.noteId}/chunks`;
  const q = query(
    collection(db, 'shortNotePdfs', meta.noteId, 'chunks'),
    where('noteId', '==', meta.noteId)
  );

  let snap;
  try {
    snap = await runWithTransientRetry(() => getDocs(q), 2);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, chunksColPath);
  }

  if (snap.empty) {
    throw new Error('PDF file chunks were not found on server. Please ask admin to re-upload this PDF.');
  }

  onProgress?.(65);
  const partsByIndex = new Map<number, Uint8Array>();

  snap.forEach((docSnap) => {
    const d = docSnap.data();
    const b64 = String(d.dataBase64 || '');
    if (!b64) return;
    const chunkIndex = Number(d.chunkIndex);
    if (!Number.isInteger(chunkIndex) || chunkIndex < 0) return;
    // Ignore stale leftover chunks beyond expected chunkCount
    if (meta.chunkCount > 0 && chunkIndex >= meta.chunkCount) return;
    partsByIndex.set(chunkIndex, base64ToUint8(b64));
  });

  const expectedChunks = Math.max(1, meta.chunkCount || partsByIndex.size);
  if (partsByIndex.size < expectedChunks) {
    throw new Error(
      `This PDF upload is incomplete (${partsByIndex.size}/${expectedChunks} chunks found). Please use "Replace PDF" to re-upload it.`
    );
  }

  const parts: Uint8Array[] = [];
  let totalBytes = 0;
  for (let i = 0; i < expectedChunks; i++) {
    const chunkBytes = partsByIndex.get(i);
    if (!chunkBytes) {
      throw new Error(
        `Missing PDF data chunk #${i + 1}. Please use "Replace PDF" to re-upload this PDF.`
      );
    }
    parts.push(chunkBytes);
    totalBytes += chunkBytes.byteLength;
  }

  const combined = new Uint8Array(totalBytes);
  let offset = 0;
  for (const part of parts) {
    combined.set(part, offset);
    offset += part.byteLength;
  }

  const validCombined = extractValidPdfBytes(combined);
  if (!validCombined) {
    throw new Error(
      'The stored PDF data is corrupted (missing %PDF- header). Please use "Replace PDF" to re-upload.'
    );
  }

  onProgress?.(90);
  const arrayBuffer = validCombined.buffer.slice(
    validCombined.byteOffset,
    validCombined.byteOffset + validCombined.byteLength
  );
  const blob = new Blob([arrayBuffer], { type: 'application/pdf' });

  memoryBlobCache.set(meta.noteId, {
    updatedAtIso: meta.updatedAtIso,
    blob,
  });
  await writePdfToIdb(meta.noteId, meta.updatedAtIso, arrayBuffer);
  onProgress?.(100);
  return blob;
}

export async function triggerShortNotePdfDownload(
  meta: ShortNotePdfMeta,
  onProgress?: (percent: number) => void
): Promise<string> {
  const blob = await resolveShortNotePdfBlob(meta, onProgress);
  const filename = meta.fileName.toLowerCase().endsWith('.pdf')
    ? meta.fileName
    : `${meta.fileName}.pdf`;

  if (
    Capacitor.isNativePlatform() &&
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function'
  ) {
    try {
      const pdfFile = new File([blob], filename, { type: 'application/pdf' });
      if (
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [pdfFile] })
      ) {
        await navigator.share({
          title: `${meta.title} Short Notes`,
          files: [pdfFile],
        });
        return filename;
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return filename;
      }
    }
  }

  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = filename;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 20000);
  }

  return filename;
}

export function formatPdfFileSize(bytes: number): string {
  if (!bytes || bytes <= 0) return 'PDF';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
}
