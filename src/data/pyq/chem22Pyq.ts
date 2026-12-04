import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "The lanthanide ion having four unpaired electrons is (Given : Atomic numbers of $\\mathrm{Ce}=58,\\mathrm{Nd}=60,\\ \\mathrm{Tb}=65$ and $\\mathrm{Ho}=67$ )",
    [
      "$\\mathrm{Ho}^{3+}$",
      "$\\mathrm{Nd}^{3+}$",
      "$\\mathrm{Ce}^{3+}$",
      "$\\mathrm{Tb}^{3+}$"
    ],
    1,
    "RE-NEET 2026 · Inner Transition Elements Lanthanoids And Actinoids",
    "$\\text{ The outermost electronic configuration is }$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0ff6d/88efb352-e6e0-4294-8e75-5564ca8f20d1/4c8bdc50-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0ff6e.png]]\n\n$\\mathrm{Nd}^{3+}4f^{3}3$ unpaired electrons\n$\\mathrm{Ce}^{3+}4f^{1}1$ unpaired electron\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0ffhv/c56e2949-f54a-488b-b0f2-07dd10d0736c/4ccb0830-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0ffhw.png]]"
  ],
  [
    "The green paramagnetic species formed by heating $\\mathrm{KMnO}_{4}$ at 513 K is",
    [
      "$\\mathrm{KO}_{2}$",
      "$\\mathrm{K}_{2}\\mathrm{MnO}_{4}$",
      "$\\mathrm{Mn}_{3}\\mathrm{O}_{4}$",
      "MnO"
    ],
    2,
    "RE-NEET 2026 · Important Compounds Of Transition Elements",
    "$2\\mathrm{KMnO}_{4}\\rightarrow \\ \\mathrm{K}_{2}\\mathrm{MnO}_{4}+\\mathrm{MnO}_{2}+\\mathrm{O}_{2}$\n$\\mathrm{K}_{2}\\mathrm{MnO}_{4}$ will form on heating $\\mathrm{KMnO}_{4}$ which has green colour."
  ],
  [
    "Given below are two statements: One is labelled as Assertion A and the other is labelled as Reason R.\nAssertion A: Generally, $3d$ transition metals have high melting points.\nReason R: Involvement of $3d$-electrons in addition to $4s$-electrons in the interatomic metallic bonding.\nIn light of the above statements, choose the most appropriate answer from the options given below:",
    [
      "$\\mathbf{A}$ is not correct but $\\mathbf{R}$ is correct",
      "Both $\\mathbf{A}$ and $\\mathbf{R}$ are correct and $\\mathbf{R}$ is the correct explanation of $\\mathbf{A}$",
      "Both $\\mathbf{A}$ and $\\mathbf{R}$ are correct and $\\mathbf{R}$ is NOT the correct explanation of $\\mathbf{A}$",
      "$\\mathbf{A}$ is correct but $\\mathbf{R}$ is not correct."
    ],
    2,
    "RE-NEET 2026 · Properties Of Transition Elements",
    "The melting points of 3d transition metals are generally high. This is attributed to the involvement of greater number of electrons from ( $n-1$ ) $d$ in addition to the $ns$ electrons in the interatomic metallic bonding."
  ],
  [
    "$\\text{ Match List I with List II : }$\n\n[[TABLE]]\n[[TH]]List I (Transition metal/compound/ complex) || List II (Catalytic Role)\nA. || $\\mathrm{V}_{2}\\mathrm{O}_{5}$ || I. || Preparation of ammonia from $\\mathrm{N}_{2}/\\mathrm{H}_{2}$ mixture\nB. || Fe || II. || Polymerisation of alkynes\nC. || $\\mathrm{PdCl}_{2}$ || III. || Preparation of $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ and $\\mathrm{SO}_{2}$\nD. || Ni complex || IV. || Oxidation of ethyne to ethanal\n[[/TABLE]]\nChoose the correct answer from the options given below.",
    [
      "A-III, B-IV, C-I, D-II",
      "A-IV, B-I, C-III, D-II",
      "A-II, B-I, C-IV, D-III",
      "A-III, B-I, C-IV, D-II"
    ],
    4,
    "NEET 2026 · Important Compounds Of Transition Elements",
    "(A) $\\mathrm{V}_{2}\\mathrm{O}_{5}\\rightarrow$ Catalyses the oxidation of $\\mathrm{SO}_{2}$ into $\\mathrm{SO}_{3}$ in the manufacture of $\\mathrm{H}_{2}\\mathrm{SO}_{4}$. (III)\n(B) $\\mathrm{Fe}\\rightarrow$ Act as catalysts in preparation of ammonia from $\\mathrm{N}_{2}/\\mathrm{H}_{2}$ mixture. (I)\n(C) $\\mathrm{PdCl}_{2}\\rightarrow$ Oxidation of ethyne to ethanal. (IV)\n(D) Ni complex → Polymerisation of alkynes. (II)\n$\\mathrm{A}\\rightarrow \\mathrm{III},\\mathrm{B}\\rightarrow \\mathrm{I},\\mathrm{C}\\rightarrow \\mathrm{IV},\\mathrm{D}\\rightarrow \\mathrm{II}$"
  ],
  [
    "Although +3 oxidation state is most common in lanthanoids, cerium still shows +4 oxidation state because:",
    [
      "After losing one more electron, it acquires $4f^{14}$ electronic configuration.",
      "Its nearest inert gas is Radon.",
      "Its atomic number is 61 .",
      "After losing one more electron, it acquires $4f^{0}$ electronic configuration."
    ],
    4,
    "NEET 2026 · Inner Transition Elements Lanthanoids And Actinoids",
    "Although +3 oxidation state is most common in lanthanoids, cerium still shows +4 oxidation state because after losing one more electron it acquires $4f^{\\circ }$ electronic configuration."
  ],
  [
    "The calculated 'spin-only' magnetic moment $\\mathrm{Ti}^{2+}(3\\ \\mathrm{d}^{2})$ is :",
    [
      "5.92 BM",
      "3.87 BM",
      "2.84 BM",
      "4.90 BM"
    ],
    3,
    "NEET 2026 · Properties Of Transition Elements",
    "The formula for the spin-only magnetic moment is given by:\n$\\mu =\\sqrt{n(n+2)}\\ \\text{B.M.}$\nHere, $n$ = number of unpaired electrons.\nFor $\\mathrm{Ti}^{2+}$, the electronic configuration is:\n$\\mathrm{Ti}^{2+}:[\\mathrm{Ar}]\\ 4s^{0}\\ 3d^{2}$\nIn the $3d^{2}$ configuration, there are 2 unpaired electrons, so $n=2$.\nSubstituting in the formula:\n$\\mu =\\sqrt{2(2+2)}$\n\n$\\mu =\\sqrt{8}=2.84\\ \\mathrm{B}.\\mathrm{M}.$\nTherefore, the spin-only magnetic moment of $\\mathrm{Ti}^{2+}$ is $2.84\\ \\mathrm{B}.\\mathrm{M}.$."
  ],
  [
    "Match List - I with List - II.\n\n[[TABLE]]\n[[TH]] || List - I || || List - II\nA || Haber process || I || Fe catalyst\nB || Wacker oxidation || II || $\\mathrm{PdCl}_{2}$\nC || Wilkinson catalyst || III || $[(\\mathrm{PPh}_{3})_{3}\\mathrm{RhCl}]$\nD || Ziegler catalyst || IV || $\\mathrm{TiCl}_{4}$ with $\\mathrm{Al}(\\mathrm{CH}_{3})_{3}$\n[[/TABLE]]\n\nChoose the correct answer from the options given below :",
    [
      "A-I, B-II, C-III, D-IV",
      "A-I, B-IV, C-III, D-II",
      "A-I, B-II, C-IV, D-III",
      "A-II, B-III, C-I, D-IV"
    ],
    1,
    "NEET 2025 · Important Compounds Of Transition Elements",
    "[[TABLE]]\n[[TH]] || Process || || Catalyst used\nA || Haber process || I || Fe catalyst\nB || Wacker oxidation || II || $\\mathrm{PdCl}_{2}$\nC || Wilkinson catalyst || III || $[(\\mathrm{PPh}_{3})_{3}\\mathrm{RhCl}]$\nD || Ziegler catalyst || IV || $\\mathrm{TiCl}_{4}$ with $\\mathrm{Al}(\\mathrm{CH}_{3})_{3}$\n[[/TABLE]]"
  ],
  [
    "Given below are two statements :\nStatement I: Ferromagnetism is considered as an extreme form of paramagnetism.\nStatement II : The number of unpaired electrons in a $\\mathrm{Cr}^{2+}$ ion $(\\mathrm{Z}=24)$ is the same as that of a $\\mathrm{Nd}^{3+}$ ion $(\\mathrm{Z}=60)$.\nIn the light of the above statements, choose the correct answer from the options given below :",
    [
      "Statement I is true but Statement II is false",
      "Statement I is false but Statement II is true",
      "Both Statement I and Statement II are true",
      "Both Statement I and Statement II are false"
    ],
    1,
    "NEET 2025 · Properties Of Transition Elements",
    "Substances that are strongly attracted in an applied magnetic field are known as ferromagnetic. Ferromagnetism is, in fact, considered as an extreme form of paramagnetism. Therefore, Statement I is correct.\nFor the ion $\\mathrm{Cr}^{2+}$, the electronic configuration is $3d^{4}\\ 4s^{0}$, resulting in 4 unpaired electrons.\nFor the ion $\\mathrm{Nd}^{3+}$, the electronic configuration is $4f^{3}\\ 6s^{0}$, resulting in 3 unpaired electrons.\nHence, Statement II is incorrect."
  ],
  [
    "Which of the following pairs of ions will have same spin only magnetic moment values within the pair?\nA. $\\mathrm{Zn}^{2+},\\mathrm{Ti}^{2+}$\nB. $\\mathrm{Cr}^{2+},\\mathrm{Fe}^{2+}$\nC. $\\mathrm{Ti}^{3+},\\mathrm{Cu}^{2+}$\nD. $\\mathrm{V}^{2+},\\mathrm{Cu}^{+}$\nChoose the correct answer from the options given below :",
    [
      "C and D only",
      "A and D only",
      "A and B only",
      "B and C only"
    ],
    4,
    "NEET 2024 (Re-Examination) · Properties Of Transition Elements",
    "Magnetic moment $\\mu =\\sqrt{n(n+2)}BM$\n$\\mathrm{n}\\Rightarrow$ Number of unpaired electrons\n\n[[TABLE]]\n[[TH]]Ion || n || $\\mu$(BM)\nZn${}^{2+}$ || 0 || 0\nTi${}^{2+}$ || 2 || $\\sqrt{8}$\nCr${}^{2+}$ || 4 || $\\sqrt{24}$\nFe${}^{2+}$ || 4 || $\\sqrt{24}$\nTi${}^{3+}$ || 1 || $\\sqrt{3}$\nCu${}^{2+}$ || 1 || $\\sqrt{3}$\nV${}^{2+}$ || 3 || $\\sqrt{15}$\nCu${}^{+}$ || 0 || 0\n[[/TABLE]]\n\nHence (Cr${}^{2+}$, Fe${}^{2+}$) and (Ti${}^{3+}$, Cu${}^{2+}$) are the pair of same magnetic moment."
  ],
  [
    "Which of the following set of ions act as oxidising agents?",
    [
      "$\\mathrm{Ce}^{4+}$ and $\\mathrm{Tb}^{4+}$",
      "$\\mathrm{La}^{3+}$ and $\\mathrm{Lu}^{3+}$",
      "$\\mathrm{Eu}^{2+}$ and $\\mathrm{Yb}^{2+}$",
      "$\\mathrm{Eu}^{2+}$ and $\\mathrm{Tb}^{4+}$"
    ],
    1,
    "NEET 2024 (Re-Examination) · Inner Transition Elements Lanthanoids And Actinoids",
    "Most stable oxidation state of lanthanoids is +3\n$\\mathrm{Ce}^{4+}$ and $\\mathrm{Tb}^{4+}$ will get reduced easily and will be good oxidising agents."
  ],
  [
    "The UV-visible absorption bands in the spectra of lanthanoid ions are 'X', probably because of the excitation of electrons involving 'Y'. The 'X' and 'Y', respectively, are :",
    [
      "Broad and f orbitals",
      "Narrow and f orbitals",
      "Broad and d and f orbitals",
      "Narrow and d and f orbitals"
    ],
    2,
    "NEET 2024 (Re-Examination) · Inner Transition Elements Lanthanoids And Actinoids",
    "The UV-visible absorption bands in the spectra of lanthanoid ions are primarily influenced by the electronic transitions that occur within the f orbitals. Lanthanoid ions have partially filled 4f orbitals, and the transitions within these orbitals are generally quite narrow. This is because the 4f orbitals are well shielded by the outer 5s and 5p orbitals, which results in minimal interaction with the surrounding crystal field, leading to narrow absorption bands.\nTherefore, the correct answer is:\nOption B: Narrow and f orbitals"
  ],
  [
    "'Spin only' magnetic moment is same for which of the following ions?\nA. $\\mathrm{Ti}^{3+}$\nB. $\\mathrm{Cr}^{2+}$\nC. $\\mathrm{Mn}^{2+}$\nD. $\\mathrm{Fe}^{2+}$\nE. $\\mathrm{Sc}^{3+}$\nChoose the most appropriate answer from the options given below.",
    [
      "B and D only",
      "A and E only",
      "B and C only",
      "A and D only"
    ],
    1,
    "NEET 2024 · Properties Of Transition Elements",
    "[[TABLE]]\n[[TH]]Ions || No. of unpaired electrons || Configuration\nTi${}^{3+}$ || 1 || 3d${}^{1}$\n$\\mathrm{Cr}^{2+}$ || 4 || $3d^{4}$\n$\\mathrm{Mn}^{2+}$ || 5 || $3d^{5}$\n$\\mathrm{Fe}^{2+}$ || 4 || $3d^{6}$\n$\\mathrm{Sc}^{3+}$ || 0 || $3d^{0}$\n[[/TABLE]]\n\nSpin only magnetic moment is given by $\\sqrt{n(n+2)}\\mathrm{BM}$\n$\\therefore \\mathrm{Cr}^{2+}$ and $\\mathrm{Fe}^{2+}$ will have same spin only magnetic moment."
  ],
  [
    "The $\\mathrm{E}^{\\circ }$ value for the $\\mathrm{Mn}^{3+}/\\mathrm{Mn}^{2+}$ couple is more positive than that of $\\mathrm{Cr}^{3+}/\\mathrm{Cr}^{2+}$ or $\\mathrm{Fe}^{3+}/\\mathrm{Fe}^{2+}$ due to change of",
    [
      "$d^{5}$ to $d^{4}$ configuration",
      "$d^{5}$ to $d^{2}$ configuration",
      "$d^{4}$ to $d^{5}$ configuration",
      "$d^{3}$ to $d^{5}$ configuration"
    ],
    3,
    "NEET 2024 · Properties Of Transition Elements",
    "$\\mathrm{E}_{\\mathrm{Mn}^{3+}/\\mathrm{Mn}^{2+}}^{0}>\\mathrm{E}_{\\mathrm{Cr}^{3+}/\\mathrm{Cr}^{2+}}^{\\circ }\\text{ or }\\mathrm{E}_{\\mathrm{Fe}^{3+}/\\mathrm{Fe}^{2+}}^{\\circ }$\nElectronic configuration of $\\mathrm{Mn}^{3+}=[\\mathrm{Ar}]3d^{4}$\nElectronic configuration of $\\mathrm{Mn}^{2+}=[\\mathrm{Ar}]3d^{5}$\nElectronic configuration of $\\mathrm{Cr}^{3+}=[\\mathrm{Ar}]3d^{3}$\nElectronic configuration of $\\mathrm{Cr}^{2+}=[\\mathrm{Ar}]3d^{4}$\nAs $\\mathrm{Mn}^{3+}$ from $d^{4}$ configuration goes to more stable $d^{5}$ configuration (Half filled), due to more exchange energy in $d^{5}$ configuration."
  ],
  [
    "The pair of lanthanoid ions which are diamagnetic is",
    [
      "$\\mathrm{Ce}^{4+}$ and $\\mathrm{Yb}^{2+}$",
      "$\\mathrm{Ce}^{3+}$ and $\\mathrm{Eu}^{2+}$",
      "$\\mathrm{Gd}^{3+}$ and $\\mathrm{Eu}^{3+}$",
      "$\\mathrm{Pm}^{3+}$ and $\\mathrm{Sm}^{3+}$"
    ],
    1,
    "NEET 2024 · Inner Transition Elements Lanthanoids And Actinoids",
    "Magnetic moment $\\mu =\\sqrt{n(n+2)}$\n$\\mathrm{n}\\rightarrow$ number of unpaired electron\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lvx87wsu/b972d702-e42b-4318-bd41-2c739e85cff6/552b7ee0-0ce6-11ef-8520-7f5af05ca34f/file-1lvx87wsv.png]]\n\nHence $\\mathrm{Ce}^{4+}$ and $\\mathrm{Yb}^{2+}$ are only diamagnetic."
  ],
  [
    "Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A) : Ionisation enthalpy increases along each series of the transition elements from left to right. However, small variations occur.\nReason (R) : There is corresponding increase in nuclear charge which accompanies the filling of electrons in the inner d-orbitals.\nIn the light of the above statements, choose the most appropriate answer from the options given below :",
    [
      "(A) is correct but (R) is not correct.",
      "(A) is not correct but (R) is correct.",
      "Both (A) and (R) are correct and (R) is the correct explanation of (A).",
      "Both (A) and (R) are correct but (R) is not the correct explanation of (A)."
    ],
    3,
    "NEET 2023 Manipur · Properties Of Transition Elements",
    "Reason is the correct explanation of Assertion."
  ],
  [
    "Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A) : Ionisation enthalpies of early actinoids are lower than for early lanthanoids.\nReason (R) : Electrons are entering 5f orbitals in actinoids which experience greater shielding from nuclear charge.\nIn the light of the above statements, choose the correct answer from the options given below :",
    [
      "(A) is true but (R) is false.",
      "(A) is false but (R) is true.",
      "Both (A) and (R) are true and (R) is the correct explanation of (A).",
      "Both (A) and (R) are true but (R) is not the correct explanation of (A)."
    ],
    3,
    "NEET 2023 Manipur · Inner Transition Elements Lanthanoids And Actinoids",
    "Early actinoids have lower ionisation enthalpies than early lanthanoids, so (A) is true.\nWhen the 5f orbitals begin to fill, they penetrate less into the inner core of electrons than 4f orbitals do. So 5f electrons are more effectively shielded from the nuclear charge than the 4f electrons of the corresponding lanthanoids. They are held less firmly and are easier to remove, so (R) is true and explains (A).\nThis does not conflict with the poor shielding power of 5f electrons. That is about how well 5f electrons screen other electrons (actinoid contraction), whereas (R) is about how strongly the 5f electrons are screened themselves."
  ],
  [
    "The stability of $\\mathrm{Cu}^{2+}$ is more than $\\mathrm{Cu}^{+}$ salts in aqueous solution due to -",
    [
      "enthalpy of atomization.",
      "hydration energy.",
      "second ionisation enthalpy.",
      "first ionisation enthalpy."
    ],
    2,
    "NEET 2023 · Properties Of Transition Elements",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu5gl0z/35dbfb79-51df-442a-aded-168703a3f75d/29b7a340-f60a-11ed-9fa4-ad2c1361782f/file-1lhu5gl10.png]]\n\n$\\mathrm{Cu}^{+2}$ is more stable than $\\mathrm{Cu}^{+1}$ because released hydration energy is more in case of $\\mathrm{Cu}^{+2}$ than $\\mathrm{Cu}^{+1}$."
  ],
  [
    "Which of the following statements are INCORRECT?\nA. All the transition metals except scandium form MO oxides which are ionic.\nB. The highest oxidation number corresponding to the group number in transition metal oxides is attained in $\\mathrm{Sc}_{2}\\mathrm{O}_{3}$ to $\\mathrm{Mn}_{2}\\mathrm{O}_{7}$.\nC. Basic character increases from $\\mathrm{V}_{2}\\mathrm{O}_{3}$ to $\\mathrm{V}_{2}\\mathrm{O}_{4}$ to $\\mathrm{V}_{2}\\mathrm{O}_{5}$.\nD. $\\mathrm{V}_{2}\\mathrm{O}_{4}$ dissolves in acids to give $\\mathrm{VO}_{4}^{3-}$ salts.\nE. $\\mathrm{CrO}$ is basic but $\\mathrm{Cr}_{2}\\mathrm{O}_{3}$ is amphoteric.\nChoose the correct answer from the options given below:",
    [
      "B and D only",
      "C and D only",
      "B and C only",
      "A and E only"
    ],
    2,
    "NEET 2023 · Important Compounds Of Transition Elements",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu6dpju/49e50aeb-a825-40fc-8fbe-e6c584736024/c2e9bfa0-f60d-11ed-9fa4-ad2c1361782f/file-1lhu6dpjv.png]]\n\n$\\mathrm{D}\\rightarrow \\mathrm{V}_{2}\\mathrm{O}_{5}$ dissolve in acid to give $\\mathrm{VO}_{4}^{-3}$ salts. This doesn't shown by $\\mathrm{V}_{2}\\mathrm{O}_{4}$"
  ],
  [
    "Decrease in size from left to right in actinoid series is greater and gradual than that in lanthanoid series due to",
    [
      "5f orbitals have greater shielding effect",
      "4f orbitals are penultimate",
      "4f orbitals have greater shielding effect",
      "5f orbitals have poor shielding effect"
    ],
    4,
    "NEET 2022 Phase 2 · Inner Transition Elements Lanthanoids And Actinoids",
    "Due to more diffused nature of 5f orbitals as compared to 4f orbitals the shielding effect of 5f is poor, resulting in the decrease in size from left to right in actinoid series which is greater and gradual than that in lanthanoid series."
  ],
  [
    "Given below are two statements :\nStatement I : Cr[[SUP:2+]] is oxidising and Mn[[SUP:3+]] is reducing in nature.\nStatement II : Sc[[SUP:3+]] compounds are repelled by the applied magnetic field.\nIn the light of the above statements, choose the most appropriate answer from the options given below :",
    [
      "Statement I is incorrect but Statement II is correct",
      "Both Statement I and Statement II are correct",
      "Both Statement I and Statement II are incorrect",
      "Statement I is correct but Statement II is incorrect"
    ],
    1,
    "NEET 2022 Phase 2 · Properties Of Transition Elements",
    "Statement I : Cr[[SUP:2+]] is reducing as its configuration changes from d[[SUP:4]] to d[[SUP:3]], the latter having a half-filled t[[SUB:2g]] level. On the other hand, the change from Mn[[SUP:3+]] to Mn[[SUP:2+]] results in the half-filled (d[[SUP:5]]) configuration which has extra stability.\nStatement II : Sc[[SUP:3+]] has zero unpaired electron, so magnetic moment is also zero. Hence, Sc[[SUP:3+]] will repelled by the applied magnetic field."
  ],
  [
    "The incorrect statement among the following is :",
    [
      "Actinoids are highly reactive metals, especially when finely divided.",
      "Actinoid contraction is greater for element to element than lanthanoid contraction.",
      "Most of the trivalent Lanthanoid ions are colorless in the solid state.",
      "Lanthanoids are good conductors of heat and electricity."
    ],
    3,
    "NEET 2021 · Inner Transition Elements Lanthanoids And Actinoids",
    "$\\cdot$ The surface area increases when\nactinoids are finely divided which results\nin exposure of more reactant molecules\nto react. Hence, rate increases and so,\nactinoids are highly reactive metals\nwhen finely divided.\n\n$\\cdot$ The shielding effect of 5f-orbitals in\nactinoids is poorer than the shielding\neffect of 4f-orbitals. So, the effective\nnuclear charge on valence electrons is\nmore in actinoids. Hence, actinoid\ncontraction is greater than lanthanoid\ncontraction.\n\n$\\cdot$ Trivalent lanthanoid ions are coloured in\nthe solid state due to presence of\nf-electrons.\n\n$\\cdot$ Lanthanoids are inner transition metals.\nSo, they are good conductors of heat\nand electricity."
  ],
  [
    "Zr (Z = 40) and Hf (Z = 72) have similar atomic and ionic radii because of :",
    [
      "Having similar chemical properties",
      "Belonging to same group",
      "Diagonal relationship",
      "Lanthanoid contraction"
    ],
    4,
    "NEET 2021 · Inner Transition Elements Lanthanoids And Actinoids",
    "$\\cdot$ Hf is a post lanthanoid element. Due to presence of4f-orbitals which have poor shielding effect, the effective nuclear charge on valence shell electrons is more which result in the decrease of the size of Hf. This effect is known as lanthanoid contraction.\n\n$\\cdot$ The almost identical radii of Zr (160 pm) and Hf (159 pm) is a consequence of the lanthanoid contraction."
  ],
  [
    "Identify the incorrect statement from the following :",
    [
      "The overall decrease in atomic and ionic radii from lanthanum to lutetium is called lanthanoid contraction.",
      "Zirconium and Hafnium have identical radii of 160 pm and 159 pm, respectively as a consequence of lanthanoid contraction.",
      "Lanthanoids reveal only +3 oxidation state.",
      "The lanthanoid ions other than the $\\mathrm{f}^{0}$ type and the $\\mathrm{f}^{14}$ type are all paramagnetic."
    ],
    3,
    "NEET 2020 Phase 2 · Inner Transition Elements Lanthanoids And Actinoids",
    "Statement (3) is incorrect: +3 is the most common state, but lanthanoids also show +2 and +4 (e.g. $\\mathrm{Eu}^{2+}$, $\\mathrm{Yb}^{2+}$, $\\mathrm{Ce}^{4+}$, $\\mathrm{Tb}^{4+}$).\n(1) is the definition of lanthanoid contraction: correct.\n(2) Because of lanthanoid contraction, Zr (160 pm) and Hf (159 pm) have almost identical radii: correct.\n(4) $\\mathrm{f}^{0}$ ions ($\\mathrm{La}^{3+}$, $\\mathrm{Ce}^{4+}$) and $\\mathrm{f}^{14}$ ions ($\\mathrm{Yb}^{2+}$, $\\mathrm{Lu}^{3+}$) have no unpaired electrons; all other lanthanoid ions have unpaired f electrons and are paramagnetic: correct."
  ],
  [
    "Match the following aspects with the respective metal.\n\n[[TABLE]]\nAspects || Metal\n(a) The metal which reveals a maximum number of oxidation states || (i) Scandium\n(b) The metal although placed in 3d block is considered not as a transition element || (ii) Copper\n(c) The metal which does not exhibit variable oxidation states || (iii) Manganese\n(d) The metal which in +1 oxidation state in aqueous solution undergoes disproportionation || (iv) Zinc\n[[/TABLE]]\n\nSelect the correct option :",
    [
      "(a)-(ii) (b)-(iv) (c)-(i) (d)-(iii)",
      "(a)-(i) (b)-(iv) (c)-(ii) (d)-(iii)",
      "(a)-(iii) (b)-(iv) (c)-(i) (d)-(ii)",
      "(a)-(iii) (b)-(i) (c)-(iv) (d)-(ii)"
    ],
    3,
    "NEET 2020 Phase 2 · Properties Of Transition Elements",
    "(a) Manganese shows the largest number of oxidation states in the 3d series (+2 to +7): (a)-(iii).\n(b) Zinc has a completely filled 3d¹⁰ configuration in the atom and in $\\mathrm{Zn}^{2+}$, so it is not regarded as a transition element: (b)-(iv).\n(c) Scandium shows only the +3 oxidation state: (c)-(i).\n(d) $\\mathrm{Cu}^{+}$ disproportionates in water, $2\\mathrm{Cu}^{+}(\\mathrm{aq})\\rightarrow \\mathrm{Cu}^{2+}(\\mathrm{aq})+\\mathrm{Cu}(\\mathrm{s})$, because $\\mathrm{Cu}^{2+}$ has a much larger hydration enthalpy: (d)-(ii)."
  ],
  [
    "Identify the incorrect statement.",
    [
      "The transition metals and their compounds are known for their catalytic activity due to their ability to adopt multiple oxidation states and to form complexes.",
      "Interstitial compounds are those that are formed when small atoms like H, C or N are trapped inside the crystal lattices of metals.",
      "The oxidation states of chromium in CrO[[SUB:4]][[SUP:2-]] and Cr[[SUB:2]]O[[SUB:7]][[SUP:2-]] are not the same.",
      "Cr[[SUP:2+]] (d[[SUP:4]]) is a stronger reducing agent than Fe[[SUP:2+]] (d[[SUP:6]]) in water."
    ],
    3,
    "NEET 2020 Phase 1 · Properties Of Transition Elements",
    "Oxidation state of Cr in CrO[[SUB:4]][[SUP:2-]] and Cr[[SUB:2]]O[[SUB:7]][[SUP:2-]] is + 6."
  ],
  [
    "Match the catalyst with the process\n\n[[TABLE]]\nCatalyst || Process\n(i) $\\mathrm{V}_{2}\\mathrm{O}_{5}$ || (a) The oxidation of ethyne to ethanal\n(ii) $\\mathrm{TiCl}_{4}+\\mathrm{Al}(\\mathrm{CH}_{3})_{3}$ || (b) Polymerisation of alkynes\n(iii) $\\mathrm{PdCl}_{2}$ || (c) Oxidation of $\\mathrm{SO}_{2}$ in the manufacture of $\\mathrm{H}_{2}\\mathrm{SO}_{4}$\n(iv) Nickel complexes || (d) Polymerisation of ethylene\n[[/TABLE]]\n\nWhich of the following is the correct option?",
    [
      "(i)-(c), (ii)-(a), (iii)-(d), (iv)-(b)",
      "(i)-(c), (ii)-(d), (iii)-(a), (iv)-(b)",
      "(i)-(a), (ii)-(b), (iii)-(c), (iv)-(d)",
      "(i)-(a), (ii)-(c), (iii)-(b), (iv)-(d)"
    ],
    2,
    "NEET 2019 (Odisha) · Properties Of Transition Elements",
    "$\\mathrm{V}_{2}\\mathrm{O}_{5}$ catalyses $2\\mathrm{SO}_{2}+\\mathrm{O}_{2}\\rightarrow 2\\mathrm{SO}_{3}$ in the contact process for $\\mathrm{H}_{2}\\mathrm{SO}_{4}$: (i)-(c).\n$\\mathrm{TiCl}_{4}+\\mathrm{Al}(\\mathrm{CH}_{3})_{3}$ (Ziegler catalyst) is used to polymerise ethylene to polythene: (ii)-(d).\n$\\mathrm{PdCl}_{2}$ catalyses the oxidation to ethanal in the Wacker process: (iii)-(a).\nNickel complexes catalyse the polymerisation of alkynes: (iv)-(b)."
  ],
  [
    "When neutral or faintly alkaline $\\mathrm{KMnO}_{4}$ is treated with potassium iodide, iodide ion is converted into ‘X’. ‘X’ is",
    [
      "$\\mathrm{IO}^{-}$",
      "$\\mathrm{I}_{2}$",
      "$\\mathrm{IO}_{4}^{-}$",
      "$\\mathrm{IO}_{3}^{-}$"
    ],
    4,
    "NEET 2019 (Odisha) · Important Compounds Of Transition Elements",
    "In neutral or faintly alkaline medium $\\mathrm{MnO}_{4}^{-}$ is reduced to $\\mathrm{MnO}_{2}$ (3 electrons gained per Mn).\nIodide is oxidised to iodate (I: $-1\\rightarrow +5$): $2\\mathrm{MnO}_{4}^{-}+\\mathrm{H}_{2}\\mathrm{O}+\\mathrm{I}^{-}\\rightarrow 2\\mathrm{MnO}_{2}+2\\mathrm{OH}^{-}+\\mathrm{IO}_{3}^{-}$.\nSo X is $\\mathrm{IO}_{3}^{-}$; $\\mathrm{I}_{2}$ is the product only in acidic medium."
  ],
  [
    "The manganate and permanganate ions are tetrahedral due to :",
    [
      "The $\\pi$-bonding involves overlap of p-orbitals of oxygen with p-orbtials of manganese",
      "The $\\pi$-bonding involves overlap of d-orbitals of oxygen with d-orbitals of manganese",
      "The $\\pi$-bonding involves overlap of p-orbitals of oxygen with d-orbitals of manganese",
      "There is no $\\pi$-bonding"
    ],
    3,
    "NEET 2019 · Important Compounds Of Transition Elements",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkkaakaeg4/e16a9bbb-2838-47fc-b30f-c580a4fc6bf6/2c6f7640-97f7-11ea-aedc-f1c8d8e0194b/file-1qpqahkkaakaeg5-483w.jpg]]"
  ],
  [
    "Which one of the following ions exhibits d-d\ntransition and paramagnetism as well?",
    [
      "CrO[[SUB:4]][[SUP:2-]]",
      "Cr[[SUB:2]]O[[SUB:7]][[SUP:2–]]",
      "MnO[[SUB:4]][[SUP:-]]",
      "MnO[[SUB:4]][[SUP:2-]]"
    ],
    4,
    "NEET 2018 · Properties Of Transition Elements",
    "In CrO[[SUB:4]][[SUP:2-]] Cr[[SUP:+6]] (n = 0) diamagnetic\n\nIn Cr[[SUB:2]]O[[SUB:7]][[SUP:2–]] Cr[[SUP:+6]] (n = 0) diamagnetic\n\nIn MnO[[SUB:4]][[SUP:-]] Mn[[SUP:+7]] (n = 0) diamagnetic\n\nIn MnO[[SUB:4]][[SUP:2-]] Mn[[SUP:+6]] (n = 1) paramagnetic\n\nIn MnO[[SUB:4]][[SUP:2-]], one unpaired electron(n) is present in\nd-orbital so, d-d transition is possible."
  ],
  [
    "Match the metal ions given in Column I with\nthe spin magnetic moments of the ions given\nin Column II and assign the correct code :\n\n[[TABLE]]\n[[TH]]Column - I || Column - II\nA. Co[[SUP:3+]] || (i) $\\sqrt{8}$ B.M.\nB. Cr[[SUP:3+]] || (ii) $\\sqrt{35}$ B.M.\nC. Fe[[SUP:3+]] || (iii) $\\sqrt{3}$ B.M.\nD. Ni[[SUP:2+]] || (iv) $\\sqrt{24}$ B.M.\n|| (v) $\\sqrt{15}$ B.M.\n[[/TABLE]]",
    [
      "[[TABLE]]\n[[TH]]A || B || C || D\n(iv) || (v) || (ii) || (i)\n[[/TABLE]]",
      "[[TABLE]]\n[[TH]]A || B || C || D\n(i) || (ii) || (iii) || (iv)\n[[/TABLE]]",
      "[[TABLE]]\n[[TH]]A || B || C || D\n(iv) || (i) || (ii) || (iii)\n[[/TABLE]]",
      "[[TABLE]]\n[[TH]]A || B || C || D\n(iii) || (v) || (i) || (ii)\n[[/TABLE]]"
    ],
    1,
    "NEET 2018 · Properties Of Transition Elements",
    "Co[[SUP:3+]] = [Ar]3d[[SUP:6]]\n, unpaired e[[SUP:–]](n) = 4\n\nSpin magnetic moment ($\\mu$) = $\\sqrt{4(4+2)}=\\sqrt{24}$ B.M\n\nCr[[SUP:3+]] = [Ar]3d[[SUP:3]]\n, unpaired e[[SUP:–]](n) = 3\n\nSpin magnetic moment ($\\mu$) = $\\sqrt{3(3+2)}=\\sqrt{15}$ B.M.\n\nFe[[SUP:3+]] = [Ar]3d[[SUP:5]]\n, unpaired e[[SUP:–]](n) = 5\n\nSpin magnetic moment ($\\mu$) = $\\sqrt{5(5+2)}=\\sqrt{35}$ B.M.\n\nNi[[SUP:2+]] = [Ar]3d[[SUP:8]]\n, unpaired e[[SUP:–]](n) = 2\n\nSpin magnetic moment ($\\mu$) = $\\sqrt{2(2+2)}$ = $\\sqrt{8}$ B.M."
  ],
  [
    "Name the gas that can readily decolourise acidified KMnO[[SUB:4]] solution.",
    [
      "SO[[SUB:2]]",
      "NO[[SUB:2]]",
      "P[[SUB:2]]O[[SUB:5]]",
      "CO[[SUB:2]]"
    ],
    1,
    "NEET 2017 · Important Compounds Of Transition Elements",
    "Acidified KMnO[[SUB:4]] is a strong oxidizing agent\nthus, among the given option which readily\nundergoes oxidation with KMnO[[SUB:4]] will decolourise\nit. CO[[SUB:2]], NO[[SUB:2]] and P[[SUB:2]]O[[SUB:5]] are already in their highest\noxidation state while SO[[SUB:2]] can further oxidize with\nKMnO[[SUB:4]] to give sulphate ions.\n\n2MnO[[SUB:4]][[SUP:–]] + 5SO[[SUB:2]] + 2H[[SUB:2]]O $\\rightarrow$ 2Mn[[SUP:2+]] + 5SO[[SUB:4]][[SUP:2–]] + 4H[[SUP:+]]"
  ],
  [
    "HgCl[[SUB:2]] and I[[SUB:2]] both when dissolved in water containing I[[SUP:$-$]] ions, the pair of species formed is",
    [
      "HgI[[SUB:2]], I[[SUP:$-$]]",
      "HgI${}_{4}^{2-}$, I${}_{3}^{-}$",
      "Hg[[SUB:2]]I[[SUB:2]], I[[SUP:$-$]]",
      "HgI[[SUB:2]], I${}_{3}^{-}$"
    ],
    2,
    "NEET 2017 · Important Compounds Of Transition Elements",
    "HgCl[[SUB:2]]\n+ 4I[[SUP:–]]\n(aq) $\\rightarrow$ HgI[[SUB:4]][[SUP:2–]]\n(aq) + 2Cl[[SUP:–]](aq)\n\nI[[SUB:2]](s)\n+ I[[SUP:–]]\n(aq) $\\rightarrow$ I[[SUB:3]][[SUP:–]](aq)"
  ],
  [
    "The reason for greater range of oxidation states in actinoids is attributed to",
    [
      "actinoid contraction",
      "5$f$, 6d and 7s levels having comparable energies",
      "4$f$ and 5d levels being close in energies",
      "the radioactive nature of actinoids."
    ],
    2,
    "NEET 2017 · Inner Transition Elements Lanthanoids And Actinoids",
    "Minimum or comparable energy gap\nbetween 5f, 6d and 7s subshell makes electron\nexcitation easier, hence there is a greater range\nof oxidation states in actinoids."
  ],
  [
    "Which one of the following statements related to lanthanoids is incorrect?",
    [
      "Europium shows + 2 oxidation state.",
      "The basicity decreases as the ionic radius decreases from Pr to Lu.",
      "All the lanthanons are much more reactive than aluminium.",
      "Ce(+4) solutions are widely used as oxidizing agent in volumetric analysis."
    ],
    3,
    "NEET 2016 Phase 2 · Inner Transition Elements Lanthanoids And Actinoids",
    "The first few members of the lanthanoid series\nare quite reactive, almost like calcium. However,\nwith increasing atomic number, their behavior\nbecomes similar to that of aluminium."
  ],
  [
    "Which one of the following statements is correct when SO[[SUB:2]] is passed through acidified K[[SUB:2]]Cr[[SUB:2]]O[[SUB:7]] solution?",
    [
      "SO[[SUB:2]] is reduced.",
      "Green Cr[[SUB:2]](SO[[SUB:4]])[[SUB:3]] is formed.",
      "The solution turns blue.",
      "The solution is decolourised."
    ],
    2,
    "NEET 2016 Phase 1 · Important Compounds Of Transition Elements",
    "K[[SUB:2]]Cr[[SUB:2]]O[[SUB:7]]\n+ H[[SUB:2]]SO[[SUB:4]]\n+ 3SO[[SUB:2]] $\\rightarrow$\n\n           K[[SUB:2]]SO[[SUB:4]]\n+ Cr[[SUB:2]](SO[[SUB:4]])[[SUB:3]] (Green)\n+ H[[SUB:2]]O"
  ],
  [
    "The electronic configuration of Eu (Atomic No. 63), Gd (Atomic No. 64) and Tb (Atomic No.65) are",
    [
      "[Xe]4f[[SUP:6]]5d[[SUP:1]]6s[[SUP:2]],\n\n[Xe]4f[[SUP:7]]5d[[SUP:1]]6s[[SUP:2]] and [Xe]4f[[SUP:8]]5d[[SUP:1]]6s[[SUP:2]]",
      "[Xe]4f[[SUP:7]] 6s[[SUP:2]], [Xe]4f[[SUP:7]] 5d[[SUP:1]] 6s[[SUP:2]] and [Xe]4f[[SUP:9]] 6s[[SUP:2]]",
      "[Xe]4f[[SUP:7]] 6s[[SUP:2]], [Xe]4f[[SUP:8]] 6s[[SUP:2]] and [Xe]4f[[SUP:8]] 5d[[SUP:1]] 6s[[SUP:2]]",
      "[Xe]4f[[SUP:6]] 5d[[SUP:1]] 6s[[SUP:2]], [Xe]4f[[SUP:7]] 5d[[SUP:1]] 6s[[SUP:2]] and [Xe]4f[[SUP:9]] 6s[[SUP:2]]"
    ],
    2,
    "NEET 2016 Phase 1 · Inner Transition Elements Lanthanoids And Actinoids",
    "Eu (63) = [Xe] 4f[[SUP:7]] 6s[[SUP:2]]\n\nGd (64) = [Xe] 4f[[SUP:7]] 5d[[SUP:1]] 6s[[SUP:2]]\n\nTb (65) = [Xe] 4f[[SUP:9]] 6s[[SUP:2]]"
  ],
  [
    "Gadolinium belongs to 4f series. Its atomic number is 64. Which of the following is the correct electronic configuration of gadolinium?",
    [
      "[Xe]4f[[SUP:9]]5s[[SUP:1]]",
      "[Xe]4f[[SUP:7]]5d[[SUP:1]]6s[[SUP:2]]",
      "[Xe]4f[[SUP:6]]5d[[SUP:2]]6s[[SUP:2]]",
      "[Xe]4f[[SUP:8]]6d[[SUP:2]]"
    ],
    2,
    "AIPMT 2015 · Inner Transition Elements Lanthanoids And Actinoids",
    "Gd(64) = [Xe]4f[[SUP:7]]5d[[SUP:1]]6s[[SUP:2]]"
  ],
  [
    "Assuming complete ionisation, same moles of which of the following compounds will require the least amount of acidified KMnO[[SUB:4]] for complete oxidation?",
    [
      "FeSO[[SUB:3]]",
      "FeC[[SUB:2]]O[[SUB:4]]",
      "Fe(NO[[SUB:2]])[[SUB:2]]",
      "FeSO[[SUB:4]]"
    ],
    4,
    "AIPMT 2015 · Important Compounds Of Transition Elements",
    "FeSO[[SUB:4]] will require the least amount of acidified\nKMnO[[SUB:4]] for complete oxidation."
  ],
  [
    "Magnetic moment 2.84 B.M. is given by (At. nos. Ni = 28, Ti = 22, Cr = 24, Co = 27)",
    [
      "Cr[[SUP:2+]]",
      "Co[[SUP:2+]]",
      "Ni[[SUP:2+]]",
      "Ti[[SUP:3+]]"
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Properties Of Transition Elements",
    "Magnetic moment ($\\mu$) = $\\sqrt{n(n+2)}$\n\nFor $\\mu$ = 2.84\n\n2.84 = $\\sqrt{n(n+2)}$\n\n$\\Rightarrow$ n = 2\n\nCr[[SUP:2+]] – [Ar]3d[[SUP:4]]4s[[SUP:0]]\n, 4 unpaired electrons\n\nCo[[SUP:2+]] – [Ar]3d[[SUP:7]]4s[[SUP:0]]\n, 3 unpaired electrons\n\nNi[[SUP:2+]] – [Ar]3d[[SUP:8]]\n4s[[SUP:0]]\n, 2 unpaired electrons\n\nTi[[SUP:3+]] – [Ar]3d[[SUP:1]]4s[[SUP:0]]\n, 1 unpaired electron"
  ],
  [
    "Which of the following processes does not involve oxidation of iron?",
    [
      "Formation of Fe(CO)[[SUB:5]] from Fe.",
      "Liberation of H[[SUB:2]] from steam by iron at high temperature.",
      "Rusting of iron sheets.",
      "Decolourisation of blue CuSO[[SUB:4]] solution by iron."
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Important Compounds Of Transition Elements",
    "Fe + 5CO $\\rightarrow$ Fe(CO)[[SUB:5]]\n\nThus, formation of Fe(CO)[[SUB:5]] from Fe does not\ninvolve oxidation of iron because there is no change\nin oxidation state.\n\nRest in all options there is a change in oxidation\nstate of Fe."
  ],
  [
    "Because of lanthanoid contraction, which of the following pairs of elements have nearly same atomic radii? (Numbers in the parenthesis are atomic numbers)",
    [
      "Zr(40) and Hf(72)",
      "Zr(40) and Ta(73)",
      "Ti(22) and Zr(40)",
      "Zr(40) and Nb(41)"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Inner Transition Elements Lanthanoids And Actinoids",
    "Because of the lanthanoid contraction Zr\n(atomic radii 160 pm) and Hf (atomic radii 158 pm)\nhave nearly same atomic radii."
  ],
  [
    "The reaction of aqueous KMnO[[SUB:4]] with H[[SUB:2]]O[[SUB:2]] in acidic conditions gives",
    [
      "Mn[[SUP:4+]] and O[[SUB:2]]",
      "Mn[[SUP:2+]] and O[[SUB:2]]",
      "Mn[[SUP:2+]] and O[[SUB:3]]",
      "Mn[[SUP:4+]] and MnO[[SUB:2]]"
    ],
    2,
    "AIPMT 2014 · Important Compounds Of Transition Elements",
    "Hydrogen peroxide is oxidised to H[[SUB:2]]O and O[[SUB:2]].\n\n2KMnO[[SUB:4]]\n+ 3H[[SUB:2]]SO[[SUB:4]]\n+ 5H[[SUB:2]]O[[SUB:2]] $\\rightarrow$\n\n            K[[SUB:2]]SO[[SUB:4]]\n+ 2MnSO[[SUB:4]]\n+ 8H[[SUB:2]]O + 5O[[SUB:2]]\n\nThus, Mn[[SUP:2+]] and O[[SUB:2]] are produced."
  ],
  [
    "Magnetic moment 2.83 BM is given by which of the following ions?\n\n(At. nos. Ti = 22, Cr = 24, Mn = 25, Ni = 28)",
    [
      "Ti[[SUP:3+]]",
      "Ni[[SUP:2+]]",
      "Cr[[SUP:3+]]",
      "Mn[[SUP:2+]]"
    ],
    2,
    "AIPMT 2014 · Properties Of Transition Elements",
    "Magnetic moment ($\\mu$) = $\\sqrt{n(n+2)}$ BM\n\nFor $\\mu$ = 2.83, $\\sqrt{n(n+2)}$ = 2.83 $\\Rightarrow$ n = 2\n\nTi[[SUP:3+]] – [Ar]3d[[SUP:1]], 1 unpaired electron\n\nNi[[SUP:2+]] – [Ar]3d[[SUP:8]], 2 unpaired electrons\n\nCr[[SUP:3+]] – [Ar]3d[[SUP:3]], 3 unpaired electrons\n\nMn[[SUP:2+]] – [Ar]3d[[SUP:5]], 5 unpaired electrons\n\nOnly Ni[[SUP:2+]] has 2 unpaired electrons."
  ],
  [
    "Reason of lanthanoid contraction is",
    [
      "negligible screening effect of 'f'- orbitals",
      "increasing nuclear charge",
      "decreasing nuclear charge",
      "decreasing screening effect."
    ],
    1,
    "AIPMT 2014 · Inner Transition Elements Lanthanoids And Actinoids",
    "The shape of f-orbitals is very much\ndiffused and they have poor shielding effect.\nThe effective nuclear charge increases which\ncauses the contraction in the size of electron\ncharge cloud. This contraction in size is quite\nregular and known as lanthanoid contraction."
  ],
  [
    "The outer electronic configuration of Gd (At. No. 64) is",
    [
      "4f[[SUP:5]] 5d[[SUP:4]] 6s[[SUP:1]]",
      "4f[[SUP:7]] 5d[[SUP:1]] 6s[[SUP:2]]",
      "4f[[SUP:3]] 5d[[SUP:5]] 6s[[SUP:2]]",
      "4f[[SUP:4]] 5d[[SUP:5]] 6s[[SUP:1]]"
    ],
    2,
    "NEET 2013 (Karnataka) · Inner Transition Elements Lanthanoids And Actinoids",
    "Gd[64] = [Xe]4f[[SUP:7]] 5d[[SUP:1]] 6s[[SUP:2]]"
  ],
  [
    "Sc (Z = 21) is a transition element but Zn (Z = 30) is not because",
    [
      "both Sc[[SUP:3+]] and Zn[[SUP:2+]] ions are colourless and form white compounds.",
      "in case of Sc, 3d orbitals are partially filled but in Zn these are filled.",
      "last electron is assumed to be added to 4s level in case of Zn.",
      "both Sc and Zn do not exhibit variable oxidation states."
    ],
    2,
    "NEET 2013 (Karnataka) · Properties Of Transition Elements",
    "A transition element must have incomplete\nd-subshell. Zinc have completely filled d\nsubshell having 3d[[SUP:10]] configuration. Hence do\nnot show properties of transition elements to\nany appreciable extent except for their ability to\nform complexes."
  ],
  [
    "Which of the following statements about the interstitial compounds is incorrect?",
    [
      "They are much harder than the pure metal.",
      "They have higher melting points than the pure metal.",
      "The retain metallic conductivity.",
      "They are chemically reactive."
    ],
    4,
    "NEET 2013 · Properties Of Transition Elements",
    "Interstitial compounds are generally\nchemically inert."
  ],
  [
    "Which of the following lanthanoid ions is diamagnetic?\n\n(At. nos. Ce = 58, Sm = 62, Eu = 63, Yb = 70)",
    [
      "Eu[[SUP:2+]]",
      "Yb[[SUP:2+]]",
      "Ce[[SUP:2+]]",
      "Sm[[SUP:2+]]"
    ],
    2,
    "NEET 2013 · Inner Transition Elements Lanthanoids And Actinoids",
    "Ion with no unpaired electron is diamagnetic\nin nature.\n\nCe[[SUP:2+]] = [Xe] 4f[[SUP:2]] → 2 unpaired electrons\n\nSm[[SUP:2+]] = [Xe] 4f[[SUP:6]] → 6 unpaired electrons\n\nEu[[SUP:2+]] = [Xe] 4f[[SUP:7]] → 7 unpaired electrons\n\nYb[[SUP:2+]] = [Xe] 4f[[SUP:14]] → No unpaired electron"
  ],
  [
    "The catalytic activity of transition metals and their compounds is ascribed mainly to",
    [
      "their magnetic behaviour",
      "their unfilled $d$-orbitals",
      "their ability to adopt variable oxidation states",
      "their chemical reactivity"
    ],
    3,
    "AIPMT 2012 Mains · Properties Of Transition Elements",
    "The transition metals and their compounds\nare used as catalysts because of the variable\noxidation states. Due to this, they easily absorb\nand re-emit wide range of energy to provide the\nnecessary activation energy."
  ],
  [
    "Which of the following exhibits only + 3 oxidation state?",
    [
      "U",
      "Th",
      "Ac",
      "Pa"
    ],
    3,
    "AIPMT 2012 Mains · Inner Transition Elements Lanthanoids And Actinoids",
    "U exhibits + 3, + 4, + 5, + 6\n\nTh exhibits + 3, + 4 ;\n\nAc exhibits + 3 only;\n\nPa exhibits + 3, + 4, + 5"
  ],
  [
    "Which one of the following does not correctly represent the correct order of the property indicated against it?",
    [
      "Ti < V < Cr < Mn; increasing number of oxidation states",
      "Ti[[SUP:3+]] < V[[SUP:3+]] < Cr[[SUP:3+]] < Mn[[SUP:3+]] : increasing magnetic moment",
      "Ti < V < Cr < Mn : increasing melting points",
      "Ti < V < Mn < Cr : increasing 2[[SUP:nd]] ionization enthalpy"
    ],
    3,
    "AIPMT 2012 Mains · Properties Of Transition Elements",
    "The melting points of the transition\nelements first rise to a maximum and then fall as\nthe atomic number increases, manganese have\nabnormally low melting points."
  ],
  [
    "Four successive members of the first series of the transition metals are listed below. For which one of them the standard potential $(E^{o}_{M^{2+}/M})$ value has a positive sign?",
    [
      "Co (Z = 27)",
      "Ni (Z = 28)",
      "Cu (Z = 29)",
      "Fe (Z = 26)"
    ],
    3,
    "AIPMT 2012 Mains · Properties Of Transition Elements",
    "$(E^{o}_{Co^{2+}/Co})$ = -0.28\n\n$(E^{o}_{Ni^{2+}/Ni})$ = -0.25\n\n$(E^{o}_{Cu^{2+}/Cu})$ = +0.34\n\n$(E^{o}_{Fe^{2+}/Fe})$ = -0.44"
  ],
  [
    "Identify the alloy containing a non-metal as a constituent in it.",
    [
      "Invar",
      "Steel",
      "Bell metal",
      "Bronze"
    ],
    2,
    "AIPMT 2012 Prelims · Properties Of Transition Elements",
    "Invar $\\Rightarrow$ Ni(metal) + Fe(metal)\n\nSteel $\\Rightarrow$ C(non-metal) + Fe(metal)\n\nBell metal $\\Rightarrow$ Cu(metal) + Sn(metal) + Fe(metal)\n\nBronze $\\Rightarrow$ Cu(metal) + Sn(metal)"
  ],
  [
    "Which of the statements is not true?",
    [
      "On passing H[[SUB:2]]S through acidified K[[SUB:2]]Cr[[SUB:2]]O[[SUB:7]] solution, a milky colour is observed.",
      "Na[[SUB:2]]Cr[[SUB:2]]O[[SUB:7]] is preferred over K[[SUB:2]]Cr[[SUB:2]]O[[SUB:7]] in volumetric analysis.",
      "K[[SUB:2]]Cr[[SUB:2]]O[[SUB:7]] solution in acidic medium is orange.",
      "K[[SUB:2]]Cr[[SUB:2]]O[[SUB:7]] solution becomes yellow increasing the pH beyond 7."
    ],
    2,
    "AIPMT 2012 Prelims · Important Compounds Of Transition Elements",
    "Na[[SUB:2]]Cr[[SUB:2]]O[[SUB:7]] is hygroscopic in nature and\ntherefore accurate weighing is not possible in\nnormal atmospheric conditions. A hygroscopic\nsubstance absorbs moisture from atmosphere\nand this could lead to inaccuracies in weight."
  ],
  [
    "For the four successive transition elements (Cr, Mn, Fe and Co), the stability of + 2 oxidation state will be there in which of the following order?\n\n(At. nos. Cr = 24, Mn = 25, Fe = 26, Co = 27)",
    [
      "Mn > Fe > Cr > Co",
      "Fe > Mn > Co > Cr",
      "Co > Mn > Fe > Cr",
      "Cr > Mn > Co > Fe"
    ],
    1,
    "AIPMT 2011 Prelims · Properties Of Transition Elements",
    "The order can be explained using the idea\nof spin correlation. Spin correlation refers to lowering\nof energy for like (parallel) spins. Spin correlation\nleading to decrease in repulsion for electrons of like\nspins than for electrons of different spins is called\nexchange energy.\n\nSpin correlation and its exchange energy gives an\nelectronic configuration a special stability which is\ngreatest for half-filled electronic configurations.\n\nMn[[SUP:2+]] (d[[SUP:5]]\n) gets stabilisation due to half-filled\nconfiguration.\n\nIn Fe[[SUP:2+]] (d[[SUP:6]]) the placing of one extra electron in a\nsubshell destabilises. Placing of 2 electrons in Co[[SUP:2+]]\n(d[[SUP:7]]) destabilises it more. Cr[[SUP:2+]] (d[[SUP:4]]) has one vacant\nsubshell. Fe[[SUP:2+]] gets more stabilisation compared to\nCr[[SUP:2+]] through exchange energy. So the order is as\nfollows:\n\nMn > Fe > Cr > Co"
  ],
  [
    "Acidified K[[SUB:2]]Cr[[SUB:2]]O[[SUB:7]] solution turns green when Na[[SUB:2]]SO[[SUB:3]] is added to it. This is due to the formation of",
    [
      "Cr[[SUB:2]](SO[[SUB:4]])[[SUB:3]]",
      "CrO${}_{4}^{2-}$",
      "Cr[[SUB:2]](SO[[SUB:3]])[[SUB:3]]",
      "CrSO[[SUB:4]]"
    ],
    1,
    "AIPMT 2011 Prelims · Important Compounds Of Transition Elements",
    "K[[SUB:2]]Cr[[SUB:2]]O[[SUB:7]] + 3Na[[SUB:2]]SO[[SUB:3]] + 4H[[SUB:2]]SO[[SUB:4]]\n$\\rightarrow$\n\n3Na[[SUB:2]]SO[[SUB:4]] + K[[SUB:2]]SO[[SUB:4]] + Cr[[SUB:2]](SO[[SUB:4]])[[SUB:3]] + 4H[[SUB:2]]O"
  ],
  [
    "Match List I (substances) with List II (processes) employed in the manufacture of the substances and select the correct option.\n\n[[TABLE]]\n[[TH]]Column $\\mathrm{I}$ (Substances) || || Column $\\mathrm{I}$$\\mathrm{I}$ (Processes)\n(A) || Sulphuric acid || || (i) || Haber's process\n(B) || Steel || || (ii) || Bessemer's process\n(C) || Sodium hydroxide || || (iii) || Leblanc process\n(D) || Ammonia || || (iv) || Contact process\n[[/TABLE]]",
    [
      "(A) $\\rightarrow$ (i);  (B) $\\rightarrow$ (iv);  (C) $\\rightarrow$ (ii);  (D) $\\rightarrow$ (iii)",
      "(A) $\\rightarrow$ (i);  (B) $\\rightarrow$ (ii);  (C) $\\rightarrow$ (iii);  (D) $\\rightarrow$ (iv)",
      "(A) $\\rightarrow$ (iv);  (B) $\\rightarrow$ (iii);  (C) $\\rightarrow$ (ii);  (D) $\\rightarrow$ (i)",
      "(A) $\\rightarrow$ (iv);  (B) $\\rightarrow$ (ii);  (C) $\\rightarrow$ (iii);  (D) $\\rightarrow$ (i)"
    ],
    4,
    "AIPMT 2010 Mains · Important Compounds Of Transition Elements",
    "(1) Sulphuric acid (iv) Contact process\n\n(2) Steel (ii) Bessemer’s\nprocess\n\n(3) Sodium hydroxide (iii) Leblanc process\n\n(4) Ammonia (i) Haber’s process"
  ],
  [
    "Which of the following oxidation states is the most common among the lanthanoids?",
    [
      "4",
      "2",
      "5",
      "3"
    ],
    4,
    "AIPMT 2010 Mains · Inner Transition Elements Lanthanoids And Actinoids",
    "The common stable oxidation state of all\nthe lanthanoids is +3. The oxidation state of +2 and\n+4 are also exhibited by some of the elements. These\noxidation states are only stable in those cases where\nstable 4f[[SUP:0]]\n, 4f[[SUP:7]]\nor 4f[[SUP:14]] configurations are achieved."
  ],
  [
    "Which of the following ions will exhibit colour in aqueous solutions?",
    [
      "La[[SUP:3+]] (Z = 57)",
      "Ti[[SUP:3+]] (Z = 22)",
      "Lu[[SUP:3+]] (Z = 71)",
      "Sc[[SUP:3+]] (Z = 21)"
    ],
    2,
    "AIPMT 2010 Prelims · Properties Of Transition Elements",
    "La[[SUP:3+]] : 54 e[[SUP:–]] = [Xe]\n\nTi[[SUP:3+]] : 19 e[[SUP:–]] = [Ar] 4s[[SUP:0]]3d[[SUP:1]] (Colour)\n\nLu[[SUP:3+]] : 68 e[[SUP:–]] = [Xe] 4f[[SUP:14]]\n\nSc[[SUP:3+]] : 18 e[[SUP:–]] = [Ar]\n\nAs ions which have unpaired electrons exhibit colour\nin solution.\n\nTi[[SUP:3+]] has an outer electronic configuration\nof 4s[[SUP:0]]3d[[SUP:1]]\n, i.e., 1 unpaired electron.\nThus its solution will be coloured."
  ],
  [
    "Which of the following ions has electronic configuration [Ar]3d[[SUP:6]]?\n\n(At. nos. Mn = 25, Fe = 26, Co = 27, Ni = 28)",
    [
      "Ni[[SUP:3+]]",
      "Mn[[SUP:3+]]",
      "Fe[[SUP:3+]]",
      "Co[[SUP:3+]]"
    ],
    4,
    "AIPMT 2010 Prelims · Properties Of Transition Elements",
    "The electronic configuration of the given\nions is :\n\nNi[[SUP:3+]] : [Ar]3d[[SUP:7]]4s[[SUP:0]]\n\nMn[[SUP:3+]] : [Ar]3d[[SUP:4]]4s[[SUP:0]]\n\nFe[[SUP:3+]] : [Ar]3d[[SUP:5]]4s[[SUP:0]]\n\nCo[[SUP:3+]] : [Ar]3d[[SUP:6]]4s[[SUP:0]]\n\nThus, Co[[SUP:3+]] is the ion with the desired configuration."
  ],
  [
    "Which of the following pairs has the same size?",
    [
      "Fe[[SUP:2+]], Ni[[SUP:2+]]",
      "Zr[[SUP:4+]], Ti[[SUP:4+]]",
      "Zr[[SUP:4+]], Hf[[SUP:4+]]",
      "Zn[[SUP:2+]], Hf[[SUP:4+]]"
    ],
    3,
    "AIPMT 2010 Prelims · Properties Of Transition Elements",
    "Due to lanthanide contraction, the size of\nZr and Hf (atom and ions) become nearly similar."
  ],
  [
    "Which one of the elements with the following outer orbital configurations may exhibit the largest number of oxidation states?",
    [
      "3d[[SUP:5]]4s[[SUP:1]]",
      "3d[[SUP:5]]4s[[SUP:2]]",
      "3d[[SUP:2]]4s[[SUP:2]]",
      "3d[[SUP:3]]4s[[SUP:2]]"
    ],
    2,
    "AIPMT 2009 · Properties Of Transition Elements",
    "All the given elements are d-block elements. For\nd-block element, it can lose its electrons from 3d and\n4s subshell completely. Thus, the element which has\nhigher number of electrons in 3d and 4s subshells\nexhibits largest number of oxidation states. Among\nthe given options, 3d[[SUP:5]]\n, 4s[[SUP:2]]\nhas maximum number\nof electrons that is, 5 + 2 = 7. Hence, it has largest\nnumber of oxidation states."
  ],
  [
    "The correct order of decreasing second ionisation enthalpy of Ti(22), V(23), Cr(24) and Mn(25) is",
    [
      "Mn > Cr > Ti > V",
      "Ti > V > Cr > Mn",
      "Cr > Mn > V > Ti",
      "V > Mn > Cr > Ti"
    ],
    3,
    "AIPMT 2008 · Properties Of Transition Elements",
    "Ti ; Z (22) is 1s[[SUP:2]]2s[[SUP:2]]2p[[SUP:6]]3s[[SUP:2]]3p[[SUP:6]]4s[[SUP:2]]3d[[SUP:2]]\n\nV ; Z (23) is 1s[[SUP:2]]2s[[SUP:2]]2p[[SUP:6]]3s[[SUP:2]]3p[[SUP:6]]4s[[SUP:2]]3d[[SUP:3]]\n\nCr ; Z (24) is 1s[[SUP:2]]2s[[SUP:2]]2p[[SUP:6]]3s[[SUP:2]]3p[[SUP:6]]3d[[SUP:5]]4s[[SUP:1]]\n\nMn ; Z (25) is 1s[[SUB:2]]2s[[SUP:2]]2p[[SUP:6]]3s[[SUP:2]]3d[[SUP:5]]4s[[SUP:2]]\n\nThe second electron in all the cases (except Cr)\nis taken out from 4s-orbital and for Cr it is taken\nfrom completely half filled 3d-orbital. The force\nrequired for removal of second electron will be\nmore for Mn than others (except for Cr) due to\nhaving more positive charge. Based on this we\nfind the correct order Mn > V > Ti.\n\ni.e. Cr > Mn > V > Ti."
  ],
  [
    "Which one of the following ions is the most stable in aqueous solution?\n\n(At. No. Ti = 22, V = 23, Cr = 24, Mn = 25)",
    [
      "V[[SUP:3+]]",
      "Ti[[SUP:3+]]",
      "Mn[[SUP:3+]]",
      "Cr[[SUP:3+]]"
    ],
    4,
    "AIPMT 2007 · Properties Of Transition Elements",
    "In water these ions exist as octahedral aqua complexes, so their stability depends on how the t[[SUB:2g]] and e[[SUB:g]] levels are filled, not on the number of unpaired electrons.\n\nTi[[SUP:3+]] = 3d[[SUP:1]] (t[[SUB:2g]][[SUP:1]]) and V[[SUP:3+]] = 3d[[SUP:2]] (t[[SUB:2g]][[SUP:2]]): both act as reducing agents and get oxidised to a higher oxidation state.\n\nMn[[SUP:3+]] = 3d[[SUP:4]] (t[[SUB:2g]][[SUP:3]]e[[SUB:g]][[SUP:1]]): a strong oxidising agent (E° Mn[[SUP:3+]]/Mn[[SUP:2+]] = +1.57 V), because it readily gains an electron to give the stable half-filled 3d[[SUP:5]] Mn[[SUP:2+]].\n\nCr[[SUP:3+]] = 3d[[SUP:3]] (t[[SUB:2g]][[SUP:3]]): the t[[SUB:2g]] level is half-filled and E° Cr[[SUP:3+]]/Cr[[SUP:2+]] = $-$0.41 V, so it is not easily reduced.\n\nSo, Cr[[SUP:3+]] is the most stable ion in aqueous solution."
  ],
  [
    "Identify the incorrect statement among the following:",
    [
      "Lanthanoid contraction is the accumulation of successive shrinkages.",
      "As a result of lanthanoid contraction, the properties of 4d series of the transition elements have no similarities with the 5d series of elements.",
      "Shielding power of 4$f$ electrons is quite weak.",
      "There is a decrease in the radii of the atoms or ions as one proceeds from La to Lu."
    ],
    2,
    "AIPMT 2007 · Inner Transition Elements Lanthanoids And Actinoids",
    "In each vertical column of transition\nelements, the elements of second and third\ntransition series resemble each other more closely\nthan the elements of first and second transition\nseries on account of lanthanide contraction. Hence\nthe properties of elements of 4d series of the\ntransition elements resemble with the properties of\nthe elements of 5d series of the transition elements."
  ],
  [
    "In which of the following pairs are both the ions coloured in aqueous solution?\n\n(At. no. : Sc = 21, Ti = 22, Ni = 28, Cu = 29, Co = 27)",
    [
      "Ni[[SUP:2+]], Cu[[SUP:+]]",
      "Ni[[SUP:2+]], Ti[[SUP:3+]]",
      "Sc[[SUP:3+]], Ti[[SUP:3+]]",
      "Sc[[SUP:3+]], Co[[SUP:2+]]."
    ],
    2,
    "AIPMT 2006 · Properties Of Transition Elements",
    "For Ni[[SUP:+2]] = [Ar] 3d[[SUP:8]]4s[[SUP:0]] (2 Unpaired electrons)\n\nTi[[SUP:+3]] = [Ar] 3d[[SUP:1]]4s[[SUP:0]] (1 unpaired electron)\n\nSc[[SUP:+3]] = [Ar] (0 unpaired electron)\n\nCu[[SUP:+]] = [Ar] 3d[[SUP:10]] (0 unpaired electron)\n\nHence, Ni[[SUP:+2]] and Ti[[SUP:3+]] are coloured in aqueous\nsolution due to the presence of unpaired electrons\nin d-subshell."
  ],
  [
    "Copper sulphate dissolves in excess of KCN to give",
    [
      "Cu(CN)[[SUB:2]]",
      "CuCN",
      "[Cu(CN)[[SUB:4]]][[SUP:3$-$]]",
      "[Cu(CN)[[SUB:4]]][[SUP:2$-$]]"
    ],
    3,
    "AIPMT 2006 · Important Compounds Of Transition Elements",
    "Copper sulphate on treatment with excess\nof KCN forms complex K[[SUB:3]][Cu(CN)[[SUB:4]]] or\n[Cu(CN)[[SUB:4]]][[SUP:3–]]\n\n2CuSO[[SUB:4]] + 10KCN $\\rightarrow$ 2K[[SUB:3]][Cu(CN)[[SUB:4]]]\n+ 2K[[SUB:2]]SO[[SUB:4]] + (CN)[[SUB:2]]"
  ],
  [
    "More number of oxidation states are exhibited by the actinoids than by the lanthanoids. The main reason for this is",
    [
      "more active nature of the actinoids",
      "more energy difference between 5f and 6d orbitals than that between 4f and 5d orbitals",
      "lesser energy difference between 5f and 6d orbitals than that between 4f and 5d orbitals",
      "greater metallic character of the lanthanoids than that of the corresponding actinoids."
    ],
    3,
    "AIPMT 2006 · Inner Transition Elements Lanthanoids And Actinoids",
    "The 5f-orbitals extend into space beyond\nthe 6s and 6p-orbitals and participate in bonding.\nThis is in direct contrast to the lanthanides where\nthe 4f-orbitals are buried deep inside in the atom,\ntotally shielded by outer orbitals and thus unable\nto take part in bonding."
  ],
  [
    "More number of oxidation states are exhibited by the actinoids than by the lanthanoids. The main reason for this is",
    [
      "more active nature of the actinoids",
      "more energy difference between 5f and 6d orbitals than that between 4f and 5d orbitals",
      "lesser energy difference between 5f and 6d orbitals than that between 4f and 5d orbitals",
      "greater metallic character of the lanthanoids than that of the corresponding actinoids."
    ],
    3,
    "AIPMT 2005 · Inner Transition Elements Lanthanoids And Actinoids",
    "The 5f-orbitals extend into space beyond\nthe 6s and 6p-orbitals and participate in bonding.\nThis is in direct contrast to the lanthanides where\nthe 4f-orbitals are buried deep inside in the atom,\ntotally shielded by outer orbitals and thus unable\nto take part in bonding."
  ],
  [
    "The number of moles of KMnO[[SUB:4]] reduced by one mole of KI in alkaline medium is",
    [
      "one",
      "two",
      "five",
      "one fifth"
    ],
    2,
    "AIPMT 2005 · Important Compounds Of Transition Elements",
    "In alkaline medium, permanganate is reduced to MnO[[SUB:2]] (Mn: +7 $\\rightarrow$ +4, gain of 3 e[[SUP:-]]) and iodide is oxidised to iodate (I: −1 $\\rightarrow$ +5, loss of 6 e[[SUP:-]]).\n\n2MnO[[SUB:4]][[SUP:-]] + I[[SUP:-]] + H[[SUB:2]]O $\\rightarrow$ 2MnO[[SUB:2]] + IO[[SUB:3]][[SUP:-]] + 2OH[[SUP:-]]\n\nThus, one mole of KI reduces two moles of KMnO[[SUB:4]]."
  ],
  [
    "Four successive members of the first row transition elements are listed below with their atomic numbers. Which one of them is expected to have the highest third ionisation enthalpy?",
    [
      "Vanadium (Z = 23)",
      "Chromium (Z = 24)",
      "Manganese (Z = 25)",
      "Iron (Z = 26)"
    ],
    3,
    "AIPMT 2005 · Properties Of Transition Elements",
    "For third ionization enthalpy electronic\nconfiguration of\n\nV[[SUP:2+]] (21) : [Ar][[SUB:18]] 3d[[SUP:3]]4s[[SUP:0]]\n\nCr[[SUP:2+]] (22) : [Ar][[SUB:18]] 3d[[SUP:4]]4s[[SUP:0]]\n\nMn[[SUP:2+]] (23) : [Ar][[SUB:18]] 3d[[SUP:5]]4s[[SUP:0]]\n\nFe[[SUP:2+]] (24) : [Ar][[SUB:18]] 3d[[SUP:5]]4s[[SUP:1]]\n\nMn has most stable configuration due to half\nfilled d-orbital. Hence 3rd ionization energy will\nbe highest for Mn."
  ],
  [
    "The aqueous solution containing which one of the following ions will be colourless?\n\n(Atomic number : Sc = 21, Fe = 26, Ti = 22, Mn = 25)",
    [
      "Sc[[SUP:3+]]",
      "Fe[[SUP:2+]]",
      "Ti[[SUP:3+]]",
      "Mn[[SUP:2+]]"
    ],
    1,
    "AIPMT 2005 · Properties Of Transition Elements",
    "If the transition metal ion has unpaired\nelectron then it shows colour.\n\nSc[[SUP:3+]] : [Ar][[SUB:18]] 3d[[SUP:0]]4s[[SUP:0]]\n\nFe[[SUP:2+]] : [Ar][[SUB:18]] 3d[[SUP:5]]4s[[SUP:1]]\n\nTi[[SUP:3+]] : [Ar][[SUB:18]] 3d[[SUP:1]]4s[[SUP:0]]\n\nMn[[SUP:2+]] : [Ar][[SUB:18]] 3d[[SUP:5]]4s[[SUP:0]]\n\nHence, Sc[[SUP:3+]] do not contain unpaired electron and\nhence it will not undergo d – d transition and do not\nshow colour."
  ],
  [
    "Among the following series of transition metal ions, the one where all metal ions have 3d[[SUP:2]] electronic configuration is\n\n[At. Nos. Ti = 22, V = 23, Cr = 24, Mn = 25]",
    [
      "Ti[[SUP:3+]], V[[SUP:2+]], Cr[[SUP:3+]], Mn[[SUP:4+]]",
      "Ti[[SUP:+]], V[[SUP:4+]], Cr[[SUP:6+]], Mn[[SUP:7+]]",
      "Ti[[SUP:4+]], V[[SUP:3+]], Cr[[SUP:2+]], Mn[[SUP:3+]]",
      "Ti[[SUP:2+]], V[[SUP:3+]], Cr[[SUP:4+]], Mn[[SUP:5+]]"
    ],
    4,
    "AIPMT 2004 · Properties Of Transition Elements",
    "Ti[[SUP:+2]] = [Ar][[SUB:18]] 3d[[SUP:2]]4s[[SUP:0]]\n\nV[[SUP:3+]] = [Ar][[SUB:18]] 3d[[SUP:2]]4s[[SUP:0]]\n\nCr[[SUP:+4]] = [Ar][[SUB:18]] 3d[[SUP:2]]4s[[SUP:0]]\n\nMn[[SUP:+5]] = [Ar][[SUB:18]] 3d[[SUP:2]]4s[[SUP:0]]"
  ],
  [
    "lanthanoids are",
    [
      "14 elements in the sixth period (atomic no. 90 to 103) that are filling 4f sublevel",
      "14 elements in the seventh period (atomic number = 90 to 103) that are filling 5f sublevel",
      "14 elements in the sixth period (atomic number = 58 to 71) that are filling the 4f sublevel",
      "14 elements in the seventh period (atomic number = 50 to 71) that are filling 4f sublevel."
    ],
    3,
    "AIPMT 2004 · Inner Transition Elements Lanthanoids And Actinoids",
    "As sixth period can accommodate only 18\nelements in the table, 14 members of 4f series (atomic\nnumber 58 to 71) are separately accommodated in\na horizontal row below the periodic table. These are\ncalled as lanthanides."
  ],
  [
    "Which one of the following characteristics of the transition metals is associated with their catalytic activity?",
    [
      "High enthalpy of atomization",
      "Paramagnetic behaviour",
      "Colour of hydrated ions",
      "Variable oxidation states"
    ],
    4,
    "AIPMT 2003 · Properties Of Transition Elements",
    "The catalytic activity of transitional metals is\ndue to their variable oxidation states."
  ],
  [
    "The basic character of the transition metal monoxides follows the order\n\n(Atomic no's. Ti = 22, V = 23, Cr = 24, Fe = 26)",
    [
      "VO > CrO > TiO > FeO",
      "CrO > VO > FeO > TiO",
      "TiO > FeO > VO > CrO",
      "TiO > VO > CrO > FeO"
    ],
    4,
    "AIPMT 2003 · Properties Of Transition Elements",
    "The basic character of the transition metal\nmonoxide is\nTiO > VO > CrO > FeO because\nbasic character of oxides decrease with increase\nin atomic number. Oxides of transitional metals\nin low oxidation state i.e., + 2 and + 3 are generally\nbasic except Cr[[SUB:2]]O[[SUB:3]]."
  ],
  [
    "The correct order of ionic radii of Y[[SUP:3+]], La[[SUP:3+]], Eu[[SUP:3+]] and Lu[[SUP:3+]] is\n\n(Atomic nos. Y = 39, La = 57, Eu = 63, Lu = 71)",
    [
      "Y[[SUP:3+]] < La[[SUP:3+]] < Eu[[SUP:3+]] < Lu[[SUP:3+]]",
      "Y[[SUP:3+]] < Lu[[SUP:3+]] < Eu[[SUP:3+]] < La[[SUP:3+]]",
      "Lu[[SUP:3+]] < Eu[[SUP:3+]] < La[[SUP:3+]] < Y[[SUP:3+]]",
      "La[[SUP:3+]] < Eu[[SUP:3+]] < Lu[[SUP:3+]] < Y[[SUP:3+]]"
    ],
    2,
    "AIPMT 2003 · Inner Transition Elements Lanthanoids And Actinoids",
    "In lanthanide series there is a regular\ndecrease in the atomic as well as ionic radii of\ntrivalent ions (M[[SUP:3+]]) as the atomic number\nincreases. Although the atomic radii do show\nsome irregularities but ionic radii decrease from\nLa(103 pm) to Lu (86pm)."
  ],
  [
    "General electronic configuration of lanthanides is",
    [
      "$(n-2)f^{1-14}\\ (n-1)s^{2}p^{6}d^{0-1}\\ ns^{2}$",
      "$(n-2)f^{10-14}\\ (n-1)d^{0-1}\\ ns^{2}$",
      "$(n-2)f^{0-14}\\ (n-1)d^{10}\\ ns^{2}$",
      "$(n-2)d^{0-1}(n-1)\\ f^{1-14}\\ ns^{2}$"
    ],
    1,
    "AIPMT 2002 · Inner Transition Elements Lanthanoids And Actinoids",
    "General electronic configuration of lanthanides\nis\n\n$(n-2)f^{1-14}\\ (n-1)s^{2}p^{6}d^{0-1}\\ ns^{2}$.\n\nFor lanthanides n = 6, so this reads 4f[[SUP:1-14]] 5s[[SUP:2]] 5p[[SUP:6]] 5d[[SUP:0-1]] 6s[[SUP:2]]. The filled 5s and 5p subshells are written here as part of the (n - 1) shell.\n\nOption (B) is wrong because f[[SUP:10-14]] would leave out the lanthanides with fewer than 10 f electrons."
  ],
  [
    "An atom has electronic configuration 1s[[SUP:2]] 2s[[SUP:2]] 2p[[SUP:6]] 3s[[SUP:2]] 3p[[SUP:6]] 3d[[SUP:3]] 4s[[SUP:2]], you will place it in which group?",
    [
      "fifth",
      "fifteenth",
      "second",
      "third."
    ],
    1,
    "AIPMT 2002 · Properties Of Transition Elements",
    "Given electronic configuration of atom 1s[[SUP:2]] 2s[[SUP:2]] 2p[[SUP:6]] 3s[[SUP:2]] 3p[[SUP:6]] 3d[[SUP:3]] 4s[[SUP:2]].\n\nIn the configuration, the last electron of the atom\nis filled in d sub-shell as 3d[[SUP:3]]. Thus this element\nbelongs to d-block of the periodic table with group\nno. V."
  ],
  [
    "Which of the following shows maximum number of oxidation states?",
    [
      "Cr",
      "Fe",
      "Mn",
      "V"
    ],
    3,
    "AIPMT 2002 · Properties Of Transition Elements",
    "Mn : [Ar] 3d[[SUP:5]]4s[[SUP:2]]\n\nShows +2, +3, +4, +5, +6 & +7 oxidation states"
  ],
  [
    "Zn gives H[[SUB:2]] gas with H[[SUB:2]]SO[[SUB:4]] and HCl but not with HNO[[SUB:3]] because",
    [
      "Zn act as oxidising agent when react with HNO[[SUB:3]]",
      "HNO[[SUB:3]] is weaker acid than H[[SUB:2]]SO[[SUB:4]] and HCl",
      "In electrochemical series Zn is above hydrogen",
      "NO${}_{3}^{-}$ is reduced in preference to hydronium ion."
    ],
    4,
    "AIPMT 2002 · Properties Of Transition Elements",
    "Zinc is on the top position of hydrogen in\nelectrochemical series. So Zn displaces H[[SUB:2]]\nfrom\ndilute H[[SUB:2]]SO[[SUB:4]]\nand HCl with liberation of H[[SUB:2]]\n.\n\nZn + H[[SUB:2]]SO[[SUB:4]] $\\rightarrow$ ZnSO[[SUB:4]]\n+ H[[SUB:2]]\n\nOn the other hand HNO[[SUB:3]]\nis an oxidising agent.\nHydrogen obtained in this reaction is converted into\nH[[SUB:2]]O.\n\nZn + 2HNO[[SUB:3]] $\\rightarrow$ Zn(NO[[SUB:3]]\n)[[SUB:2]]\n+ 2H\n\n2HNO[[SUB:3]] $\\rightarrow$ H[[SUB:2]]O + 2NO[[SUB:2]]\n+ O\n\n2H + O $\\rightarrow$ H[[SUB:2]]O."
  ],
  [
    "Which of the following statement is not correct?",
    [
      "La(OH)[[SUB:3]] is less basic than Lu(OH)[[SUB:3]].",
      "In lanthanide series ionic radius of Ln[[SUP:+3]] ion decreases.",
      "La is actually an element of transition series rather than lanthanides.",
      "Atomic radius of Zr and Hf are same because of lanthanide contraction."
    ],
    1,
    "AIPMT 2001 · Inner Transition Elements Lanthanoids And Actinoids",
    "In lanthanides the basic character of hydroxides\ndecreases as the ionic radius decreases.\n\nLa[[SUP:3+]] ions are larger than Lu[[SUP:3+]] so it easily gives OH[[SUP:–]]\nion thus La(OH)[[SUB:3]] is more basic than Lu(OH)[[SUB:3]]."
  ],
  [
    "The most convenient method to protect the bottom of ship made of iron is",
    [
      "coating it with red lead oxide",
      "white tin plating",
      "connecting it with Mg block",
      "connecting it with Pb block."
    ],
    2,
    "AIPMT 2001 · Properties Of Transition Elements",
    "The most convenient method to protect\nthe bottom of the ship made of iron is white tin\nplating preventing the build up of barnacles."
  ],
  [
    "Which of the following shows maximum number of oxidation states?",
    [
      "Cr",
      "Fe",
      "Mn",
      "V"
    ],
    3,
    "AIPMT 2000 · Properties Of Transition Elements",
    "Mn : [Ar] 3d[[SUP:5]]4s[[SUP:2]]\n\nShows +2, +3, +4, +5, +6 & +7 oxidation states."
  ],
  [
    "Which ion is colourless?",
    [
      "Cr[[SUP:4+]]",
      "Sc[[SUP:3+]]",
      "Ti[[SUP:3+]]",
      "V[[SUP:3+]]"
    ],
    2,
    "AIPMT 2000 · Properties Of Transition Elements",
    "If the transition metal ion has unpaired\nelectron then it shows colour.\n\nSc[[SUP:3+]] : [Ar][[SUB:18]] 3d[[SUP:0]]4s[[SUP:0]]\n\nTi[[SUP:3+]] : [Ar][[SUB:18]] 3d[[SUP:1]]4s[[SUP:0]]\n\nCr[[SUP:4+]] : [Ar][[SUB:18]] 3d[[SUP:2]]4s[[SUP:0]]\n\nV[[SUP:3+]] : [Ar][[SUB:18]] 3d[[SUP:2]]4s[[SUP:0]]\n\nHence, Sc[[SUP:3+]] does not contain unpaired electron and\nhence it will not undergo d – d transition and do not\nshow colour."
  ],
  [
    "Which of the following has more unpaired $d$-electrons?",
    [
      "$\\mathrm{Zn}^{+}$",
      "$\\mathrm{Fe}^{2+}$",
      "$\\mathrm{N}^{3+}$",
      "$\\mathrm{Cu}^{+}$"
    ],
    2,
    "AIPMT 1999 · Properties Of Transition Elements",
    "$\\mathrm{Zn}^{+}\\ (Z=30)$: $[\\mathrm{Ar}]\\ 3d^{10}4s^{1}$, no unpaired $d$-electron.\n$\\mathrm{Fe}^{2+}\\ (Z=26)$: $[\\mathrm{Ar}]\\ 3d^{6}$, four unpaired $d$-electrons.\n$\\mathrm{N}^{3+}\\ (Z=7)$: $1s^{2}2s^{2}$, no $d$-electron at all.\n$\\mathrm{Cu}^{+}\\ (Z=29)$: $[\\mathrm{Ar}]\\ 3d^{10}$, no unpaired $d$-electron.\nSo $\\mathrm{Fe}^{2+}$ has the most unpaired $d$-electrons."
  ],
  [
    "Bell-metal is an alloy of",
    [
      "$\\mathrm{Cu}+\\mathrm{Pb}$",
      "$\\mathrm{Cu}+\\mathrm{Sn}$",
      "$\\mathrm{Cu}+\\mathrm{Zn}$",
      "$\\mathrm{Cu}+\\mathrm{Ni}$"
    ],
    2,
    "AIPMT 1999 · Properties Of Transition Elements",
    "Bell metal is a type of bronze containing about 80% copper and 20% tin; it is used for making bells and utensils.\nCopper with zinc is brass, and copper with nickel is cupronickel."
  ],
  [
    "Which one of the following ionic species will impart colour to an aqueous solution?",
    [
      "$\\mathrm{Ti}^{4+}$",
      "$\\mathrm{Cu}^{+}$",
      "$\\mathrm{Zn}^{2+}$",
      "$\\mathrm{Cr}^{3+}$"
    ],
    4,
    "AIPMT 1998 · Properties Of Transition Elements",
    "Colour of transition metal ions arises from d–d transitions, which need a partly filled d subshell (unpaired d electrons).\n$\\mathrm{Ti}^{4+}$: $3d^{0}$; $\\mathrm{Cu}^{+}$: $3d^{10}$; $\\mathrm{Zn}^{2+}$: $3d^{10}$ → no d–d transition, colourless.\n$\\mathrm{Cr}^{3+}$: $3d^{3}$ (3 unpaired electrons) → coloured (green/violet) in aqueous solution."
  ],
  [
    "Which one of the following elements shows maximum number of different oxidation states in its compounds?",
    [
      "Eu",
      "La",
      "Gd",
      "Am"
    ],
    4,
    "AIPMT 1998 · Inner Transition Elements Lanthanoids And Actinoids",
    "Eu, La and Gd are lanthanoids: La shows only +3, Eu shows +2 and +3, Gd essentially +3.\nAm is an actinoid; the $5f$, $6d$ and $7s$ energies are close, so more electrons can take part in bonding.\nAm shows +2, +3, +4, +5 and +6, the maximum number of oxidation states among these."
  ],
  [
    "Which of the following does not represent the correct order of the property indicated?",
    [
      "$\\mathrm{Mn}^{2+}>\\mathrm{Ni}^{2+}<\\mathrm{Co}^{2+}<\\mathrm{Fe}^{2+}$",
      "$\\mathrm{Fe}^{2+}>\\mathrm{Co}^{2+}>\\mathrm{Ni}^{2+}>\\mathrm{Cu}^{2+}$",
      "$\\mathrm{Ni}^{2+}>\\mathrm{Cr}^{2+}>\\mathrm{Fe}^{2+}>\\mathrm{Mn}^{2+}$",
      "$\\mathrm{Se}>\\mathrm{Ti}>\\mathrm{Cr}>\\mathrm{Mn}$"
    ],
    3,
    "AIPMT 1997 · Properties Of Transition Elements",
    "The radius of the $\\mathrm{M}^{2+}$ ions falls across the 3d series as the nuclear charge rises; $\\mathrm{Mn}^{2+}$ ($3d^{5}$, high spin) is the largest and $\\mathrm{Ni}^{2+}$ ($3d^{8}$) the smallest of $\\mathrm{Cr}^{2+}$ to $\\mathrm{Ni}^{2+}$.\nOption 1 ($\\mathrm{Mn}^{2+}$ largest, $\\mathrm{Ni}^{2+}$ smallest, $\\mathrm{Co}^{2+}<\\mathrm{Fe}^{2+}$) follows this size trend.\nOption 2 is the order of unpaired electrons (magnetic moment): $\\mathrm{Fe}^{2+}$ (4) $>$ $\\mathrm{Co}^{2+}$ (3) $>$ $\\mathrm{Ni}^{2+}$ (2) $>$ $\\mathrm{Cu}^{2+}$ (1).\nOption 3 puts the smallest ion, $\\mathrm{Ni}^{2+}$, first and the largest, $\\mathrm{Mn}^{2+}$, last, which is the reverse of the size trend, so it is not a correct order."
  ],
  [
    "The lanthanide contraction is responsible for the fact that",
    [
      "Zr and Hf have about the same radius",
      "Zr and Zn have the same oxidation state",
      "Zr and Y have about the same radius",
      "Zr and Nb have similar oxidation state."
    ],
    1,
    "AIPMT 1997 · Inner Transition Elements Lanthanoids And Actinoids",
    "Across the lanthanoids (Ce to Lu) the 4f electrons shield the rising nuclear charge poorly, so the atomic and ionic sizes fall steadily: this is the lanthanide contraction.\nHf (period 6) comes just after the lanthanoids, so the size gain expected on going down from Zr (period 5) is cancelled.\nZr (160 pm) and Hf (159 pm) therefore have almost the same radius and very similar chemistry."
  ],
  [
    "Which of the following element is responsible for oxidation of water to $\\mathrm{O}_{2}$ in biological processes?",
    [
      "Cu",
      "Mo",
      "Fe",
      "Mn"
    ],
    4,
    "AIPMT 1997 · Properties Of Transition Elements",
    "In photosynthesis, water is oxidised to $\\mathrm{O}_{2}$ at the oxygen-evolving complex of photosystem II.\nThis complex is a $\\mathrm{Mn}_{4}\\mathrm{CaO}_{5}$ cluster: the Mn ions pass through higher oxidation states and remove four electrons from two water molecules.\n$2\\mathrm{H}_{2}\\mathrm{O}\\rightarrow \\mathrm{O}_{2}+4\\mathrm{H}^{+}+4\\mathrm{e}^{-}$\nFe (haemoglobin, cytochromes), Cu (cytochrome oxidase) and Mo (nitrogenase) have other roles; none of them oxidises water to $\\mathrm{O}_{2}$."
  ],
  [
    "The electronic configuration of gadolinium (Atomic No. = 64) is",
    [
      "$[\\mathrm{Xe}]\\ 4f^{3}\\ 5d^{5}\\ 6s^{2}$",
      "$[\\mathrm{Xe}]\\ 4f^{6}\\ 5d^{2}\\ 6d^{2}$",
      "$[\\mathrm{Xe}]\\ 4f^{8}\\ 5d^{9}\\ 6s^{2}$",
      "$[\\mathrm{Xe}]\\ 4f^{7}\\ 5d^{1}\\ 6s^{2}$"
    ],
    4,
    "AIPMT 1997 · Inner Transition Elements Lanthanoids And Actinoids",
    "Gd has $64-54=10$ electrons beyond $[\\mathrm{Xe}]$.\nTwo go into $6s$; the 4f subshell then fills up to $4f^{7}$, which is half-filled and especially stable.\nSo the next electron enters $5d$ rather than making $4f^{8}$: Gd is $[\\mathrm{Xe}]\\ 4f^{7}\\ 5d^{1}\\ 6s^{2}$ ($7+1+2=10$)."
  ],
  [
    "$\\mathrm{K}_{2}\\mathrm{Cr}_{2}\\mathrm{O}_{7}$ on heating with aqueous NaOH gives",
    [
      "$\\mathrm{Cr}_{2}\\mathrm{O}_{7}^{2-}$",
      "$\\mathrm{Cr}(\\mathrm{OH})_{2}$",
      "$\\mathrm{CrO}_{4}^{2-}$",
      "$\\mathrm{Cr}(\\mathrm{OH})_{3}$"
    ],
    3,
    "AIPMT 1997 · Important Compounds Of Transition Elements",
    "Dichromate and chromate ions are in a pH-dependent equilibrium:\n$\\mathrm{Cr}_{2}\\mathrm{O}_{7}^{2-}+2\\mathrm{OH}^{-}\\rightleftharpoons 2\\mathrm{CrO}_{4}^{2-}+\\mathrm{H}_{2}\\mathrm{O}$\nIn alkali the equilibrium lies to the right, and the orange solution turns yellow ($\\mathrm{CrO}_{4}^{2-}$).\nChromium stays at +6 throughout; no reduction occurs, so $\\mathrm{Cr}(\\mathrm{OH})_{2}$ or $\\mathrm{Cr}(\\mathrm{OH})_{3}$ cannot form."
  ],
  [
    "A transition element $X$ has a configuration $[\\mathrm{Ar}]\\ 3d^{4}$ in its +3 oxidation state. Its atomic number is",
    [
      "22",
      "19",
      "25",
      "26"
    ],
    3,
    "AIPMT 1996 · Properties Of Transition Elements",
    "Electrons in $\\mathrm{X}^{3+}$: $18\\ (\\mathrm{Ar})+4=22$.\nThe neutral atom has three electrons more: $Z=22+3=25$.\n$Z=25$ is Mn: $[\\mathrm{Ar}]\\ 3d^{5}4s^{2}$, and $\\mathrm{Mn}^{3+}$ is $[\\mathrm{Ar}]\\ 3d^{4}$."
  ],
  [
    "When calomel reacts with $\\mathrm{NH}_{4}\\mathrm{OH}$, we get",
    [
      "$\\mathrm{Hg}_{2}\\mathrm{O}$",
      "$\\mathrm{HgO}$",
      "$\\mathrm{HgNH}_{2}\\mathrm{Cl}$",
      "$\\mathrm{NH}_{2}-\\mathrm{Hg}-\\mathrm{Hg}-\\mathrm{Cl}$"
    ],
    3,
    "AIPMT 1996 · Important Compounds Of Transition Elements",
    "Calomel is $\\mathrm{Hg}_{2}\\mathrm{Cl}_{2}$, mercury(I) chloride; with ammonia the Hg(I) disproportionates into Hg(0) and Hg(II).\n$\\mathrm{Hg}_{2}\\mathrm{Cl}_{2}+2\\mathrm{NH}_{3}\\rightarrow \\mathrm{Hg}+\\mathrm{HgNH}_{2}\\mathrm{Cl}+\\mathrm{NH}_{4}\\mathrm{Cl}$\nThe solid turns black (finely divided Hg mixed with white mercury(II) amidochloride).\nThe mercury compound formed is $\\mathrm{HgNH}_{2}\\mathrm{Cl}$."
  ],
  [
    "The electronic configuration of transition elements is exhibited by",
    [
      "$ns^{1}$",
      "$ns^{2}np^{5}$",
      "$ns^{2}\\ (n-1)d^{1-10}$",
      "$ns^{2}\\ (n-1)d^{10}$"
    ],
    3,
    "AIPMT 1996 · Properties Of Transition Elements",
    "In transition elements the last electron enters the penultimate $(n-1)d$ subshell, which holds 1 to 10 electrons, while the outer $ns$ has 2 electrons (1 in Cr and Cu).\nSo their configuration is $ns^{2}\\ (n-1)d^{1-10}$.\n$ns^{1}$ is an alkali metal, $ns^{2}np^{5}$ a halogen, and $ns^{2}(n-1)d^{10}$ alone covers only group 12 (Zn, Cd, Hg)."
  ],
  [
    "Amongst $\\mathrm{TiF}_{6}^{2-}$, $\\mathrm{CoF}_{6}^{3-}$, $\\mathrm{Cu}_{2}\\mathrm{Cl}_{2}$ and $\\mathrm{NiCl}_{4}^{2-}$, which are the colourless species? (atomic number of Ti = 22, Co = 27, Cu = 29, Ni = 28)",
    [
      "$\\mathrm{CoF}_{6}^{3-}$ and $\\mathrm{NiCl}_{4}^{2-}$",
      "$\\mathrm{TiF}_{6}^{2-}$ and $\\mathrm{Cu}_{2}\\mathrm{Cl}_{2}$",
      "$\\mathrm{Cu}_{2}\\mathrm{Cl}_{2}$ and $\\mathrm{NiCl}_{4}^{2-}$",
      "$\\mathrm{TiF}_{6}^{2-}$ and $\\mathrm{CoF}_{6}^{3-}$"
    ],
    2,
    "AIPMT 1995 · Properties Of Transition Elements",
    "Colour in these species comes from d–d transitions, which need a partly filled d subshell.\n$\\mathrm{TiF}_{6}^{2-}$: Ti is +4, $3d^{0}$; $\\mathrm{Cu}_{2}\\mathrm{Cl}_{2}$: Cu is +1, $3d^{10}$. No d–d transition is possible, so both are colourless.\n$\\mathrm{CoF}_{6}^{3-}$ (Co +3, $3d^{6}$) and $\\mathrm{NiCl}_{4}^{2-}$ (Ni +2, $3d^{8}$) have partly filled d subshells and are coloured."
  ],
  [
    "The mercury is the only metal which is liquid at 0°C. This is due to its",
    [
      "high vapour pressure",
      "weak metallic bond",
      "high ionization energy",
      "both (b) and (c)."
    ],
    4,
    "AIPMT 1995 · Properties Of Transition Elements",
    "Hg ($5d^{10}6s^{2}$) holds its 6s electrons very tightly, so its ionisation energy is very high.\nFew electrons are therefore given up to the \"electron sea\", and the metallic bonding between Hg atoms is very weak.\nWeak metallic bonding means a very low melting point (−39 °C), so Hg is liquid at 0 °C; both reasons (b) and (c) apply."
  ],
  [
    "Which of the following shows maximum number of oxidation states?",
    [
      "Cr",
      "Fe",
      "Mn",
      "V"
    ],
    3,
    "AIPMT 1994 · Properties Of Transition Elements",
    "In the 3d series the number of oxidation states is largest near the middle, where both the $4s$ and all the unpaired $3d$ electrons can take part in bonding.\nMn ($3d^{5}4s^{2}$) shows every state from +2 to +7 (for example +7 in $\\mathrm{MnO}_{4}^{-}$).\nV shows +2 to +5 and Cr +2 to +6 (mainly +3 and +6); Fe is mostly +2 and +3, so Mn has the most."
  ],
  [
    "Which of the following statement concerning lanthanide elements is false?",
    [
      "All lanthanides are highly dense metals.",
      "More characteristic oxidation state of lanthanide elements is +3.",
      "Lanthanides are separated from one another by ion exchange method.",
      "Ionic radii of trivalent lanthanides steadily increases with increase in the atomic number."
    ],
    4,
    "AIPMT 1994 · Inner Transition Elements Lanthanoids And Actinoids",
    "Statements 1–3 are true: the lanthanoids are dense metals, +3 is their characteristic oxidation state, and their very similar $\\mathrm{Ln}^{3+}$ ions are separated by ion-exchange chromatography.\nBecause of the lanthanide contraction, the radius of $\\mathrm{Ln}^{3+}$ decreases steadily from $\\mathrm{La}^{3+}$ (about 103 pm) to $\\mathrm{Lu}^{3+}$ (about 86 pm).\nSo statement 4, which says the radius increases, is false."
  ],
  [
    "The transition elements have a general electronic configuration",
    [
      "$ns^{2}np^{6}nd^{1-10}$",
      "$(n-1)d^{1-10},\\ ns^{0-2},\\ np^{0-6}$",
      "$(n-1)d^{1-10},\\ ns^{1-2}$",
      "$nd^{1-10}\\ ns^{-2}$"
    ],
    3,
    "AIPMT 1991 · Properties Of Transition Elements",
    "In d-block elements the differentiating electron enters the $(n-1)d$ subshell (1 to 10 electrons), while the outermost $ns$ subshell has 1 or 2 electrons.\nSo the general configuration is $(n-1)d^{1-10}\\ ns^{1-2}$ (Pd, $4d^{10}5s^{0}$, is the only exception).\nThe d subshell being filled belongs to the shell below the outermost one, not to the $n$th shell, and no $np$ electrons are present."
  ],
  [
    "Photographic films and plates have an essential ingredient of",
    [
      "silver nitrate",
      "silver bromide",
      "sodium chloride",
      "oleic acid."
    ],
    2,
    "AIPMT 1989 · Important Compounds Of Transition Elements",
    "A photographic film or plate is coated with an emulsion of fine silver bromide grains in gelatin.\nAgBr is light-sensitive: on exposure some $\\mathrm{Ag}^{+}$ ions are reduced to silver atoms, which form the latent image ($\\longrightarrow$).\nThe developer then reduces the exposed grains to black metallic silver."
  ],
  [
    "Nitriding is the process of surface hardening of steel by treating it is an atmosphere of",
    [
      "$\\mathrm{NH}_{3}$",
      "$\\mathrm{O}_{3}$",
      "$\\mathrm{N}_{2}$",
      "$\\mathrm{H}_{2}\\mathrm{S}$."
    ],
    1,
    "AIPMT 1989 · Properties Of Transition Elements",
    "In nitriding, steel is heated (about 500–550 °C) in a stream of ammonia gas.\n$\\mathrm{NH}_{3}$ decomposes on the hot surface and gives atomic nitrogen, which diffuses in and forms hard iron nitrides in a thin surface layer.\nMolecular $\\mathrm{N}_{2}$ is too inert to do this at these temperatures."
  ],
  [
    "A blue colouration is not obtained when",
    [
      "ammonium hydroxide dissolves in copper sulphate",
      "copper sulphate solution reacts with $\\mathrm{K}_{4}[\\mathrm{Fe}(\\mathrm{CN})_{6}]$",
      "ferric chloride reacts with sod. ferrocyanide",
      "anhydrous $\\mathrm{CuSO}_{4}$ is dissolved in water."
    ],
    2,
    "AIPMT 1989 · Important Compounds Of Transition Elements",
    "Option 1: $\\mathrm{Cu}^{2+}$ with excess ammonia gives the deep blue complex $[\\mathrm{Cu}(\\mathrm{NH}_{3})_{4}]^{2+}$.\nOption 3: $\\mathrm{Fe}^{3+}$ with ferrocyanide gives Prussian blue, $\\mathrm{Fe}_{4}[\\mathrm{Fe}(\\mathrm{CN})_{6}]_{3}$.\nOption 4: white anhydrous $\\mathrm{CuSO}_{4}$ turns blue in water as the hydrated $\\mathrm{Cu}^{2+}$ ion forms.\nOption 2: $2\\mathrm{Cu}^{2+}+[\\mathrm{Fe}(\\mathrm{CN})_{6}]^{4-}\\rightarrow \\mathrm{Cu}_{2}[\\mathrm{Fe}(\\mathrm{CN})_{6}]\\downarrow$, a chocolate-brown precipitate, so no blue colour appears."
  ]
];

export const chem22Pyqs: Question[] = buildChapterPyqs('chem-ch22', RAW_PYQS);
