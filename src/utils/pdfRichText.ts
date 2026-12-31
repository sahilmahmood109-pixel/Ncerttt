/**
 * Zero-dependency, offline-safe LaTeX / Scientific Notation / Custom Markup
 * parser and vector layout renderer for jsPDF (works identically on Web and
 * Android Capacitor WebView with no HTML/Canvas dependency).
 */

export type RichFontKind = 'helvetica' | 'symbol';
export type RichFontStyle = 'normal' | 'bold' | 'italic';

export type RichToken =
  | {
      kind: 'text';
      text: string;
      font: RichFontKind;
      script?: 'normal' | 'sub' | 'sup';
      overline?: boolean;
      underline?: boolean;
      /** True when this token should stay attached to neighbors (no wrap break inside formula) */
      atomic?: boolean;
    }
  | {
      kind: 'frac';
      num: RichToken[];
      den: RichToken[];
    }
  | {
      kind: 'sqrt';
      inner: RichToken[];
    }
  | {
      kind: 'newline';
    };

export interface RichWord {
  tokens: RichToken[];
  isSpace: boolean;
  isNewline: boolean;
}

export interface RichLine {
  tokens: RichToken[];
  width: number;
  /** Extra height above baseline (mm) for stacked fractions/roots */
  ascentExtra: number;
  /** Extra height below baseline (mm) for stacked fractions */
  descentExtra: number;
}

/**
 * Maps Unicode symbols & LaTeX operators that jsPDF's built-in WinAnsi
 * `helvetica` font cannot render onto PDF's standard 14-font `symbol` glyph codes.
 */
const SYMBOL_GLYPHS: Record<string, string> = {
  // Lowercase Greek
  'α': 'a',
  'β': 'b',
  'χ': 'c',
  'δ': 'd',
  'ε': 'e',
  'ϵ': 'e',
  'φ': 'f',
  'ϕ': 'j',
  'γ': 'g',
  'η': 'h',
  'ι': 'i',
  'κ': 'k',
  'λ': 'l',
  'μ': 'm',
  'ν': 'n',
  'ω': 'w',
  'π': 'p',
  'θ': 'q',
  'ϑ': 'J',
  'ρ': 'r',
  'σ': 's',
  'τ': 't',
  'υ': 'u',
  'ξ': 'x',
  'ψ': 'y',
  'ζ': 'z',
  // Uppercase Greek
  'Δ': 'D',
  'Φ': 'F',
  'Γ': 'G',
  'Θ': 'Q',
  'Λ': 'L',
  'Π': 'P',
  'Σ': 'S',
  'Ω': 'W',
  'Ξ': 'X',
  'Ψ': 'Y',
  // Arrows
  '↔': '\xAB',
  '←': '\xAC',
  '↑': '\xAD',
  '→': '\xAE',
  '↓': '\xAF',
  '⇔': '\xDB',
  '⇐': '\xDC',
  '⇑': '\xDD',
  '⇒': '\xDE',
  '⇓': '\xDF',
  // Math & relations
  '≤': '\xA3',
  '∞': '\xA5',
  '∝': '\xB5',
  '∂': '\xB6',
  '≠': '\xB9',
  '≡': '\xBA',
  '≈': '\xBB',
  '≥': '\xB3',
  '⊥': '\x5E',
  '∇': '\xD1',
  '√': '\xD6',
  '∠': '\xD0',
  '∈': '\xCE',
  '∉': '\xCF',
  '⊂': '\xCC',
  '⊃': '\xC9',
  '∪': '\xC8',
  '∩': '\xC7',
  '′': '\xA2',
  '″': '\xB2',
  '⊗': '\xC4',
  '⊕': '\xC5',
  '⋅': '\xD7',
};

/** Safe ASCII/WinAnsi substitutions for symbols not in either helvetica or symbol */
const FALLBACK_CHAR_MAP: Record<string, string> = {
  '−': '-',
  '–': '-',
  '—': '-',
  '‘': "'",
  '’': "'",
  '“': '"',
  '”': '"',
  '…': '...',
  '⋯': '...',
  '•': '·',
  '⇌': '<=>',
  '⇄': '<=>',
  '↔': '<->',
  '∵': 'since',
  '∴': 'Therefore,',
  'Å': 'A',
  '℃': '°C',
  '℉': '°F',
  'ℓ': 'L',
  'ℎ': 'h',
  '\u00A0': ' ',
  '\u2009': ' ',
  '\u200A': ' ',
  '\u200B': '',
  '\u202F': ' ',
  '\uFEFF': '',
  // Unicode subscripts -> plain digits (handled as sub script if needed)
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
  '₊': '+',
  '₋': '-',
  '₌': '=',
  '₍': '(',
  '₎': ')',
  // Unicode superscripts -> plain chars
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  '⁺': '+',
  '⁻': '-',
  '⁼': '=',
  '⁽': '(',
  '⁾': ')',
  'ⁿ': 'n',
  'ⁱ': 'i',
};

const UNICODE_SUB_CHARS = new Set('₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎');
const UNICODE_SUP_CHARS = new Set('⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱ');

const LATEX_SYMBOLS: Record<string, string> = {
  // Arrows
  rightarrow: '→',
  longrightarrow: '→',
  to: '→',
  leftarrow: '←',
  longleftarrow: '←',
  leftrightarrow: '↔',
  longleftrightarrow: '↔',
  rightleftharpoons: '⇌',
  leftrightharpoons: '⇌',
  Rightarrow: '⇒',
  Longrightarrow: '⇒',
  implies: '⇒',
  Leftarrow: '⇐',
  Leftrightarrow: '⇔',
  iff: '⇔',
  uparrow: '↑',
  downarrow: '↓',
  updownarrow: '↕',
  // Operators & relations
  times: '×',
  cdot: '·',
  div: '÷',
  pm: '±',
  mp: '∓',
  equiv: '≡',
  approx: '≈',
  simeq: '≈',
  cong: '≈',
  sim: '~',
  neq: '≠',
  ne: '≠',
  leq: '≤',
  le: '≤',
  geq: '≥',
  ge: '≥',
  ll: '<<',
  gg: '>>',
  propto: '∝',
  infty: '∞',
  therefore: '∴',
  because: '∵',
  partial: '∂',
  nabla: '∇',
  circ: '°',
  degree: '°',
  angle: '∠',
  perp: '⊥',
  parallel: '||',
  in: '∈',
  notin: '∉',
  subset: '⊂',
  supset: '⊃',
  cup: '∪',
  cap: '∩',
  dots: '...',
  cdots: '...',
  ldots: '...',
  prime: '′',
  // Greek lowercase
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  delta: 'δ',
  epsilon: 'ε',
  varepsilon: 'ε',
  zeta: 'ζ',
  eta: 'η',
  theta: 'θ',
  vartheta: 'ϑ',
  iota: 'ι',
  kappa: 'κ',
  lambda: 'λ',
  mu: 'μ',
  nu: 'ν',
  xi: 'ξ',
  pi: 'π',
  rho: 'ρ',
  sigma: 'σ',
  tau: 'τ',
  upsilon: 'υ',
  phi: 'φ',
  varphi: 'ϕ',
  chi: 'χ',
  psi: 'ψ',
  omega: 'ω',
  // Greek uppercase
  Gamma: 'Γ',
  Delta: 'Δ',
  Theta: 'Θ',
  Lambda: 'Λ',
  Xi: 'Ξ',
  Pi: 'Π',
  Sigma: 'Σ',
  Upsilon: 'Υ',
  Phi: 'Φ',
  Psi: 'Ψ',
  Omega: 'Ω',
  // Math functions rendered upright
  sin: 'sin',
  cos: 'cos',
  tan: 'tan',
  cot: 'cot',
  sec: 'sec',
  csc: 'csc',
  log: 'log',
  ln: 'ln',
  exp: 'exp',
  lim: 'lim',
  max: 'max',
  min: 'min',
  det: 'det',
  deg: 'deg',
  // Spacing
  quad: '  ',
  qquad: '    ',
  enspace: ' ',
  thinspace: ' ',
};

const WINANSI_SAFE_RE = /^[\x0A\x20-\x7E\xA1-\xFF]$/;

function isWinAnsiSafe(ch: string): boolean {
  return WINANSI_SAFE_RE.test(ch);
}

/**
 * Reads a balanced `{...}` group starting at `start` (pointing at `{`).
 * Returns the inner substring and the index immediately after the closing `}`.
 */
function readBraceGroup(str: string, start: number): { content: string; end: number } | null {
  if (str[start] !== '{') return null;
  let depth = 0;
  for (let i = start; i < str.length; i++) {
    const ch = str[i];
    if (ch === '\\' && i + 1 < str.length) {
      i++;
      continue;
    }
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) {
        return { content: str.slice(start + 1, i), end: i + 1 };
      }
    }
  }
  return { content: str.slice(start + 1), end: str.length };
}

/**
 * Reads a balanced `(...)` group starting at `start` (pointing at `(`).
 * Returns the inner substring and the index immediately after the closing `)`,
 * or null if unclosed.
 */
function readParenGroup(str: string, start: number): { content: string; end: number } | null {
  if (str[start] !== '(') return null;
  let depth = 0;
  for (let i = start; i < str.length; i++) {
    const ch = str[i];
    if (ch === '\\' && i + 1 < str.length) {
      i++;
      continue;
    }
    if (ch === '(') depth++;
    else if (ch === ')') {
      depth--;
      if (depth === 0) {
        return { content: str.slice(start + 1, i), end: i + 1 };
      }
    }
  }
  return null;
}

/**
 * Reads a LaTeX argument: either a balanced `{...}` group, a `\cmd`, or a single char.
 */
function readLatexArg(str: string, start: number): { content: string; end: number } {
  let i = start;
  while (i < str.length && str[i] === ' ') i++;
  if (i >= str.length) return { content: '', end: i };
  if (str[i] === '{') {
    const grp = readBraceGroup(str, i);
    if (grp) return grp;
  }
  if (str[i] === '\\') {
    const m = /^\\([a-zA-Z]+|.)/.exec(str.slice(i));
    if (m) return { content: m[0], end: i + m[0].length };
  }
  return { content: str[i], end: i + 1 };
}

function appendTextWithFont(
  out: RichToken[],
  rawText: string,
  script: 'normal' | 'sub' | 'sup',
  overline = false,
  underline = false,
  atomic = false
): void {
  if (!rawText) return;

  const pushChunk = (text: string, font: RichFontKind, effScript: 'normal' | 'sub' | 'sup') => {
    if (!text) return;
    const prev = out[out.length - 1];
    if (
      prev &&
      prev.kind === 'text' &&
      prev.font === font &&
      (prev.script ?? 'normal') === effScript &&
      Boolean(prev.overline) === overline &&
      Boolean(prev.underline) === underline &&
      Boolean(prev.atomic) === atomic
    ) {
      prev.text += text;
    } else {
      out.push({
        kind: 'text',
        text,
        font,
        script: effScript === 'normal' ? undefined : effScript,
        overline: overline || undefined,
        underline: underline || undefined,
        atomic: atomic || undefined,
      });
    }
  };

  for (const ch of rawText) {
    if (ch === '\n') {
      out.push({ kind: 'newline' });
      continue;
    }
    if (UNICODE_SUB_CHARS.has(ch)) {
      const mapped = FALLBACK_CHAR_MAP[ch] ?? ch;
      pushChunk(mapped, 'helvetica', 'sub');
      continue;
    }
    if (UNICODE_SUP_CHARS.has(ch)) {
      const mapped = FALLBACK_CHAR_MAP[ch] ?? ch;
      pushChunk(mapped, 'helvetica', 'sup');
      continue;
    }
    // Special arrow fallback for ⇌ (no single glyph in PDF Symbol font)
    if (ch === '⇌' || ch === '⇄') {
      pushChunk(' ', 'helvetica', script);
      pushChunk('\xAC', 'symbol', script);
      pushChunk('\xAE', 'symbol', script);
      pushChunk(' ', 'helvetica', script);
      continue;
    }
    if (ch === '↔' && SYMBOL_GLYPHS[ch]) {
      pushChunk(SYMBOL_GLYPHS[ch], 'symbol', script);
      continue;
    }
    const sym = SYMBOL_GLYPHS[ch];
    if (sym) {
      pushChunk(sym, 'symbol', script);
      continue;
    }
    if (ch in FALLBACK_CHAR_MAP) {
      const mapped = FALLBACK_CHAR_MAP[ch];
      if (mapped) pushChunk(mapped, 'helvetica', script);
      continue;
    }
    if (isWinAnsiSafe(ch)) {
      pushChunk(ch, 'helvetica', script);
    }
  }
}

/**
 * Pre-normalizes messy mixed PYQ strings (like `10^$-4`, `S^2-$`, `[[SUP:$-$4]]`,
 * `$$...$$`, and `\left`/`\right` pairs) before tokenizing.
 */
function preprocessRawText(raw: string): string {
  if (!raw) return '';
  let s = raw
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/\[\[IMG:(?:https?:\/\/|\/)[^\]]+\]\]/g, '[Diagram]')
    .replace(/\[\[TABLE\]\]([\s\S]*?)\[\[\/TABLE\]\]/g, (_, body: string) =>
      body
        .split('\n')
        .map((r) => r.replace(/^\[\[TH\]\]/, '').replace(/\s*\|\|\s*/g, ' | ').trim())
        .filter(Boolean)
        .join('\n')
    );

  // Repair broken mixed `$` around signs/exponents seen in older PYQ dumps:
  // e.g. `10^$-4` -> `10^{-4}`, `L^$-1` -> `L^{-1}`, `S^2-$` -> `S^{2-}`, `Cl^$-$` -> `Cl^{-}`
  s = s.replace(/\^\$([+-]?\d*)\$?/g, (_, exp: string) => `^{${exp}}`);
  s = s.replace(/\^([0-9]+[+-]|[+-][0-9]*)\$/g, (_, exp: string) => `^{${exp}}`);
  // Clean `[[SUP:$-$4]]` / `[[SUB:$-$4]]`
  s = s.replace(/\[\[(SUP|SUB):([\s\S]*?)\]\]/g, (_, kind: string, inner: string) => {
    const cleaned = inner.replace(/\$/g, '').trim();
    return `[[${kind}:${cleaned}]]`;
  });
  // Clean `($-$) Fructose` -> `(-) Fructose` and `CH3$-$CH3` -> `CH3-CH3`
  s = s.replace(/\$([+-=≡<>]+)\$/g, '$1');
  // Clean `$40\%$` -> `40%`, `$13.33\%$` -> `13.33%`
  s = s.replace(/\$([0-9]+(?:\.[0-9]+)?)\s*\\%\$/g, '$1%');
  // Clean `$\rightarrow \leftarrow$` / `\overset{X}{\rightarrow \leftarrow}`
  s = s.replace(/\\rightarrow\s*\\leftarrow/g, '\\rightleftharpoons');

  // Remove `\left` / `\right` / sizing commands cleanly
  s = s.replace(/\\(?:left|right|big|Big|bigg|Bigg)(?=[\s()[\]{}|.])/g, '');
  s = s.replace(/\\(?:displaystyle|textstyle|scriptstyle|scriptscriptstyle)\b/g, '');
  s = s.replace(/\\begin\{(?:aligned|align\*?|gather\*?|cases)\}/g, '');
  s = s.replace(/\\end\{(?:aligned|align\*?|gather\*?|cases)\}/g, '');

  // Convert display/inline math delimiters into simple inner text while preserving math parsing
  s = s.replace(/\$\$([\s\S]*?)\$\$/g, (_, inner: string) => ` ${inner.trim()} `);
  // Keep inline `$...$` unwrapped cleanly — add brace boundary if a LaTeX command
  // touches an adjacent letter (fixes `CH$\equiv$CH` -> `CH{\equiv}CH` instead of `CH\equivCH`)
  s = s.replace(/\$([^$\n]+?)\$/g, (_, inner: string) => {
    const trimmed = inner.trim();
    if (/^\\[a-zA-Z]+$/.test(trimmed)) return `{${trimmed}}`;
    return `{${trimmed}}`;
  });
  // Remove any stray unmatched `$`
  s = s.replace(/\$/g, '');

  // Collapse escaped percent & common escaped punctuation
  s = s.replace(/\\%/g, '%');
  s = s.replace(/\\_/g, '_');
  s = s.replace(/\\#/g, '#');
  s = s.replace(/\\&/g, '&');
  s = s.replace(/\\\{/g, '{');
  s = s.replace(/\\\}/g, '}');
  s = s.replace(/\\[,;!]/g, '');
  s = s.replace(/\\ /g, ' ');
  s = s.replace(/\\\\/g, '\n');

  return s;
}

/**
 * Parses a LaTeX / markup string into structured RichTokens with real
 * subscripts, superscripts, fractions, square roots, and PDF Symbol glyphs.
 */
function parseLatexToTokens(
  input: string,
  script: 'normal' | 'sub' | 'sup' = 'normal',
  overline = false,
  underline = false,
  atomic = false
): RichToken[] {
  const out: RichToken[] = [];
  let i = 0;

  while (i < input.length) {
    // Handle [[SUB:...]], [[SUP:...]], [[U:...]]
    if (input.startsWith('[[SUB:', i)) {
      const end = input.indexOf(']]', i + 6);
      if (end !== -1) {
        const inner = input.slice(i + 6, end);
        out.push(...parseLatexToTokens(inner, 'sub', overline, underline, true));
        i = end + 2;
        continue;
      }
    }
    if (input.startsWith('[[SUP:', i)) {
      const end = input.indexOf(']]', i + 6);
      if (end !== -1) {
        const inner = input.slice(i + 6, end);
        out.push(...parseLatexToTokens(inner, 'sup', overline, underline, true));
        i = end + 2;
        continue;
      }
    }
    if (input.startsWith('[[U:', i)) {
      const end = input.indexOf(']]', i + 4);
      if (end !== -1) {
        const inner = input.slice(i + 4, end);
        out.push(...parseLatexToTokens(inner, script, overline, true, atomic));
        i = end + 2;
        continue;
      }
    }

    const ch = input[i];

    // LaTeX commands
    if (ch === '\\') {
      const m = /^\\([a-zA-Z]+)/.exec(input.slice(i));
      if (m) {
        const cmd = m[1];
        const afterCmd = i + m[0].length;

        // Fractions
        if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac') {
          const numArg = readLatexArg(input, afterCmd);
          const denArg = readLatexArg(input, numArg.end);
          out.push({
            kind: 'frac',
            num: parseLatexToTokens(numArg.content, 'normal', false, false, true),
            den: parseLatexToTokens(denArg.content, 'normal', false, false, true),
          });
          i = denArg.end;
          continue;
        }

        // Square roots
        if (cmd === 'sqrt') {
          let cursor = afterCmd;
          let rootDeg = '';
          if (input[cursor] === '[') {
            const closeBracket = input.indexOf(']', cursor + 1);
            if (closeBracket !== -1) {
              rootDeg = input.slice(cursor + 1, closeBracket).trim();
              cursor = closeBracket + 1;
            }
          }
          const innerArg = readLatexArg(input, cursor);
          if (rootDeg) {
            appendTextWithFont(out, rootDeg, 'sup', false, false, true);
          }
          out.push({
            kind: 'sqrt',
            inner: parseLatexToTokens(innerArg.content, 'normal', false, false, true),
          });
          i = innerArg.end;
          continue;
        }

        // Text / font wrappers
        if (
          cmd === 'mathrm' ||
          cmd === 'text' ||
          cmd === 'textrm' ||
          cmd === 'textbf' ||
          cmd === 'textit' ||
          cmd === 'mathbf' ||
          cmd === 'mathit' ||
          cmd === 'mathsf' ||
          cmd === 'operatorname' ||
          cmd === 'rm'
        ) {
          const arg = readLatexArg(input, afterCmd);
          out.push(...parseLatexToTokens(arg.content, script, overline, underline, atomic));
          i = arg.end;
          continue;
        }

        // Underline / overline / bar
        if (cmd === 'underline') {
          const arg = readLatexArg(input, afterCmd);
          out.push(...parseLatexToTokens(arg.content, script, overline, true, atomic));
          i = arg.end;
          continue;
        }
        if (cmd === 'overline' || cmd === 'bar') {
          const arg = readLatexArg(input, afterCmd);
          // Common chemistry PYQ shorthand: `\bar{\mathrm{COO}}` means `COO-`
          const plain = arg.content.replace(/\\mathrm\{([^}]*)\}/g, '$1').trim();
          if (plain === 'COO' || plain === 'O' || plain === 'OH' || plain === 'Cl' || plain === 'Br' || plain === 'I') {
            out.push(...parseLatexToTokens(arg.content, script, false, underline, true));
            appendTextWithFont(out, '-', 'sup', false, false, true);
          } else {
            out.push(...parseLatexToTokens(arg.content, script, true, underline, true));
          }
          i = arg.end;
          continue;
        }

        // Accents (hat / vec / overrightarrow)
        if (cmd === 'hat') {
          const arg = readLatexArg(input, afterCmd);
          out.push(...parseLatexToTokens(arg.content, script, overline, underline, true));
          appendTextWithFont(out, '^', 'sup', false, false, true);
          i = arg.end;
          continue;
        }
        if (cmd === 'vec' || cmd === 'overrightarrow') {
          const arg = readLatexArg(input, afterCmd);
          out.push(...parseLatexToTokens(arg.content, script, overline, underline, true));
          i = arg.end;
          continue;
        }

        // Overset / underset (e.g. `\overset{\text{Reagent}}{\rightarrow}`)
        if (cmd === 'overset' || cmd === 'underset') {
          const annArg = readLatexArg(input, afterCmd);
          const baseArg = readLatexArg(input, annArg.end);
          const annPlain = annArg.content
            .replace(/\\(?:text|mathrm)\{([^}]*)\}/g, '$1')
            .replace(/\\/g, '')
            .trim();
          const basePlain = baseArg.content.trim();
          if (basePlain.includes('rightarrow') || basePlain.includes('rightleftharpoons') || basePlain.includes('longrightarrow')) {
            out.push(...parseLatexToTokens(baseArg.content, script, overline, underline, atomic));
            if (annPlain) {
              appendTextWithFont(out, ` [${annPlain}] `, script);
            }
          } else {
            out.push(...parseLatexToTokens(baseArg.content, script, overline, underline, true));
            if (annPlain === '+' || annPlain === '-' || annPlain === '+δ' || annPlain === '-δ' || annPlain === '+\\delta' || annPlain === '-\\delta') {
              out.push(...parseLatexToTokens(annArg.content, 'sup', false, false, true));
            }
          }
          i = baseArg.end;
          continue;
        }

        // Named symbol
        if (cmd in LATEX_SYMBOLS) {
          const sym = LATEX_SYMBOLS[cmd];
          appendTextWithFont(out, sym, script, overline, underline, atomic);
          i = afterCmd;
          continue;
        }

        // Unknown LaTeX command -> drop the backslash and skip safely
        i = afterCmd;
        continue;
      }

      // Single escaped character
      if (i + 1 < input.length) {
        appendTextWithFont(out, input[i + 1], script, overline, underline, atomic);
        i += 2;
        continue;
      }
      i++;
      continue;
    }

    // Subscript `_`
    if (ch === '_') {
      const arg = readLatexArg(input, i + 1);
      if (arg.content) {
        out.push(...parseLatexToTokens(arg.content, 'sub', overline, underline, true));
        i = arg.end;
        continue;
      }
      i++;
      continue;
    }

    // Superscript `^`
    if (ch === '^') {
      const arg = readLatexArg(input, i + 1);
      if (arg.content) {
        out.push(...parseLatexToTokens(arg.content, 'sup', overline, underline, true));
        i = arg.end;
        continue;
      }
      i++;
      continue;
    }

    // Bare braces (grouping) -> parse inner content
    if (ch === '{') {
      const grp = readBraceGroup(input, i);
      if (grp) {
        out.push(...parseLatexToTokens(grp.content, script, overline, underline, atomic));
        i = grp.end;
        continue;
      }
      i++;
      continue;
    }
    if (ch === '}') {
      i++;
      continue;
    }

    // Plain ASCII `sqrt(x)` or `sqrt (x)` -> vector square root token
    if (
      (ch === 's' || ch === 'S') &&
      (i === 0 || !/[A-Za-z]/.test(input[i - 1]))
    ) {
      const sqrtMatch = /^sqrt\s*\(/i.exec(input.slice(i));
      if (sqrtMatch) {
        const parenIdx = i + sqrtMatch[0].length - 1;
        const grp = readParenGroup(input, parenIdx);
        if (grp) {
          out.push({
            kind: 'sqrt',
            inner: parseLatexToTokens(grp.content, 'normal', false, false, true),
          });
          i = grp.end;
          continue;
        }
      }
    }

    // Unicode `√(x)` or `√2` -> vector square root token with overline bar
    if (ch === '√') {
      let cursor = i + 1;
      while (cursor < input.length && input[cursor] === ' ') cursor++;
      if (input[cursor] === '(') {
        const grp = readParenGroup(input, cursor);
        if (grp) {
          out.push({
            kind: 'sqrt',
            inner: parseLatexToTokens(grp.content, 'normal', false, false, true),
          });
          i = grp.end;
          continue;
        }
      }
      const atomMatch = /^(\d+(?:\.\d+)?|[A-Za-z])/.exec(input.slice(cursor));
      if (atomMatch) {
        out.push({
          kind: 'sqrt',
          inner: parseLatexToTokens(atomMatch[1], 'normal', false, false, true),
        });
        i = cursor + atomMatch[1].length;
        continue;
      }
    }

    // Plain character run until next special delimiter
    let j = i;
    while (
      j < input.length &&
      input[j] !== '\\' &&
      input[j] !== '_' &&
      input[j] !== '^' &&
      input[j] !== '{' &&
      input[j] !== '}' &&
      input[j] !== '√' &&
      !input.startsWith('[[SUB:', j) &&
      !input.startsWith('[[SUP:', j) &&
      !input.startsWith('[[U:', j) &&
      !(
        (input[j] === 's' || input[j] === 'S') &&
        (j === 0 || !/[A-Za-z]/.test(input[j - 1])) &&
        /^sqrt\s*\(/i.test(input.slice(j))
      )
    ) {
      j++;
    }
    if (j === i) {
      appendTextWithFont(out, input[i], script, overline, underline, atomic);
      i += 1;
      continue;
    }
    const plainChunk = input.slice(i, j);
    appendTextWithFont(out, plainChunk, script, overline, underline, atomic);
    i = j;
  }

  return out;
}

/**
 * Known element-group heuristic for auto-formatting plain chemical formulas
 * such as `Al2O3`, `SO2`, `H2O`, `Fe(CO)5`, `C6H5CH2Br`, `KMnO4`, `Na3AlF6`,
 * `Ag2CrO4`, `H3O+`, `Ca^2+` without affecting `Q28`, `Ch.1`, `1273 K`, or `Nylon-6`.
 */
const CHEM_FORMULA_RE =
  /(?<![A-Za-z0-9])(?:(\d+)(?=[A-Z]))?((?:(?:[A-Z][a-z]?|\([A-Z][a-z]?[A-Za-z0-9]*\))(\d*)){2,}|[A-Z][a-z]?\d+(?:\([A-Z][a-z0-9]*\)\d*)*)(\d?[+-])?(?![A-Za-z0-9])/g;

const NON_CHEM_TOKENS = new Set([
  'Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'Q8', 'Q9',
  'SN1', 'SN2', 'E1', 'E2', 'M1', 'M2', 'V1', 'V2', 'P1', 'P2', 'T1', 'T2',
  'I1', 'I2', 'R1', 'R2', 'C1', 'C2', 'C3', 'C4', 'A1', 'A2', 'B1', 'B2',
  'ATP', 'ADP', 'AMP', 'DNA', 'RNA', 'NAD', 'FAD', 'PCR', 'ECG', 'GFR',
  'HIV', 'AIDS', 'STP', 'NTP', 'IUPAC', 'NEET', 'NCERT', 'OMR', 'MCQ', 'MCQs',
]);

function applyChemAutoScripts(tokens: RichToken[]): RichToken[] {
  const result: RichToken[] = [];
  for (const tok of tokens) {
    if (tok.kind !== 'text' || tok.font !== 'helvetica' || (tok.script && tok.script !== 'normal')) {
      result.push(tok);
      continue;
    }
    const text = tok.text;
    // Fast skip if no digit follows a letter
    if (!/[A-Za-z)]\d/.test(text) && !/[A-Za-z0-9][+-](?:\s|$|,|;)/.test(text)) {
      result.push(tok);
      continue;
    }

    let lastIdx = 0;
    CHEM_FORMULA_RE.lastIndex = 0;
    let m: RegExpExecArray | null;
    let changed = false;

    while ((m = CHEM_FORMULA_RE.exec(text)) !== null) {
      const full = m[0];
      const coeff = m[1] || '';
      const formulaWithCharge = m[2] + (m[4] || '');
      const bodyPart = m[2];
      const chargePart = m[4] || '';

      // Must contain at least one digit inside the formula itself (skip plain words like "CO", "Na", "1273K", "2D")
      if (!/\d/.test(formulaWithCharge) || NON_CHEM_TOKENS.has(formulaWithCharge)) continue;
      // Avoid transforming module question codes like `PWO128`, `PWO111`, `CBO042`
      if (/^[A-Z]{3}\d{2,4}$/.test(formulaWithCharge)) continue;
      // Avoid transforming question/chapter labels like `Q14`, `Ch12`, `Page2`, `Option3`
      if (/^(?:Q|Ch|Page|Eq|Fig|Ex|Sec|No|Vol|Part|Item|Step|Type|Case|Set|Row|Col|SN|E|M|V|T|R|A|B)\d+$/.test(formulaWithCharge)) {
        // Keep real diatomic/polyatomic elements like B2, C2, N2, O2, H2, F2, P4, S8
        if (!/^(?:B|C|N|O|H|F|P|S|I|Br|Cl)\d+$/.test(formulaWithCharge)) continue;
      }
      // When preceded by a stoichiometric digit (e.g. `3H2` vs `10A2`), single-element formulas must be real molecules
      if (coeff && /^[A-Z][a-z]?\d+$/.test(bodyPart) && !/^(?:B|C|N|O|H|F|P|S|I|Br|Cl)\d+$/.test(bodyPart)) {
        continue;
      }

      // Require uppercase letter followed by digit/element pattern so words like `a1` don't convert
      if (!/[A-Z]/.test(bodyPart)) continue;

      // Emit prefix text (including any leading stoichiometric coefficient in normal script)
      const prefixEnd = m.index + coeff.length;
      if (prefixEnd > lastIdx) {
        result.push({ ...tok, text: text.slice(lastIdx, prefixEnd) });
      }

      // Split bodyPart into letters/parens (normal) and digits (sub)
      const parts = bodyPart.match(/[A-Za-z()]+|\d+/g) || [bodyPart];
      for (const p of parts) {
        if (/^\d+$/.test(p)) {
          result.push({
            kind: 'text',
            text: p,
            font: 'helvetica',
            script: 'sub',
            atomic: true,
          });
        } else {
          result.push({
            kind: 'text',
            text: p,
            font: 'helvetica',
            atomic: true,
          });
        }
      }
      if (chargePart) {
        result.push({
          kind: 'text',
          text: chargePart,
          font: 'helvetica',
          script: 'sup',
          atomic: true,
        });
      }

      lastIdx = m.index + full.length;
      changed = true;
    }

    if (!changed) {
      result.push(tok);
    } else if (lastIdx < text.length) {
      result.push({ ...tok, text: text.slice(lastIdx) });
    }
  }
  return result;
}

const SYMBOL_TO_ASCII: Record<string, string> = {
  'α': 'alpha', 'β': 'beta', 'χ': 'chi', 'δ': 'delta', 'ε': 'epsilon', 'ϵ': 'epsilon',
  'φ': 'phi', 'ϕ': 'phi', 'γ': 'gamma', 'η': 'eta', 'ι': 'iota', 'κ': 'kappa',
  'λ': 'lambda', 'μ': 'mu', 'ν': 'nu', 'ω': 'omega', 'π': 'pi', 'θ': 'theta',
  'ϑ': 'theta', 'ρ': 'rho', 'σ': 'sigma', 'τ': 'tau', 'υ': 'upsilon', 'ξ': 'xi',
  'ψ': 'psi', 'ζ': 'zeta',
  'Δ': 'Delta', 'Φ': 'Phi', 'Γ': 'Gamma', 'Θ': 'Theta', 'Λ': 'Lambda', 'Π': 'Pi',
  'Σ': 'Sigma', 'Ω': 'ohm', 'Ξ': 'Xi', 'Ψ': 'Psi',
  '↔': '<->', '←': '<-', '↑': '(up)', '→': '->', '↓': '(down)',
  '⇔': '<=>', '⇐': '<=', '⇑': '(up)', '⇒': '=>', '⇓': '(down)',
  '≤': '<=', '∞': 'infinity', '∝': 'prop. to', '∂': 'd', '≠': '!=',
  '≡': '===', '≈': '~', '≥': '>=', '∴': 'therefore', '⊥': 'perp',
  '∇': 'del', '√': 'sqrt', '∠': 'angle ', '∈': 'in', '∉': 'notin',
  '⊂': 'subset', '⊃': 'supset', '∪': 'U', '∩': 'cap',
  '′': "'", '″': '"', '⊗': '(x)', '⊕': '(+)', '⋅': '*', '×': 'x',
};

const GLYPH_TO_UNICODE: Record<string, string> = Object.fromEntries(
  Object.entries(SYMBOL_GLYPHS).map(([uni, glyph]) => [glyph, uni])
);

/**
 * Deduplicates options from older archive data where the same value appears twice:
 * e.g. `2μ₀I² / (πd) $\frac{2\mu_0 I^2}{\pi d}$` -> `$\frac{2\mu_0 I^2}{\pi d}$`
 * or `25% 25%` -> `25%`, `10 N 10N` -> `10 N`, `-20 kJ -20kJ` -> `-20 kJ`.
 */
export function deduplicateOptionText(raw: string): string {
  const s = (raw || '').trim();
  if (!s) return s;

  // Case 1: `<unicode/plain preview> $<latex>$` — prefer the clean LaTeX version
  const mixedMatch = /^([^$]+?)\s+(\$[\s\S]+\$)$/.exec(s);
  if (mixedMatch) {
    const prefix = mixedMatch[1].trim();
    const latex = mixedMatch[2].trim();
    const norm = (str: string) =>
      str
        .toLowerCase()
        .replace(/\\[a-z]+/g, '')
        .replace(/[^a-z0-9]/g, '');
    const np = norm(prefix);
    const nl = norm(latex);
    if (np.length >= 1 && nl.length >= 1 && (prefix.includes('/') || prefix.includes('(') || np === nl || Math.abs(np.length - nl.length) <= 6)) {
      return latex;
    }
  }

  // Case 2: Exact repeated half like `25% 25%`, `10 N 10N`, `20 J 20J`, `-20 kJ -20kJ`
  const dupUnitMatch = /^([+-]?\d+(?:\.\d+)?)\s*(%|N|J|kJ|W|kW|V|mV|A|mA|Hz|kHz|m|cm|mm|kg|g|s|min|hr|K|ohm|mol|L)\s+\1\s*\2$/i.exec(s);
  if (dupUnitMatch) {
    return `${dupUnitMatch[1]}${dupUnitMatch[2] === '%' ? '' : ' '}${dupUnitMatch[2]}`;
  }

  // Case 3: Generic exact duplicate halves separated by whitespace
  const parts = s.split(/\s+/);
  if (parts.length >= 2 && parts.length % 2 === 0) {
    const half = parts.length / 2;
    const left = parts.slice(0, half).join(' ');
    const right = parts.slice(half).join(' ');
    if (left === right) return left;
  }

  return s;
}

/**
 * Public API: Parse any raw question/option/explanation string into rich PDF tokens.
 */
export function parseRichPdfText(raw: string): RichToken[] {
  const pre = preprocessRawText(raw);
  const tokens = parseLatexToTokens(pre);
  return applyChemAutoScripts(tokens);
}

/**
 * Clean single-line WinAnsi-safe plain text fallback for headers, metadata tags, or previews.
 * Never leaves raw `$`, `\mathrm`, `\text`, `\frac`, `^$`, or non-WinAnsi Unicode bytes behind.
 */
export function formatPdfPlainText(raw: string): string {
  const flatten = (tokens: RichToken[]): string =>
    tokens
      .map((t) => {
        if (t.kind === 'newline') return ' ';
        if (t.kind === 'frac') return `(${flatten(t.num)})/(${flatten(t.den)})`;
        if (t.kind === 'sqrt') return `sqrt(${flatten(t.inner)})`;
        if (t.font === 'symbol') {
          let res = '';
          for (const ch of t.text) {
            const uni = GLYPH_TO_UNICODE[ch];
            res += (uni && SYMBOL_TO_ASCII[uni]) || '';
          }
          return res;
        }
        return t.script === 'sup' ? `^${t.text}` : t.text;
      })
      .join('');
  return flatten(parseRichPdfText(raw))
    .replace(/[^\x20-\x7E\xA1-\xFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// ============================================================================
// jsPDF Measurement, Word-Wrapping & Vector Drawing Engine
// ============================================================================

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type JsPdfDoc = any;

const SCRIPT_SCALE = 0.7;
const FRAC_SCALE = 0.78;
const MM_PER_PT = 25.4 / 72;

function setDocFont(doc: JsPdfDoc, font: RichFontKind, style: RichFontStyle, sizePt: number): void {
  const effectiveStyle = font === 'symbol' ? 'normal' : style;
  doc.setFont(font, effectiveStyle);
  doc.setFontSize(sizePt);
}

function measureTokenWidth(
  doc: JsPdfDoc,
  tok: RichToken,
  baseFontSizePt: number,
  style: RichFontStyle
): number {
  if (tok.kind === 'newline') return 0;
  if (tok.kind === 'frac') {
    const fSize = baseFontSizePt * FRAC_SCALE;
    const nw = tok.num.reduce((s, x) => s + measureTokenWidth(doc, x, fSize, style), 0);
    const dw = tok.den.reduce((s, x) => s + measureTokenWidth(doc, x, fSize, style), 0);
    return Math.max(nw, dw) + 1.4;
  }
  if (tok.kind === 'sqrt') {
    const iw = tok.inner.reduce((s, x) => s + measureTokenWidth(doc, x, baseFontSizePt * 0.92, style), 0);
    return iw + baseFontSizePt * MM_PER_PT * 0.75 + 0.8;
  }
  const size = tok.script === 'sub' || tok.script === 'sup' ? baseFontSizePt * SCRIPT_SCALE : baseFontSizePt;
  setDocFont(doc, tok.font, style, size);
  return doc.getTextWidth(tok.text);
}

function getTokenVerticalExtras(tok: RichToken, baseFontSizePt: number): { ascent: number; descent: number } {
  const mm = baseFontSizePt * MM_PER_PT;
  if (tok.kind === 'frac') {
    return { ascent: mm * 0.8, descent: mm * 0.74 };
  }
  if (tok.kind === 'sqrt') {
    return { ascent: mm * 0.35, descent: mm * 0.1 };
  }
  return { ascent: 0, descent: 0 };
}

function splitIntoWords(tokens: RichToken[]): RichWord[] {
  const words: RichWord[] = [];
  let current: RichToken[] = [];

  const flush = () => {
    if (current.length > 0) {
      words.push({ tokens: current, isSpace: false, isNewline: false });
      current = [];
    }
  };

  for (const tok of tokens) {
    if (tok.kind === 'newline') {
      flush();
      words.push({ tokens: [tok], isSpace: false, isNewline: true });
      continue;
    }
    if (tok.kind === 'frac' || tok.kind === 'sqrt' || tok.atomic) {
      current.push(tok);
      continue;
    }
    // Split plain text tokens by whitespace so wrapping never splits inside a word/formula
    const parts = tok.text.split(/(\s+)/);
    for (const part of parts) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        flush();
        words.push({
          tokens: [{ ...tok, text: ' ' }],
          isSpace: true,
          isNewline: false,
        });
      } else {
        current.push({ ...tok, text: part });
      }
    }
  }
  flush();
  return words;
}

/**
 * Measures the single-line rendered width of a rich token array (used to decide
 * whether options fit cleanly in 2 columns).
 */
export function measureRichSingleLineWidth(
  doc: JsPdfDoc,
  tokens: RichToken[],
  fontSizePt: number,
  style: RichFontStyle = 'normal'
): number {
  return tokens.reduce((sum, t) => sum + measureTokenWidth(doc, t, fontSizePt, style), 0);
}

export function layoutRichLines(
  doc: JsPdfDoc,
  tokens: RichToken[],
  maxWidthMm: number,
  fontSizePt: number,
  style: RichFontStyle = 'normal'
): RichLine[] {
  const words = splitIntoWords(tokens);
  const lines: RichLine[] = [];

  let lineTokens: RichToken[] = [];
  let lineWidth = 0;
  let ascentExtra = 0;
  let descentExtra = 0;

  const pushLine = () => {
    // Trim trailing spaces
    while (lineTokens.length > 0) {
      const last = lineTokens[lineTokens.length - 1];
      if (last.kind === 'text' && last.text.trim() === '') {
        lineWidth -= measureTokenWidth(doc, last, fontSizePt, style);
        lineTokens.pop();
      } else {
        break;
      }
    }
    lines.push({
      tokens: lineTokens,
      width: Math.max(0, lineWidth),
      ascentExtra,
      descentExtra,
    });
    lineTokens = [];
    lineWidth = 0;
    ascentExtra = 0;
    descentExtra = 0;
  };

  for (const word of words) {
    if (word.isNewline) {
      pushLine();
      continue;
    }

    const wWidth = word.tokens.reduce((s, t) => s + measureTokenWidth(doc, t, fontSizePt, style), 0);

    // Avoid starting a line with a space
    if (word.isSpace && lineTokens.length === 0) continue;

    if (!word.isSpace && lineTokens.length > 0 && lineWidth + wWidth > maxWidthMm) {
      pushLine();
    }

    lineTokens.push(...word.tokens);
    lineWidth += wWidth;
    for (const t of word.tokens) {
      const ext = getTokenVerticalExtras(t, fontSizePt);
      if (ext.ascent > ascentExtra) ascentExtra = ext.ascent;
      if (ext.descent > descentExtra) descentExtra = ext.descent;
    }
  }

  if (lineTokens.length > 0 || lines.length === 0) {
    pushLine();
  }

  return lines;
}

export function getRichLinesTotalHeight(lines: RichLine[], baseLineHeightMm: number): number {
  return lines.reduce(
    (sum, line) => sum + baseLineHeightMm + line.ascentExtra + line.descentExtra,
    0
  );
}

function drawTokenSequence(
  doc: JsPdfDoc,
  tokens: RichToken[],
  startX: number,
  baselineY: number,
  fontSizePt: number,
  style: RichFontStyle
): number {
  let x = startX;
  const emMm = fontSizePt * MM_PER_PT;

  for (const tok of tokens) {
    if (tok.kind === 'newline') continue;

    if (tok.kind === 'frac') {
      const fSize = fontSizePt * FRAC_SCALE;
      const nw = tok.num.reduce((s, t) => s + measureTokenWidth(doc, t, fSize, style), 0);
      const dw = tok.den.reduce((s, t) => s + measureTokenWidth(doc, t, fSize, style), 0);
      const boxW = Math.max(nw, dw) + 1.2;
      const barY = baselineY - emMm * 0.3;

      drawTokenSequence(doc, tok.num, x + (boxW - nw) / 2, barY - emMm * 0.16, fSize, style);
      doc.setLineWidth(0.18);
      doc.line(x + 0.3, barY, x + boxW - 0.3, barY);
      drawTokenSequence(doc, tok.den, x + (boxW - dw) / 2, barY + emMm * 0.74, fSize, style);

      x += boxW + 0.2;
      continue;
    }

    if (tok.kind === 'sqrt') {
      const innerSize = fontSizePt * 0.92;
      const iw = tok.inner.reduce((s, t) => s + measureTokenWidth(doc, t, innerSize, style), 0);
      const radW = emMm * 0.65;
      const topY = baselineY - emMm * 0.82;
      const botY = baselineY + emMm * 0.12;

      doc.setLineWidth(0.2);
      doc.line(x + 0.1, baselineY - emMm * 0.32, x + radW * 0.38, botY);
      doc.line(x + radW * 0.38, botY, x + radW * 0.88, topY);
      doc.line(x + radW * 0.88, topY, x + radW + iw + 0.45, topY);

      drawTokenSequence(doc, tok.inner, x + radW + 0.15, baselineY, innerSize, style);
      x += radW + iw + 0.8;
      continue;
    }

    const isSub = tok.script === 'sub';
    const isSup = tok.script === 'sup';
    const size = isSub || isSup ? fontSizePt * SCRIPT_SCALE : fontSizePt;
    const drawY = isSub
      ? baselineY + emMm * 0.24
      : isSup
      ? baselineY - emMm * 0.34
      : baselineY;

    setDocFont(doc, tok.font, style, size);
    const w = doc.getTextWidth(tok.text);
    doc.text(tok.text, x, drawY);

    if (tok.overline) {
      doc.setLineWidth(0.18);
      doc.line(x, drawY - size * MM_PER_PT * 0.82, x + w, drawY - size * MM_PER_PT * 0.82);
    }
    if (tok.underline) {
      doc.setLineWidth(0.16);
      doc.line(x, drawY + size * MM_PER_PT * 0.14, x + w, drawY + size * MM_PER_PT * 0.14);
    }

    x += w;
  }

  return x;
}

export function drawRichLines(
  doc: JsPdfDoc,
  lines: RichLine[],
  startX: number,
  startY: number,
  options: {
    fontSizePt: number;
    baseLineHeightMm: number;
    style?: RichFontStyle;
    color?: [number, number, number];
  }
): number {
  const { fontSizePt, baseLineHeightMm, style = 'normal', color = [24, 24, 27] } = options;
  doc.setTextColor(color[0], color[1], color[2]);
  doc.setDrawColor(color[0], color[1], color[2]);

  let y = startY;
  for (const line of lines) {
    const baselineY = y + line.ascentExtra;
    drawTokenSequence(doc, line.tokens, startX, baselineY, fontSizePt, style);
    y += baseLineHeightMm + line.ascentExtra + line.descentExtra;
  }
  doc.setFont('helvetica', style);
  doc.setFontSize(fontSizePt);
  return y;
}
