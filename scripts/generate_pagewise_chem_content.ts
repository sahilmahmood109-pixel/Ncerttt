import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CHEM_JSON = path.join(ROOT, 'public', 'data', 'pagewise-chem.json');
const CHEM_SUMMARIES_JSON = path.join(ROOT, 'public', 'data', 'pagewise-chem-summaries.json');
const CHEM_META_TS = path.join(ROOT, 'src', 'data', 'pagewiseChemChaptersMeta.ts');

const FREEAI_KEY = (process.env.FREEAI_API_KEY || '').trim();
const XKIRO_KEY = (process.env.XKIRO_API_KEY || '').trim();
if (!FREEAI_KEY && !XKIRO_KEY) {
  console.error('Missing FREEAI_API_KEY and XKIRO_API_KEY');
  process.exit(1);
}

const PROVIDERS = {
  freeai: { url: 'https://www.freeai.com/api/v1/chat/completions', key: FREEAI_KEY },
  xkiro: { url: 'https://api.xkiro.com/v1/chat/completions', key: XKIRO_KEY },
} as const;

type ProviderName = keyof typeof PROVIDERS;
interface WorkerSpec {
  provider: ProviderName;
  model: string;
}

const providerDead: Record<ProviderName, boolean> = {
  freeai: !FREEAI_KEY,
  xkiro: !XKIRO_KEY,
};

const WORKER_SPECS: WorkerSpec[] = [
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
  ...(XKIRO_KEY
    ? ([{ provider: 'xkiro', model: 'stealth/crux-alpha:free' }] as WorkerSpec[])
    : []),
];

const FALLBACK_SPECS: WorkerSpec[] = [
  { provider: 'freeai', model: 'cheaperinference/beam-contributor' },
  { provider: 'freeai', model: 'cheaperinference/nemotron-3.5-lightning-free' },
  { provider: 'freeai', model: 'cheaperinference/glyph-cluster' },
];

const SYSTEM_PROMPT = `You are a top NEET Chemistry educator creating PageWise Quick Crux Summary AND 4 NEET-level MCQs for a single NCERT Chemistry textbook page.

Return ONLY a valid JSON object (no markdown fences, no commentary):
{
  "summary": {
    "headline": "Short crisp 5-10 word page title",
    "points": ["3 to 5 crisp, high-yield NCERT bullet points covering the core concepts/facts/reactions on this page"],
    "keyData": ["2 to 4 key formulas, constants, orders, reagents, exceptions, or values (use Unicode subscripts/superscripts like H₂SO₄, 10⁻³, p⁰, E°)"],
    "neetTrap": "1 short line highlighting the most common NEET exam trap or exception on this page"
  },
  "mcqs": [
    {
      "question": "Clear NEET-relevant MCQ strictly grounded in this page (no 'According to NCERT page X...' fluff)",
      "options": ["opt A", "opt B", "opt C", "opt D"],
      "correctIndex": 0,
      "explanation": "Clear 1-2 sentence explanation referencing the exact concept/fact/formula",
      "ncertLineRef": "Short exact line/topic cue from this page"
    }
  ]
}

Rules:
- Generate EXACTLY 4 unique, NEET-quality MCQs (mix conceptual, assertion/statement, formula/trend, or exception questions where appropriate).
- Use proper Unicode subscripts/superscripts (H₂O, CO₂, 10⁶, p⁰, ΔH°, sp³) instead of raw ^ or _.
- correctIndex MUST be integer 0, 1, 2, or 3 matching the right option.
- Never invent non-NCERT facts outside the page text.
- Escape all quotes properly for strict JSON.parse().`;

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

function saveAtomic(fp: string, data: unknown) {
  const tmp = `${fp}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data));
  fs.renameSync(tmp, fp);
}

function writeMetaTs(chapters: any[]) {
  const metaList = chapters.map((c) => ({
    id: c.id,
    classLevel: c.classLevel,
    chapterNumber: c.chapterNumber,
    title: c.title,
    unit: c.unit,
    pageCount: c.pageCount,
    totalMcqs: c.totalMcqs,
    startPage: c.startPage,
    endPage: c.endPage,
  }));
  const ts =
    `import type { PageWiseChapterMeta } from '../types/pagewise';\n\n` +
    `export const PAGEWISE_CHEM_CHAPTERS_META: PageWiseChapterMeta[] = ${JSON.stringify(metaList, null, 2)};\n`;
  fs.writeFileSync(CHEM_META_TS, ts, 'utf8');
}

interface PageTask {
  chIdx: number;
  pIdx: number;
  chId: string;
  chTitle: string;
  classLevel: number;
  pageNumber: number;
  summaryKey: string;
  pageText: string;
  needSummary: boolean;
  needMcqs: boolean;
}

async function callPage(task: PageTask, spec: WorkerSpec, timeoutMs = 75_000): Promise<any> {
  if (providerDead[spec.provider]) throw new Error(`${spec.provider} dead`);
  const cfg = PROVIDERS[spec.provider];
  const userContent = `Class ${task.classLevel} Chemistry — ${task.chTitle} (Page ${task.pageNumber})

PAGE TEXT:
${task.pageText.slice(0, 3600)}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(cfg.url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${cfg.key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: spec.model,
        temperature: 0.2,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userContent },
        ],
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      if (res.status === 429 && /today's free-model token quota/i.test(txt)) {
        providerDead[spec.provider] = true;
      }
      throw new Error(`HTTP ${res.status} (${spec.provider}:${spec.model})`);
    }

    const data = (await res.json()) as any;
    const content = data?.choices?.[0]?.message?.content;
    if (!content) throw new Error('Empty content');
    return extractJsonObject(content);
  } finally {
    clearTimeout(timer);
  }
}

async function runPageTask(task: PageTask, primary: WorkerSpec) {
  const specs = [
    primary,
    ...FALLBACK_SPECS.filter((s) => !(s.provider === primary.provider && s.model === primary.model)),
  ].filter((s) => !providerDead[s.provider]);

  let lastErr: any;
  for (let i = 0; i < specs.length; i++) {
    const spec = specs[i];
    if (providerDead[spec.provider]) continue;
    try {
      const parsed = await callPage(task, spec, 75_000);
      const sum = parsed?.summary;
      const validSum =
        sum &&
        typeof sum.headline === 'string' &&
        Array.isArray(sum.points) &&
        sum.points.length >= 2;
      const rawMcqs = Array.isArray(parsed?.mcqs) ? parsed.mcqs : [];
      const validMcqs = rawMcqs
        .filter(
          (m: any) =>
            m &&
            typeof m.question === 'string' &&
            m.question.trim().length >= 12 &&
            Array.isArray(m.options) &&
            m.options.length === 4 &&
            Number.isInteger(m.correctIndex) &&
            m.correctIndex >= 0 &&
            m.correctIndex <= 3 &&
            typeof m.explanation === 'string'
        )
        .slice(0, 5)
        .map((m: any, mi: number) => ({
          id: `${task.chId}-p${task.pageNumber}-m${mi + 1}`,
          question: m.question.trim(),
          options: m.options.map((o: any) => String(o).trim()) as [string, string, string, string],
          correctIndex: m.correctIndex as 0 | 1 | 2 | 3,
          explanation: m.explanation.trim(),
          ncertLineRef: String(m.ncertLineRef || `${task.chTitle} · p.${task.pageNumber}`).trim(),
        }));

      if ((task.needSummary && !validSum) || (task.needMcqs && validMcqs.length < 2)) {
        throw new Error(`Incomplete output from ${spec.provider}:${spec.model}`);
      }
      return {
        summary: validSum
          ? {
              headline: String(sum.headline).trim(),
              points: sum.points.map((p: any) => String(p).trim()).filter(Boolean).slice(0, 6),
              keyData: Array.isArray(sum.keyData)
                ? sum.keyData.map((d: any) => String(d).trim()).filter(Boolean).slice(0, 5)
                : [],
              ...(sum.neetTrap ? { neetTrap: String(sum.neetTrap).trim() } : {}),
            }
          : null,
        mcqs: validMcqs,
      };
    } catch (err: any) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, 1000 * (i + 1)));
    }
  }
  throw lastErr || new Error(`Failed ${task.summaryKey}`);
}

async function main() {
  const chapters = JSON.parse(fs.readFileSync(CHEM_JSON, 'utf8')) as any[];
  const summaries: Record<string, any> = fs.existsSync(CHEM_SUMMARIES_JSON)
    ? JSON.parse(fs.readFileSync(CHEM_SUMMARIES_JSON, 'utf8'))
    : {};

  const tasks: PageTask[] = [];
  for (let ci = 0; ci < chapters.length; ci++) {
    const ch = chapters[ci];
    for (let pi = 0; pi < ch.pages.length; pi++) {
      const p = ch.pages[pi];
      const key = `${ch.id}:${p.pageNumber}`;
      const needSummary = !summaries[key];
      const needMcqs = !Array.isArray(p.mcqs) || p.mcqs.length < 2;
      if (!needSummary && !needMcqs) continue;
      const pageText = (p.blocks || [])
        .filter((b: any) => b.type !== 'figure-badge' && b.type !== 'table-badge')
        .map((b: any) => b.text)
        .join('\n')
        .trim();
      if (pageText.length < 80) continue;
      tasks.push({
        chIdx: ci,
        pIdx: pi,
        chId: ch.id,
        chTitle: ch.title,
        classLevel: ch.classLevel,
        pageNumber: p.pageNumber,
        summaryKey: key,
        pageText,
        needSummary,
        needMcqs,
      });
    }
  }

  console.log(`[ChemPW] totalChapters=${chapters.length} pendingPages=${tasks.length} workers=${WORKER_SPECS.length}`);
  if (tasks.length === 0) {
    writeMetaTs(chapters);
    console.log('[ChemPW] All pages complete!');
    return;
  }

  let nextIdx = 0;
  let done = 0;
  let fail = 0;
  const startedAt = Date.now();

  const flush = () => {
    for (const ch of chapters) {
      ch.totalMcqs = ch.pages.reduce((s: number, p: any) => s + (Array.isArray(p.mcqs) ? p.mcqs.length : 0), 0);
    }
    saveAtomic(CHEM_JSON, chapters);
    saveAtomic(CHEM_SUMMARIES_JSON, summaries);
    writeMetaTs(chapters);
  };

  await Promise.all(
    WORKER_SPECS.map(async (primary, wi) => {
      while (true) {
        const idx = nextIdx++;
        if (idx >= tasks.length) break;
        const t = tasks[idx];
        try {
          const out = await runPageTask(t, primary);
          if (out.summary) summaries[t.summaryKey] = out.summary;
          if (out.mcqs.length >= 2) chapters[t.chIdx].pages[t.pIdx].mcqs = out.mcqs;
          done++;
          if (done % 10 === 0 || done === tasks.length) {
            flush();
            const elapsed = Math.round((Date.now() - startedAt) / 1000);
            console.log(`[ChemPW] ${done}/${tasks.length} pages | fail=${fail} | ${elapsed}s`);
          }
        } catch (err: any) {
          fail++;
          if (fail <= 10 || fail % 10 === 0) {
            console.warn(`[W${wi}] ${t.summaryKey} failed: ${err?.message || err}`);
          }
        }
      }
    })
  );

  flush();
  const totalMcqs = chapters.reduce((s, c) => s + c.totalMcqs, 0);
  console.log(`[ChemPW] FINISHED pass — done=${done} fail=${fail} summaries=${Object.keys(summaries).length} totalMcqs=${totalMcqs}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
