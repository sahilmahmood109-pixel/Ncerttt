import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "$\\text{ The following carbocation is stabilized by the interaction of the empty }p\\text{ orbital with }$\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_474a7e1b7b01.webp]]",
    [
      "empty $\\sigma ^{*}$ and empty $\\pi ^{*}$ orbitals",
      "filled $\\sigma$ and filled $\\pi$ orbitals",
      "empty $\\sigma$ and empty $\\pi ^{*}$ orbitals",
      "empty $\\sigma ^{*}$ and filled $\\pi$ orbitals"
    ],
    2,
    "RE-NEET 2026 · Stability Of Intermediate",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_8a44fddeb332.webp]]\nDue to resonance it is stabilised by filled $\\pi$ orbital.\nDue to hyperconjugation, it is stabilised by filled $\\sigma$ orbitals."
  ],
  [
    "$\\text{ The correct IUPAC name of the following compound is : }$\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_ef30b2c80aee.webp]]",
    [
      "3-ethyl-5-methylheptane",
      "2,4-diethylhexane",
      "3-methyl-5-ethylheptane",
      "3,5-diethylhexane"
    ],
    1,
    "NEET 2026 · Iupac Nomenclature",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_94b06c92a79d.webp]]\nIUPAC name : 3-ethyl-5-methylheptane\n\n• Numbering of parent chain should follow lowest locant rule.\n\n• Prefixes should be written in alphabetical order."
  ],
  [
    "During Lassaigne's test, the elements present in an organic compound are converted from :",
    [
      "Ionic form to ionic form",
      "Covalent form to ionic form",
      "Covalent form to covalent form",
      "Ionic form to covalent form"
    ],
    2,
    "NEET 2026 · Qualitative Analysis Of Organic Compounds",
    "In Lassaigne's test, the elements present in an organic compound are converted from covalent form to ionic form.\nSo, the correct answer is:\nOption B: Covalent form to ionic form\nReason:\nIn organic compounds, elements like nitrogen, sulphur, and halogens are usually present in the covalent state. Since covalent compounds do not give the usual ionic reactions directly, the compound is fused with sodium. This converts these elements into ionic sodium salts, such as:\n$\\text{NaCN, Na}_{2}\\text{S, NaX}$\nThese ionic forms can then be easily tested.\nTherefore, the answer is:\n$\\underline{\\text{Covalent form to ionic form}}$"
  ],
  [
    "Which one of the following reactions does NOT belong to \"Lassaigne's test\"?",
    [
      "$\\mathrm{Na}+\\mathrm{X}\\overset{}{\\underset{\\Delta }{\\rightarrow \\leftarrow }}\\ +\\mathrm{NaX}$",
      "$2\\mathrm{CuO}\\ +\\mathrm{C}\\overset{}{\\underset{\\Delta }{\\rightarrow \\leftarrow }}\\ 2\\mathrm{Cu}\\ +\\mathrm{CO}_{2}$",
      "$\\mathrm{Na}+\\mathrm{C}+\\mathrm{N}\\underset{\\Delta }{\\longrightarrow }\\ \\mathrm{NaCN}$",
      "$2\\mathrm{Na}\\ +\\mathrm{S}\\underset{\\Delta }{\\longrightarrow }\\ \\mathrm{Na}_{2}\\ \\text{ }\\mathrm{S}$"
    ],
    2,
    "NEET 2025 · Qualitative Analysis Of Organic Compounds",
    "Nitrogen, sulphur, halogens and phosphorus present in an organic compound are detected by \"Lassaigne's test\".\n\n$\\mathrm{Na}+\\mathrm{C}+\\mathrm{N}\\overset{\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{NaCN}2\\mathrm{Na}\\ +\\mathrm{S}\\overset{\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{Na}_{2}\\ \\text{ }\\mathrm{S}$\n$\\mathrm{Na}+\\mathrm{X}\\overset{\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{NaX}_{(\\mathrm{X}=\\mathrm{Cl},\\mathrm{Br},\\mathrm{l})}$"
  ],
  [
    "How many products (including stereoisomers) are expected from monochlorination of 2-methylbutane ((CH₃)₂CH–CH₂–CH₃)?",
    [
      "5",
      "6",
      "2",
      "3"
    ],
    2,
    "NEET 2025 · Isomerism",
    "4 constitutional isomers form: 1-chloro-2-methylbutane (chiral: 2 enantiomers), 2-chloro-2-methylbutane (1), 2-chloro-3-methylbutane (chiral: 2 enantiomers), and 1-chloro-3-methylbutane (1). Total = 2 + 1 + 2 + 1 = 6."
  ],
  [
    "Total number of possible isomers (both structural as well as stereoisomers) of cyclic ethers of molecular formula $\\mathrm{C}_{4}\\mathrm{H}_{8}\\ \\mathrm{O}$ is :",
    [
      "10",
      "11",
      "6",
      "8"
    ],
    1,
    "NEET 2025 · Isomerism",
    "For cyclic ethers O should be in ring * carbon here is chiral\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_03a3fe1c6645.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_6e19f49e992b.webp]]\n\nTotal number of isomers $=2+1+1+1+2+1+2=10$"
  ],
  [
    "Among the given compounds I (benzene sp² C–H), II (terminal alkyne sp C–H), and III (cyclopropene sp³ C–H), the correct order of bond dissociation energy of the C–H bond marked with * is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2025_q120_1.svg]]",
    [
      "III > II > I",
      "II > III > I",
      "II > I > III",
      "I > II > III"
    ],
    3,
    "NEET 2025 · Stability Of Intermediate",
    "Higher s-character yields a shorter, stronger C–H bond: sp (II, 50% s) > sp² (I, 33% s) > sp³ / resonance-stabilized cyclopropenyl radical (III). Thus II > I > III."
  ],
  [
    "Match List-I with List-II\n\n[[TABLE]]\n[[TH]] || List - I (Mixture) || || List - II (Method of separation)\nA || $\\mathrm{CHCl}_{3}+\\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{NH}_{2}$ || I || Distillation under reduced pressure\nB || Crude oil in petroleum industry || II || Steam distillation\nC || Glycerol from spent-lye || III || Fractional distillation\nD || Aniline - water || IV || Simple distillation\n[[/TABLE]]\n\nChoose the correct answer from the options given below:",
    [
      "A-III, B-IV, C-I, D-II",
      "A-III, B-IV, C-II, D-I",
      "A-IV, B-III, C-I, D-II",
      "A-IV, B-III, C-II, D-I"
    ],
    3,
    "NEET 2025 · Purification Of Organic Compounds",
    "[[TABLE]]\n[[TH]] || List - I (Mixture) || || List - II (Method of separation)\nA || $\\mathrm{CHCl}_{3}+\\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{NH}_{2}$ || I || Simple distillation\nB || Crude oil in petroleum industry || II || Fractional distillation\nC || Glycerol from spent-lye || III || Distillation under reduced pressure\nD || Aniline - water || IV || Steam distillation\n[[/TABLE]]"
  ],
  [
    "Which one of the following compounds can exist as cis-trans isomers?",
    [
      "1, 1-Dimethylcyclopropane",
      "1, 2-Dimethylcyclohexane",
      "Pent-1-ene",
      "2-Methylhex-2-ene"
    ],
    2,
    "NEET 2025 · Isomerism",
    "Cis-trans isomers shown by:\nCondition: Restricted rotation around double bond\nOr\nDifferent group around double bond\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_b7698fee7210.webp]]"
  ],
  [
    "Match List-I with List-II\n\n[[TABLE]]\n[[TH]] || List - I (Ion) || || List - II (Group Number in Cation Analysis)\nA || $\\mathrm{Co}^{2+}$ || I || Group-I\nB || $\\mathrm{Mg}^{2+}$ || II || Group-III\nC || $\\mathrm{Pb}^{2+}$ || III || Group-IV\nD || $\\mathrm{Al}^{3+}$ || IV || Group-VI\n[[/TABLE]]\n\nChoose the correct answer from the options given below :",
    [
      "A-III, B-II, C-IV, D-I",
      "A-III, B-II, C-I, D-IV",
      "A-III, B-IV, C-II, D-I",
      "A-III, B-IV, C-I, D-II"
    ],
    4,
    "NEET 2025 · Qualitative Analysis Of Organic Compounds",
    "[[TABLE]]\n[[TH]] || List - I (Ion) || || List - II (Group Number in Cation Analysis)\nA || $\\mathrm{Co}^{2+}$ || I || Group-IV\nB || $\\mathrm{Mg}^{2+}$ || II || Group-VI\nC || $\\mathrm{Pb}^{2+}$ || III || Group-I\nD || $\\mathrm{Al}^{3+}$ || IV || Group-III\n[[/TABLE]]"
  ],
  [
    "The correct IUPAC name of the compound is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2024-re-examination_q115_1.svg]]",
    [
      "4-ethyl-1-fluoro-2-nitrobenzene",
      "4-ethyl-1-fluoro-6-nitrobenzene",
      "3-ethyl-6-fluoro-1-nitrobenzene",
      "1-ethyl-4-fluoro-3-nitrobenzene"
    ],
    1,
    "NEET 2024 (Re-Examination) · Iupac Nomenclature",
    "Lowest locant set is (1, 2, 4). Alphabetical order at locant 1 chooses fluoro (F) before nitro (N) and ethyl (E): 4-ethyl-1-fluoro-2-nitrobenzene."
  ],
  [
    "A steam volatile organic compound which is immiscible with water has a boiling point of $250^{\\circ }\\mathrm{C}$. During steam distillation, a mixture of this organic compound and water will boil :",
    [
      "above $100^{\\circ }\\mathrm{C}$ but below $250^{\\circ }\\mathrm{C}$",
      "above $250^{\\circ }\\mathrm{C}$",
      "at $250^{\\circ }\\mathrm{C}$",
      "close to but below $100^{\\circ }\\mathrm{C}$"
    ],
    4,
    "NEET 2024 (Re-Examination) · Purification Of Organic Compounds",
    "Steam distillation is a separation technique used for purifying organic compounds that are immiscible with water and have high boiling points. In this method, the organic compound co-distills with water. The key concept here is that the total vapor pressure of the mixture is the sum of the vapor pressures of the organic compound and water. When the total vapor pressure equals atmospheric pressure, the mixture will boil.\nFor a compound that has a boiling point of $250^{\\circ }\\mathrm{C}$ and is immiscible with water, during steam distillation, the boiling point of the mixture will be influenced by both the vapor pressure of water and the organic compound. Since water has a boiling point of $100^{\\circ }\\mathrm{C}$, steam distillation allows the mixture to boil at a temperature lower than the boiling point of the organic compound when in pure form. This is because the partial pressures of both the water and the organic compound add up to reach the atmospheric pressure more quickly than either would alone.\nPractically, the mixture will boil at a temperature close to the boiling point of water, which is $100^{\\circ }\\mathrm{C}$. Hence, the correct answer is:\nOption D close to but below $100^{\\circ }\\mathrm{C}$"
  ],
  [
    "Match List-I with List-II :\n\n[[TABLE]]\n[[TH]] || List - I (Test/reagent) || || List - II (Radical identified)\n(A) || Lake Test || (I) || NO${}_{3}^{-}$\n(B) || Nessler's Reagent || (II) || Fe${}^{3+}$\n(C) || Potassium sulphocyanide || (III) || Al${}^{3+}$\n(D) || Brown Ring Test || (IV) || NH${}_{4}^{+}$\n[[/TABLE]]\n\nChoose the correct answer from the options given below :",
    [
      "A-IV, B-II, C-III, D-I",
      "A-II, B-IV, C-III, D-I",
      "A-II, B-III, C-IV, D-I",
      "A-III, B-IV, C-II, D-I"
    ],
    4,
    "NEET 2024 (Re-Examination) · Qualitative Analysis Of Organic Compounds",
    "$\\text{ Lake test }\\ -\\ \\mathrm{Al}^{3+}$\n$\\text{ Nessler’s reagent }\\ -\\ \\mathrm{NH}_{4}^{+}$\n$\\text{Potassium sulphocyanide }\\ -\\ \\mathrm{Fe}^{3+}$\n$\\text{ Brown ring test }\\ -\\ \\mathrm{NO}_{3}^{-}$"
  ],
  [
    "Methyl group attached to a positively charged carbon atom stabilizes the carbocation due to",
    [
      "–I inductive effect",
      "electromeric effect",
      "hyperconjugation",
      "mesomeric effect"
    ],
    3,
    "NEET 2024 (Re-Examination) · Stability Of Intermediate",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_f5e3ce6743d0.webp]]\n\nMethyl group attached to a positively charged carbon atom stabilizes the carbocation due to hyperconjugation and +I effect."
  ],
  [
    "The most stable carbocation among the following is:",
    [
      "2-Methylpentan-3-yl cation (2°, 3 α-H) $\\mathrm{CH_3CH_2\\overset{+}{C}HCH(CH_3)_2}$",
      "4-Methylpentan-2-yl cation (2°, 5 α-H) $\\mathrm{CH_3\\overset{+}{C}HCH_2CH(CH_3)_2}$",
      "Cyclopentylmethyl cation (1°) $\\mathrm{C_5H_9\\overset{+}{C}H_2}$",
      "1-Methylcyclohexyl cation (3°, 7 α-H) $\\mathrm{1\\text{-}CH_3\\text{-}C_6H_{10}^+}$"
    ],
    4,
    "NEET 2024 · Stability Of Intermediate",
    "The 1-methylcyclohexyl cation is a tertiary carbocation stabilized by 7 hyperconjugable α-hydrogens, making it the most stable."
  ],
  [
    "A compound with a molecular formula of $\\mathrm{C}_{6}\\mathrm{H}_{14}$ has two tertiary carbons. Its IUPAC name is :",
    [
      "n-hexane",
      "2-methylpentane",
      "2,3-dimethylbutane",
      "2,2-dimethylbutane"
    ],
    3,
    "NEET 2024 · Iupac Nomenclature",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_70affd139bde.webp]]"
  ],
  [
    "On heating, some solid substances change from solid to vapour state without passing through liquid state. The technique used for the purification of such solid substances based on the above principle is known as",
    [
      "Crystallization",
      "Sublimation",
      "Distillation",
      "Chromatography"
    ],
    2,
    "NEET 2024 · Purification Of Organic Compounds",
    "The technique described in the question is known as sublimation. Sublimation is a process where a solid turns directly into a gas without passing through the intermediate liquid state. This physical change occurs under specific conditions of temperature and pressure and is characteristic of certain substances.\nOption B: Sublimation is the correct answer because it directly describes the process of solid substances transforming into vapour without becoming liquid first. For example, substances like iodine, naphthalene, and dry ice (solid carbon dioxide) sublimate when heated under normal atmospheric conditions. Sublimation is not only a fascinating chemical process but is also exploited in various scientific and industrial applications, including purification of substances, where impurities do not sublimate and can thus be easily separated from the vaporized material.\nThe other options provided do not describe this process:\n\n• Crystallization (Option A) involves the formation of solid crystals from a homogeneous solution. It is typically used to purify solids wherein the impurities remain dissolved in the solvent.\n\n• Distillation (Option C) is a process used to separate mixtures based on differences in the conditions required to change the phase (liquid phase) of the components of the mixture. It does not involve direct transition from solid to gas.\n\n• Chromatography (Option D) is a method for separating components of a mixture based on differences in their movement through a stationary medium under the influence of a solvent or carrier gas. It does not involve the phase transition of solid to gas directly."
  ],
  [
    "During the preparation of Mohr's salt solution (Ferrous ammonium sulphate), which of the following acid is added to prevent hydrolysis of $\\mathrm{Fe}^{2+}$ ion?",
    [
      "dilute hydrochloric acid",
      "concentrated sulphuric acid",
      "dilute nitric acid",
      "dilute sulphuric acid"
    ],
    4,
    "NEET 2024 · Qualitative Analysis Of Organic Compounds",
    "Mohr's salt is the ammonium iron(II) sulfate, with the chemical formula $(\\mathrm{NH}_{4}\\ )_{2}\\mathrm{Fe}(\\mathrm{SO}_{4}\\ )_{2}\\cdot 6\\mathrm{H}_{2}\\ \\mathrm{O}$. It is known for its stability compared to the other iron(II) salts which tend to readily oxidize to iron(III) salts when exposed to the air. To prevent the oxidation and hydrolysis of the $\\mathrm{Fe}^{2+}$ ion during the preparation of Mohr's salt, an acid is added. This acid serves several purposes: it maintains the acidic environment necessary to prevent hydrolysis, aids in the solubilization of iron(II) sulfate, and minimizes the oxidation of $\\mathrm{Fe}^{2+}$ ions to $\\mathrm{Fe}^{3+}$.\nThe options provided give four different types of acids, from which one needs to be selected for the preparation of this salt. We can evaluate them based on their appropriateness:\n\n• Dilute Hydrochloric Acid: While capable of maintaining a low pH to prevent oxidation, HCl can potentially introduce chloride ions ($\\bar{\\mathrm{Cl}}$), which can form complexes with iron, changing the composition of the solution.\n\n• Concentrated Sulphuric Acid: This choice is too strong and can lead to excessive acidity as well as potential safety issues during handling and dilution. It is unnecessary for this application.\n\n• Dilute Nitric Acid: Nitric acid is an oxidizing agent and can promote the oxidation of $\\mathrm{Fe}^{2+}$ to $\\mathrm{Fe}^{3+}$, which is undesirable in the preparation of Mohr's salt.\n\n• Dilute Sulphuric Acid: This is a very common choice since it helps maintain the stability of the $\\mathrm{Fe}^{2+}$ ion without contributing extraneous ions that could form undesired complexes or products. Moreover, it keeps the solution acidic, helping prevent oxidation and hydrolysis, while not introducing any oxidizing characteristics.\n\nGiven these considerations, the best choice for preventing hydrolysis of the $\\mathrm{Fe}^{2+}$ ion during the preparation of Mohr's salt is Dilute Sulphuric Acid (Option D). This is because it maintains the suitable acidic conditions needed for stabilizing the ferrous ion and does not interfere with the redox stability of the iron by providing an oxidative chemical environment."
  ],
  [
    "Match List - I with List - II\n\n[[TABLE]]\n[[TH]] || List - I (Mixtures/Sample) || || List - II (Technique used for purification)\n(A) || Glycerol from spent lye || (I) || Steam distillation\n(B) || Chloroform + Aniline || (II) || Fractional distillation\n(C) || Fractions of crude oil || (III) || Distillation under reduced pressure\n(D) || Aniline + Water || (IV) || Distillation\n[[/TABLE]]\n\nChoose the correct answer from the options given below :",
    [
      "(A) - (III), (B) - (IV), (C) - (II), (D) - (I)",
      "(A) - (IV), (B) - (II), (C) - (I), (D) - (III)",
      "(A) - (I), (B) - (II), (C) - (III), (D) - (IV)",
      "(A) - (I), (B) - (III), (C) - (II), (D) - (IV)"
    ],
    1,
    "NEET 2023 Manipur · Purification Of Organic Compounds",
    "(A) Glycerol from spent lye $\\rightarrow$ Distillation under reduced pressure\n(B) Chloroform + Aniline $\\rightarrow$ Distillation\n(C) Fractions of crude oil $\\rightarrow$ Fractional distillation\n(D) Aniline + H${}_{2}$O $\\rightarrow$ Steam distillation"
  ],
  [
    "Which amongst the following compounds/species is least basic?",
    [
      "Urea $\\mathrm{(H_2N)_2C=O}$",
      "Protonated urea (positively charged) $\\mathrm{(H_2N)_2C^+-OH}$",
      "Guanidine $\\mathrm{(H_2N)_2C=NH}$",
      "Guanidinium ion (protonated) $\\mathrm{(H_2N)_2C=NH_2^+}$"
    ],
    2,
    "NEET 2023 Manipur · Acid And Base Strength",
    "Species B is already positively charged and lacks an available lone pair to accept a proton without generating a doubly charged unstable species (and is less stabilized than guanidinium)."
  ],
  [
    "Which amongst the following compounds will show geometrical isomerism?",
    [
      "Pent-1-ene",
      "2, 3-Dimethylbut-2-ene",
      "2-Methylprop-1-ene",
      "3, 4-Dimethylhex-3-ene"
    ],
    4,
    "NEET 2023 Manipur · Isomerism",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_2ba72ff5ac15.webp]]"
  ],
  [
    "Given below are two statements:\nStatement I : In an organic compound, when inductive and electromeric effects operate in opposite directions, the inductive effect predominates.\nStatement II : Hyperconjugation is observed in o-xylene.\nIn the light of the above statements, choose the correct answer from the options given below :",
    [
      "Statement-I is true but Statement-II is false.",
      "Statement-I is false but Statement-II is true.",
      "Both Statement-I and Statement-II are true.",
      "Both Statement-I and Statement-II are false."
    ],
    2,
    "NEET 2023 Manipur · Electron Displacement Effect",
    "To address these statements, let's analyze each one :\nStatement I : \"In an organic compound, when inductive and electromeric effects operate in opposite directions, the inductive effect predominates.\"\n\n• The inductive effect refers to the transmission of charge through a chain of atoms in a molecule by electrostatic induction. It's a permanent effect.\n\n• The electromeric effect is a temporary effect, occurring when a reagent approaches a double bond or a polar molecule and causes electrons to shift entirely from one atom to another.\n\n• Generally, in organic chemistry, the inductive effect is considered to be a weaker effect compared to the electromeric effect. When both effects are present and oppose each other, the electromeric effect, being a more dominant electronic effect, usually prevails.\n\nStatement II : \"Hyperconjugation is observed in o-xylene.\"\n\n• Hyperconjugation is a phenomenon where electrons in a sigma bond (usually C-H or C-C) are delocalized into an adjacent empty or partially filled p-orbital or pi-orbital, stabilizing the system.\n\n• o-Xylene is an aromatic compound with two methyl groups attached to the benzene ring in ortho positions. However, hyperconjugation typically occurs in alkenes or carbocations where there is an adjacent p-orbital. In o-xylene, the aromatic system is already stabilized by resonance, and the hyperconjugation of the methyl groups does not significantly contribute to this stability.\n\nBased on these explanations :\n\n• Statement I is false because the electromeric effect is generally stronger than the inductive effect.\n\n• Statement II is true as hyperconjugation can be observed in o-xylene, although its impact on the molecule's stability is minimal compared to the aromatic resonance.\n\nThus, the correct option is :\n\nOption B : Statement-I is false but Statement-II is true."
  ],
  [
    "The number of $\\sigma$ bonds, $\\pi$ bonds and lone pair of electrons in pyridine, respectively are:",
    [
      "12, 3, 0",
      "11, 3, 1",
      "12, 2, 1",
      "11, 2, 0"
    ],
    2,
    "NEET 2023 · Iupac Nomenclature",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_d9837abed197.webp]]"
  ],
  [
    "In Lassaigne's extract of an organic compound, both nitrogen and sulphur are present, which gives blood red colour with $\\mathrm{Fe}^{3+}$ due to the formation of-",
    [
      "NaSCN",
      "$[\\mathrm{Fe}(\\mathrm{CN}\\ )_{5}\\mathrm{NOS}\\ ]^{4-}$",
      "$[\\mathrm{Fe}(\\mathrm{SCN}\\ )]^{2+}$",
      "$\\mathrm{Fe}_{4}[\\mathrm{Fe}\\ (\\mathrm{CN}_{6}\\ )\\ ]_{3}\\ \\cdot \\mathrm{xH}_{2}\\ \\mathrm{O}$"
    ],
    3,
    "NEET 2023 · Purification Of Organic Compounds",
    "Sol. In case nitrogen and sulphur both are present in an organic compound, sodium thiocyanate is formed, it give blood red colour and no prussian blue since there are no free cyanide Ions\n$\\mathrm{Na}+\\mathrm{C}+\\mathrm{N}+\\mathrm{S}\\rightarrow \\ \\mathrm{NaSCN}$\n$\\mathrm{Fe}^{+3}+\\mathrm{SCN}^{\\ominus }\\ \\longrightarrow \\ [\\mathrm{Fe}(\\mathrm{SCN}\\ )]^{2+}$ Blood red"
  ],
  [
    "Consider the given 7 species (naphthalene, cyclopentadienyl anion, cyclobutadiene, cyclopropenyl anion, cyclopropenyl cation, cyclooctatetraene, anthracene). The number of species which obey Hückel's rule (4n + 2 π electrons, planar, cyclic, conjugated) is:",
    [
      "6",
      "2",
      "5",
      "4"
    ],
    4,
    "NEET 2023 · Aromaticity",
    "The 4 aromatic species obeying Hückel's rule are naphthalene (10π), cyclopentadienyl anion (6π), cyclopropenyl cation (2π), and anthracene (14π)."
  ],
  [
    "Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A) : Chlorine is an electron withdrawing group but it is ortho, para directing in electrophilic aromatic substitution.\nReason (R) : Inductive effect of chlorine destabilises the intermediate carbocation formed during the electrophilic substitution, however due to the more pronounced resonance effect, the halogen stabilises the carbocation at ortho and para positions.\nIn the light of the above statements, choose the most appropriate answer from the options given below :",
    [
      "(A) is not correct but (R) is correct",
      "Both (A) and (R) are correct and (R) is the correct explanation of (A)",
      "Both (A) and (R) are correct but (R) is not the correct explanation of (A)",
      "(A) is correct but (R) is not correct"
    ],
    2,
    "NEET 2022 Phase 2 · Electron Displacement Effect",
    "Chlorine withdraws electrons through its $-$I effect, which destabilises the intermediate carbocation and makes the ring less reactive. So chlorine is an electron withdrawing group, and (A) is correct.\nChlorine also releases electrons through its +R effect. This resonance stabilises the carbocation, and the effect is more pronounced when the electrophile attacks the ortho and para positions, because only then can the positive charge reach the carbon bonded to chlorine. Reactivity is controlled by the $-$I effect, but orientation is controlled by resonance, so substitution takes place at the ortho and para positions.\nHence both (A) and (R) are correct and (R) is the correct explanation of (A)."
  ],
  [
    "What is the hybridization shown by C[[SUB:1]] and C[[SUB:2]] carbons, respectively in the given compound?\nOHC $-$ CH = CH $-$ CH[[SUB:2]]COOCH[[SUB:3]]",
    [
      "sp[[SUP:3]] and sp[[SUP:3]]",
      "sp[[SUP:2]] and sp[[SUP:3]]",
      "sp[[SUP:2]] and sp[[SUP:2]]",
      "sp[[SUP:3]] and sp[[SUP:2]]"
    ],
    2,
    "NEET 2022 Phase 2 · Iupac Nomenclature",
    "$-$COOCH[[SUB:3]] has higher priority than $-$ C = C $-$ and $-$ CHO in IUPAC nomenclature.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_ec0fa8fc1c97.webp]]\n\nC[[SUB:1]] = sp[[SUP:2]]\nC[[SUB:2]] = sp[[SUP:3]]"
  ],
  [
    "Which of the following is the most stable carbocation?",
    [
      "1-Methylcyclohexa-2,4-dien-1-yl / conjugated tertiary cation\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2022-phase-2_q114_opt1.svg]]",
      "Allylic secondary cyclohexenyl cation",
      "Primary cyclohexylmethyl cation",
      "Secondary 2-methylcyclohexyl cation"
    ],
    1,
    "NEET 2022 Phase 2 · Stability Of Intermediate",
    "The conjugated tertiary dienyl carbocation\n(A) enjoys the maximum resonance delocalization plus hyperconjugation stabilization among the given structures."
  ],
  [
    "Which compound amongst the following is NOT an aromatic compound?",
    [
      "Cyclopentadienyl anion (6 π e⁻, planar) $\\mathrm{C_5H_5^-}$",
      "Tropylium cation (6 π e⁻, planar) $\\mathrm{C_7H_7^+}$",
      "Cyclopropenyl cation (2 π e⁻, planar) $\\mathrm{C_3H_3^+}$",
      "Cycloheptatriene (sp³ CH₂, non-planar) $\\mathrm{C_7H_8}$"
    ],
    4,
    "NEET 2022 Phase 1 · Aromaticity",
    "Cycloheptatriene contains an sp³-hybridized CH₂ carbon that breaks cyclic conjugation and makes the ring non-planar, so it is non-aromatic."
  ],
  [
    "The incorrect statement regarding chirality is",
    [
      "S[[SUB:N]]1 reaction yields 1 : 1 mixture of both enantiomers",
      "The product obtained by S[[SUB:N]]2 reaction of haloalkane having chirality at the reactive site shows inversion of configuration",
      "Enantiomers are superimposable mirror images on each other",
      "A racemic mixture shows zero optical rotation"
    ],
    3,
    "NEET 2022 Phase 1 · Isomerism",
    "The stereoisomers related to each other as non-superimposable mirror image are called enantiomers."
  ],
  [
    "Kjeldahl's method for the estimation of nitrogen can be used to estimate the amount of nitrogen in which one of the following compounds?",
    [
      "Nitrobenzene $\\mathrm{C_6H_5NO_2}$",
      "Pyridine $\\mathrm{C_5H_5N}$",
      "Aniline $\\mathrm{C_6H_5NH_2}$",
      "Azobenzene $\\mathrm{C_6H_5-N=N-C_6H_5}$"
    ],
    3,
    "NEET 2022 Phase 1 · Purification Of Organic Compounds",
    "Kjeldahl's method does not apply to nitro compounds, azo compounds, or nitrogen present inside aromatic rings (pyridine). Only aniline converts quantitatively into (NH₄)₂SO₄."
  ],
  [
    "The correct IUPAC name of the following compound is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2022_q115_1.svg]]",
    [
      "1-bromo-5-chloro-4-methylhexan-3-ol",
      "6-bromo-2-chloro-4-methylhexan-4-ol",
      "1-bromo-4-methyl-5-chlorohexan-3-ol",
      "6-bromo-4-methyl-2-chlorohexan-4-ol"
    ],
    1,
    "NEET 2022 Phase 1 · Iupac Nomenclature",
    "Numbering from the end that gives –OH locant 3 and the lowest substituent set (1-bromo, 4-methyl, 5-chloro), listed alphabetically: 1-bromo-5-chloro-4-methylhexan-3-ol."
  ],
  [
    "The compound which shows metamerism is :",
    [
      "C[[SUB:4]]H[[SUB:10]]O",
      "C[[SUB:5]]H[[SUB:12]]",
      "C[[SUB:3]]H[[SUB:8]]O",
      "C[[SUB:3]]H[[SUB:6]]O"
    ],
    1,
    "NEET 2021 · Isomerism",
    "Metamerism compound which have\nsame molecular formula but different\nnumber of carbon atoms on either sides of functional group are known as\nmetamers and this phenomenon is\nknown as metamerism.\n\nCompounds with formula C[[SUB:4]]H[[SUB:10]]O has ether functional group in\nwhich following arrangements\nare possible. So, it shows\nmetamerism. For example\n\nCH[[SUB:3]] - CH[[SUB:2]] - O - CH[[SUB:2]] - CH[[SUB:3]],\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_20d99369ba1e.webp]]\n\nand CH[[SUB:3]] - O - CH[[SUB:2]] - CH[[SUB:2]] - CH[[SUB:3]] are metamers as structure of alkyl chains are different around the functional group."
  ],
  [
    "The correct structure of 2,6-dimethyl-dec-4-ene is:",
    [
      "10-carbon chain with methyls at C2, C6 and double bond at C4=C5\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2021_q102_opt1.svg]]",
      "10-carbon chain with double bond at C5=C6",
      "10-carbon chain with double bond at C3=C4",
      "10-carbon chain with methyl on the double bond"
    ],
    1,
    "NEET 2021 · Iupac Nomenclature",
    "Numbering from the end closest to the methyl substituent and double bond puts the two methyl branches at C2 and C6, and the cis double bond between C4 and C5."
  ],
  [
    "Dihedral angle of least stable conformer of ethane is :",
    [
      "0${}^{\\circ }$",
      "120${}^{\\circ }$",
      "180${}^{\\circ }$",
      "60${}^{\\circ }$"
    ],
    1,
    "NEET 2021 · Isomerism",
    "Ethane has two conformers (i) Eclipsed (ii) Staggered\n\nEclipsed conformer is least stable while staggered conformer is most stable. In eclipsed conformer the dihedral angle is 0${}^{\\circ }$.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_fe5e01e47d9f.webp]]"
  ],
  [
    "A liquid compound (x) can be purified by steam distillation only if it is",
    [
      "Not steam volatile, immiscible with water",
      "Steam volatile, immiscible with water",
      "Not steam volatile, miscible with water",
      "Steam volatile, miscible with water"
    ],
    2,
    "NEET 2020 Phase 2 · Purification Of Organic Compounds",
    "In steam distillation the mixture boils when $p_{\\mathrm{liquid}}+p_{\\mathrm{water}}$ equals the atmospheric pressure, i.e. below the boiling point of the liquid.\nThe compound must be steam volatile so that it distils over with steam, and immiscible with water so that it separates from the condensed water (e.g. aniline).\nA non-volatile compound does not distil, and a miscible one cannot be separated from water."
  ],
  [
    "Paper chromatography is an example of :",
    [
      "Partition chromatography",
      "Thin layer chromatography",
      "Column chromatography",
      "Adsorption chromatography"
    ],
    1,
    "NEET 2020 Phase 1 · Purification Of Organic Compounds",
    "Paper chromatography is a type of partition chromatography in which a special quality paper known as chromatography paper is used."
  ],
  [
    "A tertiary butyl carbocation is more stable than a secondary butyl carbocation because of which of the following?",
    [
      "+R effect of $-$\nCH[[SUB:3]] groups",
      "$-$\nR effect of $-$\nCH[[SUB:3]] groups",
      "Hyperconjugation",
      "$-$\nI effect of $-$\nCH[[SUB:3]] groups"
    ],
    3,
    "NEET 2020 Phase 1 · Stability Of Intermediate",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_5f43a75564dc.webp]]\n\nMore the number of $\\alpha$$-$\nH atoms, more will be the hyper conjugation effect hence more will be the stability of carbocation."
  ],
  [
    "The most stable carbocation, among the following, is",
    [
      "$\\mathrm{CH}_{3}-\\mathrm{CH}_{2}\\ -\\mathrm{C}^{\\oplus }\\mathrm{H}_{2}$",
      "$(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{C}-\\mathrm{C}^{\\oplus }\\mathrm{H}-\\mathrm{CH}_{3}$",
      "$\\mathrm{CH}_{3}-\\mathrm{CH}_{2}\\ -\\mathrm{C}^{\\oplus }\\mathrm{H}-\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{3}$",
      "$\\mathrm{CH}_{3}-\\mathrm{C}^{\\oplus }\\mathrm{H}-\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{3}$"
    ],
    4,
    "NEET 2019 (Odisha) · Stability Of Intermediate",
    "(1) is a primary carbocation; (2), (3) and (4) are secondary carbocations, stabilised by hyperconjugation with the C–H bonds on the carbons next to $\\mathrm{C}^{+}$ (α-hydrogens).\nNumber of α-H: (1) 2; (2) 3 (the $\\mathrm{C}(\\mathrm{CH}_{3}\\ )_{3}$ carbon has no H); (3) 2 + 2 = 4; (4) 3 + 2 = 5.\nMore α-hydrogens give more hyperconjugative structures, so (4) is the most stable."
  ],
  [
    "The compound that is most difficult to protonate is:",
    [
      "Water $\\mathrm{H_2O}$",
      "Methanol $\\mathrm{CH_3OH}$",
      "Dimethyl ether $\\mathrm{CH_3OCH_3}$",
      "Phenol $\\mathrm{C_6H_5OH}$"
    ],
    4,
    "NEET 2019 · Acid And Base Strength",
    "In phenol, the lone pair on oxygen is delocalized into the benzene ring by resonance, making it far less available for protonation than in water, methanol, or dimethyl ether."
  ],
  [
    "Which of the following carbocations is expected to be most stable?",
    [
      "Structure A\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2018_q092_opt1.svg]]",
      "Structure B\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2018_q092_opt2.svg]]",
      "Structure C (charge farthest from –NO₂)\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2018_q092_opt3.svg]]",
      "Structure D\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2018_q092_opt4.svg]]"
    ],
    3,
    "NEET 2018 · Stability Of Intermediate",
    "In C, the positive charge is located farthest from the strongly electron-withdrawing –NO₂ group, avoiding direct destabilization at the ipso/ortho position."
  ],
  [
    "Which of the following molecules represents\nthe order of hybridisation sp[[SUP:2]]\n, sp[[SUP:2]]\n, sp, sp from\nleft to right atoms?",
    [
      "HC $\\equiv$ C — C $\\equiv$ CH",
      "CH[[SUB:2]] =\nCH — C $\\equiv$ CH",
      "CH[[SUB:2]] =\nCH — CH = CH[[SUB:2]]",
      "CH[[SUB:3]] — CH = CH — CH[[SUB:3]]"
    ],
    2,
    "NEET 2018 · Iupac Nomenclature",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_76109aa48780.webp]]"
  ],
  [
    "The most suitable method of separation of 1 : 1 mixture of ortho and para-nitrophenols is",
    [
      "chromatography",
      "crystallisation",
      "steam distillation",
      "sublimation."
    ],
    3,
    "NEET 2017 · Purification Of Organic Compounds",
    "Steam distillation is the most suitable method\nof separation of 1 : 1 mixture of ortho and para\nnitrophenols as there is intramolecular hydrogen\nbonding in o-nitrophenol."
  ],
  [
    "The correct statement regarding electrophile is",
    [
      "electrophile is a negatively charged species and form a bond by accepting a pair of electrons from another electrophile",
      "electrophiles are generally neutral species and can form a bond by accepting a pair of electrons from a nucleophile",
      "electrophile can be either neutral or positively charged species and can form a bond by accepting a pair of electrons from a nucleophile",
      "electrophile is a negatively charged species and can form a bond by accepting a pair of electrons from a nucleophile."
    ],
    3,
    "NEET 2017 · Attacking Reagents",
    "Electrophile can be either neutral or positively charged species and can form a bond by accepting a pair of\nelectrons from a nucleophile."
  ],
  [
    "The IUPAC name of the given compound is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2017_q091_1.svg]]",
    [
      "5-formylhex-2-en-3-one",
      "5-methyl-4-oxohex-2-en-5-al",
      "3-keto-2-methylhex-5-enal",
      "3-keto-2-methylhex-4-enal"
    ],
    4,
    "NEET 2017 · Iupac Nomenclature",
    "The aldehyde group (–CHO) has higher priority than the ketone and alkene, so numbering begins at –CHO (C1). This places methyl at C2, keto at C3, and the double bond at C4: 3-keto-2-methylhex-4-enal."
  ],
  [
    "With respect to the conformers of ethane, which of the following statements is true?",
    [
      "Bond angle changes but bond length remains same.",
      "Both bond angle and bond length change.",
      "Both bond angle and bond length remain same.",
      "Bond angle remains same but bond length changes."
    ],
    3,
    "NEET 2017 · Isomerism",
    "Conformers are the isomers which are formed\nby rotation about single bonds without any cleavage\nof any bond. These conformers have same bond\nangle between them and have same bond length\nwhile their dihedral angle changes."
  ],
  [
    "Which among the given molecules can exhibit tautomerism?\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q087_1.svg]]",
    [
      "III only",
      "Both I and III",
      "Both I and II",
      "Both II and III"
    ],
    1,
    "NEET 2016 Phase 2 · Isomerism",
    "I and II cannot enolize due to Bredt's rule / lack of an enolizable α-hydrogen outside the bridgehead. Only III has an enolizable α-CH₂ group capable of forming a stable enol tautomer."
  ],
  [
    "Which of the following biphenyls is optically active?",
    [
      "2,2'-Diiodobiphenyl\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-1_q089_opt1.svg]]",
      "2,6-Dimethylbiphenyl\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-1_q089_opt2.svg]]",
      "3-Iodo-3'-nitrobiphenyl\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-1_q089_opt3.svg]]",
      "2,2'-Dibromo-6,6'-diiodobiphenyl\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-1_q089_opt4.svg]]"
    ],
    4,
    "NEET 2016 Phase 1 · Isomerism",
    "Bulky ortho substituents (Br and I) on both rings restrict rotation about the C–C single bond, making 2,2'-dibromo-6,6'-diiodobiphenyl non-planar and chiral (optically active atropisomer)."
  ],
  [
    "The correct statement regarding the comparison of staggered and eclipsed conformations of ethane, is",
    [
      "the eclipsed conformation of ethane is more stable than staggered conformation even though the eclipsed conformation has torsional strain",
      "the staggered conformation of ethane is more stable than eclipsed conformation, because staggered conformation has no torsional strain",
      "the staggered conformation of ethane is less stable than eclipsed conformation, because staggered conformation has torsional strain",
      "the eclipsed conformation of ethane is more stable than staggered conformation, because eclipsed conformation has no torsional strain."
    ],
    2,
    "NEET 2016 Phase 1 · Isomerism",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_aa1b12101ed9.webp]]\n\nIn staggered conformation any two hydrogen atoms on adjacent carbon atoms are as far apart as possible there by minimising repulsion between the electron clouds $\\sigma$- of bonds of two non-bonded H-atoms (torsional strain)"
  ],
  [
    "Which of the following statements is not correct for a nucleophile?",
    [
      "Ammonia is a nucleophile.",
      "Nucleophiles attack low e[[SUP:$-$]] density sites.",
      "Nucleophiles are not electron seeking.",
      "Nucleophile is a Lewis acid."
    ],
    4,
    "AIPMT 2015 · Attacking Reagents",
    "Nucleophile is a species that provide electron\nwhile species which are deficient of electrons are\ntermed as lewis acid, hence nucleophiles are\nusually lewis bases."
  ],
  [
    "The possible stereo-structures of CH[[SUB:3]]CHOHCOOH, which are optically active, are called",
    [
      "atropisomers",
      "enantiomers",
      "mesomers",
      "diastereomers"
    ],
    2,
    "AIPMT 2015 · Isomerism",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_7b0c2aea0214.webp]]\n\nThey are enantiomers (non-superimposable\nmirror images)"
  ],
  [
    "The total number of π-bond electrons in the following structure is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015-cancelled-paper_q088_1.svg]]",
    [
      "12",
      "16",
      "4",
      "8"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Iupac Nomenclature",
    "There are 4 C=C double bonds (4 π-bonds). Each π-bond contains 2 electrons, so 4 × 2 = 8 π-bond electrons."
  ],
  [
    "Which of the given compounds (I, II, III) can exhibit tautomerism?\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015-cancelled-paper_q090_1.svg]]",
    [
      "II and III",
      "I, II and III",
      "I and II",
      "I and III"
    ],
    2,
    "AIPMT 2015 Cancelled Paper · Isomerism",
    "All three cyclohexenones possess at least one enolizable α- or vinylogous γ-hydrogen capable of keto–enol tautomerism (option B: I, II and III)."
  ],
  [
    "Which of the following is the most correct electron displacement for a nucleophilic reaction to take place?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015-cancelled-paper_q091_opt1.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015-cancelled-paper_q091_opt2.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015-cancelled-paper_q091_opt3.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015-cancelled-paper_q091_opt4.svg]]"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Attacking Reagents",
    "In option A, the +I effect of –CH₃ pushes π-electrons toward the C–Cl bond, facilitating concerted expulsion of the leaving group Cl⁻."
  ],
  [
    "In Duma's method for estimation of nitrogen, 0.25 g of an organic compound gave 40 mL of nitrogen collected at 300 K temperature and 725 mm pressure. If the aqueous tension at 300 K is 25 mm, the percentage of nitrogen in the compound is",
    [
      "16.75",
      "15.76",
      "17.36",
      "18.20"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Qualitative Analysis Of Organic Compounds",
    "Pressure of dry nitrogen after subtracting the aqueous tension: $P_{1}=725\\ -25\\ =700\\ \\text{ }\\text{mm}$, with $V_{1}=40\\text{ }\\text{mL}$ and $T_{1}=300\\ \\text{ }\\text{K}$.\nVolume of nitrogen at STP ($P_{2}=760\\ \\text{ }\\text{mm}$, $T_{2}=273\\ \\text{ }\\text{K}$):\n$V_{2}=\\frac{P_{1}V_{1}T_{2}}{T_{1}P_{2}}\\ =\\frac{700\\times 40\\ \\times 273}{300\\times 760}\\ \\approx 33.5\\ \\text{ }\\text{mL}$\nAt STP, 22400 mL of $\\mathrm{N}_{2}$ has a mass of 28 g, so for 0.25 g of the compound:\n$\\%\\mathrm{N}=\\frac{28\\times V_{2}\\ \\times 100}{22400\\times 0.25}\\ =\\frac{28\\times 33.5\\ \\times 100}{22400\\times 0.25}\\ =16.75$\nHence, the correct option is (A)."
  ],
  [
    "Consider the following free radicals. Hyperconjugation occurs in:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015-cancelled-paper_q093_1.svg]]",
    [
      "III only",
      "I and III",
      "I only",
      "II only"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Electron Displacement Effect",
    "Neither radical I nor II has an α-hydrogen attached to an sp³ carbon adjacent to the radical centre. Radical III possesses an α-H on the adjacent CH(CH₃) carbon, so only III exhibits hyperconjugation."
  ],
  [
    "The enolic form of ethyl acetoacetate shown below has:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015-cancelled-paper_q094_1.svg]]",
    [
      "9 sigma bonds and 2 pi-bonds",
      "9 sigma bonds and 1 pi-bond",
      "18 sigma bonds and 2 pi-bonds",
      "16 sigma bonds and 1 pi-bond"
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Isomerism",
    "Counting every single bond (including all C–H and O–H bonds) in CH₃C(OH)=CHCOOC₂H₅ gives 18 σ-bonds and 2 π-bonds (one C=C and one C=O)."
  ],
  [
    "In which of the following compounds will C–Cl bond ionisation give the most stable carbocation?",
    [
      "$\\text{Ph}-\\text{CH}_2\\text{Cl}$",
      "$\\text{O}_2\\text{N}-\\text{CH}_2\\text{CH}_2\\text{Cl}$",
      "$(\\text{CH}_3)_2\\text{CH}-\\text{Cl}$",
      "$(\\text{CH}_3)_3\\text{C}-\\text{Cl}$"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Stability Of Intermediate",
    "In the official AIPMT 2015 (cancelled) key, tert-butyl chloride\n(D) yields the tertiary carbocation (CH₃)₃C⁺ stabilized by 9 hyperconjugable α-hydrogens (marked as the intended answer key)."
  ],
  [
    "In the Kjeldahl's method for estimation of nitrogen present in a soil sample, ammonia evolved from 0.75 g of sample neutralized 10 mL of 1 M H[[SUB:2]]SO[[SUB:4]]. The percentage of nitrogen in the soil is",
    [
      "37.33",
      "45.33",
      "35.33",
      "43.33"
    ],
    1,
    "AIPMT 2014 · Qualitative Analysis Of Organic Compounds",
    "10 ml, 1 M H[[SUB:2]]SO[[SUB:4]] = 20 ml, 1 M NH[[SUB:3]]\n\n$\\because$ wt of N in one mole NH[[SUB:3]] = 14\n\n$\\therefore$ 20 × 10[[SUP:–3]] mol NH[[SUB:3]] $\\rightarrow$\n20 × 10[[SUP:–3]] × 14 nitrogen\n\n$\\therefore$ 0.75 g of sample contains = $\\frac{14\\times 20\\times 10^{-3}}{0.75}\\times 100$\n\n= 37.33%"
  ],
  [
    "Arrange the following carbocations in increasing order of stability:\n\n$$\\text{1. }(\\text{CH}_3)_2\\overset{+}{\\text{C}}\\text{CH}_2\\text{CH}_3\\quad \\text{2. }(\\text{CH}_3)_3\\overset{+}{\\text{C}}\\quad \\text{3. }(\\text{CH}_3)_2\\overset{+}{\\text{C}}\\text{H}\\quad \\text{4. }\\text{CH}_3\\overset{+}{\\text{C}}\\text{H}_2\\quad \\text{5. }\\overset{+}{\\text{C}}\\text{H}_3$$",
    [
      "$5 < 4 < 3 < 1 < 2$",
      "$4 < 5 < 3 < 1 < 2$",
      "$1 < 5 < 4 < 3 < 2$",
      "$5 < 4 < 3 < 2 < 1$"
    ],
    1,
    "NEET 2013 (Karnataka) · Stability Of Intermediate",
    "By hyperconjugation and inductive effect: methyl (5) < primary (4) < secondary (3) < tertiary (1, 2). The official key gives 5 < 4 < 3 < 1 < 2 (option A)."
  ],
  [
    "What is the hybridisation state of the benzylic carbon in the benzyl carbocation (C₆H₅–CH₂⁺)?\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2013-karnataka_q097_1.svg]]",
    [
      "$sp^2$",
      "$spd^2$",
      "$sp^2d$",
      "$sp^3$"
    ],
    1,
    "NEET 2013 (Karnataka) · Stability Of Intermediate",
    "The positively charged benzylic carbon has 3 σ-bonds and an empty unhybridized p-orbital overlapping with the benzene π-system, so it is sp² hybridized."
  ],
  [
    "Homolytic fission of the following alkanes forms free radicals CH[[SUB:3]] $-$ CH[[SUB:3]], CH[[SUB:3]] $-$ CH[[SUB:2]] $-$ CH[[SUB:3]], (CH[[SUB:3]])[[SUB:2]]CH $-$ CH[[SUB:3]], CH[[SUB:3]] $-$ CH[[SUB:2]] $-$CH(CH[[SUB:3]])[[SUB:2]].\n\nIncreasing order of stability of the radicals is",
    [
      "$(CH_{3}\\ )_{2}C^{\\bullet }-CH_{2}\\ CH_{3}\\ <CH_{3}\\ -C^{\\bullet }H\\ -CH_{3}$\n$<CH_{3}\\ -C^{\\bullet }H_{2}\\ <(CH_{3}\\ )_{3}\\ C^{\\bullet }$",
      "$CH_{3}\\ -C^{\\bullet }H_{2}\\ <CH_{3}\\ -C^{\\bullet }HH-CH_{3}\\ <$\n$(CH_{3}\\ )_{2}C^{\\bullet }-CH_{2}\\ -CH_{3}\\ <(CH_{3}\\ )_{3}\\ C^{\\bullet }$",
      "$CH_{3}\\ -C^{\\bullet }H_{2}\\ <CH_{3}\\ -C^{\\bullet }H\\ -CH_{3}\\ <$\n$(CH_{3}\\ )_{3}C^{\\bullet }<(CH_{3}\\ )_{2}\\ C^{\\bullet }-CH_{2}\\ CH_{3}$",
      "$(CH_{3}\\ )_{3}C^{\\bullet }<(CH_{3}\\ )_{2}\\ C^{\\bullet }-CH_{2}\\ CH_{3}\\ <$\n$CH_{3}\\ -C^{\\bullet }H\\ -CH_{3}\\ <CH_{3}\\ -C^{\\bullet }H_{2}$"
    ],
    2,
    "NEET 2013 (Karnataka) · Stability Of Intermediate",
    "Stability depends on number of\nhyperconjugative structure. More the number of hyperconjugative structure, the greater is the stability."
  ],
  [
    "Which of the following chemical systems is NON-aromatic?",
    [
      "Benzene (6π)\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2013-karnataka_q100_opt1.svg]]",
      "Naphthalene (10π)\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2013-karnataka_q100_opt2.svg]]",
      "Thiophene (6π)\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2013-karnataka_q100_opt3.svg]]",
      "Cyclopentadiene (sp³ CH₂)\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2013-karnataka_q100_opt4.svg]]"
    ],
    4,
    "NEET 2013 (Karnataka) · Aromaticity",
    "Cyclopentadiene contains an sp³-hybridized CH₂ carbon that breaks cyclic conjugation, so it is non-aromatic. Benzene, naphthalene, and thiophene are all planar, conjugated (4n+2)π aromatic systems."
  ],
  [
    "Given structures I and II are:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2013-karnataka_q102_1.svg]]",
    [
      "identical",
      "a pair of conformers",
      "a pair of geometrical isomers",
      "a pair of optical isomers"
    ],
    2,
    "NEET 2013 (Karnataka) · Isomerism",
    "Rotating the C–C single bond of structure I yields structure II without breaking any bonds — they are conformational isomers (conformers)."
  ],
  [
    "The benzyl radical shown below is aromatic because it has:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/chem_q006_1.svg]]",
    [
      "7 p-orbitals and 7 unpaired electrons",
      "6 p-orbitals and 7 unpaired electrons",
      "6 p-orbitals and 6 unpaired electrons",
      "7 p-orbitals and 6 unpaired electrons"
    ],
    3,
    "NEET 2013 · Aromaticity",
    "The benzene ring itself retains 6 planar p-orbitals containing 6 π-electrons (Hückel 4n+2 rule, n=1), giving aromaticity."
  ],
  [
    "The structure of the isobutyl group in an organic compound is:",
    [
      "n-butyl $\\text{CH}_3-\\text{CH}_2-\\text{CH}_2-\\text{CH}_2-$",
      "tert-butyl $(\\text{CH}_3)_3\\text{C}-$",
      "isobutyl $(\\text{CH}_3)_2\\text{CH}-\\text{CH}_2-$",
      "sec-butyl $\\text{CH}_3-\\text{CH}(-)-\\text{CH}_2\\text{CH}_3$"
    ],
    3,
    "NEET 2013 · Iupac Nomenclature",
    "Isobutyl has a methyl branch at C2 attached through a primary –CH₂– point of attachment: (CH₃)₂CH–CH₂– (option C)."
  ],
  [
    "The structure of the compound whose IUPAC name is 3-ethyl-2-hydroxy-4-methylhex-3-en-5-ynoic acid is:",
    [
      "3-hydroxy-3-ethyl-4-methylhex-5-ynoic acid (no C3=C4) $\\text{HC}\\equiv\\text{C}-\\text{CH(CH}_3)-\\text{C(OH)(C}_2\\text{H}_5)-\\text{CH}_2\\text{COOH}$",
      "3-hydroxy-4-ethyl-2-methylhex-5-ynoic acid $\\text{HC}\\equiv\\text{C}-\\text{CH(OH)}-\\text{CH(C}_2\\text{H}_5)-\\text{CH(CH}_3)\\text{COOH}$",
      "3-ethyl-2-hydroxy-4-methylhex-5-ynoic acid (no C3=C4) $\\text{HC}\\equiv\\text{C}-\\text{CH(CH}_3)-\\text{CH(C}_2\\text{H}_5)-\\text{CH(OH)COOH}$",
      "3-ethyl-2-hydroxy-4-methylhex-3-en-5-ynoic acid $\\text{HC}\\equiv\\text{C}-\\text{C(CH}_3)=\\text{C(C}_2\\text{H}_5)-\\text{CH(OH)COOH}$"
    ],
    4,
    "NEET 2013 · Iupac Nomenclature",
    "Numbering from –COOH (C1): –OH at C2, –C₂H₅ at C3, C3=C4 double bond, –CH₃ at C4, and C5≡C6 triple bond (option D)."
  ],
  [
    "Some meta-directing substituents in aromatic substitution are given. Which one is most deactivating ?",
    [
      "$-$COOH",
      "$-$ NO[[SUB:2]]",
      "$-$ C $\\equiv$ N",
      "$-$ SO[[SUB:3]]H"
    ],
    2,
    "NEET 2013 · Electron Displacement Effect",
    "$-$ NO[[SUB:2]] is most deactivating due to -I ans -M effect."
  ],
  [
    "Which nomenclature is NOT according to the IUPAC system?",
    [
      "1-Bromoprop-2-ene $\\text{Br}-\\text{CH}_2-\\text{CH}=\\text{CH}_2$",
      "4-Bromo-2,4-dimethylhexane $\\text{CH}_3\\text{CH}_2\\text{C(Br)(CH}_3)\\text{CH}_2\\text{CH(CH}_3)_2$",
      "2-Methyl-3-phenylpentane $(\\text{CH}_3)_2\\text{CH}-\\text{CH(Ph)}-\\text{CH}_2\\text{CH}_3$",
      "5-Oxohexanoic acid $\\text{CH}_3\\text{COCH}_2\\text{CH}_2\\text{CH}_2\\text{COOH}$"
    ],
    1,
    "AIPMT 2012 Prelims · Iupac Nomenclature",
    "Double bond gets priority over halogen when numbering, so Br–CH₂–CH=CH₂ is correctly named 3-bromoprop-1-ene, not 1-bromoprop-2-ene."
  ],
  [
    "Which of the following acids does not exhibit optical isomerism?",
    [
      "Maleic acid",
      "$\\alpha$-amino acids",
      "Lactic acid",
      "Tartaric acid"
    ],
    1,
    "AIPMT 2012 Prelims · Isomerism",
    "HOOC – CH = CH – COOH (Maleic acid) does not show optical isomerism."
  ],
  [
    "The IUPAC name of the following compound is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-mains_q061_1.svg]]",
    [
      "trans-2-chloro-3-iodo-2-pentene",
      "cis-3-iodo-4-chloro-3-pentane",
      "trans-3-iodo-4-chloro-3-pentene",
      "cis-2-chloro-3-iodo-2-pentene"
    ],
    1,
    "AIPMT 2011 Mains · Iupac Nomenclature",
    "The longest chain has 5 carbons with the double bond between C2 and C3, Cl at C2, and I at C3. Because the two halogen atoms (highest CIP priority groups) are on opposite sides, it is trans (E): trans-2-chloro-3-iodo-2-pentene."
  ],
  [
    "Considering the state of hybridization of carbon atoms, find out the molecule among the following which is linear ?",
    [
      "CH[[SUB:3]] $-$ CH $=$ CH $-$ CH[[SUB:3]]",
      "CH[[SUB:3]] $-$ C$\\equiv$C $-$ CH[[SUB:3]]",
      "CH[[SUB:2]] $=$ CH $-$ CH[[SUB:2]] $-$ C$\\equiv$CH",
      "CH[[SUB:3]] $-$ CH[[SUB:2]] $-$ CH[[SUB:2]] $-$ CH[[SUB:3]]"
    ],
    2,
    "AIPMT 2011 Prelims · Iupac Nomenclature",
    "The carbon atoms which have sp\nhybridization form a linear molecule. Among the\ngiven compounds,\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_1c7aabfb65e5.webp]]\n\nhas sp\nhybridized carbon atoms which has bond angle 180[[SUP:o]] are attached to sp[[SUP:3]]\nhybridised carbon atoms. So, it is linear."
  ],
  [
    "Which one of the following is most reactive towards an electrophilic reagent?",
    [
      "o-Methylanisole\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-prelims_q098_opt1.svg]]",
      "o-Cresol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-prelims_q098_opt2.svg]]",
      "o-Methylacetanilide\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-prelims_q098_opt3.svg]]",
      "o-Methylbenzyl alcohol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-prelims_q098_opt4.svg]]"
    ],
    2,
    "AIPMT 2011 Prelims · Electron Displacement Effect",
    "The –OH group in o-cresol activates the benzene ring more strongly via +M resonance than –OCH₃, –NHCOCH₃, or –CH₂OH."
  ],
  [
    "The correct IUPAC name for the compound shown below is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-prelims_q099_1.svg]]",
    [
      "4-ethyl-3-propylhex-1-ene",
      "3-ethyl-4-ethenylheptane",
      "3-ethyl-4-propylhex-5-ene",
      "3-(1-ethylpropyl)hex-1-ene"
    ],
    1,
    "AIPMT 2011 Prelims · Iupac Nomenclature",
    "The principal chain must include the C=C double bond with lowest locant (C1=C2). It is 6 carbons long (hex-1-ene) with propyl at C3 and ethyl at C4: 4-ethyl-3-propylhex-1-ene."
  ],
  [
    "The Lassaigne's extract is boiled with conc. HNO[[SUB:3]] while testing for halogens. By doing so it",
    [
      "decomposes Na[[SUB:2]]S and NaCN, formed",
      "helps in the precipitation of AgCl",
      "increases the solubility product of AgCl",
      "increases the concentration of N${}_{3}^{-}$ ions"
    ],
    1,
    "AIPMT 2011 Prelims · Qualitative Analysis Of Organic Compounds",
    "In case of Lassaigne’s test of halogens, it is\nnecessary to remove NaCN and Na[[SUB:2]]S from the\nsodium extract, if nitrogen and sulphur are present.\nThis is done by boiling the sodium extract with\nconc. HNO[[SUB:3]].\n\nNaCN + HNO[[SUB:3]] $\\rightarrow$ NaNO[[SUB:3]]\n+ HCN $\\uparrow$\n\nNa[[SUB:2]]S + 2HNO[[SUB:3]] $\\rightarrow$ 2NaNO[[SUB:3]]\n+ H[[SUB:2]]S $\\uparrow$"
  ],
  [
    "Which of the following species is not electrophilic in nature?",
    [
      "$C^{+}l$",
      "BH[[SUB:3]]",
      "H[[SUB:3]]$O^{+}$",
      "$N^{+}$O[[SUB:2]]"
    ],
    3,
    "AIPMT 2010 Mains · Attacking Reagents",
    "H[[SUB:3]]$O^{+}$ has a lone pair of\nelectrons on oxygen atom, thus it is not an\nelectrophile. Also the octet is complete"
  ],
  [
    "The IUPAC name of the compound\n\nCH[[SUB:3]]CH$=$CHC$\\equiv$CH is",
    [
      "pent-4-yn-2-ene",
      "pent-3-en-1-yne",
      "pent-2-en-4-yne",
      "pent-1-yn-3-ene"
    ],
    2,
    "AIPMT 2010 Mains · Iupac Nomenclature",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3ho8dn0/8ca44b96-9618-464c-99b8-be16db475095/919a44c0-114a-11ea-a7bc-b7b08ce8d541/file-7kejek3ho8dn1-420w.jpg]]\n\nIf a molecule contains both carbon-carbon\ndouble and triple bonds, those two are treated at par in\nseeking the lowest number combination. However,\nif the sum of numbers turns out to be the same\nstarting from either of the carbon chain, then lowest\nnumber is given to the C = C double bond."
  ],
  [
    "Which of the following conformers for ethylene glycol (HOCH₂CH₂OH) is most stable?",
    [
      "Anti\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-mains_q067_opt1.svg]]",
      "Fully eclipsed\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-mains_q067_opt2.svg]]",
      "Partially eclipsed\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-mains_q067_opt3.svg]]",
      "Gauche\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-mains_q067_opt4.svg]]"
    ],
    4,
    "AIPMT 2010 Mains · Isomerism",
    "In ethylene glycol, the gauche conformer (dihedral angle 60° between –OH groups) is stabilized by intramolecular hydrogen bonding, making it more stable than the anti conformer."
  ],
  [
    "Which one of the following is most reactive towards electrophilic aromatic substitution?",
    [
      "o-Methylanisole\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q106_opt1.svg]]",
      "o-Cresol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q106_opt2.svg]]",
      "o-Methylacetanilide\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q106_opt3.svg]]",
      "o-Methylbenzyl alcohol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q106_opt4.svg]]"
    ],
    2,
    "AIPMT 2010 Prelims · Electron Displacement Effect",
    "Among –OH, –OCH₃, –NHCOCH₃, and –CH₂OH, the –OH group in o-cresol is the strongest activating group (+M > –I) because oxygen's lone pair donates more effectively than in –OCH₃ or amide-delocalized –NHCOCH₃."
  ],
  [
    "Among the following, the most stable conformation of n-butane is:",
    [
      "Gauche\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q107_opt1.svg]]",
      "Anti (staggered)\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q107_opt2.svg]]",
      "Fully eclipsed\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q107_opt3.svg]]",
      "Partially eclipsed\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q107_opt4.svg]]"
    ],
    2,
    "AIPMT 2010 Prelims · Isomerism",
    "The anti-staggered conformation keeps the two bulky –CH₃ groups 180° apart, minimizing both torsional and steric (van der Waals) strain."
  ],
  [
    "The IUPAC name of the compound having the formula\n\nCH$\\equiv$C$-$CH$=$CH[[SUB:2]] is",
    [
      "1-butyne-3-ene",
      "but-1-yne-3-ene",
      "1-butene-3-yne",
      "3-butene-1-yne."
    ],
    3,
    "AIPMT 2009 · Iupac Nomenclature",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hof7ck/4cd00b67-01fa-4fb9-b601-78230fc03e4e/4f685b40-114b-11ea-a7bc-b7b08ce8d541/file-7kejek3hof7cl-320w.jpg]]\n\nSince the sum of numbers starting from either side\nof the carbon chain turns out to be the same, so\nlowest number is given to the C = C end."
  ],
  [
    "The base strength of the carbanions shown below is in the order of:\n\n$$\\underset{\\text{(i)}}{\\text{H}_3\\text{C}-\\overset{-}{\\text{C}}\\text{H}_2}\\ ,\\quad \\underset{\\text{(ii)}}{\\text{H}_2\\text{C}=\\overset{-}{\\text{C}}\\text{H}}\\quad \\text{and} \\quad \\underset{\\text{(iii)}}{\\text{H}-\\text{C}\\equiv\\text{C}^-}$$",
    [
      "$\\text{(i)} > \\text{(iii)} > \\text{(ii)}$",
      "$\\text{(i)} > \\text{(ii)} > \\text{(iii)}$",
      "$\\text{(ii)} > \\text{(i)} > \\text{(iii)}$",
      "$\\text{(iii)} > \\text{(ii)} > \\text{(i)}$"
    ],
    2,
    "AIPMT 2008 · Acid And Base Strength",
    "Lower s-character means lower electronegativity and greater availability of the lone pair for protonation (sp³ > sp² > sp): (i) > (ii) > (iii)."
  ],
  [
    "Which one of the following is most reactive towards electrophilic aromatic attack?",
    [
      "Phenol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2008_q104_opt1.svg]]",
      "Chlorobenzene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2008_q104_opt2.svg]]",
      "Nitrobenzene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2008_q104_opt3.svg]]",
      "Benzyl alcohol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2008_q104_opt4.svg]]"
    ],
    1,
    "AIPMT 2008 · Attacking Reagents",
    "The –OH group in phenol strongly activates the ring by +M resonance donation, making it far more reactive toward electrophilic attack than chlorobenzene (deactivating –I), nitrobenzene (strongly deactivating –M), or benzyl alcohol (weakly activating +I)."
  ],
  [
    "The stability of the carbanions shown below is in the order of:\n\n$$\\text{(i)}\\ \\text{RC}\\equiv\\text{C}^-\\quad \\text{(ii)}\\ \\text{C}_6\\text{H}_5^-\\quad \\text{(iii)}\\ \\text{R}_2\\text{C}=\\overset{-}{\\text{C}}\\text{H}\\quad \\text{(iv)}\\ \\text{R}_3\\text{C}-\\overset{-}{\\text{C}}\\text{H}_2$$",
    [
      "$\\text{(iv)} > \\text{(ii)} > \\text{(iii)} > \\text{(i)}$",
      "$\\text{(i)} > \\text{(iii)} > \\text{(ii)} > \\text{(iv)}$",
      "$\\text{(i)} > \\text{(ii)} > \\text{(iii)} > \\text{(iv)}$",
      "$\\text{(ii)} > \\text{(iii)} > \\text{(iv)} > \\text{(i)}$"
    ],
    3,
    "AIPMT 2008 · Stability Of Intermediate",
    "Carbanion stability increases with increasing s-character of the negatively charged carbon (sp 50% > phenyl sp² > vinyl sp² > alkyl sp³): (i) > (ii) > (iii) > (iv)."
  ],
  [
    "How many stereoisomers does this molecule have?\n\nCH[[SUB:3]]CH$=$CHCH[[SUB:2]]CHBrCH[[SUB:3]]",
    [
      "8",
      "2",
      "4",
      "6"
    ],
    3,
    "AIPMT 2008 · Isomerism",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_7c3efa15f2b6.webp]]\n\nBoth geometrical isomerism (cis-trans form) and\noptical isomerism is possible in the given compound.\n\nNo. of optical isomer = 2[[SUP:n]]\n= 2[[SUP:1]]\n= 2\n\n(where n = no. of asymmetric carbon)\n\nHence total no. of stereoisomers = 2 + 2 = 4"
  ],
  [
    "For (i) I[[SUP:$-$]], (ii) Cl[[SUP:$-$]], (iii) Br[[SUP:$-$]], the increasing order of nucleophilicity would be",
    [
      "Cl[[SUP:$-$]] < Br[[SUP:$-$]] < I[[SUP:$-$]]",
      "I[[SUP:$-$]] < Cl[[SUP:$-$]] < Br[[SUP:$-$]]",
      "Br[[SUP:$-$]] < Cl[[SUP:$-$]] < I[[SUP:$-$]]",
      "I[[SUP:$-$]] < Br[[SUP:$-$]] < Cl[[SUP:$-$]]"
    ],
    1,
    "AIPMT 2007 · Attacking Reagents",
    "Nucleophilicity increases down the periodic\ntable :\n\nI[[SUP:–]]\n> Br[[SUP:–]]\n> Cl[[SUP:–]]\n> F[[SUP:–]]"
  ],
  [
    "The order of decreasing reactivity towards an electrophilic reagent, for the following would be\n\n(i) benzene\n\n(ii) toluene\n\n(iii) chlorobenzene\n\n(iv) phenol",
    [
      "(ii) > (iv) > (i) > (iii)",
      "(iv) > (iii) > (ii) > (i)",
      "(iv) > (ii) > (i) > (iii)",
      "(i) > (ii) > (iii) > (iv)"
    ],
    3,
    "AIPMT 2007 · Attacking Reagents",
    "Benzene having any activating group, i.e.,\nOH, R etc. undergoes electrophilic substitution\nvery easily as compared to benzene itself. Thus,\ntoluene (C[[SUB:6]]H[[SUB:5]]CH[[SUB:3]]) and phenol (C[[SUB:6]]H[[SUB:5]]OH) undergo\nelectrophilic substitution very readily than benzene.\nChlorine with +E and +M effect deactivates the\nring due to strong –I effect. So, it is difficult to\ncarry out the substitution in chlorobenzene than in\nbenzene, so correct order is\n\n(iv) > (ii) > (i) > (iii)"
  ],
  [
    "If there is no rotation of plane polarised light by a compound in a specific solvent, thought to be chiral, it may mean that",
    [
      "the compound is certainly meso",
      "there is no compound in the solvent",
      "the compound may be a racemic mixture",
      "the compound is certainly a chiral."
    ],
    3,
    "AIPMT 2007 · Isomerism",
    "A sample of a chiral compound shows no net rotation of plane polarised light when it is a racemic mixture. It contains equal amounts of the two enantiomers, and their equal and opposite rotations cancel (external compensation).\n\nThe other options do not follow. A meso compound is also optically inactive, but it is achiral, and zero rotation alone does not establish anything with certainty, because a racemic mixture gives the same result. Zero rotation also does not mean that no compound is present in the solvent."
  ],
  [
    "The IUPAC name of the acyl chloride shown below is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2006_q100_1.svg]]",
    [
      "1-chloro-1-oxo-2,3-dimethylpentane",
      "2-ethyl-3-methylbutanoyl chloride",
      "2,3-dimethylpentanoyl chloride",
      "3,4-dimethylpentanoyl chloride"
    ],
    3,
    "AIPMT 2006 · Iupac Nomenclature",
    "Numbering starts at the acyl chloride carbon (C1). The longest chain has 5 carbons (pentanoyl chloride) with methyl groups at C2 and C3: 2,3-dimethylpentanoyl chloride."
  ],
  [
    "Names of some compounds are given. Which one is NOT in the IUPAC system?",
    [
      "3-Methyl-4-ethylheptane $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH(C}_2\\text{H}_5)\\text{CH(CH}_3)\\text{CH}_2\\text{CH}_3$",
      "3-Methyl-2-butanol $\\text{CH}_3\\text{CH(OH)CH(CH}_3)\\text{CH}_3$",
      "2-Ethyl-3-methylbut-1-ene $\\text{CH}_3\\text{CH}_2\\text{C(=CH}_2)\\text{CH(CH}_3)\\text{CH}_3$",
      "4-Methyl-2-pentyne $\\text{CH}_3\\text{C}\\equiv\\text{CCH(CH}_3)_2$"
    ],
    1,
    "AIPMT 2005 · Iupac Nomenclature",
    "In option A, substituents must be listed alphabetically — 'ethyl' comes before 'methyl', so the correct IUPAC name is 4-ethyl-3-methylheptane."
  ],
  [
    "What is the chirality (absolute configuration) of the compound shown below?\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2005_q097_1.svg]]",
    [
      "R",
      "S",
      "E",
      "Z"
    ],
    1,
    "AIPMT 2005 · Isomerism",
    "CIP priorities: Br (1) > Cl (2) > CH₃ (3) > H (4). With lowest-priority H pointing away (dashed), 1 → 2 → 3 traces clockwise — hence the configuration is R."
  ],
  [
    "Which amongst the following is the most stable carbocation?",
    [
      "$\\text{CH}_3^{+}$",
      "$\\text{CH}_3\\text{CH}_2^{+}$",
      "$(\\text{CH}_3)_2\\text{CH}^{+}$",
      "$(\\text{CH}_3)_3\\text{C}^{+}$"
    ],
    4,
    "AIPMT 2005 · Stability Of Intermediate",
    "The tert-butyl carbocation (3°) is stabilized by 9 α-hydrogens (hyperconjugation) and the +I effect of three methyl groups."
  ],
  [
    "Which one of the following pairs represents stereoisomerism?",
    [
      "Structural isomerism and gemetrical isomerism",
      "Optical isomerism and geometrical isomerism",
      "Chain isomerism and rotational isomerism",
      "Linkage isomerism and geometrical isomerism."
    ],
    2,
    "AIPMT 2005 · Isomerism",
    "Pair of optical isomerism and geometrical\nisomerism are able to exhibit the phenomenon of stereoisomerism because both type of isomers differ\nonly in their orientation in space."
  ],
  [
    "The best method for the separation of naphthalene and benzoic acid from their mixture is",
    [
      "distillation",
      "sublimation",
      "chromatography",
      "crystallisation."
    ],
    2,
    "AIPMT 2005 · Purification Of Organic Compounds",
    "Sublimation would be the best method because\nit is applicable for those organic compounds which\npass directly from solid to vapour state on heating\nand vice versa on cooling. In these compounds\nnaphthalene is volatile and benzoic acid is nonvolatile due to the formation of dimer via intermolecular hydrogen\nbonding."
  ],
  [
    "For diphenylmethane shown below, how many structural isomers are possible when one of the hydrogens is replaced by a chlorine atom?\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2004_q101_1.svg]]",
    [
      "6",
      "4",
      "8",
      "7"
    ],
    2,
    "AIPMT 2004 · Isomerism",
    "Both phenyl rings are equivalent by symmetry, giving 3 distinct ring positions (ortho, meta, para) plus 1 distinct benzylic (–CH₂–) position: 3 + 1 = 4 monochloro structural isomers."
  ],
  [
    "What is the correct IUPAC name of the skeletal structure shown below?\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2003_q104_1.svg]]",
    [
      "4-ethyl-3-methyloctane",
      "3-methyl-4-ethyloctane",
      "2,3-diethylheptane",
      "5-ethyl-6-methyloctane"
    ],
    1,
    "AIPMT 2003 · Iupac Nomenclature",
    "The longest carbon chain has 8 carbons (octane) with methyl at C3 and ethyl at C4 (lowest locant set 3,4 vs. 5,6). Alphabetical ordering gives 4-ethyl-3-methyloctane."
  ],
  [
    "Which one of the following orders of acid strength is correct ?",
    [
      "RCOOH > ROH > HOH > HC $\\equiv$ CH",
      "RCOOH > HOH > ROH > HC $\\equiv$ CH",
      "RCOOH > HOH > HC $\\equiv$ CH > ROH",
      "RCOOH > HC $\\equiv$ CH > HOH > ROH"
    ],
    2,
    "AIPMT 2003 · Acid And Base Strength",
    "Carboxylic acid is much stronger than water\nand alcohol. Since the carboxylate ion after the\nremoval of proton is stabilised by resonating\nstructures as higher is the tendency to donate\nproton, stronger is the acid.\n\nThe – OH in alcohols is almost neutral.\n\nAcetylene is also weakest acid.\n\nThus the correct\norder is\n\nRCOOH > HOH > ROH > HC $\\equiv$ CH\n\ndepending upon the rate of donation of proton."
  ],
  [
    "Which of the following pairs of compounds are enantiomers?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2003_q109_opt1.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2003_q109_opt2.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2003_q109_opt3.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2003_q109_opt4.svg]]"
    ],
    1,
    "AIPMT 2003 · Isomerism",
    "Option A shows (2R,3R)- and (2S,3S)-tartaric-like mirror-image Fischer projections that are non-superimposable — hence enantiomers."
  ],
  [
    "IUPAC name of the following is\n\nCH[[SUB:2]] $=$ CH $-$ CH[[SUB:2]] $-$ CH[[SUB:2]] $-$ C $\\equiv$ CH",
    [
      "1-hexyne-5-ene",
      "1, 5 -hexenyne",
      "1-hexene-5-yne",
      "1,5-hexynene."
    ],
    3,
    "AIPMT 2002 · Iupac Nomenclature",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_ddcf16333dcc.webp]]\n\nIUPAC Name is 1-hexene-5-yne."
  ],
  [
    "Geometrical isomers differ in",
    [
      "position of functional group",
      "position of atoms",
      "spatial arrangement of atoms",
      "length of carbon chain."
    ],
    3,
    "AIPMT 2002 · Isomerism",
    "Geometrical isomers have same molecular\nformula but differ in the position of atoms or\ngroups in space due to hindered rotation about a\ndouble bond."
  ],
  [
    "Which of the following IUPAC names is INCORRECT?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2001_q101_opt1.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2001_q101_opt2.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2001_q101_opt3.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2001_q101_opt4.svg]]"
    ],
    1,
    "AIPMT 2001 · Iupac Nomenclature",
    "In option A, numbering must give the ketone carbonyl the lowest locant (2, not 3). The correct name is 3-methyl-2-butanone."
  ],
  [
    "In steam distillation of toluene, the pressure of toluene in vapour is",
    [
      "equal to pressure of barometer",
      "Less than pressure of barometer",
      "equal to vapour pressure of toluene in simple distillation",
      "more than vapour pressure of toluene in simple distillation."
    ],
    2,
    "AIPMT 2001 · Purification Of Organic Compounds",
    "In steam distillation of toluene, the pressure of\ntoluene in vapour is less than pressure of barometer,\nbecause it is carried out when a solid or liquid is\ninsoluble in water and is volatile with steam but the\nimpurities are non-volatile."
  ],
  [
    "The correct order of acidic strength for the following compounds is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2001_q104_1.svg]]",
    [
      "$\\text{I} > \\text{II} > \\text{III}$",
      "$\\text{III} > \\text{I} > \\text{II}$",
      "$\\text{II} > \\text{III} > \\text{I}$",
      "$\\text{I} > \\text{III} > \\text{II}$"
    ],
    2,
    "AIPMT 2001 · Acid And Base Strength",
    "The electron-withdrawing –NO₂ group stabilizes the phenoxide ion (III most acidic), while the electron-donating –CH₃ group destabilizes it (II least acidic): III > I > II."
  ],
  [
    "A compound of molecular formula C[[SUB:7]]H[[SUB:16]] shows optical isomerism, compound will be",
    [
      "2, 3-dimethylpentane",
      "2, 2-dimethylbutane",
      "2-methylhexane",
      "none of these"
    ],
    1,
    "AIPMT 2001 · Isomerism",
    "Organic compounds exhibit the property of enantiomerism (optical isomerism) only when their molecules are chiral. Most chiral compounds have a chiral centre, which is an atom bonded to four different atoms or groups.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_53d440de558d.webp]]\n\n2,3-Dimethylpentane has one chiral C-atom and does not have any element of symmetry."
  ],
  [
    "Dihedral angle in staggered form of ethane is",
    [
      "0[[SUP:o]]",
      "12[[SUP:o]]",
      "60[[SUP:o]]",
      "180[[SUP:o]]"
    ],
    3,
    "AIPMT 2000 · Isomerism",
    "The staggered form of ethane has the following structure and the dihedral angle is 60[[SUP:o]], which means ‘H’ atoms are at an angle of 60[[SUP:o]] to each other.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_88db938e0655.webp]]"
  ],
  [
    "The (R)- and (S)-enantiomers of an optically active compound differ in",
    [
      "their solubility in achiral solvents",
      "their reactivity with achiral reagents",
      "their optical rotation of plane polarised light",
      "their melting points"
    ],
    3,
    "AIPMT 2000 · Isomerism",
    "Enantiomers are non-superimposable mirror images; in an achiral environment they have identical physical and chemical properties.\nSo their melting points, solubility in achiral solvents and reactivity with achiral reagents are the same.\nThey differ only in the direction in which they rotate plane polarised light: one is dextrorotatory and the other laevorotatory, by the same angle."
  ],
  [
    "The most suitable method of the separation of a mixture of ortho and para-nitrophenol mixed in the ratio of 1 : 1 is",
    [
      "distillation",
      "crystallisation",
      "vaporisation",
      "colour spectrum"
    ],
    1,
    "AIPMT 1999 · Purification Of Organic Compounds",
    "o-Nitrophenol has intramolecular hydrogen bonding, so its molecules are not associated; it is volatile (steam volatile) and has a lower boiling point.\np-Nitrophenol has intermolecular hydrogen bonding, so its molecules are associated and it is much less volatile.\nBecause of this large difference in volatility the two isomers are separated by distillation (in practice steam distillation, in which the ortho isomer distils over with steam)."
  ],
  [
    "The IUPAC name of the compound shown below is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-1998_q092_1.svg]]",
    [
      "trans-3-iodo-4-chloro-3-pentene",
      "cis-2-chloro-3-iodo-2-pentene",
      "trans-2-chloro-3-iodo-2-pentene",
      "cis-3-iodo-4-chloro-3-pentene"
    ],
    3,
    "AIPMT 1998 · Iupac Nomenclature",
    "Longest chain containing the double bond has 5 carbons numbered from the Cl end (2-chloro-3-iodo-2-pentene), with the two halogens on opposite sides (trans)."
  ],
  [
    "Which one of the following orders is correct regarding the $-I$ effect of the substituents?",
    [
      "$-\\mathrm{NR}_{2}\\ <-\\mathrm{OR}\\ >-\\mathrm{F}$",
      "$-\\mathrm{NR}_{2}\\ >-\\mathrm{OR}\\ >-\\mathrm{F}$",
      "$-\\mathrm{NR}_{2}\\ <-\\mathrm{OR}\\ <-\\mathrm{F}$",
      "$-\\mathrm{NR}_{2}\\ >-\\mathrm{OR}\\ <-\\mathrm{F}$"
    ],
    3,
    "AIPMT 1998 · Electron Displacement Effect",
    "The $-I$ (electron-withdrawing inductive) effect increases with the electronegativity of the atom attached to the carbon chain.\nElectronegativity: N (3.0) $<$ O (3.5) $<$ F (4.0).\nSo the $-I$ effect is $-\\mathrm{NR}_{2}\\ <-\\mathrm{OR}\\ <-\\mathrm{F}$."
  ],
  [
    "Which of the following compounds is not chiral?",
    [
      "$\\mathrm{DCH}_{2}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{Cl}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHDCl}$",
      "$\\mathrm{CH}_{3}\\mathrm{CHDCH}_{2}\\ \\mathrm{Cl}$",
      "$\\mathrm{CH}_{3}\\mathrm{CHClCH}_{2}\\ \\mathrm{D}$"
    ],
    1,
    "AIPMT 1998 · Isomerism",
    "A molecule is chiral if it has a carbon bonded to four different groups.\n$\\mathrm{DCH}_{2}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{Cl}$: every carbon carries at least two H atoms, so there is no chiral carbon → achiral.\n$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHDCl}$: C-1 has H, D, Cl, $\\mathrm{C}_{2}\\mathrm{H}_{5}$ → chiral.\n$\\mathrm{CH}_{3}\\mathrm{CHDCH}_{2}\\ \\mathrm{Cl}$: C-2 has H, D, $\\mathrm{CH}_{3}$, $\\mathrm{CH}_{2}\\mathrm{Cl}$ → chiral.\n$\\mathrm{CH}_{3}\\mathrm{CHClCH}_{2}\\ \\mathrm{D}$: C-2 has H, Cl, $\\mathrm{CH}_{3}$, $\\mathrm{CH}_{2}\\mathrm{D}$ → chiral."
  ],
  [
    "Tautomerism is exhibited by",
    [
      "$R_{3}\\mathrm{CNO}_{2}$",
      "$R\\mathrm{CH}_{2}\\mathrm{NO}_{2}$",
      "$(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{CNO}$",
      "$(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{NH}$"
    ],
    2,
    "AIPMT 1997 · Isomerism",
    "Tautomerism needs a mobile hydrogen on the atom next to a group that can accept it (an α-hydrogen).\n$R\\mathrm{CH}_{2}\\mathrm{NO}_{2}$ has α-hydrogens and shows nitro–aci (nitro–isonitro) tautomerism: $R\\mathrm{CH}_{2}-\\mathrm{NO}_{2}\\ \\rightleftharpoons \\ R\\mathrm{CH}=\\mathrm{N}(\\mathrm{O})\\mathrm{OH}$\n$R_{3}\\mathrm{CNO}_{2}$ and $(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{CNO}$ have no α-hydrogen, and $(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{NH}$ has no group that can accept a shifting hydrogen."
  ],
  [
    "Which of the following technique is most suitable for purification of cyclohexanone from a mixture containing benzoic acid, isoamyl alcohol, cyclohexane and cyclohexanone?",
    [
      "Sublimation",
      "Evaporation",
      "Crystallisation",
      "IR spectroscopy"
    ],
    4,
    "AIPMT 1997 · Purification Of Organic Compounds",
    "Cyclohexanone (b.p. 155 °C) is a liquid mixed with two other liquids, cyclohexane (b.p. 81 °C) and isoamyl alcohol (b.p. 131 °C), and a solid, benzoic acid.\nSuch liquids with well-separated boiling points are separated by fractional distillation; sublimation, evaporation and crystallisation are methods for solids and cannot give pure liquid cyclohexanone.\nOf the options, only IR spectroscopy is specific to cyclohexanone: its strong C=O band near $1715\\text{ }\\mathrm{cm}^{-1}$ identifies it and checks its purity, but IR is an analytical technique, not a method of purification."
  ],
  [
    "The number of isomers in $\\mathrm{C}_{4}\\mathrm{H}_{10}\\ \\mathrm{O}$ will be",
    [
      "7",
      "8",
      "5",
      "6"
    ],
    1,
    "AIPMT 1996 · Isomerism",
    "Alcohols (4): butan-1-ol, butan-2-ol, 2-methylpropan-1-ol and 2-methylpropan-2-ol.\nEthers (3): $\\mathrm{CH}_{3}\\mathrm{OCH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{3}$ (1-methoxypropane), $\\mathrm{CH}_{3}\\mathrm{OCH}\\ (\\mathrm{CH}_{3}\\ )_{2}$ (2-methoxypropane) and $\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{OC}_{2}\\ \\mathrm{H}_{5}$ (ethoxyethane).\nTotal structural isomers $=4+3=7$."
  ],
  [
    "The IUPAC name of $(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{CH}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ \\mathrm{Br}$ is",
    [
      "1-bromo-3-methylbutane",
      "2-methyl-3-bromopropane",
      "1-bromopentane",
      "2-methyl-4-bromobutane."
    ],
    1,
    "AIPMT 1996 · Iupac Nomenclature",
    "The longest chain contains four carbons (butane): $\\mathrm{C}^{4}\\mathrm{H}_{3}\\ -\\mathrm{C}^{3}\\mathrm{H}(\\mathrm{CH}_{3}\\ )-\\mathrm{C}^{2}\\mathrm{H}_{2}\\ -\\mathrm{C}^{1}\\mathrm{H}_{2}\\ \\mathrm{Br}$\nNumbering from the Br end gives the lowest locant set {1, 3} (not {2, 4}).\nWith the prefixes in alphabetical order, the name is 1-bromo-3-methylbutane."
  ],
  [
    "The IUPAC name for\n\n$\\mathrm{CH}_{3}\\mathrm{CH}\\ =\\mathrm{CHCH}_{2}\\ \\mathrm{C}_{|}\\mathrm{H}$\n$\\mathrm{NH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{COOH}$\n\nis",
    [
      "3-amino-5-heptenoic acid",
      "$\\beta$-amino-$\\delta$-heptenoic acid",
      "5-amino-2-heptenoic acid",
      "5-amino-hex-2-enecarboxylic acid."
    ],
    1,
    "AIPMT 1995 · Iupac Nomenclature",
    "The principal group is –COOH, so its carbon is C1; the longest chain containing it has seven carbons (heptenoic acid).\nNumbering from COOH: C1 COOH, C2 $\\mathrm{CH}_{2}$, C3 $\\mathrm{CH}(\\mathrm{NH}_{2}\\ )$, C4 $\\mathrm{CH}_{2}$, C5 =CH, C6 =CH, C7 $\\mathrm{CH}_{3}$.\nDouble bond at C5 and amino group at C3: 3-aminohept-5-enoic acid (3-amino-5-heptenoic acid).\nGreek-letter locants (option 2) are not IUPAC, and options 3 and 4 number the chain from the wrong end."
  ],
  [
    "In the reaction $\\mathrm{CH}_{3}\\mathrm{CHO}\\ +\\mathrm{HCN}\\ \\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CH}\\ (\\mathrm{OH}\\ )\\mathrm{CN}$, a chiral centre is produced. This product is",
    [
      "dextrorotatory",
      "racemic mixture",
      "meso compound",
      "laevorotatory."
    ],
    2,
    "AIPMT 1995 · Isomerism",
    "The carbonyl carbon of $\\mathrm{CH}_{3}\\mathrm{CHO}$ is trigonal planar, so $\\bar{\\mathrm{CN}}$ can attack it from either face with equal probability.\nAttack from the two faces gives the two enantiomers of $\\mathrm{CH}_{3}\\mathrm{CH}\\ (\\mathrm{OH}\\ )\\mathrm{CN}$ in equal amounts.\nAn equimolar mixture of enantiomers is a racemic mixture, which is optically inactive.\nA meso compound needs at least two chiral centres and an internal mirror plane; this product has only one chiral centre."
  ],
  [
    "The most suitable method of separation of 1 : 1 mixture of ortho and para-nitrophenols is",
    [
      "chromatography",
      "crystallisation",
      "steam distillation",
      "sublimation."
    ],
    3,
    "AIPMT 1993 · Purification Of Organic Compounds",
    "o-Nitrophenol has intramolecular hydrogen bonding between the –OH and the adjacent –$\\mathrm{NO}_{2}$ group, so its molecules are not associated and it is volatile in steam.\np-Nitrophenol has intermolecular hydrogen bonding, so its molecules are associated and it is much less volatile.\nOn steam distillation o-nitrophenol distils over with the steam while the para isomer remains behind."
  ],
  [
    "2-Methyl-2-butene will be represented as",
    [
      "$\\mathrm{CH}_{3}-\\mathrm{C}^{|}\\mathrm{H}$\n$\\mathrm{CH}_{3}\\ -\\mathrm{CH}_{2}\\ \\mathrm{CH}_{3}$",
      "$\\mathrm{CH}_{3}-\\mathrm{C}_{|}$\n$\\mathrm{CH}_{3}\\ =\\mathrm{CH}\\ -\\mathrm{CH}_{3}$",
      "$\\mathrm{CH}_{3}-\\mathrm{CH}_{2}\\ -\\mathrm{C}_{|}$\n$\\mathrm{CH}_{3}\\ =\\mathrm{CH}_{2}$",
      "$\\mathrm{CH}_{3}-\\mathrm{C}_{|}\\mathrm{H}$\n$\\mathrm{CH}_{3}\\ -\\mathrm{CH}\\ =\\mathrm{CH}_{2}$"
    ],
    2,
    "AIPMT 1992 · Iupac Nomenclature",
    "2-Methyl-2-butene: a four-carbon chain (butene) with the C=C between C2 and C3 and a methyl group on C2.\nStructure: $\\mathrm{CH}_{3}-\\mathrm{C}(\\mathrm{CH}_{3}\\ )=\\mathrm{CH}\\ -\\mathrm{CH}_{3}$, which is option 2.\nOption 1 is 2-methylbutane, option 3 is 2-methylbut-1-ene and option 4 is 3-methylbut-1-ene."
  ],
  [
    "The IUPAC name of\n\n$\\mathrm{CH}_{3}-\\mathrm{C}_{|}\\mathrm{H}$\n$\\mathrm{OH}\\ -\\mathrm{CH}\\ =\\mathrm{C}_{|}$\n$\\mathrm{CH}_{3}\\ -\\mathrm{CHO}$",
    [
      "4-hydroxy-1-methylpentanal",
      "4-hydroxy-2-methylpent-2-en-1al",
      "2-hydroxy-4-methylpent-3-en-5-al",
      "2-hydroxy-3-methylpent-2-en-5-al"
    ],
    2,
    "AIPMT 1992 · Iupac Nomenclature",
    "The principal group is –CHO, so its carbon is C1; the five-carbon chain containing it also contains the C=C.\nNumbering: C1 = CHO, C2 = $\\mathrm{C}(\\mathrm{CH}_{3}\\ )$, C3 = CH, C4 = CH(OH), C5 = $\\mathrm{CH}_{3}$; the double bond is between C2 and C3.\nSubstituents: hydroxy at C4 and methyl at C2.\nName: 4-hydroxy-2-methylpent-2-en-1-al (4-hydroxy-2-methylpent-2-enal)."
  ],
  [
    "How many isomers of $\\mathrm{C}_{5}\\mathrm{H}_{11}\\ \\mathrm{OH}$ will be primary alcohols?",
    [
      "5",
      "4",
      "2",
      "3"
    ],
    2,
    "AIPMT 1992 · Isomerism",
    "A primary alcohol is $\\mathrm{R}-\\mathrm{CH}_{2}\\ \\mathrm{OH}$; here R must be one of the four $\\mathrm{C}_{4}\\mathrm{H}_{9}$ groups.\n$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}$: pentan-1-ol\n$(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{CHCH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}$: 3-methylbutan-1-ol\n$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}\\ (\\mathrm{CH}_{3}\\ )\\mathrm{CH}_{2}\\ \\mathrm{OH}$: 2-methylbutan-1-ol\n$(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{CCH}_{2}\\ \\mathrm{OH}$: 2,2-dimethylpropan-1-ol\nSo there are 4 primary alcohols (structural isomers)."
  ],
  [
    "Isomers of a substance must have the same",
    [
      "structural formula",
      "physical properties",
      "chemical properties",
      "molecular formula."
    ],
    4,
    "AIPMT 1991 · Isomerism",
    "Isomers are compounds that have the same molecular formula but different structures or different arrangements of atoms in space.\nBecause their structures differ, their structural formulae differ, and in general so do their physical and chemical properties."
  ],
  [
    "Which of the following is the most stable carbocation (carbonium ion)?",
    [
      "$\\mathrm{CH}_{3}\\mathrm{C}^{+}\\mathrm{H}_{2}$",
      "$(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}^{+}\\mathrm{H}$",
      "$(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{C}^{+}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{C}^{+}\\mathrm{H}_{2}$"
    ],
    3,
    "AIPMT 1991 · Stability Of Intermediate",
    "Alkyl carbocations are stabilised by the +I effect and hyperconjugation of the attached alkyl groups, so the order is $3^{\\circ }>2^{\\circ }\\ >1^{\\circ }$.\n$(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{C}^{+}$ has nine α C–H bonds for hyperconjugation, $(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}^{+}\\mathrm{H}$ six and $\\mathrm{CH}_{3}\\mathrm{C}^{+}\\mathrm{H}_{2}$ three.\nThe benzyl cation is a $1^{\\circ }$ cation stabilised by resonance with the ring; its stability is close to, but slightly below, that of the tert-butyl cation (gas-phase hydride affinities).\nSo $(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{C}^{+}$ is the most stable."
  ],
  [
    "In sodium fusion test of organic compounds, the nitrogen of the organic compound is converted into",
    [
      "sodamide",
      "sodium cyanide",
      "sodium nitrite",
      "sodium nitrate."
    ],
    2,
    "AIPMT 1991 · Qualitative Analysis Of Organic Compounds",
    "On fusion with sodium, the carbon and nitrogen of the compound combine with sodium to form sodium cyanide:\n$\\mathrm{Na}+\\mathrm{C}+\\mathrm{N}\\overset{\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{NaCN}$\nIn the extract, $\\bar{\\mathrm{CN}}$ is detected by boiling with $\\mathrm{FeSO}_{4}$ and acidifying, which gives Prussian blue, $\\mathrm{Fe}_{4}[\\mathrm{Fe}(\\mathrm{CN}\\ )_{6}]_{3}$."
  ],
  [
    "Kjeldahl’s method is used in the estimation of",
    [
      "nitrogen",
      "halogens",
      "sulphur",
      "oxygen."
    ],
    1,
    "AIPMT 1990 · Qualitative Analysis Of Organic Compounds",
    "In Kjeldahl’s method the compound is heated with conc. $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ (with a little $\\mathrm{K}_{2}\\mathrm{SO}_{4}$ and $\\mathrm{CuSO}_{4}$), which converts its nitrogen into $(\\mathrm{NH}_{4}\\ )_{2}\\mathrm{SO}_{4}$.\nThe mixture is heated with excess NaOH and the $\\mathrm{NH}_{3}$ set free is absorbed in a known volume of standard acid.\nFrom the acid used up, $\\%\\text{ }\\mathrm{N}=\\frac{1.4\\times N\\ \\times V}{m}$ ($N$ = normality and $V$ = volume in mL of acid used, $m$ = mass of compound in g)."
  ],
  [
    "An organic compound X(molecular formula $\\mathrm{C}_{6}\\mathrm{H}_{7}\\ \\mathrm{O}_{2}\\ \\mathrm{N}$) has six carbon atoms in a ring system, two double bonds and a nitro group as substituent, X is",
    [
      "homocyclic but not aromatic",
      "aromatic but not homocyclic",
      "homocyclic and aromatic",
      "heterocyclic and aromatic."
    ],
    1,
    "AIPMT 1990 · Aromaticity",
    "The ring is made of six carbon atoms only; the N atom is in the $-\\mathrm{NO}_{2}$ substituent outside the ring. So X is homocyclic (carbocyclic).\n$\\mathrm{C}_{6}\\mathrm{H}_{7}\\ \\mathrm{O}_{2}\\ \\mathrm{N}=\\mathrm{C}_{6}\\mathrm{H}_{7}\\ -\\mathrm{NO}_{2}$: a cyclohexadiene ring ($\\mathrm{C}_{6}\\mathrm{H}_{8}$ less one H) carrying the nitro group.\nWith only two C=C bonds, one ring carbon is $sp^{3}$, so there is no continuous cyclic conjugation of $6\\pi$ electrons and X is not aromatic (nitrobenzene, which is aromatic, would be $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{NO}_{2}$)."
  ],
  [
    "Which one of the following can exhibit cis-trans isomerism?",
    [
      "$\\mathrm{CH}_{3}-\\mathrm{CHCl}\\ -\\mathrm{COOH}$",
      "$\\mathrm{H}-\\mathrm{C}\\equiv \\mathrm{C}-\\mathrm{Cl}$",
      "$\\mathrm{ClCH}=\\mathrm{CHCl}$",
      "$\\mathrm{ClCH}_{2}-\\mathrm{CH}_{2}\\ \\mathrm{Cl}$"
    ],
    3,
    "AIPMT 1989 · Isomerism",
    "Cis-trans (geometrical) isomerism needs restricted rotation about a C=C bond and two different groups on each doubly bonded carbon.\nIn $\\mathrm{ClCH}=\\mathrm{CHCl}$ each alkene carbon carries H and Cl, so cis and trans forms exist.\n$\\mathrm{CH}_{3}\\mathrm{CHClCOOH}$ has a chiral carbon (optical isomerism only), $\\mathrm{HC}\\equiv \\mathrm{CCl}$ is linear, and $\\mathrm{ClCH}_{2}\\mathrm{CH}_{2}\\ \\mathrm{Cl}$ has free rotation about its C–C single bond."
  ],
  [
    "Lassaigne’s test is used in qualitative analysis to detect",
    [
      "nitrogen",
      "sulphur",
      "chlorine",
      "all of these."
    ],
    4,
    "AIPMT 1989 · Qualitative Analysis Of Organic Compounds",
    "In Lassaigne’s test the compound is fused with sodium metal, which converts N, S and halogens into ionic sodium compounds.\n$\\mathrm{Na}+\\mathrm{C}+\\mathrm{N}\\rightarrow \\ \\mathrm{NaCN}$, $2\\mathrm{Na}\\ +\\mathrm{S}\\rightarrow \\ \\mathrm{Na}_{2}\\ \\mathrm{S}$, $\\mathrm{Na}+\\mathrm{Cl}\\ \\rightarrow \\ \\mathrm{NaCl}$\nThe sodium fusion extract then gives Prussian blue (nitrogen), a violet colour with sodium nitroprusside (sulphur) and a white precipitate with $\\mathrm{AgNO}_{3}$ (chlorine).\nSo the test detects nitrogen, sulphur and chlorine."
  ],
  [
    "Which of the following is an optically active compound?",
    [
      "1-Butanol",
      "1-Propanol",
      "2-Chlorobutane",
      "4-Hydroxyheptane"
    ],
    3,
    "AIPMT 1989 · Isomerism",
    "A compound with one chiral carbon (a carbon bearing four different groups) is optically active.\nIn 2-chlorobutane, $\\mathrm{CH}_{3}-\\mathrm{C}^{*}\\mathrm{H}(\\mathrm{Cl})-\\mathrm{CH}_{2}\\ \\mathrm{CH}_{3}$, C-2 carries H, Cl, $\\mathrm{CH}_{3}$ and $\\mathrm{C}_{2}\\mathrm{H}_{5}$, so it is chiral.\n1-Butanol and 1-propanol have no carbon with four different groups.\n4-Hydroxyheptane, $(\\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ )_{2}\\mathrm{CHOH}$, has two identical propyl groups on C-4, so it is not chiral."
  ],
  [
    "How many chain isomers could be obtained from the alkane $\\mathrm{C}_{6}\\mathrm{H}_{14}$?",
    [
      "Four",
      "Five",
      "Six",
      "Seven"
    ],
    2,
    "AIPMT 1988 · Isomerism",
    "Chain isomers of $\\mathrm{C}_{6}\\mathrm{H}_{14}$ differ only in the carbon skeleton.\nSix-carbon chain: hexane.\nFive-carbon chain: 2-methylpentane and 3-methylpentane.\nFour-carbon chain: 2,2-dimethylbutane and 2,3-dimethylbutane.\nTotal $=1+2+2=5$ chain isomers."
  ],
  [
    "Which of the following is correct with respect\nto – I effect of the substituents? (R = alkyl)",
    [
      "– NH[[SUB:2]]\n< – OR < – F",
      "– NR[[SUB:2]]\n< – OR < – F",
      "– NH[[SUB:2]]\n> – OR > – F",
      "– NR[[SUB:2]]\n> – OR > – F"
    ],
    1,
    "NEET 2018 · Electron Displacement Effect",
    "Official NEET 2018 Answer Key: Multiple correct options (A & B).\n\n– I effect increases on increasing\nelectronegativity of atom. So, correct order\nof – I effect is\n\n– NH[[SUB:2]]\n< – OR < – F\n\nAlso, – NR[[SUB:2]]\n< – OR < – F"
  ]
];

export const chem12Pyqs: Question[] = buildChapterPyqs('chem-ch12', RAW_PYQS);
