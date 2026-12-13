import type { ChemNode } from '../components/OrganicChemRenderer';

/**
 * HD Vector Redrawn NCERT Organic Chemistry Conversions — Part 3
 * Blocks 116–164 · Blanks (176)–(255) · Carboxylic Acids, Amines, Diazonium Salts & Alkanes
 */
export const ORGANIC_QUESTIONS_P3: Record<number, ChemNode[]> = {
  116: [
    {
      kind: 'vstep',
      top: [
        { kind: 'ring', subs: { tr: '{r:COOH}', br: '{r:COOH}' }, label: 'Phthalic acid' },
        '+ NH3',
        { kind: 'arrow', type: 'eq' },
        { kind: 'blank', num: 176 },
        { kind: 'arrow', top: 'Δ', bottom: '–2H2O' },
        { kind: 'blank', num: 177 },
      ],
      arrowTop: 'Strong heating',
      arrowBottom: '–NH3',
      bottom: [{ kind: 'blank', num: 178 }],
    },
  ],
  117: [
    'R–{r:COOH}',
    { kind: 'arrow', top: '(i) LiAlH4 / ether or B2H6', bottom: '(ii) H3O^{+}' },
    { kind: 'blank', num: 179 },
  ],
  118: [
    'R–{r:COONa}',
    { kind: 'arrow', top: 'NaOH & CaO', bottom: 'Heat' },
    { kind: 'blank', num: 180 },
  ],
  119: [
    'R–CH2–{r:COOH}',
    { kind: 'arrow', top: '(i) X2 / Red phosphorus', bottom: '(ii) H2O (X = Cl, Br)' },
    { kind: 'blank', num: 181 },
  ],
  120: [
    { kind: 'ring', subs: { t: '{r:COOH}' } },
    { kind: 'arrow', top: 'Conc. HNO3 +', bottom: 'Conc. H2SO4' },
    { kind: 'blank', num: 182 },
  ],
  121: [
    { kind: 'ring', subs: { t: '{r:COOH}' } },
    { kind: 'arrow', top: 'Br2 / FeBr3' },
    { kind: 'blank', num: 183 },
  ],
  122: [
    {
      kind: 'stack',
      rows: [
        [
          { kind: 'ring', subs: { tr: '{r:NO2}' } },
          { kind: 'arrow', top: 'H2 / Pd', bottom: 'Ethanol' },
          { kind: 'blank', num: 184 },
        ],
        [
          { kind: 'ring', subs: { tr: '{r:NO2}' } },
          { kind: 'arrow', top: 'Sn + HCl', bottom: 'or Fe + HCl' },
          { kind: 'blank', num: 185 },
        ],
      ],
    },
  ],
  123: [
    'R{r:NH2}',
    { kind: 'arrow', top: 'RX' },
    { kind: 'blank', num: 186 },
    { kind: 'arrow', top: 'RX' },
    { kind: 'blank', num: 187 },
    { kind: 'arrow', top: 'RX' },
    { kind: 'blank', num: 188 },
  ],
  124: [
    { kind: 'struct', id: 'ammonolysis-salt' },
    { kind: 'arrow' },
    { kind: 'blank', num: 189 },
  ],
  125: [
    'R–{r:C≡N}',
    { kind: 'arrow', top: 'H2 / Ni', bottom: 'or Na(Hg)/C2H5OH' },
    { kind: 'blank', num: 190 },
  ],
  126: [
    'R–{r:CONH2}',
    { kind: 'arrow', top: '(i) LiAlH4', bottom: '(ii) H2O' },
    { kind: 'blank', num: 191 },
  ],
  127: [
    {
      kind: 'stack',
      rows: [
        [
          { kind: 'struct', id: 'phthalimide', label: 'Phthalimide' },
          { kind: 'arrow', top: 'KOH' },
          { kind: 'blank', num: 192 },
          { kind: 'arrow', top: 'R–X' },
          { kind: 'blank', num: 193 },
        ],
        [
          { kind: 'struct', id: 'n-alkyl-phthalimide', label: 'N-Alkylphthalimide' },
          { kind: 'arrow', top: 'NaOH (aq)' },
          { kind: 'blank', num: 194 },
        ],
      ],
    },
  ],
  128: [
    'R–{r:CONH2} + {g:Br2} + 4NaOH',
    { kind: 'arrow' },
    { kind: 'blank', num: 195 },
  ],
  129: [
    {
      kind: 'stack',
      rows: [
        [
          { kind: 'labeled', formula: 'C2H5–{r:NH2}', label: 'Ethanamine' },
          '+ CH3–{r:CO}–{g:Cl}',
          { kind: 'arrow', top: 'Base' },
          { kind: 'blank', num: 196 },
        ],
        [
          { kind: 'labeled', formula: '(C2H5)2{r:NH}', label: 'N-Ethylethanamine' },
          '+ CH3–{r:CO}–{g:Cl}',
          { kind: 'arrow', top: 'Base' },
          { kind: 'blank', num: 197 },
        ],
      ],
    },
  ],
  130: [
    { kind: 'labeled', formula: 'C6H5–{r:NH2}', label: 'Benzenamine' },
    '+',
    { kind: 'labeled', formula: '(CH3{r:CO})2O', label: 'Ethanoic anhydride' },
    { kind: 'arrow' },
    { kind: 'blank', num: 198 },
  ],
  131: [
    'R–{r:NH2} + CH{g:Cl3} + 3KOH',
    { kind: 'arrow', top: 'Heat' },
    { kind: 'blank', num: 199 },
  ],
  132: [
    'R–{r:NH2} + HNO2',
    { kind: 'arrow', top: 'NaNO2 + HCl' },
    { kind: 'blank', num: 200 },
    { kind: 'arrow', top: 'H2O' },
    { kind: 'blank', num: 201 },
  ],
  133: [
    { kind: 'labeled', formula: 'C6H5–{r:NH2}', label: 'Aniline' },
    { kind: 'arrow', top: 'NaNO2 + 2HCl', bottom: '273–278 K' },
    { kind: 'blank', num: 202 },
  ],
  134: [
    { kind: 'struct', id: 'benzenesulphonyl-cl' },
    '+ H2{r:N}–C2H5',
    { kind: 'arrow' },
    { kind: 'blank', num: 203 },
  ],
  135: [
    { kind: 'struct', id: 'benzenesulphonyl-cl' },
    '+ H{r:N}(C2H5)2',
    { kind: 'arrow' },
    { kind: 'blank', num: 204 },
  ],
  136: [
    { kind: 'ring', subs: { t: '{r:NH2}' }, label: 'Aniline' },
    '+ 3{g:Br2}',
    { kind: 'arrow', top: 'Br2 / H2O' },
    { kind: 'blank', num: 205 },
  ],
  137: [
    { kind: 'ring', subs: { t: '{r:NH2}' }, label: 'Aniline' },
    { kind: 'arrow', top: '(CH3CO)2O', bottom: 'Pyridine' },
    { kind: 'blank', num: 206 },
    { kind: 'arrow', top: 'Br2', bottom: 'CH3COOH' },
    { kind: 'blank', num: 207 },
    { kind: 'arrow', top: 'OH^{-} or H^{+}' },
    { kind: 'blank', num: 208 },
  ],
  138: [
    { kind: 'ring', subs: { t: '{r:NH2}' }, label: 'Aniline' },
    { kind: 'arrow', top: 'HNO3, H2SO4', bottom: '288 K' },
    { kind: 'blank', num: 209 },
  ],
  139: [
    { kind: 'ring', subs: { t: '{r:NH2}' }, label: 'Aniline' },
    { kind: 'arrow', top: '(CH3CO)2O', bottom: 'Pyridine' },
    { kind: 'blank', num: 210 },
    { kind: 'arrow', top: 'HNO3, H2SO4', bottom: '288 K' },
    { kind: 'blank', num: 211 },
    { kind: 'arrow', top: 'OH^{-} or H^{+}' },
    { kind: 'blank', num: 212 },
  ],
  140: [
    { kind: 'ring', subs: { t: '{r:NH2}' }, label: 'Aniline' },
    { kind: 'arrow', top: 'H2SO4' },
    { kind: 'blank', num: 213 },
    { kind: 'arrow', top: '453–473 K' },
    { kind: 'blank', num: 214 },
  ],
  141: [
    'C6H5{r:NH2} + NaNO2 + 2H{g:Cl}',
    { kind: 'arrow', top: '273–278 K' },
    { kind: 'blank', num: 215 },
  ],
  142: [
    'Ar{r:N2^{+}}{g:X^{-}}',
    {
      kind: 'branch',
      branches: [
        { top: 'Cu2Cl2 / HCl', target: [{ kind: 'blank', num: 216 }] },
        { top: 'Cu2Br2 / HBr', target: [{ kind: 'blank', num: 217 }] },
        { top: 'CuCN / KCN', target: [{ kind: 'blank', num: 218 }] },
      ],
    },
  ],
  143: [
    'Ar{r:N2^{+}}{g:X^{-}}',
    {
      kind: 'branch',
      branches: [
        { top: 'Cu / HCl', target: [{ kind: 'blank', num: 219 }] },
        { top: 'Cu / HBr', target: [{ kind: 'blank', num: 220 }] },
      ],
    },
  ],
  144: [
    'Ar{r:N2^{+}}{g:Cl^{-}} + K{g:I}',
    { kind: 'arrow' },
    { kind: 'blank', num: 221 },
  ],
  145: [
    'Ar{r:N2^{+}}{g:Cl^{-}} + HBF4',
    { kind: 'arrow' },
    { kind: 'blank', num: 222 },
    { kind: 'arrow', top: 'Δ' },
    { kind: 'blank', num: 223 },
  ],
  146: [
    {
      kind: 'stack',
      rows: [
        ['Ar{r:N2^{+}}{g:Cl^{-}} + H3PO2 + H2O', { kind: 'arrow' }, { kind: 'blank', num: 224 }],
        ['Ar{r:N2^{+}}{g:Cl^{-}} + CH3CH2OH', { kind: 'arrow' }, { kind: 'blank', num: 225 }],
      ],
    },
  ],
  147: [
    'Ar{r:N2^{+}}{g:Cl^{-}} + H2O',
    { kind: 'arrow' },
    { kind: 'blank', num: 226 },
  ],
  148: [
    { kind: 'ring', subs: { t: '{r:N2^{+}}{g:Cl^{-}}' } },
    '+',
    { kind: 'labeled', formula: 'HBF4', label: 'Fluoroboric acid' },
    { kind: 'arrow' },
    { kind: 'blank', num: 227 },
    { kind: 'arrow', top: 'NaNO2', bottom: 'Cu, Δ' },
    { kind: 'blank', num: 228 },
  ],
  149: [
    {
      kind: 'stack',
      rows: [
        [
          { kind: 'ring', orientation: 'horizontal', rightGroup: '{r:N≡N^{+}}{g:Cl^{-}}' },
          '+',
          { kind: 'ring', orientation: 'horizontal', leftGroup: 'H', rightGroup: '{r:OH}' },
          { kind: 'arrow', top: 'OH^{-}' },
          { kind: 'blank', num: 229 },
        ],
        [
          { kind: 'ring', orientation: 'horizontal', rightGroup: '{r:N≡N^{+}}{g:Cl^{-}}' },
          '+',
          { kind: 'ring', orientation: 'horizontal', leftGroup: 'H', rightGroup: '{r:NH2}' },
          { kind: 'arrow', top: 'H^{+}' },
          { kind: 'blank', num: 230 },
        ],
      ],
    },
  ],
  150: [
    { kind: 'labeled', formula: 'NH4CNO', label: 'Ammonium cyanate' },
    { kind: 'arrow', top: 'Heat' },
    { kind: 'blank', num: 231 },
  ],
  151: [
    {
      kind: 'stack',
      rows: [
        [
          { kind: 'labeled', formula: 'CH2=CH2 + H2', label: 'Ethene' },
          { kind: 'arrow', top: 'Pt/Pd/Ni' },
          { kind: 'blank', num: 232 },
        ],
        [
          { kind: 'labeled', formula: 'CH3–CH=CH2 + H2', label: 'Propene' },
          { kind: 'arrow', top: 'Pt/Pd/Ni' },
          { kind: 'blank', num: 233 },
        ],
        [
          { kind: 'labeled', formula: 'CH3–C≡C–H + 2H2', label: 'Propyne' },
          { kind: 'arrow', top: 'Pt/Pd/Ni' },
          { kind: 'blank', num: 234 },
        ],
      ],
    },
  ],
  152: [
    { kind: 'labeled', formula: 'CH3–{g:Cl} + H2', label: 'Chloromethane' },
    { kind: 'arrow', top: 'Zn, H^{+}' },
    { kind: 'blank', num: 235 },
  ],
  153: [
    {
      kind: 'stack',
      rows: [
        [
          { kind: 'labeled', formula: 'C2H5–{g:Cl} + H2', label: 'Chloroethane' },
          { kind: 'arrow', top: 'Zn, H^{+}' },
          { kind: 'blank', num: 236 },
        ],
        [
          { kind: 'labeled', formula: 'CH3CH2CH2{g:Cl} + H2', label: '1-Chloropropane' },
          { kind: 'arrow', top: 'Zn, H^{+}' },
          { kind: 'blank', num: 237 },
        ],
      ],
    },
  ],
  154: [
    {
      kind: 'stack',
      rows: [
        [
          { kind: 'labeled', formula: 'CH3{g:Br} + 2Na + {g:Br}CH3', label: 'Bromomethane' },
          { kind: 'arrow', top: 'dry ether' },
          { kind: 'blank', num: 238 },
        ],
        [
          { kind: 'labeled', formula: 'C2H5{g:Br} + 2Na + {g:Br}C2H5', label: 'Bromoethane' },
          { kind: 'arrow', top: 'dry ether' },
          { kind: 'blank', num: 239 },
        ],
      ],
    },
  ],
  155: [
    { kind: 'labeled', formula: 'CH3{r:COO^{-}}Na^{+} + NaOH', label: 'Sodium ethanoate' },
    { kind: 'arrow', top: 'CaO', bottom: 'Δ' },
    { kind: 'blank', num: 240 },
  ],
  156: [
    {
      kind: 'vstep',
      top: [{ kind: 'labeled', formula: '2CH3{r:COO^{-}}Na^{+} + 2H2O', label: 'Sodium acetate' }],
      arrowTop: 'Electrolysis',
      bottom: [{ kind: 'blank', num: 241 }],
    },
  ],
  157: [
    {
      kind: 'stack',
      rows: [
        ['CH4 + {g:Cl2}', { kind: 'arrow', top: 'hν' }, { kind: 'blank', num: 242 }],
        ['CH3{g:Cl} + {g:Cl2}', { kind: 'arrow', top: 'hν' }, { kind: 'blank', num: 243 }],
        ['CH2{g:Cl2} + {g:Cl2}', { kind: 'arrow', top: 'hν' }, { kind: 'blank', num: 244 }],
        ['CH{g:Cl3} + {g:Cl2}', { kind: 'arrow', top: 'hν' }, { kind: 'blank', num: 245 }],
      ],
    },
  ],
  158: [
    'CH3–CH3 + {g:Cl2}',
    { kind: 'arrow', top: 'hν' },
    { kind: 'blank', num: 246 },
  ],
  159: [
    {
      kind: 'stack',
      rows: [
        ['CH4 + {g:I2}', { kind: 'arrow', type: 'eq' }, { kind: 'blank', num: 247 }],
        ['HIO3 + 5H{g:I}', { kind: 'arrow' }, { kind: 'blank', num: 248 }],
      ],
    },
  ],
  160: [
    'C_{n}H_{2n+2} + ((3n+1)/2)O2',
    { kind: 'arrow' },
    { kind: 'blank', num: 249 },
  ],
  161: ['CH4(g) + 2O2(g)', { kind: 'arrow' }, { kind: 'blank', num: 250 }],
  162: ['C4H10(g) + (13/2)O2(g)', { kind: 'arrow' }, { kind: 'blank', num: 251 }],
  163: [
    'CH4(g) + O2(g)',
    { kind: 'arrow', top: 'Incomplete', bottom: 'combustion' },
    { kind: 'blank', num: 252 },
  ],
  164: [
    {
      kind: 'stack',
      rows: [
        ['2CH4 + O2', { kind: 'arrow', top: 'Cu / 523 K / 100 atm' }, { kind: 'blank', num: 253 }],
        ['CH4 + O2', { kind: 'arrow', top: 'Mo2O3', bottom: 'Δ' }, { kind: 'blank', num: 254 }],
        ['2CH3CH3 + 3O2', { kind: 'arrow', top: '(CH3COO)2Mn', bottom: 'Δ' }, { kind: 'blank', num: 255 }],
      ],
    },
  ],
};

export const ORGANIC_ANSWERS_P3: Record<number, ChemNode[]> = {
  176: [{ kind: 'ring', subs: { tr: '{r:COO^{-}NH4^{+}}', br: '{r:COO^{-}NH4^{+}}' }, label: 'Ammonium phthalate' }],
  177: [{ kind: 'ring', subs: { tr: '{r:CONH2}', br: '{r:CONH2}' }, label: 'Phthalamide' }],
  178: [{ kind: 'struct', id: 'phthalimide', label: 'Phthalimide' }],
  179: ['R–{r:CH2OH}'],
  180: ['R–H + Na2CO3'],
  181: [{ kind: 'labeled', formula: 'R–CH({g:X})–{r:COOH}', label: 'α-Halocarboxylic acid (X = Cl, Br)' }],
  182: [{ kind: 'ring', subs: { t: '{r:COOH}', br: '{r:NO2}' }, label: 'm-Nitrobenzoic acid' }],
  183: [{ kind: 'ring', subs: { t: '{r:COOH}', br: '{g:Br}' }, label: 'm-Bromobenzoic acid' }],
  184: [{ kind: 'ring', subs: { tr: '{r:NH2}' }, label: 'Aniline' }],
  185: [{ kind: 'ring', subs: { tr: '{r:NH2}' }, label: 'Aniline' }],
  186: [{ kind: 'labeled', formula: 'R2{r:NH}', label: '(2° Amine)' }],
  187: [{ kind: 'labeled', formula: 'R3{r:N}', label: '(3° Amine)' }],
  188: [{ kind: 'labeled', formula: 'R4{r:N^{+}}{g:X^{-}}', label: 'Quaternary ammonium salt' }],
  189: ['R–{r:NH2} + H2O + Na^{+}{g:X^{-}}'],
  190: ['R–CH2–{r:NH2}'],
  191: ['R–CH2–{r:NH2}'],
  192: [{ kind: 'struct', id: 'k-phthalimide', label: 'Potassium phthalimide' }],
  193: [{ kind: 'struct', id: 'n-alkyl-phthalimide', label: 'N-Alkylphthalimide' }],
  194: [{ kind: 'struct', id: 'disodium-phthalate', label: 'Disodium phthalate + 1° amine' }],
  195: ['R–{r:NH2} + Na2CO3 + 2Na{g:Br} + 2H2O'],
  196: [{ kind: 'labeled', formula: 'C2H5–{r:NH}–{r:CO}–CH3 + H{g:Cl}', label: 'N-Ethylethanamide' }],
  197: [{ kind: 'labeled', formula: '(C2H5)2{r:N}–{r:CO}–CH3 + H{g:Cl}', label: 'N,N-Diethylethanamide' }],
  198: [{ kind: 'labeled', formula: 'C6H5–{r:NH}–{r:CO}–CH3 + CH3{r:COOH}', label: 'N-Phenylethanamide (Acetanilide)' }],
  199: [{ kind: 'labeled', formula: 'R–{r:NC} + 3KCl + 3H2O', label: 'Alkyl isocyanide (Carbylamine)' }],
  200: ['[R–{r:N2^{+}}{g:Cl^{-}}]'],
  201: ['R{r:OH} + N2 + H{g:Cl}'],
  202: [{ kind: 'labeled', formula: 'C6H5–{r:N2^{+}}{g:Cl^{-}} + NaCl + 2H2O', label: 'Benzenediazonium chloride' }],
  203: [{ kind: 'struct', id: 'ethyl-sulphonamide', label: 'N-Ethylbenzenesulphonamide (soluble in alkali)' }],
  204: [{ kind: 'struct', id: 'diethyl-sulphonamide', label: 'N,N-Diethylbenzenesulphonamide (insoluble in alkali)' }],
  205: [
    {
      kind: 'ring',
      subs: { t: '{r:NH2}', tr: '{g:Br}', b: '{g:Br}', tl: '{g:Br}' },
      suffix: '+ 3HBr',
      label: '2,4,6-Tribromoaniline',
    },
  ],
  206: [{ kind: 'struct', id: 'acetanilide-2d', label: 'Acetanilide' }],
  207: [{ kind: 'struct', id: 'p-bromoacetanilide', label: 'p-Bromoacetanilide (Major)' }],
  208: [{ kind: 'ring', subs: { t: '{r:NH2}', b: '{g:Br}' }, label: '4-Bromoaniline' }],
  209: [
    { kind: 'ring', subs: { t: '{r:NH2}', b: '{r:NO2}' }, label: 'p-Nitroaniline', sublabel: '(51%)' },
    '+',
    { kind: 'ring', subs: { t: '{r:NH2}', br: '{r:NO2}' }, label: 'm-Nitroaniline', sublabel: '(47%)' },
    '+',
    { kind: 'ring', subs: { t: '{r:NH2}', tr: '{r:NO2}' }, label: 'o-Nitroaniline', sublabel: '(2%)' },
  ],
  210: [{ kind: 'ring', subs: { t: '{r:NHCOCH3}' }, label: 'Acetanilide' }],
  211: [{ kind: 'ring', subs: { t: '{r:NHCOCH3}', b: '{r:NO2}' }, label: 'p-Nitroacetanilide' }],
  212: [{ kind: 'ring', subs: { t: '{r:NH2}', b: '{r:NO2}' }, label: 'p-Nitroaniline' }],
  213: [{ kind: 'ring', subs: { t: '{r:NH3^{+}}HSO4^{-}' }, label: 'Anilinium hydrogensulphate' }],
  214: [{ kind: 'struct', id: 'sulphanilic-zwitter' }],
  215: ['C6H5{r:N2^{+}}{g:Cl^{-}} + NaCl + 2H2O'],
  216: ['Ar{g:Cl} + N2'],
  217: ['Ar{g:Br} + N2'],
  218: ['Ar{r:CN} + N2'],
  219: ['Ar{g:Cl} + N2 + Cu{g:X}'],
  220: ['Ar{g:Br} + N2 + Cu{g:X}'],
  221: ['Ar{g:I} + KCl + N2'],
  222: ['Ar–{r:N2^{+}}{g:BF4^{-}}'],
  223: ['Ar–{g:F} + {r:BF3} + {r:N2}'],
  224: ['ArH + N2 + H3PO3 + H{g:Cl}'],
  225: ['ArH + N2 + CH3{r:CHO} + H{g:Cl}'],
  226: ['Ar{r:OH} + N2 + H{g:Cl}'],
  227: [{ kind: 'ring', subs: { t: '{r:N2^{+}}BF4^{-}' } }],
  228: [{ kind: 'ring', subs: { t: '{r:NO2}' }, suffix: '+ N2 + NaBF4', label: 'Nitrobenzene' }],
  229: [{ kind: 'struct', id: 'p-hydroxyazobenzene', label: 'p-Hydroxyazobenzene (orange dye)' }],
  230: [{ kind: 'struct', id: 'p-aminoazobenzene', label: 'p-Aminoazobenzene (yellow dye)' }],
  231: [{ kind: 'labeled', formula: 'NH2{r:CO}NH2', label: 'Urea' }],
  232: [{ kind: 'labeled', formula: 'CH3–CH3', label: 'Ethane' }],
  233: [{ kind: 'labeled', formula: 'CH3–CH2–CH3', label: 'Propane' }],
  234: [{ kind: 'labeled', formula: 'CH3–CH2–CH3', label: 'Propane' }],
  235: [{ kind: 'labeled', formula: 'CH4 + H{g:Cl}', label: 'Methane' }],
  236: [{ kind: 'labeled', formula: 'C2H6 + H{g:Cl}', label: 'Ethane' }],
  237: [{ kind: 'labeled', formula: 'CH3CH2CH3 + H{g:Cl}', label: 'Propane' }],
  238: [{ kind: 'labeled', formula: 'CH3–CH3 + 2Na{g:Br}', label: 'Ethane' }],
  239: [{ kind: 'labeled', formula: 'C2H5–C2H5 + 2Na{g:Br}', label: 'n-Butane' }],
  240: ['CH4 + Na2CO3'],
  241: ['CH3–CH3 + 2CO2 + H2 + 2NaOH'],
  242: [{ kind: 'labeled', formula: 'CH3{g:Cl} + H{g:Cl}', label: 'Chloromethane' }],
  243: [{ kind: 'labeled', formula: 'CH2{g:Cl2} + H{g:Cl}', label: 'Dichloromethane' }],
  244: [{ kind: 'labeled', formula: 'CH{g:Cl3} + H{g:Cl}', label: 'Trichloromethane' }],
  245: [{ kind: 'labeled', formula: 'C{g:Cl4} + H{g:Cl}', label: 'Tetrachloromethane' }],
  246: [{ kind: 'labeled', formula: 'CH3–CH2{g:Cl} + H{g:Cl}', label: 'Chloroethane' }],
  247: ['CH3{g:I} + H{g:I}'],
  248: ['3{g:I2} + 3H2O'],
  249: ['nCO2 + (n + 1)H2O'],
  250: ['CO2(g) + 2H2O(l)'],
  251: ['4CO2(g) + 5H2O(l)'],
  252: [{ kind: 'labeled', formula: 'C(s) + 2H2O(l)', label: 'Carbon black' }],
  253: [{ kind: 'labeled', formula: '2CH3{r:OH}', label: 'Methanol' }],
  254: [{ kind: 'labeled', formula: 'H{r:CHO} + H2O', label: 'Methanal' }],
  255: [{ kind: 'labeled', formula: '2CH3{r:COOH} + 2H2O', label: 'Ethanoic acid' }],
};
