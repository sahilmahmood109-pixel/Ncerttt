import fs from 'node:fs';
import path from 'node:path';
import { createJiti } from 'jiti';

const ROOT = process.cwd();
const jiti = createJiti(path.join(ROOT, 'index.ts'));
const OUT_DIR = path.join(ROOT, 'public', 'data', 'flashcards');
fs.mkdirSync(OUT_DIR, { recursive: true });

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

const providerQuotaDead: Record<ProviderName, boolean> = {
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
    ? ([
        { provider: 'xkiro', model: 'stealth/crux-alpha:free' },
        { provider: 'xkiro', model: 'reflection/beam-contributor:free' },
      ] as WorkerSpec[])
    : []),
];

const FALLBACK_SPECS: WorkerSpec[] = [
  { provider: 'freeai', model: 'cheaperinference/beam-contributor' },
  { provider: 'freeai', model: 'cheaperinference/nemotron-3.5-lightning-free' },
  { provider: 'freeai', model: 'cheaperinference/glyph-cluster' },
  { provider: 'xkiro', model: 'stealth/crux-alpha:free' },
];

type AllowedCategory = 'Formula' | 'NCERT Table' | 'Scientist & Year' | 'Exception / Fact' | 'Graph';
const ALLOWED_CATEGORIES = new Set<string>([
  'Formula',
  'NCERT Table',
  'Scientist & Year',
  'Exception / Fact',
  'Graph',
]);

interface GeneratedCard {
  id: string;
  subject: 'zoology' | 'botany' | 'chemistry' | 'physics';
  classLevel: 'Class XI' | 'Class XII';
  chapterCode: string;
  chapterTitle: string;
  linkedChapterId: string;
  category: AllowedCategory;
  frontPrompt: string;
  backAnswer: string;
  formulaOrEquation?: string;
  memoryTip?: string;
  ncertRef: string;
}

interface ChapterInfo {
  id: string;
  subject: 'zoology' | 'botany' | 'chemistry' | 'physics';
  classLevel: 'Class XI' | 'Class XII';
  code: string;
  title: string;
  shortTitle?: string;
}

const BIO_SMALL = new Set(['bot-ch1', 'ch13', 'bot-ch20']);
const BIO_BIG = new Set([
  'ch1', 'ch3', 'ch6', 'ch9', 'ch10', 'ch12', 'ch14', 'ch15', 'ch17',
  'bot-ch2', 'bot-ch3', 'bot-ch4', 'bot-ch5', 'bot-ch6', 'bot-ch10', 'bot-ch11',
  'bot-ch14', 'bot-ch15', 'bot-ch16', 'bot-ch19', 'bot-ch21',
]);

const CHEM_PHYSICAL = new Set([
  'chem-ch1', 'chem-ch2', 'chem-ch6', 'chem-ch7', 'chem-ch8',
  'chem-ch16', 'chem-ch17', 'chem-ch18',
]);
const CHEM_ORGANIC = new Set([
  'chem-ch12', 'chem-ch13', 'chem-ch24', 'chem-ch25', 'chem-ch26', 'chem-ch27', 'chem-ch28',
]);

function getChapterPlan(ch: ChapterInfo): { parts: number; perPart: number; focus: string } {
  if (ch.subject === 'botany' || ch.subject === 'zoology') {
    if (BIO_SMALL.has(ch.id)) {
      return {
        parts: 2,
        perPart: 22,
        focus: 'high-yield NCERT facts, examples, definitions, exceptions, scientists, years, and table values',
      };
    }
    if (BIO_BIG.has(ch.id)) {
      return {
        parts: 3,
        perPart: 24,
        focus: 'every major NCERT fact, line-based trap, example list, scientist & year, table value, numerical value, and exception',
      };
    }
    return {
      parts: 2,
      perPart: 28,
      focus: 'high-yield NCERT facts, line-based traps, examples, values/sizes, scientists, years, and exceptions',
    };
  }

  if (ch.subject === 'chemistry') {
    if (CHEM_PHYSICAL.has(ch.id)) {
      return {
        parts: 3,
        perPart: 20,
        focus: 'important NCERT lines, ALL NEET-relevant formulas & derivations/conditions, SI units, NCERT graphs (axes, slope, intercept, shape), sign conventions, and numerical traps',
      };
    }
    if (CHEM_ORGANIC.has(ch.id)) {
      return {
        parts: 3,
        perPart: 20,
        focus: 'NCERT named reactions, reagents & conditions, chemical identification tests, mechanisms/intermediates, acidity/basicity/boiling-point orders, stereochemistry, and key NCERT line exceptions',
      };
    }
    return {
      parts: 3,
      perPart: 20,
      focus: 'NCERT inorganic facts, periodic & group trends, ALL exceptions (IE, EGE, radii, bond energy, stability, solubility), oxidation states, colors, hybridization/shapes, magnetic moments, and key reactions/tests',
    };
  }

  // Physics: all 27 chapters
  return {
    parts: 3,
    perPart: 20,
    focus: 'ALL NEET-relevant formulas & special cases, NCERT important lines/conceptual facts, NCERT graphs (exact axes, shape, slope, area under curve), SI units & dimensions, constants, and common exam traps',
  };
}

function partFocusHint(subject: string, chId: string, partIdx: number, totalParts: number): string {
  if (subject === 'physics') {
    if (partIdx === 0) return 'Part 1: Core Definitions, Important NCERT Lines, Fundamental Formulas & Special Cases';
    if (partIdx === 1) return 'Part 2: Advanced/Derived NEET Formulas, SI Units, Dimensions, Ratios & Numerical Shortcuts';
    return 'Part 3: NCERT Graphs (axes, shape, slope, area), Conceptual Facts, Exceptions & Common NEET Traps';
  }
  if (subject === 'chemistry' && CHEM_PHYSICAL.has(chId)) {
    if (partIdx === 0) return 'Part 1: Important NCERT Lines, Laws, Definitions & Core Equations';
    if (partIdx === 1) return 'Part 2: All NEET-Relevant Formulas, Sign Conventions, Units & Special Cases';
    return 'Part 3: NCERT Graphs (axes, slope, intercept, shape), Limiting Conditions & Conceptual Traps';
  }
  if (subject === 'chemistry' && CHEM_ORGANIC.has(chId)) {
    if (partIdx === 0) return 'Part 1: Nomenclature, Isomerism, Electronic Effects, Stability & Key NCERT Lines';
    if (partIdx === 1) return 'Part 2: Named Reactions, Reagents, Conditions & Conversions';
    return 'Part 3: Identification Tests, Acidity/Basicity/BP Orders, Exceptions & Exam Traps';
  }
  if (subject === 'chemistry') {
    if (partIdx === 0) return 'Part 1: NCERT Core Facts, Electronic Configurations, Properties & Oxidation States';
    if (partIdx === 1) return 'Part 2: Periodic/Group Trends, Orders (radii, IE, EGE, EN, thermal stability, acidity, solubility)';
    return 'Part 3: Major Exceptions, Colors, Shapes/Hybridization, Magnetic Moments & Key Reactions/Tests';
  }
  if (totalParts === 3) {
    if (partIdx === 0) return 'Part 1: Opening Half of Chapter — Core Concepts, Definitions, Classifications, Scientists & Years';
    if (partIdx === 1) return 'Part 2: Middle Half of Chapter — Mechanisms, Structures, Numerical Values, NCERT Tables & Examples';
    return 'Part 3: Final Half of Chapter — Exceptions, Disorders/Applications, High-Yield NCERT Lines & NEET Traps';
  }
  return partIdx === 0
    ? 'Part 1: First Half of Chapter — Core NCERT Facts, Definitions, Scientists/Years & Classifications'
    : 'Part 2: Second Half of Chapter — Examples, Numerical Values, Tables, Exceptions & High-Yield NEET Traps';
}

const SYSTEM_PROMPT = `You are a top NEET-UG NCERT educator creating active-recall flashcards for Class 11 & 12 students.

Return ONLY a valid JSON array of flashcard objects. No markdown fences, no commentary.

Each object MUST have:
- "category": one of "Formula" | "NCERT Table" | "Scientist & Year" | "Exception / Fact" | "Graph"
- "frontPrompt": crisp, specific active-recall question (1 sentence, 8–26 words). Do NOT include vague prompts.
- "backAnswer": accurate, concise NCERT answer (1–3 short lines, plain text, no markdown **bold**).
- "formulaOrEquation": optional string (exact formula, equation, order, or graph relation like "Slope = dv/dt = a; Area = displacement"). Omit or "" if not applicable.
- "memoryTip": optional crisp 1-line mnemonic or NEET trap cue (Hinglish or English, short & punchy).
- "ncertRef": short reference like "Class XI Physics · Ch 3" or "Class XII Biology · Ch 6".

Rules:
- Stay 100% strictly faithful to Class 11 & 12 NCERT textbooks.
- Never repeat the same fact within the array.
- For "Graph" cards, clearly state the axes (x vs y), curve shape, slope meaning, and area meaning.
- For "Formula" cards, state every variable/condition briefly in backAnswer and put the clean formula in formulaOrEquation.
- Escape quotes and newlines properly for strict JSON.parse().`;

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
  const parsed = JSON.parse(cleaned);
  if (!Array.isArray(parsed)) throw new Error('Response JSON is not an array');
  return parsed;
}

function loadSubjectFile(subject: string): GeneratedCard[] {
  const fp = path.join(OUT_DIR, `${subject}.json`);
  if (!fs.existsSync(fp)) return [];
  try {
    const data = JSON.parse(fs.readFileSync(fp, 'utf8'));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveJsonAtomic(filePath: string, data: unknown) {
  const tmp = `${filePath}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data));
  fs.renameSync(tmp, filePath);
}

interface Task {
  ch: ChapterInfo;
  partIdx: number;
  totalParts: number;
  targetCount: number;
  focus: string;
  partHint: string;
  key: string;
}

async function callModel(task: Task, spec: WorkerSpec, timeoutMs = 80_000): Promise<any[]> {
  if (providerQuotaDead[spec.provider]) {
    throw new Error(`Provider ${spec.provider} skipped (quota dead)`);
  }
  const cfg = PROVIDERS[spec.provider];
  const userPrompt = `Create EXACTLY ${task.targetCount} unique, high-yield NCERT flashcards for:
Subject: ${task.ch.subject.toUpperCase()}
Class: ${task.ch.classLevel}
Chapter ${task.ch.code}: ${task.ch.title}
Scope: ${task.partHint}
Focus: ${task.focus}

Return ONLY the JSON array of ${task.targetCount} objects.`;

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
        temperature: 0.25,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userPrompt },
        ],
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      if (res.status === 429 && /today's free-model token quota/i.test(txt)) {
        providerQuotaDead[spec.provider] = true;
      }
      throw new Error(`HTTP ${res.status} (${spec.provider}:${spec.model}): ${txt.slice(0, 120)}`);
    }

    const data = (await res.json()) as any;
    const content = data?.choices?.[0]?.message?.content;
    if (!content) throw new Error(`Empty content (${spec.provider}:${spec.model})`);
    return extractJsonArray(content);
  } finally {
    clearTimeout(timer);
  }
}

function normalizeCards(raw: any[], task: Task): GeneratedCard[] {
  const out: GeneratedCard[] = [];
  const seenPrompts = new Set<string>();
  for (let i = 0; i < raw.length; i++) {
    const item = raw[i];
    if (!item || typeof item !== 'object') continue;
    const frontPrompt = String(item.frontPrompt || '').replace(/\*\*/g, '').trim();
    const backAnswer = String(item.backAnswer || '').replace(/\*\*/g, '').trim();
    if (frontPrompt.length < 12 || backAnswer.length < 6) continue;
    const normPrompt = frontPrompt.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    if (seenPrompts.has(normPrompt)) continue;
    seenPrompts.add(normPrompt);

    const rawCat = String(item.category || 'Exception / Fact').trim();
    const category: AllowedCategory = ALLOWED_CATEGORIES.has(rawCat)
      ? (rawCat as AllowedCategory)
      : 'Exception / Fact';
    const formulaOrEquation = item.formulaOrEquation ? String(item.formulaOrEquation).trim() : '';
    const memoryTip = item.memoryTip ? String(item.memoryTip).trim() : '';
    const ncertRef =
      String(item.ncertRef || '').trim() ||
      `${task.ch.classLevel} ${task.ch.subject[0].toUpperCase()}${task.ch.subject.slice(1)} · Ch ${task.ch.code}`;

    out.push({
      id: `fc-${task.ch.id}-p${task.partIdx + 1}-${String(out.length + 1).padStart(2, '0')}`,
      subject: task.ch.subject,
      classLevel: task.ch.classLevel,
      chapterCode: task.ch.code,
      chapterTitle: task.ch.title,
      linkedChapterId: task.ch.id,
      category,
      frontPrompt,
      backAnswer,
      ...(formulaOrEquation ? { formulaOrEquation } : {}),
      ...(memoryTip ? { memoryTip } : {}),
      ncertRef,
    });
  }
  return out;
}

async function runTask(task: Task, primary: WorkerSpec): Promise<GeneratedCard[]> {
  const candidates = [
    primary,
    ...FALLBACK_SPECS.filter(
      (s) => !(s.provider === primary.provider && s.model === primary.model)
    ),
  ].filter((s) => !providerQuotaDead[s.provider]);

  let lastErr: any;
  for (let i = 0; i < candidates.length; i++) {
    const spec = candidates[i];
    if (providerQuotaDead[spec.provider]) continue;
    try {
      const raw = await callModel(task, spec, 85_000);
      const normalized = normalizeCards(raw, task);
      if (normalized.length >= Math.max(10, Math.floor(task.targetCount * 0.55))) {
        return normalized;
      }
      throw new Error(`Too few valid cards (${normalized.length}/${task.targetCount}) from ${spec.provider}:${spec.model}`);
    } catch (err: any) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, 1200 * (i + 1)));
    }
  }
  throw lastErr || new Error(`All providers failed for ${task.key}`);
}

async function main() {
  const filterSubject = (process.argv[2] || 'all').toLowerCase(); // all | zoology | botany | chemistry | physics
  const { CHAPTERS } = jiti('./src/data/index.ts');

  const subjects: Array<'zoology' | 'botany' | 'chemistry' | 'physics'> = [
    'zoology',
    'botany',
    'chemistry',
    'physics',
  ];

  const cardsBySubject: Record<string, GeneratedCard[]> = {};
  for (const s of subjects) {
    cardsBySubject[s] = loadSubjectFile(s);
  }

  const tasks: Task[] = [];
  for (const ch of CHAPTERS as ChapterInfo[]) {
    if (filterSubject !== 'all' && ch.subject !== filterSubject) continue;
    const plan = getChapterPlan(ch);
    const existing = cardsBySubject[ch.subject] || [];
    for (let p = 0; p < plan.parts; p++) {
      const partPrefix = `fc-${ch.id}-p${p + 1}-`;
      const existingCount = existing.filter((c) => c.id.startsWith(partPrefix)).length;
      if (existingCount >= Math.floor(plan.perPart * 0.7)) continue;
      tasks.push({
        ch,
        partIdx: p,
        totalParts: plan.parts,
        targetCount: plan.perPart,
        focus: plan.focus,
        partHint: partFocusHint(ch.subject, ch.id, p, plan.parts),
        key: `${ch.id}:p${p + 1}`,
      });
    }
  }

  console.log(
    `[Flashcards] filter=${filterSubject} pendingTasks=${tasks.length} workers=${WORKER_SPECS.length} (freeai=${WORKER_SPECS.filter((w) => w.provider === 'freeai').length}, xkiro=${WORKER_SPECS.filter((w) => w.provider === 'xkiro').length})`
  );
  if (tasks.length === 0) {
    writeManifest(cardsBySubject);
    console.log('[Flashcards] All tasks already done!');
    return;
  }

  let nextIdx = 0;
  let doneTasks = 0;
  let failTasks = 0;
  const startedAt = Date.now();

  const saveSubject = (subj: string) => {
    // Deduplicate by id just in case
    const map = new Map<string, GeneratedCard>();
    for (const c of cardsBySubject[subj]) map.set(c.id, c);
    const sorted = Array.from(map.values()).sort((a, b) => a.id.localeCompare(b.id));
    cardsBySubject[subj] = sorted;
    saveJsonAtomic(path.join(OUT_DIR, `${subj}.json`), sorted);
  };

  await Promise.all(
    WORKER_SPECS.map(async (primary, wi) => {
      while (true) {
        const idx = nextIdx++;
        if (idx >= tasks.length) break;
        const task = tasks[idx];
        try {
          const cards = await runTask(task, primary);
          const partPrefix = `fc-${task.ch.id}-p${task.partIdx + 1}-`;
          cardsBySubject[task.ch.subject] = [
            ...cardsBySubject[task.ch.subject].filter((c) => !c.id.startsWith(partPrefix)),
            ...cards,
          ];
          saveSubject(task.ch.subject);
          doneTasks++;
          if (doneTasks % 5 === 0 || doneTasks === tasks.length) {
            const totalNow = subjects.reduce((s, k) => s + cardsBySubject[k].length, 0);
            const elapsed = Math.round((Date.now() - startedAt) / 1000);
            console.log(
              `[Flashcards] ${doneTasks}/${tasks.length} tasks | fail=${failTasks} | totalCards=${totalNow} | ${elapsed}s`
            );
          }
        } catch (err: any) {
          failTasks++;
          console.warn(`[W${wi}] ${task.key} failed: ${err?.message || err}`);
        }
      }
    })
  );

  const saveTargets =
    filterSubject === 'all' ? subjects : subjects.filter((s) => s === filterSubject);
  for (const s of saveTargets) saveSubject(s);
  const freshBySubject: Record<string, GeneratedCard[]> = {};
  for (const s of subjects) freshBySubject[s] = loadSubjectFile(s);
  writeManifest(freshBySubject);
  const grandTotal = subjects.reduce((s, k) => s + freshBySubject[k].length, 0);
  console.log(`[Flashcards] FINISHED pass (${filterSubject}) — done=${doneTasks} fail=${failTasks} grandTotal=${grandTotal}`);
}

function writeManifest(cardsBySubject: Record<string, GeneratedCard[]>) {
  const bySubject: Record<string, number> = {};
  const byChapter: Record<string, { subject: string; classLevel: string; chapterCode: string; chapterTitle: string; count: number }> = {};
  let totalCards = 0;

  for (const [subj, cards] of Object.entries(cardsBySubject)) {
    bySubject[subj] = cards.length;
    totalCards += cards.length;
    for (const c of cards) {
      if (!byChapter[c.linkedChapterId]) {
        byChapter[c.linkedChapterId] = {
          subject: c.subject,
          classLevel: c.classLevel,
          chapterCode: c.chapterCode,
          chapterTitle: c.chapterTitle,
          count: 0,
        };
      }
      byChapter[c.linkedChapterId].count++;
    }
  }

  saveJsonAtomic(path.join(OUT_DIR, 'manifest.json'), {
    totalCards,
    bySubject,
    byChapter,
    generatedAt: new Date().toISOString(),
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
