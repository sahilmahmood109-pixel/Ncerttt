import { Capacitor } from './capacitorBridge';
import { loadJsPdf } from './jspdfLoader';
import {
  drawRichLines,
  formatPdfPlainText,
  getRichLinesTotalHeight,
  layoutRichLines,
  parseRichPdfText,
} from './pdfRichText';
import { PCB_SUBJECT_LABELS, ShortNoteChapter } from '../data/shortNotes';

function slugifyNoteFilename(chapter: ShortNoteChapter): string {
  const base = `${chapter.subject}-ch${chapter.code}-${chapter.title}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return `${base || 'short-notes'}.pdf`;
}

/**
 * Generates a clean, printable A4 Short Notes PDF in-memory using jsPDF
 * so it never makes a network request to the Cloud Run proxy (which can
 * return an HTML "Cookie check" page on mobile browsers when downloading static URLs).
 */
export async function buildShortNotePdfBlob(
  chapter: ShortNoteChapter,
  personalNote?: string
): Promise<{ blob: Blob; filename: string }> {
  const jsPDF = await loadJsPdf();
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 14;
  const marginTop = 16;
  const marginBottom = 16;
  const contentWidth = pageWidth - marginX * 2;
  const maxY = pageHeight - marginBottom;

  let y = marginTop;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > maxY) {
      doc.addPage();
      y = marginTop;
    }
  };

  // Header Banner
  doc.setFillColor(24, 24, 27);
  doc.roundedRect(marginX, y, contentWidth, 24, 2.5, 2.5, 'F');

  doc.setTextColor(161, 161, 170);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text(
    formatPdfPlainText(
      `NEO PREP  |  ${PCB_SUBJECT_LABELS[chapter.subject].toUpperCase()} SHORT NOTES  |  ${chapter.classLevel.toUpperCase()}`
    ),
    marginX + 5,
    y + 6.5
  );

  doc.setTextColor(250, 250, 250);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  const titleLines = doc.splitTextToSize(
    formatPdfPlainText(`Ch. ${chapter.code}: ${chapter.title}`),
    contentWidth - 10
  );
  doc.text(titleLines[0] || formatPdfPlainText(chapter.title), marginX + 5, y + 14.5);

  doc.setTextColor(212, 212, 216);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(
    formatPdfPlainText(`${chapter.branch}  |  ${chapter.neetUnit}  |  New NMC NEET UG Syllabus`),
    marginX + 5,
    y + 20.5
  );

  y += 29;

  // Sections
  chapter.sections.forEach((sec) => {
    const headingLines = layoutRichLines(
      doc,
      parseRichPdfText(sec.heading),
      contentWidth - 8,
      10,
      'bold'
    );
    const headingHeight = getRichLinesTotalHeight(headingLines, 5);
    ensureSpace(headingHeight + 14);

    // Section Title Bar
    doc.setFillColor(244, 244, 245);
    doc.setDrawColor(228, 228, 231);
    doc.roundedRect(marginX, y, contentWidth, headingHeight + 4, 1.5, 1.5, 'FD');

    drawRichLines(doc, headingLines, marginX + 4, y + 5.2, {
      fontSizePt: 10,
      baseLineHeightMm: 5,
      style: 'bold',
      color: [24, 24, 27],
    });
    y += headingHeight + 7.5;

    // Bullets
    sec.bullets.forEach((bullet) => {
      const bLines = layoutRichLines(
        doc,
        parseRichPdfText(bullet),
        contentWidth - 7.5,
        9,
        'normal'
      );
      const bHeight = getRichLinesTotalHeight(bLines, 4.3);
      ensureSpace(bHeight + 2);

      doc.setFillColor(39, 39, 42);
      doc.circle(marginX + 3.0, y + (bLines[0]?.ascentExtra ?? 0) - 0.9, 0.55, 'F');
      drawRichLines(doc, bLines, marginX + 5.5, y, {
        fontSizePt: 9,
        baseLineHeightMm: 4.3,
        style: 'normal',
        color: [39, 39, 42],
      });
      y += bHeight + 1.5;
    });

    // Formula Box
    if (sec.formulas && sec.formulas.length > 0) {
      y += 1.5;
      const formulaWrapped = sec.formulas.map((f) =>
        layoutRichLines(doc, parseRichPdfText(f), contentWidth - 10, 8.8, 'bold')
      );
      const totalFormulaHeight = formulaWrapped.reduce(
        (acc, l) => acc + getRichLinesTotalHeight(l, 4.6) + 1.2,
        0
      );
      const boxHeight = totalFormulaHeight + 5;

      ensureSpace(boxHeight + 3);

      doc.setFillColor(250, 250, 252);
      doc.setDrawColor(212, 212, 216);
      doc.roundedRect(marginX + 1, y, contentWidth - 2, boxHeight, 1.5, 1.5, 'FD');

      let fy = y + 4.5;
      formulaWrapped.forEach((fLines) => {
        fy =
          drawRichLines(doc, fLines, marginX + 5, fy, {
            fontSizePt: 8.8,
            baseLineHeightMm: 4.6,
            style: 'bold',
            color: [24, 24, 27],
          }) + 1.2;
      });

      y += boxHeight + 3;
    }

    // Callout / Note Shortcut
    if (sec.callout) {
      const calloutLines = layoutRichLines(
        doc,
        parseRichPdfText(sec.callout),
        contentWidth - 10,
        8.5,
        'italic'
      );
      const calloutHeight = getRichLinesTotalHeight(calloutLines, 4.2);
      const cHeight = calloutHeight + 5;
      ensureSpace(cHeight + 3);

      doc.setFillColor(254, 252, 232);
      doc.setDrawColor(253, 224, 71);
      doc.roundedRect(marginX + 1, y, contentWidth - 2, cHeight, 1.5, 1.5, 'FD');

      drawRichLines(doc, calloutLines, marginX + 5, y + 4.5, {
        fontSizePt: 8.5,
        baseLineHeightMm: 4.2,
        style: 'italic',
        color: [146, 64, 14],
      });

      y += cHeight + 3;
    }

    y += 3;
  });

  // Personal Revision Notes (if user added any)
  if (personalNote && personalNote.trim().length > 0) {
    const pLines = layoutRichLines(
      doc,
      parseRichPdfText(personalNote.trim()),
      contentWidth - 8,
      9,
      'normal'
    );
    const pHeight = getRichLinesTotalHeight(pLines, 4.3);
    ensureSpace(pHeight + 16);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(24, 24, 27);
    doc.text('My Personal Revision Notes', marginX, y + 4);
    y += 7;

    drawRichLines(doc, pLines, marginX + 2, y, {
      fontSizePt: 9,
      baseLineHeightMm: 4.3,
      style: 'normal',
      color: [63, 63, 70],
    });
    y += pHeight + 4;
  }

  // Page Footers
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(228, 228, 231);
    doc.setLineWidth(0.2);
    doc.line(marginX, pageHeight - 11, pageWidth - marginX, pageHeight - 11);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(113, 113, 122);
    doc.text(
      formatPdfPlainText(`Neo Prep · ${chapter.title} Short Notes`),
      marginX,
      pageHeight - 6.5
    );
    doc.text(`Page ${p} of ${totalPages}`, pageWidth - marginX, pageHeight - 6.5, {
      align: 'right',
    });
  }

  const filename = slugifyNoteFilename(chapter);
  const blob = doc.output('blob');
  return { blob, filename };
}

export async function downloadShortNotePdf(
  chapter: ShortNoteChapter,
  personalNote?: string
): Promise<string> {
  const { blob, filename } = await buildShortNotePdfBlob(chapter, personalNote);

  if (
    Capacitor.isNativePlatform() &&
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function'
  ) {
    try {
      const pdfFile = new File([blob], filename, { type: 'application/pdf' });
      if (
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [pdfFile] })
      ) {
        await navigator.share({
          title: `${chapter.title} Short Notes`,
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
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = filename;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 15000);
    return filename;
  }

  return filename;
}
