import React, { useMemo } from 'react';
import type { FlashcardItem } from '../data/flashcards';

interface GraphSpec {
  id: string;
  xLabel: string;
  yLabel: string;
  title: string;
  slopeNote?: string;
  areaNote?: string;
  svg: (showAnnotations: boolean) => React.ReactNode;
}

const STROKE_PRIMARY = '#4F46E5'; // Indigo
const STROKE_SECONDARY = '#059669'; // Emerald
const STROKE_ACCENT = '#E11D48'; // Rose
const STROKE_MUTED = '#94A3B8'; // Slate

const Axes: React.FC<{ xLabel: string; yLabel: string; centerOrigin?: boolean }> = ({
  xLabel,
  yLabel,
  centerOrigin = false,
}) => {
  const ox = centerOrigin ? 130 : 38;
  const oy = centerOrigin ? 78 : 118;
  return (
    <g>
      {/* Grid */}
      <line x1="38" y1="38" x2="226" y2="38" stroke="currentColor" strokeOpacity="0.07" strokeDasharray="3 3" />
      <line x1="38" y1="78" x2="226" y2="78" stroke="currentColor" strokeOpacity="0.07" strokeDasharray="3 3" />
      <line x1="85" y1="18" x2="85" y2="118" stroke="currentColor" strokeOpacity="0.07" strokeDasharray="3 3" />
      <line x1="130" y1="18" x2="130" y2="118" stroke="currentColor" strokeOpacity="0.07" strokeDasharray="3 3" />
      <line x1="178" y1="18" x2="178" y2="118" stroke="currentColor" strokeOpacity="0.07" strokeDasharray="3 3" />

      {/* Y-Axis */}
      <line x1={ox} y1="126" x2={ox} y2="14" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.65" />
      <polygon points={`${ox - 3.5},18 ${ox},11 ${ox + 3.5},18`} fill="currentColor" fillOpacity="0.7" />
      {/* X-Axis */}
      <line x1={centerOrigin ? 24 : 32} y1={oy} x2="232" y2={oy} stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.65" />
      <polygon points={`228,${oy - 3.5} 236,${oy} 228,${oy + 3.5}`} fill="currentColor" fillOpacity="0.7" />

      {/* Origin */}
      <text x={ox - 10} y={oy + 12} fontSize="9" fill="currentColor" fillOpacity="0.65" fontWeight="600">
        O
      </text>
      {/* Labels */}
      <text x={ox + 8} y="16" fontSize="10" fill="currentColor" fillOpacity="0.88" fontWeight="700">
        {yLabel}
      </text>
      <text x="234" y={oy + 14} textAnchor="end" fontSize="10" fill="currentColor" fillOpacity="0.88" fontWeight="700">
        {xLabel}
      </text>
    </g>
  );
};

function matchGraphSpec(card: FlashcardItem): GraphSpec | null {
  const hay = `${card.frontPrompt} ${card.formulaOrEquation || ''} ${card.chapterTitle}`.toLowerCase();
  const isGraphCard =
    card.category === 'Graph' ||
    /\b(graph|plot|p-v diagram|p–v diagram|i-v curve|stress-strain|stress–strain|raoult)\b/i.test(card.frontPrompt);
  if (!isGraphCard) return null;

  // 1. Raoult's Law — Positive Deviation
  if (/positive deviation/.test(hay)) {
    return {
      id: 'raoult-pos',
      xLabel: 'x_A → 1',
      yLabel: 'Vapour P',
      title: 'Positive Deviation (Raoult’s Law)',
      slopeNote: 'p_total > ideal dashed line',
      svg: (ann) => (
        <>
          <Axes xLabel="Mole fraction (x_A)" yLabel="P" />
          {/* Ideal dashed lines */}
          <line x1="38" y1="88" x2="220" y2="34" stroke={STROKE_MUTED} strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1="38" y1="98" x2="220" y2="50" stroke={STROKE_MUTED} strokeWidth="1.1" strokeDasharray="4 3" />
          <line x1="38" y1="50" x2="220" y2="98" stroke={STROKE_MUTED} strokeWidth="1.1" strokeDasharray="4 3" />
          {/* Bowed UP curves */}
          <path d="M 38 88 Q 130 28 220 34" fill="none" stroke={STROKE_ACCENT} strokeWidth="2.4" />
          <path d="M 38 98 Q 130 52 220 50" fill="none" stroke={STROKE_PRIMARY} strokeWidth="1.6" />
          <path d="M 38 50 Q 130 52 220 98" fill="none" stroke={STROKE_SECONDARY} strokeWidth="1.6" />
          {ann && (
            <text x="128" y="34" textAnchor="middle" fontSize="9.5" fill={STROKE_ACCENT} fontWeight="700">
              Higher P (A–B weaker)
            </text>
          )}
        </>
      ),
    };
  }

  // 2. Raoult's Law — Negative Deviation
  if (/negative deviation/.test(hay)) {
    return {
      id: 'raoult-neg',
      xLabel: 'x_A → 1',
      yLabel: 'Vapour P',
      title: 'Negative Deviation (Raoult’s Law)',
      slopeNote: 'p_total < ideal dashed line',
      svg: (ann) => (
        <>
          <Axes xLabel="Mole fraction (x_A)" yLabel="P" />
          <line x1="38" y1="70" x2="220" y2="28" stroke={STROKE_MUTED} strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1="38" y1="118" x2="220" y2="28" stroke={STROKE_MUTED} strokeWidth="1.1" strokeDasharray="4 3" />
          <line x1="38" y1="70" x2="220" y2="118" stroke={STROKE_MUTED} strokeWidth="1.1" strokeDasharray="4 3" />
          <path d="M 38 70 Q 130 82 220 28" fill="none" stroke={STROKE_ACCENT} strokeWidth="2.4" />
          <path d="M 38 118 Q 130 92 220 28" fill="none" stroke={STROKE_PRIMARY} strokeWidth="1.6" />
          <path d="M 38 70 Q 130 112 220 118" fill="none" stroke={STROKE_SECONDARY} strokeWidth="1.6" />
          {ann && (
            <text x="132" y="64" textAnchor="middle" fontSize="9.5" fill={STROKE_ACCENT} fontWeight="700">
              Lower P (A–B stronger)
            </text>
          )}
        </>
      ),
    };
  }

  // 3. Ideal binary solution (Raoult's law)
  if (/ideal.*solution|raoult/.test(hay) && !/non-volatile|nonvolatile/.test(hay)) {
    return {
      id: 'raoult-ideal',
      xLabel: 'x_A',
      yLabel: 'Vapour P',
      title: 'Ideal Solution (Raoult’s Law)',
      slopeNote: 'p_total = x_A p_A° + x_B p_B°',
      svg: (ann) => (
        <>
          <Axes xLabel="x_A (0 → 1)" yLabel="P" />
          <line x1="220" y1="118" x2="220" y2="28" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="2 3" />
          <line x1="38" y1="68" x2="220" y2="32" stroke={STROKE_ACCENT} strokeWidth="2.4" />
          <line x1="38" y1="118" x2="220" y2="32" stroke={STROKE_PRIMARY} strokeWidth="1.8" />
          <line x1="38" y1="68" x2="220" y2="118" stroke={STROKE_SECONDARY} strokeWidth="1.8" />
          {ann && (
            <>
              <text x="128" y="42" textAnchor="middle" fontSize="9" fill={STROKE_ACCENT} fontWeight="700">p_total</text>
              <text x="172" y="66" fontSize="8.5" fill={STROKE_PRIMARY} fontWeight="700">p_A</text>
              <text x="80" y="96" fontSize="8.5" fill={STROKE_SECONDARY} fontWeight="700">p_B</text>
            </>
          )}
        </>
      ),
    };
  }

  // 4. Non-volatile solute lowering of vapour pressure
  if (/non-?volatile solute/.test(hay)) {
    return {
      id: 'nonvolatile-vp',
      xLabel: 'x_solute',
      yLabel: 'p',
      title: 'Vapour Pressure vs Mole Fraction',
      slopeNote: 'Slope = −p°; y-intercept = p°',
      svg: (ann) => (
        <>
          <Axes xLabel="x_solute" yLabel="p" />
          <line x1="38" y1="34" x2="210" y2="118" stroke={STROKE_PRIMARY} strokeWidth="2.4" />
          {ann && (
            <>
              <circle cx="38" cy="34" r="3.5" fill={STROKE_ACCENT} />
              <text x="46" y="34" fontSize="9" fill={STROKE_ACCENT} fontWeight="700">p°</text>
              <text x="135" y="68" fontSize="9" fill={STROKE_PRIMARY} fontWeight="700">Slope = −p°</text>
            </>
          )}
        </>
      ),
    };
  }

  // 5. Trig graphs
  if (/sin\s*x/.test(hay)) {
    return {
      id: 'sinx',
      xLabel: 'x',
      yLabel: 'y',
      title: 'y = sin x',
      slopeNote: 'Slope at 0 = +1',
      areaNote: 'Area (0→π) = 2',
      svg: (ann) => (
        <>
          <Axes xLabel="x" yLabel="y = sin x" centerOrigin />
          {ann && (
            <path d="M 130 78 Q 152 20 176 78 Z" fill={STROKE_SECONDARY} fillOpacity="0.2" />
          )}
          <path
            d="M 38 78 Q 61 136 84 78 Q 107 20 130 78 Q 153 20 176 78 Q 199 136 222 78"
            fill="none"
            stroke={STROKE_PRIMARY}
            strokeWidth="2.3"
          />
          {ann && (
            <>
              <text x="153" y="66" textAnchor="middle" fontSize="8.5" fill={STROKE_SECONDARY} fontWeight="700">A = 2</text>
              <text x="176" y="92" textAnchor="middle" fontSize="8.5" fill="currentColor" fillOpacity="0.7">π</text>
            </>
          )}
        </>
      ),
    };
  }

  if (/cos\s*x/.test(hay)) {
    return {
      id: 'cosx',
      xLabel: 'x',
      yLabel: 'y',
      title: 'y = cos x',
      slopeNote: 'dy/dx = −sin x',
      svg: () => (
        <>
          <Axes xLabel="x" yLabel="y = cos x" centerOrigin />
          <path
            d="M 38 118 Q 61 78 84 38 Q 107 28 130 28 Q 153 28 176 78 Q 199 118 222 118"
            fill="none"
            stroke={STROKE_PRIMARY}
            strokeWidth="2.3"
          />
        </>
      ),
    };
  }

  if (/tan\s*x/.test(hay)) {
    return {
      id: 'tanx',
      xLabel: 'x',
      yLabel: 'y',
      title: 'y = tan x',
      slopeNote: 'dy/dx = sec²x',
      svg: () => (
        <>
          <Axes xLabel="x" yLabel="y = tan x" centerOrigin />
          <line x1="92" y1="16" x2="92" y2="124" stroke={STROKE_ACCENT} strokeWidth="1" strokeDasharray="3 3" />
          <line x1="168" y1="16" x2="168" y2="124" stroke={STROKE_ACCENT} strokeWidth="1" strokeDasharray="3 3" />
          <path d="M 98 122 C 115 92 145 64 162 20" fill="none" stroke={STROKE_PRIMARY} strokeWidth="2.3" />
        </>
      ),
    };
  }

  // 6. e^x and ln x
  if (/e\^x|e\[\[sup:x\]\]|exponential growth/.test(hay)) {
    return {
      id: 'exp',
      xLabel: 'x',
      yLabel: 'y',
      title: 'y = eˣ',
      slopeNote: 'dy/dx = eˣ (always > 0)',
      svg: (ann) => (
        <>
          <Axes xLabel="x" yLabel="y" centerOrigin />
          <path d="M 36 74 C 95 72 130 62 152 44 C 174 28 188 18 196 14" fill="none" stroke={STROKE_PRIMARY} strokeWidth="2.4" />
          {ann && (
            <>
              <circle cx="130" cy="60" r="3" fill={STROKE_ACCENT} />
              <text x="136" y="64" fontSize="8.5" fill={STROKE_ACCENT} fontWeight="700">(0,1)</text>
            </>
          )}
        </>
      ),
    };
  }

  if (/ln\s*x|log\s*x/.test(hay) && !/arrhenius/.test(hay)) {
    return {
      id: 'lnx',
      xLabel: 'x',
      yLabel: 'y',
      title: 'y = ln x',
      slopeNote: 'dy/dx = 1/x',
      svg: (ann) => (
        <>
          <Axes xLabel="x" yLabel="ln x" />
          <path d="M 48 124 C 60 88 86 68 130 52 C 170 40 202 34 222 30" fill="none" stroke={STROKE_PRIMARY} strokeWidth="2.4" />
          {ann && (
            <>
              <circle cx="72" cy="78" r="3" fill={STROKE_ACCENT} />
              <text x="78" y="90" fontSize="8.5" fill={STROKE_ACCENT} fontWeight="700">(1,0)</text>
            </>
          )}
        </>
      ),
    };
  }

  // 7. v-t graph (slope = a, area = displacement)
  if (/v[-–]t|velocity[-–]time/.test(hay)) {
    return {
      id: 'vt',
      xLabel: 't',
      yLabel: 'v',
      title: 'Velocity–Time (v–t) Graph',
      slopeNote: 'Slope = a',
      areaNote: 'Area = Δx (displacement)',
      svg: (ann) => (
        <>
          <Axes xLabel="t" yLabel="v" />
          {ann && (
            <polygon points="38,118 38,94 198,32 198,118" fill={STROKE_SECONDARY} fillOpacity="0.16" />
          )}
          <line x1="38" y1="94" x2="198" y2="32" stroke={STROKE_PRIMARY} strokeWidth="2.5" />
          {ann && (
            <>
              <text x="44" y="90" fontSize="9" fill={STROKE_ACCENT} fontWeight="700">u</text>
              <text x="115" y="54" fontSize="9" fill={STROKE_PRIMARY} fontWeight="700">Slope = a</text>
              <text x="132" y="96" fontSize="9" fill={STROKE_SECONDARY} fontWeight="700">Area = s</text>
            </>
          )}
        </>
      ),
    };
  }

  // 8. a-t graph
  if (/a[-–]t|acceleration[-–]time/.test(hay)) {
    return {
      id: 'at',
      xLabel: 't',
      yLabel: 'a',
      title: 'Acceleration–Time (a–t) Graph',
      areaNote: 'Area = Δv',
      svg: (ann) => (
        <>
          <Axes xLabel="t" yLabel="a" />
          {ann && <rect x="38" y="52" width="160" height="66" fill={STROKE_SECONDARY} fillOpacity="0.18" />}
          <line x1="38" y1="52" x2="198" y2="52" stroke={STROKE_PRIMARY} strokeWidth="2.5" />
          {ann && <text x="118" y="90" textAnchor="middle" fontSize="9.5" fill={STROKE_SECONDARY} fontWeight="700">Area = Δv</text>}
        </>
      ),
    };
  }

  // 9. x-t / position-time graph
  if (/x[-–]t|position[-–]time|displacement[-–]time/.test(hay)) {
    const isUniform = /uniform motion|constant velocity/.test(hay);
    return {
      id: 'xt',
      xLabel: 't',
      yLabel: 'x',
      title: isUniform ? 'Position–Time (Uniform Motion)' : 'Position–Time (x–t) Graph',
      slopeNote: 'Slope = velocity (v)',
      svg: (ann) => (
        <>
          <Axes xLabel="t" yLabel="x" />
          {isUniform ? (
            <line x1="38" y1="98" x2="210" y2="30" stroke={STROKE_PRIMARY} strokeWidth="2.5" />
          ) : (
            <path d="M 38 116 Q 125 110 210 28" fill="none" stroke={STROKE_PRIMARY} strokeWidth="2.5" />
          )}
          {ann && <text x="128" y="56" fontSize="9" fill={STROKE_PRIMARY} fontWeight="700">Slope = dx/dt = v</text>}
        </>
      ),
    };
  }

  // 10. P-V Isothermal vs Adiabatic
  if (/isotherm|adiabat|p[-–]v diagram|p–v/.test(hay)) {
    return {
      id: 'pv',
      xLabel: 'V',
      yLabel: 'P',
      title: 'P–V: Isothermal vs Adiabatic',
      slopeNote: 'Adiabat is steeper (γ×)',
      areaNote: 'Area = Work (W)',
      svg: (ann) => (
        <>
          <Axes xLabel="V" yLabel="P" />
          <path d="M 52 28 Q 92 78 216 96" fill="none" stroke={STROKE_PRIMARY} strokeWidth="2.2" />
          <path d="M 52 28 Q 78 96 196 112" fill="none" stroke={STROKE_ACCENT} strokeWidth="2.4" />
          {ann && (
            <>
              <text x="155" y="76" fontSize="9" fill={STROKE_PRIMARY} fontWeight="700">Isothermal (PV=c)</text>
              <text x="112" y="109" fontSize="9" fill={STROKE_ACCENT} fontWeight="700">Adiabatic (PVᵞ=c)</text>
            </>
          )}
        </>
      ),
    };
  }

  // 11. Photoelectric effect (K_max or V0 vs frequency)
  if (/photoelectric|stopping potential|k_?max|threshold/.test(hay)) {
    return {
      id: 'photoelectric',
      xLabel: 'ν (freq)',
      yLabel: 'K_max / V₀',
      title: 'Photoelectric: K_max vs ν',
      slopeNote: 'Slope = h (or h/e)',
      svg: (ann) => (
        <>
          <Axes xLabel="ν" yLabel="K_max" />
          <line x1="94" y1="118" x2="210" y2="30" stroke={STROKE_PRIMARY} strokeWidth="2.5" />
          <line x1="38" y1="118" x2="94" y2="118" stroke={STROKE_MUTED} strokeWidth="1" />
          <line x1="94" y1="118" x2="54" y2="132" stroke={STROKE_ACCENT} strokeWidth="1.4" strokeDasharray="3 3" />
          {ann && (
            <>
              <circle cx="94" cy="118" r="3" fill={STROKE_ACCENT} />
              <text x="94" y="131" textAnchor="middle" fontSize="8.5" fill={STROKE_ACCENT} fontWeight="700">ν₀</text>
              <text x="148" y="62" fontSize="9" fill={STROKE_PRIMARY} fontWeight="700">Slope = h</text>
            </>
          )}
        </>
      ),
    };
  }

  // 12. Stress-Strain curve
  if (/stress.*strain|hooke/.test(hay)) {
    return {
      id: 'stress-strain',
      xLabel: 'Strain',
      yLabel: 'Stress',
      title: 'Stress–Strain Curve (Metal)',
      slopeNote: 'Linear slope = Y',
      svg: (ann) => (
        <>
          <Axes xLabel="Strain" yLabel="Stress" />
          <path d="M 38 118 L 88 52 C 102 36 122 46 146 34 C 170 24 192 38 206 54" fill="none" stroke={STROKE_PRIMARY} strokeWidth="2.4" />
          {ann && (
            <>
              <circle cx="88" cy="52" r="2.8" fill={STROKE_SECONDARY} />
              <circle cx="152" cy="31" r="2.8" fill={STROKE_ACCENT} />
              <circle cx="206" cy="54" r="3" fill={STROKE_ACCENT} />
              <text x="152" y="24" textAnchor="middle" fontSize="8.5" fill={STROKE_ACCENT} fontWeight="700">UTS</text>
              <text x="206" y="68" textAnchor="middle" fontSize="8" fill={STROKE_ACCENT} fontWeight="700">Fracture</text>
            </>
          )}
        </>
      ),
    };
  }

  // 13. Arrhenius plot (ln k vs 1/T)
  if (/arrhenius|ln\s*k.*1\/t|log\s*k.*1\/t/.test(hay)) {
    return {
      id: 'arrhenius',
      xLabel: '1/T',
      yLabel: 'ln k',
      title: 'Arrhenius Plot (ln k vs 1/T)',
      slopeNote: 'Slope = −Eₐ / R',
      svg: (ann) => (
        <>
          <Axes xLabel="1/T" yLabel="ln k" />
          <line x1="38" y1="30" x2="212" y2="108" stroke={STROKE_PRIMARY} strokeWidth="2.5" />
          {ann && (
            <>
              <text x="45" y="29" fontSize="8.5" fill={STROKE_ACCENT} fontWeight="700">ln A</text>
              <text x="128" y="60" fontSize="9" fill={STROKE_PRIMARY} fontWeight="700">Slope = −Eₐ/R</text>
            </>
          )}
        </>
      ),
    };
  }

  // 14. Semiconductor conductivity / Gaussian error / Diode I-V / LCR Resonance / BE per nucleon
  if (/probability.*error|gaussian|random.*error/.test(hay)) {
    return {
      id: 'gaussian',
      xLabel: 'Error (Δx)',
      yLabel: 'P',
      title: 'Random Error Distribution',
      svg: () => (
        <>
          <Axes xLabel="Error" yLabel="P" centerOrigin />
          <path d="M 48 116 C 85 116 105 26 130 26 C 155 26 175 116 212 116" fill="none" stroke={STROKE_PRIMARY} strokeWidth="2.4" />
        </>
      ),
    };
  }

  if (/conductivity.*temperature|semiconductor.*σ|silicon.*germanium/.test(hay)) {
    return {
      id: 'semi-cond',
      xLabel: 'T (K)',
      yLabel: 'σ',
      title: 'Semiconductor Conductivity vs T',
      svg: () => (
        <>
          <Axes xLabel="T" yLabel="σ" />
          <path d="M 42 114 C 110 110 165 86 214 26" fill="none" stroke={STROKE_SECONDARY} strokeWidth="2.4" />
        </>
      ),
    };
  }

  if (/diode|i[-–]v characteristic|forward.*reverse bias/.test(hay)) {
    return {
      id: 'diode-iv',
      xLabel: 'V',
      yLabel: 'I',
      title: 'p–n Junction Diode I–V',
      svg: (ann) => (
        <>
          <Axes xLabel="V" yLabel="I" centerOrigin />
          <path d="M 130 78 L 160 76 C 174 74 182 54 188 22" fill="none" stroke={STROKE_PRIMARY} strokeWidth="2.4" />
          <path d="M 130 78 L 58 82 L 50 118" fill="none" stroke={STROKE_ACCENT} strokeWidth="2.1" />
          {ann && (
            <>
              <text x="164" y="92" fontSize="8" fill={STROKE_PRIMARY} fontWeight="700">Knee</text>
              <text x="64" y="108" fontSize="8" fill={STROKE_ACCENT} fontWeight="700">V_br</text>
            </>
          )}
        </>
      ),
    };
  }

  if (/resonance|lcr/.test(hay)) {
    return {
      id: 'lcr-res',
      xLabel: 'ω',
      yLabel: 'I_rms',
      title: 'LCR Series Resonance Curve',
      svg: (ann) => (
        <>
          <Axes xLabel="ω" yLabel="I" />
          <path d="M 42 112 C 88 108 112 30 132 30 C 152 30 176 108 222 112" fill="none" stroke={STROKE_PRIMARY} strokeWidth="2.4" />
          {ann && (
            <>
              <line x1="132" y1="30" x2="132" y2="118" stroke={STROKE_ACCENT} strokeWidth="1" strokeDasharray="3 3" />
              <text x="132" y="130" textAnchor="middle" fontSize="8.5" fill={STROKE_ACCENT} fontWeight="700">ω₀</text>
            </>
          )}
        </>
      ),
    };
  }

  if (/binding energy|be\/a|mass number/.test(hay)) {
    return {
      id: 'be-curve',
      xLabel: 'Mass No. (A)',
      yLabel: 'BE/A (MeV)',
      title: 'Binding Energy per Nucleon',
      svg: (ann) => (
        <>
          <Axes xLabel="A" yLabel="BE/A" />
          <path d="M 42 106 L 56 62 L 64 78 L 80 34 C 110 24 165 32 218 46" fill="none" stroke={STROKE_PRIMARY} strokeWidth="2.4" />
          {ann && (
            <>
              <circle cx="88" cy="30" r="3" fill={STROKE_ACCENT} />
              <text x="95" y="26" fontSize="8.5" fill={STROKE_ACCENT} fontWeight="700">⁵⁶Fe (~8.8 MeV)</text>
            </>
          )}
        </>
      ),
    };
  }

  // 15. Radioactivity / exponential decay / RC discharge
  if (/radioactive decay|half[- ]life|exponential decay|n = n|discharge/.test(hay)) {
    return {
      id: 'exp-decay',
      xLabel: 't',
      yLabel: 'N',
      title: 'Exponential Decay Curve',
      svg: (ann) => (
        <>
          <Axes xLabel="t" yLabel="N" />
          <path d="M 38 28 C 68 78 124 104 220 114" fill="none" stroke={STROKE_ACCENT} strokeWidth="2.4" />
          {ann && <text x="44" y="28" fontSize="8.5" fill={STROKE_ACCENT} fontWeight="700">N₀</text>}
        </>
      ),
    };
  }

  // 16. Linear through origin (Henry's law, colligative ΔTb/ΔTf/Π, mass-volume, Hooke, Ohm's law)
  if (/henry|colligative|boiling point elevation|freezing point depression|osmotic pressure|mass.*volume|ohm|directly proportional|linear/.test(hay)) {
    return {
      id: 'linear-origin',
      xLabel: 'x',
      yLabel: 'y',
      title: 'Linear Proportional Graph (y ∝ x)',
      slopeNote: 'Constant slope through origin',
      svg: (ann) => (
        <>
          <Axes xLabel={/henry/.test(hay) ? 'x (mole frac)' : /osmotic/.test(hay) ? 'C' : /boiling|freezing/.test(hay) ? 'm' : /mass.*volume/.test(hay) ? 'V' : 'x'} yLabel={/henry/.test(hay) ? 'p' : /osmotic/.test(hay) ? 'Π' : /boiling/.test(hay) ? 'ΔT_b' : /freezing/.test(hay) ? 'ΔT_f' : /mass.*volume/.test(hay) ? 'm' : 'y'} />
          <line x1="38" y1="118" x2="210" y2="32" stroke={STROKE_PRIMARY} strokeWidth="2.5" />
          {ann && (
            <text x="128" y="56" fontSize="9" fill={STROKE_PRIMARY} fontWeight="700">
              {/henry/.test(hay) ? 'Slope = K_H' : /osmotic/.test(hay) ? 'Slope = iRT' : /boiling/.test(hay) ? 'Slope = K_b' : /freezing/.test(hay) ? 'Slope = K_f' : /mass.*volume/.test(hay) ? 'Slope = ρ' : 'y = mx'}
            </text>
          )}
        </>
      ),
    };
  }

  // 17. Inverse / Hyperbola (Boyle's law, 1/r, 1/x, E vs r)
  if (/hyperbola|inversely|boyle|1\/r|1\/x|1\/v/.test(hay)) {
    return {
      id: 'hyperbola',
      xLabel: 'x',
      yLabel: 'y',
      title: 'Inverse Relation (y ∝ 1/xⁿ)',
      svg: () => (
        <>
          <Axes xLabel="x" yLabel="y" />
          <path d="M 48 24 C 66 78 112 102 218 112" fill="none" stroke={STROKE_PRIMARY} strokeWidth="2.4" />
        </>
      ),
    };
  }

  // 18. Parabola (y = x^2, projectile, KE vs v, U vs x)
  if (/x\^2|x\[\[sup:2\]\]|parabol|projectile|kinetic energy.*v|potential energy.*x/.test(hay)) {
    return {
      id: 'parabola',
      xLabel: 'x',
      yLabel: 'y',
      title: 'Parabolic Relation (y ∝ x²)',
      svg: () => (
        <>
          <Axes xLabel="x" yLabel="y" centerOrigin />
          <path d="M 64 26 Q 130 130 196 26" fill="none" stroke={STROKE_PRIMARY} strokeWidth="2.4" />
        </>
      ),
    };
  }

  // 19. Ethane conformation energy
  if (/ethane.*conformation|staggered.*eclipsed/.test(hay)) {
    return {
      id: 'ethane',
      xLabel: 'Angle (°)',
      yLabel: 'PE',
      title: 'Ethane Conformation Energy',
      svg: (ann) => (
        <>
          <Axes xLabel="θ (0° → 360°)" yLabel="PE" />
          <path d="M 40 42 Q 58 102 76 42 Q 94 102 112 42 Q 130 102 148 42 Q 166 102 184 42 Q 202 102 220 42" fill="none" stroke={STROKE_PRIMARY} strokeWidth="2.2" />
          {ann && (
            <>
              <text x="58" y="88" textAnchor="middle" fontSize="7.5" fill={STROKE_SECONDARY} fontWeight="700">Staggered</text>
              <text x="76" y="34" textAnchor="middle" fontSize="7.5" fill={STROKE_ACCENT} fontWeight="700">Eclipsed</text>
            </>
          )}
        </>
      ),
    };
  }

  // Fallback for remaining Graph-category cards: clean reference axes badge
  return {
    id: 'generic',
    xLabel: 'x',
    yLabel: 'y',
    title: 'NCERT Graph Reference',
    svg: () => (
      <>
        <Axes xLabel="Independent" yLabel="Dependent" />
        <path d="M 42 108 Q 108 82 142 54 T 216 28" fill="none" stroke={STROKE_PRIMARY} strokeWidth="2.2" strokeDasharray="5 3" />
      </>
    ),
  };
}

interface FlashcardGraphSvgProps {
  card: FlashcardItem;
  showAnnotations?: boolean;
}

export const FlashcardGraphSvg: React.FC<FlashcardGraphSvgProps> = React.memo(
  ({ card, showAnnotations = true }) => {
    const spec = useMemo(() => matchGraphSpec(card), [card]);
    if (!spec) return null;

    return (
      <div className="rounded-xl border border-indigo-200/80 dark:border-indigo-500/30 bg-white/95 dark:bg-[#0F121D] p-3 text-zinc-700 dark:text-zinc-200 shadow-2xs">
        <div className="flex items-center justify-between gap-2 mb-1.5 px-1">
          <span className="text-[11px] font-black tracking-tight text-indigo-700 dark:text-indigo-300">
            {spec.title}
          </span>
          {showAnnotations && (spec.slopeNote || spec.areaNote) && (
            <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 truncate">
              {[spec.slopeNote, spec.areaNote].filter(Boolean).join(' · ')}
            </span>
          )}
        </div>
        <svg
          viewBox="0 0 245 140"
          className="w-full max-w-[340px] h-auto mx-auto block"
          role="img"
          aria-label={spec.title}
        >
          {spec.svg(showAnnotations)}
        </svg>
      </div>
    );
  }
);
