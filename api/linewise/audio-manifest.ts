import fs from 'node:fs';
import path from 'node:path';

interface VercelLikeRequest {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
}

interface VercelLikeResponse {
  setHeader(name: string, value: string): void;
  status(code: number): VercelLikeResponse;
  json(body: unknown): void;
  end(): void;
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

export default function handler(req: VercelLikeRequest, res: VercelLikeResponse): void {
  const originHeader = Array.isArray(req.headers?.origin)
    ? req.headers?.origin[0]
    : req.headers?.origin;
  if (isTrustedApiOrigin(originHeader, req.headers) && originHeader) {
    res.setHeader('Access-Control-Allow-Origin', originHeader);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
  } else if (!originHeader) {
    res.setHeader('Access-Control-Allow-Origin', '*');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
  res.setHeader('Vary', 'Origin');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  let items: Record<string, unknown> = {};
  let updatedAtIso = new Date().toISOString();

  const candidatePaths = [
    path.resolve(process.cwd(), 'public', 'assets', 'linewise-audio', 'manifest.json'),
    path.resolve(process.cwd(), 'dist', 'assets', 'linewise-audio', 'manifest.json'),
  ];

  for (const manifestPath of candidatePaths) {
    try {
      if (!fs.existsSync(manifestPath)) continue;
      const raw = fs.readFileSync(manifestPath, 'utf8');
      const parsed = JSON.parse(raw) as { items?: Record<string, unknown>; updatedAtIso?: string };
      if (parsed?.items && typeof parsed.items === 'object') {
        items = parsed.items;
        if (parsed.updatedAtIso) updatedAtIso = parsed.updatedAtIso;
        break;
      }
    } catch {
      // ignore missing manifest on serverless cold start
    }
  }

  res.status(200).json({
    version: 1,
    updatedAtIso,
    items,
    sarvamConfigured: Boolean((process.env.SARVAM_API_KEY || '').trim()),
  });
}
