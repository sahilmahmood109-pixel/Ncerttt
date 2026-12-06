import { PdfMaskBox, PdfMaskColor, PdfMaskSource } from '../data/biologyPdfChapters';

export interface PageWordSpan {
  index: number;
  text: string;
  norm: string;
  /** Normalized 0..1 bounding box relative to PDF page width & height */
  x: number;
  y: number;
  w: number;
  h: number;
  lineId: number;
}

export interface ExtractedPdfPageText {
  pageNumber: number;
  words: PageWordSpan[];
  plainText: string;
}

function normalizeToken(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[\u2018\u2019']/g, '')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[^a-z0-9.-]+/g, '')
    .replace(/^[.-]+|[.-]+$/g, '');
}

/**
 * Extracts normalized word-level bounding boxes (0..1) from a pdf.js PDFPageProxy
 * in natural top-to-bottom, left-to-right reading order.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function extractPageWordSpans(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pdfjsLib: any,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  page: any,
  pageNumber: number,
): Promise<ExtractedPdfPageText> {
  const viewport = page.getViewport({ scale: 1 });
  const pageW = Math.max(1, viewport.width);
  const pageH = Math.max(1, viewport.height);
  const textContent = await page.getTextContent();

  interface RawWord {
    text: string;
    norm: string;
    x: number;
    y: number;
    w: number;
    h: number;
  }

  const rawWords: RawWord[] = [];

  for (const item of textContent.items ?? []) {
    if (!item || typeof item.str !== 'string') continue;
    const str: string = item.str;
    if (!str.trim()) continue;
    if (!Array.isArray(item.transform) || item.transform.length < 6) continue;

    // Transform item matrix into viewport space (top-left origin)
    const tx = pdfjsLib.Util.transform(viewport.transform, item.transform);
    const fontHeight = Math.hypot(tx[2], tx[3]) || Math.abs(item.height || 10);
    // Filter out giant diagonal NCERT watermarks ("not to be republished")
    const angle = Math.atan2(tx[1], tx[0]);
    if (Math.abs(angle) > 0.22) continue;
    if (fontHeight > pageH * 0.08) continue;

    const itemWidth =
      typeof item.width === 'number' && item.width > 0
        ? item.width
        : Math.max(4, str.length * fontHeight * 0.5);

    const baseX = tx[4];
    // Baseline is at tx[5]; text ascends upward by ~0.82 * fontHeight and descends ~0.2 * fontHeight
    const boxTop = tx[5] - fontHeight * 0.86;
    const boxHeight = fontHeight * 1.12;

    // Split text run into individual words while preserving exact character offsets
    const totalChars = Math.max(1, str.length);
    const wordRegex = /\S+/g;
    let match: RegExpExecArray | null;
    while ((match = wordRegex.exec(str)) !== null) {
      const wordText = match[0];
      const norm = normalizeToken(wordText);
      if (!norm) continue;

      const startRatio = match.index / totalChars;
      const lenRatio = wordText.length / totalChars;

      const wx = (baseX + itemWidth * startRatio) / pageW;
      const ww = (itemWidth * lenRatio) / pageW;
      const wy = boxTop / pageH;
      const wh = boxHeight / pageH;

      if (ww <= 0.001 || wh <= 0.001) continue;
      if (wx > 1 || wy > 1 || wx + ww < 0 || wy + wh < 0) continue;

      rawWords.push({
        text: wordText,
        norm,
        x: Math.max(0, Math.min(0.995, wx)),
        y: Math.max(0, Math.min(0.995, wy)),
        w: Math.max(0.004, Math.min(1 - Math.max(0, wx), ww)),
        h: Math.max(0.008, Math.min(1 - Math.max(0, wy), wh)),
      });
    }
  }

  // Group into visual lines using vertical midpoint tolerance
  rawWords.sort((a, b) => {
    const ay = a.y + a.h * 0.5;
    const by = b.y + b.h * 0.5;
    if (Math.abs(ay - by) > 0.008) return ay - by;
    return a.x - b.x;
  });

  const words: PageWordSpan[] = [];
  let currentLineId = 0;
  let currentLineMidY = rawWords.length > 0 ? rawWords[0].y + rawWords[0].h * 0.5 : 0;

  // Cluster by line first, then sort each line strictly left-to-right
  const lines: RawWord[][] = [];
  let activeLine: RawWord[] = [];

  for (const rw of rawWords) {
    const midY = rw.y + rw.h * 0.5;
    if (activeLine.length === 0) {
      activeLine.push(rw);
      currentLineMidY = midY;
    } else if (Math.abs(midY - currentLineMidY) <= Math.max(0.009, rw.h * 0.55)) {
      activeLine.push(rw);
      currentLineMidY =
        (currentLineMidY * (activeLine.length - 1) + midY) / activeLine.length;
    } else {
      lines.push(activeLine);
      activeLine = [rw];
      currentLineMidY = midY;
    }
  }
  if (activeLine.length > 0) lines.push(activeLine);

  const lineStrings: string[] = [];
  for (const line of lines) {
    line.sort((a, b) => a.x - b.x);
    const parts: string[] = [];
    for (const rw of line) {
      words.push({
        index: words.length,
        text: rw.text,
        norm: rw.norm,
        x: rw.x,
        y: rw.y,
        w: rw.w,
        h: rw.h,
        lineId: currentLineId,
      });
      parts.push(rw.text);
    }
    lineStrings.push(parts.join(' '));
    currentLineId += 1;
  }

  return {
    pageNumber,
    words,
    plainText: lineStrings.join('\n'),
  };
}

function tokenizePhrase(phrase: string): string[] {
  return phrase
    .split(/\s+/)
    .map((t) => normalizeToken(t))
    .filter((t) => t.length > 0);
}

/**
 * Matches a phrase against extracted PDF PageWordSpans and returns tight bounding box(es).
 * If a phrase wraps across two visual lines, returns one tightly aligned box per line segment
 * so unrelated text between lines is never occluded.
 */
export function resolvePhraseToBoxes(
  phrase: string,
  words: PageWordSpan[],
  options: {
    idPrefix: string;
    page: number;
    hint?: string;
    reason?: string;
    source: PdfMaskSource;
    color: PdfMaskColor;
    occurrence?: number;
  },
): PdfMaskBox[] {
  const targetTokens = tokenizePhrase(phrase);
  if (targetTokens.length === 0 || words.length === 0) return [];

  const matches: PageWordSpan[][] = [];

  // Pass 1: Exact consecutive token match (or token-prefix/substring for hyphenated/joined words)
  for (let i = 0; i <= words.length - targetTokens.length; i++) {
    let ok = true;
    for (let j = 0; j < targetTokens.length; j++) {
      const wNorm = words[i + j].norm;
      const tNorm = targetTokens[j];
      if (wNorm === tNorm) continue;
      // Allow trailing/leading punctuation or plural/hyphen join tolerance on exact word boundary
      if (
        tNorm.length >= 3 &&
        (wNorm.includes(tNorm) || tNorm.includes(wNorm)) &&
        Math.abs(wNorm.length - tNorm.length) <= 3
      ) {
        continue;
      }
      ok = false;
      break;
    }
    if (ok) {
      const span = words.slice(i, i + targetTokens.length);
      // Guard against wildly separated accidental matches (e.g. across distant table rows)
      let contiguous = true;
      for (let k = 1; k < span.length; k++) {
        const prev = span[k - 1];
        const curr = span[k];
        if (Math.abs(curr.y - prev.y) > 0.055) {
          contiguous = false;
          break;
        }
      }
      if (contiguous) {
        matches.push(span);
      }
    }
  }

  // Pass 2: Handle PDF words split across two items (e.g., "1.7-1.8" or "Musca" + "domestica" stacked in Table 1.1 cell)
  if (matches.length === 0 && targetTokens.length >= 2) {
    const joinedTarget = targetTokens.join('');
    for (let i = 0; i < words.length; i++) {
      let acc = '';
      const span: PageWordSpan[] = [];
      for (let j = i; j < Math.min(words.length, i + targetTokens.length + 3); j++) {
        const w = words[j];
        if (span.length > 0 && Math.abs(w.y - span[span.length - 1].y) > 0.055) break;
        acc += w.norm;
        span.push(w);
        if (acc === joinedTarget) {
          matches.push(span);
          break;
        }
        if (acc.length > joinedTarget.length + 3) break;
      }
    }
  }

  // Pass 3: Column-stacked two-word match (specifically great for NCERT Table cells like "Musca\ndomestica", "Mangifera\nindica", "Triticum\naestivum")
  if (matches.length === 0 && targetTokens.length === 2) {
    const [firstTok, secondTok] = targetTokens;
    for (let i = 0; i < words.length; i++) {
      if (words[i].norm !== firstTok) continue;
      for (let j = i + 1; j < words.length; j++) {
        if (words[j].norm !== secondTok) continue;
        const dy = words[j].y - words[i].y;
        const dx = Math.abs(words[j].x - words[i].x);
        if (dy > 0 && dy < 0.045 && dx < 0.08) {
          matches.push([words[i], words[j]]);
          break;
        }
      }
    }
  }

  if (matches.length === 0) return [];

  const chosenIndex = Math.min(options.occurrence ?? 0, matches.length - 1);
  const chosenSpan = matches[chosenIndex];

  // Group matched words by lineId so multi-line phrases don't span unrelated columns
  const byLine = new Map<number, PageWordSpan[]>();
  for (const w of chosenSpan) {
    const arr = byLine.get(w.lineId) ?? [];
    arr.push(w);
    byLine.set(w.lineId, arr);
  }

  const lineGroups = Array.from(byLine.values());
  const padX = 0.004;
  const padY = 0.0025;

  // If stacked in the exact same narrow table cell (e.g., 2 short lines with nearly identical x),
  // merge into one neat cell box!
  if (lineGroups.length === 2) {
    const g0 = lineGroups[0];
    const g1 = lineGroups[1];
    const g0MinX = Math.min(...g0.map((w) => w.x));
    const g1MinX = Math.min(...g1.map((w) => w.x));
    const g0MaxX = Math.max(...g0.map((w) => w.x + w.w));
    const g1MaxX = Math.max(...g1.map((w) => w.x + w.w));
    const cellWidth = Math.max(g0MaxX, g1MaxX) - Math.min(g0MinX, g1MinX);
    if (Math.abs(g0MinX - g1MinX) < 0.05 && cellWidth < 0.22) {
      const all = [...g0, ...g1];
      const minX = Math.max(0, Math.min(...all.map((w) => w.x)) - padX);
      const minY = Math.max(0, Math.min(...all.map((w) => w.y)) - padY);
      const maxX = Math.min(1, Math.max(...all.map((w) => w.x + w.w)) + padX);
      const maxY = Math.min(1, Math.max(...all.map((w) => w.y + w.h)) + padY);
      return [
        {
          id: options.idPrefix,
          page: options.page,
          x: Math.round(minX * 10000) / 10000,
          y: Math.round(minY * 10000) / 10000,
          w: Math.round((maxX - minX) * 10000) / 10000,
          h: Math.round((maxY - minY) * 10000) / 10000,
          text: phrase,
          hint: options.hint,
          reason: options.reason,
          source: options.source,
          color: options.color,
        },
      ];
    }
  }

  return lineGroups.map((group, idx) => {
    const minX = Math.max(0, Math.min(...group.map((w) => w.x)) - padX);
    const minY = Math.max(0, Math.min(...group.map((w) => w.y)) - padY);
    const maxX = Math.min(1, Math.max(...group.map((w) => w.x + w.w)) + padX);
    const maxY = Math.min(1, Math.max(...group.map((w) => w.y + w.h)) + padY);
    return {
      id: lineGroups.length === 1 ? options.idPrefix : `${options.idPrefix}_l${idx + 1}`,
      page: options.page,
      x: Math.round(minX * 10000) / 10000,
      y: Math.round(minY * 10000) / 10000,
      w: Math.round((maxX - minX) * 10000) / 10000,
      h: Math.round((maxY - minY) * 10000) / 10000,
      text: phrase,
      hint: options.hint,
      reason: options.reason,
      source: options.source,
      color: options.color,
    };
  });
}

/**
 * Checks whether two normalized boxes overlap significantly (IoU / overlap ratio > 0.55)
 * to avoid stacking duplicate AI masks on top of existing boxes.
 */
export function boxesOverlapSignificantly(a: PdfMaskBox, b: PdfMaskBox): boolean {
  if (a.page !== b.page) return false;
  const x1 = Math.max(a.x, b.x);
  const y1 = Math.max(a.y, b.y);
  const x2 = Math.min(a.x + a.w, b.x + b.w);
  const y2 = Math.min(a.y + a.h, b.y + b.h);
  if (x2 <= x1 || y2 <= y1) return false;
  const inter = (x2 - x1) * (y2 - y1);
  const minArea = Math.min(a.w * a.h, b.w * b.h);
  return minArea > 0 && inter / minArea > 0.55;
}

export interface NormalizedHighlightRect {
  x: number;
  y: number;
  w: number;
  h: number;
  lineId: number;
}

const VOICE_HIGHLIGHT_STOP_WORDS = new Set([
  'the', 'and', 'for', 'that', 'with', 'this', 'from', 'are', 'was', 'were',
  'have', 'has', 'had', 'not', 'but', 'can', 'will', 'all', 'into', 'also',
  'they', 'their', 'them', 'these', 'those', 'which', 'what', 'when', 'where',
  'about', 'page', 'ncert', 'neet', 'biology', 'chapter', 'students', 'hello',
  'hain', 'mein', 'yahan', 'hum', 'aap', 'dekho', 'samajhte', 'bahut', 'important',
  'point', 'yaad', 'rakhna', 'iska', 'iske', 'liye', 'hota', 'hoti', 'hote',
  'karne', 'karta', 'karti', 'wala', 'wali', 'ekdam', 'direct', 'question',
  'aata', 'pooch', 'sakte', 'jaise', 'matlab', 'yani', 'bilkul', 'dhyan',
  'reprint', 'figure', 'table',
]);

function extractContentTokens(text: string): string[] {
  return tokenizePhrase(text).filter(
    (t) => t.length >= 3 && !VOICE_HIGHLIGHT_STOP_WORDS.has(t),
  );
}

export interface VisualLineSegment {
  /** 1-based sequential clean body line number (shared with Gemini prompt `[L1]`, `[L2]`, ...) */
  seqIndex: number;
  lineId: number;
  text: string;
  words: PageWordSpan[];
  tokens: Set<string>;
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  midY: number;
}

/**
 * Splits extracted PDF words into column-aware, numbered clean body visual line segments,
 * ignoring running headers/footers ("Reprint 2026-27", page numbers) and splitting across
 * wide horizontal gaps (e.g. diagram on left + paragraph column on right).
 * Both the Gemini audio prompt and the live PDF highlighter share these exact 1-based line IDs.
 */
export function extractCleanBodyVisualLines(words: PageWordSpan[]): VisualLineSegment[] {
  if (words.length === 0) return [];

  const byLine = new Map<number, PageWordSpan[]>();
  for (const w of words) {
    // Skip NCERT top header & bottom "Reprint 2026-27" footer bands
    if (w.y < 0.055 || w.y > 0.945) continue;
    const arr = byLine.get(w.lineId) ?? [];
    arr.push(w);
    byLine.set(w.lineId, arr);
  }

  const rawSegments: Omit<VisualLineSegment, 'seqIndex'>[] = [];

  for (const [lineId, lineWords] of byLine.entries()) {
    const sorted = [...lineWords].sort((a, b) => a.x - b.x);
    // Split line into horizontal clusters if gap between consecutive words > 0.065
    const clusters: PageWordSpan[][] = [];
    let current: PageWordSpan[] = [];
    for (const wd of sorted) {
      if (current.length === 0) {
        current.push(wd);
      } else {
        const prev = current[current.length - 1];
        const gap = wd.x - (prev.x + prev.w);
        if (gap > 0.065) {
          clusters.push(current);
          current = [wd];
        } else {
          current.push(wd);
        }
      }
    }
    if (current.length > 0) clusters.push(current);

    for (const cluster of clusters) {
      if (cluster.length === 0) continue;
      const text = cluster.map((w) => w.text).join(' ').replace(/\s+/g, ' ').trim();
      if (!text) continue;
      if (/^reprint\s+\d{4}/i.test(text)) continue;

      const minX = Math.min(...cluster.map((w) => w.x));
      const minY = Math.min(...cluster.map((w) => w.y));
      const maxX = Math.max(...cluster.map((w) => w.x + w.w));
      const maxY = Math.max(...cluster.map((w) => w.y + w.h));
      const tokens = new Set(
        cluster
          .map((w) => w.norm)
          .filter((t) => t.length >= 3 && !VOICE_HIGHLIGHT_STOP_WORDS.has(t)),
      );
      rawSegments.push({
        lineId,
        text,
        words: cluster,
        tokens,
        minX,
        minY,
        maxX,
        maxY,
        midY: (minY + maxY) * 0.5,
      });
    }
  }

  rawSegments.sort((a, b) =>
    Math.abs(a.midY - b.midY) > 0.01 ? a.midY - b.midY : a.minX - b.minX,
  );

  return rawSegments.map((seg, idx) => ({
    ...seg,
    seqIndex: idx + 1,
  }));
}

/**
 * Formats extracted PDF words as numbered lines `[L1] ...`, `[L2] ...`
 * so Gemini can return exact `[lineStart, lineEnd]` indices for 100% accurate live sync.
 */
export function formatNumberedPageLines(words: PageWordSpan[]): string {
  const lines = extractCleanBodyVisualLines(words);
  return lines.map((l) => `[L${l.seqIndex}] ${l.text}`).join('\n');
}

/**
 * Converts chosen VisualLineSegments to tightly-fitted, strictly non-overlapping highlight rects.
 * Whenever adjacent lines have close ascenders/descenders in overlapping X spans, their vertical
 * boundary is split at the exact midpoint with a clean gap so boxes NEVER overlap visually.
 */
function buildNonOverlappingHighlightRects(
  chosenSegments: VisualLineSegment[],
): NormalizedHighlightRect[] {
  if (chosenSegments.length === 0) return [];

  const padX = 0.005;
  const padY = 0.0012;
  const minGapY = 0.0018;

  const rects = chosenSegments
    .map((seg) => {
      const x = Math.max(0, seg.minX - padX);
      const y = Math.max(0, seg.minY - padY);
      const maxX = Math.min(1, seg.maxX + padX);
      const maxY = Math.min(1, seg.maxY + padY);
      return {
        x,
        y,
        maxX,
        maxY,
        lineId: seg.lineId,
      };
    })
    .sort((a, b) => (Math.abs(a.y - b.y) > 0.004 ? a.y - b.y : a.x - b.x));

  // Enforce strict vertical separation between any two horizontally-overlapping bands
  for (let i = 1; i < rects.length; i++) {
    const prev = rects[i - 1];
    const curr = rects[i];
    const xOverlaps = Math.min(prev.maxX, curr.maxX) - Math.max(prev.x, curr.x) > -0.01;
    if (xOverlaps && prev.maxY > curr.y - minGapY) {
      const mid = (prev.maxY + curr.y) * 0.5;
      const halfGap = minGapY * 0.5;
      const clampedPrevMaxY = Math.max(prev.y + 0.006, mid - halfGap);
      const clampedCurrY = Math.min(curr.maxY - 0.006, mid + halfGap);
      if (clampedPrevMaxY < clampedCurrY) {
        prev.maxY = clampedPrevMaxY;
        curr.y = clampedCurrY;
      } else {
        // Fallback when raw PDF boxes are unusually tall: keep crisp separation around curr.y
        prev.maxY = Math.max(prev.y + 0.006, curr.y - minGapY);
      }
    }
  }

  return rects.map((r) => ({
    x: Math.round(r.x * 10000) / 10000,
    y: Math.round(r.y * 10000) / 10000,
    w: Math.round(Math.max(0.006, r.maxX - r.x) * 10000) / 10000,
    h: Math.round(Math.max(0.006, r.maxY - r.y) * 10000) / 10000,
    lineId: r.lineId,
  }));
}

/**
 * Resolves the active Hinglish audio segment (exact lineStart..lineEnd, verbatim anchorQuote,
 * spokenText, and normalized audio progress 0..1) into clean, strictly non-overlapping
 * PDF line highlight rectangle(s).
 */
export function resolveVoiceCueToHighlightRects(
  anchorQuote: string,
  spokenText: string,
  progressFrac: number,
  words: PageWordSpan[],
  lineRange?: { lineStart?: number; lineEnd?: number },
): NormalizedHighlightRect[] {
  if (words.length === 0) return [];
  const segments = extractCleanBodyVisualLines(words);
  if (segments.length === 0) return [];

  // Pass 0 (Primary, 100% deterministic): Exact [lineStart..lineEnd] indices verified against anchorQuote
  if (
    lineRange &&
    typeof lineRange.lineStart === 'number' &&
    Number.isInteger(lineRange.lineStart) &&
    lineRange.lineStart >= 1 &&
    lineRange.lineStart <= segments.length
  ) {
    const startIdx = lineRange.lineStart;
    const rawEnd =
      typeof lineRange.lineEnd === 'number' && Number.isInteger(lineRange.lineEnd)
        ? lineRange.lineEnd
        : startIdx;
    // Cap span to at most 4 visual lines so highlight stays focused & crisp
    const endIdx = Math.max(startIdx, Math.min(segments.length, rawEnd, startIdx + 3));
    const exactSegments = segments.filter(
      (seg) => seg.seqIndex >= startIdx && seg.seqIndex <= endIdx,
    );
    if (exactSegments.length > 0) {
      // Sanity check against anchorQuote so legacy miscounted line indices gracefully fall back to Pass 1
      const qTokens = tokenizePhrase(anchorQuote);
      let lineRangeConfirmed = true;
      if (qTokens.length >= 3) {
        const rangeWordNorms = new Set(
          exactSegments.flatMap((seg) => seg.words.map((w) => w.norm)),
        );
        let hits = 0;
        for (const qt of qTokens) {
          if (rangeWordNorms.has(qt)) {
            hits += 1;
          } else if (qt.length >= 4) {
            for (const rw of rangeWordNorms) {
              if (rw.length >= 4 && (rw.includes(qt) || qt.includes(rw))) {
                hits += 0.85;
                break;
              }
            }
          }
        }
        if (hits / qTokens.length < 0.25) {
          lineRangeConfirmed = false;
        }
      }
      if (lineRangeConfirmed) {
        return buildNonOverlappingHighlightRects(exactSegments);
      }
    }
  }

  // Pass 1: Direct/fuzzy verbatim phrase match on anchorQuote against PDF words
  const quoteTokens = tokenizePhrase(anchorQuote);
  if (quoteTokens.length >= 2) {
    const expectedLinePos = Math.max(0, Math.min(1, progressFrac)) * Math.max(0, segments.length - 1);
    let bestSpan: PageWordSpan[] | null = null;
    let bestScore = 0;

    for (let i = 0; i < words.length; i++) {
      if (words[i].y < 0.055 || words[i].y > 0.945) continue;
      const firstMatch =
        words[i].norm === quoteTokens[0] ||
        (quoteTokens[0].length >= 4 &&
          (words[i].norm.includes(quoteTokens[0]) || quoteTokens[0].includes(words[i].norm)));
      if (!firstMatch) continue;

      const matched: PageWordSpan[] = [words[i]];
      let qIdx = 1;
      let wIdx = i + 1;
      let misses = 0;

      while (qIdx < quoteTokens.length && wIdx < Math.min(words.length, i + quoteTokens.length + 5)) {
        const w = words[wIdx];
        if (Math.abs(w.y - matched[matched.length - 1].y) > 0.06) break;
        const qt = quoteTokens[qIdx];
        const isHit =
          w.norm === qt ||
          (qt.length >= 4 && (w.norm.includes(qt) || qt.includes(w.norm)));
        if (isHit) {
          matched.push(w);
          qIdx++;
          wIdx++;
        } else {
          misses++;
          if (misses > 2) break;
          const nextQ = qIdx + 1 < quoteTokens.length ? quoteTokens[qIdx + 1] : '';
          if (nextQ && w.norm === nextQ) {
            matched.push(w);
            qIdx += 2;
            wIdx++;
          } else {
            wIdx++;
          }
        }
      }

      const ratio = matched.length / quoteTokens.length;
      if (matched.length >= Math.min(2, quoteTokens.length) && ratio >= 0.55) {
        // Tie-break duplicate occurrences using proximity to current audio reading progress
        const segIdx = segments.findIndex((s) => s.lineId === matched[0].lineId);
        const dist =
          segIdx >= 0 ? Math.abs(segIdx - expectedLinePos) / Math.max(1, segments.length) : 0.5;
        const combinedScore = ratio + Math.exp(-(dist * dist) / 0.25) * 0.18;
        if (combinedScore > bestScore) {
          bestScore = combinedScore;
          bestSpan = matched;
        }
      }
    }

    if (bestSpan) {
      const matchedLineIds = new Set(bestSpan.map((w) => w.lineId));
      const matchedWordsSet = new Set(bestSpan.map((w) => w.index));
      const hitSegments = segments.filter(
        (seg) =>
          matchedLineIds.has(seg.lineId) &&
          seg.words.some((w) => matchedWordsSet.has(w.index)),
      );
      if (hitSegments.length > 0) {
        return buildNonOverlappingHighlightRects(hitSegments.slice(0, 3));
      }
    }
  }

  // Pass 2: Weighted Biology keyword overlap + smooth monotonic reading-order guidance
  const queryTokens = extractContentTokens(`${anchorQuote} ${spokenText}`);
  const bodySegments = segments.filter((s) => s.words.length >= 2);
  const pool = bodySegments.length > 0 ? bodySegments : segments;
  const expectedIdx = Math.max(0, Math.min(1, progressFrac)) * Math.max(0, pool.length - 1);

  let bestIdx = Math.round(expectedIdx);
  let bestScore = -1;

  for (let i = 0; i < pool.length; i++) {
    const seg = pool[i];
    let overlap = 0;
    for (const qt of queryTokens) {
      if (seg.tokens.has(qt)) {
        overlap += qt.length >= 6 ? 2.6 : 1.6;
      } else if (qt.length >= 5) {
        for (const st of seg.tokens) {
          if (st.length >= 5 && (st.startsWith(qt.slice(0, 5)) || qt.startsWith(st.slice(0, 5)))) {
            overlap += 1.0;
            break;
          }
        }
      }
    }
    const dist = Math.abs(i - expectedIdx) / Math.max(1, pool.length);
    const posBonus = Math.exp(-(dist * dist) / 0.16) * 1.5;
    const score = overlap + posBonus;
    if (score > bestScore) {
      bestScore = score;
      bestIdx = i;
    }
  }

  const chosen: VisualLineSegment[] = [pool[bestIdx]];
  if (bestIdx + 1 < pool.length) {
    const nextSeg = pool[bestIdx + 1];
    const sameColumn = Math.abs(nextSeg.minX - pool[bestIdx].minX) < 0.08;
    const closeVertically = nextSeg.minY - pool[bestIdx].maxY < 0.025;
    const sharesKeyword = queryTokens.some((qt) => nextSeg.tokens.has(qt));
    if (sameColumn && closeVertically && sharesKeyword) {
      chosen.push(nextSeg);
    }
  }

  return buildNonOverlappingHighlightRects(chosen);
}

/**
 * Deterministic client-side cue builder used as fallback for cached legacy audio
 * or curated Ch. 1 scripts that do not carry pre-stored AI cues yet.
 */
export function buildFallbackVoiceCues(
  script: string,
  pagePlainText: string,
): Array<{ startFrac: number; endFrac: number; anchorQuote: string; spokenText: string }> {
  const cleanScript = script.replace(/\s+/g, ' ').trim();
  if (!cleanScript) return [];

  const rawSentences = cleanScript
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  const chunks: string[] = [];
  for (const sent of rawSentences) {
    if (chunks.length > 0 && chunks[chunks.length - 1].length < 85 && sent.length < 130) {
      chunks[chunks.length - 1] = `${chunks[chunks.length - 1]} ${sent}`;
    } else {
      chunks.push(sent);
    }
  }
  if (chunks.length === 0) chunks.push(cleanScript);

  const pageLines = pagePlainText
    .split(/\r?\n/)
    .map((l) => l.replace(/\s+/g, ' ').trim())
    .filter(
      (l) =>
        l.length >= 12 &&
        !/^reprint\s+\d{4}/i.test(l) &&
        !/^\d+\s+biology$/i.test(l) &&
        !/^biology\s+\d+$/i.test(l),
    );

  const lineTokens = pageLines.map((l) => new Set(extractContentTokens(l)));
  let lastLineIdx = 0;

  const weights = chunks.map((c) => {
    const pauses = (c.match(/[.!?,;:]/g) || []).length;
    return Math.max(20, c.length + pauses * 9 + 14);
  });
  const totalWeight = weights.reduce((s, w) => s + w, 0) || 1;
  let cursor = 0;

  return chunks.map((chunk, idx) => {
    const startFrac = Math.round((cursor / totalWeight) * 10000) / 10000;
    cursor += weights[idx];
    const endFrac =
      idx === chunks.length - 1 ? 1 : Math.round((cursor / totalWeight) * 10000) / 10000;

    let anchorQuote = '';
    if (pageLines.length > 0) {
      const cTokens = extractContentTokens(chunk);
      const expectedIdx =
        chunks.length > 1 ? (idx / (chunks.length - 1)) * (pageLines.length - 1) : 0;
      let bestIdx = Math.min(pageLines.length - 1, Math.round(expectedIdx));
      let bestScore = -1;

      for (let li = 0; li < pageLines.length; li++) {
        const lSet = lineTokens[li];
        let overlap = 0;
        for (const tok of cTokens) {
          if (lSet.has(tok)) overlap += tok.length >= 6 ? 2.4 : 1.5;
        }
        const dist = Math.abs(li - expectedIdx) / Math.max(1, pageLines.length);
        const posBonus = Math.exp(-(dist * dist) / 0.14) * 1.4;
        const backPenalty = li + 2 < lastLineIdx ? -0.8 : 0;
        const score = overlap + posBonus + backPenalty;
        if (score > bestScore) {
          bestScore = score;
          bestIdx = li;
        }
      }
      lastLineIdx = Math.max(lastLineIdx, bestIdx);
      anchorQuote = pageLines[bestIdx].split(/\s+/).slice(0, 9).join(' ');
    }

    return {
      startFrac,
      endFrac,
      anchorQuote,
      spokenText: chunk,
    };
  });
}

