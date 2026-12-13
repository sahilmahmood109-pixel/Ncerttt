import { CHAPTER_BY_ID } from '../data';
import {
  AR_STANDARD_OPTIONS,
  SectionType,
  TF_OPTIONS,
} from '../types/ncert';

export type BulkInputFormat = 'auto' | 'text' | 'json' | 'csv';

export interface ParsedBulkQuestionItem {
  localId: string;
  chapterId: string;
  section: SectionType;
  prompt: string;
  assertion: string;
  reason: string;
  options: string[];
  correctIndex: number;
  ncertRef: string;
  explanation: string;
  errors: string[];
}

export interface BulkParseResult {
  detectedFormat: 'text' | 'json' | 'csv';
  items: ParsedBulkQuestionItem[];
  parseError: string | null;
}

const VALID_SECTIONS: SectionType[] = ['mcq', 'liners', 'ar', 'pyq', 'module'];

function normalizeSection(raw: unknown, fallback: SectionType): SectionType {
  if (typeof raw !== 'string') return fallback;
  const val = raw.trim().toLowerCase();
  if (val === 'mcq' || val === 'mcqs') return 'mcq';
  if (val === 'liners' || val === 'liner' || val === 'tf' || val === 't/f' || val === 'true/false') {
    return 'liners';
  }
  if (val === 'ar' || val === 'assertion-reason' || val === 'assertion_reason') return 'ar';
  if (val === 'pyq' || val === 'pyqs') return 'pyq';
  if (val === 'module' || val === 'sahil module' || val === 'sahil suggested module') return 'module';
  return VALID_SECTIONS.includes(val as SectionType) ? (val as SectionType) : fallback;
}

function parseAnswerIndex(raw: unknown, section: SectionType, options: string[]): number {
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    const n = Math.round(raw);
    if (n >= 0 && n < options.length) return n;
    if (n >= 1 && n <= options.length) return n - 1;
    return 0;
  }

  if (typeof raw === 'boolean') {
    return raw ? 0 : 1;
  }

  if (typeof raw === 'string') {
    const cleaned = raw
      .trim()
      .replace(/^(?:ans|answer|correct|key)\s*[:=-]?\s*/i, '')
      .replace(/^[(\[]\s*([a-d1-4tf])\s*[)\]]$/i, '$1')
      .trim();

    const upper = cleaned.toUpperCase();
    if (section === 'liners') {
      if (upper === 'T' || upper === 'TRUE' || upper === 'A' || upper === '1' || upper.startsWith('TRUE')) {
        return 0;
      }
      if (upper === 'F' || upper === 'FALSE' || upper === 'B' || upper === '2' || upper.startsWith('FALSE')) {
        return 1;
      }
    }

    if (upper === 'A' || upper === '(A)' || upper === 'OPTION A' || upper === '1') return 0;
    if (upper === 'B' || upper === '(B)' || upper === 'OPTION B' || upper === '2') return 1;
    if (upper === 'C' || upper === '(C)' || upper === 'OPTION C' || upper === '3') return 2;
    if (upper === 'D' || upper === '(D)' || upper === 'OPTION D' || upper === '4') return 3;

    // Match letter inside string like "(B) Guard cells"
    const letterMatch = cleaned.match(/^[(\[]?\s*([A-Da-d])\s*[)\].:-]/);
    if (letterMatch) {
      const idx = letterMatch[1].toUpperCase().charCodeAt(0) - 65;
      if (idx >= 0 && idx < options.length) return idx;
    }

    // Exact match against option text
    const exactIdx = options.findIndex(
      (opt) => opt.trim().toLowerCase() === cleaned.toLowerCase()
    );
    if (exactIdx !== -1) return exactIdx;
  }

  return 0;
}

export function validateParsedQuestionItem(
  item: Omit<ParsedBulkQuestionItem, 'errors'>
): ParsedBulkQuestionItem {
  const errors: string[] = [];

  const section = item.section;
  let prompt = item.prompt.trim().slice(0, 2000);
  const assertion = item.assertion.trim().slice(0, 1000);
  const reason = item.reason.trim().slice(0, 1000);

  if (section === 'ar') {
    if (!assertion) errors.push('Missing Assertion (A)');
    if (!reason) errors.push('Missing Reason (R)');
    if (!prompt && (assertion || reason)) {
      prompt = `Assertion (A): ${assertion}\nReason (R): ${reason}`.slice(0, 2000);
    }
  } else if (!prompt) {
    errors.push('Missing question statement');
  }

  let options: string[];
  if (section === 'liners') {
    options = [...TF_OPTIONS];
  } else if (section === 'ar' && (item.options.length < 4 || item.options.every((o) => !o.trim()))) {
    options = [...AR_STANDARD_OPTIONS];
  } else {
    options = item.options.map((o) => o.trim().slice(0, 600));
  }

  if (section !== 'liners') {
    if (options.length < 2 || options.length > 4) {
      errors.push('Must have between 2 and 4 options');
    } else if (options.some((o) => !o)) {
      errors.push('One or more options are empty');
    }
  }

  const maxIdx = Math.max(0, options.length - 1);
  const correctIndex =
    item.correctIndex >= 0 && item.correctIndex <= maxIdx ? item.correctIndex : 0;

  if (!CHAPTER_BY_ID[item.chapterId]) {
    errors.push(`Unknown chapter ID "${item.chapterId}"`);
  }

  return {
    ...item,
    prompt,
    assertion: section === 'ar' ? assertion : '',
    reason: section === 'ar' ? reason : '',
    options,
    correctIndex,
    ncertRef: item.ncertRef.trim().slice(0, 240),
    explanation: item.explanation.trim().slice(0, 3000),
    errors,
  };
}

function parseJsonQuestions(
  rawText: string,
  defaultChapterId: string,
  defaultSection: SectionType
): BulkParseResult {
  try {
    const parsed = JSON.parse(rawText);
    const list: unknown[] = Array.isArray(parsed)
      ? parsed
      : parsed && typeof parsed === 'object' && Array.isArray((parsed as { questions?: unknown[] }).questions)
      ? (parsed as { questions: unknown[] }).questions
      : [parsed];

    if (list.length === 0) {
      return {
        detectedFormat: 'json',
        items: [],
        parseError: 'JSON array is empty.',
      };
    }

    const items: ParsedBulkQuestionItem[] = list.map((entry, idx) => {
      const obj = (entry && typeof entry === 'object' ? entry : {}) as Record<string, unknown>;
      const section = normalizeSection(obj.section ?? obj.type, defaultSection);
      const rawChapter = typeof obj.chapterId === 'string' && CHAPTER_BY_ID[obj.chapterId.trim()]
        ? obj.chapterId.trim()
        : defaultChapterId;

      const assertion = String(obj.assertion ?? obj.A ?? '').trim();
      const reason = String(obj.reason ?? obj.R ?? '').trim();
      const prompt = String(
        obj.prompt ?? obj.question ?? obj.statement ?? obj.text ?? ''
      ).trim();

      let options: string[] = [];
      if (section === 'liners') {
        options = [...TF_OPTIONS];
      } else if (Array.isArray(obj.options) && obj.options.length >= 2) {
        options = obj.options.slice(0, 4).map((o) => String(o ?? '').trim());
      } else if (
        obj.optionA !== undefined ||
        obj.optionB !== undefined ||
        obj.a !== undefined ||
        obj.A !== undefined
      ) {
        options = [
          String(obj.optionA ?? obj.a ?? '').trim(),
          String(obj.optionB ?? obj.b ?? '').trim(),
          String(obj.optionC ?? obj.c ?? '').trim(),
          String(obj.optionD ?? obj.d ?? '').trim(),
        ];
      } else if (section === 'ar') {
        options = [...AR_STANDARD_OPTIONS];
      } else {
        options = ['', '', '', ''];
      }

      const rawAns =
        obj.correctIndex ??
        obj.answer ??
        obj.correctAnswer ??
        obj.correct ??
        obj.ans ??
        obj.key ??
        0;
      const correctIndex = parseAnswerIndex(rawAns, section, options);

      const ncertRef = String(obj.ncertRef ?? obj.ref ?? obj.reference ?? obj.ncert ?? '').trim();
      const explanation = String(
        obj.explanation ?? obj.exp ?? obj.solution ?? obj.rationale ?? ''
      ).trim();

      return validateParsedQuestionItem({
        localId: `bulk-json-${idx}-${Date.now()}`,
        chapterId: rawChapter,
        section,
        prompt,
        assertion,
        reason,
        options,
        correctIndex,
        ncertRef,
        explanation,
      });
    });

    return {
      detectedFormat: 'json',
      items,
      parseError: null,
    };
  } catch (err) {
    return {
      detectedFormat: 'json',
      items: [],
      parseError:
        err instanceof Error ? `Invalid JSON: ${err.message}` : 'Could not parse JSON input.',
    };
  }
}

function splitCsvRows(text: string, delimiter: string): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentCell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        currentCell += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === delimiter) {
        currentRow.push(currentCell.trim());
        currentCell = '';
      } else if (ch === '\n' || (ch === '\r' && next === '\n')) {
        if (ch === '\r') i++;
        currentRow.push(currentCell.trim());
        if (currentRow.some((c) => c.length > 0)) {
          rows.push(currentRow);
        }
        currentRow = [];
        currentCell = '';
      } else {
        currentCell += ch;
      }
    }
  }

  currentRow.push(currentCell.trim());
  if (currentRow.some((c) => c.length > 0)) {
    rows.push(currentRow);
  }
  return rows;
}

function parseCsvQuestions(
  rawText: string,
  defaultChapterId: string,
  defaultSection: SectionType
): BulkParseResult {
  const firstLine = rawText.trim().split(/\r?\n/)[0] ?? '';
  const delimiter = firstLine.includes('\t') ? '\t' : ',';
  const rows = splitCsvRows(rawText.trim(), delimiter);

  if (rows.length === 0) {
    return {
      detectedFormat: 'csv',
      items: [],
      parseError: 'CSV input is empty.',
    };
  }

  const headerCandidate = rows[0].map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
  const hasHeader = headerCandidate.some((h) =>
    [
      'prompt',
      'question',
      'statement',
      'assertion',
      'optiona',
      'answer',
      'correct',
      'correctindex',
      'explanation',
    ].includes(h)
  );

  const headers = hasHeader ? headerCandidate : [];
  const dataRows = hasHeader ? rows.slice(1) : rows;

  const items: ParsedBulkQuestionItem[] = dataRows.map((cols, idx) => {
    const getCol = (names: string[], fallbackIdx?: number): string => {
      if (hasHeader) {
        for (const name of names) {
          const colIdx = headers.indexOf(name);
          if (colIdx !== -1 && cols[colIdx] !== undefined) {
            return cols[colIdx];
          }
        }
        return '';
      }
      return fallbackIdx !== undefined ? cols[fallbackIdx] ?? '' : '';
    };

    const section = normalizeSection(getCol(['section', 'type']), defaultSection);
    const rawCh = getCol(['chapterid', 'chapter']);
    const chapterId = rawCh && CHAPTER_BY_ID[rawCh] ? rawCh : defaultChapterId;

    let prompt = '';
    let assertion = '';
    let reason = '';
    let options: string[] = [];
    let rawAnswer = '';
    let ncertRef = '';
    let explanation = '';

    if (hasHeader) {
      prompt = getCol(['prompt', 'question', 'statement']);
      assertion = getCol(['assertion', 'assertiona', 'a']);
      reason = getCol(['reason', 'reasonr', 'r']);
      if (section === 'liners') {
        options = [...TF_OPTIONS];
      } else if (section === 'ar') {
        const optA = getCol(['optiona', 'opta']);
        options = optA
          ? [
              optA,
              getCol(['optionb', 'optb']),
              getCol(['optionc', 'optc']),
              getCol(['optiond', 'optd']),
            ]
          : [...AR_STANDARD_OPTIONS];
      } else {
        options = [
          getCol(['optiona', 'opta', 'a']),
          getCol(['optionb', 'optb', 'b']),
          getCol(['optionc', 'optc', 'c']),
          getCol(['optiond', 'optd', 'd']),
        ];
      }
      rawAnswer = getCol(['answer', 'ans', 'correct', 'correctanswer', 'correctindex', 'key']);
      ncertRef = getCol(['ncertref', 'ref', 'ncert', 'reference']);
      explanation = getCol(['explanation', 'exp', 'solution']);
    } else {
      // Positional fallback based on section
      if (section === 'liners') {
        prompt = cols[0] ?? '';
        options = [...TF_OPTIONS];
        rawAnswer = cols[1] ?? 'True';
        ncertRef = cols[2] ?? '';
        explanation = cols[3] ?? '';
      } else if (section === 'ar') {
        assertion = cols[0] ?? '';
        reason = cols[1] ?? '';
        options = [...AR_STANDARD_OPTIONS];
        rawAnswer = cols[2] ?? 'A';
        ncertRef = cols[3] ?? '';
        explanation = cols[4] ?? '';
      } else {
        prompt = cols[0] ?? '';
        options = [cols[1] ?? '', cols[2] ?? '', cols[3] ?? '', cols[4] ?? ''];
        rawAnswer = cols[5] ?? 'A';
        ncertRef = cols[6] ?? '';
        explanation = cols[7] ?? '';
      }
    }

    const correctIndex = parseAnswerIndex(rawAnswer, section, options);

    return validateParsedQuestionItem({
      localId: `bulk-csv-${idx}-${Date.now()}`,
      chapterId,
      section,
      prompt,
      assertion,
      reason,
      options,
      correctIndex,
      ncertRef,
      explanation,
    });
  });

  return {
    detectedFormat: 'csv',
    items,
    parseError: items.length === 0 ? 'No valid rows found in CSV.' : null,
  };
}

function parsePlainTextBlock(
  block: string,
  idx: number,
  defaultChapterId: string,
  defaultSection: SectionType
): ParsedBulkQuestionItem {
  const lines = block
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  let section = defaultSection;
  let assertion = '';
  let reason = '';
  const promptLines: string[] = [];
  const optionMap: Record<number, string> = {};
  let explicitAnswer: string | null = null;
  let starredOptionIdx: number | null = null;
  let ncertRef = '';
  const explanationLines: string[] = [];
  let inExplanation = false;

  // Auto-detect AR if block has Assertion / Reason prefixes
  if (
    lines.some((l) => /^assertion\s*(\(a\))?\s*[:.-]/i.test(l)) &&
    lines.some((l) => /^reason\s*(\(r\))?\s*[:.-]/i.test(l))
  ) {
    section = 'ar';
  }

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];

    // Strip leading Q1. / 1. / 1) on the very first line of a block
    if (i === 0) {
      line = line.replace(/^(?:Q(?:uestion)?\s*\d+|\d+)\s*[.):-]\s*/i, '').trim();
    }

    // Check Answer line
    const ansMatch = line.match(
      /^(?:ans(?:wer)?|correct(?:\s*ans(?:wer)?)?|key)\s*[:=-]\s*(.+)$/i
    );
    if (ansMatch) {
      explicitAnswer = ansMatch[1].trim();
      inExplanation = false;
      continue;
    }

    // Check NCERT Ref line
    const refMatch = line.match(/^(?:ref(?:erence)?|ncert(?:\s*ref)?|source)\s*[:=-]\s*(.+)$/i);
    if (refMatch) {
      ncertRef = refMatch[1].trim();
      inExplanation = false;
      continue;
    }

    // Check Explanation line
    const expMatch = line.match(/^(?:exp(?:lanation)?|sol(?:ution)?|hint)\s*[:=-]\s*(.*)$/i);
    if (expMatch) {
      inExplanation = true;
      if (expMatch[1].trim()) {
        explanationLines.push(expMatch[1].trim());
      }
      continue;
    }

    if (inExplanation) {
      explanationLines.push(line);
      continue;
    }

    // Check Assertion / Reason lines
    const assertionMatch = line.match(/^assertion\s*(?:\(a\))?\s*[:.-]\s*(.+)$/i);
    if (assertionMatch) {
      assertion = assertionMatch[1].trim();
      continue;
    }
    const reasonMatch = line.match(/^reason\s*(?:\(r\))?\s*[:.-]\s*(.+)$/i);
    if (reasonMatch) {
      reason = reasonMatch[1].trim();
      continue;
    }

    // Check inline options e.g. "(A) Opt1 (B) Opt2 (C) Opt3 (D) Opt4" on a single line
    const inlineOptionMatches = [
      ...line.matchAll(/(?:^|\s)(?:\(?([A-Da-d])[\).:-]|\(([1-4])\))\s*([^\n(]+?)(?=(?:\s+\(?[A-Da-d][\).:-]|\s+\([1-4]\)|$))/g),
    ];
    if (inlineOptionMatches.length >= 2) {
      for (const m of inlineOptionMatches) {
        const keyChar = (m[1] || m[2]).toUpperCase();
        const optIdx =
          keyChar >= '1' && keyChar <= '4'
            ? Number(keyChar) - 1
            : keyChar.charCodeAt(0) - 65;
        let optText = m[3].trim();
        if (optText.endsWith('*')) {
          optText = optText.replace(/\*+$/, '').trim();
          starredOptionIdx = optIdx;
        }
        optionMap[optIdx] = optText;
      }
      continue;
    }

    // Check single-line option e.g. "(A) Guard cells", "A) Guard cells", "A. Guard cells", "*B) Guard cells"
    const singleOptMatch = line.match(
      /^(\*)?\s*(?:\(([A-Da-d1-4])\)|([A-Da-d])\s*[.):-])\s*(.+)$/
    );
    if (singleOptMatch) {
      const isStarred = Boolean(singleOptMatch[1]);
      const token = (singleOptMatch[2] || singleOptMatch[3]).toUpperCase();
      const optIdx =
        token >= '1' && token <= '4' ? Number(token) - 1 : token.charCodeAt(0) - 65;
      let optText = singleOptMatch[4].trim();
      if (optText.endsWith('*')) {
        optText = optText.replace(/\*+$/, '').trim();
        starredOptionIdx = optIdx;
      }
      if (isStarred) {
        starredOptionIdx = optIdx;
      }
      optionMap[optIdx] = optText;
      continue;
    }

    // Check trailing [True] / [False] on a liner line
    if (section === 'liners') {
      const tfTrail = line.match(/^(.*?)\s*[\[(]\s*(true|false|t|f)\s*[\])]$/i);
      if (tfTrail) {
        promptLines.push(tfTrail[1].trim());
        explicitAnswer = tfTrail[2].trim();
        continue;
      }
    }

    promptLines.push(line);
  }

  const prompt = promptLines.join('\n').trim();
  let options: string[];
  if (section === 'liners') {
    options = [...TF_OPTIONS];
  } else if (section === 'ar' && Object.keys(optionMap).length < 2) {
    options = [...AR_STANDARD_OPTIONS];
  } else {
    options = [
      optionMap[0] ?? '',
      optionMap[1] ?? '',
      optionMap[2] ?? '',
      optionMap[3] ?? '',
    ];
  }

  const correctIndex =
    explicitAnswer !== null
      ? parseAnswerIndex(explicitAnswer, section, options)
      : starredOptionIdx !== null
      ? starredOptionIdx
      : 0;

  return validateParsedQuestionItem({
    localId: `bulk-txt-${idx}-${Date.now()}`,
    chapterId: defaultChapterId,
    section,
    prompt,
    assertion,
    reason,
    options,
    correctIndex,
    ncertRef,
    explanation: explanationLines.join(' ').trim(),
  });
}

function parsePlainTextQuestions(
  rawText: string,
  defaultChapterId: string,
  defaultSection: SectionType
): BulkParseResult {
  const normalized = rawText.replace(/\r\n/g, '\n').trim();
  if (!normalized) {
    return {
      detectedFormat: 'text',
      items: [],
      parseError: null,
    };
  }

  // Split by horizontal rules (---), blank lines between questions, or numbered question headers (Q1., 1., etc.)
  let blocks: string[] = [];

  if (/\n\s*---+\s*\n/.test(normalized)) {
    blocks = normalized.split(/\n\s*---+\s*\n/);
  } else if (/\n\s*\n/.test(normalized)) {
    blocks = normalized.split(/\n\s*\n+/);
  } else {
    // Split on lines starting with Q1. / 1. / 1)
    const lines = normalized.split('\n');
    let current: string[] = [];
    for (const line of lines) {
      if (/^\s*(?:Q(?:uestion)?\s*\d+|\d+)\s*[.):-]\s+/i.test(line) && current.length > 0) {
        blocks.push(current.join('\n'));
        current = [line];
      } else {
        current.push(line);
      }
    }
    if (current.length > 0) blocks.push(current.join('\n'));
  }

  const cleanBlocks = blocks.map((b) => b.trim()).filter(Boolean);
  const items = cleanBlocks.map((block, idx) =>
    parsePlainTextBlock(block, idx, defaultChapterId, defaultSection)
  );

  return {
    detectedFormat: 'text',
    items,
    parseError: null,
  };
}

export function parseBulkQuestionsInput(
  rawText: string,
  defaultChapterId: string,
  defaultSection: SectionType,
  formatHint: BulkInputFormat = 'auto'
): BulkParseResult {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return {
      detectedFormat: formatHint === 'auto' ? 'text' : formatHint,
      items: [],
      parseError: null,
    };
  }

  let effectiveFormat: 'text' | 'json' | 'csv';
  if (formatHint !== 'auto') {
    effectiveFormat = formatHint;
  } else if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    effectiveFormat = 'json';
  } else {
    const firstLine = trimmed.split(/\r?\n/)[0].toLowerCase();
    if (
      (firstLine.includes(',') || firstLine.includes('\t')) &&
      /(prompt|question|optiona|assertion|statement|answer)/.test(firstLine)
    ) {
      effectiveFormat = 'csv';
    } else {
      effectiveFormat = 'text';
    }
  }

  if (effectiveFormat === 'json') {
    return parseJsonQuestions(trimmed, defaultChapterId, defaultSection);
  }
  if (effectiveFormat === 'csv') {
    return parseCsvQuestions(trimmed, defaultChapterId, defaultSection);
  }
  return parsePlainTextQuestions(trimmed, defaultChapterId, defaultSection);
}

export function getBulkSampleTemplate(
  section: SectionType,
  format: 'text' | 'json' | 'csv'
): string {
  if (format === 'json') {
    if (section === 'liners') {
      return JSON.stringify(
        [
          {
            prompt: 'In earthworm, typhlosole is an internal median fold of dorsal wall of intestine between 26th and 35th segments.',
            answer: 'True',
            ncertRef: 'NCERT Class XI p.108',
            explanation: 'Typhlosole increases the effective area of absorption in the intestine.',
          },
          {
            prompt: 'Flame cells are the specialized excretory structures found in Annelids.',
            answer: 'False',
            ncertRef: 'NCERT Class XI p.51',
            explanation: 'Flame cells (protonephridia) occur in Platyhelminthes; Annelids possess nephridia.',
          },
        ],
        null,
        2
      );
    }
    if (section === 'ar') {
      return JSON.stringify(
        [
          {
            assertion: 'Cnidarians exhibit two basic body forms called polyp and medusa.',
            reason: 'Polyp is a sessile and cylindrical form like Adamsia, whereas medusa is umbrella-shaped and free-swimming like Aurelia.',
            answer: 'A',
            ncertRef: 'NCERT Class XI p.50',
            explanation: 'Both statements are strictly true according to NCERT and Reason defines the two forms.',
          },
        ],
        null,
        2
      );
    }
    return JSON.stringify(
      [
        {
          prompt: 'Which of the following cells in the gastric glands of stomach secrete intrinsic factor essential for absorption of vitamin B12?',
          options: [
            'Peptic (chief) cells',
            'Mucus neck cells',
            'Parietal (oxyntic) cells',
            'Goblet cells',
          ],
          answer: 'C',
          ncertRef: 'NCERT Class XI p.262',
          explanation: 'Parietal or oxyntic cells secrete HCl and intrinsic factor essential for absorption of vitamin B12.',
        },
        {
          prompt: 'Water vascular system is a distinctive characteristic feature of which phylum?',
          options: ['Porifera', 'Cnidaria', 'Echinodermata', 'Hemichordata'],
          answer: 'C',
          ncertRef: 'NCERT Class XI p.54',
          explanation: 'Echinoderms possess a water vascular system that helps in locomotion, capture and transport of food, and respiration.',
        },
      ],
      null,
      2
    );
  }

  if (format === 'csv') {
    if (section === 'liners') {
      return [
        'prompt,answer,ncertRef,explanation',
        '"In earthworm, typhlosole increases the effective area of absorption in the intestine.",True,"NCERT Class XI p.108","Typhlosole runs between the 26th and 35th segments."',
        '"All vertebrates are chordates and all chordates are vertebrates.",False,"NCERT Class XI p.55","All vertebrates are chordates, but protochordates are chordates without a vertebral column."',
      ].join('\n');
    }
    if (section === 'ar') {
      return [
        'assertion,reason,answer,ncertRef,explanation',
        '"All vertebrates are chordates but all chordates are not vertebrates.","Notochord is replaced by a cartilaginous or bony vertebral column in the adult vertebrates.",A,"NCERT Class XI p.55","Both A and R are true and R is the correct explanation of A."',
      ].join('\n');
    }
    return [
      'prompt,optionA,optionB,optionC,optionD,answer,ncertRef,explanation',
      '"Which cells secrete HCl and intrinsic factor in human gastric glands?","Peptic cells","Mucus neck cells","Parietal (oxyntic) cells","Argentaffin cells",C,"NCERT Class XI p.262","Parietal (oxyntic) cells secrete HCl and intrinsic factor for Vit B12 absorption."',
      '"Water vascular system is a distinctive feature of which phylum?","Porifera","Echinodermata","Mollusca","Annelida",B,"NCERT Class XI p.54","Water vascular system is unique to Echinodermata (not to be confused with canal system of Porifera)."',
    ].join('\n');
  }

  // Plain Text format
  if (section === 'liners') {
    return [
      'Q1. In earthworm, typhlosole increases the effective area of absorption in the intestine.',
      'Ans: True',
      'Ref: NCERT Class XI p.108',
      'Exp: Typhlosole is an internal median fold of dorsal wall of intestine.',
      '',
      'Q2. All chordates are vertebrates, but all vertebrates are not chordates.',
      'Ans: False',
      'Ref: NCERT Class XI p.55',
      'Exp: All vertebrates are chordates, but Urochordata and Cephalochordata are non-vertebrate chordates.',
    ].join('\n');
  }

  if (section === 'ar') {
    return [
      'Q1.',
      'Assertion (A): All vertebrates are chordates but all chordates are not vertebrates.',
      'Reason (R): Notochord is replaced by a cartilaginous or bony vertebral column in adult vertebrates.',
      'Ans: A',
      'Ref: NCERT Class XI p.55',
      'Exp: Both A and R are true and R directly explains why only a subset of chordates are vertebrates.',
      '',
      'Q2.',
      'Assertion (A): Platyhelminthes are called flatworms.',
      'Reason (R): They have dorso-ventrally flattened body.',
      'Ans: A',
      'Ref: NCERT Class XI p.51',
      'Exp: Dorso-ventral flattening gives them the name flatworms.',
    ].join('\n');
  }

  return [
    'Q1. Which of the following cells in the gastric glands secrete intrinsic factor essential for absorption of vitamin B12?',
    '(A) Peptic (chief) cells',
    '(B) Mucus neck cells',
    '(C) Parietal (oxyntic) cells',
    '(D) Goblet cells',
    'Ans: C',
    'Ref: NCERT Class XI p.262',
    'Exp: Parietal or oxyntic cells secrete HCl and intrinsic factor essential for absorption of vitamin B12.',
    '',
    'Q2. Water vascular system is a distinctive characteristic feature of:',
    '(A) Porifera',
    '(B) Echinodermata',
    '(C) Ctenophora',
    '(D) Hemichordata',
    'Ans: B',
    'Ref: NCERT Class XI p.54',
    'Exp: Echinoderms have an endoskeleton of calcareous ossicles and a distinctive water vascular system.',
  ].join('\n');
}
