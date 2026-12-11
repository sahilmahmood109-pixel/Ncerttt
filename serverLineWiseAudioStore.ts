import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const PUBLIC_LINEWISE_AUDIO_DIR = path.resolve(
  __dirname,
  'public',
  'assets',
  'linewise-audio',
);
export const DIST_LINEWISE_AUDIO_DIR = path.resolve(
  __dirname,
  'dist',
  'assets',
  'linewise-audio',
);
const MANIFEST_FILENAME = 'manifest.json';
const SAFE_CLIP_ID_REGEX = /^[a-zA-Z0-9_-]{1,120}$/;

export interface LineWiseStaticAudioEntry {
  clipId: string;
  chapterId: string;
  blockId: string;
  phase: 'en' | 'hinglish';
  voiceName: string;
  textHash: string;
  ttsEngine: string;
  speaker: string;
  mimeType: string;
  audioUrl: string;
  fileSizeBytes: number;
  updatedAtIso: string;
}

export interface LineWiseStaticAudioManifest {
  version: number;
  updatedAtIso: string;
  items: Record<string, LineWiseStaticAudioEntry>;
}

function sanitizeSegment(raw: string, maxLen: number): string {
  return raw
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, maxLen);
}

/**
 * Computes a deterministic short FNV-1a hash matching the client-side hash in `linewiseAudioEngine.ts`.
 */
export function computeLineWiseTextHash(text: string): string {
  const clean = text.trim();
  let hash = 2166136261;
  for (let i = 0; i < clean.length; i++) {
    hash ^= clean.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

/**
 * Builds a deterministic, path-safe clip identifier for permanent static audio caching.
 */
export function buildLineWiseClipId(params: {
  chapterId?: string;
  blockId?: string;
  phase: 'en' | 'hinglish';
  voiceName: string;
  text: string;
}): {
  clipId: string;
  safeChapterId: string;
  safeBlockId: string;
  textHash: string;
} {
  const textHash = computeLineWiseTextHash(params.text);
  const safeChapterId = sanitizeSegment(params.chapterId || 'chapter', 48) || 'chapter';
  const safeBlockId = sanitizeSegment(params.blockId || '', 32);
  const safeVoice = sanitizeSegment(params.voiceName || 'Kore', 16) || 'Kore';

  let clipId = safeBlockId
    ? `${safeChapterId}__${safeBlockId}__${params.phase}__${safeVoice}`
    : `${safeChapterId}__h${crypto.createHash('sha1').update(params.text).digest('hex').slice(0, 12)}__${params.phase}__${safeVoice}`;

  clipId = clipId.slice(0, 120);
  if (!SAFE_CLIP_ID_REGEX.test(clipId)) {
    throw new Error('Invalid LineWise audio clip identifier.');
  }

  return {
    clipId,
    safeChapterId,
    safeBlockId: safeBlockId || 'clip',
    textHash,
  };
}

function assertSafeChildPath(baseDir: string, filename: string): string {
  const resolved = path.resolve(baseDir, filename);
  if (!resolved.startsWith(baseDir + path.sep)) {
    throw new Error('Invalid LineWise static audio file path.');
  }
  return resolved;
}

function ensureDir(dirPath: string): void {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function atomicWriteFile(filePath: string, data: Buffer | string): void {
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpPath, data);
  fs.renameSync(tmpPath, filePath);
}

/**
 * Compresses speech audio into ultra-compact 32 kbps mono 24 kHz MP3 via ffmpeg when available
 * so every NCERT block clip is tiny (~15-35 KB) and streams instantly to all students.
 */
function compressClipToCompactMp3(
  rawBuffer: Buffer,
  isWav: boolean,
): { buffer: Buffer; mimeType: string; ext: 'mp3' | 'wav' } {
  if (!isWav && rawBuffer.length < 36 * 1024) {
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
        maxBuffer: 12 * 1024 * 1024,
        timeout: 12000,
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
    // ffmpeg unavailable — keep original clean buffer
  }

  return {
    buffer: rawBuffer,
    mimeType: isWav ? 'audio/wav' : 'audio/mpeg',
    ext: isWav ? 'wav' : 'mp3',
  };
}

let manifestLock: Promise<void> = Promise.resolve();
function withManifestLock<T>(fn: () => T | Promise<T>): Promise<T> {
  const next = manifestLock.then(() => fn());
  manifestLock = next.then(
    () => undefined,
    () => undefined,
  );
  return next;
}

export function readLineWiseStaticAudioManifest(): LineWiseStaticAudioManifest {
  const candidatePaths = [
    path.join(PUBLIC_LINEWISE_AUDIO_DIR, MANIFEST_FILENAME),
    path.join(DIST_LINEWISE_AUDIO_DIR, MANIFEST_FILENAME),
  ];

  let manifest: LineWiseStaticAudioManifest = {
    version: 1,
    updatedAtIso: new Date().toISOString(),
    items: {},
  };

  for (const manifestPath of candidatePaths) {
    try {
      if (!fs.existsSync(manifestPath)) continue;
      const raw = fs.readFileSync(manifestPath, 'utf8');
      const parsed = JSON.parse(raw) as Partial<LineWiseStaticAudioManifest>;
      if (parsed && typeof parsed === 'object' && parsed.items && typeof parsed.items === 'object') {
        manifest = {
          version: Number(parsed.version) || 1,
          updatedAtIso: String(parsed.updatedAtIso || new Date().toISOString()),
          items: { ...(parsed.items as Record<string, LineWiseStaticAudioEntry>) },
        };
        break;
      }
    } catch {
      // try next candidate
    }
  }

  // Prune any manifest entry whose underlying audio file is missing on disk
  let pruned = false;
  for (const [clipId, entry] of Object.entries(manifest.items)) {
    const ext = entry.mimeType?.toLowerCase().includes('wav') ? 'wav' : 'mp3';
    const inPublic = fs.existsSync(path.join(PUBLIC_LINEWISE_AUDIO_DIR, `${clipId}.${ext}`));
    const inDist = fs.existsSync(path.join(DIST_LINEWISE_AUDIO_DIR, `${clipId}.${ext}`));
    if (!inPublic && !inDist) {
      delete manifest.items[clipId];
      pruned = true;
    }
  }

  if (pruned) {
    manifest.updatedAtIso = new Date().toISOString();
    try {
      ensureDir(PUBLIC_LINEWISE_AUDIO_DIR);
      const manifestPath = assertSafeChildPath(PUBLIC_LINEWISE_AUDIO_DIR, MANIFEST_FILENAME);
      atomicWriteFile(manifestPath, JSON.stringify(manifest, null, 2));
    } catch {
      // read-only container in production is safe
    }
  }

  return manifest;
}

/**
 * Checks if a matching permanent static MP3 clip already exists on disk for this block + textHash.
 * Returns both the manifest entry and base64 buffer so the API never calls Sarvam/Gemini twice.
 */
export function findFreshStaticLineWiseClip(
  clipId: string,
  expectedTextHash: string,
): { entry: LineWiseStaticAudioEntry; audioBase64: string } | null {
  if (!SAFE_CLIP_ID_REGEX.test(clipId)) return null;
  const manifest = readLineWiseStaticAudioManifest();
  const entry = manifest.items[clipId];
  if (!entry || entry.textHash !== expectedTextHash) return null;

  const ext = entry.mimeType.toLowerCase().includes('wav') ? 'wav' : 'mp3';
  const filename = `${clipId}.${ext}`;
  const dirs = [PUBLIC_LINEWISE_AUDIO_DIR, DIST_LINEWISE_AUDIO_DIR];

  for (const dir of dirs) {
    try {
      const fullPath = assertSafeChildPath(dir, filename);
      if (fs.existsSync(fullPath)) {
        const buf = fs.readFileSync(fullPath);
        if (buf.length >= 128) {
          return { entry, audioBase64: buf.toString('base64') };
        }
      }
    } catch {
      // continue checking next dir
    }
  }
  return null;
}

function isWavHeader(buf: Buffer): boolean {
  return (
    buf.length >= 44 &&
    buf.toString('ascii', 0, 4) === 'RIFF' &&
    buf.toString('ascii', 8, 12) === 'WAVE'
  );
}

function isMp3Buffer(buf: Buffer): boolean {
  if (buf.length < 4) return false;
  if (buf.toString('ascii', 0, 3) === 'ID3') return true;
  return buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0;
}

function wrapRawPcmAsWav(pcm: Buffer, sampleRate = 24000): Buffer {
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
  const blockAlign = numChannels * (bitsPerSample / 8);
  const header = Buffer.alloc(44);
  header.write('RIFF', 0, 'ascii');
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write('WAVE', 8, 'ascii');
  header.write('fmt ', 12, 'ascii');
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36, 'ascii');
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

function normalizeIncomingAudioBuffer(
  rawBuffer: Buffer,
  rawMimeType: string,
): { buffer: Buffer; isWav: boolean } {
  const lower = (rawMimeType || '').toLowerCase();
  if (isWavHeader(rawBuffer)) {
    return { buffer: rawBuffer, isWav: true };
  }
  if (isMp3Buffer(rawBuffer) && !lower.includes('l16') && !lower.includes('pcm')) {
    return { buffer: rawBuffer, isWav: false };
  }
  if (lower.includes('l16') || lower.includes('pcm') || lower.includes('wav')) {
    const rateMatch = lower.match(/rate=(\d{4,6})/);
    const sampleRate = rateMatch ? Number.parseInt(rateMatch[1], 10) || 24000 : 24000;
    return { buffer: wrapRawPcmAsWav(rawBuffer, sampleRate), isWav: true };
  }
  return { buffer: rawBuffer, isWav: false };
}

/**
 * Atomically saves a newly synthesized Sarvam/Gemini clip to `/public/assets/linewise-audio/`
 * and updates `manifest.json` so every future student plays it instantly with zero API cost.
 */
export async function saveStaticLineWiseClip(params: {
  clipId: string;
  chapterId: string;
  blockId: string;
  phase: 'en' | 'hinglish';
  voiceName: string;
  textHash: string;
  ttsEngine: string;
  speaker: string;
  mimeType: string;
  audioBuffer: Buffer;
}): Promise<{ entry: LineWiseStaticAudioEntry; finalBuffer: Buffer }> {
  if (!SAFE_CLIP_ID_REGEX.test(params.clipId)) {
    throw new Error('Invalid LineWise clip identifier.');
  }
  if (params.audioBuffer.length < 128) {
    throw new Error('Generated audio clip is too small to cache.');
  }

  const normalized = normalizeIncomingAudioBuffer(params.audioBuffer, params.mimeType);
  const {
    buffer: finalBuffer,
    mimeType: finalMimeType,
    ext,
  } = compressClipToCompactMp3(normalized.buffer, normalized.isWav);
  const staleExt = ext === 'wav' ? 'mp3' : 'wav';
  const audioFilename = `${params.clipId}.${ext}`;
  const staleFilename = `${params.clipId}.${staleExt}`;
  const updatedAtIso = new Date().toISOString();

  const entry: LineWiseStaticAudioEntry = {
    clipId: params.clipId,
    chapterId: params.chapterId,
    blockId: params.blockId,
    phase: params.phase,
    voiceName: params.voiceName,
    textHash: params.textHash,
    ttsEngine: params.ttsEngine,
    speaker: params.speaker,
    mimeType: finalMimeType,
    audioUrl: `/assets/linewise-audio/${audioFilename}`,
    fileSizeBytes: finalBuffer.length,
    updatedAtIso,
  };

  return withManifestLock(() => {
    try {
      ensureDir(PUBLIC_LINEWISE_AUDIO_DIR);
      const targetPath = assertSafeChildPath(PUBLIC_LINEWISE_AUDIO_DIR, audioFilename);
      const stalePath = assertSafeChildPath(PUBLIC_LINEWISE_AUDIO_DIR, staleFilename);
      const manifestPath = assertSafeChildPath(PUBLIC_LINEWISE_AUDIO_DIR, MANIFEST_FILENAME);

      atomicWriteFile(targetPath, finalBuffer);
      try {
        if (fs.existsSync(stalePath)) fs.unlinkSync(stalePath);
      } catch {
        // ignore stale cleanup
      }

      const manifest = readLineWiseStaticAudioManifest();
      manifest.items[params.clipId] = entry;
      manifest.updatedAtIso = updatedAtIso;
      atomicWriteFile(manifestPath, JSON.stringify(manifest, null, 2));
    } catch (err) {
      // In read-only prod filesystems, continue returning the playable buffer gracefully
      console.warn('[LineWise Static Audio] Could not write to disk (using runtime response):', err);
    }

    return { entry, finalBuffer };
  });
}

/**
 * Admin-only cleanup: deletes cached static LineWise audio clips for a given chapterId.
 */
export async function deleteStaticLineWiseChapterAudio(rawChapterId: string): Promise<number> {
  const safeChapterId = sanitizeSegment(rawChapterId, 48);
  if (!safeChapterId) {
    throw new Error('Invalid chapterId.');
  }

  return withManifestLock(() => {
    ensureDir(PUBLIC_LINEWISE_AUDIO_DIR);
    const manifest = readLineWiseStaticAudioManifest();
    let removed = 0;

    for (const [clipId, entry] of Object.entries(manifest.items)) {
      if (entry.chapterId !== safeChapterId) continue;
      for (const ext of ['mp3', 'wav'] as const) {
        try {
          const target = assertSafeChildPath(PUBLIC_LINEWISE_AUDIO_DIR, `${clipId}.${ext}`);
          if (fs.existsSync(target)) fs.unlinkSync(target);
        } catch {
          // ignore
        }
      }
      delete manifest.items[clipId];
      removed += 1;
    }

    if (removed > 0) {
      manifest.updatedAtIso = new Date().toISOString();
      const manifestPath = assertSafeChildPath(PUBLIC_LINEWISE_AUDIO_DIR, MANIFEST_FILENAME);
      atomicWriteFile(manifestPath, JSON.stringify(manifest, null, 2));
    }
    return removed;
  });
}
