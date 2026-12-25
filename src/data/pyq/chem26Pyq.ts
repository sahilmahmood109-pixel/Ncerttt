import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "Consider the Etard reaction (toluene + CrO₂Cl₂/CS₂, then H₃O⁺ → P). Choose the correct option:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/re-neet-2026_q091_1.svg]]",
    [
      "Compound P (benzaldehyde) is also obtained by hydrogenation of benzoyl chloride with Pd/BaSO₄",
      "With saturated NaHCO₃, P gives brisk effervescence",
      "P is prepared by benzene + anhyd. AlCl₃",
      "With bromine water, P gives a white precipitate"
    ],
    1,
    "RE-NEET 2026 · Method Of Preparation For Aldehydes",
    "Etard oxidation of toluene produces benzaldehyde (P), which is also prepared by Rosenmund reduction of benzoyl chloride using H₂ over Pd–BaSO₄."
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
    "Compound P gives a red-orange precipitate with 2,4-DNP reagent and does not reduce Fehling's reagent. On drastic oxidation with chromic acid, P gives an aromatic carboxylic acid Q. P and Q are:",
    [
      "P = acetophenone, Q = 2-oxo-2-phenylacetic acid",
      "P = p-tolualdehyde, Q = p-toluic acid",
      "P = p-tolualdehyde, Q = terephthalic acid",
      "P = acetophenone, Q = benzoic acid"
    ],
    4,
    "NEET 2026 · Tests For Aldehyde And Ketones",
    "Positive 2,4-DNP confirms a carbonyl group; negative Fehling's confirms a ketone (acetophenone). Drastic oxidation of acetophenone yields benzoic acid (Q)."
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
    "Identify the suitable reagent for the conversion of methyl benzoate to benzaldehyde:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2025_q091_1.svg]]",
    [
      "(i) LiAlH₄, (ii) H₂O",
      "H₂ / Pd–BaSO₄",
      "(i) NaBH₄, (ii) H₂O",
      "(i) DIBAL-H, (ii) H₂O"
    ],
    4,
    "NEET 2025 · Preparation Methods For Both Aldehydes And Ketones",
    "Diisobutylaluminium hydride (DIBAL-H) followed by aqueous workup selectively reduces esters to aldehydes without over-reduction to primary alcohols."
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
    "The major product of the following reaction is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2025_q135_1.svg]]",
    [
      "Diol from double reduction",
      "Diketone",
      "Hydroxy-nitrile (CN unreacted)",
      "5-Hydroxy-5-phenylhexan-2-one (ketone → 3° alcohol, –CN → –COCH₃)"
    ],
    4,
    "NEET 2025 · Chemical Reactions For Aldehydes And Ketones",
    "Excess CH₃MgBr adds once to the ketone (forming a 3° alcohol after H₃O⁺) and once to the nitrile (hydrolyzing the imine intermediate to a methyl ketone, –COCH₃)."
  ],
  [
    "Select the incorrect reaction among the following:",
    [
      "CH₃COCl + H₂O/Δ → CH₃COOH $\\mathrm{CH_3COCl \\xrightarrow{H_2O/\\Delta} CH_3COOH}$",
      "Benzamide + (i) LiAlH₄, (ii) H₂O → Benzoic acid $\\mathrm{PhCONH_2 \\xrightarrow{(i)\\,LiAlH_4\\;(ii)\\,H_2O} PhCOOH}$",
      "Nitration/standard hydrolysis reaction",
      "Propan-1-ol + CrO₃–H₂SO₄ → Propanoic acid $\\mathrm{CH_3CH_2CH_2OH \\xrightarrow{CrO_3\\text{-}H_2SO_4} CH_3CH_2COOH}$"
    ],
    2,
    "NEET 2024 (Re-Examination) · Preparation Properties And Uses Of Carboxylic Acids",
    "LiAlH₄ reduces amides (PhCONH₂) to primary amines (benzylamine, PhCH₂NH₂), not carboxylic acids."
  ],
  [
    "Identify the correct reagents that would bring about the following transformation:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2024_q127_1.svg]]",
    [
      "(i) H₂O/H⁺ (ii) CrO₃",
      "(i) B₂H₆ (ii) H₂O₂/OH⁻ (iii) PCC",
      "(i) B₂H₆ (ii) H₂O₂/OH⁻ (iii) alk. KMnO₄",
      "(i) HBr/peroxide (ii) PCC"
    ],
    2,
    "NEET 2024 · Method Of Preparation For Aldehydes",
    "Hydroboration-oxidation (B₂H₆, then H₂O₂/OH⁻) gives the anti-Markovnikov primary alcohol, which mild oxidant PCC converts selectively to the aldehyde."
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
    "Match List I with List II: A. Alkene → 2 Ketone (reductive ozonolysis), B. Benzene + PhCOCl/AlCl₃ → Benzophenone, C. Cyclohexanol → Cyclohexanone, D. Ethylbenzene → Benzoate. Reagents: I. Anhyd. AlCl₃, II. CrO₃, III. KMnO₄/KOH, Δ, IV. (i) O₃ (ii) Zn-H₂O.",
    [
      "A-IV, B-I, C-III, D-II",
      "A-III, B-I, C-II, D-IV",
      "A-IV, B-I, C-II, D-III",
      "A-I, B-IV, C-II, D-III"
    ],
    3,
    "NEET 2024 · Preparation Properties And Uses Of Carboxylic Acids",
    "Reductive ozonolysis (A-IV), Friedel-Crafts acylation (B-I), CrO₃ oxidation of 2° alcohol to ketone (C-II), and side-chain oxidation with KMnO₄/KOH, Δ (D-III)."
  ],
  [
    "For the given reaction, the major product 'P' is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2024_q139_1.svg]]",
    [
      "Cyclohexanecarbaldehyde",
      "Cyclohexanecarboxylic acid",
      "1,2-Dicyclohexylethane-1,2-diol",
      "1,2-Dicyclohexylethane-1,2-dione"
    ],
    2,
    "NEET 2024 · Preparation Properties And Uses Of Carboxylic Acids",
    "Hot acidic KMnO₄ cleaves the internal C=C double bond oxidatively; each =CH– carbon is oxidized all the way to –COOH, giving cyclohexanecarboxylic acid."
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
    "Identify 'X' in the above reactions:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2023-manipur_q092_1.svg]]",
    [
      "B₂H₆ (diborane) $\\mathrm{B_2H_6}$",
      "LiAlH₄ $\\mathrm{LiAlH_4}$",
      "NaBH₄ $\\mathrm{NaBH_4}$",
      "H₂/Pd $\\mathrm{H_2/Pd}$"
    ],
    1,
    "NEET 2023 Manipur · Preparation Properties And Uses Of Carboxylic Acids",
    "Diborane (B₂H₆) both reduces carboxylic acids cleanly to primary alcohols and carries out hydroboration-oxidation of alkenes to anti-Markovnikov primary alcohols."
  ],
  [
    "The following conversion is known as:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2023-manipur_q094_1.svg]]",
    [
      "Stephen reaction",
      "Gattermann-Koch reaction",
      "Etard reaction",
      "Rosenmund reaction"
    ],
    4,
    "NEET 2023 Manipur · Reactions Involving Aldehydes",
    "Catalytic hydrogenation of benzoyl chloride to benzaldehyde using H₂ over Pd–BaSO₄ is the Rosenmund reduction."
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
    "Identify the product in the following reaction:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2023-manipur_q113_1.svg]]",
    [
      "Cyclobutanecarbonyl bromide",
      "1-Bromocyclobutane-1-carboxylic acid",
      "1-Bromo-1-chlorocyclobutane",
      "Bromocyclobutane"
    ],
    2,
    "NEET 2023 Manipur · Preparation Properties And Uses Of Carboxylic Acids",
    "Substitution with KCN and hydrolysis gives cyclobutanecarboxylic acid. Hell-Volhard-Zelinsky (Br₂/red P, then H₂O) brominates the α-carbon to give 1-bromocyclobutane-1-carboxylic acid."
  ],
  [
    "The major product formed in the following conversion is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2023-manipur_q120_1.svg]]",
    [
      "1-(Prop-1-en-1-yl)cyclopent-1-ene (conjugated diene)",
      "1-Allylcyclopent-1-ene (isolated diene)",
      "2-(Prop-1-en-1-yl)cyclopentanone",
      "3-(Prop-1-en-1-yl)cyclopent-1-ene"
    ],
    1,
    "NEET 2023 Manipur · Chemical Reactions For Aldehydes And Ketones",
    "NaBH₄ reduces both ketone groups to secondary alcohols. Acid-catalyzed dehydration (H₂SO₄, Δ) gives the most stable (most substituted and conjugated) diene: 1-(prop-1-en-1-yl)cyclopent-1-ene."
  ],
  [
    "Identify product\n(A) in the following reaction:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2023_q086_1.svg]]",
    [
      "Both ketones reduced to –CH(OH)CH₃",
      "Both ketones reduced to –CH₂CH₂OH",
      "Both ketones converted to –CH₃",
      "Both –COCH₃ reduced to –CH₂CH₃ (ethyl groups)"
    ],
    4,
    "NEET 2023 · Chemical Reactions For Aldehydes And Ketones",
    "Clemmensen reduction (Zn–Hg / conc. HCl) converts carbonyl groups (C=O) directly to methylene groups (–CH₂–), turning both –COCH₃ groups into –CH₂CH₃."
  ],
  [
    "Complete the following reaction: [C] is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2023_q107_1.svg]]",
    [
      "Cyclohexanecarboxylic acid",
      "Cyclohex-1-ene-1-carbaldehyde",
      "Cyclohex-1-ene-1-carboxylic acid",
      "Cyclohexanol"
    ],
    3,
    "NEET 2023 · Chemical Reactions For Aldehydes And Ketones",
    "Heating cyclohexanone cyanohydrin with concentrated H₂SO₄ simultaneously hydrolyzes –CN to –COOH and dehydrates the tertiary –OH group to form cyclohex-1-ene-1-carboxylic acid."
  ],
  [
    "Identify the major product obtained in the following reaction:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2023_q114_1.svg]]",
    [
      "2-Acetylbenzyl alcohol",
      "2-Acetylbenzoate ion (–CHO oxidized to –COO⁻, ketone intact)",
      "2-(1-Hydroxyethyl)benzoate ion",
      "2-(1-Hydroxyethyl)benzyl alcohol"
    ],
    2,
    "NEET 2023 · Chemical Reactions For Aldehydes And Ketones",
    "Tollens' reagent selectively oxidizes the aldehyde group (–CHO) to carboxylate (–COO⁻) in alkaline medium without affecting the ketone group (–COCH₃)."
  ],
  [
    "Identify the final product [D] obtained in the following sequence of reactions:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2023_q119_1.svg]]",
    [
      "Biphenyl $\\mathrm{C_6H_5-C_6H_5}$",
      "Ethane $\\mathrm{C_2H_6}$",
      "Sodium acetylide $\\mathrm{HC\\equiv C^-Na^+}$",
      "Ethylbenzene $\\mathrm{C_6H_5-CH_2CH_3}$"
    ],
    4,
    "NEET 2023 · Chemical Reactions For Aldehydes And Ketones",
    "CH₃CHO → ethanol [A] → ethene [B] → ethyl bromide [C]. Wurtz-Fittig coupling of C₂H₅Br and bromobenzene with Na/dry ether yields ethylbenzene [D]."
  ],
  [
    "Which of the following reactions is NOT an example of nucleophilic addition-elimination reaction?",
    [
      "Acetaldehyde + NH₃ → imine + H₂O $\\mathrm{CH_3CHO + NH_3 \\to CH_3CH=NH + H_2O}$",
      "Acetaldehyde + NaHSO₃ ⇌ bisulfite adduct $\\mathrm{CH_3CHO + NaHSO_3 \\rightleftharpoons CH_3CH(OH)OSO_2Na}$",
      "Acetaldehyde + NH₂OH → oxime + H₂O $\\mathrm{CH_3CHO + NH_2OH \\to CH_3CH=N-OH + H_2O}$",
      "Acetaldehyde + phenylhydrazine → hydrazone + H₂O $\\mathrm{CH_3CHO + PhNHNH_2 \\to CH_3CH=N-NHPh + H_2O}$"
    ],
    2,
    "NEET 2022 Phase 2 · Chemical Reactions For Aldehydes And Ketones",
    "Reaction of aldehydes with NaHSO₃ is a reversible nucleophilic addition reaction with no elimination of water."
  ],
  [
    "The product formed from the following reaction sequence is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2022-phase-2_q099_1.svg]]",
    [
      "Disubstituted hydroxyethylaniline",
      "N-Ethylaniline $\\mathrm{C_6H_5-NH-CH_2CH_3}$",
      "o-(1-Hydroxyethyl)aniline",
      "p-(1-Hydroxyethyl)aniline"
    ],
    2,
    "NEET 2022 Phase 2 · Chemical Reactions For Aldehydes And Ketones",
    "Acetylation of aniline with Ac₂O/pyridine gives acetanilide (PhNHCOCH₃). Reduction of the amide with LiAlH₄ yields N-ethylaniline (PhNHCH₂CH₃)."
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
    "The incorrect method to synthesize benzaldehyde is:",
    [
      "Benzonitrile + CH₃MgBr, followed by H₃O⁺ $\\mathrm{PhCN \\xrightarrow{(i)\\,CH_3MgBr\\;(ii)\\,H_3O^+} PhCOCH_3}$",
      "Benzoyl chloride + H₂, Pd-BaSO₄ (Rosenmund) $\\mathrm{PhCOCl \\xrightarrow{H_2/Pd\\text{-}BaSO_4} PhCHO}$",
      "Ethyl benzoate + DIBAL-H, followed by H₂O $\\mathrm{PhCOOEt \\xrightarrow{DIBAL\\text{-}H/H_2O} PhCHO}$",
      "Toluene + CrO₂Cl₂, followed by H₃O⁺ in CS₂ (Etard) $\\mathrm{PhCH_3 \\xrightarrow{CrO_2Cl_2/CS_2} PhCHO}$"
    ],
    1,
    "NEET 2022 Phase 2 · Method Of Preparation For Aldehydes",
    "Reacting benzonitrile with CH₃MgBr followed by hydrolysis produces acetophenone (a ketone), not benzaldehyde."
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
    "Which one of the following is NOT formed when acetone reacts with 2-pentanone in the presence of dilute NaOH followed by heating?",
    [
      "4-Methylpent-3-en-2-one (self-aldol of acetone) $\\mathrm{CH_3COCH=C(CH_3)_2}$",
      "4,5-Diethyl / branched C8 enone (invalid C-skeleton) $\\mathrm{CH_3CH_2COC(CH_3)=C(CH_2CH_3)_2}$",
      "4-Methylhept-3-en-2-one (cross-aldol product) $\\mathrm{CH_3COCH=C(CH_3)CH_2CH_2CH_3}$",
      "3,4-Dimethylhex-3-en-2-one (isomer) $\\mathrm{CH_3COC(CH_3)=C(CH_3)CH_2CH_3}$"
    ],
    2,
    "NEET 2022 Phase 1 · Chemical Reactions For Aldehydes And Ketones",
    "The enone shown in option B cannot arise from any self- or cross-aldol condensation of acetone (C₃) and 2-pentanone (C₅)."
  ],
  [
    "What is the IUPAC name of the organic compound formed in the following chemical reaction?\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2021_q107_1.svg]]",
    [
      "2-methylbutan-2-ol",
      "2-methylpropan-2-ol",
      "pentan-2-ol",
      "pentan-3-ol"
    ],
    1,
    "NEET 2021 · Chemical Reactions For Aldehydes And Ketones",
    "Addition of ethylmagnesium bromide (C₂H₅MgBr) to acetone followed by acidic hydrolysis gives a tertiary alcohol: (CH₃)₂C(OH)CH₂CH₃, whose IUPAC name is 2-methylbutan-2-ol."
  ],
  [
    "Consider the given reaction and identify the missing reagent/chemical.\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2021_q109_1.svg]]",
    [
      "DIBAL-H",
      "B₂H₆",
      "Red Phosphorus",
      "CaO"
    ],
    4,
    "NEET 2021 · Chemical Reactions For Aldehydes And Ketones",
    "Sodium propanoate heated with soda-lime (NaOH + CaO) undergoes decarboxylation to give ethane and Na₂CO₃."
  ],
  [
    "Match List-I with List-II: (a) Benzene + CO, HCl (Anhyd. AlCl₃/CuCl), (b) R–CO–CH₃ + NaOX, (c) R–CH₂OH + R'COOH (conc. H₂SO₄), (d) R–CH₂COOH + (i) X₂/Red P, (ii) H₂O. List-II: (1) HVZ, (2) Gattermann-Koch, (3) Haloform, (4) Esterification.",
    [
      "(a)-(ii), (b)-(iii), (c)-(iv), (d)-(i)",
      "(a)-(iv), (b)-(i), (c)-(ii), (d)-(iii)",
      "(a)-(iii), (b)-(ii), (c)-(i), (d)-(iv)",
      "(a)-(i), (b)-(iv), (c)-(iii), (d)-(ii)"
    ],
    1,
    "NEET 2021 · Preparation Properties And Uses Of Carboxylic Acids",
    "Gattermann-Koch formylation = (a)-(ii); Haloform reaction = (b)-(iii); Fischer esterification = (c)-(iv); Hell-Volhard-Zelinsky (HVZ) = (d)-(i)."
  ],
  [
    "The intermediate compound 'X' in the following chemical reaction is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2021_q112_1.svg]]",
    [
      "Chromium complex $\\mathrm{C_6H_5CH(OCrOHCl_2)_2}$",
      "Benzylidene diacetate $\\mathrm{C_6H_5CH(OCOCH_3)_2}$",
      "Benzal chloride $\\mathrm{C_6H_5CHCl_2}$",
      "Benzyl chloride $\\mathrm{C_6H_5CH_2Cl}$"
    ],
    1,
    "NEET 2021 · Preparation Methods For Both Aldehydes And Ketones",
    "In the Etard reaction, chromyl chloride (CrO₂Cl₂) oxidizes the methyl group of toluene to form a brown chromium complex intermediate C₆H₅CH(OCrOHCl₂)₂, which hydrolyzes to benzaldehyde."
  ],
  [
    "The product formed in the following chemical reaction is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2021_q113_1.svg]]",
    [
      "Both ketone and ester reduced (hemiacetal)",
      "Only ester reduced to –CH₂CH₂OH",
      "Ketone reduced and ester reduced to 2° alcohol",
      "Only ring ketone reduced to –OH; ester –CH₂COOCH₃ intact"
    ],
    4,
    "NEET 2021 · Chemical Reactions For Aldehydes And Ketones",
    "NaBH₄ is a mild reducing agent that selectively reduces aldehydes and ketones to alcohols while leaving ester groups untouched."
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
    "Which of the following acids will form (a) an anhydride on heating and (b) an acid imide on strong heating with ammonia?",
    [
      "3-Hydroxybenzoic acid $\\mathrm{3\\text{-}OH\\text{-}C_6H_4COOH}$",
      "Phthalic acid (benzene-1,2-dicarboxylic acid) $\\mathrm{1,2\\text{-}C_6H_4(COOH)_2}$",
      "Isophthalic acid (benzene-1,3-dicarboxylic acid) $\\mathrm{1,3\\text{-}C_6H_4(COOH)_2}$",
      "Terephthalic acid (benzene-1,4-dicarboxylic acid) $\\mathrm{1,4\\text{-}C_6H_4(COOH)_2}$"
    ],
    2,
    "NEET 2020 Phase 2 · Preparation Properties And Uses Of Carboxylic Acids",
    "Ortho-dicarboxylic acids (phthalic acid) readily undergo intramolecular dehydration to form phthalic anhydride and with NH₃ on strong heating form phthalimide."
  ],
  [
    "Identify compound X in the following sequence of reactions:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2020-phase-1_q109_1.svg]]",
    [
      "Benzyl chloride $\\mathrm{C_6H_5CH_2Cl}$",
      "Benzal chloride $\\mathrm{C_6H_5CHCl_2}$",
      "Benzotrichloride (missing H typo) $\\mathrm{C_6H_5CCl_2}$",
      "Chlorobenzene $\\mathrm{C_6H_5Cl}$"
    ],
    2,
    "NEET 2020 Phase 1 · Preparation Methods For Both Aldehydes And Ketones",
    "Free-radical chlorination of toluene yields benzal chloride (C₆H₅CHCl₂, X), which on hydrolysis with water at 373 K gives benzaldehyde (industrial method)."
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
    "The reaction that does not give benzoic acid as the major product is:",
    [
      "Benzyl alcohol + KMnO₄/H⁺\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2019-odisha_q080_opt1.svg]]",
      "Benzyl alcohol + K₂Cr₂O₇\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2019-odisha_q080_opt2.svg]]",
      "Acetophenone + (i) NaOCl, (ii) H₃O⁺\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2019-odisha_q080_opt3.svg]]",
      "Benzyl alcohol + PCC\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2019-odisha_q080_opt4.svg]]"
    ],
    4,
    "NEET 2019 (Odisha) · Preparation Properties And Uses Of Carboxylic Acids",
    "Pyridinium chlorochromate (PCC) is a mild oxidizing agent that stops at the aldehyde stage, converting benzyl alcohol to benzaldehyde rather than benzoic acid."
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
      "2-Cyclohexylidenecyclohexanone\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2017_q098_opt1.svg]]",
      "2-Cyclohexylcyclohexanol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2017_q098_opt2.svg]]",
      "Diketone coupling product\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2017_q098_opt3.svg]]",
      "2-(2-Hydroxycyclohexyl)cyclohexanone\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2017_q098_opt4.svg]]"
    ],
    1,
    "NEET 2017 · Preparation Methods For Both Aldehydes And Ketones",
    "Self-aldol addition of two cyclohexanone molecules followed by dehydration on heating forms the α,β-unsaturated ketone 2-cyclohexylidenecyclohexanone."
  ],
  [
    "Consider the given reactions. Identify A, X, Y and Z.\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2017_q099_1.svg]]",
    [
      "A-Methoxymethane, X-Ethanol, Y-Ethanoic acid, Z-Semicarbazide.",
      "A-Ethanal, X-Ethanol, Y-But-2-enal, Z-Semicarbazone.",
      "A-Ethanol, X-Acetaldehyde, Y-Butanone, Z-Hydrazone.",
      "A-Methoxymethane, X-Ethanoic acid, Y-Acetate ion, Z-Hydrazine."
    ],
    2,
    "NEET 2017 · Chemical Reactions For Aldehydes And Ketones",
    "Dehydrogenation of ethanol (X) over Cu at 573 K gives ethanal (A), which gives a silver mirror with Tollens' reagent, condenses to but-2-enal (Y) on heating with OH⁻, and forms semicarbazone (Z) with semicarbazide."
  ],
  [
    "The correct order of strengths of the carboxylic acids is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q096_1.svg]]",
    [
      "I > II > III",
      "II > III > I",
      "III > II > I",
      "II > I > III"
    ],
    2,
    "NEET 2016 Phase 2 · Preparation Properties And Uses Of Carboxylic Acids",
    "The electronegative ring oxygen exerts a -I effect that stabilizes the carboxylate ion. Because the inductive effect weakens with distance, (II) (oxygen closer) > (III) > (I) (no oxygen)."
  ],
  [
    "The correct structure of the product 'A' formed in the reaction is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q097_1.svg]]",
    [
      "Cyclohex-2-en-1-ol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q097_opt1.svg]]",
      "Cyclohexanone\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q097_opt2.svg]]",
      "Cyclohex-3-en-1-ol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q097_opt3.svg]]",
      "Cyclohexanol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-2_q097_opt4.svg]]"
    ],
    2,
    "NEET 2016 Phase 2 · Tests For Aldehyde And Ketones",
    "Mild catalytic hydrogenation (H₂, 1 atm, Pd/C) selectively reduces the conjugated C=C double bond while leaving the C=O carbonyl intact, giving cyclohexanone."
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
    "Which one of the following phenyl acetate esters gets hydrolysed most easily under alkaline conditions?",
    [
      "p-Methoxyphenyl acetate\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015_q094_opt1.svg]]",
      "Phenyl acetate\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015_q094_opt2.svg]]",
      "p-Chlorophenyl acetate\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015_q094_opt3.svg]]",
      "p-Nitrophenyl acetate\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015_q094_opt4.svg]]"
    ],
    4,
    "AIPMT 2015 · Preparation Properties And Uses Of Carboxylic Acids",
    "The strongly electron-withdrawing –NO₂ group stabilizes the departing p-nitrophenoxide ion, making p-nitrophenyl acetate hydrolyse fastest in base."
  ],
  [
    "Treatment of cyclopentanone with methyl lithium gives which of the following species?\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015-cancelled-paper_q087_1.svg]]",
    [
      "Cyclopentanonyl radical",
      "Cyclopentanonyl biradical",
      "Cyclopentanonyl anion",
      "Cyclopentanonyl cation"
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Chemical Reactions For Aldehydes And Ketones",
    "Methyl lithium acts as a strong base here (official key), abstracting an α-proton from cyclopentanone to generate the enolate / cyclopentanonyl anion (option C)."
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
      "Benzaldehyde\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2014_q107_opt1.svg]]",
      "Acetophenone\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2014_q107_opt2.svg]]",
      "p-Tolualdehyde\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2014_q107_opt3.svg]]",
      "p-Nitrobenzaldehyde\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2014_q107_opt4.svg]]"
    ],
    4,
    "AIPMT 2014 · Reactions Involving Aldehydes",
    "Electron-withdrawing –NO₂ at the para position increases the partial positive charge on the aldehyde carbonyl carbon, making p-nitrobenzaldehyde most reactive toward nucleophilic addition."
  ],
  [
    "Which reaction CANNOT be used to prepare benzaldehyde?",
    [
      "Benzene + CO + HCl (anhyd. AlCl₃) [Gattermann–Koch]\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2013_q096_opt1.svg]]",
      "Benzoic acid + Zn/Hg + conc. HCl [Clemmensen]\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2013_q096_opt2.svg]]",
      "Toluene + CrO₂Cl₂ in CS₂, then H₃O⁺ [Étard]\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2013_q096_opt3.svg]]",
      "Benzoyl chloride + H₂ / Pd–BaSO₄ [Rosenmund]\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2013_q096_opt4.svg]]"
    ],
    2,
    "NEET 2013 · Preparation Properties And Uses Of Carboxylic Acids",
    "Clemmensen reduction (Zn/Hg + conc. HCl) reduces aldehydes and ketones to alkanes, NOT carboxylic acids to aldehydes. A, C, and D are all classic benzaldehyde syntheses."
  ],
  [
    "The order of stability of the following tautomeric forms of acetylacetone is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2013_q097_1.svg]]",
    [
      "$\\text{II} > \\text{I} > \\text{III}$",
      "$\\text{II} > \\text{III} > \\text{I}$",
      "$\\text{I} > \\text{II} > \\text{III}$",
      "$\\text{III} > \\text{II} > \\text{I}$"
    ],
    4,
    "NEET 2013 · Chemical Reactions For Aldehydes And Ketones",
    "Enol form III is most stable due to extended conjugation AND intramolecular 6-membered H-bonding. Diketone II is more stable than non-conjugated enol I: III > II > I."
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
    "Consider the following Rosenmund reduction. The product A is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2012-mains_q065_1.svg]]",
    [
      "$\\text{C}_6\\text{H}_5\\text{CHO}$",
      "$\\text{C}_6\\text{H}_5\\text{OH}$",
      "$\\text{C}_6\\text{H}_5\\text{COCH}_3$",
      "$\\text{C}_6\\text{H}_5\\text{Cl}$"
    ],
    1,
    "AIPMT 2012 Mains · Chemical Reactions For Aldehydes And Ketones",
    "Benzoyl chloride undergoes selective hydrogenation over poisoned Pd–BaSO₄ catalyst (Rosenmund reduction) to yield benzaldehyde (C₆H₅CHO)."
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
    "Predict the products in the given Cannizzaro reaction:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2012-prelims_q113_1.svg]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2012-prelims_q113_opt1.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2012-prelims_q113_opt2.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2012-prelims_q113_opt3.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2012-prelims_q113_opt4.svg]]"
    ],
    3,
    "AIPMT 2012 Prelims · Chemical Reactions For Aldehydes And Ketones",
    "m-Chlorobenzaldehyde lacks α-hydrogens, so 50% KOH triggers Cannizzaro disproportionation to m-chlorobenzyl alcohol and m-chlorobenzoate ion (option C)."
  ],
  [
    "Acetone is treated with excess of ethanol in the presence of dry HCl gas. The product obtained is:",
    [
      "$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COCH}_3$",
      "$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COCH}_2\\text{CH}_2\\text{CH}_3$",
      "Hemiketal\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2012-prelims_q114_opt3.svg]]",
      "Ketal (2,2-diethoxypropane)\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2012-prelims_q114_opt4.svg]]"
    ],
    4,
    "AIPMT 2012 Prelims · Tests For Aldehyde And Ketones",
    "Ketones react with excess alcohol under dry HCl catalysis to form a geminal dialkoxy compound called a ketal: (CH₃)₂C(OC₂H₅)₂ (option D)."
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
    "What is the order of reactivity of phenyl magnesium bromide (PhMgBr) with the following carbonyl compounds?\n\n$$\\text{I: CH}_3\\text{CHO}\\qquad \\text{II: (CH}_3)_2\\text{C}=\\text{O}\\qquad \\text{III: Ph}_2\\text{C}=\\text{O}$$",
    [
      "$\\text{III} > \\text{II} > \\text{I}$",
      "$\\text{II} > \\text{I} > \\text{III}$",
      "$\\text{I} > \\text{III} > \\text{II}$",
      "$\\text{I} > \\text{II} > \\text{III}$"
    ],
    4,
    "AIPMT 2011 Mains · Chemical Reactions For Aldehydes And Ketones",
    "Nucleophilic addition by PhMgBr decreases with increasing steric hindrance and electron donation: ethanal (I) > acetone (II) > benzophenone (III)."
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
    "Which one of the following is a nucleophilic substitution reaction?",
    [
      "$\\text{CH}_3\\text{CH}=\\text{CH}_2 + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{CH}_3\\text{CH(OH)CH}_3$",
      "$\\text{RCHO} + \\text{R}'\\text{MgX} \\longrightarrow \\text{RCH(OH)R}'$",
      "$(\\text{CH}_3)_2\\text{CHCH}_2\\text{Br} + \\text{NH}_3 \\longrightarrow (\\text{CH}_3)_2\\text{CHCH}_2\\text{NH}_2$",
      "$\\text{CH}_3\\text{CHO} + \\text{HCN} \\longrightarrow \\text{CH}_3\\text{CH(OH)CN}$"
    ],
    3,
    "AIPMT 2011 Prelims · Chemical Reactions For Aldehydes And Ketones",
    "In option C, the nucleophile NH₃ substitutes the leaving group Br⁻ on the alkyl halide (nucleophilic substitution). A is electrophilic addition; B and D are nucleophilic additions."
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
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-mains_q073_opt1.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-mains_q073_opt2.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-mains_q073_opt3.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-mains_q073_opt4.svg]]"
    ],
    3,
    "AIPMT 2010 Mains · Chemical Reactions For Aldehydes And Ketones",
    "β-Hydroxy ketones (aldol products, option C) readily lose H₂O to form a thermodynamically stabilized α,β-unsaturated ketone conjugated with the carbonyl group."
  ],
  [
    "In the set of reactions shown below, ethylbenzene yielded a product D. Product D would be:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q110_1.svg]]",
    [
      "$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CH(Br)COOC}_2\\text{H}_5$",
      "2,4-dibromophenylacetate\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q110_opt2.svg]]",
      "m-ethoxybenzoic acid\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q110_opt3.svg]]",
      "ethyl m-bromobenzoate\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q110_opt4.svg]]"
    ],
    4,
    "AIPMT 2010 Prelims · Preparation Properties And Uses Of Carboxylic Acids",
    "Ethylbenzene → benzoic acid (B, KMnO₄) → m-bromobenzoic acid (C, –COOH is meta-directing) → ethyl m-bromobenzoate (D, Fischer esterification)."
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
    "Which one of the following on treatment with 50% aqueous sodium hydroxide yields the corresponding alcohol and acid?",
    [
      "$\\text{C}_6\\text{H}_5\\text{CHO}$",
      "$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CHO}$",
      "$\\text{CH}_3\\text{COCH}_3$",
      "$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CHO}$"
    ],
    1,
    "AIPMT 2007 · Chemical Reactions For Aldehydes And Ketones",
    "Benzaldehyde (C₆H₅CHO) has no α-hydrogen, so with 50% aqueous NaOH it undergoes Cannizzaro disproportionation to yield benzyl alcohol and sodium benzoate."
  ],
  [
    "Consider the following compounds. The correct decreasing order of their reactivity towards hydrolysis is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2007_q107_1.svg]]",
    [
      "$\\text{(i)} > \\text{(ii)} > \\text{(iii)} > \\text{(iv)}$",
      "$\\text{(iv)} > \\text{(ii)} > \\text{(i)} > \\text{(iii)}$",
      "$\\text{(ii)} > \\text{(iv)} > \\text{(i)} > \\text{(iii)}$",
      "$\\text{(ii)} > \\text{(iv)} > \\text{(iii)} > \\text{(i)}$"
    ],
    3,
    "AIPMT 2007 · Chemical Reactions For Aldehydes And Ketones",
    "Electron-withdrawing groups increase the electrophilicity of the acyl carbon toward nucleophilic hydrolysis (–NO₂ > –CHO > –H > –CH₃): (ii) > (iv) > (i) > (iii)."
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
    "Nucleophilic addition reaction will be most favoured in:",
    [
      "$\\text{CH}_3\\text{CHO}$",
      "$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COCH}_3$",
      "$(\\text{CH}_3)_2\\text{C}=\\text{O}$",
      "$\\text{CH}_3\\text{CH}_2\\text{CHO}$"
    ],
    1,
    "AIPMT 2006 · Chemical Reactions For Aldehydes And Ketones",
    "Aldehydes are more reactive than ketones toward nucleophilic addition due to less steric hindrance and weaker +I effect. Ethanal (CH₃CHO) is smaller and more electrophilic than propanal (CH₃CH₂CHO)."
  ],
  [
    "In the set of reactions shown below, propionic acid yielded a compound D. The structure of D would be:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2006_q107_1.svg]]",
    [
      "$\\text{CH}_3\\text{CH}_2\\text{NH}_2$",
      "$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NH}_2$",
      "$\\text{CH}_3\\text{CH}_2\\text{CONH}_2$",
      "$\\text{CH}_3\\text{CH}_2\\text{NHCH}_3$"
    ],
    1,
    "AIPMT 2006 · Preparation Properties And Uses Of Carboxylic Acids",
    "CH₃CH₂COOH → CH₃CH₂COCl\n(B) → CH₃CH₂CONH₂\n(C) → CH₃CH₂NH₂ (D, Hofmann bromamide degradation drops one carbon)."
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
    "The major organic product formed from the following reaction is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2005_q105_1.svg]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2005_q105_opt1.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2005_q105_opt2.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2005_q105_opt3.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2005_q105_opt4.svg]]"
    ],
    2,
    "AIPMT 2005 · Chemical Reactions For Aldehydes And Ketones",
    "3-methylbutan-2-one condenses with CH₃NH₂ to form an imine (Schiff base), which LiAlH₄ reduces to the secondary amine N,3-dimethylbutan-2-amine (option B)."
  ],
  [
    "In the set of reactions shown below, acetic acid yielded a product D. The structure of D would be:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2005_q106_1.svg]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2005_q106_opt1.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2005_q106_opt2.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2005_q106_opt3.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2005_q106_opt4.svg]]"
    ],
    4,
    "AIPMT 2005 · Preparation Properties And Uses Of Carboxylic Acids",
    "CH₃COOH → CH₃COCl\n(A) → acetophenone\n(B) → acetophenone cyanohydrin\n(C) → 2-hydroxy-2-phenylpropanoic acid (D, option D) after complete nitrile hydrolysis."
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
    "When m-chlorobenzaldehyde is treated with 50% KOH solution, the product(s) obtained is (are):",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2003_q112_opt1.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2003_q112_opt2.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2003_q112_opt3.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2003_q112_opt4.svg]]"
    ],
    2,
    "AIPMT 2003 · Chemical Reactions For Aldehydes And Ketones",
    "Having no α-hydrogen, m-chlorobenzaldehyde undergoes Cannizzaro disproportionation with concentrated KOH to yield m-chlorobenzoate ion and m-chlorobenzyl alcohol."
  ],
  [
    "A and B in the following reaction sequence are:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2003_q113_1.svg]]",
    [
      "$A = \\text{RR}'\\text{C(OH)COOH},\\ B = \\text{NH}_3$",
      "$A = \\text{RR}'\\text{C(OH)CN},\\ B = \\text{H}_3\\text{O}^+$",
      "$A = \\text{RR}'\\text{CH}_2\\text{CN},\\ B = \\text{NaOH}$",
      "$A = \\text{RR}'\\text{C(OH)CN},\\ B = \\text{LiAlH}_4$"
    ],
    4,
    "AIPMT 2003 · Chemical Reactions For Aldehydes And Ketones",
    "Addition of HCN/KCN to a ketone forms a cyanohydrin RR'C(OH)CN (A), which reduces with LiAlH₄\n(B) to the β-amino alcohol RR'C(OH)CH₂NH₂."
  ],
  [
    "In the set of reactions given below, acetic acid yielded a product C. Product C would be:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2003_q114_1.svg]]",
    [
      "$\\text{CH}_3\\text{CH(OH)C}_2\\text{H}_5$",
      "$\\text{CH}_3\\text{COC}_6\\text{H}_5$",
      "$\\text{CH}_3\\text{CH(OH)C}_6\\text{H}_5$",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2003_q114_opt4.svg]]"
    ],
    4,
    "AIPMT 2003 · Preparation Properties And Uses Of Carboxylic Acids",
    "CH₃COOH → CH₃COCl\n(A) → acetophenone, CH₃COC₆H₅ (B, Friedel–Crafts acylation) → 2-phenylbutan-2-ol, CH₃C(OH)(C₂H₅)C₆H₅ (C, Grignard addition)."
  ],
  [
    "In the reaction shown below, the product P is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2002_q110_1.svg]]",
    [
      "Benzaldehyde\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2002_q110_opt1.svg]]",
      "Benzoic acid\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2002_q110_opt2.svg]]",
      "Phenol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2002_q110_opt3.svg]]",
      "Benzophenone\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2002_q110_opt4.svg]]"
    ],
    2,
    "AIPMT 2002 · Preparation Properties And Uses Of Carboxylic Acids",
    "Phenylmagnesium bromide (Grignard reagent) undergoes nucleophilic addition to CO₂ followed by acidic hydrolysis to yield benzoic acid (C₆H₅COOH)."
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
    "In the Rosenmund reduction shown below, the product P is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2002_q117_1.svg]]",
    [
      "$\\text{RCH}_2\\text{OH}$",
      "$\\text{RCOOH}$",
      "$\\text{RCHO}$",
      "$\\text{RCH}_3$"
    ],
    3,
    "AIPMT 2002 · Chemical Reactions For Aldehydes And Ketones",
    "Acyl chlorides are selectively reduced to aldehydes (RCHO) by H₂ over poisoned Pd/BaSO₄ catalyst (Rosenmund reduction)."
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
    "Polarisation in acrolein (propenal) can be described as:",
    [
      "$\\overset{+\\delta}{\\text{CH}}_2 = \\text{CH} - \\overset{+\\delta}{\\text{CHO}}$",
      "$\\overset{-\\delta}{\\text{CH}}_2 = \\text{CH} - \\overset{+\\delta}{\\text{CHO}}$",
      "$\\overset{-\\delta}{\\text{CH}}_2 - \\text{CH} = \\overset{+\\delta}{\\text{CHO}}$",
      "$\\overset{+\\delta}{\\text{CH}}_2 = \\text{CH} - \\overset{-\\delta}{\\text{CHO}}$"
    ],
    4,
    "AIPMT 2000 · Reactions Involving Aldehydes",
    "Due to the electron-withdrawing −CHO group (−M effect), electron density shifts toward the aldehyde end, creating +δ on the terminal CH₂ carbon and −δ on the CHO group."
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
    "Which one of the following products is formed when adipic acid is heated?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-1995_q096_opt1.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-1995_q096_opt2.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-1995_q096_opt3.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-1995_q096_opt4.svg]]"
    ],
    4,
    "AIPMT 1995 · Preparation Properties And Uses Of Carboxylic Acids",
    "According to Blanc's rule, heating a 1,6-dicarboxylic acid (adipic acid) yields a cyclic five-membered ketone (cyclopentanone) with loss of H₂O and CO₂."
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
    "The given compound can be obtained by treating 3 molecules of acetone (CH₃COCH₃) with conc. H₂SO₄ or passing propyne (CH₃C≡CH) through a red-hot iron tube. The compound is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/chem_q002_1.svg]]",
    [
      "Phorone",
      "Mesityl oxide",
      "Diacetone alcohol",
      "Mesitylene"
    ],
    4,
    "AIPMT 1989 · Chemical Reactions For Aldehydes And Ketones",
    "1,3,5-Trimethylbenzene is commonly known as mesitylene."
  ],
  [
    "The polymer shown below is a white solid obtained when formaldehyde is allowed to stand. It is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-1989_q091_1.svg]]",
    [
      "Trioxane",
      "Formose",
      "Paraformaldehyde",
      "Metaldehyde"
    ],
    1,
    "AIPMT 1989 · Reactions Involving Aldehydes",
    "The cyclic trimer of formaldehyde (1,3,5-trioxane) contains three –CH₂–O– units in a six-membered ring."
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
