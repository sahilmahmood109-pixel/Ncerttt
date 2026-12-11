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
  OperationType,
  db,
  handleFirestoreError,
  isFirestoreWriteQuotaExhausted,
} from '../firebase';
import { BioVoiceName } from '../data/biologyAudioScripts';
import {
  ensureAdminRecordInCloud,
  refreshAdminVerificationIfNeeded,
} from './cloudSync';
import {
  VoiceHighlightCue,
  buildBioVoiceCacheKey,
  deleteCachedBioPageVoice,
  getCachedBioPageVoice,
  saveCachedBioPageVoice,
} from './bioVoiceCache';

// 480 KB raw binary -> ~655 KB base64 (safely under 800 KB Firestore rule & 1 MiB doc limit)
const RAW_BYTES_PER_CHUNK = 480 * 1024;
const MAX_CHUNKS = 60;
const MAX_AUDIO_BYTES = 24 * 1024 * 1024;
const META_CACHE_STORAGE_KEY = 'kyn_published_bio_audio_meta_v1';

const VALID_VOICES = new Set<BioVoiceName>(['Kore', 'Puck', 'Charon', 'Zephyr']);

export interface PublishedBioPageAudioMeta {
  audioId: string;
  chapterId: string;
  pageNumber: number;
  voiceName: BioVoiceName;
  mimeType: string;
  script: string;
  cues: VoiceHighlightCue[];
  durationSec: number;
  fileSizeBytes: number;
  chunkCount: number;
  status: 'published';
  updatedByUid: string;
  updatedAtIso: string;
}

export interface PublishBioPageAudioInput {
  chapterId: string;
  pageNumber: number;
  voiceName: BioVoiceName;
  mimeType: string;
  script: string;
  cues: VoiceHighlightCue[];
  durationSec: number;
  audioBlob: Blob;
}

export interface LoadedPublishedBioAudio {
  audioBlob: Blob;
  script: string;
  cues: VoiceHighlightCue[];
  voiceName: BioVoiceName;
  mimeType: string;
  durationSec: number;
  updatedAtIso: string;
  fromLocalCache: boolean;
}

function cleanStr(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.slice(0, maxLen);
}

function clampInt(val: unknown, min: number, max: number): number {
  const n = typeof val === 'number' && Number.isFinite(val) ? Math.round(val) : min;
  return Math.max(min, Math.min(max, n));
}

function isValidId(val: string, maxLen = 96): boolean {
  return val.length >= 1 && val.length <= maxLen && /^[a-zA-Z0-9_-]+$/.test(val);
}

function sanitizeVoiceName(raw: unknown): BioVoiceName {
  if (typeof raw === 'string' && VALID_VOICES.has(raw as BioVoiceName)) {
    return raw as BioVoiceName;
  }
  return 'Kore';
}

export function sanitizeVoiceCuesList(raw: unknown): VoiceHighlightCue[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => {
      if (!item || typeof item !== 'object') return null;
      const r = item as Record<string, unknown>;
      const startFrac =
        typeof r.startFrac === 'number' && Number.isFinite(r.startFrac) ? r.startFrac : -1;
      const endFrac =
        typeof r.endFrac === 'number' && Number.isFinite(r.endFrac) ? r.endFrac : -1;
      const anchorQuote = typeof r.anchorQuote === 'string' ? r.anchorQuote.trim() : '';
      const spokenText = typeof r.spokenText === 'string' ? r.spokenText.trim() : '';
      if (startFrac < 0 || endFrac <= startFrac || !spokenText) return null;

      const lineStart =
        typeof r.lineStart === 'number' && Number.isInteger(r.lineStart) && r.lineStart >= 1
          ? r.lineStart
          : undefined;
      const lineEnd =
        typeof r.lineEnd === 'number' && Number.isInteger(r.lineEnd) && r.lineEnd >= 1
          ? r.lineEnd
          : lineStart;
      const startSec =
        typeof r.startSec === 'number' && Number.isFinite(r.startSec) && r.startSec >= 0
          ? r.startSec
          : undefined;
      const endSec =
        typeof r.endSec === 'number' && Number.isFinite(r.endSec) && r.endSec > (startSec ?? 0)
          ? r.endSec
          : undefined;

      const cue: VoiceHighlightCue = {
        startFrac,
        endFrac,
        anchorQuote,
        spokenText,
      };
      if (startSec !== undefined && endSec !== undefined) {
        cue.startSec = startSec;
        cue.endSec = endSec;
      }
      if (lineStart !== undefined) {
        cue.lineStart = lineStart;
        cue.lineEnd = Math.max(lineStart, lineEnd ?? lineStart);
      }
      return cue;
    })
    .filter((c): c is VoiceHighlightCue => Boolean(c));
}

export function buildBioAudioDocId(chapterId: string, pageNumber: number): string {
  const safeChapter = chapterId
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .slice(0, 64);
  const safePage = Math.max(1, Math.min(500, Math.round(pageNumber)));
  return `${safeChapter}_p${safePage}`.slice(0, 96);
}

function uint8ToBase64(bytes: Uint8Array): string {
  let binary = '';
  const step = 0x8000;
  for (let i = 0; i < bytes.length; i += step) {
    const slice = bytes.subarray(i, Math.min(i + step, bytes.length));
    binary += String.fromCharCode(...slice);
  }
  return window.btoa(binary);
}

function base64ToUint8(base64: string): Uint8Array {
  const binary = window.atob(base64);
  const len = binary.length;
  const out = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

function loadCachedPublishedMetaMap(): Record<string, PublishedBioPageAudioMeta> {
  try {
    const raw = window.localStorage.getItem(META_CACHE_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return parsed as Record<string, PublishedBioPageAudioMeta>;
    }
  } catch {
    // ignore storage errors
  }
  return {};
}

function saveCachedPublishedMetaMap(map: Record<string, PublishedBioPageAudioMeta>): void {
  try {
    window.localStorage.setItem(META_CACHE_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore quota errors
  }
}

function parseCuesJson(raw: unknown): VoiceHighlightCue[] {
  if (typeof raw !== 'string' || !raw.trim()) return [];
  try {
    return sanitizeVoiceCuesList(JSON.parse(raw));
  } catch {
    return [];
  }
}

/**
 * Live Firestore subscription to all admin-published Biology page voice explanations.
 * Emits cached metadata immediately for 0ms startup, then updates in real time whenever
 * the admin publishes, updates, or unpublishes any page audio.
 */
export function subscribePublishedBioPageAudioMeta(
  onUpdate: (metaByAudioId: Record<string, PublishedBioPageAudioMeta>) => void,
  onError?: (err: Error) => void,
): () => void {
  const cached = loadCachedPublishedMetaMap();
  if (Object.keys(cached).length > 0) {
    onUpdate(cached);
  }

  const q = query(collection(db, 'bioPageAudio'), where('status', '==', 'published'));

  return onSnapshot(
    q,
    (snap) => {
      const nextMap: Record<string, PublishedBioPageAudioMeta> = {};
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        const audioId = String(d.audioId || docSnap.id);
        const chapterId = String(d.chapterId || '');
        const pageNumber = Number(d.pageNumber) || 0;
        if (!audioId || !chapterId || pageNumber < 1) return;

        nextMap[audioId] = {
          audioId,
          chapterId,
          pageNumber,
          voiceName: sanitizeVoiceName(d.voiceName),
          mimeType: String(d.mimeType || 'audio/wav'),
          script: String(d.script || ''),
          cues: parseCuesJson(d.cuesJson),
          durationSec: Number(d.durationSec) || 0,
          fileSizeBytes: Number(d.fileSizeBytes) || 0,
          chunkCount: Number(d.chunkCount) || 1,
          status: 'published',
          updatedByUid: String(d.updatedByUid || ''),
          updatedAtIso: String(d.updatedAtIso || ''),
        };
      });

      saveCachedPublishedMetaMap(nextMap);
      onUpdate(nextMap);
    },
    (err) => {
      if (onError) {
        onError(err instanceof Error ? err : new Error(String(err)));
      }
    },
  );
}

// Track active downloads so rapid re-renders never double-fetch chunks
const inflightDownloads = new Map<string, Promise<LoadedPublishedBioAudio>>();

/**
 * Downloads (or loads from local IndexedDB cache) an admin-published Biology page audio.
 * Zero Gemini API calls or tokens are ever spent by students!
 */
export async function fetchPublishedBioPageAudio(
  meta: PublishedBioPageAudioMeta,
): Promise<LoadedPublishedBioAudio> {
  const cacheTag = `${meta.audioId}::${meta.updatedAtIso}`;

  // 1. Fast path: local IndexedDB cache matches exact published version timestamp
  const cached = await getCachedBioPageVoice(meta.chapterId, meta.pageNumber, meta.voiceName);
  if (
    cached &&
    cached.audioBlob instanceof Blob &&
    cached.audioBlob.size > 44 &&
    cached.updatedAtIso === meta.updatedAtIso
  ) {
    return {
      audioBlob: cached.audioBlob,
      script: meta.script || cached.script,
      cues: meta.cues.length > 0 ? meta.cues : sanitizeVoiceCuesList(cached.cues),
      voiceName: meta.voiceName,
      mimeType: meta.mimeType || cached.mimeType || 'audio/wav',
      durationSec: meta.durationSec,
      updatedAtIso: meta.updatedAtIso,
      fromLocalCache: true,
    };
  }

  const existingPromise = inflightDownloads.get(cacheTag);
  if (existingPromise) {
    return existingPromise;
  }

  const downloadPromise = (async (): Promise<LoadedPublishedBioAudio> => {
    const chunksColPath = `bioPageAudio/${meta.audioId}/chunks`;
    const chunksQuery = query(
      collection(db, 'bioPageAudio', meta.audioId, 'chunks'),
      where('audioId', '==', meta.audioId),
    );

    let snap;
    try {
      snap = await getDocs(chunksQuery);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, chunksColPath);
    }

    const chunkDocs: Array<{ chunkIndex: number; dataBase64: string }> = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      if (typeof d.dataBase64 === 'string' && d.dataBase64.length > 0) {
        chunkDocs.push({
          chunkIndex: Number(d.chunkIndex) || 0,
          dataBase64: d.dataBase64,
        });
      }
    });

    if (chunkDocs.length === 0) {
      throw new Error('Published audio chunks were not found for this page yet.');
    }

    chunkDocs.sort((a, b) => a.chunkIndex - b.chunkIndex);
    const arrays = chunkDocs.map((c) => base64ToUint8(c.dataBase64));
    const totalLen = arrays.reduce((sum, arr) => sum + arr.byteLength, 0);
    const merged = new Uint8Array(totalLen);
    let offset = 0;
    for (const arr of arrays) {
      merged.set(arr, offset);
      offset += arr.byteLength;
    }

    const mimeType = meta.mimeType || 'audio/wav';
    const audioBlob = new Blob([merged], { type: mimeType });

    // Cache locally in IndexedDB for instant offline/repeat playback
    await saveCachedBioPageVoice({
      cacheKey: buildBioVoiceCacheKey(meta.chapterId, meta.pageNumber, meta.voiceName),
      chapterId: meta.chapterId,
      pageNumber: meta.pageNumber,
      voiceName: meta.voiceName,
      script: meta.script,
      cues: meta.cues,
      audioBlob,
      mimeType,
      updatedAt: Date.now(),
      updatedAtIso: meta.updatedAtIso,
    });

    return {
      audioBlob,
      script: meta.script,
      cues: meta.cues,
      voiceName: meta.voiceName,
      mimeType,
      durationSec: meta.durationSec,
      updatedAtIso: meta.updatedAtIso,
      fromLocalCache: false,
    };
  })();

  inflightDownloads.set(cacheTag, downloadPromise);
  try {
    return await downloadPromise;
  } finally {
    inflightDownloads.delete(cacheTag);
  }
}

/**
 * Admin-only: Publishes a generated Biology page Hinglish audio + line-sync cues
 * globally to Firestore so all students immediately play it with zero Gemini token usage.
 */
export async function publishBioPageAudioToCloud(
  user: User,
  input: PublishBioPageAudioInput,
  onProgress?: (percent: number) => void,
): Promise<PublishedBioPageAudioMeta> {
  const isVerifiedAdmin = await refreshAdminVerificationIfNeeded(user);
  if (!isVerifiedAdmin) {
    throw new Error(
      'Only the verified admin account (sahilmahmood109@gmail.com) can publish live Biology page audio.',
    );
  }

  await ensureAdminRecordInCloud(user).catch(() => undefined);

  const safeChapterId = cleanStr(
    input.chapterId.trim().replace(/[^a-zA-Z0-9_-]/g, '-'),
    64,
  );
  const safePage = clampInt(input.pageNumber, 1, 500);
  const audioId = buildBioAudioDocId(safeChapterId, safePage);
  if (!isValidId(audioId, 96) || !isValidId(safeChapterId, 64)) {
    throw new Error('Invalid chapter or page identifier for publishing audio.');
  }

  const arrayBuffer = await input.audioBlob.arrayBuffer();
  const allBytes = new Uint8Array(arrayBuffer);
  if (allBytes.byteLength <= 44) {
    throw new Error('Generated audio payload is empty.');
  }
  if (allBytes.byteLength > MAX_AUDIO_BYTES) {
    throw new Error('Audio file exceeds 24 MB cloud limit.');
  }

  const totalChunks = Math.max(1, Math.ceil(allBytes.byteLength / RAW_BYTES_PER_CHUNK));
  if (totalChunks > MAX_CHUNKS) {
    throw new Error('Audio file has too many chunks to publish.');
  }

  if (isFirestoreWriteQuotaExhausted()) {
    throw new Error(
      'Daily Firestore free-tier write quota limit reached (resets at midnight Pacific). Please try publishing after quota reset.',
    );
  }

  onProgress?.(8);

  // 1. Upload binary audio chunks in small parallel batches
  let completedChunks = 0;
  const chunkIndices = Array.from({ length: totalChunks }, (_, i) => i);
  const BATCH_SIZE = 3;

  for (let i = 0; i < chunkIndices.length; i += BATCH_SIZE) {
    const slice = chunkIndices.slice(i, i + BATCH_SIZE);
    await Promise.all(
      slice.map(async (chunkIndex) => {
        const start = chunkIndex * RAW_BYTES_PER_CHUNK;
        const end = Math.min(allBytes.byteLength, start + RAW_BYTES_PER_CHUNK);
        const subBytes = allBytes.subarray(start, end);
        const dataBase64 = uint8ToBase64(subBytes);
        const chunkId = `chunk_${String(chunkIndex).padStart(4, '0')}`;
        const chunkPath = `bioPageAudio/${audioId}/chunks/${chunkId}`;
        const chunkRef = doc(db, 'bioPageAudio', audioId, 'chunks', chunkId);

        let op = OperationType.GET;
        try {
          await runTransaction(db, async (tx) => {
            op = OperationType.GET;
            const snap = await tx.get(chunkRef);
            if (snap.exists()) {
              const existingCreatedAt = snap.data()?.createdAt ?? serverTimestamp();
              op = OperationType.UPDATE;
              tx.set(chunkRef, {
                audioId,
                chunkId,
                chunkIndex,
                dataBase64,
                createdAt: existingCreatedAt,
                updatedAt: serverTimestamp(),
              });
            } else {
              op = OperationType.CREATE;
              tx.set(chunkRef, {
                audioId,
                chunkId,
                chunkIndex,
                dataBase64,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
              });
            }
          });
        } catch (err) {
          handleFirestoreError(err, op, chunkPath);
        }

        completedChunks += 1;
        const pct = Math.min(90, Math.round(8 + (completedChunks / totalChunks) * 82));
        onProgress?.(pct);
      }),
    );
  }

  // 2. Write/update parent metadata doc
  const updatedAtIso = cleanStr(new Date().toISOString(), 40);
  const voiceName = sanitizeVoiceName(input.voiceName);
  const mimeType = cleanStr(input.mimeType || 'audio/wav', 64) || 'audio/wav';
  const script = cleanStr(input.script.trim() || 'NCERT Biology Explanation', 8000);
  const safeCues = sanitizeVoiceCuesList(input.cues);
  let cuesJson = JSON.stringify(safeCues);
  if (cuesJson.length > 59000) {
    cuesJson = JSON.stringify(safeCues.slice(0, 20));
  }

  const metaDocPayload = {
    audioId,
    chapterId: safeChapterId,
    pageNumber: safePage,
    voiceName,
    mimeType,
    script,
    cuesJson,
    durationSec: clampInt(input.durationSec, 0, 1800),
    fileSizeBytes: clampInt(allBytes.byteLength, 1, 25000000),
    chunkCount: clampInt(totalChunks, 1, MAX_CHUNKS),
    status: 'published' as const,
    updatedByUid: user.uid,
    updatedAtIso,
  };

  const metaPath = `bioPageAudio/${audioId}`;
  const metaRef = doc(db, 'bioPageAudio', audioId);
  let oldChunkCount = 0;
  let metaOp = OperationType.GET;

  try {
    await runTransaction(db, async (tx) => {
      metaOp = OperationType.GET;
      const snap = await tx.get(metaRef);
      if (snap.exists()) {
        oldChunkCount = Number(snap.data()?.chunkCount) || 0;
        const existingCreatedAt = snap.data()?.createdAt ?? serverTimestamp();
        metaOp = OperationType.UPDATE;
        tx.set(metaRef, {
          ...metaDocPayload,
          createdAt: existingCreatedAt,
          updatedAt: serverTimestamp(),
        });
      } else {
        metaOp = OperationType.CREATE;
        tx.set(metaRef, {
          ...metaDocPayload,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    });
  } catch (err) {
    handleFirestoreError(err, metaOp, metaPath);
  }

  // Clean up leftover trailing chunks if an older version had more chunks
  if (oldChunkCount > totalChunks) {
    for (let idx = totalChunks; idx < oldChunkCount; idx++) {
      const staleChunkId = `chunk_${String(idx).padStart(4, '0')}`;
      await deleteDoc(doc(db, 'bioPageAudio', audioId, 'chunks', staleChunkId)).catch(
        () => undefined,
      );
    }
  }

  const metaResult: PublishedBioPageAudioMeta = {
    audioId,
    chapterId: safeChapterId,
    pageNumber: safePage,
    voiceName,
    mimeType,
    script,
    cues: safeCues,
    durationSec: metaDocPayload.durationSec,
    fileSizeBytes: metaDocPayload.fileSizeBytes,
    chunkCount: metaDocPayload.chunkCount,
    status: 'published',
    updatedByUid: user.uid,
    updatedAtIso,
  };

  // Cache metadata + binary locally immediately
  const cachedMap = loadCachedPublishedMetaMap();
  cachedMap[audioId] = metaResult;
  saveCachedPublishedMetaMap(cachedMap);

  await saveCachedBioPageVoice({
    cacheKey: buildBioVoiceCacheKey(safeChapterId, safePage, voiceName),
    chapterId: safeChapterId,
    pageNumber: safePage,
    voiceName,
    script,
    cues: safeCues,
    audioBlob: input.audioBlob,
    mimeType,
    updatedAt: Date.now(),
    updatedAtIso,
  });

  onProgress?.(100);
  return metaResult;
}

/**
 * Admin-only: Removes a published Biology page audio and its binary chunks from Firestore.
 */
export async function deletePublishedBioPageAudioFromCloud(
  user: User,
  chapterId: string,
  pageNumber: number,
  voiceName: BioVoiceName,
): Promise<void> {
  const isVerifiedAdmin = await refreshAdminVerificationIfNeeded(user);
  if (!isVerifiedAdmin) {
    throw new Error('Only the verified admin can unpublish Biology page audio.');
  }

  if (isFirestoreWriteQuotaExhausted()) {
    throw new Error(
      'Daily Firestore free-tier write quota limit reached (resets at midnight Pacific). Please try deleting after quota reset.',
    );
  }

  const audioId = buildBioAudioDocId(chapterId, pageNumber);
  const chunksQuery = query(
    collection(db, 'bioPageAudio', audioId, 'chunks'),
    where('audioId', '==', audioId),
  );

  try {
    const snap = await getDocs(chunksQuery);
    await Promise.all(
      snap.docs.map((d) =>
        deleteDoc(doc(db, 'bioPageAudio', audioId, 'chunks', d.id)).catch(() => undefined),
      ),
    );
  } catch {
    // proceed to parent delete
  }

  try {
    await deleteDoc(doc(db, 'bioPageAudio', audioId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `bioPageAudio/${audioId}`);
  }

  const cachedMap = loadCachedPublishedMetaMap();
  delete cachedMap[audioId];
  saveCachedPublishedMetaMap(cachedMap);
  await deleteCachedBioPageVoice(chapterId, pageNumber, voiceName);
}
