import { GoogleGenAI } from '@google/genai';
import {
  checkUserRateLimit,
  verifyFirebaseUserToken,
} from './_lib/authAndRateLimit.ts';

interface VercelLikeRequest {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
  body?: any;
}

interface VercelLikeResponse {
  setHeader(name: string, value: string): void;
  status(code: number): VercelLikeResponse;
  json(body: unknown): void;
  end(): void;
}

const SYSTEM_PROMPT = `You are an expert NEET (Biology, Chemistry, Physics) translator for NCERT Hindi medium students.
Translate the given JSON array of items into natural, accurate NCERT-standard Hindi (Devanagari script).
CRITICAL RULES:
1. Return ONLY a valid JSON array of objects with the exact same "id" and same keys as input. No markdown fences, no commentary.
2. Preserve all LaTeX math ($...$, $$...$$, \\(...\\)), chemical formulas (H2SO4, CH3COOH, CO2, etc.), numbers, units, and scientific symbols.
3. For options arrays, return the exact same number of options in the exact same order.
4. Keep "Statement I", "Statement II", "Assertion (A)", "Reason (R)", "(a)", "(b)", "(c)", "(d)" clear in Hindi.`;

function extractJsonArray(raw: string): any[] {
  let cleaned = raw.trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '').trim();
  }
  const start = cleaned.indexOf('[');
  const end = cleaned.lastIndexOf(']');
  if (start !== -1 && end !== -1 && end > start) {
    cleaned = cleaned.slice(start, end + 1);
  }
  return JSON.parse(cleaned);
}

export default async function handler(
  req: VercelLikeRequest,
  res: VercelLikeResponse
): Promise<void> {
  const origin = Array.isArray(req.headers?.origin)
    ? req.headers?.origin[0]
    : req.headers?.origin;
  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const authResult = await verifyFirebaseUserToken(req.headers?.authorization);
  if (!authResult.ok) {
    res.status(authResult.status).json({ error: authResult.error });
    return;
  }

  const rl = checkUserRateLimit(authResult.uid, 'translate_hindi', 40, 60_000);
  if (!rl.allowed) {
    res.status(429).json({
      error: `Translation rate limit reached. Please wait ${rl.retryAfterSec}s.`,
    });
    return;
  }

  const items = Array.isArray(req.body?.items) ? req.body.items.slice(0, 12) : [];
  if (items.length === 0) {
    res.status(400).json({ error: 'Missing items array' });
    return;
  }

  const geminiKey = (process.env.GEMINI_API_KEY || '').trim();
  const xkiroKey = (process.env.XKIRO_API_KEY || '').trim();

  try {
    if (geminiKey) {
      const ai = new GoogleGenAI({ apiKey: geminiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `${SYSTEM_PROMPT}\n\nInput:\n${JSON.stringify(items)}`,
      });
      const translated = extractJsonArray(response.text || '[]');
      res.status(200).json({ translated });
      return;
    }

    if (xkiroKey) {
      const apiRes = await fetch('https://api.xkiro.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${xkiroKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'qwen/qwen3.7-flash:free',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: JSON.stringify(items) },
          ],
          temperature: 0.1,
        }),
      });
      if (!apiRes.ok) {
        res.status(502).json({ error: 'Translation provider error' });
        return;
      }
      const data = (await apiRes.json()) as any;
      const content = data?.choices?.[0]?.message?.content || '[]';
      const translated = extractJsonArray(content);
      res.status(200).json({ translated });
      return;
    }

    res.status(503).json({ error: 'Translation API key not configured on server' });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Translation failed' });
  }
}
