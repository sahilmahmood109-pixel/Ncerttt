import {
  LineWiseChapter,
  LineWisePage,
  ParsedBlockSegment,
} from '../types/linewise';

const MASK_REGEX = /\{\{([^{}|]+)\|([^{}|]+)\}\}/g;

export function makeMaskKey(blockId: string, maskIndex: number): string {
  return `${blockId}::${maskIndex}`;
}

export function ensureQuestionHint(rawHint: string): string {
  const trimmed = rawHint.replace(/[{}|]/g, '').replace(/\s+/g, ' ').trim();
  if (!trimmed) return 'Recall NCERT term?';
  return trimmed.endsWith('?') ? trimmed : `${trimmed}?`;
}

/**
 * Parses `{{exact NCERT answer|short question hint?}}` tokens into plain & mask segments
 * while preserving exact raw character offsets so Edit Mode can safely rewrite plain spans.
 */
export function parseMaskedText(rawText: string): ParsedBlockSegment[] {
  const segments: ParsedBlockSegment[] = [];
  if (!rawText) return segments;

  const regex = new RegExp(MASK_REGEX.source, 'g');
  let cursor = 0;
  let maskIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(rawText)) !== null) {
    const start = match.index;
    const end = start + match[0].length;
    if (start > cursor) {
      segments.push({
        kind: 'plain',
        text: rawText.slice(cursor, start),
        rawStart: cursor,
        rawEnd: start,
      });
    }
    const answer = match[1].trim();
    const hint = ensureQuestionHint(match[2]);
    if (answer) {
      segments.push({
        kind: 'mask',
        maskIndex,
        answer,
        hint,
        rawStart: start,
        rawEnd: end,
      });
      maskIndex += 1;
    } else {
      segments.push({
        kind: 'plain',
        text: match[0],
        rawStart: start,
        rawEnd: end,
      });
    }
    cursor = end;
  }

  if (cursor < rawText.length) {
    segments.push({
      kind: 'plain',
      text: rawText.slice(cursor),
      rawStart: cursor,
      rawEnd: rawText.length,
    });
  }

  return segments;
}

/**
 * Strips `{{answer|hint?}}` wrappers so EN Audio Tutor reads pure NCERT prose verbatim.
 */
export function stripMasksForReading(rawText: string): string {
  return rawText
    .replace(MASK_REGEX, (_m, ans: string) => ans.trim())
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Updates the question hint of the Nth mask inside a block's raw text.
 */
export function updateMaskHintInText(
  rawText: string,
  targetMaskIndex: number,
  newHint: string
): string {
  const segments = parseMaskedText(rawText);
  const safeHint = ensureQuestionHint(newHint);
  let out = '';
  for (const seg of segments) {
    if (seg.kind === 'plain') {
      out += seg.text;
    } else if (seg.maskIndex === targetMaskIndex) {
      out += `{{${seg.answer}|${safeHint}}}`;
    } else {
      out += `{{${seg.answer}|${seg.hint}}}`;
    }
  }
  return out;
}

/**
 * Removes the Nth mask wrapper and restores the exact underlying NCERT plain text.
 */
export function removeMaskInText(rawText: string, targetMaskIndex: number): string {
  const segments = parseMaskedText(rawText);
  let out = '';
  for (const seg of segments) {
    if (seg.kind === 'plain') {
      out += seg.text;
    } else if (seg.maskIndex === targetMaskIndex) {
      out += seg.answer;
    } else {
      out += `{{${seg.answer}|${seg.hint}}}`;
    }
  }
  return out;
}

/**
 * Wraps a raw plain-text character range `[rawStart, rawEnd)` inside a block into `{{phrase|hint?}}`.
 * Guards against overlapping existing masks or empty whitespace selections.
 */
export function wrapPlainRangeAsMask(
  rawText: string,
  rawStart: number,
  rawEnd: number,
  hint: string
): string | null {
  if (rawStart < 0 || rawEnd > rawText.length || rawStart >= rawEnd) return null;
  const rawSlice = rawText.slice(rawStart, rawEnd);
  if (rawSlice.includes('{{') || rawSlice.includes('}}') || rawSlice.includes('|')) {
    return null;
  }

  // Trim leading/trailing whitespace outside the mask so spacing stays natural
  const leadingWs = rawSlice.match(/^\s*/)?.[0].length ?? 0;
  const trailingWs = rawSlice.match(/\s*$/)?.[0].length ?? 0;
  const adjStart = rawStart + leadingWs;
  const adjEnd = rawEnd - trailingWs;
  if (adjStart >= adjEnd) return null;

  const phrase = rawText.slice(adjStart, adjEnd);
  if (phrase.length < 1) return null;

  const safeHint = ensureQuestionHint(hint);
  return `${rawText.slice(0, adjStart)}{{${phrase}|${safeHint}}}${rawText.slice(adjEnd)}`;
}

/**
 * Splits a plain segment into clickable word/whitespace tokens with exact raw offsets for Edit Mode.
 */
export interface ClickableWordToken {
  text: string;
  isWord: boolean;
  rawStart: number;
  rawEnd: number;
}

export function tokenizePlainSegment(
  text: string,
  baseRawOffset: number
): ClickableWordToken[] {
  const tokens: ClickableWordToken[] = [];
  const regex = /(\s+|[^\s]+)/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const piece = match[0];
    const start = baseRawOffset + match.index;
    const end = start + piece.length;
    const isWord = /[A-Za-z0-9]/.test(piece);
    tokens.push({ text: piece, isWord, rawStart: start, rawEnd: end });
  }
  return tokens;
}

export function getPageMaskKeys(page: LineWisePage): string[] {
  const keys: string[] = [];
  for (const block of page.blocks) {
    const segs = parseMaskedText(block.text);
    for (const seg of segs) {
      if (seg.kind === 'mask') {
        keys.push(makeMaskKey(block.id, seg.maskIndex));
      }
    }
  }
  return keys;
}

export function getChapterMaskStats(
  chapter: LineWiseChapter,
  revealedSet: Set<string>
): { totalMasks: number; revealedMasks: number; percent: number } {
  let totalMasks = 0;
  let revealedMasks = 0;
  for (const page of chapter.pages) {
    const keys = getPageMaskKeys(page);
    totalMasks += keys.length;
    for (const k of keys) {
      if (revealedSet.has(k)) revealedMasks += 1;
    }
  }
  const percent = totalMasks > 0 ? Math.round((revealedMasks / totalMasks) * 100) : 0;
  return { totalMasks, revealedMasks, percent };
}

export function getPageMaskStats(
  page: LineWisePage,
  revealedSet: Set<string>
): { totalMasks: number; revealedMasks: number; percent: number } {
  const keys = getPageMaskKeys(page);
  let revealedMasks = 0;
  for (const k of keys) {
    if (revealedSet.has(k)) revealedMasks += 1;
  }
  const percent = keys.length > 0 ? Math.round((revealedMasks / keys.length) * 100) : 0;
  return { totalMasks: keys.length, revealedMasks, percent };
}

/**
 * Applies user's saved per-block custom mask edits onto a chapter cleanly without mutating the source.
 */
export function applyBlockOverridesToChapter(
  chapter: LineWiseChapter,
  blockOverrides: Record<string, string>
): LineWiseChapter {
  const keys = Object.keys(blockOverrides);
  if (keys.length === 0) return chapter;
  return {
    ...chapter,
    pages: chapter.pages.map((page) => ({
      ...page,
      blocks: page.blocks.map((block) =>
        typeof blockOverrides[block.id] === 'string'
          ? { ...block, text: blockOverrides[block.id] }
          : block
      ),
    })),
  };
}
