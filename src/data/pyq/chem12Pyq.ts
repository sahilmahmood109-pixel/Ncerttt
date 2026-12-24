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
    "How many products (including stereoisomers) are expected from monochlorination of the following compound?\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q105_1.webp]]",
    [
      "5",
      "6",
      "2",
      "3"
    ],
    2,
    "NEET 2025 · Isomerism",
    "Possible monochlorination products:\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_bdff55e4e238.webp]]\n\nTotal 6 isomers."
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
    "Among the given compounds I-III, the correct order of bond dissociation energy of C-H bond marked with * is :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q120_1.webp]]",
    [
      "III $>$ II $>$ I",
      "II $>$ III $>$ I",
      "II $>$ I $>$ III",
      "I $>$ II $>$ III"
    ],
    3,
    "NEET 2025 · Stability Of Intermediate",
    "I.\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_a5b3656ed1ca.webp]]\ncarbon of this bond is sp${}^{2}$ hybridised\nII.\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_b1545a1c948b.webp]]\ncarbon of this bond is sp hybridised\nIII.\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_d26c45aa3e99.webp]]\ncarbon of this bond is sp${}^{3}$ hybridised\nHigher the percentage s character, stronger is C-H bond. Correct order of bond dissociation energy of C-H bond:\n$II>I>III$"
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
    "The correct IUPAC name of the compound\n\nis :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024-re-examination_q115_1.webp]]",
    [
      "4-ethyl-1-fluoro-2-nitrobenzene",
      "4-ethyl-1-fluoro-6-nitrobenzene",
      "3-ethyl-6-fluoro-1-nitrobenzene",
      "1-ethyl-4-fluoro-3-nitrobenzene"
    ],
    1,
    "NEET 2024 (Re-Examination) · Iupac Nomenclature",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_b5ebc3e7f635.webp]]\n\n$\\text{ 4-ethyl-1-fluoro-2-nitrobenzene }$"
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
    "The most stable carbocation among the following is :",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024_q110_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024_q110_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024_q110_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024_q110_4.webp]]"
    ],
    4,
    "NEET 2024 · Stability Of Intermediate",
    "The stability of carbocation can be described by the hyperconjugation. Greater the extent of hyperconjugation, more is the stability of carbocation.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_4d2de47d6aad.webp]]\n\nStability order of carbocations $=(4)>(2)>(1)>(3)$"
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
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023-manipur_q105_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023-manipur_q105_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023-manipur_q105_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023-manipur_q105_4.webp]]"
    ],
    2,
    "NEET 2023 Manipur · Acid And Base Strength",
    "A base is a substance that can easily donate a lone pair of electrons to accept a proton ($H^{+}$). To find out which of these species is the least basic, let us look at how available the lone pairs of electrons are in each case.\nLet us examine the neutral molecules in Option A and Option C first.\nOption A is urea, $(\\text{H}_{2}\\text{N})_{2}\\text{C=O}$, and Option C is guanidine, $(\\text{H}_{2}\\text{N})_{2}\\text{C=NH}$. Both of these are neutral molecules and have lone pairs on their nitrogen and oxygen atoms. Because they are electrically neutral, they can easily accept a proton. In fact, guanidine is a very strong organic base because accepting a proton gives a highly stable cation.\nNow look at Option B and Option D. Both of these species already carry a positive charge, meaning they have already accepted a proton. Adding another $H^{+}$ ion to an already positively charged species is very difficult due to strong electrostatic repulsion between like charges. Also, the lone pairs on the remaining $-\\text{NH}_{2}$ groups are pulled tightly towards the positive charge through resonance, making them unavailable for donation. So, the positively charged species in Option B and Option D are much less basic than the neutral molecules in Option A and Option C.\nTo choose the least basic species between Option B and Option D, let us compare them closely:\n\n• Option B is protonated urea: $(\\text{H}_{2}\\text{N})_{2}\\text{C}^{+}\\ -\\text{OH}$\n\n• Option D is protonated guanidine (guanidinium ion): $(\\text{H}_{2}\\text{N})_{2}\\text{C}=\\text{NH}_{2}^{+}$\n\nIn Option B, the central carbon atom is attached to two nitrogen atoms and one oxygen atom. Oxygen is more electronegative than nitrogen. Because of its higher electronegativity, the oxygen atom pulls electron density away from the rest of the molecule much more strongly (stronger $-I$ effect) than the nitrogen atom in Option D.\nFurthermore, the lone pairs on the two $-\\text{NH}_{2}$ groups in Option B are strongly delocalized into the empty orbital of the positively charged carbon atom to stabilize it. Because the electron density is held very tightly due to the positive charge and the presence of the electronegative oxygen atom, Option B has the least tendency to donate a lone pair to another proton.\nTherefore, Option B is the least basic species among the given options.\nCorrect Answer: Option B"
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
    "Consider the following compounds/species:\n\nThe number of compounds/species which obey Huckel's rule is ___________.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q116_1.webp]]",
    [
      "6",
      "2",
      "5",
      "4"
    ],
    4,
    "NEET 2023 · Aromaticity",
    "Huckle's rule = (4n + 2)$\\pi$ electrons\nComp (i), (ii), (v), (vii) obey Huckle's rule"
  ],
  [
    "Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A) : Chlorine is an electron withdrawing group but it is ortho, para directing in electrophilic aromatic substitution.\nReason (R) : Inductive effect of chlorine destabilises the intermediate carbocation formed during the electrophilic substitution, however due to the more pronounced resonance effect, the halogen stabilises the carbocation at ortho and para positions.\nIn the light of the above statements, choose the most appropriate answer from the options given below :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q098_1.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q098_2.webp]]",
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
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022-phase-2_q114_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022-phase-2_q114_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022-phase-2_q114_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022-phase-2_q114_4.webp]]"
    ],
    1,
    "NEET 2022 Phase 2 · Stability Of Intermediate",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_92ce012012a1.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_951d1a6c7e64.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_1d4ae21a242d.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_c140b8513fa9.webp]]"
  ],
  [
    "Which compound amongst the following is not an aromatic compound?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q087_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q087_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q087_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q087_4.webp]]"
    ],
    4,
    "NEET 2022 Phase 1 · Aromaticity",
    "Planar, cyclic, conjugated species containing (4n + 2)$\\pi$ electrons will be aromatic in nature (n is an integer)\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_2ebc9359647e.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_1bc4a3b78d93.webp]]"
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
    "The Kjeldahl's method for the estimation of nitrogen can be used to estimate the amount of nitrogen in which one of the following compounds?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q101_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q101_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q101_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q101_4.webp]]"
    ],
    3,
    "NEET 2022 Phase 1 · Purification Of Organic Compounds",
    "Kjeldahl method is not applicable to compounds containing nitrogen in nitro group, azo groups and nitrogen present in the ring (e.g., pyridine) as nitrogen of these compounds does not change to ammonium sulphate under these conditions."
  ],
  [
    "The correct IUPAC name of the following compound is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2026_q100_1.webp]]",
    [
      "1-bromo-5-chloro-4-methylhexan-3-ol",
      "6-bromo-2-chloro-4-methylhexan-4-ol",
      "1-bromo-4-methyl-5-chlorohexan-3-ol",
      "6-bromo-4-methyl-2-chlorohexan-4-ol"
    ],
    1,
    "NEET 2022 Phase 1 · Iupac Nomenclature",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_1f86a00354f9.webp]]"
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
    "The correct structure of 2, 6-dimethyl-dec-4-ene is",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q102_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q102_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q102_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q102_4.webp]]"
    ],
    1,
    "NEET 2021 · Iupac Nomenclature",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_a80873c2efee.webp]]\n\nThe structure can be identified with the help of branches at 2 and 6 positions and a double bond at 4 position."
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
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024_q110_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024_q110_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024_q110_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024_q110_4.webp]]"
    ],
    4,
    "NEET 2019 (Odisha) · Stability Of Intermediate",
    "(1) is a primary carbocation; (2), (3) and (4) are secondary carbocations, stabilised by hyperconjugation with the C–H bonds on the carbons next to $\\mathrm{C}^{+}$ (α-hydrogens).\nNumber of α-H: (1) 2; (2) 3 (the $\\mathrm{C}(\\mathrm{CH}_{3}\\ )_{3}$ carbon has no H); (3) 2 + 2 = 4; (4) 3 + 2 = 5.\nMore α-hydrogens give more hyperconjugative structures, so (4) is the most stable."
  ],
  [
    "The compound that is most difficult to protonate is :",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2019_q092_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2019_q092_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2019_q092_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2019_q092_4.webp]]"
    ],
    4,
    "NEET 2019 · Acid And Base Strength",
    "In Ph - OH, the lone pair of electrons on O atom causes delocalization\nwhich makes it difficult to protonate due to less\navailability of electrons."
  ],
  [
    "Which of the following carbocations is\nexpected to be most stable?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2018_q092_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2018_q092_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2018_q092_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2018_q092_4.webp]]"
    ],
    3,
    "NEET 2018 · Stability Of Intermediate",
    "Each structure is the σ-complex (arenium ion) formed when the electrophile $\\mathrm{Y}^{+}$ attacks nitrobenzene. Its positive charge is delocalised over the two carbons ortho and the carbon para to the carbon that carries $\\mathrm{Y}$.\nIn (A), (B) and (D), $\\mathrm{Y}$ is ortho or para to the $\\mathrm{NO}_{2}$ group, so one resonance structure places the positive charge on the carbon bonded to $\\mathrm{NO}_{2}$. The strongly electron-withdrawing $\\mathrm{NO}_{2}$ group destabilises such an ion; (B) and (D) show exactly this structure.\nIn (C), $\\mathrm{Y}$ is meta to $\\mathrm{NO}_{2}$, so the positive charge never lies on the carbon bonded to $\\mathrm{NO}_{2}$. This ion is the least destabilised and hence the most stable.\nHence, the correct option is (C)."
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
    "The IUPAC name of the compound\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2017_q091_1.webp]]",
    [
      "5-formylhex-2-en-3-one",
      "5-methyl-4-oxohex-2-en-5-al",
      "3-keto-2-methylhex-5-enal",
      "3-keto-2-methylhex-4-enal"
    ],
    4,
    "NEET 2017 · Iupac Nomenclature",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_5fab57928917.webp]]"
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
    "Which among the given molecules can exhibit tautomerism?\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q087_1.webp]]",
    [
      "III only",
      "Both I and III",
      "Both I and II",
      "Both II and III"
    ],
    1,
    "NEET 2016 Phase 2 · Isomerism",
    "$\\alpha$-hydrogen at bridge carbon never participates\nin tautomerism. Thus, only (III) exhibits tautomerism.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_ab0cf6337e17.webp]]"
  ],
  [
    "Which of the following biphenyls is optically active ?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-1_q089_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-1_q089_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-1_q089_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-1_q089_4.webp]]"
    ],
    4,
    "NEET 2016 Phase 1 · Isomerism",
    "Ortho substituted biphenyls are optically active\nas both the rings are not in one plane and their\nmirror images are non-superimposable."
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
    "The total number of $\\pi$-bond electrons in the following structure is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015-cancelled-paper_q088_1.webp]]",
    [
      "12",
      "16",
      "4",
      "8"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Iupac Nomenclature",
    "No. of double bonds = 4\n\nNo. of $\\pi$ bond electrons\n\n= 2 × no. of double bond\n\n= 2 × 4 = 8"
  ],
  [
    "Given :\n\nWhich of the given compounds can exhibit tautomerism?\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015-cancelled-paper_q090_1.webp]]",
    [
      "II and III",
      "I, II and III",
      "I and II",
      "I and III"
    ],
    2,
    "AIPMT 2015 Cancelled Paper · Isomerism",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_75459cf22d92.webp]]\n\nIn first two cases $\\alpha$-H participates in tautomerism.\n\nAnd in third case, $\\gamma$-H participate in tautomerism."
  ],
  [
    "Which of the following is the most correct electron displacement for a nucleophilic reaction to take place?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015-cancelled-paper_q091_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015-cancelled-paper_q091_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015-cancelled-paper_q091_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015-cancelled-paper_q091_4.webp]]"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Attacking Reagents",
    "$\\pi$ bond is transferred after leaving Cl[[SUP:–]] then nucleophile will attack a stable carbocation.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_239dfff98c3e.webp]]"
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
    "Consider the following compounds :\n\nHyperconjugation occurs in\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015-cancelled-paper_q093_1.webp]]",
    [
      "III only",
      "I and III",
      "I only",
      "II only"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Electron Displacement Effect",
    "Only structure (III) has $\\alpha$-H in conjugation with\nfree radical.\n\nSo, hyperconjugation is possible in III only."
  ],
  [
    "The enolic form of ethyl acetoacetate as shown below has\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015-cancelled-paper_q094_1.webp]]",
    [
      "9 sigma bonds and 2 pi-bonds",
      "9 sigma bonds and 1 pi-bond",
      "18 sigma bonds and 2 pi-bonds",
      "16 sigma bonds and 1 pi-bond."
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Isomerism",
    "The given structure has 18$\\sigma$ bonds and 2$\\pi$\nbonds."
  ],
  [
    "In which of the following compounds, the C$-$Cl bond ionisation shall give most stable carbonium ion?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015-cancelled-paper_q095_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015-cancelled-paper_q095_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015-cancelled-paper_q095_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015-cancelled-paper_q095_4.webp]]"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Stability Of Intermediate",
    "Tertiary butyl chloride will give the most\nstable tertiary carbonium ion among the other\ngiven compounds due to hyperconjugation.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_0a1ae026c893.webp]]"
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
    "Arrange the following in increasing order of stability\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013-karnataka_q096_1.webp]]",
    [
      "5 < 4 < 3 < 1< 2",
      "4 < 5 < 3 < 1 < 2",
      "1 < 5 < 4 < 3 < 2",
      "5 < 4 < 3 < 2 < 1"
    ],
    1,
    "NEET 2013 (Karnataka) · Stability Of Intermediate",
    "Greater the number of e[[SUP:–]] donating alkyl\ngroups (+I effect), greater will be the stability of\ncarbocations."
  ],
  [
    "What is the hybridisation state of benzyl carbonium ion?\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013-karnataka_q097_1.webp]]",
    [
      "sp[[SUP:2]]",
      "spd[[SUP:2]]",
      "sp[[SUP:2]]d",
      "sp[[SUP:3]]"
    ],
    1,
    "NEET 2013 (Karnataka) · Stability Of Intermediate",
    "In the benzyl carbocation ($\\mathrm{C}_{6}\\mathrm{H}_{5}\\mathrm{C}^{+}\\mathrm{H}_{2}$), the positively charged benzylic carbon forms three $\\sigma$-bonds: two with hydrogen atoms and one with the ring carbon. It possesses zero lone pairs of electrons.\nThe steric number of this carbon atom is:\n$\\text{Steric number}=3+0=3$\nA steric number of 3 corresponds to $\\text{sp}^{2}$ hybridisation, with the vacant unhybridised $p$-orbital participating in resonance with the $\\pi$-electron system of the aromatic ring.\nHence, the correct option is (A)."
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
    "Which of the following chemical system is non aromatic ?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013-karnataka_q100_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013-karnataka_q100_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013-karnataka_q100_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013-karnataka_q100_4.webp]]"
    ],
    4,
    "NEET 2013 (Karnataka) · Aromaticity",
    "The molecules which do not satisfy Huckel rule or (4n + 2)$\\pi$-electron rule are said to be non-aromatic.\n\nThe compound (d) has four $\\pi$ electrons. It does not follow (4n + 2)$\\pi$ rule. So it is non-aromatic compound."
  ],
  [
    "Given :\n\nI and II are\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013-karnataka_q102_1.webp]]",
    [
      "identical",
      "a pair of conformers",
      "a pair of geometrical isomers",
      "a pair of optical isomers"
    ],
    2,
    "NEET 2013 (Karnataka) · Isomerism",
    "Conformers are form of stereoisomers in\nwhich isomers can be interconverted by rotation\nabout single bonds. I and II are staggered and\neclipsed conformers respectively."
  ],
  [
    "The radical,\n\nis aromatic because it has\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013_q090_1.webp]]",
    [
      "7 p-orbitals and 7 unpaired electrons",
      "6 p-orbitals and 7 unpaired electrons",
      "6 p-orbitals and 6 unpaired electrons",
      "7 p-orbitals and 6 unpaired electrons."
    ],
    3,
    "NEET 2013 · Aromaticity",
    "In benzyl free radical it has 6 p orbitals, each containing one\nunpaired electron, in a six membered cyclic\nstructure is in accordance with Huckel rule of\naromaticity.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_ade521d2f803.webp]]"
  ],
  [
    "The structure of isobutyl group in an organic compound is",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013_q091_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013_q091_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013_q091_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013_q091_4.webp]]"
    ],
    3,
    "NEET 2013 · Iupac Nomenclature",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_2add5a033ab9.webp]]"
  ],
  [
    "Structure of the compound whose IUPAC name is 3-Ethyl-2-hydroxy-4-methylhex-3-en-5-ynoic acid is",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013_q092_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013_q092_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013_q092_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013_q092_4.webp]]"
    ],
    4,
    "NEET 2013 · Iupac Nomenclature",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_83ad28fe6b1b.webp]]\n\nIUPAC name of the structure is\n\n3-Ethyl-2-hydroxy-4-methylhex-3-en-5-ynoic acid"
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
    "Which nomenclature is not according to IUPAC system?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q105_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q105_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q105_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q105_4.webp]]"
    ],
    1,
    "AIPMT 2012 Prelims · Iupac Nomenclature",
    "In IUPAC nomenclature, preference is given\nto multiple bond than halogen substituent.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_195a55383c2f.webp]]"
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
    "The IUPAC name of the following compound is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-mains_q061_1.webp]]",
    [
      "trans-2-chloro-3-iodo-2-pentene",
      "cis-3-iodo-4-chloro-3-pentane",
      "trans-3-iodo-4-chloro-3-pentene",
      "cis-2-chloro -3-iodo-2-pentene."
    ],
    1,
    "AIPMT 2011 Mains · Iupac Nomenclature",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_1ba2d427b832.webp]]\n\n$\\therefore$ IUPAC name is trans-2-chloro-3-iodo-2-pentene."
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
    "Which one of the following is most reactive towards electrophilic reagent?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q098_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q098_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q098_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q098_4.webp]]"
    ],
    2,
    "AIPMT 2011 Prelims · Electron Displacement Effect",
    "+R effect of -OH group is greater than of -OCH[[SUB:3]] group. That is why it is highly reactive towards electrophilic\nsubstitutions."
  ],
  [
    "The correct IUPAC name for the compound is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q099_1.webp]]",
    [
      "4-ethyl-3-propylhex-1-ene",
      "3-ethyl-4-ethenylheptane",
      "3-ethyl-4-propylhex-5-ene",
      "3-(1-ethylpropyl)hex-1-ene"
    ],
    1,
    "AIPMT 2011 Prelims · Iupac Nomenclature",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_3212f691d3e3.webp]]\n\n4-ethyl-3-propylhex-1-ene"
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
    "The IUPAC name of the compound\n\nCH[[SUB:3]]CH$=$CHC$\\equiv$CH is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2017_q091_1.webp]]",
    [
      "pent-4-yn-2-ene",
      "pent-3-en-1-yne",
      "pent-2-en-4-yne",
      "pent-1-yn-3-ene"
    ],
    2,
    "AIPMT 2010 Mains · Iupac Nomenclature",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_d970300cc691.webp]]\n\nIf a molecule contains both carbon-carbon\ndouble and triple bonds, those two are treated at par in\nseeking the lowest number combination. However,\nif the sum of numbers turns out to be the same\nstarting from either of the carbon chain, then lowest\nnumber is given to the C = C double bond."
  ],
  [
    "Which of the following conformers for ethylene glycol is most stable?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-mains_q067_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-mains_q067_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-mains_q067_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-mains_q067_4.webp]]"
    ],
    4,
    "AIPMT 2010 Mains · Isomerism",
    "The conformation (d) is most stable because of intramolecular H-bonding.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_ba9f1cc8a7be.webp]]"
  ],
  [
    "Which one of the following is most reactive towards electrophilic reagent?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q098_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q098_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q098_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q098_4.webp]]"
    ],
    2,
    "AIPMT 2010 Prelims · Electron Displacement Effect",
    "+R effect of -OH group is greater than of -OCH[[SUB:3]] group. That is why it is highly reactive towards electrophilic\nsubstitutions."
  ],
  [
    "In the following the most stable conformation of n-butane is",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-prelims_q107_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-prelims_q107_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-prelims_q107_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-prelims_q107_4.webp]]"
    ],
    2,
    "AIPMT 2010 Prelims · Isomerism",
    "The anti-conformation is the most stable conformation of n-butane. In this, the bulky methyl groups are as far apart as possible thereby keeping steric repulsion at a minimum."
  ],
  [
    "The IUPAC name of the compound having the formula\n\nCH$\\equiv$C$-$CH$=$CH[[SUB:2]] is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2017_q091_1.webp]]",
    [
      "1-butyne-3-ene",
      "but-1-yne-3-ene",
      "1-butene-3-yne",
      "3-butene-1-yne."
    ],
    3,
    "AIPMT 2009 · Iupac Nomenclature",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_4351cde5d5dc.webp]]\n\nSince the sum of numbers starting from either side\nof the carbon chain turns out to be the same, so\nlowest number is given to the C = C end."
  ],
  [
    "Base strength of\n\nis in the order of\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q103_1.webp]]",
    [
      "(i) > (iii) > (ii)",
      "(i) > (ii) > (iii)",
      "(ii) > (i) > (iii)",
      "(iii) > (ii) > (i)"
    ],
    2,
    "AIPMT 2008 · Acid And Base Strength",
    "Weaker the acid, stronger is its conjugate base.\nAmong alkane, alkene and alkyne, alkynes are most\nacidic and alkanes are least acidic, so the order of\nbase strength is :\n\n(i) > (ii) > (iii)"
  ],
  [
    "Which one of the following is most reactive towards electrophilic attack?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q104_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q104_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q104_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q104_4.webp]]"
    ],
    1,
    "AIPMT 2008 · Attacking Reagents",
    "Groups like, –Cl and –NO[[SUB:2]]\nshows –I effect.\n–I groups attached to the benzene ring decrease\nthe electron density in the benzene ring and hence less reactive towards\nelectrophilic attack.\n\nOn the other hand, –OH not only shows –I effect\nbut also +M effect which predominates the –I\ncharacter and electron density is increased in the\nbenzene ring which facilitates electrophilic attack."
  ],
  [
    "The stability of carbanions in the following.\n\nis in the order of\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q105_1.webp]]",
    [
      "(iv) > (ii) > (iii) > (i)",
      "(i) > (iii) > (ii) > (iv)",
      "(i) > (ii) > (iii) > (iv)",
      "(ii) > (iii) > (iv) > (i)"
    ],
    3,
    "AIPMT 2008 · Stability Of Intermediate",
    "The carbanion which has more s-character\nwill be more stable. Thus, the order of stability is :\n\n(i) > (ii) > (iii) > (iv)"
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
    "The IUPAC name of\n\nis\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2006_q100_1.webp]]",
    [
      "1-chloro-1-oxo-2, 3-dimethylpentane",
      "2-ethyl-3-methylbutanoyl chloride",
      "2, 3-dimethylpentanoyl chloride",
      "3, 4-dimethylpentanoyl chloride."
    ],
    3,
    "AIPMT 2006 · Iupac Nomenclature",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_ba5221a38715.webp]]"
  ],
  [
    "Names of some compounds are given. Which one is not in IUPAC system?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2005_q095_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2005_q095_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2005_q095_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2005_q095_4.webp]]"
    ],
    1,
    "AIPMT 2005 · Iupac Nomenclature",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_6df252d5e67c.webp]]"
  ],
  [
    "The chirality of the compound\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2005_q097_1.webp]]",
    [
      "R",
      "S",
      "E",
      "Z"
    ],
    1,
    "AIPMT 2005 · Isomerism",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_b9128d316f3d.webp]]"
  ],
  [
    "Which amongst the following is the most stable carbocation?\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2005_q098_1.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2005_q098_2.webp]]",
    [
      "$C^{+}$H[[SUB:3]]",
      "CH[[SUB:3]]$C^{+}$H[[SUB:2]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_c21b22e13901.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_080c9951fe3a.webp]]"
    ],
    4,
    "AIPMT 2005 · Stability Of Intermediate",
    "3[[SUP:o]] C is more stable due to the stabilization of the\ncharge by three methyl groups (or inductive effect).\nIt can also be explained on the basis of\nhyperconjugation."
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
    "The molecular formula of diphenyl methane,\n\nHow many structural isomers are possible when one of the hydrogens is replaced by a chlorine atom ?\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2004_q101_1.webp]]",
    [
      "6",
      "4",
      "8",
      "7"
    ],
    2,
    "AIPMT 2004 · Isomerism",
    "Only four structural isomers are possible\nfor diphenyl methane.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_8936b09c0302.webp]]"
  ],
  [
    "Name of the compound given below is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q104_1.webp]]",
    [
      "4-ethyl-3-methyloctane",
      "3-methyl-4-ethyloctane",
      "2, 3-diethylheptane",
      "5-ethyl-6-methyloctane"
    ],
    1,
    "AIPMT 2003 · Iupac Nomenclature",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_4e904c7af360.webp]]"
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
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q109_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q109_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q109_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q109_4.webp]]"
    ],
    1,
    "AIPMT 2003 · Isomerism",
    "These two are non-superimposable mirror\nimages of each other, so they are enantiomers."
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
    "The incorrect IUPAC name is",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2001_q101_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2001_q101_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2001_q101_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2001_q101_4.webp]]"
    ],
    1,
    "AIPMT 2001 · Iupac Nomenclature",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_cdf21d1de0ca.webp]]"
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
    "The correct acidic order of the following is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2001_q104_1.webp]]",
    [
      "I > II > III",
      "III > I > II",
      "II > III > I",
      "I > III > II"
    ],
    2,
    "AIPMT 2001 · Acid And Base Strength",
    "Presence of electron withdrawing groups (– NO[[SUB:2]], –X, – CN) increase the acidity of phenols while the presence of electron releasing groups (– NH[[SUB:2]], – CH[[SUB:3]]) decrease the acidity of phenols. This explains the following order of acidity.\n\np-nitrophenol > phenol > p-cresol."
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
    "IUPAC name of the compound\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024-re-examination_q115_1.webp]]",
    [
      "trans-3-iodo-4-chloro-3-pentene",
      "cis-2-chloro-3-iodo-2-pentene",
      "trans-2-chloro-3-iodo-2-pentene",
      "cis-3-iodo-4-chloro-3-pentene"
    ],
    3,
    "AIPMT 1998 · Iupac Nomenclature",
    "The compound is $\\mathrm{CH}_{3}-\\mathrm{C}(\\mathrm{Cl})=\\mathrm{C}(\\mathrm{I})-\\mathrm{CH}_{2}\\ \\mathrm{CH}_{3}$; the longest chain containing the double bond has 5 carbons (pentene).\nNumbering from the $\\mathrm{CH}_{3}$ end gives the double bond the lower locant: C-2, so Cl is on C-2 and I on C-3 (prefixes in alphabetical order: chloro, iodo).\nThe chain carbons C-1 ($\\mathrm{CH}_{3}$) and C-4 ($\\mathrm{CH}_{2}$ of the ethyl group) lie on opposite sides of the double bond, so the isomer is trans.\nName: trans-2-chloro-3-iodo-2-pentene (trans-2-chloro-3-iodopent-2-ene)."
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
    "The IUPAC name of $(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{CH}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ \\mathrm{Br}$ is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2006_q100_1.webp]]",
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
    "The IUPAC name of\n\n$\\mathrm{CH}_{3}-\\mathrm{C}_{|}\\mathrm{H}$\n$\\mathrm{OH}\\ -\\mathrm{CH}\\ =\\mathrm{C}_{|}$\n$\\mathrm{CH}_{3}\\ -\\mathrm{CHO}$\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q107_1.webp]]",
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
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022-phase-2_q114_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022-phase-2_q114_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022-phase-2_q114_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022-phase-2_q114_4.webp]]"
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
