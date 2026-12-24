import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "Given below are two statements :\nStatement I : trans-But-2-ene upon treatment with $\\mathrm{Br}_{2}$ in $\\mathrm{CCl}_{4}$ gives the following product.\n\nStatement II : cis-But-2-ene upon treatment with alkaline $\\mathrm{KMnO}_{4}$ gives the following product.\n\nIn the light of the above statements, choose the most appropriate answer from the options given below.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/re-neet-2026_q096_1.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/re-neet-2026_q096_2.webp]]",
    [
      "Statement I is incorrect but Statement II is correct",
      "Both Statement I and Statement II are correct",
      "Both Statement I and Statement II are incorrect",
      "Statement I is correct but Statement II is incorrect"
    ],
    1,
    "RE-NEET 2026 · Reaction Of Alkenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_a8a7c76d9cb3.webp]]\nTherefore, statement-I is incorrect.\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_5ba03954b7d4.webp]]"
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
    "Consider the following reaction sequences and choose the correct option.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/re-neet-2026_q131_1.webp]]",
    [
      "$\\mathbf{M}$ and $\\mathbf{N}$ are stereoisomers",
      "$\\mathbf{K}$ and $\\mathbf{L}$ are geometrical isomers",
      "$\\mathbf{K}$ and $\\mathbf{L}$ are enantiomers",
      "$\\mathbf{M}$ and $\\mathbf{N}$ are geometrical isomers"
    ],
    2,
    "RE-NEET 2026 · Reaction Of Alkynes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_636a29d80a49.webp]]"
  ],
  [
    "The number of chlorine atoms present in the organic products $X$ and $Y$ of the following reactions, respectively, are :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2026_q135_1.webp]]",
    [
      "3 and 3",
      "6 and 3",
      "6 and 6",
      "3 and 6"
    ],
    3,
    "NEET 2026 · Aromatic Hydrocarbons",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_d6c087e7db19.webp]]"
  ],
  [
    "Which one of the following reactions does NOT give benzene as the product?\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q103_1.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q103_2.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q103_3.webp]]",
    [
      "$\\mathrm{H}-\\mathrm{C}\\equiv \\mathrm{C}-\\mathrm{H}\\overset{\\text{ red hot Iron Tube }}{\\underset{\\text{ at }873\\ \\text{ }\\mathrm{K}}{\\rightarrow \\leftarrow }}$",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_c3ac8b8542f1.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_af637490e2fb.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_735901439b41.webp]]"
    ],
    2,
    "NEET 2025 · Aromatic Hydrocarbons",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_fa1b0f7cc5fb.webp]]"
  ],
  [
    "Which one of the following compounds does not decolourize bromine water?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q126_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q126_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q126_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q126_4.webp]]"
    ],
    3,
    "NEET 2025 · Properties And Preparation Of Alkenes",
    "Test for unsaturation i.e. Bromine water Reddish orange colour of bromine solution in $\\mathrm{CCl}_{4}$ will discharge when bromine adds to an unsaturation site.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_7a08f3382bda.webp]]"
  ],
  [
    "Predict the major product ' $P$ ' in the following sequence of reactions-\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q127_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q127_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q127_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q127_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q127_5.webp]]"
    ],
    3,
    "NEET 2025 · Reaction Of Alkenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_4c1659725952.webp]]"
  ],
  [
    "Given below are two statements:\nStatement I: Propene on treatment with diborane gives an addition product with the formula\n\nStatement II: Oxidation of\n\nwith hydrogen peroxide in presence of $\\mathrm{NaOH}$ gives propan-2-ol.\nIn the light of the above statements, choose the most appropriate answer from the options given below:\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024-re-examination_q103_1.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024-re-examination_q103_2.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024-re-examination_q103_3.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024-re-examination_q103_4.webp]]",
    [
      "Statement I is correct but Statement II is incorrect",
      "Statement I is incorrect but Statement II is correct",
      "Both Statement I and Statement II are correct",
      "Both Statement I and Statement II are incorrect"
    ],
    2,
    "NEET 2024 (Re-Examination) · Reaction Of Alkenes",
    "$\\mathrm{CH}_{3}\\mathrm{CH}\\ =\\mathrm{CH}_{2}\\ +(\\mathrm{H}-\\mathrm{BH}_{2}\\ )_{2}\\ \\longrightarrow \\ \\mathrm{CH}_{3}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{BH}_{2}\\ \\overset{\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}}{\\rightarrow \\leftarrow }\\ (\\mathrm{CH}_{3}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ )_{2}\\ \\mathrm{BH}$\n$\\overset{\\mathrm{CH}_{3}\\mathrm{CH}\\ =\\mathrm{CH}_{2}}{\\rightarrow \\leftarrow }(\\mathrm{CH}_{3}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ )_{3}\\ \\text{ }\\mathrm{B}\\ \\overset{\\mathrm{H}_{2}\\mathrm{O}_{2}\\ /\\mathrm{OH}\\bar{}}{\\rightarrow \\leftarrow }$ $\\mathrm{CH}_{3}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{OH}_{\\mathrm{Propan}\\ -1-\\mathrm{ol}(\\mathrm{Major}\\ )}$\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_c2a17bc67724.webp]]\n\nStatement I is incorrect but Statement II is correct."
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
    "The alkane that can be oxidized to the corresponding alcohol by KMnO${}_{4}$ as per the equation\n\nis, when :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024-re-examination_q145_1.webp]]",
    [
      "$\\mathrm{R}_{1}=\\mathrm{H};\\mathrm{R}_{2}\\ =\\mathrm{H};\\mathrm{R}_{3}\\ =\\mathrm{H}$",
      "$\\mathrm{R}_{1}=\\mathrm{CH}_{3}\\ ;\\mathrm{R}_{2}\\ =\\mathrm{CH}_{3}\\ ;\\mathrm{R}_{3}\\ =\\mathrm{CH}_{3}$",
      "$\\mathrm{R}_{1}=\\mathrm{CH}_{3}\\ ;\\mathrm{R}_{2}\\ =\\mathrm{H};\\mathrm{R}_{3}\\ =\\mathrm{H}$",
      "$\\mathrm{R}_{1}=\\mathrm{CH}_{3}\\ ;\\mathrm{R}_{2}\\ =\\mathrm{CH}_{3}\\ ;\\mathrm{R}_{3}\\ =\\mathrm{H}$"
    ],
    2,
    "NEET 2024 (Re-Examination) · Reaction Of Alkanes",
    "Generally alkanes resist oxidation but alkane with tertiary H atom(s) can be oxidised to corresponding\nalcohols by KMnO${}_{4}$\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_22ebba68267d.webp]]\n\n$\\therefore \\mathrm{R}_{1}\\ \\Rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{R}_{2}\\ \\Rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{R}_{3}\\ \\Rightarrow \\ \\mathrm{CH}_{3}$"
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
    "The products A and B in the following reaction sequence are :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022-phase-2_q121_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022-phase-2_q121_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022-phase-2_q121_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022-phase-2_q121_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022-phase-2_q121_5.webp]]"
    ],
    3,
    "NEET 2022 Phase 2 · Reaction Of Alkenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_7517867bfd05.webp]]"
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
    "Which of the following compound is most reactive in electrophilic aromatic substitution?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-2_q099_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-2_q099_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-2_q099_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-2_q099_4.webp]]"
    ],
    1,
    "NEET 2020 Phase 2 · Aromatic Hydrocarbons",
    "The higher the electron density on the ring, the faster the attack of the electrophile.\n$-\\mathrm{OH}$ (phenol) donates electrons by its strong $+R$ effect, so it is strongly activating.\n$-\\mathrm{Cl}$ withdraws electrons ($-I>+R$), so chlorobenzene is slightly deactivated; $-\\mathrm{NO}_{2}$ ($-R$, $-I$) strongly deactivates the ring.\nReactivity: phenol $>$ benzene $>$ chlorobenzene $>$ nitrobenzene, so phenol is the most reactive."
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
    "An alkene on ozonolysis gives methanal as one of the products, Its structure is :",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-1_q112_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-1_q112_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-1_q112_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-1_q112_4.webp]]"
    ],
    2,
    "NEET 2020 Phase 1 · Reaction Of Alkenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_e64c62eec6ab.webp]]"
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
    "Among the following, the reaction that proceeds through an electrophilic substitution, is :",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2019_q093_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2019_q093_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2019_q093_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2019_q093_4.webp]]"
    ],
    4,
    "NEET 2019 · Aromatic Hydrocarbons",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_5a0955032bef.webp]]"
  ],
  [
    "The most suitable reagent for the following conversion, is :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2019_q094_1.webp]]",
    [
      "Zn / HCl",
      "Hg[[SUP:2+]] / H[[SUP:+]]\n, H[[SUB:2]]O",
      "Na / liquid NH[[SUB:3]]",
      "H[[SUB:2]], Pd/C, quinoline"
    ],
    4,
    "NEET 2019 · Reaction Of Alkynes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_e9f13b1c5c42.webp]]"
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
    "Predict the correct intermediate and product in the following reaction :\n\n$H_{3}C-C\\equiv CH\\ \\overset{H_{2}O,H_{2}\\ SO_{4}}{\\underset{HgSO_{4}}{\\longrightarrow }}\\ Intermediate_{(A)}\\ \\rightarrow \\ \\mathrm{Pr}oduct_{(B)}$",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2017_q093_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2017_q093_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2017_q093_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2017_q093_4.webp]]"
    ],
    3,
    "NEET 2017 · Reaction Of Alkynes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_7324893df01d.webp]]"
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
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q089_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q089_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q089_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q089_4.webp]]"
    ],
    1,
    "NEET 2016 Phase 2 · Aromatic Hydrocarbons",
    "Biphenyl is coplanar as all carbon atoms are sp[[SUP:2]]\nhybridised."
  ],
  [
    "In pyrrole the electron density is maximum on\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q090_1.webp]]",
    [
      "2 and 3",
      "3 and 4",
      "2 and 4",
      "2 and 5"
    ],
    4,
    "NEET 2016 Phase 2 · Aromatic Hydrocarbons",
    "Pyrrole has maximum electron density on\n2 and 5. It generally reacts with electrophiles at the\nC-2 or C-5 due to the highest degree of stability of\nthe protonated intermediate.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_a7d22cb25dab.webp]]\n\nAttack at position 3 or 4 yields a carbocation that is\na hybrid of structures (I) and (II). Attack at position\n2 or 5 yields a carbocation that is a hybrid not only\nof structures (III) and (IV) (analogous to I and II) but\nalso of structure (V). The extra stabilization conferred\nby (V) makes this ion the more stable one.\n\nAlso, attack at position 2 or 5 is faster because the\ndeveloping positive charge is accommodated by\nthree atoms of the ring instead of by only two."
  ],
  [
    "Which of the following compounds shall not produce propene by reaction with HBr followed by elimination or direct only elimination reaction ?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q091_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q091_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q091_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q091_4.webp]]"
    ],
    3,
    "NEET 2016 Phase 2 · Properties And Preparation Of Alkenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_96181781a1bc.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_998ea4cda777.webp]]"
  ],
  [
    "In the given reaction,\n\nthe product P is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q092_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q092_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q092_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q092_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q092_5.webp]]"
    ],
    3,
    "NEET 2016 Phase 2 · Aromatic Hydrocarbons",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_09fc443afaca.webp]]"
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
    "In the reaction\n\nX and Y are\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-1_q094_1.webp]]",
    [
      "X = 2-Butyne, Y = 2-Hexyne",
      "X = 1-Butyne, Y = 2-Hexyne",
      "X = 1-Butyne, Y = 3-Hexyne",
      "X = 2-Butyne, Y = 3-Hexyne"
    ],
    3,
    "NEET 2016 Phase 1 · Reaction Of Alkynes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_571f6c56658b.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_3f3fd24c5ed9.webp]]"
  ],
  [
    "Which of the following is not the product of dehydration of\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015_q085_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015_q085_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015_q085_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015_q085_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015_q085_5.webp]]"
    ],
    1,
    "AIPMT 2015 · Properties And Preparation Of Alkenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_eff8a9d4dbc5.webp]]"
  ],
  [
    "In the reaction with HCl, an alkene reacts in accordance with the Markovnikov's rule to give a product 1-chloro-1-methylcyclohexane. The possible alkene is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015_q086_1.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015_q086_2.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015_q086_3.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_d6e6809d799c.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_231c2962062c.webp]]",
      "(A) and (B)",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_85a98b6b94dd.webp]]"
    ],
    3,
    "AIPMT 2015 · Reaction Of Alkenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_400cab850144.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_4e91c21332f8.webp]]"
  ],
  [
    "2,3-Dimethyl-2-butene can be prepared by heating which of the following compounds with a strong acid?\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015_q087_1.webp]]",
    [
      "(CH[[SUB:3]])[[SUB:3]]CCH $=$ CH[[SUB:2]]",
      "(CH[[SUB:3]])[[SUB:2]]C $=$ CHCH[[SUB:2]]CH[[SUB:3]]",
      "(CH[[SUB:3]])[[SUB:2]]CHCH[[SUB:2]]CH $=$ CH[[SUB:2]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_49e75b265f2f.webp]]"
    ],
    1,
    "AIPMT 2015 · Reaction Of Alkenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_1af4f6daadef.webp]]"
  ],
  [
    "A single compound of the structure,\n\nis obtainable from ozonolysis of which of the following cyclic compounds?\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015-cancelled-paper_q096_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015-cancelled-paper_q096_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015-cancelled-paper_q096_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015-cancelled-paper_q096_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015-cancelled-paper_q096_5.webp]]"
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Aromatic Hydrocarbons",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_39d7ea3f725a.webp]]"
  ],
  [
    "Given :\n\nThe enthalpy of hydrogenation of these compounds will be in the order as\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015-cancelled-paper_q097_1.webp]]",
    [
      "II > III > I",
      "II > I > III",
      "I > II > III",
      "III > II > I"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Properties And Preparation Of Alkenes",
    "Enthalpy of hydrogenation is inversely proportional to the stability of alkenes.\n\nStability of alkenes : I $>$ II $>$ III\n\nEnthalpy of hydrogenation : I $<$ II $<$ III"
  ],
  [
    "What products are formed when the following compound is treated with Br[[SUB:2]] in the presence of FeBr[[SUB:3]]?\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_eb202afebad6.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_8630a7850e83.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_65b4065e7b09.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_72f1051abb39.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_1bacd8f42722.webp]]"
    ],
    3,
    "AIPMT 2014 · Aromatic Hydrocarbons",
    "Methyl group is ortho para directing but due to steric hindrance effect, generated by two -CH[[SUB:3]]groups substitution will not take place on position (I). Substitution therefore takes place only at positions (II) and (III). These two positions are equivalent by symmetry, so the two structures in option (C) are one compound, 1-bromo-2,4-dimethylbenzene, drawn in two orientations. Options (A) and (B) are the same pair as each other and include the hindered product of position (I), and option (D) has Br meta to both -CH[[SUB:3]] groups. Hence option (C) is the answer.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_defdf59fbb4e.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_188434616bee.webp]]"
  ],
  [
    "Identify Z in the sequence of reactions :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2014_q099_1.webp]]",
    [
      "CH[[SUB:3]] $-$(CH[[SUB:2]])[[SUB:3]] $-$ O $-$ CH[[SUB:2]]CH[[SUB:3]]",
      "(CH[[SUB:3]])[[SUB:2]]CH $-$ O $-$ CH[[SUB:2]]CH[[SUB:3]]",
      "CH[[SUB:3]](CH[[SUB:2]])[[SUB:4]] $-$ O $-$ CH[[SUB:3]]",
      "CH[[SUB:3]]CH[[SUB:2]] $-$ CH(CH[[SUB:3]]) $-$ O $-$ CH[[SUB:2]]CH[[SUB:3]]"
    ],
    1,
    "AIPMT 2014 · Reaction Of Alkenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_7c5be7520e03.webp]]"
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
    "In the following reaction :\n\nProduct 'P' will not give\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013-karnataka_q101_1.webp]]",
    [
      "Tollen's reagent test",
      "Brady's reagent test",
      "Victor Meyer test",
      "Iodoform test"
    ],
    3,
    "NEET 2013 (Karnataka) · Reaction Of Alkynes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_72b8f06bd495.webp]]\n\nCH[[SUB:3]]CHO does not give Victor Meyer test."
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
    "In the following reaction\n\nThe major product is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q106_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q106_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q106_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q106_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q106_5.webp]]"
    ],
    1,
    "AIPMT 2012 Prelims · Reaction Of Alkenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_1aa35bc08742.webp]]"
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
    "A (predominantly) is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q106_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q106_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q106_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q106_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q106_5.webp]]"
    ],
    4,
    "AIPMT 2008 · Reaction Of Alkenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_bd653fb8b3a8.webp]]\n\nWe know that in case of an unsymmetrical alkene there is the possibility of forming two products. In such cases the formation of major product is decided on the basis of Markownikoffs rule which is rationalized in terms of stability of the carbocation. Also 3[[SUP:o]] carbocation is more stable than 2[[SUP:o]] carbocation and 2[[SUP:o]] carbocation is more stable than 1[[SUP:o]] carbocation."
  ],
  [
    "In the hydrocarbon,\n\nThe state of hybridization of carbons 1, 3 and 5 are in the following sequence\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q107_1.webp]]",
    [
      "sp, sp[[SUP:2]], sp[[SUP:3]]",
      "sp[[SUP:3]], sp[[SUP:2]], sp",
      "sp[[SUP:2]], sp, sp[[SUP:3]]",
      "sp, sp[[SUP:3]], sp[[SUP:2]]"
    ],
    4,
    "AIPMT 2008 · Properties And Preparation Of Alkynes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_0e7f8f4125eb.webp]]\n\nThe state of hybridization of carbons 1, 3 and 5\nare sp, sp[[SUP:3]] and sp[[SUP:2]]\nrespectively."
  ],
  [
    "Predict the product C obtained in the following reaction of 1-butyne.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2007_q100_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2007_q100_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2007_q100_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2007_q100_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2007_q100_5.webp]]"
    ],
    3,
    "AIPMT 2007 · Properties And Preparation Of Alkynes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_ceb79c9d5d53.webp]]"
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
    "Products of the following reaction :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2005_q102_1.webp]]",
    [
      "CH[[SUB:3]]COOH + CO[[SUB:2]]",
      "CH[[SUB:3]]COOH + HOOC.CH[[SUB:2]]CH[[SUB:3]]",
      "CH[[SUB:3]]CHO + CH[[SUB:3]]CH[[SUB:2]]CHO",
      "CH[[SUB:3]]COOH + CH[[SUB:3]]COCH[[SUB:3]]"
    ],
    2,
    "AIPMT 2005 · Reaction Of Alkynes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_b8fd5c434ec3.webp]]"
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
    "Which one of the following is a free-radical substitution reaction ?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q107_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q107_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q107_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q107_4.webp]]"
    ],
    1,
    "AIPMT 2003 · Aromatic Hydrocarbons",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_9aec56280fac.webp]]"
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
    "Increasing order of electrophilic substitution for following compounds\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2000_q108_1.webp]]",
    [
      "IV < I < II < III",
      "III < II < I < IV",
      "I < IV < III < II",
      "II < III < I < IV"
    ],
    1,
    "AIPMT 2000 · Aromatic Hydrocarbons",
    "Among —CH[[SUB:3]], —OCH[[SUB:3]] and CF[[SUB:3]],\n\nCH[[SUB:3]] and —OCH[[SUB:3]] are electron donating groups. Hence, they activate the benzene ring. In these the order of activation is —OCH[[SUB:3]] $>$ —CH[[SUB:3]] while —CF[[SUB:3]] group deactivates the benzene nucleus. So, it shows lower rate of electrophilic substitution on benzene ring. Thus, order of electrophilic substitution is :\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_7700bd1bdf7b.webp]]"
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
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1999_q096_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1999_q096_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1999_q096_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1999_q096_4.webp]]"
    ],
    3,
    "AIPMT 1999 · Aromatic Hydrocarbons",
    "The options are benzene, chlorobenzene, phenol and toluene.\n–OH is a strongly activating group: the lone pair on oxygen is donated into the ring (+R effect), greatly increasing its electron density.\n–$\\mathrm{CH}_{3}$ activates the ring only weakly (+I effect and hyperconjugation), while –Cl deactivates it because its –I effect outweighs its +R effect.\nReactivity towards electrophiles: phenol $>$ toluene $>$ benzene $>$ chlorobenzene, so phenol is attacked most easily."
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
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1998_q096_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1998_q096_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1998_q096_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1998_q096_4.webp]]"
    ],
    4,
    "AIPMT 1998 · Aromatic Hydrocarbons",
    "The options are chlorobenzene, benzene, toluene and phenol.\n$-\\mathrm{OH}$ strongly activates the ring by its $+R$ effect (lone pair of O delocalised into the ring), so phenol reacts fastest.\n$-\\mathrm{CH}_{3}$ activates only weakly ($+I$, hyperconjugation); $-\\mathrm{Cl}$ deactivates the ring ($-I$ outweighs $+R$).\nReactivity towards electrophiles: phenol $>$ toluene $>$ benzene $>$ chlorobenzene."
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
    "Among the following compounds (I-III) the correct reaction with electrophile is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1997_q090_1.webp]]",
    [
      "$\\mathrm{I}>\\mathrm{II}>\\mathrm{III}$",
      "$\\mathrm{I}=\\mathrm{II}>\\mathrm{III}$",
      "$\\mathrm{II}>\\mathrm{III}\\ >\\mathrm{I}$",
      "$\\mathrm{III}<\\mathrm{I}<\\mathrm{II}$"
    ],
    1,
    "AIPMT 1997 · Aromatic Hydrocarbons",
    "Reactivity towards an electrophile depends on the electron density of the benzene ring.\n$-\\mathrm{OCH}_{3}$ releases electrons by its +R effect, so anisole (I) is more reactive than benzene (II).\n$-\\mathrm{NO}_{2}$ withdraws electrons (−R, −I), so nitrobenzene (III) is less reactive than benzene.\nOrder: $\\mathrm{I}>\\mathrm{II}>\\mathrm{III}$."
  ],
  [
    "The most stable conformation of n-butane is",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-prelims_q107_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-prelims_q107_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-prelims_q107_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-prelims_q107_4.webp]]"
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
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q108_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q108_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q108_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q108_4.webp]]"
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
