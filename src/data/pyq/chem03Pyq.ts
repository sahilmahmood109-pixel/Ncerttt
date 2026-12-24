import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "Among the following options, the correct trend in the electron gain enthalpy is",
    [
      "$\\mathrm{I}>\\mathrm{Br}>\\mathrm{Cl}>\\mathrm{F}$",
      "$\\mathrm{F}>\\mathrm{Cl}>\\mathrm{Br}>\\mathrm{I}$",
      "$\\mathrm{Br}>\\mathrm{Cl}>\\mathrm{F}>\\mathrm{I}$",
      "$\\mathrm{Cl}>\\mathrm{F}>\\mathrm{Br}>\\mathrm{I}$"
    ],
    4,
    "RE-NEET 2026 · Electron Gain Enthalpy",
    "$\\text{ Group 17 Elements }\\text{ Electron gain enthalpy (kJ/mol) }$\n$\\mathrm{F}-328$\n$\\mathrm{Cl}-349$\n$\\mathrm{Br}-325$\n$\\mathrm{I}-295$\n\nSo, the correct order of electron gain enthalpy is $\\mathrm{Cl}>\\mathrm{F}>\\mathrm{Br}>\\mathrm{I}$."
  ],
  [
    "Given below are two statements: One is labelled as Assertion A and the other is labelled as Reason R.\nAssertion A: The first ionization enthalpy of O is lower than that of N and F .\nReason R: The loss of an electron from O leads to stable half-filled $p$ orbital\nIn light of the above statements, choose the most appropriate answer from the options given below:\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q098_1.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q098_2.webp]]",
    [
      "$\\mathbf{A}$ is not correct but $\\mathbf{R}$ is correct",
      "Both $\\mathbf{A}$ and $\\mathbf{R}$ are correct and $\\mathbf{R}$ is the correct explanation of $\\mathbf{A}$",
      "Both $\\mathbf{A}$ and $\\mathbf{R}$ are correct and $\\mathbf{R}$ is NOT the correct explanation of $\\mathbf{A}$",
      "$\\mathbf{A}$ is correct but $\\mathbf{R}$ is not correct."
    ],
    2,
    "RE-NEET 2026 · Ionization Energy",
    "$N=1s^{2}2s^{2}2p^{3}$\n$F:1s^{2}2s^{2}2p^{5}$\n\nFirst ionization enthalpy ( $\\Delta _{\\mathrm{i}}\\mathrm{H}$ )\n$(\\Delta _{\\mathrm{i}}\\mathrm{H})\\text{ for }\\mathrm{N}=1402\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$\n$\\Delta _{\\mathrm{i}}\\mathrm{H}$ for $\\mathrm{O}=1314\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$\n$\\Delta _{\\mathrm{i}}\\mathrm{H}$ for $\\mathrm{F}=1681\\ \\mathrm{kJ}/\\mathrm{mol}$\nDue to half filled stable electronic configuration of nitrogen, It's first ionization enthalpy is higher than that of oxygen\n\n$\\mathrm{O}(\\ \\mathrm{g})\\longrightarrow \\mathrm{O}^{+}(\\mathrm{g})+\\mathrm{e}^{-}$\n$2\\ \\mathrm{s}^{2}2\\mathrm{p}^{4}\\ \\ \\ \\ \\ \\ \\ \\ \\ \\ 2\\ \\mathrm{s}^{2}2\\mathrm{p}^{3}$\n\n                        (half filled p subshell)"
  ],
  [
    "The correct order of increasing metallic character of $\\mathrm{Na},\\mathrm{Be},\\mathrm{P},\\mathrm{Mg}$ and Si is",
    [
      "$\\mathrm{P}<\\mathrm{Si}<\\mathrm{Be}<\\mathrm{Mg}<\\mathrm{Na}$",
      "$\\mathrm{P}<\\mathrm{Si}<\\mathrm{Na}<\\mathrm{Mg}<\\mathrm{Be}$",
      "$\\mathrm{P}<\\mathrm{Mg}<\\mathrm{Be}<\\mathrm{Si}<\\mathrm{Na}$",
      "$\\mathrm{Be}<\\mathrm{Si}<\\mathrm{P}<\\mathrm{Mg}<\\mathrm{Na}$"
    ],
    1,
    "NEET 2026 · Periodic Table And Its Features",
    "On moving left to right in a period, metallic character decreases and on moving top to bottom in a group, metallic character increases. So, the correct order of increasing metallic character is\n$\\mathrm{P}<\\mathrm{Si}<\\mathrm{Be}<\\mathrm{Mg}<\\mathrm{Na}$\n$\\text{ Electronegativity }\\propto \\frac{1}{\\text{ Metallic character }}$\n\n$\\ \\mathrm{Na}\\mathrm{Mg}\\mathrm{Be}\\mathrm{Si}\\mathrm{P}$\n$\\text{ Electronegativity (On Pauling scale) }0.91.21.51.82.1$"
  ],
  [
    "Identify the incorrect statement from the following :",
    [
      "The largest and the smallest species among $\\mathrm{Mg},\\mathrm{Mg}^{2+},\\mathrm{Al}$ and $\\mathrm{Al}^{3+}$ are Al and $\\mathrm{Mg}^{2+}$ respectively.",
      "The IUPAC name of the element with atomic number 107 is Unnilseptium.",
      "The similarity in behaviour of Li with Mg is referred to as 'diagonal relationship'",
      "The oxidation state and covalency of Al in $[\\mathrm{AlCl}(\\mathrm{H}_{2}\\mathrm{O})_{5}]^{2+}$ are 3 and 6, respectively."
    ],
    1,
    "NEET 2026 · Periodic Table And Its Features",
    "The largest species is Mg and the smallest one is $\\mathrm{Al}^{3+}$ among $\\mathrm{Mg},\\mathrm{Mg}^{2+},\\mathrm{Al}$ and $\\mathrm{Al}^{3+}$.\n\n• Unnilseptium element has atomic number 107\n\n• $\\mathrm{Li}$ and Mg are diagonally related and have similar properties.\n\n• The oxidation state and covalency of Al in $[\\mathrm{AlCl}(\\mathrm{H}_{2}\\mathrm{O})_{5}]^{2+}$ are +3 and 6 respectively\n\n∴ Statement A is incorrect"
  ],
  [
    "Which of the following statements are true?\nA. Unlike Ga that has a very high melting point, Cs has a very low melting point.\nB. On Pauling scale, the electronegativity values of N and Cl are not the same.\nC. $\\mathrm{Ar},\\mathrm{K}^{+},\\mathrm{Cl}^{-},\\mathrm{Ca}^{2+}$, and $\\mathrm{S}^{2-}$ are all isoelectronic species.\nD. The correct order of the first ionization enthalpies of $\\mathrm{Na},\\mathrm{Mg},\\mathrm{Al}$, and Si is $\\mathrm{Si}>\\mathrm{Al}>\\mathrm{Mg}>\\mathrm{Na}$.\nE. The atomic radius of Cs is greater than that of Li and Rb.\nChoose the correct answer from the options given below :",
    [
      "C and D only",
      "A, C, and E only",
      "A, B, and E only",
      "C and E only"
    ],
    4,
    "NEET 2025 · Periodic Table And Its Features",
    "Both Ga and Cs have low melting points.\n\n[[TABLE]]\n[[TH]]Element || Melting point/K\nGa || 303\nCs || 302\n[[/TABLE]]\n\n$\\cdot$ On Pauling scale, the electronegativity value of N and Cl have same (3.0).\n$\\cdot$ $\\mathrm{Ar},\\mathrm{K}^{+},\\mathrm{Cl}^{-},\\mathrm{Ca}^{2+}$ and $\\mathrm{S}^{2-}$ have 18 electrons. So these are isoelectronic species.\n$\\cdot$ The correct order of first ionization enthalpy is $\\mathrm{Si}>\\mathrm{Mg}>\\mathrm{Al}>\\mathrm{Na}$\nFirst ionisation enthalpy of Mg is higher than Al because the penetration of a 3 s -electron to the nucleus is more than that of a 2 p -electron.\n$\\cdot$ Generally down the group atomic radii increases\n\n[[TABLE]]\n[[TH]]Atom || Atomic radius/pm\nLi || 152\nRb || 244\nCs || 262\n[[/TABLE]]"
  ],
  [
    "Which among the following electronic configurations belong to main group elements?\nA. $[\\mathrm{Ne}]3\\ \\mathrm{s}^{1}$\nB. $[\\mathrm{Ar}]3\\ \\mathrm{d}^{3}4\\ \\mathrm{s}^{2}$\nC. $[Kr]4d^{10}5s^{2}5p^{5}$\nD. $[\\mathrm{Ar}]3\\ \\mathrm{d}^{10}4\\ \\mathrm{s}^{1}$\nE. $[Rn]5f^{0}6d^{2}7s^{2}$\nChoose the correct answer from the option given below :",
    [
      "D and E only",
      "A, C and D only",
      "B and E only",
      "A and C only"
    ],
    4,
    "NEET 2025 · Periodic Table And Its Features",
    "(A) $[\\mathrm{Ne}]3\\ \\mathrm{s}^{1};\\ \\mathrm{Na}$ (s-block)\n(B) $[$ Ar $]3\\ \\mathrm{d}^{3}4\\ \\mathrm{s}^{2};\\ \\mathrm{V}$ (d-block)\n(C) $[\\mathrm{Kr}]4\\ \\mathrm{d}^{10}5\\ \\mathrm{s}^{2}5\\mathrm{p}^{5};\\mathrm{I}$ (p-block)\n(D) $[\\mathrm{Ar}]3\\ \\mathrm{d}^{10}4\\ \\mathrm{s}^{1};\\ \\mathrm{Cu}$ (d-block)\n(E) $[Rn]5f^{0}6d^{2}7s^{2};$ Th (f-block)\nMain group elements (A and C only)"
  ],
  [
    "The correct decreasing order of atomic radii (pm) of $\\mathrm{Li},\\mathrm{Be},\\mathrm{B}$ and $\\mathrm{C}$ is",
    [
      "$\\mathrm{Be}>\\mathrm{Li}>\\mathrm{B}>\\mathrm{C}$",
      "$\\mathrm{Li}>\\mathrm{Be}>\\mathrm{B}>\\mathrm{C}$",
      "$\\mathrm{C}>\\mathrm{B}>\\mathrm{Be}>\\mathrm{Li}$",
      "$\\mathrm{Li}>\\mathrm{C}>\\mathrm{Be}>\\mathrm{B}$"
    ],
    2,
    "NEET 2024 (Re-Examination) · Atomic And Ionic Radius",
    "As the atomic number in a period increases, the effective nuclear charge also increases hence, atomic radii along the period decreases.\nCorrect order of atomic radii\n$\\mathrm{Li}>\\mathrm{Be}>\\mathrm{B}>\\mathrm{C}$"
  ],
  [
    "Match List I with List II :\n\n[[TABLE]]\n[[TH]] || List - I (Atom/Molecule) || || List - II (Property)\n(A) || Nitrogen atom || (I) || Paramagnetic\n(B) || Fluorine molecule || (II) || Most reactive element in group 18\n(C) || Oxygen molecule || (III) || Element with highest ionisation enthalpy in group 15\n(D) || Xenon atom || (IV) || Strongest oxidising agent\n[[/TABLE]]\n\nIdentify the correct answer from the options given below :",
    [
      "A-III, B-I, C-IV, D-II",
      "A-I, B-IV, C-III, D-II",
      "A-II, B-IV, C-I, D-III",
      "A-III, B-IV, C-I, D-II"
    ],
    4,
    "NEET 2024 (Re-Examination) · Periodic Table And Its Features",
    "[[TABLE]]\n[[TH]](Atom/Molecule) || (Property)\nNitrogen atom || Element with highest ionisation enthalpy in group 15\nFluorine molecule || Strongest oxidising agent\nOxygen molecule || Paramagnetic in nature\nXenon atom || Most reactive element in group 18\n[[/TABLE]]\n\nThe correct match is A-III, B-IV, C-I, D-II"
  ],
  [
    "Match List I with List II:\n\n[[TABLE]]\n[[TH]] || List - I (Block/group in periodic table) || || List - II (Element)\n(A) || Lanthanoid || (I) || Ce\n(B) || d-block element || (II) || As\n(C) || p-block element || (III) || Cs\n(D) || s-block element || (IV) || Mn\n[[/TABLE]]\n\nChoose the correct answer from the options given below:",
    [
      "A-I, B-II, C-IV, D-III",
      "A-I, B-IV, C-III, D-II",
      "A-I, B-IV, C-II, D-III",
      "A-IV, B-I, C-II, D-III"
    ],
    3,
    "NEET 2024 (Re-Examination) · Periodic Table And Its Features",
    "Let's match each element in List II with the appropriate block or group in List I:\n(A) Lanthanoid - The Lanthanides or Lanthanoids are a series of 15 metallic elements from Lanthanum (La) to Lutetium (Lu). Cerium (Ce) is part of this series.\n(B) d-block element - The d-block elements are also known as transition metals. Manganese (Mn) belongs to this group.\n(C) p-block element - The p-block contains elements from groups 13 to 18 of the periodic table; Arsenic (As) belongs to this block.\n(D) s-block element - The s-block elements include the first two groups (alkali metals and alkaline earth metals). Cesium (Cs) is one of the alkali metals, hence it is part of the s-block.\nSo, the correct matching is:\n\n• (A) Lanthanoid - (I) Ce\n\n• (B) d-block element - (IV) Mn\n\n• (C) p-block element - (II) As\n\n• (D) s-block element - (III) Cs\n\nThus, the correct option is Option C:\nA-I, B-IV, C-II, D-III"
  ],
  [
    "Arrange the following elements in increasing order of first ionization enthalpy:\n$\\mathrm{Li},\\mathrm{Be},\\mathrm{B},\\mathrm{C},\\mathrm{N}$\nChoose the correct answer from the options given below:",
    [
      "$\\mathrm{Li}<\\mathrm{Be}<\\mathrm{B}<\\mathrm{C}<\\mathrm{N}$",
      "$\\mathrm{Li}<\\mathrm{B}<\\mathrm{Be}<\\mathrm{C}<\\mathrm{N}$",
      "$\\mathrm{Li}<\\mathrm{Be}<\\mathrm{C}<\\mathrm{B}<\\mathrm{N}$",
      "$\\mathrm{Li}<\\mathrm{Be}<\\mathrm{N}<\\mathrm{B}<\\mathrm{C}$"
    ],
    2,
    "NEET 2024 · Ionization Energy",
    "The first ionization enthalpy, also known as ionization energy, is the energy required to remove the most loosely bound electron from a neutral atom in the gaseous phase to form a cation. The trend of first ionization energies generally increases across a period from left to right in the periodic table. This is due to the increasing nuclear charge and the decreasing atomic radius, which cause the valence electrons to be attracted more strongly to the nucleus.\nHowever, there are notable exceptions based on the electron configuration stability and electron pairing in orbitals. Let's analyze the given elements:\n\n• Lithium (Li): Being the first element in the period, it has the smallest nuclear charge and only one electron in its outer shell, which makes it easy to remove an electron.\n\n• Beryllium (Be): This element has two electrons in the 2s orbital. The removal of one electron slightly disturbs the fully filled 2s sub-shell, creating more stability than having an unpaired electron. Therefore, Be has a higher ionization energy than Li.\n\n• Boron (B): This element has a half-filled 2p orbital configuration (one electron in the 2p orbital), which is relatively less stable compared to a full or empty p orbital, leading to a slightly lower ionization energy than Be.\n\n• Carbon (C): With two electrons in separate 2p orbitals (following Hund's rule), C experiences more effective nuclear shielding and electron-electron repulsion compared to a single electron in Boron's 2p orbital. This makes it relatively easier to remove an electron from B than from C, but harder than removing one from Be.\n\n• Nitrogen (N): It has exactly half-filled 2p orbitals, which provides extra stability and hence has a higher ionization energy than Carbon. Contrarily, the configuration of three p electrons is stable owing to the exchange energy and symmetric distribution in space.\n\nGiven these points, we can order the elements by increasing first ionization enthalpy as follows:\n$\\mathrm{Li}<\\mathrm{B}<\\mathrm{Be}<\\mathrm{C}<\\mathrm{N}$\nThis matches with Option B. Thus, the correct answer is:\nOption B\n\n$\\mathrm{Li}<\\mathrm{B}<\\mathrm{Be}<\\mathrm{C}<\\mathrm{N}$\n\n[[TABLE]]\n[[TH]]Element || First ionization enthalpy $(\\Delta _{\\mathrm{i}}\\mathrm{H}/\\mathrm{k}\\mathrm{J}\\ \\mathrm{mol}^{-1})$\nLi || 520\nBe || 899\nB || 801\nC || 1086\nN || 1402\n[[/TABLE]]"
  ],
  [
    "Arrange the following elements in increasing order of electronegativity:\nN, O, F, C, Si\nChoose the correct answer from the options given below :",
    [
      "Si < C < N < O < F",
      "Si < C < O < N < F",
      "O < F < N < C < Si",
      "F < O < N < C < Si"
    ],
    1,
    "NEET 2024 · Electronegativity",
    "Electronegativity is a chemical property that describes the tendency of an atom to attract a shared pair of electrons (or electron density) towards itself in a chemical bond. The Pauling scale is the most commonly used scale to measure electronegativity. According to this scale:\n\n• The electronegativity of Fluorine (F) is the highest among the elements at around 3.98.\n\n• Oxygen (O) follows next with an electronegativity of about 3.44.\n\n• Nitrogen (N) has an electronegativity of approximately 3.04.\n\n• Carbon (C) has an electronegativity value close to 2.55.\n\n• Silicon (Si), being further down the group in the periodic table than Carbon, has a lower electronegativity of about 1.90.\n\nBased on these values, we can arrange the elements in order of increasing electronegativity as follows:\n$\\text{Si}<\\text{C}<\\text{N}<\\text{O}<\\text{F}$\nThus, considering the options provided:\nOption A: Si < C < N < O < F is the correct answer since it correctly ranks the elements from the lowest to the highest electronegativity."
  ],
  [
    "Which of the following is correctly matched?",
    [
      "Basic oxides $\\Rightarrow \\mathrm{In}_{2}\\mathrm{O}_{3},\\ \\mathrm{K}_{2}\\mathrm{O},\\mathrm{SnO}_{2}$",
      "Neutral oxides $\\Rightarrow \\mathrm{CO},\\mathrm{NO}_{2},\\ \\mathrm{N}_{2}\\mathrm{O}$",
      "Acidic oxides $\\Rightarrow \\mathrm{Mn}_{2}\\mathrm{O}_{7},\\mathrm{SO}_{2},\\mathrm{TeO}_{3}$",
      "Amphoteric oxides $\\Rightarrow \\mathrm{BeO},\\mathrm{Ga}_{2}\\mathrm{O}_{3},\\mathrm{GeO}$"
    ],
    3,
    "NEET 2023 Manipur · Nature Of Oxide",
    "$\\mathrm{Mn}_{2}\\mathrm{O}_{7},\\mathrm{SO}_{2},\\mathrm{TeO}_{3}$ are acidic oxides."
  ],
  [
    "The correct sequence given below containing neutral, acidic, basic and amphoteric oxide each, respectively, is",
    [
      "NO, ZnO, CO${}_{2}$, CaO",
      "ZnO, NO, CaO, CO${}_{2}$",
      "NO, CO${}_{2}$, ZnO, CaO",
      "NO, CO${}_{2}$, CaO, ZnO"
    ],
    4,
    "NEET 2023 Manipur · Nature Of Oxide",
    "NO $\\rightarrow$ neutral\nCaO $\\rightarrow$ Basic\nCO${}_{2}$ $\\rightarrow$ Acidic\nZnO $\\rightarrow$ Amphoteric"
  ],
  [
    "The correct order of first ionization enthalpy for the given four elements is :",
    [
      "C < F < N < O",
      "C < N < F < O",
      "C < N < O < F",
      "C < O < N < F"
    ],
    4,
    "NEET 2022 Phase 2 · Ionization Energy",
    "$\\cdot$ Generally, on moving left to right in a period. First ionization enthalpy of elements increases due to increase in effective nuclear charge.\n$\\cdot$ Due to more stable half-filled outer electronic configuration (2s[[SUP:2]]2p[[SUP:3]]) of N, its first ionization enthalpy is more than O.\nSo, correct order of IP is : C < O < N < F"
  ],
  [
    "If first ionization enthalpies of elements X and Y are 419 kJ mol[[SUP:$-$1]] and 590 kJ mol[[SUP:$-$1]], respectively and second ionization enthalpies of X and Y are 3069 kJ mol[[SUP:$-$1]] and 1145 kJ mol[[SUP:$-$1]], respectively. Then correct statement is :",
    [
      "Both X and Y are alkaline earth metals",
      "X is an alkali metal and Y is an alkaline earth metal",
      "X is an alkaline earth metal and Y is an alkali metal",
      "Both X and Y are alkali metals"
    ],
    2,
    "NEET 2022 Phase 2 · Ionization Energy",
    "As it can be observed from given data of question, in case of element 'X' there is huge difference between IP[[SUB:1]] and IP[[SUB:2]] hence it will have one electron in outermost shell and will be alkali metal.\nWhile for 'Y' difference is not that high hence it will be alkaline earth metal."
  ],
  [
    "The IUPAC name of an element with atomic number 119 is",
    [
      "ununennium",
      "unnilennium",
      "unununnium",
      "ununoctium"
    ],
    1,
    "NEET 2022 Phase 1 · Periodic Table And Its Features",
    "IUPAC name of element : 119 : ununennium"
  ],
  [
    "Gadolinium has a low value of third ionisation enthalpy because of",
    [
      "small size",
      "high exchange enthalpy",
      "high electronegativity",
      "high basic character"
    ],
    2,
    "NEET 2022 Phase 1 · Ionization Energy",
    "Electronic configuration of Gadolinium\nGd :- [Xe] 4f[[SUP:7]] 5d[[SUP:1]] 6s[[SUP:2]]\nIn case of 3[[SUP:rd]] ionisation enthalpy electron will be removed from 5d and resultant configuration will be [Xe]4f[[SUP:7]] that is stable electronic configuration as it will have high exchange energy, hence less energy will be required to remove 3[[SUP:rd]] electron."
  ],
  [
    "Match the element in column I with that in column II.\n\n[[TABLE]]\nColumn I || Column II\n(a) Copper || (i) Non-metal\n(b) Fluorine || (ii) Transition metal\n(c) Silicon || (iii) Lanthanoid\n(d) Cerium || (iv) Metalloid\n[[/TABLE]]\n\nIdentify the correct match :",
    [
      "(a)-(i), (b)-(ii), (c)-(iii), (d)-(iv)",
      "(a)-(ii), (b)-(iv), (c)-(i), (d)-(iii)",
      "(a)-(ii), (b)-(i), (c)-(iv), (d)-(iii)",
      "(a)-(iv), (b)-(iii), (c)-(i), (d)-(ii)"
    ],
    3,
    "NEET 2020 Phase 2 · Periodic Table And Its Features",
    "Copper (3d series, group 11) is a transition metal: (a)-(ii).\nFluorine (group 17, a halogen) is a non-metal: (b)-(i).\nSilicon (group 14) is a metalloid: (c)-(iv).\nCerium ($Z=58$, 4f series) is a lanthanoid: (d)-(iii)."
  ],
  [
    "Identify the incorrect match.\n\n[[TABLE]]\n[[TH]]Name || || || IUPAC Official Name\n(A) || Unnilunium || (i) || Mendelevium\n(B) || Unniltrium || (ii) || Lawrencium\n(C) || Unnilhexium || (iii) || Seaborgium\n(D) || Unununnium || (iv) || Darmstadtium\n[[/TABLE]]",
    [
      "(B), (ii)",
      "(C), (iii)",
      "(D), (iv)",
      "(A), (i)"
    ],
    3,
    "NEET 2020 Phase 1 · Periodic Table And Its Features",
    "Unununnium\nAtomic number = 111\nIUPAC official name : Roentgenium (Rg) not Darmstadtium."
  ],
  [
    "Match the following :\n\n[[TABLE]]\n[[TH]]Oxide || || || Nature\n(A) || CO || (i) || Basic\n(B) || BaO || (ii) || Neutral\n(C) || Al[[SUB:2]]O[[SUB:3]] || (iii) || Acidic\n(D) || Cl[[SUB:2]]O[[SUB:7]] || (iv) || Amphoteric\n[[/TABLE]]\n\nWhich of the following is correct option?",
    [
      "[[TABLE]]\n[[TH]](A) || (B) || (C) || (D)\n(ii) || (i) || (iv) || (iii)\n[[/TABLE]]",
      "[[TABLE]]\n[[TH]](A) || (B) || (C) || (D)\n(iii) || (iv) || (i) || (ii)\n[[/TABLE]]",
      "[[TABLE]]\n[[TH]](A) || (B) || (C) || (D)\n(iv) || (iii) || (ii) || (i)\n[[/TABLE]]",
      "[[TABLE]]\n[[TH]](A) || (B) || (C) || (D)\n(i) || (ii) || (iii) || (iv)\n[[/TABLE]]"
    ],
    1,
    "NEET 2020 Phase 1 · Nature Of Oxide",
    "CO : Neutral oxide\nBaO : Basic oxide\nAl[[SUB:2]]O[[SUB:3]] : Amphoteric oxide\nCl[[SUB:2]]O[[SUB:7]] : Acidic oxide"
  ],
  [
    "Match the oxide given in column A with its property given in column B\n\n[[TABLE]]\nColumn-A || Column-B\n(i) $\\mathrm{Na}_{2}\\mathrm{O}$ || (a) Neutral\n(ii) $\\mathrm{Al}_{2}\\mathrm{O}_{3}$ || (b) Basic\n(iii) $\\mathrm{N}_{2}\\mathrm{O}$ || (c) Acidic\n(iv) $\\mathrm{Cl}_{2}\\mathrm{O}_{7}$ || (d) Amphoteric\n[[/TABLE]]\n\nWhich of the following options has all correct pairs?",
    [
      "(i)-(b), (ii)-(d), (iii)-(a), (iv)-(c)",
      "(i)-(b), (ii)-(a), (iii)-(d), (iv)-(c)",
      "(i)-(c), (ii)-(b), (iii)-(a), (iv)-(d)",
      "(i)-(a), (ii)-(d), (iii)-(b), (iv)-(c)"
    ],
    1,
    "NEET 2019 (Odisha) · Nature Of Oxide",
    "$\\mathrm{Na}_{2}\\mathrm{O}$ dissolves in water to give NaOH: basic oxide, (i)-(b).\n$\\mathrm{Al}_{2}\\mathrm{O}_{3}$ reacts with both acids and bases: amphoteric oxide, (ii)-(d).\n$\\mathrm{N}_{2}\\mathrm{O}$, like NO and CO, is a neutral oxide, (iii)-(a).\n$\\mathrm{Cl}_{2}\\mathrm{O}_{7}$ gives perchloric acid $\\mathrm{HClO}_{4}$ with water: acidic oxide, (iv)-(c)."
  ],
  [
    "For the second period elements the correct increasing order of first ionization enthalpy is :",
    [
      "Li < B < Be < C < N < O < F < Ne",
      "Li < Be < B < C < O < N < F < Ne",
      "Li < B < Be < C < O < N < F < Ne",
      "Li < Be < B < C < N < O < F < Ne"
    ],
    3,
    "NEET 2019 · Ionization Energy",
    "Ionisation enthalpy increases in a period from left to right, because of increased nuclear charge and decrease in atomic radii. But because of fully filled orbitals of Be, Ne and half filled orbitals of N, stability of those atoms increases.\n\nSo, the correct increasing order of first\nionisation enthalpy will be :\n\nLi < B < Be < C < O < N < F < Ne"
  ],
  [
    "Which of the following oxides is most acidic in\nnature?",
    [
      "MgO",
      "BeO",
      "BaO",
      "CaO"
    ],
    2,
    "NEET 2018 · Nature Of Oxide",
    "In metals, on moving down the group,\nmetallic character increases, so basic nature\nincreases hence most acidic will be BeO. In fact, BeO is amphoteric\noxide while other given oxides are basic oxides."
  ],
  [
    "The correct order of atomic radii in group 13\nelements is",
    [
      "B < Al < In < Ga < Tl",
      "B < Al < Ga < In < Tl",
      "B < Ga < Al < Tl < In",
      "B < Ga < Al < In < Tl"
    ],
    4,
    "NEET 2018 · Atomic And Ionic Radius",
    "Ga is slightly smaller than Al due to poor shielding of d e[[SUP:–]] so Z[[SUB:eff]] increasing.\n\nSo, Atomic size : B < Ga < Al < In < Tl"
  ],
  [
    "The element Z = 114 has been discovered recently. It will belong to which of the following family/group and electronic configuration ?",
    [
      "Carbon family, [Rn] 5f[[SUP:14]] 6d[[SUP:10]] 7s[[SUP:2]] 7p[[SUP:2]]",
      "Oxygen family, [Rn] 5f[[SUP:14]] 6d[[SUP:10]] 7s[[SUP:2]] 7p[[SUP:4]]",
      "Nitrogen family, [Rn] 5f[[SUP:14]] 6d[[SUP:10]] 7s[[SUP:2]] 7p[[SUP:6]]",
      "Halogen family, [Rn] 5f[[SUP:14]] 6d[[SUP:10]] 7s[[SUP:2]] 7p[[SUP:5]]"
    ],
    1,
    "NEET 2017 · Periodic Table And Its Features",
    "The electronic configuration of th element with Z = 114 is [Rn] 5f[[SUP:14]] 6d[[SUP:10]] 7s[[SUP:2]] 7p[[SUP:2]]. Hence it belongs to the carbon family which has the same outer electronic configuaration."
  ],
  [
    "The species Ar, K[[SUP:+]] and Ca[[SUP:2+]] contain the same number of electrons. In which order do their radii increase ?",
    [
      "Ca[[SUP:2+]] < K[[SUP:+]] < Ar",
      "K[[SUP:+]] < Ar < Ca[[SUP:2+]]",
      "Ar < K[[SUP:+]] < Ca[[SUP:2+]]",
      "Ca[[SUP:2+]] < Ar < K[[SUP:+]]"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Atomic And Ionic Radius",
    "For isoelectronic species, radius of atom decreases with increase in nuclear charge."
  ],
  [
    "Which of the following orders of ionic radii is correctly represented ?",
    [
      "H[[SUP:$-$]] > H${}^{\\cdot }$ > H[[SUP:+]]",
      "Na[[SUP:+]] > F[[SUP:$-$]] > O[[SUP:2$-$]]",
      "F[[SUP:$-$]] > O[[SUP:2$-$]] > Na[[SUP:+]]",
      "A$l$[[SUP:3+]] > Mg[[SUP:2+]] > N[[SUP:3$-$]]"
    ],
    1,
    "AIPMT 2014 · Atomic And Ionic Radius",
    "Cations (which lose electrons) are smaller in size than the parent atom, whereas anions (which gain electrons) are larger in size than the parent atom.\n\nHence the order is H[[SUP:-]] > H > H[[SUP:+]]"
  ],
  [
    "Which one of the following arrangements represents the correct order of least negative to most negative electron gain enthalpy for C, Ca, Al, F and O?",
    [
      "A$l$ < Ca < O < C < F",
      "A$l$ < O < C < Ca < F",
      "C < F < O < A$l$ < Ca",
      "Ca < A$l$ < C < O < F"
    ],
    4,
    "NEET 2013 (Karnataka) · Electron Gain Enthalpy",
    "Electron gain enthalpy becomes less negative from top to bottom in a group while it becomes more negative from left to right within a period."
  ],
  [
    "Identify the wrong statement in the following.",
    [
      "Amongst isoelectronic species, smaller the positive charge on the cation, smaller is the ionic radius.",
      "Amongst isoelectronic species, greater the negative charge on the anion, larger is the ionic radius.",
      "Atomic radius of the elements increases as one moves down the first group of the periodic table.",
      "Atomic radius of the elements decreases as one moves across from left to right in the 2[[SUP:nd]] period of the periodic table."
    ],
    1,
    "AIPMT 2012 Prelims · Atomic And Ionic Radius",
    "When positive charge on the cation increases, effective nuclear charge increases. Thus atomic size decreases."
  ],
  [
    "What is the value of electron gain enthalpy of Na[[SUP:+]] if IE[[SUB:1]] of Na = 5.1 eV?",
    [
      "$-$ 5.1 eV",
      "$-$ 10.2 eV",
      "+2.55 eV",
      "+10.2 eV"
    ],
    1,
    "AIPMT 2011 Mains · Electron Gain Enthalpy",
    "Na $\\rightarrow$ Na[[SUP:+]] + e[[SUP:-]]; $\\Delta$H = 5.1 eV\n\nNa[[SUP:+]] + e[[SUP:-]] $\\rightarrow$ Na; $\\Delta$H = -5.1 eV"
  ],
  [
    "Among the elements Ca, Mg, P and Cl, the order of increasing atomic radii is",
    [
      "Mg < Ca < Cl < P",
      "Cl < P < Mg < Ca",
      "P < Cl < Ca < Mg",
      "Ca < Mg < P < Cl"
    ],
    2,
    "AIPMT 2010 Mains · Atomic And Ionic Radius",
    "Atomic radius decreases on moving from left to right in a period. so order of sizes for Cl, P and Mg is Cl < P < Mg. Down the group size increases. So overall order is : Cl < P < Mg < Ca."
  ],
  [
    "Among the following which one has the highest cation to anion size ratio ?",
    [
      "CsI",
      "CsF",
      "LiF",
      "NaF"
    ],
    2,
    "AIPMT 2010 Mains · Atomic And Ionic Radius",
    "The ratio in cation and anion size will be maximum when the cation is largest size and the anion is smallest size. So among the given species, Cs[[SUP:+]] has maximum size among given cations and F[[SUP:-]] has smallest size among the given anions, So Cs/F has highest r[[SUB:c]]/r[[SUB:a]]"
  ],
  [
    "The correct order of the decreasing ionic radii among the following isoelectronic species is",
    [
      "Ca[[SUP:2+]] > K[[SUP:+]] > S[[SUP:2$-$]] > C$l$[[SUP:$-$]]",
      "C$l$[[SUP:$-$]] > S[[SUP:2$-$]] > Ca[[SUP:2+]] > K[[SUP:+]]",
      "S[[SUP:2$-$]] > Cl[[SUP:$-$]] > K[[SUP:+]] > Ca[[SUP:2+]]",
      "K[[SUP:+]] > Ca[[SUP:2+]] > Cl[[SUP:$-$]] > S[[SUP:2$-$]]"
    ],
    3,
    "AIPMT 2010 Prelims · Atomic And Ionic Radius",
    "For isoelectronic species, ionic radius increases when there is increase in negative charge. It happens because effective nuclear charge on the atom (Z[[SUB:eff]]) decreases.\n\nSame when ionic radius decreases with increase in positive charge as Z[[SUB:eff]] increases."
  ],
  [
    "Which of the following represents the correct order of increasing electron gain enthalpy with negative sign for the elements O, S, F and C$l$ ?",
    [
      "C$l$ < F < O < S",
      "O < S < F < C$l$",
      "F < S < O < C$l$",
      "S < O < C$l$ < F"
    ],
    2,
    "AIPMT 2010 Prelims · Electron Gain Enthalpy",
    "Cl atom has the highest electron affinity in the periodic table. F is a member of group 17 has higher electron gain enthalpy than S which is a group 16 element. This in turn is higher than the electron affinity of O atom. Thus,\n\nCl > F > S > O"
  ],
  [
    "Amongst the elements with following electronic configurations, which one of them may have the highest ionisation energy ?",
    [
      "Ne [3s[[SUP:2]] 3p[[SUP:2]]]",
      "Ar [3d[[SUP:10]] 4s[[SUP:2]] 4p[[SUP:3]]]",
      "Ne [3s[[SUP:2]] 3p[[SUP:1]]]",
      "Ne [3s[[SUP:2]] 3p[[SUP:3]]]"
    ],
    4,
    "AIPMT 2009 · Ionization Energy",
    "Among the given options (a), (c) and (d), the option (d) has the highest ionisation energy because of extra stability associated with half-filled 3p-orbital. In option (b), the presence of 3d[[SUP:10]] electrons offers shielding effect, as a result the 4p[[SUP:3]] electrons do not experience much nuclear charge and hence the electrons can be removed easily."
  ],
  [
    "Identify the correct order of the size of the following :",
    [
      "Ca[[SUP:2+]] < K[[SUP:+]] < Ar < Cl[[SUP:$-$]] < S[[SUP:2$-$]]",
      "Ar < Ca[[SUP:2+]] < K[[SUP:+]] < Cl[[SUP:$-$]] < S[[SUP:2$-$]]",
      "Ca[[SUP:2+]] < Ar < K[[SUP:+]] < Cl[[SUP:$-$]] < S[[SUP:2$-$]]",
      "Ca[[SUP:2+]] < K[[SUP:+]] < Ar < S[[SUP:2$-$]] < Cl[[SUP:$-$]]"
    ],
    1,
    "AIPMT 2007 · Atomic And Ionic Radius",
    "Among isoelectronic ions, ionic radius of anions is more than that of cations. Further size of the anion increases with increase in negative charge and size of the cation decreases with increase in positive charge."
  ],
  [
    "With which of the following electronic configuration an atom has the lowest ionisation enthalpy ?",
    [
      "1s[[SUP:2]] 2s[[SUP:2]] 2p[[SUP:3]]",
      "1s[[SUP:2]] 2s[[SUP:2]] 2p[[SUP:6]] 3s[[SUP:1]]",
      "1s[[SUP:2]] 2s[[SUP:2]] 2p[[SUP:6]]",
      "1s[[SUP:2]] 2s[[SUP:2]] 2p[[SUP:5]]"
    ],
    2,
    "AIPMT 2007 · Ionization Energy",
    "The larger the atomic size, smaller is the value of the ionisation enthalpy. Again higher the screening effect, lesser is the value of ionisation potential, So option(b) has lowest ionisation enthalpy."
  ],
  [
    "Which one of the following ionic species has the greatest proton affinity to form stable compound ?",
    [
      "NH${}_{2}^{-}$",
      "F[[SUP:$-$]]",
      "I[[SUP:$-$]]",
      "HS[[SUP:$-$]]"
    ],
    1,
    "AIPMT 2007 · Electron Gain Enthalpy",
    "Going from left to right across a period in the periodic table, the basicity decreases as the electronegativity of the atom possessing the lone pair of electron increases. Hence basicity of $NH^{-}_{2}$ is higher than F[[SUP:-]]. In moving down a group, as the atomic mass increases, basicity decreases. Hence F[[SUP:-]] is more basic than I[[SUP:-]] and HO[[SUP:-]] is more basic than HS-. Hence among the ionic species, $NH^{-}_{2}$ has maximum proton affinity."
  ],
  [
    "Which one of the following orders is not in accordance with the property stated against it ?",
    [
      "F[[SUB:2]] > Cl[[SUB:2]] > Br[[SUB:2]] > I[[SUB:2]] : Bond dissociation energy",
      "F[[SUB:2]] > Cl[[SUB:2]] > Br[[SUB:2]] > I[[SUB:2]] : Oxidising power",
      "HI > HBr > HCl > HF : Acidic property in water",
      "F[[SUB:2]] > Cl[[SUB:2]] > Br[[SUB:2]] > I[[SUB:2]] : Electronegativity"
    ],
    1,
    "AIPMT 2006 · Electronegativity",
    "$F-F_{38}\\ \\ \\ Cl-Cl_{57}\\ \\ Br-Br_{45.5}\\ \\ I-I_{35.6}$\n\nX - X bond dissociation energy (kcal/mol)\n\nThe lower value of bond dissociation energy of fluorine is due to the high inter-electronic repulsion between non-bonding electrons in the 2p-orbitals of fluorine. As a result F - F bond is weaker in comparison to Cl - Cl and Br - Br bonds."
  ],
  [
    "Which one of the following arrangements represents the correct order of electron gain enthalpy (with negative sign) of the given atomic species ?",
    [
      "S < O < Cl < F",
      "Cl < F < S < O",
      "F < Cl < O < S",
      "O < S < F < Cl"
    ],
    4,
    "AIPMT 2005 · Electron Gain Enthalpy",
    "The molar enthalpy change accompanying the addition of an electron to an atom (or ion) is known as electron gain enthalpy.\n\nGenerally in increases on moving from left to right in a period and in a group it decreases as the size increases.\n\nException: Because of the small size of F, electron-electron repulsion present in its relatively compact 2p-subshell, do not easily allow the addition of an extra electron. On the other hand, Cl because of its comparatively bigger size than F, allows the addition of an extra electron more easily.\n\n$O_{-1.48}<S_{-2.0}<F_{-3.6}<Cl_{-3.8}$"
  ],
  [
    "Ionic radii are",
    [
      "inversely proportional to effective nuclear charge",
      "inversely proportional to square of effective nuclear charge",
      "directly proportional to effective nuclear charge",
      "directly proportional to square of effective nuclear charge."
    ],
    1,
    "AIPMT 2004 · Atomic And Ionic Radius",
    "Ionic radius in the n[[SUP:th]] orbit is given by\n\nr[[SUB:n]] = $\\frac{n^{2}a_{0}}{Z^{*}}$ or, $r_{n}\\propto \\frac{1}{Z^{*}}$\n\nwhere n is the principal quantum number, a[[SUB:0]] the Bohr's radius of H-atom and Z[[SUP:*]], the effective nuclear charge."
  ],
  [
    "The ions O[[SUP:2$-$]], F[[SUP:$-$]], Na[[SUP:+]], Mg[[SUP:2+]] and Al[[SUP:3+]] are isoelectronic. Their ionic radii show",
    [
      "a significant increase from O[[SUP:2$-$]] to Al[[SUP:3+]]",
      "a significant decrease from O[[SUP:2$-$]] to Al[[SUP:3+]]",
      "an increase from O[[SUP:2$-$]] to F[[SUP:$-$]] and then decrease from Na[[SUP:+]] to Al[[SUP:3+]]",
      "a decrease from O[[SUP:2$-$]] to F[[SUP:$-$]] and then increase from Na[[SUP:+]] to Al[[SUP:3+]]."
    ],
    2,
    "AIPMT 2003 · Atomic And Ionic Radius",
    "Amongst isoelectronic ions, ionic radii of anions are more than that of cations. Further size of the anion increases with increase in -ve charge and size of cation decreases with increase in +ve charge. Hence, the correct order is\n\nO[[SUP:2-]] > F[[SUP:-]] > Na[[SUP:+]] > Mg[[SUP:2+]] > Al[[SUP:3+]]"
  ],
  [
    "Which of the following order is wrong?",
    [
      "NH[[SUB:3]] < PH[[SUB:3]] < AsH[[SUB:3]] $-$ acidic",
      "Li < Be < B < C $-$ 1[[SUP:st]] IP",
      "Al[[SUB:2]]O[[SUB:3]] < MgO < Na[[SUB:2]]O < K[[SUB:2]]O $-$ basic",
      "Li[[SUP:+]] < Na[[SUP:+]] < K[[SUP:+]] < Cs[[SUP:+]] $-$ ionic radius."
    ],
    2,
    "AIPMT 2002 · Nature Of Oxide",
    "Along the period, I.P. generally increases but not regularly. Be and B are exceptions. First I.P. increases in moving from left to right in a period, but I.P. of B is lower than Be.\n\nAs in case of boron, 2p[[SUP:1]] electron have to be removed to get B[[SUP:+]](1s[[SUP:2]] 2s[[SUP:2]])\nfrom B(1s[[SUP:2]] 2s[[SUP:2]] 2p[[SUP:1]]), while in case of Be (1s[[SUP:2]]2s[[SUP:2]]) electron have to be removed to get Be[[SUP:+]] (1s[[SUP:2]]2s[[SUP:1]]). p electron can be removed more easily than s electron so the energy required to remove electron will be less in case of boron."
  ],
  [
    "Correct order of 1[[SUP:st]] ionization potential among following elements Be, B, C, N, O is",
    [
      "B < Be < C < O < N",
      "B < Be < C < N < O",
      "Be < B < C < N < O",
      "Be < B < C < O < N"
    ],
    1,
    "AIPMT 2001 · Ionization Energy",
    "Be – 1s[[SUP:2]]2s[[SUP:2]];\n\nB – 1s[[SUP:2]]2s[[SUP:2]]2p[[SUP:1]];\n\nC – 1s[[SUP:2]]2s[[SUP:2]]2p[[SUP:2]];\n\nN – 1s[[SUP:2]]2s[[SUP:2]]2p[[SUP:3]];\n\nO – 1s[[SUP:2]]2s[[SUP:2]]2p[[SUP:4]].\n\nIP increases along the period. But IP of Be > B. Further IP of O < N because atoms with fully or partly filled orbitals are most stable and hence have high ionisation energy.\n\nAs in case of boron, 2p[[SUP:1]] electron has to be removed to get B[[SUP:+]](1s[[SUP:2]] 2s[[SUP:2]])\nfrom B(1s[[SUP:2]] 2s[[SUP:2]] 2p[[SUP:1]]), while in case of Be (1s[[SUP:2]]2s[[SUP:2]]) an s electron has to be removed to get Be[[SUP:+]] (1s[[SUP:2]]2s[[SUP:1]]). p electron can be removed more easily than s electron so the energy required to remove electron will be less in case of boron."
  ],
  [
    "Which statement is wrong ?",
    [
      "Bond energy of F[[SUB:2]] > Cl[[SUB:2]]",
      "Electronegativity of F > Cl",
      "F is more oxidising than Cl",
      "Electron affinity of Cl > F"
    ],
    1,
    "AIPMT 2000 · Electronegativity",
    "Bond energy generally decreases on moving\nfrom top to bottom along a group. It happens due to fact\nthat size increases on moving down the group and\nthus, the two nuclei are far apart and less capable\nof holding the two atoms together.\n\nBut in case of F[[SUB:2]] molecule due to more repulsion in between non-bonding electron pair (2p) of two fluorines (due to small size of F-atom) in comparison to non-bonding electron pair (3p) in chlorine, the bond energy of F[[SUB:2]] is less than Cl[[SUB:2]].\n\nBE(F[[SUB:2]]) = 158.5 kJ/mole and\n\nBE(Cl[[SUB:2]])= 242.6 kJ/mole"
  ],
  [
    "Which of the following elements has maximum electron affinity?",
    [
      "$\\mathrm{Cl}$",
      "$\\mathrm{Br}$",
      "$\\mathrm{I}$",
      "$\\mathrm{F}$"
    ],
    1,
    "AIPMT 1999 · Electron Gain Enthalpy",
    "Electron affinity decreases down group 17 from Cl to I as the atomic size increases.\nFluorine is an exception: its 2p subshell is very small and compact, so the incoming electron suffers strong repulsion from the electrons already present, and its electron affinity is less than that of chlorine.\nOrder: $\\mathrm{Cl}>\\mathrm{F}>\\mathrm{Br}>\\mathrm{I}$"
  ],
  [
    "Which of the following is most acidic?",
    [
      "$\\mathrm{N}_{2}\\mathrm{O}_{5}$",
      "$\\mathrm{P}_{2}\\mathrm{O}_{5}$",
      "$\\mathrm{As}_{2}\\mathrm{O}_{5}$",
      "$\\mathrm{Sb}_{2}\\mathrm{O}_{5}$"
    ],
    1,
    "AIPMT 1999 · Nature Of Oxide",
    "All four are oxides of group 15 elements in the $+5$ oxidation state.\nDown the group the non-metallic character and electronegativity of the element decrease, so the acidic character of the oxides decreases.\nAcidic strength: $\\mathrm{N}_{2}\\mathrm{O}_{5}>\\mathrm{P}_{2}\\mathrm{O}_{5}>\\mathrm{As}_{2}\\mathrm{O}_{5}>\\mathrm{Sb}_{2}\\mathrm{O}_{5}$, so $\\mathrm{N}_{2}\\mathrm{O}_{5}$ is the most acidic."
  ],
  [
    "The first ionization potential (in eV) of Be and B, respectively are",
    [
      "8.29, 9.32",
      "9.32, 9.32",
      "8.29, 8.29",
      "9.32, 8.29"
    ],
    4,
    "AIPMT 1998 · Ionization Energy",
    "Be: $1s^{2}\\ 2s^{2}$, a stable fully filled $2s$ subshell; B: $1s^{2}\\ 2s^{2}\\ 2p^{1}$.\nA $2s$ electron is more penetrating and held more strongly than a $2p$ electron, and the single $2p$ electron of B is easily removed.\nSo the first ionization potential of Be is higher than that of B: Be = 9.32 eV, B = 8.29 eV."
  ],
  [
    "In crystals of which of the following ionic compounds would you expect maximum distance between centres of cations and anions?",
    [
      "LiF",
      "CsF",
      "CsI",
      "LiI"
    ],
    3,
    "AIPMT 1998 · Atomic And Ionic Radius",
    "Distance between the centres of cation and anion $=r_{+}+r_{-}$.\nIonic radius increases down a group: $\\mathrm{Li}^{+}<\\mathrm{Cs}^{+}$ and $\\mathrm{F}^{-}<\\mathrm{I}^{-}$.\nCsI has both the largest cation and the largest anion, so its interionic distance is the maximum."
  ],
  [
    "Which one of the following is correct order of the size of iodine species?",
    [
      "$\\mathrm{I}^{+}>\\mathrm{I}^{-}>\\mathrm{I}$",
      "$\\mathrm{I}^{-}>\\mathrm{I}>\\mathrm{I}^{+}$",
      "$\\mathrm{I}>\\mathrm{I}^{-}>\\mathrm{I}^{+}$",
      "$\\mathrm{I}>\\mathrm{I}^{+}>\\mathrm{I}^{-}$"
    ],
    2,
    "AIPMT 1997 · Atomic And Ionic Radius",
    "All three have the same nuclear charge ($Z=53$) but different numbers of electrons: $\\mathrm{I}^{-}$ 54, I 53, $\\mathrm{I}^{+}$ 52.\nWith more electrons the pull per electron is weaker and the repulsion larger, so the size grows.\nAn anion is larger and a cation smaller than its atom: $\\mathrm{I}^{-}>\\mathrm{I}>\\mathrm{I}^{+}$"
  ],
  [
    "Which of the following ion is the largest in size?",
    [
      "$\\mathrm{K}^{+}$",
      "$\\mathrm{Ca}^{2+}$",
      "$\\mathrm{Cl}^{-}$",
      "$\\mathrm{S}^{2-}$"
    ],
    4,
    "AIPMT 1996 · Atomic And Ionic Radius",
    "$\\mathrm{K}^{+}$, $\\mathrm{Ca}^{2+}$, $\\mathrm{Cl}^{-}$ and $\\mathrm{S}^{2-}$ are isoelectronic (18 electrons each).\nFor isoelectronic ions the size decreases as the nuclear charge increases: $\\mathrm{S}^{2-}\\ (Z=16)>\\mathrm{Cl}^{-}\\ (17)>\\mathrm{K}^{+}\\ (19)>\\mathrm{Ca}^{2+}\\ (20)$\n$\\mathrm{S}^{2-}$, with the smallest nuclear charge, is the largest."
  ],
  [
    "Which of the following has the smallest size?",
    [
      "$\\mathrm{Al}^{3+}$",
      "$\\mathrm{F}^{-}$",
      "$\\mathrm{Na}^{+}$",
      "$\\mathrm{Mg}^{2+}$"
    ],
    1,
    "AIPMT 1996 · Atomic And Ionic Radius",
    "All four ions are isoelectronic (10 electrons each).\nThe size decreases as the nuclear charge increases: $\\mathrm{F}^{-}\\ (Z=9)>\\mathrm{Na}^{+}\\ (11)>\\mathrm{Mg}^{2+}\\ (12)>\\mathrm{Al}^{3+}\\ (13)$\n$\\mathrm{Al}^{3+}$, with the largest nuclear charge, is the smallest."
  ],
  [
    "The electronics configuration of an element is $1s^{2}\\ 2s^{2}\\ 2p^{6}\\ 3s^{2}\\ 3p^{3}$. What is the atomic number of the element, which is just below the above element in the periodic table?",
    [
      "33",
      "34",
      "36",
      "49"
    ],
    1,
    "AIPMT 1995 · Periodic Table And Its Features",
    "$1s^{2}\\ 2s^{2}\\ 2p^{6}\\ 3s^{2}\\ 3p^{3}$ has 15 electrons: phosphorus, group 15, period 3.\nThe element just below it is in period 4, which has 18 elements, so its atomic number is 18 more.\nAtomic number $=15+18=33$ (arsenic, $[\\mathrm{Ar}]\\ 3d^{10}\\ 4s^{2}\\ 4p^{3}$)"
  ],
  [
    "Among the following oxides, the one which is most basic is",
    [
      "ZnO",
      "MgO",
      "$\\mathrm{Al}_{2}\\mathrm{O}_{3}$",
      "$\\mathrm{N}_{2}\\mathrm{O}_{5}$"
    ],
    2,
    "AIPMT 1994 · Nature Of Oxide",
    "The basic character of an oxide increases with the metallic (electropositive) character of the element.\n$\\mathrm{N}_{2}\\mathrm{O}_{5}$ is the oxide of a non-metal and is acidic; ZnO and $\\mathrm{Al}_{2}\\mathrm{O}_{3}$ are amphoteric.\nMgO, the oxide of the electropositive alkaline earth metal Mg, is basic, so it is the most basic of the four."
  ],
  [
    "One would expect proton to have very large",
    [
      "charge",
      "ionization potential",
      "hydration energy",
      "radius."
    ],
    3,
    "AIPMT 1993 · Atomic And Ionic Radius",
    "A proton ($\\mathrm{H}^{+}$) is extremely small (about $1.5\\times 10^{-3}\\ \\mathrm{pm}$ against about $37\\ \\mathrm{pm}$ for an H atom), so its charge density is enormous.\nIt therefore attracts water molecules very strongly, and its hydration energy is very large (more than $1000\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$ in magnitude).\nIts charge is only $+1$, its radius is tiny, and it has no electron left to remove, so a large ionization potential does not apply."
  ],
  [
    "$\\mathrm{Na}^{+}$, $\\mathrm{Mg}^{2+}$, $\\mathrm{Al}^{3+}$ and $\\mathrm{Si}^{4+}$ are isoelectronic. the order of their ionic size is",
    [
      "$\\mathrm{Na}^{+}>\\mathrm{Mg}^{2+}<\\mathrm{Al}^{3+}<\\mathrm{Si}^{4+}$",
      "$\\mathrm{Na}^{+}<\\mathrm{Mg}^{2+}>\\mathrm{Al}^{3+}>\\mathrm{Si}^{4+}$",
      "$\\mathrm{Na}^{+}>\\mathrm{Mg}^{2+}>\\mathrm{Al}^{3+}>\\mathrm{Si}^{4+}$",
      "$\\mathrm{Na}^{+}<\\mathrm{Mg}^{2+}>\\mathrm{Al}^{3+}<\\mathrm{Si}^{4+}$"
    ],
    3,
    "AIPMT 1993 · Atomic And Ionic Radius",
    "Each ion has 10 electrons, while the nuclear charge rises: Na (11), Mg (12), Al (13), Si (14).\nA larger nuclear charge pulls the same 10 electrons closer, so the size decreases.\n$\\mathrm{Na}^{+}>\\mathrm{Mg}^{2+}>\\mathrm{Al}^{3+}>\\mathrm{Si}^{4+}$"
  ],
  [
    "If the atomic number of an element is 33, it will be placed in the periodic table in the",
    [
      "first group",
      "third group",
      "fifth group",
      "seventh group."
    ],
    3,
    "AIPMT 1993 · Periodic Table And Its Features",
    "$Z=33$: $[\\mathrm{Ar}]\\ 3d^{10}\\ 4s^{2}\\ 4p^{3}$ (arsenic).\nIt has 5 electrons in its valence shell ($4s^{2}\\ 4p^{3}$), so it is a $p$-block element of group VA (group 15 in the modern notation), i.e. the fifth group."
  ],
  [
    "In the periodic table from left to right in a period, the atomic volume",
    [
      "decreases",
      "increases",
      "remains same",
      "first decrease then increases."
    ],
    4,
    "AIPMT 1993 · Atomic And Ionic Radius",
    "Atomic volume $=\\frac{\\text{gram atomic mass}}{\\text{density of the solid element}}$\nAcross period 3 it falls from Na (about $23.7\\ \\mathrm{cm}^{3}\\ \\mathrm{mol}^{-1}$) to a minimum at Al (about $10\\ \\mathrm{cm}^{3}\\ \\mathrm{mol}^{-1}$), whose solid is closely packed.\nIt then rises again for P, S and Cl, which form loosely packed molecular solids.\nThis is Lothar Meyer's atomic volume curve: the atomic volume first decreases and then increases."
  ],
  [
    "Which electronic configuration of an element has abnormally high difference between second and third ionization energy?",
    [
      "$1s^{2},\\ 2s^{2},\\ 2p^{6},\\ 3s^{1}$",
      "$1s^{2},\\ 2s^{2},\\ 2p^{6},\\ 3s^{1}\\ 3p^{1}$",
      "$1s^{2},\\ 2s^{2},\\ 2p^{6},\\ 3s^{2}\\ 3p^{2}$",
      "$1s^{2},\\ 2s^{2},\\ 2p^{6},\\ 3s^{2}$"
    ],
    4,
    "AIPMT 1993 · Ionization Energy",
    "$1s^{2}\\ 2s^{2}\\ 2p^{6}\\ 3s^{2}$ is Mg in its ground state; its first two electrons are removed from $3s$.\n$\\mathrm{Mg}^{2+}$ has the stable neon configuration, so the third electron must come from the inner $2p$ shell, much closer to the nucleus.\nHence $IE_{3}\\gg IE_{2}$ (for Mg, about $7730$ against $1450\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$).\nFor Na ($3s^{1}$) the big jump comes after the first electron and for Si ($3s^{2}\\ 3p^{2}$) after the fourth; $3s^{1}\\ 3p^{1}$ is only an excited state of Mg, not a ground-state configuration of an element."
  ],
  [
    "One of the characteristic properties of non-metals is that they",
    [
      "are reducing agents",
      "form basic oxides",
      "form cations by electron gain",
      "are electronegative."
    ],
    4,
    "AIPMT 1993 · Periodic Table And Its Features",
    "Non-metals have high ionization enthalpy and high electron affinity, so they tend to gain electrons: they are electronegative.\nBy gaining electrons they act as oxidising agents (not reducing agents) and form anions (electron gain cannot give cations).\nTheir oxides are acidic, not basic."
  ],
  [
    "Which one of the following has minimum value of cation/anion ratio?",
    [
      "NaCl",
      "KCl",
      "$\\mathrm{MgCl}_{2}$",
      "$\\mathrm{CaF}_{2}$"
    ],
    3,
    "AIPMT 1993 · Atomic And Ionic Radius",
    "Compare the radius ratio $r_{+}/r_{-}$ using ionic radii (pm): $\\mathrm{Na}^{+}$ 102, $\\mathrm{K}^{+}$ 138, $\\mathrm{Mg}^{2+}$ 72, $\\mathrm{Ca}^{2+}$ 100, $\\mathrm{Cl}^{-}$ 181, $\\mathrm{F}^{-}$ 133.\nNaCl: $102/181=0.56$; KCl: $138/181=0.76$; $\\mathrm{MgCl}_{2}$: $72/181=0.40$; $\\mathrm{CaF}_{2}$: $100/133=0.75$.\nThe smallest cation combined with the large $\\mathrm{Cl}^{-}$ ion, i.e. $\\mathrm{MgCl}_{2}$, gives the minimum ratio."
  ],
  [
    "Which of the following has largest size?",
    [
      "Na",
      "$\\mathrm{Na}^{+}$",
      "$\\mathrm{Na}^{-}$",
      "Can't be predicted."
    ],
    3,
    "AIPMT 1993 · Atomic And Ionic Radius",
    "All three species have the same nuclear charge (Z = 11) but different numbers of electrons: $\\mathrm{Na}^{+}$ 10, Na 11, $\\mathrm{Na}^{-}$ 12.\nEach added electron increases electron–electron repulsion and lowers the effective nuclear charge felt per electron, so the size increases: $\\mathrm{Na}^{+}<\\mathrm{Na}<\\mathrm{Na}^{-}$.\nHence $\\mathrm{Na}^{-}$ is the largest."
  ],
  [
    "Which of the following sets has strongest tendency to form anions?",
    [
      "Ga, Ni, Tl",
      "Na, Mg, Al",
      "N, O, F",
      "V, Cr, Mn."
    ],
    3,
    "AIPMT 1993 · Electron Gain Enthalpy",
    "Anions are formed by gaining electrons, which is favoured by high electronegativity and a large negative electron gain enthalpy.\nN, O and F are small non-metals at the end of period 2 that need only 3, 2 and 1 electrons to complete their octets.\nThe other sets contain metals (s-, p- and d-block), which tend to lose electrons and form cations."
  ],
  [
    "Elements of which of the following groups will form anions most readily?",
    [
      "Oxygen family",
      "Nitrogen family",
      "Halogens",
      "Alkali metals"
    ],
    3,
    "AIPMT 1992 · Electron Gain Enthalpy",
    "Halogens ($ns^{2}\\ np^{5}$) need just one electron to complete the octet and have the most negative electron gain enthalpies in their periods.\nSo they readily form $\\mathrm{X}^{-}$ ions.\nThe oxygen and nitrogen families must gain 2 and 3 electrons (the later additions are endothermic), and alkali metals lose electrons to form cations."
  ],
  [
    "Pauling's electronegativity values for elements are useful in predicting",
    [
      "polarity of the molecules",
      "position in the E.M.F. series",
      "coordination numbers",
      "dipole moments."
    ],
    1,
    "AIPMT 1989 · Electronegativity",
    "The electronegativity difference of two bonded atoms shows how unequally the shared pair is held, i.e. the polarity (partial ionic character) of the bond and so of the molecule.\nFor example, $\\Delta \\chi$ for H–F $(4.0-2.1=1.9)$ is larger than for H–Cl $(3.0-2.1=0.9)$, so HF is more polar.\nPosition in the E.M.F. series depends on electrode potentials and coordination number on size and geometry; a dipole moment is a measured quantity that also needs bond length and shape."
  ],
  [
    "In the periodic table, with the increase in atomic number, the metallic character of an element",
    [
      "decreases in a period and increases in a group",
      "increases in a period and decreases in a group",
      "increases both in a period and the group",
      "decreases in a period and the group."
    ],
    1,
    "AIPMT 1989 · Periodic Table And Its Features",
    "Metallic character is the tendency of an atom to lose electrons; it is high when ionization enthalpy is low.\nAcross a period, nuclear charge rises and atomic size falls, so ionization enthalpy increases and metallic character decreases (Na → Cl).\nDown a group, atomic size increases and ionization enthalpy falls, so metallic character increases (C → Pb)."
  ],
  [
    "Which of the following atoms will have the smallest size?",
    [
      "Mg",
      "Na",
      "Be",
      "Li"
    ],
    3,
    "AIPMT 1989 · Atomic And Ionic Radius",
    "Atomic size decreases across a period (nuclear charge rises, same shell) and increases down a group (new shell added).\nLi and Be are in period 2 and Na and Mg in period 3, so Li and Be are smaller; of these, Be (Z = 4) is smaller than Li (Z = 3).\nMetallic radii: Be 111 pm, Li 152 pm, Mg 160 pm, Na 186 pm."
  ],
  [
    "The electronic configurations of four elements are given below. Which element does not belong to the same family as others?",
    [
      "$[\\mathrm{Xe}]\\ 4f^{14}5d^{10}6s^{2}$",
      "$[\\mathrm{Kr}]\\ 4d^{10}5s^{2}$",
      "$[\\mathrm{Ne}]\\ 3s^{2}3p^{5}$",
      "$[\\mathrm{Ar}]\\ 3d^{10}4s^{2}$"
    ],
    3,
    "AIPMT 1989 · Periodic Table And Its Features",
    "Options 1, 2 and 4 all end in $(n-1)d^{10}ns^{2}$: they are Hg, Cd and Zn, the group 12 elements.\nOption 3, $[\\mathrm{Ne}]\\ 3s^{2}3p^{5}$, is chlorine, a p-block element of group 17 (halogens).\nSo option 3 does not belong to the family of the others."
  ],
  [
    "In which of the following options the order of arrangement does not agree with the variation of property indicated against it ?",
    [
      "I < Br < Cl < F (increasing electron gain enthalpy)",
      "Li < Na < K < Rb (increasing metallic radius)",
      "Al[[SUP:3+]] < Mg[[SUP:2+]] < Na[[SUP:+]] < F[[SUP:$-$]] (increasing ionic size)",
      "B < C < N < O (increasing first ionisation enthalpy)"
    ],
    1,
    "NEET 2016 Phase 1 · Ionization Energy",
    "Official NEET 2016 Phase 1 Answer Key: Multiple correct options (A & D).\n\nThe correct order of increasing negative electron gain enthalpy is : I < Br < F < Cl and the correct order of increasing first ionisation enthalpy is B < C < O < N."
  ],
  [
    "Which one of the following arrangements does not give the correct picture of the trends indicated against it ?",
    [
      "F[[SUB:2]] > Cl[[SUB:2]] > Br[[SUB:2]] > I[[SUB:2]] : Bond dissociation energy",
      "F[[SUB:2]] > Cl[[SUB:2]] > Br[[SUB:2]] > I[[SUB:2]] : Electronegativity",
      "F[[SUB:2]] > Cl[[SUB:2]] > Br[[SUB:2]] > I[[SUB:2]] : Oxidizing power",
      "F[[SUB:2]] > Cl[[SUB:2]] > Br[[SUB:2]] > I[[SUB:2]] : Electron gain enthalpy"
    ],
    1,
    "AIPMT 2008 · Electronegativity",
    "Official AIPMT 2008 Answer Key: Multiple correct options (A & D).\n\nFor Diatomic molecules (X[[SUB:2]]) of halogens the bond dissociation energy decreases in the order:\n\nCl[[SUB:2]] > Br[[SUB:2]] > F[[SUB:2]] > I[[SUB:2]]\n\nThe oxidising power, electronegativity and reactivity decrease in the order:\n\nF[[SUB:2]] > Cl[[SUB:2]] > Br[[SUB:2]] > I[[SUB:2]]\n\nOrder of Electron gain enthalpy of halogens\n\nCl[[SUB:2]] > F[[SUB:2]] > Br[[SUB:2]] > I[[SUB:2]]\n\nThe low value of electron gain enthalpy of fluorine is probably due to small size of fluorine atom."
  ]
];

export const chem03Pyqs: Question[] = buildChapterPyqs('chem-ch3', RAW_PYQS);
