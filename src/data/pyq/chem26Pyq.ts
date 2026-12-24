import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "Consider the following reaction, and choose the correct option.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/re-neet-2026_q091_1.webp]]",
    [
      "Compound $\\mathbf{P}$ is obtained by the hydrogenation of benzoyl chloride with Pd on $\\mathrm{BaSO}_{4}$",
      "On treating compound $\\mathbf{P}$ with saturated $\\mathrm{NaHCO}_{3}$ solution, brisk effervescence is observed",
      "Compound $\\mathbf{P}$ can be prepared by treating benzene with anhydrous $\\mathrm{AlCl}_{3}$ and $\\mathrm{CH}_{3}\\mathrm{COCl}$",
      "On treating with bromine water, compound $\\mathbf{P}$ gives a white precipitate"
    ],
    1,
    "RE-NEET 2026 · Method Of Preparation For Aldehydes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_b86121ab9ea7.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_fe05b871e107.webp]]"
  ],
  [
    "$\\text{ The compound that CANNOT be obtained from the aldol condensation reaction shown below, is }$\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_a13c87497800.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_4ad17253a3e9.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_2a36a7dd6541.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_eeba4fa7421a.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_41ece30ae12c.webp]]"
    ],
    2,
    "RE-NEET 2026 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_778c6faee734.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_764c261d76e7.webp]]\n\n$\\text{ Therefore, compound }2\\text{ cannot be obtained by aldol condensation of given compounds. }$"
  ],
  [
    "$\\text{ For the following reaction sequence, choose the correct option }$\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_e10996b497f7.webp]]",
    [
      "Both $\\mathbf{P}$ and $\\mathbf{Q}$ are carbonyl compounds",
      "If $\\mathbf{P}$ is the sodium salt of a carboxylic acid, $\\mathbf{Q}$ is a primary alcohol",
      "$\\mathbf{P}$ and $\\mathbf{Q}$ are aromatic compounds",
      "If $\\mathbf{P}$ gives a carboxylic acid on acidification, $\\mathbf{Q}$ gives a poisonous gas on exposure to air and light"
    ],
    4,
    "RE-NEET 2026 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_759b48a70d6e.webp]]"
  ],
  [
    "Compound $\\mathrm{P}(\\mathrm{C}_{8}\\ \\mathrm{H}_{8}\\ \\mathrm{O})$ gives a red orange precipitate with 2,4-DNP reagent and it does not reduce Fehling's reagent. On drastic oxidation with chromic acid, $P$ gives an aromatic product $Q$ that produces effervescence on treating with aq. $\\mathrm{NaHCO}_{3}$. Compounds P and Q , respectively, are :",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2026_q103_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2026_q103_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2026_q103_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2026_q103_4.webp]]"
    ],
    4,
    "NEET 2026 · Tests For Aldehyde And Ketones",
    "$\\text{ Degree of unsaturation }=(8+1)-(\\frac{8}{2})$\n$=9-4=5$\n$\\text{ In question it is mentioned that oxidation under drastic condition, therefore it must be ketone }$\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_aabeaf8478a5.webp]]"
  ],
  [
    "In a test tube containing a salt, a few drops of dilute $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ was added, which gave colourless vapours having the smell of vinegar. The vapours turned the blue litmus paper red.\nIdentify the correct anion from the following :",
    [
      "Sulphide, $\\mathrm{S}^{2-}$",
      "Sulphate, $\\mathrm{SO}_{4}^{2-}$",
      "Acetate, $\\mathrm{CH}_{3}\\bar{\\mathrm{COO}}$",
      "Carbonate, $\\mathrm{CO}_{3}^{2-}$"
    ],
    3,
    "NEET 2026 · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_c1d271aec135.webp]]\n\n$\\text{ So, correct Answer is : Acetate, }\\mathrm{CH}_{3}\\ \\bar{\\mathrm{COO}}$"
  ],
  [
    "Identify the suitable reagent for the following conversion.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q091_1.webp]]",
    [
      "(i) $\\mathrm{NaBH}_{4}$, (ii) $\\mathrm{H}^{+}/\\mathrm{H}_{2}\\ \\mathrm{O}$",
      "$\\mathrm{H}_{2}\\ /\\mathrm{Pd}\\ -\\mathrm{BaSO}_{4}$",
      "(i) $\\mathrm{LiAlH}_{4}$, (ii) $\\mathrm{H}^{+}/\\mathrm{H}_{2}\\ \\mathrm{O}$",
      "(i) $\\mathrm{AlH}(\\mathrm{iBu}\\ )_{2}$, (ii) $\\mathrm{H}_{2}\\mathrm{O}$"
    ],
    4,
    "NEET 2025 · Preparation Methods For Both Aldehydes And Ketones",
    "Esters are reduced to aldehydes with DIBAL-H\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_9989918cdc04.webp]]"
  ],
  [
    "The correct order of decreasing acidity of the following aliphatic acids is",
    [
      "$\\mathrm{HCOOH}>\\mathrm{CH}_{3}\\ \\mathrm{COOH}\\ >(\\mathrm{CH}_{3}\\ )_{2}\\ \\mathrm{CHCOOH}\\ >(\\mathrm{CH}_{3}\\ )_{3}\\ \\mathrm{CCOOH}$",
      "$\\mathrm{HCOOH}>(\\mathrm{CH}_{3}\\ )_{3}\\ \\mathrm{CCOOH}\\ >(\\mathrm{CH}_{3}\\ )_{2}\\ \\mathrm{CHCOOH}\\ >\\mathrm{CH}_{3}\\ \\mathrm{COOH}$",
      "$(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{CCOOH}\\ >(\\mathrm{CH}_{3}\\ )_{2}\\ \\mathrm{CHCOOH}\\ >\\mathrm{CH}_{3}\\ \\mathrm{COOH}\\ >\\mathrm{HCOOH}$",
      "$\\mathrm{CH}_{3}\\mathrm{COOH}\\ >(\\mathrm{CH}_{3}\\ )_{2}\\ \\mathrm{CHCOOH}\\ >(\\mathrm{CH}_{3}\\ )_{3}\\ \\mathrm{CCOOH}\\ >\\mathrm{HCOOH}$"
    ],
    1,
    "NEET 2025 · Preparation Properties And Uses Of Carboxylic Acids",
    "Electron donating group decreases the acidity of carboxylic acids.\nSo correct order is\n$\\mathrm{HCOOH}>\\mathrm{CH}_{3}\\ \\mathrm{COOH}\\ >(\\mathrm{CH}_{3}\\ )_{2}\\ \\mathrm{CHCOOH}\\ >(\\mathrm{CH}_{3}\\ )_{3}\\ \\mathrm{CCOOH}$"
  ],
  [
    "The major product of the following reaction is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q135_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q135_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q135_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q135_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q135_5.webp]]"
    ],
    4,
    "NEET 2025 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_bf1ae18079c2.webp]]"
  ],
  [
    "Select the incorrect reaction among the following :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024-re-examination_q117_1.webp]]",
    [
      "$\\mathrm{CH}_{3}\\mathrm{COCl}\\ \\overset{\\mathrm{H}_{2}\\mathrm{O}}{\\underset{\\Delta }{\\rightarrow \\leftarrow }}\\ \\mathrm{CH}_{3}\\ \\mathrm{COOH}$",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_45fd7d1191a8.webp]]",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{OH}\\ \\overset{\\text{ (i) }\\mathrm{KMnO}_{4}\\ /\\bar{\\mathrm{OH}}}{\\underset{\\text{ (ii) }\\mathrm{H}_{3}\\ \\mathrm{O}^{\\oplus }}{\\rightarrow \\leftarrow }}\\ \\mathrm{CH}_{3}\\ \\mathrm{COOH}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}\\ \\overset{\\mathrm{CrO}_{3}-\\mathrm{H}_{2}\\ \\mathrm{SO}_{4}}{\\rightarrow \\leftarrow }\\ \\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{COOH}$"
    ],
    2,
    "NEET 2024 (Re-Examination) · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_c5153604b92e.webp]]"
  ],
  [
    "Identify the correct reagents that would bring about the following transformation.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024_q127_1.webp]]",
    [
      "(i) $\\mathrm{H}_{2}\\mathrm{O}/\\mathrm{H}^{+}$\n(ii) $\\mathrm{CrO}_{3}$",
      "(i) $\\mathrm{BH}_{3}$\n(ii) $\\mathrm{H}_{2}\\mathrm{O}_{2}\\ /\\mathrm{O}^{\\ominus }\\mathrm{H}$\n(iii) PCC",
      "(i) $\\mathrm{BH}_{3}$\n(ii) $\\mathrm{H}_{2}\\mathrm{O}_{2}\\ /\\mathrm{O}^{\\ominus }\\mathrm{H}$\n(iii) alk. $\\mathrm{KMnO}_{4}$",
      "(i) $\\mathrm{H}_{2}\\mathrm{O}/\\mathrm{H}^{+}$\n(ii) PCC"
    ],
    2,
    "NEET 2024 · Method Of Preparation For Aldehydes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_0884ab576561.webp]]"
  ],
  [
    "Fehling's solution 'A' is",
    [
      "aqueous copper sulphate",
      "alkaline copper sulphate",
      "alkaline solution of sodium potassium tartrate (Rochelle's salt)",
      "aqueous sodium citrate"
    ],
    1,
    "NEET 2024 · Tests For Aldehyde And Ketones",
    "Fehling's solution is a chemical reagent used to differentiate between water-soluble carbohydrates and ketone-functional groups, and as a test for monosaccharides. It is used specially in the Fehling's test for reducing sugars. The test involves two solutions, generally known as Fehling's A and Fehling's B, which are mixed together and added to perform the test.\nFehling's solution 'A' is an aqueous solution of copper(II) sulfate. Thus, the correct option is:\nOption A: aqueous copper sulphate\nThe function of Fehling's A is to provide copper(II) ions, $Cu^{2+}$, which act as the oxidizing agent in the reaction with the reducing sugar. When Fehling's Solution A and B are mixed and heated with a reducing sugar, the copper(II) ions are reduced to copper(I) oxide, which precipitates as a red solid, indicating a positive result.\nFehling's Solution B, on the other hand, contains alkaline sodium potassium tartrate, which helps to maintain the solution in an alkaline condition and keeps the copper(II) ions in solution.\nThus, in summary, Fehling's A consists of aqueous copper sulfate, which directly matches with Option A."
  ],
  [
    "Match List I with List II.\n\n[[TABLE]]\n[[TH]] || List I (Reaction) || || List II (Reagents/Condition)\nA. || [[IMG:/assets/pyq-diagrams/chem-legacy/c_d79392f4366f.webp]] || I. || [[IMG:/assets/pyq-diagrams/chem-legacy/c_fd2e6a333bd8.webp]]\nB. || [[IMG:/assets/pyq-diagrams/chem-legacy/c_336aa0ee98f1.webp]] || II. || CrO${}_{3}$\nC. || [[IMG:/assets/pyq-diagrams/chem-legacy/c_64426d8f3c7f.webp]] || III. || KMnO${}_{4}$/KOH, $\\Delta$\nD. || [[IMG:/assets/pyq-diagrams/chem-legacy/c_902ee29fcce6.webp]] || IV. || (i) O${}_{3}$ (ii) Zn-H${}_{2}$O\n[[/TABLE]]\n\nChoose the correct answer from the options given below:",
    [
      "A-IV, B-I, C-III, D-II",
      "A-III, B-I, C-II, D-IV",
      "A-IV, B-I, C-II, D-III",
      "A-I, B-IV, C-II, D-III"
    ],
    3,
    "NEET 2024 · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_26fffed769a9.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_ef7b9ccfdf79.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_1d297b901ed0.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_904e1362758c.webp]]"
  ],
  [
    "For the given reaction:\n\n'P' is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024_q139_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024_q139_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024_q139_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024_q139_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024_q139_5.webp]]"
    ],
    2,
    "NEET 2024 · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_1dfe49d7001c.webp]]"
  ],
  [
    "Consider the given reaction:\n$\\mathrm{CH}_{3}\\mathrm{COCH}_{3}\\ \\overset{\\text{ dil }\\mathrm{Ba}\\ (\\mathrm{OH}\\ )_{2}}{\\longrightarrow }\\ \\text{ ”X\" }$\nThe functional groups present in compound \"$\\mathrm{X}$\" are:",
    [
      "ketone and double bond",
      "double bond and aldehyde",
      "alcohol and aldehyde",
      "alcohol and ketone"
    ],
    4,
    "NEET 2023 Manipur · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_507aa57a4be2.webp]]\n\nFunctional groups present in product are alcohol and ketone."
  ],
  [
    "Identify 'X' in above reactions\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023-manipur_q092_1.webp]]",
    [
      "B${}_{2}$H${}_{6}$",
      "LiAlH${}_{4}$",
      "NaBH${}_{4}$",
      "H${}_{2}$/Pd"
    ],
    1,
    "NEET 2023 Manipur · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_90bc946db43c.webp]]"
  ],
  [
    "The following conversion is known as:\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023-manipur_q094_1.webp]]",
    [
      "Stephen reaction",
      "Gattermann-Koch reaction",
      "Etard reaction",
      "Rosenmund reaction"
    ],
    4,
    "NEET 2023 Manipur · Reactions Involving Aldehydes",
    "Rosenmund reaction\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_57ac06347467.webp]]"
  ],
  [
    "Reagents which can be used to convert alcohols to carboxylic acids, are\n(A) $\\mathrm{CrO}_{3}-\\mathrm{H}_{2}\\ \\mathrm{SO}_{4}$\n(B) $\\mathrm{K}_{2}\\mathrm{Cr}_{2}\\ \\mathrm{O}_{7}\\ +\\mathrm{H}_{2}\\ \\mathrm{SO}_{4}$\n(C) $\\mathrm{KMnO}_{4}+\\mathrm{KOH}\\ /\\mathrm{H}_{3}\\ \\mathrm{O}^{+}$\n(D) $\\mathrm{Cu},573\\ \\text{ }\\mathrm{K}$\n(E) $\\mathrm{CrO}_{3},(\\mathrm{CH}_{3}\\ \\mathrm{CO}\\ )_{2}\\ \\mathrm{O}$\nChoose the most appropriate answer from the options given below :",
    [
      "(B), (C) and (D) only",
      "(B), (D) and (E) only",
      "(A), (B) and (C) only",
      "(A), (B) and (E) only"
    ],
    3,
    "NEET 2023 Manipur · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_32047d52841a.webp]]"
  ],
  [
    "Identify the product in the following reaction\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q097_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q097_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q097_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q097_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q097_5.webp]]"
    ],
    2,
    "NEET 2023 Manipur · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_09531490bb55.webp]]"
  ],
  [
    "The major product formed in the following conversion is ___________.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023-manipur_q120_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023-manipur_q120_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023-manipur_q120_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023-manipur_q120_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023-manipur_q120_5.webp]]"
    ],
    1,
    "NEET 2023 Manipur · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_982f07f00303.webp]]"
  ],
  [
    "Identify product $(\\mathrm{A})$ in the following reaction :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q086_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q086_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q086_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q086_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q086_5.webp]]"
    ],
    4,
    "NEET 2023 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_07c7f9842ae8.webp]]"
  ],
  [
    "Complete the following reaction:\n\n[C] is _______.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q107_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q107_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q107_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q107_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q107_5.webp]]"
    ],
    3,
    "NEET 2023 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_42820f6da282.webp]]"
  ],
  [
    "Identify the major product obtained in the following reaction:\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q114_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q114_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q114_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q114_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q114_5.webp]]"
    ],
    2,
    "NEET 2023 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_0876acb3748f.webp]]"
  ],
  [
    "Identify the final product [D] obtained in the following sequence of reactions.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q119_1.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q119_2.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q119_3.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_9f0af840510f.webp]]",
      "C${}_{4}$H${}_{10}$",
      "$\\mathrm{HC}\\equiv \\mathrm{C}^{\\ominus }\\ \\mathrm{Na}^{+}$",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_1ae150f368a0.webp]]"
    ],
    4,
    "NEET 2023 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_90d28b9416e9.webp]]"
  ],
  [
    "Which of the following reactions is not an example for nucleophilic addition-elimination reaction?\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022-phase-2_q102_1.webp]]",
    [
      "CH[[SUB:3]]CHO + NH[[SUB:3]] $\\rightleftharpoons$ CH[[SUB:3]]CH = NH + H[[SUB:2]]O",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_cdc48b11904c.webp]]",
      "CH[[SUB:3]]CHO + NH[[SUB:2]]OH $\\rightleftharpoons$ CH[[SUB:3]]CH = N $-$ OH + H[[SUB:2]]O",
      "CH[[SUB:3]]CHO + C[[SUB:6]]H[[SUB:5]]NHNH[[SUB:2]] $\\rightleftharpoons$ CH[[SUB:3]]CH = N $-$ NHC[[SUB:6]]H[[SUB:5]] + H[[SUB:2]]O"
    ],
    2,
    "NEET 2022 Phase 2 · Chemical Reactions For Aldehydes And Ketones",
    "It is an example of nucleophilic addition reaction\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_3dae4d4dabc0.webp]]"
  ],
  [
    "The product formed from the following reaction sequence is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q117_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q117_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q117_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q117_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q117_5.webp]]"
    ],
    3,
    "NEET 2022 Phase 2 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_ce5ab33946a7.webp]]"
  ],
  [
    "Match List-I with List-II :\n\n[[TABLE]]\n[[TH]] || List-I (Reaction) || || List-II (Product formed)\n(a) || Gabriel synthesis || (i) || Benzaldehyde\n(b) || Kolbe synthesis || (ii) || Ethers\n(c) || Williamson synthesis || (iii) || Primary amines\n(d) || Etard reaction || (iv) || Salicylic acid\n[[/TABLE]]\n\nChoose the correct answer from the options given below :",
    [
      "(a) - (iii), (b) - (iv), (c) - (ii), (d) - (i)",
      "(a) - (iii), (b) - (i), (c) - (ii), (d) - (iv)",
      "(a) - (ii), (b) - (iii), (c) - (i), (d) - (iv)",
      "(a) - (iv), (b) - (iii), (c) - (i), (d) - (ii)"
    ],
    1,
    "NEET 2022 Phase 2 · Preparation Properties And Uses Of Carboxylic Acids",
    "$\\bullet$ Gabriel phthalimide synthesis is used for preparation of aliphatic primary amines.\n$\\bullet$ Kolbe synthesis with phenol gives salicylic acid\n$\\bullet$ Williamson synthesis gives ether on reaction of alkyl halide and alcoxide\n$\\bullet$ Etard reaction gives benzaldehyde from benzene"
  ],
  [
    "The incorrect method to synthesize benzaldehyde is",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022-phase-2_q124_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022-phase-2_q124_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022-phase-2_q124_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022-phase-2_q124_4.webp]]"
    ],
    1,
    "NEET 2022 Phase 2 · Method Of Preparation For Aldehydes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_96527398069e.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_e9846b3e077a.webp]]"
  ],
  [
    "Given below are two statements :\nStatement I : The boiling points of aldehydes and ketones are higher than hydrocarbons of comparable molecular masses because of weak molecular association in aldehydes and ketones due to dipole - dipole interactions.\nStatement II : The boiling points of aldehydes and ketones are lower than the alcohols of similar molecular masses due to the absence of H-bonding.\nIn the light of the above statements, choose the most appropriate answer from the given below",
    [
      "Both Statement I and Statement II are correct",
      "Both Statement I and Statement II are incorrect",
      "Statement I is correct but Statement II is incorrect",
      "Statement I is incorrect but Statement II is correct"
    ],
    1,
    "NEET 2022 Phase 1 · Chemical Reactions For Aldehydes And Ketones",
    "$\\bullet$ The boiling points of aldehydes and ketones are higher than hydrocarbons of comparable molecular masses due to weak molecular association in aldehydes and ketones arising out of the dipole - dipole interaction.\n$\\bullet$ Alcohols involved intermolecular hydrogen bonding, because of which the boiling point of aldehydes and ketones are lower than the alcohols of similar molecular masses."
  ],
  [
    "RMgX + CO[[SUB:2]] $\\overset{dry}{\\underset{ether}{\\longrightarrow }}$ Y $\\overset{H_{3}O^{+}}{\\longrightarrow }$ RCOOH\nWhat is Y in the above reaction?",
    [
      "RCOO[[SUP:$-$]]Mg[[SUP:+]]X",
      "R[[SUB:3]]CO[[SUP:$-$]]Mg[[SUP:+]]X",
      "RCOO[[SUP:$-$]]X[[SUP:+]]",
      "(RCOO)[[SUB:2]]Mg"
    ],
    1,
    "NEET 2022 Phase 1 · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_51fa93f5ff07.webp]]\n\nHere Y is RCOO[[SUP:$-$]]Mg[[SUP:+]]X"
  ],
  [
    "Match List-I with List-II.\n\n[[TABLE]]\n[[TH]] || List - I (Products formed) || || List - II (Reaction of carbonyl compound with)\n(a) || Cyanohydrin || (i) || NH${}_{2}$OH\n(b) || Acetal || (ii) || RNH${}_{2}$\n(c) || Schiff's base || (iii) || Alcohol\n(d) || Oxime || (iv) || HCN\n[[/TABLE]]\n\nChoose the correct answer from the options given below",
    [
      "(a) - (iii), (b) - (iv), (c) - (ii), (d) - (i)",
      "(a) - (ii), (b) - (iii), (c) - (iv), (d) - (i)",
      "(a) - (i), (b) - (iii), (c) - (ii), (d) - (iv)",
      "(a) - (iv), (b) - (iii), (c) - (ii), (d) - (i)"
    ],
    4,
    "NEET 2022 Phase 1 · Chemical Reactions For Aldehydes And Ketones",
    "[[TABLE]]\n[[TH]] || List - I (Products formed) || || List - II (Reaction of carbonyl compound with)\n(a) || Cyanohydrin || $\\rightarrow$ || HCN\n(b) || Acetal || $\\rightarrow$ || Alcohol\n(c) || Schiff's base || $\\rightarrow$ || RNH${}_{2}$\n(d) || Oxime || $\\rightarrow$ || NH${}_{2}$OH\n[[/TABLE]]\n\n(a) - (iv), (b) - (iii), (c) - (ii), (d) - (i)\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_df6826a5a789.webp]]"
  ],
  [
    "Which one of the following is not formed when acetone reacts with 2-pentanone in the presence of dilute NaOH followed by heating?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q121_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q121_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q121_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q121_4.webp]]"
    ],
    2,
    "NEET 2022 Phase 1 · Chemical Reactions For Aldehydes And Ketones",
    "Cross Aldol condensation reaction:\nBoth reactants contain $\\alpha$-Hydrogens, so multiple products are possible which are as follows:\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_d4dd7a0b0a81.webp]]"
  ],
  [
    "What is the IUPAC name of the organic compound formed in the following chemical reaction?\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q107_1.webp]]",
    [
      "2-methylbutan-2-ol",
      "2-methylpropan-2-ol",
      "pentan-2-ol",
      "pentan-3-ol"
    ],
    1,
    "NEET 2021 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_46f1e2345b67.webp]]\n\nIUPAC name of product is\n2-methylbutan-2-ol."
  ],
  [
    "Consider the above reaction and identify the missing reagent/chemical.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q109_1.webp]]",
    [
      "DIBAL-H",
      "B[[SUB:2]]H[[SUB:6]]",
      "Red Phosphorus",
      "CaO"
    ],
    4,
    "NEET 2021 · Chemical Reactions For Aldehydes And Ketones",
    "In this reaction, removal of carbon dioxide takes place. So, this is a decarboxylation reaction. A decarboxylation reaction takes place with soda lime (NaOH + CaO).\n\nSo, missing reagent is CaO."
  ],
  [
    "Match List-I with List-II\n\nChoose the correct answer from the options given below.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2026_q110_1.webp]]",
    [
      "(a)-(ii), (b)-(iii), (c)-(iv), (d)-(i)",
      "(a)-(iv), (b)-(i), (c)-(ii), (d)-(iii)",
      "(a)-(iii), (b)-(ii), (c)-(i), (d)-(iv)",
      "(a)-(i), (b)-(iv), (c)-(iii), (d)-(ii)"
    ],
    1,
    "NEET 2021 · Preparation Properties And Uses Of Carboxylic Acids",
    "$\\bullet$ Gattermann-Koch reaction :\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_f12018a9bd35.webp]]\n\n$\\bullet$ Haloform reaction :\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_54750a57eab8.webp]]\n\n$\\bullet$ Esterification :\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_c02db0c94ab4.webp]]\n\n$\\bullet$ Hell-Volhard-Zelinsky reaction :\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_bff43c05da93.webp]]"
  ],
  [
    "The intermediate compound 'X' in the following chemical reaction is :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q112_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q112_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q112_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q112_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q112_5.webp]]"
    ],
    1,
    "NEET 2021 · Preparation Methods For Both Aldehydes And Ketones",
    "This is Etard reaction in which reaction of toluene with chromyl chloride in CCl[[SUB:4]] followed by hydrolysis gives benzaldehyde. Toluene reacts with chromyl chloride to form a precipitate called the Etard complex.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_d5277a954b4d.webp]]"
  ],
  [
    "The product formed in the following chemical reaction is :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q113_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q113_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q113_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q113_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q113_5.webp]]"
    ],
    4,
    "NEET 2021 · Chemical Reactions For Aldehydes And Ketones",
    "NaBH[[SUB:4]] is a reducing agent. It reduces carbonyl group into alcohols but does not reduce esters.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_8b6519050a9a.webp]]"
  ],
  [
    "Identify compound (A) in the following reaction :\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_26f6050a3b3d.webp]]",
    [
      "Benzoic acid",
      "Benzoyl chloride",
      "Toluene",
      "Acetophenone"
    ],
    2,
    "NEET 2020 Phase 2 · Method Of Preparation For Aldehydes",
    "$\\mathrm{H}_{2}$ over Pd poisoned with $\\mathrm{BaSO}_{4}$ is the Rosenmund reduction: an acyl chloride is reduced to an aldehyde.\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COCl}\\ +\\mathrm{H}_{2}\\overset{\\mathrm{Pd}/\\mathrm{BaSO}_{4}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CHO}\\ +\\mathrm{HCl}$\nThe product is benzaldehyde, so A is benzoyl chloride; the poisoned catalyst stops the reduction at the aldehyde stage.\nBenzoic acid, toluene and acetophenone are not converted into benzaldehyde by this reagent."
  ],
  [
    "Which of the following acid will form an (a) Anhydride on heating and (b) Acid imide on strong heating with ammonia?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-2_q107_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-2_q107_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-2_q107_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-2_q107_4.webp]]"
    ],
    2,
    "NEET 2020 Phase 2 · Preparation Properties And Uses Of Carboxylic Acids",
    "A cyclic anhydride and a cyclic imide can form only when the two –COOH groups are close together (ortho), giving a five-membered ring.\nPhthalic acid (benzene-1,2-dicarboxylic acid) on heating: $\\mathrm{C}_{6}\\mathrm{H}_{4}\\ (\\mathrm{COOH}\\ )_{2}\\ \\overset{\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\ \\mathrm{H}_{4}\\ (\\mathrm{CO}\\ )_{2}\\mathrm{O}+\\mathrm{H}_{2}\\ \\mathrm{O}$ (phthalic anhydride).\nWith ammonia on strong heating: $\\mathrm{C}_{6}\\mathrm{H}_{4}\\ (\\mathrm{COOH}\\ )_{2}+\\mathrm{NH}_{3}\\ \\overset{\\mathrm{strong}\\text{ }\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\ \\mathrm{H}_{4}\\ (\\mathrm{CO}\\ )_{2}\\mathrm{NH}\\ +2\\mathrm{H}_{2}\\ \\mathrm{O}$ (phthalimide).\nIsophthalic (meta) and terephthalic (para) acids cannot close such a ring, and 3-hydroxybenzoic acid has only one –COOH group."
  ],
  [
    "Identify compound X in the following sequence of reactions :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-1_q109_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-1_q109_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-1_q109_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-1_q109_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-1_q109_5.webp]]"
    ],
    2,
    "NEET 2020 Phase 1 · Preparation Methods For Both Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_b3e01885e780.webp]]"
  ],
  [
    "Reaction between benzaldehyde and acetophenone in presence of dilute NaOH is known as :",
    [
      "Cannizzaro's reaction",
      "Cross Cannizzaro's reaction",
      "Cross Aldol condensation",
      "Aldol condensation"
    ],
    3,
    "NEET 2020 Phase 1 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_de31e1e6c5dc.webp]]\n\nIn the presence of dil. OH[[SUP:-]], benzaldehyde and acetophenone will react to undergo cross-aldol condensation."
  ],
  [
    "Reaction between acetone and methylmagnesium chloride followed by hydrolysis will give :",
    [
      "Sec. butyl alcohol",
      "Tert. butyl alcohol",
      "Isobutyl alcohol",
      "Isopropyl alcohol"
    ],
    2,
    "NEET 2020 Phase 1 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_7e4f8d8b852f.webp]]"
  ],
  [
    "The reaction that does not give benzoic acid as the major product is",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2019-odisha_q080_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2019-odisha_q080_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2019-odisha_q080_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2019-odisha_q080_4.webp]]"
    ],
    4,
    "NEET 2019 (Odisha) · Preparation Properties And Uses Of Carboxylic Acids",
    "Acidified $\\mathrm{KMnO}_{4}$ and $\\mathrm{K}_{2}\\mathrm{Cr}_{2}\\ \\mathrm{O}_{7}$ are strong oxidising agents: they oxidise benzyl alcohol ($\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}$) completely to benzoic acid.\nNaOCl converts the methyl ketone acetophenone ($\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COCH}_{3}$) into sodium benzoate (haloform reaction); $\\mathrm{H}_{3}\\mathrm{O}^{+}$ then gives benzoic acid.\nPCC is a mild oxidising agent and stops at the aldehyde stage: $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}\\ \\rightarrow \\ \\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{CHO}$ (benzaldehyde).\nSo the reaction with PCC does not give benzoic acid."
  ],
  [
    "Carboxylic acids have higher boiling points\nthan aldehydes, ketones and even alcohols of\ncomparable molecular mass. It is due to their",
    [
      "formation of intramolecular H-bonding",
      "formation of carboxylate ion",
      "more extensive association of carboxylic\nacid via van der Waals’ forces of attraction",
      "formation of intermolecular H-bonding."
    ],
    4,
    "NEET 2018 · Preparation Properties And Uses Of Carboxylic Acids",
    "Due to the formation of intermolecular\nH-bonding, association occurs in carboxylic acids. So, they have higher boiling points than aldehydes,\nketones and even alcohols of comparable molecular\nmass.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_fcb319bb4c26.webp]]"
  ],
  [
    "Of the following, which is the product formed when cyclohexanone undergoes aldol condensation followed by heating?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2017_q098_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2017_q098_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2017_q098_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2017_q098_4.webp]]"
    ],
    1,
    "NEET 2017 · Preparation Methods For Both Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_279cd9511e55.webp]]"
  ],
  [
    "Consider the reactions,\n\nIdentify A, X, Y and Z.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2017_q099_1.webp]]",
    [
      "A-Methoxymethane, X-Ethanol,\n\nY-Ethanoic acid, Z-Semicarbazide.",
      "A-Ethanal, X-Ethanol,\n\nY-But-2-enal, Z-Semicarbazone.",
      "A-Ethanol, X-Acetaldehyde,\n\nY-Butanone, Z-Hydrazone.",
      "A-Methoxymethane, X-Ethanoic acid,\n\nY-Acetate ion, Z-Hydrazine."
    ],
    2,
    "NEET 2017 · Chemical Reactions For Aldehydes And Ketones",
    "Since, A gives silver mirror test, it must be\nan aldehyde and aldehydes are formed by oxidation\nof 1[[SUP:o]] alcohols. Thus, ‘X’ is a 1[[SUP:o]] alcohol, i.e.,\nCH[[SUB:3]]CH[[SUB:2]]OH.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_ea307f1e33a9.webp]]"
  ],
  [
    "The correct order of strengths of the carboxylic acids\n\nis\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q096_1.webp]]",
    [
      "I > II > III",
      "II > III > I",
      "III > II > I",
      "II > I > III"
    ],
    2,
    "NEET 2016 Phase 2 · Preparation Properties And Uses Of Carboxylic Acids",
    "We know, Acidic strength $\\propto$ – I effect\n\nAs oxygen is more electron withdrawing (II) and\n(III) show greater – I effect than (I). Thus, (I) is least\nacidic. Out of (II) and (III), (II) is more acidic than\n(III) as distance of O increases from —COOH group\nand acidic strength decreases."
  ],
  [
    "The correct structure of the product 'A' formed in the reaction\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q097_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q097_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q097_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q097_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q097_5.webp]]"
    ],
    2,
    "NEET 2016 Phase 2 · Tests For Aldehyde And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_6bcd15f94f86.webp]]\n\nWhen H[[SUB:2]], Pd/C catalyst is used then C=C is reduced\nat faster rate than C=O bond."
  ],
  [
    "Which of the following reagents would distinguish cis-cyclopenta-1-2-diol from the trans-isomer?",
    [
      "MnO[[SUB:2]]",
      "Aluminimum isopropoxide",
      "Acetone",
      "Ozone"
    ],
    3,
    "NEET 2016 Phase 1 · Tests For Aldehyde And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_4d67c46f27f2.webp]]\n\nTrans isomer does not react with acetone as removal\nof H[[SUB:2]]O molecule is difficult."
  ],
  [
    "The correct statement regarding a carbonyl compound with a hydrogen atom on its alpha-carbon, is",
    [
      "a carbonyl compound with a hydrogen atom on its alpha-carbon rapidly equilibrates with its corresponding enol and this process is known as carbonylation",
      "a carbonyl compound with a hydrogen atom on its alpha-carbon rapidly equilibrates with its corresponding enol and this process is known as keto-enol tautomerism",
      "a carbonyl compound with a hydrogen atom on its alpha-carbon never equilibrates with its corresponding enol",
      "a carbonyl compound with a hydrogen atom on its alpha-carbon rapidly equilibrates with its corresponding enol and this process is known as aldehyde-ketone equilibration."
    ],
    2,
    "NEET 2016 Phase 1 · Chemical Reactions For Aldehydes And Ketones",
    "Keto-enol tautomerism is as follows :\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_4d33304c0090.webp]]"
  ],
  [
    "The oxidation of benzene by V[[SUB:2]]O[[SUB:5]] in the presence of air produces",
    [
      "maleic anhydride",
      "benzoic acid",
      "benzaldehyde",
      "benzoic anhydride."
    ],
    1,
    "AIPMT 2015 · Method Of Preparation For Aldehydes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_fb779f2692c9.webp]]"
  ],
  [
    "Reaction of a carbonyl compound with one of the following reagents involves nucleophilic addition followed by elimination of water. The reagent is",
    [
      "hydrazine in presence of feebly acidic solution",
      "hydrocyanic acid",
      "sodium hydrogen sulphate",
      "a Grignard reagent."
    ],
    1,
    "AIPMT 2015 · Chemical Reactions For Aldehydes And Ketones",
    "Carbonyl compounds react with ammonia\nderivatives in weakly acidic medium as follows :\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_a7a9105a1d52.webp]]"
  ],
  [
    "Which one of the following esters gets hydrolysed most easily under alkaline conditions?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015_q094_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015_q094_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015_q094_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015_q094_4.webp]]"
    ],
    4,
    "AIPMT 2015 · Preparation Properties And Uses Of Carboxylic Acids",
    "Among the substituent attached to the\nbenzene ring, –NO[[SUB:2]] group is the most electron\nwithdrawing, thus withdraws electron density\nfrom carbonyl carbon thus facilitate the attack\nof OH[[SUP:–]] ion."
  ],
  [
    "Treatment of cyclopentanone\n\nwith methyl lithium gives which of the following species ?\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015-cancelled-paper_q087_1.webp]]",
    [
      "Cyclopentanonyl radical",
      "Cyclopentanonyl biradical",
      "Cyclopentanonyl anion",
      "Cyclopentanonyl cation"
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_22f71397c5e2.webp]]"
  ],
  [
    "An organic compound 'X' having molecular formula C[[SUB:5]]H[[SUB:10]]O yields phenylhydrazone and gives negative response to the iodoform test and Tollens' test. It produces n-pentane on reduction. 'X' could be",
    [
      "3-pentanone",
      "n-amyl alcohol",
      "pentanal",
      "2-pentanone"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Tests For Aldehyde And Ketones",
    "As the compound X yields phenyl hydrazone\nand gives negative response to the iodoform test\nand Tollen’s test so it must contain a C = O group\nbut neither a methyl ketone nor an aldehyde.\nThus, the structure of X will be\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_63b0fc8db731.webp]]"
  ],
  [
    "Which one is most reactive towards nucleophilic addition reaction?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2014_q107_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2014_q107_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2014_q107_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2014_q107_4.webp]]"
    ],
    4,
    "AIPMT 2014 · Reactions Involving Aldehydes",
    "Electron withdrawing (–I, –M) groups are more\nreactive towards nucleophilic addition reactions.\nThus, correct order is :\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_019a551e0797.webp]]"
  ],
  [
    "Reaction by which benzaldehyde cannot be prepared",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013_q096_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013_q096_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013_q096_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013_q096_4.webp]]"
    ],
    2,
    "NEET 2013 · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_16f078f96cbe.webp]]"
  ],
  [
    "The order of stability of the following tautomeric compounds is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013_q097_1.webp]]",
    [
      "II > I > III",
      "II > III > I",
      "I > II > III",
      "III > II > I"
    ],
    4,
    "NEET 2013 · Chemical Reactions For Aldehydes And Ketones",
    "Enolic form predominates in compounds\ncontaining two carbonyl groups separated by a\n–CH[[SUB:2]]\ngroup. This is due to following two\nfactors.\n\n(i) Presence of conjugation which increases\nstability.\n\n(ii) Formation of intramolecular hydrogen\nbond between enolic hydroxyl group and\nsecond carbonyl group which leads to\nstabilisation of the molecule.\n\nHence the correct answer is III > II > I"
  ],
  [
    "Consider the reaction :\n\nRCHO + NH[[SUB:2]]NH[[SUB:2]] $\\rightarrow$ RCH $=$ N $-$ NH[[SUB:2]]\n\nWhat sort of reaction is it?",
    [
      "Electrophilic addition-elimination reaction",
      "Free radical addition-elimination reaction",
      "Electrophilic substitution-elimination reaction",
      "Nucleophilic addition-elimination reaction"
    ],
    4,
    "AIPMT 2012 Mains · Chemical Reactions For Aldehydes And Ketones",
    "RCHO + NH[[SUB:2]]NH[[SUB:2]] $\\rightarrow$ RCH $=$ N $-$ NH[[SUB:2]]\n\nSuch reactions take place in slightly acidic\nmedium and involve nucleophilic addition of the\nammonia derivative."
  ],
  [
    "Consider the following reaction\n\nThe product A is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-mains_q065_1.webp]]",
    [
      "C[[SUB:6]]H[[SUB:5]]CHO",
      "C[[SUB:6]]H[[SUB:5]]OH",
      "C[[SUB:6]]H[[SUB:5]]COCH[[SUB:3]]",
      "C[[SUB:6]]H[[SUB:5]]Cl"
    ],
    1,
    "AIPMT 2012 Mains · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_75ef36d9f8d6.webp]]\n\nIt is Rosenmund’s reaction."
  ],
  [
    "CH[[SUB:3]]CHO and C[[SUB:6]]H[[SUB:5]]CH[[SUB:2]]CHO can be distinguished chemically by",
    [
      "Benedict's test",
      "Iodoform test",
      "Tollen's reagent test",
      "Fehling's solution test"
    ],
    2,
    "AIPMT 2012 Prelims · Tests For Aldehyde And Ketones",
    "CH[[SUB:3]]CHO gives Iodoform test but\nC[[SUB:6]]H[[SUB:5]]CH[[SUB:2]]CHO does not give Iodoform test due\nto absence of methyl group."
  ],
  [
    "The correct order of decreasing acid strength of trichloroacetic acid (A), trifluoroacetic acid (B), acetic acid (C) and formic acid (D) is",
    [
      "B > A > D > C",
      "B > D > C > A",
      "A > B > C > D",
      "A > C > B > D"
    ],
    1,
    "AIPMT 2012 Prelims · Preparation Properties And Uses Of Carboxylic Acids",
    "As –I effect increases, COOH group\nbecomes more electron deficient and tendency to\nloose H[[SUP:+]]\nions increases i.e., acid strength increases.\nAs +I effect increases, acid strength decreases.\nThus, correct order of acid strength is\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_b8646840f9db.webp]]"
  ],
  [
    "Predict the products in the given reaction.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q113_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q113_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q113_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q113_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q113_5.webp]]"
    ],
    3,
    "AIPMT 2012 Prelims · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_72dc478cabc8.webp]]"
  ],
  [
    "Acetone is treated with excess of ethanol in the presence of hydrochloric acid. The product obtained is",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q114_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q114_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q114_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q114_4.webp]]"
    ],
    4,
    "AIPMT 2012 Prelims · Tests For Aldehyde And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_110c6b5ae577.webp]]"
  ],
  [
    "Match the compounds given in List-I with List-II and select the suitable option using the code given below.\n\n[[TABLE]]\n[[TH]]List-I || List-II\n(A) || Benzaldehyde || (i) || Phenolphthalein\n(B) || Phthalic anhydride || (ii) || Benzoin condensation\n(C) || Phenyl benzoate || (iii) || Oil of wintergreen\n(D) || Methyl salicylate || (iv) || Fries rearrangement\n[[/TABLE]]",
    [
      "(A)-(iv), (B)-(i), (C)-(iii), (D)-(ii)",
      "(A)-(iv), (B)-(ii), (C)-(iii), (D)-(i)",
      "(A)-(ii), (B)-(iii), (C)-(iv), (D)-(i)",
      "(A)-(ii), (B)-(i), (C)-(iv), (D)-(iii)"
    ],
    4,
    "AIPMT 2011 Mains · Reactions Involving Aldehydes",
    "(A) Benzaldehyde (ii) Benzoin\ncondensation\n\n(B) Phthalic anhydride (i) Phenolphthalein\n\n(C) Phenyl benzoate (iv) Fries\nrearrangement\n\n(D) methyl salicylate (iii) Oil of\nwintergreen"
  ],
  [
    "The order of reactivity of phenyl magnesium bromide (PhMgBr) with the following compounds:\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-mains_q064_1.webp]]",
    [
      "III > II > I",
      "II > I > III",
      "I > III > II",
      "I > II > III"
    ],
    4,
    "AIPMT 2011 Mains · Chemical Reactions For Aldehydes And Ketones",
    "The reactivity of the carbonyl group\ntowards the nucleophilic addition reactions\ndepend upon the magnitude of the positive\ncharge on the carbonyl carbon atom (electronic\nfactor) and also on the crowding around the carboxyl carbon atom in the transition state\n(steric factor). Both these factors predict the\nfollowing order\n\nI > II > III"
  ],
  [
    "An organic compound A on treatment with NH[[SUB:3]] gives B, which on heating gives C. C when treated with Br[[SUB:2]] in the presence of KOH produces ethyl amine. Compound A is",
    [
      "CH[[SUB:3]]COOH",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]COOH",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_c2c7502388fd.webp]]",
      "CH[[SUB:3]]CH[[SUB:2]]COOH"
    ],
    4,
    "AIPMT 2011 Mains · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_43f87b966b09.webp]]"
  ],
  [
    "Which one is a nucleophilic substitution reaction among the following ?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q100_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q100_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q100_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q100_4.webp]]"
    ],
    3,
    "AIPMT 2011 Prelims · Chemical Reactions For Aldehydes And Ketones",
    "Because of high electronegativities of the\nhalogen atom, the carbon halogen (C – X) bond is a highly\npolarised covalent bond. Thus, the carbon atom\nof the C – X bond becomes a good site for attack\nby nucleophiles (electron rich species).\nNucleophilic substitution reactions are the most\ncommon reactions of alkyl halides."
  ],
  [
    "Clemmensen reduction of a ketone is carried out in the presence of which of the following?",
    [
      "Glycol with KOH",
      "Zn-Hg with HCl",
      "LiAlH[[SUB:4]]",
      "H[[SUB:2]] and Pt as catalyst"
    ],
    2,
    "AIPMT 2011 Prelims · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_e0316ac258cf.webp]]"
  ],
  [
    "Which one of the following compounds will be most readily dehydrated?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-mains_q073_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-mains_q073_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-mains_q073_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-mains_q073_4.webp]]"
    ],
    3,
    "AIPMT 2010 Mains · Chemical Reactions For Aldehydes And Ketones",
    "The intermediate is carbocation which is\ndestabilised by C = O group (present on -\ncarbon to the –OH group) in the first three cases.\nIn (c), –hydrogen is more acidic which can be\nremoved as water. Moreover, the positive charge\non the intermediate carbocation is relatively away\nfrom the C = O group."
  ],
  [
    "In a set of reactions, ethylbenzene yielded a product D.\n\nD would be\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-prelims_q110_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-prelims_q110_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-prelims_q110_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-prelims_q110_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-prelims_q110_5.webp]]"
    ],
    4,
    "AIPMT 2010 Prelims · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_74a8d1c65e24.webp]]"
  ],
  [
    "Which of the following reactions will not result in the formation of carbon-carbon bonds?",
    [
      "Reimer-Tiemann reaction",
      "Cannizzaro reaction",
      "Wurtz reaction",
      "Friedel-Crafts acylation"
    ],
    2,
    "AIPMT 2010 Prelims · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_0213ee261c8e.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_038d03eb2b78.webp]]\n\nHere you can see no new C–C bond is formed in\nCannizzaro reaction."
  ],
  [
    "Among the given compounds, the most susceptible to nucleophilic attack at the carbonyl group is",
    [
      "CH[[SUB:3]]COOCH[[SUB:3]]",
      "CH[[SUB:3]]CONH[[SUB:2]]",
      "CH[[SUB:3]]COOCOCH[[SUB:3]]",
      "CH[[SUB:3]]COCl"
    ],
    4,
    "AIPMT 2010 Prelims · Chemical Reactions For Aldehydes And Ketones",
    "CH[[SUB:3]]COCl is most susceptible to\nnucleophilic attack. The susceptibility of a substrate\ntowards nucleophilic attack depends on how good\na leaving group is attached to it. Cl[[SUP:–]]\nis a weak base\nand therefore a good leaving group."
  ],
  [
    "Trichloroacetaldehyde, CCl[[SUB:3]]CHO reacts with chlorobenzene in presence of sulphuric acid and produces",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_f86721368f97.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_0e3728fb69b2.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_e1fb2c97c95c.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_b239c73282c6.webp]]"
    ],
    3,
    "AIPMT 2009 · Reactions Involving Aldehydes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_e107ded96398.webp]]"
  ],
  [
    "Propionic acid with Br[[SUB:2]]/P yields a dibromo product. Its structure would be",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_7d012426658e.webp]]",
      "CH[[SUB:2]](Br) $-$ CH[[SUB:2]] $-$ COBr",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_d4113f59c945.webp]]",
      "CH[[SUB:2]](Br) $-$ CH(Br) $-$ COOH"
    ],
    3,
    "AIPMT 2009 · Preparation Properties And Uses Of Carboxylic Acids",
    "This is Hell–Volhard–Zelinsky reaction.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_47b2155d4d45.webp]]\n\nIn\nthis reaction, acids containing $\\alpha$-H react with\nBr[[SUB:2]]\n/red P giving product in which the $\\alpha$-hydrogens\nare substituted by Br."
  ],
  [
    "A strong base can abstract an $\\alpha$-hydrogen from",
    [
      "ketone",
      "alkane",
      "alkene",
      "amine"
    ],
    1,
    "AIPMT 2008 · Chemical Reactions For Aldehydes And Ketones",
    "As the carbonyl carbon is electron deficient so\nmost susceptible to attack by ncleophilic reagent or\nbase.\n\nThus $\\alpha$-hydrogen is the easily obstructed from\nketones by a base."
  ],
  [
    "The relative reactivities of acyl compounds towards nucleophilic substitution are in the order of",
    [
      "Acid anhydride > Amide > Ester > Acyl chloride",
      "Acyl chloride > Ester > Acid anhydride > Amide",
      "Acyl chloride > Acid anhydride > Ester > Amide",
      "Ester > Acyl chloride > Amide > Acid anhydride."
    ],
    3,
    "AIPMT 2008 · Tests For Aldehyde And Ketones",
    "The more the basic character of the leaving\ngroup, the lesser is the reactivity the basic\ncharacter follows the order\n\nNH[[SUB:2]][[SUP:–]] > OR[[SUP:–]] > RCOO[[SUP:–]] > Cl[[SUP:–]]\n\nHence, the relative reactivities of acyl\ncompounds towards nucleophilic substitution\nfollow the order\n\nAcyl halides > Acid anhydride\n> Ester > Amide."
  ],
  [
    "Acetophenone when reacted with a base, C[[SUB:2]]H[[SUB:5]]ONa, yields a stable compound which has the structure",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_cf9859da4edc.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_c1ccad31341b.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_aa88e7dd53ee.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_85b2eb26daf1.webp]]"
    ],
    3,
    "AIPMT 2008 · Chemical Reactions For Aldehydes And Ketones",
    "This reaction is known as aldol condensation.\n\nC[[SUB:2]]H[[SUB:5]]ONa $\\Rightarrow$ C[[SUB:2]]H[[SUB:5]]O[[SUP:-]] + Na[[SUP:+]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_d5442786d106.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_071352be9695.webp]]"
  ],
  [
    "Reduction of aldehydes and ketones into hydrocarbons using zinc amalgam and conc. HCl is called",
    [
      "Cope reduction",
      "Dow reduction",
      "Wolf-Kishner reduction",
      "Clemmensen reduction"
    ],
    4,
    "AIPMT 2007 · Chemical Reactions For Aldehydes And Ketones",
    "Clemmensen reduction : Aldehydes and\nketones are reduced to the corresponding alkanes\nby means of amalgamated Zinc and HCl.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_2e83f79ab57f.webp]]"
  ],
  [
    "The product formed in Aldol condensation is",
    [
      "a beta-hydroxy aldehyde or a beta-hydroxy ketone",
      "an alpha-hydroxy aldehyde or ketone",
      "an alpha, beta unsaturated ester",
      "a beta-hydroxy acid."
    ],
    1,
    "AIPMT 2007 · Chemical Reactions For Aldehydes And Ketones",
    "The aldehydes or ketones containing $\\alpha$-H\natom in presence of dilute alkali undergo self\ncondensation reaction to form $\\beta$-hydroxyaldehyde\nor $\\beta$-hydroxyketone. This reaction is known as Aldol\ncondensation."
  ],
  [
    "Which one of the following on treatment with 50% aqueous sodium hydroxide yields the corresponding alcohol and acid?\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2007_q106_1.webp]]",
    [
      "C[[SUB:6]]H[[SUB:5]]CHO",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]CHO",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_70c8fab44fff.webp]]",
      "C[[SUB:6]]H[[SUB:5]]CH[[SUB:2]]CHO"
    ],
    1,
    "AIPMT 2007 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_21d3489624ab.webp]]"
  ],
  [
    "Consider the following compounds\n\nThe correct decreasing order of their reactivity towards hydrolysis is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2007_q107_1.webp]]",
    [
      "(i) > (ii) > (iii) > (iv)",
      "(iv) > (ii) > (i) > (iii)",
      "(ii) > (iv) > (i) > (iii)",
      "(ii) > (iv) > (iii) > (i)"
    ],
    3,
    "AIPMT 2007 · Chemical Reactions For Aldehydes And Ketones",
    "The ease of hydrolysis depends upon the\nmagnitude of the +ve charge on the carbonyl group.\nElectron-withdrawing groups increase the\nmagnitude of positive charge and electron donating\ngroups decrease the magnitude of positive charge.\nHence, the decreasing order of reactivity towards\nhydrolysis is\n\n(ii) > (iv) > (i) > (iii)"
  ],
  [
    "Which of the following represents the correct order of the acidity in the given compounds ?",
    [
      "FCH[[SUB:2]]COOH > CH[[SUB:3]]COOH > BrCH[[SUB:2]]COOH > ClCH[[SUB:2]]COOH",
      "BrCH[[SUB:2]]COOH > ClCH[[SUB:2]]COOH > FCH[[SUB:2]]COOH > CH[[SUB:3]]COOH",
      "FCH[[SUB:2]]COOH > ClCH[[SUB:2]]COOH > BrCH[[SUB:2]]COOH > CH[[SUB:3]]COOH",
      "CH[[SUB:3]]COOH > BrCH[[SUB:2]]COOH > ClCH[[SUB:2]]COOH > FCH[[SUB:2]]COOH"
    ],
    3,
    "AIPMT 2007 · Preparation Properties And Uses Of Carboxylic Acids",
    "Acidity decreases as the –I effect of the group\ndecreases, F is the most electronegative atom and\nhence it has highest –I effect among the halogens.\n\nFCH[[SUB:2]]COOH > ClCH[[SUB:2]]COOH > BrCH[[SUB:2]]COOH > CH[[SUB:3]]COOH"
  ],
  [
    "A carbonyl compound reacts with hydrogen cyanide to form cyanohydrin which on hydrolysis forms a racemic mixture of $\\alpha$-hydroxy acid. The carbonyl compound is",
    [
      "formaldehyde",
      "acetaldehyde",
      "acetone",
      "diethyl ketone"
    ],
    2,
    "AIPMT 2006 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_af4663374a08.webp]]"
  ],
  [
    "Nucleophilic addition reaction will be most favoured in\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2006_q106_1.webp]]",
    [
      "CH[[SUB:3]]CHO",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_1b6ba0db3e0b.webp]]",
      "(CH[[SUB:3]])[[SUB:2]]C $=$ O",
      "CH[[SUB:3]]CH[[SUB:2]]CHO"
    ],
    1,
    "AIPMT 2006 · Chemical Reactions For Aldehydes And Ketones",
    "Aldehydes are more reactive than ketones\ndue to +I effect of –CH[[SUB:3]]\ngroup. There are two –CH[[SUB:3]]\ngroup in acetone which reduces +ve charge\ndensity on carbon atom of carbonyl group. More\nhindered carbonyl group too becomes less\nreactive. So in the given case CH[[SUB:3]]CHO is the\nright choice."
  ],
  [
    "In a set of reactions propionic acid yielded a compound D.\n\nThe structure of D would be\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2006_q107_1.webp]]",
    [
      "CH[[SUB:3]]CH[[SUB:2]]NH[[SUB:2]]",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]NH[[SUB:2]]",
      "CH[[SUB:3]]CH[[SUB:2]]CONH[[SUB:2]]",
      "CH[[SUB:3]]CH[[SUB:2]]NHCH[[SUB:3]]"
    ],
    1,
    "AIPMT 2006 · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_a8e97552b099.webp]]"
  ],
  [
    "Self condensation of two moles of ethyl acetate in presence of sodium ethoxide yields",
    [
      "ethyl propionate",
      "ethyl butyrate",
      "acetoacetic ester",
      "methyl acetoacetate"
    ],
    3,
    "AIPMT 2006 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_63296ad5f9ba.webp]]"
  ],
  [
    "The major organic product formed from the following reaction :\n\nis\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2005_q105_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2005_q105_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2005_q105_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2005_q105_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2005_q105_5.webp]]"
    ],
    2,
    "AIPMT 2005 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_4a0f89e79583.webp]]"
  ],
  [
    "In a set of reactions acetic acid yielded a product D.\n\nThe structure of D would be\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2005_q106_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2005_q106_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2005_q106_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2005_q106_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2005_q106_5.webp]]"
    ],
    4,
    "AIPMT 2005 · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_a37d2c969778.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_eb39c15160ea.webp]]"
  ],
  [
    "The $-$ OH group of an alcohol or the $-$ COOH group of a carboxylic acid can be replaced by $-$ Cl using",
    [
      "phosphorus pentachloride",
      "hypochlorous acid",
      "chlorine",
      "hydrochloric acid"
    ],
    1,
    "AIPMT 2004 · Preparation Properties And Uses Of Carboxylic Acids",
    "ROH + PCl[[SUB:5]] $\\rightarrow$ RCl + POCl[[SUB:3]]\n+ HCl\n\nRCOOH + PCl[[SUB:5]] $\\rightarrow$ RCOCl + POCl[[SUB:3]]\n+ HCl"
  ],
  [
    "Which one of the following can be oxidised to the corresponding carbonyl compound?",
    [
      "2-Hydroxypropane",
      "ortho-Nitrophenol",
      "Phenol",
      "2-Methyl-2-hydroxypropane"
    ],
    1,
    "AIPMT 2004 · Preparation Methods For Both Aldehydes And Ketones",
    "Carbonyl compounds (aldehydes and\nketones) are obtained by the oxidation of 1° and\n2° alcohols respectively. Among the given\noptions, only (a) is 2° alcohol hence it can be\noxidized to ketone.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_f655fd520e04.webp]]"
  ],
  [
    "In this reaction :\n\nCH[[SUB:3]]CHO + HCN $\\rightarrow$ CH[[SUB:3]]CH(OH)CN\n\n           $\\overset{HOH}{\\longrightarrow }$ CH[[SUB:3]]CH(OH)COOH\n\nan asymmetric centre is generated. The acid obtained would be",
    [
      "$D$-isomer",
      "$L$-isomer",
      "50% $D$ + 50% $L$-isomer",
      "20% $D$ + 80% $L$-isomer"
    ],
    3,
    "AIPMT 2003 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_d1beacc62007.webp]]"
  ],
  [
    "When $m$-chlorobenzaldehyde is treated with 50% KOH solution, the product(s) obtained is (are)",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q112_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q112_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q112_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q112_4.webp]]"
    ],
    2,
    "AIPMT 2003 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_03a38fa4f6d5.webp]]\n\nIt is a Cannizzaro reaction."
  ],
  [
    "$A$ and $B$ in the following reactions are :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q113_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q113_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q113_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q113_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q113_5.webp]]"
    ],
    4,
    "AIPMT 2003 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_b8c71842d5ce.webp]]"
  ],
  [
    "In a set of the given reactions, acetic acid yielded a product C.\n\nProduct $C$ would be\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q114_1.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q114_2.webp]]",
    [
      "CH[[SUB:3]]CH(OH)C[[SUB:2]]H[[SUB:5]]",
      "CH[[SUB:3]]COC[[SUB:6]]H[[SUB:6]]",
      "CH[[SUB:3]]CH(OH)C[[SUB:6]]H[[SUB:5]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_6903cec60f87.webp]]"
    ],
    4,
    "AIPMT 2003 · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_b87041de7dc7.webp]]"
  ],
  [
    "In the above reaction product P is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2002_q110_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2002_q110_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2002_q110_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2002_q110_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2002_q110_5.webp]]"
    ],
    2,
    "AIPMT 2002 · Preparation Properties And Uses Of Carboxylic Acids",
    "Grignard reagent forms addition product with bubbled carbon dioxide which on hydrolysis with HCl yields benzoic acid.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_84506e7b8f87.webp]]"
  ],
  [
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_e7cf6d7cebd6.webp]]\n\nare",
    [
      "resonating structures",
      "tautomers",
      "geometrical isomers",
      "optical isomers."
    ],
    1,
    "AIPMT 2002 · Tests For Aldehyde And Ketones",
    "They are resonating forms because the\nposition of the atomic nuclei remain the same and\nonly electron redistribution has occurred."
  ],
  [
    "In the following reaction product $P$ is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2002_q117_1.webp]]",
    [
      "RCH[[SUB:2]]OH",
      "RCOOH",
      "RCHO",
      "RCH[[SUB:3]]"
    ],
    3,
    "AIPMT 2002 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_a7fdbab07c74.webp]]"
  ],
  [
    "Which of the following is incorrect?",
    [
      "FeCl[[SUB:3]] is used in detection of phenol.",
      "Fehling solution is used in detection of glucose",
      "Tollen's reagent is used in detection of unsaturation.",
      "NaHSO[[SUB:3]] is used in detection of carbonyl compound."
    ],
    3,
    "AIPMT 2001 · Tests For Aldehyde And Ketones",
    "Tollen's reagent is used to detect aldehydic\ngroup. Tollen's reagent is an ammonical solution\nof silver nitrate. When aldehyde is added to\nTollen's reagent, silver oxide is reduced to metallic\nsilver which deposits as mirror.\n\nRCHO + Ag[[SUB:2]]O $\\rightarrow$ RCOOH + 2Ag"
  ],
  [
    "Which of the following give positive Fehling solution test?",
    [
      "Sucrose",
      "Glucose",
      "Fats",
      "Protein"
    ],
    2,
    "AIPMT 2001 · Tests For Aldehyde And Ketones",
    "Glucose reduces Fehling solution because\nglucose has free –CHO group which is readily\noxidised."
  ],
  [
    "Which alkene on ozonolysis gives CH[[SUB:3]]CH[[SUB:2]]CHO and CH[[SUB:3]]COCH[[SUB:3]]?",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_ceb34213729c.webp]]",
      "CH[[SUB:3]]CH[[SUB:2]]CH $=$ CHCH[[SUB:2]]CH[[SUB:3]]",
      "CH[[SUB:3]]CH[[SUB:2]]CH $=$ CHCH[[SUB:3]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_86e4768229e1.webp]]"
    ],
    1,
    "AIPMT 2001 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_56c12ac52755.webp]]"
  ],
  [
    "First product of the reaction between RCHO and NH[[SUB:2]]NH[[SUB:2]] is",
    [
      "RCH $=$ NNH[[SUB:2]]",
      "RCH $=$ NH",
      "RCH[[SUB:2]]NH[[SUB:2]]",
      "RCON[[SUB:3]]"
    ],
    1,
    "AIPMT 2000 · Reactions Involving Aldehydes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_3a421582c50f.webp]]"
  ],
  [
    "Benzoic acid may be converted into ethyl benzoate\nby reaction with :",
    [
      "ethyl alcohol",
      "ethyl alcohol and dry HCl",
      "ethyl chloride",
      "sodium ethoxide."
    ],
    2,
    "AIPMT 2000 · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_7ce4dfe50ae7.webp]]\n\nHere H[[SUB:2]]O is continuously removed from reaction so\nthat reaction always proceeds to product formation\ni.e., Ethyl benzoate."
  ],
  [
    "Reduction by LiAlH[[SUB:4]] of hydrolysed product of an ester gives",
    [
      "two alcohols",
      "two aldehydes",
      "one acid and one alcohol",
      "two acids."
    ],
    1,
    "AIPMT 2000 · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_9a9fbeeca00b.webp]]"
  ],
  [
    "Polarisation in acrolein can be described as",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2000_q117_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2000_q117_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2000_q117_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2000_q117_4.webp]]"
    ],
    4,
    "AIPMT 2000 · Reactions Involving Aldehydes",
    "O-atom is more electronegative than C-atom, therefore O-atom bears partial –ve charge and C-atom to which it is attached bear partial +ve charge.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_2d7520962c8a.webp]]"
  ],
  [
    "Aldol condensation will not take place in",
    [
      "$\\mathrm{HCHO}$",
      "$\\mathrm{CH}_{3}\\mathrm{CHO}$",
      "$\\mathrm{CH}_{3}\\mathrm{COCH}_{3}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHO}$"
    ],
    1,
    "AIPMT 1999 · Chemical Reactions For Aldehydes And Ketones",
    "Aldol condensation needs at least one $\\alpha$-hydrogen, which is removed by the base to form the enolate (carbanion).\nHCHO has no $\\alpha$-carbon and hence no $\\alpha$-hydrogen, so it does not undergo aldol condensation (it gives the Cannizzaro reaction instead).\n$\\mathrm{CH}_{3}\\mathrm{CHO}$, $\\mathrm{CH}_{3}\\mathrm{COCH}_{3}$ and $\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHO}$ all have $\\alpha$-hydrogens."
  ],
  [
    "Which one of the following compounds will react with $\\mathrm{NaHCO}_{3}$ solution to give sodium salt and carbon dioxide?",
    [
      "Acetic acid",
      "n-hexanol",
      "Phenol",
      "Both (b) and (c)"
    ],
    1,
    "AIPMT 1999 · Preparation Properties And Uses Of Carboxylic Acids",
    "Only acids stronger than carbonic acid ($\\mathrm{p}K_{a}\\ \\approx 6.4$) can liberate $\\mathrm{CO}_{2}$ from $\\mathrm{NaHCO}_{3}$.\nAcetic acid ($\\mathrm{p}K_{a}\\ =4.76$) reacts: $\\mathrm{CH}_{3}\\mathrm{COOH}\\ +\\mathrm{NaHCO}_{3}\\ \\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{COONa}\\ +\\mathrm{CO}_{2}\\ +\\mathrm{H}_{2}\\ \\mathrm{O}$\nPhenol ($\\mathrm{p}K_{a}\\ \\approx 10$) and n-hexanol ($\\mathrm{p}K_{a}\\ \\approx 16$) are weaker acids than carbonic acid, so they do not react."
  ],
  [
    "In the reaction\n$\\mathrm{CH}_{3}\\mathrm{CN}\\ +2\\mathrm{H}\\overset{\\mathrm{HCl}}{\\underset{\\mathrm{SnCl}_{2}}{\\rightarrow \\leftarrow }}\\ \\mathrm{X}\\overset{\\mathrm{Boiling}\\text{ }\\mathrm{H}_{2}\\ \\mathrm{O}}{\\rightarrow \\leftarrow }\\ \\mathrm{Y}$,\nthe term Y is",
    [
      "acetone",
      "ethanamine",
      "acetaldehyde",
      "dimethyl amine"
    ],
    3,
    "AIPMT 1999 · Method Of Preparation For Aldehydes",
    "This is Stephen reduction. $\\mathrm{SnCl}_{2}$ and HCl reduce the nitrile to an imine, obtained as its hydrochloride (X):\n$\\mathrm{CH}_{3}\\mathrm{C}\\equiv \\mathrm{N}+2[\\mathrm{H}]\\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CH}\\ =\\mathrm{NH}$\nBoiling water hydrolyses the imine to the aldehyde:\n$\\mathrm{CH}_{3}\\mathrm{CH}\\ =\\mathrm{NH}\\ +\\mathrm{H}_{2}\\ \\mathrm{O}\\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CHO}\\ +\\mathrm{NH}_{3}$\nSo Y is acetaldehyde (ethanal)."
  ],
  [
    "Iodoform test is not given by",
    [
      "2-pentanone",
      "ethanol",
      "ethanal",
      "3-pentanone"
    ],
    4,
    "AIPMT 1998 · Tests For Aldehyde And Ketones",
    "The iodoform test is given by compounds having a $\\mathrm{CH}_{3}\\mathrm{CO}\\ -$ group, or a $\\mathrm{CH}_{3}\\mathrm{CH}\\ (\\mathrm{OH}\\ )-$ group that is oxidised to it.\n2-pentanone ($\\mathrm{CH}_{3}\\mathrm{COCH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{3}$) and ethanal ($\\mathrm{CH}_{3}\\mathrm{CHO}$) have $\\mathrm{CH}_{3}\\mathrm{CO}\\ -$; ethanol ($\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{OH}$) has $\\mathrm{CH}_{3}\\mathrm{CH}\\ (\\mathrm{OH}\\ )-$ → all give yellow $\\mathrm{CHI}_{3}$.\n3-pentanone ($\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{COCH}_{2}\\ \\mathrm{CH}_{3}$) has no methyl group on the carbonyl carbon → no iodoform."
  ],
  [
    "Which one of the following esters cannot undergo Claisen self-condensation?",
    [
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{COOC}_{2}\\ \\mathrm{H}_{5}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COOC}_{2}\\ \\mathrm{H}_{5}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}_{2}\\ \\mathrm{COOC}_{2}\\ \\mathrm{H}_{5}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{11}\\ \\mathrm{CH}_{2}\\ \\mathrm{COOC}_{2}\\ \\mathrm{H}_{5}$"
    ],
    2,
    "AIPMT 1998 · Preparation Properties And Uses Of Carboxylic Acids",
    "In Claisen condensation a base removes an α-hydrogen of the ester to form an enolate, which attacks a second ester molecule.\nSo an ester needs at least one α-hydrogen (on the carbon next to $-\\mathrm{COOC}_{2}\\ \\mathrm{H}_{5}$) for self-condensation.\nIn ethyl benzoate, $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COOC}_{2}\\ \\mathrm{H}_{5}$, the carbonyl carbon is attached directly to the benzene ring: no α-hydrogen, so it cannot self-condense.\nThe other three esters have a $-\\mathrm{CH}_{2}\\ -$ group next to the carbonyl carbon."
  ],
  [
    "An ester ($A$) with molecular formula $\\mathrm{C}_{9}\\mathrm{H}_{10}\\ \\mathrm{O}_{2}$ was treated with excess of $\\mathrm{CH}_{3}\\mathrm{MgBr}$ and the complex so formed was treated with $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ to give an olefin ($B$). Ozonolysis of ($B$) gave a ketone with molecular formula $\\mathrm{C}_{8}\\mathrm{H}_{8}\\ \\mathrm{O}$ which shows +ve iodoform test. The structure of ($A$) is",
    [
      "$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COOC}_{2}\\ \\mathrm{H}_{5}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COOC}_{6}\\ \\mathrm{H}_{5}$",
      "$\\mathrm{H}_{3}\\mathrm{COCH}_{2}\\ \\mathrm{COC}_{6}\\ \\mathrm{H}_{5}$",
      "$p\\text{-}\\mathrm{H}_{3}\\mathrm{CO}\\ -\\mathrm{C}_{6}\\ \\mathrm{H}_{4}\\ -\\mathrm{COCH}_{3}$"
    ],
    1,
    "AIPMT 1998 · Preparation Properties And Uses Of Carboxylic Acids",
    "A ketone $\\mathrm{C}_{8}\\mathrm{H}_{8}\\ \\mathrm{O}$ giving the iodoform test must be acetophenone, $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COCH}_{3}$.\nOzonolysis giving acetophenone (and HCHO) means $B$ is $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{C}(\\mathrm{CH}_{3}\\ )=\\mathrm{CH}_{2}$.\n$B$ comes from dehydration of the tertiary alcohol $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{C}(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{OH}$, which forms when 2 mol $\\mathrm{CH}_{3}\\mathrm{MgBr}$ add to $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COOC}_{2}\\ \\mathrm{H}_{5}$.\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COOC}_{2}\\ \\mathrm{H}_{5}\\ \\overset{2\\mathrm{CH}_{3}\\ \\mathrm{MgBr}\\ ,\\text{ }\\mathrm{H}_{3}\\ \\mathrm{O}^{+}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{C}(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{OH}\\ \\overset{\\mathrm{H}_{2}\\mathrm{SO}_{4}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{C}(\\mathrm{CH}_{3}\\ )=\\mathrm{CH}_{2}\\ \\overset{\\mathrm{O}_{3}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{COCH}_{3}$\nEthyl benzoate has the formula $\\mathrm{C}_{9}\\mathrm{H}_{10}\\ \\mathrm{O}_{2}$, so $A=\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COOC}_{2}\\ \\mathrm{H}_{5}$."
  ],
  [
    "Ketones $[R\\mathrm{CO}\\ R_{1}\\ ]$ where $R=R_{1}\\ =$ alkyl group. It can be obtained in one step by",
    [
      "oxidation of tertiary alcohol",
      "reaction of acid halide with alcohols",
      "hydrolysis of esters",
      "oxidation of primary alcohol."
    ],
    1,
    "AIPMT 1997 · Preparation Methods For Both Aldehydes And Ketones",
    "An acid halide and an alcohol give an ester: $R\\mathrm{COCl}\\ +R^{'}\\mathrm{OH}\\ \\rightarrow \\ R\\mathrm{COO}\\ R^{'}\\ +\\mathrm{HCl}$; hydrolysis of an ester gives back an acid and an alcohol. Neither route gives a ketone.\nA primary alcohol is oxidised to an aldehyde and then to a carboxylic acid, never to a ketone.\nA tertiary alcohol resists mild oxidants, but a strong acidic oxidant dehydrates it and cleaves the alkene formed, giving a ketone with fewer carbon atoms:\n$(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{C}-\\mathrm{OH}\\overset{\\mathrm{K}_{2}\\mathrm{Cr}_{2}\\ \\mathrm{O}_{7}\\ /\\mathrm{H}_{2}\\ \\mathrm{SO}_{4}}{\\rightarrow \\leftarrow }\\ \\mathrm{CH}_{3}\\mathrm{COCH}_{3}$ (+ $\\mathrm{CO}_{2}$, $\\mathrm{H}_{2}\\mathrm{O}$)\nSo, of the routes offered, only the oxidation of a tertiary alcohol yields a ketone with $R=R_{1}\\ =$ alkyl."
  ],
  [
    "Phenylmethanol can be prepared by reducing the benzaldehyde with",
    [
      "$\\mathrm{CH}_{3}\\mathrm{Br}$ and Na",
      "$\\mathrm{CH}_{3}\\mathrm{I}$ and Mg",
      "$\\mathrm{CH}_{3}\\mathrm{Br}$",
      "Zn and HCl."
    ],
    4,
    "AIPMT 1997 · Chemical Reactions For Aldehydes And Ketones",
    "Phenylmethanol (benzyl alcohol) is $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}$: the $-\\mathrm{CHO}$ group has to take up two hydrogen atoms.\nZinc and HCl supply nascent hydrogen, which reduces the aldehyde group:\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CHO}\\ +2[\\mathrm{H}]\\overset{\\mathrm{Zn}/\\mathrm{HCl}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}$\n$\\mathrm{CH}_{3}\\mathrm{I}$ with Mg gives a Grignard reagent, which adds a $\\mathrm{CH}_{3}$ group (giving 1-phenylethanol, not phenylmethanol); $\\mathrm{CH}_{3}\\mathrm{Br}$ with Na is a Wurtz-type reagent. Neither is a reducing agent."
  ],
  [
    "Aldol condensation will not take place in",
    [
      "$\\mathrm{CH}_{3}\\mathrm{COCH}_{3}$",
      "$\\mathrm{CH}_{3}\\mathrm{CHO}$",
      "$\\mathrm{HCHO}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHO}$"
    ],
    3,
    "AIPMT 1996 · Chemical Reactions For Aldehydes And Ketones",
    "Aldol condensation needs at least one α-hydrogen (on the carbon next to $\\mathrm{C}=\\mathrm{O}$); the base removes it to form the enolate ion that attacks a second molecule.\n$\\mathrm{CH}_{3}\\mathrm{COCH}_{3}$, $\\mathrm{CH}_{3}\\mathrm{CHO}$ and $\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHO}$ all have α-hydrogens.\nHCHO has no α-carbon at all, so it cannot form an enolate; with concentrated alkali it undergoes the Cannizzaro reaction instead."
  ],
  [
    "The oxidation of toluene to benzaldehyde by chromyl chloride is called",
    [
      "Etard reaction",
      "Riemer–Tiemann reaction",
      "Wurtz reaction",
      "Cannizzaro's reaction."
    ],
    1,
    "AIPMT 1996 · Method Of Preparation For Aldehydes",
    "Chromyl chloride ($\\mathrm{CrO}_{2}\\mathrm{Cl}_{2}$) in $\\mathrm{CS}_{2}$ or $\\mathrm{CCl}_{4}$ oxidises the methyl group of toluene to a brown chromium complex, which on hydrolysis gives benzaldehyde:\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}_{3}\\overset{\\text{(i) }\\mathrm{CrO}_{2}\\mathrm{Cl}_{2}\\ ,\\text{ }\\mathrm{CS}_{2}}{\\underset{\\text{(ii) }\\mathrm{H}_{3}\\mathrm{O}^{+}}{\\rightarrow \\leftarrow }}\\ \\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CHO}$\nThis is the Etard reaction.\nReimer–Tiemann gives salicylaldehyde from phenol, Wurtz couples alkyl halides with sodium, and Cannizzaro is the disproportionation of aldehydes without α-hydrogen."
  ],
  [
    "Which of the following compound gives benzoic acid on hydrolysis?",
    [
      "Chlorobenzene",
      "Benzoyl chloride",
      "Chlorophenol",
      "Chlorotoluene"
    ],
    2,
    "AIPMT 1996 · Preparation Properties And Uses Of Carboxylic Acids",
    "An acid chloride is hydrolysed readily, even by water, to its parent carboxylic acid:\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COCl}\\ +\\mathrm{H}_{2}\\ \\mathrm{O}\\rightarrow \\ \\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COOH}\\ +\\mathrm{HCl}$\nIn chlorobenzene and chlorophenol the Cl is on the ring (replaced only under drastic conditions, giving phenols), and chlorotoluene has no carbon at the oxidation level of a $-\\mathrm{COOH}$ group."
  ],
  [
    "The order of reactivity of carbonyl compounds for nucleophilic addition is",
    [
      "$\\mathrm{Ar}_{2}\\mathrm{C}=\\mathrm{O}>R_{2}\\ \\mathrm{C}=\\mathrm{O}>\\mathrm{ArCHO}\\ >R\\mathrm{CHO}\\ >\\mathrm{H}_{2}\\ \\mathrm{C}=\\mathrm{O}$",
      "$\\mathrm{H}_{2}\\mathrm{C}=\\mathrm{O}>R_{2}\\ \\mathrm{C}=\\mathrm{O}>\\mathrm{Ar}_{2}\\ \\mathrm{C}=\\mathrm{O}>R\\mathrm{CHO}\\ >\\mathrm{ArCHO}$",
      "$\\mathrm{H}_{2}\\mathrm{C}=\\mathrm{O}>R\\mathrm{CHO}\\ >\\mathrm{ArCHO}\\ >R_{2}\\ \\mathrm{C}=\\mathrm{O}>\\mathrm{Ar}_{2}\\ \\mathrm{C}=\\mathrm{O}$",
      "$\\mathrm{ArCHO}>\\mathrm{Ar}_{2}\\ \\mathrm{C}=\\mathrm{O}>R\\mathrm{CHO}\\ >R_{2}\\ \\mathrm{C}=\\mathrm{O}>\\mathrm{H}_{2}\\ \\mathrm{C}=\\mathrm{O}$"
    ],
    3,
    "AIPMT 1995 · Chemical Reactions For Aldehydes And Ketones",
    "Nucleophilic addition is faster when the carbonyl carbon is more positive and less crowded.\nAlkyl groups (+I effect) and aryl groups (conjugation with $\\mathrm{C}=\\mathrm{O}$) reduce the positive charge on the carbonyl carbon and add bulk; the aryl group does so more strongly.\nSo every H replaced by $R$ or Ar lowers the reactivity:\n$\\mathrm{H}_{2}\\mathrm{C}=\\mathrm{O}$ (no substituent) $>R\\mathrm{CHO}\\ >\\mathrm{ArCHO}$ (one substituent) $>R_{2}\\ \\mathrm{C}=\\mathrm{O}\\ >\\mathrm{Ar}_{2}\\mathrm{C}=\\mathrm{O}$ (two substituents)"
  ],
  [
    "The oxidation of toluene with $\\mathrm{CrO}_{3}$ in the presence of $(\\mathrm{CH}_{3}\\ \\mathrm{CO}\\ )_{2}\\mathrm{O}$ gives a product $A$, which on treatment with aqueous NaOH produces",
    [
      "$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COONa}$",
      "2, 4-diacetyl toluene",
      "$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CHO}$",
      "$(\\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{CO}\\ )_{2}\\mathrm{O}$"
    ],
    3,
    "AIPMT 1995 · Method Of Preparation For Aldehydes",
    "With $\\mathrm{CrO}_{3}$ in acetic anhydride the $-\\mathrm{CH}_{3}$ group of toluene is oxidised only to the aldehyde stage, and the aldehyde is trapped at once as benzylidene diacetate, which resists further oxidation:\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}_{3}\\overset{\\mathrm{CrO}_{3},\\text{ }(\\mathrm{CH}_{3}\\ \\mathrm{CO}\\ )_{2}\\mathrm{O}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}\\ (\\mathrm{OCOCH}_{3}\\ ){_{2}}_{A}$\nHydrolysis of this gem-diacetate by aqueous alkali sets the aldehyde free:\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}\\ (\\mathrm{OCOCH}_{3}\\ )_{2}+2\\mathrm{NaOH}\\rightarrow \\ \\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CHO}\\ +2\\mathrm{CH}_{3}\\ \\mathrm{COONa}\\ +\\mathrm{H}_{2}\\ \\mathrm{O}$"
  ],
  [
    "Which one of the following product is formed when adipic acid is heated?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1995_q096_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1995_q096_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1995_q096_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1995_q096_4.webp]]"
    ],
    4,
    "AIPMT 1995 · Preparation Properties And Uses Of Carboxylic Acids",
    "Adipic acid is hexanedioic acid, $\\mathrm{HOOC}(\\mathrm{CH}_{2}\\ )_{4}\\mathrm{COOH}$, a 1,6-dicarboxylic acid.\nOn heating, succinic and glutaric acids (1,4- and 1,5-diacids) lose water and form 5- or 6-membered cyclic anhydrides; adipic acid would need a strained 7-membered anhydride ring.\nInstead it loses both $\\mathrm{CO}_{2}$ and $\\mathrm{H}_{2}\\mathrm{O}$ and closes a five-membered carbon ring (Blanc's rule):\n$\\mathrm{HOOC}(\\mathrm{CH}_{2}\\ )_{4}\\mathrm{COOH}\\overset{\\Delta }{\\rightarrow \\leftarrow }\\ (\\mathrm{CH}_{2}\\ )_{4}\\mathrm{C}=\\mathrm{O}+\\mathrm{CO}_{2}\\ +\\mathrm{H}_{2}\\ \\mathrm{O}$\nThe product is cyclopentanone, the ring ketone drawn in the last option; the first option is the 7-membered anhydride and the second is adipic acid itself."
  ],
  [
    "Compound $A$ has a molecular formula $\\mathrm{C}_{2}\\mathrm{Cl}_{3}\\ \\mathrm{OH}$. It reduces Fehling's solution and on oxidation, it gives a monocarboxylic acid $B$. If $A$ is obtained by the action of chlorine on ethyl alcohol, then compound $A$ is",
    [
      "methyl chloride",
      "monochloro acetic acid",
      "chloral",
      "chloroform."
    ],
    3,
    "AIPMT 1994 · Method Of Preparation For Aldehydes",
    "Chlorine first oxidises ethanol to acetaldehyde and then replaces its three α-hydrogens:\n$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{OH}\\ +\\mathrm{Cl}_{2}\\rightarrow \\ \\mathrm{CH}_{3}\\mathrm{CHO}\\ +2\\mathrm{HCl}$\n$\\mathrm{CH}_{3}\\mathrm{CHO}\\ +3\\mathrm{Cl}_{2}\\rightarrow \\ \\mathrm{CCl}_{3}\\mathrm{CHO}\\ +3\\mathrm{HCl}$\nChloral, $\\mathrm{CCl}_{3}\\mathrm{CHO}$, has the formula $\\mathrm{C}_{2}\\mathrm{HCl}_{3}\\ \\mathrm{O}$ $(=\\mathrm{C}_{2}\\mathrm{Cl}_{3}\\ \\mathrm{OH}\\ )$. Its $-\\mathrm{CHO}$ group reduces Fehling's solution and is oxidised to the monocarboxylic acid $B=\\mathrm{CCl}_{3}\\mathrm{COOH}$ (trichloroacetic acid)."
  ],
  [
    "Which of the following compound will undergo self aldol condensation in the presence of cold dilute alkali?",
    [
      "$\\mathrm{CH}\\equiv \\mathrm{C}-\\mathrm{CHO}$",
      "$\\mathrm{CH}_{2}=\\mathrm{CHCHO}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CHO}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHO}$"
    ],
    4,
    "AIPMT 1994 · Chemical Reactions For Aldehydes And Ketones",
    "Self aldol condensation needs an acidic α-hydrogen on the $sp^{3}$ carbon next to $\\mathrm{C}=\\mathrm{O}$, which the base removes to give the enolate ion.\nIn $\\mathrm{CH}\\equiv \\mathrm{C}-\\mathrm{CHO}$ the α-carbon carries no hydrogen, in $\\mathrm{CH}_{2}=\\mathrm{CHCHO}$ the only α-hydrogen is vinylic (on an $sp^{2}$ carbon) and not acidic, and $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CHO}$ has no α-hydrogen.\n$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHO}$ has two α-hydrogens on its $\\mathrm{CH}_{2}$ group:\n$2\\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CHO}\\overset{\\text{dil. NaOH}}{\\rightarrow \\leftarrow }\\ \\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}\\ (\\mathrm{OH}\\ )\\mathrm{CH}\\ (\\mathrm{CH}_{3}\\ )\\mathrm{CHO}$"
  ],
  [
    "Which of the following compounds will give positive test with Tollens' reagent?",
    [
      "Acetic acid",
      "Acetone",
      "Acetamide",
      "Acetaldehyde"
    ],
    4,
    "AIPMT 1994 · Tests For Aldehyde And Ketones",
    "Tollens' reagent (ammoniacal silver nitrate) is a mild oxidant: it oxidises aldehydes and is itself reduced to metallic silver (silver mirror).\n$\\mathrm{CH}_{3}\\mathrm{CHO}\\ +2[\\mathrm{Ag}\\ (\\mathrm{NH}_{3}\\ )_{2}]^{+}\\ +3\\bar{\\mathrm{OH}}\\rightarrow \\ \\mathrm{CH}_{3}\\bar{\\mathrm{COO}}\\ +2\\mathrm{Ag}\\ \\downarrow +4\\mathrm{NH}_{3}\\ +2\\mathrm{H}_{2}\\ \\mathrm{O}$\nAcetic acid and acetamide are already at the acid oxidation level and acetone is a ketone, so none of them reduces Tollens' reagent."
  ],
  [
    "An acyl halide is formed when $\\mathrm{PCl}_{5}$ reacts with an",
    [
      "amide",
      "ester",
      "acid",
      "alcohol."
    ],
    3,
    "AIPMT 1994 · Preparation Properties And Uses Of Carboxylic Acids",
    "$\\mathrm{PCl}_{5}$ replaces the $-\\mathrm{OH}$ of a carboxylic acid by Cl, giving an acyl (acid) chloride:\n$\\mathrm{CH}_{3}\\mathrm{COOH}\\ +\\mathrm{PCl}_{5}\\rightarrow \\ \\mathrm{CH}_{3}\\mathrm{COCl}\\ +\\mathrm{POCl}_{3}\\ +\\mathrm{HCl}$\nWith an alcohol $\\mathrm{PCl}_{5}$ gives an alkyl chloride ($R\\mathrm{Cl}$), not an acyl halide, and it dehydrates an amide to a nitrile."
  ],
  [
    "Sodium formate on heating yields",
    [
      "oxalic acid and $\\mathrm{H}_{2}$",
      "sodium oxalate and $\\mathrm{H}_{2}$",
      "$\\mathrm{CO}_{2}$ and NaOH",
      "sodium oxalate."
    ],
    2,
    "AIPMT 1993 · Preparation Properties And Uses Of Carboxylic Acids",
    "On strong heating two formate ions are joined through their carbon atoms with loss of their two C–H hydrogens as $\\mathrm{H}_{2}$:\n$2\\mathrm{HCOONa}\\overset{\\Delta }{\\rightarrow \\leftarrow }\\ (\\mathrm{COONa}\\ )_{2}+\\mathrm{H}_{2}\\ \\uparrow$\nSo sodium oxalate and hydrogen are formed together; sodium oxalate alone leaves out the hydrogen, and the free acid cannot form from its sodium salt without an acid."
  ],
  [
    "$(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}=\\mathrm{CHCOCH}_{3}$ can be oxidised to $(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}=\\mathrm{CHCOOH}$ by",
    [
      "chromic acid",
      "NaOI",
      "Cu at $300^{\\circ }\\mathrm{C}$",
      "$\\mathrm{KMnO}_{4}$"
    ],
    2,
    "AIPMT 1993 · Chemical Reactions For Aldehydes And Ketones",
    "The change is $-\\mathrm{COCH}_{3}\\ \\rightarrow \\ -\\mathrm{COOH}$ with the $\\mathrm{C}=\\mathrm{C}$ bond left intact: a methyl ketone loses one carbon.\nSodium hypoiodite ($\\mathrm{I}_{2}$ + NaOH) does exactly this through the haloform reaction and does not attack the $\\mathrm{C}=\\mathrm{C}$ bond:\n$(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}=\\mathrm{CHCOCH}_{3}\\overset{\\mathrm{NaOI}}{\\rightarrow \\leftarrow }\\ (\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}=\\mathrm{CHCOONa}\\ +\\mathrm{CHI}_{3}\\ \\overset{\\mathrm{H}^{+}}{\\rightarrow \\leftarrow }\\ (\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}=\\mathrm{CHCOOH}$\nChromic acid and $\\mathrm{KMnO}_{4}$ would also cleave the $\\mathrm{C}=\\mathrm{C}$ bond, and Cu at $300^{\\circ }\\mathrm{C}$ only dehydrogenates alcohols."
  ],
  [
    "$A$ is a lighter phenol and $B$ is an aromatic carboxylic acid. Separation of a mixture of $A$ and $B$ can be carried out easily by using a solution of",
    [
      "sodium hydroxide",
      "sodium sulphate",
      "calcium chloride",
      "sodium bicarbonate."
    ],
    4,
    "AIPMT 1992 · Preparation Properties And Uses Of Carboxylic Acids",
    "Carboxylic acids are stronger acids than carbonic acid, while phenols are weaker.\nSo the acid $B$ dissolves in aqueous $\\mathrm{NaHCO}_{3}$ as its sodium salt, with effervescence of $\\mathrm{CO}_{2}$: $\\mathrm{ArCOOH}+\\mathrm{NaHCO}_{3}\\rightarrow \\ \\mathrm{ArCOONa}+\\mathrm{H}_{2}\\ \\mathrm{O}+\\mathrm{CO}_{2}\\ \\uparrow$\nThe phenol $A$ does not react and is separated from the aqueous layer.\nNaOH would dissolve both, and $\\mathrm{Na}_{2}\\mathrm{SO}_{4}$ or $\\mathrm{CaCl}_{2}$ reacts with neither."
  ],
  [
    "In which of the following, the number of carbon atoms does not remain same when carboxylic acid is obtained by oxidation?",
    [
      "$\\mathrm{CH}_{3}\\mathrm{COCH}_{3}$",
      "$\\mathrm{CCl}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHO}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHO}$"
    ],
    1,
    "AIPMT 1992 · Chemical Reactions For Aldehydes And Ketones",
    "Primary alcohols and aldehydes are oxidised at the end carbon, so the acid keeps every carbon atom:\n$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}\\ \\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CHO}\\ \\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{COOH}$ and $\\mathrm{CCl}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHO}\\ \\rightarrow \\ \\mathrm{CCl}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{COOH}$\nA ketone can be oxidised only by breaking a C–C bond next to the carbonyl group, so it gives acids with fewer carbon atoms:\n$\\mathrm{CH}_{3}\\mathrm{COCH}_{3}\\overset{[\\mathrm{O}]}{\\rightarrow \\leftarrow }\\ \\mathrm{CH}_{3}\\mathrm{COOH}\\ +\\mathrm{CO}_{2}\\ +\\mathrm{H}_{2}\\ \\mathrm{O}$"
  ],
  [
    "Benzoic acid gives benzene on being heated with $X$ and phenol gives benzene on being heated with $Y$. Therefore $X$ and $Y$ are respectively",
    [
      "soda-lime and copper",
      "Zn dust and NaOH",
      "Zn dust and soda-lime",
      "soda-lime and zinc dust."
    ],
    4,
    "AIPMT 1992 · Preparation Properties And Uses Of Carboxylic Acids",
    "Heating an acid (as its sodium salt) with soda-lime (NaOH + CaO) removes the carboxyl group as carbonate (decarboxylation):\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COOH}\\ +2\\mathrm{NaOH}\\overset{\\mathrm{CaO}}{\\underset{\\Delta }{\\rightarrow \\leftarrow }}\\ \\mathrm{C}_{6}\\mathrm{H}_{6}\\ +\\mathrm{Na}_{2}\\ \\mathrm{CO}_{3}\\ +\\mathrm{H}_{2}\\ \\mathrm{O}$, so $X$ = soda-lime.\nDistilling phenol with zinc dust removes the oxygen atom:\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{OH}\\ +\\mathrm{Zn}\\overset{\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\mathrm{H}_{6}\\ +\\mathrm{ZnO}$, so $Y$ = zinc dust."
  ],
  [
    "Acetaldehyde reacts with",
    [
      "electrophiles only",
      "nucleophiles only",
      "free radicals only",
      "both electrophiles and nucleophiles."
    ],
    2,
    "AIPMT 1991 · Reactions Involving Aldehydes",
    "The carbonyl bond is polar, $\\mathrm{C}^{\\delta +}=\\mathrm{O}^{\\delta -}$, and the electron-poor carbonyl carbon is the reactive centre.\nThe characteristic reactions of acetaldehyde (with HCN, $\\mathrm{NaHSO}_{3}$, Grignard reagents, ammonia derivatives) are nucleophilic additions at this carbon.\nAn electrophile such as $\\mathrm{H}^{+}$ only activates the carbonyl oxygen; the product-forming step is the attack of the nucleophile."
  ],
  [
    "The reagent (s) which can be used to distinguish acetophenone from benzophenone is (are)",
    [
      "2,4-dinitrophenylhydrazine",
      "aqueous solution of $\\mathrm{NaHSO}_{3}$",
      "Benedict reagent",
      "$\\mathrm{I}_{2}$ and NaOH."
    ],
    4,
    "AIPMT 1990 · Tests For Aldehyde And Ketones",
    "Acetophenone, $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COCH}_{3}$, is a methyl ketone; benzophenone, $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COC}_{6}\\ \\mathrm{H}_{5}$, is not.\nOnly the methyl ketone gives the iodoform test (yellow precipitate of $\\mathrm{CHI}_{3}$):\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COCH}_{3}\\ +3\\mathrm{I}_{2}+4\\mathrm{NaOH}\\rightarrow \\ \\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COONa}\\ +\\mathrm{CHI}_{3}\\ \\downarrow +3\\mathrm{NaI}\\ +3\\mathrm{H}_{2}\\ \\mathrm{O}$\nBoth ketones give 2,4-DNP derivatives, neither adds $\\mathrm{NaHSO}_{3}$ appreciably (aryl ketones are too hindered), and neither reduces Benedict's solution."
  ],
  [
    "The compound formed when malonic acid is heated with urea is",
    [
      "cinnamic acid",
      "butyric acid",
      "barbituric acid",
      "crotonic acid."
    ],
    3,
    "AIPMT 1989 · Preparation Properties And Uses Of Carboxylic Acids",
    "Malonic acid, $\\mathrm{CH}_{2}(\\mathrm{COOH}\\ )_{2}$, condenses with both $-\\mathrm{NH}_{2}$ groups of urea, losing two molecules of water, and closes a six-membered ring:\n$\\mathrm{CH}_{2}(\\mathrm{COOH}\\ )_{2}+(\\mathrm{NH}_{2}\\ )_{2}\\mathrm{CO}\\overset{\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{CH}_{2}(\\mathrm{CONH}\\ )_{2}\\mathrm{CO}\\ +2\\mathrm{H}_{2}\\ \\mathrm{O}$\nThe cyclic product (malonylurea, $\\mathrm{C}_{4}\\mathrm{H}_{4}\\ \\mathrm{N}_{2}\\ \\mathrm{O}_{3}$) is barbituric acid, the parent compound of the barbiturate drugs."
  ],
  [
    "$3\\mathrm{CH}_{3}\\ \\mathrm{COCH}{_{3}}_{(A)}\\overset{\\mathrm{HCl}}{\\underset{-3\\mathrm{H}_{2}\\mathrm{O}}{\\rightarrow \\leftarrow }}\\ (\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}=\\mathrm{CH}\\ -\\mathrm{CO}\\ -\\mathrm{CH}\\ =\\mathrm{C}(\\mathrm{CH}_{3}\\ ){_{2}}_{(B)}$\nThis polymer ($B$) is obtained when acetone is saturated with hydrogen chloride gas, $B$ can be",
    [
      "phorone",
      "formose",
      "diacetone alcohol",
      "mesityl oxide."
    ],
    1,
    "AIPMT 1989 · Chemical Reactions For Aldehydes And Ketones",
    "Dry HCl condenses acetone step by step (aldol-type addition followed by dehydration).\nTwo molecules give mesityl oxide: $2\\mathrm{CH}_{3}\\ \\mathrm{COCH}_{3}\\overset{\\mathrm{HCl}}{\\rightarrow \\leftarrow }\\ (\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}=\\mathrm{CHCOCH}_{3}\\ +\\mathrm{H}_{2}\\ \\mathrm{O}$\nA third molecule condenses at its other methyl group: $(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}=\\mathrm{CHCOCH}_{3}\\ +\\mathrm{CH}_{3}\\ \\mathrm{COCH}_{3}\\rightarrow \\ (\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}=\\mathrm{CH}\\ -\\mathrm{CO}\\ -\\mathrm{CH}\\ =\\mathrm{C}(\\mathrm{CH}_{3}\\ )_{2}+\\mathrm{H}_{2}\\ \\mathrm{O}$\n$B$, a ketone with a $\\mathrm{C}=\\mathrm{C}$ bond on each side of $\\mathrm{C}=\\mathrm{O}$, is phorone, $\\mathrm{C}_{9}\\mathrm{H}_{14}\\ \\mathrm{O}$."
  ],
  [
    "The given compound describes a condensation polymer which can be obtained in two ways : either treating 3 molecules of acetone ($\\mathrm{CH}_{3}\\mathrm{COCH}_{3}$) with conc. $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ or passing propyne ($\\mathrm{CH}_{3}\\mathrm{C}\\equiv \\mathrm{CH}$) through a red hot tube. The polymer is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1989_q090_1.webp]]",
    [
      "phorone",
      "mesityl oxide",
      "deacetonyl alcohol",
      "mesitylene."
    ],
    4,
    "AIPMT 1989 · Chemical Reactions For Aldehydes And Ketones",
    "The compound is 1,3,5-trimethylbenzene, $\\mathrm{C}_{6}\\mathrm{H}_{3}\\ (\\mathrm{CH}_{3}\\ )_{3}$, i.e. mesitylene.\nConc. $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ condenses three acetone molecules with loss of three molecules of water:\n$3\\mathrm{CH}_{3}\\ \\mathrm{COCH}_{3}\\overset{\\text{conc. }\\mathrm{H}_{2}\\mathrm{SO}_{4}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\mathrm{H}_{3}\\ (\\mathrm{CH}_{3}\\ )_{3}+3\\mathrm{H}_{2}\\ \\mathrm{O}$\nThree propyne molecules trimerise in a red-hot iron tube to the same product: $3\\mathrm{CH}_{3}\\ \\mathrm{C}\\equiv \\mathrm{CH}\\overset{\\text{red hot Fe tube}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\mathrm{H}_{3}\\ (\\mathrm{CH}_{3}\\ )_{3}$\nPhorone and mesityl oxide are open-chain unsaturated ketones and diacetone alcohol is a β-hydroxy ketone; none of them is aromatic."
  ],
  [
    "The above shown polymer is obtained when a carbonyl compound is allowed to stand. It is a white solid. The polymer is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1989_q091_1.webp]]",
    [
      "trioxane",
      "formose",
      "paraformaldehyde",
      "metaldehyde."
    ],
    1,
    "AIPMT 1989 · Reactions Involving Aldehydes",
    "The ring has three $\\mathrm{CH}_{2}$ groups alternating with three O atoms, i.e. $(\\mathrm{CH}_{2}\\ \\mathrm{O})_{3}$, a cyclic trimer of formaldehyde:\n$3\\mathrm{HCHO}\\rightarrow \\ (\\mathrm{HCHO}\\ )_{3}$ (1,3,5-trioxane, also called metaformaldehyde), a white crystalline solid.\nParaformaldehyde is the open-chain polymer $\\mathrm{HO}(\\mathrm{CH}_{2}\\ \\mathrm{O})_{n}\\mathrm{H}$, formose is a sugar mixture formed from HCHO in alkali, and metaldehyde is a cyclic polymer of acetaldehyde."
  ],
  [
    "If formaldehyde and KOH are heated, then we get",
    [
      "methane",
      "methyl alcohol",
      "ethyl formate",
      "acetylene."
    ],
    2,
    "AIPMT 1988 · Reactions Involving Aldehydes",
    "Formaldehyde has no α-hydrogen, so with concentrated alkali it undergoes the Cannizzaro reaction: one molecule is oxidised and the other is reduced.\n$2\\mathrm{HCHO}\\ +\\mathrm{KOH}\\rightarrow \\ \\mathrm{HCOOK}+\\mathrm{CH}_{3}\\ \\mathrm{OH}$\nThe products are potassium formate and methyl alcohol."
  ],
  [
    "Formalin is an aqueous solution of",
    [
      "fluorescein",
      "formic acid",
      "formaldehyde",
      "furfuraldehyde."
    ],
    3,
    "AIPMT 1988 · Reactions Involving Aldehydes",
    "Formalin is an aqueous solution containing about 40% formaldehyde (HCHO), usually with a little methanol added to slow down polymerisation.\nIt is used to preserve biological specimens and as a disinfectant."
  ],
  [
    "Among the following the strongest acid is",
    [
      "$\\mathrm{CH}_{3}\\mathrm{COOH}$",
      "$\\mathrm{CH}_{2}\\mathrm{ClCH}_{2}\\ \\mathrm{COOH}$",
      "$\\mathrm{CH}_{2}\\mathrm{ClCOOH}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{COOH}$"
    ],
    3,
    "AIPMT 1988 · Preparation Properties And Uses Of Carboxylic Acids",
    "Electron-withdrawing (−I) groups stabilise the carboxylate ion and raise acid strength; alkyl groups (+I) lower it.\nCl is −I, and its effect falls off quickly with distance, so Cl on the α-carbon ($\\mathrm{CH}_{2}\\mathrm{ClCOOH}$, $\\mathrm{p}K_{a}\\ \\approx 2.9$) is much more effective than on the β-carbon ($\\mathrm{CH}_{2}\\mathrm{ClCH}_{2}\\ \\mathrm{COOH}$, $\\mathrm{p}K_{a}\\ \\approx 4.0$).\n$\\mathrm{CH}_{3}\\mathrm{COOH}$ ($\\mathrm{p}K_{a}$ 4.76) and $\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{COOH}$ ($\\mathrm{p}K_{a}$ 4.87) are weaker still."
  ],
  [
    "Which of the following is the correct decreasing order of acidic strength of\n(i) methanoic acid (ii) ethanoic acid (iii) propanoic acid (iv) butanoic acid",
    [
      "$(\\mathrm{i})>(\\mathrm{ii})>(\\mathrm{iii})>(\\mathrm{iv})$",
      "$(\\mathrm{ii})>(\\mathrm{iii})>(\\mathrm{iv})>(\\mathrm{i})$",
      "$(\\mathrm{i})>(\\mathrm{iv})>(\\mathrm{iii})>(\\mathrm{ii})$",
      "$(\\mathrm{iv})>(\\mathrm{i})>(\\mathrm{iii})>(\\mathrm{ii})$"
    ],
    1,
    "AIPMT 1988 · Preparation Properties And Uses Of Carboxylic Acids",
    "Alkyl groups are electron-releasing (+I); they intensify the negative charge on the carboxylate ion, destabilise it and so lower acid strength.\nMethanoic acid, HCOOH, has no alkyl group and is clearly the strongest ($\\mathrm{p}K_{a}$ 3.75 against 4.76 for ethanoic acid).\nThe +I effect grows from $\\mathrm{CH}_{3}$ to $\\mathrm{C}_{2}\\mathrm{H}_{5}$ to $\\mathrm{C}_{3}\\mathrm{H}_{7}$, giving methanoic $>$ ethanoic $>$ propanoic $>$ butanoic acid."
  ],
  [
    "Which of the following compounds will give a yellow precipitate with iodine and alkali?",
    [
      "Acetophenone",
      "Methyl acetate",
      "Acetamide",
      "2-Hydroxypropane"
    ],
    1,
    "AIPMT 2012 Mains · Tests For Aldehyde And Ketones",
    "Official AIPMT 2012 Mains Answer Key: Multiple correct options (A & D).\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_9749b6795d8e.webp]]"
  ]
];

export const chem26Pyqs: Question[] = buildChapterPyqs('chem-ch26', RAW_PYQS);
