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

test('subscripts all common chemical formulas and stoichiometric coefficients safely', () => {
  const formulas: Array<[string, string[]]> = [
    ['HNO3', ['3']],
    ['H2SO4', ['2', '4']],
    ['CH3CHO', ['3']],
    ['CH3COOH', ['3']],
    ['conc. HNO3', ['3']],
    ['conc.H2SO4', ['2', '4']],
    ['2.0 M HNO3', ['3']],
    ['Ca(OH)2', ['2']],
    ['KMnO4', ['4']],
    ['Na2CO3', ['2', '3']],
    ['Al2(SO4)3', ['2', '4', '3']],
    ['Fe(CO)5', ['5']],
    ['C6H5OH', ['6', '5']],
    ['Ag2CrO4', ['2', '4']],
    ['Na3AlF6', ['3', '6']],
    ['K2Cr2O7', ['2', '2', '7']],
    ['CH3CH2OH', ['3', '2']],
    ['NH4OH', ['4']],
    ['2H2SO4', ['2', '4']],
    ['2HNO3', ['3']],
    ['3H2', ['2']],
    ['2NH3', ['3']],
    ['2H2 + O2 -> 2H2O', ['2', '2', '2']],
  ];

  for (const [input, expectedSubs] of formulas) {
    const tokens = parseRichPdfText(input);
    const actualSubs = tokens
      .filter((t): t is Extract<typeof t, { kind: 'text' }> => t.kind === 'text' && t.script === 'sub')
      .map((t) => t.text);
    assert.deepEqual(actualSubs, expectedSubs, `Unexpected subscripts for "${input}"`);
  }

  // Leading stoichiometric digit stays normal script
  const twoH2SO4 = parseRichPdfText('2H2SO4');
  assert.equal(twoH2SO4[0].kind, 'text');
  if (twoH2SO4[0].kind === 'text') {
    assert.equal(twoH2SO4[0].text, '2');
    assert.equal(twoH2SO4[0].script, undefined, 'Leading coefficient 2 must not be subscripted');
  }

  // Non-chemical labels and units must NOT be subscripted
  for (const safe of ['Q14', 'Ch.7', 'PWO128', '1273 K', 'SN1', '1273K', '2D', '10A2']) {
    const tokens = parseRichPdfText(safe);
    assert.equal(
      tokens.some((t) => t.kind === 'text' && t.script === 'sub'),
      false,
      `Must NOT subscript non-chemical token "${safe}"`
    );
  }
});

test('converts plain ASCII sqrt(...), sqrt (...), and Unicode √ into real vector sqrt tokens', () => {
  const cases: Array<[string, string]> = [
    ['sqrt(2):1', '2'],
    ['sqrt (2):1', '2'],
    ['√2:1', '2'],
    ['1/sqrt(2)', '2'],
    ['sqrt(3)/2', '3'],
    ['√(3)/2', '3'],
    ['sqrt((2))', '(2)'],
  ];

  for (const [input, expectedInner] of cases) {
    const tokens = parseRichPdfText(input);
    const sqrtTok = tokens.find((t) => t.kind === 'sqrt');
    assert.ok(sqrtTok && sqrtTok.kind === 'sqrt', `Expected vector sqrt token for "${input}"`);
    const innerText = sqrtTok.inner
      .filter((t): t is Extract<typeof t, { kind: 'text' }> => t.kind === 'text')
      .map((t) => t.text)
      .join('');
    assert.equal(innerText, expectedInner, `Unexpected sqrt inner content for "${input}"`);
    assert.equal(
      formatPdfPlainText(input).includes('sqrt ('),
      false,
      `Plain text should not keep spaced "sqrt (" for "${input}"`
    );
  }

  // Nested expression inside sqrt(...) keeps superscripts
  const nested = parseRichPdfText('sqrt(a^2 + b^2)');
  const nestedSqrt = nested.find((t) => t.kind === 'sqrt');
  assert.ok(nestedSqrt && nestedSqrt.kind === 'sqrt');
  assert.ok(
    nestedSqrt.inner.some((t) => t.kind === 'text' && t.script === 'sup' && t.text === '2'),
    'Expected superscript 2 inside sqrt(a^2 + b^2)'
  );

  // Should not false-match identifier suffix or hang on unclosed sqrt(
  const idToks = parseRichPdfText('mysqrt(2)');
  assert.equal(idToks.some((t) => t.kind === 'sqrt'), false);
  const unclosed = parseRichPdfText('sqrt(2');
  assert.equal(unclosed.some((t) => t.kind === 'sqrt'), false);
});

test('renders alpha symbol consistently for Unicode α, inline $\\alpha$, and bare \\alpha', () => {
  for (const input of [
    'two successive α-emissions',
    'two successive $\\alpha$-emissions',
    'two successive \\alpha-emissions',
  ]) {
    const tokens = parseRichPdfText(input);
    assert.ok(
      tokens.some((t) => t.kind === 'text' && t.font === 'symbol' && t.text === 'a'),
      `Expected PDF Symbol glyph 'a' for α in "${input}"`
    );
    const plain = formatPdfPlainText(input);
    assert.equal(plain, 'two successive alpha-emissions', `Unexpected plain text for "${input}"`);
  }
});



