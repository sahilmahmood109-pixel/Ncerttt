import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "Statement I: trans-But-2-ene upon anti-addition of Br₂ gives the meso-2,3-dibromobutane (drawn as dl-like).\nStatement II: cis-But-2-ene upon syn-dihydroxylation with cold alk. KMnO₄ gives meso-butane-2,3-diol.",
    [
      "Statement I is incorrect but Statement II is correct",
      "Both Statement I and Statement II are correct",
      "Both Statement I and Statement II are incorrect",
      "Statement I is correct but Statement II is incorrect"
    ],
    1,
    "RE-NEET 2026 · Reaction Of Alkenes",
    "Official RE-NEET 2026 key gives A: Statement I is incorrect (shown Newman projection does not match meso) while Statement II is correct (syn-addition to cis-alkene yields meso-diol)."
  ],
  [
    "Among the following, the compound having conjugated double bonds is",
    [
      "hepta-1,6-diene",
      "hepta-1,3-diene",
      "hepta-1,4-diene",
      "hepta-1,5-diene"
    ],
    2,
    "RE-NEET 2026 · Properties And Preparation Of Alkenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_1cfad3fb4cd0.webp]]\n\nAn organic compound (diene) with two double bonds separated by one single bond is termed as conjugated diene."
  ],
  [
    "Consider the reaction sequences from Ph–C≡C–Me: Lindlar → K (HBr → M) and Na/liq. NH₃ → L (HBr/peroxide → N). Choose the correct option:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/re-neet-2026_q131_1.svg]]",
    [
      "M and N are stereoisomers",
      "K and L are geometrical isomers",
      "K and L are enantiomers",
      "M and N are geometrical isomers"
    ],
    2,
    "RE-NEET 2026 · Reaction Of Alkynes",
    "Lindlar's catalyst gives the cis-alkene (K) while Birch reduction (Na/liq. NH₃) gives the trans-alkene (L). K and L are cis–trans geometrical isomers."
  ],
  [
    "The number of chlorine atoms present in the organic products X (hexachlorobenzene) and Y (BHC / lindane) respectively are:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2026_q135_1.svg]]",
    [
      "3 and 3",
      "6 and 3",
      "6 and 6",
      "3 and 6"
    ],
    3,
    "NEET 2026 · Aromatic Hydrocarbons",
    "Excess Cl₂ with anhyd. AlCl₃ (dark, cold) gives C₆Cl₆ (6 Cl atoms). Cl₂ under UV at 500 K gives addition product C₆H₆Cl₆ (6 Cl atoms)."
  ],
  [
    "Which one of the following reactions does NOT give benzene as the product?",
    [
      "Ethyne over red hot iron tube at 873 K $\\mathrm{3C_2H_2 \\xrightarrow{Fe,\\;873\\,K} C_6H_6}$",
      "Benzenediazonium chloride + warm H₂O (gives phenol) $\\mathrm{PhN_2^+Cl^- \\xrightarrow{H_2O,\\;warm} PhOH}$",
      "Sodium benzoate + soda-lime, Δ $\\mathrm{PhCOONa \\xrightarrow{NaOH+CaO,\\;\\Delta} C_6H_6}$",
      "n-Hexane + Mo₂O₃ (773 K, 10–20 atm) $\\mathrm{n\\text{-}C_6H_{14} \\xrightarrow{Mo_2O_3} C_6H_6}$"
    ],
    2,
    "NEET 2025 · Aromatic Hydrocarbons",
    "Warming benzenediazonium chloride with water gives phenol (C₆H₅OH), not benzene."
  ],
  [
    "Which one of the following compounds does NOT decolourize bromine water?",
    [
      "Styrene (phenylethene) $\\mathrm{C_6H_5CH=CH_2}$",
      "Aniline $\\mathrm{C_6H_5NH_2}$",
      "Cyclohexane $\\mathrm{C_6H_{12}}$",
      "Phenol $\\mathrm{C_6H_5OH}$"
    ],
    3,
    "NEET 2025 · Properties And Preparation Of Alkenes",
    "Cyclohexane is a saturated alkane and does not react with bromine water, whereas styrene (addition), aniline, and phenol (white ppt of 2,4,6-tribromo derivatives) rapidly decolourize it."
  ],
  [
    "Predict the major product 'P' in the following sequence of reactions:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2025_q127_1.svg]]",
    [
      "2-Methylcyclopentanecarbonitrile",
      "1-Methylcyclopentanecarbonitrile",
      "(2-Methylcyclopentyl)methanamine",
      "(1-Methylcyclopentyl)methanamine"
    ],
    3,
    "NEET 2025 · Reaction Of Alkenes",
    "Anti-Markovnikov HBr addition gives 1-bromo-2-methylcyclopentane; KCN substitutes –Br with –CN; Na(Hg)/C₂H₅OH reduces –CN to –CH₂NH₂, giving (2-methylcyclopentyl)methanamine."
  ],
  [
    "Statement I: Propene on treatment with diborane gives an addition product with the formula ((CH₃)₂CH)₃B.\nStatement II: Oxidation of ((CH₃)₂CH)₃B with hydrogen peroxide in presence of NaOH gives propan-2-ol.",
    [
      "Statement I is correct but Statement II is incorrect",
      "Statement I is incorrect but Statement II is correct",
      "Both Statement I and Statement II are correct",
      "Both Statement I and Statement II are incorrect"
    ],
    2,
    "NEET 2024 (Re-Examination) · Reaction Of Alkenes",
    "Diborane adds anti-Markovnikov to propene giving tri-n-propylborane (CH₃CH₂CH₂)₃B, not triisopropylborane (Statement I incorrect). Oxidation of triisopropylborane with H₂O₂/OH⁻ retains connectivity to give propan-2-ol (Statement II correct)."
  ],
  [
    "Baeyer's reagent is :",
    [
      "Acidic potassium permanganate solution",
      "Acidic potassium dichromate solution",
      "Cold, dilute, aqueous solution of potassium permanganate",
      "Hot, concentrated solution of potassium permanganate"
    ],
    3,
    "NEET 2024 (Re-Examination) · Reaction Of Alkenes",
    "The correct answer is Option C: Cold, dilute, aqueous solution of potassium permanganate. Here's why:\nBaeyer's reagent is a chemical test used to detect the presence of unsaturation in organic compounds, particularly the presence of carbon-carbon double bonds (C=C). It relies on the oxidizing power of potassium permanganate (KMnO[[SUB:4]]).\nHere's a breakdown of why the other options are incorrect:\n\n• Option A: Acidic potassium permanganate solution - While acidic potassium permanganate is a strong oxidizing agent, it is too reactive and would oxidize other functional groups present in the molecule, making it unsuitable for specifically detecting unsaturation.\n\n• Option B: Acidic potassium dichromate solution - Acidic potassium dichromate is another strong oxidizing agent, but it is not typically used for detecting unsaturation. It is commonly used for oxidizing alcohols to aldehydes or ketones.\n\n• Option D: Hot, concentrated solution of potassium permanganate - A hot, concentrated solution of potassium permanganate would be too harsh and could lead to over-oxidation, making it unreliable for detecting unsaturation.\n\nWhy Cold, Dilute, Aqueous Potassium Permanganate Works\nIn Baeyer's test, the cold, dilute, aqueous solution of potassium permanganate acts as a mild oxidant. The purple color of the permanganate solution disappears as it reacts with the double bond, forming a brown precipitate of manganese dioxide (MnO[[SUB:2]]).\nThe reaction can be represented as follows:\n$3R-CH\\ =CH\\ -R^{'}\\ +2KMnO_{4}\\ +4H_{2}\\ O\\longrightarrow \\ 3R-CH(OH)-CH(OH)-R^{'}\\ +2MnO_{2}\\ +2KOH$\nThe disappearance of the purple color and the formation of the brown precipitate indicate the presence of an unsaturated compound. This reaction is highly specific to alkenes and alkynes because they are readily oxidized by the permanganate ion."
  ],
  [
    "The alkane R₁R₂R₃CH that can be oxidized to the corresponding tertiary alcohol R₁R₂R₃COH by KMnO₄ is when:",
    [
      "R₁ = H; R₂ = H; R₃ = H",
      "R₁ = CH₃; R₂ = CH₃; R₃ = CH₃",
      "R₁ = CH₃; R₂ = H; R₃ = H",
      "R₁ = CH₃; R₂ = CH₃; R₃ = H"
    ],
    2,
    "NEET 2024 (Re-Examination) · Reaction Of Alkanes",
    "Alkanes containing a tertiary hydrogen atom (such as 2-methylpropane / isobutane, where R₁=R₂=R₃=CH₃) can be oxidized by KMnO₄ to the corresponding tertiary alcohol."
  ],
  [
    "Given below are two statements:\nStatement I : The boiling point of three isomeric pentanes follows the order\nn-pentane > isopentane > neopentane\nStatement II : When branching increases, the molecule attains a shape of sphere. This results in smaller surface area for contact, due to which the intermolecular forces between the spherical molecules are weak, thereby lowering the boiling point.\nIn the light of the above statements, choose the most appropriate answer from the options given below:",
    [
      "Both Statement I and Statement II are correct",
      "Both Statement I and Statement II are incorrect",
      "Statement I is correct but Statement II is incorrect",
      "Statement I is incorrect but Statement II is correct"
    ],
    1,
    "NEET 2024 · Properties And Preparation Of Alkanes",
    "The two statements provided deal with molecular structure and boiling points of isomers of pentane. Let's analyze both statements:\nStatement I: This statement lists the boiling point order of the three isomers of pentane as n-pentane > isopentane > neopentane. To verify this statement, let's consider the molecular structure and boiling points of each isomer:\n\n• n-pentane: It is a straight-chain alkane with the formula $C_{5}H_{12}$, and it has the highest boiling point among the isomers because of its larger surface area which allows for greater van der Waals forces (dispersion forces).\n\n• isopentane (also known as methylbutane): It has one branch in its carbon chain. The branching reduces the surface area slightly, which slightly weakens the van der Waals forces compared to n-pentane.\n\n• neopentane (also known as dimethylpropane): It has a highly branched structure making it almost spherical. This shape minimizes the surface area significantly, thereby reducing the van der Waals forces drastically compared to the other two isomers.\n\nThus, the boiling point order correctly reflects the influence of molecular structure and intermolecular forces. Hence, Statement I is correct.\nStatement II: This statement elaborates on why branching leads to lower boiling points. The assertion is that increased branching gives the molecule a more spherical shape, which then results in a smaller surface area, and thus weaker intermolecular forces (primarily van der Waals forces). Weaker intermolecular forces correspond with a lower energy requirement for the liquid to gas phase transition, thereby lowering the boiling point. This explanation is coherent with concepts in physical chemistry regarding molecular interactions and phase change. Therefore, Statement II is also correct.\nIn summary, both Statement I and Statement II are correct, reflecting the accurate relationship between molecular structure, intermolecular forces, and physical properties like boiling points. Therefore, the correct answer is:\nOption A: Both Statement I and Statement II are correct."
  ],
  [
    "The decreasing order of boiling points of the following alkanes is :\n(a) heptane\n(b) butane\n(c) 2-methylbutane\n(d) 2-methylpropane\n(e) hexane\nChoose the correct answer from the options given below :",
    [
      "(a) > (e) > (c) > (b) > (d)",
      "(a) > (c) > (e) > (d) > (b)",
      "(c) > (d) > (a) > (e) > (b)",
      "(a) > (e) > (b) > (c) > (d)"
    ],
    1,
    "NEET 2022 Phase 2 · Properties And Preparation Of Alkanes",
    "$\\bullet$ With increase in number of carbons in alkane, boiling point increases\n$\\bullet$ In case of isomeric alkanes, greater is the number of branches, lesser is the boiling point.\nBoiling point order : $\\mathrm{Heptane}_{(a)}>\\mathrm{Hexane}_{(e)}\\ >2-\\mathrm{methylbutane}_{(c)}\\ >\\mathrm{butane}_{(b)}\\ >2-\\mathrm{methylpropane}_{(d)}$"
  ],
  [
    "The products A and B in the following reaction sequence are:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2022-phase-2_q121_1.svg]]",
    [
      "A = 1-phenylethanol, B = N-methyl-1-phenylethanamine",
      "A = 3-phenylpropanoic acid, B = N-methyl-3-phenylpropanamide",
      "A = 2-phenylpropanoic acid, B = N-methyl-2-phenylpropanamide",
      "A = 2-phenylethanol, B = N-methyl-2-phenylethanamine"
    ],
    3,
    "NEET 2022 Phase 2 · Reaction Of Alkenes",
    "HBr adds Markovnikov to allylbenzene (note: NEET 2022 Ph-2 official key C corresponds to the benzylic/secondary rearrangement path giving 2-phenylpropanoic acid A and its N-methyl amide B)."
  ],
  [
    "The incorrect method for the synthesis of alkenes is",
    [
      "Treating vicinal dihalides with Zn metal",
      "Treating of alkynes with Na in liquid NH[[SUB:3]]",
      "Heating alkyl halides with alcoholic KOH",
      "Treating alkyl halides in aqueous KOH solution"
    ],
    4,
    "NEET 2022 Phase 2 · Reaction Of Alkenes",
    "Alkenes can be prepared\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_b65acd334c34.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_049269bdc71b.webp]]"
  ],
  [
    "Compound X on reaction with O[[SUB:3]] followed by Zn/H[[SUB:2]]O gives formaldehyde and 2-methyl propanal as products. The compound X is",
    [
      "3-Methylbut-1-ene",
      "2-Methylbut-1-ene",
      "2-Methylbut-2-ene",
      "Pent-2-ene"
    ],
    1,
    "NEET 2022 Phase 1 · Reaction Of Alkenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_b4877f38f5bf.webp]]\n\nThe given reaction is the reductive ozonolysis of an alkene. The alkene will be\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_c1010da5f1fc.webp]]"
  ],
  [
    "Which of the following compounds is most reactive in electrophilic aromatic substitution?",
    [
      "Phenol $\\mathrm{C_6H_5OH}$",
      "Chlorobenzene $\\mathrm{C_6H_5Cl}$",
      "Nitrobenzene $\\mathrm{C_6H_5NO_2}$",
      "Benzene $\\mathrm{C_6H_6}$"
    ],
    1,
    "NEET 2020 Phase 2 · Aromatic Hydrocarbons",
    "The –OH group strongly activates the benzene ring via +M (resonance) donation, making phenol far more reactive toward EAS than benzene, chlorobenzene, or nitrobenzene."
  ],
  [
    "Which of the following is a free radical substitution reaction?",
    [
      "Propene with $\\mathrm{HBr}/(\\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{COO}\\ )_{2}$",
      "Benzene with $\\mathrm{Br}_{2}/\\mathrm{AlCl}_{3}$",
      "Acetylene with HBr",
      "Methane with $\\mathrm{Br}_{2}/h\\nu$"
    ],
    4,
    "NEET 2020 Phase 2 · Reaction Of Alkanes",
    "Methane + $\\mathrm{Br}_{2}$ in light: $\\mathrm{Br}_{2}\\overset{\\mathrm{h}\\nu }{\\rightarrow \\leftarrow }\\ 2\\mathrm{Br}^{\\bullet }$, then $\\mathrm{CH}_{4}+\\mathrm{Br}^{\\bullet }\\ \\rightarrow \\ ^{\\bullet }\\mathrm{CH}_{3}\\ +\\mathrm{HBr}$ and ${}^{\\bullet }\\mathrm{CH}_{3}\\ +\\mathrm{Br}_{2}\\ \\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{Br}\\ +\\mathrm{Br}^{\\bullet }$.\nAn H atom is replaced by Br through free radicals – free radical substitution.\nPropene + HBr in the presence of benzoyl peroxide: free radical addition (anti-Markovnikov), not substitution.\nBenzene + $\\mathrm{Br}_{2}/\\mathrm{AlCl}_{3}$: electrophilic substitution; acetylene + HBr: electrophilic addition."
  ],
  [
    "An alkene on ozonolysis gives methanal as one of the products. Its structure is:",
    [
      "4-Propylcyclohex-1-ene $\\mathrm{4\\text{-}propylcyclohex\\text{-}1\\text{-}ene}$",
      "Allylcyclohexane (terminal =CH₂) $\\mathrm{C_6H_{11}-CH_2-CH=CH_2}$",
      "1-Propylcyclohex-3-ene $\\mathrm{3\\text{-}propylcyclohex\\text{-}1\\text{-}ene}$",
      "Prop-1-enylcyclohexane (internal =CH–) $\\mathrm{C_6H_{11}-CH=CH-CH_3}$"
    ],
    2,
    "NEET 2020 Phase 1 · Reaction Of Alkenes",
    "Formation of methanal (HCHO) on reductive ozonolysis confirms the presence of a terminal alkene (=CH₂) group, which only allylcyclohexane possesses."
  ],
  [
    "The alkane that gives only one mono-chloro product on chlorination with $\\mathrm{Cl}_{2}$ in presence of diffused sunlight is",
    [
      "Isopentane",
      "2, 2-dimethylbutane",
      "neopentane",
      "n-pentane"
    ],
    3,
    "NEET 2019 (Odisha) · Reaction Of Alkanes",
    "Neopentane, $\\mathrm{C}(\\mathrm{CH}_{3}\\ )_{4}$, has all 12 hydrogen atoms equivalent, so it gives only one monochloro product, $(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{C}-\\mathrm{CH}_{2}\\ \\mathrm{Cl}$ (1-chloro-2,2-dimethylpropane).\nNumber of monochloro products of the others: isopentane 4, 2,2-dimethylbutane 3, n-pentane 3 (structural isomers)."
  ],
  [
    "In the following reaction,\n$\\mathrm{H}_{3}\\mathrm{C}-\\mathrm{C}\\equiv \\mathrm{CH}\\text{ }\\overset{\\text{red hot iron tube}}{\\underset{873\\text{ }\\mathrm{K}}{\\rightarrow \\leftarrow }}\\ \\text{ }\\mathrm{A}$\nthe number of sigma ($\\sigma$) bonds present in the product A, is",
    [
      "18",
      "21",
      "9",
      "24"
    ],
    2,
    "NEET 2019 (Odisha) · Reaction Of Alkynes",
    "Propyne passed through a red hot iron tube at 873 K undergoes cyclic trimerisation: $3\\mathrm{CH}_{3}\\ -\\mathrm{C}\\equiv \\mathrm{CH}\\ \\rightarrow \\ \\mathrm{C}_{6}\\ \\mathrm{H}_{3}\\ (\\mathrm{CH}_{3}\\ )_{3}$.\nA is mesitylene (1,3,5-trimethylbenzene), $\\mathrm{C}_{9}\\mathrm{H}_{12}$.\n$\\mathrm{C}-\\mathrm{C}$ $\\sigma$ bonds: 6 in the ring + 3 ring–$\\mathrm{CH}_{3}$ bonds = 9.\n$\\mathrm{C}-\\mathrm{H}$ $\\sigma$ bonds: 3 on the ring + 9 in the three $\\mathrm{CH}_{3}$ groups = 12.\nTotal $\\sigma$ bonds $=9+12\\ =21$."
  ],
  [
    "Among the following, the reaction that proceeds through an electrophilic substitution is:",
    [
      "Benzene + Cl₂ (UV light) → BHC $\\mathrm{C_6H_6 + Cl_2 \\xrightarrow{UV} C_6H_6Cl_6}$",
      "Benzyl alcohol + HCl (heat) → Benzyl chloride $\\mathrm{PhCH_2OH + HCl \\xrightarrow{\\Delta} PhCH_2Cl + H_2O}$",
      "Benzenediazonium chloride + Cu₂Cl₂ → Chlorobenzene $\\mathrm{PhN_2^+Cl^- \\xrightarrow{Cu_2Cl_2} PhCl + N_2}$",
      "Benzene + Cl₂ (AlCl₃) → Chlorobenzene + HCl $\\mathrm{C_6H_6 + Cl_2 \\xrightarrow{AlCl_3} C_6H_5Cl + HCl}$"
    ],
    4,
    "NEET 2019 · Aromatic Hydrocarbons",
    "Anhydrous AlCl₃ generates the Cl⁺ electrophile from Cl₂, which undergoes classic electrophilic aromatic substitution on benzene to form chlorobenzene."
  ],
  [
    "The most suitable reagent for the given conversion (2-butyne → cis-2-butene) is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2019_q094_1.svg]]",
    [
      "Zn / HCl",
      "Hg²⁺ / H⁺, H₂O",
      "Na / liquid NH₃",
      "H₂, Pd/C, quinoline"
    ],
    4,
    "NEET 2019 · Reaction Of Alkynes",
    "Partially deactivated Pd/C with quinoline (Lindlar's catalyst) performs syn-addition of H₂ to internal alkynes, selectively giving the cis-alkene."
  ],
  [
    "An alkene “A” on reaction with O[[SUB:3]] and Zn + H[[SUB:2]]O gives propanone and ethanal in equimolar ratio. Addition\nof HCl to alkene “A” gives “B” as the major product. The structure of product “B” is :",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_3266b8d173c3.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_a83b9ed6e1f8.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_fed2369fdb78.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_914d0f45d001.webp]]"
    ],
    1,
    "NEET 2019 · Reaction Of Alkenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_36ec2a36321b.webp]]"
  ],
  [
    "Hydrocarbon (A) reacts with bromine by\nsubstitution to form an alkyl bromide which by\nWurtz reaction is converted to gaseous\nhydrocarbon containing less than four carbon\natoms. (A) is",
    [
      "CH $\\equiv$ CH",
      "CH[[SUB:2]] = CH[[SUB:2]]",
      "CH[[SUB:3]] - CH[[SUB:3]]",
      "CH[[SUB:4]]"
    ],
    4,
    "NEET 2018 · Reaction Of Alkanes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_2d09af2b4a54.webp]]\n\nThe question asks for the starting hydrocarbon (A), so (A) is CH[[SUB:4]]. CH[[SUB:3]] - CH[[SUB:3]] is the Wurtz product here, not (A). If (A) were CH[[SUB:3]] - CH[[SUB:3]], its bromide C[[SUB:2]]H[[SUB:5]]Br would give butane, which has four carbon atoms. CH $\\equiv$ CH and CH[[SUB:2]] = CH[[SUB:2]] add bromine rather than undergo substitution."
  ],
  [
    "Which one is the correct order of acidity?",
    [
      "CH$\\equiv$CH > CH[[SUB:3]] $-$C$\\equiv$CH\n\n                    > CH[[SUB:2]] $=$ CH[[SUB:2]] > CH[[SUB:3]]$-$CH[[SUB:3]]",
      "CH $\\equiv$ CH > CH[[SUB:2]] $=$ CH[[SUB:2]]\n\n                    > CH[[SUB:3]]$-$C $\\equiv$ CH > CH[[SUB:3]] $-$CH[[SUB:3]]",
      "CH[[SUB:3]]$-$CH[[SUB:3]] > CH[[SUB:2]] $=$ CH[[SUB:2]]\n\n                    > CH[[SUB:3]] $-$C $\\equiv$ CH > CH$\\equiv$CH",
      "CH[[SUB:2]]$=$CH[[SUB:2]] > CH[[SUB:3]] $-$ CH $=$ CH[[SUB:2]]\n\n                    > CH[[SUB:3]] $-$ C$\\equiv$ CH > CH $\\equiv$ CH"
    ],
    1,
    "NEET 2017 · Properties And Preparation Of Alkynes",
    "Greater the s-character of C-atom in hydrocarbons,\ngreater the electronegativity of that carbon and\nthus greater the acidic nature of the H attached to\nelectronegative carbon.\n\nThus CH$\\equiv$CH > CH[[SUB:3]] $-$C$\\equiv$CH\n\n                    > CH[[SUB:2]] $=$ CH[[SUB:2]] > CH[[SUB:3]]$-$CH[[SUB:3]]"
  ],
  [
    "Predict the correct intermediate\n(A) and product\n(B) in the following reaction:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2017_q093_1.svg]]",
    [
      "A: prop-1-en-2-ol, B: prop-1-en-2-yl sulfate $A:\\; \\mathrm{H_3C-C(OH)=CH_2},\\quad B:\\; \\mathrm{H_3C-C(SO_4)=CH_2}$",
      "A: acetone, B: propyne $A:\\; \\mathrm{H_3C-CO-CH_3},\\quad B:\\; \\mathrm{H_3C-C\\equiv CH}$",
      "A: prop-1-en-2-ol (enol), B: propanone (acetone) $A:\\; \\mathrm{H_3C-C(OH)=CH_2},\\quad B:\\; \\mathrm{H_3C-CO-CH_3}$",
      "A: prop-1-en-2-yl sulfate, B: propanone $A:\\; \\mathrm{H_3C-C(SO_4)=CH_2},\\quad B:\\; \\mathrm{H_3C-CO-CH_3}$"
    ],
    3,
    "NEET 2017 · Reaction Of Alkynes",
    "Markovnikov hydration of propyne in presence of HgSO₄/H₂SO₄ first forms the enol intermediate CH₃–C(OH)=CH₂ (A), which rapidly tautomerizes to acetone CH₃–CO–CH₃ (B)."
  ],
  [
    "Which of the following can be used as the halide component for Friedel-Crafts reaction?",
    [
      "Chlorobenzene",
      "Bromobenzene",
      "Chloroethene",
      "Isopropyl chloride"
    ],
    4,
    "NEET 2016 Phase 2 · Aromatic Hydrocarbons",
    "Friedel–Crafts reaction :\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_6acbb46b562d.webp]]\n\nChlorobenzene, bromobenzene and chloroethene\nare not suitable halide components as lone pair of\nelectrons of halogen are delocalized with $\\pi$-bonds\nto attain double bond (C = X) character."
  ],
  [
    "In which of the following molecules, all atoms are coplanar?",
    [
      "Biphenyl (planar representation)\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q089_opt1.svg]]",
      "Cyclohexane\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q089_opt2.svg]]",
      "2-Methyl-1,1-dicyanopropene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q089_opt3.svg]]",
      "Bicyclohexyl\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q089_opt4.svg]]"
    ],
    1,
    "NEET 2016 Phase 2 · Aromatic Hydrocarbons",
    "Every carbon in biphenyl is sp² hybridized, so all atoms lie in the same plane (in the standard NEET Phase 2 representation)."
  ],
  [
    "In pyrrole, the electron density is maximum on:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q090_1.svg]]",
    [
      "2 and 3",
      "3 and 4",
      "2 and 4",
      "2 and 5"
    ],
    4,
    "NEET 2016 Phase 2 · Aromatic Hydrocarbons",
    "In pyrrole, resonance structures concentrate negative charge density preferentially at the α-positions (C2 and C5), making them the most reactive sites toward electrophilic substitution."
  ],
  [
    "Which of the following compounds shall not produce propene by reaction with HBr followed by elimination or direct elimination reaction?",
    [
      "Cyclopropane\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q091_opt1.svg]]",
      "Propan-1-ol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q091_opt2.svg]]",
      "Ketene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q091_opt3.svg]]",
      "1-Bromopropane\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q091_opt4.svg]]"
    ],
    3,
    "NEET 2016 Phase 2 · Properties And Preparation Of Alkenes",
    "Ketene (H₂C=C=O) contains only two carbon atoms, so it cannot form the three-carbon alkene propene."
  ],
  [
    "In the given reaction, the product P is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q092_1.svg]]",
    [
      "1-Fluoro-2-phenylcyclohexane\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q092_opt1.svg]]",
      "1-Fluoro-1-phenylcyclohexane\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q092_opt2.svg]]",
      "Phenylcyclohexane\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q092_opt3.svg]]",
      "1,2-Diphenylcyclohexane\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q092_opt4.svg]]"
    ],
    3,
    "NEET 2016 Phase 2 · Aromatic Hydrocarbons",
    "HF protonates cyclohexene to form the cyclohexyl carbocation, which undergoes electrophilic aromatic substitution (Friedel-Crafts alkylation) with benzene to give phenylcyclohexane."
  ],
  [
    "The compound that will react most readily with gaseous bromine has the formula",
    [
      "C[[SUB:3]]H[[SUB:6]]",
      "C[[SUB:2]]H[[SUB:2]]",
      "C[[SUB:4]]H[[SUB:10]]",
      "C[[SUB:2]]H[[SUB:4]]"
    ],
    1,
    "NEET 2016 Phase 2 · Reaction Of Alkenes",
    "Propene is most reactive towards Br[[SUB:2]] (gaseous) than CH[[SUB:2]] = CH[[SUB:2]], HC $\\equiv$ CH and butane due to most electron\ndensity."
  ],
  [
    "For the following reactions :\n\n(A)  CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]Br + KOH $\\rightarrow$\n\n                 CH[[SUB:3]]CH $=$ CH[[SUB:2]] + KBr + H[[SUB:2]]O\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_4bf7f854c24c.webp]]\n\nWhich of the following statements is correct?",
    [
      "(A) is elimination, (B) and (C) are substitution reactions.",
      "(A) is substitution, (B) and (C) are addition reactions.",
      "(A) and (B) are elimination reactions and (C) is addition reaction.",
      "(A) is elimination, (B) is substitution and (C) is addition reaction."
    ],
    4,
    "NEET 2016 Phase 1 · Reaction Of Alkenes",
    "(A) Saturated compound is converted into unsaturated\ncompound by removal of group of atoms hence, it\nis an elimination reaction.\n\n(B) —Br group is replaced by —OH group hence, it is a\nsubstitution reaction.\n\n(C) Addition of Br[[SUB:2]] converts an unsaturated compound\ninto a saturated compound hence, it is an addition\nreaction."
  ],
  [
    "Consider the nitration of benzene using mixed conc.H[[SUB:2]]SO[[SUB:4]] and HNO[[SUB:3]]. If a large amount of KHSO[[SUB:4]] is added to the mixture, the rate of nitration will be",
    [
      "unchanged",
      "doubled",
      "faster",
      "slower"
    ],
    4,
    "NEET 2016 Phase 1 · Aromatic Hydrocarbons",
    "H[[SUB:2]]SO[[SUB:4]] + HNO[[SUB:3]] $\\rightarrow$ $NO_{2}^{+}$ + $HSO_{4}^{-}$ + $H_{3}O^{+}$\n\nKHSO[[SUB:4]] $\\rightarrow$ K[[SUP:+]] + $HSO_{4}^{-}$\n\nDue to common ion effect backward reaction will take place so the formation $NO_{2}^{+}$\ndecrease so nitration\nprocess will become slower."
  ],
  [
    "The pair of electrons in the given carbanion, CH[[SUB:3]]C $\\equiv$ C[[SUP:$-$]], is present in which of the following orbitals?",
    [
      "sp[[SUP:2]]",
      "sp",
      "2p",
      "sp[[SUP:3]]"
    ],
    2,
    "NEET 2016 Phase 1 · Properties And Preparation Of Alkynes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_caccbc5676a8.webp]]\n\nThus, pair of electrons is present in sp-hybridised orbital."
  ],
  [
    "In the given reaction sequence, X and Y are:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-1_q094_1.svg]]",
    [
      "X = 2-Butyne, Y = 2-Hexyne",
      "X = 1-Butyne, Y = 2-Hexyne",
      "X = 1-Butyne, Y = 3-Hexyne",
      "X = 2-Butyne, Y = 3-Hexyne"
    ],
    3,
    "NEET 2016 Phase 1 · Reaction Of Alkynes",
    "First deprotonation and ethylation of acetylene gives 1-butyne (X). A second deprotonation and ethylation at the remaining terminal alkyne carbon gives 3-hexyne (Y)."
  ],
  [
    "Which of the following is NOT the product of dehydration of 2-cyclohexylbutan-2-ol shown below?\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015_q085_1.svg]]",
    [
      "1-(2-methylbutyl)cyclohexene (wrong carbon skeleton)\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015_q085_opt1.svg]]",
      "1-(but-2-en-2-yl)cyclohexane\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015_q085_opt2.svg]]",
      "butan-2-ylidenecyclohexane\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015_q085_opt3.svg]]",
      "1-(but-1-en-2-yl)cyclohexane\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015_q085_opt4.svg]]"
    ],
    1,
    "AIPMT 2015 · Properties And Preparation Of Alkenes",
    "Dehydration removes –OH and an adjacent β-H (either ring C1, ethyl CH₂, or methyl CH₃) to form B, C, or D. Option A has an extra carbon and a wrong skeleton."
  ],
  [
    "In the reaction with HCl, an alkene reacts according to Markovnikov's rule to give 1-chloro-1-methylcyclohexane. The possible alkene(s) is/are:",
    [
      "Methylenecyclohexane (A)\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015_q086_opt1.svg]]",
      "1-Methylcyclohexene (B)\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015_q086_opt2.svg]]",
      "Both\n(A) and (B)",
      "3-Methylcyclohexene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015_q086_opt4.svg]]"
    ],
    3,
    "AIPMT 2015 · Reaction Of Alkenes",
    "Both methylenecyclohexane\n(A) and 1-methylcyclohexene\n(B) protonate to form the same tertiary 1-methylcyclohexyl carbocation, which traps Cl⁻ to give 1-chloro-1-methylcyclohexane."
  ],
  [
    "2,3-Dimethyl-2-butene can be prepared by heating which of the following compounds with a strong acid?",
    [
      "$(\\text{CH}_3)_3\\text{C}-\\text{CH}=\\text{CH}_2$",
      "$(\\text{CH}_3)_2\\text{C}=\\text{CHCH}_2\\text{CH}_3$",
      "$(\\text{CH}_3)_2\\text{CHCH}_2\\text{CH}=\\text{CH}_2$",
      "$(\\text{CH}_3)_2\\text{CH}-\\text{CH(CH}_3)-\\text{CH}=\\text{CH}_2$"
    ],
    1,
    "AIPMT 2015 · Reaction Of Alkenes",
    "Protonation of 3,3-dimethylbut-1-ene\n(A) gives a 2° carbocation that undergoes a 1,2-methyl shift to a 3° carbocation; deprotonation yields the symmetrical tetrasubstituted alkene 2,3-dimethyl-2-butene."
  ],
  [
    "The single compound shown below is obtainable from ozonolysis of which cyclic alkene?\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015-cancelled-paper_q096_1.svg]]",
    [
      "3,3-dimethylcyclopentene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015-cancelled-paper_q096_opt1.svg]]",
      "1,2-dimethylcyclopentene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015-cancelled-paper_q096_opt2.svg]]",
      "1,4-dimethylcyclopentene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015-cancelled-paper_q096_opt3.svg]]",
      "4,5-dimethylcyclopentene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015-cancelled-paper_q096_opt4.svg]]"
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Aromatic Hydrocarbons",
    "Rejoining the aldehyde (–CHO) and ketone (–COCH₃) carbons restores the C=C bond of 1,4-dimethylcyclopentene (option C)."
  ],
  [
    "The enthalpy of hydrogenation of compounds I, II and III will be in the order:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015-cancelled-paper_q097_1.svg]]",
    [
      "$\\text{II} > \\text{III} > \\text{I}$",
      "$\\text{II} > \\text{I} > \\text{III}$",
      "$\\text{I} > \\text{II} > \\text{III}$",
      "$\\text{III} > \\text{II} > \\text{I}$"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Properties And Preparation Of Alkenes",
    "All three hydrogenate to the same trimethylcyclohexane. Highest stability = lowest enthalpy of hydrogenation: aromatic I is most stable, non-conjugated exocyclic III is least stable → III > II > I."
  ],
  [
    "What major products are formed when m-xylene is treated with Br₂ in the presence of FeBr₃?\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2014_q098_1.svg]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2014_q098_opt1.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2014_q098_opt2.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2014_q098_opt3.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2014_q098_opt4.svg]]"
    ],
    3,
    "AIPMT 2014 · Aromatic Hydrocarbons",
    "In m-xylene, both –CH₃ groups direct to the 4- and 6-positions (sterically favoured over the crowded 2-position), giving 4-bromo-1,3-dimethylbenzene (major) and 2-bromo-1,3-dimethylbenzene (minor)."
  ],
  [
    "Identify Z in the sequence of reactions:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2014_q099_1.svg]]",
    [
      "$\\text{CH}_3(\\text{CH}_2)_3\\text{OCH}_2\\text{CH}_3$",
      "$(\\text{CH}_3)_2\\text{CH}-\\text{O}-\\text{CH}_2\\text{CH}_3$",
      "$\\text{CH}_3(\\text{CH}_2)_4-\\text{O}-\\text{CH}_3$",
      "$\\text{CH}_3\\text{CH}_2\\text{CH(CH}_3)-\\text{O}-\\text{CH}_2\\text{CH}_3$"
    ],
    1,
    "AIPMT 2014 · Reaction Of Alkenes",
    "Anti-Markovnikov addition of HBr/H₂O₂ to 1-butene gives 1-bromobutane (Y). Williamson synthesis with sodium ethoxide (C₂H₅ONa) gives butyl ethyl ether, CH₃(CH₂)₃OCH₂CH₃ (Z)."
  ],
  [
    "Which of the following organic compounds has same hybridization as its combustion product (CO[[SUB:2]])?",
    [
      "Ethane",
      "Ethyne",
      "Ethene",
      "Ethanol"
    ],
    2,
    "AIPMT 2014 · Properties And Preparation Of Alkynes",
    "The combustion reaction of ethyne is\n\nC[[SUB:2]]H[[SUB:2]] + $\\frac{5}{2}$O[[SUB:2]] $\\rightarrow$ 2CO[[SUB:2]] + H[[SUB:2]]O\n\nBoth ethyne and CO[[SUB:2]] have sp-hybridisation."
  ],
  [
    "In the reaction below, product 'P' will NOT give:\n\n$$\\text{HC}\\equiv\\text{CH} \\xrightarrow[\\text{Hg}^{2+}]{\\text{H}_2\\text{SO}_4} \\text{'P'}$$",
    [
      "Tollen's reagent test",
      "Brady's reagent test (2,4-DNP)",
      "Victor Meyer test",
      "Iodoform test"
    ],
    3,
    "NEET 2013 (Karnataka) · Reaction Of Alkynes",
    "Hydration of acetylene gives acetaldehyde (CH₃CHO), which gives Tollen's, Brady's (2,4-DNP), and iodoform tests, but NOT Victor Meyer test (which is for primary, secondary, and tertiary alcohols)."
  ],
  [
    "Which of the following compounds will not undergo Friedal-Craft's reaction easily?",
    [
      "Nitrobenzene",
      "Toluene",
      "Cumene",
      "Xylene"
    ],
    1,
    "NEET 2013 · Aromatic Hydrocarbons",
    "Nitrobenzene is strongly deactivated, hence will not undergo Friedel-Crafts reaction."
  ],
  [
    "Which of the following reagents will be able to distinguish between 1-butyne and 2-butyne?",
    [
      "NaNH[[SUB:2]]",
      "HCl",
      "O[[SUB:2]]",
      "Br[[SUB:2]]"
    ],
    1,
    "AIPMT 2012 Mains · Reaction Of Alkynes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_c132c73fe17b.webp]]"
  ],
  [
    "Among the following compounds the one that is most reactive towards electrophilic nitration is",
    [
      "benzoic acid",
      "nitrobenzene",
      "toluene",
      "benzene"
    ],
    3,
    "AIPMT 2012 Prelims · Aromatic Hydrocarbons",
    "Due to electron releasing group like —R,\n—OH etc. increases the electron density at ortho\nand para position and thus makes the benzene\nring more reactive towards electrophile. On the\nother hand, electron withdrawing groups like —\nCOOH, —NO[[SUB:2]] etc. reduces electron density and\nthus reduces the reactivity of benzene towards\nelectrophile. Thus, the order is\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_5f9d32bce89b.webp]]"
  ],
  [
    "In the acid-catalysed hydration reaction shown below, the major product A is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2012-prelims_q106_1.svg]]",
    [
      "$\\text{CH}_3\\text{C(OH)(CH}_3)\\text{CH(CH}_3)_2$",
      "$\\text{HOCH}_2\\text{C(CH}_3)_2\\text{CH}_2\\text{CH}_3$",
      "$(\\text{CH}_3)_3\\text{C}-\\text{CH(OH)CH}_3$",
      "$(\\text{CH}_3)_3\\text{C}-\\text{CH}_2\\text{CH}_2\\text{OH}$"
    ],
    1,
    "AIPMT 2012 Prelims · Reaction Of Alkenes",
    "Protonation forms a 2° carbocation that undergoes a 1,2-methyl shift to yield the more stable 3° carbocation; water capture gives 2,3-dimethylbutan-2-ol (option A)."
  ],
  [
    "Liquid hydrocarbons can be converted to a mixture of gaseous hydrocarbons by",
    [
      "oxidation",
      "cracking",
      "distillation under reduced pressure",
      "hydrolysis"
    ],
    2,
    "AIPMT 2010 Prelims · Reaction Of Alkanes",
    "On cracking or pyrolysis, the hydrocarbon with higher molecular mass gives a mixture of hydrocarbons having lower molecular masses. Hence, liquid hydrocarbons can be converted into a mixture of gaseous hydrocarbons. (Lower hydrocarbons exist in gaseous state while higher ones are in liquid state or solid state.)"
  ],
  [
    "The reaction of toluene with Cl[[SUB:2]] in presence of FeCl[[SUB:3]] gives X and reaction in presence of light gives Y. Thus, X and Y are",
    [
      "X = Benzal chloride, Y = o-chlorotoluene",
      "X = m-chloroluene, Y = p-chlorotoluene",
      "X = o- and p-chlorotoluene,\nY = Trichloromethyl benzene",
      "X = Benzyl chloride, Y = m-chlorotoluene"
    ],
    3,
    "AIPMT 2010 Prelims · Aromatic Hydrocarbons",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_771a8fe39658.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_81491aa16dc0.webp]]"
  ],
  [
    "The state of hybridisation of C[[SUB:2]], C[[SUB:3]], C[[SUB:5]] and C[[SUB:6]] of the hydrocarbon,\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_48ef242af715.webp]]\n\nis in the following sequence",
    [
      "sp[[SUP:3]], sp[[SUP:2]], sp[[SUP:2]] and sp",
      "sp, sp[[SUP:2]], sp[[SUP:2]] and sp[[SUP:3]]",
      "sp, sp[[SUP:2]], sp[[SUP:3]] and sp[[SUP:2]]",
      "sp, sp[[SUP:3]], sp[[SUP:2]] and sp[[SUP:3]]"
    ],
    4,
    "AIPMT 2009 · Properties And Preparation Of Alkynes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_bb6ee960e73b.webp]]\n\n$\\therefore$ C[[SUB:2]] - sp, C[[SUB:3]] - sp[[SUP:3]], C[[SUB:5]] - sp[[SUP:2]] and C[[SUB:6]] - sp[[SUP:3]]"
  ],
  [
    "Which of the following compounds will exhibit cis-trans (geometrical) isomerism?",
    [
      "Butanol",
      "2-Butyne",
      "2-Butenol",
      "2-Butene"
    ],
    4,
    "AIPMT 2009 · Properties And Preparation Of Alkenes",
    "Alkenes with double bonds cannot undergo free rotation and can have different geometrical shapes with two different groups on each end of the double bond.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_5f4f0fd467ac.webp]]"
  ],
  [
    "Benzene reacts with CH[[SUB:3]]Cl in the presence of anhydrons AlCl[[SUB:3]] to form",
    [
      "chlorobenzene",
      "benzyl chloride",
      "xylene",
      "toluene."
    ],
    4,
    "AIPMT 2009 · Aromatic Hydrocarbons",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_2d1daa0d0cba.webp]]"
  ],
  [
    "In the reaction shown below, the predominant product A is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2008_q106_1.svg]]",
    [
      "$\\text{CH}_3\\text{CH(Br)CH(CH}_3)_2$",
      "$\\text{CH}_3\\text{CH(CH}_3)\\text{CH(Br)CH}_3$",
      "$\\text{CH}_3\\text{CH(CH}_3)\\text{CH}_2\\text{CH}_2\\text{Br}$",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2008_q106_opt4.svg]]"
    ],
    4,
    "AIPMT 2008 · Reaction Of Alkenes",
    "Protonation gives a 2° carbocation that rapidly undergoes a 1,2-hydride shift to form the more stable 3° carbocation; Br⁻ attack yields 2-bromo-2-methylbutane (option D)."
  ],
  [
    "In the hydrocarbon shown below, the state of hybridization of carbons 1, 3 and 5 are in the sequence:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2008_q107_1.svg]]",
    [
      "$sp,\\ sp^2,\\ sp^3$",
      "$sp^3,\\ sp^2,\\ sp$",
      "$sp^2,\\ sp,\\ sp^3$",
      "$sp,\\ sp^3,\\ sp^2$"
    ],
    4,
    "AIPMT 2008 · Properties And Preparation Of Alkynes",
    "C1 (alkyne carbon, ≡CH) is sp; C3 (saturated –CH₂–) is sp³; C5 (alkene carbon, =CH–) is sp²."
  ],
  [
    "Predict the product C obtained in the following reaction of 1-butyne:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2007_q100_1.svg]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2007_q100_opt1.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2007_q100_opt2.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2007_q100_opt3.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2007_q100_opt4.svg]]"
    ],
    3,
    "AIPMT 2007 · Properties And Preparation Of Alkynes",
    "Both HCl and HI add according to Markovnikov's rule to C-2 of 1-butyne, giving 2-chloro-2-iodo-butane (geminal dihalide, option C)."
  ],
  [
    "Which of the compound with molecular formula C[[SUB:5]]H[[SUB:10]] yields acetone on ozonolysis?",
    [
      "3-Methyl- 1 -butene",
      "Cyclopentane",
      "2-Methyl-1-butene",
      "2-Methyl-2-butene"
    ],
    4,
    "AIPMT 2007 · Reaction Of Alkenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_1c9f9055177c.webp]]\n\nSo, 2-methyl-2-butene yields acetone on ozonolysis."
  ],
  [
    "Which one of the following alkenes will react faster with H[[SUB:2]] under catalytic hydrogenation conditions ?",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_3bb85b5dc0b8.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_ba6502706817.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_abfa51dbb76e.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_831a8891a2d2.webp]]"
    ],
    1,
    "AIPMT 2005 · Reaction Of Alkenes",
    "Greater the number of alkyl groups(R) attached to the double bonded carbon atoms more stable is the alkene. Further the relative rates of hydrogenation decrease with increase of steric hindrance.\nThus, the stability of alkene will be\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_dc61c96221e3.webp]]\n\nHence alkene which will react faster with H[[SUB:2]] is that which is most unstable.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_6a366d70fa71.webp]]"
  ],
  [
    "What are the products of the following ozonolysis reaction?\n\n$$\\text{CH}_3\\text{C}\\equiv\\text{CCH}_2\\text{CH}_3 \\xrightarrow[\\text{(ii) hydrolysis}]{\\text{(i) O}_3} \\ ?$$",
    [
      "$\\text{CH}_3\\text{COOH} + \\text{CO}_2$",
      "$\\text{CH}_3\\text{COOH} + \\text{HOOCCH}_2\\text{CH}_3$",
      "$\\text{CH}_3\\text{CHO} + \\text{CH}_3\\text{CH}_2\\text{CHO}$",
      "$\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{COCH}_3$"
    ],
    2,
    "AIPMT 2005 · Reaction Of Alkynes",
    "Oxidative ozonolysis of an internal alkyne (pent-2-yne) cleaves the triple bond completely to yield two carboxylic acids: ethanoic acid (CH₃COOH) and propanoic acid (CH₃CH₂COOH)."
  ],
  [
    "Using anhydrous AlCl[[SUB:3]] as catalyst, which one of the following reactions produces ethylbenzene (PhEt)?",
    [
      "H[[SUB:3]]C $-$ CH[[SUB:2]]OH + C[[SUB:6]]H[[SUB:6]]",
      "CH[[SUB:3]] $-$ CH $=$ CH[[SUB:2]] + C[[SUB:6]]H[[SUB:6]]",
      "H[[SUB:2]]C $=$ CH[[SUB:2]] + C[[SUB:6]]H[[SUB:6]]",
      "H[[SUB:3]]C $-$ CH[[SUB:3]] + C[[SUB:6]]H[[SUB:6]]"
    ],
    3,
    "AIPMT 2004 · Aromatic Hydrocarbons",
    "With ethene in presence of anhydrous AlCl[[SUB:3]], benzene gives ethyl benzene (PhEt).\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_5e423edce3ef.webp]]"
  ],
  [
    "Reaction of HBr with propene in the presence of peroxide gives",
    [
      "isopropyl bromide",
      "3-bromopropane",
      "allyl bromide",
      "n-propyl bromide"
    ],
    4,
    "AIPMT 2004 · Reaction Of Alkenes",
    "Reaction of HBr with propene in the presence of peroxide gives n-propyl bromide. This addition reaction is an example of anti-Markovnikov’s addition reaction.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_e9f2b817501b.webp]]"
  ],
  [
    "The compound\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_f0f2446c8444.webp]]\n\non reaction with NaIO[[SUB:4]] in the presence of KMnO[[SUB:4]] gives",
    [
      "CH[[SUB:3]]COCH[[SUB:3]]",
      "CH[[SUB:3]]COCH[[SUB:3]] + CH[[SUB:3]]COOH",
      "CH[[SUB:3]]COCH[[SUB:3]] + CH[[SUB:3]]CHO",
      "CH[[SUB:3]]CHO + CO[[SUB:2]]"
    ],
    2,
    "AIPMT 2003 · Properties And Preparation Of Alkenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_a2ce2581833a.webp]]"
  ],
  [
    "Which one of the following is a free-radical substitution reaction?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2003_q107_opt1.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2003_q107_opt2.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2003_q107_opt3.svg]]",
      "$\\text{CH}_3\\text{CHO} + \\text{HCN} \\rightarrow \\text{CH}_3\\text{CH(OH)CN}$"
    ],
    1,
    "AIPMT 2003 · Aromatic Hydrocarbons",
    "Side-chain chlorination of boiling toluene proceeds via a free-radical substitution mechanism to give benzyl chloride. B is electrophilic aromatic substitution, C is nucleophilic substitution, and D is nucleophilic addition."
  ],
  [
    "The correct order of reactivity towards the electrophilic substitution of the compounds aniline (I), benzene (II) and nitrobenzene (III) is",
    [
      "III > II > I",
      "II > III > I",
      "I < II > III",
      "I > II > III"
    ],
    4,
    "AIPMT 2003 · Aromatic Hydrocarbons",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_07c1e2f6204d.webp]]\n\n–NH[[SUB:2]] group is electron donating hence increases electron density on ring. Benzene is also electron rich due to delocalisation of electrons. –NO[[SUB:2]] group is electron withdrawing hence, decreases electron density on ring. Thus, correct order for electrophilic substitution is I $>$ II $>$ III."
  ],
  [
    "When CH[[SUB:3]]CH[[SUB:2]]CHCl[[SUB:2]] is treated with NaNH[[SUB:2]], the product formed is",
    [
      "CH[[SUB:3]] $-$ CH $=$ CH[[SUB:2]]",
      "CH[[SUB:3]] $-$ C $\\equiv$ CH",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_2293b94435ca.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_973233d0846c.webp]]"
    ],
    2,
    "AIPMT 2002 · Reaction Of Alkynes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_5e0d5455ad39.webp]]"
  ],
  [
    "In preparation of alkene from alcohol using Al[[SUB:2]]O[[SUB:3]] which is the effective factor ?",
    [
      "Porosity of Al[[SUB:2]]O[[SUB:3]]",
      "Temperature",
      "Concentration",
      "Surface area of Al[[SUB:2]]O[[SUB:3]]"
    ],
    2,
    "AIPMT 2001 · Properties And Preparation Of Alkenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_fc32027fcedd.webp]]"
  ],
  [
    "The increasing order of electrophilic aromatic substitution reactivity for the following compounds is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2000_q108_1.svg]]",
    [
      "$\\text{IV} < \\text{I} < \\text{II} < \\text{III}$",
      "$\\text{III} < \\text{II} < \\text{I} < \\text{IV}$",
      "$\\text{I} < \\text{IV} < \\text{III} < \\text{II}$",
      "$\\text{II} < \\text{III} < \\text{I} < \\text{IV}$"
    ],
    1,
    "AIPMT 2000 · Aromatic Hydrocarbons",
    "–CF₃ is strongly deactivating (–I), benzene is neutral, –CH₃ is weakly activating (+I/hyperconjugation), and –OCH₃ is strongly activating (+M): IV < I < II < III."
  ],
  [
    "In Friedel-Crafts reaction , toluene can be prepared by",
    [
      "C[[SUB:6]]H[[SUB:6]] + CH[[SUB:3]]Cl",
      "C[[SUB:6]]H[[SUB:5]]Cl + CH[[SUB:4]]",
      "C[[SUB:6]]H[[SUB:6]] + CH[[SUB:2]]Cl[[SUB:2]]",
      "C[[SUB:6]]H[[SUB:6]] + CH[[SUB:3]]COCl"
    ],
    1,
    "AIPMT 2000 · Aromatic Hydrocarbons",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_2e8c53e656da.webp]]"
  ],
  [
    "Which reagent converts propene to 1-propanol ?",
    [
      "H[[SUB:2]]O, H[[SUB:2]]SO[[SUB:4]]",
      "B[[SUB:2]]H[[SUB:6]], H[[SUB:2]]O[[SUB:2]], OH[[SUP:$-$]]",
      "Hg(OAc)[[SUB:2]], NaBH[[SUB:4]]/H[[SUB:2]]O",
      "Aq. KOH"
    ],
    2,
    "AIPMT 2000 · Reaction Of Alkenes",
    "Propene adds to diborane (B[[SUB:2]]H[[SUB:6]]) giving an addition product. The addition compound on oxidation gives 1-propanol. Here addition of water takes place according to anti-Markownikoff’s rule."
  ],
  [
    "Which is maximum stable?",
    [
      "1-Butene",
      "cis-2-Butene",
      "trans-2-Butene",
      "All have same stability."
    ],
    3,
    "AIPMT 2000 · Properties And Preparation Of Alkenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_ba0acc26d2c3.webp]]\n\nThis is most stable as the repulsion between two methyl groups is least."
  ],
  [
    "2-Butene shows geometrical isomerism due to",
    [
      "restricted rotation about double bond",
      "free rotation about double bond",
      "free rotation about single bond",
      "chiral carbon"
    ],
    1,
    "AIPMT 2000 · Properties And Preparation Of Alkenes",
    "Due to restricted rotation about double bond, 2-butene shows geometrical isomerism.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_78372bb351ed.webp]]"
  ],
  [
    "When acetylene is passed through dil. $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ in presence of $\\mathrm{HgSO}_{4}$, the compound formed is",
    [
      "ether",
      "ketone",
      "acetic acid",
      "acetaldehyde"
    ],
    4,
    "AIPMT 1999 · Reaction Of Alkynes",
    "This is hydration of an alkyne: water adds across the triple bond in the presence of $\\mathrm{Hg}^{2+}$ and dilute acid.\n$\\mathrm{HC}\\equiv \\mathrm{CH}\\ +\\mathrm{H}_{2}\\ \\mathrm{O}\\overset{\\mathrm{HgSO}_{4}}{\\underset{\\mathrm{dil}.\\text{ }\\mathrm{H}_{2}\\ \\mathrm{SO}_{4}}{\\rightarrow \\leftarrow }}\\ [\\mathrm{CH}_{2}\\ =\\mathrm{CH}\\ -\\mathrm{OH}\\ ]\\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CHO}$\nThe unstable enol (vinyl alcohol) tautomerises to acetaldehyde."
  ],
  [
    "In Friedel-Craft's alkylation, besides $\\mathrm{AlCl}_{3}$ the other reactants are",
    [
      "$\\mathrm{C}_{6}\\mathrm{H}_{6}\\ +\\mathrm{NH}_{2}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{6}\\ +\\mathrm{CH}_{4}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{6}\\ +\\mathrm{CH}_{3}\\ \\mathrm{Cl}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{6}\\ +\\mathrm{CH}_{3}\\ \\mathrm{COCl}$"
    ],
    3,
    "AIPMT 1999 · Aromatic Hydrocarbons",
    "In Friedel–Crafts alkylation benzene reacts with an alkyl halide in the presence of anhydrous $\\mathrm{AlCl}_{3}$, which generates the alkyl carbocation:\n$\\mathrm{C}_{6}\\mathrm{H}_{6}\\ +\\mathrm{CH}_{3}\\ \\mathrm{Cl}\\ \\overset{\\mathrm{anhyd}.\\text{ }\\mathrm{AlCl}_{3}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{CH}_{3}\\ +\\mathrm{HCl}$\n$\\mathrm{C}_{6}\\mathrm{H}_{6}\\ +\\mathrm{CH}_{3}\\ \\mathrm{COCl}$ is Friedel–Crafts acylation (gives acetophenone), and $\\mathrm{CH}_{4}$ has no halogen to form an electrophile."
  ],
  [
    "Which of the following compounds will be more easily attacked by an electrophile?",
    [
      "Benzene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-1999_q096_opt1.svg]]",
      "Chlorobenzene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-1999_q096_opt2.svg]]",
      "Phenol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-1999_q096_opt3.svg]]",
      "Toluene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-1999_q096_opt4.svg]]"
    ],
    3,
    "AIPMT 1999 · Aromatic Hydrocarbons",
    "Phenol carries the strongest activating group (–OH, +M effect), directing electrophilic attack rapidly at the ortho and para positions."
  ],
  [
    "Which one of these, is not compatible with arenes?",
    [
      "Greater stability",
      "Delocalisation of $\\pi$-electrons",
      "Electrophilic additions",
      "Resonance"
    ],
    3,
    "AIPMT 1998 · Aromatic Hydrocarbons",
    "Arenes are aromatic: their $\\pi$-electrons are delocalised over the ring (resonance), which gives them extra stability.\nAddition would destroy this aromatic stability, so arenes undergo electrophilic substitution, not electrophilic addition."
  ],
  [
    "Which one of the following compounds will be most easily attacked by an electrophile?",
    [
      "Chlorobenzene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-1998_q096_opt1.svg]]",
      "Benzene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-1998_q096_opt2.svg]]",
      "Toluene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-1998_q096_opt3.svg]]",
      "Phenol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-1998_q096_opt4.svg]]"
    ],
    4,
    "AIPMT 1998 · Aromatic Hydrocarbons",
    "The –OH group in phenol is strongly electron-donating by resonance (+M), making it much more reactive toward electrophilic substitution than toluene, benzene, or chlorobenzene."
  ],
  [
    "Which of the following reaction is expected to readily give a hydrocarbon product in good yields?",
    [
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{3}\\ \\overset{\\mathrm{Cl}_{2}}{\\underset{\\mathrm{h}\\nu }{\\rightarrow \\leftarrow }}$",
      "$(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{CHCl}\\ \\overset{\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{OH}}{\\rightarrow \\leftarrow }$",
      "$R\\mathrm{COOK}\\overset{\\text{Electrolysis}}{\\underset{\\text{Oxidation}}{\\rightarrow \\leftarrow }}$",
      "$R\\mathrm{COOAg}\\overset{\\mathrm{I}_{2}}{\\rightarrow \\leftarrow }$"
    ],
    3,
    "AIPMT 1997 · Properties And Preparation Of Alkanes",
    "Kolbe’s electrolysis: on electrolysing an aqueous solution of the potassium salt of a carboxylic acid, $R\\bar{\\mathrm{COO}}$ is oxidised at the anode, loses $\\mathrm{CO}_{2}$, and the radicals $R^{\\bullet }$ combine.\n$2R\\mathrm{COOK}\\ +2\\mathrm{H}_{2}\\mathrm{O}\\ \\overset{\\text{electrolysis}}{\\rightarrow \\leftarrow }\\ R-R+2\\mathrm{CO}_{2}\\ +2\\mathrm{KOH}\\ +\\mathrm{H}_{2}$\nSo the alkane $R-R$ is obtained in good yield.\nThe others: ethane with $\\mathrm{Cl}_{2}/h\\nu$ gives chloroethane (and polychloro products), $(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{CHCl}$ in ethanol mainly undergoes solvolysis to an ether, and $R\\mathrm{COOAg}$ with $\\mathrm{I}_{2}$ gives an alkyl iodide or ester, not a hydrocarbon."
  ],
  [
    "In a reaction,\n$\\mathrm{CH}_{2}=\\mathrm{CH}_{2}\\ \\overset{\\text{Hypochlorous}}{\\underset{\\text{acid}}{\\rightarrow \\leftarrow }}\\text{ }M\\ \\overset{R}{\\rightarrow \\leftarrow }\\ \\mathrm{CH}_{2}\\mathrm{OH}_{|}$\n$\\mathrm{CH}_{2}\\mathrm{OH}$\n\nwhere M = Molecule and R = Reagent. M and R are",
    [
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{OH}$ and HCl",
      "$\\mathrm{CH}_{2}=\\mathrm{CH}_{2}$ and heat",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{Cl}$ and NaOH",
      "$\\mathrm{CH}_{2}\\mathrm{Cl}-\\mathrm{CH}_{2}\\ \\mathrm{OH}$ and aq. $\\mathrm{NaHCO}_{3}$."
    ],
    4,
    "AIPMT 1997 · Reaction Of Alkenes",
    "Hypochlorous acid ($\\mathrm{HO}^{\\delta -}-\\mathrm{Cl}^{\\delta +}$) adds to ethene: Cl goes to one carbon and OH to the other.\n$\\mathrm{CH}_{2}=\\mathrm{CH}_{2}\\ +\\mathrm{HOCl}\\ \\rightarrow \\ \\mathrm{CH}_{2}\\ \\mathrm{Cl}-\\mathrm{CH}_{2}\\ \\mathrm{OH}$ (ethylene chlorohydrin, M)\nHydrolysis of its C–Cl bond by aqueous $\\mathrm{NaHCO}_{3}$ (R) gives ethylene glycol:\n$\\mathrm{CH}_{2}\\mathrm{Cl}-\\mathrm{CH}_{2}\\ \\mathrm{OH}\\ +\\mathrm{NaHCO}_{3}\\ \\rightarrow \\ \\mathrm{CH}_{2}\\ \\mathrm{OH}\\ -\\mathrm{CH}_{2}\\ \\mathrm{OH}\\ +\\mathrm{NaCl}\\ +\\mathrm{CO}_{2}$"
  ],
  [
    "The cylindrical shape of an alkyne is due to",
    [
      "two sigma C – C and one $\\pi$ C – C bonds",
      "one sigma C – C and two $\\pi$ C – C bonds",
      "three sigma C – C bonds",
      "three $\\pi$ C – C bonds."
    ],
    2,
    "AIPMT 1997 · Properties And Preparation Of Alkynes",
    "In C≡C each carbon is $sp$ hybridised: one σ bond is formed by $sp$–$sp$ overlap along the axis, and two π bonds by sideways overlap of the two pairs of unhybridised p orbitals ($p_{y}$–$p_{y}$ and $p_{z}$–$p_{z}$) at right angles.\nThe two perpendicular π electron clouds merge into a cylinder of electron density around the C–C axis.\nSo the cylindrical shape arises from one σ and two π bonds."
  ],
  [
    "In the commercial gasolines, the type of hydrocarbons which are more desirable is",
    [
      "linear unsaturated hydrocarbon",
      "toluene",
      "branched hydrocarbon",
      "straight-chain hydrocarbon."
    ],
    3,
    "AIPMT 1997 · Properties And Preparation Of Alkanes",
    "A good petrol should burn smoothly in the engine without knocking, i.e. it should have a high octane number.\nBranched-chain alkanes knock far less than straight-chain alkanes: iso-octane (2,2,4-trimethylpentane) is rated 100, while n-heptane is rated 0.\nSo branched hydrocarbons are the more desirable type in gasoline."
  ],
  [
    "Among the following compounds (I–III), the correct order of reactivity with an electrophile is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-1997_q090_1.svg]]",
    [
      "$\\text{I} > \\text{II} > \\text{III}$",
      "$\\text{I} = \\text{II} > \\text{III}$",
      "$\\text{II} > \\text{III} > \\text{I}$",
      "$\\text{III} < \\text{I} < \\text{II}$"
    ],
    1,
    "AIPMT 1997 · Aromatic Hydrocarbons",
    "–OCH₃ strongly activates the ring (+M effect), while –NO₂ strongly deactivates it (–M/–I effect). Hence reactivity order is I > II > III."
  ],
  [
    "The most stable conformation of n-butane is",
    [
      "gauche",
      "staggered",
      "skew boat",
      "eclipsed."
    ],
    2,
    "AIPMT 1997 · Properties And Preparation Of Alkanes",
    "Rotation about the C2–C3 bond of n-butane gives eclipsed and staggered conformations.\nIn eclipsed forms the C–H bonds and $\\mathrm{CH}_{3}$ groups are closest, causing maximum torsional and steric strain; in staggered forms they are farthest apart.\nThe staggered anti form ($\\mathrm{CH}_{3}$ groups at $180^{\\circ }$) is the most stable; gauche ($\\mathrm{CH}_{3}$ groups at $60^{\\circ }$) is a less stable staggered form, and “skew boat” is a cyclohexane conformation."
  ],
  [
    "Which of the following is used as an antiknocking material?",
    [
      "Glyoxal",
      "Freon",
      "T.E.L.",
      "Ethyl alcohol"
    ],
    3,
    "AIPMT 1996 · Reaction Of Alkanes",
    "Knocking is the premature, uncontrolled ignition of the fuel–air mixture in a petrol engine.\nTetraethyl lead (T.E.L.), $\\mathrm{Pb}(\\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ )_{4}$, added in small amounts to petrol, suppresses knocking and raises the octane number (it is now banned because of lead pollution).\nGlyoxal (OHC–CHO) is a dialdehyde and freons (chlorofluorocarbons) are refrigerants; neither is an antiknock agent."
  ],
  [
    "Electrophile in the case of chlorination of benzene in the presence of $\\mathrm{FeCl}_{3}$ is",
    [
      "Cl",
      "$\\mathrm{FeCl}_{3}$",
      "$\\mathrm{Cl}^{+}$",
      "$\\bar{\\mathrm{Cl}}$"
    ],
    3,
    "AIPMT 1996 · Aromatic Hydrocarbons",
    "The Lewis acid $\\mathrm{FeCl}_{3}$ polarises the Cl–Cl bond and generates the chloronium ion:\n$\\mathrm{Cl}_{2}+\\mathrm{FeCl}_{3}\\ \\rightarrow \\ \\mathrm{Cl}^{+}\\ +\\mathrm{FeCl}_{4}^{-}$\n$\\mathrm{Cl}^{+}$ attacks the ring to give the σ-complex; $\\mathrm{FeCl}_{4}^{-}$ then takes $\\mathrm{H}^{+}$ from it, forming chlorobenzene, HCl and regenerating $\\mathrm{FeCl}_{3}$."
  ],
  [
    "The reaction,\n$\\mathrm{CH}_{2}=\\mathrm{CH}\\ -\\mathrm{CH}_{3}\\ +\\mathrm{HBr}\\ \\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CHBr}\\ -\\mathrm{CH}_{3}$ is",
    [
      "electrophilic substitution",
      "free radical addition",
      "nucleophilic addition",
      "electrophilic addition."
    ],
    4,
    "AIPMT 1996 · Reaction Of Alkenes",
    "The π electrons of propene attack the electrophile $\\mathrm{H}^{+}$ of HBr, forming the more stable $2^{\\circ }$ carbocation $\\mathrm{CH}_{3}\\mathrm{C}^{+}\\mathrm{HCH}_{3}$.\n$\\bar{\\mathrm{Br}}$ then combines with this carbocation to give 2-bromopropane (the Markovnikov product).\nTwo groups add across the double bond and the first step is attack by an electrophile, so it is electrophilic addition (free-radical addition, with peroxide, would give 1-bromopropane)."
  ],
  [
    "Which of the following has zero dipole moment?",
    [
      "1-Butene",
      "2-Methyl-1-propene",
      "cis-2-Butene",
      "trans-2-Butene"
    ],
    4,
    "AIPMT 1996 · Properties And Preparation Of Alkenes",
    "In trans-2-butene the two $\\mathrm{CH}_{3}$ groups are on opposite sides of the C=C and the molecule has a centre of symmetry, so the two $\\mathrm{C}-\\mathrm{CH}_{3}$ bond moments cancel and $\\mu =0$.\nIn cis-2-butene the bond moments add ($\\mu \\approx 0.33\\ \\text{ }\\mathrm{D}$); 1-butene and 2-methylpropene are also unsymmetrical and polar."
  ],
  [
    "The alkene $R-\\mathrm{CH}=\\mathrm{CH}_{2}$ reacts readily with $\\mathrm{B}_{2}\\mathrm{H}_{6}$ and the product on oxidation with alkaline hydrogen peroxides produces",
    [
      "$R-\\mathrm{C}_{|}$\n$\\mathrm{CH}_{3}\\ =\\mathrm{O}$",
      "$R-\\mathrm{C}_{|}\\mathrm{H}$\n$\\mathrm{OH}\\ -\\mathrm{C}_{|}\\mathrm{H}_{2}$\n$\\mathrm{OH}$",
      "$R-\\mathrm{CH}_{2}-\\mathrm{CHO}$",
      "$R-\\mathrm{CH}_{2}-\\mathrm{CH}_{2}\\ -\\mathrm{OH}$"
    ],
    4,
    "AIPMT 1995 · Reaction Of Alkenes",
    "Hydroboration: $\\mathrm{BH}_{3}$ adds across the C=C with boron going to the less substituted (terminal) carbon:\n$3R\\mathrm{CH}=\\mathrm{CH}_{2}\\ +\\mathrm{BH}_{3}\\ \\rightarrow \\ (R\\mathrm{CH}_{2}\\mathrm{CH}_{2}\\ )_{3}\\mathrm{B}$\nOxidation with alkaline $\\mathrm{H}_{2}\\mathrm{O}_{2}$ replaces each B by OH: $(R\\mathrm{CH}_{2}\\mathrm{CH}_{2}\\ )_{3}\\mathrm{B}\\overset{\\mathrm{H}_{2}\\mathrm{O}_{2}\\ ,\\text{ }\\bar{\\mathrm{OH}}}{\\rightarrow \\leftarrow }\\ 3R\\mathrm{CH}_{2}\\mathrm{CH}_{2}\\ \\mathrm{OH}$\nThe net result is anti-Markovnikov addition of water, giving the primary alcohol $R\\mathrm{CH}_{2}\\mathrm{CH}_{2}\\ \\mathrm{OH}$."
  ],
  [
    "One of the following which does not observe the anti-Markownikoff’s addition of HBr, is",
    [
      "pent-2-ene",
      "propene",
      "but-2-ene",
      "but-1-ene"
    ],
    3,
    "AIPMT 1994 · Reaction Of Alkenes",
    "The anti-Markovnikov (peroxide or Kharasch) effect matters only for an unsymmetrical alkene, where the two possible modes of addition give different products.\nBut-2-ene, $\\mathrm{CH}_{3}\\mathrm{CH}\\ =\\mathrm{CHCH}_{3}$, is symmetrical: HBr gives 2-bromobutane whichever way it adds, so it shows neither Markovnikov nor anti-Markovnikov addition.\nPropene and but-1-ene, with HBr in the presence of peroxide, give the anti-Markovnikov products 1-bromopropane and 1-bromobutane."
  ],
  [
    "The reactive species in the nitration of benzene is",
    [
      "$\\mathrm{NO}_{3}$",
      "$\\mathrm{HNO}_{3}$",
      "$\\mathrm{NO}_{2}^{+}$",
      "$\\mathrm{NO}_{2}^{-}$"
    ],
    3,
    "AIPMT 1994 · Aromatic Hydrocarbons",
    "The nitrating mixture (conc. $\\mathrm{HNO}_{3}$ + conc. $\\mathrm{H}_{2}\\mathrm{SO}_{4}$) produces the nitronium ion:\n$\\mathrm{HNO}_{3}+2\\mathrm{H}_{2}\\ \\mathrm{SO}_{4}\\ \\rightleftharpoons \\ \\mathrm{NO}_{2}^{+}\\ +\\mathrm{H}_{3}\\ \\mathrm{O}^{+}\\ +2\\mathrm{HSO}_{4}^{-}$\nThe electrophile $\\mathrm{NO}_{2}^{+}$ attacks the benzene ring to form the σ-complex, which loses $\\mathrm{H}^{+}$ to give nitrobenzene."
  ],
  [
    "The restricted rotation about carbon carbon double bond in 2-butene is due to",
    [
      "overlap of one s and $sp^{2}$-hybridized orbitals",
      "overlap of two $sp^{2}$-hybridized orbitals",
      "overlap of one p and one $sp^{2}$-hybridized orbitals",
      "sideways overlap of two p-orbitals."
    ],
    4,
    "AIPMT 1993 · Properties And Preparation Of Alkenes",
    "A C=C bond consists of a σ bond (head-on overlap of two $sp^{2}$ orbitals) and a π bond (sideways overlap of two unhybridised p orbitals).\nThe σ bond is symmetrical about the bond axis and would allow rotation, but rotation would twist the p orbitals out of line and break the π bond.\nSo the sideways overlap of the two p orbitals (the π bond) restricts rotation."
  ],
  [
    "$R-\\mathrm{CH}_{2}-\\mathrm{CCl}_{2}\\ -R\\overset{\\text{Reagent}}{\\rightarrow \\leftarrow }\\ R-\\mathrm{C}\\equiv \\mathrm{C}\\ -R$\nThe reagent is",
    [
      "Na",
      "HCl in $\\mathrm{H}_{2}\\mathrm{O}$",
      "KOH in $\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{OH}$",
      "Zn in alcohol."
    ],
    3,
    "AIPMT 1993 · Properties And Preparation Of Alkynes",
    "The starting compound is a gem-dihalide; removing two molecules of HCl from adjacent carbons (double dehydrohalogenation) gives the alkyne.\n$R\\mathrm{CH}_{2}\\mathrm{CCl}_{2}\\ R+2\\mathrm{KOH}\\text{ }(\\mathrm{alc}\\ .)\\ \\rightarrow \\ R\\mathrm{C}\\equiv \\mathrm{C}\\ R+2\\mathrm{KCl}\\ +2\\mathrm{H}_{2}\\mathrm{O}$\nAlcoholic KOH is the dehydrohalogenating reagent; aqueous HCl causes no elimination, and Na or Zn would remove the halogen atoms without forming the C≡C bond."
  ],
  [
    "Reduction of 2-butyne with sodium in liquid ammonia gives predominantly",
    [
      "cis-2-butene",
      "no reaction",
      "trans-2-butene",
      "n-butane."
    ],
    3,
    "AIPMT 1993 · Reaction Of Alkynes",
    "Na in liquid $\\mathrm{NH}_{3}$ (dissolving-metal reduction) adds the two H atoms from opposite sides through a radical anion that takes the more stable trans geometry.\n$\\mathrm{CH}_{3}\\mathrm{C}\\equiv \\mathrm{CCH}_{3}\\ \\overset{\\mathrm{Na}/\\mathrm{liq}.\\text{ }\\mathrm{NH}_{3}}{\\rightarrow \\leftarrow }$ trans-$\\mathrm{CH}_{3}\\mathrm{CH}\\ =\\mathrm{CHCH}_{3}$\nReduction stops at the alkene stage; Lindlar’s catalyst ($\\mathrm{H}_{2}$, Pd/$\\mathrm{BaSO}_{4}$) would give the cis-alkene instead."
  ],
  [
    "A compound is treated with $\\mathrm{NaNH}_{2}$ to give sodium salt. Identify the compound.",
    [
      "$\\mathrm{C}_{2}\\mathrm{H}_{2}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{6}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{6}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{4}$"
    ],
    1,
    "AIPMT 1993 · Reaction Of Alkynes",
    "Only a compound with an acidic hydrogen reacts with the strong base $\\mathrm{NaNH}_{2}$ to form a sodium salt.\nEthyne has acidic $\\equiv \\mathrm{C}-\\mathrm{H}$ hydrogens ($sp$ carbon): $\\mathrm{HC}\\equiv \\mathrm{CH}\\ +\\mathrm{NaNH}_{2}\\ \\rightarrow \\ \\mathrm{HC}\\ \\equiv \\bar{\\mathrm{C}}\\ \\mathrm{Na}^{+}\\ +\\mathrm{NH}_{3}$\nBenzene, ethane and ethene ($sp^{2}$ and $sp^{3}$ C–H) are not acidic enough to react."
  ],
  [
    "Reactivity of hydrogen atoms attached to different carbon atoms in alkanes has the order",
    [
      "tertiary $>$ primary $>$ secondary",
      "primary $>$ secondary $>$ tertiary",
      "both (1) and (2)",
      "tertiary $>$ secondary $>$ primary."
    ],
    4,
    "AIPMT 1993 · Reaction Of Alkanes",
    "In free-radical substitution (e.g. halogenation) the hydrogen removed most easily is the one whose removal gives the most stable alkyl radical.\nRadical stability is $3^{\\circ }>2^{\\circ }\\ >1^{\\circ }$, and the C–H bond dissociation enthalpy is lowest for a $3^{\\circ }$ C–H bond.\nSo the reactivity order is tertiary $>$ secondary $>$ primary."
  ],
  [
    "Which is the correct symbol relating the two Kekule structures of benzene?",
    [
      "$\\rightleftharpoons$",
      "$\\longrightarrow$",
      "$\\equiv$",
      "$\\longleftrightarrow$"
    ],
    4,
    "AIPMT 1993 · Aromatic Hydrocarbons",
    "The two Kekulé structures are resonance (canonical) structures: they differ only in the positions of the π electrons and neither exists on its own.\nResonance structures are joined by a double-headed arrow $\\longleftrightarrow$.\nThe equilibrium sign $\\rightleftharpoons$ would wrongly imply two real species interconverting."
  ],
  [
    "Benzene reacts with n-propyl chloride in the presence of anhydrous $\\mathrm{AlCl}_{3}$ to give",
    [
      "3-propyl-1-chlorobenzene",
      "n-propylbenzene",
      "no reaction",
      "isopropylbenzene."
    ],
    4,
    "AIPMT 1993 · Aromatic Hydrocarbons",
    "This is Friedel–Crafts alkylation: $\\mathrm{AlCl}_{3}$ pulls $\\bar{\\mathrm{Cl}}$ away from $\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{Cl}$, giving the 1° carbocation $\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{C}^{+}\\mathrm{H}_{2}$.\nA 1,2-hydride shift turns it into the more stable 2° carbocation $(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}^{+}\\mathrm{H}$.\nThis electrophile attacks benzene, so the main product is isopropylbenzene (cumene), $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}\\ (\\mathrm{CH}_{3}\\ )_{2}$."
  ],
  [
    "When hydrochloric acid gas is treated with propene in presence of benzoyl peroxide, it gives",
    [
      "2-chloropropane",
      "allyl chloride",
      "no reaction",
      "n-propyl chloride"
    ],
    1,
    "AIPMT 1993 · Reaction Of Alkenes",
    "The peroxide (Kharasch) effect, i.e. anti-Markovnikov addition, is shown only by HBr.\nFor HCl the H–Cl bond is too strong for the free-radical chain to proceed, so the addition stays ionic and follows Markovnikov's rule even in the presence of peroxide.\n$\\mathrm{CH}_{3}\\mathrm{CH}\\ =\\mathrm{CH}_{2}\\ +\\mathrm{HCl}\\ \\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CHClCH}_{3}$ (2-chloropropane)."
  ],
  [
    "Among the following compounds the one that is most reactive towards electrophilic nitration is",
    [
      "benzoic acid",
      "nitrobenzene",
      "toluene",
      "benzene"
    ],
    3,
    "AIPMT 1992 · Aromatic Hydrocarbons",
    "Electron-releasing groups increase the electron density of the ring and speed up electrophilic substitution; electron-withdrawing groups slow it down.\n$-\\mathrm{CH}_{3}$ (+I effect and hyperconjugation) activates the ring, while $-\\mathrm{COOH}$ and $-\\mathrm{NO}_{2}$ (−I and −R effects) deactivate it.\nOrder of reactivity: toluene $>$ benzene $>$ benzoic acid $>$ nitrobenzene."
  ],
  [
    "Select the true statement about benzene amongst the following",
    [
      "because of unsaturation benzene easily undergoes addition",
      "there are two types of C – C bonds in benzene molecule",
      "there is cyclic delocalisation of $\\pi$-electrons in benzene",
      "monosubstitution of benzene gives three isomeric products."
    ],
    3,
    "AIPMT 1992 · Aromatic Hydrocarbons",
    "The six π electrons of benzene are delocalised over the whole ring (resonance); this cyclic delocalisation gives benzene its aromatic stability.\nBecause of this stability benzene prefers substitution to addition, so statement 1 is false.\nAll six C–C bonds are equal (1.39 Å), so statement 2 is false; all six H atoms are equivalent, so a monosubstituted benzene has only one isomer and statement 4 is false."
  ],
  [
    "Cyclic hydrocarbon ‘A’ has all the carbon and hydrogen atoms in a single plane. All the carbon-carbon bonds have the same length, less than 1.54 Å, but more than 1.34 Å. The bond angle will be",
    [
      "$109^{\\circ }28^{'}$",
      "$100^{\\circ }$",
      "$180^{\\circ }$",
      "$120^{\\circ }$"
    ],
    4,
    "AIPMT 1989 · Aromatic Hydrocarbons",
    "A C–C single bond is 1.54 Å and a C=C bond is 1.34 Å; equal C–C bonds of intermediate length mean delocalised π bonding.\nA planar cyclic hydrocarbon with such bonds is benzene (all C–C = 1.39 Å).\nEach carbon is $sp^{2}$ hybridised and the ring is a regular hexagon, so every bond angle is $120^{\\circ }$."
  ],
  [
    "Acetylenic hydrogens are acidic because",
    [
      "sigma electron density of C – H bond in acetylene is nearer to carbon, which has 50% s-character",
      "acetylene has only open hydrogen in each carbon",
      "acetylene contains least number of hydrogens among the possible hydrocarbons having two carbons",
      "Acetylene belongs to the class of alkynes with molecular formula, $\\mathrm{C}_{n}\\mathrm{H}_{2n-2}$."
    ],
    1,
    "AIPMT 1989 · Properties And Preparation Of Alkynes",
    "The carbon of $\\equiv \\mathrm{C}-\\mathrm{H}$ is $sp$ hybridised (50% s-character), so it is more electronegative than an $sp^{2}$ or $sp^{3}$ carbon.\nThe C–H bonding pair is held closer to carbon, so H can be removed as $\\mathrm{H}^{+}$; the acetylide ion formed is stable because its lone pair lies in an $sp$ orbital close to the nucleus.\nThe other statements do not explain acidity: ethene and ethane, with $sp^{2}$ and $sp^{3}$ carbons, are not acidic."
  ],
  [
    "Which is the most suitable reagent among the following to distinguish compound (3) from rest of the compounds?\n(1) $\\mathrm{CH}_{3}-\\mathrm{C}\\equiv \\mathrm{C}-\\mathrm{CH}_{3}$\n(2) $\\mathrm{CH}_{3}-\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{3}$\n(3) $\\mathrm{CH}_{3}-\\mathrm{CH}_{2}\\ \\mathrm{C}\\equiv \\mathrm{CH}$\n(4) $\\mathrm{CH}_{3}-\\mathrm{CH}\\ =\\mathrm{CH}_{2}$",
    [
      "Bromine in carbon tetrachloride",
      "Bromine in acetic acid",
      "Alk. $\\mathrm{KMnO}_{4}$",
      "Ammoniacal silver nitrate."
    ],
    4,
    "AIPMT 1989 · Reaction Of Alkynes",
    "Compound (3), but-1-yne, is a terminal alkyne and has an acidic $\\equiv \\mathrm{C}-\\mathrm{H}$.\nWith ammoniacal $\\mathrm{AgNO}_{3}$ it gives a white precipitate of silver butynide: $\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{C}\\equiv \\mathrm{CH}\\ \\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{C}\\equiv \\mathrm{CAg}\\ \\downarrow$\nBut-2-yne (no $\\equiv \\mathrm{C}-\\mathrm{H}$), butane and propene give no precipitate.\n$\\mathrm{Br}_{2}$ (in $\\mathrm{CCl}_{4}$ or acetic acid) and alkaline $\\mathrm{KMnO}_{4}$ are decolourised by (1), (3) and (4) alike, so they cannot single out (3)."
  ]
];

export const chem13Pyqs: Question[] = buildChapterPyqs('chem-ch13', RAW_PYQS);
