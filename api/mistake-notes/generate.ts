import crypto from 'node:crypto';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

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
}

interface VercelLikeResponse {
  setHeader(name: string, value: string): void;
  status(code: number): VercelLikeResponse;
  json(body: unknown): void;
  end(): void;
}

const VALID_SUBJECT_SCOPES = new Set(['all', 'zoology', 'botany', 'chemistry', 'physics']);
const VALID_SUBJECT_NAMES = new Set(['Zoology', 'Botany', 'Chemistry', 'Physics']);

interface IncomingMistake {
  subject: 'Zoology' | 'Botany' | 'Chemistry' | 'Physics';
  chapterTitle: string;
  chapterCode: string;
  classLevel: string;
  section: string;
  prompt: string;
  assertion: string;
  reason: string;
  selectedOption: string;
  correctOption: string;
  ncertRef: string;
  explanation: string;
  wrongCount: number;
}

function cleanStr(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function getPacificDateKey(date = new Date()): string {
  try {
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
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

const NOTE_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    executiveSummary: { type: Type.STRING },
    chapterSections: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          subject: { type: Type.STRING, enum: ['Zoology', 'Botany', 'Chemistry', 'Physics'] },
          chapter: { type: Type.STRING },
          correctedFacts: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                concept: { type: Type.STRING },
                statement: { type: Type.STRING },
                ncertRef: { type: Type.STRING },
              },
              required: ['concept', 'statement', 'ncertRef'],
            },
          },
          extraNcertPoints: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          trapAlert: { type: Type.STRING },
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
2. Maximum Crispness (Zero Fluff): Write in punchy, telegraphic NEET topper-sheet style — short, dense, high-yield lines (12-20 words max per fact). Cut filler phrases and long textbook paragraphs.
3. Table-Ready Corrected Facts: Convert EVERY single student mistake into a crisp table row inside "correctedFacts" with:
   - "concept": a sharp 2-5 word topic/term label (Column 1).
   - "statement": the exact NCERT fact, value, mechanism, or rule fixing the mistake in 1 crisp line (Column 2).
   - "ncertRef": short NCERT ref tag (Column 3, e.g., "XI Ch.15" or "").
   Never leave out any mistake. Never phrase as a question.
4. Rapid-Fire Extra NCERT Points: For each chapter, add 2 to 4 ultra-crisp closely related high-yield NCERT pointers inside "extraNcertPoints" strictly in "Key Term: crisp NCERT fact/exception/value" format.
5. Razor-Sharp Trap Alert: Write 1 ultra-crisp line in "trapAlert" using "Avoid: [wrong trap] -> Remember: [exact NCERT rule]" format exposing the distractor.
6. Clean Plain Strings: Do not use markdown asterisks (**) or bullet prefixes (- or •) inside strings. Stay 100% faithful to NCERT textbooks and the verified answers provided.`;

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

export default async function handler(
  req: VercelLikeRequest & { headers?: Record<string, string | string[] | undefined> },
  res: VercelLikeResponse
): Promise<void> {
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

  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    res.status(503).json({
      error:
        'GEMINI_API_KEY is not configured on the backend server. Add GEMINI_API_KEY in your server environment variables.',
    });
    return;
  }

  const rawScope = cleanStr(body.subjectScope, 24).toLowerCase();
  const subjectScope = VALID_SUBJECT_SCOPES.has(rawScope) ? rawScope : 'all';

  const rawList = Array.isArray(body.mistakes) ? body.mistakes.slice(0, 45) : [];
  const mistakes: IncomingMistake[] = [];
  for (const item of rawList) {
    if (!item || typeof item !== 'object') continue;
    const m = item as Record<string, unknown>;
    const rawSub = cleanStr(m.subject, 24);
    const subject = VALID_SUBJECT_NAMES.has(rawSub)
      ? (rawSub as 'Zoology' | 'Botany' | 'Chemistry' | 'Physics')
      : 'Zoology';
    const prompt = cleanStr(m.prompt, 500);
    const assertion = cleanStr(m.assertion, 350);
    if (!prompt && !assertion) continue;
    mistakes.push({
      subject,
      chapterTitle: cleanStr(m.chapterTitle, 140) || 'NCERT Chapter',
      chapterCode: cleanStr(m.chapterCode, 16),
      classLevel: cleanStr(m.classLevel, 24) || 'Class XI/XII',
      section: cleanStr(m.section, 24) || 'mcq',
      prompt,
      assertion,
      reason: cleanStr(m.reason, 350),
      selectedOption: cleanStr(m.selectedOption, 260) || 'Incorrect option',
      correctOption: cleanStr(m.correctOption, 260) || 'Refer to NCERT statement',
      ncertRef: cleanStr(m.ncertRef, 140),
      explanation: cleanStr(m.explanation, 550),
      wrongCount: Math.max(1, Math.min(99, Number(m.wrongCount) || 1)),
    });
  }

  if (mistakes.length === 0) {
    res.status(400).json({
      error: 'No valid unanalyzed mistakes were provided for note generation.',
    });
    return;
  }

  const byChapter = new Map<string, IncomingMistake[]>();
  for (const m of mistakes) {
    const key = `${m.subject} :: ${m.chapterCode ? `Ch. ${m.chapterCode} ` : ''}${m.chapterTitle} (${m.classLevel})`;
    const list = byChapter.get(key) ?? [];
    list.push(m);
    byChapter.set(key, list);
  }

  const lines: string[] = [
    'Generate a personalized pure NCERT English revision sheet for a NEET-UG student.',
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
      if (m.ncertRef) lines.push(`   NCERT Reference: ${m.ncertRef}`);
      if (m.explanation) lines.push(`   NCERT Explanation: ${m.explanation}`);
    });
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
  const candidates: { model: string; thinkingLevel: ThinkingLevel }[] = [
    { model: 'gemini-3.5-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL },
    { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW },
  ];
  let lastErr: unknown = null;

  for (const cand of candidates) {
    try {
      const response = await ai.models.generateContent({
        model: cand.model,
        contents: lines.join('\n'),
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: NOTE_RESPONSE_SCHEMA,
          thinkingConfig: {
            thinkingLevel: cand.thinkingLevel,
          },
        },
      });
      const text = (response.text ?? '').trim();
      if (!text) throw new Error('Model returned empty note.');
      const stripped = text
        .replace(/^```(?:json)?\s*/i, '')
        .replace(/\s*```$/i, '')
        .trim();
      const note = JSON.parse(stripped) as Record<string, unknown>;
      const meta = response.usageMetadata;
      const promptTokens = Number(meta?.promptTokenCount ?? 0) || 0;
      const outputTokens = Number(meta?.candidatesTokenCount ?? 0) || 0;
      const totalTokens = Number(meta?.totalTokenCount ?? 0) || promptTokens + outputTokens;

      res.status(200).json({
        note,
        usage: {
          requestId,
          model: cand.model,
          promptTokens,
          outputTokens,
          totalTokens,
          latencyMs: Date.now() - startedMs,
          pacificDateKey: getPacificDateKey(),
          status: 'success',
          httpStatus: 200,
        },
      });
      return;
    } catch (err) {
      lastErr = err;
    }
  }

  const errMsg = lastErr instanceof Error ? lastErr.message : 'Mistake note generation failed.';
  const isRateLimit = /429|quota|rate.?limit|resource_exhausted/i.test(errMsg);
  res.status(isRateLimit ? 429 : 502).json({
    error: isRateLimit
      ? 'AI service is temporarily rate-limited. Please wait a few seconds and retry.'
      : 'Could not generate your NCERT revision notes right now. Please try again.',
  });
}
