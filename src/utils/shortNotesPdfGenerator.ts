import { Capacitor } from './capacitorBridge';
import { loadJsPdf } from './jspdfLoader';
import { PCB_SUBJECT_LABELS, ShortNoteChapter } from '../data/shortNotes';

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
  [/¹/g, '1'],
  [/²/g, '2'],
  [/³/g, '3'],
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
  [/ᵢ/g, 'i'],
  [/ₚ/g, 'p'],
  [/ₑ/g, 'e'],
  [/ₓ/g, 'x'],
  [/ᵧ/g, 'y'],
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
  [/∑/g, 'Sum '],
  [/Σ/g, 'Sum '],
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

function sanitizePdfText(raw: string): string {
  let text = raw;
  for (const [pattern, replacement] of UNICODE_REPLACEMENTS) {
    text = text.replace(pattern, replacement);
  }
  return text.replace(/[^\x0A\x20-\x7E\xA1-\xFF]/g, '');
}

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
    sanitizePdfText(
      `KNOW YOUR NCERT  |  ${PCB_SUBJECT_LABELS[chapter.subject].toUpperCase()} SHORT NOTES  |  ${chapter.classLevel.toUpperCase()}`
    ),
    marginX + 5,
    y + 6.5
  );

  doc.setTextColor(250, 250, 250);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  const titleLines = doc.splitTextToSize(
    sanitizePdfText(`Ch. ${chapter.code}: ${chapter.title}`),
    contentWidth - 10
  );
  doc.text(titleLines[0] || sanitizePdfText(chapter.title), marginX + 5, y + 14.5);

  doc.setTextColor(212, 212, 216);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(
    sanitizePdfText(`${chapter.branch}  |  ${chapter.neetUnit}  |  New NMC NEET UG Syllabus`),
    marginX + 5,
    y + 20.5
  );

  y += 29;

  // Sections
  chapter.sections.forEach((sec) => {
    const headingLines = doc.splitTextToSize(sanitizePdfText(sec.heading), contentWidth - 8);
    ensureSpace(headingLines.length * 5 + 14);

    // Section Title Bar
    doc.setFillColor(244, 244, 245);
    doc.setDrawColor(228, 228, 231);
    doc.roundedRect(marginX, y, contentWidth, headingLines.length * 5 + 4, 1.5, 1.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(24, 24, 27);
    doc.text(headingLines, marginX + 4, y + 5.2);
    y += headingLines.length * 5 + 7.5;

    // Bullets
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(39, 39, 42);

    sec.bullets.forEach((bullet) => {
      const cleanBullet = sanitizePdfText(bullet);
      const bLines = doc.splitTextToSize(`*  ${cleanBullet}`, contentWidth - 4);
      ensureSpace(bLines.length * 4.3 + 2);
      doc.text(bLines, marginX + 2, y);
      y += bLines.length * 4.3 + 1.5;
    });

    // Formula Box
    if (sec.formulas && sec.formulas.length > 0) {
      y += 1.5;
      const formulaWrapped: string[][] = sec.formulas.map((f) =>
        doc.splitTextToSize(sanitizePdfText(f), contentWidth - 10)
      );
      const totalFormulaLines = formulaWrapped.reduce((acc, l) => acc + l.length, 0);
      const boxHeight = totalFormulaLines * 4.4 + sec.formulas.length * 1.1 + 5;

      ensureSpace(boxHeight + 3);

      doc.setFillColor(250, 250, 252);
      doc.setDrawColor(212, 212, 216);
      doc.roundedRect(marginX + 1, y, contentWidth - 2, boxHeight, 1.5, 1.5, 'FD');

      let fy = y + 4.5;
      doc.setFont('courier', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(24, 24, 27);

      formulaWrapped.forEach((fLines) => {
        doc.text(fLines, marginX + 5, fy);
        fy += fLines.length * 4.4 + 1.1;
      });

      y += boxHeight + 3;
    }

    // Callout / Cyan Note Shortcut
    if (sec.callout) {
      const calloutLines = doc.splitTextToSize(
        sanitizePdfText(sec.callout),
        contentWidth - 10
      );
      const cHeight = calloutLines.length * 4.2 + 5;
      ensureSpace(cHeight + 3);

      doc.setFillColor(254, 252, 232);
      doc.setDrawColor(253, 224, 71);
      doc.roundedRect(marginX + 1, y, contentWidth - 2, cHeight, 1.5, 1.5, 'FD');

      doc.setFont('helvetica', 'bolditalic');
      doc.setFontSize(8.5);
      doc.setTextColor(146, 64, 14);
      doc.text(calloutLines, marginX + 5, y + 4.5);

      y += cHeight + 3;
    }

    y += 3;
  });

  // Personal Revision Notes (if user added any)
  if (personalNote && personalNote.trim().length > 0) {
    const pLines = doc.splitTextToSize(sanitizePdfText(personalNote.trim()), contentWidth - 8);
    ensureSpace(pLines.length * 4.3 + 16);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(24, 24, 27);
    doc.text('My Personal Revision Notes', marginX, y + 4);
    y += 7;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(63, 63, 70);
    doc.text(pLines, marginX + 2, y);
    y += pLines.length * 4.3 + 4;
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
      sanitizePdfText(`Know Your NCERT · ${chapter.title} Short Notes`),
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
