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

export type CruxQuestionType = 'Recall' | 'Statement I/II' | 'Match Column' | 'Trap';

export interface CruxQuizItem {
  id: string;
  questionType: CruxQuestionType;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  chapterRef: string;
}

export interface CruxCategory {
  id: CruxCategoryId;
  subject: 'biology' | 'chemistry';
  displayMode: 'table' | 'cards';
  tableHeaders?: [string, string, string];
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
  questionType: CruxQuestionType,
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
    questionType,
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

function buildMatchColumnQuizzes(
  pairs: { id: string; left: string; right: string; ref: string }[],
  prefix: string,
  col1Title: string,
  col2Title: string
): CruxQuizItem[] {
  const clean = pairs.filter(
    (p) => p.left.length <= 65 && p.right.length <= 85 && p.left !== p.right
  );
  const quizzes: CruxQuizItem[] = [];
  for (let i = 0; i + 3 < clean.length; i += 4) {
    const g = clean.slice(i, i + 4);
    const uniqueRights = new Set(g.map((x) => x.right.toLowerCase()));
    if (uniqueRights.size < 4) continue;

    // Shuffle Column II display order deterministically (1->2, 2->0, 3->3, 4->1)
    const perm = [2, 0, 3, 1];
    const col2 = perm.map((pIdx) => g[pIdx].right);
    const ansFor = (rowIdx: number) => perm.indexOf(rowIdx) + 1;

    const correctCode = `A-(${ansFor(0)}), B-(${ansFor(1)}), C-(${ansFor(2)}), D-(${ansFor(3)})`;
    const d1 = `A-(${ansFor(1)}), B-(${ansFor(0)}), C-(${ansFor(2)}), D-(${ansFor(3)})`;
    const d2 = `A-(${ansFor(0)}), B-(${ansFor(2)}), C-(${ansFor(1)}), D-(${ansFor(3)})`;
    const d3 = `A-(${ansFor(3)}), B-(${ansFor(1)}), C-(${ansFor(0)}), D-(${ansFor(2)})`;

    const qText =
      `Match ${col1Title} (Column I) with ${col2Title} (Column II):\n` +
      `A. ${g[0].left}   |   (1) ${col2[0]}\n` +
      `B. ${g[1].left}   |   (2) ${col2[1]}\n` +
      `C. ${g[2].left}   |   (3) ${col2[2]}\n` +
      `D. ${g[3].left}   |   (4) ${col2[3]}`;

    const expl = g.map((x) => `${x.left} → ${x.right}`).join(' | ');
    const item = buildQuizItem(
      `${prefix}-match-${i}`,
      'Match Column',
      qText,
      correctCode,
      [d1, d2, d3],
      expl,
      g[0].ref
    );
    if (item) quizzes.push(item);
  }
  return quizzes;
}

function buildStatementQuizzes(
  pairs: { id: string; subject: string; fact: string; ref: string }[],
  prefix: string,
  joiner: string
): CruxQuizItem[] {
  const clean = pairs.filter((p) => p.fact.length <= 125);
  const quizzes: CruxQuizItem[] = [];
  for (let i = 0; i + 2 < clean.length; i += 3) {
    const a = clean[i];
    const b = clean[i + 1];
    const swap = clean[i + 2];
    if (a.fact === b.fact || b.fact === swap.fact || a.fact === swap.fact) continue;

    const mode = hashSeed(a.id) % 3;
    let s1 = `${a.subject} ${joiner} ${a.fact}`;
    let s2 = `${b.subject} ${joiner} ${b.fact}`;
    let correctIdx: 0 | 1 | 2 | 3 = 0;
    let expl = `Both Statement I and Statement II are accurate NCERT facts (${a.ref}).`;

    if (mode === 1) {
      s1 = `${a.subject} ${joiner} ${swap.fact}`;
      correctIdx = 3;
      expl = `Statement I is incorrect (${a.subject} → ${a.fact}); Statement II is correct.`;
    } else if (mode === 2) {
      s2 = `${b.subject} ${joiner} ${swap.fact}`;
      correctIdx = 2;
      expl = `Statement I is correct; Statement II is incorrect (${b.subject} → ${b.fact}).`;
    }

    quizzes.push({
      id: `${prefix}-stmt-${i}`,
      questionType: 'Statement I/II',
      question: `Consider the following NCERT statements:\nStatement I: ${s1}.\nStatement II: ${s2}.\n\nChoose the correct option:`,
      options: [
        'Both Statement I and Statement II are correct',
        'Both Statement I and Statement II are incorrect',
        'Statement I is correct but Statement II is incorrect',
        'Statement I is incorrect but Statement II is correct',
      ],
      correctIndex: correctIdx,
      explanation: expl,
      chapterRef: a.ref,
    });
  }
  return quizzes;
}

function buildIncorrectPairQuizzes(
  pairs: { id: string; left: string; right: string; ref: string }[],
  prefix: string,
  title: string
): CruxQuizItem[] {
  const clean = pairs.filter((p) => p.left.length <= 55 && p.right.length <= 75);
  const quizzes: CruxQuizItem[] = [];
  for (let i = 0; i + 4 < clean.length; i += 5) {
    const g = clean.slice(i, i + 4);
    const alt = clean[i + 4];
    if (g.some((x) => x.right === alt.right)) continue;
    const trapPos = hashSeed(g[0].id) % 4;
    const target = g[trapPos];
    const wrongLine = `${target.left} — ${alt.right}`;
    const validLines = g
      .filter((_, idx) => idx !== trapPos)
      .map((x) => `${x.left} — ${x.right}`);

    const item = buildQuizItem(
      `${prefix}-trap-${i}`,
      'Trap',
      `Which of the following ${title} pairs is INCORRECTLY matched?`,
      wrongLine,
      validLines,
      `Incorrect match: ${target.left} actually corresponds to "${target.right}" (${target.ref}).`,
      target.ref
    );
    if (item) quizzes.push(item);
  }
  return quizzes;
}

function interleaveHighAndRecall(
  highLevel: CruxQuizItem[],
  recall: CruxQuizItem[]
): CruxQuizItem[] {
  const result: CruxQuizItem[] = [];
  let hi = 0;
  let ri = 0;
  while (hi < highLevel.length || ri < recall.length) {
    if (hi < highLevel.length) result.push(highLevel[hi++]);
    if (hi < highLevel.length) result.push(highLevel[hi++]);
    if (ri < recall.length) result.push(recall[ri++]);
  }
  return result;
}

function buildBioQuizzes(
  entries: BioVaultEntry[],
  prefix: string,
  makeQuestion: (e: BioVaultEntry) => string,
  getAnswer: (e: BioVaultEntry) => string,
  matchCfg: { col1: string; col2: string; joiner: string; pairTitle: string; invertPairs?: boolean }
): CruxQuizItem[] {
  const pool = entries.map(getAnswer);
  const recall: CruxQuizItem[] = [];
  for (const e of entries) {
    const correct = getAnswer(e);
    if (!correct || correct.length > 150) continue;
    const dist = pickDistractors(pool, correct, hashSeed(e.id));
    const item = buildQuizItem(
      `${prefix}-${e.id}`,
      'Recall',
      makeQuestion(e),
      correct,
      dist,
      `${e.prompt}: ${e.answer} (${e.chapterRef})`,
      e.chapterRef
    );
    if (item) recall.push(item);
  }

  const pairs = entries.map((e) => ({
    id: e.id,
    left: matchCfg.invertPairs ? e.answer : e.prompt,
    right: matchCfg.invertPairs ? e.prompt : e.answer,
    ref: e.chapterRef,
  }));

  const highLevel = [
    ...buildMatchColumnQuizzes(pairs, prefix, matchCfg.col1, matchCfg.col2),
    ...buildStatementQuizzes(
      entries.map((e) => ({ id: e.id, subject: e.prompt, fact: e.answer, ref: e.chapterRef })),
      prefix,
      matchCfg.joiner
    ),
    ...buildIncorrectPairQuizzes(pairs, prefix, matchCfg.pairTitle),
  ];

  return interleaveHighAndRecall(highLevel, recall);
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
  prefix: string,
  pairTitle: string
): CruxQuizItem[] {
  const trendPool = entries.map((e) => e.trend).filter((t) => t.length <= 130);
  const recall: CruxQuizItem[] = [];
  for (const e of entries) {
    if (e.trend.length > 130) continue;
    const dist = pickDistractors(trendPool, e.trend, hashSeed(e.id));
    const ref = formatInorgChapterRef(e);
    const item = buildQuizItem(
      `${prefix}-${e.id}`,
      e.isException ? 'Trap' : 'Recall',
      `Which of the following correctly represents "${e.property}"?`,
      e.trend,
      dist,
      `${e.trend} — ${e.reason} (${ref})`,
      ref
    );
    if (item) recall.push(item);
  }

  const pairs = entries.map((e) => ({
    id: e.id,
    left: e.property,
    right: e.trend,
    ref: formatInorgChapterRef(e),
  }));

  const highLevel = [
    ...buildMatchColumnQuizzes(pairs, prefix, 'Property', 'NCERT Order / Trend'),
    ...buildStatementQuizzes(
      entries.map((e) => ({ id: e.id, subject: e.property, fact: e.trend, ref: formatInorgChapterRef(e) })),
      prefix,
      'follows the order'
    ),
    ...buildIncorrectPairQuizzes(pairs, prefix, pairTitle),
  ];

  return interleaveHighAndRecall(highLevel, recall);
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

  const rxnNamesPool = CRUX_NAMED_REACTIONS.map((r) => r.name);
  const rxnReagentsPool = CRUX_NAMED_REACTIONS.map((r) => r.reagents);
  const rxnRecall: CruxQuizItem[] = [];
  for (const r of CRUX_NAMED_REACTIONS) {
    const q1 = buildQuizItem(
      `crux-nr-name-${r.id}`,
      'Recall',
      `Which named reaction uses "${r.reagents}" for: ${r.conversion}?`,
      r.name,
      pickDistractors(rxnNamesPool, r.name, hashSeed(r.id)),
      `${r.name}: ${r.conversion}. ${r.keyNote}`,
      r.chapterRef
    );
    if (q1) rxnRecall.push(q1);

    const q2 = buildQuizItem(
      `crux-nr-reag-${r.id}`,
      'Recall',
      `Select the correct reagent(s) for ${r.name}:`,
      r.reagents,
      pickDistractors(rxnReagentsPool, r.reagents, hashSeed(r.id + 'r')),
      `${r.name} uses ${r.reagents}. ${r.keyNote}`,
      r.chapterRef
    );
    if (q2) rxnRecall.push(q2);
  }

  const rxnPairs = CRUX_NAMED_REACTIONS.map((r) => ({
    id: r.id,
    left: r.name,
    right: r.reagents,
    ref: r.chapterRef,
  }));
  const rxnHighLevel = [
    ...buildMatchColumnQuizzes(rxnPairs, 'crux-nr', 'Named Reaction', 'Reagents'),
    ...buildStatementQuizzes(
      CRUX_NAMED_REACTIONS.map((r) => ({
        id: r.id,
        subject: r.name,
        fact: `${r.reagents} (${r.conversion})`,
        ref: r.chapterRef,
      })),
      'crux-nr',
      'uses'
    ),
    ...buildIncorrectPairQuizzes(rxnPairs, 'crux-nr', 'Named Reaction & Reagent'),
  ];

  cachedCategories = [
    {
      id: 'shapes-sizes',
      subject: 'biology',
      displayMode: 'table',
      tableHeaders: ['Structure / Organism', 'Shape / Size', 'NCERT Ref'],
      title: 'Shapes & Sizes in Biology',
      shortTitle: 'Shapes & Sizes',
      description: 'Every cell, organelle, microbe & DNA dimension/shape in Class 11 & 12 Biology NCERT.',
      accent: 'emerald',
      notes: shapesSizesEntries.map(bioEntryToNote),
      quizzes: buildBioQuizzes(
        shapesSizesEntries,
        'crux-ss',
        (e) => `What is the NCERT shape/size of "${e.prompt}"?`,
        (e) => e.answer,
        { col1: 'Structure', col2: 'Shape / Size', joiner: 'has NCERT dimension/shape:', pairTitle: 'Structure & Size' }
      ),
    },
    {
      id: 'scientists',
      subject: 'biology',
      displayMode: 'cards',
      title: 'Scientists & Discoveries',
      shortTitle: 'Scientists',
      description: 'All NCERT biologists, contributions, laws, and landmark experiments.',
      accent: 'sky',
      notes: scientistEntries.map(bioEntryToNote),
      quizzes: buildBioQuizzes(
        scientistEntries,
        'crux-sci',
        (e) => `Which scientist is associated with: "${e.answer}"?`,
        (e) => e.prompt,
        { col1: 'Scientist', col2: 'Discovery', joiner: 'is credited with:', pairTitle: 'Scientist & Discovery' }
      ),
    },
    {
      id: 'years',
      subject: 'biology',
      displayMode: 'cards',
      title: 'All Years in Biology NCERT',
      shortTitle: 'NCERT Years',
      description: 'Every discovery year, environmental act, protocol & milestone in NCERT.',
      accent: 'amber',
      notes: yearEntries.map(bioEntryToNote),
      quizzes: buildBioQuizzes(
        yearEntries,
        'crux-yr',
        (e) => `In which year did this NCERT milestone occur: "${e.answer}"?`,
        (e) => e.prompt,
        { col1: 'Year', col2: 'Milestone', joiner: 'corresponds to:', pairTitle: 'Year & Milestone' }
      ),
    },
    {
      id: 'examples',
      subject: 'biology',
      displayMode: 'table',
      tableHeaders: ['Topic / Category', 'Structured Examples', 'NCERT Ref'],
      title: 'All Biology NCERT Examples',
      shortTitle: 'Bio Examples',
      description: 'Complete Kingdom, Morphology, Reproduction, Microbes & Ecology examples.',
      accent: 'emerald',
      notes: exampleEntries.map(bioEntryToNote),
      quizzes: buildBioQuizzes(
        exampleEntries,
        'crux-ex',
        (e) => `Which of the following represents NCERT examples for "${e.prompt}"?`,
        (e) => e.answer,
        { col1: 'Category / Topic', col2: 'NCERT Examples', joiner: 'includes:', pairTitle: 'Category & Examples' }
      ),
    },
    {
      id: 'inorganic-trends',
      subject: 'chemistry',
      displayMode: 'table',
      tableHeaders: ['Property', 'Order / Trend & Reason', 'Section'],
      title: 'Inorganic Chemistry Trends',
      shortTitle: 'Inorganic Trends',
      description: 'Periodicity, s/p/d/f-block orders, thermal stability, acidic/basic trends.',
      accent: 'sky',
      notes: inorgTrends.map(inorgEntryToNote),
      quizzes: buildInorgQuizzes(inorgTrends, 'crux-it', 'Inorganic Property & Trend'),
    },
    {
      id: 'inorganic-exceptions',
      subject: 'chemistry',
      displayMode: 'table',
      tableHeaders: ['Exception', 'Anomalous Order & Reason', 'Section'],
      title: 'Inorganic Chemistry Exceptions',
      shortTitle: 'Inorganic Exceptions',
      description: 'Every anomalous order, inert pair, IE/EGE swap & bond-energy exception in NCERT.',
      accent: 'rose',
      notes: inorgExceptions.map(inorgEntryToNote),
      quizzes: buildInorgQuizzes(inorgExceptions, 'crux-ie', 'Inorganic Exception & Order'),
    },
    {
      id: 'named-reactions',
      subject: 'chemistry',
      displayMode: 'table',
      tableHeaders: ['Reaction & Reagents', 'Conversion & Key Trap', 'Chapter'],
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
      quizzes: interleaveHighAndRecall(rxnHighLevel, rxnRecall),
    },
  ];

  return cachedCategories;
}
