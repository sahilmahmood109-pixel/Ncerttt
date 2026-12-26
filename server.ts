import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  checkUserRateLimit,
  verifyFirebaseUserToken,
} from './api/_lib/authAndRateLimit.ts';
import type { EdgeSyncedBioCue, RawGeminiBioSegment } from './serverEdgeTts.ts';
import { verifyAndSnapSegmentLines } from './serverEdgeTts.ts';
import {
  synthesizeSingleSarvamClip,
  synthesizeSyncedSarvamSegments,
} from './serverSarvamTts.ts';
import {
  DIST_BIO_AUDIO_DIR,
  PUBLIC_BIO_AUDIO_DIR,
  deleteStaticBioPageAudio,
  readStaticBioAudioManifest,
  saveStaticBioPageAudio,
} from './serverBioStaticStore.ts';
import {
  DIST_LINEWISE_AUDIO_DIR,
  PUBLIC_LINEWISE_AUDIO_DIR,
  buildLineWiseClipId,
  deleteStaticLineWiseChapterAudio,
  findFreshStaticLineWiseClip,
  readLineWiseStaticAudioManifest,
  saveStaticLineWiseClip,
} from './serverLineWiseAudioStore.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const ACTIVE_GEMINI_MODEL = 'gemini-4-hydrogen';
const TTS_GEMINI_MODEL = 'gemini-3.8-flash-lite-tts';
const TTS_FALLBACK_GEMINI_MODEL = 'gemini-3.8-flash-tts';
const TTS_MODEL_CANDIDATES = [TTS_GEMINI_MODEL, TTS_FALLBACK_GEMINI_MODEL] as const;
const VALID_BIO_VOICE_NAMES = new Set(['Kore', 'Puck', 'Charon', 'Zephyr']);
const ADMIN_EMAIL = 'sahilmahmood109@gmail.com';
const SERVER_STARTED_AT_ISO = new Date().toISOString();

// Module-scope dedicated v1beta client for Gemini 3.8 TTS (speechMetadata & speechConfig require v1beta)
let cachedTtsClient: GoogleGenAI | null = null;
let cachedTtsApiKey = '';
function getTtsAiClient(apiKey: string): GoogleGenAI {
  if (!cachedTtsClient || cachedTtsApiKey !== apiKey) {
    cachedTtsClient = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    cachedTtsApiKey = apiKey;
  }
  return cachedTtsClient;
}

const VALID_SUBJECT_SCOPES = new Set(['all', 'zoology', 'botany', 'chemistry', 'physics']);
const VALID_SUBJECT_NAMES = new Set(['Zoology', 'Botany', 'Chemistry', 'Physics']);

// Read Firebase projectId from firebase-applet-config.json for cryptographic ID-token verification
function loadFirebaseProjectId(): string {
  try {
    const raw = fs.readFileSync(path.resolve(__dirname, 'firebase-applet-config.json'), 'utf8');
    const parsed = JSON.parse(raw) as { projectId?: string };
    return typeof parsed.projectId === 'string' ? parsed.projectId.trim() : '';
  } catch {
    return '';
  }
}

const FIREBASE_PROJECT_ID = loadFirebaseProjectId();
const FIREBASE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

let cachedFirebaseCerts: Record<string, string> | null = null;
let cachedFirebaseCertsExpiresAt = 0;
let lastFirebaseCertsRefreshAt = 0;

async function getFirebasePublicCerts(forceRefresh = false): Promise<Record<string, string>> {
  const now = Date.now();
  if (
    !forceRefresh &&
    cachedFirebaseCerts &&
    now < cachedFirebaseCertsExpiresAt
  ) {
    return cachedFirebaseCerts;
  }
  if (forceRefresh && cachedFirebaseCerts && now - lastFirebaseCertsRefreshAt < 15_000) {
    return cachedFirebaseCerts;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(FIREBASE_CERTS_URL, { signal: controller.signal });
    if (!res.ok) {
      throw new Error(`Failed to fetch Firebase public certificates (${res.status}).`);
    }
    const certs = (await res.json()) as Record<string, string>;
    const cacheControl = res.headers.get('cache-control') || '';
    const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
    const maxAgeSec = maxAgeMatch ? Math.max(60, Number(maxAgeMatch[1])) : 3600;
    cachedFirebaseCerts = certs;
    cachedFirebaseCertsExpiresAt = now + maxAgeSec * 1000;
    lastFirebaseCertsRefreshAt = now;
    return certs;
  } finally {
    clearTimeout(timer);
  }
}

function decodeBase64UrlJson<T>(segment: string): T | null {
  try {
    const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
    const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
    const decoded = Buffer.from(padded, 'base64').toString('utf8');
    return JSON.parse(decoded) as T;
  } catch {
    return null;
  }
}

async function verifyAdminFirebaseToken(
  authHeader: string | undefined
): Promise<{ ok: true; uid: string; email: string } | { ok: false; status: number; error: string }> {
  if (!FIREBASE_PROJECT_ID) {
    return { ok: false, status: 503, error: 'Firebase project configuration is unavailable.' };
  }
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { ok: false, status: 401, error: 'Missing admin authentication token.' };
  }
  const token = authHeader.slice('Bearer '.length).trim();
  const parts = token.split('.');
  if (parts.length !== 3) {
    return { ok: false, status: 401, error: 'Invalid authentication token format.' };
  }

  const [headerB64, payloadB64, signatureB64] = parts;
  const header = decodeBase64UrlJson<{ alg?: string; kid?: string }>(headerB64);
  const payload = decodeBase64UrlJson<{
    aud?: string;
    iss?: string;
    sub?: string;
    exp?: number;
    iat?: number;
    email?: string;
    email_verified?: boolean;
  }>(payloadB64);

  if (!header || !payload || header.alg !== 'RS256' || !header.kid) {
    return { ok: false, status: 401, error: 'Unsupported or malformed token header.' };
  }

  try {
    let certs = await getFirebasePublicCerts();
    let cert = certs[header.kid];
    if (!cert) {
      certs = await getFirebasePublicCerts(true);
      cert = certs[header.kid];
    }
    if (!cert) {
      return { ok: false, status: 401, error: 'Signing key not recognized.' };
    }

    const verifier = crypto.createVerify('RSA-SHA256');
    verifier.update(`${headerB64}.${payloadB64}`);
    verifier.end();
    const sigNorm = signatureB64.replace(/-/g, '+').replace(/_/g, '/');
    const sigPad = sigNorm + '='.repeat((4 - (sigNorm.length % 4)) % 4);
    const sigBuf = Buffer.from(sigPad, 'base64');
    const validSig = verifier.verify(cert, sigBuf);
    if (!validSig) {
      return { ok: false, status: 401, error: 'Invalid token signature.' };
    }

    const nowSec = Math.floor(Date.now() / 1000);
    const expectedIss = `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`;
    if (
      payload.aud !== FIREBASE_PROJECT_ID ||
      payload.iss !== expectedIss ||
      !payload.sub ||
      typeof payload.exp !== 'number' ||
      payload.exp <= nowSec ||
      typeof payload.iat !== 'number' ||
      payload.iat > nowSec + 300
    ) {
      return { ok: false, status: 401, error: 'Authentication token is expired or invalid.' };
    }

    const email = String(payload.email || '').trim().toLowerCase();
    if (email !== ADMIN_EMAIL || payload.email_verified !== true) {
      return { ok: false, status: 403, error: 'Verified administrator access required.' };
    }

    return { ok: true, uid: payload.sub, email };
  } catch {
    return { ok: false, status: 503, error: 'Could not verify admin session right now.' };
  }
}

// ============================================================================
// PACIFIC TIME WINDOW & LIVE API USAGE TELEMETRY
// ============================================================================

interface ServerApiUsageEvent {
  id: string;
  timestampMs: number;
  timestampIso: string;
  pacificDateKey: string;
  model: string;
  subjectScope: string;
  mistakesCount: number;
  status: 'success' | 'rate_limited' | 'error';
  httpStatus: number;
  promptTokens: number;
  outputTokens: number;
  totalTokens: number;
  latencyMs: number;
  errorMessage?: string;
}

const MAX_IN_MEMORY_EVENTS = 500;
const apiUsageEvents: ServerApiUsageEvent[] = [];

interface DailyServerBucket {
  requests: number;
  successCount: number;
  errorCount: number;
  rateLimitHits: number;
  promptTokens: number;
  outputTokens: number;
  totalTokens: number;
  totalLatencyMs: number;
  latencySamples: number;
}

const dailyServerBuckets = new Map<string, DailyServerBucket>();
let lastRateLimitEvent: { timestampIso: string; message: string } | null = null;
const sinceBootTotals = {
  requests: 0,
  successCount: 0,
  errorCount: 0,
  rateLimitHits: 0,
  totalTokens: 0,
};

function getPacificDateKey(date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Los_Angeles',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const y = parts.find((p) => p.type === 'year')?.value ?? '2026';
  const m = parts.find((p) => p.type === 'month')?.value ?? '01';
  const d = parts.find((p) => p.type === 'day')?.value ?? '01';
  return `${y}-${m}-${d}`;
}

function getNextPacificMidnightInfo(now = new Date()): {
  nextResetIso: string;
  secondsUntilReset: number;
} {
  // Find the exact UTC timestamp of the next midnight in America/Los_Angeles
  const todayKey = getPacificDateKey(now);
  let low = now.getTime();
  let high = low + 26 * 60 * 60 * 1000;
  // Binary search down to minute precision
  while (high - low > 60 * 1000) {
    const mid = Math.floor((low + high) / 2);
    if (getPacificDateKey(new Date(mid)) === todayKey) {
      low = mid;
    } else {
      high = mid;
    }
  }
  const nextResetMs = high;
  return {
    nextResetIso: new Date(nextResetMs).toISOString(),
    secondsUntilReset: Math.max(0, Math.round((nextResetMs - now.getTime()) / 1000)),
  };
}

function recordServerApiUsage(event: ServerApiUsageEvent): void {
  apiUsageEvents.unshift(event);
  if (apiUsageEvents.length > MAX_IN_MEMORY_EVENTS) {
    apiUsageEvents.length = MAX_IN_MEMORY_EVENTS;
  }

  sinceBootTotals.requests += 1;
  sinceBootTotals.totalTokens += event.totalTokens;
  if (event.status === 'success') sinceBootTotals.successCount += 1;
  else if (event.status === 'rate_limited') {
    sinceBootTotals.rateLimitHits += 1;
    sinceBootTotals.errorCount += 1;
    lastRateLimitEvent = {
      timestampIso: event.timestampIso,
      message: event.errorMessage || 'HTTP 429 rate limit reached',
    };
  } else {
    sinceBootTotals.errorCount += 1;
  }

  const bucket = dailyServerBuckets.get(event.pacificDateKey) ?? {
    requests: 0,
    successCount: 0,
    errorCount: 0,
    rateLimitHits: 0,
    promptTokens: 0,
    outputTokens: 0,
    totalTokens: 0,
    totalLatencyMs: 0,
    latencySamples: 0,
  };
  bucket.requests += 1;
  bucket.promptTokens += event.promptTokens;
  bucket.outputTokens += event.outputTokens;
  bucket.totalTokens += event.totalTokens;
  if (event.status === 'success') {
    bucket.successCount += 1;
    bucket.totalLatencyMs += event.latencyMs;
    bucket.latencySamples += 1;
  } else if (event.status === 'rate_limited') {
    bucket.rateLimitHits += 1;
    bucket.errorCount += 1;
  } else {
    bucket.errorCount += 1;
  }
  dailyServerBuckets.set(event.pacificDateKey, bucket);

  // Prune buckets older than 30 days
  if (dailyServerBuckets.size > 35) {
    const sortedKeys = Array.from(dailyServerBuckets.keys()).sort();
    for (const oldKey of sortedKeys.slice(0, sortedKeys.length - 30)) {
      dailyServerBuckets.delete(oldKey);
    }
  }
}

function buildAdminApiUsageSnapshot() {
  const now = new Date();
  const nowMs = now.getTime();
  const oneMinuteAgoMs = nowMs - 60_000;
  const pacificDateKey = getPacificDateKey(now);
  const { nextResetIso, secondsUntilReset } = getNextPacificMidnightInfo(now);

  let minuteRequests = 0;
  let minuteTokens = 0;
  let minuteErrors = 0;
  let minuteRateLimited = 0;

  for (const ev of apiUsageEvents) {
    if (ev.timestampMs < oneMinuteAgoMs) break;
    minuteRequests += 1;
    minuteTokens += ev.totalTokens;
    if (ev.status === 'rate_limited') {
      minuteRateLimited += 1;
      minuteErrors += 1;
    } else if (ev.status === 'error') {
      minuteErrors += 1;
    }
  }

  const todayBucket = dailyServerBuckets.get(pacificDateKey) ?? {
    requests: 0,
    successCount: 0,
    errorCount: 0,
    rateLimitHits: 0,
    promptTokens: 0,
    outputTokens: 0,
    totalTokens: 0,
    totalLatencyMs: 0,
    latencySamples: 0,
  };

  return {
    apiKeyConfigured: Boolean((process.env.GEMINI_API_KEY || '').trim()),
    activeModel: ACTIVE_GEMINI_MODEL,
    serverStartedAtIso: SERVER_STARTED_AT_ISO,
    pacificDateKey,
    nextDailyResetIso: nextResetIso,
    secondsUntilReset,
    liveMinute: {
      requests: minuteRequests,
      tokens: minuteTokens,
      errors: minuteErrors,
      rateLimited: minuteRateLimited,
    },
    today: {
      requests: todayBucket.requests,
      successCount: todayBucket.successCount,
      errorCount: todayBucket.errorCount,
      rateLimitHits: todayBucket.rateLimitHits,
      promptTokens: todayBucket.promptTokens,
      outputTokens: todayBucket.outputTokens,
      totalTokens: todayBucket.totalTokens,
      avgLatencyMs:
        todayBucket.latencySamples > 0
          ? Math.round(todayBucket.totalLatencyMs / todayBucket.latencySamples)
          : 0,
    },
    sinceBoot: { ...sinceBootTotals },
    lastRateLimit: lastRateLimitEvent,
    recentCalls: apiUsageEvents.slice(0, 30).map((ev) => ({
      id: ev.id,
      timestampIso: ev.timestampIso,
      pacificDateKey: ev.pacificDateKey,
      model: ev.model,
      subjectScope: ev.subjectScope,
      mistakesCount: ev.mistakesCount,
      status: ev.status,
      httpStatus: ev.httpStatus,
      promptTokens: ev.promptTokens,
      outputTokens: ev.outputTokens,
      totalTokens: ev.totalTokens,
      latencyMs: ev.latencyMs,
      errorMessage: ev.errorMessage ?? '',
    })),
    referenceLimits: {
      freeTierRpm: 15,
      freeTierRpd: 1500,
      freeTierTpm: 250000,
    },
  };
}

// ============================================================================
// MISTAKE ANALYSIS GENERATION
// ============================================================================

interface IncomingMistakePayload {
  questionId: string;
  subject: string;
  chapterTitle: string;
  chapterCode: string;
  classLevel: string;
  section: string;
  prompt: string;
  assertion?: string;
  reason?: string;
  selectedOption: string;
  correctOption: string;
  ncertRef?: string;
  explanation?: string;
  wrongCount: number;
}

interface GeneratedFact {
  concept: string;
  statement: string;
  ncertRef: string;
}

interface GeneratedChapterSection {
  subject: 'Zoology' | 'Botany' | 'Chemistry' | 'Physics';
  chapter: string;
  correctedFacts: GeneratedFact[];
  extraNcertPoints: string[];
  trapAlert: string;
}

interface GeneratedMistakeNoteResponse {
  title: string;
  executiveSummary: string;
  chapterSections: GeneratedChapterSection[];
}

function cleanInputStr(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

/** Preserves line breaks (\n) while collapsing horizontal whitespace so [L1]..[LN] line structure stays intact. */
function cleanMultilineInputStr(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .filter((line) => line.length > 0)
    .join('\n')
    .slice(0, maxLen);
}

function sanitizeMistakes(raw: unknown): IncomingMistakePayload[] {
  if (!Array.isArray(raw)) return [];
  const cleaned: IncomingMistakePayload[] = [];
  const seenIds = new Set<string>();

  for (const item of raw.slice(0, 45)) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const questionId = cleanInputStr(obj.questionId, 64);
    const prompt = cleanInputStr(obj.prompt, 900);
    const correctOption = cleanInputStr(obj.correctOption, 400);
    if (!questionId || seenIds.has(questionId) || !prompt || !correctOption) continue;

    seenIds.add(questionId);
    const rawSubject = cleanInputStr(obj.subject, 32);
    const subject = VALID_SUBJECT_NAMES.has(rawSubject) ? rawSubject : 'Zoology';
    const wrongCountRaw = Number(obj.wrongCount);
    const wrongCount = Number.isFinite(wrongCountRaw)
      ? Math.max(1, Math.min(999, Math.round(wrongCountRaw)))
      : 1;

    cleaned.push({
      questionId,
      subject,
      chapterTitle: cleanInputStr(obj.chapterTitle, 140) || 'NCERT Chapter',
      chapterCode: cleanInputStr(obj.chapterCode, 16) || '',
      classLevel: cleanInputStr(obj.classLevel, 24) || 'Class XI/XII',
      section: cleanInputStr(obj.section, 32) || 'mcq',
      prompt,
      assertion: cleanInputStr(obj.assertion, 500) || undefined,
      reason: cleanInputStr(obj.reason, 500) || undefined,
      selectedOption: cleanInputStr(obj.selectedOption, 400) || 'Marked incorrectly',
      correctOption,
      ncertRef: cleanInputStr(obj.ncertRef, 160) || undefined,
      explanation: cleanInputStr(obj.explanation, 900) || undefined,
      wrongCount,
    });
  }

  return cleaned;
}

function isRetryableGeminiError(err: unknown): boolean {
  const status = Number((err as { status?: number })?.status ?? 0);
  if (status === 429 || status === 500 || status === 502 || status === 503 || status === 504) {
    return true;
  }
  const msg = (err instanceof Error ? err.message : String(err)).toLowerCase();
  return (
    msg.includes('503') ||
    msg.includes('500') ||
    msg.includes('unavailable') ||
    msg.includes('overloaded') ||
    msg.includes('timeout') ||
    msg.includes('econnreset') ||
    msg.includes('fetch failed')
  );
}

function getHttpStatusForGeminiError(err: unknown): {
  status: number;
  message: string;
  isRateLimit: boolean;
} {
  const rawStatus = Number((err as { status?: number })?.status ?? 0);
  const rawMsg = err instanceof Error ? err.message : String(err);
  const lower = rawMsg.toLowerCase();

  if (rawStatus === 401 || rawStatus === 403 || lower.includes('api key')) {
    return {
      status: 503,
      message: 'AI service configuration is invalid or unauthorized. Please verify GEMINI_API_KEY on the server.',
      isRateLimit: false,
    };
  }
  if (
    rawStatus === 429 ||
    lower.includes('quota') ||
    lower.includes('rate limit') ||
    lower.includes('resource_exhausted')
  ) {
    const isDailyFreeTier =
      lower.includes('perday') ||
      lower.includes('per day') ||
      lower.includes('free_tier_requests');
    const retryMatch = rawMsg.match(/"retryDelay"\s*:\s*"(\d+)s"/i);
    const retrySec = retryMatch ? Number(retryMatch[1]) : 0;
    let waitHint = '';
    if (retrySec >= 3600) {
      const hrs = Math.floor(retrySec / 3600);
      const mins = Math.round((retrySec % 3600) / 60);
      waitHint = ` (resets in ~${hrs}h ${mins}m)`;
    } else if (retrySec >= 60) {
      waitHint = ` (retry in ~${Math.ceil(retrySec / 60)}m)`;
    }
    return {
      status: 429,
      message: isDailyFreeTier
        ? `Daily Free Tier Gemini API quota reached${waitHint}. Upgrading to a billing-enabled API key in Settings > Secrets increases your daily quota.`
        : 'AI rate limit reached temporarily. Please wait a few seconds and try again.',
      isRateLimit: true,
    };
  }
  if (
    lower.includes('timed out') ||
    lower.includes('timeout') ||
    lower.includes('deadline exceeded') ||
    lower.includes('etimedout') ||
    (err as { name?: string })?.name === 'AbortError'
  ) {
    return {
      status: 504,
      message: 'AI took too long to respond. Please tap Retry to try again.',
      isRateLimit: false,
    };
  }
  if (rawStatus >= 500 || lower.includes('unavailable') || lower.includes('overloaded')) {
    return {
      status: 503,
      message: 'AI service is temporarily busy. Please try again in a moment.',
      isRateLimit: false,
    };
  }
  return {
    status: 502,
    message: 'Could not generate an AI response right now. Please try again.',
    isRateLimit: false,
  };
}

function normalizeGeneratedNote(
  parsed: unknown,
  mistakes: IncomingMistakePayload[],
  subjectScope: string
): GeneratedMistakeNoteResponse {
  const raw = (parsed && typeof parsed === 'object' ? parsed : {}) as Record<string, unknown>;

  const fallbackChapters = Array.from(new Set(mistakes.map((m) => m.chapterTitle)));
  const fallbackTitle =
    subjectScope !== 'all'
      ? `NCERT Mistake Revision Sheet — ${subjectScope.charAt(0).toUpperCase() + subjectScope.slice(1)}`
      : fallbackChapters.length === 1
      ? `NCERT Revision Sheet — ${fallbackChapters[0]}`
      : `Personal NCERT Mistake Revision Sheet (${fallbackChapters.length} Chapters)`;

  const title = cleanInputStr(raw.title, 180) || fallbackTitle;
  const executiveSummary =
    cleanInputStr(raw.executiveSummary, 1600) ||
    `Focused NCERT revision sheet covering ${mistakes.length} recent mistake${mistakes.length === 1 ? '' : 's'} across ${fallbackChapters.length} chapter${fallbackChapters.length === 1 ? '' : 's'}.`;

  const rawSections = Array.isArray(raw.chapterSections) ? raw.chapterSections : [];
  const chapterSections: GeneratedChapterSection[] = [];

  for (const sec of rawSections.slice(0, 35)) {
    if (!sec || typeof sec !== 'object') continue;
    const s = sec as Record<string, unknown>;
    const rawSubj = cleanInputStr(s.subject, 32);
    const subject: 'Zoology' | 'Botany' | 'Chemistry' | 'Physics' =
      rawSubj === 'Botany' ||
      rawSubj === 'Chemistry' ||
      rawSubj === 'Physics' ||
      rawSubj === 'Zoology'
        ? rawSubj
        : 'Zoology';
    const chapter = cleanInputStr(s.chapter, 150);
    if (!chapter) continue;

    const rawFacts = Array.isArray(s.correctedFacts) ? s.correctedFacts : [];
    const correctedFacts: GeneratedFact[] = [];
    for (const f of rawFacts.slice(0, 25)) {
      if (!f || typeof f !== 'object') continue;
      const fo = f as Record<string, unknown>;
      const statement = cleanInputStr(fo.statement, 600);
      if (!statement) continue;
      correctedFacts.push({
        concept: cleanInputStr(fo.concept, 90),
        statement,
        ncertRef: cleanInputStr(fo.ncertRef, 140),
      });
    }

    const rawExtras = Array.isArray(s.extraNcertPoints) ? s.extraNcertPoints : [];
    const extraNcertPoints: string[] = [];
    for (const ep of rawExtras.slice(0, 8)) {
      const text = cleanInputStr(ep, 450);
      if (text) extraNcertPoints.push(text);
    }

    const trapAlert =
      cleanInputStr(s.trapAlert, 360) ||
      'Watch closely for exact NCERT wording, exceptions, and numerical qualifiers in this chapter.';

    if (correctedFacts.length > 0 || extraNcertPoints.length > 0) {
      chapterSections.push({
        subject,
        chapter,
        correctedFacts,
        extraNcertPoints,
        trapAlert,
      });
    }
  }

  if (chapterSections.length === 0) {
    throw new Error('Model returned empty chapter sections.');
  }

  return {
    title,
    executiveSummary,
    chapterSections,
  };
}

const NOTE_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: 'Concise, academic NCERT revision note title (under 110 characters).',
    },
    executiveSummary: {
      type: Type.STRING,
      description:
        'Ultra-crisp 1-2 short sentences (max 30 words) spotlighting the exact weak themes to revise first.',
    },
    chapterSections: {
      type: Type.ARRAY,
      description: 'Chapter-by-chapter structured NCERT revision tables covering every mistake provided.',
      items: {
        type: Type.OBJECT,
        properties: {
          subject: {
            type: Type.STRING,
            enum: ['Zoology', 'Botany', 'Chemistry', 'Physics'],
          },
          chapter: {
            type: Type.STRING,
            description: 'Exact NCERT chapter name.',
          },
          correctedFacts: {
            type: Type.ARRAY,
            description:
              'Every missed question converted into an ultra-crisp, table-ready NCERT fact row (Concept | Crisp Fact | Ref).',
            items: {
              type: Type.OBJECT,
              properties: {
                concept: {
                  type: Type.STRING,
                  description:
                    'Short 2-5 word key term, enzyme, structure, law, or parameter for Column 1 of the fact table (e.g., "SA Node Pacemaker", "C4 Primary Acceptor", "Ideal Gas Work").',
                },
                statement: {
                  type: Type.STRING,
                  description:
                    'Ultra-crisp 1-line NCERT fact fixing the mistake (max 18-22 words; punchy telegraphic exam style, exact values/terms, zero fluff or question phrasing).',
                },
                ncertRef: {
                  type: Type.STRING,
                  description:
                    'Compact NCERT tag like "XI Ch.18" or "XII p.112" if known, otherwise empty string.',
                },
              },
              required: ['concept', 'statement', 'ncertRef'],
            },
          },
          extraNcertPoints: {
            type: Type.ARRAY,
            description:
              '2 to 4 ultra-crisp rapid-fire NCERT pointers in "Key Term: exact fact/value/exception" format (max 16-18 words each) from the same micro-topic.',
            items: {
              type: Type.STRING,
            },
          },
          trapAlert: {
            type: Type.STRING,
            description:
              'One razor-sharp 1-line warning in "Avoid: [common mistake] -> Remember: [exact NCERT truth]" style (max 20 words).',
          },
        },
        required: ['subject', 'chapter', 'correctedFacts', 'extraNcertPoints', 'trapAlert'],
      },
    },
  },
  required: ['title', 'executiveSummary', 'chapterSections'],
};

const SYSTEM_INSTRUCTION = `You are a senior NEET-UG NCERT Biology (Zoology & Botany), Chemistry, and Physics faculty author creating ultra-crisp, table-formatted revision cheat sheets.

Strict Rules:
1. Language: PURE NCERT ENGLISH ONLY. Use exact Class XI & XII NCERT textbook terminology, scientific names, chemical formulas/equations, and numerical constants. Never use Hinglish, slang, emojis, or conversational filler.
2. Maximum Crispness (Zero Fluff): Write in punchy, telegraphic NEET topper-sheet style — short, dense, high-yield lines (12-20 words max per fact). Cut filler phrases like "It is important to note that", "The question asks", or long textbook paragraphs.
3. Table-Ready Corrected Facts: Convert EVERY single student mistake into a crisp table row inside "correctedFacts" with:
   - "concept": a sharp 2-5 word topic/term label (Column 1).
   - "statement": the exact NCERT fact, value, mechanism, or rule fixing the mistake in 1 crisp line (Column 2).
   - "ncertRef": short NCERT ref tag (Column 3, e.g., "XI Ch.15" or "").
   Never leave out any mistake. Never phrase as a question.
4. Rapid-Fire Extra NCERT Points: For each chapter, add 2 to 4 ultra-crisp closely related high-yield NCERT pointers inside "extraNcertPoints" strictly in "Key Term: crisp NCERT fact/exception/value" format so they scan cleanly in seconds.
5. Razor-Sharp Trap Alert: Write 1 ultra-crisp line in "trapAlert" using "Avoid: [wrong trap] -> Remember: [exact NCERT rule]" format exposing the distractor.
6. Clean Plain Strings: Do not use markdown asterisks (**) or bullet prefixes (- or •) inside strings. Stay 100% faithful to NCERT textbooks and the verified answers provided.`;

function buildUserPrompt(mistakes: IncomingMistakePayload[], subjectScope: string): string {
  const byChapter = new Map<string, IncomingMistakePayload[]>();
  for (const m of mistakes) {
    const key = `${m.subject} :: ${m.chapterCode ? `Ch. ${m.chapterCode} ` : ''}${m.chapterTitle} (${m.classLevel})`;
    const list = byChapter.get(key) ?? [];
    list.push(m);
    byChapter.set(key, list);
  }

  const lines: string[] = [
    `Generate a personalized pure NCERT English revision sheet for a NEET-UG student.`,
    `Subject Scope: ${subjectScope === 'all' ? 'All Subjects' : subjectScope.toUpperCase()}`,
    `Total Unanalyzed Mistakes Included: ${mistakes.length}`,
    '',
    'MISTAKES TO ANALYZE (grouped by chapter):',
  ];

  for (const [chapterHeader, items] of byChapter.entries()) {
    lines.push('');
    lines.push(`=== ${chapterHeader} ===`);
    items.forEach((m, idx) => {
      lines.push(`${idx + 1}. [Missed ${m.wrongCount}x | ${m.section.toUpperCase()}]`);
      if (m.assertion && m.reason) {
        lines.push(`   Assertion: ${m.assertion}`);
        lines.push(`   Reason: ${m.reason}`);
      } else {
        lines.push(`   Question: ${m.prompt}`);
      }
      lines.push(`   Student's Wrong Choice: ${m.selectedOption}`);
      lines.push(`   Verified NCERT Correct Answer: ${m.correctOption}`);
      if (m.ncertRef) {
        lines.push(`   NCERT Reference: ${m.ncertRef}`);
      }
      if (m.explanation) {
        lines.push(`   NCERT Explanation: ${m.explanation}`);
      }
    });
  }

  return lines.join('\n');
}

interface GeminiGenerationResult {
  text: string;
  model: string;
  promptTokens: number;
  outputTokens: number;
  totalTokens: number;
}

async function generateWithRetry(
  ai: GoogleGenAI,
  userPrompt: string
): Promise<GeminiGenerationResult> {
  const candidates: { model: string; thinkingLevel: ThinkingLevel; timeoutMs: number }[] = [
    { model: FALLBACK_FAST_GEMINI_MODEL, thinkingLevel: ThinkingLevel.MINIMAL, timeoutMs: 40000 },
    { model: ACTIVE_GEMINI_MODEL, thinkingLevel: ThinkingLevel.LOW, timeoutMs: 40000 },
  ];

  let lastError: unknown = null;
  for (const cand of candidates) {
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const response = await withTimeout(
          ai.models.generateContent({
            model: cand.model,
            contents: userPrompt,
            config: {
              systemInstruction: SYSTEM_INSTRUCTION,
              responseMimeType: 'application/json',
              responseSchema: NOTE_RESPONSE_SCHEMA,
              thinkingConfig: {
                thinkingLevel: cand.thinkingLevel,
              },
            },
          }),
          cand.timeoutMs,
          `Mistake Notes AI (${cand.model})`,
        );
        const text = response.text;
        if (!text || !text.trim()) {
          throw new Error('Empty response received from Gemini.');
        }
        const meta = response.usageMetadata;
        const promptTokens = Number(meta?.promptTokenCount ?? 0) || 0;
        const outputTokens = Number(meta?.candidatesTokenCount ?? 0) || 0;
        const totalTokens =
          Number(meta?.totalTokenCount ?? 0) || promptTokens + outputTokens;
        return {
          text,
          model: cand.model,
          promptTokens,
          outputTokens,
          totalTokens,
        };
      } catch (err) {
        lastError = err;
        const mapped = getHttpStatusForGeminiError(err);
        if (mapped.isRateLimit) {
          // Immediately fall through to next model candidate on 429
          break;
        }
        if (attempt < 2 && isRetryableGeminiError(err)) {
          const delayMs = 600 + Math.floor(Math.random() * 250);
          await new Promise((resolve) => setTimeout(resolve, delayMs));
          continue;
        }
        break;
      }
    }
  }
  throw lastError;
}

const FALLBACK_FAST_GEMINI_MODEL = 'gemini-3.5-flash-lite';

function withTimeout<T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`${label} timed out after ${Math.round(timeoutMs / 1000)}s`));
    }, timeoutMs);
    promise
      .then((val) => {
        clearTimeout(timer);
        resolve(val);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');

  // Security headers + streaming Brotli / gzip compression for JS/CSS/HTML/JSON/SVG/text assets
  const COMPRESSIBLE_MIME_RE = /^(?:text\/|application\/(?:javascript|x-javascript|json|xml|wasm)|image\/svg\+xml)/i;
  const SKIP_COMPRESS_PATH_RE = /\.(?:mp3|wav|ogg|m4a|png|jpe?g|webp|gif|avif|ico|woff2?|ttf|pdf|bin|zip)$/i;
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');

    if (req.method !== 'GET' && req.method !== 'POST') {
      next();
      return;
    }
    const acceptEncoding = String(req.headers['accept-encoding'] || '');
    const supportsBrotli = /\bbr\b/i.test(acceptEncoding);
    const supportsGzip = /\bgzip\b/i.test(acceptEncoding);
    if (!supportsBrotli && !supportsGzip) {
      next();
      return;
    }
    if (
      req.headers.range ||
      req.path.startsWith('/api/') ||
      String(req.headers.accept || '').includes('text/event-stream') ||
      SKIP_COMPRESS_PATH_RE.test(req.path)
    ) {
      next();
      return;
    }

    const origWrite = res.write.bind(res);
    const origEnd = res.end.bind(res);
    let compStream: zlib.BrotliCompress | zlib.Gzip | null = null;
    let decided = false;

    const shouldCompress = () => {
      if (res.headersSent) return false;
      if (res.getHeader('content-encoding')) return false;
      const contentType = String(res.getHeader('content-type') || '');
      if (!contentType || contentType.includes('text/event-stream')) return false;
      if (!COMPRESSIBLE_MIME_RE.test(contentType)) return false;
      const contentLen = Number(res.getHeader('content-length') || 0);
      if (contentLen > 0 && contentLen < 1024) return false;
      return true;
    };

    const ensureStream = () => {
      if (decided) return compStream;
      decided = true;
      if (!shouldCompress()) return null;
      if (supportsBrotli) {
        res.setHeader('Content-Encoding', 'br');
        compStream = zlib.createBrotliCompress({
          params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 },
        });
      } else {
        res.setHeader('Content-Encoding', 'gzip');
        compStream = zlib.createGzip({ level: 6 });
      }
      res.removeHeader('Content-Length');
      res.append('Vary', 'Accept-Encoding');
      compStream.on('data', (chunk: Buffer) => {
        origWrite(chunk);
      });
      compStream.on('end', () => {
        origEnd();
      });
      compStream.on('error', () => {
        try {
          res.destroy();
        } catch {
          // ignore
        }
      });
      res.on('close', () => {
        if (compStream && !compStream.destroyed) {
          compStream.destroy();
        }
      });
      return compStream;
    };

    // Intercept writes/ends cleanly for both buffered and streamed responses
    res.write = ((chunk: any, encoding?: any, cb?: any): boolean => {
      const stream = ensureStream();
      if (stream) {
        return stream.write(chunk, encoding, cb);
      }
      return origWrite(chunk, encoding, cb);
    }) as typeof res.write;

    res.end = ((chunk?: any, encoding?: any, cb?: any): express.Response => {
      const hasBody = chunk !== undefined && chunk !== null && typeof chunk !== 'function';
      if (!decided && hasBody) {
        const byteLen = Buffer.isBuffer(chunk) ? chunk.length : Buffer.byteLength(String(chunk), typeof encoding === 'string' ? (encoding as BufferEncoding) : 'utf8');
        if (byteLen < 1024) {
          decided = true;
          return origEnd(chunk, encoding, cb);
        }
      }
      const stream = ensureStream();
      if (stream) {
        if (typeof chunk === 'function') {
          stream.end(chunk);
        } else if (hasBody) {
          stream.end(chunk, encoding, cb);
        } else {
          stream.end();
        }
        return res;
      }
      return origEnd(chunk, encoding, cb);
    }) as typeof res.end;

    next();
  });

  // Allow cross-origin API calls from Capacitor Android WebView (https://localhost), Firebase Hosting, and web clients
  app.use('/api', (req, res, next) => {
    const origin = req.headers.origin;
    const isTrustedOrigin = (() => {
      if (!origin || origin === 'null') return false;
      const configuredAppUrl = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
      if (configuredAppUrl && origin === configuredAppUrl) return true;
      try {
        const u = new URL(origin);
        if (u.protocol === 'capacitor:' && u.hostname === 'localhost') return true;
        if (u.protocol === 'https:' && u.hostname === 'localhost' && u.port === '') return true;
        if (!IS_PROD && (u.hostname === 'localhost' || u.hostname === '127.0.0.1')) return true;
        if (
          u.protocol === 'https:' &&
          (u.hostname.endsWith('.run.app') ||
            u.hostname.endsWith('.web.app') ||
            u.hostname.endsWith('.firebaseapp.com'))
        ) {
          return true;
        }
      } catch {
        return false;
      }
      return false;
    })();
    if (isTrustedOrigin && origin) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Access-Control-Allow-Credentials', 'true');
    } else if (!origin) {
      res.setHeader('Access-Control-Allow-Origin', '*');
    }
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
    res.setHeader('Access-Control-Max-Age', '86400');
    res.setHeader('Vary', 'Origin');
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  app.use('/api/linewise/extract-chunk', express.json({ limit: '20mb' }));
  app.use(express.json({ limit: '4mb' }));

  app.get('/api/health', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({ ok: true });
  });

  // Admin-only live Gemini API usage & rate-limit telemetry endpoint
  app.get('/api/admin/api-usage', async (req, res) => {
    const authResult = await verifyAdminFirebaseToken(req.headers.authorization);
    if (!authResult.ok) {
      res.status(authResult.status).json({ error: authResult.error });
      return;
    }
    res.setHeader('Cache-Control', 'no-store');
    res.json(buildAdminApiUsageSnapshot());
  });

  app.post('/api/mistake-notes/generate', async (req, res) => {
    const authCheck = await verifyFirebaseUserToken(req.headers.authorization);
    if (!authCheck.ok) {
      res.status(authCheck.status).json({ error: authCheck.error });
      return;
    }
    const rateCheck = checkUserRateLimit('mistake-notes', authCheck.uid, 10, 15 * 60 * 1000);
    if (!rateCheck.allowed) {
      res.setHeader('Retry-After', String(rateCheck.retryAfterSec));
      res.status(429).json({
        error: `Too many Mistake Notes requests. Please wait ${rateCheck.retryAfterSec}s before trying again.`,
      });
      return;
    }

    const startedMs = Date.now();
    const requestId = `api_${startedMs}_${Math.random().toString(36).slice(2, 7)}`;
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;
    const rawScope = cleanInputStr(body.subjectScope, 24).toLowerCase();
    const subjectScope = VALID_SUBJECT_SCOPES.has(rawScope) ? rawScope : 'all';
    const mistakes = sanitizeMistakes(body.mistakes);

    try {
      const apiKey = (process.env.GEMINI_API_KEY || '').trim();
      if (!apiKey) {
        const msg =
          'GEMINI_API_KEY is not configured on the server yet. Please add GEMINI_API_KEY in AI Studio Secrets.';
        recordServerApiUsage({
          id: requestId,
          timestampMs: Date.now(),
          timestampIso: new Date().toISOString(),
          pacificDateKey: getPacificDateKey(),
          model: ACTIVE_GEMINI_MODEL,
          subjectScope,
          mistakesCount: mistakes.length,
          status: 'error',
          httpStatus: 503,
          promptTokens: 0,
          outputTokens: 0,
          totalTokens: 0,
          latencyMs: Date.now() - startedMs,
          errorMessage: msg,
        });
        res.status(503).json({ error: msg });
        return;
      }

      if (mistakes.length === 0) {
        res.status(400).json({
          error: 'No valid unanalyzed mistakes were provided for note generation.',
        });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const userPrompt = buildUserPrompt(mistakes, subjectScope);
      const genResult = await generateWithRetry(ai, userPrompt);

      let parsed: unknown;
      try {
        parsed = JSON.parse(genResult.text);
      } catch {
        const stripped = genResult.text
          .replace(/^```(?:json)?\s*/i, '')
          .replace(/\s*```$/i, '')
          .trim();
        parsed = JSON.parse(stripped);
      }

      const note = normalizeGeneratedNote(parsed, mistakes, subjectScope);
      const latencyMs = Date.now() - startedMs;
      const pacificDateKey = getPacificDateKey();

      recordServerApiUsage({
        id: requestId,
        timestampMs: Date.now(),
        timestampIso: new Date().toISOString(),
        pacificDateKey,
        model: genResult.model,
        subjectScope,
        mistakesCount: mistakes.length,
        status: 'success',
        httpStatus: 200,
        promptTokens: genResult.promptTokens,
        outputTokens: genResult.outputTokens,
        totalTokens: genResult.totalTokens,
        latencyMs,
      });

      res.json({
        note,
        usage: {
          requestId,
          model: genResult.model,
          promptTokens: genResult.promptTokens,
          outputTokens: genResult.outputTokens,
          totalTokens: genResult.totalTokens,
          latencyMs,
          pacificDateKey,
        },
      });
    } catch (err) {
      console.error('Error generating AI NCERT mistake note:', err);
      const mapped = getHttpStatusForGeminiError(err);
      const latencyMs = Date.now() - startedMs;
      const pacificDateKey = getPacificDateKey();

      recordServerApiUsage({
        id: requestId,
        timestampMs: Date.now(),
        timestampIso: new Date().toISOString(),
        pacificDateKey,
        model: ACTIVE_GEMINI_MODEL,
        subjectScope,
        mistakesCount: mistakes.length,
        status: mapped.isRateLimit ? 'rate_limited' : 'error',
        httpStatus: mapped.status,
        promptTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
        latencyMs,
        errorMessage: mapped.message,
      });

      res.status(mapped.status).json({
        error: mapped.message,
        usage: {
          requestId,
          model: ACTIVE_GEMINI_MODEL,
          promptTokens: 0,
          outputTokens: 0,
          totalTokens: 0,
          latencyMs,
          pacificDateKey,
          status: mapped.isRateLimit ? 'rate_limited' : 'error',
          httpStatus: mapped.status,
        },
      });
    }
  });

  // ============================================================================
  // SAHIL AI — PER-QUESTION INSTANT NCERT DOUBT SOLVER (STREAMING + FAST FALLBACK)
  // ============================================================================

  const SAHIL_AI_SYSTEM_INSTRUCTION = `You are Sahil AI, a friendly, sharp NEET-UG NCERT mentor for Zoology, Botany, Chemistry, and Physics inside the "Know Your NCERT" app.
A student just solved a question and didn't fully understand the answer or has a follow-up doubt.

Strict Guidelines:
1. Persona: You are "Sahil AI". Be warm, clear, encouraging, and direct — like a top NEET Biology & Chemistry mentor explaining one-on-one.
2. Language Adaptation: If the student asks in Hinglish or Hindi, explain in natural, easy Hinglish while keeping exact NCERT terminology, biological names, enzymes, hormones, and chemical formulas in English. If they ask in English, answer in clear, simple English.
3. NCERT Fidelity: Ground every explanation strictly in Class XI & XII NCERT textbooks and the verified correct answer provided in the question context. Never invent non-NCERT claims.
4. Clarity & Brevity: Keep answers crisp and scannable (roughly 70-150 words unless the student asks for a deeper breakdown). Use short paragraphs or clean bullet points. Never write walls of text.
5. Direct Doubt Resolution: Address the student's exact confusion in the very first sentence. Clarify why their chosen option is wrong (if applicable), why the verified NCERT answer is right, and share a crisp NCERT line cue or quick memory trick.`;

  // In-memory LRU cache for instant (<10ms) responses on repeated quick-prompts on the same question
  const SAHIL_AI_CACHE_MAX = 150;
  const sahilAiAnswerCache = new Map<string, string>();

  app.post('/api/sahil-ai/ask', async (req, res) => {
    const authCheck = await verifyFirebaseUserToken(req.headers.authorization);
    if (!authCheck.ok) {
      res.status(authCheck.status).json({ error: authCheck.error });
      return;
    }
    const rateCheck = checkUserRateLimit('sahil-ai', authCheck.uid, 25, 10 * 60 * 1000);
    if (!rateCheck.allowed) {
      res.setHeader('Retry-After', String(rateCheck.retryAfterSec));
      res.status(429).json({
        error: `Too many AI requests. Please wait ${rateCheck.retryAfterSec}s before trying again.`,
      });
      return;
    }

    const startedMs = Date.now();
    const requestId = `sahil_${startedMs}_${Math.random().toString(36).slice(2, 7)}`;
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;

    const wantsStream = body.stream === true;
    const rawQ = (body.question && typeof body.question === 'object'
      ? body.question
      : {}) as Record<string, unknown>;
    const rawSubject = cleanInputStr(rawQ.subject, 24).toLowerCase();
    const subjectScope = VALID_SUBJECT_SCOPES.has(rawSubject) ? rawSubject : 'all';
    const studentMessage = cleanInputStr(body.studentMessage, 800);
    let usedModel = ACTIVE_GEMINI_MODEL;

    try {
      const apiKey = (process.env.GEMINI_API_KEY || '').trim();
      if (!apiKey) {
        const msg =
          'GEMINI_API_KEY is not configured on the server yet. Please add GEMINI_API_KEY in AI Studio Secrets.';
        recordServerApiUsage({
          id: requestId,
          timestampMs: Date.now(),
          timestampIso: new Date().toISOString(),
          pacificDateKey: getPacificDateKey(),
          model: ACTIVE_GEMINI_MODEL,
          subjectScope,
          mistakesCount: 0,
          status: 'error',
          httpStatus: 503,
          promptTokens: 0,
          outputTokens: 0,
          totalTokens: 0,
          latencyMs: Date.now() - startedMs,
          errorMessage: msg,
        });
        res.status(503).json({ error: msg });
        return;
      }

      const qId = cleanInputStr(rawQ.questionId, 80);
      const qPrompt = cleanInputStr(rawQ.prompt, 1400);
      const qAssertion = cleanInputStr(rawQ.assertion, 700);
      const qReason = cleanInputStr(rawQ.reason, 700);
      const qChapterTitle = cleanInputStr(rawQ.chapterTitle, 140) || 'NCERT Chapter';
      const qChapterCode = cleanInputStr(rawQ.chapterCode, 16);
      const qClassLevel = cleanInputStr(rawQ.classLevel, 24);
      const qSection = cleanInputStr(rawQ.section, 24) || 'mcq';
      const qNcertRef = cleanInputStr(rawQ.ncertRef, 180);
      const qExplanation = cleanInputStr(rawQ.explanation, 1200);
      const rawOptions = Array.isArray(rawQ.options) ? rawQ.options : [];
      const qOptions = rawOptions
        .slice(0, 4)
        .map((opt) => cleanInputStr(opt, 400))
        .filter((opt) => opt.length > 0);
      const correctIndexRaw = Number(rawQ.correctIndex);
      const correctIndex =
        Number.isFinite(correctIndexRaw) &&
        correctIndexRaw >= 0 &&
        correctIndexRaw < qOptions.length
          ? Math.round(correctIndexRaw)
          : 0;
      const selectedIndexRaw =
        rawQ.selectedIndex === null || rawQ.selectedIndex === undefined
          ? -1
          : Number(rawQ.selectedIndex);
      const selectedIndex =
        Number.isFinite(selectedIndexRaw) &&
        selectedIndexRaw >= 0 &&
        selectedIndexRaw < qOptions.length
          ? Math.round(selectedIndexRaw)
          : -1;

      if (!studentMessage) {
        res.status(400).json({ error: 'Please type a doubt for Sahil AI.' });
        return;
      }
      if (!qPrompt && !qAssertion) {
        res.status(400).json({ error: 'Question context is missing.' });
        return;
      }

      // Sanitize bounded conversation history (max 4 previous turns for lowest latency)
      const rawHistory = Array.isArray(body.history) ? body.history : [];
      const sanitizedHistory: { role: 'user' | 'model'; text: string }[] = [];
      for (const turn of rawHistory.slice(-4)) {
        if (!turn || typeof turn !== 'object') continue;
        const t = turn as Record<string, unknown>;
        const role = t.role === 'model' ? 'model' : t.role === 'user' ? 'user' : null;
        const text = cleanInputStr(t.text, 900);
        if (role && text) {
          sanitizedHistory.push({ role, text });
        }
      }

      // Check fast cache for first-turn doubts on a specific question
      const cacheKey =
        sanitizedHistory.length === 0
          ? `${qId || qPrompt.slice(0, 80)}::${selectedIndex}::${studentMessage.toLowerCase()}`
          : '';
      const cachedAnswer = cacheKey ? sahilAiAnswerCache.get(cacheKey) : undefined;

      const sendAnswerResponse = (
        answerText: string,
        promptTokens: number,
        outputTokens: number,
        totalTokens: number,
        fromCache = false
      ) => {
        const latencyMs = Date.now() - startedMs;
        const pacificDateKey = getPacificDateKey();

        if (!fromCache) {
          recordServerApiUsage({
            id: requestId,
            timestampMs: Date.now(),
            timestampIso: new Date().toISOString(),
            pacificDateKey,
            model: usedModel,
            subjectScope,
            mistakesCount: 0,
            status: 'success',
            httpStatus: 200,
            promptTokens,
            outputTokens,
            totalTokens,
            latencyMs,
          });
        }

        const usagePayload = {
          requestId,
          model: usedModel,
          subjectScope,
          promptTokens,
          outputTokens,
          totalTokens,
          latencyMs,
          pacificDateKey,
          status: 'success' as const,
          httpStatus: 200,
        };

        if (wantsStream) {
          if (!res.headersSent) {
            res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
            res.setHeader('Cache-Control', 'no-cache, no-transform');
            res.setHeader('Connection', 'keep-alive');
            res.setHeader('X-Accel-Buffering', 'no');
            res.flushHeaders?.();
          }
          res.write(`data: ${JSON.stringify({ delta: answerText })}\n\n`);
          res.write(
            `data: ${JSON.stringify({
              done: true,
              answer: answerText,
              usage: usagePayload,
            })}\n\n`
          );
          if (!res.writableEnded) {
            res.end();
          }
          return;
        }

        res.json({
          answer: answerText,
          usage: usagePayload,
        });
      };

      if (cachedAnswer) {
        sendAnswerResponse(cachedAnswer, 0, 0, 0, true);
        return;
      }

      const optionLetters = ['A', 'B', 'C', 'D'];
      const formattedOptions = qOptions
        .map((opt, idx) =>
          qSection === 'liners'
            ? `- ${opt}`
            : `(${optionLetters[idx] ?? idx + 1}) ${opt}`
        )
        .join('\n');

      const correctOptionLabel =
        qOptions[correctIndex] !== undefined
          ? qSection === 'liners'
            ? qOptions[correctIndex]
            : `(${optionLetters[correctIndex] ?? correctIndex + 1}) ${qOptions[correctIndex]}`
          : 'Not specified';

      const selectedOptionLabel =
        selectedIndex >= 0 && qOptions[selectedIndex] !== undefined
          ? qSection === 'liners'
            ? qOptions[selectedIndex]
            : `(${optionLetters[selectedIndex] ?? selectedIndex + 1}) ${qOptions[selectedIndex]}`
          : 'Not answered / Skipped';

      const contextLines: string[] = [
        'CURRENT NCERT QUESTION CONTEXT:',
        `Subject: ${subjectScope === 'all' ? 'NEET NCERT' : subjectScope.toUpperCase()}`,
        `Chapter: ${qChapterCode ? `Ch. ${qChapterCode} ` : ''}${qChapterTitle}${qClassLevel ? ` (${qClassLevel})` : ''}`,
        `Question Type: ${qSection.toUpperCase()}`,
      ];
      if (qSection === 'ar' && (qAssertion || qReason)) {
        contextLines.push(`Assertion (A): ${qAssertion}`);
        contextLines.push(`Reason (R): ${qReason}`);
      } else {
        contextLines.push(`Question: ${qPrompt}`);
      }
      if (formattedOptions) {
        contextLines.push(`Options:\n${formattedOptions}`);
      }
      contextLines.push(`Verified Correct Answer: ${correctOptionLabel}`);
      contextLines.push(`Student's Selected Answer: ${selectedOptionLabel}`);
      if (qNcertRef) {
        contextLines.push(`NCERT Reference: ${qNcertRef}`);
      }
      if (qExplanation) {
        contextLines.push(`Built-in NCERT Explanation: ${qExplanation}`);
      }
      const questionContextBlock = contextLines.join('\n');

      const contents: { role: 'user' | 'model'; parts: { text: string }[] }[] =
        sanitizedHistory.length === 0
          ? [
              {
                role: 'user',
                parts: [
                  {
                    text: `${questionContextBlock}\n\nStudent Doubt: ${studentMessage}`,
                  },
                ],
              },
            ]
          : [
              {
                role: 'user',
                parts: [
                  {
                    text: `${questionContextBlock}\n\nPlease use this exact NCERT question context for our conversation below.`,
                  },
                ],
              },
              {
                role: 'model',
                parts: [
                  {
                    text: 'Got it! I am Sahil AI. Ask me anything about this NCERT question and I will explain it clearly.',
                  },
                ],
              },
              ...sanitizedHistory.map((h) => ({
                role: h.role,
                parts: [{ text: h.text }],
              })),
              {
                role: 'user',
                parts: [{ text: studentMessage }],
              },
            ];

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      // Use gemini-3.5-flash-lite with MINIMAL thinking for fast interactive doubt resolution,
      // with gemini-4-hydrogen (LOW thinking) as automatic fallback.
      // Give generous per-candidate timeouts and real AbortSignal cancellation so fallback requests
      // aren't cut off at 11s before finishing.
      const modelCandidates: { model: string; thinkingLevel: ThinkingLevel; timeoutMs: number }[] = [
        {
          model: FALLBACK_FAST_GEMINI_MODEL,
          thinkingLevel: ThinkingLevel.MINIMAL,
          timeoutMs: 14000,
        },
        {
          model: ACTIVE_GEMINI_MODEL,
          thinkingLevel: ThinkingLevel.LOW,
          timeoutMs: 25000,
        },
      ];

      let clientDisconnected = false;
      let activeController: AbortController | null = null;
      const onResClose = () => {
        if (!res.writableEnded) {
          clientDisconnected = true;
          activeController?.abort();
        }
      };
      res.on('close', onResClose);

      let lastErr: unknown = null;
      let answerText = '';
      let promptTokens = 0;
      let outputTokens = 0;
      let totalTokens = 0;
      let streamedHeadersSent = false;

      const openSseHeaders = () => {
        if (streamedHeadersSent || res.headersSent) return;
        res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
        res.setHeader('Cache-Control', 'no-cache, no-transform');
        res.setHeader('Connection', 'keep-alive');
        res.setHeader('X-Accel-Buffering', 'no');
        res.flushHeaders?.();
        streamedHeadersSent = true;
      };

      const recordUsageAndCloseSse = () => {
        const latencyMs = Date.now() - startedMs;
        const pacificDateKey = getPacificDateKey();
        recordServerApiUsage({
          id: requestId,
          timestampMs: Date.now(),
          timestampIso: new Date().toISOString(),
          pacificDateKey,
          model: usedModel,
          subjectScope,
          mistakesCount: 0,
          status: 'success',
          httpStatus: 200,
          promptTokens,
          outputTokens,
          totalTokens,
          latencyMs,
        });
        if (!res.writableEnded && !clientDisconnected) {
          res.write(
            `data: ${JSON.stringify({
              done: true,
              answer: answerText,
              usage: {
                requestId,
                model: usedModel,
                subjectScope,
                promptTokens,
                outputTokens,
                totalTokens,
                latencyMs,
                pacificDateKey,
                status: 'success' as const,
                httpStatus: 200,
              },
            })}\n\n`
          );
          res.end();
        }
      };

      try {
        for (let i = 0; i < modelCandidates.length; i++) {
          if (clientDisconnected) break;
          const candidate = modelCandidates[i];
          usedModel = candidate.model;
          const candidateController = new AbortController();
          activeController = candidateController;
          let timedOut = false;
          let timer: ReturnType<typeof setTimeout> | null = null;
          const resetTimer = (ms: number) => {
            if (timer) clearTimeout(timer);
            timer = setTimeout(() => {
              timedOut = true;
              candidateController.abort();
            }, ms);
          };

          try {
            resetTimer(candidate.timeoutMs);

            if (wantsStream) {
              const stream = await ai.models.generateContentStream({
                model: candidate.model,
                contents,
                config: {
                  systemInstruction: SAHIL_AI_SYSTEM_INSTRUCTION,
                  abortSignal: candidateController.signal,
                  thinkingConfig: {
                    thinkingLevel: candidate.thinkingLevel,
                  },
                },
              });

              let collected = '';
              for await (const chunk of stream) {
                if (clientDisconnected) break;
                const chunkText = chunk.text ?? '';
                if (chunkText) {
                  // Reset to a generous per-chunk idle timeout once streaming starts
                  resetTimer(18000);
                  collected += chunkText;
                  if (!streamedHeadersSent) {
                    openSseHeaders();
                  }
                  if (!res.writableEnded) {
                    res.write(`data: ${JSON.stringify({ delta: chunkText })}\n\n`);
                  }
                }
                const meta = chunk.usageMetadata;
                if (meta) {
                  promptTokens = Number(meta.promptTokenCount ?? promptTokens) || promptTokens;
                  outputTokens =
                    Number(meta.candidatesTokenCount ?? outputTokens) || outputTokens;
                  totalTokens =
                    Number(meta.totalTokenCount ?? 0) || promptTokens + outputTokens;
                }
              }

              if (clientDisconnected) break;

              const finalText = collected.trim();
              if (!finalText) {
                throw new Error('Empty response received from Sahil AI.');
              }
              answerText = finalText;
              lastErr = null;
              break;
            }

            const response = await ai.models.generateContent({
              model: candidate.model,
              contents,
              config: {
                systemInstruction: SAHIL_AI_SYSTEM_INSTRUCTION,
                abortSignal: candidateController.signal,
                thinkingConfig: {
                  thinkingLevel: candidate.thinkingLevel,
                },
              },
            });

            const text = (response.text ?? '').trim();
            if (!text) {
              throw new Error('Empty response received from Sahil AI.');
            }
            answerText = text;
            const meta = response.usageMetadata;
            promptTokens = Number(meta?.promptTokenCount ?? 0) || 0;
            outputTokens = Number(meta?.candidatesTokenCount ?? 0) || 0;
            totalTokens = Number(meta?.totalTokenCount ?? 0) || promptTokens + outputTokens;
            lastErr = null;
            break;
          } catch (err) {
            if (clientDisconnected) {
              lastErr = null;
              break;
            }
            const normalizedErr = timedOut
              ? new Error(
                  `Sahil AI (${candidate.model}) timed out after ${Math.round(candidate.timeoutMs / 1000)}s`
                )
              : err;
            lastErr = normalizedErr;

            // If we already streamed partial tokens to the client, finalize gracefully instead of retrying mid-sentence
            if (streamedHeadersSent) {
              if (!res.writableEnded) {
                const mapped = getHttpStatusForGeminiError(normalizedErr);
                res.write(
                  `data: ${JSON.stringify({
                    error: mapped.message,
                  })}\n\n`
                );
                res.end();
              }
              res.off('close', onResClose);
              return;
            }

            if (i < modelCandidates.length - 1) {
              console.warn(
                `Sahil AI candidate ${candidate.model} failed, falling back to ${modelCandidates[i + 1].model}:`,
                normalizedErr instanceof Error ? normalizedErr.message : normalizedErr
              );
            }
          } finally {
            if (timer) clearTimeout(timer);
            if (activeController === candidateController) {
              activeController = null;
            }
          }
        }
      } finally {
        res.off('close', onResClose);
      }

      if (clientDisconnected) {
        if (!res.writableEnded) {
          res.end();
        }
        return;
      }

      if (lastErr) throw lastErr;

      if (cacheKey && answerText) {
        if (sahilAiAnswerCache.size >= SAHIL_AI_CACHE_MAX) {
          const oldestKey = sahilAiAnswerCache.keys().next().value;
          if (oldestKey) sahilAiAnswerCache.delete(oldestKey);
        }
        sahilAiAnswerCache.set(cacheKey, answerText);
      }

      if (wantsStream && streamedHeadersSent) {
        recordUsageAndCloseSse();
        return;
      }

      sendAnswerResponse(answerText, promptTokens, outputTokens, totalTokens, false);
    } catch (err) {
      if (res.headersSent || res.writableEnded) {
        if (!res.writableEnded) {
          res.end();
        }
        return;
      }
      console.error('Error in Sahil AI doubt solver:', err);
      const mapped = getHttpStatusForGeminiError(err);
      const latencyMs = Date.now() - startedMs;
      const pacificDateKey = getPacificDateKey();

      recordServerApiUsage({
        id: requestId,
        timestampMs: Date.now(),
        timestampIso: new Date().toISOString(),
        pacificDateKey,
        model: usedModel,
        subjectScope,
        mistakesCount: 0,
        status: mapped.isRateLimit ? 'rate_limited' : 'error',
        httpStatus: mapped.status,
        promptTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
        latencyMs,
        errorMessage: mapped.message,
      });

      res.status(mapped.status).json({
        error: mapped.message,
        usage: {
          requestId,
          model: usedModel,
          subjectScope,
          promptTokens: 0,
          outputTokens: 0,
          totalTokens: 0,
          latencyMs,
          pacificDateKey,
          status: mapped.isRateLimit ? 'rate_limited' : 'error',
          httpStatus: mapped.status,
        },
      });
    }
  });

  // ============================================================================
  // TAP TO REVEAL — EXACT NCERT LINES AI (MULTIMODAL REACTION & CONCEPT LOOKUP)
  // ============================================================================

  const TAP_REVEAL_NCERT_SYSTEM_INSTRUCTION = `You are Sahil AI, an expert NEET-UG NCERT textbook mentor inside the "Know Your NCERT" app's Tap to Reveal Active Recall Studio.

Your primary job: Look carefully at the reaction/conversion diagram image(s), answer product image(s), and card metadata provided, then mention the **EXACT lines from NCERT Class XI / XII textbooks** directly related to that specific reaction, conversion, reagent, or concept.

Strict Formatting & Accuracy Rules:
1. **NCERT Reference Header**: Always start with the exact textbook location in bold, e.g.:
   **NCERT Class XII Chemistry · Ch. 10 Haloalkanes and Haloarenes — Preparation of Haloalkanes (From Alcohols)**
   (Never fabricate exact page numbers if uncertain — always give the exact Class, Chapter Name, and NCERT Section/Sub-heading.)
2. **Exact NCERT Lines (Verbatim Quotes)**:
   - Present the exact NCERT textbook lines directly using Markdown blockquotes (\`> "..."\`) so the app renders them as highlighted NCERT quote cards.
   - Quote the real NCERT wording faithfully (e.g., *"Thionyl chloride is preferred because the other two products are escapable gases. The reaction gives pure alkyl halides."* or *"Alkyl iodides are often prepared by the reaction of alkyl chlorides/bromides with NaI in dry acetone. This reaction is known as Finkelstein reaction."*).
   - If a card has multiple numbered blanks like (1)–(6) and no single blank is focused, list the exact NCERT line for each key reaction/blank clearly. If a specific blank number (e.g. Blank (6)) is requested, focus specifically on that exact reaction!
3. **Reaction & Chemical Formatting**:
   - Write chemical equations and formulas cleanly using inline LaTeX/KaTeX like \`$\\text{R-X} + \\text{NaI} \\xrightarrow{\\text{dry acetone}} \\text{R-I} + \\text{NaX}$\` (use \`\\text{...}\` for chemical symbols/conditions, \`\\rightarrow\` for arrows, proper subscripts/superscripts).
4. **High-Yield NCERT Takeaways**:
   - Follow the exact NCERT quotes with a crisp, scannable section (**Key NCERT Conditions / NEET Trap**) highlighting catalysts, solvents, stereochemistry, reactivity order, or NCERT exceptions tested in NEET.
5. **Language**:
   - Always keep the quoted **Exact NCERT Lines** in verbatim NCERT English.
   - If the student asks in Hinglish/Hindi (or requests Hinglish mode), write the explanation and NEET tips in natural, easy Hinglish while keeping quoted NCERT lines and chemical terms in English.
6. **Brevity & Precision**:
   - Keep responses sharp, high-yield, and cleanly structured (no fluff, no filler introductions). Never invent non-NCERT reactions or unsupported claims.`;

  const TAP_REVEAL_ASSET_REGEX = /^\/assets\/tap-reveal\/[a-zA-Z0-9/_-]+\.(webp|png|jpg|jpeg)$/i;
  const TAP_REVEAL_AI_CACHE_MAX = 250;
  const tapRevealAiCache = new Map<string, string>();

  function loadTapRevealImagePart(
    assetPath: string
  ): { inlineData: { mimeType: string; data: string } } | null {
    const cleaned = assetPath.trim();
    if (!TAP_REVEAL_ASSET_REGEX.test(cleaned)) return null;
    if (cleaned.includes('..')) return null;

    const relPath = cleaned.replace(/^\/+/, '');
    const candidateBaseDirs = IS_PROD
      ? [path.resolve(__dirname, 'dist'), path.resolve(__dirname, 'public')]
      : [path.resolve(__dirname, 'public'), path.resolve(__dirname, 'dist')];

    for (const baseDir of candidateBaseDirs) {
      const resolved = path.resolve(baseDir, relPath);
      if (!resolved.startsWith(baseDir + path.sep)) continue;
      try {
        const stat = fs.statSync(resolved);
        if (!stat.isFile() || stat.size === 0 || stat.size > 1_500_000) continue;
        const buf = fs.readFileSync(resolved);
        const ext = path.extname(resolved).toLowerCase();
        const mimeType =
          ext === '.png'
            ? 'image/png'
            : ext === '.jpg' || ext === '.jpeg'
            ? 'image/jpeg'
            : 'image/webp';
        return {
          inlineData: {
            mimeType,
            data: buf.toString('base64'),
          },
        };
      } catch {
        // Try next candidate directory
      }
    }
    return null;
  }

  app.post('/api/tap-reveal/ncert-lines', async (req, res) => {
    const authCheck = await verifyFirebaseUserToken(req.headers.authorization);
    if (!authCheck.ok) {
      res.status(authCheck.status).json({ error: authCheck.error });
      return;
    }
    const rateCheck = checkUserRateLimit('tap-reveal-ai', authCheck.uid, 30, 10 * 60 * 1000);
    if (!rateCheck.allowed) {
      res.setHeader('Retry-After', String(rateCheck.retryAfterSec));
      res.status(429).json({
        error: `Too many AI requests. Please wait ${rateCheck.retryAfterSec}s before trying again.`,
      });
      return;
    }

    const startedMs = Date.now();
    const requestId = `tap_${startedMs}_${Math.random().toString(36).slice(2, 7)}`;
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;

    const rawCard = (body.card && typeof body.card === 'object'
      ? body.card
      : {}) as Record<string, unknown>;
    const rawSubject = cleanInputStr(rawCard.subject, 24).toLowerCase();
    const subjectScope = VALID_SUBJECT_SCOPES.has(rawSubject) ? rawSubject : 'chemistry';
    const mode = cleanInputStr(body.mode, 32) || 'ncert_lines';
    const studentMessage = cleanInputStr(body.studentMessage, 700);
    let usedModel = ACTIVE_GEMINI_MODEL;

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        const msg =
          'GEMINI_API_KEY is not configured on the server. Add it to your environment to enable NCERT AI.';
        recordServerApiUsage({
          id: requestId,
          timestampMs: Date.now(),
          timestampIso: new Date().toISOString(),
          pacificDateKey: getPacificDateKey(),
          model: usedModel,
          subjectScope,
          mistakesCount: 0,
          status: 'error',
          httpStatus: 503,
          promptTokens: 0,
          outputTokens: 0,
          totalTokens: 0,
          latencyMs: Date.now() - startedMs,
          errorMessage: msg,
        });
        res.status(503).json({ error: msg });
        return;
      }

      const cardId = cleanInputStr(rawCard.id, 80);
      const cardTitle = cleanInputStr(rawCard.title, 240);
      const topicLabel = cleanInputStr(rawCard.topicLabel, 140) || 'Organic Chemistry';
      const questionImg = cleanInputStr(rawCard.questionImg, 220);
      const focusNumRaw =
        rawCard.focusNum === null || rawCard.focusNum === undefined
          ? null
          : Number(rawCard.focusNum);
      const focusNum =
        focusNumRaw !== null && Number.isFinite(focusNumRaw) && focusNumRaw > 0
          ? Math.round(focusNumRaw)
          : null;

      const rawAnswers = Array.isArray(rawCard.answers) ? rawCard.answers : [];
      const answers: { num: number; answerImg: string }[] = [];
      for (const item of rawAnswers.slice(0, 8)) {
        if (!item || typeof item !== 'object') continue;
        const a = item as Record<string, unknown>;
        const num = Number(a.num);
        const answerImg = cleanInputStr(a.answerImg, 220);
        if (Number.isFinite(num) && num > 0) {
          answers.push({ num: Math.round(num), answerImg });
        }
      }

      if (!cardId && !cardTitle) {
        res.status(400).json({ error: 'Tap to Reveal card context is missing.' });
        return;
      }

      const rawHistory = Array.isArray(body.history) ? body.history : [];
      const sanitizedHistory: { role: 'user' | 'model'; text: string }[] = [];
      for (const turn of rawHistory.slice(-4)) {
        if (!turn || typeof turn !== 'object') continue;
        const t = turn as Record<string, unknown>;
        const role = t.role === 'model' ? 'model' : t.role === 'user' ? 'user' : null;
        const text = cleanInputStr(t.text, 900);
        if (role && text) {
          sanitizedHistory.push({ role, text });
        }
      }

      const effectivePrompt =
        studentMessage ||
        (mode === 'reagents'
          ? 'Explain the exact reagents, reaction conditions, mechanism/rule, and product formation from NCERT for this reaction.'
          : mode === 'traps'
          ? 'List the exact NCERT exceptions, reactivity order, side products, and high-yield NEET traps related to this reaction.'
          : mode === 'hinglish'
          ? 'Quote the exact NCERT textbook lines in English, and explain this reaction simply in Hinglish so I never forget it.'
          : 'Mention the exact lines mentioned in NCERT textbook related to this reaction/conversion, along with the exact NCERT chapter, topic heading, and key reaction takeaways.');

      const cacheKey =
        sanitizedHistory.length === 0
          ? `${cardId || cardTitle}::${focusNum ?? 'all'}::${mode}::${effectivePrompt.toLowerCase()}`
          : '';
      const cachedAnswer = cacheKey ? tapRevealAiCache.get(cacheKey) : undefined;

      if (cachedAnswer) {
        const latencyMs = Date.now() - startedMs;
        res.json({
          answer: cachedAnswer,
          usage: {
            requestId,
            model: usedModel,
            subjectScope,
            promptTokens: 0,
            outputTokens: 0,
            totalTokens: 0,
            latencyMs,
            pacificDateKey: getPacificDateKey(),
            status: 'success',
            httpStatus: 200,
          },
        });
        return;
      }

      // Build multimodal parts: card context text + question diagram + relevant answer image(s)
      const rangeText =
        answers.length === 1
          ? `(${answers[0].num})`
          : answers.length > 1
          ? `(${answers[0].num})–(${answers[answers.length - 1].num})`
          : '';

      const contextLines: string[] = [
        'TAP TO REVEAL NCERT REACTION CARD:',
        `Subject: ${subjectScope.toUpperCase()}`,
        `NCERT Topic / Chapter Group: ${topicLabel}`,
        `Reaction Card Title: ${cardTitle}${rangeText ? ` [Blanks ${rangeText}]` : ''}`,
      ];

      if (focusNum !== null) {
        contextLines.push(
          `SPECIFIC FOCUS REQUESTED: The student specifically tapped Blank (${focusNum}). Focus your exact NCERT lines and explanation primarily on Blank (${focusNum}) in this card.`
        );
      }

      const mediaParts: (
        | { text: string }
        | { inlineData: { mimeType: string; data: string } }
      )[] = [{ text: contextLines.join('\n') }];

      const qImgPart = questionImg ? loadTapRevealImagePart(questionImg) : null;
      if (qImgPart) {
        mediaParts.push({ text: 'Question / Reaction Scheme Image:' });
        mediaParts.push(qImgPart);
      }

      // Attach either the focused answer image or up to 6 answer images so Gemini sees exact products
      const targetAnswers =
        focusNum !== null
          ? answers.filter((a) => a.num === focusNum)
          : answers.slice(0, 6);

      for (const ans of targetAnswers) {
        const aPart = ans.answerImg ? loadTapRevealImagePart(ans.answerImg) : null;
        if (aPart) {
          mediaParts.push({ text: `Verified Answer Image for Blank (${ans.num}):` });
          mediaParts.push(aPart);
        }
      }

      const contents: {
        role: 'user' | 'model';
        parts: ({ text: string } | { inlineData: { mimeType: string; data: string } })[];
      }[] =
        sanitizedHistory.length === 0
          ? [
              {
                role: 'user',
                parts: [
                  ...mediaParts,
                  { text: `\nStudent Request: ${effectivePrompt}` },
                ],
              },
            ]
          : [
              {
                role: 'user',
                parts: [
                  ...mediaParts,
                  {
                    text: '\nUse this exact NCERT Tap-to-Reveal reaction card and diagrams for our conversation below.',
                  },
                ],
              },
              {
                role: 'model',
                parts: [
                  {
                    text: 'Understood! I can see the exact reaction diagram and NCERT answers. Ask me anything about the exact NCERT lines or mechanism.',
                  },
                ],
              },
              ...sanitizedHistory.map((h) => ({
                role: h.role,
                parts: [{ text: h.text }],
              })),
              {
                role: 'user',
                parts: [{ text: effectivePrompt }],
              },
            ];

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      // Prefer gemini-3.5-flash-lite for low latency, with gemini-4-hydrogen (strongest multimodal
      // organic structure recognition + verbatim NCERT recall) as automatic fallback.
      const modelCandidates: { model: string; thinkingLevel: ThinkingLevel; timeoutMs: number }[] = [
        {
          model: FALLBACK_FAST_GEMINI_MODEL,
          thinkingLevel: ThinkingLevel.MINIMAL,
          timeoutMs: 24000,
        },
        {
          model: ACTIVE_GEMINI_MODEL,
          thinkingLevel: ThinkingLevel.LOW,
          timeoutMs: 24000,
        },
      ];

      let lastErr: unknown = null;
      let answerText = '';
      let promptTokens = 0;
      let outputTokens = 0;
      let totalTokens = 0;

      for (const candidate of modelCandidates) {
        usedModel = candidate.model;
        try {
          const response = await withTimeout(
            ai.models.generateContent({
              model: candidate.model,
              contents,
              config: {
                systemInstruction: TAP_REVEAL_NCERT_SYSTEM_INSTRUCTION,
                thinkingConfig: {
                  thinkingLevel: candidate.thinkingLevel,
                },
              },
            }),
            candidate.timeoutMs,
            `Tap-to-Reveal NCERT AI (${candidate.model})`
          );

          const text = (response.text ?? '').trim();
          if (!text) {
            throw new Error('Empty response received from NCERT AI.');
          }
          answerText = text;
          const meta = response.usageMetadata;
          promptTokens = Number(meta?.promptTokenCount ?? 0) || 0;
          outputTokens = Number(meta?.candidatesTokenCount ?? 0) || 0;
          totalTokens = Number(meta?.totalTokenCount ?? 0) || promptTokens + outputTokens;
          lastErr = null;
          break;
        } catch (err) {
          lastErr = err;
        }
      }

      if (lastErr) throw lastErr;

      if (cacheKey && answerText) {
        if (tapRevealAiCache.size >= TAP_REVEAL_AI_CACHE_MAX) {
          const oldestKey = tapRevealAiCache.keys().next().value;
          if (oldestKey) tapRevealAiCache.delete(oldestKey);
        }
        tapRevealAiCache.set(cacheKey, answerText);
      }

      const latencyMs = Date.now() - startedMs;
      const pacificDateKey = getPacificDateKey();

      recordServerApiUsage({
        id: requestId,
        timestampMs: Date.now(),
        timestampIso: new Date().toISOString(),
        pacificDateKey,
        model: usedModel,
        subjectScope,
        mistakesCount: 0,
        status: 'success',
        httpStatus: 200,
        promptTokens,
        outputTokens,
        totalTokens,
        latencyMs,
      });

      res.json({
        answer: answerText,
        usage: {
          requestId,
          model: usedModel,
          subjectScope,
          promptTokens,
          outputTokens,
          totalTokens,
          latencyMs,
          pacificDateKey,
          status: 'success',
          httpStatus: 200,
        },
      });
    } catch (err) {
      console.error('Error in Tap to Reveal NCERT AI:', err);
      const mapped = getHttpStatusForGeminiError(err);
      const latencyMs = Date.now() - startedMs;
      const pacificDateKey = getPacificDateKey();

      recordServerApiUsage({
        id: requestId,
        timestampMs: Date.now(),
        timestampIso: new Date().toISOString(),
        pacificDateKey,
        model: usedModel,
        subjectScope,
        mistakesCount: 0,
        status: mapped.isRateLimit ? 'rate_limited' : 'error',
        httpStatus: mapped.status,
        promptTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
        latencyMs,
        errorMessage: mapped.message,
      });

      res.status(mapped.status).json({
        error: mapped.message,
        usage: {
          requestId,
          model: usedModel,
          subjectScope,
          promptTokens: 0,
          outputTokens: 0,
          totalTokens: 0,
          latencyMs,
          pacificDateKey,
          status: mapped.isRateLimit ? 'rate_limited' : 'error',
          httpStatus: mapped.status,
        },
      });
    }
  });

  // ============================================================================
  // NCERT BIOLOGY PDF AUTO-MASK AI ENDPOINT
  // ============================================================================
  const pdfAutoMaskCache = new Map<
    string,
    {
      phrase: string;
      hint: string;
      reason: string;
      color: 'emerald' | 'amber' | 'sky' | 'rose';
      box?: { x: number; y: number; w: number; h: number };
    }[]
  >();
  const PDF_AUTO_MASK_CACHE_MAX = 200;

  app.post('/api/pdf-auto-mask', async (req, res) => {
    const startedMs = Date.now();
    const requestId = `pdf_mask_${startedMs}_${Math.random().toString(36).slice(2, 8)}`;
    const subjectScope = 'botany';
    let usedModel = ACTIVE_GEMINI_MODEL;

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || !apiKey.trim()) {
        res.status(500).json({
          error: 'GEMINI_API_KEY is not configured on the server.',
        });
        return;
      }

      const body = (req.body ?? {}) as Record<string, unknown>;
      const chapterTitle = cleanInputStr(body.chapterTitle, 140) || 'NCERT Biology Chapter';
      const pageNumber = Number(body.pageNumber);
      const safePage =
        Number.isFinite(pageNumber) && pageNumber >= 1 && pageNumber <= 500
          ? Math.round(pageNumber)
          : 1;
      const pageText = cleanMultilineInputStr(body.pageText, 12000);
      const rawIntensity = cleanInputStr(body.intensity, 24).toLowerCase();
      const intensity: 'essential' | 'standard' | 'hardcore' =
        rawIntensity === 'essential' || rawIntensity === 'hardcore' ? rawIntensity : 'standard';

      const rawImageBase64 =
        typeof body.pageImageBase64 === 'string'
          ? body.pageImageBase64.replace(/^data:image\/[a-zA-Z0-9.+-]+;base64,/, '').trim()
          : '';
      const safeImageBase64 =
        rawImageBase64.length >= 200 &&
        rawImageBase64.length <= 3_200_000 &&
        /^[A-Za-z0-9+/=\s]+$/.test(rawImageBase64)
          ? rawImageBase64.replace(/\s+/g, '')
          : '';
      const rawImageMime = cleanInputStr(body.pageImageMimeType, 32).toLowerCase();
      const safeImageMime =
        rawImageMime === 'image/png' || rawImageMime === 'image/webp'
          ? rawImageMime
          : 'image/jpeg';

      const useVisionMode = (!pageText || pageText.length < 25) && Boolean(safeImageBase64);

      if (!useVisionMode && (!pageText || pageText.length < 25)) {
        res.status(400).json({
          error:
            'This PDF page appears to be a scanned image with no selectable text. Please retry with page preview enabled or use Draw Mask.',
        });
        return;
      }

      const cacheInput = useVisionMode
        ? `vision::${chapterTitle}::${safePage}::${intensity}::${crypto
            .createHash('sha1')
            .update(safeImageBase64)
            .digest('hex')}`
        : `text::${chapterTitle}::${safePage}::${intensity}::${pageText}`;

      const textHash = crypto.createHash('sha1').update(cacheInput).digest('hex');

      const cached = pdfAutoMaskCache.get(textHash);
      if (cached) {
        const latencyMs = Date.now() - startedMs;
        res.json({
          items: cached,
          visionMode: useVisionMode,
          cached: true,
          usage: {
            requestId,
            model: usedModel,
            subjectScope,
            promptTokens: 0,
            outputTokens: 0,
            totalTokens: 0,
            latencyMs,
            pacificDateKey: getPacificDateKey(),
            status: 'success',
            httpStatus: 200,
          },
        });
        return;
      }

      const targetRange =
        intensity === 'essential'
          ? '8 to 12 most critical'
          : intensity === 'hardcore'
          ? '22 to 32 high-density'
          : '14 to 20 high-yield';

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const systemInstruction = useVisionMode
        ? `You are a senior NEET UG NCERT examiner creating Active Recall "Tap-to-Reveal" occlusion masks directly on a scanned or handwritten textbook/notes PDF page image.
Your job is to spot the most high-yield terms, formulas, scientific names, numbers, dates, enzyme/reagent names, diagram labels, or bold keywords on the page and return their EXACT tight bounding box on the image.

STRICT RULES:
1. Return "box_2d" as [ymin, xmin, ymax, xmax] scaled from 0 to 1000 (where 0 is top/left edge and 1000 is bottom/right edge of the full page image).
2. Each box MUST tightly cover ONLY the specific 1–4 word key term, value, formula, or diagram label — never cover a whole paragraph or huge empty margins.
3. Provide the exact text visible inside the box as "phrase".
4. Provide a very short 1–4 word "hint" (what kind of answer is hidden, without giving away the answer itself).
5. Provide a concise 1-sentence NEET "reason" explaining why this point matters.
6. Choose a semantic "color": "rose" for must-know PYQ traps/tables/numbers, "emerald" for key definitions/terms, "amber" for years/dates/scientists/rules, "sky" for biological/chemical examples & diagram labels.
7. Return ${targetRange} distinct non-overlapping items. If the page is a blank or title-only cover with no study terms, return an empty items array.`
        : `You are a senior NEET UG Biology NCERT examiner who creates Active Recall "Tap-to-Reveal" occlusion masks directly on NCERT Biology textbook PDF pages.
Your job is to select the exact verbatim words or short phrases (1 to 5 words max per mask) from the provided NCERT PDF page text that NEET frequently tests:
- Scientific names, genera, families, orders, classes, phyla, kingdoms, and Table cells
- Exact numbers, years, dates, ranges, percentages, and measurements
- Scientist names, book titles, awards, full forms/acronyms (e.g. ICBN, ICZN)
- Defining keywords, NCERT bold terms, exceptions, comparative words ("decreasing", "increasing", "lowest", "highest", "only", "both")

STRICT RULES:
1. Every "phrase" MUST appear VERBATIM (exact spelling & word sequence) inside the provided page text so it can be highlighted and masked accurately on the PDF.
2. Keep each phrase short and sharp (1 to 5 words; never mask an entire long sentence).
3. Avoid generic filler words, page headers ("Reprint 2026-27", "BIOLOGY"), or exercise questions unless a key term is inside them.
4. Provide a very short 1–4 word "hint" (what kind of answer is hidden, without giving away the hidden word itself! e.g. "Scientist", "Plant Family", "Known species count", "1983 Award").
5. Provide a concise 1-sentence NEET "reason" explaining why this point matters.
6. Choose a semantic "color": "rose" for must-know PYQ traps/tables/numbers, "emerald" for NCERT bold terms/definitions, "amber" for years/dates/scientists/rules, "sky" for biological examples & species names.
7. Return ${targetRange} distinct non-overlapping items.`;

      const responseSchema = useVisionMode
        ? {
            type: Type.OBJECT,
            properties: {
              items: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    phrase: {
                      type: Type.STRING,
                      description: 'Exact 1-4 word term, value, or diagram label visible inside box_2d.',
                    },
                    hint: {
                      type: Type.STRING,
                      description: 'Short 1-4 word recall clue that does not reveal the answer.',
                    },
                    reason: {
                      type: Type.STRING,
                      description: 'Concise 1-sentence reason why this point is high-yield for NEET.',
                    },
                    color: {
                      type: Type.STRING,
                      description: 'One of: emerald, amber, sky, rose',
                    },
                    box_2d: {
                      type: Type.ARRAY,
                      items: { type: Type.INTEGER },
                      description: 'Tight bounding box [ymin, xmin, ymax, xmax] on 0..1000 scale.',
                    },
                  },
                  required: ['phrase', 'hint', 'reason', 'color', 'box_2d'],
                },
              },
            },
            required: ['items'],
          }
        : {
            type: Type.OBJECT,
            properties: {
              items: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    phrase: {
                      type: Type.STRING,
                      description: 'Exact verbatim 1-5 word substring from the page text to mask.',
                    },
                    hint: {
                      type: Type.STRING,
                      description: 'Short 1-4 word recall clue that does not reveal the answer.',
                    },
                    reason: {
                      type: Type.STRING,
                      description: 'Concise 1-sentence reason why this point is high-yield for NEET.',
                    },
                    color: {
                      type: Type.STRING,
                      description: 'One of: emerald, amber, sky, rose',
                    },
                  },
                  required: ['phrase', 'hint', 'reason', 'color'],
                },
              },
            },
            required: ['items'],
          };

      const contents = useVisionMode
        ? [
            {
              inlineData: {
                mimeType: safeImageMime,
                data: safeImageBase64,
              },
            },
            {
              text: `Document: ${chapterTitle}
PDF Page Number: ${safePage}
Target Mask Density: ${intensity.toUpperCase()} (${targetRange} items)

Locate the most high-yield NEET terms, facts, values, or diagram labels on this scanned PDF page and return each item with its tight [ymin, xmin, ymax, xmax] bounding box (0..1000 scale).`,
            },
          ]
        : `Chapter: ${chapterTitle}
PDF Page Number: ${safePage}
Target Mask Density: ${intensity.toUpperCase()} (${targetRange} items)

EXACT PAGE TEXT:
"""
${pageText}
"""

Select the best verbatim NEET high-yield phrases from this page to mask for Tap-to-Reveal active recall.`;

      const modelCandidates: { model: string; thinkingLevel: ThinkingLevel; timeoutMs: number }[] = [
        {
          model: FALLBACK_FAST_GEMINI_MODEL,
          thinkingLevel: ThinkingLevel.MINIMAL,
          timeoutMs: useVisionMode ? 36000 : 28000,
        },
        {
          model: ACTIVE_GEMINI_MODEL,
          thinkingLevel: ThinkingLevel.LOW,
          timeoutMs: useVisionMode ? 40000 : 28000,
        },
      ];

      let lastErr: unknown = null;
      let parsedItems: {
        phrase: string;
        hint: string;
        reason: string;
        color: 'emerald' | 'amber' | 'sky' | 'rose';
        box?: { x: number; y: number; w: number; h: number };
      }[] = [];
      let promptTokens = 0;
      let outputTokens = 0;
      let totalTokens = 0;

      for (const candidate of modelCandidates) {
        usedModel = candidate.model;
        try {
          const response = await withTimeout(
            ai.models.generateContent({
              model: candidate.model,
              contents,
              config: {
                systemInstruction,
                responseMimeType: 'application/json',
                responseSchema,
                thinkingConfig: {
                  thinkingLevel: candidate.thinkingLevel,
                },
              },
            }),
            candidate.timeoutMs,
            `PDF Auto-Mask AI (${candidate.model})`,
          );

          const rawJson = (response.text ?? '').trim();
          if (!rawJson) {
            throw new Error('Empty JSON returned by PDF Auto-Mask AI.');
          }
          const parsed = JSON.parse(rawJson) as { items?: unknown[] };
          const rawList = Array.isArray(parsed.items) ? parsed.items : [];
          const seen = new Set<string>();
          const valid: typeof parsedItems = [];

          for (const entry of rawList) {
            if (!entry || typeof entry !== 'object') continue;
            const e = entry as Record<string, unknown>;
            const phrase = cleanInputStr(e.phrase, 120);
            if (!phrase || phrase.length < 2) continue;

            let normalizedBox: { x: number; y: number; w: number; h: number } | undefined;
            if (useVisionMode) {
              const rawBox = Array.isArray(e.box_2d) ? e.box_2d : null;
              if (!rawBox || rawBox.length !== 4) continue;
              const [yminRaw, xminRaw, ymaxRaw, xmaxRaw] = rawBox.map((n) => Number(n));
              if (
                !Number.isFinite(yminRaw) ||
                !Number.isFinite(xminRaw) ||
                !Number.isFinite(ymaxRaw) ||
                !Number.isFinite(xmaxRaw)
              ) {
                continue;
              }
              const y1 = Math.max(0, Math.min(1, Math.min(yminRaw, ymaxRaw) / 1000));
              const y2 = Math.max(0, Math.min(1, Math.max(yminRaw, ymaxRaw) / 1000));
              const x1 = Math.max(0, Math.min(1, Math.min(xminRaw, xmaxRaw) / 1000));
              const x2 = Math.max(0, Math.min(1, Math.max(xminRaw, xmaxRaw) / 1000));
              const w = x2 - x1;
              const h = y2 - y1;
              if (w < 0.012 || h < 0.008 || w > 0.85 || h > 0.35) continue;
              normalizedBox = {
                x: Math.round(x1 * 10000) / 10000,
                y: Math.round(y1 * 10000) / 10000,
                w: Math.round(w * 10000) / 10000,
                h: Math.round(h * 10000) / 10000,
              };
            }

            const key = useVisionMode
              ? `${phrase.toLowerCase()}@${Math.round((normalizedBox?.x ?? 0) * 50)}_${Math.round((normalizedBox?.y ?? 0) * 50)}`
              : phrase.toLowerCase();
            if (seen.has(key)) continue;
            seen.add(key);

            const hint = cleanInputStr(e.hint, 60) || 'Key NCERT point';
            const reason = cleanInputStr(e.reason, 220) || 'High-yield NCERT Biology fact.';
            const rawColor = cleanInputStr(e.color, 16).toLowerCase();
            const color: 'emerald' | 'amber' | 'sky' | 'rose' =
              rawColor === 'amber' || rawColor === 'sky' || rawColor === 'rose'
                ? rawColor
                : 'emerald';

            valid.push({
              phrase,
              hint,
              reason,
              color,
              ...(normalizedBox ? { box: normalizedBox } : {}),
            });
          }

          parsedItems = valid.slice(0, 40);
          const meta = response.usageMetadata;
          promptTokens = Number(meta?.promptTokenCount ?? 0) || 0;
          outputTokens = Number(meta?.candidatesTokenCount ?? 0) || 0;
          totalTokens = Number(meta?.totalTokenCount ?? 0) || promptTokens + outputTokens;
          lastErr = null;
          break;
        } catch (err) {
          lastErr = err;
        }
      }

      if (lastErr) throw lastErr;

      if (parsedItems.length > 0) {
        if (pdfAutoMaskCache.size >= PDF_AUTO_MASK_CACHE_MAX) {
          const oldest = pdfAutoMaskCache.keys().next().value;
          if (oldest) pdfAutoMaskCache.delete(oldest);
        }
        pdfAutoMaskCache.set(textHash, parsedItems);
      }

      const latencyMs = Date.now() - startedMs;
      const pacificDateKey = getPacificDateKey();

      recordServerApiUsage({
        id: requestId,
        timestampMs: Date.now(),
        timestampIso: new Date().toISOString(),
        pacificDateKey,
        model: usedModel,
        subjectScope,
        mistakesCount: parsedItems.length,
        status: 'success',
        httpStatus: 200,
        promptTokens,
        outputTokens,
        totalTokens,
        latencyMs,
      });

      res.json({
        items: parsedItems,
        visionMode: useVisionMode,
        cached: false,
        usage: {
          requestId,
          model: usedModel,
          subjectScope,
          promptTokens,
          outputTokens,
          totalTokens,
          latencyMs,
          pacificDateKey,
          status: 'success',
          httpStatus: 200,
        },
      });
    } catch (err) {
      console.error('Error in PDF Auto-Mask AI:', err);
      const mapped = getHttpStatusForGeminiError(err);
      const latencyMs = Date.now() - startedMs;
      const pacificDateKey = getPacificDateKey();

      recordServerApiUsage({
        id: requestId,
        timestampMs: Date.now(),
        timestampIso: new Date().toISOString(),
        pacificDateKey,
        model: usedModel,
        subjectScope,
        mistakesCount: 0,
        status: mapped.isRateLimit ? 'rate_limited' : 'error',
        httpStatus: mapped.status,
        promptTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
        latencyMs,
        errorMessage: mapped.message,
      });

      res.status(mapped.status).json({
        error: mapped.message,
        usage: {
          requestId,
          model: usedModel,
          subjectScope,
          promptTokens: 0,
          outputTokens: 0,
          totalTokens: 0,
          latencyMs,
          pacificDateKey,
          status: mapped.isRateLimit ? 'rate_limited' : 'error',
          httpStatus: mapped.status,
        },
      });
    }
  });

  // ============================================================================
  // BIOLOGY PDF TAP-TO-REVEAL — PAGE-WISE HINGLISH VOICE EXPLANATION (GEMINI TTS)
  // ============================================================================
  interface ServerBioVoiceCue {
    startFrac: number;
    endFrac: number;
    lineStart?: number;
    lineEnd?: number;
    anchorQuote: string;
    spokenText: string;
  }

  const BIO_CUE_STOP_WORDS = new Set([
    'the', 'and', 'for', 'that', 'with', 'this', 'from', 'are', 'was', 'were',
    'have', 'has', 'had', 'not', 'but', 'can', 'will', 'all', 'into', 'also',
    'they', 'their', 'them', 'these', 'those', 'which', 'what', 'when', 'where',
    'about', 'page', 'ncert', 'neet', 'biology', 'chapter', 'students', 'hello',
    'hain', 'mein', 'yahan', 'hum', 'aap', 'dekho', 'samajhte', 'bahut', 'important',
    'point', 'yaad', 'rakhna', 'iska', 'iske', 'liye', 'hota', 'hoti', 'hote',
    'karne', 'karta', 'karti', 'wala', 'wali', 'ekdam', 'direct', 'question',
    'aata', 'pooch', 'sakte', 'jaise', 'matlab', 'yani', 'bilkul', 'dhyan',
  ]);

  function computeBioVoiceCueTimings(
    segments: Array<{
      lineStart?: number;
      lineEnd?: number;
      anchorQuote: string;
      spokenText: string;
    }>,
  ): ServerBioVoiceCue[] {
    const cleaned = segments
      .map((s) => ({
        lineStart:
          typeof s.lineStart === 'number' && Number.isInteger(s.lineStart) && s.lineStart >= 1
            ? s.lineStart
            : undefined,
        lineEnd:
          typeof s.lineEnd === 'number' && Number.isInteger(s.lineEnd) && s.lineEnd >= 1
            ? s.lineEnd
            : undefined,
        anchorQuote: s.anchorQuote.replace(/\s+/g, ' ').trim().slice(0, 140),
        spokenText: s.spokenText
          .replace(/[*_`#>-]+/g, ' ')
          .replace(/\s+/g, ' ')
          .trim(),
      }))
      .filter((s) => s.spokenText.length >= 6);

    if (cleaned.length === 0) return [];

    // Weighted syllable/word + natural punctuation pause model for tight audio-to-line timing
    const weights = cleaned.map((seg) => {
      const words = seg.spokenText.split(/\s+/).filter(Boolean).length;
      const majorPauses = (seg.spokenText.match(/[.!?]/g) || []).length;
      const minorPauses = (seg.spokenText.match(/[,;:]/g) || []).length;
      return Math.max(
        24,
        seg.spokenText.length * 0.68 + words * 3.8 + majorPauses * 15 + minorPauses * 7 + 10,
      );
    });
    const totalWeight = weights.reduce((sum, w) => sum + w, 0) || 1;

    let cursor = 0;
    return cleaned.map((seg, idx) => {
      const startFrac = Math.round((cursor / totalWeight) * 10000) / 10000;
      cursor += weights[idx];
      const endFrac =
        idx === cleaned.length - 1
          ? 1
          : Math.round((cursor / totalWeight) * 10000) / 10000;
      const cue: ServerBioVoiceCue = {
        startFrac,
        endFrac,
        anchorQuote: seg.anchorQuote,
        spokenText: seg.spokenText,
      };
      if (seg.lineStart !== undefined) {
        cue.lineStart = seg.lineStart;
        cue.lineEnd = Math.max(seg.lineStart, seg.lineEnd ?? seg.lineStart);
      }
      return cue;
    });
  }

  function alignBioScriptToPageLines(
    script: string,
    pageText: string,
  ): ServerBioVoiceCue[] {
    const cleanScript = script.replace(/\s+/g, ' ').trim();
    if (!cleanScript) return [];

    const rawSentences = cleanScript
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const chunks: string[] = [];
    for (const sent of rawSentences) {
      if (chunks.length > 0 && chunks[chunks.length - 1].length < 85 && sent.length < 130) {
        chunks[chunks.length - 1] = `${chunks[chunks.length - 1]} ${sent}`;
      } else {
        chunks.push(sent);
      }
    }
    if (chunks.length === 0) chunks.push(cleanScript);

    const pageLines = pageText
      .split(/\r?\n/)
      .map((l) => l.replace(/\s+/g, ' ').trim())
      .filter(
        (l) =>
          l.length >= 12 &&
          !/^reprint\s+\d{4}/i.test(l) &&
          !/^\d+\s+biology$/i.test(l) &&
          !/^biology\s+\d+$/i.test(l),
      );

    const extractTokens = (text: string): string[] =>
      text
        .toLowerCase()
        .replace(/[^a-z0-9\s-]+/g, ' ')
        .split(/\s+/)
        .filter((t) => t.length >= 3 && !BIO_CUE_STOP_WORDS.has(t));

    const lineTokenSets = pageLines.map((l) => new Set(extractTokens(l)));
    let lastLineIdx = 0;

    const segments = chunks.map((chunk, idx) => {
      if (pageLines.length === 0) {
        return { anchorQuote: '', spokenText: chunk };
      }
      const chunkTokens = extractTokens(chunk);
      const expectedIdx =
        chunks.length > 1
          ? (idx / (chunks.length - 1)) * (pageLines.length - 1)
          : 0;

      let bestIdx = Math.min(pageLines.length - 1, Math.round(expectedIdx));
      let bestScore = -1;

      for (let li = 0; li < pageLines.length; li++) {
        const lSet = lineTokenSets[li];
        let overlap = 0;
        for (const tok of chunkTokens) {
          if (lSet.has(tok)) {
            overlap += tok.length >= 6 ? 2.4 : 1.5;
          } else if (tok.length >= 5) {
            for (const lt of lSet) {
              if (lt.length >= 5 && (lt.startsWith(tok.slice(0, 5)) || tok.startsWith(lt.slice(0, 5)))) {
                overlap += 1.0;
                break;
              }
            }
          }
        }
        const dist = Math.abs(li - expectedIdx) / Math.max(1, pageLines.length);
        const positionBonus = Math.exp(-(dist * dist) / 0.14) * 1.4;
        const backwardPenalty = li + 2 < lastLineIdx ? -0.8 : 0;
        const total = overlap + positionBonus + backwardPenalty;
        if (total > bestScore) {
          bestScore = total;
          bestIdx = li;
        }
      }

      lastLineIdx = Math.max(lastLineIdx, bestIdx);
      const quoteWords = pageLines[bestIdx].split(/\s+/).slice(0, 9).join(' ');
      return {
        anchorQuote: quoteWords,
        spokenText: chunk,
      };
    });

    return computeBioVoiceCueTimings(segments);
  }

  const BIO_VOICE_CACHE_MAX = 48;
  const bioPageVoiceCache = new Map<
    string,
    {
      script: string;
      cues: Array<ServerBioVoiceCue | EdgeSyncedBioCue>;
      audioBase64: string;
      mimeType: string;
      voiceName: string;
      durationSec: number;
      ttsEngine?: string;
    }
  >();

  // Per-model TTS cooldown tracker so exhausted Free Tier models are skipped automatically
  const ttsModelCooldownUntil = new Map<
    string,
    { untilMs: number; isDaily: boolean; reason: string }
  >();

  function parseTtsQuotaError(err: unknown): {
    isQuota: boolean;
    isDaily: boolean;
    cooldownMs: number;
    retryAfterSec: number;
  } {
    const rawStatus = Number((err as { status?: number })?.status ?? 0);
    const rawMsg = err instanceof Error ? err.message : String(err);
    const lower = rawMsg.toLowerCase();
    const isQuota =
      rawStatus === 429 ||
      lower.includes('resource_exhausted') ||
      lower.includes('quota') ||
      lower.includes('rate limit');
    if (!isQuota) {
      return { isQuota: false, isDaily: false, cooldownMs: 0, retryAfterSec: 0 };
    }
    const isDaily =
      lower.includes('perday') ||
      lower.includes('per day') ||
      lower.includes('free_tier_requests');
    const retryMatch = rawMsg.match(/"retryDelay"\s*:\s*"(\d+)s"/i);
    const parsedSec = retryMatch ? Number(retryMatch[1]) : 0;
    // Cap in-memory cooldown to 10 min if user swaps API key or upgrades billing, while respecting short delays
    const retryAfterSec = parsedSec > 0 ? parsedSec : isDaily ? 3600 : 45;
    const cooldownMs = isDaily
      ? Math.min(10 * 60 * 1000, retryAfterSec * 1000)
      : Math.min(90 * 1000, Math.max(20 * 1000, retryAfterSec * 1000));
    return { isQuota: true, isDaily, cooldownMs, retryAfterSec };
  }

  function getAvailableTtsModels(apiKey: string): string[] {
    const now = Date.now();
    const keyFingerprint = crypto.createHash('sha1').update(apiKey).digest('hex').slice(0, 8);
    return TTS_MODEL_CANDIDATES.filter((m) => {
      const entry = ttsModelCooldownUntil.get(`${keyFingerprint}:${m}`);
      if (!entry) return true;
      if (now >= entry.untilMs) {
        ttsModelCooldownUntil.delete(`${keyFingerprint}:${m}`);
        return true;
      }
      return false;
    });
  }

  // Public zero-Firestore static Biology audio manifest endpoint
  app.get('/api/bio-audio/manifest', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json(readStaticBioAudioManifest());
  });

  // Admin-only delete for static Biology page audio (.mp3 + .json + manifest entry)
  app.delete('/api/bio-page-voice/:audioId', async (req, res) => {
    const authCheck = await verifyAdminFirebaseToken(req.headers.authorization);
    if (!authCheck.ok) {
      res.status(authCheck.status).json({ error: authCheck.error });
      return;
    }
    try {
      const audioId = cleanInputStr(req.params.audioId, 96);
      const removed = await deleteStaticBioPageAudio(audioId);
      res.json({ ok: true, removed, audioId });
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Could not delete saved page audio.',
      });
    }
  });

  app.post('/api/bio-page-voice', async (req, res) => {
    // Cryptographic server-side Admin gate: only the verified admin can generate audio
    const authCheck = await verifyAdminFirebaseToken(req.headers.authorization);
    if (!authCheck.ok) {
      res.status(authCheck.status).json({ error: authCheck.error });
      return;
    }

    const startedMs = Date.now();
    const requestId = `biovoice_${startedMs}_${Math.random().toString(36).slice(2, 7)}`;
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;

    const chapterId = cleanInputStr(body.chapterId, 64) || 'bio-chapter';
    const chapterTitle = cleanInputStr(body.chapterTitle, 160) || 'NCERT Biology Chapter';
    const pageNumber = Number(body.pageNumber);
    const safePage = Number.isFinite(pageNumber) && pageNumber > 0 ? Math.round(pageNumber) : 1;
    const pageText = cleanMultilineInputStr(body.pageText, 12000);
    const numberedLines = cleanMultilineInputStr(body.numberedLines, 14000);
    const forceRegenerate = body.forceRegenerate === true;
    const rawVoice = cleanInputStr(body.voiceName, 24);
    const voiceName = VALID_BIO_VOICE_NAMES.has(rawVoice) ? rawVoice : 'Kore';
    const subjectScope = 'botany';
    let usedModel: string = TTS_GEMINI_MODEL;

    try {
      const apiKey = (process.env.GEMINI_API_KEY || '').trim();
      if (!apiKey) {
        const msg =
          'GEMINI_API_KEY is not configured on the server yet. Please add GEMINI_API_KEY in AI Studio Secrets.';
        res.status(503).json({ error: msg });
        return;
      }

      const sourceLinesText = numberedLines || pageText;
      if (!sourceLinesText || sourceLinesText.length < 20) {
        res.status(400).json({
          error: 'Could not read enough text from this PDF page to generate a voice explanation.',
        });
        return;
      }

      // Count available numbered lines [L1]..[LN] to validate model output bounds
      const maxLineNum = numberedLines
        ? (numberedLines.match(/^\[L(\d+)\]/gm) || []).reduce((max, tag) => {
            const n = Number(tag.slice(2, -1));
            return Number.isFinite(n) && n > max ? n : max;
          }, 0)
        : 0;

      const sarvamApiKey = (process.env.SARVAM_API_KEY || '').trim();
      if (!sarvamApiKey) {
        res.status(503).json({
          error:
            'SARVAM_API_KEY is not active on the server yet. Please save SARVAM_API_KEY in AI Studio Settings > Secrets and reload the preview.',
        });
        return;
      }

      const cacheKey = crypto
        .createHash('sha1')
        .update(`gen_v5_sarvam_sync::${voiceName}::${chapterId}::${safePage}::${sourceLinesText}`)
        .digest('hex');

      if (!forceRegenerate) {
        const cached = bioPageVoiceCache.get(cacheKey);
        if (cached) {
          const saved = await saveStaticBioPageAudio({
            chapterId,
            pageNumber: safePage,
            voiceName: cached.voiceName,
            ttsEngine: cached.ttsEngine || 'Sarvam AI',
            mimeType: cached.mimeType,
            audioBase64: cached.audioBase64,
            script: cached.script,
            cues: cached.cues,
            durationSec: cached.durationSec,
          });
          const latencyMs = Date.now() - startedMs;
          const pacificDateKey = getPacificDateKey();
          res.json({
            savedStatic: true,
            manifestEntry: saved.entry,
            audioUrl: saved.entry.audioUrl,
            metaUrl: saved.entry.metaUrl,
            script: cached.script,
            cues: saved.detail.cues,
            mimeType: saved.entry.mimeType,
            voiceName: cached.voiceName,
            durationSec: saved.entry.durationSec,
            ttsEngine: saved.entry.ttsEngine,
            cached: true,
            usage: {
              requestId,
              model: cached.ttsEngine || 'sarvam-bulbul',
              subjectScope,
              promptTokens: 0,
              outputTokens: 0,
              totalTokens: 0,
              latencyMs,
              pacificDateKey,
              status: 'success',
              httpStatus: 200,
            },
          });
          return;
        }
      }

      let finalScript = '';
      let verifiedSegments: RawGeminiBioSegment[] = [];
      let finalCues: Array<ServerBioVoiceCue | EdgeSyncedBioCue> = [];
      let promptTokens = 0;
      let outputTokens = 0;
      let totalTokens = 0;

      // Step 1: Generate thorough line-by-line Hinglish NEET Biology mentor script + verified [lineStart, lineEnd] indices
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const BIO_SCRIPT_RESPONSE_SCHEMA = {
        type: Type.OBJECT,
        properties: {
          segments: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                lineStart: { type: Type.INTEGER },
                lineEnd: { type: Type.INTEGER },
                anchorQuote: { type: Type.STRING },
                spokenText: { type: Type.STRING },
              },
              required: ['lineStart', 'lineEnd', 'anchorQuote', 'spokenText'],
            },
          },
        },
        required: ['segments'],
      };

      const scriptSystemInstruction = `You are a warm, clear Indian NEET-UG Biology teacher explaining an NCERT Biology textbook page out loud in natural spoken Hinglish, walking strictly top-to-bottom from line [L1] to the last meaningful line.

CRITICAL LINE-SYNC & COVERAGE RULES:
1. STRICT 1-TO-1 LINE ALIGNMENT: Each segment's "spokenText" MUST explain ONLY what is written inside [L{lineStart}]..[L{lineEnd}] — NEVER mention concepts from earlier or later lines inside this segment.
2. VERBATIM ANCHOR QUOTE: "anchorQuote" MUST be 5 to 8 consecutive words copied VERBATIM from line [L{lineStart}].
3. COVERAGE: Cover every important NCERT concept, heading, scientific name, definition, exception, numerical value, and table fact from top to bottom. Skip page headers/footers and standalone figure numbers.
4. TIGHT CHRONOLOGICAL SEGMENTS: Create 7 to 13 sequential segments (fewer on sparse pages), strictly moving top-to-bottom with 1 to 3 line ranges ("lineEnd - lineStart <= 2" whenever possible, max 3).
5. NATURAL HINGLISH VOICE: Write "spokenText" in crisp conversational Hinglish using Roman script (1 to 2 clear sentences per segment; 180 to 270 total words across the whole page on dense pages), keeping NCERT scientific names, terms, numbers, and examples in English.
6. PLAIN SPEECH TEXT: Inside "spokenText", never use markdown, asterisks, bullets, emojis, brackets, or "[L1]" tags.`;

      const scriptPrompt = `Chapter: ${chapterTitle}
PDF Page Number: ${safePage}
${maxLineNum > 0 ? `Total Numbered Lines on Page: ${maxLineNum} ([L1] through [L${maxLineNum}])` : ''}

NUMBERED NCERT PAGE LINES:
"""
${sourceLinesText}
"""

Return JSON with chronological "segments" covering all important NCERT concepts top-to-bottom. Each segment's "spokenText" must explain ONLY its exact "lineStart".."lineEnd" lines, and "anchorQuote" must be verbatim from "lineStart".`;

      // Prefer gemini-3.5-flash-lite FIRST (fast, high free-tier quota, zero thinking overhead)
      // with gemini-4-hydrogen as fallback.
      const scriptCandidates: { model: string; thinkingLevel: ThinkingLevel; timeoutMs: number }[] = [
        { model: FALLBACK_FAST_GEMINI_MODEL, thinkingLevel: ThinkingLevel.MINIMAL, timeoutMs: 45000 },
        { model: ACTIVE_GEMINI_MODEL, thinkingLevel: ThinkingLevel.LOW, timeoutMs: 45000 },
      ];

      let scriptErr: unknown = null;
      for (let ci = 0; ci < scriptCandidates.length; ci++) {
        const cand = scriptCandidates[ci];
        usedModel = cand.model;
        try {
          const scriptRes = await withTimeout(
            ai.models.generateContent({
              model: cand.model,
              contents: scriptPrompt,
              config: {
                systemInstruction: scriptSystemInstruction,
                responseMimeType: 'application/json',
                responseSchema: BIO_SCRIPT_RESPONSE_SCHEMA,
                thinkingConfig: { thinkingLevel: cand.thinkingLevel },
              },
            }),
            cand.timeoutMs,
            `Bio Hinglish Script AI (${cand.model})`,
          );

          const rawText = (scriptRes.text ?? '').trim();
          let parsedSegments: RawGeminiBioSegment[] = [];

          try {
            const cleanedJson = rawText
              .replace(/^```json\s*/i, '')
              .replace(/^```\s*/i, '')
              .replace(/```$/i, '')
              .trim();
            const parsed = JSON.parse(cleanedJson) as {
              segments?: Array<{
                lineStart?: unknown;
                lineEnd?: unknown;
                anchorQuote?: unknown;
                spokenText?: unknown;
              }>;
            };
            if (Array.isArray(parsed?.segments)) {
              parsedSegments = parsed.segments
                .map((seg) => {
                  let lineStart: number | undefined;
                  let lineEnd: number | undefined;
                  const rawStart = Number(seg?.lineStart);
                  const rawEnd = Number(seg?.lineEnd);
                  if (
                    maxLineNum > 0 &&
                    Number.isFinite(rawStart) &&
                    rawStart >= 1 &&
                    rawStart <= maxLineNum
                  ) {
                    lineStart = Math.round(rawStart);
                    const safeRawEnd = Number.isFinite(rawEnd) ? Math.round(rawEnd) : lineStart;
                    lineEnd = Math.max(lineStart, Math.min(maxLineNum, safeRawEnd, lineStart + 3));
                  }
                  return {
                    lineStart,
                    lineEnd,
                    anchorQuote: typeof seg?.anchorQuote === 'string' ? seg.anchorQuote.trim() : '',
                    spokenText:
                      typeof seg?.spokenText === 'string'
                        ? seg.spokenText
                            .replace(/\[L\d+\]/gi, ' ')
                            .replace(/[*_`#>-]+/g, ' ')
                            .replace(/\s+/g, ' ')
                            .trim()
                        : '',
                  };
                })
                .filter((seg) => seg.spokenText.length >= 8);
            }
          } catch {
            parsedSegments = [];
          }

          if (parsedSegments.length > 0) {
            // Cross-verify every segment's [lineStart..lineEnd] against the actual [L1]..[LN] lines!
            verifiedSegments = numberedLines
              ? verifyAndSnapSegmentLines(parsedSegments, numberedLines)
              : parsedSegments;
            finalScript = verifiedSegments
              .map((s) => s.spokenText)
              .join(' ')
              .slice(0, 3800);
          } else {
            const rawFallback = rawText
              .replace(/[{}"[\]]+/g, ' ')
              .replace(/[*_`#>-]+/g, ' ')
              .replace(/\s+/g, ' ')
              .trim();
            if (!rawFallback || rawFallback.length < 30) {
              throw new Error('Empty Hinglish script received from Gemini.');
            }
            finalScript = rawFallback.slice(0, 3800);
            const fallbackCues = alignBioScriptToPageLines(finalScript, pageText);
            const rawFallbackSegments: RawGeminiBioSegment[] = fallbackCues.map((c) => ({
              lineStart: c.lineStart,
              lineEnd: c.lineEnd,
              anchorQuote: c.anchorQuote,
              spokenText: c.spokenText,
            }));
            verifiedSegments = numberedLines
              ? verifyAndSnapSegmentLines(rawFallbackSegments, numberedLines)
              : rawFallbackSegments;
          }

          if (!finalScript || finalScript.length < 30 || verifiedSegments.length === 0) {
            throw new Error('Empty Hinglish script received from Gemini.');
          }

          const meta = scriptRes.usageMetadata;
          promptTokens += Number(meta?.promptTokenCount ?? 0) || 0;
          outputTokens += Number(meta?.candidatesTokenCount ?? 0) || 0;
          totalTokens +=
            Number(meta?.totalTokenCount ?? 0) || promptTokens + outputTokens;
          scriptErr = null;
          break;
        } catch (err) {
          scriptErr = err;
          const errMsg = err instanceof Error ? err.message : String(err);
          console.warn(
            `[BioVoice Script] Attempt ${ci + 1}/${scriptCandidates.length} (${cand.model}) failed: ${errMsg.slice(0, 220)}`,
          );
          if (ci + 1 < scriptCandidates.length) {
            await new Promise((r) => setTimeout(r, 700));
          }
        }
      }
      if (scriptErr) throw scriptErr;

      // Step 2: Synthesize EACH segment individually via Sarvam AI Bulbul (default: Sanchita female educational)!
      // Gives ultra-natural Indian Hinglish voice + exact audio-frame millisecond timestamps (0.00ms drift!)
      const sarvamAudio = await synthesizeSyncedSarvamSegments(
        verifiedSegments,
        voiceName,
        sarvamApiKey,
      );
      const finalAudioBase64 = sarvamAudio.audioBase64;
      const finalMimeType = sarvamAudio.mimeType;
      const finalDurationSec = sarvamAudio.durationSec;
      finalCues = sarvamAudio.cues;
      const ttsEngineLabel = `Sarvam ${sarvamAudio.sarvamSpeaker}`;
      usedModel = `${usedModel}+sarvam:${sarvamAudio.sarvamModel}/${sarvamAudio.sarvamSpeaker}`;

      // Save permanently into /public/assets/biology-audio/ (ZERO Firestore write/read units!)
      const savedStatic = await saveStaticBioPageAudio({
        chapterId,
        pageNumber: safePage,
        voiceName,
        ttsEngine: ttsEngineLabel,
        mimeType: finalMimeType,
        audioBase64: finalAudioBase64,
        script: finalScript,
        cues: finalCues,
        durationSec: finalDurationSec,
      });

      // Store in server LRU cache for instant replay
      if (bioPageVoiceCache.size >= BIO_VOICE_CACHE_MAX) {
        const oldest = bioPageVoiceCache.keys().next().value;
        if (oldest) bioPageVoiceCache.delete(oldest);
      }
      bioPageVoiceCache.set(cacheKey, {
        script: finalScript,
        cues: savedStatic.detail.cues,
        audioBase64: finalAudioBase64,
        mimeType: savedStatic.entry.mimeType,
        voiceName,
        durationSec: savedStatic.entry.durationSec,
        ttsEngine: ttsEngineLabel,
      });

      const latencyMs = Date.now() - startedMs;
      const pacificDateKey = getPacificDateKey();

      recordServerApiUsage({
        id: requestId,
        timestampMs: Date.now(),
        timestampIso: new Date().toISOString(),
        pacificDateKey,
        model: usedModel,
        subjectScope,
        mistakesCount: 1,
        status: 'success',
        httpStatus: 200,
        promptTokens,
        outputTokens,
        totalTokens,
        latencyMs,
      });

      res.json({
        savedStatic: true,
        manifestEntry: savedStatic.entry,
        audioUrl: savedStatic.entry.audioUrl,
        metaUrl: savedStatic.entry.metaUrl,
        script: finalScript,
        cues: savedStatic.detail.cues,
        mimeType: savedStatic.entry.mimeType,
        voiceName,
        durationSec: savedStatic.entry.durationSec,
        ttsEngine: ttsEngineLabel,
        cached: false,
        usage: {
          requestId,
          model: usedModel,
          subjectScope,
          promptTokens,
          outputTokens,
          totalTokens,
          latencyMs,
          pacificDateKey,
          status: 'success',
          httpStatus: 200,
        },
      });
    } catch (err) {
      const mapped = getHttpStatusForGeminiError(err);
      if (mapped.isRateLimit) {
        console.warn(`[BioVoice TTS] Quota/rate limit on ${usedModel}: ${mapped.message}`);
      } else {
        console.error('Error in Biology Page Voice TTS:', err);
      }
      const latencyMs = Date.now() - startedMs;
      const pacificDateKey = getPacificDateKey();

      recordServerApiUsage({
        id: requestId,
        timestampMs: Date.now(),
        timestampIso: new Date().toISOString(),
        pacificDateKey,
        model: usedModel,
        subjectScope,
        mistakesCount: 0,
        status: mapped.isRateLimit ? 'rate_limited' : 'error',
        httpStatus: mapped.status,
        promptTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
        latencyMs,
        errorMessage: mapped.message,
      });

      res.status(mapped.status).json({
        error: mapped.message,
        quotaExhausted: mapped.isRateLimit,
        usage: {
          requestId,
          model: usedModel,
          subjectScope,
          promptTokens: 0,
          outputTokens: 0,
          totalTokens: 0,
          latencyMs,
          pacificDateKey,
          status: mapped.isRateLimit ? 'rate_limited' : 'error',
          httpStatus: mapped.status,
        },
      });
    }
  });

  // ============================================================================
  // NCERT LINEWISE — 4-PAGE PDF CHUNK EXTRACTOR & GEMINI TTS ENGINE
  // ============================================================================

  const LINEWISE_EXTRACT_SCHEMA = {
    type: Type.OBJECT,
    properties: {
      detectedChapterTitle: {
        type: Type.STRING,
        description: 'Exact NCERT chapter title if visible on these pages, otherwise empty string.',
      },
      pages: {
        type: Type.ARRAY,
        description: 'Pages extracted strictly in order from this PDF chunk.',
        items: {
          type: Type.OBJECT,
          properties: {
            pageOffset: {
              type: Type.INTEGER,
              description: '1-based page position within this PDF chunk (1, 2, 3, or 4).',
            },
            ncertPage: {
              type: Type.INTEGER,
              description: 'Printed NCERT textbook page number on the page, or 0 if not printed.',
            },
            topic: {
              type: Type.STRING,
              description: 'Short 2-7 word topic label for sidebar navigation.',
            },
            blocks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: {
                    type: Type.STRING,
                    enum: ['heading', 'paragraph', 'caption', 'list'],
                  },
                  text: {
                    type: Type.STRING,
                    description:
                      'Exact verbatim NCERT text with 2-5 high-yield NEET items wrapped as {{exact NCERT phrase|short question hint?}}.',
                  },
                  hinglishExplain: {
                    type: Type.STRING,
                    description:
                      'Crisp 1-2 sentence natural Roman Hindi (Hinglish) NEET teacher explanation of this exact block.',
                  },
                },
                required: ['type', 'text', 'hinglishExplain'],
              },
            },
          },
          required: ['pageOffset', 'ncertPage', 'topic', 'blocks'],
        },
      },
    },
    required: ['detectedChapterTitle', 'pages'],
  };

  const LINEWISE_EXTRACT_SYSTEM_INSTRUCTION = `You are an expert NCERT NEET content extractor converting NCERT textbook PDF pages into structured JSON for an interactive "Tap-to-Reveal + Line-by-Line Audio Tutor" study app.

STRICT EXTRACTION RULES:
1. Extract text PAGE BY PAGE in exact NCERT order. Ignore watermarks ("not to be republished", "NCERT"), "Reprint 2026-27" / "Reprint ..." footers, QR code labels, and repeated running page headers/footers.
2. Do NOT summarize or skip ANY NCERT line, paragraph, table content, figure caption, summary, or exercise. Keep the original NCERT English wording intact.
3. Break each page into clean logical blocks with type strictly one of: "heading", "paragraph", "caption", or "list". For tables, represent each clean row or structured group as a "list" or "paragraph" block so no NCERT table fact is lost.
4. TAP-TO-REVEAL MASKS: Inside "text", wrap ONLY high-yield NEET keywords, definitions, examples, scientists, years, formulas, and numerical values using this exact syntax:
   {{exact NCERT phrase|short question hint?}}
   - Every hint MUST be a short active-recall question ending with "?".
   - Do NOT put the answer word inside the hint.
   - Do NOT mask every word—mask only 2 to 5 key NEET points per paragraph (headings may have 0 or 1 mask).
   - Never nest {{ }} inside another {{ }}.
5. HINGLISH EXPLANATION: For every block, write "hinglishExplain" in natural, friendly Roman Hindi (Hinglish) like an Indian NEET teacher explaining that exact line/paragraph in 1–2 crisp sentences, keeping scientific terms and examples in English. Never use markdown asterisks or emojis.
6. Return ONLY valid JSON matching the schema.`;

  function sanitizeLinewiseBlockText(rawText: string): string {
    const cleaned = rawText
      .replace(/\r\n?/g, '\n')
      .replace(/[ \t]+/g, ' ')
      .trim()
      .slice(0, 4500);
    // Normalize hints inside {{answer|hint}} to ensure they end with '?' and have no nested braces
    return cleaned.replace(/\{\{([^{}|]+)\|([^{}|]+)\}\}/g, (_match, rawAns: string, rawHint: string) => {
      const ans = rawAns.trim();
      let hint = rawHint.trim();
      if (!ans) return '';
      if (!hint) hint = 'Recall NCERT term?';
      if (!hint.endsWith('?')) hint = `${hint}?`;
      return `{{${ans}|${hint}}}`;
    });
  }

  app.post('/api/linewise/extract-chunk', async (req, res) => {
    const startedMs = Date.now();
    const requestId = `lw_ext_${startedMs}_${Math.random().toString(36).slice(2, 7)}`;
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;

    const pdfBase64 = typeof body.pdfBase64 === 'string' ? body.pdfBase64.trim() : '';
    const classLevelRaw = Number(body.classLevel);
    const classLevel = classLevelRaw === 12 ? 12 : 11;
    const rawSubject = cleanInputStr(body.subject, 24);
    const subject: 'Biology' | 'Chemistry' | 'Physics' =
      rawSubject === 'Chemistry' || rawSubject === 'Physics' ? rawSubject : 'Biology';
    const chapterNumberRaw = Number(body.chapterNumber);
    const chapterNumber =
      Number.isFinite(chapterNumberRaw) && chapterNumberRaw >= 1 && chapterNumberRaw <= 50
        ? Math.round(chapterNumberRaw)
        : 1;
    const chapterTitle = cleanInputStr(body.chapterTitle, 160) || `Chapter ${chapterNumber}`;
    const startPageNoRaw = Number(body.startPageNo);
    const startPageNo =
      Number.isFinite(startPageNoRaw) && startPageNoRaw >= 1 && startPageNoRaw <= 200
        ? Math.round(startPageNoRaw)
        : 1;
    const chunkPageCountRaw = Number(body.chunkPageCount);
    const chunkPageCount =
      Number.isFinite(chunkPageCountRaw) && chunkPageCountRaw >= 1 && chunkPageCountRaw <= 6
        ? Math.round(chunkPageCountRaw)
        : 4;

    const subjectScope = subject === 'Biology' ? 'botany' : subject.toLowerCase();
    let usedModel = ACTIVE_GEMINI_MODEL;

    try {
      const apiKey = (process.env.GEMINI_API_KEY || '').trim();
      if (!apiKey) {
        res.status(503).json({
          error:
            'GEMINI_API_KEY is not configured on the server yet. Please add GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      if (!pdfBase64 || pdfBase64.length > 18 * 1024 * 1024) {
        res.status(400).json({ error: 'Invalid or oversized PDF chunk payload.' });
        return;
      }

      // Verify PDF magic header (%PDF-)
      const headBytes = Buffer.from(pdfBase64.slice(0, 32), 'base64').toString('ascii');
      if (!headBytes.includes('%PDF-')) {
        res.status(400).json({ error: 'Uploaded chunk is not a valid PDF document.' });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const userPrompt = `Extract ALL ${chunkPageCount} page(s) of this NCERT Class ${classLevel} ${subject} PDF chunk verbatim in exact reading order.
Chapter Context: Chapter ${chapterNumber} — ${chapterTitle}
These pages correspond to PDF pages ${startPageNo} to ${startPageNo + chunkPageCount - 1}.
Return pageOffset 1..${chunkPageCount} for each page in order, preserving every NCERT heading, paragraph, figure caption, table row, summary, and exercise without skipping or summarizing.`;

      const candidates: { model: string; thinkingLevel: ThinkingLevel; timeoutMs: number }[] = [
        { model: ACTIVE_GEMINI_MODEL, thinkingLevel: ThinkingLevel.LOW, timeoutMs: 90000 },
        { model: FALLBACK_FAST_GEMINI_MODEL, thinkingLevel: ThinkingLevel.MINIMAL, timeoutMs: 90000 },
      ];

      let responseText = '';
      let promptTokens = 0;
      let outputTokens = 0;
      let totalTokens = 0;
      let lastErr: unknown = null;

      for (const cand of candidates) {
        usedModel = cand.model;
        for (let attempt = 1; attempt <= 2; attempt++) {
          try {
            const genRes = await withTimeout(
              ai.models.generateContent({
                model: cand.model,
                contents: {
                  parts: [
                    {
                      inlineData: {
                        mimeType: 'application/pdf',
                        data: pdfBase64,
                      },
                    },
                    { text: userPrompt },
                  ],
                },
                config: {
                  systemInstruction: LINEWISE_EXTRACT_SYSTEM_INSTRUCTION,
                  responseMimeType: 'application/json',
                  responseSchema: LINEWISE_EXTRACT_SCHEMA,
                  thinkingConfig: { thinkingLevel: cand.thinkingLevel },
                },
              }),
              cand.timeoutMs,
              `LineWise PDF Extraction (${cand.model})`
            );

            const txt = (genRes.text ?? '').trim();
            if (!txt) {
              throw new Error('Empty extraction JSON received from Gemini.');
            }
            responseText = txt;
            const meta = genRes.usageMetadata;
            promptTokens = Number(meta?.promptTokenCount ?? 0) || 0;
            outputTokens = Number(meta?.candidatesTokenCount ?? 0) || 0;
            totalTokens = Number(meta?.totalTokenCount ?? 0) || promptTokens + outputTokens;
            lastErr = null;
            break;
          } catch (err) {
            lastErr = err;
            const mapped = getHttpStatusForGeminiError(err);
            if (mapped.isRateLimit) break;
            if (attempt < 2 && isRetryableGeminiError(err)) {
              await new Promise((r) => setTimeout(r, 900));
              continue;
            }
            break;
          }
        }
        if (!lastErr && responseText) break;
      }

      if (lastErr || !responseText) {
        throw lastErr || new Error('Could not extract NCERT pages from PDF chunk.');
      }

      let parsed: {
        detectedChapterTitle?: unknown;
        pages?: Array<{
          pageOffset?: unknown;
          ncertPage?: unknown;
          topic?: unknown;
          blocks?: Array<{
            type?: unknown;
            text?: unknown;
            hinglishExplain?: unknown;
          }>;
        }>;
      };

      try {
        parsed = JSON.parse(responseText);
      } catch {
        const stripped = responseText
          .replace(/^```(?:json)?\s*/i, '')
          .replace(/\s*```$/i, '')
          .trim();
        parsed = JSON.parse(stripped);
      }

      const rawPages = Array.isArray(parsed?.pages) ? parsed.pages : [];
      if (rawPages.length === 0) {
        throw new Error('No readable NCERT pages were extracted from this chunk.');
      }

      const VALID_BLOCK_TYPES = new Set(['heading', 'paragraph', 'caption', 'list']);
      const usedOffsets = new Set<number>();
      const pickUniqueOffset = (preferred: number): number => {
        if (preferred >= 1 && preferred <= chunkPageCount && !usedOffsets.has(preferred)) {
          usedOffsets.add(preferred);
          return preferred;
        }
        for (let candidate = 1; candidate <= chunkPageCount; candidate++) {
          if (!usedOffsets.has(candidate)) {
            usedOffsets.add(candidate);
            return candidate;
          }
        }
        return preferred;
      };
      const normalizedPages = rawPages.slice(0, chunkPageCount).map((p, pageIdx) => {
        const offsetRaw = Number(p?.pageOffset);
        const preferredOffset =
          Number.isFinite(offsetRaw) && offsetRaw >= 1 && offsetRaw <= chunkPageCount
            ? Math.round(offsetRaw)
            : pageIdx + 1;
        const safeOffset = pickUniqueOffset(preferredOffset);
        const pageNo = startPageNo + safeOffset - 1;
        const ncertPageRaw = Number(p?.ncertPage);
        const ncertPage =
          Number.isFinite(ncertPageRaw) && ncertPageRaw > 0 && ncertPageRaw < 1000
            ? Math.round(ncertPageRaw)
            : pageNo;
        const topic = cleanInputStr(p?.topic, 96) || `Page ${pageNo}`;
        const rawBlocks = Array.isArray(p?.blocks) ? p.blocks : [];

        const blocks = rawBlocks
          .slice(0, 80)
          .map((b, bIdx) => {
            const rawType = cleanInputStr(b?.type, 24).toLowerCase();
            const type = VALID_BLOCK_TYPES.has(rawType)
              ? (rawType as 'heading' | 'paragraph' | 'caption' | 'list')
              : 'paragraph';
            const text = sanitizeLinewiseBlockText(typeof b?.text === 'string' ? b.text : '');
            const hinglishExplain =
              cleanInputStr(b?.hinglishExplain, 900) ||
              'Is NCERT line ko dhyaan se padho aur key terms yaad rakho for NEET.';
            return {
              id: `p${pageNo}-b${bIdx + 1}`,
              type,
              text,
              hinglishExplain,
            };
          })
          .filter((b) => b.text.length > 0);

        return {
          pageNo,
          ncertPage,
          topic,
          blocks,
        };
      });

      const nonEmptyPages = normalizedPages.filter((p) => p.blocks.length > 0);
      const finalPages = nonEmptyPages.length > 0 ? nonEmptyPages : normalizedPages;

      const detectedChapterTitle = cleanInputStr(parsed?.detectedChapterTitle, 160);
      const latencyMs = Date.now() - startedMs;
      const pacificDateKey = getPacificDateKey();

      recordServerApiUsage({
        id: requestId,
        timestampMs: Date.now(),
        timestampIso: new Date().toISOString(),
        pacificDateKey,
        model: usedModel,
        subjectScope,
        mistakesCount: finalPages.length,
        status: 'success',
        httpStatus: 200,
        promptTokens,
        outputTokens,
        totalTokens,
        latencyMs,
      });

      res.json({
        detectedChapterTitle,
        pages: finalPages,
        usage: {
          requestId,
          model: usedModel,
          subjectScope,
          promptTokens,
          outputTokens,
          totalTokens,
          latencyMs,
          pacificDateKey,
          status: 'success',
          httpStatus: 200,
        },
      });
    } catch (err) {
      console.error('[LineWise Extract] Failed:', err);
      const mapped = getHttpStatusForGeminiError(err);
      const latencyMs = Date.now() - startedMs;
      const pacificDateKey = getPacificDateKey();

      recordServerApiUsage({
        id: requestId,
        timestampMs: Date.now(),
        timestampIso: new Date().toISOString(),
        pacificDateKey,
        model: usedModel,
        subjectScope,
        mistakesCount: 0,
        status: mapped.isRateLimit ? 'rate_limited' : 'error',
        httpStatus: mapped.status,
        promptTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
        latencyMs,
        errorMessage: mapped.message,
      });

      res.status(mapped.status).json({
        error: mapped.message,
        usage: {
          requestId,
          model: usedModel,
          subjectScope,
          promptTokens: 0,
          outputTokens: 0,
          totalTokens: 0,
          latencyMs,
          pacificDateKey,
          status: mapped.isRateLimit ? 'rate_limited' : 'error',
          httpStatus: mapped.status,
        },
      });
    }
  });

  // Public zero-Firestore static manifest for LineWise Sarvam AI audio clips
  app.get('/api/linewise/audio-manifest', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const manifest = readLineWiseStaticAudioManifest();
    res.json({
      ...manifest,
      sarvamConfigured: Boolean((process.env.SARVAM_API_KEY || '').trim()),
    });
  });

  // Admin-only cleanup for a chapter's cached static LineWise audio clips
  app.delete('/api/linewise/audio/:chapterId', async (req, res) => {
    const authCheck = await verifyAdminFirebaseToken(req.headers.authorization);
    if (!authCheck.ok) {
      res.status(authCheck.status).json({ error: authCheck.error });
      return;
    }
    try {
      const chapterId = cleanInputStr(req.params.chapterId, 64);
      const removed = await deleteStaticLineWiseChapterAudio(chapterId);
      res.json({ ok: true, removed, chapterId });
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Could not delete LineWise chapter audio.',
      });
    }
  });

  // In-memory LRU + permanent static MP3 cache for LineWise Sarvam AI TTS (Generate Once, Cache Forever)
  const LINEWISE_TTS_CACHE_MAX = 120;
  const linewiseTtsCache = new Map<
    string,
    {
      audioBase64: string;
      audioUrl?: string;
      mimeType: string;
      model: string;
      engine: string;
      speaker?: string;
    }
  >();
  const VALID_LINEWISE_VOICES = new Set(['Kore', 'Puck', 'Charon', 'Zephyr']);
  let sarvamLineWiseCooldownUntil = 0;

  app.post('/api/linewise/tts', async (req, res) => {
    const authCheck = await verifyFirebaseUserToken(req.headers.authorization);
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

    const startedMs = Date.now();
    const requestId = `lw_tts_${startedMs}_${Math.random().toString(36).slice(2, 7)}`;
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;

    const text = cleanInputStr(body.text, 1800);
    const phase: 'en' | 'hinglish' = body.phase === 'hinglish' ? 'hinglish' : 'en';
    const requestedVoice = cleanInputStr(body.voiceName, 24);
    const voiceName = VALID_LINEWISE_VOICES.has(requestedVoice) ? requestedVoice : 'Kore';
    const chapterId = cleanInputStr(body.chapterId, 64) || 'chapter';
    const blockId = cleanInputStr(body.blockId, 48) || '';
    const forceRegenerateRequested = body.forceRegenerate === true;

    if (!text || text.length < 2) {
      res.status(400).json({ error: 'Text is required for TTS synthesis.' });
      return;
    }

    // Only verified admin can force-overwrite an already cached static clip
    let forceRegenerate = false;
    if (forceRegenerateRequested) {
      const authCheck = await verifyAdminFirebaseToken(req.headers.authorization);
      if (authCheck.ok) {
        forceRegenerate = true;
      }
    }

    const { clipId, safeChapterId, safeBlockId, textHash } = buildLineWiseClipId({
      chapterId,
      blockId,
      phase,
      voiceName,
      text,
    });
    const memCacheKey = `${clipId}::${textHash}`;

    // 1) In-memory LRU hit (instant 0ms)
    if (!forceRegenerate) {
      const memHit = linewiseTtsCache.get(memCacheKey);
      if (memHit) {
        res.json({
          audioBase64: memHit.audioBase64,
          audioUrl: memHit.audioUrl,
          mimeType: memHit.mimeType,
          model: memHit.model,
          engine: memHit.engine,
          speaker: memHit.speaker,
          cached: true,
        });
        return;
      }

      // 2) Permanent static disk cache hit (Generate Once, Play Forever for ALL users!)
      const staticHit = findFreshStaticLineWiseClip(clipId, textHash);
      if (staticHit) {
        if (linewiseTtsCache.size >= LINEWISE_TTS_CACHE_MAX) {
          const oldest = linewiseTtsCache.keys().next().value;
          if (oldest) linewiseTtsCache.delete(oldest);
        }
        const engineTag = staticHit.entry.ttsEngine.toLowerCase().includes('sarvam')
          ? 'sarvam-cached'
          : 'cached';
        linewiseTtsCache.set(memCacheKey, {
          audioBase64: staticHit.audioBase64,
          audioUrl: staticHit.entry.audioUrl,
          mimeType: staticHit.entry.mimeType,
          model: staticHit.entry.ttsEngine,
          engine: engineTag,
          speaker: staticHit.entry.speaker,
        });
        res.json({
          audioBase64: staticHit.audioBase64,
          audioUrl: staticHit.entry.audioUrl,
          mimeType: staticHit.entry.mimeType,
          model: staticHit.entry.ttsEngine,
          engine: engineTag,
          speaker: staticHit.entry.speaker,
          cached: true,
        });
        return;
      }
    }

    // 3) Primary Engine: Sarvam AI Bulbul (Human-like Indian English & Hinglish NEET Tutor voice)
    const sarvamApiKey = (process.env.SARVAM_API_KEY || '').trim();
    if (sarvamApiKey && Date.now() >= sarvamLineWiseCooldownUntil) {
      try {
        const sarvamOut = await synthesizeSingleSarvamClip({
          text,
          phase,
          voiceName,
          apiKey: sarvamApiKey,
        });

        const saved = await saveStaticLineWiseClip({
          clipId,
          chapterId: safeChapterId,
          blockId: safeBlockId,
          phase,
          voiceName,
          textHash,
          ttsEngine: `Sarvam ${sarvamOut.sarvamModel}`,
          speaker: sarvamOut.displayVoice,
          mimeType: sarvamOut.mimeType,
          audioBuffer: sarvamOut.audioBuffer,
        });

        const finalBase64 = saved.finalBuffer.toString('base64');
        if (linewiseTtsCache.size >= LINEWISE_TTS_CACHE_MAX) {
          const oldest = linewiseTtsCache.keys().next().value;
          if (oldest) linewiseTtsCache.delete(oldest);
        }
        linewiseTtsCache.set(memCacheKey, {
          audioBase64: finalBase64,
          audioUrl: saved.entry.audioUrl,
          mimeType: saved.entry.mimeType,
          model: `sarvam:${sarvamOut.sarvamModel}/${sarvamOut.sarvamSpeaker}`,
          engine: 'sarvam-ai',
          speaker: sarvamOut.displayVoice,
        });

        recordServerApiUsage({
          id: requestId,
          timestampMs: Date.now(),
          timestampIso: new Date().toISOString(),
          pacificDateKey: getPacificDateKey(),
          model: `sarvam:${sarvamOut.sarvamModel}/${sarvamOut.sarvamSpeaker}`,
          subjectScope: 'botany',
          mistakesCount: 0,
          status: 'success',
          httpStatus: 200,
          promptTokens: 0,
          outputTokens: 0,
          totalTokens: 0,
          latencyMs: Date.now() - startedMs,
        });

        res.json({
          audioBase64: finalBase64,
          audioUrl: saved.entry.audioUrl,
          mimeType: saved.entry.mimeType,
          model: `sarvam:${sarvamOut.sarvamModel}/${sarvamOut.sarvamSpeaker}`,
          engine: 'sarvam-ai',
          speaker: sarvamOut.displayVoice,
          manifestEntry: saved.entry,
          cached: false,
        });
        return;
      } catch (sarvamErr) {
        const msg = sarvamErr instanceof Error ? sarvamErr.message : String(sarvamErr);
        console.warn('[LineWise Sarvam TTS] Falling back to Gemini TTS:', msg);
        if (msg.includes('401') || msg.includes('403') || msg.includes('429')) {
          sarvamLineWiseCooldownUntil = Date.now() + 2 * 60 * 1000;
        }
      }
    }

    // 4) Fallback Engine: Gemini TTS (also permanently cached to disk so zero repeat cost)
    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    if (!apiKey) {
      res.status(503).json({
        error: sarvamApiKey
          ? 'Sarvam AI TTS is temporarily unavailable and GEMINI_API_KEY is not configured.'
          : 'SARVAM_API_KEY is not configured yet. Add SARVAM_API_KEY in Settings > Secrets for human-like Indian voices.',
      });
      return;
    }

    const availableModels = getAvailableTtsModels(apiKey);
    if (availableModels.length === 0) {
      res.status(429).json({
        error: 'TTS quota is temporarily cooling down. Switching to device voice fallback.',
        quotaExhausted: true,
      });
      return;
    }

    const ttsClient = getTtsAiClient(apiKey);
    const keyFingerprint = crypto.createHash('sha1').update(apiKey).digest('hex').slice(0, 8);
    const speechStyle =
      phase === 'hinglish'
        ? 'Warm, friendly Indian NEET tutor explaining NCERT concepts clearly in natural Hinglish with crisp English scientific terms'
        : 'Clear, steady, articulate Indian academic reader reading NCERT textbook English verbatim';

    let lastErr: unknown = null;
    let usedModel = availableModels[0];

    for (const model of availableModels) {
      usedModel = model;
      try {
        const ttsResponse = await withTimeout(
          ttsClient.models.generateContent({
            model,
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text,
                    speechMetadata: {
                      style: speechStyle,
                    },
                  },
                ],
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
          }),
          30000,
          `LineWise Gemini TTS (${model})`
        );

        const rawAudioBase64 =
          ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data ?? '';
        if (!rawAudioBase64) {
          throw new Error('Gemini TTS returned empty audio payload.');
        }

        const rawMimeType =
          ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.mimeType || 'audio/wav';

        const saved = await saveStaticLineWiseClip({
          clipId,
          chapterId: safeChapterId,
          blockId: safeBlockId,
          phase,
          voiceName,
          textHash,
          ttsEngine: `Gemini ${model}`,
          speaker: voiceName,
          mimeType: rawMimeType,
          audioBuffer: Buffer.from(rawAudioBase64, 'base64'),
        });

        const finalBase64 = saved.finalBuffer.toString('base64');
        if (linewiseTtsCache.size >= LINEWISE_TTS_CACHE_MAX) {
          const oldest = linewiseTtsCache.keys().next().value;
          if (oldest) linewiseTtsCache.delete(oldest);
        }
        linewiseTtsCache.set(memCacheKey, {
          audioBase64: finalBase64,
          audioUrl: saved.entry.audioUrl,
          mimeType: saved.entry.mimeType,
          model,
          engine: 'gemini-tts',
          speaker: voiceName,
        });

        const latencyMs = Date.now() - startedMs;
        recordServerApiUsage({
          id: requestId,
          timestampMs: Date.now(),
          timestampIso: new Date().toISOString(),
          pacificDateKey: getPacificDateKey(),
          model,
          subjectScope: 'botany',
          mistakesCount: 0,
          status: 'success',
          httpStatus: 200,
          promptTokens: Number(ttsResponse.usageMetadata?.promptTokenCount ?? 0) || 0,
          outputTokens: Number(ttsResponse.usageMetadata?.candidatesTokenCount ?? 0) || 0,
          totalTokens: Number(ttsResponse.usageMetadata?.totalTokenCount ?? 0) || 0,
          latencyMs,
        });

        res.json({
          audioBase64: finalBase64,
          audioUrl: saved.entry.audioUrl,
          mimeType: saved.entry.mimeType,
          model,
          engine: 'gemini-tts',
          speaker: voiceName,
          manifestEntry: saved.entry,
          cached: false,
        });
        return;
      } catch (err) {
        lastErr = err;
        const quotaInfo = parseTtsQuotaError(err);
        if (quotaInfo.isQuota) {
          ttsModelCooldownUntil.set(`${keyFingerprint}:${model}`, {
            untilMs: Date.now() + quotaInfo.cooldownMs,
            isDaily: quotaInfo.isDaily,
            reason: err instanceof Error ? err.message : 'Quota exceeded',
          });
          continue;
        }
        if (isRetryableGeminiError(err)) {
          continue;
        }
        break;
      }
    }

    const mapped = getHttpStatusForGeminiError(lastErr);
    recordServerApiUsage({
      id: requestId,
      timestampMs: Date.now(),
      timestampIso: new Date().toISOString(),
      pacificDateKey: getPacificDateKey(),
      model: usedModel,
      subjectScope: 'botany',
      mistakesCount: 0,
      status: mapped.isRateLimit ? 'rate_limited' : 'error',
      httpStatus: mapped.status,
      promptTokens: 0,
      outputTokens: 0,
      totalTokens: 0,
      latencyMs: Date.now() - startedMs,
      errorMessage: mapped.message,
    });

    res.status(mapped.status).json({
      error: mapped.message,
      quotaExhausted: mapped.isRateLimit,
    });
  });

  // Guarantee unmatched /api/* routes always return JSON (never fall through to SPA index.html)
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  const httpServer = http.createServer(app);

  // Serve static Biology & LineWise audio with instant no-store JSON manifest & cached MP3 streaming
  const bioAudioStaticOptions = {
    setHeaders: (res: express.Response, filePath: string) => {
      if (filePath.endsWith('.json')) {
        res.setHeader('Cache-Control', 'no-store');
      } else {
        res.setHeader('Cache-Control', 'public, max-age=3600');
      }
    },
  };
  app.use('/assets/biology-audio', express.static(PUBLIC_BIO_AUDIO_DIR, bioAudioStaticOptions));
  app.use('/assets/linewise-audio', express.static(PUBLIC_LINEWISE_AUDIO_DIR, bioAudioStaticOptions));
  if (IS_PROD) {
    app.use('/assets/biology-audio', express.static(DIST_BIO_AUDIO_DIR, bioAudioStaticOptions));
    app.use('/assets/linewise-audio', express.static(DIST_LINEWISE_AUDIO_DIR, bioAudioStaticOptions));
  }

  if (!IS_PROD) {
    // Serve public/ and public/assets directly before Vite middleware so new static files, PDFs & diagrams never fall back to index.html when file watching is disabled
    app.use('/assets', express.static(path.resolve(__dirname, 'public', 'assets')));
    app.use('/assets', (req, res, next) => {
      if (/\.(?:pdf|mp3|wav|bin|webp|png|jpe?g|svg|json)$/i.test(req.path) || req.path.startsWith('/aistudio/')) {
        res.status(404).json({ error: `Static asset not found: /assets${req.path}` });
        return;
      }
      next();
    });
    app.use(express.static(path.resolve(__dirname, 'public'), { index: false }));
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const publicDir = path.resolve(__dirname, 'public');
    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), {
        maxAge: '1y',
        immutable: true,
      })
    );
    app.use(express.static(distDir, { index: false }));
    app.use(express.static(publicDir, { index: false }));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/') || req.path.startsWith('/assets/')) {
        next();
        return;
      }
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Know Your NCERT server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Know Your NCERT server:', err);
  process.exit(1);
});
