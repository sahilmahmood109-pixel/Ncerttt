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

export default function handler(req: VercelLikeRequest, res: VercelLikeResponse): void {
  const originHeader = Array.isArray(req.headers?.origin)
    ? req.headers?.origin[0]
    : req.headers?.origin;
  if (originHeader && originHeader !== 'null') {
    res.setHeader('Access-Control-Allow-Origin', originHeader);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
  } else {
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
