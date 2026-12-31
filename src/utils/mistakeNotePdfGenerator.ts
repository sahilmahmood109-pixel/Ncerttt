import { Capacitor } from './capacitorBridge';
import { loadJsPdf } from './jspdfLoader';
import {
  drawRichLines,
  formatPdfPlainText,
  getRichLinesTotalHeight,
  layoutRichLines,
  parseRichPdfText,
} from './pdfRichText';
import { AiMistakeFact, AiMistakeNote } from '../types/ncert';

type Rgb = [number, number, number];

interface SubjectPdfTheme {
  headerFill: Rgb;
  tableHeaderFill: Rgb;
  badgeFill: Rgb;
  badgeText: Rgb;
  conceptText: Rgb;
  zebraFill: Rgb;
  border: Rgb;
  softBg: Rgb;
}

const SUBJECT_THEMES: Record<'Zoology' | 'Botany' | 'Chemistry' | 'Physics', SubjectPdfTheme> = {
  Zoology: {
    headerFill: [55, 48, 163], // indigo-800
    tableHeaderFill: [79, 70, 229], // indigo-600
    badgeFill: [224, 231, 255], // indigo-100
    badgeText: [55, 48, 163], // indigo-800
    conceptText: [49, 46, 129], // indigo-900
    zebraFill: [245, 247, 255], // indigo tint
    border: [199, 210, 254], // indigo-200
    softBg: [238, 242, 255], // indigo-50
  },
  Botany: {
    headerFill: [4, 120, 87], // emerald-700
    tableHeaderFill: [5, 150, 105], // emerald-600
    badgeFill: [209, 250, 229], // emerald-100
    badgeText: [6, 95, 70], // emerald-800
    conceptText: [6, 78, 59], // emerald-900
    zebraFill: [242, 253, 248], // emerald tint
    border: [167, 243, 208], // emerald-200
    softBg: [236, 253, 245], // emerald-50
  },
  Chemistry: {
    headerFill: [3, 105, 161], // sky-700
    tableHeaderFill: [2, 132, 199], // sky-600
    badgeFill: [224, 242, 254], // sky-100
    badgeText: [7, 89, 133], // sky-800
    conceptText: [12, 74, 110], // sky-900
    zebraFill: [243, 250, 255], // sky tint
    border: [186, 230, 253], // sky-200
    softBg: [240, 249, 255], // sky-50
  },
  Physics: {
    headerFill: [190, 18, 60], // rose-700
    tableHeaderFill: [225, 29, 72], // rose-600
    badgeFill: [255, 228, 230], // rose-100
    badgeText: [159, 18, 57], // rose-800
    conceptText: [136, 19, 55], // rose-900
    zebraFill: [255, 246, 247], // rose tint
    border: [254, 205, 211], // rose-200
    softBg: [255, 241, 242], // rose-50
  },
};

function stripMarkdown(raw: string): string {
  return (raw || '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^\s*[-*•]\s+/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Extracts a crisp table row (concept + statement + ncertRef) for both new notes
 * (which already include `fact.concept`) and older archived notes cleanly.
 */
export function splitMistakeFactForTable(fact: AiMistakeFact): {
  concept: string;
  statement: string;
  ncertRef: string;
} {
  const rawStatement = (fact.statement || '').replace(/^\s*[-*•]\s+/, '').trim();
  const explicitConcept = (fact.concept || '').trim();
  const ncertRef = (fact.ncertRef || '').trim();

  if (explicitConcept) {
    return {
      concept: explicitConcept,
      statement: rawStatement,
      ncertRef,
    };
  }

  // Fallback for archived notes without explicit `concept`:
  // 1. Split on "Key: detail" or "Key — detail"
  const colonIdx = rawStatement.indexOf(':');
  if (colonIdx > 2 && colonIdx <= 46) {
    const left = rawStatement.slice(0, colonIdx).replace(/\*\*/g, '').trim();
    const right = rawStatement.slice(colonIdx + 1).trim();
    if (left.length >= 2 && right.length >= 4) {
      return { concept: left, statement: right, ncertRef };
    }
  }

  // 2. Extract subject phrase before common verb boundaries
  const verbMatch = rawStatement.match(
    /^([A-Za-z0-9()/\-,'"\s]{3,42}?)\s+(?:is|are|was|were|occurs?|contains?|produces?|secretes?|forms?|acts?|shows?|has|have|refers|consists)\b/i
  );
  if (verbMatch && verbMatch[1]) {
    const label = verbMatch[1].replace(/\*\*/g, '').trim();
    if (label.length >= 3 && label.split(/\s+/).length <= 6) {
      return { concept: label, statement: rawStatement, ncertRef };
    }
  }

  // 3. Crisp first 3-4 words fallback
  const words = rawStatement.replace(/\*\*/g, '').split(/\s+/).filter(Boolean);
  const derived = words.slice(0, Math.min(4, words.length)).join(' ').replace(/[,.;:]+$/, '');
  return {
    concept: derived || 'Key NCERT Fact',
    statement: rawStatement,
    ncertRef,
  };
}

/**
 * Splits "Key Term: crisp detail" pointers into a clean 2-part pair for crisp scannability.
 */
export function splitKeyValuePoint(point: string): { label: string; detail: string } {
  const cleaned = (point || '').replace(/^\s*[-*•]\s+/, '').trim();
  const colonIdx = cleaned.indexOf(':');
  if (colonIdx > 1 && colonIdx <= 48) {
    const label = cleaned.slice(0, colonIdx).replace(/\*\*/g, '').trim();
    const detail = cleaned.slice(colonIdx + 1).trim();
    if (label && detail) {
      return { label, detail };
    }
  }
  return { label: '', detail: cleaned };
}

function slugifyFilename(title: string, generatedAtIso: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 52);
  const dateTag = (generatedAtIso || new Date().toISOString()).slice(0, 10);
  return `${base || 'ncert-mistake-notes'}-${dateTag}.pdf`;
}

function formatScopeLabel(scope: AiMistakeNote['subjectScope']): string {
  if (scope === 'zoology') return 'Zoology';
  if (scope === 'botany') return 'Botany';
  if (scope === 'chemistry') return 'Chemistry';
  if (scope === 'physics') return 'Physics';
  return 'All Subjects';
}

export async function generateMistakeNotePdf(note: AiMistakeNote): Promise<string> {
  const jsPDF = await loadJsPdf();
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297mm
  const marginX = 13;
  const marginTop = 14;
  const marginBottom = 15;
  const contentWidth = pageWidth - marginX * 2; // 184mm
  const maxY = pageHeight - marginBottom;

  const safeTitle = formatPdfPlainText(stripMarkdown(note.title || 'NCERT Mistake Revision Sheet'));
  const dateStr = new Date(note.generatedAtIso || Date.now()).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  let y = marginTop;

  const ensureSpace = (neededMm: number): boolean => {
    if (y + neededMm > maxY) {
      doc.addPage();
      y = marginTop;
      return true;
    }
    return false;
  };

  // =========================================================================
  // 1. VIBRANT COLOURFUL HEADER BANNER
  // =========================================================================
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  const titleLines = doc.splitTextToSize(safeTitle, contentWidth - 12).slice(0, 2);
  const headerHeight = titleLines.length > 1 ? 34 : 28.5;

  // Main deep royal indigo card
  doc.setFillColor(30, 27, 94); // #1E1B5E
  doc.roundedRect(marginX, y, contentWidth, headerHeight, 3, 3, 'F');

  // 4-colour vibrant top accent ribbon (Indigo, Emerald, Amber, Rose)
  const ribbonColors: Rgb[] = [
    [99, 102, 241], // indigo
    [16, 185, 129], // emerald
    [245, 158, 11], // amber
    [244, 63, 94], // rose
  ];
  const segW = contentWidth / 4;
  ribbonColors.forEach((rgb, i) => {
    doc.setFillColor(rgb[0], rgb[1], rgb[2]);
    doc.rect(marginX + i * segW, y, segW + (i === 3 ? 0 : 0.2), 2.1, 'F');
  });

  // Subtle decorative corner glow circle
  doc.setFillColor(49, 46, 129);
  doc.circle(marginX + contentWidth - 11, y + headerHeight - 8, 9, 'F');
  doc.setFillColor(67, 56, 202);
  doc.circle(marginX + contentWidth - 6, y + 10, 4.5, 'F');

  // Kicker text
  doc.setTextColor(110, 231, 183); // emerald-300
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  doc.text('NEO PREP   |   CRISP AI MISTAKE REVISION SHEET', marginX + 5, y + 7.5);

  // Main title
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text(titleLines, marginX + 5, y + 14.2);

  // Colourful Metadata Pill Chips inside header bottom
  const pills: Array<{ text: string; bg: Rgb; fg: Rgb }> = [
    { text: dateStr, bg: [55, 48, 163], fg: [224, 231, 255] },
    { text: formatScopeLabel(note.subjectScope), bg: [6, 95, 70], fg: [209, 250, 229] },
    {
      text: `${note.mistakeCount} Mistake${note.mistakeCount === 1 ? '' : 's'}`,
      bg: [159, 18, 57],
      fg: [255, 228, 230],
    },
    {
      text: `${note.chapterSections.length} Chapter${note.chapterSections.length === 1 ? '' : 's'}`,
      bg: [146, 64, 14],
      fg: [254, 243, 199],
    },
  ];
  let pillX = marginX + 5;
  const pillY = y + headerHeight - 7.3;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  for (const pill of pills) {
    const safePill = formatPdfPlainText(pill.text);
    const pw = doc.getTextWidth(safePill) + 5;
    doc.setFillColor(pill.bg[0], pill.bg[1], pill.bg[2]);
    doc.roundedRect(pillX, pillY, pw, 4.8, 1.5, 1.5, 'F');
    doc.setTextColor(pill.fg[0], pill.fg[1], pill.fg[2]);
    doc.text(safePill, pillX + 2.5, pillY + 3.3);
    pillX += pw + 2.2;
  }

  y += headerHeight + 4.5;

  // =========================================================================
  // 2. COLOURFUL REVISION FOCUS BRIEF
  // =========================================================================
  if (note.executiveSummary) {
    const summaryLines = layoutRichLines(
      doc,
      parseRichPdfText(stripMarkdown(note.executiveSummary)),
      contentWidth - 11,
      8.6,
      'normal'
    );
    const summaryHeight = getRichLinesTotalHeight(summaryLines, 4.0);
    const boxHeight = summaryHeight + 9.2;
    ensureSpace(boxHeight + 4);

    // Soft indigo card
    doc.setFillColor(238, 242, 255); // indigo-50
    doc.setDrawColor(199, 210, 254); // indigo-200
    doc.setLineWidth(0.25);
    doc.roundedRect(marginX, y, contentWidth, boxHeight, 2, 2, 'FD');

    // Bold left indigo accent stripe
    doc.setFillColor(79, 70, 229); // indigo-600
    doc.roundedRect(marginX, y, 2.4, boxHeight, 1, 1, 'F');

    // Pill label
    doc.setFillColor(79, 70, 229);
    doc.roundedRect(marginX + 5, y + 2.4, 28, 4.2, 1.2, 1.2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.6);
    doc.setTextColor(255, 255, 255);
    doc.text('FOCUS SUMMARY', marginX + 6.8, y + 5.3);

    drawRichLines(doc, summaryLines, marginX + 5, y + 10.2, {
      fontSizePt: 8.6,
      baseLineHeightMm: 4.0,
      style: 'normal',
      color: [30, 27, 75],
    });

    y += boxHeight + 5;
  }

  // =========================================================================
  // 3. CHAPTER-WISE COLOURFUL FACT TABLES & RAPID-FIRE BLOCKS
  // =========================================================================
  // Table column geometry (sum = 184mm = contentWidth)
  const colNumW = 9;
  const colConceptW = 43;
  const colFactW = 107;
  const colRefW = contentWidth - colNumW - colConceptW - colFactW; // 25mm

  const colNumX = marginX;
  const colConceptX = colNumX + colNumW;
  const colFactX = colConceptX + colConceptW;
  const colRefX = colFactX + colFactW;

  const drawFactsTableHeader = (theme: SubjectPdfTheme) => {
    const headerH = 6.6;
    doc.setFillColor(
      theme.tableHeaderFill[0],
      theme.tableHeaderFill[1],
      theme.tableHeaderFill[2]
    );
    doc.rect(marginX, y, contentWidth, headerH, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(255, 255, 255);
    doc.text('#', colNumX + colNumW / 2, y + 4.5, { align: 'center' });
    doc.text('KEY CONCEPT', colConceptX + 2.5, y + 4.5);
    doc.text('CRISP NCERT FACT (CORRECTION)', colFactX + 2.5, y + 4.5);
    doc.text('NCERT REF', colRefX + 2.2, y + 4.5);

    y += headerH;
  };

  note.chapterSections.forEach((sec, idx) => {
    const theme = SUBJECT_THEMES[sec.subject] ?? SUBJECT_THEMES.Zoology;

    // Keep chapter header + table header + at least 1 row together cleanly
    ensureSpace(26);

    // -----------------------------------------------------------------------
    // 3.0 Vibrant Subject-Coloured Chapter Header Bar
    // -----------------------------------------------------------------------
    const chBarH = 9.2;
    doc.setFillColor(theme.headerFill[0], theme.headerFill[1], theme.headerFill[2]);
    doc.roundedRect(marginX, y, contentWidth, chBarH, 1.8, 1.8, 'F');

    // Number chip inside chapter bar
    const numLabel = String(idx + 1).padStart(2, '0');
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(marginX + 2.5, y + 1.8, 7.2, 5.6, 1.2, 1.2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(theme.headerFill[0], theme.headerFill[1], theme.headerFill[2]);
    doc.text(numLabel, marginX + 6.1, y + 5.7, { align: 'center' });

    // Chapter Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.4);
    doc.setTextColor(255, 255, 255);
    const maxChW = contentWidth - 40;
    const chTitle = formatPdfPlainText(stripMarkdown(sec.chapter));
    const chFitted = doc.splitTextToSize(chTitle, maxChW)[0] || chTitle;
    doc.text(chFitted, marginX + 12, y + 6.0);

    // Subject Badge Pill on right
    const subjLabel = formatPdfPlainText(sec.subject.toUpperCase());
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    const subjW = doc.getTextWidth(subjLabel) + 5.5;
    doc.setFillColor(theme.badgeFill[0], theme.badgeFill[1], theme.badgeFill[2]);
    doc.roundedRect(pageWidth - marginX - subjW - 2.5, y + 2.1, subjW, 5.0, 1.5, 1.5, 'F');
    doc.setTextColor(theme.badgeText[0], theme.badgeText[1], theme.badgeText[2]);
    doc.text(subjLabel, pageWidth - marginX - subjW / 2 - 2.5, y + 5.4, { align: 'center' });

    y += chBarH + 2.5;

    // -----------------------------------------------------------------------
    // 3a. CRISP NCERT FACTS TABLE (4 Columns: # | Key Concept | Crisp Fact | Ref)
    // -----------------------------------------------------------------------
    if (sec.correctedFacts.length > 0) {
      ensureSpace(15);
      drawFactsTableHeader(theme);

      sec.correctedFacts.forEach((rawFact, fIdx) => {
        const parsed = splitMistakeFactForTable(rawFact);
        const conceptLines = layoutRichLines(
          doc,
          parseRichPdfText(stripMarkdown(parsed.concept)),
          colConceptW - 4.5,
          8.1,
          'bold'
        );
        const factLines = layoutRichLines(
          doc,
          parseRichPdfText(stripMarkdown(parsed.statement)),
          colFactW - 5,
          8.3,
          'normal'
        );
        const refText = formatPdfPlainText(stripMarkdown(parsed.ncertRef || 'NCERT'));

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.1);
        const refLines = doc.splitTextToSize(refText, colRefW - 4);

        const conceptH = getRichLinesTotalHeight(conceptLines, 3.85);
        const factH = getRichLinesTotalHeight(factLines, 3.85);
        const refH = Math.max(refLines.length, 1) * 3.85;
        const rowH = Math.max(7.2, Math.max(conceptH, factH, refH) + 3.2);

        if (ensureSpace(rowH + 2)) {
          drawFactsTableHeader(theme);
        }

        // Row background (alternating crisp white & soft subject tint)
        if (fIdx % 2 === 1) {
          doc.setFillColor(theme.zebraFill[0], theme.zebraFill[1], theme.zebraFill[2]);
        } else {
          doc.setFillColor(255, 255, 255);
        }
        doc.rect(marginX, y, contentWidth, rowH, 'F');

        // Crisp cell borders
        doc.setDrawColor(theme.border[0], theme.border[1], theme.border[2]);
        doc.setLineWidth(0.2);
        doc.rect(marginX, y, contentWidth, rowH, 'S');
        doc.line(colConceptX, y, colConceptX, y + rowH);
        doc.line(colFactX, y, colFactX, y + rowH);
        doc.line(colRefX, y, colRefX, y + rowH);

        // Col 1: Row number
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.6);
        doc.setTextColor(theme.tableHeaderFill[0], theme.tableHeaderFill[1], theme.tableHeaderFill[2]);
        doc.text(String(fIdx + 1), colNumX + colNumW / 2, y + 4.8, { align: 'center' });

        // Col 2: Key Concept (bold subject colour)
        drawRichLines(doc, conceptLines, colConceptX + 2.3, y + 4.6, {
          fontSizePt: 8.1,
          baseLineHeightMm: 3.85,
          style: 'bold',
          color: theme.conceptText,
        });

        // Col 3: Crisp NCERT Fact
        drawRichLines(doc, factLines, colFactX + 2.5, y + 4.6, {
          fontSizePt: 8.3,
          baseLineHeightMm: 3.85,
          style: 'normal',
          color: [24, 24, 27],
        });

        // Col 4: Compact NCERT Ref pill/tag
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.0);
        doc.setTextColor(theme.badgeText[0], theme.badgeText[1], theme.badgeText[2]);
        doc.text(refLines, colRefX + 2.0, y + 4.6);

        y += rowH;
      });

      y += 3.2;
    }

    // -----------------------------------------------------------------------
    // 3b. HIGH-YIELD RAPID-FIRE NCERT TABLE (Teal-Accented Crisp Key | Point)
    // -----------------------------------------------------------------------
    if (sec.extraNcertPoints.length > 0) {
      const tealHeader: Rgb = [15, 118, 110]; // teal-700
      const tealBorder: Rgb = [153, 246, 228]; // teal-200
      const tealZebra: Rgb = [240, 253, 250]; // teal-50
      const tealKeyText: Rgb = [17, 94, 89]; // teal-800

      const drawExtraHeader = () => {
        const hh = 6.0;
        doc.setFillColor(tealHeader[0], tealHeader[1], tealHeader[2]);
        doc.rect(marginX, y, contentWidth, hh, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.1);
        doc.setTextColor(255, 255, 255);
        doc.text('HIGH-YIELD RAPID-FIRE NCERT POINTERS (REVISE TOGETHER)', marginX + 2.8, y + 4.1);
        y += hh;
      };

      ensureSpace(14);
      drawExtraHeader();

      const extraKeyW = 46;
      const extraValW = contentWidth - extraKeyW;

      sec.extraNcertPoints.forEach((rawPoint, pIdx) => {
        const { label, detail } = splitKeyValuePoint(rawPoint);
        const cleanLabel = stripMarkdown(label);
        const cleanDetail = stripMarkdown(detail);

        if (cleanLabel) {
          const kLines = layoutRichLines(
            doc,
            parseRichPdfText(cleanLabel),
            extraKeyW - 4.5,
            8.0,
            'bold'
          );
          const vLines = layoutRichLines(
            doc,
            parseRichPdfText(cleanDetail),
            extraValW - 5,
            8.1,
            'normal'
          );

          const kH = getRichLinesTotalHeight(kLines, 3.75);
          const vH = getRichLinesTotalHeight(vLines, 3.75);
          const rowH = Math.max(6.6, Math.max(kH, vH) + 2.8);
          if (ensureSpace(rowH + 2)) {
            drawExtraHeader();
          }

          if (pIdx % 2 === 1) {
            doc.setFillColor(tealZebra[0], tealZebra[1], tealZebra[2]);
          } else {
            doc.setFillColor(255, 255, 255);
          }
          doc.rect(marginX, y, contentWidth, rowH, 'F');
          doc.setDrawColor(tealBorder[0], tealBorder[1], tealBorder[2]);
          doc.setLineWidth(0.2);
          doc.rect(marginX, y, contentWidth, rowH, 'S');
          doc.line(marginX + extraKeyW, y, marginX + extraKeyW, y + rowH);

          drawRichLines(doc, kLines, marginX + 2.5, y + 4.3, {
            fontSizePt: 8.0,
            baseLineHeightMm: 3.75,
            style: 'bold',
            color: tealKeyText,
          });

          drawRichLines(doc, vLines, marginX + extraKeyW + 2.5, y + 4.3, {
            fontSizePt: 8.1,
            baseLineHeightMm: 3.75,
            style: 'normal',
            color: [39, 39, 42],
          });

          y += rowH;
        } else {
          const vLines = layoutRichLines(
            doc,
            parseRichPdfText(cleanDetail),
            contentWidth - 9,
            8.1,
            'normal'
          );
          const vH = getRichLinesTotalHeight(vLines, 3.75);
          const rowH = Math.max(6.4, vH + 2.8);
          if (ensureSpace(rowH + 2)) {
            drawExtraHeader();
          }

          if (pIdx % 2 === 1) {
            doc.setFillColor(tealZebra[0], tealZebra[1], tealZebra[2]);
          } else {
            doc.setFillColor(255, 255, 255);
          }
          doc.rect(marginX, y, contentWidth, rowH, 'F');
          doc.setDrawColor(tealBorder[0], tealBorder[1], tealBorder[2]);
          doc.setLineWidth(0.2);
          doc.rect(marginX, y, contentWidth, rowH, 'S');

          doc.setFillColor(13, 148, 136);
          doc.circle(marginX + 3.2, y + 3.4, 0.85, 'F');

          drawRichLines(doc, vLines, marginX + 6.2, y + 4.3, {
            fontSizePt: 8.1,
            baseLineHeightMm: 3.75,
            style: 'normal',
            color: [39, 39, 42],
          });

          y += rowH;
        }
      });

      y += 3.2;
    }

    // -----------------------------------------------------------------------
    // 3c. VIBRANT AMBER NEET TRAP ALERT CALLOUT
    // -----------------------------------------------------------------------
    if (sec.trapAlert) {
      const trapLines = layoutRichLines(
        doc,
        parseRichPdfText(stripMarkdown(sec.trapAlert)),
        contentWidth - 29,
        8.2,
        'normal'
      );
      const trapContentH = getRichLinesTotalHeight(trapLines, 3.9);
      const trapH = Math.max(9.0, trapContentH + 4.2);
      ensureSpace(trapH + 4);

      // Warm amber box
      doc.setFillColor(255, 251, 235); // amber-50
      doc.setDrawColor(251, 191, 36); // amber-400
      doc.setLineWidth(0.28);
      doc.roundedRect(marginX, y, contentWidth, trapH, 1.6, 1.6, 'FD');

      // Thick left amber stripe
      doc.setFillColor(217, 119, 6); // amber-600
      doc.roundedRect(marginX, y, 2.4, trapH, 1, 1, 'F');

      // "TRAP ALERT" pill badge
      doc.setFillColor(217, 119, 6);
      doc.roundedRect(marginX + 4.4, y + 2.2, 19.5, 4.4, 1.2, 1.2, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.4);
      doc.setTextColor(255, 255, 255);
      doc.text('TRAP ALERT', marginX + 14.15, y + 5.2, { align: 'center' });

      // Crisp trap text
      drawRichLines(doc, trapLines, marginX + 26, y + 5.2, {
        fontSizePt: 8.2,
        baseLineHeightMm: 3.9,
        style: 'normal',
        color: [120, 53, 15],
      });

      y += trapH + 5.5;
    } else {
      y += 4;
    }
  });

  // =========================================================================
  // 4. COLOURFUL PAGE FOOTERS
  // =========================================================================
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);

    // Subtle 2-tone hairline divider
    doc.setDrawColor(199, 210, 254);
    doc.setLineWidth(0.3);
    doc.line(marginX, pageHeight - 10.5, pageWidth - marginX, pageHeight - 10.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(79, 70, 229);
    const brandText = 'Neo Prep';
    doc.text(brandText, marginX, pageHeight - 6.2);
    const brandWidth = doc.getTextWidth(brandText);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(113, 113, 122);
    doc.text('  |  Crisp AI Mistake Revision Sheet', marginX + brandWidth, pageHeight - 6.2);

    // Indigo page pill
    const pageLabel = `Page ${p} / ${totalPages}`;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    const pillW = doc.getTextWidth(pageLabel) + 5;
    doc.setFillColor(238, 242, 255);
    doc.roundedRect(pageWidth - marginX - pillW, pageHeight - 9.2, pillW, 4.5, 1.4, 1.4, 'F');
    doc.setTextColor(55, 48, 163);
    doc.text(pageLabel, pageWidth - marginX - pillW / 2, pageHeight - 6.1, { align: 'center' });
  }

  const filename = slugifyFilename(note.title, note.generatedAtIso);
  const pdfBlob = doc.output('blob');

  if (
    Capacitor.isNativePlatform() &&
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function'
  ) {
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
