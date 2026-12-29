import fs from 'node:fs';
import path from 'node:path';
import { createJiti } from 'jiti';

const ROOT = process.cwd();
const jiti = createJiti(path.join(ROOT, 'index.ts'));

const OUT_EN = path.join(ROOT, 'public', 'data', 'bio-detailed-explanations.json');
const OUT_HI = path.join(ROOT, 'public', 'data', 'hi', 'bio-detailed-explanations.json');

fs.mkdirSync(path.dirname(OUT_HI), { recursive: true });

const XKIRO_KEY = (process.env.XKIRO_API_KEY || '').trim();
const FREEAI_KEY = (process.env.FREEAI_API_KEY || '').trim();
if (!XKIRO_KEY && !FREEAI_KEY) {
  console.error('Missing XKIRO_API_KEY and FREEAI_API_KEY in environment');
  process.exit(1);
}

const PROVIDERS = {
  xkiro: { url: 'https://api.xkiro.com/v1/chat/completions', key: XKIRO_KEY },
  freeai: { url: 'https://www.freeai.com/api/v1/chat/completions', key: FREEAI_KEY },
} as const;

type ProviderName = keyof typeof PROVIDERS;
interface WorkerSpec {
  provider: ProviderName;
  model: string;
}

// Cohere skipped because it sometimes relabels option letters.
// Qwen capped at 2 concurrent workers to respect the 2-req account limit.
const WORKER_SPECS: WorkerSpec[] = [
  ...(XKIRO_KEY
    ? ([
        { provider: 'xkiro', model: 'stealth/crux-alpha:free' },
        { provider: 'xkiro', model: 'stealth/crux-alpha:free' },
        { provider: 'xkiro', model: 'stealth/crux-alpha:free' },
        { provider: 'xkiro', model: 'stealth/crux-alpha:free' },
        { provider: 'xkiro', model: 'stealth/crux-alpha:free' },
        { provider: 'xkiro', model: 'stealth/crux-alpha:free' },
        { provider: 'xkiro', model: 'reflection/beam-contributor:free' },
        { provider: 'xkiro', model: 'reflection/beam-contributor:free' },
        { provider: 'xkiro', model: 'reflection/beam-contributor:free' },
        { provider: 'xkiro', model: 'stealth/iceman:free' },
        { provider: 'xkiro', model: 'qwen/qwen3.7-flash:free' },
        { provider: 'xkiro', model: 'qwen/qwen3.7-flash:free' },
      ] as WorkerSpec[])
    : []),
  ...(FREEAI_KEY
    ? ([
        { provider: 'freeai', model: 'cheaperinference/beam-contributor' },
        { provider: 'freeai', model: 'cheaperinference/beam-contributor' },
        { provider: 'freeai', model: 'cheaperinference/beam-contributor' },
        { provider: 'freeai', model: 'cheaperinference/beam-contributor' },
        { provider: 'freeai', model: 'cheaperinference/beam-contributor' },
        { provider: 'freeai', model: 'cheaperinference/nemotron-3.5-lightning-free' },
        { provider: 'freeai', model: 'cheaperinference/nemotron-3.5-lightning-free' },
        { provider: 'freeai', model: 'cheaperinference/nemotron-3.5-lightning-free' },
        { provider: 'freeai', model: 'cheaperinference/glyph-cluster' },
        { provider: 'freeai', model: 'cheaperinference/glyph-cluster' },
      ] as WorkerSpec[])
    : []),
];

const FALLBACK_SPECS: WorkerSpec[] = [
  ...(XKIRO_KEY
    ? ([
        { provider: 'xkiro', model: 'stealth/crux-alpha:free' },
        { provider: 'xkiro', model: 'reflection/beam-contributor:free' },
        { provider: 'xkiro', model: 'stealth/iceman:free' },
      ] as WorkerSpec[])
    : []),
  ...(FREEAI_KEY
    ? ([
        { provider: 'freeai', model: 'cheaperinference/beam-contributor' },
        { provider: 'freeai', model: 'cheaperinference/nemotron-3.5-lightning-free' },
        { provider: 'freeai', model: 'cheaperinference/glyph-cluster' },
      ] as WorkerSpec[])
    : []),
];

const LETTERS = ['A', 'B', 'C', 'D'] as const;

const SYSTEM_PROMPT = `You are a top NEET Biology educator writing rich, Google AI Overview-style textbook explanations for NCERT Class 11 & 12 Biology MCQs and PYQs.

Input: a JSON array of questions. Each has:
- "id": question ID
- "prompt": question text
- "options": array of 4 option strings (index 0=A, 1=B, 2=C, 3=D)
- "correctLetter": EXACT letter ("A", "B", "C", or "D") that is correct
- "ref": existing short NCERT explanation/answer key (stay 100% factually aligned with it)

Output: Return ONLY a valid JSON object mapping each "id" -> {"en": string, "hi": string}. No markdown fences, no commentary.

STRICT FORMAT for BOTH "en" and "hi" (use \\n for newlines):
1. First line:
   - en: "✅ <correctLetter>: <option text>"
   - hi: "✅ <correctLetter>: <विकल्प टेक्स्ट>"
2. Blank line (\\n\\n), then heading:
   - If the question has labeled statements (a)/(b)/(c)/(d), (I)/(II), Assertion & Reason, or Match-the-following columns:
     - en heading: "Explanation of Statements"
     - hi heading: "कथनों की व्याख्या"
     - Followed by one bullet per statement/pair/A-R:
       - en: "• Statement (a) is incorrect: <2 clear, rich NCERT sentences explaining the exact fact, exceptions, numbers, or terminology trap>"
       - hi: "• कथन (a) गलत है: <2 स्पष्ट, विस्तृत NCERT वाक्य — सटीक तथ्य, अपवाद, संख्या या शब्दावली का अंतर>"
   - If it is a standard 4-option MCQ/PYQ:
     - en heading: "Explanation of Options"
     - hi heading: "विकल्पों की व्याख्या"
     - Followed by 4 bullets covering ALL 4 options in A, B, C, D order:
       - en: "• Option (A) (<short label>) is correct/incorrect: <2 clear, rich NCERT sentences explaining why it is correct OR what it actually refers to / why it is wrong>"
       - hi: "• विकल्प (A) (<संक्षिप्त नाम>) सही/गलत है: <2 स्पष्ट, विस्तृत NCERT वाक्य — यह क्यों सही है या वास्तव में यह किससे संबंधित है / क्यों गलत है>"
3. Quality rules:
   - Write like Google AI Overview: authoritative, crystal clear, NCERT-accurate, rich in exact facts/numbers/exceptions/examples (e.g., "70–75 min⁻¹", "Urochordata and Cephalochordata", "electrocardiograph vs electrocardiogram").
   - NEVER change the correct option letter.
   - Do NOT use markdown bold (**); plain crisp text only so it renders cleanly inside React whitespace-pre-line.
   - Use standard NCERT Hindi (Devanagari) in "hi"; keep scientific names, numbers, and abbreviations intact.
   - Escape all quotes and backslashes properly for strict JSON.parse().`;

interface TaskItem {
  id: string;
  section: string;
  subject: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  correctLetter: string;
  ref: string;
}

function loadMap(filePath: string): Record<string, string> {
  if (!fs.existsSync(filePath)) return {};
  try {
    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveMapAtomic(filePath: string, data: Record<string, string>) {
  const tmp = `${filePath}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data));
  fs.renameSync(tmp, filePath);
}

function extractJsonObject(raw: string): any {
  let cleaned = raw.trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '').trim();
  }
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start !== -1 && end !== -1 && end > start) {
    cleaned = cleaned.slice(start, end + 1);
  }
  return JSON.parse(cleaned);
}

function isValidExplanation(text: unknown, correctLetter: string, isHindi: boolean): text is string {
  if (typeof text !== 'string') return false;
  const trimmed = text.trim();
  if (trimmed.length < 220) return false;
  const okRe = new RegExp(`✅\\s*\\(?${correctLetter}\\)?\\s*:`);
  if (!okRe.test(trimmed)) return false;
  const bulletCount = (trimmed.match(/(?:^|\n)\s*•\s+/g) || []).length;
  if (bulletCount < 2) return false;
  if (isHindi && !/[\u0900-\u097F]/.test(trimmed)) return false;
  return true;
}

async function callBatch(
  batch: TaskItem[],
  spec: WorkerSpec,
  timeoutMs = 75_000
): Promise<Record<string, { en: string; hi: string }>> {
  const providerCfg = PROVIDERS[spec.provider];
  const payload = batch.map((q) => ({
    id: q.id,
    prompt: q.prompt,
    options: q.options,
    correctLetter: q.correctLetter,
    ref: (q.ref || '').slice(0, 320),
  }));

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(providerCfg.url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${providerCfg.key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: spec.model,
        temperature: 0.1,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: JSON.stringify(payload) },
        ],
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      const err: any = new Error(`HTTP ${res.status} (${spec.provider}:${spec.model}): ${txt.slice(0, 140)}`);
      const m = txt.match(/Retry after\s+(\d+)s/i);
      if (m) err.retryAfterSec = Math.min(20, Number(m[1]) + 1);
      throw err;
    }

    const data = (await res.json()) as any;
    const content = data?.choices?.[0]?.message?.content;
    if (!content) throw new Error(`Empty content (${spec.provider}:${spec.model})`);
    const parsed = extractJsonObject(content);
    if (!parsed || typeof parsed !== 'object') throw new Error(`Not object (${spec.provider}:${spec.model})`);
    return parsed;
  } finally {
    clearTimeout(timer);
  }
}

async function processBatchWithRetry(
  batch: TaskItem[],
  primarySpec: WorkerSpec
): Promise<Array<{ id: string; en: string; hi: string }>> {
  const specs = [
    primarySpec,
    ...FALLBACK_SPECS.filter((s) => !(s.provider === primarySpec.provider && s.model === primarySpec.model)),
  ];
  let lastErr: any;
  for (let i = 0; i < specs.length; i++) {
    const spec = specs[i];
    try {
      const parsed = await callBatch(batch, spec, spec.provider === 'freeai' ? 50_000 : 75_000);
      const valid: Array<{ id: string; en: string; hi: string }> = [];
      for (const item of batch) {
        const entry = parsed[item.id];
        if (
          entry &&
          isValidExplanation(entry.en, item.correctLetter, false) &&
          isValidExplanation(entry.hi, item.correctLetter, true)
        ) {
          valid.push({ id: item.id, en: entry.en.trim(), hi: entry.hi.trim() });
        }
      }
      if (valid.length > 0) return valid;
      throw new Error(`0 valid entries from ${spec.provider}:${spec.model}`);
    } catch (err: any) {
      lastErr = err;
      const waitMs = err?.retryAfterSec ? err.retryAfterSec * 1000 : 1200 * (i + 1);
      if (i < specs.length - 1) {
        await new Promise((r) => setTimeout(r, waitMs));
      }
    }
  }
  throw lastErr;
}

async function main() {
  const mode = process.argv[2] || 'all'; // 'mcq' | 'pyq' | 'all'
  const { ALL_QUESTIONS, CHAPTER_BY_ID } = jiti('./src/data/index.ts');

  const enMap = loadMap(OUT_EN);
  const hiMap = loadMap(OUT_HI);

  const allTargets: TaskItem[] = [];
  for (const q of ALL_QUESTIONS) {
    const ch = CHAPTER_BY_ID[q.chapterId];
    const subj = ch?.subject;
    if (subj !== 'botany' && subj !== 'zoology') continue;
    if (q.section !== 'mcq' && q.section !== 'pyq') continue;
    if (!Array.isArray(q.options) || q.options.length !== 4) continue;
    if (mode !== 'all' && q.section !== mode) continue;

    allTargets.push({
      id: q.id,
      section: q.section,
      subject: subj,
      prompt: q.prompt,
      options: q.options,
      correctIndex: q.correctIndex,
      correctLetter: LETTERS[q.correctIndex] || 'A',
      ref: q.explanation || '',
    });
  }

  // Process MCQs first (smaller, faster win), then PYQs
  allTargets.sort((a, b) => {
    if (a.section !== b.section) return a.section === 'mcq' ? -1 : 1;
    return 0;
  });

  const isDone = (t: TaskItem) =>
    isValidExplanation(enMap[t.id], t.correctLetter, false) &&
    isValidExplanation(hiMap[t.id], t.correctLetter, true);

  const pending = allTargets.filter((t) => !isDone(t));
  console.log(
    `[BioDetailed] mode=${mode} total=${allTargets.length} done=${allTargets.length - pending.length} pending=${pending.length}`
  );
  if (pending.length === 0) return;

  const batchSize = 2;
  const batches: TaskItem[][] = [];
  for (let i = 0; i < pending.length; i += batchSize) {
    batches.push(pending.slice(i, i + batchSize));
  }

  let nextIdx = 0;
  let processedBatches = 0;
  let savedNew = 0;
  let failedBatches = 0;
  const startedAt = Date.now();

  console.log(
    `[BioDetailed] workers=${WORKER_SPECS.length} (xkiro=${WORKER_SPECS.filter((w) => w.provider === 'xkiro').length}, freeai=${WORKER_SPECS.filter((w) => w.provider === 'freeai').length})`
  );

  await Promise.all(
    WORKER_SPECS.map(async (primarySpec, wi) => {
      while (true) {
        const idx = nextIdx++;
        if (idx >= batches.length) break;
        const batch = batches[idx];
        try {
          const valid = await processBatchWithRetry(batch, primarySpec);
          for (const v of valid) {
            enMap[v.id] = v.en;
            hiMap[v.id] = v.hi;
            savedNew++;
          }
        } catch (err: any) {
          failedBatches++;
          if (failedBatches <= 15 || failedBatches % 20 === 0) {
            console.warn(`[W${wi}] Batch ${idx} failed: ${err?.message || err}`);
          }
        }
        processedBatches++;
        if (processedBatches % 5 === 0 || processedBatches === batches.length) {
          saveMapAtomic(OUT_EN, enMap);
          saveMapAtomic(OUT_HI, hiMap);
          const elapsed = Math.round((Date.now() - startedAt) / 1000);
          const doneNow = allTargets.filter((t) => isDone(t)).length;
          console.log(
            `[BioDetailed] ${processedBatches}/${batches.length} batches | saved=${doneNow}/${allTargets.length} (+${savedNew}) | failBatches=${failedBatches} | ${elapsed}s`
          );
        }
      }
    })
  );

  saveMapAtomic(OUT_EN, enMap);
  saveMapAtomic(OUT_HI, hiMap);
  const finalDone = allTargets.filter((t) => isDone(t)).length;
  console.log(`[BioDetailed] FINISHED pass — ${finalDone}/${allTargets.length} done.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
