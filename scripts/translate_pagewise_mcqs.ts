import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const EN_FILE = path.join(ROOT, 'public', 'data', 'pagewise-bio.json');
const HI_FILE = path.join(ROOT, 'public', 'data', 'hi', 'pagewise-bio.json');
const Q_DIR = path.join(ROOT, 'public', 'data', 'hi', 'questions');

const API_KEY = process.env.XKIRO_API_KEY;
if (!API_KEY) {
  console.error('Missing XKIRO_API_KEY in environment');
  process.exit(1);
}

const API_URL = 'https://api.xkiro.com/v1/chat/completions';
const MODELS = [
  'sensenova/sensenova-6.8-flash-lite',
  'stealth/crux-alpha:free',
  'cohere/command-a',
  'qwen/qwen3.7-flash:free',
  'qwen/qwen3.8-omni-flash:free',
];

const SYSTEM_PROMPT = `You are an expert NEET Biology translator for NCERT Hindi medium students.
Translate the given JSON array of MCQs into natural, accurate NCERT-standard Hindi (Devanagari script).
CRITICAL RULES:
1. Return ONLY a valid JSON array of objects with the exact same "id" and same keys ("question", "options", "explanation") as input. No markdown fences, no commentary.
2. Preserve all LaTeX math ($...$, $$...$$, \\(...\\)), chemical formulas (CO2, ATP, NADPH, H2O, etc.), scientific binomial names if standard, numbers, units, and scientific symbols.
3. Return the exact same number of options (4) in the exact same order.
4. Keep "Statement I", "Statement II", "Assertion (A)", "Reason (R)", "List I", "List II" clear in Hindi (e.g. "कथन I", "कथन II", "अभिकथन (A)", "कारण (R)").`;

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

async function callXkiro(items: any[], attempt = 0): Promise<any[]> {
  const model = MODELS[attempt % MODELS.length];
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 60_000);
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: JSON.stringify(items) },
        ],
        temperature: 0.1,
      }),
      signal: controller.signal,
    });
    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      if (res.status === 429) {
        const m = txt.match(/Retry after\s+(\d+)s/i);
        const waitSec = m ? Math.min(20, Number(m[1]) + 1) : 5;
        if (attempt < 5) {
          await new Promise((r) => setTimeout(r, waitSec * 1000));
          return callXkiro(items, attempt + 1);
        }
      }
      throw new Error(`HTTP ${res.status}: ${txt.slice(0, 200)}`);
    }
    const data = (await res.json()) as any;
    const content = data?.choices?.[0]?.message?.content;
    if (!content) throw new Error('Empty completion content');
    const parsed = extractJsonArray(content);
    if (!Array.isArray(parsed)) throw new Error('Parsed result is not an array');
    return parsed;
  } catch (err: any) {
    if (attempt < 4) {
      await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
      return callXkiro(items, attempt + 1);
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const enChapters = JSON.parse(fs.readFileSync(EN_FILE, 'utf8'));
  const existing: Record<string, any> = fs.existsSync(HI_FILE)
    ? JSON.parse(fs.readFileSync(HI_FILE, 'utf8'))
    : {};

  // Load existing question bank translations (read-only) to reuse matches
  const qBankTr = new Map<string, any>();
  if (fs.existsSync(Q_DIR)) {
    for (const file of fs.readdirSync(Q_DIR)) {
      if (!file.endsWith('.json')) continue;
      const data = JSON.parse(fs.readFileSync(path.join(Q_DIR, file), 'utf8'));
      for (const [qid, fields] of Object.entries(data)) {
        if (fields && typeof fields === 'object') qBankTr.set(qid, fields);
      }
    }
  }

  let reused = 0;
  const pending: any[] = [];
  let totalMcqs = 0;

  for (const ch of enChapters) {
    for (const p of ch.pages || []) {
      const pid = `${ch.id}::p${p.pageNumber}`;
      for (let mi = 0; mi < (p.mcqs || []).length; mi++) {
        totalMcqs++;
        const m = p.mcqs[mi];
        const key = `mcq:${pid}::${m.id || mi}`;
        if (existing[key]?.question && Array.isArray(existing[key]?.options)) continue;

        const bankHit = m.id ? qBankTr.get(m.id) : null;
        if (
          bankHit &&
          typeof bankHit.prompt === 'string' &&
          Array.isArray(bankHit.options) &&
          bankHit.options.length === (m.options || []).length
        ) {
          existing[key] = {
            question: bankHit.prompt,
            options: bankHit.options,
            explanation: bankHit.explanation || m.explanation || '',
          };
          reused++;
        } else {
          pending.push({
            id: key,
            question: m.question || '',
            options: m.options || [],
            explanation: m.explanation || '',
          });
        }
      }
    }
  }

  console.log(`Total MCQs: ${totalMcqs}, Reused from bank: ${reused}, Pending API translation: ${pending.length}`);
  fs.writeFileSync(HI_FILE, JSON.stringify(existing));

  if (pending.length === 0) {
    console.log('Nothing pending!');
    return;
  }

  const batchSize = 10;
  const concurrency = 10;
  const batches: any[][] = [];
  for (let i = 0; i < pending.length; i += batchSize) {
    batches.push(pending.slice(i, i + batchSize));
  }

  let nextIdx = 0;
  let completed = 0;
  let translatedCount = 0;

  async function worker(wi: number) {
    while (true) {
      const idx = nextIdx++;
      if (idx >= batches.length) break;
      const batch = batches[idx];
      try {
        const res = await callXkiro(batch, wi);
        const byId = new Map<string, any>();
        for (const item of res) {
          if (item && typeof item.id === 'string') byId.set(item.id, item);
        }
        for (const orig of batch) {
          const t = byId.get(orig.id);
          if (
            t &&
            typeof t.question === 'string' &&
            Array.isArray(t.options) &&
            t.options.length === orig.options.length
          ) {
            existing[orig.id] = {
              question: t.question,
              options: t.options,
              explanation: typeof t.explanation === 'string' ? t.explanation : orig.explanation,
            };
            translatedCount++;
          }
        }
      } catch (err: any) {
        console.warn(`Batch ${idx} failed: ${err?.message || err}`);
      }
      completed++;
      if (completed % 10 === 0 || completed === batches.length) {
        fs.writeFileSync(HI_FILE, JSON.stringify(existing));
        console.log(`Progress: ${completed}/${batches.length} batches (translated +${translatedCount})`);
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, batches.length) }, (_, i) => worker(i)));
  fs.writeFileSync(HI_FILE, JSON.stringify(existing));

  // Retry any missed items in batches of 5
  const stillMissing = pending.filter((item) => !existing[item.id]?.question);
  if (stillMissing.length > 0) {
    console.log(`Retrying ${stillMissing.length} missing MCQs in batches of 5...`);
    const retryBatches: any[][] = [];
    for (let i = 0; i < stillMissing.length; i += 5) {
      retryBatches.push(stillMissing.slice(i, i + 5));
    }
    let rIdx = 0;
    await Promise.all(
      Array.from({ length: Math.min(6, retryBatches.length) }, async (_, wi) => {
        while (true) {
          const idx = rIdx++;
          if (idx >= retryBatches.length) break;
          const sub = retryBatches[idx];
          try {
            const res = await callXkiro(sub, wi);
            const byId = new Map<string, any>();
            for (const item of res) {
              if (item && typeof item.id === 'string') byId.set(item.id, item);
            }
            for (const orig of sub) {
              const t = byId.get(orig.id);
              if (
                t &&
                typeof t.question === 'string' &&
                Array.isArray(t.options) &&
                t.options.length === orig.options.length
              ) {
                existing[orig.id] = {
                  question: t.question,
                  options: t.options,
                  explanation: typeof t.explanation === 'string' ? t.explanation : orig.explanation,
                };
              }
            }
          } catch {
            // skip
          }
        }
      })
    );
    fs.writeFileSync(HI_FILE, JSON.stringify(existing));
  }

  const finalMcqs = Object.keys(existing).filter((k) => k.startsWith('mcq:')).length;
  console.log(`Done! Total MCQs in ${HI_FILE}: ${finalMcqs}/${totalMcqs}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
