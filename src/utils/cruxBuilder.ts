import { BIO_VAULT_ENTRIES, type BioVaultEntry } from '../data/bioVaultData';
import { INORGANIC_VAULT_ENTRIES, type InorganicVaultEntry } from '../data/inorganicVaultData';
import { CRUX_NAMED_REACTIONS } from '../data/cruxNamedReactions';

export type CruxCategoryId =
  | 'shapes-sizes'
  | 'scientists'
  | 'years'
  | 'examples'
  | 'inorganic-trends'
  | 'inorganic-exceptions'
  | 'named-reactions';

export interface CruxNoteItem {
  id: string;
  title: string;
  subtitle?: string;
  detail: string;
  extra?: string;
  chapterRef: string;
  classLevel?: 11 | 12 | 'both';
  isException?: boolean;
}

export interface CruxQuizItem {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  chapterRef: string;
}

export interface CruxCategory {
  id: CruxCategoryId;
  subject: 'biology' | 'chemistry';
  title: string;
  shortTitle: string;
  description: string;
  accent: 'emerald' | 'sky' | 'amber' | 'rose' | 'violet';
  notes: CruxNoteItem[];
  quizzes: CruxQuizItem[];
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pickDistractors(
  pool: string[],
  correct: string,
  seed: number,
  count = 3
): string[] {
  const unique = Array.from(
    new Set(pool.map((s) => s.trim()).filter((s) => s && s.toLowerCase() !== correct.toLowerCase()))
  );
  if (unique.length <= count) return unique;
  const picked: string[] = [];
  const step = Math.max(1, Math.floor(unique.length / count));
  let idx = seed % unique.length;
  let guard = 0;
  while (picked.length < count && guard < unique.length * 2) {
    const cand = unique[idx % unique.length];
    if (!picked.includes(cand)) picked.push(cand);
    idx += step;
    guard++;
  }
  return picked;
}

function buildQuizItem(
  id: string,
  question: string,
  correct: string,
  distractors: string[],
  explanation: string,
  chapterRef: string
): CruxQuizItem | null {
  if (distractors.length < 3) return null;
  const options: [string, string, string, string] = [
    correct,
    distractors[0],
    distractors[1],
    distractors[2],
  ];
  const slot = (hashSeed(id) % 4) as 0 | 1 | 2 | 3;
  const tmp = options[0];
  options[0] = options[slot];
  options[slot] = tmp;
  return {
    id,
    question,
    options,
    correctIndex: slot,
    explanation,
    chapterRef,
  };
}

function bioEntryToNote(e: BioVaultEntry): CruxNoteItem {
  return {
    id: e.id,
    title: e.prompt,
    subtitle: e.promptMeta,
    detail: e.answer,
    chapterRef: e.chapterRef,
    classLevel: e.classLevel,
  };
}

function buildBioQuizzes(
  entries: BioVaultEntry[],
  prefix: string,
  makeQuestion: (e: BioVaultEntry) => string,
  getAnswer: (e: BioVaultEntry) => string
): CruxQuizItem[] {
  const pool = entries.map(getAnswer);
  const quizzes: CruxQuizItem[] = [];
  for (const e of entries) {
    const correct = getAnswer(e);
    if (!correct || correct.length > 150) continue;
    const dist = pickDistractors(pool, correct, hashSeed(e.id));
    const item = buildQuizItem(
      `${prefix}-${e.id}`,
      makeQuestion(e),
      correct,
      dist,
      `${e.prompt}: ${e.answer} (${e.chapterRef})`,
      e.chapterRef
    );
    if (item) quizzes.push(item);
  }
  return quizzes;
}

function formatInorgChapterRef(e: InorganicVaultEntry): string {
  const sec = e.section.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  return e.subsection ? `${sec} · ${e.subsection}` : sec;
}

function inorgEntryToNote(e: InorganicVaultEntry): CruxNoteItem {
  return {
    id: e.id,
    title: e.property,
    subtitle: e.swapNote || e.subsection,
    detail: e.trend,
    extra: e.reason,
    chapterRef: formatInorgChapterRef(e),
    isException: e.isException,
  };
}

function buildInorgQuizzes(
  entries: InorganicVaultEntry[],
  prefix: string
): CruxQuizItem[] {
  const trendPool = entries.map((e) => e.trend).filter((t) => t.length <= 130);
  const quizzes: CruxQuizItem[] = [];
  for (const e of entries) {
    if (e.trend.length > 130) continue;
    const dist = pickDistractors(trendPool, e.trend, hashSeed(e.id));
    const ref = formatInorgChapterRef(e);
    const item = buildQuizItem(
      `${prefix}-${e.id}`,
      `Which of the following correctly represents "${e.property}"?`,
      e.trend,
      dist,
      `${e.trend} — ${e.reason} (${ref})`,
      ref
    );
    if (item) quizzes.push(item);
  }
  return quizzes;
}

let cachedCategories: CruxCategory[] | null = null;

export function getCruxCategories(): CruxCategory[] {
  if (cachedCategories) return cachedCategories;

  const shapesSizesEntries = BIO_VAULT_ENTRIES.filter((e) => e.part === 'shapes-sizes');
  const scientistEntries = BIO_VAULT_ENTRIES.filter((e) => e.part === 'scientists');
  const yearEntries = BIO_VAULT_ENTRIES.filter((e) => e.part === 'years');
  const exampleEntries = BIO_VAULT_ENTRIES.filter((e) => e.part === 'examples');

  const inorgTrends = INORGANIC_VAULT_ENTRIES.filter((e) => !e.isException);
  const inorgExceptions = INORGANIC_VAULT_ENTRIES.filter((e) => Boolean(e.isException));

  // Named reactions quizzes (test both Reagents -> Reaction Name and Reaction Name -> Product/KeyNote)
  const rxnNamesPool = CRUX_NAMED_REACTIONS.map((r) => r.name);
  const rxnReagentsPool = CRUX_NAMED_REACTIONS.map((r) => r.reagents);
  const namedReactionQuizzes: CruxQuizItem[] = [];
  for (const r of CRUX_NAMED_REACTIONS) {
    const q1 = buildQuizItem(
      `crux-nr-name-${r.id}`,
      `Which named reaction uses "${r.reagents}" for: ${r.conversion}?`,
      r.name,
      pickDistractors(rxnNamesPool, r.name, hashSeed(r.id)),
      `${r.name}: ${r.conversion}. ${r.keyNote}`,
      r.chapterRef
    );
    if (q1) namedReactionQuizzes.push(q1);

    const q2 = buildQuizItem(
      `crux-nr-reag-${r.id}`,
      `Select the correct reagent(s) for ${r.name}:`,
      r.reagents,
      pickDistractors(rxnReagentsPool, r.reagents, hashSeed(r.id + 'r')),
      `${r.name} uses ${r.reagents}. ${r.keyNote}`,
      r.chapterRef
    );
    if (q2) namedReactionQuizzes.push(q2);
  }

  cachedCategories = [
    {
      id: 'shapes-sizes',
      subject: 'biology',
      title: 'Shapes & Sizes in Biology',
      shortTitle: 'Shapes & Sizes',
      description: 'Every cell, organelle, microbe & DNA dimension/shape in Class 11 & 12 Biology NCERT.',
      accent: 'emerald',
      notes: shapesSizesEntries.map(bioEntryToNote),
      quizzes: buildBioQuizzes(
        shapesSizesEntries,
        'crux-ss',
        (e) => `What is the NCERT shape/size of "${e.prompt}"?`,
        (e) => e.answer
      ),
    },
    {
      id: 'scientists',
      subject: 'biology',
      title: 'Scientists & Discoveries',
      shortTitle: 'Scientists',
      description: 'All NCERT biologists, contributions, laws, and landmark experiments.',
      accent: 'sky',
      notes: scientistEntries.map(bioEntryToNote),
      quizzes: buildBioQuizzes(
        scientistEntries,
        'crux-sci',
        (e) => `Which scientist is associated with: "${e.answer}"?`,
        (e) => e.prompt
      ),
    },
    {
      id: 'years',
      subject: 'biology',
      title: 'All Years in Biology NCERT',
      shortTitle: 'NCERT Years',
      description: 'Every discovery year, environmental act, protocol & milestone in NCERT.',
      accent: 'amber',
      notes: yearEntries.map(bioEntryToNote),
      quizzes: buildBioQuizzes(
        yearEntries,
        'crux-yr',
        (e) => `In which year did this NCERT milestone occur: "${e.answer}"?`,
        (e) => e.prompt
      ),
    },
    {
      id: 'examples',
      subject: 'biology',
      title: 'All Biology NCERT Examples',
      shortTitle: 'Bio Examples',
      description: 'Complete Kingdom, Morphology, Reproduction, Microbes & Ecology examples.',
      accent: 'emerald',
      notes: exampleEntries.map(bioEntryToNote),
      quizzes: buildBioQuizzes(
        exampleEntries,
        'crux-ex',
        (e) => `Which of the following represents NCERT examples for "${e.prompt}"?`,
        (e) => e.answer
      ),
    },
    {
      id: 'inorganic-trends',
      subject: 'chemistry',
      title: 'Inorganic Chemistry Trends',
      shortTitle: 'Inorganic Trends',
      description: 'Periodicity, s/p/d/f-block orders, thermal stability, acidic/basic trends.',
      accent: 'sky',
      notes: inorgTrends.map(inorgEntryToNote),
      quizzes: buildInorgQuizzes(inorgTrends, 'crux-it'),
    },
    {
      id: 'inorganic-exceptions',
      subject: 'chemistry',
      title: 'Inorganic Chemistry Exceptions',
      shortTitle: 'Inorganic Exceptions',
      description: 'Every anomalous order, inert pair, IE/EGE swap & bond-energy exception in NCERT.',
      accent: 'rose',
      notes: inorgExceptions.map(inorgEntryToNote),
      quizzes: buildInorgQuizzes(inorgExceptions, 'crux-ie'),
    },
    {
      id: 'named-reactions',
      subject: 'chemistry',
      title: 'Named Organic Reactions',
      shortTitle: 'Named Reactions',
      description: 'All Class 11 & 12 NCERT Organic named reactions, reagents & traps.',
      accent: 'violet',
      notes: CRUX_NAMED_REACTIONS.map((r) => ({
        id: r.id,
        title: r.name,
        subtitle: `Reagents: ${r.reagents}`,
        detail: r.conversion,
        extra: r.keyNote,
        chapterRef: r.chapterRef,
        classLevel: r.classLevel,
      })),
      quizzes: namedReactionQuizzes,
    },
  ];

  return cachedCategories;
}
