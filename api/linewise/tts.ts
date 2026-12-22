import crypto from 'node:crypto';
import { GoogleGenAI } from '@google/genai';

const FIREBASE_PROJECT_ID = (process.env.FIREBASE_PROJECT_ID || 'know-your-ncert-prod').trim();
const FIREBASE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';
let cachedCerts: Record<string, string> | null = null;
let cachedCertsExpiresAt = 0;
let lastCertsRefreshAt = 0;
const rateLimitStore = new Map<string, number[]>();

async function getFirebasePublicCerts(forceRefresh = false): Promise<Record<string, string>> {
  const now = Date.now();
  if (!forceRefresh && cachedCerts && now < cachedCertsExpiresAt) return cachedCerts;
  if (forceRefresh && cachedCerts && now - lastCertsRefreshAt < 15_000) return cachedCerts;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(FIREBASE_CERTS_URL, { signal: controller.signal });
    if (!res.ok) throw new Error(`Cert fetch ${res.status}`);
    const certs = (await res.json()) as Record<string, string>;
    const m = (res.headers.get('cache-control') || '').match(/max-age=(\d+)/i);
    cachedCerts = certs;
    cachedCertsExpiresAt = now + (m ? Math.max(60, Number(m[1])) : 3600) * 1000;
    lastCertsRefreshAt = now;
    return certs;
  } finally {
    clearTimeout(timer);
  }
}

function decodeBase64UrlJson<T>(segment: string): T | null {
  try {
    const norm = segment.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(Buffer.from(norm + '='.repeat((4 - (norm.length % 4)) % 4), 'base64').toString('utf8')) as T;
  } catch {
    return null;
  }
}

async function verifyFirebaseUserToken(
  authHeader: string | string[] | undefined
): Promise<{ ok: true; uid: string } | { ok: false; status: number; error: string }> {
  const headerValue = Array.isArray(authHeader) ? authHeader[0] : authHeader;
  if (!headerValue || !headerValue.startsWith('Bearer ')) {
    return { ok: false, status: 401, error: 'Please sign in to use AI and audio features.' };
  }
  const parts = headerValue.slice(7).trim().split('.');
  if (parts.length !== 3) return { ok: false, status: 401, error: 'Invalid authentication token format.' };
  const [headerB64, payloadB64, sigB64] = parts;
  const header = decodeBase64UrlJson<{ alg?: string; kid?: string }>(headerB64);
  const payload = decodeBase64UrlJson<{ aud?: string; iss?: string; sub?: string; exp?: number; iat?: number }>(payloadB64);
  if (!header || !payload || header.alg !== 'RS256' || !header.kid) {
    return { ok: false, status: 401, error: 'Unsupported or malformed authentication token.' };
  }
  try {
    let certs = await getFirebasePublicCerts();
    let cert = certs[header.kid];
    if (!cert) {
      certs = await getFirebasePublicCerts(true);
      cert = certs[header.kid];
    }
    if (!cert) return { ok: false, status: 401, error: 'Authentication signing key not recognized.' };
    const verifier = crypto.createVerify('RSA-SHA256');
    verifier.update(`${headerB64}.${payloadB64}`);
    verifier.end();
    const sigNorm = sigB64.replace(/-/g, '+').replace(/_/g, '/');
    const sigBuf = Buffer.from(sigNorm + '='.repeat((4 - (sigNorm.length % 4)) % 4), 'base64');
    if (!verifier.verify(cert, sigBuf)) return { ok: false, status: 401, error: 'Invalid authentication token signature.' };
    const nowSec = Math.floor(Date.now() / 1000);
    if (
      payload.aud !== FIREBASE_PROJECT_ID ||
      payload.iss !== `https://securetoken.google.com/${FIREBASE_PROJECT_ID}` ||
      !payload.sub ||
      typeof payload.exp !== 'number' ||
      payload.exp <= nowSec ||
      typeof payload.iat !== 'number' ||
      payload.iat > nowSec + 300
    ) {
      return { ok: false, status: 401, error: 'Your session expired. Please sign in again.' };
    }
    return { ok: true, uid: payload.sub };
  } catch {
    return { ok: false, status: 503, error: 'Could not verify authentication right now.' };
  }
}

function checkUserRateLimit(
  bucket: string,
  userKey: string,
  maxRequests: number,
  windowMs: number
): { allowed: true } | { allowed: false; retryAfterSec: number } {
  const now = Date.now();
  const key = `${bucket}:${userKey}`;
  const list = (rateLimitStore.get(key) || []).filter((ts) => now - ts < windowMs);
  if (list.length >= maxRequests) {
    const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - (list[0] ?? now))) / 1000));
    rateLimitStore.set(key, list);
    return { allowed: false, retryAfterSec };
  }
  list.push(now);
  rateLimitStore.set(key, list);
  return { allowed: true };
}

interface VercelLikeRequest {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
}

interface VercelLikeResponse {
  setHeader(name: string, value: string): void;
  status(code: number): VercelLikeResponse;
  json(body: unknown): void;
  end(): void;
}

interface SarvamVoicePreset {
  displayName: string;
  preferredName: string;
  preferredStyles: string[];
  v4Candidates: string[];
  v3FallbackSpeaker: string;
  pace: number;
}

interface ResolvedSarvamSpeaker {
  model: 'bulbul:v4-flash' | 'bulbul:v3';
  speaker: string;
  useInputsArray: boolean;
  useStreamEndpoint: boolean;
}

const VALID_LINEWISE_VOICES = new Set(['Kore', 'Puck', 'Charon', 'Zephyr']);

const VOICE_TO_SARVAM_PRESET: Record<string, SarvamVoicePreset> = {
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
const GEMINI_TTS_MODELS = ['gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts'];

const resolvedSpeakerCache = new Map<string, ResolvedSarvamSpeaker>();
const ttsMemCache = new Map<
  string,
  { audioBase64: string; mimeType: string; model: string; engine: string; speaker: string }
>();
const TTS_MEM_CACHE_MAX = 80;
let sarvamCooldownUntil = 0;

function cleanInputStr(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function sanitizeSpokenText(text: string): string {
  return text
    .replace(/\[L\d+\]/gi, ' ')
    .replace(/[*_`#~|<>]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 1400);
}

function computeTextHash(text: string): string {
  const clean = text.trim();
  let hash = 2166136261;
  for (let i = 0; i < clean.length; i++) {
    hash ^= clean.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function isTrustedApiOrigin(
  originHeader: string | undefined,
  reqHeaders: Record<string, string | string[] | undefined> | undefined
): boolean {
  if (!originHeader || originHeader === 'null') return false;
  const configuredAppUrl = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (configuredAppUrl && originHeader === configuredAppUrl) return true;
  const extraOrigins = (process.env.CORS_ALLOWED_ORIGINS || '')
    .split(',')
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  if (extraOrigins.includes(originHeader)) return true;
  try {
    const u = new URL(originHeader);
    if (u.protocol === 'capacitor:' && u.hostname === 'localhost') return true;
    if (u.protocol === 'https:' && u.hostname === 'localhost' && u.port === '') return true;
    if (process.env.NODE_ENV !== 'production' && (u.hostname === 'localhost' || u.hostname === '127.0.0.1')) {
      return true;
    }
    if (
      u.protocol === 'https:' &&
      (u.hostname === 'know-your-ncert-prod.web.app' ||
        u.hostname === 'know-your-ncert-prod.firebaseapp.com')
    ) {
      return true;
    }
    const rawHost = Array.isArray(reqHeaders?.host) ? reqHeaders?.host[0] : reqHeaders?.host;
    if (rawHost && u.host === rawHost) return true;
    const vercelHosts = [
      process.env.VERCEL_URL,
      process.env.VERCEL_BRANCH_URL,
      process.env.VERCEL_PROJECT_PRODUCTION_URL,
    ].filter((h): h is string => Boolean(h));
    if (u.protocol === 'https:' && vercelHosts.includes(u.hostname)) return true;
  } catch {
    return false;
  }
  return false;
}

function setCorsHeaders(req: VercelLikeRequest, res: VercelLikeResponse): void {
  const originHeader = Array.isArray(req.headers?.origin)
    ? req.headers?.origin[0]
    : req.headers?.origin;
  if (isTrustedApiOrigin(originHeader, req.headers) && originHeader) {
    res.setHeader('Access-Control-Allow-Origin', originHeader);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
  } else if (!originHeader) {
    res.setHeader('Access-Control-Allow-Origin', '*');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
  res.setHeader('Access-Control-Max-Age', '86400');
  res.setHeader('Vary', 'Origin');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
}

function buildWavFromPcm(
  pcm: Buffer,
  sampleRate = 24000,
  numChannels = 1,
  bitsPerSample = 16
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

function ensurePlayableAudio(
  buf: Buffer,
  rawMimeType: string
): { buffer: Buffer; mimeType: string } {
  const lower = (rawMimeType || '').toLowerCase();
  if (isWavHeader(buf)) {
    return { buffer: buf, mimeType: 'audio/wav' };
  }
  if (isMp3Buffer(buf) && !lower.includes('l16') && !lower.includes('pcm')) {
    return { buffer: buf, mimeType: 'audio/mpeg' };
  }
  if (lower.includes('l16') || lower.includes('pcm') || lower.includes('wav')) {
    const rateMatch = lower.match(/rate=(\d{4,6})/);
    const sampleRate = rateMatch ? Number.parseInt(rateMatch[1], 10) || 24000 : 24000;
    return {
      buffer: buildWavFromPcm(buf, sampleRate, 1, 16),
      mimeType: 'audio/wav',
    };
  }
  return { buffer: buf, mimeType: rawMimeType || 'audio/mpeg' };
}

function pickBestSpeakerFromErrorBody(
  errorText: string,
  preset: SarvamVoicePreset,
  targetLanguageCode: 'hi-IN' | 'en-IN'
): string | null {
  const structuredMatches = errorText.match(/\b[a-z][a-z0-9]*(?:_[a-z0-9]+){1,4}\b/g) || [];
  const uniqueIds = Array.from(new Set(structuredMatches)).filter(
    (id) =>
      !id.startsWith('output_') &&
      !id.startsWith('target_') &&
      !id.startsWith('speech_') &&
      !id.startsWith('enable_') &&
      !id.startsWith('api_')
  );
  if (uniqueIds.length === 0) return null;

  const preferredPrefix = `${preset.preferredName.toLowerCase()}_`;
  const matchingNameIds = uniqueIds.filter(
    (id) =>
      id.toLowerCase().startsWith(preferredPrefix) ||
      id.toLowerCase() === preset.preferredName.toLowerCase()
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
    if (targetLanguageCode === 'en-IN') {
      if (lower.includes('_en_')) score += 30;
      else if (lower.includes('_enhi_')) score += 26;
      else if (lower.includes('_hi_')) score += 14;
    } else {
      if (lower.includes('_enhi_')) score += 28;
      else if (lower.includes('_hi_')) score += 24;
      else if (lower.includes('_en_')) score += 16;
    }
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

async function callSarvamTtsOnce(
  apiKey: string,
  text: string,
  config: {
    model: 'bulbul:v4-flash' | 'bulbul:v3';
    speaker: string;
    pace: number;
    targetLanguageCode: 'hi-IN' | 'en-IN';
    useInputsArray: boolean;
    useStreamEndpoint: boolean;
  }
): Promise<{ ok: boolean; status: number; audioBuffer?: Buffer; errorText?: string }> {
  const url = config.useStreamEndpoint ? SARVAM_TTS_STREAM_URL : SARVAM_TTS_REST_URL;
  const payload: Record<string, unknown> = config.useInputsArray
    ? {
        inputs: [text],
        target_language_code: config.targetLanguageCode,
        model: config.model,
        speaker: config.speaker,
        pace: config.pace,
        speech_sample_rate: 24000,
        output_audio_codec: 'mp3',
      }
    : {
        text,
        target_language_code: config.targetLanguageCode,
        model: config.model,
        speaker: config.speaker,
        pace: config.pace,
        speech_sample_rate: 24000,
        output_audio_codec: 'mp3',
      };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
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

    if (contentType.includes('audio/') || contentType.includes('application/octet-stream')) {
      const arrBuf = await res.arrayBuffer();
      return { ok: true, status: res.status, audioBuffer: Buffer.from(arrBuf) };
    }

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

async function synthesizeSarvamClip(params: {
  text: string;
  phase: 'en' | 'hinglish';
  voiceName: string;
  apiKey: string;
}): Promise<{
  audioBuffer: Buffer;
  mimeType: string;
  model: string;
  speaker: string;
  displayVoice: string;
}> {
  const preset = VOICE_TO_SARVAM_PRESET[params.voiceName] ?? VOICE_TO_SARVAM_PRESET.Kore;
  const cleaned = sanitizeSpokenText(params.text);
  const targetLanguageCode: 'hi-IN' | 'en-IN' = params.phase === 'en' ? 'en-IN' : 'hi-IN';
  const cacheKey = `${params.voiceName}:${targetLanguageCode}`;

  const cached = resolvedSpeakerCache.get(cacheKey);
  if (cached) {
    const res = await callSarvamTtsOnce(params.apiKey, cleaned, {
      model: cached.model,
      speaker: cached.speaker,
      pace: preset.pace,
      targetLanguageCode,
      useInputsArray: cached.useInputsArray,
      useStreamEndpoint: cached.useStreamEndpoint,
    });
    if (res.ok && res.audioBuffer && res.audioBuffer.length >= 128) {
      const playable = ensurePlayableAudio(res.audioBuffer, 'audio/mpeg');
      return {
        audioBuffer: playable.buffer,
        mimeType: playable.mimeType,
        model: `sarvam:${cached.model}/${cached.speaker}`,
        speaker: cached.speaker,
        displayVoice: preset.displayName,
      };
    }
    if (res.status === 401 || res.status === 403 || res.status === 429) {
      throw new Error(`Sarvam AI error (${res.status}): ${(res.errorText || '').slice(0, 200)}`);
    }
    resolvedSpeakerCache.delete(cacheKey);
  }

  let useInputsArray = false;
  let lastStatus = 0;
  let lastErrorText = '';
  const triedSpeakers = new Set<string>();
  const queue =
    targetLanguageCode === 'en-IN'
      ? [...preset.v4Candidates].sort((a, b) => {
          const score = (s: string) =>
            s.includes('_en_') ? 3 : s.includes('_enhi_') ? 2 : s.includes('_hi_') ? 1 : 0;
          return score(b) - score(a);
        })
      : [...preset.v4Candidates];

  const sarvamDeadlineMs = Date.now() + 21_000;
  for (let i = 0; i < queue.length; i++) {
    if (Date.now() >= sarvamDeadlineMs) break;
    const candidateSpeaker = queue[i];
    if (triedSpeakers.has(candidateSpeaker)) continue;
    triedSpeakers.add(candidateSpeaker);

    for (const useStream of [true, false]) {
      if (Date.now() >= sarvamDeadlineMs) break;
      const attempt = await callSarvamTtsOnce(params.apiKey, cleaned, {
        model: 'bulbul:v4-flash',
        speaker: candidateSpeaker,
        pace: preset.pace,
        targetLanguageCode,
        useInputsArray,
        useStreamEndpoint: useStream,
      });

      if (attempt.ok && attempt.audioBuffer && attempt.audioBuffer.length >= 128) {
        const resolved: ResolvedSarvamSpeaker = {
          model: 'bulbul:v4-flash',
          speaker: candidateSpeaker,
          useInputsArray,
          useStreamEndpoint: useStream,
        };
        resolvedSpeakerCache.set(cacheKey, resolved);
        const playable = ensurePlayableAudio(attempt.audioBuffer, 'audio/mpeg');
        return {
          audioBuffer: playable.buffer,
          mimeType: playable.mimeType,
          model: `sarvam:bulbul:v4-flash/${candidateSpeaker}`,
          speaker: candidateSpeaker,
          displayVoice: preset.displayName,
        };
      }

      lastStatus = attempt.status;
      lastErrorText = attempt.errorText || '';
      if (attempt.status === 401 || attempt.status === 403 || attempt.status === 429) {
        throw new Error(`Sarvam AI (${attempt.status}): ${lastErrorText.slice(0, 200)}`);
      }

      if (
        !useInputsArray &&
        attempt.status === 422 &&
        lastErrorText.toLowerCase().includes('inputs') &&
        Date.now() < sarvamDeadlineMs
      ) {
        const retryInputs = await callSarvamTtsOnce(params.apiKey, cleaned, {
          model: 'bulbul:v4-flash',
          speaker: candidateSpeaker,
          pace: preset.pace,
          targetLanguageCode,
          useInputsArray: true,
          useStreamEndpoint: useStream,
        });
        if (retryInputs.ok && retryInputs.audioBuffer && retryInputs.audioBuffer.length >= 128) {
          useInputsArray = true;
          resolvedSpeakerCache.set(cacheKey, {
            model: 'bulbul:v4-flash',
            speaker: candidateSpeaker,
            useInputsArray: true,
            useStreamEndpoint: useStream,
          });
          const playable = ensurePlayableAudio(retryInputs.audioBuffer, 'audio/mpeg');
          return {
            audioBuffer: playable.buffer,
            mimeType: playable.mimeType,
            model: `sarvam:bulbul:v4-flash/${candidateSpeaker}`,
            speaker: candidateSpeaker,
            displayVoice: preset.displayName,
          };
        }
        lastStatus = retryInputs.status;
        lastErrorText = retryInputs.errorText || lastErrorText;
        if (retryInputs.status === 401 || retryInputs.status === 403 || retryInputs.status === 429) {
          throw new Error(`Sarvam AI (${retryInputs.status}): ${lastErrorText.slice(0, 200)}`);
        }
      }

      if ((attempt.status === 400 || attempt.status === 422) && lastErrorText) {
        const discovered = pickBestSpeakerFromErrorBody(lastErrorText, preset, targetLanguageCode);
        if (discovered && !triedSpeakers.has(discovered)) {
          queue.splice(i + 1, 0, discovered);
          break;
        }
        if (lastErrorText.toLowerCase().includes('speaker')) {
          break;
        }
      }
    }
  }

  for (const useInputs of [false, true]) {
    for (const useStream of [true, false]) {
      if (Date.now() >= sarvamDeadlineMs) break;
      const v3Attempt = await callSarvamTtsOnce(params.apiKey, cleaned, {
        model: 'bulbul:v3',
        speaker: preset.v3FallbackSpeaker,
        pace: preset.pace,
        targetLanguageCode,
        useInputsArray: useInputs,
        useStreamEndpoint: useStream,
      });
      if (v3Attempt.ok && v3Attempt.audioBuffer && v3Attempt.audioBuffer.length >= 128) {
        resolvedSpeakerCache.set(cacheKey, {
          model: 'bulbul:v3',
          speaker: preset.v3FallbackSpeaker,
          useInputsArray: useInputs,
          useStreamEndpoint: useStream,
        });
        const playable = ensurePlayableAudio(v3Attempt.audioBuffer, 'audio/mpeg');
        return {
          audioBuffer: playable.buffer,
          mimeType: playable.mimeType,
          model: `sarvam:bulbul:v3/${preset.v3FallbackSpeaker}`,
          speaker: preset.v3FallbackSpeaker,
          displayVoice: preset.displayName,
        };
      }
      lastStatus = v3Attempt.status;
      lastErrorText = v3Attempt.errorText || lastErrorText;
    }
  }

  throw new Error(`Sarvam AI TTS failed (${lastStatus || 'network'}): ${lastErrorText.slice(0, 200)}`);
}

export default async function handler(
  req: VercelLikeRequest,
  res: VercelLikeResponse
): Promise<void> {
  setCorsHeaders(req, res);

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const authCheck = await verifyFirebaseUserToken(req.headers?.authorization);
  if (!authCheck.ok) {
    res.status(authCheck.status).json({ error: authCheck.error });
    return;
  }
  const rateCheck = checkUserRateLimit('linewise-tts', authCheck.uid, 60, 10 * 60 * 1000);
  if (!rateCheck.allowed) {
    res.setHeader('Retry-After', String(rateCheck.retryAfterSec));
    res.status(429).json({
      error: `Too many audio requests. Please wait ${rateCheck.retryAfterSec}s before trying again.`,
    });
    return;
  }

  let body: Record<string, unknown> = {};
  if (typeof req.body === 'string') {
    try {
      body = JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      body = {};
    }
  } else if (req.body && typeof req.body === 'object') {
    body = req.body as Record<string, unknown>;
  }

  const text = cleanInputStr(body.text, 1800);
  const phase: 'en' | 'hinglish' = body.phase === 'hinglish' ? 'hinglish' : 'en';
  const requestedVoice = cleanInputStr(body.voiceName, 24);
  const voiceName = VALID_LINEWISE_VOICES.has(requestedVoice) ? requestedVoice : 'Kore';
  const chapterId = cleanInputStr(body.chapterId, 64) || 'chapter';
  const blockId = cleanInputStr(body.blockId, 48) || '';

  if (!text || text.length < 2) {
    res.status(400).json({ error: 'Text is required for TTS synthesis.' });
    return;
  }

  const memKey = `${chapterId}::${blockId}::${phase}::${voiceName}::${computeTextHash(text)}`;
  const memHit = ttsMemCache.get(memKey);
  if (memHit) {
    res.status(200).json({
      audioBase64: memHit.audioBase64,
      mimeType: memHit.mimeType,
      model: memHit.model,
      engine: memHit.engine,
      speaker: memHit.speaker,
      cached: true,
    });
    return;
  }

  const saveMem = (entry: {
    audioBase64: string;
    mimeType: string;
    model: string;
    engine: string;
    speaker: string;
  }) => {
    if (ttsMemCache.size >= TTS_MEM_CACHE_MAX) {
      const oldest = ttsMemCache.keys().next().value;
      if (oldest) ttsMemCache.delete(oldest);
    }
    ttsMemCache.set(memKey, entry);
  };

  // 1) Primary: Sarvam AI Bulbul
  const sarvamApiKey = (process.env.SARVAM_API_KEY || '').trim();
  if (sarvamApiKey && Date.now() >= sarvamCooldownUntil) {
    try {
      const out = await synthesizeSarvamClip({ text, phase, voiceName, apiKey: sarvamApiKey });
      const audioBase64 = out.audioBuffer.toString('base64');
      saveMem({
        audioBase64,
        mimeType: out.mimeType,
        model: out.model,
        engine: 'sarvam-ai',
        speaker: out.displayVoice,
      });
      res.status(200).json({
        audioBase64,
        mimeType: out.mimeType,
        model: out.model,
        engine: 'sarvam-ai',
        speaker: out.displayVoice,
        cached: false,
      });
      return;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('401') || msg.includes('403') || msg.includes('429')) {
        sarvamCooldownUntil = Date.now() + 2 * 60 * 1000;
      }
    }
  }

  // 2) Fallback: Gemini TTS (with automatic PCM -> WAV header wrapping for mobile/WebView compatibility)
  const geminiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!geminiKey) {
    res.status(503).json({
      error: sarvamApiKey
        ? 'Sarvam AI TTS is temporarily unavailable and GEMINI_API_KEY is not configured.'
        : 'Add SARVAM_API_KEY or GEMINI_API_KEY in your backend server environment variables.',
    });
    return;
  }

  // speechConfig and speechMetadata require apiVersion: 'v1beta' on @google/genai >= 3.0.0
  const ttsAi = new GoogleGenAI({
    apiKey: geminiKey,
    apiVersion: 'v1beta',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
  const speechStyle =
    phase === 'hinglish'
      ? 'Warm, friendly Indian NEET tutor explaining NCERT concepts clearly in natural Hinglish with crisp English scientific terms'
      : 'Clear, steady, articulate Indian academic reader reading NCERT textbook English verbatim';

  let lastErr: unknown = null;
  for (const model of GEMINI_TTS_MODELS) {
    try {
      const ttsResponse = await ttsAi.models.generateContent({
        model,
        contents: [
          {
            role: 'user',
            parts: model.startsWith('gemini-3.8-')
              ? [
                  {
                    text: sanitizeSpokenText(text),
                    speechMetadata: { style: speechStyle },
                  },
                ]
              : [{ text: `${speechStyle}:\n${sanitizeSpokenText(text)}` }],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      });

      const inlineData = ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData;
      const rawAudioBase64 = inlineData?.data ?? '';
      if (!rawAudioBase64) {
        throw new Error('Gemini TTS returned empty audio payload.');
      }

      const rawMime = inlineData?.mimeType || 'audio/L16;codec=pcm;rate=24000';
      const playable = ensurePlayableAudio(Buffer.from(rawAudioBase64, 'base64'), rawMime);
      const finalBase64 = playable.buffer.toString('base64');

      saveMem({
        audioBase64: finalBase64,
        mimeType: playable.mimeType,
        model,
        engine: 'gemini-tts',
        speaker: voiceName,
      });

      res.status(200).json({
        audioBase64: finalBase64,
        mimeType: playable.mimeType,
        model,
        engine: 'gemini-tts',
        speaker: voiceName,
        cached: false,
      });
      return;
    } catch (err) {
      lastErr = err;
    }
  }

  const errMsg = lastErr instanceof Error ? lastErr.message : 'TTS synthesis failed.';
  const isRateLimit = errMsg.includes('429') || errMsg.toLowerCase().includes('quota');
  res.status(isRateLimit ? 429 : 502).json({
    error: errMsg.slice(0, 220),
    quotaExhausted: isRateLimit,
  });
}
