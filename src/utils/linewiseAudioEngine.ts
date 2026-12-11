import {
  AudioEngineKind,
  AudioPhase,
  LineWiseStaticAudioManifestItem,
  LineWiseVoiceId,
} from '../types/linewise';
import { postApiJson, requestApiJson, resolveApiUrl } from './apiUrl';

const DB_NAME = 'ncert_linewise_audio_v1';
const STORE_NAME = 'clips';
const DB_VERSION = 1;

interface CachedAudioClip {
  key: string;
  textHash: string;
  blob: Blob;
  mimeType: string;
  engine?: AudioEngineKind;
  createdAt: number;
}

interface TtsApiResponse {
  audioBase64?: string;
  audioUrl?: string;
  mimeType?: string;
  engine?: string;
  speaker?: string;
  cached?: boolean;
  manifestEntry?: LineWiseStaticAudioManifestItem;
  error?: string;
  quotaExhausted?: boolean;
}

let dbPromise: Promise<IDBDatabase | null> | null = null;
const inFlightRequests = new Map<string, Promise<{ blob: Blob; engine: AudioEngineKind } | null>>();
let serverTtsCooldownUntil = 0;

// In-memory cache of `/assets/linewise-audio/manifest.json` (Generate Once, Cache Forever)
let staticManifestItems: Record<string, LineWiseStaticAudioManifestItem> = {};
let staticManifestLoaded = false;
let staticManifestPromise: Promise<Record<string, LineWiseStaticAudioManifestItem>> | null = null;
let sarvamServerConfigured = true;

export function computeLineWiseTextHash(text: string): string {
  const clean = text.trim();
  let hash = 2166136261;
  for (let i = 0; i < clean.length; i++) {
    hash ^= clean.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function sanitizeSegment(raw: string, maxLen: number): string {
  return raw
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, maxLen);
}

/**
 * Matches server-side `buildLineWiseClipId` in `serverLineWiseAudioStore.ts`
 * so the browser can hit `/assets/linewise-audio/{clipId}.mp3` directly with ZERO API calls.
 */
export function buildClientStaticClipId(
  chapterId: string,
  blockId: string,
  phase: AudioPhase,
  voiceName: LineWiseVoiceId
): string {
  const safeChapter = sanitizeSegment(chapterId || 'chapter', 48) || 'chapter';
  const safeBlock = sanitizeSegment(blockId || 'clip', 32) || 'clip';
  const safeVoice = sanitizeSegment(voiceName || 'Kore', 16) || 'Kore';
  return `${safeChapter}__${safeBlock}__${phase}__${safeVoice}`.slice(0, 120);
}

export function makeAudioCacheKey(
  chapterId: string,
  blockId: string,
  phase: AudioPhase,
  voiceName: LineWiseVoiceId = 'Kore'
): string {
  return `${chapterId}_${blockId}_${phase}_${voiceName}`;
}

export function isSarvamConfiguredOnServer(): boolean {
  return sarvamServerConfigured;
}

export function getLoadedStaticManifestItems(): Record<string, LineWiseStaticAudioManifestItem> {
  return staticManifestItems;
}

/**
 * Loads the permanent static LineWise audio manifest (zero Firestore reads).
 */
export async function loadLineWiseAudioManifest(
  forceRefresh = false
): Promise<Record<string, LineWiseStaticAudioManifestItem>> {
  if (staticManifestLoaded && !forceRefresh) {
    return staticManifestItems;
  }
  if (staticManifestPromise && !forceRefresh) {
    return staticManifestPromise;
  }

  staticManifestPromise = (async () => {
    try {
      const apiRes = await requestApiJson<{
        items?: Record<string, LineWiseStaticAudioManifestItem>;
        sarvamConfigured?: boolean;
      }>('GET', '/api/linewise/audio-manifest', { timeoutMs: 8000 });
      if (apiRes.ok && apiRes.data?.items && typeof apiRes.data.items === 'object') {
        staticManifestItems = apiRes.data.items;
        if (typeof apiRes.data.sarvamConfigured === 'boolean') {
          sarvamServerConfigured = apiRes.data.sarvamConfigured;
        }
        staticManifestLoaded = true;
        return staticManifestItems;
      }
    } catch {
      // try direct static JSON fallback
    }

    try {
      const url = resolveApiUrl(`/assets/linewise-audio/manifest.json?v=${Date.now()}`);
      const res = await fetch(url, { cache: 'no-store' });
      if (res.ok) {
        const json = (await res.json()) as {
          items?: Record<string, LineWiseStaticAudioManifestItem>;
        };
        if (json?.items && typeof json.items === 'object') {
          staticManifestItems = json.items;
          staticManifestLoaded = true;
        }
      }
    } catch {
      // manifest may not exist yet before first clip is generated
    }

    staticManifestLoaded = true;
    return staticManifestItems;
  })().finally(() => {
    staticManifestPromise = null;
  });

  return staticManifestPromise;
}

function openAudioDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  if (dbPromise) return dbPromise;

  dbPromise = new Promise<IDBDatabase | null>((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });

  return dbPromise;
}

async function readCachedClip(
  key: string,
  expectedHash: string
): Promise<{ blob: Blob; engine: AudioEngineKind } | null> {
  const db = await openAudioDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => {
        const record = req.result as CachedAudioClip | undefined;
        if (record && record.textHash === expectedHash && record.blob instanceof Blob) {
          resolve({
            blob: record.blob,
            engine: record.engine === 'sarvam-ai' || record.engine === 'sarvam-cached'
              ? 'sarvam-cached'
              : 'cached',
          });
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

async function writeCachedClip(record: CachedAudioClip): Promise<void> {
  const db = await openAudioDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

function base64ToBlob(base64: string, mimeType: string): Blob {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType || 'audio/mpeg' });
}

function normalizeServerEngine(rawEngine?: string, cached?: boolean): AudioEngineKind {
  if (rawEngine === 'sarvam-cached') return 'sarvam-cached';
  if (rawEngine === 'sarvam-ai') return cached ? 'sarvam-cached' : 'sarvam-ai';
  if (rawEngine === 'gemini-tts') return cached ? 'cached' : 'gemini-tts';
  return cached ? 'cached' : 'sarvam-ai';
}

/**
 * Resolves a block phase audio clip via 3-level "Generate Once, Cache Forever" pipeline:
 * 1) Local IndexedDB (0ms offline replay)
 * 2) Permanent Static MP3 CDN (`/assets/linewise-audio/{clipId}.mp3`, 0 API calls!)
 * 3) Server Sarvam AI Bulbul synthesis (auto-saves permanent MP3 for all future users) -> Gemini fallback
 */
export async function resolveLineWiseTtsBlob(params: {
  chapterId: string;
  blockId: string;
  phase: AudioPhase;
  voiceName?: LineWiseVoiceId;
  text: string;
  signal?: AbortSignal;
}): Promise<{ blob: Blob; engine: AudioEngineKind } | null> {
  const cleanText = params.text.trim();
  if (!cleanText) return null;

  const voiceName: LineWiseVoiceId = params.voiceName || 'Kore';
  const dbKey = makeAudioCacheKey(params.chapterId, params.blockId, params.phase, voiceName);
  const textHash = computeLineWiseTextHash(cleanText);

  // 1) Local IndexedDB hit
  const idbHit = await readCachedClip(dbKey, textHash);
  if (idbHit) {
    return idbHit;
  }

  // Ensure static manifest is loaded once
  if (!staticManifestLoaded) {
    await loadLineWiseAudioManifest();
  }

  // 2) Permanent Static MP3 hit (ZERO API calls, ZERO billing!)
  const clipId = buildClientStaticClipId(params.chapterId, params.blockId, params.phase, voiceName);
  const manifestHit = staticManifestItems[clipId];
  if (manifestHit && manifestHit.textHash === textHash && manifestHit.audioUrl) {
    try {
      const staticUrl = resolveApiUrl(
        `${manifestHit.audioUrl}?v=${encodeURIComponent(manifestHit.updatedAtIso || textHash)}`
      );
      const res = await fetch(staticUrl, { signal: params.signal });
      if (res.ok) {
        const blob = await res.blob();
        if (blob.size >= 128) {
          const engine: AudioEngineKind = (manifestHit.ttsEngine || '').toLowerCase().includes('sarvam')
            ? 'sarvam-cached'
            : 'cached';
          await writeCachedClip({
            key: dbKey,
            textHash,
            blob,
            mimeType: manifestHit.mimeType || blob.type || 'audio/mpeg',
            engine,
            createdAt: Date.now(),
          });
          return { blob, engine };
        }
      }
    } catch {
      // fall through to API generation
    }
  }

  if (Date.now() < serverTtsCooldownUntil) {
    return null;
  }

  const inflightKey = `${dbKey}::${textHash}`;
  const existingPromise = inFlightRequests.get(inflightKey);
  if (existingPromise) {
    return existingPromise;
  }

  // 3) Server Sarvam AI Bulbul synthesis (permanently saves MP3 on server!)
  const requestPromise = (async () => {
    try {
      const res = await postApiJson<TtsApiResponse>(
        '/api/linewise/tts',
        {
          text: cleanText,
          phase: params.phase,
          voiceName,
          chapterId: params.chapterId,
          blockId: params.blockId,
        },
        {
          signal: params.signal,
          timeoutMs: 32000,
        }
      );

      if (!res.ok || !res.data?.audioBase64) {
        if (res.status === 429 || res.data?.quotaExhausted) {
          serverTtsCooldownUntil = Date.now() + 2 * 60 * 1000;
        }
        return null;
      }

      if (res.data.manifestEntry) {
        staticManifestItems[res.data.manifestEntry.clipId] = res.data.manifestEntry;
      }

      const mimeType = res.data.mimeType || 'audio/mpeg';
      const blob = base64ToBlob(res.data.audioBase64, mimeType);
      const engine = normalizeServerEngine(res.data.engine, res.data.cached);

      await writeCachedClip({
        key: dbKey,
        textHash,
        blob,
        mimeType,
        engine,
        createdAt: Date.now(),
      });

      return { blob, engine };
    } catch {
      return null;
    } finally {
      inFlightRequests.delete(inflightKey);
    }
  })();

  inFlightRequests.set(inflightKey, requestPromise);
  return requestPromise;
}

/**
 * Silent background prefetch of upcoming phase/block into static cache + IndexedDB for zero-gap playback.
 */
export function prefetchLineWiseTts(params: {
  chapterId: string;
  blockId: string;
  phase: AudioPhase;
  voiceName?: LineWiseVoiceId;
  text: string;
}): void {
  if (!params.text.trim()) return;
  if (Date.now() < serverTtsCooldownUntil) return;
  void resolveLineWiseTtsBlob(params).catch(() => undefined);
}

/**
 * Pro Trick Batch Pre-Cacher: generates & permanently caches every missing Sarvam AI MP3 clip
 * for a list of (blockId, phase, text) items so every student plays at 0ms with zero future cost.
 */
export async function preCacheLineWiseClips(params: {
  chapterId: string;
  voiceName: LineWiseVoiceId;
  clips: Array<{ blockId: string; phase: AudioPhase; text: string }>;
  signal?: AbortSignal;
  onProgress?: (info: { done: number; total: number; generated: number; skipped: number }) => void;
}): Promise<{ done: number; generated: number; skipped: number; failed: number }> {
  await loadLineWiseAudioManifest(true);
  const total = params.clips.length;
  let done = 0;
  let generated = 0;
  let skipped = 0;
  let failed = 0;

  for (const clip of params.clips) {
    if (params.signal?.aborted) break;
    const cleanText = clip.text.trim();
    if (cleanText.length < 2) {
      done += 1;
      skipped += 1;
      params.onProgress?.({ done, total, generated, skipped });
      continue;
    }

    const clipId = buildClientStaticClipId(
      params.chapterId,
      clip.blockId,
      clip.phase,
      params.voiceName
    );
    const textHash = computeLineWiseTextHash(cleanText);
    const existing = staticManifestItems[clipId];
    if (existing && existing.textHash === textHash) {
      done += 1;
      skipped += 1;
      params.onProgress?.({ done, total, generated, skipped });
      continue;
    }

    const result = await resolveLineWiseTtsBlob({
      chapterId: params.chapterId,
      blockId: clip.blockId,
      phase: clip.phase,
      voiceName: params.voiceName,
      text: cleanText,
      signal: params.signal,
    });

    done += 1;
    if (result) {
      generated += 1;
    } else {
      failed += 1;
    }
    params.onProgress?.({ done, total, generated, skipped });
  }

  return { done, generated, skipped, failed };
}

/**
 * Picks the best Indian English (`en-IN`) browser voice available for Web Speech API fallback.
 */
function pickIndianSpeechVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  return (
    voices.find((v) => v.lang.toLowerCase() === 'en-in' && /google|natural|rishi|veena|heera/i.test(v.name)) ||
    voices.find((v) => v.lang.toLowerCase() === 'en-in') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en-in')) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('hi-in')) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
    voices[0] ||
    null
  );
}

export interface PlaybackHandle {
  pause: () => void;
  resume: () => void;
  setRate: (rate: number) => void;
  stop: () => void;
}

/**
 * Plays a single audio phase (EN or Hinglish) with full 4-tier resilience:
 * 1) Permanent Static MP3 / IndexedDB Cache (0ms, zero API cost)
 * 2) Sarvam AI Bulbul Human-Like Indian Voice (auto-cached permanently)
 * 3) Web Speech API (`en-IN`)
 * 4) Visual Auto-Pace timer
 */
export function playLineWisePhase(params: {
  chapterId: string;
  blockId: string;
  phase: AudioPhase;
  voiceName?: LineWiseVoiceId;
  text: string;
  rate: number;
  onEngineResolved?: (engine: AudioEngineKind) => void;
  onEnded: () => void;
  onError?: (err: string) => void;
}): PlaybackHandle {
  let stopped = false;
  let paused = false;
  let currentRate = params.rate;
  let audioEl: HTMLAudioElement | null = null;
  let objectUrl: string | null = null;
  let autoPaceTimer: number | null = null;
  let speechWatchdogTimer: number | null = null;
  let autoPaceRemainingMs = 0;
  let autoPaceStartedAt = 0;
  let activeMode: 'none' | 'html-audio' | 'web-speech' | 'auto-pace' = 'none';
  const abortController = new AbortController();

  const clearSpeechWatchdog = () => {
    if (speechWatchdogTimer !== null) {
      window.clearTimeout(speechWatchdogTimer);
      speechWatchdogTimer = null;
    }
  };

  const cleanup = () => {
    clearSpeechWatchdog();
    if (audioEl) {
      audioEl.onended = null;
      audioEl.onerror = null;
      try {
        audioEl.pause();
      } catch {
        // ignore
      }
      audioEl.src = '';
      audioEl = null;
    }
    if (objectUrl) {
      URL.revokeObjectURL(objectUrl);
      objectUrl = null;
    }
    if (autoPaceTimer !== null) {
      window.clearTimeout(autoPaceTimer);
      autoPaceTimer = null;
    }
    if (activeMode === 'web-speech' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    activeMode = 'none';
  };

  const startAutoPace = () => {
    if (stopped) return;
    activeMode = 'auto-pace';
    params.onEngineResolved?.('auto-pace');
    const words = Math.max(4, params.text.trim().split(/\s+/).length);
    const baseMs = Math.max(1800, Math.min(18000, Math.round((words / 2.6) * 1000)));
    autoPaceRemainingMs = Math.round(baseMs / Math.max(0.7, currentRate));
    if (!paused) {
      autoPaceStartedAt = Date.now();
      autoPaceTimer = window.setTimeout(() => {
        if (!stopped) {
          cleanup();
          params.onEnded();
        }
      }, autoPaceRemainingMs);
    }
  };

  const startWebSpeech = () => {
    if (stopped) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      startAutoPace();
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(params.text);
      utterance.lang = 'en-IN';
      utterance.rate = Math.max(0.75, Math.min(1.6, currentRate));
      const voice = pickIndianSpeechVoice();
      if (voice) utterance.voice = voice;

      let speechStarted = false;
      clearSpeechWatchdog();
      if (!paused) {
        speechWatchdogTimer = window.setTimeout(() => {
          speechWatchdogTimer = null;
          if (!speechStarted && !stopped && !paused && activeMode === 'web-speech') {
            try {
              window.speechSynthesis.cancel();
            } catch {
              // ignore
            }
            startAutoPace();
          }
        }, 2200);
      }

      activeMode = 'web-speech';
      params.onEngineResolved?.('web-speech');

      utterance.onstart = () => {
        speechStarted = true;
        clearSpeechWatchdog();
      };
      utterance.onend = () => {
        clearSpeechWatchdog();
        if (!stopped) {
          activeMode = 'none';
          params.onEnded();
        }
      };
      utterance.onerror = () => {
        clearSpeechWatchdog();
        if (!stopped) {
          startAutoPace();
        }
      };

      window.speechSynthesis.speak(utterance);
      if (paused) {
        window.speechSynthesis.pause();
      }
    } catch {
      clearSpeechWatchdog();
      startAutoPace();
    }
  };

  void (async () => {
    const resolved = await resolveLineWiseTtsBlob({
      chapterId: params.chapterId,
      blockId: params.blockId,
      phase: params.phase,
      voiceName: params.voiceName || 'Kore',
      text: params.text,
      signal: abortController.signal,
    });

    if (stopped) return;

    if (resolved?.blob) {
      try {
        objectUrl = URL.createObjectURL(resolved.blob);
        audioEl = new Audio(objectUrl);
        audioEl.playbackRate = currentRate;
        activeMode = 'html-audio';
        params.onEngineResolved?.(resolved.engine);

        audioEl.onended = () => {
          if (!stopped) {
            cleanup();
            params.onEnded();
          }
        };
        audioEl.onerror = () => {
          if (!stopped) {
            cleanup();
            startWebSpeech();
          }
        };

        if (!paused) {
          await audioEl.play();
        }
        return;
      } catch {
        cleanup();
        startWebSpeech();
        return;
      }
    }

    startWebSpeech();
  })();

  return {
    pause() {
      if (stopped || paused) return;
      paused = true;
      if (activeMode === 'html-audio' && audioEl) {
        audioEl.pause();
      } else if (activeMode === 'web-speech' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        clearSpeechWatchdog();
        try {
          window.speechSynthesis.pause();
        } catch {
          // ignore
        }
      } else if (activeMode === 'auto-pace' && autoPaceTimer !== null) {
        window.clearTimeout(autoPaceTimer);
        autoPaceTimer = null;
        autoPaceRemainingMs = Math.max(300, autoPaceRemainingMs - (Date.now() - autoPaceStartedAt));
      }
    },
    resume() {
      if (stopped || !paused) return;
      paused = false;
      if (activeMode === 'html-audio' && audioEl) {
        void audioEl.play().catch(() => startWebSpeech());
      } else if (activeMode === 'web-speech' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.resume();
        } catch {
          // ignore
        }
      } else if (activeMode === 'auto-pace') {
        autoPaceStartedAt = Date.now();
        autoPaceTimer = window.setTimeout(() => {
          if (!stopped) {
            cleanup();
            params.onEnded();
          }
        }, Math.max(300, autoPaceRemainingMs));
      }
    },
    setRate(nextRate: number) {
      currentRate = nextRate;
      if (activeMode === 'html-audio' && audioEl) {
        audioEl.playbackRate = nextRate;
      }
    },
    stop() {
      stopped = true;
      abortController.abort();
      cleanup();
    },
  };
}
