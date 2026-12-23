import { ChapterMeta, CustomQuestionRecord, Question, QuestionOverride, SectionType, SubjectId } from '../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyq/pyqHelper';
import { NEET_ARCHIVE_BIO_PYQS } from './pyq/neetArchiveBioPyqs';
import { NEET_ARCHIVE_CHEM_PYQS } from './pyq/neetArchiveChemPyqs';
import { NEET_ARCHIVE_PHY_PYQS } from './pyq/neetArchivePhyPyqs';
import { ch01 } from './chapters/ch01';
import { ch02a } from './chapters/ch02a';
import { ch02b } from './chapters/ch02b';
import { ch03 } from './chapters/ch03';
import { ch05 } from './chapters/ch05';
import { ch06 } from './chapters/ch06';
import { ch07 } from './chapters/ch07';
import { ch08 } from './chapters/ch08';
import { ch09 } from './chapters/ch09';
import { ch10 } from './chapters/ch10';
import { ch12 } from './chapters/ch12';
import { ch13 } from './chapters/ch13';
import { ch14 } from './chapters/ch14';
import { ch15 } from './chapters/ch15';
import { ch17 } from './chapters/ch17';
import { ch18 } from './chapters/ch18';

import { bot01 } from './botany/bot01';
import { bot02 } from './botany/bot02';
import { bot03 } from './botany/bot03';
import { bot04 } from './botany/bot04';
import { bot05 } from './botany/bot05';
import { bot06 } from './botany/bot06';
import { bot07 } from './botany/bot07';
import { bot10 } from './botany/bot10';
import { bot11 } from './botany/bot11';
import { bot12 } from './botany/bot12';
import { bot14 } from './botany/bot14';
import { bot15 } from './botany/bot15';
import { bot16 } from './botany/bot16';
import { bot18 } from './botany/bot18';
import { bot19 } from './botany/bot19';
import { bot20 } from './botany/bot20';
import { bot21 } from './botany/bot21';

import { chem01 } from './chemistry/chem01';
import { chem02 } from './chemistry/chem02';
import { chem03 } from './chemistry/chem03';
import { chem04 } from './chemistry/chem04';
import { chem06 } from './chemistry/chem06';
import { chem07 } from './chemistry/chem07';
import { chem08 } from './chemistry/chem08';
import { chem11 } from './chemistry/chem11';
import { chem12 } from './chemistry/chem12';
import { chem13 } from './chemistry/chem13';
import { chem16 } from './chemistry/chem16';
import { chem17 } from './chemistry/chem17';
import { chem18 } from './chemistry/chem18';
import { chem21 } from './chemistry/chem21';
import { chem22 } from './chemistry/chem22';
import { chem23 } from './chemistry/chem23';
import { chem24 } from './chemistry/chem24';
import { chem25 } from './chemistry/chem25';
import { chem26 } from './chemistry/chem26';
import { chem27 } from './chemistry/chem27';
import { chem28 } from './chemistry/chem28';
import { chem29 } from './chemistry/chem29';

import { phy00 } from './physics/phy00';
import { phy01 } from './physics/phy01';
import { phy02 } from './physics/phy02';
import { phy03 } from './physics/phy03';
import { phy04 } from './physics/phy04';
import { phy05 } from './physics/phy05';
import { phy05b } from './physics/phy05b';
import { phy06 } from './physics/phy06';
import { phy07 } from './physics/phy07';
import { phy08 } from './physics/phy08';
import { phy09 } from './physics/phy09';
import { phy10 } from './physics/phy10';
import { phy11 } from './physics/phy11';
import { phy12 } from './physics/phy12';
import { phy13 } from './physics/phy13';
import { phy14 } from './physics/phy14';
import { phy15 } from './physics/phy15';
import { phy16 } from './physics/phy16';
import { phy17 } from './physics/phy17';
import { phy18 } from './physics/phy18';
import { phy19 } from './physics/phy19';
import { phy20 } from './physics/phy20';
import { phy21 } from './physics/phy21';
import { phy22 } from './physics/phy22';
import { phy23 } from './physics/phy23';
import { phy24 } from './physics/phy24';
import { phy25 } from './physics/phy25';

function withArchivePyqs(
  ch: ChapterMeta,
  subject: SubjectId,
  archiveMap: Record<string, RawPyqTuple[]>
): ChapterMeta {
  const extraTuples = archiveMap[ch.id];
  if (!extraTuples || extraTuples.length === 0) {
    return { ...ch, subject, maxMarks: ch.questions.length * 4 };
  }
  const existingPyqCount = ch.questions.reduce(
    (count, q) => (q.section === 'pyq' ? count + 1 : count),
    0
  );
  const extraPyqs = buildChapterPyqs(ch.id, extraTuples, existingPyqCount + 1);
  const merged = [...ch.questions, ...extraPyqs];
  return {
    ...ch,
    subject,
    questions: merged,
    maxMarks: merged.length * 4,
  };
}

/**
 * Active NCERT Zoology chapters (16 chapters; Chapters 4, 11, and 16 intentionally skipped).
 */
export const ZOOLOGY_CHAPTERS: ChapterMeta[] = [
  ch01,
  ch02a,
  ch02b,
  ch03,
  ch05,
  ch06,
  ch07,
  ch08,
  ch09,
  ch10,
  ch12,
  ch13,
  ch14,
  ch15,
  ch17,
  ch18,
].map((ch) => withArchivePyqs(ch, 'zoology', NEET_ARCHIVE_BIO_PYQS));

/**
 * Active NCERT Botany chapters (17 chapters: 10 Class XI + 7 Class XII).
 */
export const BOTANY_CHAPTERS: ChapterMeta[] = [
  bot01,
  bot02,
  bot03,
  bot04,
  bot05,
  bot06,
  bot07,
  bot10,
  bot11,
  bot12,
  bot14,
  bot15,
  bot16,
  bot18,
  bot19,
  bot20,
  bot21,
].map((ch) => withArchivePyqs(ch, 'botany', NEET_ARCHIVE_BIO_PYQS));

/**
 * Active NCERT Chemistry chapters (22 chapters: 10 Class XI + 11 Class XII + Practical Chemistry · NCERT + PYQs + 3,087 Sahil Suggested Module Qs).
 * Deleted NEET chapters intentionally skipped:
 * Class XI: States of Matter (5), Hydrogen (9), s-Block Elements (10), Environmental Chemistry (14)
 * Class XII: Solid State (15), Surface Chemistry (19), Metallurgy (20), Polymers (29-old), Chemistry in Everyday Life (30)
 */
export const CHEMISTRY_CHAPTERS: ChapterMeta[] = [
  chem01,
  chem02,
  chem03,
  chem04,
  chem06,
  chem07,
  chem08,
  chem11,
  chem12,
  chem13,
  chem16,
  chem17,
  chem18,
  chem21,
  chem22,
  chem23,
  chem24,
  chem25,
  chem26,
  chem27,
  chem28,
  chem29,
].map((ch) => withArchivePyqs(ch, 'chemistry', NEET_ARCHIVE_CHEM_PYQS));

/**
 * Active NCERT Physics chapters (27 chapters: 14 Class XI + 13 Class XII · NEET PYQs + Sahil Suggested Module Qs).
 */
export const PHYSICS_CHAPTERS: ChapterMeta[] = [
  phy00,
  phy01,
  phy02,
  phy03,
  phy04,
  phy05,
  phy05b,
  phy06,
  phy07,
  phy08,
  phy09,
  phy10,
  phy11,
  phy12,
  phy13,
  phy14,
  phy15,
  phy16,
  phy17,
  phy18,
  phy19,
  phy20,
  phy21,
  phy22,
  phy23,
  phy24,
  phy25,
].map((ch) => withArchivePyqs(ch, 'physics', NEET_ARCHIVE_PHY_PYQS));

/**
 * Combined multi-subject chapterwise NCERT dataset (82 active chapters).
 */
export const CHAPTERS: ChapterMeta[] = [
  ...ZOOLOGY_CHAPTERS,
  ...BOTANY_CHAPTERS,
  ...CHEMISTRY_CHAPTERS,
  ...PHYSICS_CHAPTERS,
];

export const SKIPPED_ZOOLOGY_CHAPTERS = [
  { code: '4', title: 'Digestion and Absorption', classLevel: 'Class XI' as const, subject: 'zoology' as const },
  { code: '11', title: 'Reproduction in Organisms', classLevel: 'Class XII' as const, subject: 'zoology' as const },
  { code: '16', title: 'Strategies for Enhancement in Food Production', classLevel: 'Class XII' as const, subject: 'zoology' as const },
];

export const SKIPPED_CHEMISTRY_CHAPTERS = [
  { code: '5', title: 'States of Matter', classLevel: 'Class XI' as const, subject: 'chemistry' as const },
  { code: '9', title: 'Hydrogen', classLevel: 'Class XI' as const, subject: 'chemistry' as const },
  { code: '10', title: 'The s-Block Elements', classLevel: 'Class XI' as const, subject: 'chemistry' as const },
  { code: '14', title: 'Environmental Chemistry', classLevel: 'Class XI' as const, subject: 'chemistry' as const },
  { code: '15', title: 'The Solid State', classLevel: 'Class XII' as const, subject: 'chemistry' as const },
  { code: '19', title: 'Surface Chemistry', classLevel: 'Class XII' as const, subject: 'chemistry' as const },
  { code: '20', title: 'General Principles and Processes of Isolation of Elements (Metallurgy)', classLevel: 'Class XII' as const, subject: 'chemistry' as const },
  { code: '29', title: 'Polymers', classLevel: 'Class XII' as const, subject: 'chemistry' as const },
  { code: '30', title: 'Chemistry in Everyday Life', classLevel: 'Class XII' as const, subject: 'chemistry' as const },
];

export const SKIPPED_CHAPTERS = [
  ...SKIPPED_ZOOLOGY_CHAPTERS,
  ...SKIPPED_CHEMISTRY_CHAPTERS,
];

export const ALL_QUESTIONS: Question[] = CHAPTERS.flatMap((c) => c.questions);

export const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export const CHAPTER_BY_ID: Record<string, ChapterMeta> = Object.fromEntries(
  CHAPTERS.map((c) => [c.id, c])
);

// ============================================================================
// LIVE QUESTION OVERRIDE ENGINE (Applies Admin Fixes to In-Memory Questions)
// ============================================================================

const QUESTION_OVERRIDES_STORAGE_KEY = 'knowyourncert_question_overrides_v1';

const ORIGINAL_QUESTION_BY_ID: Record<string, Question> = {};

function ensureOriginalSnapshot(questionId: string): Question | undefined {
  if (ORIGINAL_QUESTION_BY_ID[questionId]) {
    return ORIGINAL_QUESTION_BY_ID[questionId];
  }
  const live = QUESTION_BY_ID[questionId];
  if (!live) return undefined;
  const snapshot: Question = {
    ...live,
    options: [...live.options],
  };
  ORIGINAL_QUESTION_BY_ID[questionId] = snapshot;
  return snapshot;
}

let activeQuestionOverrides: Record<string, QuestionOverride> = {};

function patchSingleQuestionInMemory(
  questionId: string,
  override: QuestionOverride | undefined
): void {
  const target = QUESTION_BY_ID[questionId];
  const original = ensureOriginalSnapshot(questionId);
  if (!target || !original) return;

  if (!override) {
    target.prompt = original.prompt;
    target.plainPrompt = original.plainPrompt;
    target.assertion = original.assertion;
    target.reason = original.reason;
    target.options = [...original.options];
    target.correctIndex = original.correctIndex;
    target.ncertRef = original.ncertRef;
    target.explanation = original.explanation;
    return;
  }

  target.prompt = override.prompt || original.prompt;
  if (
    override.prompt &&
    override.prompt !== original.prompt &&
    !override.prompt.includes('[[IMG:')
  ) {
    target.plainPrompt = override.prompt;
  } else {
    target.plainPrompt = original.plainPrompt;
  }
  if (target.section === 'ar') {
    target.assertion = override.assertion || original.assertion;
    target.reason = override.reason || original.reason;
  } else {
    target.assertion = original.assertion;
    target.reason = original.reason;
  }
  if (Array.isArray(override.options) && override.options.length >= 2) {
    target.options = [...override.options];
  } else {
    target.options = [...original.options];
  }
  target.correctIndex =
    typeof override.correctIndex === 'number' &&
    override.correctIndex >= 0 &&
    override.correctIndex < target.options.length
      ? override.correctIndex
      : original.correctIndex;
  target.ncertRef =
    override.ncertRef !== undefined ? override.ncertRef : original.ncertRef;
  target.explanation =
    override.explanation !== undefined
      ? override.explanation
      : original.explanation;
}

export function applyQuestionOverrides(
  overridesMap: Record<string, QuestionOverride>,
  persistLocal = true
): void {
  const previousIds = new Set(Object.keys(activeQuestionOverrides));
  activeQuestionOverrides = { ...overridesMap };

  for (const prevId of previousIds) {
    if (!activeQuestionOverrides[prevId]) {
      patchSingleQuestionInMemory(prevId, undefined);
    }
  }

  for (const [qId, ov] of Object.entries(activeQuestionOverrides)) {
    patchSingleQuestionInMemory(qId, ov);
  }

  if (persistLocal && typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        QUESTION_OVERRIDES_STORAGE_KEY,
        JSON.stringify(activeQuestionOverrides)
      );
    } catch {
      // ignore storage quota errors
    }
  }
}

export function getOriginalQuestion(questionId: string): Question | undefined {
  const orig = ensureOriginalSnapshot(questionId);
  if (!orig) return undefined;
  return {
    ...orig,
    options: [...orig.options],
  };
}

export function getActiveQuestionOverrides(): Record<string, QuestionOverride> {
  return activeQuestionOverrides;
}

export function hasQuestionOverride(questionId: string): boolean {
  return Boolean(activeQuestionOverrides[questionId]);
}

// ============================================================================
// LIVE CUSTOM QUESTIONS ENGINE (Injects Admin-Typed Questions into Catalog)
// ============================================================================

const CUSTOM_QUESTIONS_STORAGE_KEY = 'knowyourncert_custom_questions_v1';

const FACTORY_QUESTIONS_BY_CHAPTER: Record<string, Question[]> = Object.fromEntries(
  CHAPTERS.map((c) => [c.id, [...c.questions]])
);

const FACTORY_QUESTION_IDS = new Set<string>(ALL_QUESTIONS.map((q) => q.id));

let activeCustomQuestions: CustomQuestionRecord[] = [];
let activeCustomQuestionMap: Record<string, CustomQuestionRecord> = {};

function customRecordToQuestion(rec: CustomQuestionRecord): Question {
  return {
    id: rec.questionId,
    chapterId: rec.chapterId,
    section: rec.section,
    number: rec.number,
    prompt: rec.prompt,
    assertion: rec.section === 'ar' && rec.assertion ? rec.assertion : undefined,
    reason: rec.section === 'ar' && rec.reason ? rec.reason : undefined,
    options: [...rec.options],
    correctIndex: rec.correctIndex,
    ncertRef: rec.ncertRef || undefined,
    explanation: rec.explanation || undefined,
    isCustom: true,
  };
}

export function applyCustomQuestions(
  records: CustomQuestionRecord[],
  persistLocal = true
): void {
  // Remove previously injected custom questions from QUESTION_BY_ID
  for (const prevId of Object.keys(activeCustomQuestionMap)) {
    if (!FACTORY_QUESTION_IDS.has(prevId)) {
      delete QUESTION_BY_ID[prevId];
    }
  }

  // Deduplicate & sort chronologically (oldest first so question numbers stay natural)
  const dedupMap = new Map<string, CustomQuestionRecord>();
  for (const rec of records) {
    if (!rec || !rec.questionId || !CHAPTER_BY_ID[rec.chapterId]) continue;
    dedupMap.set(rec.questionId, {
      ...rec,
      options: [...rec.options],
    });
  }

  activeCustomQuestions = Array.from(dedupMap.values()).sort((a, b) =>
    (a.createdAtIso || '').localeCompare(b.createdAtIso || '')
  );
  activeCustomQuestionMap = Object.fromEntries(
    activeCustomQuestions.map((r) => [r.questionId, r])
  );

  // Group custom questions by chapterId
  const customByChapter = new Map<string, Question[]>();
  for (const rec of activeCustomQuestions) {
    const q = customRecordToQuestion(rec);
    const list = customByChapter.get(rec.chapterId) ?? [];
    list.push(q);
    customByChapter.set(rec.chapterId, list);
  }

  // Rebuild each chapter's questions array in-place and refresh ALL_QUESTIONS & QUESTION_BY_ID
  ALL_QUESTIONS.length = 0;
  for (const chapter of CHAPTERS) {
    const factoryList = FACTORY_QUESTIONS_BY_CHAPTER[chapter.id] ?? [];
    const extras = customByChapter.get(chapter.id) ?? [];
    chapter.questions.length = 0;
    for (const fq of factoryList) {
      chapter.questions.push(fq);
      ALL_QUESTIONS.push(fq);
      QUESTION_BY_ID[fq.id] = fq;
    }
    for (const cq of extras) {
      chapter.questions.push(cq);
      ALL_QUESTIONS.push(cq);
      QUESTION_BY_ID[cq.id] = cq;
    }
    chapter.maxMarks = chapter.questions.length * 4;
  }

  // Re-apply active overrides onto any factory questions
  for (const [qId, ov] of Object.entries(activeQuestionOverrides)) {
    patchSingleQuestionInMemory(qId, ov);
  }

  if (persistLocal && typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        CUSTOM_QUESTIONS_STORAGE_KEY,
        JSON.stringify(activeCustomQuestions)
      );
    } catch {
      // ignore storage quota errors
    }
  }
}

export function getActiveCustomQuestions(): CustomQuestionRecord[] {
  return activeCustomQuestions;
}

export function isCustomQuestion(questionId: string): boolean {
  return Boolean(activeCustomQuestionMap[questionId]);
}

export function getNextQuestionNumberForSection(
  chapterId: string,
  section: SectionType
): number {
  const chapter = CHAPTER_BY_ID[chapterId];
  if (!chapter) return 1;
  let maxNum = 0;
  for (const q of chapter.questions) {
    if (q.section === section && q.number > maxNum) {
      maxNum = q.number;
    }
  }
  return maxNum + 1;
}

// Hydrate any cached question overrides and custom questions from localStorage on module startup
if (typeof window !== 'undefined') {
  try {
    const raw = window.localStorage.getItem(QUESTION_OVERRIDES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, QuestionOverride>;
      if (parsed && typeof parsed === 'object') {
        applyQuestionOverrides(parsed, false);
      }
    }
  } catch {
    // ignore corrupt cache
  }
  try {
    const rawCustom = window.localStorage.getItem(CUSTOM_QUESTIONS_STORAGE_KEY);
    if (rawCustom) {
      const parsedCustom = JSON.parse(rawCustom) as CustomQuestionRecord[];
      if (Array.isArray(parsedCustom)) {
        applyCustomQuestions(parsedCustom, false);
      }
    }
  } catch {
    // ignore corrupt cache
  }
}

