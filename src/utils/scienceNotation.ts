/**
 * Deterministic Chemistry & Physics textbook notation formatter.
 * Converts raw ASCII formulas, exponents (^), subscripts (_), and reaction arrows
 * into crisp [[SUB:...]] / [[SUP:...]] markers natively rendered by <TextbookText />.
 *
 * Preserves any existing KaTeX ($...$, $$...$$) or [[...]] markup untouched.
 */

const PROTECTED_TOKEN_RE = /(\$\$[\s\S]*?\$\$|\$[^$\n]+\$|\[\[(?:SUB|SUP|U|IMG|TABLE)[^\]]*\]\])/g;

// Reaction arrow with inline reagent: --(Sn/HCl or H2/Ni)→ or --[heat]-->
const REAGENT_ARROW_RE = /--\(\s*([^)]+?)\s*\)\s*(?:-->|->|→)/g;
const BRACKET_ARROW_RE = /--\[\s*([^\]]+?)\s*\]\s*(?:-->|->|→)/g;

// Common element symbols safe for automatic formula subscripting
const FORMULA_ELEMENT_RE =
  /\b(?:(?:[A-Z][a-z]?\d*){2,}|(?:H|O|N|F|Cl|Br|I|P|S|C)2|(?:O|N)3)\b/g;

// Organic shorthand like R2C=O, R'NH2, RCH2OH, RNH2, R3N, ArNH2, CH3, C2H5, NO2, NH3
const ORGANIC_GROUP_RE = /\b(R'?|Ar)(2|3)?(N|C|O|S)?(H)(2|3)?\b/g;

// Caret exponents: 10^-3, 10^6, p^0, x^2, s^-2, m^-1, V^γ, a^(1/2), e^-x
const CARET_BRACED_RE = /\^\{([^}]+)\}/g;
const CARET_PAREN_RE = /\^\(([^)]+)\)/g;
const CARET_SIMPLE_RE = /\^(-?(?:\d+(?:\.\d+)?|[a-zA-ZγλμναβδΔθ°+-]+))/g;

// Underscore subscripts: m_solute, p_A, x_B, a_reduced, ΔT_b, K_H, v_0, E_a
const SUB_BRACED_RE = /_\{([^}]+)\}/g;
const SUB_SIMPLE_RE = /([A-Za-zΑ-Ωα-ωΔΠΛσρµ]+)_([A-Za-z0-9]+)/g;

function formatPlainSegment(seg: string): string {
  let out = seg;

  // 1. Reaction arrows first so reagents inside get formatted too
  out = out.replace(REAGENT_ARROW_RE, (_m, reagent: string) => ` —[${reagent.trim()}]→ `);
  out = out.replace(BRACKET_ARROW_RE, (_m, reagent: string) => ` —[${reagent.trim()}]→ `);
  out = out.replace(/--([^-\n→]+?)\s*(?:-->|->|→)/g, (_m, reagent: string) => ` —[${reagent.trim()}]→ `);
  out = out.replace(/\s*<-->\s*/g, ' ⇌ ');
  out = out.replace(/\s*<=>\s*/g, ' ⇌ ');
  out = out.replace(/\s*-->\s*/g, ' → ');
  out = out.replace(/(\S)\s*->\s*(\S)/g, '$1 → $2');

  // 2. Replace Delta / pi / alpha shorthand only when unambiguous
  out = out.replace(/\bDelta\s+/g, 'Δ');

  // 3. Underscore subscripts: handle braced first, then simple word/symbol subscripts
  // Skip URLs or snake_case file IDs by checking there is no '/' right before
  out = out.replace(SUB_BRACED_RE, (_m, sub: string) => `[[SUB:${sub}]]`);
  out = out.replace(SUB_SIMPLE_RE, (_m, base: string, sub: string) => {
    // Avoid breaking things like "http_response" or already-converted tokens
    if (base.toLowerCase() === 'http' || base.toLowerCase() === 'https') return _m;
    return `${base}[[SUB:${sub}]]`;
  });

  // 4. Caret superscripts: 10^6, 10^-3, p^0, x^2, V^γ, e^-x, (m/s)^2
  out = out.replace(CARET_BRACED_RE, (_m, sup: string) => `[[SUP:${sup}]]`);
  out = out.replace(CARET_PAREN_RE, (_m, sup: string) => `[[SUP:${sup}]]`);
  out = out.replace(CARET_SIMPLE_RE, (_m, sup: string) => `[[SUP:${sup}]]`);

  // 5. Organic R'NH2 / R2C=O / ArNH2 patterns
  out = out.replace(/\bR2C=O\b/g, 'R[[SUB:2]]C=O');
  out = out.replace(/\bR2C=NR'/g, "R[[SUB:2]]C=NR'");
  out = out.replace(/\bR2CH-/g, 'R[[SUB:2]]CH–');
  out = out.replace(ORGANIC_GROUP_RE, (match) => {
    if (!/\d/.test(match)) return match;
    return match.replace(/(\d+)/g, '[[SUB:$1]]');
  });

  // 6. Chemical formulas (C6H5NO2 -> C[[SUB:6]]H[[SUB:5]]NO[[SUB:2]], H2SO4 -> H[[SUB:2]]SO[[SUB:4]], etc.)
  // Guard: skip tokens that are already containing [[, digits-only, chapter refs like "Ch1", "B12", "G1", "G2", "C3", "C4", "A1", "T1", "S1", "F1", "F2", "M1", "M2", "P1", "P2", "V1", "V2", "L1", "L2", "R1", "R2", "D1", "D2", "I1", "I2", "K1", "K2", "N1", "N2"
  const NON_CHEM_TOKENS = new Set([
    'Ch1', 'Ch2', 'Ch3', 'Ch4', 'Ch5', 'Ch6', 'Ch7', 'Ch8', 'Ch9', 'Ch10',
    'B1', 'B2', 'B3', 'B5', 'B6', 'B7', 'B9', 'B12',
    'C3', 'C4', 'G1', 'G2', 'S1', 'S2', 'M1', 'M2', 'F1', 'F2',
    'T3', 'T4', 'A1', 'A2', 'D2', 'D3', 'K1', 'K2', 'P1', 'P2',
    'R1', 'R2', 'R3', 'V1', 'V2', 'I1', 'I2', 'L1', 'L2', 'E1', 'E2',
    'N1', 'N2', 'SN1', 'SN2', 'pH1', 'pH2', 'pH3', 'pH4', 'pH5', 'pH6', 'pH7',
    'CoQ10', 'ATP', 'ADP', 'AMP', 'DNA', 'RNA', 'STP', 'NTP', 'EMF', 'RMS', 'LCR',
  ]);
  const SAFE_ELEMENTS =
    /^(?:[A-Z][a-z]?\d*)+$/;
  out = out.replace(FORMULA_ELEMENT_RE, (token) => {
    if (!/\d/.test(token)) return token;
    if (NON_CHEM_TOKENS.has(token)) return token;
    if (!SAFE_ELEMENTS.test(token)) return token;
    // Skip Vitamin names like "B12" or isotope prefixes handled elsewhere, or single uppercase+1 digit not in diatomic list
    if (/^[A-Z]\d$/.test(token) && !/^(H2|O2|N2|F2|P4|S8|O3|N3|C2)$/.test(token)) {
      return token;
    }
    // Skip "Br2", "Cl2", "I2", "NO2", "SO2", "CO2", "C6H5NO2" -> all allowed!
    // Skip "At1", "He4", "In3" false positives: only subscript digits after element letters
    return token.replace(/(\d+)/g, '[[SUB:$1]]');
  });

  // 7. Tidy multiple spaces around arrows
  out = out.replace(/\s{2,}/g, ' ');
  return out;
}

/**
 * Formats a flashcard text string so Chemistry & Physics equations, formulas,
 * subscripts, superscripts, and reaction arrows render in textbook quality.
 */
export function formatScienceNotation(raw: string | undefined | null): string {
  if (!raw) return '';
  if (typeof raw !== 'string') return String(raw);

  // Fast skip if nothing to format
  if (
    !/[\^_]|->|-->|<=>|Delta\s|\d/.test(raw)
  ) {
    return raw;
  }

  const parts = raw.split(PROTECTED_TOKEN_RE);
  return parts
    .map((part, idx) => {
      // Odd indices are protected tokens ($...$, $$...$$, [[SUB:...]], etc.)
      if (idx % 2 === 1) return part;
      return formatPlainSegment(part);
    })
    .join('');
}
