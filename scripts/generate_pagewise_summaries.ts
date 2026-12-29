import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PAGEWISE_EN_PATH = path.join(ROOT, 'public', 'data', 'pagewise-bio.json');
const OUT_EN_PATH = path.join(ROOT, 'public', 'data', 'pagewise-summaries.json');
const OUT_HI_PATH = path.join(ROOT, 'public', 'data', 'hi', 'pagewise-summaries.json');

fs.mkdirSync(path.dirname(OUT_HI_PATH), { recursive: true });

const XKIRO_KEY = (process.env.XKIRO_API_KEY || '').trim();
if (!XKIRO_KEY) {
  console.error('Missing XKIRO_API_KEY in environment');
  process.exit(1);
}

const XKIRO_URL = 'https://api.xkiro.com/v1/chat/completions';

// Avoid hammering Qwen with >2 concurrent requests.
const WORKER_MODELS = [
  'stealth/crux-alpha:free',
  'stealth/crux-alpha:free',
  'stealth/crux-alpha:free',
  'stealth/crux-alpha:free',
  'cohere/command-a',
  'cohere/command-a',
  'reflection/beam-contributor:free',
  'qwen/qwen3.7-flash:free',
  'qwen/qwen3.7-flash:free',
  'sensenova/sensenova-6.8-flash-lite',
];

const FALLBACK_MODELS = [
  'stealth/crux-alpha:free',
  'reflection/beam-contributor:free',
  'cohere/command-a',
  'stealth/iceman:free',
];

const SYSTEM_PROMPT = `You are a top NEET Biology educator creating instant ultra-crisp "Page Crux / Summary" revision cards for every single page of NCERT Class 11 & 12 Biology.

Given one NCERT textbook page (with its chapter, page number, topic title, text, and any PYQ-tagged lines), return ONLY a single valid JSON object (no markdown fences, no commentary) with BOTH English ("en") and NCERT-standard Hindi Devanagari ("hi") summaries:

{
  "en": {
    "headline": "Max 10-word crisp takeaway of this page",
    "points": ["4 to 7 ultra-crisp bullet points containing ONLY high-yield facts, definitions, mechanisms, comparisons, or exceptions. Zero filler, zero fluff, zero phrases like 'This page discusses'."],
    "keyData": ["0 to 6 short exact data chips: numbers, sizes, years, scientists, formulas, ratios, or classic NEET examples found on this page"],
    "neetTrap": "1 short high-yield NEET exam alert / common confusion / PYQ trap from this page, or empty string if none"
  },
  "hi": {
    "headline": "Hindi (Devanagari) equivalent of headline",
    "points": ["Same number of crisp NCERT-standard Hindi bullet points"],
    "keyData": ["Same key data chips in Hindi (keep symbols, numbers, units, and scientific names intact)"],
    "neetTrap": "Hindi equivalent of neetTrap, or empty string"
  }
}

CRITICAL RULES:
- Extract facts strictly from the provided page text (do NOT hallucinate unrelated chapters).
- Keep every bullet point under ~18 words so a student who already read the page can revise it in 10 seconds!
- If the page is an exercise/summary/intro/unit overview page, still summarize the actual key concepts/questions/scientists/facts present on it cleanly.
- Escape all backslashes and quotes properly for strict JSON.parse().`;

interface SummaryEntry {
  headline: string;
  points: string[];
  keyData: string[];
  neetTrap?: string;
}

interface PageTask {
  key: string;
  chapterId: string;
  classLevel: number;
  chapterNumber: number;
  chapterTitle: string;
  pageNumber: number;
  topicTitle: string;
  text: string;
  pyqLines: string[];
  figureBadges: string[];
  tableBadges: string[];
}

function loadJsonMap(filePath: string): Record<string, SummaryEntry> {
  if (!fs.existsSync(filePath)) return {};
  try {
    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveJsonMapAtomic(filePath: string, data: Record<string, SummaryEntry>) {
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

function sanitizeSummaryEntry(obj: any): SummaryEntry | null {
  if (!obj || typeof obj !== 'object') return null;
  const headline = typeof obj.headline === 'string' ? obj.headline.trim() : '';
  const points = Array.isArray(obj.points)
    ? obj.points
        .filter((p: any) => typeof p === 'string' && p.trim().length > 0)
        .map((p: string) => p.trim())
        .slice(0, 8)
    : [];
  const keyData = Array.isArray(obj.keyData)
    ? obj.keyData
        .filter((d: any) => typeof d === 'string' && d.trim().length > 0)
        .map((d: string) => d.trim())
        .slice(0, 8)
    : [];
  const neetTrap =
    typeof obj.neetTrap === 'string' && obj.neetTrap.trim().length > 0
      ? obj.neetTrap.trim()
      : undefined;

  if (!headline || points.length < 2) return null;
  const out: SummaryEntry = { headline, points, keyData };
  if (neetTrap) out.neetTrap = neetTrap;
  return out;
}

async function callModel(task: PageTask, model: string, timeoutMs = 45_000): Promise<{ en: SummaryEntry; hi: SummaryEntry }> {
  const userPayload = [
    `Class ${task.classLevel} · Ch ${task.chapterNumber}: ${task.chapterTitle} · Page ${task.pageNumber} (${task.topicTitle})`,
    task.figureBadges.length ? `Figures: ${task.figureBadges.join(', ')}` : '',
    task.tableBadges.length ? `Tables: ${task.tableBadges.join(', ')}` : '',
    task.pyqLines.length ? `PYQ-Tagged Lines:\n- ${task.pyqLines.slice(0, 10).join('\n- ')}` : '',
    `Page Text:\n${task.text.slice(0, 5200)}`,
  ]
    .filter(Boolean)
    .join('\n\n');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(XKIRO_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${XKIRO_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        temperature: 0.1,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userPayload },
        ],
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      const err: any = new Error(`HTTP ${res.status} (${model}): ${txt.slice(0, 160)}`);
      err.status = res.status;
      const m = txt.match(/Retry after\s+(\d+)s/i);
      if (m) err.retryAfterSec = Math.min(20, Number(m[1]) + 1);
      throw err;
    }

    const data = (await res.json()) as any;
    const content = data?.choices?.[0]?.message?.content;
    if (!content) throw new Error(`Empty content (${model})`);
    const parsed = extractJsonObject(content);
    const en = sanitizeSummaryEntry(parsed?.en);
    const hi = sanitizeSummaryEntry(parsed?.hi);
    if (!en || !hi) {
      throw new Error(`Invalid summary schema (${model})`);
    }
    return { en, hi };
  } finally {
    clearTimeout(timer);
  }
}

async function generateWithRetry(task: PageTask, primaryModel: string): Promise<{ en: SummaryEntry; hi: SummaryEntry }> {
  const modelsToTry = [primaryModel, ...FALLBACK_MODELS.filter((m) => m !== primaryModel)];
  let lastErr: any;
  for (let i = 0; i < modelsToTry.length + 1; i++) {
    const model = modelsToTry[i % modelsToTry.length];
    try {
      return await callModel(task, model, 45_000);
    } catch (err: any) {
      lastErr = err;
      const waitMs = err?.retryAfterSec ? err.retryAfterSec * 1000 : 1200 * (i + 1);
      if (i < modelsToTry.length) {
        await new Promise((r) => setTimeout(r, waitMs));
      }
    }
  }
  throw lastErr;
}

async function main() {
  const chapters = JSON.parse(fs.readFileSync(PAGEWISE_EN_PATH, 'utf8'));
  const enMap = loadJsonMap(OUT_EN_PATH);
  const hiMap = loadJsonMap(OUT_HI_PATH);

  const tasks: PageTask[] = [];
  for (const ch of chapters) {
    for (const p of ch.pages || []) {
      const key = `${ch.id}::p${p.pageNumber}`;
      const blocks = Array.isArray(p.blocks) ? p.blocks : [];
      const figureBadges = blocks.filter((b: any) => b?.type === 'figure-badge' && b?.text).map((b: any) => b.text);
      const tableBadges = blocks.filter((b: any) => b?.type === 'table-badge' && b?.text).map((b: any) => b.text);
      const pyqLines: string[] = [];
      for (const b of blocks) {
        if (Array.isArray(b?.pyqTags)) {
          for (const tag of b.pyqTags) {
            if (tag?.lineText) {
              const yr = Array.isArray(tag.years) && tag.years.length ? ` [PYQ ${tag.years.join(',')}]` : '';
              pyqLines.push(`${tag.lineText}${yr}`);
            }
          }
        }
      }
      const text = blocks
        .filter((b: any) => b && typeof b.text === 'string' && b.type !== 'figure-badge' && b.type !== 'table-badge')
        .map((b: any) => b.text.trim())
        .filter(Boolean)
        .join('\n');

      // Handle diagram-only page cleanly without wasting an API call
      if (!text.trim()) {
        if (!enMap[key]) {
          enMap[key] = {
            headline: `${p.topicTitle || ch.title} — Diagram Page`,
            points: [
              `This NCERT page contains ${figureBadges.join(', ') || 'diagrams/figures'} for ${ch.title}.`,
              'Carefully revise every label, arrow, and caption shown in the NCERT textbook diagram.',
            ],
            keyData: figureBadges.slice(0, 6),
            neetTrap: 'NEET frequently asks direct labeling and sequence-based questions from NCERT diagrams.',
          };
        }
        if (!hiMap[key]) {
          hiMap[key] = {
            headline: `${p.topicTitle || ch.title} — चित्र पृष्ठ`,
            points: [
              `इस NCERT पृष्ठ पर ${figureBadges.join(', ') || 'मुख्य आरेख/चित्र'} दिए गए हैं।`,
              'NCERT पाठ्यपुस्तक के चित्र के प्रत्येक लेबल, तीर और शीर्षक का ध्यानपूर्वक अभ्यास करें।',
            ],
            keyData: figureBadges.slice(0, 6),
            neetTrap: 'NEET में NCERT चित्रों से सीधे नामांकन (labeling) और क्रम-आधारित प्रश्न बार-बार पूछे जाते हैं।',
          };
        }
        continue;
      }

      if (enMap[key] && hiMap[key]) continue;

      tasks.push({
        key,
        chapterId: ch.id,
        classLevel: ch.classLevel,
        chapterNumber: ch.chapterNumber,
        chapterTitle: ch.title,
        pageNumber: p.pageNumber,
        topicTitle: p.topicTitle || ch.title,
        text,
        pyqLines,
        figureBadges,
        tableBadges,
      });
    }
  }

  saveJsonMapAtomic(OUT_EN_PATH, enMap);
  saveJsonMapAtomic(OUT_HI_PATH, hiMap);

  const totalPages = 480;
  console.log(`[Summaries] Already done: ${Math.min(Object.keys(enMap).length, Object.keys(hiMap).length)}/${totalPages}, Pending: ${tasks.length}`);
  if (tasks.length === 0) return;

  let nextIdx = 0;
  let doneCount = 0;
  let failCount = 0;
  const startedAt = Date.now();

  await Promise.all(
    WORKER_MODELS.map(async (primaryModel, wi) => {
      while (true) {
        const idx = nextIdx++;
        if (idx >= tasks.length) break;
        const task = tasks[idx];
        try {
          const res = await generateWithRetry(task, primaryModel);
          enMap[task.key] = res.en;
          hiMap[task.key] = res.hi;
          doneCount++;
        } catch (err: any) {
          failCount++;
          console.warn(`[W${wi}] Failed ${task.key}: ${err?.message || err}`);
        }
        const total = doneCount + failCount;
        if (total % 10 === 0 || total === tasks.length) {
          saveJsonMapAtomic(OUT_EN_PATH, enMap);
          saveJsonMapAtomic(OUT_HI_PATH, hiMap);
          const elapsedSec = Math.round((Date.now() - startedAt) / 1000);
          console.log(
            `[Summaries] ${total}/${tasks.length} processed (saved EN:${Object.keys(enMap).length}, HI:${Object.keys(hiMap).length}, failed:${failCount}, ${elapsedSec}s)`
          );
        }
      }
    })
  );

  saveJsonMapAtomic(OUT_EN_PATH, enMap);
  saveJsonMapAtomic(OUT_HI_PATH, hiMap);
  console.log(`[Summaries] COMPLETE — EN: ${Object.keys(enMap).length}, HI: ${Object.keys(hiMap).length}, failed: ${failCount}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
