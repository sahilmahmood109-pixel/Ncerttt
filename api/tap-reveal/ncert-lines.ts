import crypto from 'node:crypto';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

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

const VALID_SUBJECT_SCOPES = new Set(['all', 'zoology', 'botany', 'chemistry', 'physics']);

const TAP_REVEAL_NCERT_SYSTEM_INSTRUCTION = `You are Sahil AI, an expert NEET-UG NCERT textbook mentor inside the "Know Your NCERT" app's Tap to Reveal Active Recall Studio.

Your primary job: Mention the **EXACT lines from NCERT Class XI / XII textbooks** directly related to the specific reaction, conversion, reagent, or concept requested.

Strict Formatting & Accuracy Rules:
1. **NCERT Reference Header**: Always start with the exact textbook location in bold (Class, Chapter Name, and NCERT Section/Sub-heading).
2. **Exact NCERT Lines (Verbatim Quotes)**: Present the exact NCERT textbook lines using Markdown blockquotes (\`> "..."\`).
3. **Reaction & Chemical Formatting**: Write chemical equations and formulas cleanly using inline LaTeX like \`$\\text{R-X} + \\text{NaI} \\xrightarrow{\\text{dry acetone}} \\text{R-I} + \\text{NaX}$\`.
4. **High-Yield NCERT Takeaways**: Follow with a crisp **Key NCERT Conditions / NEET Trap** section highlighting catalysts, solvents, stereochemistry, reactivity order, or NCERT exceptions tested in NEET.
5. **Language**: Keep quoted **Exact NCERT Lines** in verbatim NCERT English. If the student asks in Hinglish/Hindi (or requests Hinglish mode), explain in natural Hinglish while keeping quoted NCERT lines and chemical terms in English.
6. **Brevity & Precision**: Keep responses sharp, high-yield, and cleanly structured.`;

function cleanInputStr(value: unknown, maxLen: number): string {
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
  req: VercelLikeRequest,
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

  const rawCard = (
    body.card && typeof body.card === 'object' ? body.card : {}
  ) as Record<string, unknown>;
  const rawSubject = cleanInputStr(rawCard.subject, 24).toLowerCase();
  const subjectScope = VALID_SUBJECT_SCOPES.has(rawSubject) ? rawSubject : 'chemistry';
  const mode = cleanInputStr(body.mode, 32) || 'ncert_lines';
  const studentMessage = cleanInputStr(body.studentMessage, 700);
  const cardId = cleanInputStr(rawCard.id, 80);
  const cardTitle = cleanInputStr(rawCard.title, 240);
  const topicLabel = cleanInputStr(rawCard.topicLabel, 140) || 'Organic Chemistry';
  const focusNumRaw =
    rawCard.focusNum === null || rawCard.focusNum === undefined
      ? null
      : Number(rawCard.focusNum);
  const focusNum =
    focusNumRaw !== null && Number.isFinite(focusNumRaw) && focusNumRaw > 0
      ? Math.round(focusNumRaw)
      : null;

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
    if (role && text) sanitizedHistory.push({ role, text });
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

  const contextLines: string[] = [
    'TAP TO REVEAL NCERT REACTION CARD:',
    `Subject: ${subjectScope.toUpperCase()}`,
    `NCERT Topic / Chapter Group: ${topicLabel}`,
    `Reaction Card Title: ${cardTitle}`,
  ];
  if (focusNum !== null) {
    contextLines.push(
      `SPECIFIC FOCUS REQUESTED: The student specifically tapped Blank (${focusNum}). Focus your exact NCERT lines and explanation primarily on Blank (${focusNum}) in this card.`
    );
  }
  const contextBlock = contextLines.join('\n');

  const contents =
    sanitizedHistory.length === 0
      ? [{ role: 'user' as const, parts: [{ text: `${contextBlock}\n\nStudent Request: ${effectivePrompt}` }] }]
      : [
          { role: 'user' as const, parts: [{ text: contextBlock }] },
          {
            role: 'model' as const,
            parts: [{ text: 'Understood! I will provide the exact NCERT textbook lines and NEET takeaways for this card.' }],
          },
          ...sanitizedHistory.map((h) => ({ role: h.role, parts: [{ text: h.text }] })),
          { role: 'user' as const, parts: [{ text: effectivePrompt }] },
        ];

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const candidates: { model: string; thinkingLevel?: ThinkingLevel }[] = [
    { model: 'gemini-3.5-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL },
    { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW },
  ];

  let lastErr: unknown = null;
  for (const c of candidates) {
    try {
      const response = await ai.models.generateContent({
        model: c.model,
        contents,
        config: {
          systemInstruction: TAP_REVEAL_NCERT_SYSTEM_INSTRUCTION,
          ...(c.thinkingLevel ? { thinkingConfig: { thinkingLevel: c.thinkingLevel } } : {}),
        },
      });
      const answer = (response.text ?? '').trim();
      if (!answer) throw new Error('Empty response received from NCERT AI.');
      const meta = response.usageMetadata;
      const promptTokens = Number(meta?.promptTokenCount ?? 0) || 0;
      const outputTokens = Number(meta?.candidatesTokenCount ?? 0) || 0;
      const totalTokens = Number(meta?.totalTokenCount ?? 0) || promptTokens + outputTokens;

      res.status(200).json({
        answer,
        usage: {
          requestId,
          model: c.model,
          subjectScope,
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

  const errMsg = lastErr instanceof Error ? lastErr.message : 'NCERT AI request failed.';
  const isRateLimit = /429|quota|rate.?limit|resource_exhausted/i.test(errMsg);
  res.status(isRateLimit ? 429 : 502).json({
    error: isRateLimit
      ? 'NCERT AI is temporarily busy (rate limit reached). Please wait a few seconds and retry.'
      : 'Could not load exact NCERT lines right now. Please tap Retry.',
  });
}
