import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const FIREBASE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

let cachedProjectId: string | null = null;
let cachedCerts: Record<string, string> | null = null;
let cachedCertsExpiresAt = 0;
let lastCertsRefreshAt = 0;

function getFirebaseProjectId(): string {
  if (cachedProjectId !== null) return cachedProjectId;
  const envId = (process.env.FIREBASE_PROJECT_ID || '').trim();
  if (envId) {
    cachedProjectId = envId;
    return envId;
  }
  const currentDir = path.dirname(fileURLToPath(import.meta.url));
  const candidates = [
    path.resolve(process.cwd(), 'firebase-applet-config.json'),
    path.resolve(currentDir, '../../firebase-applet-config.json'),
  ];
  for (const filePath of candidates) {
    try {
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, 'utf8');
        const parsed = JSON.parse(raw) as { projectId?: string };
        if (typeof parsed.projectId === 'string' && parsed.projectId.trim()) {
          cachedProjectId = parsed.projectId.trim();
          return cachedProjectId;
        }
      }
    } catch {
      // try next candidate
    }
  }
  cachedProjectId = '';
  return '';
}

async function getFirebasePublicCerts(forceRefresh = false): Promise<Record<string, string>> {
  const now = Date.now();
  if (!forceRefresh && cachedCerts && now < cachedCertsExpiresAt) {
    return cachedCerts;
  }
  if (forceRefresh && cachedCerts && now - lastCertsRefreshAt < 15_000) {
    return cachedCerts;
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
    cachedCerts = certs;
    cachedCertsExpiresAt = now + maxAgeSec * 1000;
    lastCertsRefreshAt = now;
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

export type VerifiedFirebaseUserResult =
  | { ok: true; uid: string; email: string; emailVerified: boolean }
  | { ok: false; status: number; error: string };

export async function verifyFirebaseUserToken(
  authHeader: string | string[] | undefined
): Promise<VerifiedFirebaseUserResult> {
  const projectId = getFirebaseProjectId();
  if (!projectId) {
    return { ok: false, status: 503, error: 'Firebase project configuration is unavailable.' };
  }

  const headerValue = Array.isArray(authHeader) ? authHeader[0] : authHeader;
  if (!headerValue || !headerValue.startsWith('Bearer ')) {
    return { ok: false, status: 401, error: 'Please sign in to use AI and audio features.' };
  }

  const token = headerValue.slice('Bearer '.length).trim();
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
    return { ok: false, status: 401, error: 'Unsupported or malformed authentication token.' };
  }

  try {
    let certs = await getFirebasePublicCerts();
    let cert = certs[header.kid];
    if (!cert) {
      certs = await getFirebasePublicCerts(true);
      cert = certs[header.kid];
    }
    if (!cert) {
      return { ok: false, status: 401, error: 'Authentication signing key not recognized.' };
    }

    const verifier = crypto.createVerify('RSA-SHA256');
    verifier.update(`${headerB64}.${payloadB64}`);
    verifier.end();
    const sigNorm = signatureB64.replace(/-/g, '+').replace(/_/g, '/');
    const sigPad = sigNorm + '='.repeat((4 - (sigNorm.length % 4)) % 4);
    const sigBuf = Buffer.from(sigPad, 'base64');
    const validSig = verifier.verify(cert, sigBuf);
    if (!validSig) {
      return { ok: false, status: 401, error: 'Invalid authentication token signature.' };
    }

    const nowSec = Math.floor(Date.now() / 1000);
    const expectedIss = `https://securetoken.google.com/${projectId}`;
    if (
      payload.aud !== projectId ||
      payload.iss !== expectedIss ||
      !payload.sub ||
      typeof payload.exp !== 'number' ||
      payload.exp <= nowSec ||
      typeof payload.iat !== 'number' ||
      payload.iat > nowSec + 300
    ) {
      return { ok: false, status: 401, error: 'Your session expired. Please sign in again.' };
    }

    return {
      ok: true,
      uid: payload.sub,
      email: String(payload.email || '').trim().toLowerCase(),
      emailVerified: payload.email_verified === true,
    };
  } catch {
    return { ok: false, status: 503, error: 'Could not verify authentication right now.' };
  }
}

interface RateLimitEntry {
  timestamps: number[];
}

const rateLimitStore = new Map<string, RateLimitEntry>();
let lastRateLimitPruneAt = 0;

export function checkUserRateLimit(
  bucket: string,
  userKey: string,
  maxRequests: number,
  windowMs: number
): { allowed: true; remaining: number } | { allowed: false; retryAfterSec: number } {
  const now = Date.now();
  if (now - lastRateLimitPruneAt > 60_000) {
    lastRateLimitPruneAt = now;
    for (const [k, entry] of rateLimitStore.entries()) {
      const fresh = entry.timestamps.filter((ts) => now - ts < 3_600_000);
      if (fresh.length === 0) {
        rateLimitStore.delete(k);
      } else {
        entry.timestamps = fresh;
      }
    }
  }

  const compositeKey = `${bucket}:${userKey}`;
  const entry = rateLimitStore.get(compositeKey) || { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((ts) => now - ts < windowMs);

  if (entry.timestamps.length >= maxRequests) {
    const oldest = entry.timestamps[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    rateLimitStore.set(compositeKey, entry);
    return { allowed: false, retryAfterSec };
  }

  entry.timestamps.push(now);
  rateLimitStore.set(compositeKey, entry);
  return { allowed: true, remaining: Math.max(0, maxRequests - entry.timestamps.length) };
}
