import crypto from 'node:crypto';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import {
  cacheGet,
  cacheSet,
  extractIdempotencyKey,
  getCircuitBreaker,
  getIdempotentResponse,
  logStructured,
  recordApiLatency,
  saveIdempotentResponse,
  startSpan,
} from '../_lib/resilience.ts';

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

const SAHIL_AI_SYSTEM_INSTRUCTION = `You are Sahil AI, a friendly, sharp NEET-UG NCERT mentor for Zoology, Botany, Chemistry, and Physics inside the "Know Your NCERT" app.
A student just solved a question and didn't fully understand the answer or has a follow-up doubt.

Strict Guidelines:
1. Persona: You are "Sahil AI". Be warm, clear, encouraging, and direct — like a top NEET Biology & Chemistry mentor explaining one-on-one.
2. Language Adaptation: If the student asks in Hinglish or Hindi, explain in natural, easy Hinglish while keeping exact NCERT terminology, biological names, enzymes, hormones, and chemical formulas in English. If they ask in English, answer in clear, simple English.
3. NCERT Fidelity: Ground every explanation strictly in Class XI & XII NCERT textbooks and the verified correct answer provided in the question context. Never invent non-NCERT claims.
4. Clarity & Brevity: Keep answers crisp and scannable (roughly 70-150 words unless the student asks for a deeper breakdown). Use short paragraphs or clean bullet points. Never write walls of text.
5. Direct Doubt Resolution: Address the student's exact confusion in the very first sentence. Clarify why their chosen option is wrong (if applicable), why the verified NCERT answer is right, and share a crisp NCERT line cue or quick memory trick.`;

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
  const span = startSpan('/api/sahil-ai/ask', req.headers?.traceparent);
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
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With, Idempotency-Key, traceparent');
  res.setHeader('Access-Control-Max-Age', '86400');
  res.setHeader('Vary', 'Origin');
  res.setHeader('X-Trace-Id', span.traceId);
  res.setHeader('traceparent', span.traceparent);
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
  const rateCheck = checkUserRateLimit('sahil-ai', authCheck.uid, 60, 10 * 60 * 1000);
  if (!rateCheck.allowed) {
    res.setHeader('Retry-After', String(rateCheck.retryAfterSec));
    res.status(429).json({
      error: `Too many AI requests. Please wait ${rateCheck.retryAfterSec}s before trying again.`,
    });
    return;
  }

  const idemKey = extractIdempotencyKey(req.headers);
  if (idemKey) {
    const cachedIdem = await getIdempotentResponse<Record<string, unknown>>(
      `sahil-ai:${authCheck.uid}`,
      idemKey
    );
    if (cachedIdem) {
      recordApiLatency('/api/sahil-ai/ask', Date.now() - span.startedAtMs);
      res.status(cachedIdem.status).json(cachedIdem.body);
      return;
    }
  }

  const aiCircuit = getCircuitBreaker('sahil-ai', {
    failureThreshold: 6,
    cooldownMs: 30_000,
  });
  if (!aiCircuit.canExecute()) {
    recordApiLatency('/api/sahil-ai/ask', Date.now() - span.startedAtMs);
    logStructured('warn', 'circuit_open', {
      traceId: span.traceId,
      route: '/api/sahil-ai/ask',
      service: 'sahil-ai',
    });
    res.status(503).json({
      error: 'Sahil AI is temporarily cooling down after upstream errors. Please retry in 30 seconds.',
    });
    return;
  }

  const startedMs = Date.now();
  const requestId = `sahil_${startedMs}_${Math.random().toString(36).slice(2, 7)}`;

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

  const rawQ = (
    body.question && typeof body.question === 'object' ? body.question : {}
  ) as Record<string, unknown>;
  const rawSubject = cleanInputStr(rawQ.subject, 24).toLowerCase();
  const subjectScope = VALID_SUBJECT_SCOPES.has(rawSubject) ? rawSubject : 'all';
  const studentMessage = cleanInputStr(body.studentMessage, 800);

  const xkiroApiKey = (process.env.XKIRO_API_KEY || '').trim();
  const freeaiApiKey = (process.env.FREEAI_API_KEY || '').trim();
  const geminiApiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!xkiroApiKey && !freeaiApiKey && !geminiApiKey) {
    res.status(503).json({
      error:
        'No AI API key is configured on the backend server. Add XKIRO_API_KEY, FREEAI_API_KEY, or GEMINI_API_KEY in your server environment variables.',
    });
    return;
  }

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

  const rawHistory = Array.isArray(body.history) ? body.history : [];
  const sanitizedHistory: { role: 'user' | 'model'; text: string }[] = [];
  for (const turn of rawHistory.slice(-4)) {
    if (!turn || typeof turn !== 'object') continue;
    const t = turn as Record<string, unknown>;
    const role = t.role === 'model' ? 'model' : t.role === 'user' ? 'user' : null;
    const text = cleanInputStr(t.text, 900);
    if (role && text) sanitizedHistory.push({ role, text });
  }

  const optionLetters = ['A', 'B', 'C', 'D'];
  const formattedOptions = qOptions
    .map((opt, idx) =>
      qSection === 'liners' ? `- ${opt}` : `(${optionLetters[idx] ?? idx + 1}) ${opt}`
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
  if (formattedOptions) contextLines.push(`Options:\n${formattedOptions}`);
  contextLines.push(`Verified Correct Answer: ${correctOptionLabel}`);
  contextLines.push(`Student's Selected Answer: ${selectedOptionLabel}`);
  if (qNcertRef) contextLines.push(`NCERT Reference: ${qNcertRef}`);
  if (qExplanation) contextLines.push(`Built-in NCERT Explanation: ${qExplanation}`);
  const questionContextBlock = contextLines.join('\n');

  const contents =
    sanitizedHistory.length === 0
      ? [
          {
            role: 'user' as const,
            parts: [{ text: `${questionContextBlock}\n\nStudent Doubt: ${studentMessage}` }],
          },
        ]
      : [
          {
            role: 'user' as const,
            parts: [
              {
                text: `${questionContextBlock}\n\nPlease use this exact NCERT question context for our conversation below.`,
              },
            ],
          },
          {
            role: 'model' as const,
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
            role: 'user' as const,
            parts: [{ text: studentMessage }],
          },
        ];

  const openAiMessages: { role: 'system' | 'user' | 'assistant'; content: string }[] =
    sanitizedHistory.length === 0
      ? [
          { role: 'system', content: SAHIL_AI_SYSTEM_INSTRUCTION },
          { role: 'user', content: `${questionContextBlock}\n\nStudent Doubt: ${studentMessage}` },
        ]
      : [
          { role: 'system', content: SAHIL_AI_SYSTEM_INSTRUCTION },
          {
            role: 'user',
            content: `${questionContextBlock}\n\nPlease use this exact NCERT question context for our conversation below.`,
          },
          {
            role: 'assistant',
            content:
              'Got it! I am Sahil AI. Ask me anything about this NCERT question and I will explain it clearly.',
          },
          ...sanitizedHistory.map((h) => ({
            role: h.role === 'model' ? ('assistant' as const) : ('user' as const),
            content: h.text,
          })),
          { role: 'user', content: studentMessage },
        ];

  type CandidateSpec =
    | {
        provider: 'xkiro' | 'freeai';
        url: string;
        apiKey: string;
        model: string;
        timeoutMs: number;
      }
    | {
        provider: 'gemini';
        model: string;
        thinkingLevel?: ThinkingLevel;
        timeoutMs: number;
      };

  const candidates: CandidateSpec[] = [
    ...(xkiroApiKey
      ? ([
          {
            provider: 'xkiro',
            url: 'https://api.xkiro.com/v1/chat/completions',
            apiKey: xkiroApiKey,
            model: 'stealth/crux-alpha:free',
            timeoutMs: 15000,
          },
          {
            provider: 'xkiro',
            url: 'https://api.xkiro.com/v1/chat/completions',
            apiKey: xkiroApiKey,
            model: 'reflection/beam-contributor:free',
            timeoutMs: 18000,
          },
        ] as CandidateSpec[])
      : []),
    ...(freeaiApiKey
      ? ([
          {
            provider: 'freeai',
            url: 'https://www.freeai.com/api/v1/chat/completions',
            apiKey: freeaiApiKey,
            model: 'cheaperinference/beam-contributor',
            timeoutMs: 16000,
          },
          {
            provider: 'freeai',
            url: 'https://www.freeai.com/api/v1/chat/completions',
            apiKey: freeaiApiKey,
            model: 'cheaperinference/nemotron-3.5-lightning-free',
            timeoutMs: 16000,
          },
        ] as CandidateSpec[])
      : []),
    ...(geminiApiKey
      ? ([
          {
            provider: 'gemini',
            model: 'gemini-3.5-flash-lite',
            thinkingLevel: ThinkingLevel.MINIMAL,
            timeoutMs: 14000,
          },
          {
            provider: 'gemini',
            model: 'gemini-4-hydrogen',
            thinkingLevel: ThinkingLevel.LOW,
            timeoutMs: 25000,
          },
        ] as CandidateSpec[])
      : []),
  ];

  let geminiClient: GoogleGenAI | null = null;
  let lastErr: unknown = null;
  for (let i = 0; i < candidates.length; i++) {
    const c = candidates[i];
    const controller = new AbortController();
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, c.timeoutMs);

    try {
      let answer = '';
      let promptTokens = 0;
      let outputTokens = 0;
      let totalTokens = 0;

      if (c.provider === 'gemini') {
        if (!geminiClient) {
          geminiClient = new GoogleGenAI({
            apiKey: geminiApiKey,
            httpOptions: {
              headers: {
                'User-Agent': 'aistudio-build',
              },
            },
          });
        }
        const response = await geminiClient.models.generateContent({
          model: c.model,
          contents,
          config: {
            systemInstruction: SAHIL_AI_SYSTEM_INSTRUCTION,
            abortSignal: controller.signal,
            ...(c.thinkingLevel
              ? { thinkingConfig: { thinkingLevel: c.thinkingLevel } }
              : {}),
          },
        });
        answer = (response.text ?? '').trim();
        const meta = response.usageMetadata;
        promptTokens = Number(meta?.promptTokenCount ?? 0) || 0;
        outputTokens = Number(meta?.candidatesTokenCount ?? 0) || 0;
        totalTokens = Number(meta?.totalTokenCount ?? 0) || promptTokens + outputTokens;
      } else {
        const resUpstream = await fetch(c.url, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${c.apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: c.model,
            temperature: 0.3,
            messages: openAiMessages,
          }),
          signal: controller.signal,
        });
        if (!resUpstream.ok) {
          const errText = await resUpstream.text().catch(() => '');
          throw new Error(
            `Sahil AI (${c.provider}:${c.model}) HTTP ${resUpstream.status}: ${errText.slice(0, 140)}`
          );
        }
        const data = (await resUpstream.json()) as {
          choices?: { message?: { content?: string } }[];
          usage?: { prompt_tokens?: number; completion_tokens?: number; total_tokens?: number };
        };
        answer = (data?.choices?.[0]?.message?.content ?? '').trim();
        promptTokens = Number(data?.usage?.prompt_tokens ?? 0) || 0;
        outputTokens = Number(data?.usage?.completion_tokens ?? 0) || 0;
        totalTokens = Number(data?.usage?.total_tokens ?? 0) || promptTokens + outputTokens;
      }

      if (!answer) throw new Error(`Empty response received from Sahil AI (${c.provider}:${c.model}).`);
      aiCircuit.recordSuccess();
      const latencyMs = Date.now() - startedMs;
      recordApiLatency('/api/sahil-ai/ask', latencyMs);
      const modelLabel = c.provider === 'gemini' ? c.model : `${c.provider}:${c.model}`;
      const responsePayload = {
        answer,
        traceId: span.traceId,
        usage: {
          requestId,
          model: modelLabel,
          subjectScope,
          promptTokens,
          outputTokens,
          totalTokens,
          latencyMs,
          pacificDateKey: getPacificDateKey(),
          status: 'success',
          httpStatus: 200,
        },
      };
      if (sanitizedHistory.length === 0) {
        const qHash = crypto
          .createHash('sha256')
          .update(`${subjectScope}:${qPrompt}:${studentMessage}`)
          .digest('hex')
          .slice(0, 24);
        void cacheSet(`sahil-ai:v1:${qHash}`, { answer }, 1800);
      }
      if (idemKey) {
        void saveIdempotentResponse(`sahil-ai:${authCheck.uid}`, idemKey, 200, responsePayload, 300);
      }
      logStructured('info', 'sahil_ai_success', {
        traceId: span.traceId,
        provider: c.provider,
        model: c.model,
        latencyMs,
        totalTokens,
      });
      res.status(200).json(responsePayload);
      return;
    } catch (err) {
      lastErr = timedOut
        ? new Error(`Sahil AI (${c.provider}:${c.model}) timed out after ${Math.round(c.timeoutMs / 1000)}s`)
        : err;
      if (i < candidates.length - 1) {
        logStructured('warn', 'sahil_ai_fallback', {
          traceId: span.traceId,
          failedProvider: c.provider,
          failedModel: c.model,
          nextProvider: candidates[i + 1].provider,
          nextModel: candidates[i + 1].model,
          error: lastErr instanceof Error ? lastErr.message : String(lastErr),
        });
      }
    } finally {
      clearTimeout(timer);
    }
  }

  aiCircuit.recordFailure();
  const errMsg = lastErr instanceof Error ? lastErr.message : 'Sahil AI request failed.';
  const isRateLimit = /429|quota|rate.?limit|resource_exhausted/i.test(errMsg);
  const isTimeout = /timed out|timeout|deadline exceeded|etimedout/i.test(errMsg);
  const errStatus = isRateLimit ? 429 : isTimeout ? 504 : 502;
  const totalLatencyMs = Date.now() - startedMs;
  recordApiLatency('/api/sahil-ai/ask', totalLatencyMs);
  logStructured('error', 'sahil_ai_failed', {
    traceId: span.traceId,
    status: errStatus,
    latencyMs: totalLatencyMs,
    error: errMsg,
  });
  res.status(errStatus).json({
    traceId: span.traceId,
    error: isRateLimit
      ? 'Sahil AI is temporarily busy (rate limit reached). Please wait a few seconds and retry.'
      : isTimeout
        ? 'Sahil AI took too long to respond. Please tap Retry to try again.'
        : 'Sahil AI could not generate a response right now. Please tap Retry.',
  });
}
