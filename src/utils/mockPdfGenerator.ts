import { savePdfFile } from './savePdfFile';
import { loadJsPdf } from './jspdfLoader';
import {
  extractImageUrls,
  preloadPdfImages,
  type PdfEmbeddedImage,
} from './pdfImageLoader';
import {
  deduplicateOptionText,
  drawRichLines,
  formatPdfPlainText,
  getRichLinesTotalHeight,
  layoutRichLines,
  measureRichSingleLineWidth,
  parseRichPdfText,
} from './pdfRichText';
import { CHAPTER_BY_ID } from '../data';
import {
  Question,
  SECTION_SHORT_LABELS,
  SUBJECT_LABELS,
} from '../types/ncert';

type RichLines = ReturnType<typeof layoutRichLines>;

type ContentBlock =
  | { kind: 'text'; text: string }
  | { kind: 'image'; url: string };

type LaidOutBlock =
  | { kind: 'text'; lines: RichLines; heightMm: number }
  | {
      kind: 'image';
      url: string;
      img: PdfEmbeddedImage;
      drawW: number;
      drawH: number;
      heightMm: number;
    }
  | { kind: 'missing-image'; url: string; heightMm: number };

const IMG_BLOCK_SPLIT_RE = /\[\[IMG:((?:https?:\/\/|\/)[^\]]+)\]\]/g;
const PX_TO_MM = 25.4 / 110;
const IMAGE_GAP_BOTTOM_MM = 2;
const MISSING_IMAGE_HEIGHT_MM = 5.2;

function splitContentBlocks(raw: string): ContentBlock[] {
  if (!raw) return [];
  const blocks: ContentBlock[] = [];
  IMG_BLOCK_SPLIT_RE.lastIndex = 0;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = IMG_BLOCK_SPLIT_RE.exec(raw)) !== null) {
    const textSlice = raw.slice(lastIndex, match.index).trim();
    if (textSlice) {
      blocks.push({ kind: 'text', text: textSlice });
    }
    const imgUrl = match[1]?.trim();
    if (imgUrl) {
      blocks.push({ kind: 'image', url: imgUrl });
    }
    lastIndex = match.index + match[0].length;
  }

  const tail = raw.slice(lastIndex).trim();
  if (tail) {
    blocks.push({ kind: 'text', text: tail });
  }
  return blocks;
}

function layoutContentBlocks(
  doc: Parameters<typeof layoutRichLines>[0],
  raw: string,
  imageMap: Map<string, PdfEmbeddedImage>,
  opts: {
    maxWidthMm: number;
    maxImageHeightMm: number;
    fontSizePt: number;
    baseLineHeightMm: number;
    style: 'normal' | 'bold';
  }
): { blocks: LaidOutBlock[]; totalHeightMm: number } {
  const rawBlocks = splitContentBlocks(raw);
  const blocks: LaidOutBlock[] = [];
  let totalHeightMm = 0;

  for (const block of rawBlocks) {
    if (block.kind === 'text') {
      const tokens = parseRichPdfText(block.text);
      const lines = layoutRichLines(doc, tokens, opts.maxWidthMm, opts.fontSizePt, opts.style);
      const heightMm = getRichLinesTotalHeight(lines, opts.baseLineHeightMm);
      blocks.push({ kind: 'text', lines, heightMm });
      totalHeightMm += heightMm;
    } else {
      const img = imageMap.get(block.url);
      if (!img || img.width <= 0 || img.height <= 0) {
        blocks.push({ kind: 'missing-image', url: block.url, heightMm: MISSING_IMAGE_HEIGHT_MM });
        totalHeightMm += MISSING_IMAGE_HEIGHT_MM;
      } else {
        const naturalW = img.width * PX_TO_MM;
        const naturalH = img.height * PX_TO_MM;
        const scale = Math.min(
          1,
          opts.maxWidthMm / naturalW,
          opts.maxImageHeightMm / naturalH
        );
        const drawW = Math.max(8, naturalW * scale);
        const drawH = Math.max(6, naturalH * scale);
        const heightMm = drawH + IMAGE_GAP_BOTTOM_MM + 1; // +1mm padding for light border
        blocks.push({ kind: 'image', url: block.url, img, drawW, drawH, heightMm });
        totalHeightMm += heightMm;
      }
    }
  }

  return { blocks, totalHeightMm };
}

function drawContentBlocks(
  doc: Parameters<typeof drawRichLines>[0],
  blocks: LaidOutBlock[],
  x: number,
  startY: number,
  ensureSpaceY: (currentY: number, neededMm: number) => number,
  opts: {
    fontSizePt: number;
    baseLineHeightMm: number;
    style: 'normal' | 'bold';
    color: [number, number, number];
    imageIndentMm?: number;
  }
): number {
  let y = startY;
  const imgX = x + (opts.imageIndentMm ?? 0);

  for (const block of blocks) {
    if (block.kind === 'text') {
      y = ensureSpaceY(y, block.heightMm);
      y = drawRichLines(doc, block.lines, x, y, {
        fontSizePt: opts.fontSizePt,
        baseLineHeightMm: opts.baseLineHeightMm,
        style: opts.style,
        color: opts.color,
      });
    } else if (block.kind === 'image') {
      y = ensureSpaceY(y, block.heightMm);
      const drawY = y + 0.5;
      try {
        doc.setDrawColor(228, 228, 231);
        doc.setLineWidth(0.2);
        doc.rect(imgX - 0.5, drawY - 0.5, block.drawW + 1, block.drawH + 1, 'S');
        doc.addImage(
          block.img.dataUrl,
          block.img.format,
          imgX,
          drawY,
          block.drawW,
          block.drawH
        );
      } catch {
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(8);
        doc.setTextColor(140, 140, 150);
        doc.text('[Diagram unavailable]', imgX, drawY + 3.2);
      }
      y += block.heightMm;
    } else {
      y = ensureSpaceY(y, block.heightMm);
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8);
      doc.setTextColor(140, 140, 150);
      doc.text('[Diagram unavailable]', imgX, y + 3.2);
      y += block.heightMm;
    }
  }

  return y;
}

export interface MockPdfOptions {
  title: string;
  questions: Question[];
  timeLimitSec?: number;
  selectedChapterIds: string[];
  includeOmrSheet: boolean;
  includeAnswerKey: boolean;
  includeExplanations: boolean;
}

/**
 * Formats single-line metadata/title strings cleanly without raw LaTeX or
 * non-WinAnsi characters.
 */
function sanitizePdfText(raw: string): string {
  return formatPdfPlainText(raw);
}

function slugifyFilename(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 56);
  const dateTag = new Date().toISOString().slice(0, 10);
  return `${base || 'neo-prep-mock'}-${dateTag}.pdf`;
}

function formatDurationLabel(sec?: number): string {
  if (!sec) return 'Self-paced (No time limit)';
  const mins = Math.round(sec / 60);
  if (mins >= 60) {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return m > 0 ? `${h} hr ${m} min` : `${h} hr`;
  }
  return `${mins} minutes`;
}

export async function generateCustomMockPdf(options: MockPdfOptions): Promise<string> {
  const {
    title,
    questions,
    timeLimitSec,
    selectedChapterIds,
    includeOmrSheet,
    includeAnswerKey,
    includeExplanations,
  } = options;

  const jsPDF = await loadJsPdf();
  const imageUrls: string[] = [];
  for (const q of questions) {
    if (q.prompt) imageUrls.push(...extractImageUrls(q.prompt));
    if (q.plainPrompt) imageUrls.push(...extractImageUrls(q.plainPrompt));
    if (q.assertion) imageUrls.push(...extractImageUrls(q.assertion));
    if (q.reason) imageUrls.push(...extractImageUrls(q.reason));
    if (Array.isArray(q.options)) {
      for (const opt of q.options) {
        if (opt) imageUrls.push(...extractImageUrls(opt));
      }
    }
    if (includeExplanations && q.explanation) {
      imageUrls.push(...extractImageUrls(q.explanation));
    }
  }
  const pdfImages = await preloadPdfImages(imageUrls);

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210 mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297 mm
  const marginX = 14;
  const marginTop = 16;
  const marginBottom = 16;
  const contentWidth = pageWidth - marginX * 2;
  const maxY = pageHeight - marginBottom;

  const safeTitle = sanitizePdfText(title);
  const dateStr = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  let y = marginTop;

  const ensureSpaceY = (currentY: number, neededMm: number): number => {
    if (currentY + neededMm > maxY && currentY > marginTop + 0.5) {
      doc.addPage();
      return marginTop;
    }
    return currentY;
  };

  const ensureSpace = (neededMm: number) => {
    y = ensureSpaceY(y, neededMm);
  };

  // =========================================================================
  // 1. EXAM PAPER HEADER (PAGE 1)
  // =========================================================================
  doc.setFillColor(24, 24, 27); // zinc-900
  doc.roundedRect(marginX, y, contentWidth, 24, 2.5, 2.5, 'F');

  doc.setTextColor(161, 161, 170); // zinc-400
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('NEO PREP  |  CUSTOM NEET MOCK TEST PAPER', marginX + 5, y + 6.5);

  doc.setTextColor(250, 250, 250);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  const titleLines = doc.splitTextToSize(safeTitle, contentWidth - 10);
  doc.text(titleLines[0] || 'Custom NEET Mock Test', marginX + 5, y + 14.5);

  doc.setTextColor(212, 212, 216);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(
    `Generated on ${dateStr}  |  NEET Pattern (+4 Correct, -1 Incorrect, 0 Unattempted)`,
    marginX + 5,
    y + 20.5
  );

  y += 28;

  // Paper Metadata Grid Box
  doc.setDrawColor(212, 212, 216);
  doc.setFillColor(250, 250, 250);
  doc.roundedRect(marginX, y, contentWidth, 20, 2, 2, 'FD');

  const metaColW = contentWidth / 4;
  const metaItems: Array<[string, string]> = [
    ['TOTAL QUESTIONS', `${questions.length} MCQs`],
    ['MAXIMUM MARKS', `${questions.length * 4} Marks`],
    ['TIME ALLOWED', formatDurationLabel(timeLimitSec)],
    ['CHAPTERS COVERED', `${selectedChapterIds.length} Chapters`],
  ];

  metaItems.forEach(([label, val], idx) => {
    const cx = marginX + idx * metaColW + 4;
    if (idx > 0) {
      doc.setDrawColor(228, 228, 231);
      doc.line(marginX + idx * metaColW, y + 3, marginX + idx * metaColW, y + 17);
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(113, 113, 122);
    doc.text(label, cx, y + 7.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(24, 24, 27);
    const valClipped = doc.splitTextToSize(val, metaColW - 6)[0] || val;
    doc.text(valClipped, cx, y + 14.5);
  });

  y += 24;

  // Candidate Name / Score Fill-in Strip
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(63, 63, 70);
  doc.text('Candidate Name: ________________________________________', marginX, y + 4);
  doc.text('Score: _______ / ' + questions.length * 4, pageWidth - marginX - 42, y + 4);
  y += 8.5;

  // Covered Subjects & Chapters Summary
  const chapterSubjects = Array.from(
    new Set(
      selectedChapterIds
        .map((id) => CHAPTER_BY_ID[id]?.subject)
        .filter((s): s is NonNullable<typeof s> => Boolean(s))
        .map((s) => SUBJECT_LABELS[s])
    )
  );
  const chapterNames = selectedChapterIds
    .map((id) => CHAPTER_BY_ID[id]?.shortTitle)
    .filter((n): n is string => Boolean(n));

  const syllabusText =
    chapterNames.length <= 6
      ? `Subjects: ${chapterSubjects.join(', ') || 'NCERT'} | Syllabus: ${chapterNames.join(', ')}`
      : `Subjects: ${chapterSubjects.join(', ') || 'NCERT'} | Syllabus: ${chapterNames
          .slice(0, 6)
          .join(', ')} + ${chapterNames.length - 6} more chapters`;

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(113, 113, 122);
  const sylLines = doc.splitTextToSize(sanitizePdfText(syllabusText), contentWidth);
  doc.text(sylLines, marginX, y + 2);
  y += sylLines.length * 3.8 + 4;

  // Instructions rule
  doc.setDrawColor(24, 24, 27);
  doc.setLineWidth(0.5);
  doc.line(marginX, y, pageWidth - marginX, y);
  doc.setLineWidth(0.2);
  y += 6;

  // =========================================================================
  // 2. QUESTIONS SECTION
  // =========================================================================
  questions.forEach((q, idx) => {
    const qNum = idx + 1;
    const ch = CHAPTER_BY_ID[q.chapterId];
    const metaTag = ch
      ? `[${SUBJECT_LABELS[ch.subject ?? 'zoology']} · Ch.${ch.code} · ${SECTION_SHORT_LABELS[q.section]}]`
      : `[${SECTION_SHORT_LABELS[q.section]}]`;

    const rawPrompt =
      q.section === 'ar' && q.assertion && q.reason
        ? `Assertion (A): ${q.assertion}\nReason (R): ${q.reason}`
        : q.prompt || q.plainPrompt || '';
    const promptLayout = layoutContentBlocks(doc, rawPrompt, pdfImages, {
      maxWidthMm: contentWidth,
      maxImageHeightMm: 110,
      fontSizePt: 9.5,
      baseLineHeightMm: 4.6,
      style: 'normal',
    });
    const promptHeight = promptLayout.totalHeightMm;

    const optionColWidth = (contentWidth - 6) / 2;
    const rawOptions = q.options || [];
    const hasOptionImage = rawOptions.some((opt) => extractImageUrls(opt || '').length > 0);

    const optionEntries = rawOptions.map((opt, optIdx) => {
      const cleanedOpt = deduplicateOptionText(opt || '');
      const labeledOpt = `(${optIdx + 1}) ${cleanedOpt}`;
      if (hasOptionImage) {
        return {
          labeledOpt,
          tokens: [] as ReturnType<typeof parseRichPdfText>,
          singleLineW: Infinity,
          hasNewline: true,
        };
      }
      const tokens = parseRichPdfText(labeledOpt);
      return {
        labeledOpt,
        tokens,
        singleLineW: measureRichSingleLineWidth(doc, tokens, 9, 'normal'),
        hasNewline: tokens.some((t) => t.kind === 'newline'),
      };
    });

    const canUseTwoColOptions =
      !hasOptionImage &&
      optionEntries.length >= 2 &&
      optionEntries.every((entry) => !entry.hasNewline && entry.singleLineW <= optionColWidth - 2.5);

    const optionLinesList = canUseTwoColOptions
      ? optionEntries.map((entry) =>
          layoutRichLines(doc, entry.tokens, optionColWidth - 2, 9, 'normal')
        )
      : [];

    const optionBlockLayouts = !canUseTwoColOptions
      ? optionEntries.map((entry) =>
          layoutContentBlocks(doc, entry.labeledOpt, pdfImages, {
            maxWidthMm: contentWidth - 8,
            maxImageHeightMm: 62,
            fontSizePt: 9,
            baseLineHeightMm: 4.4,
            style: 'normal',
          })
        )
      : [];

    let optionsBlockHeight = 0;
    if (canUseTwoColOptions) {
      for (let i = 0; i < optionLinesList.length; i += 2) {
        const leftH = getRichLinesTotalHeight(optionLinesList[i] ?? [], 4.4);
        const rightH = optionLinesList[i + 1]
          ? getRichLinesTotalHeight(optionLinesList[i + 1], 4.4)
          : 0;
        optionsBlockHeight += Math.max(leftH, rightH) + 1.5;
      }
    } else {
      optionsBlockHeight = optionBlockLayouts.reduce(
        (sum, layout) => sum + layout.totalHeightMm + 1.4,
        0
      );
    }

    const totalBlockHeight = 5.5 + promptHeight + 2.5 + optionsBlockHeight + 5;
    if (totalBlockHeight <= maxY - marginTop) {
      ensureSpace(totalBlockHeight);
    } else {
      ensureSpace(5.5 + Math.min(promptHeight, 40));
    }

    // Question number & right-aligned chapter/section tag on dedicated header row
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(24, 24, 27);
    doc.text(`Q${qNum}.`, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(113, 113, 122);
    doc.text(sanitizePdfText(metaTag), pageWidth - marginX, y, { align: 'right' });
    y += 4.8;

    // Rich vector prompt text + embedded diagrams
    y = drawContentBlocks(doc, promptLayout.blocks, marginX, y, ensureSpaceY, {
      fontSizePt: 9.5,
      baseLineHeightMm: 4.6,
      style: 'normal',
      color: [24, 24, 27],
      imageIndentMm: 1,
    });
    y += 1.6;

    // Rich vector options (+ embedded option diagrams in single-column mode)
    if (canUseTwoColOptions) {
      for (let i = 0; i < optionLinesList.length; i += 2) {
        const leftLines = optionLinesList[i];
        const rightLines = optionLinesList[i + 1];
        const leftEnd = leftLines
          ? drawRichLines(doc, leftLines, marginX + 2, y, {
              fontSizePt: 9,
              baseLineHeightMm: 4.4,
              style: 'normal',
              color: [39, 39, 42],
            })
          : y;
        const rightEnd = rightLines
          ? drawRichLines(doc, rightLines, marginX + 2 + optionColWidth + 3, y, {
              fontSizePt: 9,
              baseLineHeightMm: 4.4,
              style: 'normal',
              color: [39, 39, 42],
            })
          : y;
        y = Math.max(leftEnd, rightEnd) + 1.5;
      }
    } else {
      optionBlockLayouts.forEach((layout) => {
        y = drawContentBlocks(doc, layout.blocks, marginX + 2, y, ensureSpaceY, {
          fontSizePt: 9,
          baseLineHeightMm: 4.4,
          style: 'normal',
          color: [39, 39, 42],
          imageIndentMm: 4,
        });
        y += 1.4;
      });
    }

    // Subtle separator line
    y += 1.8;
    ensureSpace(4);
    doc.setDrawColor(236, 236, 240);
    doc.setLineWidth(0.2);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 4.5;
  });

  // =========================================================================
  // 3. OPTIONAL PRINTABLE OMR RESPONSE SHEET
  // =========================================================================
  if (includeOmrSheet) {
    doc.addPage();
    y = marginTop;

    doc.setFillColor(24, 24, 27);
    doc.roundedRect(marginX, y, contentWidth, 14, 2, 2, 'F');
    doc.setTextColor(250, 250, 250);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('OMR RESPONSE SHEET', marginX + 5, y + 6.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(212, 212, 216);
    doc.text(
      `Darken one circle completely for each question  |  ${questions.length} Questions`,
      marginX + 5,
      y + 11.5
    );
    y += 20;

    const cols = 4;
    const rowsPerCol = 25;
    const itemsPerPage = cols * rowsPerCol; // 100 bubbles per page
    const colWidth = contentWidth / cols;

    for (let pageStart = 0; pageStart < questions.length; pageStart += itemsPerPage) {
      if (pageStart > 0) {
        doc.addPage();
        y = marginTop;
      }

      const startY = y;
      const chunkCount = Math.min(itemsPerPage, questions.length - pageStart);

      for (let i = 0; i < chunkCount; i++) {
        const globalIdx = pageStart + i;
        const colIdx = Math.floor(i / rowsPerCol);
        const rowIdx = i % rowsPerCol;

        const cx = marginX + colIdx * colWidth;
        const cy = startY + rowIdx * 9.2;

        // Column border divider
        if (rowIdx === 0 && colIdx > 0) {
          doc.setDrawColor(228, 228, 231);
          doc.line(cx - 2.5, startY - 3, cx - 2.5, startY + Math.min(rowsPerCol, chunkCount) * 9.2);
        }

        // Question number
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(39, 39, 42);
        doc.text(`${String(globalIdx + 1).padStart(2, '0')}.`, cx, cy + 1);

        // OMR Bubbles (2 bubbles for True/False liners, 4 bubbles for MCQs/A&R)
        const bubbleCount = Math.min(4, Math.max(2, questions[globalIdx]?.options?.length ?? 4));
        for (let b = 0; b < bubbleCount; b++) {
          const bx = cx + 11 + b * 8.2;
          doc.setDrawColor(82, 82, 91);
          doc.setLineWidth(0.3);
          doc.circle(bx, cy, 2.7, 'S');
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(7);
          doc.setTextColor(113, 113, 122);
          doc.text(String(b + 1), bx, cy + 0.9, { align: 'center' });
        }
      }
    }
  }

  // =========================================================================
  // 4. OPTIONAL ANSWER KEY & NCERT EXPLANATIONS
  // =========================================================================
  if (includeAnswerKey || includeExplanations) {
    doc.addPage();
    y = marginTop;

    doc.setFillColor(24, 24, 27);
    doc.roundedRect(marginX, y, contentWidth, 14, 2, 2, 'F');
    doc.setTextColor(250, 250, 250);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text(
      includeExplanations ? 'ANSWER KEY & NCERT SOLUTIONS' : 'OFFICIAL ANSWER KEY',
      marginX + 5,
      y + 6.5
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(212, 212, 216);
    doc.text(safeTitle, marginX + 5, y + 11.5);
    y += 20;

    if (includeAnswerKey) {
      // Compact 5-column answer key grid
      const keyCols = 5;
      const cellW = contentWidth / keyCols;
      const cellH = 7.2;

      for (let i = 0; i < questions.length; i++) {
        const col = i % keyCols;
        if (col === 0) {
          ensureSpace(cellH + 2);
        }
        const x = marginX + col * cellW;
        const rowY = y;

        doc.setDrawColor(228, 228, 231);
        doc.setFillColor(i % 2 === 0 ? 250 : 255, i % 2 === 0 ? 250 : 255, i % 2 === 0 ? 252 : 255);
        doc.rect(x, rowY, cellW, cellH, 'FD');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(63, 63, 70);
        doc.text(`Q${i + 1}`, x + 3.5, rowY + 4.8);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9);
        doc.setTextColor(5, 150, 105); // emerald-600
        doc.text(`(${questions[i].correctIndex + 1})`, x + cellW - 4, rowY + 4.8, {
          align: 'right',
        });

        if (col === keyCols - 1 || i === questions.length - 1) {
          y += cellH;
        }
      }

      y += 8;
    }

    if (includeExplanations) {
      ensureSpace(14);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(24, 24, 27);
      doc.text('Detailed NCERT Explanations', marginX, y);
      y += 3;
      doc.setDrawColor(212, 212, 216);
      doc.line(marginX, y, pageWidth - marginX, y);
      y += 6;

      questions.forEach((q, idx) => {
        const ansNum = q.correctIndex + 1;
        const rawAns = deduplicateOptionText(q.options[q.correctIndex] ?? '');
        const rawExp = q.explanation || 'Refer to standard NCERT textbook line.';
        const refText = q.ncertRef ? ` [${sanitizePdfText(q.ncertRef)}]` : '';

        const headerTokens = parseRichPdfText(`Q${idx + 1}. Correct Option: (${ansNum}) ${rawAns}${refText}`);
        const headerLines = layoutRichLines(doc, headerTokens, contentWidth, 8.5, 'bold');
        const headerH = getRichLinesTotalHeight(headerLines, 4.3);

        const expLayout = layoutContentBlocks(doc, rawExp, pdfImages, {
          maxWidthMm: contentWidth - 4,
          maxImageHeightMm: 100,
          fontSizePt: 8.5,
          baseLineHeightMm: 4.1,
          style: 'normal',
        });

        const blockH = headerH + expLayout.totalHeightMm + 4.5;
        if (blockH <= maxY - marginTop) {
          ensureSpace(blockH);
        } else {
          ensureSpace(headerH + 12);
        }

        y = drawRichLines(doc, headerLines, marginX, y, {
          fontSizePt: 8.5,
          baseLineHeightMm: 4.3,
          style: 'bold',
          color: [24, 24, 27],
        });
        y += 0.8;

        y = drawContentBlocks(doc, expLayout.blocks, marginX + 3, y, ensureSpaceY, {
          fontSizePt: 8.5,
          baseLineHeightMm: 4.1,
          style: 'normal',
          color: [63, 63, 70],
          imageIndentMm: 0,
        });
        y += 3.2;
      });
    }
  }

  // =========================================================================
  // 5. PAGE FOOTERS ON EVERY PAGE
  // =========================================================================
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(228, 228, 231);
    doc.setLineWidth(0.2);
    doc.line(marginX, pageHeight - 11, pageWidth - marginX, pageHeight - 11);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(113, 113, 122);
    doc.text('Neo Prep · Custom NEET Mock Paper', marginX, pageHeight - 6.5);
    doc.text(`Page ${p} of ${totalPages}`, pageWidth - marginX, pageHeight - 6.5, {
      align: 'right',
    });
  }

  const filename = slugifyFilename(title);
  const pdfBlob = doc.output('blob');
  return await savePdfFile(pdfBlob, filename, safeTitle);
}
