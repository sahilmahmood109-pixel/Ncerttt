import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { EdgeSyncedBioCue } from './serverEdgeTts.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const PUBLIC_BIO_AUDIO_DIR = path.resolve(__dirname, 'public', 'assets', 'biology-audio');
export const DIST_BIO_AUDIO_DIR = path.resolve(__dirname, 'dist', 'assets', 'biology-audio');
const MANIFEST_FILENAME = 'manifest.json';

const SAFE_ID_REGEX = /^[a-zA-Z0-9_-]{1,96}$/;

export interface StaticBioAudioManifestEntry {
  audioId: string;
  chapterId: string;
  pageNumber: number;
  voiceName: string;
  ttsEngine: string;
  mimeType: string;
  audioUrl: string;
  metaUrl: string;
  durationSec: number;
  fileSizeBytes: number;
  cuesCount: number;
  updatedAtIso: string;
}

export interface StaticBioAudioManifestFile {
  version: number;
  updatedAtIso: string;
  items: Record<string, StaticBioAudioManifestEntry>;
}

export interface StaticBioAudioPageDetail extends StaticBioAudioManifestEntry {
  script: string;
  cues: EdgeSyncedBioCue[];
}

export function buildStaticBioAudioId(chapterId: string, pageNumber: number): {
  audioId: string;
  safeChapterId: string;
  safePage: number;
} {
  const safeChapterId = chapterId
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 64);
  const safePage = Math.max(1, Math.min(500, Math.round(pageNumber)));
  const audioId = `${safeChapterId || 'bio-chapter'}_p${safePage}`.slice(0, 96);
  if (!SAFE_ID_REGEX.test(audioId)) {
    throw new Error('Invalid biology audio identifier.');
  }
  return { audioId, safeChapterId: safeChapterId || 'bio-chapter', safePage };
}

function assertSafeChildPath(baseDir: string, filename: string): string {
  const resolved = path.resolve(baseDir, filename);
  if (!resolved.startsWith(baseDir + path.sep)) {
    throw new Error('Invalid static audio file path.');
  }
  return resolved;
}

function ensureAudioDir(dirPath: string): void {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function atomicWriteFile(filePath: string, data: Buffer | string): void {
  const tmpPath = `${filePath}.${process.pid}.${crypto.randomUUID()}.tmp`;
  try {
    fs.writeFileSync(tmpPath, data);
    fs.renameSync(tmpPath, filePath);
  } catch (err) {
    try {
      if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
    } catch {
      // ignore temp cleanup errors
    }
    throw err;
  }
}

/**
 * Compresses speech audio (WAV or high-bitrate MP3) into compact 32 kbps mono 24 kHz MP3
 * using ffmpeg when available, keeping narration crisp while cutting bundle size ~4x-8x.
 * Falls back cleanly to the original buffer if ffmpeg is unavailable or doesn't save space.
 */
function compressSpeechAudioToCompactMp3(
  rawBuffer: Buffer,
  isWav: boolean,
): { buffer: Buffer; mimeType: string; ext: 'mp3' | 'wav' } {
  // Already tiny MP3 (< 48 KB): skip re-encode overhead
  if (!isWav && rawBuffer.length < 48 * 1024) {
    return { buffer: rawBuffer, mimeType: 'audio/mpeg', ext: 'mp3' };
  }

  try {
    const compressed = execFileSync(
      'ffmpeg',
      [
        '-hide_banner',
        '-loglevel',
        'error',
        '-f',
        isWav ? 'wav' : 'mp3',
        '-i',
        'pipe:0',
        '-vn',
        '-ac',
        '1',
        '-ar',
        '24000',
        '-b:a',
        '32k',
        '-f',
        'mp3',
        'pipe:1',
      ],
      {
        input: rawBuffer,
        maxBuffer: 24 * 1024 * 1024,
        timeout: 15000,
      },
    );

    if (
      Buffer.isBuffer(compressed) &&
      compressed.length >= 128 &&
      (isWav || compressed.length < rawBuffer.length * 0.92)
    ) {
      return { buffer: compressed, mimeType: 'audio/mpeg', ext: 'mp3' };
    }
  } catch {
    // ffmpeg unavailable or failed — safely retain original buffer
  }

  return {
    buffer: rawBuffer,
    mimeType: isWav ? 'audio/wav' : 'audio/mpeg',
    ext: isWav ? 'wav' : 'mp3',
  };
}

// Serialize manifest reads/writes inside this Node process
let manifestLock: Promise<void> = Promise.resolve();
function withManifestLock<T>(fn: () => T | Promise<T>): Promise<T> {
  const next = manifestLock.then(() => fn());
  manifestLock = next.then(
    () => undefined,
    () => undefined,
  );
  return next;
}

function scanAudioDirIntoMap(
  dirPath: string,
  target: Record<string, StaticBioAudioManifestEntry>,
  options?: { onlyMissing?: boolean },
): boolean {
  let changed = false;
  if (!fs.existsSync(dirPath)) return false;

  let filenames: string[] = [];
  try {
    filenames = fs.readdirSync(dirPath);
  } catch {
    return false;
  }

  for (const fname of filenames) {
    if (!fname.endsWith('.json') || fname === MANIFEST_FILENAME) continue;
    const baseId = fname.slice(0, -5);
    if (!SAFE_ID_REGEX.test(baseId)) continue;

    try {
      const fullJsonPath = assertSafeChildPath(dirPath, fname);
      const raw = fs.readFileSync(fullJsonPath, 'utf8');
      const parsed = JSON.parse(raw) as Partial<StaticBioAudioPageDetail>;
      if (!parsed || typeof parsed !== 'object') continue;

      const audioId =
        typeof parsed.audioId === 'string' && SAFE_ID_REGEX.test(parsed.audioId)
          ? parsed.audioId
          : baseId;

      if (options?.onlyMissing && target[audioId]) continue;

      const mp3Exists = fs.existsSync(assertSafeChildPath(dirPath, `${audioId}.mp3`));
      const wavExists = fs.existsSync(assertSafeChildPath(dirPath, `${audioId}.wav`));
      if (!mp3Exists && !wavExists) continue;

      const actualExt = mp3Exists ? 'mp3' : 'wav';
      const actualAudioPath = assertSafeChildPath(dirPath, `${audioId}.${actualExt}`);
      const stat = fs.statSync(actualAudioPath);
      if (stat.size < 128) continue;

      const entry: StaticBioAudioManifestEntry = {
        audioId,
        chapterId: typeof parsed.chapterId === 'string' && parsed.chapterId ? parsed.chapterId : audioId.replace(/_p\d+$/, ''),
        pageNumber:
          typeof parsed.pageNumber === 'number' && Number.isFinite(parsed.pageNumber)
            ? Math.max(1, Math.round(parsed.pageNumber))
            : Number(audioId.match(/_p(\d+)$/)?.[1] || 1),
        voiceName: typeof parsed.voiceName === 'string' && parsed.voiceName ? parsed.voiceName : 'Kore',
        ttsEngine: typeof parsed.ttsEngine === 'string' && parsed.ttsEngine ? parsed.ttsEngine : 'Sarvam AI',
        mimeType: actualExt === 'wav' ? 'audio/wav' : 'audio/mpeg',
        audioUrl: `/assets/biology-audio/${audioId}.${actualExt}`,
        metaUrl: `/assets/biology-audio/${audioId}.json`,
        durationSec:
          typeof parsed.durationSec === 'number' && Number.isFinite(parsed.durationSec)
            ? Math.max(1, Math.round(parsed.durationSec))
            : 1,
        fileSizeBytes: stat.size,
        cuesCount: Array.isArray(parsed.cues)
          ? parsed.cues.length
          : typeof parsed.cuesCount === 'number'
            ? parsed.cuesCount
            : 0,
        updatedAtIso:
          typeof parsed.updatedAtIso === 'string' && parsed.updatedAtIso
            ? parsed.updatedAtIso
            : stat.mtime.toISOString(),
      };

      const prev = target[audioId];
      if (!prev || prev.updatedAtIso !== entry.updatedAtIso || prev.audioUrl !== entry.audioUrl) {
        target[audioId] = entry;
        changed = true;
      }
    } catch {
      // ignore corrupted individual metadata files
    }
  }

  return changed;
}

export function readStaticBioAudioManifest(): StaticBioAudioManifestFile {
  const candidatePaths = [
    path.join(PUBLIC_BIO_AUDIO_DIR, MANIFEST_FILENAME),
    path.join(DIST_BIO_AUDIO_DIR, MANIFEST_FILENAME),
  ];

  let baseManifest: StaticBioAudioManifestFile = {
    version: 1,
    updatedAtIso: new Date().toISOString(),
    items: {},
  };

  for (const manifestPath of candidatePaths) {
    try {
      if (!fs.existsSync(manifestPath)) continue;
      const raw = fs.readFileSync(manifestPath, 'utf8');
      const parsed = JSON.parse(raw) as Partial<StaticBioAudioManifestFile>;
      if (parsed && typeof parsed === 'object' && parsed.items && typeof parsed.items === 'object') {
        baseManifest = {
          version: Number(parsed.version) || 1,
          updatedAtIso: String(parsed.updatedAtIso || new Date().toISOString()),
          items: { ...(parsed.items as Record<string, StaticBioAudioManifestEntry>) },
        };
        break;
      }
    } catch {
      // try next candidate
    }
  }

  // Self-heal in memory: prune entries whose audio files no longer exist and index any missing on-disk page files.
  // PUBLIC always takes precedence over DIST so regenerated pages are never shadowed or rewritten on read.
  let dirty = false;
  for (const [audioId, entry] of Object.entries(baseManifest.items)) {
    const ext = entry.mimeType?.toLowerCase().includes('wav') ? 'wav' : 'mp3';
    const inPublic = fs.existsSync(path.join(PUBLIC_BIO_AUDIO_DIR, `${audioId}.${ext}`));
    const inDist = fs.existsSync(path.join(DIST_BIO_AUDIO_DIR, `${audioId}.${ext}`));
    if (!inPublic && !inDist) {
      delete baseManifest.items[audioId];
      dirty = true;
    }
  }

  if (scanAudioDirIntoMap(PUBLIC_BIO_AUDIO_DIR, baseManifest.items)) {
    dirty = true;
  }
  if (scanAudioDirIntoMap(DIST_BIO_AUDIO_DIR, baseManifest.items, { onlyMissing: true })) {
    dirty = true;
  }

  if (dirty) {
    baseManifest.updatedAtIso = new Date().toISOString();
  }

  return baseManifest;
}

export interface SaveStaticBioAudioInput {
  chapterId: string;
  pageNumber: number;
  voiceName: string;
  ttsEngine: string;
  mimeType: string;
  audioBase64: string;
  script: string;
  cues: Array<{
    startFrac: number;
    endFrac: number;
    startSec?: number;
    endSec?: number;
    lineStart?: number;
    lineEnd?: number;
    anchorQuote: string;
    spokenText: string;
  }>;
  durationSec: number;
}

/**
 * Atomically saves the generated Biology page audio file (.mp3/.wav), its page sync JSON,
 * and updates /public/assets/biology-audio/manifest.json with ZERO Firestore writes!
 */
export async function saveStaticBioPageAudio(
  input: SaveStaticBioAudioInput,
): Promise<{
  entry: StaticBioAudioManifestEntry;
  detail: StaticBioAudioPageDetail;
}> {
  const { audioId, safeChapterId, safePage } = buildStaticBioAudioId(
    input.chapterId,
    input.pageNumber,
  );

  const rawAudioBuffer = Buffer.from(input.audioBase64, 'base64');
  if (rawAudioBuffer.length < 128) {
    throw new Error('Generated audio buffer is too small to save.');
  }

  const inputIsWav = input.mimeType.toLowerCase().includes('wav');
  const {
    buffer: audioBuffer,
    mimeType: finalMimeType,
    ext,
  } = compressSpeechAudioToCompactMp3(rawAudioBuffer, inputIsWav);
  const staleExt = ext === 'wav' ? 'mp3' : 'wav';
  const audioFilename = `${audioId}.${ext}`;
  const staleAudioFilename = `${audioId}.${staleExt}`;
  const metaFilename = `${audioId}.json`;

  const updatedAtIso = new Date().toISOString();
  const audioUrl = `/assets/biology-audio/${audioFilename}`;
  const metaUrl = `/assets/biology-audio/${metaFilename}`;

  const normalizedCues: EdgeSyncedBioCue[] = input.cues.map((c) => {
    const startSec =
      typeof c.startSec === 'number' && Number.isFinite(c.startSec)
        ? c.startSec
        : Math.round(c.startFrac * Math.max(1, input.durationSec) * 1000) / 1000;
    const endSec =
      typeof c.endSec === 'number' && Number.isFinite(c.endSec)
        ? c.endSec
        : Math.round(c.endFrac * Math.max(1, input.durationSec) * 1000) / 1000;
    return {
      startFrac: c.startFrac,
      endFrac: c.endFrac,
      startSec,
      endSec,
      ...(typeof c.lineStart === 'number' ? { lineStart: c.lineStart } : {}),
      ...(typeof c.lineEnd === 'number' ? { lineEnd: c.lineEnd } : {}),
      anchorQuote: c.anchorQuote,
      spokenText: c.spokenText,
    };
  });

  const entry: StaticBioAudioManifestEntry = {
    audioId,
    chapterId: safeChapterId,
    pageNumber: safePage,
    voiceName: input.voiceName,
    ttsEngine: input.ttsEngine,
    mimeType: finalMimeType,
    audioUrl,
    metaUrl,
    durationSec: Math.max(1, Math.round(input.durationSec)),
    fileSizeBytes: audioBuffer.length,
    cuesCount: normalizedCues.length,
    updatedAtIso,
  };

  const detail: StaticBioAudioPageDetail = {
    ...entry,
    script: input.script,
    cues: normalizedCues,
  };

  return withManifestLock(() => {
    ensureAudioDir(PUBLIC_BIO_AUDIO_DIR);

    const targetAudioPath = assertSafeChildPath(PUBLIC_BIO_AUDIO_DIR, audioFilename);
    const staleAudioPath = assertSafeChildPath(PUBLIC_BIO_AUDIO_DIR, staleAudioFilename);
    const targetMetaPath = assertSafeChildPath(PUBLIC_BIO_AUDIO_DIR, metaFilename);
    const manifestPath = assertSafeChildPath(PUBLIC_BIO_AUDIO_DIR, MANIFEST_FILENAME);

    atomicWriteFile(targetAudioPath, audioBuffer);
    try {
      if (fs.existsSync(staleAudioPath)) fs.unlinkSync(staleAudioPath);
    } catch {
      // ignore stale cleanup errors
    }
    atomicWriteFile(targetMetaPath, JSON.stringify(detail, null, 2));

    const manifest = readStaticBioAudioManifest();
    manifest.items[audioId] = entry;
    manifest.updatedAtIso = updatedAtIso;
    atomicWriteFile(manifestPath, JSON.stringify(manifest, null, 2));

    return { entry, detail };
  });
}

/**
 * Deletes a saved static Biology page audio (.mp3/.wav + .json) and removes it from manifest.json.
 */
export async function deleteStaticBioPageAudio(rawAudioId: string): Promise<boolean> {
  const audioId = rawAudioId.trim();
  if (!SAFE_ID_REGEX.test(audioId)) {
    throw new Error('Invalid biology audio ID.');
  }

  return withManifestLock(() => {
    ensureAudioDir(PUBLIC_BIO_AUDIO_DIR);
    for (const dir of [PUBLIC_BIO_AUDIO_DIR, DIST_BIO_AUDIO_DIR]) {
      for (const filename of [`${audioId}.mp3`, `${audioId}.wav`, `${audioId}.json`]) {
        try {
          const target = assertSafeChildPath(dir, filename);
          if (fs.existsSync(target)) fs.unlinkSync(target);
        } catch {
          // ignore missing files or read-only dist directory
        }
      }
    }

    const manifest = readStaticBioAudioManifest();
    const existed = Boolean(manifest.items[audioId]);
    delete manifest.items[audioId];
    manifest.updatedAtIso = new Date().toISOString();
    const manifestPath = assertSafeChildPath(PUBLIC_BIO_AUDIO_DIR, MANIFEST_FILENAME);
    atomicWriteFile(manifestPath, JSON.stringify(manifest, null, 2));
    return existed;
  });
}
