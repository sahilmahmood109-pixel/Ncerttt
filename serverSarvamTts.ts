import type { EdgeSyncedBioCue, RawGeminiBioSegment } from './serverEdgeTts.ts';
import { measureAndCleanMp3Buffer } from './serverEdgeTts.ts';

export interface SarvamVoicePreset {
  displayName: string;
  /** Primary preferred speaker name prefix (e.g. 'sanchita') */
  preferredName: string;
  /** Preferred style keywords ranked highest first (e.g. education / elearning / companion / assistant) */
  preferredStyles: string[];
  /** Explicit bulbul:v4-flash speaker IDs to try before auto-discovery */
  v4Candidates: string[];
  /** Safe bulbul:v3 speaker fallback if v4-flash is unavailable */
  v3FallbackSpeaker: string;
  /** Speaking pace (0.5 - 2.0) */
  pace: number;
}

export const BIO_VOICE_TO_SARVAM_PRESET: Record<string, SarvamVoicePreset> = {
  // Default 'Kore': Sanchita — Female Educational Hinglish voice (user requested!)
  Kore: {
    displayName: 'Sanchita (Educational F)',
    preferredName: 'sanchita',
    preferredStyles: ['edtech', 'educat', 'companion', 'elearn', 'teach', 'narrat', 'assistant', 'convers'],
    v4Candidates: [
      'sanchita_hi_edtech',
      'sanchita_en_companion',
      'sanchita_enhi_companion',
      'sanchita_hi_companion',
      'sanchita_en_edtech',
      'sanchita',
    ],
    v3FallbackSpeaker: 'ishita',
    pace: 1.0,
  },
  // 'Puck': Male Indian Educational / Teacher voice
  Puck: {
    displayName: 'Kalpit / Shubh (Teacher M)',
    preferredName: 'kalpit',
    preferredStyles: ['edtech', 'educat', 'elearn', 'narrat', 'convers', 'assistant', 'companion'],
    v4Candidates: [
      'kalpit_en_edtech',
      'kalpit_hi_edtech',
      'shubh_hi_conversational',
      'shubh',
    ],
    v3FallbackSpeaker: 'shubh',
    pace: 1.0,
  },
  // 'Zephyr': Warm Hinglish Female Mentor (Ishita / Simran)
  Zephyr: {
    displayName: 'Ishita (Hinglish Mentor F)',
    preferredName: 'ishita',
    preferredStyles: ['companion', 'edtech', 'educat', 'convers', 'narrat', 'assistant'],
    v4Candidates: [
      'ishita_enhi_companion',
      'ishita_hi_edtech',
      'simran_hi_conversation',
      'ishita',
    ],
    v3FallbackSpeaker: 'ishita',
    pace: 1.0,
  },
  // 'Charon': Steady Indian Male Mentor (Aditya / Rohan)
  Charon: {
    displayName: 'Aditya (Mentor M)',
    preferredName: 'aditya',
    preferredStyles: ['convers', 'edtech', 'educat', 'narrat', 'assistant', 'companion'],
    v4Candidates: [
      'aditya_hi_conversational',
      'aditya_en_companion',
      'aditya_hi_edtech',
      'aditya',
    ],
    v3FallbackSpeaker: 'aditya',
    pace: 1.0,
  },
};

const SARVAM_TTS_REST_URL = 'https://api.sarvam.ai/text-to-speech';
const SARVAM_TTS_STREAM_URL = 'https://api.sarvam.ai/text-to-speech/stream';

// Cache resolved working { model, speaker, useInputsArray } per voiceName so subsequent segments/pages are instant!
interface ResolvedSarvamSpeaker {
  model: 'bulbul:v4-flash' | 'bulbul:v3';
  speaker: string;
  useInputsArray: boolean;
  useStreamEndpoint: boolean;
}
const resolvedSpeakerCache = new Map<string, ResolvedSarvamSpeaker>();

function sanitizeSpokenTextForSarvam(text: string): string {
  return text
    .replace(/\[L\d+\]/gi, ' ')
    .replace(/[*_`#~|<>]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 1400);
}

/**
 * Extracts valid speaker IDs from a Sarvam HTTP 400/422 validation error message
 * and picks the highest-scoring speaker matching the requested persona (e.g. Sanchita + educational).
 */
function pickBestSpeakerFromErrorBody(
  errorText: string,
  preset: SarvamVoicePreset,
  targetLanguageCode: 'hi-IN' | 'en-IN' = 'hi-IN',
): string | null {
  // Match structured v4 speaker IDs like sanchita_hi_education, sanchita_en_companion, etc.
  const structuredMatches = errorText.match(/\b[a-z][a-z0-9]*(?:_[a-z0-9]+){1,4}\b/g) || [];
  const uniqueIds = Array.from(new Set(structuredMatches)).filter(
    (id) =>
      !id.startsWith('output_') &&
      !id.startsWith('target_') &&
      !id.startsWith('speech_') &&
      !id.startsWith('enable_') &&
      !id.startsWith('api_'),
  );
  if (uniqueIds.length === 0) return null;

  const preferredPrefix = `${preset.preferredName.toLowerCase()}_`;
  const matchingNameIds = uniqueIds.filter(
    (id) => id.toLowerCase().startsWith(preferredPrefix) || id.toLowerCase() === preset.preferredName.toLowerCase(),
  );
  const pool = matchingNameIds.length > 0 ? matchingNameIds : uniqueIds;

  let bestId: string | null = null;
  let bestScore = -999;

  for (const id of pool) {
    const lower = id.toLowerCase();
    let score = 0;
    if (lower.startsWith(preferredPrefix) || lower === preset.preferredName.toLowerCase()) {
      score += 100;
    }
    // Score language tag based on whether we are reading English (en-IN) or Hinglish (hi-IN)
    if (targetLanguageCode === 'en-IN') {
      if (lower.includes('_en_')) score += 30;
      else if (lower.includes('_enhi_')) score += 26;
      else if (lower.includes('_hi_')) score += 14;
    } else {
      if (lower.includes('_enhi_')) score += 28;
      else if (lower.includes('_hi_')) score += 24;
      else if (lower.includes('_en_')) score += 16;
    }

    // Rank styles by educational / teaching suitability
    for (let sIdx = 0; sIdx < preset.preferredStyles.length; sIdx++) {
      if (lower.includes(preset.preferredStyles[sIdx])) {
        score += 45 - sIdx * 4;
        break;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestId = id;
    }
  }

  return bestId;
}

/**
 * Measures exact duration of a WAV RIFF PCM buffer if Sarvam returns WAV instead of MP3.
 */
function parseWavBufferInfo(buf: Buffer): {
  isWav: boolean;
  pcmData: Buffer;
  durationMs: number;
  sampleRate: number;
  numChannels: number;
  bitsPerSample: number;
} {
  if (
    buf.length < 44 ||
    buf.toString('ascii', 0, 4) !== 'RIFF' ||
    buf.toString('ascii', 8, 12) !== 'WAVE'
  ) {
    return {
      isWav: false,
      pcmData: Buffer.alloc(0),
      durationMs: 0,
      sampleRate: 24000,
      numChannels: 1,
      bitsPerSample: 16,
    };
  }

  let numChannels = 1;
  let sampleRate = 24000;
  let bitsPerSample = 16;
  let dataStart = 44;
  let dataSize = buf.length - 44;

  let offset = 12;
  while (offset + 8 <= buf.length) {
    const chunkId = buf.toString('ascii', offset, offset + 4);
    const chunkSize = buf.readUInt32LE(offset + 4);
    if (chunkId === 'fmt ' && offset + 24 <= buf.length) {
      numChannels = buf.readUInt16LE(offset + 10) || 1;
      sampleRate = buf.readUInt32LE(offset + 12) || 24000;
      bitsPerSample = buf.readUInt16LE(offset + 22) || 16;
    } else if (chunkId === 'data') {
      dataStart = offset + 8;
      dataSize = Math.min(chunkSize, buf.length - dataStart);
      break;
    }
    offset += 8 + chunkSize + (chunkSize % 2);
  }

  const bytesPerSec = Math.max(1, sampleRate * numChannels * (bitsPerSample / 8));
  const pcmData = buf.subarray(dataStart, dataStart + dataSize);
  const durationMs = (pcmData.length / bytesPerSec) * 1000;
  return {
    isWav: true,
    pcmData,
    durationMs,
    sampleRate,
    numChannels,
    bitsPerSample,
  };
}

function buildWavFromPcm(
  pcm: Buffer,
  sampleRate: number,
  numChannels: number,
  bitsPerSample: number,
): Buffer {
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

interface SarvamRawSegmentResponse {
  ok: boolean;
  status: number;
  audioBuffer?: Buffer;
  errorText?: string;
}

async function callSarvamTtsOnce(
  apiKey: string,
  text: string,
  config: {
    model: 'bulbul:v4-flash' | 'bulbul:v3';
    speaker: string;
    pace: number;
    targetLanguageCode?: 'hi-IN' | 'en-IN';
    useInputsArray: boolean;
    useStreamEndpoint: boolean;
  },
): Promise<SarvamRawSegmentResponse> {
  const url = config.useStreamEndpoint ? SARVAM_TTS_STREAM_URL : SARVAM_TTS_REST_URL;
  const langCode = config.targetLanguageCode || 'hi-IN';
  const payload: Record<string, unknown> = config.useInputsArray
    ? {
        inputs: [text],
        target_language_code: langCode,
        model: config.model,
        speaker: config.speaker,
        pace: config.pace,
        speech_sample_rate: 24000,
        output_audio_codec: 'mp3',
      }
    : {
        text,
        target_language_code: langCode,
        model: config.model,
        speaker: config.speaker,
        pace: config.pace,
        speech_sample_rate: 24000,
        output_audio_codec: 'mp3',
      };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'api-subscription-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (!res.ok) {
      const errTxt = await res.text().catch(() => '');
      return { ok: false, status: res.status, errorText: errTxt };
    }

    if (
      contentType.includes('audio/') ||
      contentType.includes('application/octet-stream')
    ) {
      const arrBuf = await res.arrayBuffer();
      return { ok: true, status: res.status, audioBuffer: Buffer.from(arrBuf) };
    }

    // Standard JSON response: { request_id, audios: [base64] }
    const json = (await res.json()) as { audios?: unknown };
    const firstAudio = Array.isArray(json?.audios) ? json.audios[0] : null;
    if (typeof firstAudio !== 'string' || firstAudio.length < 32) {
      return { ok: false, status: 502, errorText: 'Sarvam API returned empty audios array.' };
    }
    return {
      ok: true,
      status: res.status,
      audioBuffer: Buffer.from(firstAudio, 'base64'),
    };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Resolves the exact valid Sarvam speaker & endpoint for the chosen voiceName on the first segment,
 * automatically discovering Sanchita's exact Bulbul v4 educational/companion speaker ID if needed.
 */
async function resolveAndSynthesizeFirstSegment(
  apiKey: string,
  voiceName: string,
  preset: SarvamVoicePreset,
  text: string,
  targetLanguageCode: 'hi-IN' | 'en-IN' = 'hi-IN',
): Promise<{
  resolved: ResolvedSarvamSpeaker;
  audioBuffer: Buffer;
}> {
  const cacheKey = `${voiceName}:${targetLanguageCode}`;
  const cached = resolvedSpeakerCache.get(cacheKey);
  if (cached) {
    const res = await callSarvamTtsOnce(apiKey, text, {
      model: cached.model,
      speaker: cached.speaker,
      pace: preset.pace,
      targetLanguageCode,
      useInputsArray: cached.useInputsArray,
      useStreamEndpoint: cached.useStreamEndpoint,
    });
    if (res.ok && res.audioBuffer) {
      return { resolved: cached, audioBuffer: res.audioBuffer };
    }
    if (res.status === 401 || res.status === 403 || res.status === 429) {
      throw new Error(
        `Sarvam AI error (${res.status}): ${(res.errorText || 'Check SARVAM_API_KEY or credit balance').slice(0, 260)}`,
      );
    }
    // Cached config invalidated (e.g. model update) — rediscover below
    resolvedSpeakerCache.delete(cacheKey);
  }

  let useInputsArray = false;
  let lastErrorText = '';
  let lastStatus = 0;

  // Phase 1: Try bulbul:v4-flash candidates (preferring language-matched candidates first)
  const triedSpeakers = new Set<string>();
  const queue =
    targetLanguageCode === 'en-IN'
      ? [...preset.v4Candidates].sort((a, b) => {
          const score = (s: string) =>
            s.includes('_en_') ? 3 : s.includes('_enhi_') ? 2 : s.includes('_hi_') ? 1 : 0;
          return score(b) - score(a);
        })
      : [...preset.v4Candidates];

  for (let i = 0; i < queue.length; i++) {
    const candidateSpeaker = queue[i];
    if (triedSpeakers.has(candidateSpeaker)) continue;
    triedSpeakers.add(candidateSpeaker);

    // Prefer streaming endpoint first (natively returns crisp compact MP3!), fallback to REST endpoint
    for (const useStream of [true, false]) {
      const attempt = await callSarvamTtsOnce(apiKey, text, {
        model: 'bulbul:v4-flash',
        speaker: candidateSpeaker,
        pace: preset.pace,
        targetLanguageCode,
        useInputsArray,
        useStreamEndpoint: useStream,
      });

      if (attempt.ok && attempt.audioBuffer && attempt.audioBuffer.length >= 144) {
        const resolved: ResolvedSarvamSpeaker = {
          model: 'bulbul:v4-flash',
          speaker: candidateSpeaker,
          useInputsArray,
          useStreamEndpoint: useStream,
        };
        resolvedSpeakerCache.set(cacheKey, resolved);
        return { resolved, audioBuffer: attempt.audioBuffer };
      }

      lastStatus = attempt.status;
      lastErrorText = attempt.errorText || '';

      if (attempt.status === 401 || attempt.status === 403) {
        throw new Error(
          `Sarvam AI authentication failed (${attempt.status}). Please verify your SARVAM_API_KEY in Settings > Secrets.`,
        );
      }
      if (attempt.status === 429) {
        throw new Error(
          `Sarvam AI rate limit / credit quota reached (429): ${lastErrorText.slice(0, 220)}`,
        );
      }

      // If API wants `inputs` array instead of `text`, probe with inputs array for this candidate
      if (
        !useInputsArray &&
        attempt.status === 422 &&
        lastErrorText.toLowerCase().includes('inputs')
      ) {
        const retryInputs = await callSarvamTtsOnce(apiKey, text, {
          model: 'bulbul:v4-flash',
          speaker: candidateSpeaker,
          pace: preset.pace,
          targetLanguageCode,
          useInputsArray: true,
          useStreamEndpoint: useStream,
        });
        if (retryInputs.ok && retryInputs.audioBuffer && retryInputs.audioBuffer.length >= 144) {
          useInputsArray = true;
          const resolved: ResolvedSarvamSpeaker = {
            model: 'bulbul:v4-flash',
            speaker: candidateSpeaker,
            useInputsArray: true,
            useStreamEndpoint: useStream,
          };
          resolvedSpeakerCache.set(cacheKey, resolved);
          return { resolved, audioBuffer: retryInputs.audioBuffer };
        }
        lastStatus = retryInputs.status;
        lastErrorText = retryInputs.errorText || lastErrorText;
        if (retryInputs.status === 401 || retryInputs.status === 403) {
          throw new Error(
            `Sarvam AI authentication failed (${retryInputs.status}). Please verify your SARVAM_API_KEY in Settings > Secrets.`,
          );
        }
        if (retryInputs.status === 429) {
          throw new Error(
            `Sarvam AI rate limit / credit quota reached (429): ${lastErrorText.slice(0, 220)}`,
          );
        }
      }

      // Auto-discover exact valid speaker from Sarvam's validation error message!
      if ((attempt.status === 400 || attempt.status === 422) && lastErrorText) {
        const discovered = pickBestSpeakerFromErrorBody(
          lastErrorText,
          preset,
          targetLanguageCode,
        );
        if (discovered && !triedSpeakers.has(discovered)) {
          queue.splice(i + 1, 0, discovered);
          break; // skip redundant REST probe for invalid speaker and jump straight to discovered valid speaker!
        }
        if (lastErrorText.toLowerCase().includes('speaker')) {
          break; // invalid speaker name — move to next candidate without probing REST
        }
      }
    }
  }

  // Phase 2: Fallback cleanly to bulbul:v3 stable speaker
  for (const useInputs of [false, true]) {
    for (const useStream of [true, false]) {
      const v3Attempt = await callSarvamTtsOnce(apiKey, text, {
        model: 'bulbul:v3',
        speaker: preset.v3FallbackSpeaker,
        pace: preset.pace,
        targetLanguageCode,
        useInputsArray: useInputs,
        useStreamEndpoint: useStream,
      });
      if (v3Attempt.ok && v3Attempt.audioBuffer && v3Attempt.audioBuffer.length >= 144) {
        const resolved: ResolvedSarvamSpeaker = {
          model: 'bulbul:v3',
          speaker: preset.v3FallbackSpeaker,
          useInputsArray: useInputs,
          useStreamEndpoint: useStream,
        };
        resolvedSpeakerCache.set(cacheKey, resolved);
        return { resolved, audioBuffer: v3Attempt.audioBuffer };
      }
      lastStatus = v3Attempt.status;
      lastErrorText = v3Attempt.errorText || lastErrorText;
    }
  }

  throw new Error(
    `Sarvam AI TTS failed (${lastStatus || 'network'}): ${lastErrorText.slice(0, 260) || 'Unknown error'}`,
  );
}

async function synthesizeSegmentWithResolvedSarvam(
  apiKey: string,
  text: string,
  resolved: ResolvedSarvamSpeaker,
  pace: number,
): Promise<Buffer> {
  let lastErr: unknown = null;
  for (let attempt = 1; attempt <= 3; attempt++) {
    let fatalErr: Error | null = null;
    try {
      const res = await callSarvamTtsOnce(apiKey, text, {
        model: resolved.model,
        speaker: resolved.speaker,
        pace,
        useInputsArray: resolved.useInputsArray,
        useStreamEndpoint: resolved.useStreamEndpoint,
      });
      if (res.ok && res.audioBuffer && res.audioBuffer.length >= 144) {
        return res.audioBuffer;
      }
      if (res.status === 401 || res.status === 403 || res.status === 429) {
        fatalErr = new Error(`Sarvam AI (${res.status}): ${(res.errorText || '').slice(0, 200)}`);
      } else {
        lastErr = new Error(`Sarvam segment HTTP ${res.status}: ${(res.errorText || '').slice(0, 180)}`);
      }
    } catch (err) {
      lastErr = err;
    }
    if (fatalErr) throw fatalErr;
    if (attempt < 3) {
      await new Promise((r) => setTimeout(r, 300 * attempt));
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error('Sarvam AI segment synthesis failed');
}

/**
 * Synthesizes EVERY verified Hinglish segment individually via Sarvam AI Bulbul TTS
 * (defaulting to Sanchita female educational voice), measures exact audio frame duration
 * per segment, concatenates seamlessly into ONE audio payload, and computes ZERO-DRIFT
 * exact millisecond startSec/endSec cues!
 */
export async function synthesizeSyncedSarvamSegments(
  segments: RawGeminiBioSegment[],
  voiceName: string,
  apiKey: string,
): Promise<{
  audioBase64: string;
  mimeType: string;
  durationSec: number;
  totalMs: number;
  cues: EdgeSyncedBioCue[];
  sarvamModel: string;
  sarvamSpeaker: string;
}> {
  const preset = BIO_VOICE_TO_SARVAM_PRESET[voiceName] ?? BIO_VOICE_TO_SARVAM_PRESET.Kore;
  const nonEmpty = segments.filter((s) => sanitizeSpokenTextForSarvam(s.spokenText).length >= 4);
  if (nonEmpty.length === 0) {
    throw new Error('No spoken segments available to synthesize.');
  }

  // Synthesize segment 0 first to resolve & cache the exact valid Sanchita speaker + endpoint
  const firstText = sanitizeSpokenTextForSarvam(nonEmpty[0].spokenText);
  const { resolved, audioBuffer: firstBuf } = await resolveAndSynthesizeFirstSegment(
    apiKey,
    voiceName,
    preset,
    firstText,
  );

  const rawBuffers: Buffer[] = new Array(nonEmpty.length);
  rawBuffers[0] = firstBuf;

  // Synthesize remaining segments in parallel batches of 3 (fast + gentle on Sarvam concurrency)
  const CONCURRENCY = 3;
  for (let i = 1; i < nonEmpty.length; i += CONCURRENCY) {
    const slice = nonEmpty.slice(i, i + CONCURRENCY);
    const batchOut = await Promise.all(
      slice.map((seg) =>
        synthesizeSegmentWithResolvedSarvam(
          apiKey,
          sanitizeSpokenTextForSarvam(seg.spokenText),
          resolved,
          preset.pace,
        ),
      ),
    );
    for (let j = 0; j < batchOut.length; j++) {
      rawBuffers[i + j] = batchOut[j];
    }
  }

  // Detect whether Sarvam returned WAV or MP3 and measure EXACT per-segment duration
  const firstWavCheck = parseWavBufferInfo(rawBuffers[0]);
  const segmentDurationsMs: number[] = [];
  let finalBuffer: Buffer;
  let mimeType: string;

  if (firstWavCheck.isWav) {
    const pcmChunks: Buffer[] = [];
    for (let idx = 0; idx < rawBuffers.length; idx++) {
      const info = parseWavBufferInfo(rawBuffers[idx]);
      if (!info.isWav) {
        throw new Error(`Sarvam AI returned mixed WAV/non-WAV audio at segment ${idx + 1}.`);
      }
      if (
        info.sampleRate !== firstWavCheck.sampleRate ||
        info.numChannels !== firstWavCheck.numChannels ||
        info.bitsPerSample !== firstWavCheck.bitsPerSample
      ) {
        throw new Error(`Sarvam AI returned mismatched WAV parameters at segment ${idx + 1}.`);
      }
      pcmChunks.push(info.pcmData);
      segmentDurationsMs.push(info.durationMs);
    }
    finalBuffer = buildWavFromPcm(
      Buffer.concat(pcmChunks),
      firstWavCheck.sampleRate,
      firstWavCheck.numChannels,
      firstWavCheck.bitsPerSample,
    );
    mimeType = 'audio/wav';
  } else {
    // Pure MP3 frame walking & cleaning -> exact 0.00ms frame durations + seamless playback!
    const mp3Chunks: Buffer[] = [];
    for (let idx = 0; idx < rawBuffers.length; idx++) {
      const buf = rawBuffers[idx];
      if (parseWavBufferInfo(buf).isWav) {
        throw new Error(`Sarvam AI returned mixed MP3/WAV audio at segment ${idx + 1}.`);
      }
      const measured = measureAndCleanMp3Buffer(buf);
      mp3Chunks.push(measured.framesBuffer);
      segmentDurationsMs.push(measured.durationMs);
    }
    finalBuffer = Buffer.concat(mp3Chunks);
    mimeType = 'audio/mpeg';
  }

  const totalMs = Math.max(
    1,
    segmentDurationsMs.reduce((sum, ms) => sum + ms, 0),
  );

  let cursorMs = 0;
  const cues: EdgeSyncedBioCue[] = nonEmpty.map((seg, idx) => {
    const segMs = segmentDurationsMs[idx] || 0;
    const startSec = Math.round((cursorMs / 1000) * 1000) / 1000;
    const startFrac = Math.round((cursorMs / totalMs) * 10000) / 10000;
    cursorMs += segMs;
    const endSec = Math.round((cursorMs / 1000) * 1000) / 1000;
    const endFrac =
      idx === nonEmpty.length - 1 ? 1 : Math.round((cursorMs / totalMs) * 10000) / 10000;

    const cue: EdgeSyncedBioCue = {
      startFrac,
      endFrac,
      startSec,
      endSec,
      anchorQuote: seg.anchorQuote,
      spokenText: seg.spokenText,
    };
    if (seg.lineStart !== undefined) {
      cue.lineStart = seg.lineStart;
      cue.lineEnd = Math.max(seg.lineStart, seg.lineEnd ?? seg.lineStart);
    }
    return cue;
  });

  return {
    audioBase64: finalBuffer.toString('base64'),
    mimeType,
    durationSec: Math.max(1, Math.round(totalMs / 1000)),
    totalMs: Math.round(totalMs),
    cues,
    sarvamModel: resolved.model,
    sarvamSpeaker: resolved.speaker,
  };
}

/**
 * Synthesizes a single NCERT LineWise block clip (EN Read or Hinglish Explain) via Sarvam AI Bulbul,
 * returning a clean audio Buffer (MP3 or WAV) ready for permanent static caching & instant streaming.
 */
export async function synthesizeSingleSarvamClip(params: {
  text: string;
  phase: 'en' | 'hinglish';
  voiceName: string;
  apiKey: string;
}): Promise<{
  audioBuffer: Buffer;
  mimeType: string;
  sarvamModel: string;
  sarvamSpeaker: string;
  displayVoice: string;
}> {
  const preset = BIO_VOICE_TO_SARVAM_PRESET[params.voiceName] ?? BIO_VOICE_TO_SARVAM_PRESET.Kore;
  const cleaned = sanitizeSpokenTextForSarvam(params.text);
  if (cleaned.length < 2) {
    throw new Error('Text is too short to synthesize.');
  }

  const targetLanguageCode: 'en-IN' | 'hi-IN' =
    params.phase === 'en' ? 'en-IN' : 'hi-IN';

  const { resolved, audioBuffer } = await resolveAndSynthesizeFirstSegment(
    params.apiKey,
    params.voiceName,
    preset,
    cleaned,
    targetLanguageCode,
  );

  const wavCheck = parseWavBufferInfo(audioBuffer);
  if (wavCheck.isWav) {
    return {
      audioBuffer,
      mimeType: 'audio/wav',
      sarvamModel: resolved.model,
      sarvamSpeaker: resolved.speaker,
      displayVoice: preset.displayName,
    };
  }

  const cleanedMp3 = measureAndCleanMp3Buffer(audioBuffer);
  return {
    audioBuffer: cleanedMp3.framesBuffer.length >= 128 ? cleanedMp3.framesBuffer : audioBuffer,
    mimeType: 'audio/mpeg',
    sarvamModel: resolved.model,
    sarvamSpeaker: resolved.speaker,
    displayVoice: preset.displayName,
  };
}
