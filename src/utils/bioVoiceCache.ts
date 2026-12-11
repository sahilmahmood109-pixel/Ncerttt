import { BioVoiceName } from '../data/biologyAudioScripts';

const DB_NAME = 'know_your_ncert_bio_voice_v1';
const STORE_NAME = 'page_audio';
const DB_VERSION = 1;
const MAX_CACHED_ENTRIES = 80;

export interface VoiceHighlightCue {
  /** Normalized 0..1 start position along audio duration */
  startFrac: number;
  /** Normalized 0..1 end position along audio duration */
  endFrac: number;
  /** Exact start time in seconds measured directly from synthesized MP3 frames (zero drift) */
  startSec?: number;
  /** Exact end time in seconds measured directly from synthesized MP3 frames (zero drift) */
  endSec?: number;
  /** Exact 1-based visual line index start on the NCERT PDF page */
  lineStart?: number;
  /** Exact 1-based visual line index end on the NCERT PDF page */
  lineEnd?: number;
  /** Short verbatim snippet from the NCERT PDF page being explained */
  anchorQuote: string;
  /** Hinglish spoken explanation corresponding to this segment */
  spokenText: string;
}

export interface CachedBioPageVoice {
  cacheKey: string;
  chapterId: string;
  pageNumber: number;
  voiceName: BioVoiceName;
  script: string;
  cues?: VoiceHighlightCue[];
  audioBlob: Blob;
  mimeType: string;
  updatedAt: number;
  /** ISO timestamp from Firestore published version so students auto-refresh when admin updates a page */
  updatedAtIso?: string;
}

export function buildBioVoiceCacheKey(
  chapterId: string,
  pageNumber: number,
  voiceName: BioVoiceName,
): string {
  return `${chapterId}::p${pageNumber}::${voiceName}`;
}

let cachedVoiceDbPromise: Promise<IDBDatabase | null> | null = null;

function openVoiceDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  if (cachedVoiceDbPromise) return cachedVoiceDbPromise;

  cachedVoiceDbPromise = new Promise((resolve) => {
    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'cacheKey' });
          store.createIndex('updatedAt', 'updatedAt', { unique: false });
        }
      };
      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => {
          db.close();
          cachedVoiceDbPromise = null;
        };
        db.onclose = () => {
          cachedVoiceDbPromise = null;
        };
        resolve(db);
      };
      request.onerror = () => {
        cachedVoiceDbPromise = null;
        resolve(null);
      };
    } catch {
      cachedVoiceDbPromise = null;
      resolve(null);
    }
  });
  return cachedVoiceDbPromise;
}

export async function getCachedBioPageVoice(
  chapterId: string,
  pageNumber: number,
  voiceName: BioVoiceName,
): Promise<CachedBioPageVoice | null> {
  const db = await openVoiceDb();
  if (!db) return null;
  const key = buildBioVoiceCacheKey(chapterId, pageNumber, voiceName);

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => {
        const record = req.result as CachedBioPageVoice | undefined;
        if (record && record.audioBlob instanceof Blob && record.audioBlob.size > 44) {
          resolve(record);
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

export async function listCachedPagesForChapter(
  chapterId: string,
  voiceName: BioVoiceName,
): Promise<number[]> {
  const db = await openVoiceDb();
  if (!db) return [];

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAllKeys();
      req.onsuccess = () => {
        const keys = (req.result as string[]) || [];
        const prefix = `${chapterId}::p`;
        const suffix = `::${voiceName}`;
        const pages: number[] = [];
        for (const k of keys) {
          if (typeof k === 'string' && k.startsWith(prefix) && k.endsWith(suffix)) {
            const middle = k.slice(prefix.length, k.length - suffix.length);
            const num = Number(middle);
            if (Number.isInteger(num) && num > 0) {
              pages.push(num);
            }
          }
        }
        resolve(pages);
      };
      req.onerror = () => resolve([]);
    } catch {
      resolve([]);
    }
  });
}

export async function saveCachedBioPageVoice(entry: CachedBioPageVoice): Promise<void> {
  const db = await openVoiceDb();
  if (!db) return;

  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(entry);

      // Prune oldest entries if cache grows beyond limit
      const countReq = store.count();
      countReq.onsuccess = () => {
        const count = countReq.result;
        if (count > MAX_CACHED_ENTRIES) {
          const excess = count - MAX_CACHED_ENTRIES;
          let removed = 0;
          const idx = store.index('updatedAt');
          const cursorReq = idx.openCursor();
          cursorReq.onsuccess = () => {
            const cursor = cursorReq.result;
            if (cursor && removed < excess) {
              cursor.delete();
              removed++;
              cursor.continue();
            }
          };
        }
      };

      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function deleteCachedBioPageVoice(
  chapterId: string,
  pageNumber: number,
  voiceName: BioVoiceName,
): Promise<void> {
  const db = await openVoiceDb();
  if (!db) return;
  const key = buildBioVoiceCacheKey(chapterId, pageNumber, voiceName);

  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export function base64ToAudioBlob(base64: string, mimeType = 'audio/wav'): Blob {
  const binaryStr = window.atob(base64);
  const len = binaryStr.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryStr.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}
