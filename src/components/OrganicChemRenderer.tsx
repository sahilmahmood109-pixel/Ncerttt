import React from 'react';

export interface RingSubstituents {
  t?: string;
  tr?: string;
  br?: string;
  b?: string;
  bl?: string;
  tl?: string;
}

export type SpecialStructId =
  | 'ethene-h'
  | '2-bromopentane'
  | 'diphenyl'
  | 'cumene'
  | 'cumene-hydroperoxide'
  | 'al-tert-butoxide'
  | 'tert-butanol'
  | 'tert-butyl-bromide'
  | 'tert-butoxide'
  | 'tert-butyl-me-ether'
  | 'tert-butyl-iodide'
  | 'sec-alcohol'
  | 'ketone'
  | 'aldehyde-2d'
  | 'carboxylic-2d'
  | 'isobutene'
  | 'grignard-2-add'
  | 'grignard-2-alc'
  | 'grignard-3-add'
  | 'grignard-3-alc'
  | 'benzoquinone'
  | 'benzoyl-cl'
  | 'acyl-cl'
  | 'propiophenone-imine'
  | 'propiophenone'
  | 'carbonyl-open'
  | 'bisulphite-int'
  | 'bisulphite-add'
  | 'hemiacetal'
  | 'acetal'
  | 'ethylene-glycol'
  | 'cyclic-ketal'
  | 'carbinolamine'
  | 'imine-z'
  | 'ch2-open'
  | 'hydrazone'
  | 'wk-ch2'
  | 'ketone-numbered'
  | 'methyl-ketone'
  | 'mesityl-oxide'
  | 'mesityl-salt'
  | 'aldol'
  | 'ketol'
  | 'mesityl-product'
  | 'cross-aldol-4'
  | 'benzalacetophenone'
  | 'formaldehyde-2d'
  | 'methanol-formate'
  | 'grignard-co2-int'
  | 'ethanoic-anhydride-q'
  | 'ethanoic-anhydride'
  | 'phthalimide'
  | 'k-phthalimide'
  | 'n-alkyl-phthalimide'
  | 'disodium-phthalate'
  | 'benzenesulphonyl-cl'
  | 'ethyl-sulphonamide'
  | 'diethyl-sulphonamide'
  | 'acetanilide-2d'
  | 'p-bromoacetanilide'
  | 'sulphanilic-zwitter'
  | 'p-hydroxyazobenzene'
  | 'p-aminoazobenzene'
  | 'n-hexane-cyclize'
  | 'benzene-resonance'
  | 'cis-alkene'
  | 'trans-alkene'
  | 'dehydrohal-q'
  | 'ethanol-dehyd-q'
  | '1,2-dibromoethane'
  | '1,2-dichloropropane'
  | 'h2so4-2d'
  | 'propene-ozonide'
  | 'isobutene-ozonide'
  | 'polypropene'
  | 'vinyl-bromide'
  | '1,2-dibromo-alkyne-q'
  | '1,1,2,2-tetrabromopropane'
  | '2,2-dibromopropane'
  | 'ethanal-2d'
  | 'propanone-2d'
  | 'ethyne-trimer'
  | 'hexachlorobenzene'
  | 'bhc'
  | 'alcohol-dehyd-general'
  | 'alkene-open'
  | 'ammonolysis-salt';

export type ChemNode =
  | string
  | {
      kind: 'ring';
      subs?: RingSubstituents;
      mode?: 'kekule' | 'circle' | 'cyclohexane';
      label?: string;
      sublabel?: string;
      prefix?: string;
      suffix?: string;
      bracket?: boolean;
      orientation?: 'vertical' | 'horizontal';
      rightGroup?: string;
      leftGroup?: string;
    }
  | {
      kind: 'struct';
      id: SpecialStructId;
      label?: string;
      sublabel?: string;
      prefix?: string;
      suffix?: string;
    }
  | {
      kind: 'arrow';
      top?: string;
      bottom?: string;
      type?: 'right' | 'eq' | 'down' | 'rev';
    }
  | {
      kind: 'blank';
      num: number;
    }
  | {
      kind: 'labeled';
      formula: string;
      label?: string;
      sublabel?: string;
    }
  | {
      kind: 'branch';
      branches: {
        top?: string;
        bottom?: string;
        target: ChemNode[];
      }[];
    }
  | {
      kind: 'stack';
      rows: ChemNode[][];
    }
  | {
      kind: 'vstep';
      top: ChemNode[];
      arrowTop?: string;
      arrowBottom?: string;
      bottom: ChemNode[];
    };

/**
 * Formats chemical formulas with proper subscripts/superscripts & optional semantic NCERT coloring.
 * Syntax supported in strings:
 *  - ^{...} for superscripts (e.g. N2^{+}Cl^{-}, Cu^{2+}, H^{+})
 *  - _{...} for explicit subscripts (e.g. C_{x}H_{y})
 *  - Auto-subscripts digits directly following letters, ), ] (while preserving 1,4- / 2- / 273 K / 81% / 2Na)
 *  - {g:...} emerald halogen highlight, {r:...} rose functional group highlight, {b:...} sky reagent highlight
 */
export const ChemText: React.FC<{ text: string; className?: string }> = React.memo(
  ({ text, className = '' }) => {
    const renderTokens = (raw: string, keyPrefix: string): React.ReactNode[] => {
      const out: React.ReactNode[] = [];
      // First split by color markers {g:...}, {r:...}, {b:...}
      const colorRe = /\{([grb]):([^}]+)\}/g;
      let lastIdx = 0;
      let match: RegExpExecArray | null;
      let cIdx = 0;

      while ((match = colorRe.exec(raw)) !== null) {
        if (match.index > lastIdx) {
          out.push(...renderScriptPart(raw.slice(lastIdx, match.index), `${keyPrefix}-p${cIdx}`));
        }
        const tone = match[1];
        const inner = match[2];
        const toneClass =
          tone === 'g'
            ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
            : tone === 'r'
            ? 'text-rose-700 dark:text-rose-400 font-semibold'
            : 'text-sky-700 dark:text-sky-400 font-semibold';
        out.push(
          <span key={`${keyPrefix}-c${cIdx}`} className={toneClass}>
            {renderScriptPart(inner, `${keyPrefix}-ci${cIdx}`)}
          </span>
        );
        lastIdx = colorRe.lastIndex;
        cIdx++;
      }

      if (lastIdx < raw.length) {
        out.push(...renderScriptPart(raw.slice(lastIdx), `${keyPrefix}-tail`));
      }
      return out;
    };

    const renderScriptPart = (segment: string, keyPrefix: string): React.ReactNode[] => {
      const nodes: React.ReactNode[] = [];
      // Match explicit ^{...}, _{...}, or chemical auto-subscript digits after letter/)/]
      const tokenRe = /\^\{([^}]+)\}|_\{([^}]+)\}|(?<=[A-Za-z\)\]])(\d+)(?![,\-A-Za-z]*\s*(?:K|atm|%)|-[A-Za-z])/g;
      let last = 0;
      let m: RegExpExecArray | null;
      let idx = 0;

      while ((m = tokenRe.exec(segment)) !== null) {
        if (m.index > last) {
          nodes.push(segment.slice(last, m.index));
        }
        if (m[1] !== undefined) {
          nodes.push(
            <sup key={`${keyPrefix}-sup${idx}`} className="text-[0.72em] leading-none font-semibold">
              {m[1]}
            </sup>
          );
        } else if (m[2] !== undefined) {
          nodes.push(
            <sub key={`${keyPrefix}-sub${idx}`} className="text-[0.74em] leading-none">
              {m[2]}
            </sub>
          );
        } else if (m[3] !== undefined) {
          nodes.push(
            <sub key={`${keyPrefix}-asub${idx}`} className="text-[0.74em] leading-none">
              {m[3]}
            </sub>
          );
        }
        last = tokenRe.lastIndex;
        idx++;
      }

      if (last < segment.length) {
        nodes.push(segment.slice(last));
      }
      return nodes;
    };

    return <span className={`font-serif tracking-[0.01em] ${className}`}>{renderTokens(text, 'ct')}</span>;
  }
);

/** Utility to render crisp SVG tspan chemical formula text */
function renderSvgFormulaText(raw: string): React.ReactNode {
  const clean = raw.replace(/\{[grb]:([^}]+)\}/g, '$1');
  const parts: React.ReactNode[] = [];
  const re = /\^\{([^}]+)\}|_\{([^}]+)\}|(?<=[A-Za-z\)\]])(\d+)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(clean)) !== null) {
    if (m.index > last) parts.push(clean.slice(last, m.index));
    if (m[1] !== undefined) {
      parts.push(
        <tspan key={`s${i}`} dy="-4" fontSize="9.5" fontWeight="600">
          {m[1]}
        </tspan>
      );
      parts.push(<tspan key={`sr${i}`} dy="4" fontSize="0.1"> </tspan>);
    } else if (m[2] !== undefined || m[3] !== undefined) {
      parts.push(
        <tspan key={`b${i}`} dy="3.5" fontSize="9.5">
          {m[2] ?? m[3]}
        </tspan>
      );
      parts.push(<tspan key={`br${i}`} dy="-3.5" fontSize="0.1"> </tspan>);
    }
    last = re.lastIndex;
    i++;
  }
  if (last < clean.length) parts.push(clean.slice(last));
  return parts;
}

function getSvgColor(raw?: string): string {
  if (!raw) return 'currentColor';
  if (raw.includes('{g:')) return '#059669';
  if (raw.includes('{r:')) return '#be123c';
  if (raw.includes('{b:')) return '#0284c7';
  return 'currentColor';
}

/**
 * Crisp HD Vector Benzene / Cyclohexane Ring with auto-spaced substituent bonds
 */
const BenzeneRingSvg: React.FC<{
  subs?: RingSubstituents;
  mode?: 'kekule' | 'circle' | 'cyclohexane';
  label?: string;
  sublabel?: string;
  prefix?: string;
  suffix?: string;
  bracket?: boolean;
  orientation?: 'vertical' | 'horizontal';
  rightGroup?: string;
  leftGroup?: string;
}> = ({
  subs = {},
  mode = 'kekule',
  label,
  sublabel,
  prefix,
  suffix,
  bracket,
  orientation = 'vertical',
  rightGroup,
  leftGroup,
}) => {
  // Horizontal orientation: vertex on right (for Ph–CHO, Ph–CH=CH–...)
  if (orientation === 'horizontal') {
    const cx = 44;
    const cy = 34;
    const r = 21;
    // Flat-top hexagon vertices (0°, 60°, 120°, 180°, 240°, 300°)
    const pts = [0, 60, 120, 180, 240, 300].map((deg) => {
      const rad = (deg * Math.PI) / 180;
      return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
    });
    const poly = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    const hasLeft = Boolean(leftGroup);
    const hasRight = Boolean(rightGroup);
    const leftPad = hasLeft ? 40 : 12;
    const rightPad = hasRight ? Math.max(46, rightGroup!.length * 7.5 + 16) : 12;
    const vbX = cx - r - leftPad;
    const vbW = r * 2 + leftPad + rightPad;

    return (
      <div className="inline-flex flex-col items-center align-middle">
        <div className="inline-flex items-center gap-1">
          {prefix && <ChemText text={prefix} className="text-sm sm:text-[15px] font-medium" />}
          <svg
            viewBox={`${vbX} 4 ${vbW} 60`}
            style={{ width: `${Math.round(vbW * 0.92)}px`, height: '56px' }}
            className="text-zinc-900 dark:text-zinc-100 shrink-0 overflow-visible"
            aria-label={label ?? 'Aromatic ring'}
          >
            <polygon points={poly} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            {mode === 'circle' ? (
              <circle cx={cx} cy={cy} r={12.5} fill="none" stroke="currentColor" strokeWidth="1.4" />
            ) : mode === 'kekule' ? (
              <g stroke="currentColor" strokeWidth="1.4">
                <line x1={cx + 15} y1={cy - 4} x2={cx + 7.5} y2={cy - 14.5} />
                <line x1={cx - 7.5} y1={cy - 14.5} x2={cx - 15} y2={cy - 4} />
                <line x1={cx - 8} y1={cy + 14.5} x2={cx + 8} y2={cy + 14.5} />
              </g>
            ) : null}
            {hasRight && (
              <>
                <line x1={cx + r} y1={cy} x2={cx + r + 14} y2={cy} stroke="currentColor" strokeWidth="1.7" />
                <text
                  x={cx + r + 17}
                  y={cy + 4.5}
                  fontSize="13.5"
                  fontFamily="ui-serif, Georgia, serif"
                  fill={getSvgColor(rightGroup)}
                  fontWeight={rightGroup!.includes('{') ? '600' : '500'}
                >
                  {renderSvgFormulaText(rightGroup!)}
                </text>
              </>
            )}
            {hasLeft && (
              <>
                <line x1={cx - r} y1={cy} x2={cx - r - 14} y2={cy} stroke="currentColor" strokeWidth="1.7" />
                <text
                  x={cx - r - 17}
                  y={cy + 4.5}
                  textAnchor="end"
                  fontSize="13.5"
                  fontFamily="ui-serif, Georgia, serif"
                  fill={getSvgColor(leftGroup)}
                  fontWeight={leftGroup!.includes('{') ? '600' : '500'}
                >
                  {renderSvgFormulaText(leftGroup!)}
                </text>
              </>
            )}
          </svg>
          {suffix && <ChemText text={suffix} className="text-sm sm:text-[15px] font-medium" />}
        </div>
        {label && (
          <span className="text-[11px] font-medium text-zinc-600 dark:text-zinc-400 leading-tight text-center mt-0.5">
            {label}
          </span>
        )}
        {sublabel && (
          <span className="text-[10px] text-zinc-500 dark:text-zinc-400 leading-tight text-center">
            {sublabel}
          </span>
        )}
      </div>
    );
  }

  // Standard pointy-top benzene ring (C1 top, C2 top-right, C3 bottom-right, C4 bottom, C5 bottom-left, C6 top-left)
  const cx = 66;
  const cy = 54;
  const r = 22;
  const v = [
    [cx, cy - r], // 0: t (C1)
    [cx + r * 0.866, cy - r * 0.5], // 1: tr (C2)
    [cx + r * 0.866, cy + r * 0.5], // 2: br (C3)
    [cx, cy + r], // 3: b (C4)
    [cx - r * 0.866, cy + r * 0.5], // 4: bl (C5)
    [cx - r * 0.866, cy - r * 0.5], // 5: tl (C6)
  ];
  const poly = v.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

  const hasT = Boolean(subs.t);
  const hasB = Boolean(subs.b);
  const hasLeft = Boolean(subs.tl || subs.bl);
  const hasRight = Boolean(subs.tr || subs.br);

  const leftSpace = hasLeft ? 54 : 18;
  const rightSpace = hasRight
    ? Math.max(54, Math.max(subs.tr?.length ?? 0, subs.br?.length ?? 0) * 6.5 + 22)
    : 18;
  const topSpace = hasT ? 30 : 12;
  const botSpace = hasB ? 30 : 12;

  const vbX = cx - r - leftSpace;
  const vbY = cy - r - topSpace;
  const vbW = r * 2 + leftSpace + rightSpace;
  const vbH = r * 2 + topSpace + botSpace;

  return (
    <div className="inline-flex flex-col items-center align-middle">
      <div className="inline-flex items-center gap-1">
        {prefix && <ChemText text={prefix} className="text-sm sm:text-[15px] font-medium" />}
        <svg
          viewBox={`${vbX} ${vbY} ${vbW} ${vbH}`}
          style={{
            width: `${Math.round(vbW * 0.92)}px`,
            height: `${Math.round(vbH * 0.92)}px`,
          }}
          className="text-zinc-900 dark:text-zinc-100 shrink-0 overflow-visible"
          aria-label={label ?? 'Benzene ring'}
        >
          {bracket && (
            <g stroke="currentColor" strokeWidth="1.5" fill="none">
              <path d={`M ${vbX + 10} ${vbY + 4} L ${vbX + 4} ${vbY + 4} L ${vbX + 4} ${vbY + vbH - 4} L ${vbX + 10} ${vbY + vbH - 4}`} />
              <path d={`M ${vbX + vbW - 10} ${vbY + 4} L ${vbX + vbW - 4} ${vbY + 4} L ${vbX + vbW - 4} ${vbY + vbH - 4} L ${vbX + vbW - 10} ${vbY + vbH - 4}`} />
            </g>
          )}

          {/* Outer Hexagon */}
          <polygon points={poly} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />

          {/* Interior Aromaticity */}
          {mode === 'circle' ? (
            <circle cx={cx} cy={cy} r={13} fill="none" stroke="currentColor" strokeWidth="1.4" />
          ) : mode === 'kekule' ? (
            <g stroke="currentColor" strokeWidth="1.45">
              <line x1={cx + 2.2} y1={cy - 16.5} x2={cx + 15.2} y2={cy - 9} />
              <line x1={cx + 15.2} y1={cy + 9} x2={cx + 2.2} y2={cy + 16.5} />
              <line x1={cx - 14.8} y1={cy + 8.5} x2={cx - 14.8} y2={cy - 8.5} />
            </g>
          ) : null}

          {/* Substituent: Top (C1) */}
          {subs.t && (
            <g>
              <line x1={v[0][0]} y1={v[0][1]} x2={v[0][0]} y2={v[0][1] - 13} stroke="currentColor" strokeWidth="1.6" />
              <text
                x={v[0][0]}
                y={v[0][1] - 16}
                textAnchor="middle"
                fontSize="12.8"
                fontFamily="ui-serif, Georgia, serif"
                fill={getSvgColor(subs.t)}
                fontWeight={subs.t.includes('{') ? '600' : '500'}
              >
                {renderSvgFormulaText(subs.t)}
              </text>
            </g>
          )}

          {/* Substituent: Top-Right (C2) */}
          {subs.tr && (
            <g>
              <line x1={v[1][0]} y1={v[1][1]} x2={v[1][0] + 12} y2={v[1][1] - 6.5} stroke="currentColor" strokeWidth="1.6" />
              <text
                x={v[1][0] + 14}
                y={v[1][1] - 4}
                textAnchor="start"
                fontSize="12.5"
                fontFamily="ui-serif, Georgia, serif"
                fill={getSvgColor(subs.tr)}
                fontWeight={subs.tr.includes('{') ? '600' : '500'}
              >
                {renderSvgFormulaText(subs.tr)}
              </text>
            </g>
          )}

          {/* Substituent: Bottom-Right (C3) */}
          {subs.br && (
            <g>
              <line x1={v[2][0]} y1={v[2][1]} x2={v[2][0] + 12} y2={v[2][1] + 6.5} stroke="currentColor" strokeWidth="1.6" />
              <text
                x={v[2][0] + 14}
                y={v[2][1] + 11}
                textAnchor="start"
                fontSize="12.5"
                fontFamily="ui-serif, Georgia, serif"
                fill={getSvgColor(subs.br)}
                fontWeight={subs.br.includes('{') ? '600' : '500'}
              >
                {renderSvgFormulaText(subs.br)}
              </text>
            </g>
          )}

          {/* Substituent: Bottom (C4) */}
          {subs.b && (
            <g>
              <line x1={v[3][0]} y1={v[3][1]} x2={v[3][0]} y2={v[3][1] + 13} stroke="currentColor" strokeWidth="1.6" />
              <text
                x={v[3][0]}
                y={v[3][1] + 25}
                textAnchor="middle"
                fontSize="12.8"
                fontFamily="ui-serif, Georgia, serif"
                fill={getSvgColor(subs.b)}
                fontWeight={subs.b.includes('{') ? '600' : '500'}
              >
                {renderSvgFormulaText(subs.b)}
              </text>
            </g>
          )}

          {/* Substituent: Bottom-Left (C5) */}
          {subs.bl && (
            <g>
              <line x1={v[4][0]} y1={v[4][1]} x2={v[4][0] - 12} y2={v[4][1] + 6.5} stroke="currentColor" strokeWidth="1.6" />
              <text
                x={v[4][0] - 14}
                y={v[4][1] + 11}
                textAnchor="end"
                fontSize="12.5"
                fontFamily="ui-serif, Georgia, serif"
                fill={getSvgColor(subs.bl)}
                fontWeight={subs.bl.includes('{') ? '600' : '500'}
              >
                {renderSvgFormulaText(subs.bl)}
              </text>
            </g>
          )}

          {/* Substituent: Top-Left (C6) */}
          {subs.tl && (
            <g>
              <line x1={v[5][0]} y1={v[5][1]} x2={v[5][0] - 12} y2={v[5][1] - 6.5} stroke="currentColor" strokeWidth="1.6" />
              <text
                x={v[5][0] - 14}
                y={v[5][1] - 4}
                textAnchor="end"
                fontSize="12.5"
                fontFamily="ui-serif, Georgia, serif"
                fill={getSvgColor(subs.tl)}
                fontWeight={subs.tl.includes('{') ? '600' : '500'}
              >
                {renderSvgFormulaText(subs.tl)}
              </text>
            </g>
          )}
        </svg>
        {suffix && <ChemText text={suffix} className="text-sm sm:text-[15px] font-medium" />}
      </div>
      {label && (
        <span className="text-[11px] font-medium text-zinc-600 dark:text-zinc-400 leading-tight text-center mt-0.5">
          {label}
        </span>
      )}
      {sublabel && (
        <span className="text-[10px] text-zinc-500 dark:text-zinc-400 leading-tight text-center">
          {sublabel}
        </span>
      )}
    </div>
  );
};

/**
 * Dedicated HD Vector Structural Diagrams for non-linear 2D organic molecules
 */
const SpecialStructSvg: React.FC<{
  id: SpecialStructId;
  label?: string;
  sublabel?: string;
  prefix?: string;
  suffix?: string;
}> = ({ id, label, sublabel, prefix, suffix }) => {
  const wrap = (svg: React.ReactNode) => (
    <div className="inline-flex flex-col items-center align-middle">
      <div className="inline-flex items-center gap-1.5">
        {prefix && <ChemText text={prefix} className="text-sm sm:text-[15px] font-medium" />}
        {svg}
        {suffix && <ChemText text={suffix} className="text-sm sm:text-[15px] font-medium" />}
      </div>
      {label && (
        <span className="text-[11px] font-medium text-zinc-600 dark:text-zinc-400 leading-tight text-center mt-0.5">
          {label}
        </span>
      )}
      {sublabel && (
        <span className="text-[10px] text-zinc-500 dark:text-zinc-400 leading-tight text-center">
          {sublabel}
        </span>
      )}
    </div>
  );

  const cls = 'text-zinc-900 dark:text-zinc-100 shrink-0 overflow-visible';
  const f = 'ui-serif, Georgia, serif';

  switch (id) {
    case 'ethene-h':
      return wrap(
        <svg viewBox="0 0 88 54" className={`${cls} w-[84px] h-[52px]`}>
          <text x="6" y="13" fontSize="13" fontFamily={f} fill="currentColor">H</text>
          <text x="6" y="50" fontSize="13" fontFamily={f} fill="currentColor">H</text>
          <line x1="18" y1="12" x2="29" y2="23" stroke="currentColor" strokeWidth="1.6" />
          <line x1="18" y1="42" x2="29" y2="31" stroke="currentColor" strokeWidth="1.6" />
          <text x="29" y="32" fontSize="14" fontFamily={f} fontWeight="600" fill="currentColor">C=C</text>
          <line x1="60" y1="23" x2="71" y2="12" stroke="currentColor" strokeWidth="1.6" />
          <line x1="60" y1="31" x2="71" y2="42" stroke="currentColor" strokeWidth="1.6" />
          <text x="72" y="13" fontSize="13" fontFamily={f} fill="currentColor">H</text>
          <text x="72" y="50" fontSize="13" fontFamily={f} fill="currentColor">H</text>
        </svg>
      );

    case '2-bromopentane':
      return wrap(
        <svg viewBox="0 0 212 68" className={`${cls} w-[206px] h-[66px]`}>
          <text x="128" y="14" fontSize="13" fontFamily={f} fontWeight="600" fill="#059669">Br</text>
          <line x1="135" y1="18" x2="135" y2="27" stroke="currentColor" strokeWidth="1.5" />
          <text x="4" y="40" fontSize="13.5" fontFamily={f} fill="currentColor">
            {renderSvgFormulaText('H3C–CH2–CH2–CH–CH2')}
          </text>
          <line x1="176" y1="44" x2="176" y2="53" stroke="currentColor" strokeWidth="1.5" />
          <text x="171" y="65" fontSize="13" fontFamily={f} fill="currentColor">H</text>
        </svg>
      );

    case 'diphenyl':
      return wrap(
        <svg viewBox="0 0 116 56" className={`${cls} w-[112px] h-[54px]`}>
          <polygon points="48,28 38,11 18,11 8,28 18,45 38,45" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="28" cy="28" r="11" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <line x1="48" y1="28" x2="68" y2="28" stroke="currentColor" strokeWidth="1.8" />
          <polygon points="108,28 98,11 78,11 68,28 78,45 98,45" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="88" cy="28" r="11" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );

    case 'cumene':
      return wrap(
        <svg viewBox="0 0 106 94" className={`${cls} w-[100px] h-[90px]`}>
          <text x="44" y="13" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
          <line x1="53" y1="17" x2="53" y2="24" stroke="currentColor" strokeWidth="1.5" />
          <text x="6" y="36" fontSize="12.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3–CH')}</text>
          <line x1="53" y1="39" x2="53" y2="49" stroke="currentColor" strokeWidth="1.6" />
          <polygon points="53,49 71,59 71,79 53,89 35,79 35,59" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="53" cy="69" r="11.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );

    case 'cumene-hydroperoxide':
      return wrap(
        <svg viewBox="0 0 144 96" className={`${cls} w-[138px] h-[92px]`}>
          <text x="44" y="13" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
          <line x1="53" y1="17" x2="53" y2="24" stroke="currentColor" strokeWidth="1.5" />
          <text x="4" y="36" fontSize="12.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3–C–')}</text>
          <text x="58" y="36" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">O–O–H</text>
          <line x1="48" y1="39" x2="48" y2="49" stroke="currentColor" strokeWidth="1.6" />
          <polygon points="48,49 66,59 66,79 48,89 30,79 30,59" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="48" cy="69" r="11.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );

    case 'al-tert-butoxide':
      return wrap(
        <svg viewBox="0 0 176 68" className={`${cls} w-[170px] h-[64px]`}>
          <text x="4" y="40" fontSize="14" fontFamily={f} fill="currentColor">2</text>
          <path d="M 22 8 Q 14 34 22 60" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <text x="54" y="16" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
          <line x1="63" y1="19" x2="63" y2="26" stroke="currentColor" strokeWidth="1.4" />
          <text x="23" y="38" fontSize="12.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3–C–O')}</text>
          <line x1="63" y1="41" x2="63" y2="49" stroke="currentColor" strokeWidth="1.4" />
          <text x="54" y="61" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
          <path d="M 92 8 Q 100 34 92 60" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <text x="99" y="62" fontSize="10" fontFamily={f} fill="currentColor">3</text>
          <text x="106" y="40" fontSize="13.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('Al + 3H2')}</text>
        </svg>
      );

    case 'tert-butanol':
      return wrap(
        <svg viewBox="0 0 112 66" className={`${cls} w-[108px] h-[62px]`}>
          <text x="36" y="14" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
          <line x1="45" y1="17" x2="45" y2="25" stroke="currentColor" strokeWidth="1.4" />
          <text x="2" y="37" fontSize="13" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3–C–')}</text>
          <text x="58" y="37" fontSize="13" fontFamily={f} fontWeight="600" fill="#be123c">OH</text>
          <line x1="45" y1="40" x2="45" y2="48" stroke="currentColor" strokeWidth="1.4" />
          <text x="36" y="61" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
        </svg>
      );

    case 'tert-butyl-bromide':
      return wrap(
        <svg viewBox="0 0 112 66" className={`${cls} w-[108px] h-[62px]`}>
          <text x="36" y="14" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
          <line x1="45" y1="17" x2="45" y2="25" stroke="currentColor" strokeWidth="1.4" />
          <text x="2" y="37" fontSize="13" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3–C–')}</text>
          <text x="58" y="37" fontSize="13" fontFamily={f} fontWeight="600" fill="#059669">Br</text>
          <line x1="45" y1="40" x2="45" y2="48" stroke="currentColor" strokeWidth="1.4" />
          <text x="36" y="61" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
        </svg>
      );

    case 'tert-butoxide':
      return wrap(
        <svg viewBox="0 0 132 66" className={`${cls} w-[128px] h-[62px]`}>
          <text x="36" y="14" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
          <line x1="45" y1="17" x2="45" y2="25" stroke="currentColor" strokeWidth="1.4" />
          <text x="2" y="37" fontSize="13" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3–C–')}</text>
          <text x="58" y="37" fontSize="13" fontFamily={f} fontWeight="600" fill="#be123c">{renderSvgFormulaText('O^{-}Na^{+}')}</text>
          <line x1="45" y1="40" x2="45" y2="48" stroke="currentColor" strokeWidth="1.4" />
          <text x="36" y="61" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
        </svg>
      );

    case 'tert-butyl-me-ether':
      return wrap(
        <svg viewBox="0 0 138 66" className={`${cls} w-[134px] h-[62px]`}>
          <text x="36" y="14" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
          <line x1="45" y1="17" x2="45" y2="25" stroke="currentColor" strokeWidth="1.4" />
          <text x="2" y="37" fontSize="13" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3–C–')}</text>
          <text x="58" y="37" fontSize="13" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          <text x="70" y="37" fontSize="13" fontFamily={f} fill="currentColor">{renderSvgFormulaText('–CH3')}</text>
          <line x1="45" y1="40" x2="45" y2="48" stroke="currentColor" strokeWidth="1.4" />
          <text x="36" y="61" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
        </svg>
      );

    case 'tert-butyl-iodide':
      return wrap(
        <svg viewBox="0 0 170 66" className={`${cls} w-[166px] h-[62px]`}>
          <text x="2" y="37" fontSize="13" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
          <text x="29" y="37" fontSize="13" fontFamily={f} fontWeight="600" fill="#be123c">OH</text>
          <text x="52" y="37" fontSize="13" fontFamily={f} fill="currentColor">{renderSvgFormulaText('+ CH3–C–')}</text>
          <text x="122" y="37" fontSize="13" fontFamily={f} fontWeight="600" fill="#059669">I</text>
          <text x="98" y="14" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
          <line x1="108" y1="17" x2="108" y2="25" stroke="currentColor" strokeWidth="1.4" />
          <line x1="108" y1="40" x2="108" y2="48" stroke="currentColor" strokeWidth="1.4" />
          <text x="98" y="61" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
        </svg>
      );

    case 'sec-alcohol':
      return wrap(
        <svg viewBox="0 0 88 52" className={`${cls} w-[84px] h-[50px]`}>
          <text x="4" y="18" fontSize="13.5" fontFamily={f} fill="currentColor">R–</text>
          <text x="24" y="18" fontSize="13.5" fontFamily={f} fontWeight="600" fill="#be123c">CH</text>
          <text x="46" y="18" fontSize="13.5" fontFamily={f} fill="currentColor">–R′</text>
          <line x1="34" y1="22" x2="34" y2="33" stroke="#be123c" strokeWidth="1.5" />
          <text x="24" y="47" fontSize="13" fontFamily={f} fontWeight="600" fill="#be123c">OH</text>
        </svg>
      );

    case 'ketone':
      return wrap(
        <svg viewBox="0 0 84 52" className={`${cls} w-[80px] h-[50px]`}>
          <text x="4" y="18" fontSize="13.5" fontFamily={f} fill="currentColor">R–</text>
          <text x="24" y="18" fontSize="13.5" fontFamily={f} fontWeight="600" fill="#be123c">C</text>
          <text x="36" y="18" fontSize="13.5" fontFamily={f} fill="currentColor">–R′</text>
          <line x1="27" y1="22" x2="27" y2="34" stroke="#be123c" strokeWidth="1.4" />
          <line x1="31" y1="22" x2="31" y2="34" stroke="#be123c" strokeWidth="1.4" />
          <text x="24" y="48" fontSize="13" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
        </svg>
      );

    case 'aldehyde-2d':
      return wrap(
        <svg viewBox="0 0 76 48" className={`${cls} w-[72px] h-[46px]`}>
          <text x="28" y="14" fontSize="13" fontFamily={f} fill="currentColor">H</text>
          <line x1="33" y1="17" x2="33" y2="27" stroke="#be123c" strokeWidth="1.4" />
          <text x="4" y="41" fontSize="14" fontFamily={f} fill="currentColor">R–</text>
          <text x="24" y="41" fontSize="14" fontFamily={f} fontWeight="600" fill="#be123c">C=O</text>
        </svg>
      );

    case 'carboxylic-2d':
      return wrap(
        <svg viewBox="0 0 78 48" className={`${cls} w-[74px] h-[46px]`}>
          <text x="24" y="14" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">OH</text>
          <line x1="33" y1="17" x2="33" y2="27" stroke="#be123c" strokeWidth="1.4" />
          <text x="4" y="41" fontSize="14" fontFamily={f} fill="currentColor">R–</text>
          <text x="24" y="41" fontSize="14" fontFamily={f} fontWeight="600" fill="#be123c">C=O</text>
        </svg>
      );

    case 'isobutene':
      return wrap(
        <svg viewBox="0 0 116 48" className={`${cls} w-[112px] h-[46px]`}>
          <text x="36" y="13" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
          <line x1="45" y1="16" x2="45" y2="25" stroke="currentColor" strokeWidth="1.4" />
          <text x="2" y="39" fontSize="13.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3–C=CH2')}</text>
        </svg>
      );

    case 'grignard-2-add':
      return wrap(
        <svg viewBox="0 0 122 46" className={`${cls} w-[118px] h-[44px]`}>
          <text x="30" y="13" fontSize="12.5" fontFamily={f} fill="currentColor">R′</text>
          <line x1="35" y1="16" x2="35" y2="25" stroke="currentColor" strokeWidth="1.4" />
          <text x="4" y="39" fontSize="13.5" fontFamily={f} fill="currentColor">R–</text>
          <text x="24" y="39" fontSize="13.5" fontFamily={f} fontWeight="600" fill="#be123c">CH–O</text>
          <text x="68" y="39" fontSize="13.5" fontFamily={f} fill="currentColor">MgX</text>
        </svg>
      );

    case 'grignard-2-alc':
      return wrap(
        <svg viewBox="0 0 166 46" className={`${cls} w-[162px] h-[44px]`}>
          <text x="30" y="13" fontSize="12.5" fontFamily={f} fill="currentColor">R′</text>
          <line x1="35" y1="16" x2="35" y2="25" stroke="currentColor" strokeWidth="1.4" />
          <text x="4" y="39" fontSize="13.5" fontFamily={f} fill="currentColor">R–</text>
          <text x="24" y="39" fontSize="13.5" fontFamily={f} fontWeight="600" fill="#be123c">CH–OH</text>
          <text x="80" y="39" fontSize="13.5" fontFamily={f} fill="currentColor">+ Mg(OH)X</text>
        </svg>
      );

    case 'grignard-3-add':
      return wrap(
        <svg viewBox="0 0 112 64" className={`${cls} w-[108px] h-[62px]`}>
          <text x="28" y="13" fontSize="12.5" fontFamily={f} fill="currentColor">R′</text>
          <line x1="33" y1="16" x2="33" y2="24" stroke="currentColor" strokeWidth="1.4" />
          <text x="4" y="37" fontSize="13.5" fontFamily={f} fill="currentColor">R–</text>
          <text x="24" y="37" fontSize="13.5" fontFamily={f} fontWeight="600" fill="#be123c">C–O</text>
          <text x="58" y="37" fontSize="13.5" fontFamily={f} fill="currentColor">MgX</text>
          <line x1="33" y1="40" x2="33" y2="49" stroke="currentColor" strokeWidth="1.4" />
          <text x="28" y="61" fontSize="12.5" fontFamily={f} fill="currentColor">R</text>
        </svg>
      );

    case 'grignard-3-alc':
      return wrap(
        <svg viewBox="0 0 158 64" className={`${cls} w-[154px] h-[62px]`}>
          <text x="28" y="13" fontSize="12.5" fontFamily={f} fill="currentColor">R′</text>
          <line x1="33" y1="16" x2="33" y2="24" stroke="currentColor" strokeWidth="1.4" />
          <text x="4" y="37" fontSize="13.5" fontFamily={f} fill="currentColor">R–</text>
          <text x="24" y="37" fontSize="13.5" fontFamily={f} fontWeight="600" fill="#be123c">C–OH</text>
          <text x="72" y="37" fontSize="13.5" fontFamily={f} fill="currentColor">+ Mg(OH)X</text>
          <line x1="33" y1="40" x2="33" y2="49" stroke="currentColor" strokeWidth="1.4" />
          <text x="28" y="61" fontSize="12.5" fontFamily={f} fill="currentColor">R</text>
        </svg>
      );

    case 'benzoquinone':
      return wrap(
        <svg viewBox="0 0 64 94" className={`${cls} w-[60px] h-[90px]`}>
          <text x="32" y="13" textAnchor="middle" fontSize="13" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          <line x1="30" y1="16" x2="30" y2="27" stroke="#be123c" strokeWidth="1.5" />
          <line x1="34" y1="16" x2="34" y2="27" stroke="#be123c" strokeWidth="1.5" />
          <polygon points="32,27 50,37 50,57 32,67 14,57 14,37" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <line x1="18" y1="39" x2="18" y2="55" stroke="currentColor" strokeWidth="1.5" />
          <line x1="46" y1="39" x2="46" y2="55" stroke="currentColor" strokeWidth="1.5" />
          <line x1="30" y1="67" x2="30" y2="78" stroke="#be123c" strokeWidth="1.5" />
          <line x1="34" y1="67" x2="34" y2="78" stroke="#be123c" strokeWidth="1.5" />
          <text x="32" y="91" textAnchor="middle" fontSize="13" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
        </svg>
      );

    case 'benzoyl-cl':
      return wrap(
        <svg viewBox="0 0 112 64" className={`${cls} w-[108px] h-[60px]`}>
          <polygon points="48,38 38,21 18,21 8,38 18,55 38,55" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="28" cy="38" r="11" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <line x1="48" y1="38" x2="64" y2="30" stroke="currentColor" strokeWidth="1.6" />
          <text x="66" y="34" fontSize="13.5" fontFamily={f} fontWeight="600" fill="#be123c">C</text>
          <line x1="69" y1="14" x2="69" y2="22" stroke="#be123c" strokeWidth="1.4" />
          <line x1="73" y1="14" x2="73" y2="22" stroke="#be123c" strokeWidth="1.4" />
          <text x="66" y="12" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          <line x1="77" y1="32" x2="90" y2="40" stroke="currentColor" strokeWidth="1.6" />
          <text x="92" y="45" fontSize="13" fontFamily={f} fontWeight="600" fill="#059669">Cl</text>
        </svg>
      );

    case 'acyl-cl':
      return wrap(
        <svg viewBox="0 0 108 46" className={`${cls} w-[104px] h-[44px]`}>
          <text x="48" y="13" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          <line x1="51" y1="15" x2="51" y2="25" stroke="#be123c" strokeWidth="1.4" />
          <line x1="55" y1="15" x2="55" y2="25" stroke="#be123c" strokeWidth="1.4" />
          <text x="2" y="39" fontSize="13.5" fontFamily={f} fill="currentColor">Ar/R–</text>
          <text x="48" y="39" fontSize="13.5" fontFamily={f} fontWeight="600" fill="#be123c">C</text>
          <text x="60" y="39" fontSize="13.5" fontFamily={f} fill="currentColor">–Cl</text>
        </svg>
      );

    case 'propiophenone-imine':
      return wrap(
        <svg viewBox="0 0 144 54" className={`${cls} w-[140px] h-[52px]`}>
          <text x="2" y="31" fontSize="13" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3CH2–C')}</text>
          <line x1="72" y1="23" x2="86" y2="14" stroke="currentColor" strokeWidth="1.4" />
          <line x1="74" y1="26" x2="88" y2="17" stroke="currentColor" strokeWidth="1.4" />
          <text x="90" y="16" fontSize="12" fontFamily={f} fontWeight="600" fill="#be123c">NMgBr</text>
          <line x1="73" y1="32" x2="87" y2="41" stroke="currentColor" strokeWidth="1.5" />
          <text x="90" y="47" fontSize="12.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('C6H5')}</text>
        </svg>
      );

    case 'propiophenone':
      return wrap(
        <svg viewBox="0 0 124 54" className={`${cls} w-[120px] h-[52px]`}>
          <text x="2" y="31" fontSize="13.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('C2H5–C')}</text>
          <line x1="58" y1="23" x2="72" y2="14" stroke="#be123c" strokeWidth="1.4" />
          <line x1="60" y1="26" x2="74" y2="17" stroke="#be123c" strokeWidth="1.4" />
          <text x="77" y="16" fontSize="13" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          <line x1="59" y1="32" x2="73" y2="41" stroke="currentColor" strokeWidth="1.5" />
          <text x="77" y="47" fontSize="12.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('C6H5')}</text>
        </svg>
      );

    case 'carbonyl-open':
      return wrap(
        <svg viewBox="0 0 60 40" className={`${cls} w-[56px] h-[38px]`}>
          <line x1="6" y1="8" x2="18" y2="20" stroke="currentColor" strokeWidth="1.6" />
          <line x1="6" y1="32" x2="18" y2="20" stroke="currentColor" strokeWidth="1.6" />
          <text x="19" y="25" fontSize="14.5" fontFamily={f} fontWeight="600" fill="#be123c">C=O</text>
        </svg>
      );

    case 'bisulphite-int':
      return wrap(
        <svg viewBox="0 0 100 50" className={`${cls} w-[96px] h-[48px]`}>
          <line x1="4" y1="12" x2="16" y2="25" stroke="currentColor" strokeWidth="1.5" />
          <line x1="4" y1="38" x2="16" y2="25" stroke="currentColor" strokeWidth="1.5" />
          <text x="18" y="29" fontSize="13.5" fontFamily={f} fontWeight="600" fill="#be123c">C</text>
          <line x1="30" y1="22" x2="43" y2="13" stroke="currentColor" strokeWidth="1.5" />
          <text x="45" y="15" fontSize="12" fontFamily={f} fontWeight="600" fill="#be123c">{renderSvgFormulaText('OSO2H')}</text>
          <line x1="30" y1="28" x2="43" y2="37" stroke="currentColor" strokeWidth="1.5" />
          <text x="45" y="43" fontSize="12" fontFamily={f} fontWeight="600" fill="#be123c">ONa</text>
        </svg>
      );

    case 'bisulphite-add':
      return wrap(
        <svg viewBox="0 0 108 50" className={`${cls} w-[104px] h-[48px]`}>
          <line x1="4" y1="12" x2="16" y2="25" stroke="currentColor" strokeWidth="1.5" />
          <line x1="4" y1="38" x2="16" y2="25" stroke="currentColor" strokeWidth="1.5" />
          <text x="18" y="29" fontSize="13.5" fontFamily={f} fontWeight="600" fill="#be123c">C</text>
          <line x1="30" y1="22" x2="43" y2="13" stroke="currentColor" strokeWidth="1.5" />
          <text x="45" y="15" fontSize="12" fontFamily={f} fontWeight="600" fill="#be123c">{renderSvgFormulaText('OSO2Na')}</text>
          <line x1="30" y1="28" x2="43" y2="37" stroke="currentColor" strokeWidth="1.5" />
          <text x="45" y="43" fontSize="12" fontFamily={f} fontWeight="600" fill="#be123c">OH</text>
        </svg>
      );

    case 'hemiacetal':
      return wrap(
        <svg viewBox="0 0 106 54" className={`${cls} w-[102px] h-[52px]`}>
          <path d="M 10 4 L 4 4 L 4 50 L 10 50" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M 96 4 L 102 4 L 102 50 L 96 50" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <text x="10" y="31" fontSize="13" fontFamily={f} fill="currentColor">R–CH</text>
          <line x1="48" y1="23" x2="62" y2="14" stroke="currentColor" strokeWidth="1.5" />
          <text x="65" y="16" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">OR′</text>
          <line x1="48" y1="30" x2="62" y2="39" stroke="currentColor" strokeWidth="1.5" />
          <text x="65" y="44" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">OH</text>
        </svg>
      );

    case 'acetal':
      return wrap(
        <svg viewBox="0 0 148 54" className={`${cls} w-[144px] h-[52px]`}>
          <text x="2" y="31" fontSize="13" fontFamily={f} fill="currentColor">R–CH</text>
          <line x1="40" y1="23" x2="54" y2="14" stroke="currentColor" strokeWidth="1.5" />
          <text x="57" y="16" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">OR′</text>
          <line x1="40" y1="30" x2="54" y2="39" stroke="currentColor" strokeWidth="1.5" />
          <text x="57" y="44" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">OR′</text>
          <text x="90" y="31" fontSize="13" fontFamily={f} fill="currentColor">{renderSvgFormulaText('+ H2O')}</text>
        </svg>
      );

    case 'ethylene-glycol':
      return wrap(
        <svg viewBox="0 0 64 48" className={`${cls} w-[60px] h-[46px]`}>
          <text x="4" y="14" fontSize="12.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH2OH')}</text>
          <line x1="18" y1="18" x2="18" y2="30" stroke="currentColor" strokeWidth="1.5" />
          <text x="4" y="43" fontSize="12.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH2OH')}</text>
        </svg>
      );

    case 'cyclic-ketal':
      return wrap(
        <svg viewBox="0 0 162 56" className={`${cls} w-[158px] h-[54px]`}>
          <text x="2" y="15" fontSize="12.5" fontFamily={f} fill="currentColor">R</text>
          <text x="2" y="47" fontSize="12.5" fontFamily={f} fill="currentColor">R</text>
          <line x1="14" y1="13" x2="26" y2="25" stroke="currentColor" strokeWidth="1.5" />
          <line x1="14" y1="42" x2="26" y2="30" stroke="currentColor" strokeWidth="1.5" />
          <text x="27" y="32" fontSize="13.5" fontFamily={f} fontWeight="600" fill="#be123c">C</text>
          <line x1="39" y1="24" x2="52" y2="14" stroke="currentColor" strokeWidth="1.5" />
          <line x1="39" y1="31" x2="52" y2="41" stroke="currentColor" strokeWidth="1.5" />
          <text x="54" y="16" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          <text x="54" y="45" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          <line x1="66" y1="12" x2="78" y2="12" stroke="currentColor" strokeWidth="1.4" />
          <line x1="66" y1="41" x2="78" y2="41" stroke="currentColor" strokeWidth="1.4" />
          <text x="80" y="16" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH2')}</text>
          <text x="80" y="45" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH2')}</text>
          <line x1="91" y1="20" x2="91" y2="33" stroke="currentColor" strokeWidth="1.5" />
          <text x="114" y="31" fontSize="13" fontFamily={f} fill="currentColor">{renderSvgFormulaText('+ H2O')}</text>
        </svg>
      );

    case 'carbinolamine':
      return wrap(
        <svg viewBox="0 0 98 52" className={`${cls} w-[94px] h-[50px]`}>
          <path d="M 10 4 L 4 4 L 4 48 L 10 48" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M 88 4 L 94 4 L 94 48 L 88 48" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <line x1="12" y1="14" x2="22" y2="26" stroke="currentColor" strokeWidth="1.5" />
          <line x1="12" y1="38" x2="22" y2="26" stroke="currentColor" strokeWidth="1.5" />
          <text x="23" y="30" fontSize="13" fontFamily={f} fontWeight="600" fill="#be123c">C</text>
          <line x1="34" y1="22" x2="46" y2="14" stroke="currentColor" strokeWidth="1.5" />
          <text x="48" y="16" fontSize="12" fontFamily={f} fontWeight="600" fill="#be123c">OH</text>
          <line x1="34" y1="29" x2="46" y2="37" stroke="currentColor" strokeWidth="1.5" />
          <text x="48" y="42" fontSize="12" fontFamily={f} fontWeight="600" fill="#be123c">NHZ</text>
        </svg>
      );

    case 'imine-z':
      return wrap(
        <svg viewBox="0 0 116 38" className={`${cls} w-[112px] h-[36px]`}>
          <line x1="4" y1="8" x2="15" y2="19" stroke="currentColor" strokeWidth="1.5" />
          <line x1="4" y1="30" x2="15" y2="19" stroke="currentColor" strokeWidth="1.5" />
          <text x="16" y="24" fontSize="13.5" fontFamily={f} fontWeight="600" fill="#be123c">C=N–Z</text>
          <text x="68" y="24" fontSize="13" fontFamily={f} fill="currentColor">{renderSvgFormulaText('+ H2O')}</text>
        </svg>
      );

    case 'ch2-open':
      return wrap(
        <svg viewBox="0 0 106 38" className={`${cls} w-[102px] h-[36px]`}>
          <line x1="4" y1="8" x2="16" y2="19" stroke="currentColor" strokeWidth="1.5" />
          <line x1="4" y1="30" x2="16" y2="19" stroke="currentColor" strokeWidth="1.5" />
          <text x="18" y="24" fontSize="13.5" fontFamily={f} fontWeight="600" fill="#be123c">{renderSvgFormulaText('CH2')}</text>
          <text x="52" y="24" fontSize="13" fontFamily={f} fill="currentColor">{renderSvgFormulaText('+ H2O')}</text>
        </svg>
      );

    case 'hydrazone':
      return wrap(
        <svg viewBox="0 0 96 38" className={`${cls} w-[92px] h-[36px]`}>
          <line x1="4" y1="8" x2="15" y2="19" stroke="currentColor" strokeWidth="1.5" />
          <line x1="4" y1="30" x2="15" y2="19" stroke="currentColor" strokeWidth="1.5" />
          <text x="17" y="24" fontSize="13.5" fontFamily={f} fontWeight="600" fill="#be123c">{renderSvgFormulaText('C=NNH2')}</text>
        </svg>
      );

    case 'wk-ch2':
      return wrap(
        <svg viewBox="0 0 96 38" className={`${cls} w-[92px] h-[36px]`}>
          <line x1="4" y1="8" x2="16" y2="19" stroke="currentColor" strokeWidth="1.5" />
          <line x1="4" y1="30" x2="16" y2="19" stroke="currentColor" strokeWidth="1.5" />
          <text x="18" y="24" fontSize="13.5" fontFamily={f} fontWeight="600" fill="#be123c">{renderSvgFormulaText('CH2')}</text>
          <text x="52" y="24" fontSize="13" fontFamily={f} fill="currentColor">{renderSvgFormulaText('+ N2')}</text>
        </svg>
      );

    case 'ketone-numbered':
      return wrap(
        <svg viewBox="0 0 150 56" className={`${cls} w-[146px] h-[54px]`}>
          <text x="33" y="12" fontSize="10" fontFamily="monospace" fill="#0284c7">1</text>
          <text x="64" y="12" fontSize="10" fontFamily="monospace" fill="#0284c7">2</text>
          <text x="93" y="12" fontSize="10" fontFamily="monospace" fill="#0284c7">3</text>
          <text x="4" y="27" fontSize="13.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('R–CH2–')}</text>
          <text x="62" y="27" fontSize="13.5" fontFamily={f} fontWeight="600" fill="#be123c">C</text>
          <text x="73" y="27" fontSize="13.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('–CH2–R′')}</text>
          <line x1="65" y1="30" x2="65" y2="41" stroke="#be123c" strokeWidth="1.4" />
          <line x1="69" y1="30" x2="69" y2="41" stroke="#be123c" strokeWidth="1.4" />
          <text x="62" y="54" fontSize="13" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
        </svg>
      );

    case 'methyl-ketone':
      return wrap(
        <svg viewBox="0 0 92 48" className={`${cls} w-[88px] h-[46px]`}>
          <text x="27" y="13" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          <line x1="30" y1="16" x2="30" y2="26" stroke="#be123c" strokeWidth="1.4" />
          <line x1="34" y1="16" x2="34" y2="26" stroke="#be123c" strokeWidth="1.4" />
          <text x="4" y="40" fontSize="13.5" fontFamily={f} fill="currentColor">R–</text>
          <text x="27" y="40" fontSize="13.5" fontFamily={f} fontWeight="600" fill="#be123c">C</text>
          <text x="39" y="40" fontSize="13.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('–CH3')}</text>
        </svg>
      );

    case 'mesityl-oxide':
      return wrap(
        <svg viewBox="0 0 142 64" className={`${cls} w-[138px] h-[60px]`}>
          <text x="6" y="14" fontSize="12" fontFamily={f} fill="currentColor">H</text>
          <text x="2" y="54" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('H3C')}</text>
          <line x1="18" y1="14" x2="29" y2="26" stroke="currentColor" strokeWidth="1.5" />
          <line x1="19" y1="45" x2="29" y2="33" stroke="currentColor" strokeWidth="1.5" />
          <text x="29" y="34" fontSize="13.5" fontFamily={f} fontWeight="600" fill="currentColor">C=C</text>
          <line x1="59" y1="25" x2="72" y2="14" stroke="currentColor" strokeWidth="1.5" />
          <text x="74" y="15" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
          <line x1="59" y1="34" x2="72" y2="44" stroke="currentColor" strokeWidth="1.5" />
          <text x="74" y="48" fontSize="13" fontFamily={f} fontWeight="600" fill="#be123c">{renderSvgFormulaText('COCH3')}</text>
        </svg>
      );

    case 'mesityl-salt':
      return wrap(
        <svg viewBox="0 0 206 62" className={`${cls} w-[200px] h-[58px]`}>
          <text x="4" y="14" fontSize="12" fontFamily={f} fill="currentColor">H</text>
          <text x="0" y="52" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('H3C')}</text>
          <line x1="16" y1="14" x2="27" y2="25" stroke="currentColor" strokeWidth="1.5" />
          <line x1="18" y1="43" x2="27" y2="32" stroke="currentColor" strokeWidth="1.5" />
          <text x="27" y="33" fontSize="13.5" fontFamily={f} fontWeight="600" fill="currentColor">C=C</text>
          <line x1="57" y1="24" x2="69" y2="14" stroke="currentColor" strokeWidth="1.5" />
          <text x="71" y="15" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
          <line x1="57" y1="33" x2="69" y2="43" stroke="currentColor" strokeWidth="1.5" />
          <text x="71" y="48" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">COONa</text>
          <text x="128" y="33" fontSize="13" fontFamily={f} fill="currentColor">{renderSvgFormulaText('+ CHCl3')}</text>
        </svg>
      );

    case 'aldol':
      return wrap(
        <svg viewBox="0 0 152 50" className={`${cls} w-[148px] h-[48px]`}>
          <text x="2" y="18" fontSize="13.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3–CH–CH2–')}</text>
          <text x="108" y="18" fontSize="13.5" fontFamily={f} fontWeight="600" fill="#be123c">CHO</text>
          <line x1="48" y1="22" x2="48" y2="33" stroke="#be123c" strokeWidth="1.5" />
          <text x="38" y="47" fontSize="13" fontFamily={f} fontWeight="600" fill="#be123c">OH</text>
        </svg>
      );

    case 'ketol':
      return wrap(
        <svg viewBox="0 0 164 66" className={`${cls} w-[160px] h-[64px]`}>
          <text x="36" y="14" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
          <line x1="45" y1="17" x2="45" y2="25" stroke="currentColor" strokeWidth="1.4" />
          <text x="2" y="37" fontSize="13.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3–C–CH2–CO–CH3')}</text>
          <line x1="45" y1="40" x2="45" y2="49" stroke="#be123c" strokeWidth="1.5" />
          <text x="36" y="63" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">OH</text>
        </svg>
      );

    case 'mesityl-product':
      return wrap(
        <svg viewBox="0 0 158 48" className={`${cls} w-[154px] h-[46px]`}>
          <text x="36" y="13" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
          <line x1="45" y1="16" x2="45" y2="25" stroke="currentColor" strokeWidth="1.4" />
          <text x="2" y="39" fontSize="13.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3–C=CH–')}</text>
          <text x="84" y="39" fontSize="13.5" fontFamily={f} fontWeight="600" fill="#be123c">CO</text>
          <text x="108" y="39" fontSize="13.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('–CH3')}</text>
        </svg>
      );

    case 'cross-aldol-4':
      return wrap(
        <div className="text-xs sm:text-[13px] space-y-2 py-1 text-zinc-900 dark:text-zinc-100">
          <div className="space-y-0.5">
            <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
              Simple / Self-Aldol Products:
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <ChemText text="CH3–CH=CH–{r:CHO}" />
              <span className="text-[11px] text-zinc-500">(But-2-enal)</span>
              <span className="font-bold">+</span>
              <ChemText text="CH3CH2–CH=C(CH3)–{r:CHO}" />
              <span className="text-[11px] text-zinc-500">(2-Methylpent-2-enal)</span>
            </div>
          </div>
          <div className="space-y-0.5 pt-1 border-t border-zinc-200 dark:border-zinc-700">
            <div className="text-[11px] font-semibold text-sky-700 dark:text-sky-400">
              Cross-Aldol Products:
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <ChemText text="CH3–CH=C(CH3)–{r:CHO}" />
              <span className="text-[11px] text-zinc-500">(2-Methylbut-2-enal)</span>
              <span className="font-bold">+</span>
              <ChemText text="CH3CH2–CH=CH–{r:CHO}" />
              <span className="text-[11px] text-zinc-500">(Pent-2-enal)</span>
            </div>
          </div>
        </div>
      );

    case 'benzalacetophenone':
      return wrap(
        <svg viewBox="0 0 218 58" className={`${cls} w-[212px] h-[56px]`}>
          <polygon points="44,34 35,19 17,19 8,34 17,49 35,49" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="26" cy="34" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <line x1="44" y1="34" x2="54" y2="34" stroke="currentColor" strokeWidth="1.6" />
          <text x="56" y="38" fontSize="13" fontFamily={f} fill="currentColor">CH=CH–</text>
          <text x="112" y="38" fontSize="13" fontFamily={f} fontWeight="600" fill="#be123c">C</text>
          <line x1="115" y1="16" x2="115" y2="25" stroke="#be123c" strokeWidth="1.3" />
          <line x1="119" y1="16" x2="119" y2="25" stroke="#be123c" strokeWidth="1.3" />
          <text x="112" y="14" fontSize="12" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          <line x1="124" y1="34" x2="136" y2="34" stroke="currentColor" strokeWidth="1.6" />
          <polygon points="172,34 163,19 145,19 136,34 145,49 163,49" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="154" cy="34" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );

    case 'formaldehyde-2d':
      return wrap(
        <ChemText text="H–{r:CH=O}  +  H–{r:CH=O}  +  Conc. KOH" className="text-sm sm:text-[15px]" />
      );

    case 'methanol-formate':
      return wrap(
        <ChemText text="CH3–{r:OH}  +  H–{r:COOK}" className="text-sm sm:text-[15px]" />
      );

    case 'grignard-co2-int':
      return wrap(
        <svg viewBox="0 0 116 54" className={`${cls} w-[112px] h-[52px]`}>
          <text x="2" y="32" fontSize="13.5" fontFamily={f} fill="currentColor">R–C</text>
          <line x1="30" y1="22" x2="43" y2="12" stroke="#be123c" strokeWidth="1.4" />
          <line x1="32" y1="25" x2="45" y2="15" stroke="#be123c" strokeWidth="1.4" />
          <text x="47" y="14" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          <line x1="31" y1="32" x2="44" y2="42" stroke="currentColor" strokeWidth="1.5" />
          <text x="46" y="47" fontSize="12.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('O^{-}MgX^{+}')}</text>
        </svg>
      );

    case 'ethanoic-anhydride-q':
      return wrap(
        <ChemText text="2 CH3–{r:COOH}" className="text-sm sm:text-[15px]" />
      );

    case 'ethanoic-anhydride':
      return wrap(
        <svg viewBox="0 0 144 56" className={`${cls} w-[140px] h-[54px]`}>
          <text x="41" y="14" fontSize="12" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          <line x1="44" y1="16" x2="44" y2="25" stroke="#be123c" strokeWidth="1.4" />
          <line x1="48" y1="16" x2="48" y2="25" stroke="#be123c" strokeWidth="1.4" />
          <text x="86" y="14" fontSize="12" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          <line x1="89" y1="16" x2="89" y2="25" stroke="#be123c" strokeWidth="1.4" />
          <line x1="93" y1="16" x2="93" y2="25" stroke="#be123c" strokeWidth="1.4" />
          <text x="2" y="38" fontSize="13" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3–')}</text>
          <text x="41" y="38" fontSize="13" fontFamily={f} fontWeight="600" fill="#be123c">C</text>
          <line x1="52" y1="39" x2="64" y2="48" stroke="#be123c" strokeWidth="1.5" />
          <text x="64" y="54" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          <line x1="75" y1="48" x2="86" y2="39" stroke="#be123c" strokeWidth="1.5" />
          <text x="86" y="38" fontSize="13" fontFamily={f} fontWeight="600" fill="#be123c">C</text>
          <text x="98" y="38" fontSize="13" fontFamily={f} fill="currentColor">{renderSvgFormulaText('–CH3')}</text>
        </svg>
      );

    case 'phthalimide':
    case 'k-phthalimide':
    case 'n-alkyl-phthalimide': {
      const nText =
        id === 'phthalimide' ? 'NH' : id === 'k-phthalimide' ? 'N⁻K⁺' : 'N–R';
      return wrap(
        <svg viewBox="0 0 118 82" className={`${cls} w-[114px] h-[78px]`}>
          <polygon points="44,27 28,18 12,27 12,55 28,64 44,55" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="28" cy="41" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
          {/* Top C=O */}
          <line x1="44" y1="27" x2="62" y2="27" stroke="currentColor" strokeWidth="1.5" />
          <text x="64" y="31" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">C</text>
          <line x1="67" y1="12" x2="67" y2="20" stroke="#be123c" strokeWidth="1.3" />
          <line x1="71" y1="12" x2="71" y2="20" stroke="#be123c" strokeWidth="1.3" />
          <text x="64" y="10" fontSize="11.5" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          {/* Bottom C=O */}
          <line x1="44" y1="55" x2="62" y2="55" stroke="currentColor" strokeWidth="1.5" />
          <text x="64" y="59" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">C</text>
          <line x1="67" y1="62" x2="67" y2="70" stroke="#be123c" strokeWidth="1.3" />
          <line x1="71" y1="62" x2="71" y2="70" stroke="#be123c" strokeWidth="1.3" />
          <text x="64" y="80" fontSize="11.5" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          {/* Imide N bridge */}
          <line x1="74" y1="31" x2="84" y2="39" stroke="#be123c" strokeWidth="1.5" />
          <line x1="74" y1="51" x2="84" y2="43" stroke="#be123c" strokeWidth="1.5" />
          <text x="86" y="45" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">{nText}</text>
        </svg>
      );
    }

    case 'disodium-phthalate':
      return wrap(
        <svg viewBox="0 0 182 72" className={`${cls} w-[176px] h-[68px]`}>
          <polygon points="44,24 28,15 12,24 12,50 28,59 44,50" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="28" cy="37" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <line x1="44" y1="24" x2="56" y2="24" stroke="currentColor" strokeWidth="1.5" />
          <text x="58" y="28" fontSize="12" fontFamily={f} fontWeight="600" fill="#be123c">COO⁻Na⁺</text>
          <line x1="44" y1="50" x2="56" y2="50" stroke="currentColor" strokeWidth="1.5" />
          <text x="58" y="54" fontSize="12" fontFamily={f} fontWeight="600" fill="#be123c">COO⁻Na⁺</text>
          <text x="114" y="41" fontSize="13" fontFamily={f} fill="currentColor">{renderSvgFormulaText('+ R–')}</text>
          <text x="148" y="41" fontSize="13" fontFamily={f} fontWeight="600" fill="#be123c">{renderSvgFormulaText('NH2')}</text>
        </svg>
      );

    case 'benzenesulphonyl-cl':
      return wrap(
        <svg viewBox="0 0 108 66" className={`${cls} w-[104px] h-[64px]`}>
          <polygon points="44,33 35,18 17,18 8,33 17,48 35,48" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="26" cy="33" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <line x1="44" y1="33" x2="56" y2="33" stroke="currentColor" strokeWidth="1.6" />
          <text x="58" y="37" fontSize="13.5" fontFamily={f} fontWeight="600" fill="#be123c">S</text>
          <line x1="60" y1="15" x2="60" y2="24" stroke="#be123c" strokeWidth="1.3" />
          <line x1="64" y1="15" x2="64" y2="24" stroke="#be123c" strokeWidth="1.3" />
          <text x="58" y="13" fontSize="12" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          <line x1="60" y1="41" x2="60" y2="50" stroke="#be123c" strokeWidth="1.3" />
          <line x1="64" y1="41" x2="64" y2="50" stroke="#be123c" strokeWidth="1.3" />
          <text x="58" y="62" fontSize="12" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          <line x1="70" y1="33" x2="82" y2="33" stroke="currentColor" strokeWidth="1.5" />
          <text x="84" y="37" fontSize="13" fontFamily={f} fontWeight="600" fill="#059669">Cl</text>
        </svg>
      );

    case 'ethyl-sulphonamide':
    case 'diethyl-sulphonamide': {
      const subN = id === 'ethyl-sulphonamide' ? 'H' : 'C2H5';
      return wrap(
        <svg viewBox="0 0 186 68" className={`${cls} w-[180px] h-[64px]`}>
          <polygon points="42,33 33,18 16,18 7,33 16,48 33,48" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="24.5" cy="33" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <line x1="42" y1="33" x2="54" y2="33" stroke="currentColor" strokeWidth="1.6" />
          <text x="56" y="37" fontSize="13" fontFamily={f} fontWeight="600" fill="#be123c">S</text>
          <line x1="58" y1="15" x2="58" y2="24" stroke="#be123c" strokeWidth="1.3" />
          <line x1="62" y1="15" x2="62" y2="24" stroke="#be123c" strokeWidth="1.3" />
          <text x="56" y="13" fontSize="12" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          <line x1="58" y1="41" x2="58" y2="50" stroke="#be123c" strokeWidth="1.3" />
          <line x1="62" y1="41" x2="62" y2="50" stroke="#be123c" strokeWidth="1.3" />
          <text x="56" y="62" fontSize="12" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          <line x1="67" y1="33" x2="77" y2="33" stroke="currentColor" strokeWidth="1.5" />
          <text x="79" y="37" fontSize="13" fontFamily={f} fill="currentColor">{renderSvgFormulaText('N–C2H5 + HCl')}</text>
          <line x1="84" y1="41" x2="84" y2="51" stroke="currentColor" strokeWidth="1.4" />
          <text x="80" y="63" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText(subN)}</text>
        </svg>
      );
    }

    case 'acetanilide-2d':
      return <BenzeneRingSvg subs={{ t: '{r:NHCOCH3}' }} label={label} sublabel={sublabel} />;

    case 'p-bromoacetanilide':
      return <BenzeneRingSvg subs={{ t: '{r:NHCOCH3}', b: '{g:Br}' }} label={label} sublabel={sublabel} />;

    case 'sulphanilic-zwitter':
      return wrap(
        <div className="inline-flex items-center gap-3 flex-wrap justify-center">
          <BenzeneRingSvg subs={{ t: '{r:NH2}', b: '{r:SO3H}' }} label="Sulphanilic acid" />
          <span className="text-lg font-bold text-zinc-700 dark:text-zinc-300">⇌</span>
          <BenzeneRingSvg subs={{ t: '{r:NH3^{+}}', b: '{r:SO3^{-}}' }} label="Zwitter ion" />
        </div>
      );

    case 'p-hydroxyazobenzene':
    case 'p-aminoazobenzene': {
      const endGrp = id === 'p-hydroxyazobenzene' ? 'OH' : 'NH2';
      return wrap(
        <svg viewBox="0 0 244 52" className={`${cls} w-[238px] h-[50px]`}>
          <polygon points="42,26 33,11 16,11 7,26 16,41 33,41" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="24.5" cy="26" r="9" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <line x1="42" y1="26" x2="52" y2="26" stroke="currentColor" strokeWidth="1.5" />
          <text x="54" y="30" fontSize="13" fontFamily={f} fontWeight="600" fill="#be123c">N=N</text>
          <line x1="87" y1="26" x2="97" y2="26" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="132,26 123,11 106,11 97,26 106,41 123,41" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="114.5" cy="26" r="9" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <line x1="132" y1="26" x2="142" y2="26" stroke="currentColor" strokeWidth="1.5" />
          <text x="144" y="30" fontSize="13" fontFamily={f} fontWeight="600" fill="#be123c">{renderSvgFormulaText(endGrp)}</text>
          <text x="172" y="30" fontSize="12.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('+ Cl^{-} + H2O')}</text>
        </svg>
      );
    }

    case 'n-hexane-cyclize':
      return wrap(
        <ChemText text="CH3–(CH2)4–CH3  (n-Hexane)" className="text-sm sm:text-[15px]" />
      );

    case 'benzene-resonance':
      return wrap(
        <div className="inline-flex items-center gap-2">
          <BenzeneRingSvg mode="kekule" />
          <span className="text-base font-bold text-zinc-700 dark:text-zinc-300">↔</span>
          <BenzeneRingSvg mode="circle" />
        </div>
      );

    case 'cis-alkene':
      return wrap(
        <svg viewBox="0 0 92 54" className={`${cls} w-[88px] h-[52px]`}>
          <text x="4" y="13" fontSize="13" fontFamily={f} fontWeight="600" fill="#0284c7">R</text>
          <text x="6" y="49" fontSize="12.5" fontFamily={f} fill="currentColor">H</text>
          <line x1="17" y1="13" x2="29" y2="23" stroke="currentColor" strokeWidth="1.6" />
          <line x1="17" y1="41" x2="29" y2="31" stroke="currentColor" strokeWidth="1.6" />
          <text x="30" y="32" fontSize="14" fontFamily={f} fontWeight="600" fill="currentColor">C=C</text>
          <line x1="61" y1="23" x2="73" y2="13" stroke="currentColor" strokeWidth="1.6" />
          <line x1="61" y1="31" x2="73" y2="41" stroke="currentColor" strokeWidth="1.6" />
          <text x="74" y="13" fontSize="13" fontFamily={f} fontWeight="600" fill="#0284c7">R′</text>
          <text x="75" y="49" fontSize="12.5" fontFamily={f} fill="currentColor">H</text>
        </svg>
      );

    case 'trans-alkene':
      return wrap(
        <svg viewBox="0 0 92 54" className={`${cls} w-[88px] h-[52px]`}>
          <text x="4" y="13" fontSize="13" fontFamily={f} fontWeight="600" fill="#0284c7">R</text>
          <text x="6" y="49" fontSize="12.5" fontFamily={f} fill="currentColor">H</text>
          <line x1="17" y1="13" x2="29" y2="23" stroke="currentColor" strokeWidth="1.6" />
          <line x1="17" y1="41" x2="29" y2="31" stroke="currentColor" strokeWidth="1.6" />
          <text x="30" y="32" fontSize="14" fontFamily={f} fontWeight="600" fill="currentColor">C=C</text>
          <line x1="61" y1="23" x2="73" y2="13" stroke="currentColor" strokeWidth="1.6" />
          <line x1="61" y1="31" x2="73" y2="41" stroke="currentColor" strokeWidth="1.6" />
          <text x="75" y="13" fontSize="12.5" fontFamily={f} fill="currentColor">H</text>
          <text x="74" y="49" fontSize="13" fontFamily={f} fontWeight="600" fill="#0284c7">R′</text>
        </svg>
      );

    case 'dehydrohal-q':
    case 'ethanol-dehyd-q': {
      const grp = id === 'dehydrohal-q' ? 'X' : 'OH';
      const grpColor = id === 'dehydrohal-q' ? '#059669' : '#be123c';
      return wrap(
        <svg viewBox="0 0 110 66" className={`${cls} w-[106px] h-[62px]`}>
          <text x="32" y="13" fontSize="12" fontFamily={f} fill="currentColor">H</text>
          <text x="64" y="13" fontSize="12" fontFamily={f} fill="currentColor">H</text>
          <text x="41" y="23" fontSize="9.5" fontFamily={f} fill="#0284c7">β</text>
          <text x="73" y="23" fontSize="9.5" fontFamily={f} fill="#0284c7">α</text>
          <line x1="36" y1="16" x2="36" y2="25" stroke="currentColor" strokeWidth="1.4" />
          <line x1="68" y1="16" x2="68" y2="25" stroke="currentColor" strokeWidth="1.4" />
          <text x="4" y="38" fontSize="13.5" fontFamily={f} fill="currentColor">H–C–C–H</text>
          <line x1="36" y1="41" x2="36" y2="50" stroke="currentColor" strokeWidth="1.4" />
          <line x1="68" y1="41" x2="68" y2="50" stroke={grpColor} strokeWidth="1.5" />
          <text x="32" y="62" fontSize="12" fontFamily={f} fill="currentColor">H</text>
          <text x="62" y="62" fontSize="12" fontFamily={f} fontWeight="600" fill={grpColor}>{grp}</text>
        </svg>
      );
    }

    case '1,2-dibromoethane':
      return wrap(
        <svg viewBox="0 0 92 48" className={`${cls} w-[88px] h-[46px]`}>
          <text x="4" y="16" fontSize="13.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH2–CH2')}</text>
          <line x1="16" y1="20" x2="16" y2="32" stroke="#059669" strokeWidth="1.5" />
          <line x1="58" y1="20" x2="58" y2="32" stroke="#059669" strokeWidth="1.5" />
          <text x="9" y="45" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#059669">Br</text>
          <text x="51" y="45" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#059669">Br</text>
        </svg>
      );

    case '1,2-dichloropropane':
      return wrap(
        <svg viewBox="0 0 124 48" className={`${cls} w-[120px] h-[46px]`}>
          <text x="4" y="16" fontSize="13.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3–CH–CH2')}</text>
          <line x1="51" y1="20" x2="51" y2="32" stroke="#059669" strokeWidth="1.5" />
          <line x1="90" y1="20" x2="90" y2="32" stroke="#059669" strokeWidth="1.5" />
          <text x="45" y="45" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#059669">Cl</text>
          <text x="84" y="45" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#059669">Cl</text>
        </svg>
      );

    case 'h2so4-2d':
      return wrap(<ChemText text="CH2=CH2  +  H–O–SO2–O–H" className="text-sm sm:text-[15px]" />);

    case 'propene-ozonide':
    case 'isobutene-ozonide': {
      const leftTop = id === 'propene-ozonide' ? 'CH3–CH' : '(CH3)2C';
      return wrap(
        <svg viewBox="0 0 132 64" className={`${cls} w-[128px] h-[60px]`}>
          <text x="68" y="14" textAnchor="middle" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          <line x1="60" y1="14" x2="48" y2="23" stroke="currentColor" strokeWidth="1.5" />
          <line x1="76" y1="14" x2="88" y2="23" stroke="currentColor" strokeWidth="1.5" />
          <text x="4" y="34" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText(leftTop)}</text>
          <text x="86" y="34" fontSize="12" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH2')}</text>
          <line x1="48" y1="38" x2="52" y2="49" stroke="currentColor" strokeWidth="1.5" />
          <line x1="92" y1="38" x2="88" y2="49" stroke="currentColor" strokeWidth="1.5" />
          <text x="47" y="61" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
          <line x1="60" y1="57" x2="78" y2="57" stroke="#be123c" strokeWidth="1.5" />
          <text x="81" y="61" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
        </svg>
      );
    }

    case 'polypropene':
      return wrap(
        <svg viewBox="0 0 116 54" className={`${cls} w-[112px] h-[52px]`}>
          <text x="4" y="20" fontSize="13.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('–(CH–CH2)n–')}</text>
          <line x1="28" y1="24" x2="28" y2="35" stroke="currentColor" strokeWidth="1.5" />
          <text x="18" y="49" fontSize="12.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3')}</text>
        </svg>
      );

    case 'vinyl-bromide':
      return wrap(
        <svg viewBox="0 0 92 54" className={`${cls} w-[88px] h-[52px]`}>
          <text x="6" y="13" fontSize="12.5" fontFamily={f} fill="currentColor">H</text>
          <text x="6" y="49" fontSize="12.5" fontFamily={f} fill="currentColor">H</text>
          <line x1="17" y1="13" x2="29" y2="23" stroke="currentColor" strokeWidth="1.6" />
          <line x1="17" y1="41" x2="29" y2="31" stroke="currentColor" strokeWidth="1.6" />
          <text x="30" y="32" fontSize="14" fontFamily={f} fontWeight="600" fill="currentColor">C=C</text>
          <line x1="61" y1="23" x2="73" y2="13" stroke="currentColor" strokeWidth="1.6" />
          <line x1="61" y1="31" x2="73" y2="41" stroke="#059669" strokeWidth="1.6" />
          <text x="75" y="13" fontSize="12.5" fontFamily={f} fill="currentColor">H</text>
          <text x="74" y="49" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#059669">Br</text>
        </svg>
      );

    case '1,2-dibromo-alkyne-q':
      return wrap(
        <ChemText text="CH2({g:Br})–CH2({g:Br})  +  KOH" className="text-sm sm:text-[15px]" />
      );

    case '1,1,2,2-tetrabromopropane':
      return wrap(
        <svg viewBox="0 0 116 64" className={`${cls} w-[112px] h-[62px]`}>
          <text x="41" y="13" fontSize="12" fontFamily={f} fontWeight="600" fill="#059669">Br</text>
          <text x="72" y="13" fontSize="12" fontFamily={f} fontWeight="600" fill="#059669">Br</text>
          <line x1="48" y1="16" x2="48" y2="25" stroke="#059669" strokeWidth="1.4" />
          <line x1="78" y1="16" x2="78" y2="25" stroke="#059669" strokeWidth="1.4" />
          <text x="4" y="37" fontSize="13.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3–C–CH')}</text>
          <line x1="48" y1="40" x2="48" y2="49" stroke="#059669" strokeWidth="1.4" />
          <line x1="78" y1="40" x2="78" y2="49" stroke="#059669" strokeWidth="1.4" />
          <text x="41" y="61" fontSize="12" fontFamily={f} fontWeight="600" fill="#059669">Br</text>
          <text x="72" y="61" fontSize="12" fontFamily={f} fontWeight="600" fill="#059669">Br</text>
        </svg>
      );

    case '2,2-dibromopropane':
      return wrap(
        <svg viewBox="0 0 116 64" className={`${cls} w-[112px] h-[62px]`}>
          <text x="42" y="13" fontSize="12" fontFamily={f} fontWeight="600" fill="#059669">Br</text>
          <line x1="48" y1="16" x2="48" y2="25" stroke="#059669" strokeWidth="1.4" />
          <text x="4" y="37" fontSize="13.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3–C–CH3')}</text>
          <line x1="48" y1="40" x2="48" y2="49" stroke="#059669" strokeWidth="1.4" />
          <text x="42" y="61" fontSize="12" fontFamily={f} fontWeight="600" fill="#059669">Br</text>
        </svg>
      );

    case 'ethanal-2d':
      return wrap(
        <svg viewBox="0 0 92 48" className={`${cls} w-[88px] h-[46px]`}>
          <text x="4" y="18" fontSize="13.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3–C–H')}</text>
          <line x1="48" y1="22" x2="48" y2="33" stroke="#be123c" strokeWidth="1.4" />
          <line x1="52" y1="22" x2="52" y2="33" stroke="#be123c" strokeWidth="1.4" />
          <text x="45" y="46" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
        </svg>
      );

    case 'propanone-2d':
      return wrap(
        <svg viewBox="0 0 108 48" className={`${cls} w-[104px] h-[46px]`}>
          <text x="4" y="18" fontSize="13.5" fontFamily={f} fill="currentColor">{renderSvgFormulaText('CH3–C–CH3')}</text>
          <line x1="48" y1="22" x2="48" y2="33" stroke="#be123c" strokeWidth="1.4" />
          <line x1="52" y1="22" x2="52" y2="33" stroke="#be123c" strokeWidth="1.4" />
          <text x="45" y="46" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">O</text>
        </svg>
      );

    case 'ethyne-trimer':
      return wrap(
        <svg viewBox="0 0 104 82" className={`${cls} w-[100px] h-[78px]`}>
          <text x="42" y="14" fontSize="11.5" fontFamily={f} fill="currentColor">CH</text>
          <text x="6" y="34" fontSize="11.5" fontFamily={f} fill="currentColor">CH</text>
          <text x="76" y="34" fontSize="11.5" fontFamily={f} fill="currentColor">CH</text>
          <text x="6" y="64" fontSize="11.5" fontFamily={f} fill="currentColor">CH</text>
          <text x="76" y="64" fontSize="11.5" fontFamily={f} fill="currentColor">CH</text>
          <text x="42" y="79" fontSize="11.5" fontFamily={f} fill="currentColor">CH</text>
          {/* Three triple bonds */}
          <line x1="25" y1="25" x2="40" y2="15" stroke="currentColor" strokeWidth="2.8" />
          <line x1="84" y1="38" x2="84" y2="52" stroke="currentColor" strokeWidth="2.8" />
          <line x1="25" y1="65" x2="40" y2="75" stroke="currentColor" strokeWidth="2.8" />
          {/* Cyclic trimerisation dashed guides */}
          <circle cx="52" cy="45" r="22" fill="none" stroke="#059669" strokeWidth="1.3" strokeDasharray="4 4" />
          <text x="52" y="49" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#059669">3×</text>
        </svg>
      );

    case 'hexachlorobenzene':
      return (
        <BenzeneRingSvg
          subs={{ t: '{g:Cl}', tr: '{g:Cl}', br: '{g:Cl}', b: '{g:Cl}', bl: '{g:Cl}', tl: '{g:Cl}' }}
          suffix="+ 6HCl"
          label={label ?? 'Hexachlorobenzene (C₆Cl₆)'}
        />
      );

    case 'bhc':
      return (
        <BenzeneRingSvg
          mode="cyclohexane"
          subs={{ t: '{g:Cl}', tr: '{g:Cl}', br: '{g:Cl}', b: '{g:Cl}', bl: '{g:Cl}', tl: '{g:Cl}' }}
          label={label ?? 'Benzene hexachloride (BHC)'}
        />
      );

    case 'alcohol-dehyd-general':
      return wrap(
        <svg viewBox="0 0 86 48" className={`${cls} w-[82px] h-[46px]`}>
          <text x="4" y="18" fontSize="14" fontFamily={f} fill="currentColor">–C–C–</text>
          <line x1="20" y1="22" x2="20" y2="33" stroke="#be123c" strokeWidth="1.4" />
          <line x1="46" y1="22" x2="46" y2="33" stroke="#be123c" strokeWidth="1.4" />
          <text x="15" y="46" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">H</text>
          <text x="38" y="46" fontSize="12.5" fontFamily={f} fontWeight="600" fill="#be123c">OH</text>
        </svg>
      );

    case 'alkene-open':
      return wrap(
        <svg viewBox="0 0 112 38" className={`${cls} w-[108px] h-[36px]`}>
          <line x1="4" y1="8" x2="14" y2="19" stroke="currentColor" strokeWidth="1.5" />
          <line x1="4" y1="30" x2="14" y2="19" stroke="currentColor" strokeWidth="1.5" />
          <text x="15" y="24" fontSize="14" fontFamily={f} fontWeight="600" fill="currentColor">C=C</text>
          <line x1="46" y1="19" x2="56" y2="8" stroke="currentColor" strokeWidth="1.5" />
          <line x1="46" y1="19" x2="56" y2="30" stroke="currentColor" strokeWidth="1.5" />
          <text x="62" y="24" fontSize="13" fontFamily={f} fill="currentColor">{renderSvgFormulaText('+ H2O')}</text>
        </svg>
      );

    case 'ammonolysis-salt':
      return wrap(
        <ChemText text="R–{r:NH3^{+}}{g:X^{-}}  +  NaOH" className="text-sm sm:text-[15px]" />
      );
  }
};

/** Crisp Vector Reaction Arrow with Reagent Conditions Above & Below */
const ReactionArrow: React.FC<{
  top?: string;
  bottom?: string;
  type?: 'right' | 'eq' | 'down' | 'rev';
}> = ({ top, bottom, type = 'right' }) => {
  const minW = Math.max(58, Math.max(top?.length ?? 0, bottom?.length ?? 0) * 6.4 + 22);

  if (type === 'down') {
    return (
      <div className="inline-flex items-center gap-2 my-1">
        <svg viewBox="0 0 24 38" className="w-6 h-9 text-zinc-700 dark:text-zinc-300 shrink-0">
          <line x1="12" y1="2" x2="12" y2="32" stroke="currentColor" strokeWidth="1.7" />
          <path d="M 7 26 L 12 34 L 17 26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {(top || bottom) && (
          <div className="flex flex-col text-[11px] sm:text-xs leading-tight text-zinc-700 dark:text-zinc-300">
            {top && <ChemText text={top} />}
            {bottom && <ChemText text={bottom} />}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className="inline-flex flex-col items-center justify-center mx-1.5 sm:mx-2 shrink-0 select-none"
      style={{ minWidth: `${Math.min(minW, 185)}px` }}
    >
      {top && (
        <div className="text-[11px] sm:text-xs font-medium text-zinc-800 dark:text-zinc-200 leading-tight text-center px-1 pb-0.5">
          <ChemText text={top} />
        </div>
      )}
      {type === 'eq' ? (
        <svg viewBox="0 0 80 14" className="w-full h-3.5 text-zinc-800 dark:text-zinc-200" preserveAspectRatio="none">
          <line x1="4" y1="4.5" x2="74" y2="4.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M 67 1.5 L 75 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="6" y1="9.5" x2="76" y2="9.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M 13 12.5 L 5 9.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 80 12" className="w-full h-3 text-zinc-800 dark:text-zinc-200" preserveAspectRatio="none">
          <line x1="2" y1="6" x2="74" y2="6" stroke="currentColor" strokeWidth="1.6" />
          <path d="M 67 2 L 76 6 L 67 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {bottom && (
        <div className="text-[11px] sm:text-xs font-medium text-zinc-600 dark:text-zinc-400 leading-tight text-center px-1 pt-0.5">
          <ChemText text={bottom} />
        </div>
      )}
    </div>
  );
};

interface OrganicChemRendererProps {
  nodes: ChemNode[];
  revealedNums?: Record<number, boolean>;
  onBlankClick?: (num: number) => void;
  size?: 'question' | 'answer';
}

export const OrganicChemRenderer: React.FC<OrganicChemRendererProps> = React.memo(
  ({ nodes, revealedNums, onBlankClick, size = 'question' }) => {
    const textSize =
      size === 'question'
        ? 'text-[15px] sm:text-[17px] font-medium'
        : 'text-[15px] sm:text-[16px] font-medium';

    const renderNodeList = (list: ChemNode[], prefix: string): React.ReactNode => (
      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-1.5 gap-y-2.5 text-zinc-900 dark:text-zinc-100">
        {list.map((node, idx) => {
          const key = `${prefix}-${idx}`;
          if (typeof node === 'string') {
            return <ChemText key={key} text={node} className={textSize} />;
          }
          if (node.kind === 'labeled') {
            return (
              <div key={key} className="inline-flex flex-col items-center">
                <ChemText text={node.formula} className={textSize} />
                {node.label && (
                  <span className="text-[11px] font-medium text-zinc-600 dark:text-zinc-400 leading-tight mt-0.5 text-center">
                    {node.label}
                  </span>
                )}
                {node.sublabel && (
                  <span className="text-[10px] text-zinc-500 dark:text-zinc-400 leading-tight text-center">
                    {node.sublabel}
                  </span>
                )}
              </div>
            );
          }
          if (node.kind === 'ring') {
            return <BenzeneRingSvg key={key} {...node} />;
          }
          if (node.kind === 'struct') {
            return <SpecialStructSvg key={key} {...node} />;
          }
          if (node.kind === 'arrow') {
            return <ReactionArrow key={key} top={node.top} bottom={node.bottom} type={node.type} />;
          }
          if (node.kind === 'blank') {
            const isRev = Boolean(revealedNums?.[node.num]);
            const Tag = onBlankClick ? 'button' : 'span';
            return (
              <Tag
                key={key}
                type={onBlankClick ? 'button' : undefined}
                onClick={onBlankClick ? () => onBlankClick(node.num) : undefined}
                className={`inline-flex items-center justify-center min-w-[40px] h-8 px-2.5 rounded-lg font-mono text-xs sm:text-sm font-bold tabular-nums border transition-colors ${
                  onBlankClick ? 'cursor-pointer' : ''
                } ${
                  isRev
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-zinc-900 text-zinc-50 border-zinc-900 dark:bg-zinc-100 dark:text-zinc-950 dark:border-zinc-100 hover:bg-emerald-600 hover:border-emerald-600 dark:hover:bg-emerald-400 dark:hover:border-emerald-400'
                }`}
                title={onBlankClick ? `Tap to reveal or hide (${node.num})` : undefined}
              >
                ({node.num})
              </Tag>
            );
          }
          if (node.kind === 'branch') {
            return (
              <div
                key={key}
                className="inline-flex flex-col gap-2.5 pl-3 border-l-2 border-zinc-300 dark:border-zinc-700 my-1"
              >
                {node.branches.map((br, bIdx) => (
                  <div key={`${key}-b${bIdx}`} className="flex flex-wrap items-center gap-1.5">
                    <ReactionArrow top={br.top} bottom={br.bottom} />
                    {renderNodeList(br.target, `${key}-bt${bIdx}`)}
                  </div>
                ))}
              </div>
            );
          }
          if (node.kind === 'stack') {
            return (
              <div key={key} className="w-full flex flex-col gap-3.5">
                {node.rows.map((row, rIdx) => (
                  <div
                    key={`${key}-r${rIdx}`}
                    className={`flex flex-wrap items-center justify-center sm:justify-start gap-x-1.5 gap-y-2 ${
                      rIdx > 0 ? 'pt-3 border-t border-zinc-100 dark:border-zinc-800/80' : ''
                    }`}
                  >
                    {renderNodeList(row, `${key}-row${rIdx}`)}
                  </div>
                ))}
              </div>
            );
          }
          if (node.kind === 'vstep') {
            return (
              <div key={key} className="w-full flex flex-col items-center sm:items-start gap-1.5">
                {renderNodeList(node.top, `${key}-vt`)}
                <div className="pl-10 sm:pl-20">
                  <ReactionArrow top={node.arrowTop} bottom={node.arrowBottom} type="down" />
                </div>
                <div className="pl-4 sm:pl-12">{renderNodeList(node.bottom, `${key}-vb`)}</div>
              </div>
            );
          }
          return null;
        })}
      </div>
    );

    return <div className="w-full">{renderNodeList(nodes, 'root')}</div>;
  }
);
