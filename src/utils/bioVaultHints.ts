import type { BioVaultEntry } from '../data/bioVaultData';

export interface BioVaultQuestionFrame {
  /** Short category eyebrow e.g. "Q · NCERT EXAMPLES" */
  badge: string;
  /** Natural NEET question stem shown above/around the core prompt */
  questionLead: string;
  /** Core focus text (Topic, Year, Scientist, Structure, or Reverse Clue) */
  focusText: string;
  /** Optional subtle trailing question mark / qualifier */
  questionTail?: string;
}

export interface BioVaultHintSet {
  /** Level 1 hint: chapter, count, unit, era, or initials cue */
  clueHint: string;
  /** Level 2 hint: fill-in-the-blank / first-letter masked answer */
  blankHint: string;
}

const STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'of',
  'in',
  'on',
  'at',
  'to',
  'for',
  'by',
  'as',
  'or',
  'and',
  'is',
  'are',
  'was',
  'were',
  'be',
  'with',
  'from',
  'that',
  'this',
  'into',
  'its',
  'their',
  'who',
  'which',
  'not',
  'per',
  'up',
  'than',
  'about',
  'over',
  'under',
  'only',
  'all',
  'via',
  'most',
  'more',
  'less',
  'like',
  'also',
  'such',
  'both',
  'same',
  'two',
  'one',
  'first',
]);

/**
 * Turns a phrase into a clean first-letter fill-in-the-blank hint while keeping
 * punctuation, parentheses, units, and short connector words readable.
 */
export function maskWordsToBlanks(text: string, revealChars = 2): string {
  // Mask numbers first so quantitative measurements become "___ µm" / "___ cm"
  const numMasked = text.replace(/\b\d+(?:[.,–\-]\d+)?(?:\s*[x×]\s*10\^[-+]?\d+)?\b/g, (m) => {
    // Keep very small single digits inside formulas like C4, H2O, N2, 70S untouched if attached to letters
    return '_'.repeat(Math.min(4, Math.max(2, m.length)));
  });

  // Mask content words while preserving connector words & units
  const UNIT_WORDS = new Set([
    'µm',
    'nm',
    'mm',
    'cm',
    'm',
    'g',
    'kg',
    'Da',
    'kb',
    'bp',
    'ft',
    'yrs',
    'min',
    'BYA',
    'L',
    'g/L',
    'pH',
  ]);

  return numMasked.replace(/[A-Za-z][A-Za-z'–-]*/g, (word) => {
    if (UNIT_WORDS.has(word)) return word;
    const lower = word.toLowerCase();
    if (word.length <= 2 || STOP_WORDS.has(lower)) return word;
    const keep = word.length <= 4 ? 1 : revealChars;
    const prefix = word.slice(0, keep);
    const hiddenLen = Math.min(6, Math.max(2, word.length - keep));
    return `${prefix}${'_'.repeat(hiddenLen)}`;
  });
}

/**
 * Generates an inline fill-in-the-blank hint for a single granular sub-fact value.
 */
export function buildSubFactHint(value: string): string {
  const commaCount = value.split(',').length;
  const masked = maskWordsToBlanks(value, 2);
  if (commaCount >= 2) {
    return `${commaCount} items · ${masked}`;
  }
  return masked;
}

/**
 * Builds a natural NEET-style question framing for every Bio Vault card.
 */
export function buildQuestionFrame(
  entry: BioVaultEntry,
  reverseMode: boolean
): BioVaultQuestionFrame {
  if (!reverseMode) {
    switch (entry.part) {
      case 'examples':
        return {
          badge: 'Q · NCERT EXAMPLES',
          questionLead: 'Recall the exact NCERT Biology examples for:',
          focusText: entry.prompt,
        };
      case 'years':
        return {
          badge: 'Q · TIMELINE MILESTONE',
          questionLead: 'What important NCERT Biology discovery or event occurred in:',
          focusText: entry.prompt,
          questionTail: '?',
        };
      case 'scientists':
        return {
          badge: 'Q · SCIENTIST & CONTRIBUTION',
          questionLead: 'What is the key NCERT Biology contribution of:',
          focusText: entry.prompt,
          questionTail: '?',
        };
      case 'shapes-sizes':
        return {
          badge: entry.subpart === 'sizes' ? 'Q · EXACT MEASUREMENT' : 'Q · MORPHOLOGICAL SHAPE',
          questionLead:
            entry.subpart === 'sizes'
              ? 'What is the exact NCERT size / measurement of:'
              : 'What shape(s) does NCERT describe for:',
          focusText: entry.prompt,
          questionTail: '?',
        };
    }
  }

  // Reverse Quiz Mode
  switch (entry.part) {
    case 'examples':
      return {
        badge: 'REVERSE Q · IDENTIFY CATEGORY',
        questionLead: 'Which NCERT topic or biological group do these examples belong to?',
        focusText: entry.answer,
      };
    case 'years':
      return {
        badge: 'REVERSE Q · RECALL YEAR',
        questionLead: 'In which exact year or era did this NCERT milestone happen?',
        focusText: entry.answer,
      };
    case 'scientists':
      return {
        badge: 'REVERSE Q · NAME THE SCIENTIST',
        questionLead: 'Which NCERT scientist(s) are credited with this contribution?',
        focusText: entry.answer,
      };
    case 'shapes-sizes':
      return {
        badge:
          entry.subpart === 'sizes'
            ? 'REVERSE Q · MATCH MEASUREMENT'
            : 'REVERSE Q · MATCH SHAPE',
        questionLead:
          entry.subpart === 'sizes'
            ? 'Which NCERT structure or organism has this exact size / measurement?'
            : 'Which NCERT structure or group has this described shape?',
        focusText: entry.answer,
      };
  }
}

function extractUnitsCue(text: string): string[] {
  const found = new Set<string>();
  const matches = text.match(
    /\b(?:µm|nm|mm|cm|metres?|m\b|feet|ft|g\/L|g\b|Da|Daltons|kb|bp|million|billion|BYA|hours?|min|yrs?|years?|litres?|times|nucleotides|%)/g
  );
  if (matches) {
    for (const m of matches) found.add(m);
  }
  return Array.from(found).slice(0, 3);
}

function extractInitials(name: string): string {
  const cleaned = name.replace(/\([^)]*\)/g, '').trim();
  const segments = cleaned.split(/\s*(?:&|,|and)\s*/i).filter(Boolean);
  return segments
    .map((person) =>
      person
        .trim()
        .split(/\s+/)
        .map((w) => (w[0] ? `${w[0].toUpperCase()}.` : ''))
        .join(' ')
    )
    .join(' & ');
}

function buildYearHint1(year: string, chapterRef: string): string {
  const fourDigit = year.match(/\b(1[6-9]\d\d|20\d\d)\b/);
  if (fourDigit) {
    const yrNum = parseInt(fourDigit[1], 10);
    const decade = Math.floor(yrNum / 10) * 10;
    const century = Math.floor(yrNum / 100) + 1;
    const suffix = century === 21 ? 'st' : century === 20 ? 'th' : 'th';
    return `${century}${suffix} century (${decade}s) · Source: ${chapterRef}`;
  }
  if (/BYA/i.test(year)) {
    return `Geological timescale (Billion Years Ago) · Source: ${chapterRef}`;
  }
  if (/yrs ago/i.test(year)) {
    return `Ancient seed dormancy record (thousands of years ago) · Source: ${chapterRef}`;
  }
  return `Era / decade milestone · Source: ${chapterRef}`;
}

function buildYearBlankHint(year: string): string {
  // Mask last two digits of 4-digit years: 1953 -> 19 _ _
  if (/\b\d{4}\b/.test(year)) {
    return year.replace(/\b(\d{2})\d{2}\b/g, '$1__');
  }
  return year.replace(/\d/g, '_');
}

/**
 * Generates 2 progressive, spoiler-safe hints for any Bio Vault card.
 */
export function buildCardHints(entry: BioVaultEntry, reverseMode: boolean): BioVaultHintSet {
  const classTag =
    entry.classLevel === 'both'
      ? 'Class XI & XII'
      : entry.classLevel === 11
      ? 'Class XI'
      : 'Class XII';

  if (reverseMode) {
    // Reverse target is `entry.prompt`
    if (entry.part === 'years') {
      return {
        clueHint: buildYearHint1(entry.prompt, entry.chapterRef),
        blankHint: `Year pattern: ${buildYearBlankHint(entry.prompt)}`,
      };
    }

    if (entry.part === 'scientists') {
      const cleaned = entry.prompt.replace(/\([^)]*\)/g, '').trim();
      const peopleCount = cleaned.split(/\s*(?:&|,)\s*/).filter(Boolean).length;
      return {
        clueHint: `Initials: ${extractInitials(entry.prompt)} (${peopleCount} ${
          peopleCount === 1 ? 'scientist' : 'scientists'
        }) · ${entry.chapterRef}`,
        blankHint: maskWordsToBlanks(cleaned, 2),
      };
    }

    // Reverse examples or shapes-sizes -> guessing the Topic / Structure
    const words = entry.prompt.split(/\s+/).filter(Boolean);
    return {
      clueHint: `${classTag} · ${entry.chapterRef} · ${words.length} ${
        words.length === 1 ? 'word' : 'words'
      } starting with "${entry.prompt.slice(0, 2)}..."`,
      blankHint: maskWordsToBlanks(entry.prompt, 2),
    };
  }

  // Standard mode: guessing `entry.answer`
  const units = extractUnitsCue(entry.answer);
  const subCount = entry.facts?.length ?? 0;

  if (entry.part === 'examples') {
    if (subCount >= 2) {
      const labels = entry.facts!
        .map((f) => f.label)
        .filter(Boolean)
        .slice(0, 4);
      const labelCue =
        labels.length > 0 ? `Covers: ${labels.join(', ')}${subCount > 4 ? '...' : ''}` : `${subCount} sub-groups`;
      return {
        clueHint: `${entry.chapterRef} · ${subCount} sub-parts (${labelCue})`,
        blankHint: maskWordsToBlanks(entry.answer, 2),
      };
    }
    const commaItems = entry.answer.split(',').length;
    return {
      clueHint: `${entry.chapterRef} · Recall ${commaItems} NCERT ${
        commaItems === 1 ? 'entry' : 'examples'
      }`,
      blankHint: maskWordsToBlanks(entry.answer, 2),
    };
  }

  if (entry.part === 'years') {
    const keywordMatches = entry.answer
      .replace(/[^A-Za-z0-9\s-]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 6 && !STOP_WORDS.has(w.toLowerCase()));
    const starts = Array.from(new Set(keywordMatches.slice(0, 3).map((w) => `${w.slice(0, 2)}…`)));
    return {
      clueHint: `${classTag} · ${entry.chapterRef}${
        starts.length > 0 ? ` · Key terms start with: ${starts.join(', ')}` : ''
      }`,
      blankHint: maskWordsToBlanks(entry.answer, 2),
    };
  }

  if (entry.part === 'scientists') {
    const yearInText = entry.answer.match(/\b(1[6-9]\d\d|20\d\d)\b/);
    return {
      clueHint: `${classTag} · ${entry.chapterRef}${
        yearInText ? ` · Key year linked: ${yearInText[1]}` : ''
      }${subCount >= 2 ? ` · ${subCount} major contributions` : ''}`,
      blankHint: maskWordsToBlanks(entry.answer, 2),
    };
  }

  // Shapes & Sizes
  if (entry.subpart === 'sizes') {
    return {
      clueHint: `${entry.chapterRef} · ${
        units.length > 0
          ? `Units used in NCERT: ${units.join(', ')}`
          : 'Qualitative / comparative NCERT size'
      }`,
      blankHint: maskWordsToBlanks(entry.answer, 2),
    };
  }

  // Shapes
  const shapeDescriptors = entry.answer.match(
    /\b[a-zA-Z]+-shaped\b|\bspherical\b|\bcylindrical\b|\bhelical\b|\bglobular\b|\boval\b|\bround\b|\belongated\b|\bbranched\b|\bamoeboid\b|\bpyriform\b|\bpolygonal\b|\bsigmoid\b|\btriangular\b/gi
  );
  const shapeCount = shapeDescriptors ? new Set(shapeDescriptors.map((s) => s.toLowerCase())).size : 0;
  return {
    clueHint: `${entry.chapterRef} · ${
      shapeCount > 0
        ? `Think of ${shapeCount} NCERT shape ${shapeCount === 1 ? 'descriptor' : 'descriptors'}`
        : 'Recall exact NCERT morphological form'
    }`,
    blankHint: maskWordsToBlanks(entry.answer, 2),
  };
}
