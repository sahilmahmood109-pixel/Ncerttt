import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "$\\text{ One of the products formed in the following reaction is }$\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_00b158afd4ef.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_f06eb9aa7b05.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_c83af5702762.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_9b0f1824305e.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_41b965311370.webp]]"
    ],
    1,
    "RE-NEET 2026 · Aliphatic Amines",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_bf53cb8300a7.webp]]\n$\\text{ Grignard reagents react with amines to extract proton and convert into corresponding hydrocarbon. }$"
  ],
  [
    "Given below are two statements:\nStatement-I : Oxidation of p-nitrotoluene with acidic $\\mathrm{KMnO}_{4}$ gives an acid that is stronger than benzoic acid.\nStatement-II : Reduction of p-nitrotoluene with $\\mathrm{Sn}/\\mathrm{HCl}$ followed by neutralization gives an amine that is more basic than aniline.\nIn light of the above statements, choose the most appropriate answer from the options given below.",
    [
      "Statement-I is incorrect but Statement-II is correct",
      "Both Statement-I and Statement-II are correct",
      "Both Statement-I and Statement-II are incorrect",
      "Statement-I is correct but Statement-II is incorrect"
    ],
    2,
    "RE-NEET 2026 · Aromatic Amines",
    "$\\text{ Oxidation of p-nitrotoluene with acidic }\\mathrm{KMnO}_{4}\\ \\text{ converts into p-nitrobenzoic acid. }$\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_c051c9e83112.webp]]\n\n$\\text{ because of -I effect and -M effect, making p -nitrobenzoic acid as stronger acid than benzoic acid. }$\nReduction of p-nitrotoluene with $\\mathrm{Sn}/\\mathrm{HCl}$ followed by neutralization reduces the ( $-\\mathrm{NO}_{2}$ ) to an amino group ( $-\\mathrm{NH}_{2}$ ), forming p-toluidine.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_f1f162bd74d5.webp]]\n\n$\\text{ i.e., }\\mathrm{p}\\text{-methylaniline is more basic than aniline due to the }\\ +\\mathrm{I}\\text{ effect and hyperconjugation. }$"
  ],
  [
    "Select the reagents that reduce nitriles to primary amines.\nA. (i) $\\mathrm{LiAlH}_{4}$; (ii) $\\mathrm{H}_{2}\\mathrm{O}$\nB. $\\mathrm{Sn}+\\mathrm{HCl}$\nC. $\\mathrm{H}_{2}/\\mathrm{Ni}$\nD. $\\mathrm{Na}(\\mathrm{Hg}\\ )/\\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ \\mathrm{OH}$\nE. $\\mathrm{Br}_{2}/\\mathrm{aq}.\\mathrm{NaOH}$\nChoose the correct answer from the options given below.",
    [
      "B, D and E only",
      "A, C and D only",
      "A, D and E only",
      "A, B and C only"
    ],
    2,
    "NEET 2026 · Aliphatic Amines",
    "• $\\mathrm{R}-\\mathrm{CN}\\ \\overset{\\mathrm{Na}(\\mathrm{Hg}\\ )/\\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ \\mathrm{OH}}{\\rightarrow \\leftarrow }\\ \\mathrm{R}-\\mathrm{CH}_{2}\\ -\\mathrm{NH}_{2}$\n\n• $\\mathrm{R}-\\mathrm{CN}\\ \\overset{\\text{ (i) }\\mathrm{LiAlH}_{4}}{\\underset{\\text{ (ii) }\\mathrm{H}_{2}\\ \\mathrm{O}}{\\rightarrow \\leftarrow }}\\ \\mathrm{R}-\\mathrm{CH}_{2}\\ -\\mathrm{NH}_{2}$\n\n• $\\mathrm{R}-\\mathrm{CN}\\ \\overset{\\mathrm{Sn}+\\mathrm{HCl}}{\\rightarrow \\leftarrow }\\ \\mathrm{R}-\\mathrm{CHO}$\n\n• $\\mathrm{R}-\\mathrm{CN}\\ \\overset{\\mathrm{H}_{2}/\\mathrm{Ni}}{\\rightarrow \\leftarrow }\\ \\mathrm{R}-\\mathrm{CH}_{2}\\ -\\mathrm{NH}_{2}$"
  ],
  [
    "The reactions C₂H₅Cl + X → Z and C₂H₅CONH₂ → (Br₂, NaOH) Y → (CHCl₃/alc. KOH, Δ) Z give the same foul-smelling product Z. X and Z are:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2026_q105_1.svg]]",
    [
      "X = AgCN; Z = C₂H₅NC $X=\\mathrm{AgCN};\\; Z=\\mathrm{C_2H_5NC}$",
      "X = KCN; Z = C₂H₅CN $X=\\mathrm{KCN};\\; Z=\\mathrm{C_2H_5CN}$",
      "X = AgCN; Z = C₂H₅CN $X=\\mathrm{AgCN};\\; Z=\\mathrm{C_2H_5CN}$",
      "X = KCN; Z = C₂H₅NC $X=\\mathrm{KCN};\\; Z=\\mathrm{C_2H_5NC}$"
    ],
    1,
    "NEET 2026 · Aliphatic Amines",
    "Hofmann bromamide gives ethylamine (Y), and carbylamine reaction gives foul-smelling ethyl isocyanide (C₂H₅NC, Z). Isocyanides are also formed directly from alkyl halides with covalent AgCN (X)."
  ],
  [
    "Two products X and Y (o-nitrotoluene and p-nitrotoluene) are formed in the given reaction sequence. The suitable method for separating X and Y is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2026_q115_1.svg]]",
    [
      "Fractional distillation",
      "Sublimation",
      "Differential extraction",
      "Continuous extraction"
    ],
    1,
    "NEET 2026 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "o-Nitrotoluene and p-nitrotoluene are miscible liquids with close but distinct boiling points, so they are separated by fractional distillation."
  ],
  [
    "The major product Z formed in the following sequence of reactions is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2026_q130_1.svg]]",
    [
      "Nitroethane $\\mathrm{C_2H_5NO_2}$",
      "Ethyldiazohydroxide $\\mathrm{C_2H_5N=N-OH}$",
      "Ethanol $\\mathrm{C_2H_5OH}$",
      "Ethylamine $\\mathrm{C_2H_5NH_2}$"
    ],
    3,
    "NEET 2026 · Aliphatic Amines",
    "C₂H₆ → C₂H₅Cl (X) → C₂H₅NH₂ (Y). Reaction of ethylamine with HNO₂ (NaNO₂/HCl) and H₂O yields ethanol (Z)."
  ],
  [
    "The correct order of decreasing basic strength of the given amines is:",
    [
      "N -ethylethanamine > ethanamine > N-methylaniline > benzenamine",
      "benzenamine $>$ ethanamine $>\\mathrm{N}$-methylaniline $>\\mathrm{N}$-ethylethanamine",
      "N -methylaniline > benzenamine > ethanamine > N-ethylethanamine",
      "N-ethylethanamine > ethanamine > benzenamine > N-methylaniline"
    ],
    1,
    "NEET 2025 · Aliphatic Amines",
    "Lower is the value of $\\mathrm{pK}_{\\mathrm{b}}$, higher is the basicity\nAlso aliphatic amines are stronger bases than aromatic amines.\npKb : Benzenamine > N-Methylaniline > Ethanamine > N-Ethylethanamine\nBasic strength : N-Ethylethanamine > Ethanamine > N-Methylaniline > Benzenamine"
  ],
  [
    "Given below are two statements :\nStatement-I : Benzenediazonium salt is prepared by the reaction of aniline with nitrous acid at $273-278\\ \\text{ }\\mathrm{K}$. It decomposes easily in the dry state.\nStatement-II : Insertion of iodine into the benzene ring is difficult and hence iodobenzene is prepared through the reaction of benzenediazonium salt with KI.\nIn the light of the above statements, choose the most appropriate answer from the options given below:",
    [
      "Statement I is correct but Statement II is incorrect",
      "Statement I is incorrect but Statement II is correct",
      "Both Statement I and Statement II are correct",
      "Both Statement I and Statement II are incorrect"
    ],
    3,
    "NEET 2025 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Benzene diazonium chloride is prepared by the reaction of aniline with nitrous acid at 273-278 K .\nNitrous acid is produced in the reaction mixture by reaction of $\\mathrm{NaNO}_{2}$ with HCl.\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{NH}_{2}\\ +\\mathrm{NaNO}_{2}\\ +2\\mathrm{HCl}\\ \\overset{273-278\\ \\text{ }\\mathrm{K}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ N{^{+}_{2}}^{+}\\ \\bar{\\mathrm{Cl}}\\ +\\mathrm{NaCl}\\ +2\\mathrm{H}_{2}\\ \\mathrm{O}$\nBenzene diazonium chloride decomposes easily in the dry state\nlodobenzene is prepared by shaking benzene diazonium salt with KI because direct insertion of iodine into benzene ring is difficult\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_462ac07cee37.webp]]"
  ],
  [
    "The major product X formed in the following reaction sequence is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2024-re-examination_q106_1.svg]]",
    [
      "1-Chloro-4-ethyl-2-iodobenzene",
      "1-Chloro-4-ethyl-3-iodobenzene",
      "2-Chloro-1-ethyl-4-iodobenzene",
      "3-Chloro-1-ethyl-4-iodobenzene"
    ],
    3,
    "NEET 2024 (Re-Examination) · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Both –C₂H₅ (ortho-para) and –NO₂ (meta) direct Cl⁺ ortho to –C₂H₅. Reduction (Sn/HCl), diazotization, and KI convert –NO₂ to –I, yielding 2-chloro-1-ethyl-4-iodobenzene."
  ],
  [
    "The major product D formed in the following reaction sequence is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2024-re-examination_q123_1.svg]]",
    [
      "Ethanal $\\mathrm{CH_3CHO}$",
      "Acetamide $\\mathrm{CH_3CONH_2}$",
      "Ethanol $\\mathrm{CH_3CH_2OH}$",
      "Chloroethane $\\mathrm{CH_3CH_2Cl}$"
    ],
    3,
    "NEET 2024 (Re-Examination) · Aliphatic Amines",
    "CH₃OH → CH₃Cl\n(A) → CH₃CN\n(B) → CH₃CH₂NH₂ (C). Reaction of ethylamine with HNO₂ (NaNO₂ + HCl) followed by H₂O yields ethanol (D)."
  ],
  [
    "The compound that does not undergo Friedel-Crafts alkylation reaction but gives a positive carbylamine test\nis :",
    [
      "Aniline",
      "Pyridine",
      "N-methylaniline",
      "Triethylamine"
    ],
    1,
    "NEET 2024 (Re-Examination) · Aromatic Amines",
    "For positive carbylamine test, there must be the presence of primary amine.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_006d1a810adb.webp]]"
  ],
  [
    "Given below are two statements:\nStatement I : Aniline does not undergo Friedel-Crafts alkylation reaction.\nStatement II : Aniline cannot be prepared through Gabriel synthesis.\nIn the light of the above statements, choose the correct answer from the options given below:",
    [
      "Both statement I and Statement II are true",
      "Both Statement I and Statement II are false",
      "Statement I is correct but Statement II is false",
      "Statement I is incorrect but Statement II is true"
    ],
    1,
    "NEET 2024 · Aromatic Amines",
    "$\\bullet$ Aniline does not undergo Friedel-Crafts alkylation reaction due to salt formation with aluminium chloride, the Lewis acid, which is used as a catalyst.\n$\\bullet$ Aniline (aromatic primary amine) cannot be prepared by Gabriel phthalimide synthesis because aryl halides do not undergo nucleophilic substitution with anion formed by phthalimide."
  ],
  [
    "Identify the major product C formed in the following reaction sequence :\n$\\mathrm{CH}_{3}-\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{I}\\overset{\\mathrm{NaCN}}{\\rightarrow \\leftarrow }\\ \\mathrm{A}$\n$\\overset{\\mathrm{O}\\bar{\\mathrm{H}}}{\\underset{\\mathrm{Partialhydrolysis}}{\\longrightarrow }}\\mathrm{B}\\overset{\\mathrm{NaOH}}{\\underset{\\mathrm{Br}_{2}}{\\longrightarrow }}\\ \\mathrm{C}_{(\\mathrm{major}\\ )}$",
    [
      "propylamine",
      "butylamine",
      "butanamide",
      "$\\alpha$-bromobutanoic acid"
    ],
    1,
    "NEET 2024 · Aliphatic Amines",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_9b03d402ddcd.webp]]\n\n$\\bullet$ Step-I is $\\mathrm{S}_{\\mathrm{N}}$ reaction with $\\mathrm{C}^{\\ominus }\\mathrm{N}$ nucleophile.\n$\\bullet$ Step-II will give amide.\n$\\bullet$ Step-III is Hoffmann bromamide degradation reaction."
  ],
  [
    "Choose the correct sequence of reagents in the conversion of 4-nitrotoluene to 2-bromotoluene.",
    [
      "$\\mathrm{NaNO}_{2}/\\mathrm{HCl}\\ ;\\mathrm{Sn}\\ /\\mathrm{HCl}\\ ;\\mathrm{Br}_{2}\\ ;\\mathrm{H}_{2}\\ \\mathrm{O}/\\mathrm{H}_{3}\\ \\mathrm{PO}_{2}$",
      "$\\mathrm{Sn}/\\mathrm{HCl}\\ ;\\mathrm{NaNO}_{2}\\ /\\mathrm{HCl}\\ ;\\mathrm{Br}_{2}\\ ;\\mathrm{H}_{2}\\ \\mathrm{O}/\\mathrm{H}_{3}\\ \\mathrm{PO}_{2}$",
      "$\\mathrm{Br}_{2};\\mathrm{Sn}\\ /\\mathrm{HCl}\\ ;\\mathrm{NaNO}_{2}\\ /\\mathrm{HCl}\\ ;\\mathrm{H}_{2}\\ \\mathrm{O}/\\mathrm{H}_{3}\\ \\mathrm{PO}_{2}$",
      "$\\mathrm{Sn}/\\mathrm{HCl}\\ ;\\mathrm{Br}_{2}\\ ;\\mathrm{NaNO}_{2}\\ /\\mathrm{HCl}\\ ;\\mathrm{H}_{2}\\ \\mathrm{O}/\\mathrm{H}_{3}\\ \\mathrm{PO}_{2}$"
    ],
    3,
    "NEET 2023 Manipur · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_9017ff31053a.webp]]"
  ],
  [
    "Identify the product in the following reaction:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2023_q097_1.svg]]",
    [
      "Benzene $\\mathrm{C_6H_6}$",
      "Phenylmagnesium bromide $\\mathrm{C_6H_5MgBr}$",
      "4-Bromophenol $\\mathrm{p\\text{-}BrC_6H_4OH}$",
      "Phenol $\\mathrm{C_6H_5OH}$"
    ],
    1,
    "NEET 2023 · Aromatic Amines",
    "Sandmeyer reaction gives bromobenzene; Mg/dry ether forms PhMgBr; hydrolysis with H₂O protonates the carbanion to yield benzene (C₆H₆)."
  ],
  [
    "Which of the following reactions will NOT give primary amine as the product?",
    [
      "$\\mathrm{CH}_{3}\\mathrm{CN}\\ \\underset{(\\text{ii) }\\ \\mathrm{H}_{3}\\ \\mathrm{O}^{\\oplus }}{\\overset{\\text{ (i) }\\mathrm{LiAlH}_{4}}{\\longrightarrow }}$ Product",
      "$\\mathrm{CH}_{3}\\mathrm{NC}\\ \\underset{(\\text{ii) }\\ \\mathrm{H}_{3}\\ \\mathrm{O}^{\\oplus }}{\\overset{\\text{ (i) }\\mathrm{LiAlH}_{4}}{\\longrightarrow }}$ Product",
      "$\\mathrm{CH}_{3}\\mathrm{CONH}_{2}\\ \\underset{(\\text{ii) }\\ \\mathrm{H}_{3}\\ \\mathrm{O}^{\\oplus }}{\\overset{\\text{ (i) }\\mathrm{LiAlH}_{4}}{\\longrightarrow }}$ Product",
      "$\\mathrm{CH}_{3}\\mathrm{CONH}_{2}\\ \\overset{\\mathrm{Br}_{2}/\\mathrm{KOH}}{\\longrightarrow }$ Product"
    ],
    2,
    "NEET 2023 · Aliphatic Amines",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_6a823367ff32.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_46d9cb15161c.webp]]"
  ],
  [
    "Which of the following sequence of reactions is suitable to synthesize chlorobenzene?",
    [
      "Benzene, Cl₂, anhydrous FeCl₃ $\\mathrm{C_6H_6 + Cl_2 \\xrightarrow{anhyd.\\,FeCl_3} C_6H_5Cl}$",
      "Phenol, NaNO₂, HCl, CuCl",
      "Benzene, HCl",
      "Aniline, HCl, heating"
    ],
    1,
    "NEET 2022 Phase 1 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Direct chlorination of benzene with Cl₂ in presence of a Lewis acid catalyst (anhydrous FeCl₃) yields chlorobenzene via electrophilic aromatic substitution."
  ],
  [
    "Given below are two statements\nStatement I : Primary aliphatic amines react with HNO[[SUB:2]] to give unstable diazonium salts.\nStatement II : Primary aromatic amines react with HNO[[SUB:2]] to form diazonium salts which are stable even above 300 K.\nIn the light of the above statements, choose the most appropriate answer from the options given below.",
    [
      "Both Statement I and Statement II are correct.",
      "Both Statement I and Statement II are incorrect.",
      "Statement I is correct but Statement II is incorrect.",
      "Statement I is incorrect but Statement II is correct."
    ],
    3,
    "NEET 2022 Phase 1 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "$\\bullet$ Primary aliphatic amines react with HNO[[SUB:2]] and give unstable diazonium salt which turns into alcohol\n$R-NH_{2}\\ +HNO_{2}\\ \\overset{}{\\longrightarrow }\\ [R-N_{2}^{+}\\ -C\\bar{l}\\ ]\\ \\overset{H_{2}O}{\\longrightarrow }\\ ROH\\ +N_{2}\\ +HCl$\n$\\bullet$ Primary aromatic amines reacts with HNO[[SUB:2]] and give stable diazonium salt which are stable at 273 to 278 K.\n$C_{6}H_{5}\\ -NH_{2}\\ +HNO_{2}\\ \\overset{273-278\\ K}{\\longrightarrow }\\ C_{6}\\ H_{5}\\ N_{2}^{+}\\ C\\bar{l}$"
  ],
  [
    "The product formed from the following reaction sequence is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2022_q117_1.svg]]",
    [
      "Benzamide $\\mathrm{C_6H_5CONH_2}$",
      "Benzyl diazonium chloride $\\mathrm{C_6H_5CH_2N_2^+Cl^-}$",
      "Benzyl chloride $\\mathrm{C_6H_5CH_2Cl}$",
      "Benzyl alcohol $\\mathrm{C_6H_5CH_2OH}$"
    ],
    4,
    "NEET 2022 Phase 1 · Aromatic Amines",
    "LiAlH₄ reduces benzonitrile to benzylamine (PhCH₂NH₂). Treatment with HNO₂ (NaNO₂ + HCl) generates an unstable aliphatic diazonium salt that rapidly hydrolyzes to benzyl alcohol (PhCH₂OH)."
  ],
  [
    "Identify the compound that will react with Hinsberg's reagent to give a solid which dissolves in alkali.",
    [
      "Nitroethane $\\mathrm{CH_3CH_2NO_2}$",
      "N-Methylethanamine (2°) $\\mathrm{CH_3CH_2NHCH_3}$",
      "Ethanamine (1°) $\\mathrm{CH_3CH_2NH_2}$",
      "N,N-Diethylmethylamine (3°) $\\mathrm{(CH_3CH_2)_2NCH_3}$"
    ],
    3,
    "NEET 2021 · Aromatic Amines",
    "Primary amines react with Hinsberg's reagent to form N-alkylbenzenesulfonamides that still retain an acidic N–H proton, making them soluble in aqueous alkali."
  ],
  [
    "The reagent 'R' in the given sequence of chemical reaction is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2021_q115_1.svg]]",
    [
      "CuCN / KCN",
      "H₂O",
      "CH₃CH₂OH",
      "HI"
    ],
    3,
    "NEET 2021 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Replacement of the diazonium group (–N₂⁺Cl⁻) by –H (deamination) is carried out using mild reducing agents such as ethanol (CH₃CH₂OH) or hypophosphorous acid (H₃PO₂)."
  ],
  [
    "Reaction of propanamide with ethanolic sodium hydroxide and bromine will give",
    [
      "Aniline",
      "Ethylamine",
      "Methylamine",
      "Propylamine"
    ],
    2,
    "NEET 2020 Phase 2 · Aliphatic Amines",
    "This is the Hoffmann bromamide degradation: an amide with $\\mathrm{Br}_{2}$ and NaOH gives a primary amine with one carbon atom less.\n$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CONH}_{2}\\ +\\mathrm{Br}_{2}\\ +4\\mathrm{NaOH}\\ \\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{NH}_{2}\\ +\\mathrm{Na}_{2}\\ \\mathrm{CO}_{3}\\ +2\\mathrm{NaBr}\\ +2\\mathrm{H}_{2}\\ \\mathrm{O}$\nPropanamide (3 C) gives ethylamine (2 C)."
  ],
  [
    "Which of the following amines will give the carbylamine test?",
    [
      "N-Methylaniline (2°) $\\mathrm{C_6H_5NHCH_3}$",
      "N,N-Dimethylaniline (3°) $\\mathrm{C_6H_5N(CH_3)_2}$",
      "N-Ethylaniline (2°) $\\mathrm{C_6H_5NHC_2H_5}$",
      "Aniline (1°) $\\mathrm{C_6H_5NH_2}$"
    ],
    4,
    "NEET 2020 Phase 1 · Aromatic Amines",
    "Only primary amines (both aliphatic and aromatic) respond positively to the carbylamine (isocyanide) test with CHCl₃ + alc. KOH. Aniline is the only primary amine here."
  ],
  [
    "The amine that reacts with Hinsberg's reagent to give an alkali insoluble product is:",
    [
      "3,3-Dimethylbutan-2-amine (1° amine) $\\mathrm{(CH_3)_3C-CH(CH_3)-NH_2}$",
      "Diisopropylamine (2° amine) $\\mathrm{(CH_3)_2CH-NH-CH(CH_3)_2}$",
      "Triethylamine (3° amine) $\\mathrm{(C_2H_5)_3N}$",
      "2-Methylpentan-2-amine (1° amine) $\\mathrm{(CH_3)_2C(NH_2)CH_2CH_2CH_3}$"
    ],
    2,
    "NEET 2019 (Odisha) · Aliphatic Amines",
    "Secondary amines react with benzenesulfonyl chloride (Hinsberg's reagent) to form N,N-dialkylbenzenesulfonamides, which lack an acidic N–H hydrogen and are insoluble in alkali."
  ],
  [
    "The correct order of the basic strength of methyl substituted amines in aqueous solution is :",
    [
      "(CH[[SUB:3]])[[SUB:3]]N > (CH[[SUB:3]])[[SUB:2]]NH > CH[[SUB:3]]NH[[SUB:2]]",
      "CH[[SUB:3]]NH[[SUB:2]] > (CH[[SUB:3]])[[SUB:2]]NH > (CH[[SUB:3]])[[SUB:3]]N",
      "(CH[[SUB:3]])[[SUB:2]]NH > CH[[SUB:3]]NH[[SUB:2]] > (CH[[SUB:3]])[[SUB:3]]N",
      "(CH[[SUB:3]])[[SUB:3]]N > CH[[SUB:3]]NH[[SUB:2]] > (CH[[SUB:3]])[[SUB:2]]NH"
    ],
    3,
    "NEET 2019 · Aliphatic Amines",
    "The basic strength of methyl substituted amines\nin aqueous form is together affected by inductive\neffect, solvation effect and steric hindrance. So, the\ncorrect order of basic strength will be :\n\n(CH[[SUB:3]])[[SUB:2]]NH > CH[[SUB:3]]NH[[SUB:2]] > (CH[[SUB:3]])[[SUB:3]]N"
  ],
  [
    "The major product of the following reaction is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2019_q108_1.svg]]",
    [
      "Anthranilic acid\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2019_q108_opt1.svg]]",
      "o-Phenylenediamine\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2019_q108_opt2.svg]]",
      "Phthalamic acid\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2019_q108_opt3.svg]]",
      "Phthalimide\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2019_q108_opt4.svg]]"
    ],
    4,
    "NEET 2019 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Phthalic acid with NH₃ forms ammonium phthalate, which loses H₂O on heating to give phthalamide and on strong heating loses NH₃ to form cyclic phthalimide."
  ],
  [
    "Nitration of aniline in strong acidic medium\nalso gives m-nitroaniline because",
    [
      "inspite of substituents nitro group always\ngoes to only m-position",
      "in electrophilic substitution reactions\namino group is meta directive",
      "in absence of substituents nitro group\nalways goes to m-position",
      "in acidic (strong) medium aniline is present\nas anilinium ion."
    ],
    4,
    "NEET 2018 · Aromatic Amines",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_d5c03be1f04a.webp]]\n\nIn acidic medium, aniline is protonated to form\nanilinium ion which is m-directing. Hence besides\npara (51%) and ortho (2%), meta product (47%) is\nalso formed in significant yield."
  ],
  [
    "The correct increasing order of basic strength for the following compounds is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2017_q100_1.svg]]",
    [
      "III < I < II",
      "III < II < I",
      "II < I < III",
      "II < III < I"
    ],
    3,
    "NEET 2017 · Aliphatic Amines",
    "Electron-withdrawing –NO₂ (-M, -I) decreases basicity of aniline (II), whereas electron-donating –CH₃ (+I, hyperconjugation) increases it (III). Thus II < I < III."
  ],
  [
    "Which of the following reactions is appropriate for converting acetamide to methanamine?",
    [
      "Hoffmann hypobromamide reaction",
      "Stephen's reaction",
      "Gabriel phthalimide synthesis",
      "Carbylamine reaction"
    ],
    1,
    "NEET 2017 · Aliphatic Amines",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_83fd6ba1c5ac.webp]]\n\nIt is called Hoffmann's hypobromamide reaction."
  ],
  [
    "Which one of the following nitro-compounds does not react with nitrous acid?",
    [
      "1-Nitropropane $\\mathrm{CH_3CH_2CH_2NO_2}$",
      "2-Methyl-1-nitropropane $\\mathrm{(CH_3)_2CHCH_2NO_2}$",
      "2-Methyl-2-nitropropane $\\mathrm{(CH_3)_3CNO_2}$",
      "3-Nitrobutan-2-one $\\mathrm{CH_3COCH(NO_2)CH_3}$"
    ],
    3,
    "NEET 2016 Phase 2 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Reaction of nitroalkanes with HNO₂ requires an α-hydrogen. Tertiary nitroalkane 2-methyl-2-nitropropane has no α-H atom and does not react with HNO₂."
  ],
  [
    "A given nitrogen-containing aromatic compound 'A' reacts with Sn/HCl, followed by HNO₂ to give an unstable compound 'B'. 'B', on treatment with phenol, forms a beautiful coloured compound with molecular formula C₁₂H₁₀N₂O. The structure of compound 'A' is:",
    [
      "Aniline $\\mathrm{C_6H_5NH_2}$",
      "Nitrobenzene $\\mathrm{C_6H_5NO_2}$",
      "Benzonitrile $\\mathrm{C_6H_5CN}$",
      "Benzamide $\\mathrm{C_6H_5CONH_2}$"
    ],
    2,
    "NEET 2016 Phase 2 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Nitrobenzene\n(A) is reduced by Sn/HCl to aniline, which with HNO₂ yields benzenediazonium chloride (B). Coupling with phenol gives p-hydroxyazobenzene (C₁₂H₁₀N₂O, orange dye)."
  ],
  [
    "The correct statement regarding the basicity of arylamines is",
    [
      "arylamines are generally more basic than alkylamines because of aryl group",
      "arylamines are generally more basic than alkylamines, because the nitrogen atom in arylamines is sp-hybridised",
      "arylamines are generally less basic than alkylamines because the nitrogen lone-pair electrons are delocalised by interaction with the aromatic ring $\\pi$-electron system",
      "arylamines are generally more basic than alkylamines because the nitrogen lone-pair electrons are not delocalised by interaction with the aromatic ring $\\pi$-electron system."
    ],
    3,
    "NEET 2016 Phase 1 · Aromatic Amines",
    "In arylamines, lone pair of electrons on nitrogen atom is delocalized over the benzene ring, thus not available for donation so arylamine are less basic than alkylamines."
  ],
  [
    "The product formed by the reaction of an aldehyde with a primary amine is",
    [
      "carboxylic acid",
      "aromatic acid",
      "Schiff's base",
      "ketone"
    ],
    3,
    "NEET 2016 Phase 1 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_1017f3e38f8b.webp]]"
  ],
  [
    "The benzoylation reaction shown below is known by the name:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2015_q095_1.svg]]",
    [
      "Perkin's reaction",
      "Acetylation reaction",
      "Schotten–Baumann reaction",
      "Friedel–Crafts reaction"
    ],
    3,
    "AIPMT 2015 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Benzoylation of amines or phenols using benzoyl chloride in the presence of aqueous NaOH is the Schotten–Baumann reaction."
  ],
  [
    "Method by which aniline cannot be prepared is",
    [
      "degradation of benzamide with bromine in alkaline solution",
      "reduction of nitrobenzene with H[[SUB:2]]/Pd in ethanol",
      "potassium salt of phthalimide treated with chlorobenzene followed by hydrolysis with aqueous NaOH solution",
      "hydrolysis of phenylisocyanide with acidic solution."
    ],
    3,
    "AIPMT 2015 · Aromatic Amines",
    "Because arylhalides do not undergo nucleophilic substitution reaction with potassium phthalimide easily."
  ],
  [
    "The number of structural isomers possible from the molecular formula C[[SUB:3]]H[[SUB:9]]N is",
    [
      "5",
      "2",
      "3",
      "4"
    ],
    4,
    "AIPMT 2015 · Aliphatic Amines",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_57c46133f1ee.webp]]\n\nTotal 4 structural isomers are possible."
  ],
  [
    "The electrolytic reduction of nitrobenzene in strongly acidic medium produces",
    [
      "azobenzene",
      "aniline",
      "$p$-aminophenol",
      "azoxybenzene."
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_5b6ff6ba3869.webp]]"
  ],
  [
    "In the following reaction, the product (A, yellow dye) is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2014_q108_1.svg]]",
    [
      "Diazoaminobenzene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2014_q108_opt1.svg]]",
      "o-Aminoazobenzene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2014_q108_opt2.svg]]",
      "m-Aminoazobenzene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2014_q108_opt3.svg]]",
      "p-Aminoazobenzene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2014_q108_opt4.svg]]"
    ],
    4,
    "AIPMT 2014 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "In weakly acidic medium, benzenediazonium chloride couples with aniline at the para-position to yield p-aminoazobenzene (yellow dye, option D)."
  ],
  [
    "Which of the following will be most stable diazonium salt RN[[SUB:2]][[SUP:+]]X[[SUP:$-$]]?",
    [
      "CH[[SUB:3]]N[[SUB:2]][[SUP:+]]X[[SUP:$-$]]",
      "C[[SUB:6]]H[[SUB:5]]N[[SUB:2]][[SUP:+]]X[[SUP:$-$]]",
      "CH[[SUB:3]]CH[[SUB:2]]N[[SUB:2]][[SUP:+]]X[[SUP:$-$]]",
      "C[[SUB:6]]H[[SUB:5]]CH[[SUB:2]]N[[SUB:2]][[SUP:+]]X[[SUP:$-$]]"
    ],
    2,
    "AIPMT 2014 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Diazonium salt containing aryl group directly linked to the nitrogen atom is most stable due to resonance stabilization.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_d54c9c183768.webp]]"
  ],
  [
    "On hydrolysis of a ''compound'', two compounds are obtained. One of which one treatment with sodium nitrite and hydrochloric acid gives a product which does not respond to iodoform test. The second one reduces Tollens reagent and Fehling's solution. The ''compound'' is",
    [
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]NC",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]CN",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]ON $=$ O",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]CON(CH[[SUB:3]])[[SUB:2]]"
    ],
    1,
    "NEET 2013 (Karnataka) · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Hydrolysis of propyl isocyanide (CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]NC) gives CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]NH[[SUB:2]] + HCOOH.\n\nOn treatment with NaNO[[SUB:2]] and HCl I(CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]NH[[SUB:2]]) gives CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]OH which does not give iodoform test. II (HCOOH) reduces Tollen’s reagent and Fehling’s solution.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_449e5fd20525.webp]]"
  ],
  [
    "Some reactions of amines are given below. Which one is NOT correct?",
    [
      "$(\\text{CH}_3)_2\\text{N}-\\text{C}_6\\text{H}_5 + \\text{NaNO}_2 + \\text{HCl} \\rightarrow (\\text{CH}_3)_2\\text{N}-\\text{C}_6\\text{H}_4-\\text{N}=\\text{NCl}$",
      "$\\text{CH}_3\\text{CH}_2\\text{NH}_2 + \\text{HNO}_2 \\rightarrow \\text{CH}_3\\text{CH}_2\\text{OH} + \\text{N}_2$",
      "$\\text{CH}_3\\text{NH}_2 + \\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl} \\rightarrow \\text{CH}_3\\text{NHSO}_2\\text{C}_6\\text{H}_5$",
      "$(\\text{CH}_3)_2\\text{NH} + \\text{NaNO}_2 + \\text{HCl} \\rightarrow (\\text{CH}_3)_2\\text{N}-\\text{N}=\\text{O}$"
    ],
    1,
    "NEET 2013 (Karnataka) · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Tertiary aromatic amines like N,N-dimethylaniline undergo para-C-nitrosation with HNO₂ to give p-nitroso-N,N-dimethylaniline (–NO), NOT a diazonium salt (–N=NCl)."
  ],
  [
    "Nitrobenzene on reaction with conc. HNO[[SUB:3]]/H[[SUB:2]]SO[[SUB:4]] at 80$-$100[[SUP:o]]C forms which one of the following products?",
    [
      "1, 4-Dinitrobenzene",
      "1, 2, 4 - Trinitrobenzene",
      "1, 2-Dinitrobenzene",
      "1, 3-Dinitrobenzene"
    ],
    4,
    "NEET 2013 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_22b2faf1aee2.webp]]"
  ],
  [
    "In the reductive deamination reaction shown below, reagent A is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2013_q099_1.svg]]",
    [
      "$\\text{H}_3\\text{PO}_2\\ \\text{and}\\ \\text{H}_2\\text{O}$",
      "$\\text{H}^+/\\text{H}_2\\text{O}$",
      "$\\text{HgSO}_4/\\text{H}_2\\text{SO}_4$",
      "$\\text{Cu}_2\\text{Cl}_2$"
    ],
    1,
    "NEET 2013 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Hypophosphorous acid (H₃PO₂) with water (or ethanol) cleanly reduces the diazonium group (–N₂⁺Cl⁻) to –H, removing it from the ring."
  ],
  [
    "An organic compound (C[[SUB:3]]H[[SUB:9]]N) (A), when treated with nitrous acid, gave an alcohol and N[[SUB:2]] gas was evolved. (A) on warming with CHCl[[SUB:3]] and caustic potash gave (C) which on reduction gave isopropylmethylamine. Predict the structure of (A)",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_73a3cc0dc1c6.webp]]",
      "CH[[SUB:3]]CH[[SUB:2]] $-$ NH $-$ CH[[SUB:3]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_7c52c82ac1ed.webp]]",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]] $-$ NH[[SUB:2]]"
    ],
    1,
    "AIPMT 2012 Mains · Diazonium Salts And Other Nitrogen Containing Compounds",
    "As A gives alcohol on treatment with nitrous acid thus it should be primary amine. C[[SUB:3]]H[[SUB:9]]N has two possible structure with –NH[[SUB:2]] group.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_413211f43b0c.webp]]\n\nAs it gives isopropylmethylamine thus it should be isopropyl amine not n-propyl amine.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_8d519e28acda.webp]]"
  ],
  [
    "Which of the following compounds is most basic?",
    [
      "p-Nitroaniline\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-mains_q066_opt1.svg]]",
      "Benzylamine\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-mains_q066_opt2.svg]]",
      "Acetanilide\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-mains_q066_opt3.svg]]",
      "Aniline\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-mains_q066_opt4.svg]]"
    ],
    2,
    "AIPMT 2011 Mains · Aromatic Amines",
    "In benzylamine (PhCH₂NH₂), the nitrogen lone pair is localized on the aliphatic –CH₂NH₂ group and is NOT delocalized into the benzene ring, making it far more basic than aniline, acetanilide, or p-nitroaniline."
  ],
  [
    "In the set of reactions shown below, m-bromobenzoic acid gave a product D. Identify D:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-prelims_q104_1.svg]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-prelims_q104_opt1.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-prelims_q104_opt2.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-prelims_q104_opt3.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-prelims_q104_opt4.svg]]"
    ],
    3,
    "AIPMT 2011 Prelims · Aromatic Amines",
    "m-Bromobenzoic acid\n(A) → m-bromobenzoyl chloride (B, SOCl₂) → m-bromobenzamide (C, NH₃) → m-bromoaniline (D, Hofmann bromamide degradation)."
  ],
  [
    "What is the product obtained in the following neutral reduction of nitrobenzene?\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-prelims_q105_1.svg]]",
    [
      "Phenylhydroxylamine\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-prelims_q105_opt1.svg]]",
      "Azobenzene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-prelims_q105_opt2.svg]]",
      "Azoxybenzene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-prelims_q105_opt3.svg]]",
      "Aniline\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-prelims_q105_opt4.svg]]"
    ],
    1,
    "AIPMT 2011 Prelims · Aromatic Amines",
    "Reduction of nitrobenzene with Zn dust and aqueous NH₄Cl (neutral medium) stops at N-phenylhydroxylamine (C₆H₅NHOH)."
  ],
  [
    "Acetamide is treated with the following reagents separately. Which one of these would yield methyl amine?",
    [
      "NaOH/Br[[SUB:2]]",
      "Sodalime",
      "Hot conc.H[[SUB:2]]SO[[SUB:4]]",
      "PCl[[SUB:5]]"
    ],
    1,
    "AIPMT 2010 Prelims · Aliphatic Amines",
    "Among the given reagents only NaOH/\nBr[[SUB:2]] converts -CONH[[SUB:2]] group to -NH[[SUB:2]] group.\nThis is known as Hofmann bromamide reaction.\n\nCH[[SUB:3]]-CONH[[SUB:2]] + NaOH +Br[[SUB:2]]\n\n   $\\rightarrow$ CH[[SUB:3]]NH[[SUB:2]] + NaBr + Na[[SUB:2]]CO[[SUB:3]] + H[[SUB:2]]O"
  ],
  [
    "Which of the following statements about primary amines is false?",
    [
      "Alkyl amines are stronger bases than aryl amines.",
      "Alkyl amines react with nitrous acid to produce alcohols.",
      "Aryl amines react with nitrous acid to produce phenols.",
      "Alkyl amines are stronger bases than ammonia."
    ],
    3,
    "AIPMT 2010 Prelims · Aliphatic Amines",
    "Aryl amines react with nitrous acid to form diazonium salt.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_9a0dfd5e1389.webp]]"
  ],
  [
    "Aniline in the reaction sequence shown below yielded a coloured product Y. The structure of Y would be:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q119_1.svg]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q119_opt1.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q119_opt2.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q119_opt3.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q119_opt4.svg]]"
    ],
    1,
    "AIPMT 2010 Prelims · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Diazotization of aniline gives benzenediazonium chloride (X), which couples at the para-position of N,N-dimethylaniline to give p-dimethylaminoazobenzene (yellow dye, option A)."
  ],
  [
    "Nitrobenzene can be prepared from benzene by using a mixture of conc. HNO[[SUB:3]] and conc. H[[SUB:2]]SO[[SUB:4]]. In the mixture, nitric acid acts as a/an",
    [
      "acid",
      "base",
      "catalyst",
      "reducing agent"
    ],
    2,
    "AIPMT 2009 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_b178399571e2.webp]]\n\nNitric acid acts as a base by accepting a proton."
  ],
  [
    "Predict the major product of the following reaction:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2009_q111_1.svg]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2009_q111_opt1.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2009_q111_opt2.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2009_q111_opt3.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2009_q111_opt4.svg]]"
    ],
    4,
    "AIPMT 2009 · Aromatic Amines",
    "Secondary aromatic amines react with nitrous acid (NaNO₂ + HCl) to form yellow oily N-nitrosoamines: N-methyl-N-nitrosoaniline (option D)."
  ],
  [
    "In a reaction of aniline, a coloured product C was obtained. The structure of C would be:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2008_q114_1.svg]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2008_q114_opt1.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2008_q114_opt2.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2008_q114_opt3.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2008_q114_opt4.svg]]"
    ],
    2,
    "AIPMT 2008 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Diazotization of aniline followed by para-coupling with N,N-dimethylaniline yields p-dimethylaminoazobenzene (butter yellow dye, option B)."
  ],
  [
    "Which one of the following on reduction with lithium aluminium hydride yields a secondary amine?",
    [
      "Methyl isocyanide",
      "Acetamide",
      "Methyl cyanide",
      "Nitroethane"
    ],
    1,
    "AIPMT 2007 · Aliphatic Amines",
    "Reduction of alkyl isocyanides in presence of LiAlH[[SUB:4]] yields secondary amines containing methyl as one of the alkyl group.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_ed0f56b85509.webp]]"
  ],
  [
    "Which of the following is more basic than aniline?",
    [
      "Benzylamine",
      "Diphenylamine",
      "Triphenylamine",
      "$p$-Nitroaniline"
    ],
    1,
    "AIPMT 2006 · Aromatic Amines",
    "Benzylamine is more basic than aniline. The reason is that in aniline, the lone pair of nitrogen is conjugated with benzene ring so it is not available readily for others. On the other hand in Benzylamine, nitrogen is not directly attached with ring so lone pairs are not conjugated with ring."
  ],
  [
    "Electrolytic reduction of nitrobenzene in weakly acidic medium gives",
    [
      "N-phenylhydroxylamine",
      "nitrosobenzene",
      "aniline",
      "p-hydroxyaniline."
    ],
    3,
    "AIPMT 2005 · Aromatic Amines",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_e472248cd3ca.webp]]"
  ],
  [
    "Aniline in the set of reactions shown below yielded a product D. The structure of product D would be:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2005_q108_1.svg]]",
    [
      "$\\text{C}_6\\text{H}_5\\text{NHOH}$",
      "$\\text{C}_6\\text{H}_5\\text{NHCH}_2\\text{CH}_3$",
      "$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_2$",
      "$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{OH}$"
    ],
    4,
    "AIPMT 2005 · Aromatic Amines",
    "Aniline → benzenediazonium chloride\n(A) → benzonitrile (B, Sandmeyer) → benzylamine (C, hydrogenation) → benzyl alcohol, C₆H₅CH₂OH (D, HNO₂)."
  ],
  [
    "In the reaction sequence starting from aniline, a coloured product C was obtained. The structure of C would be:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2004_q108_1.svg]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2004_q108_opt1.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2004_q108_opt2.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2004_q108_opt3.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2004_q108_opt4.svg]]"
    ],
    2,
    "AIPMT 2004 · Aromatic Amines",
    "Diazotization of aniline gives benzenediazonium chloride (B), which undergoes para-electrophilic azo coupling with N,N-dimethylaniline to give butter yellow dye (option B)."
  ],
  [
    "The final product C obtained in this reaction sequence would be:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2003_q115_1.svg]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2003_q115_opt1.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2003_q115_opt2.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2003_q115_opt3.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2003_q115_opt4.svg]]"
    ],
    3,
    "AIPMT 2003 · Aromatic Amines",
    "Acetylation protects –NH₂ as –NHCOCH₃ (A); bromination occurs ortho to the stronger activating –NHCOCH₃ group (B); acid hydrolysis restores –NH₂ to give 2-bromo-4-methylaniline (C)."
  ],
  [
    "In the reaction shown below, identify the product P:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2002_q118_1.svg]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2002_q118_opt1.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2002_q118_opt2.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2002_q118_opt3.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2002_q118_opt4.svg]]"
    ],
    2,
    "AIPMT 2002 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Addition of one equivalent of CH₃MgBr to the nitrile (–C≡N) group gives an imine salt, which hydrolyzes to the ketone 3-methoxyacetophenone (option B)."
  ],
  [
    "Which of the following intermediates are formed during the reaction of RCONH₂ with Br₂ and KOH (Hofmann bromamide reaction)?",
    [
      "$\\text{RCONHBr}\\ \\text{and}\\ \\text{RNCO}$",
      "$\\text{RNHCOBr}\\ \\text{and}\\ \\text{RNCO}$",
      "$\\text{RNHBr}\\ \\text{and}\\ \\text{RCONHBr}$",
      "$\\text{RCONBr}_2$"
    ],
    1,
    "AIPMT 2001 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "In the Hofmann bromamide degradation, the amide reacts with Br₂/KOH to form N-bromoamide (RCONHBr), which undergoes rearrangement to an alkyl isocyanate (RNCO) before hydrolyzing to RNH₂."
  ],
  [
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_2feeebcb77e2.webp]]\n\nthen A is",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_66b79ffa10ca.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_5ed8bbfb1c02.webp]]",
      "CH[[SUB:3]]NH[[SUB:2]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_5296578e7d05.webp]]"
    ],
    2,
    "AIPMT 2000 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_d410eb6bb98c.webp]]"
  ],
  [
    "Amides can be converted into amines by a reaction named after",
    [
      "Perkin",
      "Claisen",
      "Hofmann",
      "Kekule"
    ],
    3,
    "AIPMT 1999 · Aliphatic Amines",
    "In the Hofmann bromamide degradation an amide is heated with bromine and aqueous NaOH to give a primary amine with one carbon atom less.\n$\\mathrm{RCONH}_{2}+\\mathrm{Br}_{2}\\ +4\\mathrm{NaOH}\\ \\rightarrow \\ \\mathrm{RNH}_{2}\\ +\\mathrm{Na}_{2}\\ \\mathrm{CO}_{3}\\ +2\\mathrm{NaBr}\\ +2\\mathrm{H}_{2}\\ \\mathrm{O}$"
  ],
  [
    "Phenyl isocyanides are prepared from which of the following reaction?",
    [
      "Rosenmund's reaction",
      "Carbylamine reaction",
      "Reimer-Tiemann reaction",
      "Wurtz reaction"
    ],
    2,
    "AIPMT 1999 · Aromatic Amines",
    "Aniline (a primary amine) heated with chloroform and alcoholic KOH gives foul-smelling phenyl isocyanide; this is the carbylamine reaction.\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{NH}_{2}\\ +\\mathrm{CHCl}_{3}\\ +3\\mathrm{KOH}\\ \\rightarrow \\ \\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{NC}\\ +3\\mathrm{KCl}\\ +3\\mathrm{H}_{2}\\ \\mathrm{O}$\nRosenmund reduction gives aldehydes from acid chlorides, Reimer–Tiemann gives salicylaldehyde from phenol, and Wurtz gives alkanes."
  ],
  [
    "Aniline is reacted with bromine water and the resulting product is treated with an aqueous solution of sodium nitrite in presence of dilute hydrochloric acid. The compound so formed is converted to a tetrafluoroborate which is subsequently heated. The final product is",
    [
      "1, 3, 5-tribromobenzene",
      "p-bromofluorobenzene",
      "p-bromoaniline",
      "2, 4, 6-tribromofluorobenzene"
    ],
    4,
    "AIPMT 1998 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Bromine water brominates all the ortho and para positions of aniline: 2,4,6-tribromoaniline (white precipitate).\n$\\mathrm{NaNO}_{2}$ + dil. HCl ($0$–$5^{\\circ }\\mathrm{C}$) diazotises the $-\\mathrm{NH}_{2}$ group: 2,4,6-tribromobenzenediazonium chloride.\nWith $\\mathrm{HBF}_{4}$ it gives the diazonium tetrafluoroborate, $\\mathrm{ArN}_{2}^{+}\\mathrm{BF}_{4}^{-}$.\nOn heating (Balz–Schiemann reaction): $\\mathrm{ArN}_{2}^{+}\\mathrm{BF}_{4}^{-}\\ \\overset{\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{ArF}\\ +\\mathrm{N}_{2}\\ +\\mathrm{BF}_{3}$, so the product is 2,4,6-tribromofluorobenzene."
  ],
  [
    "The compound obtained by heating a mixture of ethyl amine and chloroform with ethanolic potassium hydroxide (KOH) is",
    [
      "an amide",
      "an amide and nitro compound",
      "an ethyl isocyanide",
      "an alkyl halide."
    ],
    3,
    "AIPMT 1997 · Aliphatic Amines",
    "This is the carbylamine (isocyanide) reaction of a primary amine:\n$\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{NH}_{2}\\ +\\mathrm{CHCl}_{3}\\ +3\\mathrm{KOH}\\overset{\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{NC}\\ +3\\mathrm{KCl}\\ +3\\mathrm{H}_{2}\\ \\mathrm{O}$\nThe product is ethyl isocyanide (ethyl carbylamine), $\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{N}\\equiv \\mathrm{C}$, recognised by its very unpleasant smell.\nOnly primary amines give this reaction; secondary and tertiary amines do not."
  ],
  [
    "Aniline on direct nitration gives:",
    [
      "p-Nitroaniline\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-1996_q099_opt1.svg]]",
      "2,4-Dinitrotoluene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-1996_q099_opt2.svg]]",
      "o-Nitroaniline\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-1996_q099_opt3.svg]]",
      "Both\n(A) and (C)"
    ],
    4,
    "AIPMT 1996 · Aromatic Amines",
    "Direct nitration of aniline yields a mixture of para- and ortho-nitroaniline (along with substantial meta-nitroaniline via the anilinium ion in strongly acidic media)."
  ],
  [
    "Which product is formed, when acetonitrile is hydrolysed partially with cold concentrated HCl?",
    [
      "Methyl cyanide",
      "Acetic anhydride",
      "Acetic acid",
      "Acetamide"
    ],
    4,
    "AIPMT 1995 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "A nitrile is hydrolysed in two stages: nitrile → amide → carboxylic acid.\nCold concentrated HCl stops the reaction at the first stage (partial hydrolysis):\n$\\mathrm{CH}_{3}\\mathrm{C}\\equiv \\mathrm{N}+\\mathrm{H}_{2}\\ \\mathrm{O}\\overset{\\text{cold conc. HCl}}{\\rightarrow \\leftarrow }\\ \\mathrm{CH}_{3}\\mathrm{CONH}_{2}$\nComplete hydrolysis (heating with dilute acid or alkali) would go on to acetic acid; methyl cyanide is acetonitrile itself."
  ],
  [
    "When aniline reacts with oil of bitter almonds ($\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CHO}$) condensation takes place and benzal derivative is formed. This is known as",
    [
      "Schiff's base",
      "Benedict's reagent",
      "Millon's base",
      "Schiff's reagent."
    ],
    1,
    "AIPMT 1995 · Aromatic Amines",
    "A primary amine condenses with an aldehyde, with loss of water, to give an imine ($\\mathrm{C}=\\mathrm{N}$ compound) called a Schiff's base (an anil when the amine is aromatic):\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CHO}\\ +\\mathrm{H}_{2}\\ \\mathrm{NC}_{6}\\ \\mathrm{H}_{5}\\rightarrow \\ \\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}\\ =\\mathrm{NC}_{6}\\ \\mathrm{H}_{5}\\ +\\mathrm{H}_{2}\\ \\mathrm{O}$\nThe product here is benzylideneaniline. Schiff's reagent and Benedict's reagent are test reagents for aldehydes, and Millon's reagent is a test for proteins."
  ],
  [
    "The action of nitrous acid on an aliphatic primary amine gives",
    [
      "secondary amine",
      "nitro alkane",
      "alcohol",
      "alkyl nitrite."
    ],
    3,
    "AIPMT 1994 · Aliphatic Amines",
    "Nitrous acid ($\\mathrm{NaNO}_{2}$ + HCl) converts a primary aliphatic amine into an alkyldiazonium ion, which is unstable and decomposes at once in water with evolution of nitrogen:\n$R\\mathrm{NH}_{2}+\\mathrm{HNO}_{2}\\ \\rightarrow \\ [R\\mathrm{N}_{2}^{+}\\ ]\\rightarrow \\ R\\mathrm{OH}\\ +\\mathrm{N}_{2}\\uparrow +\\mathrm{H}_{2}\\ \\mathrm{O}$\nThe main product is the alcohol; the quantitative evolution of $\\mathrm{N}_{2}$ is used to estimate amino groups."
  ],
  [
    "Which one of the following order is wrong, with respect to the property indicated?",
    [
      "Benzoic acid $>$ phenol $>$ cyclohexanol (acid strength)",
      "Aniline $>$ cyclohexylamine $>$ benzamide (basic strength)",
      "Formic acid $>$ acetic acid $>$ propanoic acid (acid strength)",
      "Fluoroacetic acid $>$ chloroacetic acid $>$ bromoacetic acid (acid strength)"
    ],
    2,
    "AIPMT 1994 · Aromatic Amines",
    "First order correct: benzoic acid ($\\mathrm{p}K_{a}\\ \\approx 4.2$) $>$ phenol ($\\approx 10$) $>$ cyclohexanol ($\\approx 16$).\nSecond order wrong: cyclohexylamine is a simple alkylamine, while in aniline the N lone pair is delocalised into the ring and in benzamide into the $\\mathrm{C}=\\mathrm{O}$ group. The correct order is cyclohexylamine $>$ aniline $>$ benzamide.\nThird order correct: the +I effect grows from H to $\\mathrm{CH}_{3}$ to $\\mathrm{C}_{2}\\mathrm{H}_{5}$, so acid strength falls.\nFourth order correct: the −I effect is F $>$ Cl $>$ Br, so fluoroacetic acid is the strongest."
  ],
  [
    "Diazo coupling is useful to prepare some",
    [
      "pesticides",
      "dyes",
      "proteins",
      "vitamins."
    ],
    2,
    "AIPMT 1994 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "In diazo coupling an arenediazonium salt reacts with a phenol or an aromatic amine to give an azo compound, $\\mathrm{Ar}-\\mathrm{N}=\\mathrm{N}-\\mathrm{Ar}^{'}$:\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{N}_{2}^{+}\\ \\bar{\\mathrm{Cl}}\\ +\\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{OH}\\overset{\\bar{\\mathrm{OH}}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{N}=\\mathrm{NC}_{6}\\ \\mathrm{H}_{4}\\ \\mathrm{OH}\\ +\\mathrm{HCl}$ (p-hydroxyazobenzene, orange)\nThe $-\\mathrm{N}=\\mathrm{N}-$ group extends conjugation between the two rings, so azo compounds are coloured; the reaction is used to make azo dyes such as methyl orange."
  ],
  [
    "For carbylamine reaction, we need hot alcoholic KOH and",
    [
      "any primary amine and chloroform",
      "chloroform and silver powder",
      "a primary amine and an alkyl halide",
      "a monoalkylamine and trichloromethane."
    ],
    1,
    "AIPMT 1992 · Aliphatic Amines",
    "In the carbylamine reaction a primary amine, aliphatic or aromatic, is heated with chloroform and alcoholic KOH to give a foul-smelling isocyanide:\n$R\\mathrm{NH}_{2}+\\mathrm{CHCl}_{3}\\ +3\\mathrm{KOH}\\ \\overset{\\Delta }{\\rightarrow \\leftarrow }\\ R\\mathrm{NC}+3\\mathrm{KCl}\\ +3\\mathrm{H}_{2}\\ \\mathrm{O}$\nSecondary and tertiary amines do not respond.\nChloroform with silver powder gives acetylene, and an amine with an alkyl halide undergoes alkylation."
  ],
  [
    "Indicate which nitrogen compound amongst the following would undergo Hofmann reaction (i.e., reaction with $\\mathrm{Br}_{2}$ and strong KOH) to furnish the primary amine ($R-\\mathrm{NH}_{2}$)?",
    [
      "$R\\mathrm{CONHCH}_{3}$",
      "$R\\mathrm{COONH}_{4}$",
      "$R\\mathrm{CONH}_{2}$",
      "$R-\\mathrm{CO}\\ -\\mathrm{NHOH}$"
    ],
    3,
    "AIPMT 1989 · Aliphatic Amines",
    "The Hofmann bromamide degradation needs an unsubstituted amide, $R\\mathrm{CONH}_{2}$: one N–H is replaced by Br and the second is lost as HBr before the alkyl group migrates to nitrogen.\n$R\\mathrm{CONH}_{2}+\\mathrm{Br}_{2}\\ +4\\mathrm{KOH}\\ \\rightarrow \\ R\\mathrm{NH}_{2}+\\mathrm{K}_{2}\\ \\mathrm{CO}_{3}\\ +2\\mathrm{KBr}\\ +2\\mathrm{H}_{2}\\ \\mathrm{O}$\nThe amine formed has one carbon atom fewer than the amide.\n$R\\mathrm{CONHCH}_{3}$ has only one N–H and cannot give $R\\mathrm{NH}_{2}$, and $R\\mathrm{COONH}_{4}$ is only an ammonium salt."
  ]
];

export const chem27Pyqs: Question[] = buildChapterPyqs('chem-ch27', RAW_PYQS);
