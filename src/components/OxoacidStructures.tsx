import React from 'react';

export type OxoacidStructureKey =
  | 'hno2'
  | 'hno3'
  | 'h3po2'
  | 'h3po3'
  | 'h3po4'
  | 'h4p2o5'
  | 'h4p2o6'
  | 'h4p2o7'
  | 'hpo3_3'
  | 'h2so3'
  | 'h2so4'
  | 'h2s2o7'
  | 'h2s2o8'
  | 'halogens';

interface OxoacidDiagramProps {
  structureKey: OxoacidStructureKey;
  compact?: boolean;
}

const BOND = 'stroke-slate-700 dark:stroke-slate-300';
const ACCENT_BOND = 'stroke-rose-600 dark:stroke-rose-400';
const ATOM_TEXT = 'fill-slate-900 dark:fill-slate-100';
const O_TEXT = 'fill-rose-700 dark:fill-rose-400';
const P_TEXT = 'fill-teal-800 dark:fill-teal-300';
const S_TEXT = 'fill-amber-700 dark:fill-amber-300';
const N_TEXT = 'fill-indigo-700 dark:fill-indigo-300';
const SUB_TEXT = 'fill-slate-500 dark:fill-slate-400';

/**
 * Crisp inline SVG chemical structures matching Section 5.3 of the NCERT Inorganic Vault PDF.
 * Automatically adapts to light and dark themes.
 */
export const OxoacidDiagram: React.FC<OxoacidDiagramProps> = React.memo(({
  structureKey,
  compact = false,
}) => {
  const wrapClass = compact
    ? 'w-full max-w-[260px] h-auto mx-auto'
    : 'w-full max-w-[300px] h-auto mx-auto';

  switch (structureKey) {
    case 'hno2':
      return (
        <svg viewBox="0 0 220 90" className={wrapClass} role="img" aria-label="Structure of HNO2">
          <text x="38" y="54" textAnchor="middle" className={`${ATOM_TEXT} font-mono text-[16px] font-bold`}>H</text>
          <line x1="50" y1="48" x2="72" y2="48" className={BOND} strokeWidth="2" />
          <text x="86" y="54" textAnchor="middle" className={`${O_TEXT} font-mono text-[16px] font-bold`}>O</text>
          <line x1="100" y1="48" x2="122" y2="48" className={BOND} strokeWidth="2" />
          <text x="136" y="54" textAnchor="middle" className={`${N_TEXT} font-mono text-[16px] font-bold`}>N</text>
          <line x1="150" y1="45" x2="174" y2="45" className={BOND} strokeWidth="2" />
          <line x1="150" y1="51" x2="174" y2="51" className={BOND} strokeWidth="2" />
          <text x="188" y="54" textAnchor="middle" className={`${O_TEXT} font-mono text-[16px] font-bold`}>O</text>
          <text x="112" y="79" textAnchor="middle" className={`${SUB_TEXT} font-mono text-[10px]`}>H–O–N=O (bent)</text>
        </svg>
      );

    case 'hno3':
      return (
        <svg viewBox="0 0 240 120" className={wrapClass} role="img" aria-label="Structure of HNO3">
          <text x="48" y="66" textAnchor="middle" className={`${ATOM_TEXT} font-mono text-[15px] font-bold`}>H–O</text>
          <line x1="72" y1="60" x2="104" y2="60" className={BOND} strokeWidth="2" />
          <text x="118" y="66" textAnchor="middle" className={`${N_TEXT} font-mono text-[17px] font-bold`}>N</text>
          {/* Upper double bond O */}
          <line x1="129" y1="51" x2="152" y2="28" className={BOND} strokeWidth="2" />
          <line x1="133" y1="55" x2="156" y2="32" className={BOND} strokeWidth="2" />
          <text x="166" y="30" textAnchor="middle" className={`${O_TEXT} font-mono text-[16px] font-bold`}>O</text>
          {/* Lower coordinate/single bond O */}
          <line x1="131" y1="67" x2="155" y2="90" className={BOND} strokeWidth="2" />
          <text x="167" y="102" textAnchor="middle" className={`${O_TEXT} font-mono text-[16px] font-bold`}>O</text>
          <text x="195" y="64" textAnchor="middle" className={`${SUB_TEXT} font-mono text-[10px]`}>121 pm</text>
          <text x="86" y="49" textAnchor="middle" className={`${SUB_TEXT} font-mono text-[9.5px]`}>140.6 pm</text>
          <text x="118" y="114" textAnchor="middle" className={`${SUB_TEXT} font-mono text-[10px]`}>Planar · resonance</text>
        </svg>
      );

    case 'h3po2':
      return (
        <svg viewBox="0 0 210 140" className={wrapClass} role="img" aria-label="Structure of H3PO2">
          <text x="105" y="24" textAnchor="middle" className={`${O_TEXT} font-mono text-[16px] font-bold`}>O</text>
          <line x1="102" y1="30" x2="102" y2="54" className={BOND} strokeWidth="2" />
          <line x1="108" y1="30" x2="108" y2="54" className={BOND} strokeWidth="2" />
          <text x="105" y="74" textAnchor="middle" className={`${P_TEXT} font-mono text-[18px] font-bold`}>P</text>
          {/* Left H */}
          <line x1="92" y1="68" x2="60" y2="68" className={ACCENT_BOND} strokeWidth="2" />
          <text x="48" y="74" textAnchor="middle" className={`${ATOM_TEXT} font-mono text-[15px] font-bold`}>H</text>
          {/* Right OH */}
          <line x1="118" y1="68" x2="148" y2="68" className={BOND} strokeWidth="2" />
          <text x="167" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>OH</text>
          {/* Bottom H */}
          <line x1="105" y1="81" x2="105" y2="106" className={ACCENT_BOND} strokeWidth="2" />
          <text x="105" y="122" textAnchor="middle" className={`${ATOM_TEXT} font-mono text-[15px] font-bold`}>H</text>
          <text x="105" y="136" textAnchor="middle" className={`${SUB_TEXT} font-mono text-[10px]`}>2 P–H (red) · 1 P–OH</text>
        </svg>
      );

    case 'h3po3':
      return (
        <svg viewBox="0 0 210 140" className={wrapClass} role="img" aria-label="Structure of H3PO3">
          <text x="105" y="24" textAnchor="middle" className={`${O_TEXT} font-mono text-[16px] font-bold`}>O</text>
          <line x1="102" y1="30" x2="102" y2="54" className={BOND} strokeWidth="2" />
          <line x1="108" y1="30" x2="108" y2="54" className={BOND} strokeWidth="2" />
          <text x="105" y="74" textAnchor="middle" className={`${P_TEXT} font-mono text-[18px] font-bold`}>P</text>
          {/* Left OH */}
          <line x1="92" y1="68" x2="62" y2="68" className={BOND} strokeWidth="2" />
          <text x="43" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>HO</text>
          {/* Right OH */}
          <line x1="118" y1="68" x2="148" y2="68" className={BOND} strokeWidth="2" />
          <text x="167" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>OH</text>
          {/* Bottom H */}
          <line x1="105" y1="81" x2="105" y2="106" className={ACCENT_BOND} strokeWidth="2" />
          <text x="105" y="122" textAnchor="middle" className={`${ATOM_TEXT} font-mono text-[15px] font-bold`}>H</text>
          <text x="105" y="136" textAnchor="middle" className={`${SUB_TEXT} font-mono text-[10px]`}>1 P–H (red) · 2 P–OH</text>
        </svg>
      );

    case 'h3po4':
      return (
        <svg viewBox="0 0 210 140" className={wrapClass} role="img" aria-label="Structure of H3PO4">
          <text x="105" y="24" textAnchor="middle" className={`${O_TEXT} font-mono text-[16px] font-bold`}>O</text>
          <line x1="102" y1="30" x2="102" y2="54" className={BOND} strokeWidth="2" />
          <line x1="108" y1="30" x2="108" y2="54" className={BOND} strokeWidth="2" />
          <text x="105" y="74" textAnchor="middle" className={`${P_TEXT} font-mono text-[18px] font-bold`}>P</text>
          <line x1="92" y1="68" x2="62" y2="68" className={BOND} strokeWidth="2" />
          <text x="43" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>HO</text>
          <line x1="118" y1="68" x2="148" y2="68" className={BOND} strokeWidth="2" />
          <text x="167" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>OH</text>
          <line x1="105" y1="81" x2="105" y2="106" className={BOND} strokeWidth="2" />
          <text x="105" y="122" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>OH</text>
          <text x="105" y="136" textAnchor="middle" className={`${SUB_TEXT} font-mono text-[10px]`}>0 P–H · 3 P–OH (tribasic)</text>
        </svg>
      );

    case 'h4p2o5':
      return (
        <svg viewBox="0 0 280 140" className={wrapClass} role="img" aria-label="Structure of H4P2O5">
          {/* Left P */}
          <text x="92" y="24" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>O</text>
          <line x1="89" y1="30" x2="89" y2="54" className={BOND} strokeWidth="2" />
          <line x1="95" y1="30" x2="95" y2="54" className={BOND} strokeWidth="2" />
          <text x="92" y="74" textAnchor="middle" className={`${P_TEXT} font-mono text-[17px] font-bold`}>P</text>
          <line x1="79" y1="68" x2="54" y2="68" className={BOND} strokeWidth="2" />
          <text x="36" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[14px] font-bold`}>HO</text>
          <line x1="92" y1="81" x2="92" y2="106" className={ACCENT_BOND} strokeWidth="2" />
          <text x="92" y="121" textAnchor="middle" className={`${ATOM_TEXT} font-mono text-[14px] font-bold`}>H</text>

          {/* O bridge */}
          <line x1="104" y1="68" x2="128" y2="68" className={ACCENT_BOND} strokeWidth="2.2" />
          <text x="140" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[16px] font-bold`}>O</text>
          <line x1="152" y1="68" x2="176" y2="68" className={ACCENT_BOND} strokeWidth="2.2" />

          {/* Right P */}
          <text x="188" y="24" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>O</text>
          <line x1="185" y1="30" x2="185" y2="54" className={BOND} strokeWidth="2" />
          <line x1="191" y1="30" x2="191" y2="54" className={BOND} strokeWidth="2" />
          <text x="188" y="74" textAnchor="middle" className={`${P_TEXT} font-mono text-[17px] font-bold`}>P</text>
          <line x1="201" y1="68" x2="226" y2="68" className={BOND} strokeWidth="2" />
          <text x="245" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[14px] font-bold`}>OH</text>
          <line x1="188" y1="81" x2="188" y2="106" className={ACCENT_BOND} strokeWidth="2" />
          <text x="188" y="121" textAnchor="middle" className={`${ATOM_TEXT} font-mono text-[14px] font-bold`}>H</text>

          <text x="140" y="136" textAnchor="middle" className={`${SUB_TEXT} font-mono text-[10px]`}>P–O–P bridge · 2 P–H</text>
        </svg>
      );

    case 'h4p2o6':
      return (
        <svg viewBox="0 0 260 140" className={wrapClass} role="img" aria-label="Structure of H4P2O6">
          {/* Left P */}
          <text x="98" y="24" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>O</text>
          <line x1="95" y1="30" x2="95" y2="54" className={BOND} strokeWidth="2" />
          <line x1="101" y1="30" x2="101" y2="54" className={BOND} strokeWidth="2" />
          <text x="98" y="74" textAnchor="middle" className={`${P_TEXT} font-mono text-[17px] font-bold`}>P</text>
          <line x1="85" y1="68" x2="60" y2="68" className={BOND} strokeWidth="2" />
          <text x="41" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[14px] font-bold`}>HO</text>
          <line x1="98" y1="81" x2="98" y2="106" className={BOND} strokeWidth="2" />
          <text x="98" y="121" textAnchor="middle" className={`${O_TEXT} font-mono text-[14px] font-bold`}>OH</text>

          {/* Direct P-P bond */}
          <line x1="112" y1="68" x2="148" y2="68" className={ACCENT_BOND} strokeWidth="2.6" />
          <text x="130" y="60" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-mono text-[9.5px] font-bold">P–P</text>

          {/* Right P */}
          <text x="162" y="24" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>O</text>
          <line x1="159" y1="30" x2="159" y2="54" className={BOND} strokeWidth="2" />
          <line x1="165" y1="30" x2="165" y2="54" className={BOND} strokeWidth="2" />
          <text x="162" y="74" textAnchor="middle" className={`${P_TEXT} font-mono text-[17px] font-bold`}>P</text>
          <line x1="175" y1="68" x2="200" y2="68" className={BOND} strokeWidth="2" />
          <text x="219" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[14px] font-bold`}>OH</text>
          <line x1="162" y1="81" x2="162" y2="106" className={BOND} strokeWidth="2" />
          <text x="162" y="121" textAnchor="middle" className={`${O_TEXT} font-mono text-[14px] font-bold`}>OH</text>

          <text x="130" y="136" textAnchor="middle" className={`${SUB_TEXT} font-mono text-[10px]`}>Direct P–P bond · 4 P–OH</text>
        </svg>
      );

    case 'h4p2o7':
      return (
        <svg viewBox="0 0 280 140" className={wrapClass} role="img" aria-label="Structure of H4P2O7">
          {/* Left P */}
          <text x="92" y="24" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>O</text>
          <line x1="89" y1="30" x2="89" y2="54" className={BOND} strokeWidth="2" />
          <line x1="95" y1="30" x2="95" y2="54" className={BOND} strokeWidth="2" />
          <text x="92" y="74" textAnchor="middle" className={`${P_TEXT} font-mono text-[17px] font-bold`}>P</text>
          <line x1="79" y1="68" x2="54" y2="68" className={BOND} strokeWidth="2" />
          <text x="36" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[14px] font-bold`}>HO</text>
          <line x1="92" y1="81" x2="92" y2="106" className={BOND} strokeWidth="2" />
          <text x="92" y="121" textAnchor="middle" className={`${O_TEXT} font-mono text-[14px] font-bold`}>OH</text>

          {/* O bridge */}
          <line x1="104" y1="68" x2="128" y2="68" className={ACCENT_BOND} strokeWidth="2.2" />
          <text x="140" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[16px] font-bold`}>O</text>
          <line x1="152" y1="68" x2="176" y2="68" className={ACCENT_BOND} strokeWidth="2.2" />

          {/* Right P */}
          <text x="188" y="24" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>O</text>
          <line x1="185" y1="30" x2="185" y2="54" className={BOND} strokeWidth="2" />
          <line x1="191" y1="30" x2="191" y2="54" className={BOND} strokeWidth="2" />
          <text x="188" y="74" textAnchor="middle" className={`${P_TEXT} font-mono text-[17px] font-bold`}>P</text>
          <line x1="201" y1="68" x2="226" y2="68" className={BOND} strokeWidth="2" />
          <text x="245" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[14px] font-bold`}>OH</text>
          <line x1="188" y1="81" x2="188" y2="106" className={BOND} strokeWidth="2" />
          <text x="188" y="121" textAnchor="middle" className={`${O_TEXT} font-mono text-[14px] font-bold`}>OH</text>

          <text x="140" y="136" textAnchor="middle" className={`${SUB_TEXT} font-mono text-[10px]`}>P–O–P bridge · 4 P–OH</text>
        </svg>
      );

    case 'hpo3_3':
      return (
        <svg viewBox="0 0 260 155" className={wrapClass} role="img" aria-label="Structure of Cyclotrimetaphosphoric acid">
          {/* 6-membered alternating P-O hexagon */}
          {/* Top P: (130, 34), Mid-Left O: (92, 66), Mid-Right O: (168, 66) */}
          {/* Bot-Left P: (92, 108), Bot-Right P: (168, 108), Bot O: (130, 128) */}
          <line x1="120" y1="42" x2="99" y2="58" className={BOND} strokeWidth="2" />
          <line x1="140" y1="42" x2="161" y2="58" className={BOND} strokeWidth="2" />
          <line x1="92" y1="76" x2="92" y2="96" className={BOND} strokeWidth="2" />
          <line x1="168" y1="76" x2="168" y2="96" className={BOND} strokeWidth="2" />
          <line x1="103" y1="112" x2="120" y2="122" className={BOND} strokeWidth="2" />
          <line x1="157" y1="112" x2="140" y2="122" className={BOND} strokeWidth="2" />

          {/* Ring atoms */}
          <text x="130" y="40" textAnchor="middle" className={`${P_TEXT} font-mono text-[14px] font-bold`}>P</text>
          <text x="92" y="72" textAnchor="middle" className={`${O_TEXT} font-mono text-[14px] font-bold`}>O</text>
          <text x="168" y="72" textAnchor="middle" className={`${O_TEXT} font-mono text-[14px] font-bold`}>O</text>
          <text x="92" y="112" textAnchor="middle" className={`${P_TEXT} font-mono text-[14px] font-bold`}>P</text>
          <text x="168" y="112" textAnchor="middle" className={`${P_TEXT} font-mono text-[14px] font-bold`}>P</text>
          <text x="130" y="131" textAnchor="middle" className={`${O_TEXT} font-mono text-[14px] font-bold`}>O</text>

          {/* Substituents */}
          <text x="130" y="16" textAnchor="middle" className={`${SUB_TEXT} font-mono text-[10px] font-semibold`}>(=O)(OH)</text>
          <text x="48" y="112" textAnchor="middle" className={`${SUB_TEXT} font-mono text-[10px] font-semibold`}>(HO)O=</text>
          <text x="212" y="112" textAnchor="middle" className={`${SUB_TEXT} font-mono text-[10px] font-semibold`}>=O(OH)</text>
          <text x="130" y="149" textAnchor="middle" className={`${SUB_TEXT} font-mono text-[10px]`}>3 P–O–P · 3 P=O · 3 P–OH</text>
        </svg>
      );

    case 'h2so3':
      return (
        <svg viewBox="0 0 210 135" className={wrapClass} role="img" aria-label="Structure of H2SO3">
          <text x="105" y="24" textAnchor="middle" className={`${O_TEXT} font-mono text-[16px] font-bold`}>O</text>
          <line x1="102" y1="30" x2="102" y2="54" className={BOND} strokeWidth="2" />
          <line x1="108" y1="30" x2="108" y2="54" className={BOND} strokeWidth="2" />
          <text x="105" y="74" textAnchor="middle" className={`${S_TEXT} font-mono text-[18px] font-bold`}>S</text>
          <line x1="92" y1="68" x2="62" y2="68" className={BOND} strokeWidth="2" />
          <text x="43" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>HO</text>
          <line x1="118" y1="68" x2="148" y2="68" className={BOND} strokeWidth="2" />
          <text x="167" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>OH</text>
          {/* Lone pair */}
          <circle cx="100" cy="92" r="2.6" className="fill-slate-600 dark:fill-slate-300" />
          <circle cx="110" cy="92" r="2.6" className="fill-slate-600 dark:fill-slate-300" />
          <text x="105" y="114" textAnchor="middle" className={`${SUB_TEXT} font-mono text-[10px]`}>1 S=O · 2 S–OH · 1 lone pair</text>
        </svg>
      );

    case 'h2so4':
      return (
        <svg viewBox="0 0 210 140" className={wrapClass} role="img" aria-label="Structure of H2SO4">
          <text x="105" y="24" textAnchor="middle" className={`${O_TEXT} font-mono text-[16px] font-bold`}>O</text>
          <line x1="102" y1="30" x2="102" y2="54" className={BOND} strokeWidth="2" />
          <line x1="108" y1="30" x2="108" y2="54" className={BOND} strokeWidth="2" />
          <text x="105" y="74" textAnchor="middle" className={`${S_TEXT} font-mono text-[18px] font-bold`}>S</text>
          <line x1="92" y1="68" x2="62" y2="68" className={BOND} strokeWidth="2" />
          <text x="43" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>HO</text>
          <line x1="118" y1="68" x2="148" y2="68" className={BOND} strokeWidth="2" />
          <text x="167" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>OH</text>
          <line x1="102" y1="81" x2="102" y2="106" className={BOND} strokeWidth="2" />
          <line x1="108" y1="81" x2="108" y2="106" className={BOND} strokeWidth="2" />
          <text x="105" y="122" textAnchor="middle" className={`${O_TEXT} font-mono text-[16px] font-bold`}>O</text>
          <text x="105" y="136" textAnchor="middle" className={`${SUB_TEXT} font-mono text-[10px]`}>2 S=O · 2 S–OH (tetrahedral)</text>
        </svg>
      );

    case 'h2s2o7':
      return (
        <svg viewBox="0 0 280 140" className={wrapClass} role="img" aria-label="Structure of H2S2O7 Oleum">
          {/* Left S */}
          <text x="92" y="24" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>O</text>
          <line x1="89" y1="30" x2="89" y2="54" className={BOND} strokeWidth="2" />
          <line x1="95" y1="30" x2="95" y2="54" className={BOND} strokeWidth="2" />
          <text x="92" y="74" textAnchor="middle" className={`${S_TEXT} font-mono text-[17px] font-bold`}>S</text>
          <line x1="79" y1="68" x2="54" y2="68" className={BOND} strokeWidth="2" />
          <text x="36" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[14px] font-bold`}>HO</text>
          <line x1="89" y1="81" x2="89" y2="105" className={BOND} strokeWidth="2" />
          <line x1="95" y1="81" x2="95" y2="105" className={BOND} strokeWidth="2" />
          <text x="92" y="121" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>O</text>

          {/* O bridge */}
          <line x1="104" y1="68" x2="128" y2="68" className={ACCENT_BOND} strokeWidth="2.2" />
          <text x="140" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[16px] font-bold`}>O</text>
          <line x1="152" y1="68" x2="176" y2="68" className={ACCENT_BOND} strokeWidth="2.2" />

          {/* Right S */}
          <text x="188" y="24" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>O</text>
          <line x1="185" y1="30" x2="185" y2="54" className={BOND} strokeWidth="2" />
          <line x1="191" y1="30" x2="191" y2="54" className={BOND} strokeWidth="2" />
          <text x="188" y="74" textAnchor="middle" className={`${S_TEXT} font-mono text-[17px] font-bold`}>S</text>
          <line x1="201" y1="68" x2="226" y2="68" className={BOND} strokeWidth="2" />
          <text x="245" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[14px] font-bold`}>OH</text>
          <line x1="185" y1="81" x2="185" y2="105" className={BOND} strokeWidth="2" />
          <line x1="191" y1="81" x2="191" y2="105" className={BOND} strokeWidth="2" />
          <text x="188" y="121" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>O</text>

          <text x="140" y="136" textAnchor="middle" className={`${SUB_TEXT} font-mono text-[10px]`}>S–O–S linkage (Oleum)</text>
        </svg>
      );

    case 'h2s2o8':
      return (
        <svg viewBox="0 0 310 140" className={wrapClass} role="img" aria-label="Structure of H2S2O8 Marshall acid">
          {/* Left S */}
          <text x="86" y="24" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>O</text>
          <line x1="83" y1="30" x2="83" y2="54" className={BOND} strokeWidth="2" />
          <line x1="89" y1="30" x2="89" y2="54" className={BOND} strokeWidth="2" />
          <text x="86" y="74" textAnchor="middle" className={`${S_TEXT} font-mono text-[17px] font-bold`}>S</text>
          <line x1="73" y1="68" x2="48" y2="68" className={BOND} strokeWidth="2" />
          <text x="31" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[14px] font-bold`}>HO</text>
          <line x1="83" y1="81" x2="83" y2="105" className={BOND} strokeWidth="2" />
          <line x1="89" y1="81" x2="89" y2="105" className={BOND} strokeWidth="2" />
          <text x="86" y="121" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>O</text>

          {/* Peroxy O-O bridge */}
          <line x1="99" y1="68" x2="122" y2="68" className={ACCENT_BOND} strokeWidth="2.2" />
          <text x="134" y="74" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-mono text-[16px] font-bold">O</text>
          <line x1="145" y1="68" x2="165" y2="68" className={ACCENT_BOND} strokeWidth="2.6" />
          <text x="176" y="74" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-mono text-[16px] font-bold">O</text>
          <line x1="188" y1="68" x2="211" y2="68" className={ACCENT_BOND} strokeWidth="2.2" />
          <text x="155" y="57" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-mono text-[9.5px] font-bold">peroxy</text>

          {/* Right S */}
          <text x="224" y="24" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>O</text>
          <line x1="221" y1="30" x2="221" y2="54" className={BOND} strokeWidth="2" />
          <line x1="227" y1="30" x2="227" y2="54" className={BOND} strokeWidth="2" />
          <text x="224" y="74" textAnchor="middle" className={`${S_TEXT} font-mono text-[17px] font-bold`}>S</text>
          <line x1="237" y1="68" x2="262" y2="68" className={BOND} strokeWidth="2" />
          <text x="280" y="74" textAnchor="middle" className={`${O_TEXT} font-mono text-[14px] font-bold`}>OH</text>
          <line x1="221" y1="81" x2="221" y2="105" className={BOND} strokeWidth="2" />
          <line x1="227" y1="81" x2="227" y2="105" className={BOND} strokeWidth="2" />
          <text x="224" y="121" textAnchor="middle" className={`${O_TEXT} font-mono text-[15px] font-bold`}>O</text>

          <text x="155" y="136" textAnchor="middle" className={`${SUB_TEXT} font-mono text-[10px]`}>–O–O– peroxy bond · S is +6</text>
        </svg>
      );

    case 'halogens':
      return (
        <div className="space-y-1.5 font-mono text-xs text-slate-800 dark:text-slate-200 px-1 py-2">
          <div className="flex items-center justify-between gap-3 py-1 border-b border-slate-200/80 dark:border-slate-700/70">
            <span className="font-bold text-slate-900 dark:text-slate-100">HOCl</span>
            <span>H–O–Cl</span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">Bent · sp³</span>
          </div>
          <div className="flex items-center justify-between gap-3 py-1 border-b border-slate-200/80 dark:border-slate-700/70">
            <span className="font-bold text-slate-900 dark:text-slate-100">HOClO</span>
            <span>H–O–Cl=O</span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">Bent · sp³</span>
          </div>
          <div className="flex items-center justify-between gap-3 py-1 border-b border-slate-200/80 dark:border-slate-700/70">
            <span className="font-bold text-slate-900 dark:text-slate-100">HOClO₂</span>
            <span>H–O–Cl(=O)₂</span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">Pyramidal</span>
          </div>
          <div className="flex items-center justify-between gap-3 py-1 border-b border-slate-200/80 dark:border-slate-700/70">
            <span className="font-bold text-slate-900 dark:text-slate-100">HOClO₃</span>
            <span>H–O–Cl(=O)₃</span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">Tetrahedral</span>
          </div>
          <div className="flex items-center justify-between gap-3 pt-1 text-rose-700 dark:text-rose-400 font-semibold">
            <span>HOF</span>
            <span>H–O–F</span>
            <span className="text-[11px]">Only oxoacid of F</span>
          </div>
        </div>
      );
  }
});

OxoacidDiagram.displayName = 'OxoacidDiagram';
