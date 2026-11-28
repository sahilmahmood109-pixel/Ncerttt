import React from 'react';

interface QuestionDiagramProps {
  diagramKey: string;
}

export const QuestionDiagram: React.FC<QuestionDiagramProps> = ({ diagramKey }) => {
  const renderSvg = () => {
    switch (diagramKey) {
      case 'ch1_q29':
        return (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: '(1)', sub: 'Ectoderm · Mesoglea · Endoderm', type: 'diplo' },
              { label: '(2)', sub: 'Ectoderm · Mesoderm · Coelom', type: 'coelom' },
              { label: '(3)', sub: 'Scattered mesoderm pouches', type: 'pseudo' },
              { label: '(4)', sub: 'Solid mesoderm (no cavity)', type: 'acoelom' },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60"
              >
                <svg viewBox="0 0 100 100" className="w-20 h-20">
                  <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="8" className="text-zinc-400 dark:text-zinc-500" />
                  {item.type === 'diplo' && (
                    <>
                      <circle cx="50" cy="50" r="34" fill="none" stroke="currentColor" strokeWidth="9" strokeDasharray="2 3" className="text-zinc-300 dark:text-zinc-700" />
                      <circle cx="50" cy="50" r="22" fill="none" stroke="currentColor" strokeWidth="7" className="text-zinc-600 dark:text-zinc-300" />
                    </>
                  )}
                  {item.type === 'coelom' && (
                    <>
                      <circle cx="50" cy="50" r="36" fill="none" stroke="currentColor" strokeWidth="4" className="text-emerald-600/70 dark:text-emerald-400/70" />
                      <circle cx="50" cy="50" r="24" fill="none" stroke="currentColor" strokeWidth="4" className="text-emerald-600/70 dark:text-emerald-400/70" />
                      <circle cx="50" cy="50" r="16" fill="none" stroke="currentColor" strokeWidth="6" className="text-zinc-600 dark:text-zinc-300" />
                    </>
                  )}
                  {item.type === 'pseudo' && (
                    <>
                      <circle cx="31" cy="50" r="8" fill="currentColor" className="text-zinc-400 dark:text-zinc-600" />
                      <circle cx="69" cy="50" r="8" fill="currentColor" className="text-zinc-400 dark:text-zinc-600" />
                      <circle cx="50" cy="31" r="7" fill="currentColor" className="text-zinc-400 dark:text-zinc-600" />
                      <circle cx="50" cy="69" r="7" fill="currentColor" className="text-zinc-400 dark:text-zinc-600" />
                      <circle cx="50" cy="50" r="14" fill="none" stroke="currentColor" strokeWidth="6" className="text-zinc-600 dark:text-zinc-300" />
                    </>
                  )}
                  {item.type === 'acoelom' && (
                    <>
                      <circle cx="50" cy="50" r="32" fill="none" stroke="currentColor" strokeWidth="14" className="text-zinc-300 dark:text-zinc-700" />
                      <circle cx="50" cy="50" r="16" fill="none" stroke="currentColor" strokeWidth="6" className="text-zinc-600 dark:text-zinc-300" />
                    </>
                  )}
                </svg>
                <span className="mt-1.5 font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100">{item.label}</span>
              </div>
            ))}
          </div>
        );

      case 'ch2a_q10':
        return (
          <svg viewBox="0 0 360 150" className="w-full max-w-md h-auto text-zinc-700 dark:text-zinc-300">
            <rect x="4" y="4" width="352" height="142" rx="8" fill="none" stroke="currentColor" strokeOpacity="0.2" />
            <line x1="25" y1="30" x2="330" y2="120" stroke="currentColor" strokeOpacity="0.25" strokeWidth="5" />
            <line x1="30" y1="120" x2="320" y2="35" stroke="currentColor" strokeOpacity="0.2" strokeWidth="3" />
            {/* A: Macrophage */}
            <path d="M90 38 C105 28, 122 36, 118 52 C114 66, 94 64, 86 54 Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="102" cy="48" r="5" fill="currentColor" />
            <line x1="35" y1="45" x2="84" y2="45" stroke="currentColor" strokeWidth="1" />
            <text x="18" y="49" fontSize="13" fontWeight="600" fill="currentColor">A</text>
            {/* B: Adipocyte signet ring */}
            <circle cx="105" cy="105" r="24" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="2" />
            <ellipse cx="123" cy="105" rx="4" ry="7" fill="currentColor" />
            <line x1="35" y1="105" x2="81" y2="105" stroke="currentColor" strokeWidth="1" />
            <text x="18" y="109" fontSize="13" fontWeight="600" fill="currentColor">B</text>
            {/* C: Mast cell */}
            <circle cx="245" cy="106" r="15" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" />
            <line x1="245" y1="121" x2="245" y2="138" stroke="currentColor" strokeWidth="1" />
            <text x="252" y="139" fontSize="13" fontWeight="600" fill="currentColor">C</text>
            {/* D: Fibroblast */}
            <path d="M235 45 Q265 25 295 45 Q265 65 235 45 Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
            <ellipse cx="265" cy="45" rx="8" ry="4" fill="currentColor" />
            <line x1="296" y1="45" x2="328" y2="45" stroke="currentColor" strokeWidth="1" />
            <text x="334" y="49" fontSize="13" fontWeight="600" fill="currentColor">D</text>
          </svg>
        );

      case 'ch2a_q23':
        return (
          <svg viewBox="0 0 360 140" className="w-full max-w-md h-auto text-zinc-700 dark:text-zinc-300">
            {/* A: Exocrine with lumen/duct */}
            <text x="82" y="20" fontSize="13" fontWeight="600" fill="currentColor">A</text>
            <circle cx="88" cy="70" r="34" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="88" cy="70" r="12" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1" />
            <text x="72" y="122" fontSize="11" fill="currentColor">Lumen / Duct</text>
            <line x1="88" y1="82" x2="88" y2="108" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />

            {/* B: Endocrine releasing into blood capillary */}
            <text x="250" y="20" fontSize="13" fontWeight="600" fill="currentColor">B</text>
            <circle cx="255" cy="64" r="30" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="246" cy="58" r="2.5" fill="currentColor" />
            <circle cx="262" cy="62" r="2.5" fill="currentColor" />
            <circle cx="255" cy="72" r="2.5" fill="currentColor" />
            <rect x="205" y="102" width="110" height="14" rx="7" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.5" />
            <text x="218" y="132" fontSize="11" fill="currentColor">Blood capillary</text>
          </svg>
        );

      case 'ch3_q5':
        return (
          <svg viewBox="0 0 240 160" className="w-full max-w-xs h-auto text-zinc-800 dark:text-zinc-200 font-mono">
            <text x="102" y="22" fontSize="12" fill="currentColor">COO⁻</text>
            <line x1="115" y1="27" x2="115" y2="42" stroke="currentColor" strokeWidth="1.5" />
            <text x="58" y="57" fontSize="12" fill="currentColor">⁺H₃N — C — H</text>
            <line x1="115" y1="62" x2="115" y2="77" stroke="currentColor" strokeWidth="1.5" />
            <text x="104" y="92" fontSize="12" fill="currentColor">CH₂</text>
            <line x1="115" y1="97" x2="115" y2="110" stroke="currentColor" strokeWidth="1.5" />
            <polygon points="115,110 132,120 132,138 115,148 98,138 98,120" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="115" cy="129" r="9" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        );

      case 'ch3_q9':
        return (
          <svg viewBox="0 0 340 130" className="w-full max-w-md h-auto text-zinc-700 dark:text-zinc-300">
            <path d="M40 90 C40 30, 140 20, 150 65 C160 110, 230 95, 225 45 C220 18, 120 22, 115 70 C110 105, 195 115, 210 85" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.65" />
            <line x1="158" y1="50" x2="190" y2="50" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
            <line x1="190" y1="50" x2="255" y2="42" stroke="currentColor" strokeWidth="1" />
            <text x="262" y="46" fontSize="13" fontWeight="600" fill="currentColor">A</text>
            <line x1="168" y1="78" x2="198" y2="78" stroke="currentColor" strokeWidth="2.5" />
            <line x1="198" y1="78" x2="255" y2="84" stroke="currentColor" strokeWidth="1" />
            <text x="262" y="88" fontSize="13" fontWeight="600" fill="currentColor">B</text>
            <text x="16" y="118" fontSize="11" fill="currentColor" fillOpacity="0.7">Tertiary structure of protein</text>
          </svg>
        );

      case 'ch3_q18':
        return (
          <svg viewBox="0 0 360 155" className="w-full max-w-md h-auto text-zinc-800 dark:text-zinc-200 font-mono">
            <text x="16" y="54" fontSize="11" fill="currentColor">⁻O–P(=O)(O⁻)–O–CH₂</text>
            <line x1="108" y1="30" x2="108" y2="42" stroke="currentColor" strokeWidth="1" />
            <text x="80" y="24" fontSize="11" fontWeight="600" fill="currentColor">'B' Bond (Ester)</text>
            <polygon points="145,76 168,60 190,76 182,102 153,102" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <text x="150" y="122" fontSize="10" fill="currentColor">OH   OH (Ribose)</text>
            <line x1="190" y1="76" x2="225" y2="62" stroke="currentColor" strokeWidth="1.8" />
            <line x1="210" y1="72" x2="230" y2="108" stroke="currentColor" strokeWidth="1" />
            <text x="234" y="115" fontSize="11" fontWeight="600" fill="currentColor">'A' Bond (N-glycosidic)</text>
            <rect x="225" y="34" width="110" height="44" rx="6" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.4" />
            <text x="242" y="60" fontSize="11" fill="currentColor">Guanine (Purine)</text>
            <text x="128" y="144" fontSize="11" fontWeight="600" fill="currentColor">Compound 'X'</text>
          </svg>
        );

      case 'ch3_q19':
        return (
          <svg viewBox="0 0 280 150" className="w-full max-w-xs h-auto text-zinc-700 dark:text-zinc-300">
            <circle cx="115" cy="78" r="52" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.5" />
            <path d="M115 78 L115 26 A52 52 0 1 1 70 104 Z" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1" />
            <path d="M115 78 L70 104 A52 52 0 0 1 72 48 Z" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1" />
            <path d="M115 78 L72 48 A52 52 0 0 1 92 31 Z" fill="none" stroke="currentColor" strokeWidth="1" />
            <path d="M115 78 L92 31 A52 52 0 0 1 105 27 Z" fill="none" stroke="currentColor" strokeWidth="1" />
            <text x="180" y="84" fontSize="12" fontWeight="600" fill="currentColor">A (Largest: 70-90%)</text>
            <text x="16" y="86" fontSize="12" fontWeight="600" fill="currentColor">B (10-15%)</text>
            <text x="32" y="38" fontSize="11" fill="currentColor">C (5-7%)</text>
            <text x="72" y="18" fontSize="11" fill="currentColor">D (3%) · E (2%)</text>
          </svg>
        );

      case 'ch12_q8':
        return (
          <svg viewBox="0 0 320 150" className="w-full max-w-sm h-auto text-zinc-700 dark:text-zinc-300">
            <ellipse cx="140" cy="40" rx="28" ry="20" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.4" />
            <text x="115" y="44" fontSize="10" fill="currentColor">Bladder</text>
            <ellipse cx="182" cy="52" rx="14" ry="8" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.3" />
            <line x1="196" y1="52" x2="245" y2="52" stroke="currentColor" strokeWidth="1" />
            <text x="252" y="56" fontSize="12" fontWeight="600" fill="currentColor">D</text>
            <rect x="122" y="62" width="36" height="22" rx="8" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.3" />
            <line x1="158" y1="73" x2="245" y2="73" stroke="currentColor" strokeWidth="1" />
            <text x="252" y="77" fontSize="12" fontWeight="600" fill="currentColor">B</text>
            <circle cx="156" cy="96" r="5" fill="currentColor" />
            <line x1="162" y1="96" x2="245" y2="96" stroke="currentColor" strokeWidth="1" />
            <text x="252" y="100" fontSize="12" fontWeight="600" fill="currentColor">C</text>
            <line x1="140" y1="84" x2="140" y2="136" stroke="currentColor" strokeWidth="3" />
            <line x1="142" y1="122" x2="245" y2="122" stroke="currentColor" strokeWidth="1" />
            <text x="252" y="126" fontSize="12" fontWeight="600" fill="currentColor">A</text>
          </svg>
        );

      case 'ch15_q17':
        return (
          <svg viewBox="0 0 220 130" className="w-44 h-auto text-zinc-700 dark:text-zinc-300">
            <line x1="110" y1="122" x2="110" y2="85" stroke="currentColor" strokeWidth="2" />
            {[-65, -35, -14, 0, 14, 35, 65].map((angle, i) => {
              const len = i === 3 ? 66 : i === 2 || i === 4 ? 56 : i === 1 || i === 5 ? 44 : 28;
              return (
                <g key={angle} transform={`translate(110,85) rotate(${angle})`}>
                  <path d={`M0,0 Q-6,${-len * 0.5} 0,${-len} Q6,${-len * 0.5} 0,0 Z`} fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.2" />
                </g>
              );
            })}
            <text x="48" y="124" fontSize="10" fill="currentColor" fillOpacity="0.7">Palmately compound serrated leaf</text>
          </svg>
        );

      case 'ch17_q12':
        return (
          <svg viewBox="0 0 340 105" className="w-full max-w-sm h-auto text-zinc-800 dark:text-zinc-200 font-mono">
            <rect x="44" y="14" width="252" height="72" rx="6" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeOpacity="0.3" />
            <text x="16" y="42" fontSize="11" fill="currentColor">(-) 2</text>
            <text x="16" y="70" fontSize="11" fill="currentColor">    1</text>
            <text x="304" y="54" fontSize="12" fontWeight="600" fill="currentColor">(+)</text>
            {/* Wells */}
            <rect x="60" y="28" width="10" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <rect x="60" y="56" width="10" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" />
            {/* Lane 2 digested: 3 bands */}
            <line x1="138" y1="28" x2="138" y2="44" stroke="currentColor" strokeWidth="3" />
            <line x1="186" y1="28" x2="186" y2="44" stroke="currentColor" strokeWidth="3" />
            <line x1="238" y1="28" x2="238" y2="44" stroke="currentColor" strokeWidth="3" />
            {/* Lane 1 undigested: 1 band */}
            <line x1="104" y1="56" x2="104" y2="72" stroke="currentColor" strokeWidth="3.5" />
            <text x="60" y="99" fontSize="10" fill="currentColor" fillOpacity="0.7">Lane 1: Undigested · Lane 2: Digested (3 bands)</text>
          </svg>
        );

      case 'ch18_q4':
        return (
          <svg viewBox="0 0 280 120" className="w-full max-w-xs h-auto text-zinc-700 dark:text-zinc-300">
            <path d="M140 16 L140 50 M140 50 L95 102 M140 50 L132 108 M140 50 L185 100 M116 76 L80 88 M164 78 L205 84" stroke="currentColor" strokeWidth="2.2" fill="none" />
            <circle cx="108" cy="88" r="6" fill="currentColor" fillOpacity="0.35" stroke="currentColor" />
            <circle cx="136" cy="84" r="7" fill="currentColor" fillOpacity="0.35" stroke="currentColor" />
            <circle cx="170" cy="82" r="5.5" fill="currentColor" fillOpacity="0.35" stroke="currentColor" />
            <circle cx="152" cy="96" r="5" fill="currentColor" fillOpacity="0.35" stroke="currentColor" />
            <text x="34" y="116" fontSize="10" fill="currentColor" fillOpacity="0.7">Root-knot galls in Nicotiana (tobacco) roots</text>
          </svg>
        );

      case 'chem2_s3_5':
        return (
          <svg viewBox="0 0 320 155" className="w-full max-w-sm h-auto text-zinc-800 dark:text-zinc-200 font-mono">
            <line x1="46" y1="16" x2="46" y2="132" stroke="currentColor" strokeWidth="1.5" />
            <line x1="46" y1="84" x2="292" y2="84" stroke="currentColor" strokeWidth="1.5" />
            <text x="14" y="24" fontSize="11" fill="currentColor">ψ(r)</text>
            <text x="278" y="102" fontSize="11" fill="currentColor">r</text>
            <text x="34" y="88" fontSize="10" fill="currentColor">0</text>
            <path d="M46 24 C66 26, 86 64, 108 84 C132 106, 152 114, 178 106 C210 96, 245 86, 286 84.5" fill="none" stroke="currentColor" strokeWidth="2" className="text-emerald-600 dark:text-emerald-400" />
            <circle cx="108" cy="84" r="3.5" fill="currentColor" className="text-amber-500" />
            <text x="98" y="72" fontSize="10" fill="currentColor">Node</text>
            <text x="64" y="146" fontSize="10" fill="currentColor" fillOpacity="0.7">Radial wave function ψ(r) vs r (1 radial node)</text>
          </svg>
        );

      case 'chem2_s3_6':
        return (
          <svg viewBox="0 0 320 155" className="w-full max-w-sm h-auto text-zinc-800 dark:text-zinc-200 font-mono">
            <line x1="46" y1="16" x2="46" y2="124" stroke="currentColor" strokeWidth="1.5" />
            <line x1="46" y1="124" x2="292" y2="124" stroke="currentColor" strokeWidth="1.5" />
            <text x="8" y="24" fontSize="11" fill="currentColor">ψ²(r)</text>
            <text x="280" y="138" fontSize="11" fill="currentColor">r</text>
            <path d="M46 24 C66 28, 88 94, 108 124 C126 102, 148 92, 170 100 C205 112, 240 122, 286 123.5" fill="none" stroke="currentColor" strokeWidth="2" className="text-emerald-600 dark:text-emerald-400" />
            <circle cx="108" cy="124" r="3.5" fill="currentColor" className="text-amber-500" />
            <text x="96" y="140" fontSize="10" fill="currentColor">Node</text>
            <text x="58" y="150" fontSize="10" fill="currentColor" fillOpacity="0.7">Probability density ψ²(r) vs r for 2s orbital</text>
          </svg>
        );

      case 'chem6_s3_p1':
        return (
          <svg viewBox="0 0 380 195" className="w-full max-w-md h-auto text-zinc-800 dark:text-zinc-200 font-mono">
            <line x1="76" y1="22" x2="180" y2="22" stroke="currentColor" strokeWidth="1.5" />
            <text x="94" y="16" fontSize="10.5" fill="currentColor">Na⁺(g) + Cl(g)</text>
            <line x1="76" y1="62" x2="176" y2="62" stroke="currentColor" strokeWidth="1.2" />
            <text x="82" y="57" fontSize="10" fill="currentColor">Na⁺(g) + ½Cl₂(g)</text>
            <line x1="76" y1="106" x2="176" y2="106" stroke="currentColor" strokeWidth="1.2" />
            <text x="82" y="101" fontSize="10" fill="currentColor">Na(g) + ½Cl₂(g)</text>
            <line x1="76" y1="142" x2="176" y2="142" stroke="currentColor" strokeWidth="1.2" />
            <text x="82" y="137" fontSize="10" fill="currentColor">Na(s) + ½Cl₂(g)</text>
            <line x1="76" y1="180" x2="296" y2="180" stroke="currentColor" strokeWidth="1.5" />
            <text x="164" y="192" fontSize="10.5" fontWeight="600" fill="currentColor">NaCl(s)</text>
            {/* Left vertical arrows */}
            <line x1="92" y1="142" x2="92" y2="180" stroke="currentColor" strokeWidth="1.3" />
            <text x="10" y="164" fontSize="9.5" fill="currentColor">ΔfH° = –411.2</text>
            <line x1="92" y1="142" x2="92" y2="106" stroke="currentColor" strokeWidth="1.3" />
            <text x="10" y="126" fontSize="9.5" fill="currentColor">ΔsubH° = +108.4</text>
            <line x1="92" y1="106" x2="92" y2="62" stroke="currentColor" strokeWidth="1.3" />
            <text x="10" y="86" fontSize="9.5" fill="currentColor">ΔiH° = +495.6</text>
            <line x1="92" y1="62" x2="92" y2="22" stroke="currentColor" strokeWidth="1.3" />
            <text x="10" y="45" fontSize="9.5" fill="currentColor">½ΔbondH° = +121</text>
            {/* Right side */}
            <line x1="202" y1="88" x2="310" y2="88" stroke="currentColor" strokeWidth="1.5" />
            <text x="212" y="83" fontSize="10.5" fill="currentColor">Na⁺(g) + Cl⁻(g)</text>
            <line x1="226" y1="22" x2="226" y2="88" stroke="currentColor" strokeWidth="1.4" />
            <text x="234" y="54" fontSize="9.5" fill="currentColor">ΔegH° = –348.6</text>
            <line x1="226" y1="180" x2="226" y2="88" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 2" className="text-emerald-600 dark:text-emerald-400" />
            <text x="234" y="138" fontSize="10" fontWeight="600" className="text-emerald-600 dark:text-emerald-400" fill="currentColor">ΔlatticeH° = ?</text>
          </svg>
        );

      case 'chem6_s3_p2':
        return (
          <svg viewBox="0 0 320 175" className="w-full max-w-sm h-auto text-zinc-800 dark:text-zinc-200 font-mono">
            <line x1="56" y1="18" x2="56" y2="144" stroke="currentColor" strokeWidth="1.5" />
            <line x1="56" y1="144" x2="288" y2="144" stroke="currentColor" strokeWidth="1.5" />
            <text x="42" y="22" fontSize="11" fill="currentColor">P</text>
            <text x="280" y="160" fontSize="11" fill="currentColor">V</text>
            {/* Grid ticks */}
            <text x="14" y="54" fontSize="10" fill="currentColor">2 atm</text>
            <text x="14" y="106" fontSize="10" fill="currentColor">1 atm</text>
            <text x="108" y="160" fontSize="10" fill="currentColor">10 L</text>
            <text x="216" y="160" fontSize="10" fill="currentColor">20 L</text>
            <line x1="56" y1="50" x2="120" y2="50" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.45" />
            <line x1="56" y1="102" x2="228" y2="102" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.45" />
            <line x1="120" y1="50" x2="120" y2="144" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.45" />
            <line x1="228" y1="102" x2="228" y2="144" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.45" />
            {/* Process A -> B -> C -> A */}
            <line x1="120" y1="50" x2="228" y2="50" stroke="currentColor" strokeWidth="2" className="text-emerald-600 dark:text-emerald-400" />
            <line x1="228" y1="50" x2="228" y2="102" stroke="currentColor" strokeWidth="2" className="text-emerald-600 dark:text-emerald-400" />
            <path d="M228 102 Q150 96 120 50" fill="none" stroke="currentColor" strokeWidth="2" className="text-emerald-600 dark:text-emerald-400" />
            {/* Labels */}
            <circle cx="120" cy="50" r="3" fill="currentColor" />
            <circle cx="228" cy="50" r="3" fill="currentColor" />
            <circle cx="228" cy="102" r="3" fill="currentColor" />
            <text x="112" y="42" fontSize="11" fontWeight="600" fill="currentColor">A</text>
            <text x="234" y="46" fontSize="11" fontWeight="600" fill="currentColor">B</text>
            <text x="236" y="106" fontSize="11" fontWeight="600" fill="currentColor">C</text>
            <text x="166" y="44" fontSize="10" fill="currentColor">→</text>
            <text x="234" y="78" fontSize="10" fill="currentColor">↓</text>
            <text x="150" y="92" fontSize="10" fill="currentColor">↖</text>
          </svg>
        );

      case 'chem17_s3_p1':
        return (
          <svg viewBox="0 0 320 175" className="w-full max-w-sm h-auto text-zinc-800 dark:text-zinc-200 font-mono">
            <line x1="54" y1="16" x2="54" y2="142" stroke="currentColor" strokeWidth="1.5" />
            <line x1="54" y1="142" x2="288" y2="142" stroke="currentColor" strokeWidth="1.5" />
            <text x="6" y="34" fontSize="10" fill="currentColor">400</text>
            <text x="6" y="88" fontSize="10" fill="currentColor">200</text>
            <text x="12" y="18" fontSize="10" fill="currentColor">Λm</text>
            <text x="46" y="156" fontSize="10" fill="currentColor">0</text>
            <text x="134" y="156" fontSize="10" fill="currentColor">0.2</text>
            <text x="216" y="156" fontSize="10" fill="currentColor">0.4</text>
            <text x="148" y="170" fontSize="10" fill="currentColor">c¹/² / (mol/L)¹/²</text>
            {/* Strong electrolyte X (linear) */}
            <line x1="54" y1="88" x2="242" y2="112" stroke="currentColor" strokeWidth="2" className="text-emerald-600 dark:text-emerald-400" />
            <text x="172" y="100" fontSize="10" fontWeight="600" fill="currentColor">Electrolyte X</text>
            {/* Weak electrolyte Y (steep curve) */}
            <path d="M62 24 C64 84, 74 120, 118 132 C160 138, 210 139, 256 140" fill="none" stroke="currentColor" strokeWidth="2" className="text-amber-600 dark:text-amber-400" />
            <text x="72" y="34" fontSize="10" fontWeight="600" fill="currentColor">Electrolyte Y</text>
          </svg>
        );

      case 'chem18_s3_10':
        return (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
            {[
              { id: '(1)', path: 'M20 22 L84 78' },
              { id: '(2)', path: 'M20 72 L84 22' },
              { id: '(3)', path: 'M20 20 Q28 74 86 78' },
              { id: '(4)', path: 'M20 76 Q66 72 82 18' },
            ].map((plot) => (
              <div
                key={plot.id}
                className="flex flex-col items-center p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60"
              >
                <svg viewBox="0 0 100 95" className="w-24 h-20 text-zinc-700 dark:text-zinc-300 font-mono">
                  <line x1="18" y1="12" x2="18" y2="80" stroke="currentColor" strokeWidth="1.4" />
                  <line x1="18" y1="80" x2="90" y2="80" stroke="currentColor" strokeWidth="1.4" />
                  <text x="6" y="20" fontSize="10" fill="currentColor">k</text>
                  <text x="80" y="92" fontSize="10" fill="currentColor">T</text>
                  <path d={plot.path} fill="none" stroke="currentColor" strokeWidth="2" className="text-emerald-600 dark:text-emerald-400" />
                </svg>
                <span className="text-xs font-mono font-medium text-zinc-800 dark:text-zinc-200">{plot.id}</span>
              </div>
            ))}
          </div>
        );

      case 'chem24_s3_p3':
        return (
          <svg viewBox="0 0 380 140" className="w-full max-w-md h-auto text-zinc-800 dark:text-zinc-200 font-mono">
            {/* Substrate center */}
            <text x="166" y="18" fontSize="10" fill="currentColor">C₂H₅</text>
            <line x1="180" y1="22" x2="180" y2="42" stroke="currentColor" strokeWidth="1.3" />
            <text x="176" y="54" fontSize="11" fontWeight="600" fill="currentColor">C</text>
            <text x="150" y="64" fontSize="10" fill="currentColor">X</text>
            <line x1="160" y1="58" x2="174" y2="52" stroke="currentColor" strokeWidth="1.3" />
            <text x="196" y="54" fontSize="10" fill="currentColor">H</text>
            <line x1="186" y1="50" x2="194" y2="50" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 1" />
            <text x="184" y="76" fontSize="10" fill="currentColor">CH₃</text>
            <line x1="182" y1="56" x2="188" y2="66" stroke="currentColor" strokeWidth="2" />
            {/* Left arrow -> B (100% inversion) */}
            <line x1="142" y1="50" x2="96" y2="50" stroke="currentColor" strokeWidth="1.3" />
            <text x="112" y="44" fontSize="9.5" fill="currentColor">+ Y</text>
            <text x="20" y="48" fontSize="10" fill="currentColor">H—C(C₂H₅)(CH₃)—Y</text>
            <text x="34" y="68" fontSize="10" fontWeight="600" fill="currentColor">B (100%, inverted)</text>
            {/* Right arrow -> A (100% retention) */}
            <line x1="214" y1="50" x2="260" y2="50" stroke="currentColor" strokeWidth="1.3" />
            <text x="228" y="44" fontSize="9.5" fill="currentColor">+ Y</text>
            <text x="268" y="48" fontSize="10" fill="currentColor">Y—C(C₂H₅)(CH₃)—H</text>
            <text x="270" y="68" fontSize="10" fontWeight="600" fill="currentColor">A (100%, retained)</text>
            {/* Down arrow -> A(50%) + B(50%) */}
            <line x1="180" y1="82" x2="180" y2="110" stroke="currentColor" strokeWidth="1.3" />
            <text x="186" y="100" fontSize="9.5" fill="currentColor">+ Y</text>
            <text x="122" y="128" fontSize="10.5" fontWeight="600" fill="currentColor">A (50%) + B (50%)</text>
          </svg>
        );

      case 'chem28_s3_1':
        return (
          <svg viewBox="0 0 380 150" className="w-full max-w-md h-auto text-zinc-800 dark:text-zinc-200 font-mono">
            {/* Pyranose ring (alpha-D-glucose) */}
            <polygon points="50,70 72,44 128,44 150,70 128,98 72,98" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="128" cy="44" r="7" className="fill-white dark:fill-[#111114]" />
            <text x="124" y="48" fontSize="10" fontWeight="600" fill="currentColor">O</text>
            <text x="58" y="34" fontSize="9.5" fill="currentColor">CH₂OH</text>
            <line x1="72" y1="36" x2="72" y2="44" stroke="currentColor" strokeWidth="1.2" />
            <text x="24" y="74" fontSize="9.5" fill="currentColor">HO</text>
            <text x="66" y="114" fontSize="9.5" fill="currentColor">H</text>
            <text x="122" y="114" fontSize="9.5" fill="currentColor">OH</text>
            <text x="148" y="62" fontSize="9.5" fill="currentColor">H (C1)</text>
            {/* Glycosidic O bridge */}
            <path d="M150 70 L176 86 L206 86 L224 70" fill="none" stroke="currentColor" strokeWidth="1.6" className="text-emerald-600 dark:text-emerald-400" />
            <circle cx="191" cy="86" r="8" className="fill-white dark:fill-[#111114]" />
            <text x="187" y="90" fontSize="10" fontWeight="600" className="text-emerald-600 dark:text-emerald-400" fill="currentColor">O</text>
            {/* Furanose ring (beta-D-fructose) */}
            <polygon points="224,70 272,40 320,70 302,104 242,104" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="272" cy="40" r="7" className="fill-white dark:fill-[#111114]" />
            <text x="268" y="44" fontSize="10" fontWeight="600" fill="currentColor">O</text>
            <text x="206" y="34" fontSize="9.5" fill="currentColor">CH₂OH (C1)</text>
            <line x1="224" y1="38" x2="224" y2="70" stroke="currentColor" strokeWidth="1.2" />
            <text x="324" y="74" fontSize="9.5" fill="currentColor">CH₂OH</text>
            <text x="236" y="118" fontSize="9.5" fill="currentColor">OH</text>
            <text x="296" y="118" fontSize="9.5" fill="currentColor">H</text>
            <text x="90" y="138" fontSize="10" fill="currentColor" fillOpacity="0.7">Disaccharide with C1–O–C2 glycosidic linkage</text>
          </svg>
        );

      case 'chem28_s3_5':
        return (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
            {[
              { id: '(1)', c1Top: 'OH', c1Bot: 'H', c2Bot: 'OH' },
              { id: '(2)', c1Top: 'OH', c1Bot: 'H', c2Bot: 'H' },
              { id: '(3)', c1Top: 'H', c1Bot: 'OH', c2Bot: 'H' },
              { id: '(4)', c1Top: 'H', c1Bot: 'OH', c2Bot: 'OH' },
            ].map((sugar) => (
              <div
                key={sugar.id}
                className="flex flex-col items-center p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60"
              >
                <svg viewBox="0 0 110 100" className="w-24 h-20 text-zinc-700 dark:text-zinc-300 font-mono">
                  <polygon points="22,48 55,26 88,48 76,74 34,74" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="55" cy="26" r="6" className="fill-zinc-50 dark:fill-zinc-900" />
                  <text x="51" y="30" fontSize="9" fontWeight="600" fill="currentColor">O</text>
                  <text x="2" y="24" fontSize="8" fill="currentColor">HOH₂C</text>
                  <line x1="22" y1="28" x2="22" y2="48" stroke="currentColor" strokeWidth="1.1" />
                  <text x="86" y="30" fontSize="9" fontWeight="600" fill="currentColor">{sugar.c1Top}</text>
                  <line x1="88" y1="34" x2="88" y2="62" stroke="currentColor" strokeWidth="1.1" />
                  <text x="86" y="72" fontSize="9" fill="currentColor">{sugar.c1Bot}</text>
                  <text x="28" y="90" fontSize="9" fill="currentColor">OH</text>
                  <text x="72" y="90" fontSize="9" fontWeight="600" fill="currentColor">{sugar.c2Bot}</text>
                </svg>
                <span className="text-xs font-mono font-medium text-zinc-800 dark:text-zinc-200">{sugar.id}</span>
              </div>
            ))}
          </div>
        );

      case 'bot3_s3_4':
        return (
          <svg viewBox="0 0 180 220" className="w-full max-w-[200px] h-auto text-zinc-700 dark:text-zinc-300">
            <rect x="64" y="14" width="52" height="192" rx="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const y = 14 + i * 24;
              return (
                <g key={i}>
                  {i > 0 && <line x1="64" y1={y} x2="116" y2={y} stroke="currentColor" strokeWidth="1.4" />}
                  <rect
                    x="70"
                    y={y + 4}
                    width="40"
                    height="16"
                    rx="3"
                    fill="currentColor"
                    fillOpacity="0.16"
                    stroke="currentColor"
                    strokeWidth="0.9"
                  />
                  <circle cx="82" cy={y + 12} r="2.2" fill="currentColor" fillOpacity="0.7" />
                  <circle cx="98" cy={y + 12} r="2.2" fill="currentColor" fillOpacity="0.7" />
                </g>
              );
            })}
            <text x="90" y="217" fontSize="9.5" textAnchor="middle" fill="currentColor" opacity="0.75">
              Unbranched filamentous alga
            </text>
          </svg>
        );

      case 'bot14_s3_14':
        return (
          <svg viewBox="0 0 260 220" className="w-full max-w-[270px] h-auto text-zinc-700 dark:text-zinc-300 font-mono">
            {/* Outer embryo / Scutellum outline */}
            <path
              d="M 118 22 C 95 45, 76 92, 74 138 C 73 166, 84 190, 102 198 C 118 202, 134 195, 138 180 C 142 162, 136 140, 134 124 C 138 106, 144 82, 136 52 C 131 35, 125 25, 118 22 Z"
              fill="currentColor"
              fillOpacity="0.09"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            {/* Coleoptile & shoot apex region */}
            <path
              d="M 105 92 C 114 70, 128 60, 134 62 C 136 74, 132 95, 126 112"
              fill="currentColor"
              fillOpacity="0.18"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M 114 96 C 118 82, 125 76, 128 80 C 128 89, 124 98, 120 105"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            {/* Epiblast flap */}
            <path
              d="M 134 114 Q 146 118 140 130 Q 134 134 131 128"
              fill="currentColor"
              fillOpacity="0.14"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            {/* Radicle & Root cap inside Coleorhiza */}
            <path
              d="M 102 126 L 122 126 L 118 166 Q 112 178 106 166 Z"
              fill="currentColor"
              fillOpacity="0.16"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M 96 156 Q 112 194 128 158"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray="3,2"
            />
            {/* Callout lines & Labels A, B, C, D */}
            <line x1="122" y1="36" x2="178" y2="36" stroke="currentColor" strokeWidth="1" />
            <text x="184" y="40" fontSize="13" fontWeight="700" fill="currentColor">A</text>

            <line x1="132" y1="74" x2="178" y2="74" stroke="currentColor" strokeWidth="1" />
            <text x="184" y="78" fontSize="13" fontWeight="700" fill="currentColor">B</text>

            <line x1="142" y1="122" x2="178" y2="122" stroke="currentColor" strokeWidth="1" />
            <text x="184" y="126" fontSize="13" fontWeight="700" fill="currentColor">C</text>

            <line x1="120" y1="186" x2="178" y2="186" stroke="currentColor" strokeWidth="1" />
            <text x="184" y="190" fontSize="13" fontWeight="700" fill="currentColor">D</text>
          </svg>
        );

      case 'bot15_s3_25':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
            {/* Pedigree (1): Unaffected parents -> affected child (recessive) */}
            <div className="p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/40">
              <div className="text-[11px] font-mono font-semibold text-zinc-500 mb-1">(1)</div>
              <svg viewBox="0 0 180 115" className="w-full h-auto text-zinc-700 dark:text-zinc-300">
                <rect x="62" y="8" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="104" cy="15" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <line x1="76" y1="15" x2="97" y2="15" stroke="currentColor" strokeWidth="1.3" />
                <line x1="86" y1="15" x2="86" y2="34" stroke="currentColor" strokeWidth="1.3" />
                <line x1="42" y1="34" x2="132" y2="34" stroke="currentColor" strokeWidth="1.3" />
                <line x1="42" y1="34" x2="42" y2="46" stroke="currentColor" strokeWidth="1.3" />
                <line x1="86" y1="34" x2="86" y2="46" stroke="currentColor" strokeWidth="1.3" />
                <line x1="132" y1="34" x2="132" y2="46" stroke="currentColor" strokeWidth="1.3" />
                <circle cx="42" cy="53" r="7" fill="currentColor" stroke="currentColor" strokeWidth="1.4" />
                <rect x="79" y="46" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="132" cy="53" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <line x1="93" y1="53" x2="125" y2="53" stroke="currentColor" strokeWidth="1.3" />
                <line x1="109" y1="53" x2="109" y2="72" stroke="currentColor" strokeWidth="1.3" />
                <line x1="82" y1="72" x2="136" y2="72" stroke="currentColor" strokeWidth="1.3" />
                <line x1="82" y1="72" x2="82" y2="84" stroke="currentColor" strokeWidth="1.3" />
                <line x1="109" y1="72" x2="109" y2="84" stroke="currentColor" strokeWidth="1.3" />
                <line x1="136" y1="72" x2="136" y2="84" stroke="currentColor" strokeWidth="1.3" />
                <rect x="75" y="84" width="14" height="14" fill="currentColor" stroke="currentColor" strokeWidth="1.4" />
                <rect x="102" y="84" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="136" cy="91" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </div>
            {/* Pedigree (2): Unaffected parents -> affected in Gen III (recessive) */}
            <div className="p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/40">
              <div className="text-[11px] font-mono font-semibold text-zinc-500 mb-1">(2)</div>
              <svg viewBox="0 0 180 115" className="w-full h-auto text-zinc-700 dark:text-zinc-300">
                <rect x="94" y="8" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="136" cy="15" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <line x1="108" y1="15" x2="129" y2="15" stroke="currentColor" strokeWidth="1.3" />
                <line x1="118" y1="15" x2="118" y2="34" stroke="currentColor" strokeWidth="1.3" />
                <line x1="86" y1="34" x2="154" y2="34" stroke="currentColor" strokeWidth="1.3" />
                <line x1="86" y1="34" x2="86" y2="46" stroke="currentColor" strokeWidth="1.3" />
                <line x1="120" y1="34" x2="120" y2="46" stroke="currentColor" strokeWidth="1.3" />
                <line x1="154" y1="34" x2="154" y2="46" stroke="currentColor" strokeWidth="1.3" />
                <rect x="44" y="46" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="86" cy="53" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <rect x="113" y="46" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="154" cy="53" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <line x1="58" y1="53" x2="79" y2="53" stroke="currentColor" strokeWidth="1.3" />
                <line x1="68" y1="53" x2="68" y2="72" stroke="currentColor" strokeWidth="1.3" />
                <line x1="40" y1="72" x2="96" y2="72" stroke="currentColor" strokeWidth="1.3" />
                <line x1="40" y1="72" x2="40" y2="84" stroke="currentColor" strokeWidth="1.3" />
                <line x1="68" y1="72" x2="68" y2="84" stroke="currentColor" strokeWidth="1.3" />
                <line x1="96" y1="72" x2="96" y2="84" stroke="currentColor" strokeWidth="1.3" />
                <circle cx="40" cy="91" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <rect x="61" y="84" width="14" height="14" fill="currentColor" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="96" cy="91" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </div>
            {/* Pedigree (3): Dominant (affected parent -> affected child, never from 2 unaffected) */}
            <div className="p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/40">
              <div className="text-[11px] font-mono font-semibold text-zinc-500 mb-1">(3)</div>
              <svg viewBox="0 0 180 115" className="w-full h-auto text-zinc-700 dark:text-zinc-300">
                <rect x="44" y="8" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="86" cy="15" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <line x1="58" y1="15" x2="79" y2="15" stroke="currentColor" strokeWidth="1.3" />
                <line x1="68" y1="15" x2="68" y2="34" stroke="currentColor" strokeWidth="1.3" />
                <line x1="44" y1="34" x2="92" y2="34" stroke="currentColor" strokeWidth="1.3" />
                <line x1="44" y1="34" x2="44" y2="46" stroke="currentColor" strokeWidth="1.3" />
                <line x1="92" y1="34" x2="92" y2="46" stroke="currentColor" strokeWidth="1.3" />
                <rect x="37" y="46" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="92" cy="53" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <rect x="128" y="46" width="14" height="14" fill="currentColor" stroke="currentColor" strokeWidth="1.4" />
                <line x1="99" y1="53" x2="128" y2="53" stroke="currentColor" strokeWidth="1.3" />
                <line x1="114" y1="53" x2="114" y2="72" stroke="currentColor" strokeWidth="1.3" />
                <line x1="90" y1="72" x2="138" y2="72" stroke="currentColor" strokeWidth="1.3" />
                <line x1="90" y1="72" x2="90" y2="84" stroke="currentColor" strokeWidth="1.3" />
                <line x1="138" y1="72" x2="138" y2="84" stroke="currentColor" strokeWidth="1.3" />
                <circle cx="90" cy="91" r="7" fill="currentColor" stroke="currentColor" strokeWidth="1.4" />
                <rect x="131" y="84" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </div>
            {/* Pedigree (4): Unaffected parents -> affected child in Gen III */}
            <div className="p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/40">
              <div className="text-[11px] font-mono font-semibold text-zinc-500 mb-1">(4)</div>
              <svg viewBox="0 0 180 115" className="w-full h-auto text-zinc-700 dark:text-zinc-300">
                <rect x="60" y="8" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="102" cy="15" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <line x1="74" y1="15" x2="95" y2="15" stroke="currentColor" strokeWidth="1.3" />
                <line x1="84" y1="15" x2="84" y2="34" stroke="currentColor" strokeWidth="1.3" />
                <line x1="48" y1="34" x2="116" y2="34" stroke="currentColor" strokeWidth="1.3" />
                <line x1="48" y1="34" x2="48" y2="46" stroke="currentColor" strokeWidth="1.3" />
                <line x1="82" y1="34" x2="82" y2="46" stroke="currentColor" strokeWidth="1.3" />
                <line x1="116" y1="34" x2="116" y2="46" stroke="currentColor" strokeWidth="1.3" />
                <circle cx="48" cy="53" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="82" cy="53" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <rect x="109" y="46" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="148" cy="53" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <line x1="123" y1="53" x2="141" y2="53" stroke="currentColor" strokeWidth="1.3" />
                <line x1="132" y1="53" x2="132" y2="72" stroke="currentColor" strokeWidth="1.3" />
                <line x1="104" y1="72" x2="160" y2="72" stroke="currentColor" strokeWidth="1.3" />
                <line x1="104" y1="72" x2="104" y2="84" stroke="currentColor" strokeWidth="1.3" />
                <line x1="160" y1="72" x2="160" y2="84" stroke="currentColor" strokeWidth="1.3" />
                <rect x="97" y="84" width="14" height="14" fill="currentColor" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="160" cy="91" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </div>
          </div>
        );

      case 'bot15_s3_30':
        return (
          <svg viewBox="0 0 320 150" className="w-full max-w-sm h-auto text-zinc-700 dark:text-zinc-300 font-mono">
            {/* Gen I */}
            <rect x="100" y="14" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="192" cy="22" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <line x1="116" y1="22" x2="184" y2="22" stroke="currentColor" strokeWidth="1.5" />
            <line x1="150" y1="22" x2="150" y2="48" stroke="currentColor" strokeWidth="1.5" />
            {/* Gen II sibling bar */}
            <line x1="36" y1="48" x2="286" y2="48" stroke="currentColor" strokeWidth="1.5" />
            {[36, 94, 198, 244, 286].map((x) => (
              <line key={x} x1={x} y1="48" x2={x} y2="66" stroke="currentColor" strokeWidth="1.5" />
            ))}
            {/* Gen II individuals */}
            <rect x="28" y="66" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <rect x="86" y="66" width="16" height="16" fill="currentColor" stroke="currentColor" strokeWidth="1.6" />
            {/* Partner marrying into Gen II */}
            <rect x="142" y="66" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <line x1="158" y1="74" x2="190" y2="74" stroke="currentColor" strokeWidth="1.5" />
            {/* Individual F */}
            <circle cx="198" cy="74" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <text x="210" y="88" fontSize="13" fontWeight="700" fill="currentColor">F</text>
            <circle cx="244" cy="74" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <rect x="278" y="66" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" />
            {/* Gen III from partner + F */}
            <line x1="174" y1="74" x2="174" y2="102" stroke="currentColor" strokeWidth="1.5" />
            <line x1="134" y1="102" x2="214" y2="102" stroke="currentColor" strokeWidth="1.5" />
            {[134, 174, 214].map((x) => (
              <line key={x} x1={x} y1="102" x2={x} y2="118" stroke="currentColor" strokeWidth="1.5" />
            ))}
            <rect x="126" y="118" width="16" height="16" fill="currentColor" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="174" cy="126" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="214" cy="126" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        );

      case 'bot19_s3_4':
        return (
          <svg viewBox="0 0 260 190" className="w-full max-w-[270px] h-auto text-zinc-700 dark:text-zinc-300 font-mono">
            {/* Axes */}
            <line x1="48" y1="152" x2="232" y2="152" stroke="currentColor" strokeWidth="1.6" />
            <line x1="48" y1="152" x2="48" y2="20" stroke="currentColor" strokeWidth="1.6" />
            {/* Tick marks */}
            {[72, 96, 120, 144, 168, 192, 216].map((x) => (
              <line key={x} x1={x} y1="152" x2={x} y2="147" stroke="currentColor" strokeWidth="1.1" />
            ))}
            {[130, 108, 86, 64, 42].map((y) => (
              <line key={y} x1="48" y1={y} x2="53" y2={y} stroke="currentColor" strokeWidth="1.1" />
            ))}
            {/* Diagonal conformer line */}
            <line x1="48" y1="152" x2="214" y2="32" stroke="currentColor" strokeWidth="2.2" />
            {/* Axis labels */}
            <text x="140" y="176" fontSize="11" textAnchor="middle" fill="currentColor">
              External level →
            </text>
            <text
              x="22"
              y="88"
              fontSize="11"
              textAnchor="middle"
              fill="currentColor"
              transform="rotate(-90, 22, 88)"
            >
              Internal level →
            </text>
          </svg>
        );

      case 'bot19_s3_5':
        return (
          <svg viewBox="0 0 240 150" className="w-full max-w-[250px] h-auto text-zinc-700 dark:text-zinc-300 font-mono">
            {[
              { w: 34, y: 16, op: 0.48 },
              { w: 58, y: 34, op: 0.32 },
              { w: 84, y: 52, op: 0.44 },
              { w: 112, y: 70, op: 0.28 },
              { w: 146, y: 88, op: 0.42 },
              { w: 184, y: 106, op: 0.22 },
            ].map((bar, idx) => (
              <rect
                key={idx}
                x={120 - bar.w / 2}
                y={bar.y}
                width={bar.w}
                height="18"
                fill="currentColor"
                fillOpacity={bar.op}
                stroke="currentColor"
                strokeWidth="1.2"
              />
            ))}
            <line x1="120" y1="14" x2="120" y2="126" stroke="currentColor" strokeWidth="1.5" />
            <text x="120" y="142" fontSize="10" textAnchor="middle" fill="currentColor" opacity="0.8">
              Age Pyramid
            </text>
          </svg>
        );

      case 'bot20_s3_14':
        return (
          <svg viewBox="0 0 310 170" className="w-full max-w-sm h-auto text-zinc-700 dark:text-zinc-300 font-mono">
            <text x="52" y="20" fontSize="11" fontWeight="600" textAnchor="middle" fill="currentColor">
              Trophic level
            </text>
            <text x="258" y="20" fontSize="11" fontWeight="600" textAnchor="middle" fill="currentColor">
              Dry weight (kg/m²)
            </text>
            {[
              { label: 'TC', val: '1.5', w: 26, y: 34, h: 30 },
              { label: 'SC', val: '11', w: 66, y: 64, h: 26 },
              { label: 'PC', val: '37', w: 108, y: 90, h: 26 },
              { label: 'PP', val: '809', w: 152, y: 116, h: 30 },
            ].map((tier) => (
              <g key={tier.label}>
                <text x="52" y={tier.y + tier.h / 2 + 4} fontSize="11" fontWeight="600" textAnchor="middle" fill="currentColor">
                  {tier.label}
                </text>
                <rect
                  x={155 - tier.w / 2}
                  y={tier.y}
                  width={tier.w}
                  height={tier.h}
                  fill="currentColor"
                  fillOpacity="0.12"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <text x="258" y={tier.y + tier.h / 2 + 4} fontSize="11" textAnchor="middle" fill="currentColor">
                  {tier.val}
                </text>
              </g>
            ))}
          </svg>
        );

      default:
        return null;
    }
  };

  const content = renderSvg();
  if (!content) return null;

  return (
    <div className="my-4 p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] flex justify-center">
      {content}
    </div>
  );
};
