import { Capacitor } from './capacitorBridge';
import { loadJsPdf } from './jspdfLoader';
import { AiMistakeNote } from '../types/ncert';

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
  [/×/g, 'x'],
  [/÷/g, '/'],
  [/±/g, '+/-'],
  [/−/g, '-'],
  [/–/g, '-'],
  [/—/g, '-'],
  [/‘|’/g, "'"],
  [/“|”/g, '"'],
  [/…/g, '...'],
  [/•/g, '*'],
  [/·/g, '|'],
  [/⋯/g, '...'],
  [/′/g, "'"],
  [/″/g, '"'],
  [/\u00A0/g, ' '],
];

function sanitizePdfText(raw: string): string {
  let text = raw || '';
  for (const [pattern, replacement] of UNICODE_REPLACEMENTS) {
    text = text.replace(pattern, replacement);
  }
  return text.replace(/[^\x0A\x20-\x7E\xA1-\xFF]/g, '');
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
  return 'All Subjects (Zoo, Bot, Chem, Phy)';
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
  const marginX = 14;
  const marginTop = 16;
  const marginBottom = 16;
  const contentWidth = pageWidth - marginX * 2;
  const maxY = pageHeight - marginBottom;

  const safeTitle = sanitizePdfText(note.title || 'NCERT Mistake Revision Sheet');
  const dateStr = new Date(note.generatedAtIso || Date.now()).toLocaleDateString('en-IN', {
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
  // 1. HEADER BANNER
  // =========================================================================
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  const titleLines = doc.splitTextToSize(safeTitle, contentWidth - 10).slice(0, 2);
  const headerHeight = titleLines.length > 1 ? 30 : 25;

  doc.setFillColor(24, 24, 27); // zinc-900
  doc.roundedRect(marginX, y, contentWidth, headerHeight, 2.5, 2.5, 'F');

  doc.setTextColor(161, 161, 170); // zinc-400
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('KNOW YOUR NCERT  |  PERSONALIZED NCERT MISTAKE REVISION NOTES', marginX + 5, y + 6.5);

  doc.setTextColor(250, 250, 250);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text(titleLines, marginX + 5, y + 13.5);

  doc.setTextColor(212, 212, 216);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(
    sanitizePdfText(
      `Generated ${dateStr}  |  Scope: ${formatScopeLabel(note.subjectScope)}  |  ${note.mistakeCount} Mistake${note.mistakeCount === 1 ? '' : 's'} Analyzed`
    ),
    marginX + 5,
    y + headerHeight - 4.2
  );

  y += headerHeight + 5;

  // =========================================================================
  // 2. EXECUTIVE FOCUS SUMMARY
  // =========================================================================
  if (note.executiveSummary) {
    const summaryText = sanitizePdfText(note.executiveSummary);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    const summaryLines = doc.splitTextToSize(summaryText, contentWidth - 8);
    const boxHeight = summaryLines.length * 4.4 + 10;
    ensureSpace(boxHeight + 4);

    doc.setFillColor(244, 244, 245); // zinc-100
    doc.setDrawColor(212, 212, 216);
    doc.roundedRect(marginX, y, contentWidth, boxHeight, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(5, 150, 105); // emerald-600
    doc.text('REVISION FOCUS BRIEF', marginX + 4, y + 5.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(39, 39, 42);
    doc.text(summaryLines, marginX + 4, y + 10.5);

    y += boxHeight + 6;
  }

  // =========================================================================
  // 3. CHAPTER-WISE REVISION MODULES
  // =========================================================================
  note.chapterSections.forEach((sec, idx) => {
    ensureSpace(24);

    // Chapter Heading Bar
    doc.setFillColor(250, 250, 250);
    doc.setDrawColor(212, 212, 216);
    doc.roundedRect(marginX, y, contentWidth, 9.5, 1.5, 1.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(24, 24, 27);
    const chapterHeading = sanitizePdfText(`${idx + 1}. ${sec.chapter}`);
    doc.text(chapterHeading, marginX + 3.5, y + 6.3);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(5, 150, 105);
    doc.text(sanitizePdfText(sec.subject.toUpperCase()), pageWidth - marginX - 3.5, y + 6.3, {
      align: 'right',
    });

    y += 13;

    // 3a. Corrected NCERT Facts
    if (sec.correctedFacts.length > 0) {
      ensureSpace(10);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(24, 24, 27);
      doc.text('CORRECTED NCERT FACTS (FROM YOUR MISTAKES)', marginX, y);
      y += 4.5;

      sec.correctedFacts.forEach((fact) => {
        const refSuffix = fact.ncertRef ? ` [${sanitizePdfText(fact.ncertRef)}]` : '';
        const bulletText = sanitizePdfText(`${fact.statement}${refSuffix}`);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        const lines = doc.splitTextToSize(bulletText, contentWidth - 7);
        const needed = lines.length * 4.3 + 2.2;
        ensureSpace(needed);

        doc.setFillColor(5, 150, 105);
        doc.circle(marginX + 2.2, y - 1.1, 0.9, 'F');

        doc.setTextColor(24, 24, 27);
        doc.text(lines, marginX + 5.5, y);
        y += lines.length * 4.3 + 1.8;
      });

      y += 2;
    }

    // 3b. Extra High-Yield NCERT Points
    if (sec.extraNcertPoints.length > 0) {
      ensureSpace(10);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(5, 150, 105);
      doc.text('EXTRA HIGH-YIELD NCERT POINTS TO REVISE TOGETHER', marginX, y);
      y += 4.5;

      sec.extraNcertPoints.forEach((point) => {
        const pointText = sanitizePdfText(point);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.8);
        const lines = doc.splitTextToSize(pointText, contentWidth - 7);
        const needed = lines.length * 4.2 + 2.0;
        ensureSpace(needed);

        doc.setDrawColor(82, 82, 91);
        doc.setLineWidth(0.35);
        doc.line(marginX + 1.5, y - 1.1, marginX + 3.5, y - 1.1);

        doc.setTextColor(63, 63, 70);
        doc.text(lines, marginX + 5.5, y);
        y += lines.length * 4.2 + 1.6;
      });

      y += 2;
    }

    // 3c. NEET Trap Alert
    if (sec.trapAlert) {
      const trapText = sanitizePdfText(`NEET TRAP ALERT: ${sec.trapAlert}`);
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8.5);
      const trapLines = doc.splitTextToSize(trapText, contentWidth - 8);
      const trapH = trapLines.length * 4.1 + 5.2;
      ensureSpace(trapH + 4);

      doc.setFillColor(255, 251, 235); // amber-50
      doc.setDrawColor(245, 158, 11); // amber-500
      doc.setLineWidth(0.25);
      doc.roundedRect(marginX, y, contentWidth, trapH, 1.5, 1.5, 'FD');

      doc.setTextColor(146, 64, 14); // amber-800
      doc.text(trapLines, marginX + 4, y + 4.8);
      y += trapH + 6;
    } else {
      y += 4;
    }
  });

  // =========================================================================
  // 4. PAGE FOOTERS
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
    doc.text('Know Your NCERT | Personalized NCERT Revision Sheet', marginX, pageHeight - 6.5);
    doc.text(`Page ${p} of ${totalPages}`, pageWidth - marginX, pageHeight - 6.5, {
      align: 'right',
    });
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
