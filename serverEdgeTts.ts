export interface EdgeSyncedBioCue {
  startFrac: number;
  endFrac: number;
  startSec: number;
  endSec: number;
  lineStart?: number;
  lineEnd?: number;
  anchorQuote: string;
  spokenText: string;
}

export interface RawGeminiBioSegment {
  lineStart?: number;
  lineEnd?: number;
  anchorQuote: string;
  spokenText: string;
}

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'that', 'with', 'this', 'from', 'are', 'was', 'were',
  'have', 'has', 'had', 'not', 'but', 'can', 'will', 'all', 'into', 'also',
  'they', 'their', 'them', 'these', 'those', 'which', 'what', 'when', 'where',
  'about', 'page', 'ncert', 'neet', 'biology', 'chapter', 'students', 'hello',
  'hain', 'mein', 'yahan', 'hum', 'aap', 'dekho', 'samajhte', 'bahut', 'important',
  'point', 'yaad', 'rakhna', 'iska', 'iske', 'liye', 'hota', 'hoti', 'hote',
  'karne', 'karta', 'karti', 'wala', 'wali', 'ekdam', 'direct', 'question',
  'aata', 'pooch', 'sakte', 'jaise', 'matlab', 'yani', 'bilkul', 'dhyan',
]);

function normalizeTextForMatch(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[\u2018\u2019']/g, '')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[^a-z0-9\s.-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenizeAll(raw: string): string[] {
  return normalizeTextForMatch(raw)
    .split(/\s+/)
    .map((t) => t.replace(/^[.-]+|[.-]+$/g, ''))
    .filter((t) => t.length >= 2);
}

function tokenizeKeywords(raw: string): string[] {
  return tokenizeAll(raw).filter((t) => t.length >= 3 && !STOP_WORDS.has(t));
}

interface ParsedNumberedLine {
  num: number;
  text: string;
  normStr: string;
  allTokens: Set<string>;
  keyTokens: Set<string>;
}

function parseNumberedLinesInput(numberedLines: string): ParsedNumberedLine[] {
  const out: ParsedNumberedLine[] = [];
  // Normalize inline "[L1] ... [L2] ..." into separate lines if newlines were collapsed upstream
  const normalizedInput = numberedLines.includes('\n')
    ? numberedLines
    : numberedLines.replace(/\s+(?=\[L\d+\]\s)/g, '\n');

  for (const rawLine of normalizedInput.split(/\r?\n/)) {
    const m = rawLine.trim().match(/^\[L(\d+)\]\s*(.+)$/);
    if (!m) continue;
    const num = Number(m[1]);
    const text = m[2].replace(/\s+/g, ' ').trim();
    if (!Number.isInteger(num) || num < 1 || !text) continue;
    out.push({
      num,
      text,
      normStr: normalizeTextForMatch(text),
      allTokens: new Set(tokenizeAll(text)),
      keyTokens: new Set(tokenizeKeywords(text)),
    });
  }
  return out;
}

function scoreWindowAgainstQuote(
  windowLines: ParsedNumberedLine[],
  quoteNorm: string,
  quoteTokens: string[],
  spokenKeywords: string[],
): { quoteCoverage: number; exactSubstr: boolean; keywordScore: number } {
  const combinedNorm = windowLines.map((l) => l.normStr).join(' ');
  const combinedAll = new Set<string>();
  const combinedKeys = new Set<string>();
  for (const l of windowLines) {
    l.allTokens.forEach((t) => combinedAll.add(t));
    l.keyTokens.forEach((t) => combinedKeys.add(t));
  }

  const exactSubstr = quoteNorm.length >= 8 && combinedNorm.includes(quoteNorm);
  let quoteHits = 0;
  for (const qt of quoteTokens) {
    if (combinedAll.has(qt)) {
      quoteHits += 1;
    } else if (qt.length >= 4) {
      for (const wt of combinedAll) {
        if (wt.length >= 4 && (wt.includes(qt) || qt.includes(wt))) {
          quoteHits += 0.85;
          break;
        }
      }
    }
  }
  const quoteCoverage = quoteTokens.length > 0 ? quoteHits / quoteTokens.length : 0;

  let keywordScore = 0;
  for (const kw of spokenKeywords) {
    if (combinedKeys.has(kw)) {
      keywordScore += kw.length >= 6 ? 2.2 : 1.3;
    } else if (kw.length >= 5) {
      for (const wk of combinedKeys) {
        if (wk.length >= 5 && (wk.startsWith(kw.slice(0, 5)) || kw.startsWith(wk.slice(0, 5)))) {
          keywordScore += 0.9;
          break;
        }
      }
    }
  }

  return { quoteCoverage, exactSubstr, keywordScore };
}

/**
 * Cross-verifies Gemini's returned [lineStart..lineEnd] against the actual [L1]..[LN] text!
 * If Gemini miscounted a line number (so anchorQuote actually lives on another line),
 * snaps lineStart..lineEnd directly to the TRUE matching lines so highlights NEVER mismatch audio.
 */
export function verifyAndSnapSegmentLines(
  rawSegments: RawGeminiBioSegment[],
  numberedLines: string,
): RawGeminiBioSegment[] {
  const parsedLines = parseNumberedLinesInput(numberedLines);
  if (parsedLines.length === 0) return rawSegments;

  const lineByNum = new Map<number, ParsedNumberedLine>();
  for (const pl of parsedLines) {
    lineByNum.set(pl.num, pl);
  }
  const maxLineNum = parsedLines[parsedLines.length - 1].num;

  let prevLineIdx = 0;
  const totalSegs = Math.max(1, rawSegments.length);

  return rawSegments.map((seg, segIdx) => {
    const quoteNorm = normalizeTextForMatch(seg.anchorQuote);
    const quoteTokens = tokenizeAll(seg.anchorQuote);
    const spokenKeywords = tokenizeKeywords(`${seg.anchorQuote} ${seg.spokenText}`);

    // 1. Check if Gemini's own [lineStart..lineEnd] genuinely matches anchorQuote
    let geminiValid = false;
    let geminiStart =
      typeof seg.lineStart === 'number' && Number.isInteger(seg.lineStart)
        ? Math.max(1, Math.min(maxLineNum, seg.lineStart))
        : undefined;
    let geminiEnd =
      geminiStart !== undefined
        ? Math.max(
            geminiStart,
            Math.min(
              maxLineNum,
              typeof seg.lineEnd === 'number' && Number.isInteger(seg.lineEnd)
                ? seg.lineEnd
                : geminiStart,
              geminiStart + 4,
            ),
          )
        : undefined;

    if (geminiStart !== undefined && geminiEnd !== undefined) {
      const targetWindow: ParsedNumberedLine[] = [];
      for (let ln = geminiStart; ln <= geminiEnd; ln++) {
        const found = lineByNum.get(ln);
        if (found) targetWindow.push(found);
      }
      if (targetWindow.length > 0) {
        const check = scoreWindowAgainstQuote(
          targetWindow,
          quoteNorm,
          quoteTokens,
          spokenKeywords,
        );
        // Trust Gemini's line range when it matches anchorQuote OR shares strong biology keywords
        if (check.exactSubstr || check.quoteCoverage >= 0.62 || (quoteTokens.length < 2 && check.keywordScore >= 2.2)) {
          geminiValid = true;
        }
      }
    }

    if (geminiValid && geminiStart !== undefined && geminiEnd !== undefined) {
      const matchedIdx = parsedLines.findIndex((l) => l.num === geminiStart);
      if (matchedIdx >= 0) prevLineIdx = Math.max(prevLineIdx, matchedIdx);
      const fallbackQuote =
        seg.anchorQuote.trim() ||
        (lineByNum.get(geminiStart)?.text.split(/\s+/).slice(0, 7).join(' ') ?? '');
      return {
        lineStart: geminiStart,
        lineEnd: geminiEnd,
        anchorQuote: fallbackQuote,
        spokenText: seg.spokenText,
      };
    }

    // 2. Otherwise, snap to the TRUE matching window on the page via anchorQuote + keywords + monotonic order
    const expectedLineIdx =
      totalSegs > 1 ? (segIdx / (totalSegs - 1)) * (parsedLines.length - 1) : 0;

    let bestStartIdx = Math.min(parsedLines.length - 1, Math.max(prevLineIdx, Math.round(expectedLineIdx)));
    let bestSpanLen = 1;
    let bestScore = -999;

    const desiredSpan =
      geminiStart !== undefined && geminiEnd !== undefined
        ? Math.max(1, Math.min(3, geminiEnd - geminiStart + 1))
        : 2;

    for (let i = 0; i < parsedLines.length; i++) {
      for (const spanLen of [1, 2, 3]) {
        if (i + spanLen > parsedLines.length) continue;
        const win = parsedLines.slice(i, i + spanLen);
        const { quoteCoverage, exactSubstr, keywordScore } = scoreWindowAgainstQuote(
          win,
          quoteNorm,
          quoteTokens,
          spokenKeywords,
        );

        const distFromExpected =
          Math.abs(i - expectedLineIdx) / Math.max(1, parsedLines.length);
        const posBonus = Math.exp(-(distFromExpected * distFromExpected) / 0.18) * 1.4;
        const backwardPenalty = i + 1 < prevLineIdx ? -1.6 : 0;
        // Prefer tighter spans unless extra lines actually increase quote/keyword coverage
        const spanPenalty = (spanLen - 1) * 0.28;

        const score =
          (exactSubstr ? 10 : 0) +
          quoteCoverage * 7.5 +
          Math.min(6, keywordScore * 0.65) +
          posBonus +
          backwardPenalty -
          spanPenalty;

        if (score > bestScore) {
          bestScore = score;
          bestStartIdx = i;
          bestSpanLen = spanLen;
        }
      }
    }

    // Keep clean compact span
    const finalStartLine = parsedLines[bestStartIdx].num;
    const finalEndIdx = Math.min(
      parsedLines.length - 1,
      bestStartIdx + Math.max(bestSpanLen, Math.min(desiredSpan, 2)) - 1,
    );
    const finalEndLine = parsedLines[finalEndIdx].num;
    prevLineIdx = Math.max(prevLineIdx, bestStartIdx);

    return {
      lineStart: finalStartLine,
      lineEnd: Math.max(finalStartLine, finalEndLine),
      anchorQuote:
        seg.anchorQuote.trim() ||
        parsedLines[bestStartIdx].text.split(/\s+/).slice(0, 7).join(' '),
      spokenText: seg.spokenText,
    };
  });
}

// ============================================================================
// Pure-Node Exact MPEG Layer III Frame Duration Parser & Cleaner
// ============================================================================

const BITRATES_V1_L3 = [
  0, 32000, 40000, 48000, 56000, 64000, 80000, 96000, 112000, 128000, 160000, 192000,
  224000, 256000, 320000, 0,
];
const BITRATES_V2_L3 = [
  0, 8000, 16000, 24000, 32000, 40000, 48000, 56000, 64000, 80000, 96000, 112000, 128000,
  144000, 160000, 0,
];
const SAMPLE_RATES: Record<number, number[]> = {
  3: [44100, 48000, 32000], // MPEG-1
  2: [22050, 24000, 16000], // MPEG-2
  0: [11025, 12000, 8000],  // MPEG-2.5
};

/**
 * Strips any ID3v2 / ID3v1 tags and measures the exact duration in milliseconds
 * by walking every MPEG Layer III frame header in the buffer.
 */
export function measureAndCleanMp3Buffer(raw: Buffer): {
  framesBuffer: Buffer;
  durationMs: number;
  frameCount: number;
} {
  let offset = 0;
  let end = raw.length;

  // Skip leading ID3v2 tag if present
  if (end >= 10 && raw[0] === 0x49 && raw[1] === 0x44 && raw[2] === 0x33) {
    const tagSize =
      ((raw[6] & 0x7f) << 21) |
      ((raw[7] & 0x7f) << 14) |
      ((raw[8] & 0x7f) << 7) |
      (raw[9] & 0x7f);
    offset = Math.min(end, 10 + tagSize);
  }

  // Strip trailing ID3v1 tag if present
  if (end - offset >= 128 && raw.toString('ascii', end - 128, end - 125) === 'TAG') {
    end -= 128;
  }

  const validFrames: Buffer[] = [];
  let durationMs = 0;
  let frameCount = 0;

  while (offset + 4 <= end) {
    // Check 11-bit frame sync (0xFFE)
    if (raw[offset] !== 0xff || (raw[offset + 1] & 0xe0) !== 0xe0) {
      offset += 1;
      continue;
    }

    const versionBits = (raw[offset + 1] >> 3) & 0x03; // 3=MPEG1, 2=MPEG2, 0=MPEG2.5
    const layerBits = (raw[offset + 1] >> 1) & 0x03;   // 1=Layer III
    const bitrateIdx = (raw[offset + 2] >> 4) & 0x0f;
    const sampleRateIdx = (raw[offset + 2] >> 2) & 0x03;
    const padding = (raw[offset + 2] >> 1) & 0x01;

    if (
      versionBits === 1 ||
      layerBits !== 1 ||
      bitrateIdx === 0 ||
      bitrateIdx === 15 ||
      sampleRateIdx === 3
    ) {
      offset += 1;
      continue;
    }

    const sampleRates = SAMPLE_RATES[versionBits];
    const sampleRate = sampleRates ? sampleRates[sampleRateIdx] : 0;
    const bitrate = versionBits === 3 ? BITRATES_V1_L3[bitrateIdx] : BITRATES_V2_L3[bitrateIdx];
    const samplesPerFrame = versionBits === 3 ? 1152 : 576;

    if (!sampleRate || !bitrate) {
      offset += 1;
      continue;
    }

    const frameLen =
      Math.floor(((samplesPerFrame / 8) * bitrate) / sampleRate) + padding;
    if (frameLen < 24 || offset + frameLen > end) {
      offset += 1;
      continue;
    }

    const frameSlice = raw.subarray(offset, offset + frameLen);
    // Skip any Xing/Info metadata-only frame on frame 0 so concatenation never breaks duration reporting
    const isXingFrame =
      frameCount === 0 &&
      (frameSlice.includes(Buffer.from('Xing')) || frameSlice.includes(Buffer.from('Info')));

    if (!isXingFrame) {
      validFrames.push(frameSlice);
      durationMs += (samplesPerFrame / sampleRate) * 1000;
      frameCount += 1;
    }

    offset += frameLen;
  }

  if (frameCount === 0) {
    // Fallback for unexpected payloads: 48 kbps = 6 bytes/ms
    return {
      framesBuffer: raw,
      durationMs: Math.max(250, Math.round(raw.length / 6)),
      frameCount: 0,
    };
  }

  return {
    framesBuffer: Buffer.concat(validFrames),
    durationMs,
    frameCount,
  };
}
