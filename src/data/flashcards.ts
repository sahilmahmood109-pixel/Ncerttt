import { CHAPTER_BY_ID, QUESTION_BY_ID } from './index';
import { ClassLevel, SubjectId, UserProgressState } from '../types/ncert';

export type FlashcardDeckSubject =
  | SubjectId
  | 'mistakes'
  | 'bookmarks';

export interface FlashcardItem {
  id: string;
  subject: SubjectId;
  classLevel: ClassLevel;
  chapterCode: string;
  chapterTitle: string;
  linkedChapterId?: string;
  category: 'Formula' | 'NCERT Table' | 'Scientist & Year' | 'Exception / Fact' | 'Mistake Review' | 'Bookmarked';
  frontPrompt: string;
  backAnswer: string;
  formulaOrEquation?: string;
  memoryTip?: string;
  ncertRef: string;
}

export const CURATED_NCERT_FLASHCARDS: FlashcardItem[] = [
  // CHEMISTRY — Mole Concept & Physical / Inorganic / Organic High-Yield Cards
  {
    id: 'fc-chem-01',
    subject: 'chemistry',
    classLevel: 'Class XI',
    chapterCode: '01',
    chapterTitle: 'Some Basic Concepts of Chemistry',
    linkedChapterId: 'chem-ch1',
    category: 'Formula',
    frontPrompt:
      'What are the three universal formulas to calculate the number of moles (n) for any substance?',
    backAnswer:
      '1) From Given Mass: n = Given Mass (w) / Molar Mass (M)\n2) From Number of Particles: n = N / N_A (where N_A = 6.022 × 10²³ mol⁻¹)\n3) From Gas Volume at STP (273.15 K, 1 bar): n = V_STP (in L) / 22.7 L',
    formulaOrEquation: 'n = w / M = N / 6.022×10²³ = V_STP(L) / 22.7',
    memoryTip:
      'Modern IUPAC STP (1 bar, 273.15 K) par molar volume 22.7 L hota hai; 1 atm old STP par 22.4 L.',
    ncertRef: 'Class XI Chemistry · Ch 1, p. 18',
  },
  {
    id: 'fc-chem-02',
    subject: 'chemistry',
    classLevel: 'Class XI',
    chapterCode: '01',
    chapterTitle: 'Some Basic Concepts of Chemistry',
    linkedChapterId: 'chem-ch1',
    category: 'Formula',
    frontPrompt:
      'How do you quickly identify the Limiting Reagent (LR) in a balanced chemical reaction?',
    backAnswer:
      'Divide each reactant’s initial moles by its stoichiometric coefficient (Initial Moles / Stoichiometric Coefficient). The reactant with the smallest ratio is the Limiting Reagent and decides the amount of product formed.',
    formulaOrEquation: 'LR = min( n_initial / Stoichiometric Coefficient )',
    memoryTip:
      'Jiska (Mole / Coeff) ratio sabse chhota hota hai, wahi Limiting Reagent (LR) hota hai!',
    ncertRef: 'Class XI Chemistry · Ch 1, p. 20',
  },
  {
    id: 'fc-chem-03',
    subject: 'chemistry',
    classLevel: 'Class XI',
    chapterCode: '01',
    chapterTitle: 'Some Basic Concepts of Chemistry',
    linkedChapterId: 'chem-ch1',
    category: 'Exception / Fact',
    frontPrompt:
      'Which concentration terms are temperature-INDEPENDENT and why?',
    backAnswer:
      'Molality (m), Mole Fraction (x), and Mass Percentage (% w/w) are independent of temperature because they depend only on mass, whereas Molarity (M) changes with temperature because solution volume expands or contracts.',
    formulaOrEquation: 'm = moles of solute / mass of solvent (in kg)',
    memoryTip:
      'Jisme Volume aata hai (Molarity, % w/v) woh Temperature par depend karta hai; jisme sirf Mass hai woh Temperature-independent hai.',
    ncertRef: 'Class XI Chemistry · Ch 1, p. 23',
  },
  {
    id: 'fc-chem-04',
    subject: 'chemistry',
    classLevel: 'Class XI',
    chapterCode: '01',
    chapterTitle: 'Some Basic Concepts of Chemistry',
    linkedChapterId: 'chem-ch1',
    category: 'Formula',
    frontPrompt:
      'What is the direct relation between Molarity (M), Molality (m), Density of solution (d in g/mL), and Molar Mass of solute (M₂)?',
    backAnswer:
      'Molality (m) can be calculated directly from Molarity (M) and solution density (d in g/mL) using the relation below:',
    formulaOrEquation: 'm = (1000 × M) / (1000 × d − M × M₂)',
    memoryTip:
      'Dilute aqueous solution ke liye jab density ≈ 1 g/mL ho, tab Molarity aur Molality almost barabar hote hain.',
    ncertRef: 'Class XI Chemistry · Ch 1, p. 24',
  },
  {
    id: 'fc-chem-05',
    subject: 'chemistry',
    classLevel: 'Class XI',
    chapterCode: '01',
    chapterTitle: 'Some Basic Concepts of Chemistry',
    linkedChapterId: 'chem-ch1',
    category: 'NCERT Table',
    frontPrompt:
      'What are the average atomic masses of Chlorine (³⁵Cl & ³⁷Cl) and Boron (¹⁰B & ¹¹B) based on their natural isotopic abundances?',
    backAnswer:
      '• Chlorine: ³⁵Cl (75% or 3 parts) and ³⁷Cl (25% or 1 part) → Average Atomic Mass = 35.5 u\n• Boron: ¹⁰B (19.9%) and ¹¹B (80.1%) → Average Atomic Mass = 10.8 u',
    formulaOrEquation: 'M_avg = (Σ % abundance × isotopic mass) / 100',
    memoryTip: 'Chlorine 3:1 ratio mein hota hai → (35×3 + 37×1)/4 = 35.5 u.',
    ncertRef: 'Class XI Chemistry · Ch 1, p. 17',
  },

  // BOTANY — High-Yield NCERT Tables, Scientists & Facts
  {
    id: 'fc-bot-01',
    subject: 'botany',
    classLevel: 'Class XI',
    chapterCode: '01',
    chapterTitle: 'The Living World',
    linkedChapterId: 'bot-ch1',
    category: 'Exception / Fact',
    frontPrompt:
      'Which properties are defining features of all living organisms without any exception, and which ones are NOT defining properties?',
    backAnswer:
      '• Defining Properties (no exceptions): Cellular organization, Metabolism, and Consciousness (Self-consciousness in humans).\n• NOT Defining Properties: Growth (mountains/boulders grow by accumulation) and Reproduction (mules, sterile worker bees, infertile human couples do not reproduce).',
    memoryTip:
      'Growth aur Reproduction mein exceptions hain; Metabolism aur Consciousness 100% defining features hain.',
    ncertRef: 'Class XI Biology · Ch 1, p. 4–5',
  },
  {
    id: 'fc-bot-02',
    subject: 'botany',
    classLevel: 'Class XI',
    chapterCode: '02',
    chapterTitle: 'Biological Classification',
    linkedChapterId: 'bot-ch2',
    category: 'Scientist & Year',
    frontPrompt:
      'In which year did R.H. Whittaker propose the Five Kingdom Classification, and what were his 5 main criteria?',
    backAnswer:
      'Proposed in 1969. The 5 criteria were:\n1) Cell structure (Prokaryotic vs Eukaryotic)\n2) Body organization (Unicellular vs Multicellular)\n3) Mode of nutrition (Autotrophic vs Heterotrophic)\n4) Reproduction\n5) Phylogenetic relationships',
    memoryTip: 'Whittaker 1969: Cell, Body, Nutrition, Reproduction, Phylogeny.',
    ncertRef: 'Class XI Biology · Ch 2, p. 17',
  },
  {
    id: 'fc-bot-03',
    subject: 'botany',
    classLevel: 'Class XI',
    chapterCode: '03',
    chapterTitle: 'Plant Kingdom',
    linkedChapterId: 'bot-ch3',
    category: 'NCERT Table',
    frontPrompt:
      'Compare the stored food, major pigments, and cell wall composition of Chlorophyceae, Phaeophyceae, and Rhodophyceae.',
    backAnswer:
      '• Chlorophyceae (Green): Chl a, b · Stored food: Starch (pyrenoids) · Wall: Cellulose\n• Phaeophyceae (Brown): Chl a, c, Fucoxanthin · Stored food: Mannitol & Laminarin · Wall: Cellulose + Algin\n• Rhodophyceae (Red): Chl a, d, r-Phycoerythrin · Stored food: Floridean starch · Wall: Cellulose, Pectin & Polysulphate esters',
    memoryTip:
      'Pigments: Green (a,b), Brown (a,c + Fucoxanthin), Red (a,d + Phycoerythrin). Red algae lacks flagella completely!',
    ncertRef: 'Class XI Biology · Ch 3, Table 3.1, p. 33',
  },
  {
    id: 'fc-bot-04',
    subject: 'botany',
    classLevel: 'Class XI',
    chapterCode: '06',
    chapterTitle: 'Cell: The Unit of Life',
    linkedChapterId: 'bot-ch6',
    category: 'Scientist & Year',
    frontPrompt:
      'Who proposed the Fluid Mosaic Model of the plasma membrane, in which year, and how is membrane fluidity measured?',
    backAnswer:
      'Proposed by Singer and Nicolson in 1972. According to this model, the quasi-fluid nature of lipids enables lateral movement of proteins within the overall bilayer; this ability to move within the membrane is measured as its fluidity.',
    memoryTip: '1972 Singer & Nicolson: Protein icebergs in a sea of lipids.',
    ncertRef: 'Class XI Biology · Ch 8, p. 131–132',
  },
  {
    id: 'fc-bot-05',
    subject: 'botany',
    classLevel: 'Class XII',
    chapterCode: '15',
    chapterTitle: 'Principles of Inheritance and Variation',
    linkedChapterId: 'bot-ch15',
    category: 'NCERT Table',
    frontPrompt:
      'What are the phenotypic ratios for Incomplete Dominance (F₂), Monohybrid Cross (F₂), Dihybrid Cross (F₂), and Test Cross?',
    backAnswer:
      '• Monohybrid F₂ Phenotypic Ratio = 3 : 1 (Genotypic = 1 : 2 : 1)\n• Incomplete Dominance (Snapdragon / Antirrhinum) F₂ = 1 : 2 : 1 (both phenotypic & genotypic match!)\n• Dihybrid F₂ Phenotypic Ratio = 9 : 3 : 3 : 1\n• Monohybrid Test Cross = 1 : 1 · Dihybrid Test Cross = 1 : 1 : 1 : 1',
    memoryTip:
      'Incomplete dominance (Dog flower / Mirabilis jalapa) mein Phenotypic aur Genotypic ratio dono 1:2:1 hote hain.',
    ncertRef: 'Class XII Biology · Ch 5, p. 76–80',
  },
  {
    id: 'fc-bot-06',
    subject: 'botany',
    classLevel: 'Class XII',
    chapterCode: '16',
    chapterTitle: 'Molecular Basis of Inheritance',
    linkedChapterId: 'bot-ch16',
    category: 'Scientist & Year',
    frontPrompt:
      'State Chargaff’s Rule for double-stranded DNA and the pitch, base-pair count per turn, and rise per base pair of B-DNA.',
    backAnswer:
      '• Chargaff’s Rule: For dsDNA, [A] = [T] and [G] = [C], so Purines (A+G) = Pyrimidines (T+C), and (A+T)/(G+C) is constant for a given species.\n• B-DNA Helix: Pitch = 3.4 nm (34 Å), 10 bp per turn, distance between adjacent bp = 0.34 nm (3.4 Å).',
    formulaOrEquation: 'A + G = T + C   |   Pitch = 3.4 nm (10 bp/turn)',
    memoryTip: 'ssDNA aur RNA par Chargaff rule apply NAHI hota!',
    ncertRef: 'Class XII Biology · Ch 6, p. 97–98',
  },

  // ZOOLOGY — High-Yield Human Physiology, Animal Kingdom & Biotech Cards
  {
    id: 'fc-zoo-01',
    subject: 'zoology',
    classLevel: 'Class XI',
    chapterCode: '01',
    chapterTitle: 'Animal Kingdom',
    linkedChapterId: 'ch1',
    category: 'Exception / Fact',
    frontPrompt:
      'Which phylum exhibits Water Vascular System vs Water Canal System, and which symmetry is seen in adult Echinoderms vs their larvae?',
    backAnswer:
      '• Porifera (Sponges): Water Canal System (Ostia → Spongocoel → Osculum).\n• Echinodermata: Water Vascular System (locomotion, capture/transport of food, respiration).\n• Echinoderm Symmetry: Adults are Radially symmetrical, whereas Larvae are Bilaterally symmetrical.',
    memoryTip:
      'Porifera = Canal System; Echinodermata = Vascular System (Bilateral larva → Radial adult).',
    ncertRef: 'Class XI Biology · Ch 4, p. 49 & 54',
  },
  {
    id: 'fc-zoo-02',
    subject: 'zoology',
    classLevel: 'Class XI',
    chapterCode: '05',
    chapterTitle: 'Breathing and Exchange of Gases',
    linkedChapterId: 'ch5',
    category: 'Formula',
    frontPrompt:
      'Which factors shift the Oxygen Dissociation Curve to the RIGHT (Bohr effect / dissociation of oxyhaemoglobin in tissues)?',
    backAnswer:
      'The curve shifts to the RIGHT (favouring dissociation of O₂ from HbO₂ at tissues) when there is:\n• Low pO₂\n• High pCO₂\n• High H⁺ concentration (Low pH / higher acidity)\n• Higher Temperature',
    formulaOrEquation: 'Right Shift (Tissues): ↑ pCO₂, ↑ H⁺ (↓ pH), ↑ Temp',
    memoryTip:
      'Alveoli mein Left Shift (High pO₂, Low pCO₂, Low H⁺, Low Temp → HbO₂ banta hai); Tissues mein Right Shift.',
    ncertRef: 'Class XI Biology · Ch 17, p. 274',
  },
  {
    id: 'fc-zoo-03',
    subject: 'zoology',
    classLevel: 'Class XI',
    chapterCode: '06',
    chapterTitle: 'Body Fluids and Circulation',
    linkedChapterId: 'ch6',
    category: 'Formula',
    frontPrompt:
      'What is the formula and normal value of Cardiac Output, Stroke Volume, and duration of one Cardiac Cycle in a healthy human?',
    backAnswer:
      '• Duration of 1 Cardiac Cycle = 60 / 72 ≈ 0.8 seconds\n• Stroke Volume (SV) = End-Diastolic Volume − End-Systolic Volume ≈ 70 mL per beat\n• Cardiac Output (CO) = Stroke Volume × Heart Rate = 70 mL × 72 min⁻¹ ≈ 5040 mL ≈ 5 Litres/min',
    formulaOrEquation: 'CO = SV (70 mL) × HR (72 bpm) ≈ 5 L/min',
    memoryTip:
      'First heart sound (LUB) = closure of tricuspid & bicuspid valves; Second heart sound (DUB) = closure of semilunar valves.',
    ncertRef: 'Class XI Biology · Ch 18, p. 284–285',
  },
  {
    id: 'fc-zoo-04',
    subject: 'zoology',
    classLevel: 'Class XI',
    chapterCode: '07',
    chapterTitle: 'Excretory Products and their Elimination',
    linkedChapterId: 'ch7',
    category: 'Formula',
    frontPrompt:
      'What is the normal Glomerular Filtration Rate (GFR) in a healthy individual per minute and per day, and what percentage of filtrate is reabsorbed?',
    backAnswer:
      '• GFR = 125 mL/minute, which equals 180 Litres/day.\n• Out of 180 L of filtrate formed per day, only about 1.5 L of urine is released—meaning nearly 99% of the filtrate is reabsorbed by the renal tubules.',
    formulaOrEquation: 'GFR = 125 mL/min = 180 L/day (99% reabsorbed)',
    memoryTip:
      'JGA (Juxtaglomerular apparatus) GFR girne par Renin release karta hai jo Angiotensinogen → Angiotensin I → II banata hai.',
    ncertRef: 'Class XI Biology · Ch 19, p. 293–294',
  },
  {
    id: 'fc-zoo-05',
    subject: 'zoology',
    classLevel: 'Class XII',
    chapterCode: '17',
    chapterTitle: 'Biotechnology: Principles and Processes',
    linkedChapterId: 'ch17',
    category: 'NCERT Table',
    frontPrompt:
      'What is the exact 6-base-pair palindromic recognition sequence of EcoRI and where does it cleave?',
    backAnswer:
      'EcoRI recognizes the palindrome 5′—G A A T T C—3′ / 3′—C T T A A G—5′ and cuts between G and A on both strands, producing overhanging single-stranded "sticky ends".',
    formulaOrEquation: '5′—G ↓ A A T T C—3′  /  3′—C T T A A ↑ G—5′',
    memoryTip:
      'First restriction endonuclease discovered was Hind II (cuts at a specific 6 bp sequence giving blunt ends).',
    ncertRef: 'Class XII Biology · Ch 11, p. 196–197',
  },

  // PHYSICS — High-Yield Formulas & Laws
  {
    id: 'fc-phy-01',
    subject: 'physics',
    classLevel: 'Class XI',
    chapterCode: '01',
    chapterTitle: 'Units and Measurement',
    linkedChapterId: 'phy-ch1',
    category: 'Formula',
    frontPrompt:
      'How is the maximum relative or percentage error calculated when a physical quantity $Z = \\frac{A^p B^q}{C^r}$?',
    backAnswer:
      'Errors in powers are always added with positive signs. The maximum relative error $\\frac{\\Delta Z}{Z}$ is the sum of each power multiplied by the relative error of that quantity:',
    formulaOrEquation:
      '$\\left(\\frac{\\Delta Z}{Z}\\right)\\times 100\\% = p\\left(\\frac{\\Delta A}{A}\\right)\\% + q\\left(\\frac{\\Delta B}{B}\\right)\\% + r\\left(\\frac{\\Delta C}{C}\\right)\\%$',
    memoryTip:
      'Error kabhi subtract nahi hota—chahe formula mein division ho ya negative power, percentage error hamesha ADD hota hai!',
    ncertRef: 'Class XI Physics · Ch 1, p. 26',
  },
  {
    id: 'fc-phy-02',
    subject: 'physics',
    classLevel: 'Class XI',
    chapterCode: '03',
    chapterTitle: 'Motion in a Plane',
    linkedChapterId: 'phy-ch3',
    category: 'Formula',
    frontPrompt:
      'What are the formulas for Time of Flight ($T$), Maximum Height ($H$), and Horizontal Range ($R$) of a projectile launched at speed $u$ and angle $\\theta$?',
    backAnswer:
      '• Time of Flight: $T = \\frac{2u\\sin\\theta}{g}$\n• Maximum Height: $H = \\frac{u^2\\sin^2\\theta}{2g}$\n• Horizontal Range: $R = \\frac{u^2\\sin 2\\theta}{g}$ (Maximum at $\\theta = 45^\\circ$)\n• Quick Relation: $\\frac{R}{H} = 4\\cot\\theta$ (so when $R = H$, $\\tan\\theta = 4 \\Rightarrow \\theta = \\tan^{-1}(4) \\approx 76^\\circ$)',
    formulaOrEquation:
      '$T = \\frac{2u\\sin\\theta}{g} \\quad | \\quad H = \\frac{u^2\\sin^2\\theta}{2g} \\quad | \\quad R = \\frac{u^2\\sin 2\\theta}{g}$',
    memoryTip:
      'Complementary angles ($\\theta$ and $90^\\circ - \\theta$) ke liye Horizontal Range ($R$) exact same hota hai!',
    ncertRef: 'Class XI Physics · Ch 3, p. 78',
  },
  {
    id: 'fc-phy-03',
    subject: 'physics',
    classLevel: 'Class XII',
    chapterCode: '09',
    chapterTitle: 'Ray Optics and Optical Instruments',
    category: 'Formula',
    frontPrompt:
      'State the Lens Maker’s Formula and explain how a convex lens focal length changes when immersed in a liquid of refractive index $n_L$.',
    backAnswer:
      '$\\frac{1}{f} = \\left(\\frac{n_2}{n_1} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$. When immersed in a liquid with $n_L < n_{\\text{glass}}$, the relative refractive index decreases, so focal length $f$ INCREASES and power $P$ DECREASES. If $n_L > n_{\\text{glass}}$, the lens reverses nature (convex behaves as diverging)!',
    formulaOrEquation:
      '$\\frac{1}{f} = \\left(\\frac{n_g}{n_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$',
    memoryTip:
      'Paani mein glass lens dubane par focal length badh jaati hai ($f_{\\text{water}} \\approx 4 f_{\\text{air}}$).',
    ncertRef: 'Class XII Physics · Ch 9, p. 326',
  },
  {
    id: 'fc-phy-04',
    subject: 'physics',
    classLevel: 'Class XII',
    chapterCode: '11',
    chapterTitle: 'Dual Nature of Radiation and Matter',
    category: 'Formula',
    frontPrompt:
      'What are the de Broglie wavelength ($\\lambda$) formulas in terms of momentum ($p$), kinetic energy ($K$), and accelerating potential ($V$ for an electron)?',
    backAnswer:
      '• General: $\\lambda = \\frac{h}{p} = \\frac{h}{mv}$\n• In terms of Kinetic Energy $K$: $\\lambda = \\frac{h}{\\sqrt{2mK}}$\n• In terms of Accelerating Potential $V$ (charge $q$): $\\lambda = \\frac{h}{\\sqrt{2mqV}}$\n• For an Electron accelerated through $V$ volts: $\\lambda = \\frac{12.27}{\\sqrt{V}}\\,\\text{\\AA} = \\frac{1.227}{\\sqrt{V}}\\,\\mathrm{nm}$',
    formulaOrEquation:
      '$\\lambda = \\frac{h}{\\sqrt{2mK}} = \\frac{12.27}{\\sqrt{V}}\\,\\text{\\AA}\\ \\text{(electron)}$',
    memoryTip:
      'Same Kinetic Energy ($K$) par jis particle ka mass ($m$) zyada hoga, uska de Broglie wavelength ($\\lambda$) chhota hoga.',
    ncertRef: 'Class XII Physics · Ch 11, p. 398',
  },
];

/**
 * Dynamically converts the student's active Mistake Notebook and Bookmarked questions
 * into active-recall flashcards so they can drill their own weak spots in Flashcard Mode.
 */
export function buildPersonalFlashcards(
  progress: UserProgressState
): {
  mistakeCards: FlashcardItem[];
  bookmarkCards: FlashcardItem[];
} {
  const mistakeCards: FlashcardItem[] = [];
  const bookmarkCards: FlashcardItem[] = [];

  for (const entry of Object.values(progress.mistakes)) {
    if (entry.status === 'mastered') continue;
    const q = QUESTION_BY_ID[entry.questionId];
    if (!q) continue;
    const chapter = CHAPTER_BY_ID[q.chapterId];
    const correctOption = q.options[q.correctIndex] ?? '';
    const promptText =
      q.section === 'ar' && (q.assertion || q.reason)
        ? `Assertion (A): ${q.assertion || ''}\nReason (R): ${q.reason || ''}`
        : q.prompt;

    mistakeCards.push({
      id: `fc-mistake-${q.id}`,
      subject: chapter?.subject ?? 'zoology',
      classLevel: chapter?.classLevel ?? 'Class XI',
      chapterCode: chapter?.code ?? '01',
      chapterTitle: chapter?.shortTitle ?? 'NCERT Chapter',
      linkedChapterId: q.chapterId,
      category: 'Mistake Review',
      frontPrompt: promptText,
      backAnswer: `Correct Answer: (${String.fromCharCode(65 + q.correctIndex)}) ${correctOption}${
        q.explanation ? `\n\nExplanation: ${q.explanation}` : ''
      }`,
      memoryTip: entry.note ? `Your Note: ${entry.note}` : undefined,
      ncertRef: q.ncertRef || `${chapter?.shortTitle ?? 'NCERT'} · Q#${q.number}`,
    });
  }

  for (const qId of progress.bookmarks) {
    const q = QUESTION_BY_ID[qId];
    if (!q) continue;
    const chapter = CHAPTER_BY_ID[q.chapterId];
    const correctOption = q.options[q.correctIndex] ?? '';
    const promptText =
      q.section === 'ar' && (q.assertion || q.reason)
        ? `Assertion (A): ${q.assertion || ''}\nReason (R): ${q.reason || ''}`
        : q.prompt;

    bookmarkCards.push({
      id: `fc-bookmark-${q.id}`,
      subject: chapter?.subject ?? 'zoology',
      classLevel: chapter?.classLevel ?? 'Class XI',
      chapterCode: chapter?.code ?? '01',
      chapterTitle: chapter?.shortTitle ?? 'NCERT Chapter',
      linkedChapterId: q.chapterId,
      category: 'Bookmarked',
      frontPrompt: promptText,
      backAnswer: `Correct Answer: (${String.fromCharCode(65 + q.correctIndex)}) ${correctOption}${
        q.explanation ? `\n\nExplanation: ${q.explanation}` : ''
      }`,
      memoryTip: progress.notes[q.id]
        ? `Your Note: ${progress.notes[q.id]}`
        : undefined,
      ncertRef: q.ncertRef || `${chapter?.shortTitle ?? 'NCERT'} · Q#${q.number}`,
    });
  }

  return { mistakeCards, bookmarkCards };
}
