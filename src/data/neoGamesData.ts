export interface ReagentRound {
  id: string;
  reactant: string;
  product: string;
  answer: string;
  options: [string, string, string, string];
  name: string;
  tip: string;
}

export interface TrendBattleRound {
  id: string;
  metric: string;
  left: string;
  right: string;
  winner: 'left' | 'right';
  isTrap: boolean;
  reason: string;
}

export type CellPhase = 'Prophase' | 'Metaphase' | 'Anaphase' | 'Telophase';

export interface PhaseRound {
  id: string;
  event: string;
  phase: CellPhase;
  division: 'Mitosis' | 'Meiosis I';
  hint: string;
}

export interface MatchPair {
  id: string;
  left: string;
  right: string;
}

export interface MatchSet {
  id: string;
  title: string;
  subject: 'Biology' | 'Chemistry';
  pairs: MatchPair[];
}

export type GateType = 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR';

export interface LogicGateLevel {
  id: string;
  gate: GateType;
  target: 0 | 1;
  initialA: 0 | 1;
  initialB: 0 | 1;
  prompt: string;
  rule: string;
}

export const REAGENT_ROUNDS: ReagentRound[] = [
  {
    id: 'rg-1',
    reactant: 'Phenol',
    product: 'Salicylaldehyde',
    answer: 'CHCl₃ + aq. NaOH',
    options: ['CHCl₃ + aq. NaOH', 'CO₂ + NaOH, H⁺', 'Zn dust, Δ', 'Br₂ / CS₂'],
    name: 'Reimer–Tiemann Reaction',
    tip: 'Introduces –CHO at the ortho position via dichlorocarbene (:CCl₂) intermediate.',
  },
  {
    id: 'rg-2',
    reactant: 'R–CONH₂',
    product: 'R–NH₂ (1° Amine)',
    answer: 'Br₂ + NaOH',
    options: ['LiAlH₄ / ether', 'Br₂ + NaOH', 'SOCl₂ / pyridine', 'NaNO₂ + HCl'],
    name: 'Hoffmann Bromamide Degradation',
    tip: 'Step-down reaction: the amine product has 1 carbon less than the amide.',
  },
  {
    id: 'rg-3',
    reactant: 'Phenol',
    product: 'Salicylic acid',
    answer: 'NaOH, then CO₂ / H⁺',
    options: ['NaOH, then CO₂ / H⁺', 'CHCl₃ + KOH', 'conc. HNO₃', 'Ac₂O / H₂SO₄'],
    name: 'Kolbe’s Reaction',
    tip: 'Phenoxide ion reacts with weak electrophile CO₂ to form ortho-hydroxybenzoic acid.',
  },
  {
    id: 'rg-4',
    reactant: 'C₆H₅N₂⁺Cl⁻',
    product: 'Chlorobenzene',
    answer: 'Cu₂Cl₂ / HCl',
    options: ['H₃PO₂ + H₂O', 'Cu₂Cl₂ / HCl', 'KI, warm', 'H₂O, warm'],
    name: 'Sandmeyer Reaction',
    tip: 'Replaces the diazonium group with –Cl, –Br, or –CN using Cu(I) salts.',
  },
  {
    id: 'rg-5',
    reactant: 'R₂C=O (Ketone)',
    product: 'R₂CH₂ (Alkane)',
    answer: 'NH₂NH₂, KOH / glycol',
    options: ['Zn–Hg / conc. HCl', 'NH₂NH₂, KOH / glycol', 'NaBH₄ / MeOH', 'PCC / CH₂Cl₂'],
    name: 'Wolff–Kishner Reduction',
    tip: 'Runs in basic medium — ideal for acid-sensitive carbonyl compounds.',
  },
  {
    id: 'rg-6',
    reactant: 'R–COCl',
    product: 'R–CHO (Aldehyde)',
    answer: 'H₂ / Pd–BaSO₄',
    options: ['H₂ / Pd–BaSO₄', 'LiAlH₄ / ether', 'KMnO₄ / H⁺', 'Na / C₂H₅OH'],
    name: 'Rosenmund Reduction',
    tip: 'Poisoned Pd catalyst prevents further reduction of the aldehyde to alcohol.',
  },
  {
    id: 'rg-7',
    reactant: '2 HCHO (no α-H)',
    product: 'CH₃OH + HCOONa',
    answer: 'conc. NaOH (50%)',
    options: ['dil. NaOH', 'conc. NaOH (50%)', 'conc. H₂SO₄', 'NaBH₄'],
    name: 'Cannizzaro Reaction',
    tip: 'Disproportionation of aldehydes lacking α-hydrogen in concentrated alkali.',
  },
  {
    id: 'rg-8',
    reactant: '2 R–X (Alkyl halide)',
    product: 'R–R (Sym. Alkane)',
    answer: '2 Na / dry ether',
    options: ['2 Na / dry ether', 'Zn / HCl', 'alc. KOH', 'aq. KOH'],
    name: 'Wurtz Reaction',
    tip: 'Couples two alkyl halides in dry ether to give higher symmetrical alkanes.',
  },
  {
    id: 'rg-9',
    reactant: 'R–NH₂ (1° Amine)',
    product: 'R–NC (Isocyanide)',
    answer: 'CHCl₃ + alc. KOH, Δ',
    options: ['NaNO₂ + HCl', 'CHCl₃ + alc. KOH, Δ', 'Br₂ + NaOH', 'CH₃COCl'],
    name: 'Carbylamine Test',
    tip: 'Foul-smelling isocyanide test given exclusively by 1° aliphatic & aromatic amines.',
  },
  {
    id: 'rg-10',
    reactant: 'Toluene (C₆H₅CH₃)',
    product: 'Benzaldehyde',
    answer: 'CrO₂Cl₂ / CS₂, H₃O⁺',
    options: ['alk. KMnO₄, Δ', 'CrO₂Cl₂ / CS₂, H₃O⁺', 'Cl₂ / FeCl₃', 'O₃ / Zn'],
    name: 'Etard Reaction',
    tip: 'Chromyl chloride oxidizes the methyl group selectively to an aldehyde.',
  },
];

export const TREND_BATTLES: TrendBattleRound[] = [
  {
    id: 'tb-1',
    metric: 'Higher 1st Ionisation Enthalpy (ΔᵢH₁)',
    left: 'Be (Z=4)',
    right: 'B (Z=5)',
    winner: 'left',
    isTrap: true,
    reason: 'Be has a fully filled 2s² subshell, harder to remove an electron than B (2p¹).',
  },
  {
    id: 'tb-2',
    metric: 'Higher 1st Ionisation Enthalpy (ΔᵢH₁)',
    left: 'N (Z=7)',
    right: 'O (Z=8)',
    winner: 'left',
    isTrap: true,
    reason: 'Nitrogen has a half-filled stable 2p³ configuration, higher ΔᵢH₁ than oxygen (2p⁴).',
  },
  {
    id: 'tb-3',
    metric: 'More Negative Electron Gain Enthalpy',
    left: 'F',
    right: 'Cl',
    winner: 'right',
    isTrap: true,
    reason: 'Tiny 2p orbital of F causes strong inter-electronic repulsion; Cl accepts e⁻ more easily.',
  },
  {
    id: 'tb-4',
    metric: 'Greater Dipole Moment (μ)',
    left: 'NH₃',
    right: 'NF₃',
    winner: 'left',
    isTrap: true,
    reason: 'In NH₃, lone-pair and N–H bond dipoles add up; in NF₃ they oppose each other.',
  },
  {
    id: 'tb-5',
    metric: 'Higher Boiling Point',
    left: 'H₂O',
    right: 'H₂S',
    winner: 'left',
    isTrap: false,
    reason: 'Strong intermolecular H-bonding in H₂O raises its boiling point to 373 K.',
  },
  {
    id: 'tb-6',
    metric: 'Larger Atomic Radius',
    left: 'B (Z=5)',
    right: 'Al (Z=13)',
    winner: 'right',
    isTrap: false,
    reason: 'Moving down Group 13 adds a new electron shell, increasing atomic radius.',
  },
  {
    id: 'tb-7',
    metric: 'More Negative Electron Gain Enthalpy',
    left: 'O',
    right: 'S',
    winner: 'right',
    isTrap: true,
    reason: 'Small 2p shell of O repels incoming electrons strongly, just like F vs Cl.',
  },
  {
    id: 'tb-8',
    metric: 'Larger Dipole Moment (μ)',
    left: 'CO₂',
    right: 'SO₂',
    winner: 'right',
    isTrap: false,
    reason: 'CO₂ is linear (bond dipoles cancel, μ = 0); SO₂ is bent so μ ≠ 0.',
  },
  {
    id: 'tb-9',
    metric: 'More Unpaired Electrons (Ground State)',
    left: 'Cr (Z=24)',
    right: 'Mn (Z=25)',
    winner: 'left',
    isTrap: true,
    reason: 'Cr is [Ar] 3d⁵ 4s¹ (6 unpaired e⁻), whereas Mn is [Ar] 3d⁵ 4s² (5 unpaired e⁻).',
  },
  {
    id: 'tb-10',
    metric: 'Higher Bond Order',
    left: 'N₂',
    right: 'O₂',
    winner: 'left',
    isTrap: false,
    reason: 'N₂ has triple bond (bond order = 3); O₂ has double bond (bond order = 2).',
  },
];

export const PHASE_SORTER_ROUNDS: PhaseRound[] = [
  {
    id: 'ps-1',
    event: 'Chromosomes align at the equatorial (metaphase) plate.',
    phase: 'Metaphase',
    division: 'Mitosis',
    hint: 'Best stage to study chromosome morphology.',
  },
  {
    id: 'ps-2',
    event: 'Crossing over occurs between non-sister chromatids (recombinase).',
    phase: 'Prophase',
    division: 'Meiosis I',
    hint: 'Happens in Pachytene substage of Prophase I.',
  },
  {
    id: 'ps-3',
    event: 'Centromeres split and sister chromatids move to opposite poles.',
    phase: 'Anaphase',
    division: 'Mitosis',
    hint: 'Remember A for Away (poles apart).',
  },
  {
    id: 'ps-4',
    event: 'Nuclear envelope reassembles around each daughter chromosome cluster.',
    phase: 'Telophase',
    division: 'Mitosis',
    hint: 'Final stage of karyokinesis before cytokinesis.',
  },
  {
    id: 'ps-5',
    event: 'Homologous chromosomes separate, while sister chromatids stay attached.',
    phase: 'Anaphase',
    division: 'Meiosis I',
    hint: 'Reduction in chromosome number happens right here (Anaphase I).',
  },
  {
    id: 'ps-6',
    event: 'Synaptonemal complex dissolves and chiasmata become visible (Diplotene).',
    phase: 'Prophase',
    division: 'Meiosis I',
    hint: 'X-shaped chiasmata are a hallmark of Prophase I.',
  },
  {
    id: 'ps-7',
    event: 'Bivalent chromosomes arrange on the equatorial plate in two parallel rows.',
    phase: 'Metaphase',
    division: 'Meiosis I',
    hint: 'Double metaphase plate is unique to Meiosis I.',
  },
  {
    id: 'ps-8',
    event: 'Chromosomes decondense and lose individuality; nucleolus, Golgi & ER reform.',
    phase: 'Telophase',
    division: 'Mitosis',
    hint: 'Exact reverse of Prophase events.',
  },
];

export const MATCH_SETS: MatchSet[] = [
  {
    id: 'ms-1',
    title: 'Root Modifications (NCERT)',
    subject: 'Biology',
    pairs: [
      { id: 'p1', left: 'Banyan', right: 'Prop roots' },
      { id: 'p2', left: 'Rhizophora', right: 'Pneumatophores' },
      { id: 'p3', left: 'Maize / Sugarcane', right: 'Stilt roots' },
      { id: 'p4', left: 'Carrot / Turnip', right: 'Storage tap root' },
    ],
  },
  {
    id: 'ms-2',
    title: 'Enzymes & Substrates',
    subject: 'Biology',
    pairs: [
      { id: 'p5', left: 'Amylase', right: 'Starch → Maltose' },
      { id: 'p6', left: 'Lipase', right: 'Fats → Fatty acids' },
      { id: 'p7', left: 'Lysozyme', right: 'Bacterial cell wall' },
      { id: 'p8', left: 'DNA Ligase', right: 'Joins Okazaki fragments' },
    ],
  },
  {
    id: 'ms-3',
    title: 'Catalysts & Processes',
    subject: 'Chemistry',
    pairs: [
      { id: 'p9', left: 'V₂O₅', right: 'Contact process (SO₃)' },
      { id: 'p10', left: 'Fe (with Mo)', right: 'Haber process (NH₃)' },
      { id: 'p11', left: 'Pt / Rh gauze', right: 'Ostwald process (HNO₃)' },
      { id: 'p12', left: 'TiCl₄ + Al(CH₃)₃', right: 'Ziegler–Natta (polythene)' },
    ],
  },
];

export const LOGIC_GATE_LEVELS: LogicGateLevel[] = [
  {
    id: 'lg-1',
    gate: 'AND',
    target: 1,
    initialA: 0,
    initialB: 1,
    prompt: 'Turn the bulb ON (Output = 1)',
    rule: 'AND outputs 1 ONLY when both A = 1 and B = 1.',
  },
  {
    id: 'lg-2',
    gate: 'OR',
    target: 0,
    initialA: 1,
    initialB: 1,
    prompt: 'Turn the bulb OFF (Output = 0)',
    rule: 'OR outputs 0 ONLY when both A = 0 and B = 0.',
  },
  {
    id: 'lg-3',
    gate: 'NOT',
    target: 1,
    initialA: 1,
    initialB: 0,
    prompt: 'Turn the bulb ON (Output = 1)',
    rule: 'NOT inverts input A: when A = 0, Output = 1.',
  },
  {
    id: 'lg-4',
    gate: 'NAND',
    target: 0,
    initialA: 0,
    initialB: 1,
    prompt: 'Turn the bulb OFF (Output = 0)',
    rule: 'NAND is NOT(AND): outputs 0 ONLY when A = 1 and B = 1.',
  },
  {
    id: 'lg-5',
    gate: 'NOR',
    target: 1,
    initialA: 1,
    initialB: 0,
    prompt: 'Turn the bulb ON (Output = 1)',
    rule: 'NOR is NOT(OR): outputs 1 ONLY when A = 0 and B = 0.',
  },
  {
    id: 'lg-6',
    gate: 'XOR',
    target: 1,
    initialA: 1,
    initialB: 1,
    prompt: 'Turn the bulb ON (Output = 1)',
    rule: 'XOR outputs 1 when inputs A and B are DIFFERENT.',
  },
];

export function evalLogicGate(gate: GateType, a: 0 | 1, b: 0 | 1): 0 | 1 {
  switch (gate) {
    case 'AND':
      return (a & b) as 0 | 1;
    case 'OR':
      return (a | b) as 0 | 1;
    case 'NOT':
      return (a === 1 ? 0 : 1);
    case 'NAND':
      return (a & b) === 1 ? 0 : 1;
    case 'NOR':
      return (a | b) === 1 ? 0 : 1;
    case 'XOR':
      return (a ^ b) as 0 | 1;
  }
}

/* ============================================================================
 * GAME 6: NCERT BALLOON SHOOTER (Sizes, Examples, Years, Graphs & Formulas)
 * Subject timers: Biology 30s · Chemistry 45s · Physics 60s
 * ============================================================================ */
export type FactSubject = 'Biology' | 'Chemistry' | 'Physics';
export type FactCategory = 'Size' | 'Example' | 'Year' | 'Graph' | 'Formula';

export interface BalloonQuestion {
  id: string;
  subject: FactSubject;
  category: FactCategory;
  question: string;
  options: [string, string, string, string];
  answer: string;
  explanation: string;
}

export const SUBJECT_TIMER_SECONDS: Record<FactSubject, number> = {
  Biology: 30,
  Chemistry: 45,
  Physics: 60,
};

export const BALLOON_QUESTIONS: BalloonQuestion[] = [
  // Biology (30s)
  {
    id: 'bl-bio-1',
    subject: 'Biology',
    category: 'Size',
    question: 'What is the approximate length of Mycoplasma (smallest living cell)?',
    options: ['0.3 μm', '3.0 μm', '10 μm', '7.0 μm'],
    answer: '0.3 μm',
    explanation: 'NCERT Class 11 Cell: Mycoplasma is only about 0.3 μm in length and lacks a cell wall.',
  },
  {
    id: 'bl-bio-2',
    subject: 'Biology',
    category: 'Size',
    question: 'Diameter of a normal human Red Blood Cell (RBC) is about:',
    options: ['7.0 μm', '2.0 μm', '15.0 μm', '0.5 μm'],
    answer: '7.0 μm',
    explanation: 'NCERT Class 11 Cell: Human RBCs are about 7.0 μm in diameter (biconcave, disc-like).',
  },
  {
    id: 'bl-bio-3',
    subject: 'Biology',
    category: 'Year',
    question: 'In which year did Watson & Crick propose the double helix model of DNA?',
    options: ['1953', '1928', '1961', '1944'],
    answer: '1953',
    explanation: 'Based on Wilkins & Franklin’s X-ray diffraction data, Watson & Crick proposed the double helix in 1953.',
  },
  {
    id: 'bl-bio-4',
    subject: 'Biology',
    category: 'Year',
    question: 'Mendel carried out hybridisation experiments on garden peas during:',
    options: ['1856–1863', '1865–1872', '1842–1849', '1900–1907'],
    answer: '1856–1863',
    explanation: 'NCERT Class 12 Genetics: Mendel worked for 7 years (1856–1863) on Pisum sativum.',
  },
  {
    id: 'bl-bio-5',
    subject: 'Biology',
    category: 'Example',
    question: 'Free-central placentation is classically found in:',
    options: ['Dianthus & Primrose', 'Mustard & Argemone', 'Pea & Bean', 'Sunflower & Marigold'],
    answer: 'Dianthus & Primrose',
    explanation: 'In free-central placentation (Dianthus, Primrose), ovules are borne on a central axis with no septa.',
  },
  {
    id: 'bl-bio-6',
    subject: 'Biology',
    category: 'Graph',
    question: 'What is the shape of the Verhulst–Pearl logistic population growth curve?',
    options: ['Sigmoid (S-shaped)', 'J-shaped', 'Straight line', 'Inverted parabola'],
    answer: 'Sigmoid (S-shaped)',
    explanation: 'Under limited resources, dN/dt = rN((K−N)/K) gives a classic S-shaped (sigmoid) curve.',
  },

  // Chemistry (45s)
  {
    id: 'bl-chem-1',
    subject: 'Chemistry',
    category: 'Formula',
    question: 'Which is the correct Arrhenius equation for rate constant k?',
    options: ['k = A·e^(−Ea/RT)', 'k = A·e^(+Ea/RT)', 'k = Ea/(A·RT)', 'k = R·T/Ea'],
    answer: 'k = A·e^(−Ea/RT)',
    explanation: 'Rate constant increases exponentially with temperature: k = A·exp(−Ea/RT).',
  },
  {
    id: 'bl-chem-2',
    subject: 'Chemistry',
    category: 'Formula',
    question: 'Nernst equation for cell EMF at 298 K is:',
    options: ['E° − (0.059/n) log Q', 'E° + (0.059/n) log Q', 'E° − (0.59/n) ln Q', 'nF·E° / RT'],
    answer: 'E° − (0.059/n) log Q',
    explanation: 'At 298 K, 2.303RT/F ≈ 0.059 V, so Ecell = E°cell − (0.059/n) log Q.',
  },
  {
    id: 'bl-chem-3',
    subject: 'Chemistry',
    category: 'Graph',
    question: 'For a 1st-order reaction, plot of log([R]₀/[R]) vs time t is:',
    options: ['Line through origin', 'Curve decreasing', 'Horizontal line', 'Parabola upward'],
    answer: 'Line through origin',
    explanation: 'log([R]₀/[R]) = (k/2.303)t passes through origin with slope k/2.303.',
  },
  {
    id: 'bl-chem-4',
    subject: 'Chemistry',
    category: 'Size',
    question: 'Which isoelectronic ion has the LARGEST ionic radius?',
    options: ['N³⁻', 'O²⁻', 'F⁻', 'Na⁺'],
    answer: 'N³⁻',
    explanation: 'All have 10 e⁻; N³⁻ has the lowest nuclear charge (+7), so its electron cloud is largest.',
  },
  {
    id: 'bl-chem-5',
    subject: 'Chemistry',
    category: 'Example',
    question: 'Which liquid pair shows POSITIVE deviation from Raoult’s law?',
    options: ['Ethanol + Acetone', 'Chloroform + Acetone', 'HNO₃ + Water', 'Phenol + Aniline'],
    answer: 'Ethanol + Acetone',
    explanation: 'Acetone breaks ethanol H-bonds, weakening A–B interactions → higher vapour pressure (+ve deviation).',
  },
  {
    id: 'bl-chem-6',
    subject: 'Chemistry',
    category: 'Year',
    question: 'In which year did Mendeleev publish his famous Periodic Law?',
    options: ['1869', '1829', '1865', '1913'],
    answer: '1869',
    explanation: 'Mendeleev published the Periodic Table in 1869; Moseley gave the Modern Periodic Law in 1913.',
  },

  // Physics (60s)
  {
    id: 'bl-phy-1',
    subject: 'Physics',
    category: 'Formula',
    question: 'Escape velocity vₑ from the surface of a planet of radius R is:',
    options: ['√(2gR)', '√(gR)', '2√(gR)', '√(gR/2)'],
    answer: '√(2gR)',
    explanation: 'vₑ = √(2GM/R) = √(2gR). For Earth, vₑ ≈ 11.2 km/s.',
  },
  {
    id: 'bl-phy-2',
    subject: 'Physics',
    category: 'Formula',
    question: 'Einstein’s photoelectric equation for stopping potential V₀ is:',
    options: ['eV₀ = hν − φ₀', 'eV₀ = hν + φ₀', 'eV₀ = φ₀ / hν', 'V₀ = hν · φ₀'],
    answer: 'eV₀ = hν − φ₀',
    explanation: 'Max KE = eV₀ = hν − φ₀ (where φ₀ is the metal’s work function).',
  },
  {
    id: 'bl-phy-3',
    subject: 'Physics',
    category: 'Graph',
    question: 'For an ideal gas at constant T, graph of P vs 1/V is a:',
    options: ['Line through origin', 'Rectangular hyperbola', 'Exponential decay', 'Circle'],
    answer: 'Line through origin',
    explanation: 'Boyle’s law: P = (nRT)·(1/V), so P vs 1/V is a straight line passing through the origin.',
  },
  {
    id: 'bl-phy-4',
    subject: 'Physics',
    category: 'Size',
    question: 'What is the Bohr radius (ground state n = 1) of a Hydrogen atom?',
    options: ['0.529 Å', '1.529 Å', '0.105 Å', '5.29 Å'],
    answer: '0.529 Å',
    explanation: 'r₁ = 0.529 Å (52.9 pm); for any orbit, rₙ = 0.529 × (n²/Z) Å.',
  },
  {
    id: 'bl-phy-5',
    subject: 'Physics',
    category: 'Size',
    question: 'Binding energy per nucleon peaks near ⁵⁶Fe at approximately:',
    options: ['8.75 MeV', '2.2 MeV', '14.6 MeV', '5.3 MeV'],
    answer: '8.75 MeV',
    explanation: 'NCERT Class 12 Nuclei: ⁵⁶Fe is the most stable nucleus with BE/A ≈ 8.75 MeV.',
  },
  {
    id: 'bl-phy-6',
    subject: 'Physics',
    category: 'Formula',
    question: 'The de Broglie wavelength λ of a particle with momentum p is:',
    options: ['h / p', 'p / h', 'h · p', 'h / p²'],
    answer: 'h / p',
    explanation: 'Wave-particle duality gives λ = h / p = h / (mv).',
  },
];

/* ============================================================================
 * GAME 7: RIVER BOAT DASH (Animated 2-Lane Steering Quiz)
 * ============================================================================ */
export interface BoatQuestion {
  id: string;
  subject: FactSubject;
  category: FactCategory;
  question: string;
  left: string;
  right: string;
  safeSide: 'left' | 'right';
  note: string;
}

export const BOAT_QUESTIONS: BoatQuestion[] = [
  {
    id: 'bt-1',
    subject: 'Biology',
    category: 'Size',
    question: 'Size of a typical bacterial cell?',
    left: '1–2 μm',
    right: '20–30 μm',
    safeSide: 'left',
    note: 'NCERT: Typical bacteria are 1–2 μm; eukaryotic cells are 10–20 μm.',
  },
  {
    id: 'bt-2',
    subject: 'Biology',
    category: 'Year',
    question: 'Discovery of cell by Robert Hooke?',
    left: '1838',
    right: '1665',
    safeSide: 'right',
    note: 'Robert Hooke observed cork cells in 1665; Schleiden (1838) proposed cell theory.',
  },
  {
    id: 'bt-3',
    subject: 'Chemistry',
    category: 'Formula',
    question: 'Unit of 1st-order rate constant k?',
    left: 's⁻¹',
    right: 'mol L⁻¹ s⁻¹',
    safeSide: 'left',
    note: '1st order = s⁻¹; Zero order = mol L⁻¹ s⁻¹.',
  },
  {
    id: 'bt-4',
    subject: 'Physics',
    category: 'Formula',
    question: 'Time period of a simple pendulum?',
    left: '2π√(g/l)',
    right: '2π√(l/g)',
    safeSide: 'right',
    note: 'T = 2π√(l/g): independent of bob mass.',
  },
  {
    id: 'bt-5',
    subject: 'Biology',
    category: 'Example',
    question: 'Example of Radial symmetry?',
    left: 'Echinoderms (adult)',
    right: 'Platyhelminthes',
    safeSide: 'left',
    note: 'Adult Echinoderms, Cnidarians & Ctenophores show radial symmetry.',
  },
  {
    id: 'bt-6',
    subject: 'Chemistry',
    category: 'Example',
    question: 'Which has a ZERO dipole moment?',
    left: 'NH₃',
    right: 'CO₂',
    safeSide: 'right',
    note: 'Linear CO₂ cancels its bond dipoles (μ = 0).',
  },
  {
    id: 'bt-7',
    subject: 'Physics',
    category: 'Graph',
    question: 'Graph of Hooke’s law (F vs x)?',
    left: 'Straight line',
    right: 'Hyperbola',
    safeSide: 'left',
    note: 'F = −kx gives a straight line within the elastic limit.',
  },
  {
    id: 'bt-8',
    subject: 'Biology',
    category: 'Graph',
    question: 'O₂–Hb dissociation curve shape?',
    left: 'J-shaped',
    right: 'Sigmoid',
    safeSide: 'right',
    note: 'Cooperative binding makes the O₂–Hb curve sigmoid (S-shaped).',
  },
  {
    id: 'bt-9',
    subject: 'Chemistry',
    category: 'Year',
    question: 'Modern Periodic Law (Moseley)?',
    left: '1913',
    right: '1869',
    safeSide: 'left',
    note: 'Moseley (1913) used X-ray spectra; Mendeleev published in 1869.',
  },
  {
    id: 'bt-10',
    subject: 'Physics',
    category: 'Size',
    question: 'Value of universal constant h?',
    left: '9.1 × 10⁻³¹',
    right: '6.63 × 10⁻³⁴ J·s',
    safeSide: 'right',
    note: 'Planck’s constant h ≈ 6.626 × 10⁻³⁴ J·s (9.1 × 10⁻³¹ kg is electron mass).',
  },
  {
    id: 'bt-11',
    subject: 'Biology',
    category: 'Example',
    question: 'Which is an example of Apocarpous gynoecium?',
    left: 'Lotus & Rose',
    right: 'Mustard & Tomato',
    safeSide: 'left',
    note: 'Free carpels = apocarpous (Lotus, Rose); fused = syncarpous (Mustard, Tomato).',
  },
  {
    id: 'bt-12',
    subject: 'Chemistry',
    category: 'Formula',
    question: 'Relationship between Kp and Kc?',
    left: 'Kc(RT)^−Δn',
    right: 'Kc(RT)^Δn',
    safeSide: 'right',
    note: 'Kp = Kc(RT)^Δn_g where Δn_g = gaseous moles (products − reactants).',
  },
  {
    id: 'bt-13',
    subject: 'Physics',
    category: 'Formula',
    question: 'SI unit of Magnetic Flux (Φ)?',
    left: 'Weber (Wb)',
    right: 'Tesla (T)',
    safeSide: 'left',
    note: 'Flux = Weber (Wb = T·m²); Field B = Tesla (T).',
  },
  {
    id: 'bt-14',
    subject: 'Chemistry',
    category: 'Size',
    question: 'Bond angle in water (H₂O)?',
    left: '107°',
    right: '104.5°',
    safeSide: 'right',
    note: '2 lone pairs push H–O–H down to 104.5° (NH₃ is 107°).',
  },
  {
    id: 'bt-15',
    subject: 'Biology',
    category: 'Year',
    question: 'Project Tiger launched in India?',
    left: '1973',
    right: '1992',
    safeSide: 'left',
    note: 'Project Tiger started in 1973; Earth Summit (Rio) was in 1992.',
  },
  {
    id: 'bt-16',
    subject: 'Physics',
    category: 'Graph',
    question: 'Zero-resistance superconductor at T < Tc?',
    left: 'High slope',
    right: 'Drops to zero',
    safeSide: 'right',
    note: 'Below critical temperature Tc, resistivity abruptly drops to 0.',
  },
];

