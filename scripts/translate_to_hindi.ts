import fs from 'node:fs';
import path from 'node:path';
import { createJiti } from 'jiti';

const ROOT = process.cwd();
const jiti = createJiti(path.join(ROOT, 'index.ts'));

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
  'sensenova/sensenova-6.8-flash-lite',
  'qwen/qwen3.7-flash:free',
  'sensenova/sensenova-6.8-flash-lite',
  'stealth/crux-alpha:free',
  'cohere/command-a',
  'sensenova/sensenova-6.8-flash-lite',
  'qwen/qwen3.8-omni-flash:free',
];

const OUT_DIR = path.join(ROOT, 'public', 'data', 'hi');
const Q_DIR = path.join(OUT_DIR, 'questions');
fs.mkdirSync(Q_DIR, { recursive: true });

const SYSTEM_PROMPT = `You are an expert NEET (Biology, Chemistry, Physics) translator for NCERT Hindi medium students.
Translate the given JSON array of items into natural, accurate NCERT-standard Hindi (Devanagari script).
CRITICAL RULES:
1. Return ONLY a valid JSON array of objects with the exact same "id" and same keys as input. No markdown fences, no commentary.
2. Preserve all LaTeX math ($...$, $$...$$, \\(...\\)), chemical formulas (H2SO4, CH3COOH, CO2, Fe3O4, etc.), IUPAC names if standard, numbers, units, and scientific symbols.
3. For options arrays, return the exact same number of options in the exact same order.
4. Keep "Statement I", "Statement II", "Assertion (A)", "Reason (R)", "(a)", "(b)", "(c)", "(d)", "List I", "List II" clear and readable in Hindi (e.g. "कथन I", "कथन II", "अभिकथन (A)", "कारण (R)").
5. If a text is already a pure placeholder like "[Diagram Question]" or image-only without meaningful English prose, keep it concise or translate the label cleanly.`;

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
    if (attempt < 3) {
      const delay = 1500 * (attempt + 1);
      await new Promise((r) => setTimeout(r, delay));
      return callXkiro(items, attempt + 1);
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

async function translateInBatches<T extends { id: string }>(
  label: string,
  items: T[],
  outFile: string,
  batchSize = 15,
  concurrency = 10,
  validateItem?: (orig: T, trans: any) => boolean
) {
  let existing: Record<string, any> = {};
  if (fs.existsSync(outFile)) {
    try {
      existing = JSON.parse(fs.readFileSync(outFile, 'utf8'));
    } catch {
      existing = {};
    }
  }

  const pending = items.filter((item) => !existing[item.id]);
  console.log(`[${label}] Total: ${items.length}, Already done: ${items.length - pending.length}, Pending: ${pending.length}`);
  if (pending.length === 0) return existing;

  const batches: T[][] = [];
  for (let i = 0; i < pending.length; i += batchSize) {
    batches.push(pending.slice(i, i + batchSize));
  }

  let completedBatches = 0;
  let failedItems = 0;
  let nextIdx = 0;

  const save = () => {
    fs.writeFileSync(outFile, JSON.stringify(existing));
  };

  async function worker(workerIdx: number) {
    while (true) {
      const idx = nextIdx++;
      if (idx >= batches.length) break;
      const batch = batches[idx];
      try {
        const translated = await callXkiro(batch, workerIdx);
        const byId = new Map<string, any>();
        for (const t of translated) {
          if (t && typeof t.id === 'string') byId.set(t.id, t);
        }
        for (const orig of batch) {
          const t = byId.get(orig.id);
          if (t && (!validateItem || validateItem(orig, t))) {
            const { id: _id, ...rest } = t;
            existing[orig.id] = rest;
          } else {
            failedItems++;
          }
        }
      } catch (err: any) {
        console.warn(`[${label}] Batch ${idx} failed: ${err?.message || err}`);
        failedItems += batch.length;
      }
      completedBatches++;
      if (completedBatches % 2 === 0 || completedBatches === batches.length) {
        save();
        console.log(`[${label}] Progress: ${completedBatches}/${batches.length} batches (saved ${Object.keys(existing).length}/${items.length}, failed: ${failedItems})`);
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, batches.length) }, (_, wi) => worker(wi)));
  save();

  // Retry any missed/failed items in smaller batches of 5 in parallel
  const stillMissing = items.filter((item) => !existing[item.id]);
  if (stillMissing.length > 0 && stillMissing.length < items.length) {
    console.log(`[${label}] Retrying ${stillMissing.length} missing items in batches of 5...`);
    const retryBatches: T[][] = [];
    for (let i = 0; i < stillMissing.length; i += 5) {
      retryBatches.push(stillMissing.slice(i, i + 5));
    }
    let retryIdx = 0;
    await Promise.all(
      Array.from({ length: Math.min(6, retryBatches.length) }, async (_, wi) => {
        while (true) {
          const idx = retryIdx++;
          if (idx >= retryBatches.length) break;
          const sub = retryBatches[idx];
          try {
            const translated = await callXkiro(sub, wi);
            const byId = new Map<string, any>();
            for (const t of translated) {
              if (t && typeof t.id === 'string') byId.set(t.id, t);
            }
            for (const orig of sub) {
              const t = byId.get(orig.id);
              if (t && (!validateItem || validateItem(orig, t))) {
                const { id: _id, ...rest } = t;
                existing[orig.id] = rest;
              }
            }
          } catch {
            // skip
          }
        }
      })
    );
    save();
  }

  console.log(`[${label}] Finished: ${Object.keys(existing).length}/${items.length} translated.`);
  return existing;
}

async function main() {
  const mode = process.argv[2] || 'all';

  if (mode === 'all' || mode === 'crux') {
    const { getCruxCategories } = jiti('./src/utils/cruxBuilder.ts');
    const cats = getCruxCategories();
    const cruxItems: any[] = [];
    for (const c of cats) {
      for (const n of c.notes) {
        const item: any = {
          id: `note:${n.id}`,
          title: n.title,
          detail: n.detail,
        };
        if (n.subtitle) item.subtitle = n.subtitle;
        if (n.extra) item.extra = n.extra;
        cruxItems.push(item);
      }
      for (const q of c.quizzes) {
        cruxItems.push({
          id: `quiz:${q.id}`,
          question: q.question,
          options: q.options,
          explanation: q.explanation,
        });
      }
    }
    await translateInBatches('Crux', cruxItems, path.join(OUT_DIR, 'crux.json'), 5, 6, (orig, t) => {
      if (orig.options && (!Array.isArray(t.options) || t.options.length !== orig.options.length)) return false;
      return true;
    });
  }

  if (mode === 'all' || mode === 'revision') {
    const { CURATED_NCERT_FLASHCARDS } = jiti('./src/data/flashcards.ts');
    const revItems: any[] = [];
    for (const fc of CURATED_NCERT_FLASHCARDS) {
      const item: any = {
        id: `fc:${fc.id}`,
        frontPrompt: fc.frontPrompt,
        backAnswer: fc.backAnswer,
      };
      if (fc.memoryTip) item.memoryTip = fc.memoryTip;
      revItems.push(item);
    }
    await translateInBatches('Revision', revItems, path.join(OUT_DIR, 'revision.json'), 5, 6);
  }

  if (mode === 'all' || mode === 'pagewise') {
    const pwRaw = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/data/pagewise-bio.json'), 'utf8'));
    const pwChapters = pwRaw.chapters || Object.values(pwRaw);
    const pwItems: any[] = [];
    for (const ch of pwChapters) {
      for (const p of ch.pages || []) {
        const pid = `${ch.id}::p${p.pageNumber}`;
        const textBlocks = (p.blocks || []).filter(
          (b: any) => b && typeof b.text === 'string' && b.type !== 'figure-badge' && b.type !== 'table-badge'
        );
        if (textBlocks.length > 0) {
          pwItems.push({
            id: `page:${pid}`,
            blocks: textBlocks.map((b: any) => b.text),
          });
        }
        for (let mi = 0; mi < (p.mcqs || []).length; mi++) {
          const m = p.mcqs[mi];
          pwItems.push({
            id: `mcq:${pid}::${m.id || mi}`,
            question: m.question || m.prompt || '',
            options: m.options || [],
            explanation: m.explanation || '',
          });
        }
      }
    }
    await translateInBatches('PageWise', pwItems, path.join(OUT_DIR, 'pagewise-bio.json'), 5, 6, (orig, t) => {
      if (orig.options && (!Array.isArray(t.options) || t.options.length !== orig.options.length)) return false;
      if (orig.blocks && (!Array.isArray(t.blocks) || t.blocks.length !== orig.blocks.length)) return false;
      return true;
    });
  }

  if (mode === 'all' || mode === 'questions' || mode.startsWith('q:')) {
    const { ALL_QUESTIONS, CHAPTER_BY_ID } = jiti('./src/data/index.ts');
    const groups: Record<string, any[]> = {
      botany: [],
      zoology: [],
      chemistry: [],
      physics: [],
      pyq: [],
    };
    for (const q of ALL_QUESTIONS) {
      const ch = CHAPTER_BY_ID[q.chapterId];
      const subj = q.section === 'pyq' ? 'pyq' : ch?.subject || 'botany';
      const target = groups[subj] ? subj : 'pyq';
      const item: any = {
        id: q.id,
        prompt: q.prompt,
        options: q.options,
      };
      if (q.assertion) item.assertion = q.assertion;
      if (q.reason) item.reason = q.reason;
      if (q.explanation) item.explanation = q.explanation;
      groups[target].push(item);
    }

    const targetGroups = mode.startsWith('q:') ? [mode.slice(2)] : ['botany', 'zoology', 'chemistry', 'physics', 'pyq'];
    for (const g of targetGroups) {
      if (!groups[g]) continue;
      await translateInBatches(
        `Questions-${g}`,
        groups[g],
        path.join(Q_DIR, `${g}.json`),
        8,
        10,
        (orig, t) => Array.isArray(t.options) && t.options.length === orig.options.length && typeof t.prompt === 'string'
      );
    }
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
