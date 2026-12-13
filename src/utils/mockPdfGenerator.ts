import { Capacitor } from './capacitorBridge';
import { loadJsPdf } from './jspdfLoader';
import { CHAPTER_BY_ID } from '../data';
import {
  Question,
  SECTION_SHORT_LABELS,
  SUBJECT_LABELS,
} from '../types/ncert';

export interface MockPdfOptions {
  title: string;
  questions: Question[];
  timeLimitSec?: number;
  selectedChapterIds: string[];
  includeOmrSheet: boolean;
  includeAnswerKey: boolean;
  includeExplanations: boolean;
}

const UNICODE_REPLACEMENTS: Array<[RegExp, string]> = [
  [/₀/g, '0'],
  [/₁/g, '1'],
  [/₂/g, '2'],
  [/₃/g, '3'],
  [/₄/g, '4'],
  [/₅/g, '5'],
  [/₆/g, '6'],
  [/₇/g, '7'],
  [/₈/g, '8'],
  [/₉/g, '9'],
  [/⁰/g, '0'],
  [/⁴/g, '4'],
  [/⁵/g, '5'],
  [/⁶/g, '6'],
  [/⁷/g, '7'],
  [/⁸/g, '8'],
  [/⁹/g, '9'],
  [/⁺/g, '+'],
  [/⁻/g, '-'],
  [/⁼/g, '='],
  [/⁽/g, '('],
  [/⁾/g, ')'],
  [/ⁿ/g, 'n'],
  [/→/g, '->'],
  [/←/g, '<-'],
  [/⇌/g, '<=>'],
  [/↔/g, '<->'],
  [/↑/g, '(up)'],
  [/↓/g, '(down)'],
  [/Δ/g, 'Delta '],
  [/α/g, 'alpha'],
  [/β/g, 'beta'],
  [/γ/g, 'gamma'],
  [/δ/g, 'delta'],
  [/ε/g, 'epsilon'],
  [/ζ/g, 'zeta'],
  [/η/g, 'eta'],
  [/θ/g, 'theta'],
  [/κ/g, 'kappa'],
  [/λ/g, 'lambda'],
  [/μ/g, 'u'],
  [/ν/g, 'v'],
  [/π/g, 'pi'],
  [/ρ/g, 'rho'],
  [/σ/g, 'sigma'],
  [/τ/g, 'tau'],
  [/φ/g, 'phi'],
  [/ψ/g, 'psi'],
  [/ω/g, 'omega'],
  [/Ω/g, 'ohm'],
  [/Λ/g, 'Lambda'],
  [/Σ/g, 'Sum'],
  [/≤/g, '<='],
  [/≥/g, '>='],
  [/≠/g, '!='],
  [/≈/g, '~'],
  [/≡/g, '==='],
  [/∞/g, 'infinity'],
  [/√/g, 'sqrt'],
  [/−/g, '-'],
  [/–/g, '-'],
  [/—/g, '-'],
  [/‘|’/g, "'"],
  [/“|”/g, '"'],
  [/…/g, '...'],
  [/•/g, '*'],
  [/⋯/g, '...'],
  [/′/g, "'"],
  [/″/g, '"'],
  [/\u00A0/g, ' '],
];

/**
 * Converts Unicode chemistry/biology symbols that are outside jsPDF's built-in
 * WinAnsi font encoding into clean, readable ASCII/Latin-1 equivalents so the
 * exported PDF never displays garbled characters.
 */
function sanitizePdfText(raw: string): string {
  let text = raw
    .replace(/\[\[IMG:(?:https?:\/\/|\/)[^\]]+\]\]/g, '[Diagram]')
    .replace(/\[\[TABLE\]\]([\s\S]*?)\[\[\/TABLE\]\]/g, (_, body: string) =>
      body
        .split('\n')
        .map((r) => r.replace(/^\[\[TH\]\]/, '').replace(/\s*\|\|\s*/g, ' | ').trim())
        .filter(Boolean)
        .join('\n')
    )
    .replace(/\[\[SUB:([\s\S]*?)\]\]/g, '$1')
    .replace(/\[\[SUP:([\s\S]*?)\]\]/g, '^$1')
    .replace(/\[\[U:([\s\S]*?)\]\]/g, '$1');
  for (const [pattern, replacement] of UNICODE_REPLACEMENTS) {
    text = text.replace(pattern, replacement);
  }
  // Strip any remaining non-WinAnsi characters safely
  return text.replace(/[^\x0A\x20-\x7E\xA1-\xFF]/g, '');
}

function slugifyFilename(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 56);
  const dateTag = new Date().toISOString().slice(0, 10);
  return `${base || 'know-your-ncert-mock'}-${dateTag}.pdf`;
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

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > maxY) {
      doc.addPage();
      y = marginTop;
    }
  };

  // =========================================================================
  // 1. EXAM PAPER HEADER (PAGE 1)
  // =========================================================================
  doc.setFillColor(24, 24, 27); // zinc-900
  doc.roundedRect(marginX, y, contentWidth, 24, 2.5, 2.5, 'F');

  doc.setTextColor(161, 161, 170); // zinc-400
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('KNOW YOUR NCERT  |  CUSTOM NEET MOCK TEST PAPER', marginX + 5, y + 6.5);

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
        : q.plainPrompt || q.prompt || '';
    const promptText = sanitizePdfText(rawPrompt);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    const promptLines = doc.splitTextToSize(promptText, contentWidth);

    const sanitizedOptions = (q.options || []).map((opt) => sanitizePdfText(opt || ''));
    const canUseTwoColOptions =
      sanitizedOptions.length >= 2 &&
      sanitizedOptions.every((opt) => opt.length <= 36 && !opt.includes('\n'));

    const optionColWidth = (contentWidth - 6) / 2;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    const optionLinesList = sanitizedOptions.map((opt, optIdx) => {
      const prefix = `(${optIdx + 1}) `;
      const wrapWidth = canUseTwoColOptions ? optionColWidth - 2 : contentWidth - 4;
      return doc.splitTextToSize(prefix + opt, wrapWidth);
    });

    let optionsBlockHeight = 0;
    if (canUseTwoColOptions) {
      for (let i = 0; i < optionLinesList.length; i += 2) {
        const leftLen = optionLinesList[i]?.length ?? 1;
        const rightLen = optionLinesList[i + 1]?.length ?? 0;
        optionsBlockHeight += Math.max(leftLen, rightLen) * 4.3 + 1.5;
      }
    } else {
      optionsBlockHeight =
        optionLinesList.reduce((sum, lines) => sum + lines.length * 4.3 + 1.2, 0);
    }

    const totalBlockHeight = 5.5 + promptLines.length * 4.5 + 2.5 + optionsBlockHeight + 5;
    ensureSpace(totalBlockHeight);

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

    // Prompt text
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(24, 24, 27);
    doc.text(promptLines, marginX, y);
    y += promptLines.length * 4.5 + 1.8;

    // Options
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(39, 39, 42);

    if (canUseTwoColOptions) {
      for (let i = 0; i < optionLinesList.length; i += 2) {
        const leftLines = optionLinesList[i];
        const rightLines = optionLinesList[i + 1];
        const rowLines = Math.max(leftLines?.length ?? 1, rightLines?.length ?? 0);
        if (leftLines) {
          doc.text(leftLines, marginX + 2, y);
        }
        if (rightLines) {
          doc.text(rightLines, marginX + 2 + optionColWidth + 3, y);
        }
        y += rowLines * 4.3 + 1.5;
      }
    } else {
      optionLinesList.forEach((lines) => {
        doc.text(lines, marginX + 2, y);
        y += lines.length * 4.3 + 1.2;
      });
    }

    // Subtle separator line
    y += 1.8;
    doc.setDrawColor(236, 236, 240);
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
        const ansText = sanitizePdfText(q.options[q.correctIndex] ?? '');
        const expText = sanitizePdfText(q.explanation || 'Refer to standard NCERT textbook line.');
        const refText = q.ncertRef ? ` [${sanitizePdfText(q.ncertRef)}]` : '';

        const headerStr = `Q${idx + 1}. Correct Option: (${ansNum}) ${ansText}${refText}`;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        const headerLines = doc.splitTextToSize(headerStr, contentWidth);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        const expLines = doc.splitTextToSize(expText, contentWidth - 4);
        const blockH = headerLines.length * 4.2 + expLines.length * 4.0 + 4.5;

        ensureSpace(blockH);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(24, 24, 27);
        doc.text(headerLines, marginX, y);
        y += headerLines.length * 4.2 + 0.8;

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(63, 63, 70);
        doc.text(expLines, marginX + 3, y);
        y += expLines.length * 4.0 + 3.5;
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
    doc.text('Know Your NCERT · Custom NEET Mock Paper', marginX, pageHeight - 6.5);
    doc.text(`Page ${p} of ${totalPages}`, pageWidth - marginX, pageHeight - 6.5, {
      align: 'right',
    });
  }

  const filename = slugifyFilename(title);
  const pdfBlob = doc.output('blob');

  if (Capacitor.isNativePlatform() && typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const pdfFile = new File([pdfBlob], filename, { type: 'application/pdf' });
      if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [pdfFile] })) {
        await navigator.share({
          title: safeTitle,
          files: [pdfFile],
        });
        return filename;
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return filename;
      }
    }
  }

  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    const blobUrl = URL.createObjectURL(pdfBlob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = filename;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
    return filename;
  }

  doc.save(filename);
  return filename;
}
