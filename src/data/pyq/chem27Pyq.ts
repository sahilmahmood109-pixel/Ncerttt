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
    "$\\text{ Identify the reactions which give aniline as the major product. }$\n\nChoose the correct answer from the options given below.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2026_q110_1.webp]]",
    [
      "C and D only",
      "A and B only",
      "B and D only",
      "A and C only"
    ],
    3,
    "RE-NEET 2026 · Aromatic Amines",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_c56262537e04.webp]]"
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
    "$\\text{ The following two reactions give the same foul smelling product }Z\\text{. }$\n$\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{Cl}\\ \\overset{\\mathrm{X}}{\\rightarrow \\leftarrow }\\ \\mathrm{Z}$\n\n$X$ and $Z$, respectively, are :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2026_q105_1.webp]]",
    [
      "$\\mathrm{X}=\\mathrm{AgCN}\\ ;\\mathrm{Z}=\\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ \\mathrm{NC}$",
      "$\\mathrm{X}=\\mathrm{KCN}\\ ;\\mathrm{Z}=\\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ \\mathrm{CN}$",
      "$\\mathrm{X}=\\mathrm{AgCN}\\ ;\\mathrm{Z}=\\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ \\mathrm{CN}$",
      "$\\mathrm{X}=\\mathrm{KCN}\\ ;\\mathrm{Z}=\\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ \\mathrm{NC}$"
    ],
    1,
    "NEET 2026 · Aliphatic Amines",
    "$\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{Cl}\\ \\overset{\\mathrm{AgCN}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{NC}\\ (\\mathrm{Z})_{\\text{ (foul smell compound) }}$\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_8ca5b5c1adee.webp]]\n$\\text{ So, }X\\ =\\mathrm{AgCN}Z=\\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ \\mathrm{NC}$"
  ],
  [
    "$\\text{ Two products }X\\text{ and }\\ Y\\text{ are formed in the following reaction sequence. }$\n\nThe suitable method that can be used for the separation of products X and Y is :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2026_q115_1.webp]]",
    [
      "Fractional distillation",
      "Sublimation",
      "Differential extraction",
      "Continuous extraction"
    ],
    1,
    "NEET 2026 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_a06c1b05f2fc.webp]]\n\nThe ortho and para isomers are separated by fractional distillation under reduced pressure.\no-isomer, (M.P. $\\rightarrow -4^{\\circ }\\mathrm{C}$, B.P. $\\rightarrow 222^{\\circ }\\ \\mathrm{C}$ )\np-isomer, (M.P. $\\rightarrow 54^{\\circ }\\ \\mathrm{C}$, B.P. $\\rightarrow 238^{\\circ }\\ \\mathrm{C}$ )"
  ],
  [
    "The major product Z formed in the following sequence of reactions is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2026_q130_1.webp]]",
    [
      "$\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{NO}_{2}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{5}\\ -\\mathrm{N}=\\mathrm{N}-\\mathrm{OH}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{OH}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{NH}_{2}$"
    ],
    3,
    "NEET 2026 · Aliphatic Amines",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_ba1b78316e8e.webp]]"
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
    "The major product X formed in the following reaction sequence is :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024-re-examination_q106_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024-re-examination_q106_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024-re-examination_q106_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024-re-examination_q106_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024-re-examination_q106_5.webp]]"
    ],
    3,
    "NEET 2024 (Re-Examination) · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_dd727402e06d.webp]]"
  ],
  [
    "The major product D formed in the following reaction sequence is :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024-re-examination_q123_1.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024-re-examination_q123_2.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024-re-examination_q123_3.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_f94e82eb769a.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_a3b2c3c5c530.webp]]",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{OH}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{Cl}$"
    ],
    3,
    "NEET 2024 (Re-Examination) · Aliphatic Amines",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_e2319dd49eec.webp]]"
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
    "Identify the product in the following reaction:\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q097_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q097_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q097_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q097_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q097_5.webp]]"
    ],
    1,
    "NEET 2023 · Aromatic Amines",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_3ebcd499fe7b.webp]]"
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
    "The product formed from the following reaction sequence is :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q117_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q117_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q117_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q117_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q117_5.webp]]"
    ],
    2,
    "NEET 2022 Phase 2 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_afd65909eeec.webp]]"
  ],
  [
    "Which of the following sequence of reactions is suitable to synthesize chlorobenzene?\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q099_1.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q099_2.webp]]",
    [
      "Benzene, Cl[[SUB:2]], anhydrous FeCl[[SUB:3]]",
      "Phenol, NaNO[[SUB:2]], HCl, CuCl",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_b7a5fbaf6b8e.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_37bda00539bf.webp]]"
    ],
    1,
    "NEET 2022 Phase 1 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_c3db09e4beb7.webp]]\n\nBenzene reacts with chlorine in presence of anhydrous FeCl[[SUB:3]] to give chlorobenzene."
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
    "The product formed from the following reaction sequence is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q117_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q117_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q117_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q117_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2022_q117_5.webp]]"
    ],
    4,
    "NEET 2022 Phase 1 · Aromatic Amines",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_a8c2be4b2410.webp]]"
  ],
  [
    "Identify the compound that will react with Hinsberg's reagent to give a solid which dissolves in alkali.",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q096_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q096_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q096_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q096_4.webp]]"
    ],
    3,
    "NEET 2021 · Aromatic Amines",
    "$\\bullet$ Benzenesulphonyl chloride (C[[SUB:6]]H[[SUB:5]]SO[[SUB:2]]Cl) is also known as Hinsberg's reagent.\n\n$\\bullet$The reaction of Hinsberg's reagent (C[[SUB:6]]H[[SUB:5]]SO[[SUB:2]]Cl) with primary amine (CH[[SUB:3]]CH[[SUB:2]]NH[[SUB:2]]) yields N-ethylbenzene sulphonamide.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_c4a8883365af.webp]]\n\n$\\bullet$ The reaction of Hinsberg's reagent (C[[SUB:6]]H[[SUB:5]]SO[[SUB:2]]Cl) with secondary amine (C[[SUB:2]]H[[SUB:5]]NHCH[[SUB:3]]) gives, N-Ethyl-N-Methyl benzene sulphonamide\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_6156fd861f22.webp]]\n\n$\\bullet$ 3${}^{\\circ }$ amine do not react with Hinsberg reagent."
  ],
  [
    "The reagent 'R' in the given sequence of chemical reaction is :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q115_1.webp]]",
    [
      "CuCN/KCN",
      "H[[SUB:2]]O",
      "CH[[SUB:3]]CH[[SUB:2]]OH",
      "HI"
    ],
    3,
    "NEET 2021 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_d079ada2fd26.webp]]\n\nReagent R is C[[SUB:2]]H[[SUB:5]]OH with diazonium salt."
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
    "Which of the following amine will give the carbylamine test?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-1_q108_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-1_q108_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-1_q108_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-1_q108_4.webp]]"
    ],
    4,
    "NEET 2020 Phase 1 · Aromatic Amines",
    "Aliphatic and aromatic primary amines give carbylamine reaction (isocyanide test)."
  ],
  [
    "The amine that reacts with Hinsberg’s reagent to give an alkali insoluble product is",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2019-odisha_q081_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2019-odisha_q081_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2019-odisha_q081_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2019-odisha_q081_4.webp]]"
    ],
    2,
    "NEET 2019 (Odisha) · Aliphatic Amines",
    "Hinsberg's reagent is benzenesulphonyl chloride, $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{SO}_{2}\\ \\mathrm{Cl}$.\nA primary amine gives $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{SO}_{2}\\ \\mathrm{NHR}$; the H on N is acidic, so the product dissolves in alkali.\nA secondary amine gives $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{SO}_{2}\\ \\mathrm{NR}_{2}$, which has no H on N and is insoluble in alkali; a tertiary amine does not react.\nOptions (1) and (4) carry an $\\mathrm{NH}_{2}$ group (primary amines) and option (3) is triethylamine (tertiary).\nOption (2), $[(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{CH}\\ ]_{2}\\mathrm{NH}$ (diisopropylamine), is the secondary amine."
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
    "The major product of the following reaction is :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q135_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q135_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q135_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q135_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q135_5.webp]]"
    ],
    4,
    "NEET 2019 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_df80fef1e696.webp]]"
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
    "The correct increasing order of basic strength for the following compounds is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2017_q100_1.webp]]",
    [
      "III < I < II",
      "III < II < I",
      "II < I < III",
      "II < III < I"
    ],
    3,
    "NEET 2017 · Aliphatic Amines",
    "– NO[[SUB:2]] group has strong – R effect and – CH[[SUB:3]] shows +R effect.\n\n$\\therefore$ Order of basic strength is\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_7105568ed800.webp]]"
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
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q098_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q098_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q098_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2016-phase-2_q098_4.webp]]"
    ],
    3,
    "NEET 2016 Phase 2 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Tertiary nitroalkanes do not react with nitrous acid as they do not contain $\\alpha$-hydrogen atom."
  ],
  [
    "A given nitrogen-containing aromatic compound 'A' reacts with Sn/HCl, followed by HNO[[SUB:2]] to give instable compound 'B'. 'B', on treatment with phenol, forms a beautiful coloured compound 'C' with the molecular formula C[[SUB:12]]H[[SUB:10]]N[[SUB:2]]O. The structure of compound 'A' is",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_f3e35399ec86.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_72fa18b2a7ad.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_cc40df532a07.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_17409160c56d.webp]]"
    ],
    2,
    "NEET 2016 Phase 2 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_5ab80bd617c0.webp]]"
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
    "The following reaction\n\nis known by the name\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2015_q095_1.webp]]",
    [
      "Perkin's reaction",
      "Acetylation reaction",
      "Schotten-Baumann reaction",
      "Friedel-Craft's reaction"
    ],
    3,
    "AIPMT 2015 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Schotten-Bauman reaction is a method to synthesize amides from amines and acid chlorides."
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
    "In the following reaction, the product (A) is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2014_q108_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2014_q108_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2014_q108_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2014_q108_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2014_q108_5.webp]]"
    ],
    4,
    "AIPMT 2014 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_ea666f49ad64.webp]]"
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
    "Some reactions of amines are given. Which one is not correct?\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013-karnataka_q105_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_50e4f555a30c.webp]]",
      "CH[[SUB:3]]CH[[SUB:2]]NH[[SUB:2]] + HNO[[SUB:2]] $\\rightarrow$ CH[[SUB:3]]CH[[SUB:2]]OH + N[[SUB:2]]",
      "CH[[SUB:3]]NH[[SUB:2]] + C[[SUB:6]]H[[SUB:5]]SO[[SUB:2]]Cl $\\rightarrow$ CH[[SUB:3]]NHSO[[SUB:2]]C[[SUB:6]]H[[SUB:5]]",
      "(CH[[SUB:3]])[[SUB:2]]NH + NaNO[[SUB:2]] + HCl  $\\rightarrow$ (CH[[SUB:3]])[[SUB:2]]N $-$ N $=$ O"
    ],
    1,
    "NEET 2013 (Karnataka) · Diazonium Salts And Other Nitrogen Containing Compounds",
    "N,N-Dimethylaniline, (CH[[SUB:3]])[[SUB:2]]N-C[[SUB:6]]H[[SUB:5]], is a tertiary aromatic amine. With NaNO[[SUB:2]] + HCl (nitrous acid) it does not form a diazonium salt; it undergoes ring nitrosation at the para position to give p-nitroso-N,N-dimethylaniline. Only primary aromatic amines give diazonium salts, so the reaction in option (A) is not correct.\n(B) primary aliphatic amine gives alcohol + N[[SUB:2]]; (C) Hinsberg reaction of a primary amine gives a sulphonamide; (D) a secondary amine gives an N-nitrosoamine. All are correct."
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
    "In the reaction\n\nA is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2013_q099_1.webp]]",
    [
      "H[[SUB:3]]PO[[SUB:2]] and H[[SUB:2]]O",
      "H[[SUP:+]]/H[[SUB:2]]O",
      "HgSO[[SUB:4]]/H[[SUB:2]]SO[[SUB:4]]",
      "Cu[[SUB:2]]Cl[[SUB:2]]"
    ],
    1,
    "NEET 2013 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "H[[SUB:3]]PO[[SUB:2]] and H[[SUB:2]]O works as a reducing agent."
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
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-mains_q066_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-mains_q066_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-mains_q066_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-mains_q066_4.webp]]"
    ],
    2,
    "AIPMT 2011 Mains · Aromatic Amines",
    "In benzylamine the electron pair present on the nitrogen is not delocalised with the benzene ring."
  ],
  [
    "In a set of reactions m-bromobenzoic acid gave a product D. Identify the product D.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q104_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q104_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q104_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q104_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q104_5.webp]]"
    ],
    3,
    "AIPMT 2011 Prelims · Aromatic Amines",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_49296e4f34d0.webp]]"
  ],
  [
    "What is the product obtained in the following reaction?\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q105_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q105_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q105_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q105_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-prelims_q105_5.webp]]"
    ],
    1,
    "AIPMT 2011 Prelims · Aromatic Amines",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_2dcdcdf42d77.webp]]"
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
    "Aniline in a set of the following reactions yielded a coloured product Y.\n\nThe structure of 'Y' would be\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-prelims_q119_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-prelims_q119_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-prelims_q119_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-prelims_q119_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-prelims_q119_5.webp]]"
    ],
    1,
    "AIPMT 2010 Prelims · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_0b3ed406c20f.webp]]"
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
    "Predict the product.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q113_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q113_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q113_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q113_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-prelims_q113_5.webp]]"
    ],
    4,
    "AIPMT 2009 · Aromatic Amines",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_c1e954a99e91.webp]]"
  ],
  [
    "In a reaction of aniline a coloured product C was obtained.\n\nThe structure of C would be\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q114_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q114_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q114_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q114_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q114_5.webp]]"
    ],
    2,
    "AIPMT 2008 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_83605e29dfd3.webp]]"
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
    "Aniline in a set of reactions yielded a product D.\n\nThe structure of the product D would be\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2005_q108_1.webp]]",
    [
      "C[[SUB:6]]H[[SUB:5]]NHOH",
      "C[[SUB:6]]H[[SUB:5]]NHCH[[SUB:2]]CH[[SUB:3]]",
      "C[[SUB:6]]H[[SUB:5]]CH[[SUB:2]]NH[[SUB:2]]",
      "C[[SUB:6]]H[[SUB:5]]CH[[SUB:2]]OH"
    ],
    4,
    "AIPMT 2005 · Aromatic Amines",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_5e355ad261e9.webp]]"
  ],
  [
    "In a reaction of aniline a coloured product C was obtained.\n\nThe structure of C would be\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q114_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q114_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q114_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q114_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2008_q114_5.webp]]"
    ],
    2,
    "AIPMT 2004 · Aromatic Amines",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_83605e29dfd3.webp]]"
  ],
  [
    "The final product C, obtained in this reaction\n\nwould be\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q115_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q115_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q115_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q115_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2003_q115_5.webp]]"
    ],
    3,
    "AIPMT 2003 · Aromatic Amines",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_eb486f4f715f.webp]]"
  ],
  [
    "Product 'P' in the above reaction is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2002_q118_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2002_q118_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2002_q118_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2002_q118_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2002_q118_5.webp]]"
    ],
    2,
    "AIPMT 2002 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_335ab472eca8.webp]]"
  ],
  [
    "Intermediates formed during reaction of\n\nare\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2001_q111_1.webp]]",
    [
      "RCONHBr and RNCO",
      "RNHCOBr and RNCO",
      "RNH $-$ Br and RCONHBr",
      "RCONBr[[SUB:2]]"
    ],
    1,
    "AIPMT 2001 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "The Hofmann bromamide reaction is as :\n\nRCONH[[SUB:2]] + Br[[SUB:2]] + KOH $\\rightarrow$ RNH[[SUB:2]]\n\nThe mechanism is as follows :\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_33cc7466f34b.webp]]"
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
    "An aniline on nitration gives\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1996_q099_1.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1996_q099_2.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1996_q099_3.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_11e5da6cc30f.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_194b1747eb14.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_d15fa82c02e8.webp]]",
      "both (a) and (c)."
    ],
    4,
    "AIPMT 1996 · Aromatic Amines",
    "The $-\\mathrm{NH}_{2}$ group is strongly activating and ortho/para-directing, so nitration of aniline puts $-\\mathrm{NO}_{2}$ at the ortho and para positions.\nThe products are o-nitroaniline (structure (c)) and p-nitroaniline (structure (a)); the para isomer predominates because the ortho positions are more hindered.\nStructure (b) is a dinitrotoluene, which cannot be formed from aniline.\n(In practice mixed acid also oxidises aniline and, through the anilinium ion, gives much m-nitroaniline, so the $-\\mathrm{NH}_{2}$ group is first protected by acetylation.)"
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
