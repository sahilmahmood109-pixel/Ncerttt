import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "In an acidic medium, 10 mL of 0.25 M oxalic acid is titrated with $\\mathrm{KMnO}_{4}$ solution. If the volume of $\\mathrm{KMnO}_{4}$ solution required to reach end point is 10 mL , the strength of the $\\mathrm{KMnO}_{4}$ solution is",
    [
      "0.15 M",
      "0.10 M",
      "0.20 M",
      "0.25 M"
    ],
    2,
    "RE-NEET 2026 · Redox Titration",
    "$\\longrightarrow$\nNo. of equivalent of $\\mathrm{KMnO}_{4}=\\mathrm{No}$. of equivalent of $\\mathrm{H}_{2}\\mathrm{C}_{2}\\mathrm{O}_{4}$\n\n$10\\times 5\\times M=10\\times 0.25\\times 2$\n$M=\\frac{5}{50}$\n$M=\\frac{1}{10}=0.10M$"
  ],
  [
    "The correct decreasing order of oxidation state of the $\\underline{\\mathrm{underlined}\\ \\mathrm{atom}}$ in each molecule is",
    [
      "$\\underline{\\mathrm{P}}_{4}\\mathrm{O}_{6}>\\underline{\\mathrm{Cl}}_{2}\\mathrm{O}_{7}>\\underline{\\mathrm{Al}}\\mathrm{H}_{3}$",
      "$\\underline{\\mathrm{P}}_{4}\\mathrm{O}_{10}>\\underline{\\mathrm{S}}O_{3}>\\mathrm{H}_{2}\\underline{\\mathrm{O}}$",
      "$\\underline{\\mathrm{N}}_{2}\\mathrm{O}_{5}>\\underline{\\mathrm{Al}}_{2}\\mathrm{O}_{3}>\\mathrm{H}_{2}\\underline{\\ \\mathrm{S}}$",
      "$\\underline{\\mathrm{Pb}}O_{2}>\\underline{\\mathrm{N}}_{2}\\mathrm{O}_{3}>\\underline{\\mathrm{S}}O_{3}$"
    ],
    3,
    "RE-NEET 2026 · Oxidation Number",
    "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9vzld/0ddeab4c-decf-4e0f-9282-493c971c2229/6e2a6610-d631-11f1-ac00-bf8977ce7098/file-6y3zli1mvy9vzle.png]]"
  ],
  [
    "Consider the following compounds :\n\n$\\underline{\\mathrm{K}}\\mathrm{O}_{2},\\mathrm{H}_{2}\\underline{\\mathrm{O}}_{2}$ and $\\mathrm{H}_{2}\\underline{S}O_{4}$\n\nThe oxidation state of the underlined elements in them are, respectively,",
    [
      "$+1,-2$, and +4",
      "$+4,-4$, and +6",
      "$+1,-1$, and +6",
      "$+2,-2$, and +6"
    ],
    3,
    "NEET 2025 · Oxidation Number",
    "$\\mathrm{KO}_{2}\\rightarrow$ Alkali metal always shows +1 oxidation state. Therefore oxidation state of K is +1 .\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqggjh6/e8e443e9-8bbf-45f2-a50e-8c15dcac02a4/50547890-3224-11f0-a43e-814dcd00b460/file-jaoe38c1maqggjh7.png]]\nOxidation state of oxygen in $\\mathrm{H}_{2}\\mathrm{O}_{2}$ is -1\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqghmtq/6b23ecc9-a533-463a-afb8-7c4c202b10c8/6eb9fee0-3224-11f0-a43e-814dcd00b460/file-jaoe38c1maqghmtr.png]]\nOxidation state of sulphur in $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ is +6 ."
  ],
  [
    "The oxidation states not shown by Mn in given reaction are :\n$3\\mathrm{MnO}_{4}^{2-}+4\\mathrm{H}^{+}\\longrightarrow 2\\mathrm{MnO}_{4}^{-}+\\mathrm{MnO}_{2}+2\\mathrm{H}_{2}\\mathrm{O}$\nA. +6\nB. +2\nC. +4\nD. +7\nE. +3\nChoose the most appropriate answer from the options given below :",
    [
      "D and E only",
      "B and D only",
      "A and B only",
      "B and E only"
    ],
    4,
    "NEET 2024 (Re-Examination) · Oxidation Number",
    "In the following reaction\n$3\\mathrm{MnO}_{4}^{2-}+4\\mathrm{H}^{+}\\longrightarrow 2\\mathrm{MnO}_{4}^{-}+\\mathrm{MnO}_{2}+2\\mathrm{H}_{2}\\mathrm{O}$\n\n[[TABLE]]\n[[TH]]Oxidation state of Mn || Species\n+6 || MnO${}_{4}^{2-}$\n+7 || MnO${}_{4}^{-}$\n+4 || MnO${}_{2}$\n[[/TABLE]]\n\nSo +2 and +3 oxidation state is not shown by Mn."
  ],
  [
    "Which reaction is NOT a redox reaction?",
    [
      "$\\mathrm{Zn}+\\mathrm{CuSO}_{4}\\rightarrow \\mathrm{ZnSO}_{4}+\\mathrm{Cu}$",
      "$2\\mathrm{KClO}_{3}+\\mathrm{I}_{2}\\rightarrow 2\\mathrm{KIO}_{3}+\\mathrm{Cl}_{2}$",
      "$\\mathrm{H}_{2}+\\mathrm{Cl}_{2}\\rightarrow 2\\mathrm{HCl}$",
      "$\\mathrm{BaCl}_{2}+\\mathrm{Na}_{2}\\mathrm{SO}_{4}\\rightarrow \\mathrm{BaSO}_{4}+2\\mathrm{NaCl}$"
    ],
    4,
    "NEET 2024 · Oxidation And Reduction Reactions",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1lvwh2caq/aa489736-a6ba-4823-8cad-0311f739643a/23cc8a20-0c7c-11ef-9031-83702d811e3d/file-1lvwh2car.png]]\n\nThis is not a redox reaction as there is no change in oxidation state."
  ],
  [
    "The correct option for a redox couple is:",
    [
      "Both are oxidised forms involving same element.",
      "Both are reduced forms involving same element.",
      "Both the reduced and oxidised forms involve same element.",
      "Cathode and anode together."
    ],
    3,
    "NEET 2023 Manipur · Oxidation And Reduction Reactions",
    "In a redox couple, both the reduced and oxidised forms involve the same element."
  ],
  [
    "On balancing the given redox reaction,\n$\\mathrm{aCr}_{2}\\mathrm{O}_{7}^{2-}+\\mathrm{bSO}_{3}^{2-}(\\mathrm{aq})+\\mathrm{cH}^{+}(\\mathrm{aq})\\rightarrow 2\\mathrm{aCr}^{3+}(\\mathrm{aq})+\\mathrm{bSO}_{4}^{2-}(\\mathrm{aq})+\\frac{\\mathrm{c}}{2}\\mathrm{H}_{2}\\mathrm{O}(\\ell )$\nthe coefficients $\\mathrm{a},\\mathrm{b}$ and $\\mathrm{c}$ are found to be, respectively -",
    [
      "3, 8, 1",
      "1, 8, 3",
      "8, 1, 3",
      "1, 3, 8"
    ],
    4,
    "NEET 2023 · Balancing Of Redox Reactions",
    "Reaction has to be balanced in acidic medium 'O' atoms are balanced by adding $\\mathrm{H}_{2}\\mathrm{O}$ and then $\\mathrm{H}$-atom is balanced by adding $\\mathrm{H}^{+}$ ions and charge is balanced by $e^{\\ominus }$.\nOxidation: $\\ \\mathrm{SO}_{3}^{2-}+\\mathrm{H}_{2}\\mathrm{O}\\rightarrow \\mathrm{SO}_{4}^{2-}+2\\mathrm{H}^{+}+2e^{\\ominus }]\\times 3$\nReduction: $\\mathrm{Cr}_{2}\\mathrm{O}_{7}^{2-}+14\\mathrm{H}^{+}+6e^{\\ominus }\\rightarrow 2\\mathrm{Cr}^{3+}+7\\mathrm{H}_{2}\\mathrm{O}$\n$\\mathrm{Cr}_{2}\\mathrm{O}_{7}^{2-}+3\\mathrm{SO}_{3}^{2-}+8\\mathrm{H}^{\\oplus }\\rightarrow 2\\mathrm{Cr}^{3+}+3\\mathrm{SO}_{4}^{2-}+4\\mathrm{H}_{2}\\mathrm{O}$\n$\\mathrm{a}=1$\n$\\mathrm{b}=3$\n$\\mathrm{c}=8$"
  ],
  [
    "Which of the following reactions is a decomposition redox reaction?",
    [
      "P[[SUB:4]](s) + 3OH[[SUP:$-$]](aq) + 3H[[SUB:2]]O(l) $\\rightarrow$ PH[[SUB:3]](g) + 3H[[SUB:2]]PO${}_{2}^{-}$(aq)",
      "2Pb(NO[[SUB:3]])[[SUB:2]](s) $\\rightarrow$ 2PbO(s) + 4NO[[SUB:2]](g) + O[[SUB:2]](g)",
      "N[[SUB:2]](g) + O[[SUB:2]](g) $\\rightarrow$ 2NO(g)",
      "Cl[[SUB:2]](g) + 2OH[[SUP:$-$]](aq) $\\rightarrow$ ClO[[SUP:$-$]](aq) + Cl[[SUP:$-$]](aq) + 4H[[SUB:2]]O(l)"
    ],
    2,
    "NEET 2022 Phase 2 · Types Of Redox Reactions",
    "Decomposition redox reaction leads to breakdown of a compound into two or more compounds at least one of which must be in the elemental state with change in oxidation number.\n$2\\mathrm{Pb}(\\mathrm{N}\\mathrm{O}_{3}^{2-})_{2}(\\mathrm{s})\\rightarrow 2\\mathrm{PbO}(\\mathrm{s})+4\\mathrm{N}\\mathrm{O}_{2}(\\mathrm{g})+\\mathrm{O}_{2}^{0}(\\mathrm{g})$"
  ],
  [
    "Which of the following reactions is the metal displacement reaction? Choose the right option.",
    [
      "$2Pb(NO_{3})_{2}\\rightarrow 2PbO+4NO_{2}+O_{2}\\uparrow$",
      "$2KClO_{3}\\longrightarrow ^{\\Delta }2KCl+3O_{2}$",
      "$Cr_{2}O_{3}+2Al\\longrightarrow ^{\\Delta }Al_{2}O_{3}+2Cr$",
      "$Fe+2HCl\\rightarrow FeCl_{2}+H_{2}\\uparrow$"
    ],
    3,
    "NEET 2021 · Types Of Redox Reactions",
    "$\\cdot$ Both reactions (a) and (b) are examples of decomposition reactions.\n\n$\\cdot$ Reactions (c) and (d), both are examples of displacement reactions, while reaction (c) is an example of metal displacement reaction n in which a more\nreactive metal displaces/replaces the\nless reactive metal."
  ],
  [
    "The oxidation number of the underlined atom in the following species\nIdentify the incorrect option.",
    [
      "$\\mathrm{H}\\underline{\\mathrm{Au}}\\mathrm{Cl}_{4}$ is $+3$",
      "$\\mathrm{Cu}_{2}\\underline{\\mathrm{O}}$ is $-1$",
      "$\\underline{\\mathrm{Cl}}\\mathrm{O}_{3}^{-}$ is $+5$",
      "$\\mathrm{K}_{2}\\underline{\\mathrm{Cr}_{2}}\\mathrm{O}_{7}$ is $+6$"
    ],
    2,
    "NEET 2020 Phase 2 · Oxidation Number",
    "$\\mathrm{HAuCl}_{4}$: $(+1)+x+4(-1)=0\\Rightarrow x=+3$ (correct)\n$\\mathrm{Cu}_{2}\\mathrm{O}$: $2(+1)+x=0\\Rightarrow x=-2$, not $-1$ (incorrect)\n$\\mathrm{ClO}_{3}^{-}$: $x+3(-2)=-1\\Rightarrow x=+5$ (correct)\n$\\mathrm{K}_{2}\\mathrm{Cr}_{2}\\mathrm{O}_{7}$: $2(+1)+2x+7(-2)=0\\Rightarrow x=+6$ (correct)"
  ],
  [
    "What is the change in oxidation number of carbon in the following reaction?\nCH[[SUB:4]](g) + 4Cl[[SUB:2]](g) $\\rightarrow$ CCl[[SUB:4]](l) + 4HCl(g)",
    [
      "0 to + 4",
      "$-$4 to + 4",
      "0 to $-$\n4",
      "+ 4 to + 4"
    ],
    2,
    "NEET 2020 Phase 1 · Oxidation Number",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1kiwsq3y7/87a3cbf5-1791-4a47-827f-0bb9792fbca4/239fc0f0-4293-11eb-a33e-6b3c646419c1/file-1kiwsq3y8-1040w.jpeg]]\n\nChange in oxidation state of carbon is from $-$\n4 to + 4"
  ],
  [
    "The oxidation state of Cr in $\\mathrm{CrO}_{6}$ is",
    [
      "$+4$",
      "$-6$",
      "$+12$",
      "$+6$"
    ],
    4,
    "NEET 2019 (Odisha) · Oxidation Number",
    "Cr ($3\\mathrm{d}^{5}\\ 4\\mathrm{s}^{1}$) has six valence electrons, so its highest possible oxidation state is +6; +12 (taking every O as −2) is impossible, and a negative state is impossible in an oxide.\nOxygen-rich chromium compounds such as $\\mathrm{CrO}_{5}$ contain peroxide groups $\\mathrm{O}_{2}^{2-}$ (O = −1), with Cr in the +6 state.\nTreating $\\mathrm{CrO}_{6}$ in the same way as $\\mathrm{Cr}(\\mathrm{O}_{2})_{3}$: $x+3(-2)=0\\Rightarrow x=+6$."
  ],
  [
    "Which of the following reactions are disproportionation reaction?\n\n(a) 2Cu[[SUP:+]] $\\rightarrow$ Cu[[SUP:2+]]\n+ Cu[[SUP:0]]\n\n(b) 3MnO[[SUB:4]][[SUP:2-]] + 4H[[SUP:+]] $\\rightarrow$ 2MnO[[SUB:4]][[SUP:-]] + MnO[[SUB:2]] + 2H[[SUB:2]]O\n\n(c) 2KMnO[[SUB:4]] $\\longrightarrow ^{\\Delta }$ K[[SUB:2]]MnO[[SUB:4]] + MnO[[SUB:2]] + O[[SUB:2]]\n\n(d) 2MnO[[SUB:4]][[SUP:-]] + 3Mn[[SUP:2+]] + 2H[[SUB:2]]O $\\rightarrow$ 5MnO[[SUB:2]] + 4$H^{\\oplus }$\n\nSelect the correct option from the following :",
    [
      "(a), (c) and (d)",
      "(a) and (b) only",
      "(a) and (d) only",
      "(a), (b) and (c)"
    ],
    2,
    "NEET 2019 · Types Of Redox Reactions",
    "In a disproportionation reaction, same substance\nundergoes oxidation (increase in oxidation number)\nand reduction (decrease in oxidation number\nforming two different products.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkkacqjkrh/bf5be56e-1554-43c8-aaf6-d61eddedbc16/33abafe0-9929-11ea-aedc-f1c8d8e0194b/file-1qpqahkkacqjkri-500w.png]]"
  ],
  [
    "The correct order of N-compounds in its\ndecreasing order of oxidation states is",
    [
      "HNO[[SUB:3]]\n, NO, N[[SUB:2]]\n, NH[[SUB:4]]Cl",
      "HNO[[SUB:3]]\n, NO, NH[[SUB:4]]Cl, N[[SUB:2]]",
      "HNO[[SUB:3]]\n, NH[[SUB:4]]Cl, NO, N",
      "NH[[SUB:4]]Cl, N[[SUB:2]]\n, NO, HNO[[SUB:3]]"
    ],
    1,
    "NEET 2018 · Oxidation Number",
    "$HN^{+5}O_{3},N^{+2}O,N_{2}^{0},N^{-3}H_{4}Cl$"
  ],
  [
    "For the redox reaction,\n\nMnO[[SUB:4]][[SUP:–]]\n+ C[[SUB:2]]O[[SUB:4]]\n[[SUP:2–]] + H[[SUP:+]] $\\rightarrow$ Mn[[SUP:2+]] + CO[[SUB:2]]\n+ H[[SUB:2]]O\n\nThe correct coefficients of the reactants for\nthe balanced equation are",
    [
      "[[TABLE]]\n[[TH]]MnO[[SUB:4]][[SUP:-]] || C[[SUB:2]]O[[SUB:4]][[SUP:2-]] || H[[SUP:+]]\n16 || 5 || 2\n[[/TABLE]]",
      "[[TABLE]]\n[[TH]]MnO[[SUB:4]][[SUP:-]] || C[[SUB:2]]O[[SUB:4]][[SUP:2-]] || H[[SUP:+]]\n2 || 5 || 16\n[[/TABLE]]",
      "[[TABLE]]\n[[TH]]MnO[[SUB:4]][[SUP:-]] || C[[SUB:2]]O[[SUB:4]][[SUP:2-]] || H[[SUP:+]]\n2 || 16 || 5\n[[/TABLE]]",
      "[[TABLE]]\n[[TH]]MnO[[SUB:4]][[SUP:-]] || C[[SUB:2]]O[[SUB:4]][[SUP:2-]] || H[[SUP:+]]\n5 || 16 || 2\n[[/TABLE]]"
    ],
    2,
    "NEET 2018 · Balancing Of Redox Reactions",
    "The correct balanced equation is\n\n2MnO[[SUB:4]][[SUP:–]]\n+ 5C[[SUB:2]]O[[SUB:4]]\n[[SUP:2–]] + 16H[[SUP:+]] $\\rightarrow$ 2Mn[[SUP:2+]] + 10CO[[SUB:2]]\n+ 8H[[SUB:2]]O"
  ],
  [
    "Hot concentrated sulphuric acid is a moderately strong oxidizing agent. Which of the following reactions does not show oxidizing behaviour?",
    [
      "Cu + 2H[[SUB:2]]SO[[SUB:4]] $\\rightarrow$ CuSO[[SUB:4]] + SO[[SUB:2]] + 2H[[SUB:2]]O",
      "S + 2H[[SUB:2]]SO[[SUB:4]] $\\rightarrow$ 3SO[[SUB:2]] + 2H[[SUB:2]]O",
      "C + 2H[[SUB:2]]SO[[SUB:4]] $\\rightarrow$ CO[[SUB:2]] + 2SO[[SUB:2]] + 2H[[SUB:2]]O",
      "CaF[[SUB:2]] + H[[SUB:2]]SO[[SUB:4]] $\\rightarrow$ CaSO[[SUB:4]] + 2HF"
    ],
    4,
    "NEET 2016 Phase 2 · Types Of Redox Reactions",
    "CaF[[SUB:2]] + H[[SUB:2]]SO[[SUB:4]] $\\rightarrow$ CaSO[[SUB:4]] + 2HF\n\nHere, the oxidation state of every atom remains the\nsame so, it is not a redox reaction."
  ],
  [
    "The pair of compounds that can exist together is",
    [
      "FeCl[[SUB:3]], SnCl[[SUB:2]]",
      "HgCl[[SUB:2]], SnCl[[SUB:2]]",
      "FeCl[[SUB:2]], SnCl[[SUB:2]]",
      "FeCl[[SUB:3]], KI"
    ],
    3,
    "AIPMT 2014 · Types Of Redox Reactions",
    "Both FeCl[[SUB:2]]\nand SnCl[[SUB:2]]\nare reducing agents\nwith low oxidation numbers."
  ],
  [
    "(I)   H[[SUB:2]]O[[SUB:2]] + O[[SUB:3]] $\\rightarrow$ H[[SUB:2]]O + 2O[[SUB:2]]\n\n(II)   H[[SUB:2]]O[[SUB:2]] + Ag[[SUB:2]]O $\\rightarrow$ 2Ag + H[[SUB:2]]O + O[[SUB:2]]\n\nRole of Hydrogen peroxide in the above reactions is respectively",
    [
      "oxidizing in (I) and reducing in (II)",
      "reducing in (I) and oxidizing in (II)",
      "reducing in (I) and (II)",
      "oxidizing in (I) and (II)"
    ],
    3,
    "AIPMT 2014 · Oxidation And Reduction Reactions",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3jdlut4/76494c44-0162-46f2-be90-a22f5e7a3b84/95434b80-123a-11ea-a7bc-b7b08ce8d541/file-7kejek3jdlut5-320w.jpg]]\n\nSo, H[[SUB:2]]O[[SUB:2]] acts as reducing agent in all those reactions\nin which O[[SUB:2]] is evolved."
  ],
  [
    "In acidic medium, H[[SUB:2]]O[[SUB:2]] changes Cr[[SUB:2]]O[[SUB:7]][[SUP:2-]] to CrO[[SUB:5]] which has two\n\n($-$O$-$O$-$) bonds. Oxidation state of Cr in CrO[[SUB:5]] is",
    [
      "+5",
      "+3",
      "+6",
      "$-$10"
    ],
    3,
    "AIPMT 2014 · Oxidation Number",
    "CrO[[SUB:5]]\nhas butterfly structure having two\nperoxo bonds.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3je6s7v/9402d8ad-219f-436c-879a-f0267a954ede/db4102b0-123c-11ea-a7bc-b7b08ce8d541/file-7kejek3je6s7w-194w.jpg]]\n\nPeroxo oxygen has –1 oxidation state.\n\nLet oxidation state of Cr be ‘x’\n\nCrO5\n: x + 4(–1) + 1 (–2) = 0\n\n$\\Rightarrow$ x = +6"
  ],
  [
    "When Cl[[SUB:2]] gas reacts with hot and concentrated sodium hydroxide solution, the oxidation number of chlorine changes from",
    [
      "zero to +1 and zero to $-$5",
      "zero to $-$1 and zero to +5",
      "zero to $-$1 and zero to +3",
      "zero to +1 and zero to $-$3"
    ],
    2,
    "AIPMT 2012 Prelims · Types Of Redox Reactions",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3keh98w/e64a4e0a-37fe-42f2-9125-7464706e660f/c7262100-12ca-11ea-a7bc-b7b08ce8d541/file-7kejek3keh98x-320w.jpg]]\n\nThis is an example of disproportionation reaction\nand oxidation state of chlorine changes from 0 to\n–1 and +5."
  ],
  [
    "A mixture of potassium chlorate, oxalic acid and sulphuric acid is heated. During the reaction which element undergoes maximum change in the oxidation number?",
    [
      "S",
      "H",
      "Cl",
      "C"
    ],
    3,
    "AIPMT 2012 Prelims · Types Of Redox Reactions",
    "KClO[[SUB:3]] + C[[SUB:2]]H[[SUB:2]]O[[SUB:4]] + H[[SUB:2]]SO[[SUB:4]] $\\rightarrow$ K[[SUB:2]]SO[[SUB:4]]\n+ CO[[SUB:2]] + KCl + H[[SUB:2]]O\n\nMaximum change in oxidation number of chlorine,\ni.e., from +5 to –1."
  ],
  [
    "Oxidation numbers of P in PO${}_{4}^{3-}$, of S in SO${}_{4}^{2-}$ and that of Cr in Cr[[SUB:2]]O${}_{7}^{2-}$ are respectively",
    [
      "+3, +6 and +5",
      "+5, +3 and +6",
      "$-$3, +6 and + 6",
      "+5, +6 and +6"
    ],
    4,
    "AIPMT 2009 · Oxidation Number",
    "Let oxidation number of P in PO[[SUB:4]]\n[[SUP:3–]] be x.\n\n$\\therefore$ x + 4(–2) = –3\n\n$\\Rightarrow$ x = +5\n\nLet oxidation number of S in SO[[SUB:4]]\n[[SUP:2–]] be y.\n\n$\\therefore$ y + 4(–2) = –2\n\n$\\Rightarrow$ y = +6\n\nLet oxidation number of Cr in Cr[[SUB:2]]O[[SUB:7]]\n[[SUP:2–]] be z.\n\n$\\Rightarrow$ 2z + 7(–2) = –2\n\n$\\Rightarrow$ z = +6"
  ],
  [
    "Number of moles of MnO${}_{4}^{-}$ required to oxidize one mole of ferrous oxalate completely in acidic medium will be",
    [
      "7.5 moles",
      "0.2 moles",
      "0.6 moles",
      "0.4 moles"
    ],
    3,
    "AIPMT 2008 · Balancing Of Redox Reactions",
    "The balanced ionic equation for oxidation of\nferrous oxalate by MnO[[SUB:4]][[SUP:–]]\nin acidic medium is as\nfollows :\n\n3MnO[[SUB:4]][[SUP:-]] + 5FeC[[SUB:2]]O[[SUB:4]] + 24H[[SUP:+]] $\\rightarrow$\n\n3Mn[[SUP:2+]] + 10CO[[SUB:2]]\n+ 12H[[SUB:2]]O + 5Fe[[SUP:3+]]\n\nThus, 5 moles of FeC[[SUB:2]]O[[SUB:4]] require 3 moles of MnO[[SUB:4]][[SUP:-]].\n\nSo, 1 mole of FeC[[SUB:2]]O[[SUB:4]] requires\n\n= $\\frac{3}{5}$ = 0.6 moles of MnO[[SUB:4]][[SUP:-]]"
  ],
  [
    "The number of moles of $\\mathrm{KMnO}_{4}$ that will be needed to react with one mole of sulphite ion in acidic solution is",
    [
      "$\\frac{4}{5}$",
      "$\\frac{2}{5}$",
      "$1$",
      "$\\frac{3}{5}$"
    ],
    2,
    "AIPMT 2007 · Balancing Of Redox Reactions",
    "In acidic medium $\\mathrm{MnO}_{4}^{-}\\rightarrow \\mathrm{Mn}^{2+}$: Mn goes from $+7$ to $+2$, gaining 5 electrons.\n$\\mathrm{SO}_{3}^{2-}\\rightarrow \\mathrm{SO}_{4}^{2-}$: S goes from $+4$ to $+6$, losing 2 electrons.\nBalanced equation: $2\\mathrm{MnO}_{4}^{-}+5\\mathrm{SO}_{3}^{2-}+6\\mathrm{H}^{+}\\rightarrow 2\\mathrm{Mn}^{2+}+5\\mathrm{SO}_{4}^{2-}+3\\mathrm{H}_{2}\\mathrm{O}$.\n5 mol of sulphite need 2 mol of $\\mathrm{KMnO}_{4}$, so 1 mol needs $\\frac{2}{5}$ mol."
  ],
  [
    "Which is the best description of the behaviour of bromine in the reaction given below?\n\nH[[SUB:2]]O + Br[[SUB:2]] $\\rightarrow$ HOBr + HBr",
    [
      "Proton acceptor only",
      "Both oxidised and reduced",
      "Oxidised only",
      "Reduced only"
    ],
    2,
    "AIPMT 2004 · Oxidation And Reduction Reactions",
    "H[[SUB:2]]O + $Br^{0}$[[SUB:2]] $\\rightarrow$ HO$Br^{+1}$ + H$Br^{-1}$\n\nIn the above reaction the oxidation number of Br[[SUB:2]]\nincreases from zero (in Br[[SUB:2]]\n) to +1 (in HOBr) and\ndecreases from zero (in Br[[SUB:2]]\n) to –1 (in HBr). Thus Br[[SUB:2]]\nis oxidised as well as reduced and hence it is a redox\nreaction."
  ],
  [
    "The oxidation states of sulphur in the anions\n\nSO${}_{3}^{2-}$, S[[SUB:2]]O${}_{4}^{2-}$ and S[[SUB:2]]O${}_{6}^{2-}$ follow the order",
    [
      "S[[SUB:2]]O${}_{4}^{2-}$ < SO${}_{3}^{2-}$ < S[[SUB:2]]O${}_{6}^{2-}$",
      "SO${}_{3}^{2-}$ < S[[SUB:2]]O${}_{4}^{2-}$ < S[[SUB:2]]O${}_{6}^{2-}$",
      "S[[SUB:2]]O${}_{4}^{2-}$ < S[[SUB:2]]O${}_{6}^{2-}$ < SO${}_{3}^{2-}$",
      "S[[SUB:2]]O${}_{6}^{2-}$ < S[[SUB:2]]O${}_{4}^{2-}$ < SO${}_{3}^{2-}$"
    ],
    1,
    "AIPMT 2003 · Oxidation Number",
    "SO[[SUB:3]][[SUP:2–]] : oxidation state of ‘S’ is +4\n\nS[[SUB:2]]O[[SUB:4]][[SUP:2–]] : oxidation state of ‘S’ is +3.\n\nS[[SUB:2]]O[[SUB:6]][[SUP:2–]] : oxidation state of ‘S’ is +5.\n\nSo, the order is S[[SUB:2]]O${}_{4}^{2-}$ < SO${}_{3}^{2-}$ < S[[SUB:2]]O${}_{6}^{2-}$."
  ],
  [
    "Oxidation numbers of A, B, C are + 2, +5 and $-$2 respectively. Possible formula of compound is",
    [
      "A[[SUB:2]](BC[[SUB:2]])[[SUB:2]]",
      "A[[SUB:3]](BC[[SUB:4]])[[SUB:2]]",
      "A[[SUB:2]](BC[[SUB:3]])[[SUB:2]]",
      "A[[SUB:3]](B[[SUB:2]]C)[[SUB:2]]"
    ],
    2,
    "AIPMT 2000 · Oxidation Number",
    "In A[[SUB:3]](BC[[SUB:4]])[[SUB:2]], (+2) $\\times$ 3 + 2[+5+4(-2)]\n\n$\\Rightarrow$ +6 + 10 -16 = 0\n\n$\\therefore$ Oxidation numbers of A, B, C are + 2, +5 and $-$2 respectively."
  ],
  [
    "Oxidation state of Fe in $\\mathrm{Fe}_{3}\\mathrm{O}_{4}$ is",
    [
      "$\\frac{3}{2}$",
      "$\\frac{4}{5}$",
      "$\\frac{5}{4}$",
      "$\\frac{8}{3}$"
    ],
    4,
    "AIPMT 1999 · Oxidation Number",
    "Let the (average) oxidation state of Fe be $x$; the oxidation state of O is $-2$.\n$3x+4(-2)=0\\Rightarrow 3x=8\\Rightarrow x=+\\frac{8}{3}$\nThis is an average value: $\\mathrm{Fe}_{3}\\mathrm{O}_{4}=\\mathrm{FeO}\\cdot \\mathrm{Fe}_{2}\\mathrm{O}_{3}$ contains one $\\mathrm{Fe}^{2+}$ and two $\\mathrm{Fe}^{3+}$ ions, $\\frac{2+3+3}{3}=\\frac{8}{3}$."
  ],
  [
    "In which of the following compounds transition metal has zero oxidation state?",
    [
      "$[\\mathrm{Fe}(\\mathrm{CO})_{5}]$",
      "$\\mathrm{NH}_{2}\\cdot \\mathrm{NH}_{2}$",
      "$\\mathrm{NOClO}_{4}$",
      "$\\mathrm{CrO}_{5}$"
    ],
    1,
    "AIPMT 1999 · Oxidation Number",
    "In $[\\mathrm{Fe}(\\mathrm{CO})_{5}]$, CO is a neutral ligand: $x+5(0)=0\\Rightarrow x=0$. In metal carbonyls the metal is in the zero oxidation state.\nIn $\\mathrm{CrO}_{5}$ (one oxo and two peroxo groups, $\\mathrm{CrO}(\\mathrm{O}_{2})_{2}$) chromium is $+6$.\n$\\mathrm{NH}_{2}\\cdot \\mathrm{NH}_{2}$ and $\\mathrm{NOClO}_{4}$ ($\\mathrm{NO}^{+}\\mathrm{ClO}_{4}^{-}$) contain no transition metal."
  ],
  [
    "Which of the following is redox reaction?",
    [
      "Evaporation of $\\mathrm{H}_{2}\\mathrm{O}$",
      "Both oxidation and reduction",
      "$\\mathrm{H}_{2}\\mathrm{SO}_{4}$ with NaOH",
      "In atmosphere $\\mathrm{O}_{3}$ from $\\mathrm{O}_{2}$ by lighting."
    ],
    2,
    "AIPMT 1997 · Oxidation And Reduction Reactions",
    "A redox reaction is one in which oxidation and reduction take place together (the oxidation number of one species rises while that of another falls).\nEvaporation of water is only a physical change.\n$\\mathrm{H}_{2}\\mathrm{SO}_{4}+2\\mathrm{NaOH}\\rightarrow \\mathrm{Na}_{2}\\mathrm{SO}_{4}+2\\mathrm{H}_{2}\\mathrm{O}$ is neutralisation; no oxidation number changes.\n$3\\mathrm{O}_{2}\\rightarrow 2\\mathrm{O}_{3}$: oxygen remains at oxidation number 0, so this is not a redox change either.\nOnly the description \"both oxidation and reduction\" fits a redox reaction."
  ],
  [
    "Reaction of sodium thiosulphate with iodine gives",
    [
      "tetrathionate ion",
      "sulphide ion",
      "sulphate ion",
      "sulphite ion."
    ],
    1,
    "AIPMT 1996 · Redox Titration",
    "$2\\mathrm{Na}_{2}\\mathrm{S}_{2}\\mathrm{O}_{3}+\\mathrm{I}_{2}\\rightarrow \\mathrm{Na}_{2}\\mathrm{S}_{4}\\mathrm{O}_{6}+2\\mathrm{NaI}$\nIodine is reduced to $\\mathrm{I}^{-}$, while the average oxidation number of S rises from $+2$ to $+2.5$.\nThe product is the tetrathionate ion, $\\mathrm{S}_{4}\\mathrm{O}_{6}^{2-}$ (the reaction used in iodometric titrations)."
  ],
  [
    "$\\mathrm{KMnO}_{4}$ reacts with oxalic acid according to the equation\n$2\\mathrm{MnO}_{4}^{-}+5\\mathrm{C}_{2}\\mathrm{O}_{4}^{2-}+16\\mathrm{H}^{+}\\rightarrow 2\\mathrm{Mn}^{2+}+10\\mathrm{CO}_{2}+8\\mathrm{H}_{2}\\mathrm{O}$\nHere 20 mL of 0.1 M $\\mathrm{KMnO}_{4}$ is equivalent to",
    [
      "50 mL of 0.5 M $\\mathrm{C}_{2}\\mathrm{H}_{2}\\mathrm{O}_{4}$",
      "20 mL of 0.1 M $\\mathrm{C}_{2}\\mathrm{H}_{2}\\mathrm{O}_{4}$",
      "20 mL of 0.5 M $\\mathrm{C}_{2}\\mathrm{H}_{2}\\mathrm{O}_{4}$",
      "50 mL of 0.1 M $\\mathrm{C}_{2}\\mathrm{H}_{2}\\mathrm{O}_{4}$"
    ],
    4,
    "AIPMT 1996 · Redox Titration",
    "Amount of $\\mathrm{MnO}_{4}^{-}$ $=20\\ \\mathrm{mL}\\times 0.1\\ \\mathrm{M}=2\\ \\mathrm{mmol}$.\nBy the equation, 2 mol $\\mathrm{MnO}_{4}^{-}$ react with 5 mol $\\mathrm{C}_{2}\\mathrm{O}_{4}^{2-}$, so 2 mmol need 5 mmol of oxalic acid.\nOptions: $50\\times 0.5=25$, $20\\times 0.1=2$, $20\\times 0.5=10$ and $50\\times 0.1=5\\ \\mathrm{mmol}$.\nOnly 50 mL of 0.1 M oxalic acid contains 5 mmol."
  ],
  [
    "The oxide, which cannot act as a reducing agent is",
    [
      "$\\mathrm{CO}_{2}$",
      "$\\mathrm{ClO}_{2}$",
      "$\\mathrm{NO}_{2}$",
      "$\\mathrm{SO}_{2}$"
    ],
    1,
    "AIPMT 1995 · Oxidation And Reduction Reactions",
    "A reducing agent is itself oxidised, so its central atom must be able to rise to a higher oxidation state.\nC in $\\mathrm{CO}_{2}$: +4 (the maximum for carbon); Cl in $\\mathrm{ClO}_{2}$: +4 (can rise to +7); N in $\\mathrm{NO}_{2}$: +4 (can rise to +5); S in $\\mathrm{SO}_{2}$: +4 (can rise to +6).\nCarbon is already in its highest oxidation state, so $\\mathrm{CO}_{2}$ cannot act as a reducing agent."
  ],
  [
    "Which substance is serving as a reducing agent in the following reaction?\n$14\\mathrm{H}^{+}+\\mathrm{Cr}_{2}\\mathrm{O}_{7}^{2-}+3\\mathrm{Ni}\\rightarrow 7\\mathrm{H}_{2}\\mathrm{O}+2\\mathrm{Cr}^{3+}+3\\mathrm{Ni}^{2+}$",
    [
      "$\\mathrm{H}^{+}$",
      "$\\mathrm{Cr}_{2}\\mathrm{O}_{7}^{2-}$",
      "$\\mathrm{H}_{2}\\mathrm{O}$",
      "Ni"
    ],
    4,
    "AIPMT 1994 · Oxidation And Reduction Reactions",
    "A reducing agent loses electrons, i.e. its oxidation number increases.\nNi: $0\\rightarrow +2$ (oxidised); Cr: $+6$ in $\\mathrm{Cr}_{2}\\mathrm{O}_{7}^{2-}$ $\\rightarrow +3$ (reduced); H (+1) and O (−2) do not change.\nNi gives electrons to the dichromate ion, so Ni is the reducing agent and $\\mathrm{Cr}_{2}\\mathrm{O}_{7}^{2-}$ is the oxidising agent."
  ],
  [
    "The oxidation state of I in $\\mathrm{H}_{4}\\mathrm{IO}_{6}^{-}$ is",
    [
      "$+1$",
      "$-1$",
      "$+7$",
      "$+5$"
    ],
    3,
    "AIPMT 1994 · Oxidation Number",
    "Let the oxidation state of I be $x$; H = +1, O = −2 and the ion carries a charge of −1.\n$4(+1)+x+6(-2)=-1$\n$x-8=-1\\Rightarrow x=+7$."
  ],
  [
    "The oxidation state of Cr in $\\mathrm{K}_{2}\\mathrm{Cr}_{2}\\mathrm{O}_{7}$ is",
    [
      "+5",
      "+3",
      "+6",
      "+7"
    ],
    3,
    "AIPMT 1988 · Oxidation Number",
    "Take the oxidation state of Cr as $x$; K is +1 and O is −2, and the oxidation numbers in a neutral compound add up to zero.\n$2(+1)+2x+7(-2)=0$\n$2x=12\\Rightarrow x=+6$"
  ]
];

export const chem08Pyqs: Question[] = buildChapterPyqs('chem-ch8', RAW_PYQS);
