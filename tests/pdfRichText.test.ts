import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  formatPdfPlainText,
  parseRichPdfText,
} from '../src/utils/pdfRichText.ts';

function hasRawLatexLeak(text: string): boolean {
  return /(\$|\\mathrm|\\text|\\frac|\\sqrt|\\times|\\rightarrow|\\pi|\\equiv|\\bar|\\overset|\\left|\\right|\\%)/.test(
    text
  );
}

test('parses chemical formulas, charges, and LaTeX from Mock PDF screenshots cleanly', () => {
  const samples = [
    'In a test tube, dilute $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ was added',
    'Sulphide, $\\mathrm{S}^{2-}$',
    'Acetate, $\\mathrm{CH}_{3}\\bar{\\mathrm{COO}}$',
    '$\\mathrm{C}_{2}\\mathrm{H}_{7}\\mathrm{N}_{2}$',
    'For N[[SUB:2]] + 3H[[SUB:2]] $\\rightarrow$ 2NH[[SUB:3]], $\\frac{d[NH_{3}]}{dt}$ = 2 $\\times$ 10[[SUP:$-$4]] mol L[[SUP:$-$1]] s[[SUP:$-$1]]',
    'C = $40\\%$, H = $13.33\\%$, N = $46.67\\%$',
    'Contains no $\\pi$ bond?',
    'CH$\\equiv$CH > CH3 $-$ C$\\equiv$CH > CH2 $=$ CH2',
    '($-$) Fructose',
    'S^2-$ > Cl^$-$ > K^+ > Ca^2+',
    '$$\\text{CH}_3\\text{C}(\\text{CH}_3)_2\\text{OCH}_2\\text{CH}_3$$',
    '$R-\\mathrm{CH}_{2}-\\mathrm{CCl}_{2}-R\\overset{\\text{Reagent}}{\\rightarrow \\leftarrow} R-\\mathrm{C}\\equiv \\mathrm{C}-R$',
    'The Ksp of Ag2CrO4, AgCl, AgBr and AgI are $1.1 \\times 10^{-12}$, $1.8 \\times 10^{-10}$',
  ];

  for (const sample of samples) {
    const plain = formatPdfPlainText(sample);
    assert.equal(
      hasRawLatexLeak(plain),
      false,
      `Found raw LaTeX leak in formatted output: "${plain}" (from "${sample}")`
    );
    assert.ok(plain.length > 0, `Formatted output should not be empty for "${sample}"`);
  }
});

test('emits real stacked fraction, subscript, superscript, and symbol tokens', () => {
  const tokens = parseRichPdfText(
    '$\\frac{d[NH_{3}]}{dt}$ = 2 $\\times$ 10[[SUP:$-$4]] mol L[[SUP:$-$1]] s[[SUP:$-$1]]'
  );
  assert.ok(tokens.some((t) => t.kind === 'frac'), 'Expected a stacked fraction token');
  assert.ok(
    tokens.some((t) => t.kind === 'text' && t.script === 'sup' && t.text === '-4'),
    'Expected superscript -4 token'
  );
  assert.ok(
    tokens.some((t) => t.kind === 'text' && t.text.includes('×')),
    'Expected multiplication sign ×'
  );

  const piTokens = parseRichPdfText('Which molecule has no $\\pi$ bond?');
  assert.ok(
    piTokens.some((t) => t.kind === 'text' && t.font === 'symbol' && t.text === 'p'),
    'Expected PDF Symbol glyph for π'
  );
});

test('auto-formats plain chemical formulas with subscripts without corrupting Q/Ch labels', () => {
  const chem = parseRichPdfText('Al2O3 + Na3AlF6 + CaF2');
  assert.ok(
    chem.some((t) => t.kind === 'text' && t.script === 'sub' && t.text === '2'),
    'Expected subscript 2 in Al2O3'
  );
  assert.ok(
    chem.some((t) => t.kind === 'text' && t.script === 'sub' && t.text === '6'),
    'Expected subscript 6 in Na3AlF6'
  );

  const labels = parseRichPdfText('Q14. [Chemistry · Ch.7] at 1273 K');
  assert.equal(
    labels.some((t) => t.kind === 'text' && t.script === 'sub'),
    false,
    'Should NOT subscript Q14, Ch.7, or 1273 K'
  );
});

test('handles acetate overbar and broken exponent syntax cleanly', () => {
  const acetate = parseRichPdfText('$\\mathrm{CH}_{3}\\bar{\\mathrm{COO}}$');
  assert.ok(
    acetate.some((t) => t.kind === 'text' && t.script === 'sub' && t.text === '3'),
    'Expected subscript 3 in CH3'
  );
  assert.ok(
    acetate.some((t) => t.kind === 'text' && t.script === 'sup' && t.text === '-'),
    'Expected superscript - charge on COO-'
  );

  const brokenExp = parseRichPdfText('2 $\\times$ 10^$-4 mol L^$-1 s^$-1');
  assert.ok(
    brokenExp.some((t) => t.kind === 'text' && t.script === 'sup' && t.text === '-4'),
    'Expected superscript -4 from broken 10^$-4 syntax'
  );
});

test('handles NO2, CH≡CH boundary, and Greek duplicate option deduplication', () => {
  const no2 = parseRichPdfText('NO2');
  assert.ok(
    no2.some((t) => t.kind === 'text' && t.script === 'sub' && t.text === '2'),
    'Expected subscript 2 in NO2'
  );

  const ethyne = formatPdfPlainText('CH$\\equiv$CH > CH3$-$C$\\equiv$CH > CH2$=$CH2');
  assert.ok(ethyne.includes('==='), `Expected triple bond === in "${ethyne}"`);
  assert.ok(ethyne.includes('='), `Expected double bond = in "${ethyne}"`);

  const plainNoLeak = formatPdfPlainText(
    'Three wires: 2μ₀I²/(πd), λπ/(ε₀a), √2, ω, Λₘ°'
  );
  // Strictly WinAnsi-safe (no raw Unicode Greek/math bytes that corrupt jsPDF helvetica)
  assert.equal(
    /[^\x20-\x7E\xA1-\xFF]/.test(plainNoLeak),
    false,
    `formatPdfPlainText leaked non-WinAnsi chars: "${plainNoLeak}"`
  );
});

test('handles unclosed [[SUB:, [[SUP:, and [[U: markers without hanging', () => {
  const s1 = formatPdfPlainText('Test [[SUB:2 without close');
  const s2 = formatPdfPlainText('Test [[SUP:3 without close');
  const s3 = formatPdfPlainText('Test [[U:underline without close');
  assert.ok(s1.length > 0);
  assert.ok(s2.length > 0);
  assert.ok(s3.length > 0);
});

test('never emits unescaped backslash for therefore symbol and skips PWO128 codes', () => {
  const tokens = parseRichPdfText('$\\therefore$ Bond order = 2.5 (PWO128)');
  assert.equal(
    tokens.some((t) => t.kind === 'text' && t.font === 'symbol' && t.text.includes('\\')),
    false,
    'Must never emit raw backslash in PDF Symbol font (causes Unterminated string)'
  );
  assert.equal(
    tokens.some((t) => t.kind === 'text' && t.script === 'sub' && t.text === '128'),
    false,
    'Must not subscript module code PWO128'
  );
});



