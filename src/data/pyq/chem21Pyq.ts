import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "Given below are two statements :\nStatement-I : Heating NaCl with concentrated $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ and $\\mathrm{MnO}_{2}$ results in oxidation of Mn .\nStatement-II : Heating NaI with concentrated $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ and $\\mathrm{MnO}_{2}$ results in reduction of Mn .\nIn light of the above statements, choose the most appropriate answer from the options given below.",
    [
      "Statement-I is incorrect but Statement-II is correct",
      "Both Statement-I and Statement-II are correct",
      "Both Statement-I and Statement-II are incorrect",
      "Statement-I is correct but Statement-II is incorrect"
    ],
    1,
    "RE-NEET 2026 · Group 17 Elements Halogen Family",
    "Statement-I : (False)\n$2\\mathrm{NaCl}+\\mathrm{MnO}_{2}^{+4}+2\\mathrm{H}_{2}\\mathrm{SO}_{4}\\rightarrow \\mathrm{Na}_{2}\\mathrm{SO}_{4}+\\mathrm{MnSO}_{4}^{+2}+2\\mathrm{H}_{2}\\mathrm{O}+\\mathrm{Cl}_{2}$\nSo, reduction of Mn is taking place.\nStatement-II : (True)\n$2\\mathrm{NaI}+\\mathrm{MnO}_{2}^{+4}+2\\mathrm{H}_{2}\\mathrm{SO}_{4}\\rightarrow \\mathrm{Na}_{2}\\mathrm{SO}_{4}+\\mathrm{MnSO}_{4}^{+2}+\\mathrm{I}_{2}+2\\mathrm{H}_{2}\\mathrm{O}$\nSo, Mn has undergone reduction."
  ],
  [
    "Identify the incorrect statement from the following:",
    [
      "Nitrogen can form $p\\pi -p\\pi$ multiple bonds with itself.",
      "$\\mathrm{P}(\\mathrm{C}_{2}\\mathrm{H}_{5})_{3}$ and $\\mathrm{As}(\\mathrm{C}_{6}\\mathrm{H}_{5})_{3}$ form $\\mathrm{d}\\pi -\\mathrm{d}\\pi$ bond with transition metals.",
      "Phosphorus, arsenic and antimony show catenation property.",
      "Nitrogen can form $d\\pi -p\\pi$ bond with oxygen."
    ],
    4,
    "NEET 2026 · Group 15 Elements Nitrogen Family",
    "• Both nitrogen and oxygen do not contain d-orbitals so it cannot form $\\mathrm{d}\\pi -\\mathrm{p}\\pi$ bond.\n\n• Phosphorus and Arsenic can form $\\mathrm{d}\\pi -\\mathrm{d}\\pi$ bond with transition metals. Since both have vacant d -orbitals by which it can interact with transition metals and can involve in $\\mathrm{d}\\pi -\\mathrm{d}\\pi$ interaction.\n\n• Phosphorous, Arsenic and Antimony show catenation property."
  ],
  [
    "Given below are two statements :\nStatement I: Like nitrogen that can form ammonia, arsenic can form arsine.\nStatement II: Antimony cannot form antimony pentoxide.\nIn the light of the above statements, choose the most appropriate answer from the options given below :",
    [
      "Statement I is correct but Statement II is incorrect",
      "Statement I is incorrect but Statement II is correct",
      "Both Statement I and Statement II are correct",
      "Both Statement I and Statement II are incorrect"
    ],
    1,
    "NEET 2025 · Group 15 Elements Nitrogen Family",
    "The explanation revolves around the properties and chemical behavior of group 15 elements, specifically nitrogen, arsenic, and antimony.\nStatement I: This statement is correct. All elements in group 15, including nitrogen and arsenic, can form hydrides with the formula EH₃. For instance, nitrogen forms ammonia (NH₃), and arsenic forms arsine (AsH₃).\nStatement II: This statement is incorrect. Elements in group 15 are capable of forming two types of oxides: E₂O₃ and E₂O₅. Antimony, being a group 15 element, can indeed form antimony pentoxide (Sb₂O₅).\nTherefore, Statement I is correct, while Statement II is incorrect."
  ],
  [
    "Identify the incorrect statement from the following :",
    [
      "The acidic strength of $\\mathrm{HX}(\\mathrm{X}=\\mathrm{F},\\mathrm{Cl},\\mathrm{Br}$ and $\\mathrm{I})$ follows the order: $\\mathrm{HF}>\\mathrm{HCl}>\\mathrm{HBr}>\\mathrm{HI}$.",
      "Fluorine exhibits $-$1 oxidation state whereas other halogens exhibit $+1,+3,+5$ and $+7$ oxidation states also.",
      "The enthalpy of dissociation of $\\mathrm{F}_{2}$ is smaller than that of $\\mathrm{Cl}_{2}$.",
      "Fluorine is stronger oxidising agent than chlorine."
    ],
    1,
    "NEET 2024 (Re-Examination) · Group 17 Elements Halogen Family",
    "Let's analyze each statement to identify the incorrect one:\nOption A: The acidic strength of $\\mathrm{HX}(\\mathrm{X}=\\mathrm{F},\\mathrm{Cl},\\mathrm{Br}$ and $\\mathrm{I})$ follows the order: $\\mathrm{HF}>\\mathrm{HCl}>\\mathrm{HBr}>\\mathrm{HI}$.\nThis statement is incorrect. The correct order of acidic strength for hydrohalic acids is $\\mathrm{HF}<\\mathrm{HCl}<\\mathrm{HBr}<\\mathrm{HI}$. This is because as we move down the group, the bond strength between hydrogen and the halide decreases, making it easier to ionize in water and making the acid stronger.\nOption B: Fluorine exhibits $-1$ oxidation state whereas other halogens exhibit $+1,+3,+5$ and $+7$ oxidation states also.\nThis statement is correct. Fluorine is the most electronegative element and can only exhibit $-1$ oxidation state. Other halogens can exhibit positive oxidation states due to the availability of d-orbitals.\nOption C: The enthalpy of dissociation of $\\mathrm{F}_{2}$ is smaller than that of $\\mathrm{Cl}_{2}$.\nThis statement is correct. The bond dissociation energy of $\\mathrm{F}_{2}$ is indeed smaller than that of $\\mathrm{Cl}_{2}$ because the F-F bond is weaker due to significant electron-electron repulsion between the non-bonding electrons in the small fluorine molecule.\nOption D: Fluorine is a stronger oxidising agent than chlorine.\nThis statement is correct. Fluorine is the most electronegative element, which makes it the strongest oxidizing agent among the halogens.\nTherefore, the incorrect statement is Option A."
  ],
  [
    "Identify the incorrect statement.",
    [
      "$\\mathrm{PEt}_{3}$ and $\\mathrm{AsPh}_{3}$ as ligands can form $\\mathrm{d}\\pi -\\mathrm{d}\\pi$ bond with transition metals",
      "The $\\mathrm{N}-\\mathrm{N}$ single bond is as strong as the $\\mathrm{P}-\\mathrm{P}$ single bond",
      "Nitrogen has unique ability to form $p\\pi -p\\pi$ multiple bonds with nitrogen, carbon and oxygen",
      "Nitrogen cannot form $\\mathrm{d}\\pi -\\mathrm{p}\\pi$ bond as other heavier elements of its group"
    ],
    2,
    "NEET 2024 (Re-Examination) · Group 15 Elements Nitrogen Family",
    "$\\cdot$ $\\mathrm{PEt}_{3}$ and $\\mathrm{AsPh}_{3}$ as ligands can form $\\mathrm{d}\\pi -\\mathrm{d}\\pi$ bond with transition metals.\n$\\cdot$ The N – N single bond is weaker than the single P – P bond because of high inter-electronic\nrepulsion of the non-bonding electrons.\n$\\cdot$ Nitrogen has unique ability to form p$\\pi$-p$\\pi$ multiple bonds with itself, carbon and oxygen.\n$\\cdot$ Nitrogen cannot form d$\\pi$-p$\\pi$ bond as other heavier elements of its group."
  ],
  [
    "Match List I with List II:\n\n[[TABLE]]\n[[TH]] || List - I Solid salt treated with dil. H${}_{2}$SO${}_{4}$ || || List - II Anion detected\n(A) || effervescence of colourless gas || (I) || NO${}_{2}^{-}$\n(B) || gas with smell of rotten egg || (II) || CO${}_{3}^{2-}$\n(C) || gas with pungent smell || (III) || S${}^{2-}$\n(D) || brown fumes || (IV) || SO${}_{3}^{2-}$\n[[/TABLE]]\n\nChoose the correct answer from the options given below:",
    [
      "A-II, B-III, C-IV, D-I",
      "A-IV, B-III, C-II, D-I",
      "A-I, B-II, C-III, D-IV",
      "A-II, B-III, C-I, D-IV"
    ],
    1,
    "NEET 2024 (Re-Examination) · Group 16 Elements Oxygen Family",
    "Anion $-$ Observation on treatment with dil. $\\mathrm{H}_{2}\\mathrm{SO}_{4}$\n(A) Carbonate $(\\mathrm{CO}_{3}^{2-})$\nBrisk effervescence of colourless and odourless gas $(\\mathrm{CO}_{2})$\n(B) Sulphide $(\\mathrm{S}^{2-})$\nEvolution of colourless gas with rotten egg like smell $(\\mathrm{H}_{2}\\ \\mathrm{S})$\n(C) Sulphite $(\\mathrm{SO}_{3}^{2-})$\nGas with pungent smell $(\\mathrm{SO}_{2})$\n(D) Nitrite $(\\mathrm{NO}_{2}^{-})$\nBrown fumes $(\\mathrm{NO}_{2})$\nCorrect Match : A – II, B-III, C-IV, D-I"
  ],
  [
    "Among Group 16 elements, which one does NOT show -2 oxidation state?",
    [
      "O",
      "$\\mathrm{Se}$",
      "$\\mathrm{Te}$",
      "Po"
    ],
    4,
    "NEET 2024 · Group 16 Elements Oxygen Family",
    "The elements in Group 16 of the periodic table, also known as the chalcogens, include oxygen (O), sulfur (S), selenium (Se), tellurium (Te), and polonium (Po). Generally, these elements are known to commonly exhibit a -2 oxidation state because they have six electrons in their outermost shell and can gain two electrons to complete their octet, thereby achieving a stable electronic configuration similar to the nearest noble gas.\nOxygen, being the most electronegative element in this group, predominantly shows a -2 oxidation state in most of its compounds, such as water ($\\mathrm{H}_{2}\\mathrm{O}$) and oxides like $\\mathrm{SO}_{2}$.\nSelenium and Tellurium also typically exhibit the -2 oxidation state. For instance, in compounds like $\\mathrm{H}_{2}\\mathrm{Se}$ (hydrogen selenide) and $\\mathrm{H}_{2}\\mathrm{Te}$ (hydrogen telluride), these elements are in the -2 state.\nPolonium (Po), on the other hand, is different from the lighter chalcogens. Being a metalloid with more metallic character, it does not favor the -2 oxidation state nearly as strongly as the other elements in its group. Polonium most commonly exhibits +2 and +4 oxidation states in its compounds, like $\\mathrm{PoO}_{2}$ and $\\mathrm{PoCl}_{2}$. Due to the relativistic effects and its position in the periodic table, the -2 oxidation state is unstable and rare in polonium compounds.\nGiven this, the correct answer is Option D: Po. Polonium does not commonly exhibit the -2 oxidation state like the other Group 16 elements."
  ],
  [
    "Match the List - I with List - II\n\n[[TABLE]]\n[[TH]] || List - I (Hydride) || || List - II (Type of Hydride)\n(A) || $\\mathrm{NaH}$ || (I) || Electron precise\n(B) || $\\mathrm{PH}_{3}$ || (II) || Saline\n(C) || $\\mathrm{GeH}_{4}$ || (III) || Metallic\n(D) || $\\mathrm{LaH}_{2.87}$ || (IV) || Electron rich\n[[/TABLE]]\n\nChoose the correct answer from the options given below :",
    [
      "(A)-(III), (B)-(IV), (C)-(II), (D)-(I)",
      "(A)-(II), (B)-(III), (C)-(IV), (D)-(I)",
      "(A)-(I), (B)-(III), (C)-(II), (D)-(IV)",
      "(A)-(II), (B)-(IV), (C)-(I), (D)-(III)"
    ],
    4,
    "NEET 2023 Manipur · Group 15 Elements Nitrogen Family",
    "$\\mathrm{LaH}_{2.87}$ $\\rightarrow$ non-stoichiometric\n$\\rightarrow$ Metallic/Interstitial hydride."
  ],
  [
    "Given below are two statements : one is labelled as Assertion A and the other is labelled as Reason R.\nAssertion A : Helium is used to dilute oxygen in diving apparatus.\nReason R : Helium has high solubility in O${}_{2}$.\nIn the light of the above statements, choose the correct answer from the options given below:",
    [
      "Both A and R are true but R is NOT the correct explanation of A.",
      "A is true but R is false.",
      "A is false but R is true.",
      "Both A and R are true and R is the correct explanation of A."
    ],
    2,
    "NEET 2023 · Group 18 Elements Inert Or Noble Gases",
    "Assertion is true because He has low solubility in blood. (NCERT)"
  ],
  [
    "The element expected to form largest ion to achieve the nearest noble gas configuration is",
    [
      "$\\mathrm{F}$",
      "$\\mathrm{N}$",
      "$\\mathrm{Na}$",
      "$\\mathrm{O}$"
    ],
    2,
    "NEET 2023 · Group 18 Elements Inert Or Noble Gases",
    "$\\mathrm{F}^{-1},\\ \\mathrm{N}^{-3},\\mathrm{Na}^{+}\\ \\&\\ \\mathrm{O}^{-2}$\nall ions are isoelectronic containing $10e^{-}$\n$\\mathrm{Z}_{\\text{eff }}\\rightarrow \\mathrm{Na}^{+}>\\mathrm{F}^{-}>\\mathrm{O}^{-2}>\\mathrm{N}^{-3}$\norder of radius $\\rightarrow \\mathrm{N}^{-3}>\\mathrm{O}^{-2}>\\mathrm{F}^{-}>\\mathrm{Na}^{+}$\n$\\rightarrow$ Nitrogen to achieve Noble gas configuration it gain $3e^{-}$, & form $\\mathrm{N}^{-3}$"
  ],
  [
    "Match List I with List II:\n\n[[TABLE]]\n[[TH]] || List I (Oxoacids of Sulphur) || || List II (Bonds)\n(A) || Peroxodisulphuric acid || (I) || Two S-OH, Four S=O, One S-O-S\n(B) || Sulphuric acid || (II) || Two S-OH, One S=O\n(C) || Pyrosulphuric acid || (III) || Two S-OH, Four S=O, One S-O-O-S\n(D) || Sulphurous acid || (IV) || Two S-OH, Two S=O\n[[/TABLE]]\n\nChoose the correct answer from the options given below:",
    [
      "A-III, B-IV, C-I, D-II",
      "A-I, B-III, C-IV, D-II",
      "A-III, B-IV, C-II, D-I",
      "A-I, B-III, C-II, D-IV"
    ],
    1,
    "NEET 2023 · Group 16 Elements Oxygen Family",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu66d81/f5dd81d9-e667-4e36-9cb0-392eb55dfaf9/f6ba0520-f60c-11ed-9fa4-ad2c1361782f/file-1lhu66d82.png]]"
  ],
  [
    "Which of the following reactions is a part of the large scale industrial preparation of nitric acid?",
    [
      "Cu(NO[[SUB:3]])[[SUB:2]] + 2NO[[SUB:2]] + 2H[[SUB:2]]O $\\longrightarrow _{500\\mathrm{K},9\\mathrm{bar}}^{\\mathrm{Pt}}$ 4HNO[[SUB:3]] + Cu",
      "NaNO[[SUB:3]] + H[[SUB:2]]SO[[SUB:4]] $\\longrightarrow _{500\\mathrm{K},9\\mathrm{bar}}^{\\mathrm{Pt}}$ NaHSO[[SUB:4]] + HNO[[SUB:3]]",
      "4NH[[SUB:3]] + 5O[[SUB:2]] (from air) $\\longrightarrow _{500\\mathrm{K},9\\mathrm{bar}}^{\\mathrm{Pt}}$ 4NO + 6H[[SUB:2]]O",
      "4HPO[[SUB:3]] + 2N[[SUB:2]]O[[SUB:5]] $\\longrightarrow _{500\\mathrm{K},9\\mathrm{bar}}^{\\mathrm{Pt}}$ 4HNO[[SUB:3]] + P[[SUB:4]]O[[SUB:10]]"
    ],
    3,
    "NEET 2022 Phase 2 · Group 15 Elements Nitrogen Family",
    "4NH[[SUB:3]] + 5O[[SUB:2]] (from air) $\\longrightarrow _{500\\mathrm{K},9\\mathrm{bar}}^{\\mathrm{Pt}}$ 4NO + 6H[[SUB:2]]O\n2NO(g) + O[[SUB:2]](g) $\\rightleftharpoons$ 2NO[[SUB:2]](g)\n3NO[[SUB:2]](g) + H[[SUB:2]]O(l) $\\rightarrow$ 2HNO[[SUB:3]](aq) + NO(g)\nThis is industrial method of preparation of nitric acid."
  ],
  [
    "Fluorine is a stronger oxidising agent than chlorine because :\n(a) F-F bond has a low enthalpy of dissociation.\n(b) Fluoride ion (F[[SUP:$-$]]) has high hydration enthalpy.\n(c) Electron gain enthalpy of fluorine is less negative than chlorine.\n(d) Fluorine has a very small size.\nChoose the most appropriate answer from the options given :",
    [
      "(b) and (c) only",
      "(a) and (b) only",
      "(a) and (c) only",
      "(a) and (d) only"
    ],
    2,
    "NEET 2022 Phase 2 · Group 17 Elements Halogen Family",
    "Fluorine is a stronger oxidising agent than chlorine due to\n(i) Low dissociation enthalpy of F-F bond\n(ii) High hydration enthalpy of F[[SUP:$-$]] ion"
  ],
  [
    "Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R)\nAssertion (A) : ICl is more reactive than I[[SUB:2]]\nReason (R) : I-Cl bond is weaker than I-I bond.\nIn the light of the above statements, choose the most appropriate answer from the options given below:",
    [
      "Both (A) and (R) are correct and (R) is the correct explanation of (A).",
      "Both (A) and (R) are correct but (R) is not the correct explanation of (A).",
      "(A) is correct but (R) is not correct.",
      "(A) is not correct but (R) is correct."
    ],
    1,
    "NEET 2022 Phase 1 · Group 17 Elements Halogen Family",
    "In general, interhalogen compounds are more reactive than halogens (except fluorine). This is because X - X' bond in interhalogens is weaker than X - X bond in halogens except F - F bond. Therefore I-Cl is more reactive than I[[SUB:2]] because of weaker I - Cl bond than I - I bond."
  ],
  [
    "Given below are two statements\nStatement I : The boiling points of the following hydrides of group 16 elements increases in the order -\nH[[SUB:2]]O",
    [
      "Both Statement I and Statement II are correct",
      "Both Statement I and Statement II are incorrect",
      "Statement I is correct but Statement II is incorrect",
      "Statement I is incorrect but Statement II is correct"
    ],
    2,
    "NEET 2022 Phase 1 · Group 16 Elements Oxygen Family",
    "[[TABLE]]\n[[TH]]Compound || Boiling point (K)\nH${}_{2}$O || 373\nH${}_{2}$S || 213\nH${}_{2}$Se || 232\nH${}_{2}$Te || 269\n[[/TABLE]]\n\n$\\cdot$ The boiling points of these hybrids not exactly increases with increase in molar mass.\n$\\cdot$ H[[SUB:2]]O has maximum boiling point due to intermolecular hydrogen bonding."
  ],
  [
    "Statement I : Acid strength increases in the order given as HF << HCl << HBr << HI.\n\nStatement II : As the size of the elements, F, Cl, Br, I increases down the group, the bond strength of HF, HCl, HBr and HI decreases and so the acid strength increases.\n\nIn the light of the above statements, choose the correct answer from the options given below.",
    [
      "Statement I is incorrect but Statement II is true.",
      "Both Statement I and Statement II are true.",
      "Both Statement I and Statement II are false.",
      "Statement I is correct but Statement II is false."
    ],
    2,
    "NEET 2021 · Group 17 Elements Halogen Family",
    "In the modern periodic table, moving down the group as the size of halogen atom increases, the H - X bond length also increases as a result the bond enthalpy decreases. Hence, the acidic strength also increases.\n\nSo, the correct order of acidic strength is\n\nHI > HBr > HCl > HF"
  ],
  [
    "Noble gases are named because of their inertness towards reactivity. Identify an incorrect statement about them.",
    [
      "Noble gases have large positive values of electron gain enthalpy",
      "Noble gases are sparingly soluble in water",
      "Noble gases have very high melting and boiling points",
      "Noble gases have weak dispersion forces"
    ],
    3,
    "NEET 2021 · Group 18 Elements Inert Or Noble Gases",
    "Nobles gases have weak interatomic\nforces (van der Waals' forces). So,\nthey have low melting and boiling\npoints."
  ],
  [
    "In which one of the following arrangements the given sequence is not strictly according to the properties indicated against it?",
    [
      "CO[[SUB:2]] < SiO[[SUB:2]] < SnO[[SUB:2]] < PbO[[SUB:2]] : Increasing oxidizing order",
      "HF < HCl < HBr < HI : Increasing acidic strength",
      "H[[SUB:2]]O < H[[SUB:2]]S < H[[SUB:2]]Se < H[[SUB:2]]Te : Increasing pK[[SUB:a]] values",
      "NH[[SUB:3]] < PH[[SUB:3]] < AsH[[SUB:3]] < SbH[[SUB:3]] : Increasing acidic character"
    ],
    3,
    "NEET 2021 · Group 15 Elements Nitrogen Family",
    "Stronger is the acid, lower is the value of pK[[SUB:a]]. On moving down the group, bond dissociation enthalpy of hydrides of group 16 elements decreases hence acidity increases and pK[[SUB:a]] value decreases. Correct order of pK[[SUB:a]] value will be\n\nH[[SUB:2]]O > H[[SUB:2]]S > H[[SUB:2]]Se > H[[SUB:2]]Te"
  ],
  [
    "The reaction of concentrated sulphuric acid with carbohydrates ($\\mathrm{C}_{12}\\mathrm{H}_{22}\\mathrm{O}_{11}$) is an example of",
    [
      "Sulphonation",
      "Dehydration",
      "Oxidation",
      "Reduction"
    ],
    2,
    "NEET 2020 Phase 2 · Group 16 Elements Oxygen Family",
    "Concentrated $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ has a very strong affinity for water.\nIt removes hydrogen and oxygen from the sugar in the ratio of water, leaving a black mass of carbon (charring):\n$\\longrightarrow$\nThis is dehydration."
  ],
  [
    "Match the compounds of Xe in column I with the molecular structure in column II.\n\n[[TABLE]]\nColumn I || Column II\n(a) $\\mathrm{XeF}_{2}$ || (i) Square planar\n(b) $\\mathrm{XeF}_{4}$ || (ii) Linear\n(c) $\\mathrm{XeO}_{3}$ || (iii) Square pyramidal\n(d) $\\mathrm{XeOF}_{4}$ || (iv) Pyramidal\n[[/TABLE]]",
    [
      "(a)-(ii) (b)-(i) (c)-(iv) (d)-(iii)",
      "(a)-(ii) (b)-(i) (c)-(iii) (d)-(iv)",
      "(a)-(ii) (b)-(iv) (c)-(iii) (d)-(i)",
      "(a)-(ii) (b)-(iii) (c)-(i) (d)-(iv)"
    ],
    1,
    "NEET 2020 Phase 2 · Group 18 Elements Inert Or Noble Gases",
    "$\\mathrm{XeF}_{2}$: 2 bond pairs + 3 lone pairs (sp³d) – linear: (a)-(ii).\n$\\mathrm{XeF}_{4}$: 4 bond pairs + 2 lone pairs (sp³d²) – square planar: (b)-(i).\n$\\mathrm{XeO}_{3}$: 3 σ bond pairs + 1 lone pair (sp³) – pyramidal: (c)-(iv).\n$\\mathrm{XeOF}_{4}$: 5 σ bond pairs + 1 lone pair (sp³d²) – square pyramidal: (d)-(iii)."
  ],
  [
    "Which of the following oxoacid of sulphur has $-$\nO$-$\nO$-$\nlinkage?",
    [
      "H[[SUB:2]]SO[[SUB:4]], sulphuric acid",
      "H[[SUB:2]]S[[SUB:2]]O[[SUB:8]], peroxodisulphuric acid",
      "H[[SUB:2]]S[[SUB:2]]O[[SUB:7]], pyrosulphuric acid",
      "H[[SUB:2]]SO[[SUB:3]], sulphurous acid"
    ],
    2,
    "NEET 2020 Phase 1 · Group 16 Elements Oxygen Family",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixbrbdu/c94bcd1d-0c8d-4db3-b5f2-e9d5a9fffca1/92a14420-42dd-11eb-a18d-7b008893a728/file-1kixbrbdv-320w.jpeg]]"
  ],
  [
    "A compound ‘X’ upon reaction with $\\mathrm{H}_{2}\\mathrm{O}$ produces a colorless gas ‘Y’ with rotten fish smell. Gas ‘Y’ is absorbed in a solution of $\\mathrm{CuSO}_{4}$ to give $\\mathrm{Cu}_{3}\\mathrm{P}_{2}$ as one of the products. Predict the compound ‘X’.",
    [
      "$\\mathrm{Ca}_{3}(\\mathrm{PO}_{4})_{2}$",
      "$\\mathrm{Ca}_{3}\\mathrm{P}_{2}$",
      "$\\mathrm{NH}_{4}\\mathrm{Cl}$",
      "$\\mathrm{As}_{2}\\mathrm{O}_{3}$"
    ],
    2,
    "NEET 2019 (Odisha) · Group 15 Elements Nitrogen Family",
    "A colourless gas with rotten fish smell that gives $\\mathrm{Cu}_{3}\\mathrm{P}_{2}$ with $\\mathrm{CuSO}_{4}$ is phosphine, $\\mathrm{PH}_{3}$ (Y).\nPhosphine is formed by hydrolysis of calcium phosphide: $\\mathrm{Ca}_{3}\\mathrm{P}_{2}+6\\mathrm{H}_{2}\\mathrm{O}\\rightarrow 3\\mathrm{Ca}(\\mathrm{OH})_{2}+2\\mathrm{PH}_{3}$.\nAbsorption in copper sulphate solution: $3\\mathrm{CuSO}_{4}+2\\mathrm{PH}_{3}\\rightarrow \\mathrm{Cu}_{3}\\mathrm{P}_{2}+3\\mathrm{H}_{2}\\mathrm{SO}_{4}$.\nSo X is $\\mathrm{Ca}_{3}\\mathrm{P}_{2}$; $\\mathrm{Ca}_{3}(\\mathrm{PO}_{4})_{2}$, $\\mathrm{NH}_{4}\\mathrm{Cl}$ and $\\mathrm{As}_{2}\\mathrm{O}_{3}$ do not give $\\mathrm{PH}_{3}$ with water."
  ],
  [
    "Which of the following oxoacids of phosphorus has strongest reducing property?",
    [
      "$\\mathrm{H}_{3}\\mathrm{PO}_{4}$",
      "$\\mathrm{H}_{4}\\mathrm{P}_{2}\\mathrm{O}_{7}$",
      "$\\mathrm{H}_{3}\\mathrm{PO}_{3}$",
      "$\\mathrm{H}_{3}\\mathrm{PO}_{2}$"
    ],
    4,
    "NEET 2019 (Odisha) · Group 15 Elements Nitrogen Family",
    "Oxoacids of phosphorus that contain P–H bonds are reducing agents; the more P–H bonds, the stronger the reducing property.\n$\\mathrm{H}_{3}\\mathrm{PO}_{4}$ and $\\mathrm{H}_{4}\\mathrm{P}_{2}\\mathrm{O}_{7}$ have no P–H bond (P is +5, not reducing).\n$\\mathrm{H}_{3}\\mathrm{PO}_{3}$ has one P–H bond, $\\mathrm{H}_{3}\\mathrm{PO}_{2}$ has two P–H bonds.\nSo $\\mathrm{H}_{3}\\mathrm{PO}_{2}$ is the strongest reducing agent, e.g. $4\\mathrm{AgNO}_{3}+2\\mathrm{H}_{2}\\mathrm{O}+\\mathrm{H}_{3}\\mathrm{PO}_{2}\\rightarrow 4\\mathrm{Ag}+4\\mathrm{HNO}_{3}+\\mathrm{H}_{3}\\mathrm{PO}_{4}$."
  ],
  [
    "Identify the correct formula of ‘oleum’ from the following.",
    [
      "$\\mathrm{H}_{2}\\mathrm{S}_{2}\\mathrm{O}_{8}$",
      "$\\mathrm{H}_{2}\\mathrm{S}_{2}\\mathrm{O}_{7}$",
      "$\\mathrm{H}_{2}\\mathrm{SO}_{3}$",
      "$\\mathrm{H}_{2}\\mathrm{SO}_{4}$"
    ],
    2,
    "NEET 2019 (Odisha) · Group 16 Elements Oxygen Family",
    "In the Contact process $\\mathrm{SO}_{3}$ is absorbed in concentrated $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ to give oleum (fuming sulphuric acid): $\\mathrm{SO}_{3}+\\mathrm{H}_{2}\\mathrm{SO}_{4}\\rightarrow \\mathrm{H}_{2}\\mathrm{S}_{2}\\mathrm{O}_{7}$.\nSo oleum is $\\mathrm{H}_{2}\\mathrm{S}_{2}\\mathrm{O}_{7}$ (pyrosulphuric acid).\n$\\mathrm{H}_{2}\\mathrm{S}_{2}\\mathrm{O}_{8}$ is peroxodisulphuric acid, $\\mathrm{H}_{2}\\mathrm{SO}_{3}$ is sulphurous acid and $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ is sulphuric acid."
  ],
  [
    "Which is the correct thermal stability order for H[[SUB:2]]E (E = O, S, Se, Te and Po)?",
    [
      "H[[SUB:2]]Po < H[[SUB:2]]Te < H[[SUB:2]]Se < H[[SUB:2]]S < H[[SUB:2]]O",
      "H[[SUB:2]]Se < H[[SUB:2]]Te < H[[SUB:2]]Po < H[[SUB:2]]O < H[[SUB:2]]S",
      "H[[SUB:2]]S < H[[SUB:2]]O < H[[SUB:2]]Se < H[[SUB:2]]Te < H[[SUB:2]]Po",
      "H[[SUB:2]]O < H[[SUB:2]]S < H[[SUB:2]]Se < H[[SUB:2]]Te < H[[SUB:2]]Po"
    ],
    1,
    "NEET 2019 · Group 16 Elements Oxygen Family",
    "The thermal stability of hydrides decreases\ndown the group due to decrease in bond\ndissociation energy down the group.\n\nTherefore,\nthermal stability order will be :\n\nH[[SUB:2]]Po < H[[SUB:2]]Te < H[[SUB:2]]Se < H[[SUB:2]]S < H[[SUB:2]]O"
  ],
  [
    "Match the following :\n\n[[TABLE]]\n[[TH]](a) Pure nitrogen || (i) Chlorine\n(b) Haber process || (ii) Sulphuric acid\n(c) Contact process || (iii) Ammonia\n(d) Deacon’s process || (iv) Sodium azide or Barium azide\n[[/TABLE]]\n\nWhich of the following is the correct option?",
    [
      "[[TABLE]]\n[[TH]](a) || (b) || (c) || (d)\n(iii) || (iv) || (ii) || (i)\n[[/TABLE]]",
      "[[TABLE]]\n[[TH]](a) || (b) || (c) || (d)\n(iv) || (iii) || (ii) || (i)\n[[/TABLE]]",
      "[[TABLE]]\n[[TH]](a) || (b) || (c) || (d)\n(i) || (ii) || (iii) || (iv)\n[[/TABLE]]",
      "[[TABLE]]\n[[TH]](a) || (b) || (c) || (d)\n(ii) || (iv) || (i) || (iii)\n[[/TABLE]]"
    ],
    2,
    "NEET 2019 · Group 15 Elements Nitrogen Family",
    "Pure N[[SUB:2]] : Ba(N[[SUB:3]])[[SUB:2]] $\\rightarrow$ Ba + 3N[[SUB:2]]\n\nHaber process : N[[SUB:2]] + 3H[[SUB:2]] $\\rightarrow$ 2NH[[SUB:3]]\n\nContact process : 2SO[[SUB:2]] + O[[SUB:2]] $\\rightarrow$ 2SO[[SUB:3]]\n\nDeacon’s process : 4HCl + O[[SUB:2]] $\\longrightarrow ^{CuCl_{2}}$ 2H[[SUB:2]]O + 2Cl[[SUB:2]]"
  ],
  [
    "Identify the incorrect statement related to PCl[[SUB:5]] from the following :",
    [
      "Axial P–Cl bonds are longer than equatorial P–Cl bonds",
      "PCl[[SUB:5]] molecule is non-reactive",
      "Three equatorial P–Cl bonds make an angle of 120º with each other",
      "Two axial P–Cl bonds make an angle of 180º with each other"
    ],
    2,
    "NEET 2019 · Group 15 Elements Nitrogen Family",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9ov1wgt/bb853147-2693-4e9c-a86d-3c1822e3076a/0634c4d0-8c08-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9ov1wgu-249w.jpg]]\n\nThree equatorial bonds and two axial bonds.\n\nDue to unsymmetry PCl[[SUB:5]] is reactive."
  ],
  [
    "Match the Xenon compounds in Column-I with its structure in Column-II and assign the correct code :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9ow65uz/da5a1a72-dc2e-44a6-a470-22fc78134ed1/65d426c0-8c0c-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9ow65v0-500w.jpg]]",
    [
      "[[TABLE]]\n[[TH]](a) || (b) || (c) || (d)\n(ii) || (iii) || (i) || (iv)\n[[/TABLE]]",
      "[[TABLE]]\n[[TH]](a) || (b) || (c) || (d)\n(iii) || (iv) || (i) || (ii)\n[[/TABLE]]",
      "[[TABLE]]\n[[TH]](a) || (b) || (c) || (d)\n(i) || (ii) || (iii) || (iv)\n[[/TABLE]]",
      "[[TABLE]]\n[[TH]](a) || (b) || (c) || (d)\n(ii) || (iii) || (iv) || (i)\n[[/TABLE]]"
    ],
    4,
    "NEET 2019 · Group 18 Elements Inert Or Noble Gases",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9ownk4e/c7af2eb9-e27c-4124-a4b4-9b8e003fc432/4999abe0-8c0e-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9ownk4f-456w.jpg]]"
  ],
  [
    "Which of the following statements is not true\nfor halogens?",
    [
      "All are oxidizing agents.",
      "All form monobasic oxyacids.",
      "All but fluorine show positive oxidation\nstates.",
      "Chlorine has the highest electron-gain\nenthalpy."
    ],
    3,
    "NEET 2018 · Group 17 Elements Halogen Family",
    "All four halogens are oxidising agents, since each readily gains an electron, so (A) is true. Each forms a hypohalous acid, $\\mathrm{HOX}$, with one replaceable hydrogen, so (B) is true. Chlorine has the most negative electron-gain enthalpy in the group, because the small size of fluorine causes strong electron–electron repulsion in its compact 2p subshell, so (D) is true.\nBeing the most electronegative element, fluorine shows only the $-1$ state in its compounds. However, NCERT lists $\\mathrm{HOF}$ as fluoric(I) acid, which assigns fluorine an oxidation state of $+1$ in $\\mathrm{HOF}$. On this basis fluorine also shows a positive oxidation state, so the statement that all halogens except fluorine show positive oxidation states is the one taken as not true.\nHence, the correct option is (C)."
  ],
  [
    "Match the interhalogen compounds of column-I with the geometry in column-II and assign the correct code.\n\n[[TABLE]]\n[[TH]]Column $\\mathrm{I}$ || || Column $\\mathrm{I}$$\\mathrm{I}$\n(A) || XX' || || (i) || T-shape\n(B) || XX'[[SUB:3]] || || (ii) || Pentagonal bipyramidal\n(C) || XX'[[SUB:5]] || || (iii) || Linear\n(D) || XX'[[SUB:7]] || || (iv) || Square pyramidal\n|| || || (v) || Tetrahedral\n[[/TABLE]]",
    [
      "(A) $\\rightarrow$ (iii);  (B) $\\rightarrow$ (i);  (C) $\\rightarrow$ (iv);  (D) $\\rightarrow$ (ii)",
      "(A) $\\rightarrow$ (v);  (B) $\\rightarrow$ (iv);  (C) $\\rightarrow$ (iii);  (D) $\\rightarrow$ (ii)",
      "(A) $\\rightarrow$ (iv);  (B) $\\rightarrow$ (iii);  (C) $\\rightarrow$ (ii);  (D) $\\rightarrow$ (i)",
      "(A) $\\rightarrow$ (iii);  (B) $\\rightarrow$ (iv);  (C) $\\rightarrow$ (i);  (D) $\\rightarrow$ (ii)"
    ],
    1,
    "NEET 2017 · Group 17 Elements Halogen Family",
    "XX' $\\rightarrow$ Linear (e.g. ClF, BrF)\n\nXX[[SUB:3]]' $\\rightarrow$ T-Shape (e.g. ClF[[SUB:3]], BrF[[SUB:3]])\n\nXX[[SUB:5]]' $\\rightarrow$ Square pyramidal (e.g. BrF[[SUB:5]], IF[[SUB:5]])\n\nXX[[SUB:7]]' $\\rightarrow$ Pentagonal bipyramidal (e.g. IF[[SUB:7]])"
  ],
  [
    "In which pair of ions both the species contain S $-$ S bond?",
    [
      "S[[SUB:4]]O[[SUB:6]][[SUP:2$-$]], S[[SUB:2]]O[[SUB:3]][[SUP:2$-$]]",
      "S[[SUB:2]]O[[SUB:7]][[SUP:2$-$]], S[[SUB:2]]O[[SUB:8]][[SUP:2$-$]]",
      "S[[SUB:4]]O[[SUB:6]][[SUP:2$-$]], S[[SUB:2]]O[[SUB:7]][[SUP:2$-$]]",
      "S[[SUB:2]]O[[SUB:7]][[SUP:2$-$]], S[[SUB:2]]O[[SUB:3]][[SUP:2$-$]]"
    ],
    1,
    "NEET 2017 · Group 16 Elements Oxygen Family",
    "S[[SUB:4]]O[[SUB:6]][[SUP:2–]] and S[[SUB:2]]O[[SUB:3]][[SUP:2–]] have S—S bond.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9176qyl/ff019ef0-a3f2-4df1-9f76-a0de12d24148/aaf65ad0-7f04-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9176qym-320w.png]]"
  ],
  [
    "Match the compounds given in column I with the hybridisation and shape given in column II and mark the correct option\n\n[[TABLE]]\n[[TH]]Column $\\mathrm{I}$ || || Column $\\mathrm{I}$$\\mathrm{I}$\n(A) || XeF[[SUB:6]] || || (i) || distorted octahedral\n(B) || XeO[[SUB:3]] || || (ii) || square planar\n(C) || XeOF[[SUB:4]] || || (iii) || pyramidal\n(D) || XeF[[SUB:4]] || || (iv) || square pyramidal\n[[/TABLE]]",
    [
      "(A) $\\rightarrow$ (iv);  (B) $\\rightarrow$ (iii);  (C) $\\rightarrow$ (i);  (D) $\\rightarrow$ (ii)",
      "(A) $\\rightarrow$ (iv);  (B) $\\rightarrow$ (i);  (C) $\\rightarrow$ (ii);  (D) $\\rightarrow$ (iii)",
      "(A) $\\rightarrow$ (i);  (B) $\\rightarrow$ (iii);  (C) $\\rightarrow$ (iv);  (D) $\\rightarrow$ (ii)",
      "(A) $\\rightarrow$ (i);  (B) $\\rightarrow$ (ii);  (C) $\\rightarrow$ (iv);  (D) $\\rightarrow$ (iii)"
    ],
    3,
    "NEET 2016 Phase 1 · Group 18 Elements Inert Or Noble Gases",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk917mast/f6e51d21-f91e-42c3-b513-567b07fe0b39/5b6ccdd0-7f06-11ea-aedc-f1c8d8e0194b/file-1qpqahkk917masu-320w.png]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk917ms1f/51ce077c-a87f-43b0-a240-c55dd5babdfa/68bdec30-7f06-11ea-aedc-f1c8d8e0194b/file-1qpqahkk917ms1g-320w.png]]"
  ],
  [
    "Which is the correct statement for the given acids?",
    [
      "Phosphinic acid is a monoprotic acid while phosphonic acid is a diprotic acid.",
      "Phosphinic acid is a diprotic acid while phosphonic acid is a monoprotic acid.",
      "Both are diprotic acids.",
      "Both are triprotic acids."
    ],
    1,
    "NEET 2016 Phase 1 · Group 15 Elements Nitrogen Family",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk917s561/ab2d993c-7642-4c84-b028-bf324fadcfce/fdedc190-7f06-11ea-aedc-f1c8d8e0194b/file-1qpqahkk917s562-500w.png]]"
  ],
  [
    "Which one of the following orders is correct for the bond dissociation enthalpy of halogen molecules?",
    [
      "Br[[SUB:2]] > I[[SUB:2]] > F[[SUB:2]] > Cl[[SUB:2]]",
      "F[[SUB:2]] > Cl[[SUB:2]] > Br[[SUB:2]] > I[[SUB:2]]",
      "I[[SUB:2]] > Br[[SUB:2]] > Cl[[SUB:2]] > F[[SUB:2]]",
      "Cl[[SUB:2]] > Br[[SUB:2]] > F[[SUB:2]] > I[[SUB:2]]"
    ],
    4,
    "NEET 2016 Phase 1 · Group 17 Elements Halogen Family",
    "Bond dissociation enthalpy decreases as the bond distance increases from F2 to I2. This is due to increase in the size of the atom, on moving from F to I.\n\nF – F bond dissociation enthalpy is smaller then Cl – Cl and even smaller than Br – Br. This is because F atom is very small and hence the three lone pairs of electrons on each F atom repel the bond pair holding the F-atoms in F[[SUB:2]] molecules.\n\nThe order of bond dissociation enthalpy is :\n\nCl[[SUB:2]] > Br[[SUB:2]] > F[[SUB:2]] > I[[SUB:2]]"
  ],
  [
    "When copper is heated with conc. HNO[[SUB:3]] it produces",
    [
      "Cu(NO[[SUB:3]])[[SUB:2]], NO and NO[[SUB:2]]",
      "Cu(NO[[SUB:3]])[[SUB:2]] and N[[SUB:2]]O",
      "Cu(NO[[SUB:3]])[[SUB:2]] and NO[[SUB:2]]",
      "Cu(NO[[SUB:3]])[[SUB:2]] and NO"
    ],
    3,
    "NEET 2016 Phase 1 · Group 15 Elements Nitrogen Family",
    "Cu +4HNO[[SUB:3]] (conc.) $\\rightarrow$ Cu(NO[[SUB:3]])[[SUB:2]] + 2NO[[SUB:2]] + 2H[[SUB:2]]O"
  ],
  [
    "Among the following the correct order of acidity is",
    [
      "HClO[[SUB:2]] < HClO < HClO[[SUB:3]] < HClO[[SUB:4]]",
      "HClO[[SUB:4]] < HClO[[SUB:2]] < HClO < HClO[[SUB:3]]",
      "HClO[[SUB:3]] < HClO[[SUB:4]] < HClO[[SUB:2]] < HClO",
      "HClO < HClO[[SUB:2]] < HClO[[SUB:3]] < HClO[[SUB:4]]"
    ],
    4,
    "NEET 2016 Phase 1 · Group 17 Elements Halogen Family",
    "The acidic character of the oxoacids increases with increase in oxidation number of the halogen atom i.e.,\n\nHClO < HClO[[SUB:2]] < HClO[[SUB:3]] < HClO[[SUB:4]]\n\nSince the stability of the anion decreases in the order.\n\nClO[[SUB:4]][[SUP:-]] > ClO[[SUB:3]][[SUP:-]] > ClO[[SUB:2]][[SUP:-]] > ClO[[SUP:–]]\n\nAcid strength also decreases in the same order."
  ],
  [
    "Strong reducing behavior of H[[SUB:3]]PO[[SUB:2]] is due to",
    [
      "high electron gain enthalpy of phosphorus",
      "high oxidation state of phosphorus",
      "presence of two $-$OH groups and one P$-$H bond",
      "presence of one $-$OH group and two P$-$H bonds."
    ],
    4,
    "AIPMT 2015 · Group 15 Elements Nitrogen Family",
    "All oxyacids of phosphorus which have P—H bonds act as strong reducing agents. H[[SUB:3]]PO[[SUB:2]] has two P—H bonds hence, it acts as a strong reducing agent.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk91ijf78/a190723d-57d8-4cb8-b731-b2e6290fe7c8/0fd14740-7f31-11ea-aedc-f1c8d8e0194b/file-1qpqahkk91ijf79-235w.png]]"
  ],
  [
    "The variation of the boiling points of the hydrogen halides is in the order HF > HI > HBr > HCl.\n\nWhat explains the higher boiling point of hydrogen fluoride?",
    [
      "There is strong hydrogen bonding between HF molecules.",
      "The bond energy of HF molecules is greater than in other hydrogen halides.",
      "The effect of nuclear shielding is much reduced in fluorine which polarises the HF molecule.",
      "The electronegativity of fluorine is much higher than for other elements in the group."
    ],
    1,
    "AIPMT 2015 · Group 17 Elements Halogen Family",
    "HF forms strong intermolecular H-bonding due to high electronegativity of F. Hence, the boiling point of HF is exceptionally high. Boiling points of other hydrogen halides gradually increases from HCl to HI due to increase in the size of halogen atoms from Cl to I, which further increases the magnitude of van der Waal's forces."
  ],
  [
    "Which of the statements given below is incorrect?",
    [
      "O[[SUB:3]] molecule is bent.",
      "ONF is isoelectronic with O[[SUB:2]]N[[SUP:$-$]]",
      "OF[[SUB:2]] is an oxide of fluorine.",
      "Cl[[SUB:2]]O[[SUB:7]] is an anhydride of perchloric acid."
    ],
    3,
    "AIPMT 2015 · Group 16 Elements Oxygen Family",
    "OF[[SUB:2]] (oxygen difluoride) is a fluoride of oxygen because fluorine is more electronegative than oxygen."
  ],
  [
    "The formation of the oxide ion, O[[SUP:2$-$]][[SUB:(g)]] from oxygen atom requires first an exothermic and then an endothermic step as shown below:\n\nO[[SUB:(g)]] + e[[SUP:$-$]] $\\rightarrow$ O[[SUP:$-$]][[SUB:(g)]];  $\\Delta$[[SUB:f]]H[[SUP:o]] = $-$141 kJ mol[[SUP:$-$1]]\n\nO[[SUP:$-$]][[SUB:(g)]] + e[[SUP:$-$]] $\\rightarrow$ O[[SUP:2$-$]][[SUB:(g)]];  $\\Delta$[[SUB:f]]H[[SUP:o]] = +780 kJ mol[[SUP:$-$1]]\n\nThus, process of formation of O[[SUP:2$-$]] in gas phase is unfavourable even though O[[SUP:2$-$]] is isoelectronic with neon. It is due to the fact that,",
    [
      "O[[SUP:$-$]] ion has comparatively smaller size than oxygen atom",
      "oxygen is more electronegative",
      "addition of electron in oxygen results in larger size of the ion",
      "electron repulsion outweighs the stability gained by achieving noble gas configuration."
    ],
    4,
    "AIPMT 2015 · Group 16 Elements Oxygen Family",
    "The process of formation of O[[SUP:2–]] in gas phase is unfavourable even though O[[SUP:2–]] is isoelectronic with neon because electron repulsion outweighs the stability gained by achieving noble gas configuration."
  ],
  [
    "Nitrogen dioxide and sulphur dioxide have some properties in common . Which property is shown by one of these compounds , but not by the other?",
    [
      "Is soluble in water.",
      "Is used as a food preservative.",
      "Forms 'acid-rain'.",
      "Is a reducing agent."
    ],
    2,
    "AIPMT 2015 Cancelled Paper · Group 16 Elements Oxygen Family",
    "SO[[SUB:2]] is widely used in food and drinks industries for its property as a preservative and antioxidant while NO[[SUB:2]] is not used as food preservative."
  ],
  [
    "Acidity of diprotic acids in aqueous solutions increases in the order",
    [
      "H[[SUB:2]]S < H[[SUB:2]]Se < H[[SUB:2]]Te",
      "H[[SUB:2]]Se < H[[SUB:2]]S < H[[SUB:2]]Te",
      "H[[SUB:2]]Te < H[[SUB:2]]S < H[[SUB:2]]Se",
      "H[[SUB:2]]Se < H[[SUB:2]]Te < H[[SUB:2]]S"
    ],
    1,
    "AIPMT 2014 · Group 16 Elements Oxygen Family",
    "As the atomic size increases down the group the bond length increases and the bond strength decreases and the cleavage of E - H bond become easier thus, more will be the acidity. Thus, order of acidity will be\n\nH[[SUB:2]]S $<$ H[[SUB:2]]Se $<$ H[[SUB:2]]Te"
  ],
  [
    "Identify the incorrect statement, regarding the molecule XeO[[SUB:4]] :",
    [
      "XeO[[SUB:4]] molecule is square planar.",
      "There are four p$\\pi$ - d$\\pi$ bonds.",
      "There are four sp[[SUP:3]] - p, $\\sigma$ bonds.",
      "XeO[[SUB:4]] molecule is tetrahedral."
    ],
    1,
    "NEET 2013 (Karnataka) · Group 18 Elements Inert Or Noble Gases",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk91tskhx/581e82c4-daaf-4c9b-bd04-5dd8d9ae68fb/129cbf50-7f5d-11ea-aedc-f1c8d8e0194b/file-1qpqahkk91tskhy-240w.png]]"
  ],
  [
    "Which of the following structure is similar to graphite?",
    [
      "B[[SUB:4]]C",
      "B[[SUB:2]]H[[SUB:6]]",
      "BN",
      "B"
    ],
    3,
    "NEET 2013 · Group 15 Elements Nitrogen Family",
    "Boron nitride (BN) is known as inorganic\ngraphite. The most stable form is hexagonal one.\nIt has layered structure similar to graphite."
  ],
  [
    "Which is the strongest acid in the following?",
    [
      "HClO[[SUB:4]]",
      "H[[SUB:2]]SO[[SUB:3]]",
      "H[[SUB:2]]SO[[SUB:4]]",
      "HClO[[SUB:3]]"
    ],
    1,
    "NEET 2013 · Group 17 Elements Halogen Family",
    "HClO[[SUB:4]] with highest oxidation number and its conjugate base is resonance stabilised, hence it is most acidic."
  ],
  [
    "Which one of the following molecules contains no $\\pi$ bond?",
    [
      "SO[[SUB:2]]",
      "NO[[SUB:2]]",
      "CO[[SUB:2]]",
      "H[[SUB:2]]O"
    ],
    4,
    "NEET 2013 · Group 16 Elements Oxygen Family",
    "H[[SUB:2]]O does not contain any $\\pi$-bond.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk91r3i84/100aade1-5940-4c9f-86ec-4b84567f08c7/875ebc40-7f52-11ea-aedc-f1c8d8e0194b/file-1qpqahkk91r3i85-239w.png]]"
  ],
  [
    "Which of the following does not give oxygen on heating?",
    [
      "K[[SUB:2]]Cr[[SUB:2]]O[[SUB:7]]",
      "(NH[[SUB:4]])[[SUB:2]]Cr[[SUB:2]]O[[SUB:7]]",
      "KClO[[SUB:3]]",
      "Zn(ClO[[SUB:3]])[[SUB:2]]"
    ],
    2,
    "NEET 2013 · Group 16 Elements Oxygen Family",
    "(NH[[SUB:4]])[[SUB:2]]Cr[[SUB:2]]O[[SUB:7]]\n$\\longrightarrow ^{\\Delta }$ N[[SUB:2]] + Cr[[SUB:2]]O[[SUB:3]] + 4H[[SUB:2]]O\n\nZn(ClO[[SUB:3]])[[SUB:2]]\n$\\longrightarrow ^{\\Delta }$ ZnCl[[SUB:2]] + 3O[[SUB:2]]\n\nKClO[[SUB:3]]\n$\\longrightarrow ^{\\Delta }$ KCl + $\\frac{3}{2}$O[[SUB:2]]\n\n2K[[SUB:2]]Cr[[SUB:2]]O[[SUB:7]]\n$\\longrightarrow ^{\\Delta }$ 2K[[SUB:2]]CrO[[SUB:4]] + Cr[[SUB:2]]O[[SUB:3]] + $\\frac{3}{2}$\nO[[SUB:2]]"
  ],
  [
    "In which of the following arrangements the given sequence is not strictly according to the property indicated against it?",
    [
      "HF < HCl < HBr < HI : increasing acidic strength",
      "H[[SUB:2]]O < H[[SUB:2]]S < H[[SUB:2]]Se < H[[SUB:2]]Te : increasing pK[[SUB:a]] values",
      "NH[[SUB:3]] < PH[[SUB:3]] < AsH[[SUB:3]] < SbH[[SUB:3]] : increasing acidic character",
      "CO[[SUB:2]] < SiO[[SUB:2]] < SnO[[SUB:2]] < PbO[[SUB:2]] : increasing oxidising power"
    ],
    2,
    "AIPMT 2012 Mains · Group 16 Elements Oxygen Family",
    "If acidic nature is high, K[[SUB:a]] is high and pK[[SUB:a]] is low.\n\nsince pK[[SUB:a]] = – log K[[SUB:a]]\n\nHence the order of pK[[SUB:a]] will be\n\nH[[SUB:2]]O > H[[SUB:2]]S > H[[SUB:2]]Se > H[[SUB:2]]Te"
  ],
  [
    "In which of the following compounds, nitrogen exhibits highest oxidation state?",
    [
      "N[[SUB:2]]H[[SUB:4]]",
      "NH[[SUB:3]]",
      "N[[SUB:3]]H",
      "NH[[SUB:2]]OH"
    ],
    3,
    "AIPMT 2012 Prelims · Group 15 Elements Nitrogen Family",
    "N[[SUB:2]]H[[SUB:4]] : Oxidation state of N = – 2\n\nNH[[SUB:3]] : Oxidation state of N = – 3\n\nN[[SUB:3]]H : Oxidation state of N = – 1/3\n\nNH[[SUB:2]]OH : Oxidation state of N = – 1\n\n$\\therefore$ Highest oxidation state = –1/3"
  ],
  [
    "Which of the following statements is not valid for oxoacids of phosphorus?",
    [
      "Orthophosphoric acid is used in the manufacture of triple superphosphate.",
      "Hypophosphorous acid is a diprotic acid.",
      "All oxoacids contain tetrahedral four coordinated phosphorus.",
      "All oxoacids contain atleast one P$=$O unit and one P$-$OH group."
    ],
    2,
    "AIPMT 2012 Prelims · Group 15 Elements Nitrogen Family",
    "Hypophosphorus acid is a monoprotic acid.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk91u5aft/e63acfbf-9c72-4e3d-a236-0c553cc521a6/745c7090-7f5e-11ea-aedc-f1c8d8e0194b/file-1qpqahkk91u5afu-254w.png]]"
  ],
  [
    "Sulphur trioxide can be obtained by which of the following reaction?",
    [
      "CaSO[[SUB:4]] + C $\\longrightarrow ^{\\Delta }$",
      "Fe[[SUB:2]](SO[[SUB:4]])[[SUB:3]] $\\longrightarrow ^{\\Delta }$",
      "S + H[[SUB:2]]SO[[SUB:4]] $\\longrightarrow ^{\\Delta }$",
      "H[[SUB:2]]SO[[SUB:4]] + PCl[[SUB:5]] $\\longrightarrow ^{\\Delta }$"
    ],
    2,
    "AIPMT 2012 Prelims · Group 16 Elements Oxygen Family",
    "Fe[[SUB:2]](SO[[SUB:4]])[[SUB:3]] $\\longrightarrow ^{\\Delta }$ Fe[[SUB:2]]O[[SUB:3]] + 3SO[[SUB:3]]"
  ],
  [
    "How many bridging oxygen atoms are present in P[[SUB:4]]O[[SUB:10]]?",
    [
      "6",
      "4",
      "2",
      "5"
    ],
    1,
    "AIPMT 2010 Mains · Group 15 Elements Nitrogen Family",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9318o32/5a0109f4-24ff-437b-94db-57d20ce82ab2/fae210e0-8006-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9318o33-444w.png]]"
  ],
  [
    "Oxidation states of P in H[[SUB:4]]P[[SUB:2]]O[[SUB:5]], H[[SUB:4]]P[[SUB:2]]O[[SUB:6]], H[[SUB:4]]P[[SUB:2]]O[[SUB:7]] are respectively",
    [
      "+3, +5, +4",
      "+5, +3, +4",
      "+5, +4, +3",
      "+3, +4, +5"
    ],
    4,
    "AIPMT 2010 Prelims · Group 15 Elements Nitrogen Family",
    "The oxidation state can be calculated as :\n\nH[[SUB:4]]P[[SUB:2]]O[[SUB:5]] : +4 + 2x + 5(– 2) = 0 $\\Rightarrow$ 2x – 6 = 0 $\\Rightarrow$ x = +3\n\nH[[SUB:4]]P[[SUB:2]]O[[SUB:6]] : +4 + 2x + 6(– 2) = 0 $\\Rightarrow$ 2x – 8 = 0 $\\Rightarrow$ x = +4\n\nH[[SUB:4]]P[[SUB:2]]O[[SUB:7]] : +4 + 2x + 7(– 2) = 0 $\\Rightarrow$ 2x – 10 = 0 $\\Rightarrow$ 2x = 10 $\\Rightarrow$ x = +5"
  ],
  [
    "The correct order of increasing bond angles in the following species is",
    [
      "Cl[[SUB:2]]O < ClO[[SUB:2]] < ClO${}_{2}^{-}$",
      "ClO[[SUB:2]] < Cl[[SUB:2]]O < ClO${}_{2}^{-}$",
      "Cl[[SUB:2]]O < ClO${}_{2}^{-}$ < ClO[[SUB:2]]",
      "ClO${}_{2}^{-}$ < Cl[[SUB:2]]O < ClO[[SUB:2]]"
    ],
    4,
    "AIPMT 2010 Prelims · Group 17 Elements Halogen Family",
    "The correct order of increasing bond angles is\n\nClO${}_{2}^{-}$ < Cl[[SUB:2]]O < ClO[[SUB:2]]"
  ],
  [
    "Among the following which is the strongest oxidising agent?",
    [
      "Br[[SUB:2]]",
      "I[[SUB:2]]",
      "Cl[[SUB:2]]",
      "F[[SUB:2]]"
    ],
    4,
    "AIPMT 2009 · Group 17 Elements Halogen Family",
    "Standard reduction potential of halogens are positive and decrease from fluorine to iodine. So, F[[SUB:2]] is the strongest oxidizing agent."
  ],
  [
    "The angular shape of ozone molecule (O[[SUB:3]]) consists of",
    [
      "1$\\sigma$ and 1$\\pi$ bond",
      "2$\\sigma$ and 1$\\pi$ bond",
      "1$\\sigma$ and 2$\\pi$ bonds",
      "2$\\sigma$ and 2$\\pi$ bonds"
    ],
    2,
    "AIPMT 2008 · Group 16 Elements Oxygen Family",
    "O[[SUB:3]] molecule can be represented as\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk933n3cd/07793592-e3a8-4b1d-bd83-df802f16ed18/5e4195d0-8010-11ea-aedc-f1c8d8e0194b/file-1qpqahkk933n3ce-500w.png]]"
  ],
  [
    "Which one of the following orders correctly represents the increasing acid strengths of the given acids?",
    [
      "HOClO < HOCl < HOClO[[SUB:3]] < HOClO[[SUB:2]]",
      "HOClO[[SUB:2]] < HOClO[[SUB:3]] < HOClO < HOCl",
      "HOClO[[SUB:3]] < HOClO[[SUB:2]] < HOClO < HOCl",
      "HOCl < HOClO < HOClO[[SUB:2]] < HOClO[[SUB:3]]"
    ],
    4,
    "AIPMT 2007 · Group 17 Elements Halogen Family",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9398mk2/a7de51db-e027-499c-bacd-ca71ae0aec15/42bc7120-8026-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9398mk3-500w.png]]\n\nAs the oxidation number of the central atom increases, strength of acid also increases."
  ],
  [
    "Which of the following is the most basic oxide?",
    [
      "SeO[[SUB:2]]",
      "Al[[SUB:2]]O[[SUB:3]]",
      "Sb[[SUB:2]]O[[SUB:3]]",
      "Bi[[SUB:2]]O[[SUB:3]]"
    ],
    4,
    "AIPMT 2006 · Group 15 Elements Nitrogen Family",
    "SeO[[SUB:2]] $\\rightarrow$ acidic oxide\n\nAl[[SUB:2]]O[[SUB:3]] $\\rightarrow$ amphoteric,\n\nSb[[SUB:2]]O[[SUB:3]] $\\rightarrow$ amphoteric\n\nBi[[SUB:2]]O[[SUB:3]] $\\rightarrow$ basic oxide."
  ],
  [
    "In which of the following molecules are all the bonds are not equal?",
    [
      "NF[[SUB:3]]",
      "ClF[[SUB:3]]",
      "BF[[SUB:3]]",
      "AlF[[SUB:3]]"
    ],
    2,
    "AIPMT 2006 · Group 18 Elements Inert Or Noble Gases",
    "The Cl - F (Cl - F[[SUB:b]]) bond length is equal to 1.60 $A^{o}$ while each of two axial Cl - F (Cl - F[[SUB:a]]) bond length is equal to 1.70 $A^{o}$."
  ],
  [
    "Which one of the following oxides is expected to exhibit paramagnetic behaviour?",
    [
      "CO[[SUB:2]]",
      "SiO[[SUB:2]]",
      "SO[[SUB:2]]",
      "ClO[[SUB:2]]"
    ],
    4,
    "AIPMT 2005 · Group 16 Elements Oxygen Family",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk94bfcy0/f14b16df-a62f-45ed-93bc-22b49a69b10b/98e1dc80-80bb-11ea-aedc-f1c8d8e0194b/file-1qpqahkk94bfcy1-320w.png]]"
  ],
  [
    "What is the correct relationship between the pH of isomolar solutions of sodium oxide, Na[[SUB:2]]O (pH[[SUB:1]]), sodium sulphide, Na[[SUB:2]]S (pH[[SUB:2]]), sodium selenide, Na[[SUB:2]]Se (pH[[SUB:3]]) and sodium telluride Na[[SUB:2]]Te (pH[[SUB:4]])?",
    [
      "pH[[SUB:1]] > pH[[SUB:2]] > pH[[SUB:3]] > pH[[SUB:4]]",
      "pH[[SUB:1]] > pH[[SUB:2]] $\\approx$ pH[[SUB:3]] > pH[[SUB:4]]",
      "pH[[SUB:1]] < pH[[SUB:2]] < pH[[SUB:3]] < pH[[SUB:4]]",
      "pH[[SUB:1]] < pH[[SUB:2]] < pH[[SUB:3]] $\\approx$ pH[[SUB:4]]"
    ],
    1,
    "AIPMT 2005 · Group 16 Elements Oxygen Family",
    "Basic character decreases down the group Thus Na[[SUB:2]]O is most basic.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk94dzwam/a7a296fe-2da6-46e2-96b6-f02a24cc80fb/a64565e0-80c5-11ea-aedc-f1c8d8e0194b/file-1qpqahkk94dzwan-496w.png]]\n\nWe know that more the basic compound more is the pH.\n\nHence, pH[[SUB:1]] > pH[[SUB:2]] > pH[[SUB:3]] > pH[[SUB:4]]"
  ],
  [
    "Which one of the following orders correctly represents the increasing acid strengths of the given acids?",
    [
      "HOClO < HOCl < HOClO[[SUB:3]] < HOClO[[SUB:2]]",
      "HOClO[[SUB:3]] < HOClO[[SUB:2]] < HOClO < HOCl",
      "HOClO[[SUB:2]] < HOClO[[SUB:3]] < HOClO < HOCl",
      "HOCl < HOClO < HOClO[[SUB:2]] < HOClO[[SUB:3]]"
    ],
    4,
    "AIPMT 2005 · Group 17 Elements Halogen Family",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9398mk2/a7de51db-e027-499c-bacd-ca71ae0aec15/42bc7120-8026-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9398mk3-500w.png]]\n\nAs the oxidation number of the central atom increases, strength of acid also increases."
  ],
  [
    "Among K, Ca, Fe and Zn, the element which can form more than one binary compound with chlorine is",
    [
      "Fe",
      "Zn",
      "K",
      "Ca"
    ],
    1,
    "AIPMT 2004 · Group 15 Elements Nitrogen Family",
    "A binary compound is one made of two different elements.\n\nMetals which have variable oxidation number can form more than one type of binary compound like Fe shows the oxidation state +2 and +3. Hence it forms two types of binary compounds. e.g., FeCl[[SUB:2]], FeCl[[SUB:3]]."
  ],
  [
    "Which one of the following statements is not true?",
    [
      "Among halide ions, iodide is the most powerful reducing agent.",
      "Fluorine is the only halogen that does not show a variable oxidation state.",
      "HOCl is a stronger acid than HOBr.",
      "HF is a stronger acid than HCl."
    ],
    4,
    "AIPMT 2003 · Group 17 Elements Halogen Family",
    "F is more electronegative than Cl therefore\nHF bond is stronger than HCl and hence proton\nis not given off easily and hence HF is a weakest\nacid."
  ],
  [
    "Which of the following statement is true?",
    [
      "Silicon exhibits 4 coordination number in its compound.",
      "Bond energy of F[[SUB:2]] is less than Cl[[SUB:2]].",
      "Mn(III) oxidation state is more stable than Mn(II) in aqueous state.",
      "Elements of 15[[SUP:th]] group shows only + 3 and +5 oxidation states."
    ],
    2,
    "AIPMT 2002 · Group 17 Elements Halogen Family",
    "Fluorine is more reactive than chlorine. So, bond energy of chlorine is greater than fluorine.\n\nSilicon exhibits 6 coordination numbers.\n\nIn aqueous state Mn(II) is more stable.\n\nMn ⇌ Mn[[SUP:2+]] + 2e[[SUP:-]]"
  ],
  [
    "Which of the following phosphorus is the most reactive?",
    [
      "Red phosphorus",
      "White phosphorus",
      "Scarlet phosphorus",
      "Violet phosphorus"
    ],
    2,
    "AIPMT 1999 · Group 15 Elements Nitrogen Family",
    "White phosphorus consists of discrete tetrahedral $\\mathrm{P}_{4}$ molecules with a P–P–P bond angle of only $60^{\\circ }$; this angular strain makes it highly reactive.\nIt has a low ignition temperature, glows in the dark and catches fire in air, so it is stored under water.\nRed, scarlet and violet phosphorus are polymeric forms and are much less reactive."
  ],
  [
    "Which of the following is used in the preparation of chlorine?",
    [
      "Only $\\mathrm{MnO}_{2}$",
      "Only $\\mathrm{KMnO}_{4}$",
      "Both $\\mathrm{MnO}_{2}$ and $\\mathrm{KMnO}_{4}$",
      "Either $\\mathrm{MnO}_{2}$ or $\\mathrm{KMnO}_{4}$"
    ],
    3,
    "AIPMT 1999 · Group 17 Elements Halogen Family",
    "Chlorine is prepared by oxidising concentrated HCl, and both of these oxidising agents are used for it:\n$\\mathrm{MnO}_{2}+4\\mathrm{HCl}\\rightarrow \\mathrm{MnCl}_{2}+\\mathrm{Cl}_{2}+2\\mathrm{H}_{2}\\mathrm{O}$\n$2\\mathrm{KMnO}_{4}+16\\mathrm{HCl}\\rightarrow 2\\mathrm{KCl}+2\\mathrm{MnCl}_{2}+5\\mathrm{Cl}_{2}+8\\mathrm{H}_{2}\\mathrm{O}$\nSo both $\\mathrm{MnO}_{2}$ and $\\mathrm{KMnO}_{4}$ are used in the preparation of chlorine."
  ],
  [
    "A one litre flask is full of brown bromine vapour. The intensity of brown colour of vapour will not decrease appreciably on adding to the flask some",
    [
      "pieces of marble",
      "animal charcoal powder",
      "carbon tetrachloride",
      "carbon disulphide"
    ],
    1,
    "AIPMT 1998 · Group 17 Elements Halogen Family",
    "$\\mathrm{Br}_{2}$ is a non-polar molecule and dissolves readily in non-polar solvents such as $\\mathrm{CCl}_{4}$ and $\\mathrm{CS}_{2}$, so the vapour is removed and the colour fades.\nAnimal charcoal has a very large surface area and adsorbs bromine vapour, so the colour fades.\nMarble ($\\mathrm{CaCO}_{3}$) neither dissolves nor adsorbs nor reacts appreciably with bromine vapour, so the brown colour remains."
  ],
  [
    "Which of the following has the highest dipole moment?",
    [
      "$\\mathrm{SbH}_{3}$",
      "$\\mathrm{AsH}_{3}$",
      "$\\mathrm{NH}_{3}$",
      "$\\mathrm{PH}_{3}$"
    ],
    3,
    "AIPMT 1997 · Group 15 Elements Nitrogen Family",
    "All four hydrides are pyramidal, so the dipole moment depends on the polarity of the E–H bonds.\nN is far more electronegative than H, so the N–H bonds are strongly polar; P, As and Sb have electronegativities close to that of H.\nHence $\\mathrm{NH}_{3}$ ($\\mu \\approx 1.47\\ \\mathrm{D}$) has the highest dipole moment; $\\mathrm{PH}_{3}$, $\\mathrm{AsH}_{3}$ and $\\mathrm{SbH}_{3}$ have very small values."
  ],
  [
    "The structural formula of hypophosphorous acid is",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8w21s/098e5b20-8bad-4f08-84fc-f6ed64c83f3a/c5314600-cded-11f1-9978-33bb8718e1dc/file-6y3zli1mvj8w21t.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8w6wt/8dd93d44-280b-4235-8d3c-848425d7d669/c8f2bad0-cded-11f1-9978-33bb8718e1dc/file-6y3zli1mvj8w6wu.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8wajm/50448685-623f-47e3-a682-0e3e44970d99/cbc14420-cded-11f1-9978-33bb8718e1dc/file-6y3zli1mvj8wajn.png]]",
      "None of these"
    ],
    3,
    "AIPMT 1997 · Group 15 Elements Nitrogen Family",
    "Hypophosphorous acid is $\\mathrm{H}_{3}\\mathrm{PO}_{2}$, in which P is in the $+1$ oxidation state.\nIts tetrahedral P carries one $\\mathrm{P}=\\mathrm{O}$, one $\\mathrm{P}-\\mathrm{OH}$ and two $\\mathrm{P}-\\mathrm{H}$ bonds: $\\mathrm{H}_{2}\\mathrm{P}(\\mathrm{O})\\mathrm{OH}$.\nOption 1 is $\\mathrm{H}_{3}\\mathrm{PO}_{3}$ (phosphorous acid, only one P–H) and option 2 contains a peroxo $-\\mathrm{OOH}$ group ($\\mathrm{H}_{3}\\mathrm{PO}_{5}$); option 3 is the correct structure."
  ],
  [
    "Which of the following bonds has the highest energy?",
    [
      "$\\mathrm{S}-\\mathrm{S}$",
      "$\\mathrm{O}-\\mathrm{O}$",
      "$\\mathrm{Se}-\\mathrm{Se}$",
      "$\\mathrm{Te}-\\mathrm{Te}$"
    ],
    1,
    "AIPMT 1996 · Group 16 Elements Oxygen Family",
    "Single-bond enthalpies (approx., $\\mathrm{kJ}\\ \\mathrm{mol}^{-1}$): O–O 142, S–S 226, Se–Se 172, Te–Te 126.\nFrom S to Te the atoms become larger, overlap becomes weaker and the bond energy falls.\nThe O–O bond is unexpectedly weak because the lone pairs on the two small O atoms are very close and repel each other.\nHence the S–S bond has the highest energy."
  ],
  [
    "The basic character of hydrides of the V group elements decreases in the order",
    [
      "$\\mathrm{NH}_{3}>\\mathrm{PH}_{3}>\\mathrm{AsH}_{3}>\\mathrm{SbH}_{3}$",
      "$\\mathrm{SbH}_{3}>\\mathrm{AsH}_{3}>\\mathrm{PH}_{3}>\\mathrm{NH}_{3}$",
      "$\\mathrm{SbH}_{3}>\\mathrm{PH}_{3}>\\mathrm{AsH}_{3}>\\mathrm{NH}_{3}$",
      "$\\mathrm{NH}_{3}>\\mathrm{SbH}_{3}>\\mathrm{PH}_{3}>\\mathrm{AsH}_{3}$"
    ],
    1,
    "AIPMT 1996 · Group 15 Elements Nitrogen Family",
    "Basic character depends on how readily the lone pair on the central atom is donated.\nDown the group the atom becomes larger, the lone pair is spread over a larger volume and is less available for donation.\nHence basicity: $\\mathrm{NH}_{3}>\\mathrm{PH}_{3}>\\mathrm{AsH}_{3}>\\mathrm{SbH}_{3}$."
  ],
  [
    "Among the following oxides, the lowest acidic is",
    [
      "$\\mathrm{As}_{4}\\mathrm{O}_{6}$",
      "$\\mathrm{As}_{4}\\mathrm{O}_{10}$",
      "$\\mathrm{P}_{4}\\mathrm{O}_{6}$",
      "$\\mathrm{P}_{4}\\mathrm{O}_{10}$"
    ],
    1,
    "AIPMT 1996 · Group 15 Elements Nitrogen Family",
    "The acidic character of an oxide increases with the oxidation state of the element and decreases down the group as metallic character increases.\nSo $\\mathrm{P}_{4}\\mathrm{O}_{10}>\\mathrm{P}_{4}\\mathrm{O}_{6}$ and $\\mathrm{As}_{4}\\mathrm{O}_{10}>\\mathrm{As}_{4}\\mathrm{O}_{6}$, and for the same oxidation state the P oxides are more acidic than the As oxides.\n$\\mathrm{As}_{4}\\mathrm{O}_{6}$ (As in the $+3$ state, amphoteric) is the least acidic."
  ],
  [
    "Which of the following has the greatest electron affinity?",
    [
      "I",
      "Br",
      "F",
      "Cl"
    ],
    4,
    "AIPMT 1996 · Group 17 Elements Halogen Family",
    "Electron affinity normally decreases down group 17, but fluorine is an exception.\nF is very small, so the incoming electron is strongly repelled by the electrons already present in its compact 2p subshell.\nHence chlorine has the greatest electron affinity: $\\mathrm{Cl}>\\mathrm{F}>\\mathrm{Br}>\\mathrm{I}$ (about 349, 333, 325 and 296 $\\mathrm{kJ}\\ \\mathrm{mol}^{-1}$)."
  ],
  [
    "Which of the following represents calcium chlorite?",
    [
      "$\\mathrm{Ca}(\\mathrm{ClO}_{3})_{2}$",
      "$\\mathrm{Ca}(\\mathrm{ClO}_{2})_{2}$",
      "$\\mathrm{CaClO}_{2}$",
      "$\\mathrm{Ca}(\\mathrm{ClO}_{4})_{2}$"
    ],
    2,
    "AIPMT 1996 · Group 17 Elements Halogen Family",
    "The chlorite ion is $\\mathrm{ClO}_{2}^{-}$ (from chlorous acid, $\\mathrm{HClO}_{2}$); hypochlorite is $\\mathrm{ClO}^{-}$, chlorate $\\mathrm{ClO}_{3}^{-}$ and perchlorate $\\mathrm{ClO}_{4}^{-}$.\nCalcium forms $\\mathrm{Ca}^{2+}$, so two $\\mathrm{ClO}_{2}^{-}$ ions are needed: $\\mathrm{Ca}(\\mathrm{ClO}_{2})_{2}$.\nOption 1 is calcium chlorate and option 4 calcium perchlorate; option 3 is not charge-balanced."
  ],
  [
    "Which of the following oxides of nitrogen is paramagnetic?",
    [
      "$\\mathrm{NO}_{2}$",
      "$\\mathrm{N}_{2}\\mathrm{O}_{3}$",
      "$\\mathrm{N}_{2}\\mathrm{O}$",
      "$\\mathrm{N}_{2}\\mathrm{O}_{5}$"
    ],
    1,
    "AIPMT 1994 · Group 15 Elements Nitrogen Family",
    "A molecule with an odd number of electrons must have an unpaired electron and is paramagnetic.\n$\\mathrm{NO}_{2}$: $7+2\\times 8=23$ electrons (odd), so it is paramagnetic.\n$\\mathrm{N}_{2}\\mathrm{O}_{3}$ (38), $\\mathrm{N}_{2}\\mathrm{O}$ (22) and $\\mathrm{N}_{2}\\mathrm{O}_{5}$ (54) have even electron counts with all electrons paired, so they are diamagnetic."
  ],
  [
    "Which of the following displaces $\\mathrm{Br}_{2}$ from an aqueous solution containing bromide ions?",
    [
      "$\\mathrm{I}_{2}$",
      "$\\mathrm{I}_{3}^{-}$",
      "$\\mathrm{Cl}_{2}$",
      "$\\mathrm{Cl}^{-}$"
    ],
    3,
    "AIPMT 1994 · Group 17 Elements Halogen Family",
    "Oxidising power decreases down group 17 ($E^{\\circ }$: $\\mathrm{Cl}_{2}/\\mathrm{Cl}^{-}$ 1.36 V, $\\mathrm{Br}_{2}/\\mathrm{Br}^{-}$ 1.09 V, $\\mathrm{I}_{2}/\\mathrm{I}^{-}$ 0.54 V), so a halogen oxidises the halide ions of the halogens below it.\n$\\mathrm{Cl}_{2}+2\\mathrm{Br}^{-}\\rightarrow 2\\mathrm{Cl}^{-}+\\mathrm{Br}_{2}$\n$\\mathrm{I}_{2}$ and $\\mathrm{I}_{3}^{-}$ are weaker oxidants than $\\mathrm{Br}_{2}$, and $\\mathrm{Cl}^{-}$ cannot act as an oxidant at all."
  ],
  [
    "Which of the following fluorides does not exist?",
    [
      "$\\mathrm{NF}_{5}$",
      "$\\mathrm{PF}_{5}$",
      "$\\mathrm{AsF}_{5}$",
      "$\\mathrm{SbF}_{5}$"
    ],
    1,
    "AIPMT 1993 · Group 15 Elements Nitrogen Family",
    "To form $\\mathrm{EF}_{5}$, the central atom must expand its octet to 10 electrons, which needs d orbitals.\nN is a second-period element with no 2d orbitals, so its covalency is limited to 4 and $\\mathrm{NF}_{5}$ does not exist.\nP, As and Sb have vacant d orbitals and form $\\mathrm{PF}_{5}$, $\\mathrm{AsF}_{5}$ and $\\mathrm{SbF}_{5}$."
  ],
  [
    "A solution of potassium bromide is treated with each of the following. Which one would liberate bromine?",
    [
      "Hydrogen iodide",
      "Sulphur dioxide",
      "Chlorine",
      "Iodine"
    ],
    3,
    "AIPMT 1993 · Group 17 Elements Halogen Family",
    "To liberate $\\mathrm{Br}_{2}$, the $\\mathrm{Br}^{-}$ ions must be oxidised by an oxidant stronger than bromine.\nChlorine is a stronger oxidising agent than bromine: $2\\mathrm{KBr}+\\mathrm{Cl}_{2}\\rightarrow 2\\mathrm{KCl}+\\mathrm{Br}_{2}$.\nHI and $\\mathrm{SO}_{2}$ are reducing agents, and $\\mathrm{I}_{2}$ is a weaker oxidant than $\\mathrm{Br}_{2}$, so none of them liberates bromine."
  ],
  [
    "Which one of the following substance is used in the laboratory for fast drying of neutral gases?",
    [
      "Phosphorus pentoxide",
      "Active charcoal",
      "Anhydrous calcium chloride",
      "$\\mathrm{Na}_{3}\\mathrm{PO}_{4}$"
    ],
    1,
    "AIPMT 1992 · Group 15 Elements Nitrogen Family",
    "Phosphorus pentoxide ($\\mathrm{P}_{4}\\mathrm{O}_{10}$) is the most powerful common dehydrating agent; it takes up moisture very rapidly: $\\mathrm{P}_{4}\\mathrm{O}_{10}+6\\mathrm{H}_{2}\\mathrm{O}\\rightarrow 4\\mathrm{H}_{3}\\mathrm{PO}_{4}$.\nBeing an acidic oxide it cannot dry basic gases such as $\\mathrm{NH}_{3}$, but it is ideal for neutral (and acidic) gases.\nActive charcoal adsorbs gases rather than drying them, $\\mathrm{Na}_{3}\\mathrm{PO}_{4}$ is not a drying agent, and anhydrous $\\mathrm{CaCl}_{2}$ takes up moisture more slowly."
  ],
  [
    "Number of electrons shared in the formation of nitrogen molecule is",
    [
      "6",
      "10",
      "2",
      "8"
    ],
    1,
    "AIPMT 1992 · Group 15 Elements Nitrogen Family",
    "Each N atom ($2s^{2}\\ 2p^{3}$) has three unpaired electrons and needs three more to complete its octet.\nThe two N atoms form a triple bond, $\\mathrm{N}\\equiv \\mathrm{N}$, each contributing 3 electrons.\nElectrons shared $=3$ pairs $=6$."
  ],
  [
    "Sugarcane on reaction with nitric acid gives",
    [
      "$\\mathrm{CO}_{2}$ and $\\mathrm{SO}_{2}$",
      "$(\\mathrm{COOH})_{2}$",
      "$2\\mathrm{HCOOH}$ (two moles)",
      "no reaction."
    ],
    2,
    "AIPMT 1992 · Group 15 Elements Nitrogen Family",
    "Cane sugar (sucrose, $\\mathrm{C}_{12}\\mathrm{H}_{22}\\mathrm{O}_{11}$) is oxidised by concentrated nitric acid, a strong oxidising agent.\nThe carbon chain is broken down to oxalic acid: $\\mathrm{C}_{12}\\mathrm{H}_{22}\\mathrm{O}_{11}+36\\mathrm{HNO}_{3}\\rightarrow 6(\\mathrm{COOH})_{2}+36\\mathrm{NO}_{2}+23\\mathrm{H}_{2}\\mathrm{O}$.\nSucrose contains no sulphur, so $\\mathrm{SO}_{2}$ cannot form, and formic acid is not the product."
  ],
  [
    "Nitrogen is relatively inactive element because",
    [
      "its atom has a stable electronic configuration",
      "it has low atomic radius",
      "its electronegativity is fairly high",
      "dissociation energy of its molecule is fairly high."
    ],
    4,
    "AIPMT 1992 · Group 15 Elements Nitrogen Family",
    "Dinitrogen has a triple bond, $\\mathrm{N}\\equiv \\mathrm{N}$, with a very high bond dissociation enthalpy (about $941\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$).\nSo much energy is needed to break the molecule that $\\mathrm{N}_{2}$ is inert at room temperature.\nThe atomic configuration, small radius or electronegativity do not explain the inertness of the molecule."
  ],
  [
    "$\\mathrm{H}_{3}\\mathrm{PO}_{2}$ is the molecular formula of an acid of phosphorus. Its name and basicity respectively are",
    [
      "phosphorous acid and two",
      "hypophosphorous acid and two",
      "hypophosphorous acid and one",
      "hypophosphoric acid and two."
    ],
    3,
    "AIPMT 1992 · Group 15 Elements Nitrogen Family",
    "$\\mathrm{H}_{3}\\mathrm{PO}_{2}$ (P in the $+1$ state) is hypophosphorous (phosphinic) acid, with the structure $\\mathrm{H}_{2}\\mathrm{P}(\\mathrm{O})\\mathrm{OH}$.\nOnly an H attached to O (in P–OH) is ionisable; the two P–H hydrogens are not.\nIt has one P–OH group, so it is monobasic."
  ],
  [
    "When chlorine is passed over dry slaked lime at room temperature, the main reaction product is",
    [
      "$\\mathrm{Ca}(\\mathrm{ClO}_{2})_{2}$",
      "$\\mathrm{CaCl}_{2}$",
      "$\\mathrm{CaOCl}_{2}$",
      "$\\mathrm{Ca}(\\mathrm{OCl})_{2}$"
    ],
    3,
    "AIPMT 1992 · Group 17 Elements Halogen Family",
    "Chlorine reacts with dry slaked lime to give bleaching powder.\n$\\mathrm{Ca}(\\mathrm{OH})_{2}+\\mathrm{Cl}_{2}\\rightarrow \\mathrm{CaOCl}_{2}+\\mathrm{H}_{2}\\mathrm{O}$\nBleaching powder is written as $\\mathrm{CaOCl}_{2}$, i.e. $\\mathrm{Ca}(\\mathrm{OCl})\\mathrm{Cl}$; $\\mathrm{Ca}(\\mathrm{ClO}_{2})_{2}$ is calcium chlorite and $\\mathrm{CaCl}_{2}$ alone is not the main product."
  ],
  [
    "In the manufacture of bromine from sea water, the mother liquor containing bromides is treated with",
    [
      "carbon dioxide",
      "chlorine",
      "iodine",
      "sulphur dioxide."
    ],
    2,
    "AIPMT 1992 · Group 17 Elements Halogen Family",
    "The $\\mathrm{Br}^{-}$ ions must be oxidised to $\\mathrm{Br}_{2}$ by an oxidant stronger than bromine.\nChlorine is a stronger oxidising agent: $2\\mathrm{Br}^{-}+\\mathrm{Cl}_{2}\\rightarrow \\mathrm{Br}_{2}+2\\mathrm{Cl}^{-}$; the liberated bromine is then removed with a stream of air.\n$\\mathrm{CO}_{2}$ is not an oxidant, $\\mathrm{I}_{2}$ is weaker than $\\mathrm{Br}_{2}$, and $\\mathrm{SO}_{2}$ is a reducing agent."
  ],
  [
    "Which would quickly absorb oxygen?",
    [
      "Alkaline solution of pyrogallol",
      "Conc. $\\mathrm{H}_{2}\\mathrm{SO}_{4}$",
      "Lime water",
      "Alkaline solution of $\\mathrm{CuSO}_{4}$."
    ],
    1,
    "AIPMT 1991 · Group 16 Elements Oxygen Family",
    "Pyrogallol (1,2,3-trihydroxybenzene) in alkaline solution is a strong reducing agent and is rapidly oxidised by $\\mathrm{O}_{2}$, so it absorbs oxygen quickly (used to remove $\\mathrm{O}_{2}$ in gas analysis).\nConc. $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ absorbs water, lime water absorbs $\\mathrm{CO}_{2}$, and alkaline $\\mathrm{CuSO}_{4}$ does not take up oxygen."
  ],
  [
    "Oleum is",
    [
      "castor oil",
      "oil of vitriol",
      "fuming $\\mathrm{H}_{2}\\mathrm{SO}_{4}$",
      "none of these."
    ],
    3,
    "AIPMT 1991 · Group 16 Elements Oxygen Family",
    "In the contact process $\\mathrm{SO}_{3}$ is absorbed in conc. $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ to give oleum (pyrosulphuric acid): $\\mathrm{SO}_{3}+\\mathrm{H}_{2}\\mathrm{SO}_{4}\\rightarrow \\mathrm{H}_{2}\\mathrm{S}_{2}\\mathrm{O}_{7}$.\nIt gives off $\\mathrm{SO}_{3}$ fumes in air, hence the name fuming sulphuric acid.\nOil of vitriol is concentrated $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ itself, and castor oil is a vegetable oil."
  ],
  [
    "$\\mathrm{P}_{2}\\mathrm{O}_{5}$ is heated with water to give",
    [
      "hypophosphorous acid",
      "phosphorous acid",
      "hypophosphoric acid",
      "orthophosphoric acid."
    ],
    4,
    "AIPMT 1991 · Group 15 Elements Nitrogen Family",
    "In $\\mathrm{P}_{2}\\mathrm{O}_{5}$ ($\\mathrm{P}_{4}\\mathrm{O}_{10}$) phosphorus is in the $+5$ state, so its hydration gives an acid of P(+5).\nWith cold water it first forms metaphosphoric acid, which on heating with water changes to orthophosphoric acid: $\\mathrm{P}_{4}\\mathrm{O}_{10}+6\\mathrm{H}_{2}\\mathrm{O}\\rightarrow 4\\mathrm{H}_{3}\\mathrm{PO}_{4}$.\nHypophosphorous ($+1$), phosphorous ($+3$) and hypophosphoric ($+4$) acids contain P in lower oxidation states."
  ],
  [
    "Basicity of orthophosphoric acid is",
    [
      "2",
      "3",
      "4",
      "5"
    ],
    2,
    "AIPMT 1991 · Group 15 Elements Nitrogen Family",
    "Orthophosphoric acid, $\\mathrm{H}_{3}\\mathrm{PO}_{4}=\\mathrm{OP}(\\mathrm{OH})_{3}$, has three P–OH groups and no P–H bond.\nAll three H atoms are ionisable, so its basicity is 3 (it forms $\\mathrm{NaH}_{2}\\mathrm{PO}_{4}$, $\\mathrm{Na}_{2}\\mathrm{HPO}_{4}$ and $\\mathrm{Na}_{3}\\mathrm{PO}_{4}$)."
  ],
  [
    "$\\mathrm{PCl}_{3}$ reacts with water to form",
    [
      "$\\mathrm{PH}_{3}$",
      "$\\mathrm{H}_{3}\\mathrm{PO}_{3}$, $\\mathrm{HCl}$",
      "$\\mathrm{POCl}_{3}$",
      "$\\mathrm{H}_{3}\\mathrm{PO}_{4}$"
    ],
    2,
    "AIPMT 1991 · Group 15 Elements Nitrogen Family",
    "$\\mathrm{PCl}_{3}$ is hydrolysed by water: each P–Cl bond is replaced by P–OH and HCl is released.\n$\\mathrm{PCl}_{3}+3\\mathrm{H}_{2}\\mathrm{O}\\rightarrow \\mathrm{H}_{3}\\mathrm{PO}_{3}+3\\mathrm{HCl}$\nP stays in the $+3$ state, so phosphorous acid (not $\\mathrm{H}_{3}\\mathrm{PO}_{4}$) is formed."
  ],
  [
    "$\\mathrm{PH}_{4}\\mathrm{I}+\\mathrm{NaOH}$ forms",
    [
      "$\\mathrm{PH}_{3}$",
      "$\\mathrm{NH}_{3}$",
      "$\\mathrm{P}_{4}\\mathrm{O}_{6}$",
      "$\\mathrm{P}_{4}\\mathrm{O}_{10}$"
    ],
    1,
    "AIPMT 1991 · Group 15 Elements Nitrogen Family",
    "Phosphonium iodide is a salt of the weak base $\\mathrm{PH}_{3}$; a strong alkali sets the base free (just as $\\mathrm{NH}_{4}\\mathrm{Cl}$ + NaOH gives $\\mathrm{NH}_{3}$).\n$\\mathrm{PH}_{4}\\mathrm{I}+\\mathrm{NaOH}\\rightarrow \\mathrm{PH}_{3}+\\mathrm{NaI}+\\mathrm{H}_{2}\\mathrm{O}$\nThis reaction gives pure phosphine."
  ],
  [
    "Pure nitrogen is prepared in the laboratory by heating a mixture of",
    [
      "$\\mathrm{NH}_{4}\\mathrm{OH}+\\mathrm{NaCl}$",
      "$\\mathrm{NH}_{4}\\mathrm{NO}_{3}+\\mathrm{NaCl}$",
      "$\\mathrm{NH}_{4}\\mathrm{Cl}+\\mathrm{NaOH}$",
      "$\\mathrm{NH}_{4}\\mathrm{Cl}+\\mathrm{NaNO}_{2}$."
    ],
    4,
    "AIPMT 1991 · Group 15 Elements Nitrogen Family",
    "In the laboratory, $\\mathrm{N}_{2}$ is made by warming an aqueous mixture of ammonium chloride and sodium nitrite.\n$\\mathrm{NH}_{4}\\mathrm{Cl}+\\mathrm{NaNO}_{2}\\rightarrow \\mathrm{N}_{2}+2\\mathrm{H}_{2}\\mathrm{O}+\\mathrm{NaCl}$ (through $\\mathrm{NH}_{4}\\mathrm{NO}_{2}$, which decomposes).\n$\\mathrm{NH}_{4}\\mathrm{Cl}$ + NaOH gives $\\mathrm{NH}_{3}$, $\\mathrm{NH}_{4}\\mathrm{NO}_{3}$ on heating gives $\\mathrm{N}_{2}\\mathrm{O}$, and $\\mathrm{NH}_{4}\\mathrm{OH}$ + NaCl gives no nitrogen."
  ],
  [
    "The bleaching action of chlorine is due to",
    [
      "reduction",
      "hydrogenation",
      "chlorination",
      "oxidation."
    ],
    4,
    "AIPMT 1991 · Group 17 Elements Halogen Family",
    "In the presence of moisture, chlorine forms hypochlorous acid, which gives nascent oxygen.\n$\\mathrm{Cl}_{2}+\\mathrm{H}_{2}\\mathrm{O}\\rightarrow \\mathrm{HCl}+\\mathrm{HOCl}$; $\\mathrm{HOCl}\\rightarrow \\mathrm{HCl}+[\\mathrm{O}]$\nThe nascent oxygen oxidises coloured matter to colourless products, so the bleaching is due to oxidation (and is permanent)."
  ],
  [
    "Which of the following statement is not correct for nitrogen?",
    [
      "Its electronegativity is very high.",
      "$d$-orbitals are available for bonding.",
      "It is a typical non-metal.",
      "Its molecular size is small."
    ],
    2,
    "AIPMT 1990 · Group 15 Elements Nitrogen Family",
    "N is a second-period element ($1s^{2}\\ 2s^{2}\\ 2p^{3}$); its valence shell ($n=2$) has no d subshell.\nSo d-orbitals are not available for bonding, which is why N cannot expand its covalency beyond 4.\nThe other statements are true: N is highly electronegative (3.0), a typical non-metal, and $\\mathrm{N}_{2}$ is a small molecule."
  ],
  [
    "Which of the following compound does not exist?",
    [
      "$\\mathrm{NCl}_{5}$",
      "$\\mathrm{AsF}_{5}$",
      "$\\mathrm{SbCl}_{5}$",
      "$\\mathrm{PF}_{5}$"
    ],
    1,
    "AIPMT 1989 · Group 15 Elements Nitrogen Family",
    "A pentahalide needs the central atom to expand its octet using d orbitals ($sp^{3}d$ hybridisation).\nN has no d orbitals in its valence shell ($n=2$), so $\\mathrm{NCl}_{5}$ cannot form.\nAs, Sb and P have vacant d orbitals, so $\\mathrm{AsF}_{5}$, $\\mathrm{SbCl}_{5}$ and $\\mathrm{PF}_{5}$ exist."
  ],
  [
    "Each of the following is true for white and red phosphorus except that they",
    [
      "are both soluble in $\\mathrm{CS}_{2}$",
      "can be oxidised by heating in air",
      "consist of the same kind of atoms",
      "can be converted into one another."
    ],
    1,
    "AIPMT 1989 · Group 15 Elements Nitrogen Family",
    "White phosphorus consists of discrete $\\mathrm{P}_{4}$ molecules and dissolves in $\\mathrm{CS}_{2}$; red phosphorus is polymeric (chains of $\\mathrm{P}_{4}$ units) and is insoluble in $\\mathrm{CS}_{2}$.\nBoth are allotropes of the same element, both burn in air to give oxides of phosphorus, and each can be converted into the other (white P gives red P on heating at about 573 K).\nSo statement 1 is the exception."
  ],
  [
    "When orthophosphoric acid is heated to $600\\ ^{\\circ }\\mathrm{C}$, the product formed is",
    [
      "$\\mathrm{PH}_{3}$",
      "$\\mathrm{P}_{2}\\mathrm{O}_{5}$",
      "$\\mathrm{H}_{3}\\mathrm{PO}_{3}$",
      "$\\mathrm{HPO}_{3}$"
    ],
    4,
    "AIPMT 1989 · Group 15 Elements Nitrogen Family",
    "On heating, $\\mathrm{H}_{3}\\mathrm{PO}_{4}$ loses water step by step.\nAt about $250\\ ^{\\circ }\\mathrm{C}$: $2\\mathrm{H}_{3}\\mathrm{PO}_{4}\\rightarrow \\mathrm{H}_{4}\\mathrm{P}_{2}\\mathrm{O}_{7}+\\mathrm{H}_{2}\\mathrm{O}$ (pyrophosphoric acid).\nAt about $600\\ ^{\\circ }\\mathrm{C}$ (red heat): $\\mathrm{H}_{3}\\mathrm{PO}_{4}\\rightarrow \\mathrm{HPO}_{3}+\\mathrm{H}_{2}\\mathrm{O}$ (metaphosphoric acid).\nP stays in the $+5$ state, so $\\mathrm{PH}_{3}$ and $\\mathrm{H}_{3}\\mathrm{PO}_{3}$ cannot form, and heating alone does not dehydrate $\\mathrm{HPO}_{3}$ to $\\mathrm{P}_{2}\\mathrm{O}_{5}$."
  ],
  [
    "Which one has the lowest boiling point?",
    [
      "$\\mathrm{NH}_{3}$",
      "$\\mathrm{PH}_{3}$",
      "$\\mathrm{AsH}_{3}$",
      "$\\mathrm{SbH}_{3}$"
    ],
    2,
    "AIPMT 1989 · Group 15 Elements Nitrogen Family",
    "$\\mathrm{NH}_{3}$ has a relatively high boiling point (239 K) because of hydrogen bonding.\nFrom $\\mathrm{PH}_{3}$ to $\\mathrm{SbH}_{3}$ there is no hydrogen bonding, and the boiling point rises with molar mass (van der Waals forces): $\\mathrm{PH}_{3}$ 185 K, $\\mathrm{AsH}_{3}$ 211 K, $\\mathrm{SbH}_{3}$ 255 K.\nSo $\\mathrm{PH}_{3}$ has the lowest boiling point."
  ],
  [
    "Oxygen will directly react with each of the following elements except",
    [
      "P",
      "Cl",
      "Na",
      "S"
    ],
    2,
    "AIPMT 1989 · Group 16 Elements Oxygen Family",
    "Dioxygen combines directly with most metals and non-metals: $\\mathrm{P}_{4}+5\\mathrm{O}_{2}\\rightarrow \\mathrm{P}_{4}\\mathrm{O}_{10}$, $4\\mathrm{Na}+\\mathrm{O}_{2}\\rightarrow 2\\mathrm{Na}_{2}\\mathrm{O}$, $\\mathrm{S}+\\mathrm{O}_{2}\\rightarrow \\mathrm{SO}_{2}$.\nHalogens do not combine directly with $\\mathrm{O}_{2}$; the oxides of chlorine are made only by indirect methods.\nSo chlorine is the exception."
  ],
  [
    "The gases respectively absorbed by alkaline pyrogallol and oil of cinnamon are",
    [
      "$\\mathrm{O}_{3}$, $\\mathrm{CH}_{4}$",
      "$\\mathrm{O}_{2}$, $\\mathrm{O}_{3}$",
      "$\\mathrm{SO}_{2}$, $\\mathrm{CH}_{4}$",
      "$\\mathrm{N}_{2}\\mathrm{O}$, $\\mathrm{O}_{3}$."
    ],
    2,
    "AIPMT 1989 · Group 16 Elements Oxygen Family",
    "Alkaline pyrogallol is easily oxidised and absorbs dioxygen (it is used to remove $\\mathrm{O}_{2}$ in gas analysis).\nEssential oils such as oil of cinnamon and turpentine oil absorb ozone.\nSo the gases are $\\mathrm{O}_{2}$ and $\\mathrm{O}_{3}$ respectively."
  ],
  [
    "It is possible to obtain oxygen from air by fractional distillation because",
    [
      "oxygen is in a different group of the periodic table from nitrogen",
      "oxygen is more reactive than nitrogen",
      "oxygen has higher b.p. than nitrogen",
      "oxygen has a lower density than nitrogen."
    ],
    3,
    "AIPMT 1989 · Group 16 Elements Oxygen Family",
    "Fractional distillation separates the components of a liquid mixture by their boiling points.\nWhen liquid air is warmed, $\\mathrm{N}_{2}$ (b.p. 77 K) boils off first and $\\mathrm{O}_{2}$ (b.p. 90 K) is left behind.\nThe method works because $\\mathrm{O}_{2}$ has a higher boiling point than $\\mathrm{N}_{2}$; group, reactivity and density do not matter ($\\mathrm{O}_{2}$ is in fact denser)."
  ],
  [
    "Bleaching powder reacts with a few drops of conc. HCl to give",
    [
      "chlorine",
      "hypochlorous acid",
      "calcium oxide",
      "oxygen."
    ],
    1,
    "AIPMT 1989 · Group 17 Elements Halogen Family",
    "Acids liberate chlorine from bleaching powder (its \"available chlorine\").\n$\\mathrm{CaOCl}_{2}+2\\mathrm{HCl}\\rightarrow \\mathrm{CaCl}_{2}+\\mathrm{H}_{2}\\mathrm{O}+\\mathrm{Cl}_{2}$\nAny HOCl formed reacts at once with HCl ($\\mathrm{HOCl}+\\mathrm{HCl}\\rightarrow \\mathrm{Cl}_{2}+\\mathrm{H}_{2}\\mathrm{O}$), so the gas given off is chlorine; CaO and $\\mathrm{O}_{2}$ are not formed."
  ],
  [
    "Which of the following is a nitric acid anhydride?",
    [
      "NO",
      "$\\mathrm{NO}_{2}$",
      "$\\mathrm{N}_{2}\\mathrm{O}_{5}$",
      "$\\mathrm{N}_{2}\\mathrm{O}_{3}$"
    ],
    3,
    "AIPMT 1988 · Group 15 Elements Nitrogen Family",
    "The anhydride of an acid is the oxide that gives the acid with water, the element keeping the same oxidation state.\nN is $+5$ in $\\mathrm{HNO}_{3}$, and $\\mathrm{N}_{2}\\mathrm{O}_{5}$ is the oxide of N(+5): $\\mathrm{N}_{2}\\mathrm{O}_{5}+\\mathrm{H}_{2}\\mathrm{O}\\rightarrow 2\\mathrm{HNO}_{3}$.\n$\\mathrm{N}_{2}\\mathrm{O}_{3}$ is the anhydride of $\\mathrm{HNO}_{2}$ (+3), NO is a neutral oxide, and $\\mathrm{NO}_{2}$ is a mixed anhydride (gives $\\mathrm{HNO}_{2}$ and $\\mathrm{HNO}_{3}$)."
  ],
  [
    "Bleaching powder is obtained by the action of chlorine gas and",
    [
      "dilute solution of $\\mathrm{Ca}(\\mathrm{OH})_{2}$",
      "concentrated solution of $\\mathrm{Ca}(\\mathrm{OH})_{2}$",
      "dry CaO",
      "dry slaked lime."
    ],
    4,
    "AIPMT 1988 · Group 17 Elements Halogen Family",
    "Bleaching powder is made by passing chlorine over dry slaked lime, $\\mathrm{Ca}(\\mathrm{OH})_{2}$.\n$\\mathrm{Ca}(\\mathrm{OH})_{2}+\\mathrm{Cl}_{2}\\rightarrow \\mathrm{CaOCl}_{2}+\\mathrm{H}_{2}\\mathrm{O}$\nWith a solution of $\\mathrm{Ca}(\\mathrm{OH})_{2}$, chlorine gives a hypochlorite solution (cold) or chlorate (hot), not solid bleaching powder; dry quicklime, CaO, does not give it."
  ]
];

export const chem21Pyqs: Question[] = buildChapterPyqs('chem-ch21', RAW_PYQS);
