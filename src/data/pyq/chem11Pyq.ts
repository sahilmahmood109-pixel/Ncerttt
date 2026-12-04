import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "In potash alum, the ratio of $\\mathrm{K}^{+}$and $\\mathrm{SO}_{4}^{2-}$ ions is",
    [
      "$3:2$",
      "$1:2$",
      "$2:1$",
      "$2:3$"
    ],
    2,
    "RE-NEET 2026 · Group 13 Elements Boron Family",
    "Potash alum\n$\\mathrm{K}_{2}\\mathrm{SO}_{4}\\cdot \\mathrm{Al}_{2}(\\mathrm{SO}_{4})_{3}\\cdot 24\\mathrm{H}_{2}\\mathrm{O}$\nNo. of $\\mathrm{K}^{+}=2$\nNo. of $\\mathrm{SO}_{4}^{2-}=4$\nRatio $\\frac{\\mathrm{K}^{+}}{\\mathrm{SO}_{4}^{2-}}=\\frac{2}{4}=\\frac{1}{2}$"
  ],
  [
    "The correct statement is",
    [
      "Aluminium has five valence orbitals.",
      "Boron has a maximum covalency of four.",
      "Beryllium has three valence orbitals.",
      "Magnesium has a maximum covalency of four."
    ],
    2,
    "RE-NEET 2026 · Group 13 Elements Boron Family",
    "• Aluminium has nine valence orbitals\n\n• Beryllium has four valence orbitals\n\n• Magnesium has a maximum covalency of six.\n\n• Boron has maximum covalency of four\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fqpc/1e1e6aa7-cfad-49ae-9d63-64b11342543f/55735f00-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fqpd.png]]"
  ],
  [
    "Identify the incorrect statement from the following:",
    [
      "Carbon has the ability to form $p\\pi -p\\pi$ multiple bond with itself.",
      "$\\mathrm{ECl}_{3}(\\mathrm{E}=\\mathrm{B}$ and Al$)$ is a monomer when $\\mathrm{E}=\\mathrm{B}$ and a dimer when $\\mathrm{E}=\\mathrm{Al}$.",
      "The order of catenation property of Group 14 elements is $\\mathrm{C}\\gg \\mathrm{Si}>\\mathrm{Ge}\\approx \\mathrm{Sn}$.",
      "Oxygen exhibits only -2 oxidation state."
    ],
    4,
    "NEET 2026 · Group 14 Elements Carbon Family",
    "(1) $C$ can form $p\\pi -p\\pi$ multiple bond with itself.\nIt is observed when it forms $\\mathrm{C}=\\mathrm{C}$ and $\\mathrm{C}\\equiv \\mathrm{C}$\n(2) $\\mathrm{ECl}_{3}(\\mathrm{E}=\\mathrm{B}$ and Al$)$\n$\\mathrm{BCl}_{3}$ does not form dimer.\n$\\mathrm{AlCl}_{3}$ can form dimer in $\\mathrm{Al}_{2}\\mathrm{Cl}_{6}$.\n(3) Catenation property of group $14\\mathrm{C}\\gg \\mathrm{Si}>\\mathrm{Ge}\\approx \\mathrm{Sn}$.\n(4) Oxygen exhibits oxidation state of 0 in $\\mathrm{O}_{2},-2$ in oxides, -1 in peroxides. So this statement is incorrect."
  ],
  [
    "Given below are certain cations. Using inorganic qualitative analysis, arrange them in increasing group number from 0 to $\\mathrm{VI}$.\nA. $\\mathrm{Al}^{3+}$\nB. $\\mathrm{Cu}^{2+}$\nC. $\\mathrm{Ba}^{2+}$\nD. $\\mathrm{Co}^{2+}$\nE. $\\mathrm{Mg}^{2+}$\nChoose the correct answer from the options given below.",
    [
      "B, A, D, C, E",
      "B, C, A, D, E",
      "E, C, D, B, A",
      "E, A, B, C, D"
    ],
    1,
    "NEET 2024 · Group 13 Elements Boron Family",
    "[[TABLE]]\n[[TH]]Group || Cations\nGroup-II || Cu${}^{2+}$\nGroup-III || Al${}^{3+}$\nGroup-IV || Co${}^{2+}$\nGroup-V || Ba${}^{2+}$\nGroup-VI || Mg${}^{2+}$\n[[/TABLE]]\n\nThe correct order of group number of ions is $\\mathrm{Cu}^{2+}_{(\\mathrm{B})}<\\mathrm{Al}^{3+}_{(\\mathrm{A})}<\\mathrm{Co}^{2+}_{(\\mathrm{D})}<\\mathrm{Ba}^{2+}_{(\\mathrm{C})}<\\mathrm{Mg}^{2+}_{(\\mathrm{E})}$\n$\\therefore$ The correct order is B, A, D, C, E"
  ],
  [
    "Select the element (M) whose trihalides cannot be hydrolysed to produce an ion of the form [M(H${}_{2}$O)${}_{6}$]${}^{3+}$",
    [
      "Ga",
      "In",
      "Al",
      "B"
    ],
    4,
    "NEET 2023 Manipur · Group 13 Elements Boron Family",
    "Maximum covalency of boron is four."
  ],
  [
    "Match List I with List II:\n\n[[TABLE]]\n[[TH]] || List I || || List II\n(A) || Coke || (I) || Carbon atoms are sp${}^{3}$ hybridised\n(B) || Diamond || (II) || Used as a dry lubricant\n(C) || Fullerene || (III) || Used as a reducing agent\n(D) || Graphite || (IV) || Cage like molecules\n[[/TABLE]]\n\nChoose the correct answer from the options given below:",
    [
      "A-IV, B-I, C-II, D-III",
      "A-III, B-I, C-IV, D-II",
      "A-III, B-IV, C-I, D-II",
      "A-II, B-IV, C-I, D-III"
    ],
    2,
    "NEET 2023 · Group 14 Elements Carbon Family",
    "Coke : It is used as reducing agent in carbon reduction methods. (in metallurgical process)\nDiamond : It is a allotrope of carbon in which each carbon is $\\mathrm{sp}^{3}$ hybridised.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lho6uhlx/764e4ca9-6475-49fd-b62d-202aa83c8e93/e1a30d50-f2c2-11ed-809d-67228f56bb79/file-1lho6uhly.png]]\n\nFullerene : It contains pentagonal & hexagonal rings (cage like structure)\nGraphite : It is soft solid because graphite layers are bonded with weak Vander Wall attractions."
  ],
  [
    "Taking stability as the factor, which one of the following represents correct relationship?",
    [
      "InI${}_{3}$ > InI",
      "AlCl > AlCl${}_{3}$",
      "TlI > TlI${}_{3}$",
      "TlCl${}_{3}$ > TlCl"
    ],
    3,
    "NEET 2023 · Group 13 Elements Boron Family",
    "T$l^{+}$ & I${}^{-}$ > T$l^{+3}$ & 3I${}^{-}$\ndue to inert pair effect T$l^{+}$ is more stable than T$l^{+3}$."
  ],
  [
    "Match List-I with List-II :\n\n[[TABLE]]\n[[TH]] || List-I (Compounds) || || List-II (Molecular formula)\n(a) || Borax || (i) || NaBO${}_{2}$\n(b) || Kernite || (ii) || Na${}_{2}$B${}_{4}$O${}_{7}$ . 4H${}_{2}$O\n(c) || Orthoboric acid || (iii) || H${}_{3}$BO${}_{3}$\n(d) || Borax bead || (iv) || Na${}_{2}$B${}_{4}$O${}_{7}$ . 10H${}_{2}$O\n[[/TABLE]]\n\nChoose the correct answer from the options given below :",
    [
      "(a) - (i), (b) - (iii), (c) - (iv), (d) - (ii)",
      "(a) - (iv), (b) - (ii), (c) - (iii), (d) - (i)",
      "(a) - (ii), (b) - (iv), (c) - (iii), (d) - (i)",
      "(a) - (iii), (b) - (i), (c) - (iv), (d) - (ii)"
    ],
    2,
    "NEET 2022 Phase 2 · Group 13 Elements Boron Family",
    "$\\cdot$ Borax : Na[[SUB:2]]B[[SUB:4]]O[[SUB:7]] . 10H[[SUB:2]]O = Na[[SUB:2]][B[[SUB:4]]O[[SUB:5]](OH)[[SUB:4]]] . 8H[[SUB:2]]O\n$\\cdot$ Kernite : Na[[SUB:2]]B[[SUB:4]]O[[SUB:7]] . 4H[[SUB:2]]O\n$\\cdot$ Orthoboric acid : H[[SUB:3]]BO[[SUB:3]] = B(OH)[[SUB:3]]\n$\\cdot$ Borax bead : NaBO[[SUB:2]] (Sodium metaborate)"
  ],
  [
    "Na[[SUB:2]]B[[SUB:4]]O[[SUB:7]] $\\longrightarrow ^{heat}$ X + NaBO[[SUB:2]]\nin the above reaction the product \"X\" is :",
    [
      "NaB[[SUB:3]]O[[SUB:5]]",
      "H[[SUB:3]]BO[[SUB:3]]",
      "B[[SUB:2]]O[[SUB:3]]",
      "Na[[SUB:2]]B[[SUB:2]]O[[SUB:5]]"
    ],
    3,
    "NEET 2022 Phase 2 · Group 13 Elements Boron Family",
    "Na[[SUB:2]]B[[SUB:4]]O[[SUB:7]] $\\longrightarrow ^{\\Delta }$ B[[SUB:2]]O[[SUB:3]] + 2NaBO[[SUB:2]]\nProduct X is B[[SUB:2]]O[[SUB:3]]"
  ],
  [
    "Match List-I with List-II.\n\n[[TABLE]]\n[[TH]] || List - I (Hydrides) || || List - II (Nature)\n(a) || MgH${}_{2}$ || (i) || Electron precise\n(b) || GeH${}_{4}$ || (ii) || Electron deficient\n(c) || B${}_{2}$H${}_{6}$ || (iii) || Electron rich\n(d) || HF || (iv) || Ionic\n[[/TABLE]]\n\nChoose the correct answer from the options given below:",
    [
      "(a) - (iv), (b) - (i), (c) - (ii), (d) - (iii)",
      "(a) - (iii), (b) - (i), (c) - (ii), (d) - (iv)",
      "(a) - (i), (b) - (ii), (c) - (iv), (d) - (iii)",
      "(a) - (ii), (b) - (iii), (c) - (iv), (d) - (i)"
    ],
    1,
    "NEET 2022 Phase 1 · Group 13 Elements Boron Family",
    "[[TABLE]]\n[[TH]] || List - I (Hydrides) || || List - II (Nature)\n(a) || MgH${}_{2}$ || $\\rightarrow$ || Ionic\n(b) || GeH${}_{4}$ || $\\rightarrow$ || Electron precise\n(c) || B${}_{2}$H${}_{6}$ || $\\rightarrow$ || Electron deficient\n(d) || HF || $\\rightarrow$ || Electron rich\n[[/TABLE]]\n\n(a) - (iv), (b) - (i), (c) - (ii), (d) - (iii)"
  ],
  [
    "Which of the following statement is not correct about diborane?",
    [
      "There are two 3-centre-2-eletron bonds.",
      "The four terminal B-H bonds are two centre two electron bonds.",
      "The four terminal Hydrogen atoms and the two Boron atoms lie in one plane.",
      "Both the Boron atoms are sp[[SUP:2]] hybridised."
    ],
    4,
    "NEET 2022 Phase 1 · Group 13 Elements Boron Family",
    "Each boron atoms in diborane uses sp[[SUP:3]] hybrid orbitals for bonding.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1l67ktww0/d5f2afde-28ac-4338-8590-02e3b5923427/dd3b3c00-0fd9-11ed-9c4d-73052477100a/file-1l67ktww1.png]]"
  ],
  [
    "Which of the following oxide is amphoteric in nature?",
    [
      "$\\mathrm{CO}_{2}$",
      "$\\mathrm{SnO}_{2}$",
      "$\\mathrm{SiO}_{2}$",
      "$\\mathrm{GeO}_{2}$"
    ],
    2,
    "NEET 2020 Phase 2 · Group 14 Elements Carbon Family",
    "In group 14 the metallic character increases down the group, so the dioxides become less acidic.\n$\\mathrm{CO}_{2}$, $\\mathrm{SiO}_{2}$ and $\\mathrm{GeO}_{2}$ are acidic, whereas $\\mathrm{SnO}_{2}$ (like $\\mathrm{PbO}_{2}$) is amphoteric.\n$\\mathrm{SnO}_{2}$ dissolves in acids and in alkalis: $\\mathrm{SnO}_{2}+2\\mathrm{NaOH}\\rightarrow \\mathrm{Na}_{2}\\mathrm{SnO}_{3}+\\mathrm{H}_{2}\\mathrm{O}$ and $\\mathrm{SnO}_{2}+4\\mathrm{HCl}\\rightarrow \\mathrm{SnCl}_{4}+2\\mathrm{H}_{2}\\mathrm{O}$."
  ],
  [
    "Which of the following is not correct about carbon monoxide?",
    [
      "It reduces oxygen carrying ability of blood.",
      "The carboxyhemoglobin (haemoglobin bound to CO) is less stable than oxyhaemoglobin.",
      "It produced due to incomplete combustion.",
      "It forms carboxyhaemoglobin."
    ],
    2,
    "NEET 2020 Phase 1 · Group 14 Elements Carbon Family",
    "The carboxyhaemoglobin is about 300 times more stable than oxyhaemoglobin."
  ],
  [
    "Match the following and identify the correct option.\n\n[[TABLE]]\n(A) || CO(g) + H[[SUB:2]](g) || (i) || Mg(HCO[[SUB:3]])[[SUB:2]] + Ca(HCO[[SUB:3]])[[SUB:2]]\n(B) || Temporary hardness of water || (ii) || An electron deficient hydride\n(C) || B[[SUB:2]]H[[SUB:6]] || (iii) || Synthesis gas\n(D) || H[[SUB:2]]O[[SUB:2]] || (iv) || Non-planar structure\n[[/TABLE]]",
    [
      "[[TABLE]]\n[[TH]](A) || (B) || (C) || (D)\n(iii) || (ii) || (i) || (iv)\n[[/TABLE]]",
      "[[TABLE]]\n[[TH]](A) || (B) || (C) || (D)\n(iii) || (iv) || (ii) || (i)\n[[/TABLE]]",
      "[[TABLE]]\n[[TH]](A) || (B) || (C) || (D)\n(i) || (iii) || (ii) || (iv)\n[[/TABLE]]",
      "[[TABLE]]\n[[TH]](A) || (B) || (C) || (D)\n(iii) || (i) || (ii) || (iv)\n[[/TABLE]]"
    ],
    4,
    "NEET 2020 Phase 1 · Group 13 Elements Boron Family",
    "$\\cdot$ Mixture of CO and H[[SUB:2]] gases is known as water gas or synthesis gas.\n$\\cdot$ Temporary hardness of water is due to bicarbonates of calcium and magnesium.\n$\\cdot$ Diborane (B[[SUB:2]]H[[SUB:6]]) is an electron deficient hydride.\n$\\cdot$ H[[SUB:2]]O[[SUB:2]] is non-planar molecule having open book like structure."
  ],
  [
    "Identify the correct statements from the following :\n(A) CO[[SUB:2]](g) is used as refrigerant for ice-cream and frozen food.\n(B) The structure of C[[SUB:60]] contains twelve six-carbon rings and twenty five carbon rings.\n(C) ZSM-5, a type of zeolite, is used to convert alcohols into gasoline.\n(D) CO is colourless and odourless gas.",
    [
      "(A) and (C) only",
      "(B) and (C) only",
      "(C) and (D) only",
      "(A), (B) and (C) only"
    ],
    3,
    "NEET 2020 Phase 1 · Group 14 Elements Carbon Family",
    "Dry ice is used as refrigerant. C[[SUB:60]] contains 20 six membered ring, 12 five membered rings. In the presence of a zeolite catalyst (HZSM-5), ethanol, methanol and larger alcohols can be converted into gasoline at 300-400${}^{\\circ }$\nC. CO is a tasteless, colorless, and odorless gas."
  ],
  [
    "Aluminium chloride in acidified aqueous solution forms a complex 'A', in which hybridisation state of Al is 'B'. What are 'A' and 'B', respectively?",
    [
      "$[\\mathrm{Al}(\\mathrm{H}_{2}\\mathrm{O})_{6}]^{3+}$, $\\mathrm{d}^{2}\\mathrm{sp}^{3}$",
      "$[\\mathrm{Al}(\\mathrm{H}_{2}\\mathrm{O})_{6}]^{3+}$, $\\mathrm{sp}^{3}\\mathrm{d}^{2}$",
      "$[\\mathrm{Al}(\\mathrm{H}_{2}\\mathrm{O})_{4}]^{3+}$, $\\mathrm{sp}^{3}$",
      "$[\\mathrm{Al}(\\mathrm{H}_{2}\\mathrm{O})_{4}]^{3+}$, $\\mathrm{dsp}^{2}$"
    ],
    2,
    "NEET 2019 (Odisha) · Group 13 Elements Boron Family",
    "In acidified aqueous solution $\\mathrm{AlCl}_{3}$ gives the octahedral ion $[\\mathrm{Al}(\\mathrm{H}_{2}\\mathrm{O})_{6}]^{3+}$ (A).\nThe six $\\mathrm{H}_{2}\\mathrm{O}$ ligands occupy one 3s, three 3p and two 3d orbitals of $\\mathrm{Al}^{3+}$.\nSo B is $\\mathrm{sp}^{3}\\mathrm{d}^{2}$ (outer-orbital octahedral); $\\mathrm{d}^{2}\\mathrm{sp}^{3}$ would need inner (2d) orbitals, which do not exist."
  ],
  [
    "Which of the following compounds is used in cosmetic surgery?",
    [
      "Zeolites",
      "Silica",
      "Silicates",
      "Silicones"
    ],
    4,
    "NEET 2019 (Odisha) · Group 14 Elements Carbon Family",
    "Silicones are organosilicon polymers built of $-\\mathrm{R}_{2}\\mathrm{SiO}-$ repeating units.\nThey are water-repellent, chemically inert, non-toxic and biocompatible, so they are used in surgical and cosmetic implants.\nZeolites are used as catalysts and ion-exchangers; silica and silicates are used in glass, cement and ceramics."
  ],
  [
    "Which of the following is incorrect statement?",
    [
      "GeX[[SUB:4]](X = F, Cl, Br, I) is more stable than GeX[[SUB:2]]",
      "SnF[[SUB:4]] is ionic in nature",
      "PbF[[SUB:4]] is covalent in nature",
      "SiCl[[SUB:4]] is easily hydrolysed"
    ],
    3,
    "NEET 2019 · Group 14 Elements Carbon Family",
    "PbF[[SUB:4]] is an ionic compound."
  ],
  [
    "Which of the following species is not stable?",
    [
      "[Sn(OH)[[SUB:6]]][[SUP:2-]]",
      "[SiCl[[SUB:6]]][[SUP:2–]]",
      "[SiF[[SUB:6]]][[SUP:2–]]",
      "[GeCl[[SUB:6]]][[SUP:2–]]"
    ],
    2,
    "NEET 2019 · Group 14 Elements Carbon Family",
    "[SiCl[[SUB:6]]][[SUP:2–]] does not exist because six large chloride ions cannot be accommodated around Si[[SUP:+4]] due to its small size."
  ],
  [
    "Which one of the following elements is unable\nto form MF[[SUB:6]][[SUP:3–]] ion?",
    [
      "Ga",
      "Al",
      "B",
      "In"
    ],
    3,
    "NEET 2018 · Group 13 Elements Boron Family",
    "Boron does not have vacant d-orbitals in\nits valence shell, so it cannot extend its covalency\nbeyond 4. i.e., ‘B’ cannot form the ions like MF[[SUB:6]][[SUP:3–]]."
  ],
  [
    "It is because of inability of ns[[SUP:2]] electrons of the valence shell to participate in bonding that",
    [
      "Sn[[SUP:2+]] is oxidising while Pb[[SUP:4+]] is reducing",
      "Sn[[SUP:2+]] and Pb[[SUP:2+]] are both oxidising and reducing",
      "Sn[[SUP:4+]] is reducing while Pb[[SUP:4+]] is oxidising",
      "Sn[[SUP:2+]] is reducing while Pb[[SUP:4+]] is oxidising"
    ],
    4,
    "NEET 2017 · Group 14 Elements Carbon Family",
    "The inertness of s-subshell electrons\ntowards bond formation is known as inert pair\neffect. This effect increases down the group thus,\nfor Sn, +4 oxidation state is more stable, whereas,\nfor Pb, +2 oxidation state is more stable, i.e., Sn[[SUP:2+]] is\nreducing while Pb[[SUP:4+]] is oxidising"
  ],
  [
    "Boric acid is an acid because its molecule",
    [
      "contains replaceable H[[SUP:+]] ion",
      "gives up a proton",
      "accepts OH[[SUP:$-$]] from water releasing proton",
      "combines with proton from water molecule."
    ],
    3,
    "NEET 2016 Phase 2 · Group 13 Elements Boron Family",
    "Boric acid behaves as a Lewis acid, by accepting\na pair of electrons from OH[[SUP:–]]\nion of water thereby\nreleasing a proton.\n\nH-OH+B(OH)[[SUB:3]] $\\rightarrow$ [B(OH)[[SUB:4]]][[SUP:–]]\n+ H[[SUP:+]]"
  ],
  [
    "AlF[[SUB:3]] is soluble in HF only in presence of KF. It is due to the formation of",
    [
      "K[[SUB:3]][AlF[[SUB:3]]H[[SUB:3]]]",
      "K[[SUB:3]][AlF[[SUB:6]]]",
      "AlH[[SUB:3]]",
      "K[AlF[[SUB:3]]H]"
    ],
    2,
    "NEET 2016 Phase 2 · Group 13 Elements Boron Family",
    "AlF[[SUB:3]] is insoluble in anhydrous HF because the\nF[[SUP:–]]\nions are not available in hydrogen bonded HF\nbut, it becomes soluble in presence of little amount\nof KF due to formation of complex, K[[SUB:3]][AIF[[SUB:6]]].\n\nAIF[[SUB:3]] + 3KF $\\rightarrow$ K[[SUB:3]][AIF[[SUB:6]]]."
  ],
  [
    "The stability of +1 oxidation state among Al, Ga, In and Tl increases in the sequence",
    [
      "Al < Ga < In < Tl",
      "Tl < In < Ga < Al",
      "In < Tl < Ga < Al",
      "Ga < In < Al < Tl"
    ],
    1,
    "AIPMT 2015 · Group 13 Elements Boron Family",
    "The given elements belong to 13th group.\nThe elements mainly exhibit +3 and +1 oxidation\nstates. As we know, the stability of lower oxidation\nstate i.e., +1 state, increases on moving down the\ngroup due to inert pair effect. The, stability follows\nthe order :\n\nAl < Ga < In < Tl"
  ],
  [
    "Which statement is wrong?",
    [
      "Beryl is an example of cyclic silicate.",
      "Mg[[SUB:2]]SiO[[SUB:4]] is orthosilicate.",
      "Basic structural unit in silicates is the SiO[[SUB:4]] tetrahedron.",
      "Feldspars are not aluminosilicates."
    ],
    4,
    "NEET 2013 (Karnataka) · Group 14 Elements Carbon Family",
    "Feldspars are three dimensional\naluminosilicates."
  ],
  [
    "Which of these is not a monomer for a high molecular mass silicone polymer?",
    [
      "Me[[SUB:3]]SiCl",
      "PhSiCl[[SUB:3]]",
      "MeSiCl[[SUB:3]]",
      "Me[[SUB:2]]SiCl[[SUB:2]]"
    ],
    1,
    "NEET 2013 · Group 14 Elements Carbon Family",
    "Since Me[[SUB:3]]SiCl contains only one Cl,\ntherefore it can’t form high molecular mass\nsilicon polymer. It can form only dimer."
  ],
  [
    "The basic structural unit of silicates is",
    [
      "SiO[[SUB:3]][[SUP:2$-$]]",
      "SiO${}_{4}^{2-}$",
      "SiO[[SUP:$-$]]",
      "SiO${}_{4}^{4-}$"
    ],
    4,
    "NEET 2013 · Group 14 Elements Carbon Family",
    "SiO${}_{4}^{4-}$ orthosilicate is basic unit of silicates."
  ],
  [
    "Which of the following statements is incorrect?",
    [
      "Pure sodium metal dissolves in liquid ammonia to give blue solution.",
      "NaOH reacts with glass to give sodium silicate.",
      "Aluminium reacts with excess NaOH to give Al(OH)[[SUB:3]].",
      "NaHCO[[SUB:3]] on heating gives Na[[SUB:2]]CO[[SUB:3]]."
    ],
    3,
    "AIPMT 2011 Mains · Group 13 Elements Boron Family",
    "Al reacts with NaOH to give sodium\nmetaaluminate.\n\n2Al(s) + 2NaOH (aq) + 2H[[SUB:2]]O(l) $\\rightarrow$ 2NaAlO[[SUB:2]] + 3H[[SUB:2]]"
  ],
  [
    "Which of the following oxide is amphoteric?",
    [
      "SnO[[SUB:2]]",
      "CaO",
      "SiO[[SUB:2]]",
      "CO[[SUB:2]]"
    ],
    1,
    "AIPMT 2011 Mains · Group 14 Elements Carbon Family",
    "SnO[[SUB:2]]\nreacts with acid as well as base. So\nSnO[[SUB:2]]\nis an amphoteric.\n\nSnO[[SUB:2]]\n+ 4HCl $\\rightarrow$ SnCl[[SUB:2]]\n+ 2H[[SUB:2]]O\n\nSnO[[SUB:2]]\n+ 2NaOH $\\rightarrow$ Na[[SUB:2]]SnO[[SUB:3]]\n+ H[[SUB:2]]O\n\nCaO is basic in nature while SiO[[SUB:2]]\nand CO[[SUB:2]]\nare acidic\nin nature."
  ],
  [
    "Name the two type of the structure of silicate in which one oxygen atom of [SiO[[SUB:4]]][[SUP:4$-$]] is shared?",
    [
      "Linear chain silicate",
      "Sheet silicate",
      "Pyrosilicate",
      "Three dimensional"
    ],
    3,
    "AIPMT 2011 Prelims · Group 14 Elements Carbon Family",
    "Pyrosilicate contains two units of SiO[[SUB:4]][[SUP:4–]]\njoined along a corner containing oxygen atom.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek43kqnyd/7acae779-da18-4470-b621-14e87adb27ef/27e7ff50-1d56-11ea-a7bc-b7b08ce8d541/file-7kejek43kqnye-398w.jpg]]"
  ],
  [
    "Which one of the following molecular hydrides acts as a Lewis acid?",
    [
      "NH[[SUB:3]]",
      "H[[SUB:2]]O",
      "B[[SUB:2]]H[[SUB:6]]",
      "CH[[SUB:4]]"
    ],
    3,
    "AIPMT 2010 Prelims · Group 13 Elements Boron Family",
    "Among the given molecules, only diborane(B[[SUB:2]]H[[SUB:6]]) is\nelectron deficient i.e., it does not complete octet.\n\nThus, it acts as a Lewis acid.\n\nNH[[SUB:3]] and H[[SUB:2]]O being electron rich species behave as\nLewis base."
  ],
  [
    "The tendency of BF[[SUB:3]], BCl[[SUB:3]] and BBr[[SUB:3]] to behave as Lewis acid decreases in the sequence",
    [
      "BCl[[SUB:3]] > BF[[SUB:3]] > BBr[[SUB:3]]",
      "BBr[[SUB:3]] > BCl[[SUB:3]] > BF[[SUB:3]]",
      "BBr[[SUB:3]] > BF[[SUB:3]] > BCl[[SUB:3]]",
      "BF[[SUB:3]] > BCl[[SUB:3]] > BBr[[SUB:3]]"
    ],
    2,
    "AIPMT 2010 Prelims · Group 13 Elements Boron Family",
    "In BF[[SUB:3]], p-p overlap between B and F is\nmaximum due to identical size and energy of\np-orbitals, so electron deficiency in boron of BF[[SUB:3]]\nis neutralized partially to the maximum extent by\nback donation. Also, the tendency to back\ndonate decreases from F to I. So the order will\nbe:\n\nBBr[[SUB:3]] > BCl[[SUB:3]] > BF[[SUB:3]]"
  ],
  [
    "The stability of +1 oxidation state among Al, Ga, In and Tl increases in the sequence",
    [
      "Al < Ga < In < Tl",
      "Tl < In < Ga < Al",
      "In < Tl < Ga < Al",
      "Ga < In < Al < Tl"
    ],
    1,
    "AIPMT 2009 · Group 13 Elements Boron Family",
    "The given elements belong to 13th group.\nThe elements mainly exhibit +3 and +1 oxidation\nstates. As we know, the stability of lower oxidation\nstate i.e., +1 state, increases on moving down the\ngroup due to inert pair effect. The, stability follows\nthe order :\n\nAl < Ga < In < Tl"
  ],
  [
    "The straight chain polymer is formed by",
    [
      "hydrolysis of CH[[SUB:3]]SiCl[[SUB:3]] followed by condensation polymerisation",
      "hydrolysis of (CH[[SUB:3]])[[SUB:4]]Si by addition polymerisation",
      "hydrolysis of (CH[[SUB:3]])[[SUB:2]]SiCl[[SUB:2]] followed by condensation polymerisation",
      "hydrolysis of (CH[[SUB:3]])[[SUB:3]]SiCl followed by condensation polymerisation."
    ],
    3,
    "AIPMT 2009 · Group 14 Elements Carbon Family",
    "Hydrolysis of (CH[[SUB:3]])[[SUB:2]]SiCl[[SUB:2]] followed by\ncondensation polymerization.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek458hrev/c87a7112-a2e5-4146-961a-621b4fbd7345/d40b6170-1e3f-11ea-a7bc-b7b08ce8d541/file-7kejek458hrew-500w.jpg]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek458mrut/1b1f2ef1-8035-4ce2-b3a4-52905ae004b4/5f6eab50-1e40-11ea-a7bc-b7b08ce8d541/file-7kejek458mruu-860w.jpg]]"
  ],
  [
    "Which of the following oxidation states are the most characteristic for lead and tin respectively?",
    [
      "+2, +4",
      "+4, +4",
      "+2, +2",
      "+4, +2"
    ],
    1,
    "AIPMT 2007 · Group 14 Elements Carbon Family",
    "The tendency to from +2 ionic state increases\non moving down the group due to inert pair effect.\nMost characteristic oxidation state for lead and tin\nare +2, +4 respectively."
  ],
  [
    "Which of the following anions is present in the chain structure of silicates?",
    [
      "(Si[[SUB:2]]O${}_{5}^{2-}$)[[SUB:n]]",
      "(SiO${}_{3}^{2-}$)[[SUB:n]]",
      "SiO${}_{4}^{4-}$",
      "Si[[SUB:2]]O${}_{7}^{6-}$"
    ],
    2,
    "AIPMT 2007 · Group 14 Elements Carbon Family",
    "[SiO[[SUB:3]][[SUP:2–]]][[SUB:n]] and [Si[[SUB:4]]O[[SUB:11]]][[SUP:6–]] have chain structure of\nsilicates."
  ],
  [
    "The correct order regarding the electronegativity of hybrid orbitals of carbon is",
    [
      "sp < sp[[SUP:2]] < sp[[SUP:3]]",
      "sp > sp[[SUP:2]] < sp[[SUP:3]]",
      "sp > sp[[SUP:2]] > sp[[SUP:3]]",
      "sp < sp[[SUP:2]] > sp[[SUP:3]]"
    ],
    3,
    "AIPMT 2006 · Group 14 Elements Carbon Family",
    "Among the three given hybrid orbitals, sp\nhybrid orbital is most electronegative.\nContribution of s in sp hybrid orbital is maximum\n(50%) so this orbital is closer to nucleus. Naturally it will have greater tendency to pull electron\ntowards it. Hence it becomes more electronegative\nand sp[[SUP:3]] becomes least electronegative as it has\nonly 25% s-character."
  ],
  [
    "$\\mathrm{Al}_{2}\\mathrm{O}_{3}$ can be converted to anhydrous $\\mathrm{AlCl}_{3}$ by heating",
    [
      "$\\mathrm{Al}_{2}\\mathrm{O}_{3}$ with $\\mathrm{HCl}$ gas",
      "$\\mathrm{Al}_{2}\\mathrm{O}_{3}$ with $\\mathrm{NaCl}$ in solid state",
      "a mixture of $\\mathrm{Al}_{2}\\mathrm{O}_{3}$ and carbon in dry $\\mathrm{Cl}_{2}$ gas",
      "$\\mathrm{Al}_{2}\\mathrm{O}_{3}$ with $\\mathrm{Cl}_{2}$ gas"
    ],
    3,
    "AIPMT 2006 · Group 13 Elements Boron Family",
    "The Al–O bond is very strong, so chlorine alone cannot displace oxygen from $\\mathrm{Al}_{2}\\mathrm{O}_{3}$; carbon is added to remove the oxygen as CO.\n$\\mathrm{Al}_{2}\\mathrm{O}_{3}+3\\mathrm{C}+3\\mathrm{Cl}_{2}\\rightarrow 2\\mathrm{AlCl}_{3}+3\\mathrm{CO}$ (on heating)\nThe reaction is done in dry chlorine because $\\mathrm{AlCl}_{3}$ is hydrolysed by moisture; this gives anhydrous $\\mathrm{AlCl}_{3}$.\nWith HCl gas water is formed, which hydrolyses the chloride; NaCl does not react with $\\mathrm{Al}_{2}\\mathrm{O}_{3}$."
  ],
  [
    "Which of the following is the electron deficient molecule?",
    [
      "$\\mathrm{B}_{2}\\mathrm{H}_{6}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{6}$",
      "$\\mathrm{PH}_{3}$",
      "$\\mathrm{SiH}_{4}$"
    ],
    1,
    "AIPMT 2005 · Group 13 Elements Boron Family",
    "$\\mathrm{B}_{2}\\mathrm{H}_{6}$ has only $2\\times 3+6\\times 1=12$ valence electrons, but its structure has 8 B–H links, which as normal bonds would need 16 electrons.\nIt is held together by four terminal 2c–2e B–H bonds and two 3c–2e B–H–B (banana) bridge bonds, so diborane is electron deficient.\n$\\mathrm{C}_{2}\\mathrm{H}_{6}$ and $\\mathrm{SiH}_{4}$ are electron-precise (all valence electrons in normal bonds), and $\\mathrm{PH}_{3}$ is electron-rich (a lone pair on P)."
  ],
  [
    "Which one of the following statements about the zeolite is false?",
    [
      "They are used as cation exchangers.",
      "They have open structure which enables them to take up small molecules.",
      "Zeolites are aluminosilicates having three dimensional network.",
      "Some of the SiO${}_{4}^{4-}$ units are replaced by AlO${}_{4}^{5-}$ and AlO${}_{6}^{9-}$ ions in zeolites."
    ],
    4,
    "AIPMT 2004 · Group 14 Elements Carbon Family",
    "Zeolites are alumino silicates having three\ndimensional open structure in which four or six\nmembered ring predominates. Thus, due to open\nchain structure, they have cavities and can take up\nwater and other small molecules."
  ],
  [
    "Which one of the following compounds is not a protonic acid?",
    [
      "B(OH)[[SUB:3]]",
      "PO(OH)[[SUB:3]]",
      "SO(OH)[[SUB:2]]",
      "SO[[SUB:2]](OH)[[SUB:2]]"
    ],
    1,
    "AIPMT 2003 · Group 13 Elements Boron Family",
    "B(OH)[[SUB:3]] does not provide H[[SUP:+]] ions in water\ninstead it accepts OH[[SUP:–]] ion and hence it is Lewis\nacid.\n\nB(OH)[[SUB:3]] + H[[SUB:2]]O ⇌ [B(OH)[[SUB:4]]][[SUP:-]] + H[[SUP:+]]"
  ],
  [
    "In borax bead test which compound is formed?",
    [
      "ortho borate",
      "meta borate",
      "double oxide",
      "tetra borate"
    ],
    2,
    "AIPMT 2002 · Group 13 Elements Boron Family",
    "On heating, borax loses its water of crystallisation and then forms a transparent glassy bead of sodium metaborate and boric anhydride:\n$\\mathrm{Na}_{2}\\mathrm{B}_{4}\\mathrm{O}_{7}\\cdot 10\\mathrm{H}_{2}\\mathrm{O}\\rightarrow \\mathrm{Na}_{2}\\mathrm{B}_{4}\\mathrm{O}_{7}+10\\mathrm{H}_{2}\\mathrm{O}$; $\\mathrm{Na}_{2}\\mathrm{B}_{4}\\mathrm{O}_{7}\\rightarrow 2\\mathrm{NaBO}_{2}+\\mathrm{B}_{2}\\mathrm{O}_{3}$\nThe $\\mathrm{B}_{2}\\mathrm{O}_{3}$ of the bead combines with the oxide of a transition metal to give a coloured metaborate, e.g. $\\mathrm{CuO}+\\mathrm{B}_{2}\\mathrm{O}_{3}\\rightarrow \\mathrm{Cu}(\\mathrm{BO}_{2})_{2}$ (blue).\nSo the compound formed in the borax bead test is a metaborate."
  ],
  [
    "PbO[[SUB:2]]  $\\rightarrow$ PbO; $\\Delta$G[[SUB:298]] < 0\n\nSnO[[SUB:2]] $\\rightarrow$ SnO;  $\\Delta$G[[SUB:298]] > 0\n\nMost probable oxidation state of Pb and Sn will be",
    [
      "Pb[[SUP:4+]], Sn[[SUP:4+]]",
      "Pb[[SUP:4+]], Sn[[SUP:2+]]",
      "Pb[[SUP:2+]], Sn[[SUP:2+]]",
      "Pb[[SUP:2+]], Sn[[SUP:4+]]"
    ],
    4,
    "AIPMT 2001 · Group 14 Elements Carbon Family",
    "PbO[[SUB:2]] → PbO\n\nPb has +4 oxidation state In PbO[[SUB:2]].\n\nPb has +2 oxidation state In PbO.\n\nHere $\\Delta$G is negative that is why reaction is spontaneous and\nPb[[SUP:4+]] is reduced to Pb[[SUP:2+]]; thus, Pb[[SUP:2+]] is most probable\noxidation state of Pb.\n\nSnO[[SUB:2]] $\\rightarrow$ SnO;\n\nSn has +4 oxidation state In SnO[[SUB:2]].\n\nSn has +2 oxidation state In SnO.\n\n$\\Delta$G is positive that is why reaction is not spontaneous\nthus, +4 oxidation state of Sn is more stable as it does\nnot change to +2 oxidation state spontaneously."
  ],
  [
    "Which compound is electron deficient?",
    [
      "BeCl[[SUB:2]]",
      "BCl[[SUB:3]]",
      "CCl[[SUB:4]]",
      "PCl[[SUB:5]]"
    ],
    2,
    "AIPMT 2000 · Group 13 Elements Boron Family",
    "In BCl[[SUB:3]]\nthe central atom ‘B’ is sp[[SUP:2]]\nhybridised\nand contains only ‘six’ electrons in its valence shell.\nTherefore it is electron deficient."
  ],
  [
    "Which of the following does not show electrical conduction?",
    [
      "Potassium",
      "Graphite",
      "Diamond",
      "Sodium"
    ],
    3,
    "AIPMT 1999 · Group 14 Elements Carbon Family",
    "In diamond every carbon atom is $sp^{3}$ hybridised and bonded tetrahedrally to four other carbon atoms; all valence electrons are held in localised bonds and there are no free electrons, so diamond is an insulator.\nGraphite conducts through its delocalised $\\pi$-electrons, and sodium and potassium are metals with free electrons."
  ],
  [
    "The type of hybridisation of boron in diborane is",
    [
      "$sp$-hybridisation",
      "$sp^{2}$-hybridisation",
      "$sp^{3}$-hybridisation",
      "$sp^{3}d^{2}$-hybridisation"
    ],
    3,
    "AIPMT 1999 · Group 13 Elements Boron Family",
    "In $\\mathrm{B}_{2}\\mathrm{H}_{6}$ each boron forms two terminal B–H bonds and takes part in two B–H–B bridge bonds (three-centre two-electron bonds).\nThe four bonds around each boron are arranged roughly tetrahedrally, so boron uses four $sp^{3}$ hybrid orbitals (one of them is initially empty).\nHence boron in diborane is $sp^{3}$ hybridised."
  ],
  [
    "Percentage of lead in lead pencil is",
    [
      "zero",
      "20",
      "80",
      "70"
    ],
    1,
    "AIPMT 1999 · Group 14 Elements Carbon Family",
    "The \"lead\" of a pencil is a mixture of graphite and clay; it contains no metallic lead.\nSo the percentage of lead in a lead pencil is zero."
  ],
  [
    "In graphite, electrons are",
    [
      "localised on each C-atom",
      "localised on every third C-atom",
      "spread out between the structure",
      "present in antibonding orbital."
    ],
    3,
    "AIPMT 1997 · Group 14 Elements Carbon Family",
    "In graphite each carbon is $sp^{2}$ hybridised and forms three σ bonds with neighbouring carbons in the same hexagonal layer.\nThe fourth valence electron of each carbon occupies an unhybridised p orbital; these p orbitals overlap sideways to form a π system that extends over the whole layer.\nThese π electrons are delocalised (spread out) over the structure, which is why graphite conducts electricity along its layers."
  ],
  [
    "Boron compounds behave as Lewis acids, because of their",
    [
      "ionisation property",
      "electron deficient nature",
      "acidic nature",
      "covalent nature."
    ],
    2,
    "AIPMT 1996 · Group 13 Elements Boron Family",
    "In compounds such as $\\mathrm{BF}_{3}$ and $\\mathrm{BCl}_{3}$, boron has only six electrons in its valence shell and one vacant p orbital.\nIt can therefore accept a lone pair from a donor to complete its octet, e.g. $\\mathrm{BF}_{3}+:\\mathrm{NH}_{3}\\rightarrow \\mathrm{F}_{3}\\mathrm{B}\\leftarrow \\mathrm{NH}_{3}$.\nThis electron-deficient nature makes boron compounds Lewis acids."
  ],
  [
    "Aluminium (III) chloride forms a dimer because aluminium",
    [
      "belongs to 3[[SUP:rd]] group",
      "can have higher coordination number",
      "cannot form a trimer",
      "has high ionization energy."
    ],
    2,
    "AIPMT 1995 · Group 13 Elements Boron Family",
    "In monomeric $\\mathrm{AlCl}_{3}$, Al is surrounded by only six electrons (coordination number 3) and has vacant orbitals.\nAl raises its coordination number to 4 by accepting a lone pair from a Cl atom of a neighbouring $\\mathrm{AlCl}_{3}$ molecule.\nTwo such Cl bridges give the dimer $\\mathrm{Al}_{2}\\mathrm{Cl}_{6}$, in which each Al is tetrahedrally surrounded by four Cl atoms."
  ],
  [
    "Carbon and silicon belong to (IV) group. The maximum coordination number of carbon in commonly occurring compounds is 4, whereas that of silicon is 6. This is due to",
    [
      "availability of low lying d-orbitals in silicon",
      "large size of silicon",
      "more electropositive nature of silicon",
      "both (b) and (c)."
    ],
    1,
    "AIPMT 1994 · Group 14 Elements Carbon Family",
    "Carbon (second period) has only 2s and 2p orbitals in its valence shell, so it can form at most four bonds.\nSilicon (third period) has vacant 3d orbitals of low energy in its valence shell, which it can use to expand its octet.\nHence Si can show coordination number 6, as in $[\\mathrm{SiF}_{6}]^{2-}$, whereas the corresponding carbon species does not exist."
  ],
  [
    "Which of the following statements about $\\mathrm{H}_{3}\\mathrm{BO}_{3}$ is not correct?",
    [
      "It has a layer structure in which planar $\\mathrm{BO}_{3}$ units are joined by hydrogen bonds.",
      "It does not act as proton donor but acts as a Lewis acid by accepting hydroxyl ion.",
      "It is a strong tribasic acid.",
      "It is prepared by acidifying an aqueous solution of borax."
    ],
    3,
    "AIPMT 1994 · Group 13 Elements Boron Family",
    "Boric acid does not release its own protons; it accepts $\\mathrm{OH}^{-}$ from water: $\\mathrm{B}(\\mathrm{OH})_{3}+2\\mathrm{H}_{2}\\mathrm{O}\\rightarrow [\\mathrm{B}(\\mathrm{OH})_{4}]^{-}+\\mathrm{H}_{3}\\mathrm{O}^{+}$ — statement 2 is true.\nIt is therefore a weak monobasic acid ($K_{a}\\approx 6\\times 10^{-10}$), not a strong tribasic acid — statement 3 is false.\nIn the crystal, planar $\\mathrm{BO}_{3}$ units are linked by hydrogen bonds into layers — statement 1 is true.\nIt is made by acidifying borax: $\\mathrm{Na}_{2}\\mathrm{B}_{4}\\mathrm{O}_{7}+2\\mathrm{HCl}+5\\mathrm{H}_{2}\\mathrm{O}\\rightarrow 2\\mathrm{NaCl}+4\\mathrm{H}_{3}\\mathrm{BO}_{3}$ — statement 4 is true."
  ],
  [
    "In graphite, electrons are",
    [
      "localised on each C-atom",
      "localised on every third C-atom",
      "spread out between the structure",
      "present in antibonding orbital."
    ],
    3,
    "AIPMT 1993 · Group 14 Elements Carbon Family",
    "In graphite each carbon is $sp^{2}$ hybridised and forms three σ bonds with neighbouring carbons in the same hexagonal layer.\nThe fourth valence electron of each carbon occupies an unhybridised p orbital; these p orbitals overlap sideways to form a π system that extends over the whole layer.\nThese π electrons are delocalised (spread out) over the structure, which is why graphite conducts electricity along its layers."
  ],
  [
    "Which of the following types of forces bind together the carbon atoms in diamond?",
    [
      "Ionic",
      "Covalent",
      "Dipolar",
      "van der Waals"
    ],
    2,
    "AIPMT 1992 · Group 14 Elements Carbon Family",
    "Diamond is a covalent network solid: each $sp^{3}$ hybridised carbon is joined to four other carbons by C–C σ bonds (154 pm) in a three-dimensional tetrahedral network.\nAll the atoms are identical, so there are no ions or permanent dipoles; van der Waals forces hold the layers of graphite, not the atoms of diamond.\nThese strong covalent bonds make diamond the hardest natural substance."
  ],
  [
    "Which of the following is an insulator?",
    [
      "Graphite",
      "Aluminum",
      "Diamond",
      "Silicon"
    ],
    3,
    "AIPMT 1992 · Group 14 Elements Carbon Family",
    "In diamond all four valence electrons of every carbon are held in localised C–C σ bonds, so there are no mobile electrons and diamond is an insulator.\nGraphite conducts through the delocalised π electrons of its layers, aluminium is a metal, and silicon is a semiconductor."
  ],
  [
    "The substance used as a smoke screen in warfare is",
    [
      "$\\mathrm{SiCl}_{4}$",
      "$\\mathrm{PH}_{3}$",
      "$\\mathrm{PCl}_{5}$",
      "acetylene."
    ],
    1,
    "AIPMT 1989 · Group 14 Elements Carbon Family",
    "$\\mathrm{SiCl}_{4}$ is hydrolysed at once by moisture in the air: $\\mathrm{SiCl}_{4}+4\\mathrm{H}_{2}\\mathrm{O}\\rightarrow \\mathrm{Si}(\\mathrm{OH})_{4}+4\\mathrm{HCl}$.\nThe fine particles of silicic acid and the HCl fumes, which pick up more moisture, form a dense white cloud; mixed with ammonia (giving $\\mathrm{NH}_{4}\\mathrm{Cl}$ smoke as well) it is used for smoke screens.\n$\\mathrm{PH}_{3}$ is a poisonous gas and acetylene a fuel gas; neither gives a lasting smoke."
  ]
];

export const chem11Pyqs: Question[] = buildChapterPyqs('chem-ch11', RAW_PYQS);
