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

// Tiny 44-byte valid PCM WAV (1 silent sample at 8kHz) used to unlock HTMLAudioElement synchronously on tap
const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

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
const inFlightRequests = new Map<
  string,
  Promise<{ blob: Blob; engine: AudioEngineKind; error?: string } | null>
>();
let serverTtsCooldownUntil = 0;
let lastServerTtsError = '';

// In-memory cache of `/assets/linewise-audio/manifest.json` (Generate Once, Cache Forever)
let staticManifestItems: Record<string, LineWiseStaticAudioManifestItem> = {};
let staticManifestLoaded = false;
let staticManifestPromise: Promise<Record<string, LineWiseStaticAudioManifestItem>> | null = null;
let sarvamServerConfigured = true;

// Shared gesture-unlocked audio primitives for Android WebView (Capacitor APK) & Mobile PWA
let sharedHtmlAudio: HTMLAudioElement | null = null;
let sharedAudioOwnerId = 0;
let isSharedAudioActivelyPlaying = false;
let htmlAudioUnlocked = false;
let preferWebAudioOnDevice = false;
let sharedAudioCtx: AudioContext | null = null;

export function resetLineWiseTtsCooldown(): void {
  serverTtsCooldownUntil = 0;
  lastServerTtsError = '';
}

function getSharedHtmlAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof document === 'undefined') return null;
  if (!sharedHtmlAudio) {
    const el = document.createElement('audio');
    el.preload = 'auto';
    el.style.display = 'none';
    el.setAttribute('playsinline', '');
    el.setAttribute('webkit-playsinline', '');
    (el as HTMLAudioElement & { playsInline?: boolean }).playsInline = true;
    try {
      document.body.appendChild(el);
    } catch {
      // ignore if body unavailable
    }
    sharedHtmlAudio = el;
  }
  return sharedHtmlAudio;
}

function getSharedAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!sharedAudioCtx) {
    const AudioCtxCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtxCtor) return null;
    try {
      sharedAudioCtx = new AudioCtxCtor();
    } catch {
      return null;
    }
  }
  return sharedAudioCtx;
}

/**
 * MUST be called synchronously inside user tap/click handlers (before any `await`)
 * so Android WebView (APK) and iOS/Android PWAs permanently unlock both HTMLAudioElement
 * and Web Audio API AudioContext across async TTS fetches and auto-next-line transitions.
 */
export function unlockLineWiseAudio(): void {
  if (typeof window === 'undefined') return;

  // 1) Synchronously unlock Web Audio API AudioContext
  const ctx = getSharedAudioContext();
  if (ctx) {
    try {
      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => undefined);
      }
      const buffer = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.connect(ctx.destination);
      src.start(0);
    } catch {
      // ignore unlock errors
    }
  }

  // 2) Synchronously prime the persistent DOM-mounted HTMLAudioElement once when idle
  const el = getSharedHtmlAudio();
  if (el && !htmlAudioUnlocked && !isSharedAudioActivelyPlaying) {
    const primeToken = ++sharedAudioOwnerId;
    try {
      el.muted = true;
      el.src = SILENT_WAV_DATA_URI;
      const playPromise = el.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            htmlAudioUnlocked = true;
            if (sharedAudioOwnerId === primeToken) {
              el.pause();
              el.muted = false;
            }
          })
          .catch(() => {
            if (sharedAudioOwnerId === primeToken) {
              el.muted = false;
            }
          });
      } else {
        htmlAudioUnlocked = true;
        el.muted = false;
      }
    } catch {
      el.muted = false;
    }
  }

  // 3) Warm up browser speechSynthesis voice list if available
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.getVoices();
    } catch {
      // ignore
    }
  }
}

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
 * Verifies a Blob contains real audio bytes and NOT an HTML SPA fallback or JSON error page.
 */
async function isValidAudioBlob(blob: Blob): Promise<boolean> {
  if (!blob || blob.size < 128) return false;
  const mime = (blob.type || '').toLowerCase();
  if (
    mime.includes('text/html') ||
    mime.includes('application/json') ||
    mime.includes('text/plain') ||
    mime.includes('application/xml')
  ) {
    return false;
  }

  try {
    const headBuf = await blob.slice(0, 32).arrayBuffer();
    const bytes = new Uint8Array(headBuf);
    let firstNonWs = 0;
    while (
      firstNonWs < bytes.length &&
      (bytes[firstNonWs] === 0x20 ||
        bytes[firstNonWs] === 0x09 ||
        bytes[firstNonWs] === 0x0a ||
        bytes[firstNonWs] === 0x0d)
    ) {
      firstNonWs += 1;
    }
    const ch = bytes[firstNonWs];
    // Reject HTML/XML (`<`) or JSON (`{` / `[`) masquerading as audio
    if (ch === 0x3c || ch === 0x7b || ch === 0x5b) {
      return false;
    }
  } catch {
    // if slice fails on older WebView, allow mime/size check
  }
  return true;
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
      const contentType = (res.headers.get('content-type') || '').toLowerCase();
      if (res.ok && contentType.includes('json')) {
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

async function deleteCachedClip(key: string): Promise<void> {
  const db = await openAudioDb();
  if (!db) return;
  return new Promise((resolve) => {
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

async function readCachedClip(
  key: string,
  expectedHash: string
): Promise<{ blob: Blob; engine: AudioEngineKind } | null> {
  const db = await openAudioDb();
  if (!db) return null;
  const rawHit = await new Promise<{ blob: Blob; engine: AudioEngineKind } | null>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => {
        const record = req.result as CachedAudioClip | undefined;
        if (record && record.textHash === expectedHash && record.blob instanceof Blob) {
          resolve({
            blob: record.blob,
            engine:
              record.engine === 'sarvam-ai' || record.engine === 'sarvam-cached'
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

  if (!rawHit) return null;
  const valid = await isValidAudioBlob(rawHit.blob);
  if (!valid) {
    void deleteCachedClip(key);
    return null;
  }
  return rawHit;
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
      const contentType = (res.headers.get('content-type') || '').toLowerCase();
      const isHtmlOrJson =
        contentType.includes('text/html') ||
        contentType.includes('application/json') ||
        contentType.includes('text/plain');
      if (res.ok && !isHtmlOrJson) {
        const blob = await res.blob();
        if (await isValidAudioBlob(blob)) {
          const engine: AudioEngineKind = (manifestHit.ttsEngine || '')
            .toLowerCase()
            .includes('sarvam')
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

  // 3) Server Sarvam AI Bulbul synthesis (works via CapacitorHttp natively on Android APK!)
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
          timeoutMs: 32000,
        }
      );

      if (!res.ok || !res.data?.audioBase64) {
        const apiErrText =
          typeof res.data?.error === 'string' && res.data.error.trim()
            ? res.data.error.trim()
            : '';
        lastServerTtsError =
          apiErrText ||
          (res.blockedByAuthProxy
            ? 'Voice backend requires public Vercel API URL.'
            : res.status === 401
              ? 'Login karlo cutie 🐱 — Voice ke liye sign in karein.'
              : `Voice server unavailable (HTTP ${res.status || 0})`);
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
      if (!(await isValidAudioBlob(blob))) {
        lastServerTtsError = 'Voice server returned invalid audio data.';
        return null;
      }

      const engine = normalizeServerEngine(res.data.engine, res.data.cached);
      lastServerTtsError = '';

      await writeCachedClip({
        key: dbKey,
        textHash,
        blob,
        mimeType,
        engine,
        createdAt: Date.now(),
      });

      return { blob, engine };
    } catch (err) {
      lastServerTtsError = err instanceof Error ? err.message : 'Network error loading voice.';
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
    voices.find(
      (v) => v.lang.toLowerCase() === 'en-in' && /google|natural|rishi|veena|heera/i.test(v.name)
    ) ||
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
 * Plays a single audio phase (EN or Hinglish) with full 5-tier Android/PWA/Web resilience:
 * 1) Persistent gesture-unlocked HTMLAudioElement (MP3/WAV from IndexedDB / Static CDN / Sarvam AI / Gemini)
 * 2) Unlocked Web Audio API AudioContext (`decodeAudioData` + `AudioBufferSourceNode`) fallback if WebView blocks HTMLAudioElement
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

  // Shared HTMLAudioElement state
  let ownedHtmlAudioToken = 0;
  let objectUrl: string | null = null;

  // Web Audio API (AudioContext) fallback state — immune to Android WebView autoplay & blob: restrictions
  let decodedAudioBuffer: AudioBuffer | null = null;
  let webAudioSource: AudioBufferSourceNode | null = null;
  let webAudioOffsetSec = 0;
  let webAudioStartedAtCtxTime = 0;

  // Speech / Auto-Pace / HTMLAudio stall timers
  let autoPaceTimer: number | null = null;
  let speechWatchdogTimer: number | null = null;
  let htmlAudioStallTimer: number | null = null;
  let autoPaceRemainingMs = 0;
  let autoPaceStartedAt = 0;
  let activeMode: 'none' | 'html-audio' | 'web-audio' | 'web-speech' | 'auto-pace' = 'none';
  const abortController = new AbortController();

  const voiceName: LineWiseVoiceId = params.voiceName || 'Kore';
  const dbKey = makeAudioCacheKey(params.chapterId, params.blockId, params.phase, voiceName);

  const clearSpeechWatchdog = () => {
    if (speechWatchdogTimer !== null) {
      window.clearTimeout(speechWatchdogTimer);
      speechWatchdogTimer = null;
    }
  };

  const clearHtmlAudioStallTimer = () => {
    if (htmlAudioStallTimer !== null) {
      window.clearTimeout(htmlAudioStallTimer);
      htmlAudioStallTimer = null;
    }
  };

  const stopWebAudioSourceOnly = () => {
    if (webAudioSource) {
      webAudioSource.onended = null;
      try {
        webAudioSource.stop();
      } catch {
        // ignore already stopped
      }
      try {
        webAudioSource.disconnect();
      } catch {
        // ignore
      }
      webAudioSource = null;
    }
  };

  const cleanupHtmlAudioIfOwned = () => {
    clearHtmlAudioStallTimer();
    if (ownedHtmlAudioToken && sharedAudioOwnerId === ownedHtmlAudioToken && sharedHtmlAudio) {
      sharedAudioOwnerId += 1;
      isSharedAudioActivelyPlaying = false;
      sharedHtmlAudio.onended = null;
      sharedHtmlAudio.onerror = null;
      sharedHtmlAudio.onloadedmetadata = null;
      sharedHtmlAudio.onplaying = null;
      sharedHtmlAudio.ontimeupdate = null;
      try {
        sharedHtmlAudio.pause();
      } catch {
        // ignore
      }
    }
    ownedHtmlAudioToken = 0;
    if (objectUrl) {
      URL.revokeObjectURL(objectUrl);
      objectUrl = null;
    }
  };

  const cleanup = () => {
    clearSpeechWatchdog();
    cleanupHtmlAudioIfOwned();
    stopWebAudioSourceOnly();
    decodedAudioBuffer = null;
    webAudioOffsetSec = 0;

    if (autoPaceTimer !== null) {
      window.clearTimeout(autoPaceTimer);
      autoPaceTimer = null;
    }
    if (
      activeMode === 'web-speech' &&
      typeof window !== 'undefined' &&
      'speechSynthesis' in window
    ) {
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

  const startWebAudioNodeAt = (offsetSec: number) => {
    const ctx = getSharedAudioContext();
    if (!ctx || !decodedAudioBuffer || stopped) return false;
    stopWebAudioSourceOnly();

    const safeOffset = Math.max(0, Math.min(decodedAudioBuffer.duration - 0.02, offsetSec));
    const source = ctx.createBufferSource();
    source.buffer = decodedAudioBuffer;
    source.playbackRate.value = currentRate;
    source.connect(ctx.destination);
    source.onended = () => {
      if (webAudioSource !== source) return;
      webAudioSource = null;
      if (!stopped && !paused) {
        cleanup();
        params.onEnded();
      }
    };

    webAudioSource = source;
    webAudioOffsetSec = safeOffset;
    webAudioStartedAtCtxTime = ctx.currentTime;
    source.start(0, safeOffset);
    return true;
  };

  const tryPlayViaWebAudio = async (blob: Blob, engine: AudioEngineKind): Promise<boolean> => {
    const ctx = getSharedAudioContext();
    if (!ctx || stopped) return false;
    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (ctx.state !== 'running') {
        return false;
      }
      const arrayBuf = await blob.arrayBuffer();
      if (stopped) return true;
      const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
      if (stopped) return true;

      cleanupHtmlAudioIfOwned();
      decodedAudioBuffer = decoded;
      webAudioOffsetSec = 0;
      activeMode = 'web-audio';
      params.onEngineResolved?.(engine);

      if (!paused) {
        startWebAudioNodeAt(0);
      }
      return true;
    } catch {
      return false;
    }
  };

  const blobToDataUri = (blob: Blob): Promise<string | null> =>
    new Promise((resolve) => {
      try {
        const reader = new FileReader();
        reader.onloadend = () =>
          resolve(typeof reader.result === 'string' ? reader.result : null);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(blob);
      } catch {
        resolve(null);
      }
    });

  const tryPlayViaHtmlAudio = async (
    blob: Blob,
    engine: AudioEngineKind,
    useDataUri = false
  ): Promise<boolean> => {
    const el = getSharedHtmlAudio();
    if (!el || stopped) return false;

    const token = ++sharedAudioOwnerId;
    ownedHtmlAudioToken = token;
    isSharedAudioActivelyPlaying = true;

    let mediaSrc: string | null = null;
    if (useDataUri) {
      mediaSrc = await blobToDataUri(blob);
    } else {
      try {
        objectUrl = URL.createObjectURL(blob);
        mediaSrc = objectUrl;
      } catch {
        mediaSrc = null;
      }
    }

    if (!mediaSrc || stopped || sharedAudioOwnerId !== token) {
      cleanupHtmlAudioIfOwned();
      return false;
    }

    let startedPlaying = false;
    let timeAdvanced = false;
    activeMode = 'html-audio';
    params.onEngineResolved?.(engine);

    const applyRate = () => {
      if (sharedAudioOwnerId === token && sharedHtmlAudio) {
        sharedHtmlAudio.playbackRate = currentRate;
      }
    };

    const handoffToWebAudioOrSpeech = () => {
      if (stopped) return;
      preferWebAudioOnDevice = true;
      cleanupHtmlAudioIfOwned();
      void tryPlayViaWebAudio(blob, engine).then((ok) => {
        if (!ok && !stopped) {
          if (!useDataUri) {
            void tryPlayViaHtmlAudio(blob, engine, true).then((okData) => {
              if (!okData && !stopped) {
                void deleteCachedClip(dbKey);
                startWebSpeech();
              }
            });
          } else {
            void deleteCachedClip(dbKey);
            startWebSpeech();
          }
        }
      });
    };

    el.onloadedmetadata = applyRate;
    el.onplaying = () => {
      startedPlaying = true;
      htmlAudioUnlocked = true;
      applyRate();
    };
    el.ontimeupdate = () => {
      if (sharedAudioOwnerId === token && el.currentTime > 0.02) {
        timeAdvanced = true;
        clearHtmlAudioStallTimer();
      }
    };
    el.onended = () => {
      if (sharedAudioOwnerId !== token) return;
      if (!stopped) {
        cleanup();
        params.onEnded();
      }
    };
    el.onerror = () => {
      if (sharedAudioOwnerId !== token || stopped) return;
      if (!startedPlaying) {
        handoffToWebAudioOrSpeech();
      } else {
        cleanupHtmlAudioIfOwned();
        startWebSpeech();
      }
    };

    try {
      el.muted = false;
      el.volume = 1;
      el.src = mediaSrc;
      el.playbackRate = currentRate;

      if (!paused) {
        await el.play();
        if (stopped || paused || sharedAudioOwnerId !== token) {
          if (sharedAudioOwnerId === token) {
            try {
              el.pause();
            } catch {
              // ignore
            }
          }
          return false;
        }
        el.playbackRate = currentRate;
        startedPlaying = true;
        htmlAudioUnlocked = true;
        // Android WebView stall watchdog: if <audio> silently hangs at 0.00s, switch to Web Audio API!
        clearHtmlAudioStallTimer();
        htmlAudioStallTimer = window.setTimeout(() => {
          htmlAudioStallTimer = null;
          if (
            sharedAudioOwnerId === token &&
            !stopped &&
            !paused &&
            !timeAdvanced &&
            el.currentTime < 0.02
          ) {
            handoffToWebAudioOrSpeech();
          }
        }, 2500);
      }
      return true;
    } catch {
      if (sharedAudioOwnerId === token) {
        cleanupHtmlAudioIfOwned();
      }
      return false;
    }
  };

  void (async () => {
    const resolved = await resolveLineWiseTtsBlob({
      chapterId: params.chapterId,
      blockId: params.blockId,
      phase: params.phase,
      voiceName,
      text: params.text,
      signal: abortController.signal,
    });

    if (stopped) return;

    if (resolved?.blob) {
      if (preferWebAudioOnDevice) {
        const playedWebFirst = await tryPlayViaWebAudio(resolved.blob, resolved.engine);
        if (playedWebFirst || stopped) return;
      }

      // Primary: persistent DOM-mounted gesture-unlocked HTMLAudioElement (blob URL)
      const playedHtml = await tryPlayViaHtmlAudio(resolved.blob, resolved.engine, false);
      if (playedHtml || stopped) return;

      // Secondary: unlocked Web Audio API AudioContext (immune to Android WebView autoplay & blob: quirks)
      const playedWebAudio = await tryPlayViaWebAudio(resolved.blob, resolved.engine);
      if (playedWebAudio || stopped) {
        preferWebAudioOnDevice = true;
        return;
      }

      // Tertiary: data: URI on HTMLAudioElement
      const playedDataUri = await tryPlayViaHtmlAudio(resolved.blob, resolved.engine, true);
      if (playedDataUri || stopped) return;

      // Corrupt clip in cache — evict and report fallback
      void deleteCachedClip(dbKey);
      params.onError?.('Audio playback was blocked by device settings. Tap Retry or Play.');
      startWebSpeech();
      return;
    }

    if (lastServerTtsError) {
      params.onError?.(lastServerTtsError);
    }
    startWebSpeech();
  })();

  return {
    pause() {
      if (stopped || paused) return;
      paused = true;
      if (
        activeMode === 'html-audio' &&
        ownedHtmlAudioToken &&
        sharedAudioOwnerId === ownedHtmlAudioToken &&
        sharedHtmlAudio
      ) {
        sharedHtmlAudio.pause();
      } else if (activeMode === 'web-audio' && webAudioSource) {
        const ctx = getSharedAudioContext();
        if (ctx) {
          const elapsed = Math.max(0, (ctx.currentTime - webAudioStartedAtCtxTime) * currentRate);
          webAudioOffsetSec += elapsed;
        }
        stopWebAudioSourceOnly();
      } else if (
        activeMode === 'web-speech' &&
        typeof window !== 'undefined' &&
        'speechSynthesis' in window
      ) {
        clearSpeechWatchdog();
        try {
          window.speechSynthesis.pause();
        } catch {
          // ignore
        }
      } else if (activeMode === 'auto-pace' && autoPaceTimer !== null) {
        window.clearTimeout(autoPaceTimer);
        autoPaceTimer = null;
        autoPaceRemainingMs = Math.max(
          300,
          autoPaceRemainingMs - (Date.now() - autoPaceStartedAt)
        );
      }
    },
    resume() {
      if (stopped || !paused) return;
      paused = false;
      if (
        activeMode === 'html-audio' &&
        ownedHtmlAudioToken &&
        sharedAudioOwnerId === ownedHtmlAudioToken &&
        sharedHtmlAudio
      ) {
        sharedHtmlAudio.playbackRate = currentRate;
        void sharedHtmlAudio.play().catch(() => startWebSpeech());
      } else if (activeMode === 'web-audio' && decodedAudioBuffer) {
        const ctx = getSharedAudioContext();
        if (ctx && ctx.state === 'suspended') {
          void ctx.resume().then(() => {
            if (!stopped && !paused) startWebAudioNodeAt(webAudioOffsetSec);
          });
        } else {
          startWebAudioNodeAt(webAudioOffsetSec);
        }
      } else if (
        activeMode === 'web-speech' &&
        typeof window !== 'undefined' &&
        'speechSynthesis' in window
      ) {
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
      if (activeMode === 'web-audio' && webAudioSource) {
        const ctx = getSharedAudioContext();
        if (ctx) {
          const elapsed = Math.max(0, (ctx.currentTime - webAudioStartedAtCtxTime) * currentRate);
          webAudioOffsetSec += elapsed;
          webAudioStartedAtCtxTime = ctx.currentTime;
        }
        webAudioSource.playbackRate.value = nextRate;
      }
      currentRate = nextRate;
      if (
        activeMode === 'html-audio' &&
        ownedHtmlAudioToken &&
        sharedAudioOwnerId === ownedHtmlAudioToken &&
        sharedHtmlAudio
      ) {
        sharedHtmlAudio.playbackRate = nextRate;
      }
    },
    stop() {
      stopped = true;
      abortController.abort();
      cleanup();
    },
  };
}
