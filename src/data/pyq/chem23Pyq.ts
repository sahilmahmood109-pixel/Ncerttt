import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "The formula of tetraammineaquachloridocobalt(III) chloride is",
    [
      "$[\\mathrm{Co}(\\mathrm{NH}_{3})_{4}(\\mathrm{H}_{2}\\mathrm{O})\\mathrm{Cl}]\\mathrm{Cl}_{2}$",
      "$[\\mathrm{Co}(\\mathrm{NH}_{3})_{4}\\mathrm{Cl}_{2}]\\times \\mathrm{H}_{2}\\mathrm{O}$",
      "$[\\mathrm{Co}(\\mathrm{NH}_{3})_{4}]\\mathrm{Cl}_{3}\\times \\mathrm{H}_{2}\\mathrm{O}$",
      "$[\\mathrm{Co}(\\mathrm{NH}_{3})_{4}(\\mathrm{H}_{2}\\mathrm{O})\\mathrm{Cl}]\\mathrm{Cl}$"
    ],
    1,
    "RE-NEET 2026 · Nomenclature Of Coordination Compounds",
    "Tetraammineaquachloridocobalt(III) chloride is $[\\mathrm{Co}(\\mathrm{NH}_{3})_{4}(\\mathrm{H}_{2}\\mathrm{O})\\mathrm{Cl}]\\mathrm{Cl}_{2}$."
  ],
  [
    "Given below are two statements:\nStatement-I : $[\\mathrm{Fe}(\\mathrm{ox})_{3}]^{3-}$ is chiral.\nStatement-II : trans $-[\\mathrm{Cr}(\\mathrm{H}_{2}\\mathrm{O})_{2}(\\mathrm{ox})_{2}]^{-}$is chiral.\n(Given : $\\mathrm{oxH}_{2}=\\mathrm{HOOC}-\\mathrm{COOH}$ )\nIn light of the above statements, choose the most appropriate answer from the options given below:",
    [
      "Statement-I is incorrect but Statement-II is correct",
      "Both Statement-I and Statement-II are correct",
      "Both Statement-I and Statement-II are incorrect",
      "Statement-I is correct but Statement-II is incorrect"
    ],
    4,
    "RE-NEET 2026 · Isomerism Of Coordination Compounds",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fhqj/c56ddd7e-629e-4c3e-b3bf-4322a0d8e590/4e8625b0-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fhqk.png]]\n\n$[\\mathrm{Fe}(\\mathrm{ox})_{3}]^{3-}\\text{ is optically active and chiral with two non-superimposable mirror images. }$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fi55/6c95e2a6-7f7b-40fd-beeb-128d5be55559/4ed66890-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fi56.png]]\n\nPlane of symmetry (POS) is present in given species.\n$\\therefore$ It is NOT chiral and optically inactive."
  ],
  [
    "The complex which has facial and meridional isomers is\n(Given : py = pyridine and en = $\\mathrm{H}_{2}\\ \\mathrm{N}-\\mathrm{CH}_{2}-\\mathrm{CH}_{2}-\\mathrm{NH}_{2}$ )",
    [
      "$[\\mathrm{Ni}(\\mathrm{en})_{2}(\\mathrm{H}_{2}\\mathrm{O})_{2}]^{2+}$",
      "$[\\mathrm{Cr}(\\mathrm{py})_{3}(\\mathrm{Cl})_{3}]$",
      "$[\\mathrm{Cr}(\\mathrm{H}_{2}\\mathrm{O})_{6}]^{3+}$",
      "$[\\mathrm{Co}(\\mathrm{NH}_{3})_{4}(\\mathrm{H}_{2}\\mathrm{O})_{2}]^{3+}$"
    ],
    2,
    "RE-NEET 2026 · Isomerism Of Coordination Compounds",
    "The complex with type $[\\mathrm{Ma}_{3}\\ \\mathrm{b}_{3}]$ type of complexes show fac and mer type of isomers.\n$\\therefore \\ [\\mathrm{Cr}(\\mathrm{py})_{3}(\\mathrm{Cl})_{3}]$ shows fac and mer isomers."
  ],
  [
    "A $1:3$ electrolyte in an aqueous solution is",
    [
      "$[\\mathrm{Co}(\\mathrm{NH}_{3})_{3}(\\mathrm{NO}_{2})_{3}]$",
      "$[\\mathrm{CoCl}_{2}(\\mathrm{NH}_{3})_{4}]\\mathrm{Cl}$",
      "$[\\mathrm{CoCl}(\\mathrm{NH}_{3})_{5}]\\mathrm{Cl}_{2}$",
      "$[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]\\mathrm{Cl}_{3}$"
    ],
    4,
    "RE-NEET 2026 · Werner's Theory And Valence Bond Theory",
    "The aqueous solution of $[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]\\mathrm{Cl}_{3}$ is a type of $1:3$ type electrolyte as it undergoes dissociation into $[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]^{3+}$ and $3\\mathrm{Cl}^{-}$ions."
  ],
  [
    "According to crystal field theory, the correct order of ligands with respect to their decreasing order of field strength is",
    [
      "$\\mathrm{Cl}^{-}>\\mathrm{NH}_{3}>\\mathrm{H}_{2}\\mathrm{O}>\\mathrm{CO}$",
      "$\\mathrm{CO}>\\mathrm{NH}_{3}>\\mathrm{H}_{2}\\mathrm{O}>\\mathrm{Cl}^{-}$",
      "$\\mathrm{CO}>\\mathrm{H}_{2}\\mathrm{O}>\\mathrm{NH}_{3}>\\mathrm{Cl}^{-}$",
      "$\\mathrm{Cl}^{-}>\\mathrm{H}_{2}\\mathrm{O}>\\mathrm{NH}_{3}>\\mathrm{CO}$"
    ],
    2,
    "RE-NEET 2026 · Crystal Field Theory Cft",
    "The correct decreasing order of field strength according to crystal field theory is $\\mathrm{CO}>\\mathrm{NH}_{3}>\\mathrm{H}_{2}\\mathrm{O}>\\mathrm{Cl}^{-}$"
  ],
  [
    "Among the species given below, the spin-only magnetic moment is highest for (Given: Atomic number of $\\mathrm{Ti}=22,\\mathrm{Mn}=25,\\mathrm{Fe}=26$ and $\\mathrm{Co}=27$ )",
    [
      "$[\\mathrm{Ti}(\\mathrm{H}_{2}\\mathrm{O})_{6}]^{3+}$",
      "$[\\mathrm{Mn}(\\mathrm{CN})_{6}]^{3-}$",
      "$[\\mathrm{Fe}(\\mathrm{CN})_{6}]^{3-}$",
      "$[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]^{3+}$"
    ],
    2,
    "RE-NEET 2026 · Crystal Field Theory Cft",
    "In $[\\mathrm{Ti}(\\mathrm{H}_{2}\\mathrm{O})_{6}]^{3+}\\Rightarrow \\mathrm{Ti}^{3+}\\Rightarrow [\\mathrm{Ar}]4\\ \\mathrm{s}^{0}3\\ \\mathrm{d}^{1}$\nNumber of unpaired electron $=1$\n$\\ln [\\mathrm{Mn}(\\mathrm{CN})_{6}]^{3-}\\Rightarrow \\mathrm{Mn}^{3+}\\Rightarrow [\\mathrm{Ar}]4\\ \\mathrm{s}^{0}3\\ \\mathrm{d}^{4}$\n$\\text{ Number of unpaired electrons }=2$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fs7m/379c8120-f8de-4805-b52f-e4372d35bf66/569d8720-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fs7n.png]]\n\n$\\ln [\\mathrm{Fe}(\\mathrm{CN})_{6}]^{3-}\\Rightarrow \\mathrm{Fe}^{3+}\\Rightarrow [\\mathrm{Ar}]4\\ \\mathrm{s}^{0}3\\ \\mathrm{d}^{5}$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fsxe/cb7d6911-0674-472c-87be-432235dbbf3c/572b2120-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fsxf.png]]\n\n$\\text{ Number of unpaired electron = }1$"
  ],
  [
    "$\\text{ Match List I with List II : }$\n\n[[TABLE]]\n[[TH]]List-I (Complex) || List-II (Type of isomerism)\nA. || $[\\mathrm{Pt}(\\mathrm{NH}_{3})_{2}\\mathrm{Cl}_{2}]$ || I. || Optical\nB. || $[\\mathrm{Co}(\\mathrm{en})_{3}]^{3+}$ || II. || Solvate\nC. || $[\\mathrm{Co}(\\mathrm{NH}_{3})_{5}\\mathrm{NO}_{2}]\\mathrm{Cl}_{2}$ || III. || Geometrical\nD. || $[\\mathrm{Cr}(\\mathrm{H}_{2}\\mathrm{O})_{6}]\\mathrm{Cl}_{3}$ || IV. || Linkage\n[[/TABLE]]\n\nChoose the correct answer from the options given below :",
    [
      "A-III, B-I, C-II, D-IV",
      "A-I, B-III, C-II, D-IV",
      "A-II, B-IV, C-III, D-I",
      "A-III, B-I, C-IV, D-II"
    ],
    4,
    "NEET 2026 · Isomerism Of Coordination Compounds",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosftwam/acab7af4-f34d-4b6a-a2c6-67c29acaad12/73440e20-4866-11f1-9a9b-01b18b992690/file-jaoe38c1mosftwci.png]]\nC. $[\\mathrm{Co}(\\mathrm{NH}_{3})_{5}\\mathrm{NO}_{2}]\\mathrm{Cl}_{2}$ and $[\\mathrm{Co}(\\mathrm{NH}_{3})_{5}(\\mathrm{ONO})]\\mathrm{Cl}_{2}$ are linkage isomers\nD. $[\\mathrm{Cr}(\\mathrm{H}_{2}\\mathrm{O})_{6}]\\mathrm{Cl}_{3}$ and $[\\mathrm{Cr}(\\mathrm{H}_{2}\\mathrm{O})_{5}\\mathrm{Cl}]\\mathrm{Cl}_{2}\\cdot \\mathrm{H}_{2}\\mathrm{O}$ are solvate isomers"
  ],
  [
    "Which one of the following is an ambidentate ligand?",
    [
      "Ethane-1,2-diamine",
      "Ethylenediaminetetraacetate ion",
      "Thiocyanate",
      "Oxalate"
    ],
    3,
    "NEET 2026 · Nomenclature Of Coordination Compounds",
    "An ambidentate ligand is a ligand which has two different donor atoms and either of the two ligates in complex.\n(1) Ethane-1,2-diamine → didentate\n(2) Ethylenediamine tetraacetate ion → hexadentate\n(3) Thiocyanate $(\\mathrm{SCN}^{-})\\rightarrow$ Ambidentate ligand.\n(4) Oxalate → didentate"
  ],
  [
    "$\\text{ Match List I with List II : }$\n\n[[TABLE]]\n[[TH]]List I (Complex/ion) || List II (Shape/geometry)\nA. || $[\\mathrm{Pt}(\\mathrm{Cl}_{2})(\\mathrm{NH}_{3})_{2}]$ || I. || Octahedral\nB. || $[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]\\mathrm{Cl}_{3}$ || II. || Trigonal bipyramidal\nC. || $[\\mathrm{NiCl}_{4}]^{2-}$ || III. || Square planar\nD. || $[\\mathrm{Fe}(\\mathrm{CO})_{5}]$ || IV. || Tetrahedral\n[[/TABLE]]\nChoose the correct answer from the options given below :",
    [
      "A-III, B-IV, C-I, D-II",
      "A-III, B-I, C-IV, D-II",
      "A-IV, B-I, C-III, D-II",
      "A-I, B-III, C-IV, D-II"
    ],
    2,
    "NEET 2026 · Werner's Theory And Valence Bond Theory",
    "A. $[\\text{Pt}(\\text{Cl}_{2})(\\text{NH}_{3})_{2}]$\nThe formula is most likely intended to be $[\\text{PtCl}_{2}(\\text{NH}_{3})_{2}]$, which has two chloride ligands and two ammonia ligands.\n\n• Find the oxidation state of Platinum (Pt):\nLet the oxidation state of Pt be $x$. The charge on each chloride ligand ($\\text{Cl}^{-}$) is -1, and ammonia ($\\text{NH}_{3}$) is a neutral ligand (charge 0). The overall complex is neutral.\n$x+2(-1)+2(0)=0$\n$x-2=0$\n$x=+2$\nSo, we have Platinum in the +2 oxidation state, which is $\\text{Pt}^{2+}$.\n\n• Determine the electronic configuration:\nThe atomic number of Pt is 78. Its ground-state electronic configuration is $[\\text{Xe}]4f^{14}5d^{9}6s^{1}$.\nFor $\\text{Pt}^{2+}$, we remove two electrons (one from $6s$ and one from $5d$).\nThe electronic configuration of $\\text{Pt}^{2+}$ is $[\\text{Xe}]4f^{14}5d^{8}$.\n\n• Determine the hybridization and shape:\nThe coordination number is 4. For a $d^{8}$ configuration, particularly for metals in the 4d and 5d series like Pt, the ligands always cause the electrons to pair up, leaving one $d$-orbital empty. This leads to $dsp^{2}$ hybridization.\nThe orbital diagram for $\\text{Pt}^{2+}$ in the complex will be:\n\n$\\underline{\\uparrow \\downarrow}\\ \\underline{\\uparrow \\downarrow}\\ \\underline{\\uparrow \\downarrow}\\ \\underline{\\uparrow \\downarrow}$\n$5d6s6p$\n\nThe empty $5d$, $6s$, and two $6p$ orbitals hybridize to form four $dsp^{2}$ hybrid orbitals.\nThe geometry corresponding to $dsp^{2}$ hybridization is Square planar.\nTherefore, A matches with III.\n\nB. $[\\text{Co}(\\text{NH}_{3})_{6}]\\text{Cl}_{3}$\nThe complex ion here is $[\\text{Co}(\\text{NH}_{3})_{6}]^{3+}$.\n\n• Find the oxidation state of Cobalt (Co):\nLet the oxidation state of Co be $x$. Ammonia ($\\text{NH}_{3}$) is a neutral ligand. The overall charge on the complex ion is +3.\n$x+6(0)=+3$\n$x=+3$\nSo, we have Cobalt in the +3 oxidation state, which is $\\text{Co}^{3+}$.\n\n• Determine the electronic configuration:\nThe atomic number of Co is 27. Its ground-state electronic configuration is $[\\text{Ar}]3d^{7}4s^{2}$.\nFor $\\text{Co}^{3+}$, we remove three electrons (two from $4s$ and one from $3d$).\nThe electronic configuration of $\\text{Co}^{3+}$ is $[\\text{Ar}]3d^{6}$.\n\n• Determine the hybridization and shape:\nThe coordination number is 6. The ligand is $\\text{NH}_{3}$, which is a strong-field ligand. It will cause the pairing of the $3d$ electrons.\nThe electrons in the $3d$ orbitals of $\\text{Co}^{3+}$ will rearrange from $[\\uparrow \\downarrow ][\\uparrow ][\\uparrow ][\\uparrow ][\\uparrow ]$ to $[\\uparrow \\downarrow ][\\uparrow \\downarrow ][\\uparrow \\downarrow ][\\ ][\\ ]$.\nThis leaves two $3d$ orbitals vacant.\n\n$\\underline{\\uparrow \\downarrow}\\ \\underline{\\uparrow \\downarrow}\\ \\underline{\\uparrow \\downarrow}$\n$3d4s4p$\n\nHybridization involves two $3d$, one $4s$, and three $4p$ orbitals, leading to $d^{2}sp^{3}$ hybridization. This is an inner orbital complex.\nThe geometry corresponding to $d^{2}sp^{3}$ hybridization is Octahedral.\nTherefore, B matches with I.\n\nC. $[\\text{NiCl}_{4}]^{2-}$\n\n• Find the oxidation state of Nickel (Ni):\nLet the oxidation state of Ni be $x$. The charge on each chloride ligand ($\\text{Cl}^{-}$) is -1. The overall charge on the complex ion is -2.\n$x+4(-1)=-2$\n$x-4=-2$\n$x=+2$\nSo, we have Nickel in the +2 oxidation state, which is $\\text{Ni}^{2+}$.\n\n• Determine the electronic configuration:\nThe atomic number of Ni is 28. Its ground-state electronic configuration is $[\\text{Ar}]3d^{8}4s^{2}$.\nFor $\\text{Ni}^{2+}$, we remove two electrons from the $4s$ orbital.\nThe electronic configuration of $\\text{Ni}^{2+}$ is $[\\text{Ar}]3d^{8}$.\n\n• Determine the hybridization and shape:\nThe coordination number is 4. The ligand $\\text{Cl}^{-}$ is a weak-field ligand. It does not cause the pairing of $3d$ electrons.\nThe orbital diagram for $\\text{Ni}^{2+}$ is:\n\n$\\underline{\\uparrow \\downarrow}\\ \\underline{\\uparrow \\downarrow}\\ \\underline{\\uparrow \\downarrow}\\ \\uparrow -\\ \\uparrow -$\n$3d4s4p$\n\nSince no inner $d$-orbitals are empty, the hybridization will involve the outer orbitals: one $4s$ and three $4p$ orbitals. This gives $sp^{3}$ hybridization.\nThe geometry corresponding to $sp^{3}$ hybridization is Tetrahedral.\nTherefore, C matches with IV.\n\nD. $[\\text{Fe}(\\text{CO})_{5}]$\n\n• Find the oxidation state of Iron (Fe):\nThe ligand is carbonyl ($\\text{CO}$), which is a neutral ligand. The overall complex is neutral.\nTherefore, the oxidation state of Fe is 0.\n\n• Determine the electronic configuration:\nThe atomic number of Fe is 26. Its ground-state electronic configuration is $[\\text{Ar}]3d^{6}4s^{2}$. It has 8 valence electrons.\n\n• Determine the hybridization and shape:\nThe coordination number is 5. The ligand $\\text{CO}$ is a strong-field ligand. It causes the pairing of all valence electrons (from both $3d$ and $4s$) into the $3d$ orbitals.\nThe 8 valence electrons will pair up in the $3d$ orbitals, resulting in a $3d^{8}$ configuration within the complex.\n\n$\\underline{\\uparrow \\downarrow}\\ \\underline{\\uparrow \\downarrow}\\ \\underline{\\uparrow \\downarrow}\\ \\underline{\\uparrow \\downarrow}$\n$3d4s4p$\n\nFor bonding with five $\\text{CO}$ ligands, one empty $3d$, one $4s$, and three $4p$ orbitals are used for hybridization. This gives $dsp^{3}$ hybridization.\nThe geometry corresponding to $dsp^{3}$ hybridization is Trigonal bipyramidal.\nTherefore, D matches with II.\n\nConclusion:\nLet's summarise our findings:\n\n• A. $[\\text{Pt}(\\text{Cl}_{2})(\\text{NH}_{3})_{2}]$ is Square planar (III).\n\n• B. $[\\text{Co}(\\text{NH}_{3})_{6}]\\text{Cl}_{3}$ is Octahedral (I).\n\n• C. $[\\text{NiCl}_{4}]^{2-}$ is Tetrahedral (IV).\n\n• D. $[\\text{Fe}(\\text{CO})_{5}]$ is Trigonal bipyramidal (II).\n\nMatching these results with the given options, we get:\nA-III, B-I, C-IV, D-II.\nThis corresponds to Option B.\nThe correct answer is Option B."
  ],
  [
    "Which of the following are paramagnetic?\nA. $[\\mathrm{NiCl}_{4}]^{2-}$\nB. $\\mathrm{Ni}(\\mathrm{CO})_{4}$\nC. $[\\mathrm{Ni}(\\mathrm{CN})_{4}]^{2-}$\nD. $[\\mathrm{Ni}(\\mathrm{H}_{2}\\mathrm{O})_{6}]^{2+}$\nE. $\\mathrm{Ni}(\\mathrm{PPh}_{3})_{4}$\nChoose the correct answer from the options given below :",
    [
      "A and D only",
      "A, D and E only",
      "A and C only",
      "B and E only"
    ],
    1,
    "NEET 2025 · Werner's Theory And Valence Bond Theory",
    "Explanation\nA. $[\\mathrm{NiCl}_{4}]^{2-}$\n\nNickel Oxidation State: $\\text{Ni}^{2+}$\nElectron Configuration: $3d^{8}$\nHybridization: $sp^{3}$\nUnpaired Electrons: 2\nMagnetic Property: Paramagnetic\n\nB. $\\mathrm{Ni}(\\mathrm{CO})_{4}$\n\nNickel Oxidation State: $\\text{Ni}$ (neutral)\nElectron Configuration: $3d^{8}4s^{2}$\nHybridization: $sp^{3}$\nUnpaired Electrons: 0\nMagnetic Property: Diamagnetic\n\nC. $[\\mathrm{Ni}(\\mathrm{CN})_{4}]^{2-}$\n\nNickel Oxidation State: $\\text{Ni}^{2+}$\nElectron Configuration: $3d^{8}$\nHybridization: $dsp^{2}$\nUnpaired Electrons: 0\nMagnetic Property: Diamagnetic\n\nD. $[\\mathrm{Ni}(\\mathrm{H}_{2}\\mathrm{O})_{6}]^{2+}$\n\nNickel Oxidation State: $\\text{Ni}^{2+}$\nElectron Configuration: $3d^{8}$\nHybridization: $sp^{3}d^{2}$\nUnpaired Electrons: 2\nMagnetic Property: Paramagnetic\n\nE. $\\mathrm{Ni}(\\mathrm{PPh}_{3})_{4}$\n\nNickel Oxidation State: $\\text{Ni}$ (neutral)\nElectron Configuration: $3d^{8}4s^{2}$\nHybridization: $sp^{3}$\nUnpaired Electrons: 0\nMagnetic Property: Diamagnetic\nOverall, complexes A and D are paramagnetic as they have unpaired electrons."
  ],
  [
    "The correct order of the wavelength of light absorbed by the following complexes is,\nA. $[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]^{3+}$\nB. $[\\mathrm{Co}(\\mathrm{CN})_{6}]^{3-}$\nC. $[\\mathrm{Cu}(\\mathrm{H}_{2}\\mathrm{O})_{4}]^{2+}$\nD. $[\\mathrm{Ti}(\\mathrm{H}_{2}\\mathrm{O})_{6}]^{3+}$\nChoose the correct answer from the options given below:",
    [
      "C $<$ D $<$ A $<$ B",
      "C $<$ A $<$ D $<$ B",
      "B $<$ D $<$ A $<$ C",
      "B $<$ A $<$ D $<$ C"
    ],
    4,
    "NEET 2025 · Crystal Field Theory Cft",
    "$\\lambda \\propto \\frac{1}{\\text{ strength of ligand }}$\n$\\lambda \\propto \\frac{1}{\\text{ splitting }}$\n\nA. $[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]^{3+}$; 475 nm\nB. $[\\mathrm{Co}(\\mathrm{CN})_{6}]^{3-}\\ ;\\ 310\\ \\mathrm{nm}$\nC. $[\\mathrm{Cu}(\\mathrm{H}_{2}\\mathrm{O})_{4}]^{2+}\\ ;\\ 600\\ \\mathrm{nm}$\nD. $[\\mathrm{Ti}(\\mathrm{H}_{2}\\mathrm{O})_{6}]^{3+}\\ ;\\ 498\\ \\mathrm{nm}$\nOrder of $\\lambda =\\mathrm{C}>\\mathrm{D}>\\mathrm{A}>\\mathrm{B}$"
  ],
  [
    "Ethylene diaminetetraacetate ion is a/an:",
    [
      "hexadentate ligand",
      "ambidentate ligand",
      "monodentate ligand",
      "bidentate ligand"
    ],
    1,
    "NEET 2024 (Re-Examination) · Nomenclature Of Coordination Compounds",
    "Ethylene diaminetetraacetate\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly067cz1/0889132d-9ab0-4274-a196-00a7d015635d/3c585c70-361d-11ef-b9ac-151d0aafa42d/file-jaoe38c1ly067d15.png]]\n\nIt is hexadentate as it can bind through two nitrogen and four oxygen atoms to a central metal ion."
  ],
  [
    "Which of the following is not an ambidentate ligand?",
    [
      "$\\mathrm{C}_{2}\\mathrm{O}_{4}^{2-}$",
      "SCN${}^{-}$",
      "NO${}_{2}^{-}$",
      "CN${}^{-}$"
    ],
    1,
    "NEET 2024 (Re-Examination) · Nomenclature Of Coordination Compounds",
    "Ambidentate ligands are those ligands which have two different donor atoms and either of two donor atom is attached to the metal during complex formation.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly09bdl7/f94314ba-e0e1-4bd6-9505-979accc33288/6766bcc0-3629-11ef-a05f-cb2126b8c389/file-jaoe38c1ly09bdl8.png]]"
  ],
  [
    "$[\\mathrm{Mn}_{2}(\\mathrm{CO})_{10}]$ and $[\\mathrm{Co}_{2}(\\mathrm{CO})_{8}]$ structures have\nA. Metal-Metal linkage\nB. Terminal CO groups\nC. Bridging CO groups\nD. Metal in zero oxidation state\nChoose the correct answer from the options given below",
    [
      "Only A, B, C",
      "Only B, C, D",
      "Only A, C, D",
      "Only A, B, D"
    ],
    4,
    "NEET 2024 (Re-Examination) · Application Of Coordination Compound And Organometallic Compounds",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly0v43g6/74bda44e-3ffc-4805-be63-ea4b58feaf69/a5bef870-367e-11ef-9361-ddcbb8a49b50/file-jaoe38c1ly0v43hz.png]]\n\nA. Metal-Metal linkage present.\nB. Terminal CO groups are present\nC. In $[\\mathrm{Mn}_{2}(\\mathrm{CO})_{10}]$ bridging $\\mathrm{CO}$ groups are not present.\nD. Metal is in zero oxidation state."
  ],
  [
    "Match List I with List II.\n\n[[TABLE]]\n[[TH]] || List I (Complex) || || List II (Type of isomerism)\nA. || $[\\mathrm{Co}(\\mathrm{NH}_{3})_{5}(\\mathrm{NO}_{2})]\\mathrm{Cl}_{2}$ || I. || Solvate isomerism\nB. || $[\\mathrm{Co}(\\mathrm{NH}_{3})_{5}(\\mathrm{SO}_{4})]\\mathrm{Br}$ || II. || Linkage isomerism\nC. || $[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}][\\mathrm{Cr}(\\mathrm{CN})_{6}]$ || III. || Ionization isomerism\nD. || $[\\mathrm{Co}(\\mathrm{H}_{2}\\mathrm{O})_{6}]\\mathrm{Cl}_{3}$ || IV. || Coordination isomerism\n[[/TABLE]]\n\nChoose the correct answer from the options given below:",
    [
      "A-II, B-III, C-IV, D-I",
      "A-I, B-III, C-IV, D-II",
      "A-I, B-IV, C-III, D-II",
      "A-II, B-IV, C-III, D-I"
    ],
    1,
    "NEET 2024 · Isomerism Of Coordination Compounds",
    "[[TABLE]]\n[[TH]]A. || $[\\mathrm{Co}(\\mathrm{NH}_{3})_{5}(\\mathrm{NO}_{2})]\\mathrm{Cl}_{2}$ || I. || Linkage isomerism due to 'N' and 'O' linkage by NO${}_{2}$\nB. || $[\\mathrm{Co}(\\mathrm{NH}_{3})_{5}(\\mathrm{SO}_{4})]\\mathrm{Br}$ || II. || Ionization isomerism\nC. || $[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}][\\mathrm{Cr}(\\mathrm{CN})_{6}]$ || III. || Coordination isomerism\nD. || $[\\mathrm{Co}(\\mathrm{H}_{2}\\mathrm{O})_{6}]\\mathrm{Cl}_{3}$ || IV. || Solvate isomerism\n[[/TABLE]]"
  ],
  [
    "Given below are two statements :\nStatement I: Both $[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]^{3+}$ and $[\\mathrm{CoF}_{6}]^{3-}$ complexes are octahedral but differ in their magnetic behaviour.\nStatement II: $[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]^{3+}$ is diamagnetic whereas $[\\mathrm{CoF}_{6}]^{3-}$ is paramagnetic.\nIn the light of the above statements, choose the correct answer from the options given below:",
    [
      "Both Statement I and Statement II are true",
      "Both Statement I and Statement II are false",
      "Statement I is true but Statement II is false",
      "Statement I is false but Statement II is true"
    ],
    1,
    "NEET 2024 · Crystal Field Theory Cft",
    "$\\text{ In }[\\mathrm{Co}(\\mathrm{NH}_{3})6]^{3+},\\mathrm{Co}^{3+}\\text{ ion is having }3\\ \\mathrm{d}^{6}\\text{ configuration. }$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lvwmxhh7/b4d81c36-2003-4c7a-af71-1704a9c3aaa7/138788b0-0c93-11ef-b793-21d3b99c5566/file-1lvwmxhh8.png]]\n\n$\\text{ In presence of }\\mathrm{NH}_{3}\\text{ ligand, pairing of electrons takes place and it becomes diamagnetic complex ion. }$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lvwmynpz/93859f85-e5d8-42e7-8b42-d8546ecfe486/34296a70-0c93-11ef-b793-21d3b99c5566/file-1lvwmynq0.png]]\n\n$\\therefore \\ [\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]^{3+}$ is octahedral with $\\mathrm{d}^{2}\\mathrm{sp}^{3}$ hybridisation and it is diamagnetic in nature.\nIn case of [CoF6]3-, Co is in +3 oxidation state and it is having 3d6 configuration.\nIn presence of weak field $\\mathrm{F}$ - ligand, pairing does not take place.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lvwn0nyl/95269ca7-fd32-4fcd-88a2-c3a8562a79c7/6bf6ffd0-0c93-11ef-b793-21d3b99c5566/file-1lvwn0nym.png]]\n\n$\\therefore \\ \\ln [\\mathrm{CoF}_{6}]^{3-},\\mathrm{Co}^{3+}\\text{ is }\\mathrm{sp}^{3}\\ \\mathrm{d}^{2}\\text{ hybridised with four unpaired electrons, so it is paramagnetic in nature. }$"
  ],
  [
    "Given below are two statements :\nStatement I : $[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]^{3+}$ is a homoleptic complex whereas $[\\mathrm{Co}(\\mathrm{NH}_{3})_{4}\\mathrm{Cl}_{2}]^{+}$ is a heteroleptic complex.\nStatement II : Complex $[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]^{3+}$ has only one kind of ligands but $[\\mathrm{Co}(\\mathrm{NH}_{3})_{4}\\mathrm{Cl}_{2}]^{+}$ has more than one kind of ligands.\nIn the light of the above statements, choose the correct answer from the options given below.",
    [
      "Both Statement I and Statement II are true",
      "Both Statement I and Statement II are false",
      "Statement I is true but Statement II is false",
      "Statement I is false but Statement II is true"
    ],
    1,
    "NEET 2024 · Nomenclature Of Coordination Compounds",
    "To determine the correctness of these statements and choose the correct option, we need to understand the concepts of homoleptic and heteroleptic complexes:\nHomoleptic Complex: A complex in which a central atom is surrounded by only one kind of donor atom or identical ligands is known as a homoleptic complex. An example would be $[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]^{3+}$, where all the ligands are ammonia ($\\mathrm{NH}_{3}$).\nHeteroleptic Complex: A complex in which a central atom is surrounded by more than one kind of donor atom or different ligands is known as a heteroleptic complex, such as $[\\mathrm{Co}(\\mathrm{NH}_{3})_{4}\\mathrm{Cl}_{2}]^{+}$ which contains two different types of ligands, ammonia ($\\mathrm{NH}_{3}$) and chloride ($\\mathrm{Cl}^{-}$).\nStatement I: $[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]^{3+}$ is a homoleptic complex whereas $[\\mathrm{Co}(\\mathrm{NH}_{3})_{4}\\mathrm{Cl}_{2}]^{+}$ is a heteroleptic complex.\nThis statement is accurate because $[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]^{3+}$ indeed is a homoleptic complex as it consists only of ammonia ligands. Conversely, $[\\mathrm{Co}(\\mathrm{NH}_{3})_{4}\\mathrm{Cl}_{2}]^{+}$ is a heteroleptic complex, containing both ammonia and chloride ligands.\nStatement II: Complex $[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]^{3+}$ has only one kind of ligands but $[\\mathrm{Co}(\\mathrm{NH}_{3})_{4}\\mathrm{Cl}_{2}]^{+}$ has more than one kind of ligands.\nThis statement is also true. As explained, in $[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]^{3+}$, there is only one type of ligand (ammonia), and in $[\\mathrm{Co}(\\mathrm{NH}_{3})_{4}\\mathrm{Cl}_{2}]^{+}$, there are two different types of ligands (ammonia and chloride), which is consistent with the definition provided.\nConclusion: Both Statement I and Statement II are true. Therefore, the correct choice is:\nOption A: Both Statement I and Statement II are true"
  ],
  [
    "Which of the following forms a set of complex and a double salt, respectively?",
    [
      "$\\mathrm{CuSO}_{4}\\cdot 5\\mathrm{H}_{2}\\mathrm{O}$ and $\\mathrm{CuCl}_{2},4\\mathrm{NH}_{3}$",
      "$\\mathrm{PtCl}_{2}\\cdot 2\\mathrm{NH}_{3}$ and $\\mathrm{PtCl}_{4}\\cdot 2\\mathrm{HCl}$",
      "$\\mathrm{K}_{2}[\\mathrm{Pt}(\\mathrm{NH}_{3})_{2}\\mathrm{Cl}_{2}]$ and $\\mathrm{KAl}(\\mathrm{SO}_{4})_{2}\\cdot 12\\mathrm{H}_{2}\\mathrm{O}$",
      "$\\mathrm{NiCl}_{2}\\cdot 6\\mathrm{H}_{2}\\mathrm{O}$ and $\\mathrm{NiCl}_{2}(\\mathrm{H}_{2}\\mathrm{O})_{4}$"
    ],
    3,
    "NEET 2023 Manipur · Nomenclature Of Coordination Compounds",
    "Complex salt is $\\mathrm{K}_{2}[\\mathrm{Pt}(\\mathrm{NH}_{3})_{2}\\mathrm{Cl}_{2}]$\nDouble salt is $\\mathrm{KAl}(\\mathrm{SO}_{4})_{2}\\cdot 12\\mathrm{H}_{2}\\mathrm{O}$ (potash alum)"
  ],
  [
    "Type of isomerism exhibited by compounds\n$[\\mathrm{Cr}(\\mathrm{H}_{2}\\mathrm{O})_{6}]\\mathrm{Cl}_{3},[\\mathrm{Cr}(\\mathrm{H}_{2}\\mathrm{O})_{5}\\mathrm{Cl}]\\mathrm{Cl}_{2}\\cdot \\mathrm{H}_{2}\\mathrm{O},[\\mathrm{Cr}(\\mathrm{H}_{2}\\mathrm{O})_{4}\\mathrm{Cl}_{2}]\\mathrm{Cl}\\cdot 2\\mathrm{H}_{2}\\mathrm{O}$ and the value of coordination number $(\\mathrm{CN})$ of central metal ion in all these compounds, respectively is :",
    [
      "Geometrical isomerism, CN = 2",
      "Optical isomerism, CN = 4",
      "Ionisation isomerism, CN = 4",
      "Solvate isomerism, CN = 6"
    ],
    4,
    "NEET 2023 Manipur · Isomerism Of Coordination Compounds",
    "Given complex compounds exhibit solvate isomerism having co-ordination number = 6."
  ],
  [
    "Homoleptic complex from the following complexes is :",
    [
      "Diamminechloridonitrito-N-platinum (II)",
      "Pentaamminecarbonatocobalt (III) chloride",
      "Triamminetriaquachromium (III) chloride",
      "Potassium trioxalatoaluminate (III)"
    ],
    4,
    "NEET 2023 · Nomenclature Of Coordination Compounds",
    "(1) $[\\mathrm{Pt}(\\mathrm{NH}_{3})_{2}\\mathrm{Cl}(\\mathrm{NO}_{2})]$\n(2) $[\\mathrm{Co}(\\mathrm{NH}_{3})_{5}(\\mathrm{CO}_{3})]\\mathrm{Cl}$\n(3) $[\\mathrm{Cr}(\\mathrm{NH}_{3})_{3}(\\mathrm{H}_{2}\\mathrm{O})_{3}]\\mathrm{Cl}_{3}$\n(4) $\\mathrm{K}_{3}[\\mathrm{Al}(\\mathrm{C}_{2}\\mathrm{O}_{4})_{3}]$\nOption 4 contain all ligands are of same type i.e. why complex will be homoleptic."
  ],
  [
    "Which complex compound is most stable?",
    [
      "$[\\mathrm{Co}(\\mathrm{NH}_{3})_{3}(\\mathrm{NO}_{3})_{3}]$",
      "$[\\mathrm{CoCl}_{2}(\\mathrm{en})_{2}]\\mathrm{NO}_{3}$",
      "$[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]_{2}(\\mathrm{SO}_{4})_{3}$",
      "$[\\mathrm{Co}(\\mathrm{NH}_{3})_{4}(\\mathrm{H}_{2}\\mathrm{O})\\mathrm{Br}](\\mathrm{NO}_{3})_{2}$"
    ],
    2,
    "NEET 2023 · Crystal Field Theory Cft",
    "due to Chelation effect of (en)."
  ],
  [
    "Match List-I with List-II :\n\n[[TABLE]]\n[[TH]] || List-I (Complexes) || || List-II (Types)\n(a) || $[Co(NH_{3})_{5}NO_{2}]Cl_{2}$ and $[Co(NH_{3})_{5}ONO]Cl_{2}$ || (i) || ionisation isomerism\n(b) || $[Cr(NH_{3})_{6}][Co(CN)_{6}]$ and $[Cr(CN)_{6}][Co(NH_{3})_{6}]$ || (ii) || coordination isomerism\n(c) || $[Co(NH_{3})_{5}(SO_{4})]Br$ and $[Co(NH_{3})_{5}Br]SO_{4}$ || (iii) || linkage isomerism\n(d) || $[Cr(H_{2}O)_{6}]Cl_{3}$ and $[Cr(H_{2}O)_{5}Cl]Cl_{2}\\ .\\ H_{2}O$ || (iv) || solvate isomerism\n[[/TABLE]]\n\nChoose the correct answer from the options given below :",
    [
      "(a)-(iv), (b)-(iii), (c)-(ii), (d)-(i)",
      "(a)-(iii), (b)-(i), (c)-(ii), (d)-(iv)",
      "(a)-(ii), (b)-(iii), (c)-(iv), (d)-(i)",
      "(a)-(iii), (b)-(ii), (c)-(i), (d)-(iv)"
    ],
    4,
    "NEET 2022 Phase 2 · Isomerism Of Coordination Compounds",
    "(a) $[Co(NH_{3})_{5}NO_{2}]Cl_{2}$ and $[Co(NH_{3})_{5}ONO]Cl_{2}$ $\\rightarrow$ linkage isomerism\n(b) $[Cr(NH_{3})_{6}][Co(CN)_{6}]$ and $[Cr(CN)_{6}][Co(NH_{3})_{6}]$ $\\rightarrow$ coordination isomerism\n(c) $[Co(NH_{3})_{5}(SO_{4})]Br$ and $[Co(NH_{3})_{5}Br]SO_{4}$ $\\rightarrow$ ionisation isomerism\n(d) $[Cr(H_{2}O)_{6}]Cl_{3}$ and $[Cr(H_{2}O)_{5}Cl]Cl_{2}\\ .\\ H_{2}O$ $\\rightarrow$ solvate isomerism\n(a)-(iii), (b)-(ii), (c)-(i), (d)-(iv)"
  ],
  [
    "Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A) : The metal carbon bond in metal carbonyls possesses both $\\sigma$ and $\\pi$ character.\nReason (R) : The ligand to metal bond is a $\\pi$ bond and metal to ligand bond is a $\\sigma$ bond.\nIn the light of the above statements, choose the most appropriate answer from the options given below.",
    [
      "(A) is not correct but (R) is correct",
      "Both (A) and (R) are correct and (R) is the correct explanation of (A)",
      "Both (A) and (R) are correct but (R) is not the correct explanation of (A)",
      "(A) is correct but (R) is not correct"
    ],
    4,
    "NEET 2022 Phase 2 · Werner's Theory And Valence Bond Theory",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl4fyx7/60e53fff-d7fd-4b94-9a09-3918bc83297f/4426d5b0-a1e2-11ed-86df-09b64f1bed76/file-1ldl4fyx8.png]]\n\nIn case of metal carbonyls, the bonding has both $\\sigma$ and $\\pi$ nature, where ligand to metal bond is '$\\sigma$' (coordinate) bond and metal to ligand bond is '$\\pi$' (synergic) bond."
  ],
  [
    "The IUPAC name of the complex -\n[Ag(H[[SUB:2]]O)[[SUB:2]]][Ag(CN)[[SUB:2]]] is:",
    [
      "dicyanidosilver(II) diaquaargentate (II)",
      "diaquasilver(II) dicyanidoargentate(II)",
      "dicyanidosilver(I) diaquaargentate(I)",
      "diaquasilver(I) dicyanidoargentate(I)"
    ],
    4,
    "NEET 2022 Phase 1 · Nomenclature Of Coordination Compounds",
    "[Ag(H[[SUB:2]]O)[[SUB:2]]][Ag(CN)[[SUB:2]]]\nIUPAC name : diaquasilver(I) dicyanidoargentate(I)"
  ],
  [
    "The order of energy absorbed which is responsible for the color of complexes\n(A) [Ni(H[[SUB:2]]O)[[SUB:2]](en)[[SUB:2]]][[SUP:2+]]\n(B) [Ni(H[[SUB:2]]O)[[SUB:4]](en)][[SUP:2+]] and\n(C) [Ni(en)[[SUB:3]]][[SUP:2+]]\nis",
    [
      "(A) > (B) > (C)",
      "(C) > (B) > (A)",
      "(C) > (A) > (B)",
      "(B) > (A) > (C)"
    ],
    3,
    "NEET 2022 Phase 1 · Crystal Field Theory Cft",
    "Stronger the field strength of ligand, higher will be the energy absorbed by the complex.\n$\\Rightarrow$ 'en' has a stronger field strength than 'H[[SUB:2]]O' according to spectrochemical series\n$\\therefore$ Correct order of energy absorbed will be :\n[Ni(en)[[SUB:3]]][[SUP:2+]] > [Ni(H[[SUB:2]]O)[[SUB:2]](en)[[SUB:2]]][[SUP:2+]] > [Ni(H[[SUB:2]]O)[[SUB:4]](en)][[SUP:2+]]\ni.e. (C) > (A) > (B)"
  ],
  [
    "Ethylene diaminetetraacetate (EDTA) ion is :",
    [
      "Tridentate ligand with three \"N\" donor atoms",
      "hexadentate ligand with four \"O\" and two \"N\" donor atoms",
      "Unidentate ligand",
      "Bidentate ligand with two \"N\" donor atoms"
    ],
    2,
    "NEET 2021 · Nomenclature Of Coordination Compounds",
    "Ethylene diaminetetraacetate (EDTA) ion is a hexadented ligand having four donor oxygen atoms and two donor nitrogen atoms\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwmozgbj/a1ffd00d-75f2-40d4-ae3e-f8835588f6fa/b3c1b600-522f-11ec-a605-117f1dc7c894/file-1kwmozgbk.png]]"
  ],
  [
    "Match List-I with List-II :\n\n[[TABLE]]\n[[TH]] || List-I || || List-II\n(a) || $[Fe(CN)_{6}]^{3-}$ || (i) || 5.92 BM\n(b) || $[Fe(H_{2}O)_{6}]^{3+}$ || (ii) || 0 BM\n(c) || $[Fe(CN)_{6}]^{4-}$ || (iii) || 4.90 BM\n(d) || $[Fe(H_{2}O)_{6}]^{2+}$ || (iv) || 1.73 BM\n[[/TABLE]]\n\nChoose the correct answer from the options given below.",
    [
      "(a)-(iv), (b)-(i), (c)-(ii), (d)-(iii)",
      "(a)-(iv), (b)-(ii), (c)-(i), (d)-(iii)",
      "(a)-(ii), (b)-(iv), (c)-(iii), (d)-(i)",
      "(a)-(i), (b)-(iii), (c)-(iv), (d)-(ii)"
    ],
    1,
    "NEET 2021 · Crystal Field Theory Cft",
    "Magnetic moment, $\\mu =\\sqrt{n(n+2)}$ BM (where n = number of unpaired electrons)\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwo2w15w/8dd6f0a8-6f38-4cfb-aeed-ff87ecd6ec63/dd13fa40-52f2-11ec-a574-0f19f709ddbf/file-1kwo2w15x.png]]"
  ],
  [
    "Match the coordination number and type of hybridisation with distribution of hybrid orbitals in space based on Valence bond theory.\n\n[[TABLE]]\nCoordination number and type of hybridisation || Distribution of hybrid orbitals in space\n(a) 4, $\\mathrm{sp}^{3}$ || (i) trigonal bipyramidal\n(b) 4, $\\mathrm{dsp}^{2}$ || (ii) octahedral\n(c) 5, $\\mathrm{sp}^{3}\\mathrm{d}$ || (iii) tetrahedral\n(d) 6, $\\mathrm{d}^{2}\\mathrm{sp}^{3}$ || (iv) square planar\n[[/TABLE]]\n\nSelect the correct option :",
    [
      "(a)-(iii) (b)-(i) (c)-(iv) (d)-(ii)",
      "(a)-(ii) (b)-(iii) (c)-(iv) (d)-(i)",
      "(a)-(iii) (b)-(iv) (c)-(i) (d)-(ii)",
      "(a)-(iv) (b)-(i) (c)-(ii) (d)-(iii)"
    ],
    3,
    "NEET 2020 Phase 2 · Werner's Theory And Valence Bond Theory",
    "In valence bond theory the type of hybridisation fixes the arrangement of the hybrid orbitals:\n4, $\\mathrm{sp}^{3}$ $\\rightarrow$ tetrahedral: (a)-(iii)\n4, $\\mathrm{dsp}^{2}$ $\\rightarrow$ square planar: (b)-(iv)\n5, $\\mathrm{sp}^{3}\\mathrm{d}$ $\\rightarrow$ trigonal bipyramidal: (c)-(i)\n6, $\\mathrm{d}^{2}\\mathrm{sp}^{3}$ $\\rightarrow$ octahedral: (d)-(ii)"
  ],
  [
    "The calculated spin only magnetic moment of Cr[[SUP:2+]] ion is?",
    [
      "4.90 BM",
      "5.92 BM",
      "2.84 BM",
      "3.87 BM"
    ],
    1,
    "NEET 2020 Phase 1 · Crystal Field Theory Cft",
    "Electronic configuration of $Cr:[Ar]3d^{5}4s^{1}$\n\nElectronic configuration of $Cr^{2+}$:[Ar]3d[[SUP:4]]\n\nNo. of unpaired electrons = 4\n\nSpin only magnetic moment = $\\sqrt{n(n+2)}$\n\nn = number of unpaired e[[SUP:$-$]]\n\nSpin only magnetic moment = $\\sqrt{4(4+2)}$\n\n= $\\sqrt{24}$\nBM\n\n= 4.9 BM"
  ],
  [
    "Urea reacts with water to form A which will decompose to form B. B when passed through Cu[[SUP:2+]] (aq), deep blue colour solution C is formed. What is the formula of C from the following?",
    [
      "$[Cu(NH_{3})_{4}]^{2+}$",
      "$Cu(OH)_{2}$",
      "$CuCO_{3}.Cu(OH)_{2}$",
      "$CuSO_{4}$"
    ],
    1,
    "NEET 2020 Phase 1 · Coordination Number",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixbnn7g/6463a33b-59a1-495a-8fd1-4a71c1da7b7b/2c86ced0-42dd-11eb-a18d-7b008893a728/file-1kixbnn7h-680w.jpeg]]"
  ],
  [
    "Which of the following is the correct order of increasing field strength of ligands to form coordination compounds?",
    [
      "SCN[[SUP:$-$]] < F[[SUP:$-$]] < CN[[SUP:$-$]] < C[[SUB:2]]O[[SUB:4]][[SUP:2-]]",
      "F[[SUP:$-$]] < SCN[[SUP:$-$]] < C[[SUB:2]]O[[SUB:4]][[SUP:2-]] < CN[[SUP:$-$]]",
      "CN[[SUP:$-$]] < C[[SUB:2]]O[[SUB:4]][[SUP:2-]] < SCN[[SUP:$-$]] < F[[SUP:$-$]]",
      "SCN[[SUP:$-$]] < F[[SUP:$-$]] < C[[SUB:2]]O[[SUB:4]][[SUP:2-]] < CN[[SUP:$-$]]"
    ],
    4,
    "NEET 2020 Phase 1 · Crystal Field Theory Cft",
    "Spectrochemical series (as given in NCERT) :\n$I^{-}<Br^{-}<SCN^{-}<Cl^{-}<S^{-2}<F^{-}<OH^{-}<C_{2}O_{4}^{2-}<H_{2}O<NCS^{-}<EDTA^{4-}<NH_{3}<en<CN^{-}<CO$"
  ],
  [
    "The Crystal Field Stabilisation Energy (CFSE) for $[\\mathrm{CoCl}_{6}]^{4-}$ is $18000\\ \\mathrm{cm}^{-1}$. The CFSE for $[\\mathrm{CoCl}_{4}]^{2-}$ will be",
    [
      "$8000\\ \\mathrm{cm}^{-1}$",
      "$6000\\ \\mathrm{cm}^{-1}$",
      "$16000\\ \\mathrm{cm}^{-1}$",
      "$18000\\ \\mathrm{cm}^{-1}$"
    ],
    1,
    "NEET 2019 (Odisha) · Crystal Field Theory Cft",
    "Both complexes have the same metal ion ($\\mathrm{Co}^{2+}$) and the same ligand ($\\mathrm{Cl}^{-}$); only the geometry differs.\nFor the same metal ion and ligands, $\\Delta _{t}=\\frac{4}{9}\\Delta _{o}$.\nTaking the given value as the octahedral splitting: $\\Delta _{t}=\\frac{4}{9}\\times 18000\\ \\mathrm{cm}^{-1}=8000\\ \\mathrm{cm}^{-1}$.\n(The question uses \"CFSE\" for the splitting energy $\\Delta$; this is the intended relation.)"
  ],
  [
    "What is the correct electronic configuration of the central atom in K[[SUB:4]][Fe(CN)[[SUB:6]]] based on crystal field theory?",
    [
      "$t_{2g}^{4}e_{g}^{2}$",
      "$t_{2g}^{6}e_{g}^{0}$",
      "$e^{3}t_{2}^{3}$",
      "$e^{4}t_{2}^{2}$"
    ],
    2,
    "NEET 2019 · Crystal Field Theory Cft",
    "Fe : [Ar]3d[[SUP:6]]4s[[SUP:2]]\n\nFe[[SUP:2+]] : 3d[[SUP:6]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9oz2d9c/2b1be917-cc3a-4a6d-bb4e-8dad3cbedc8f/b7b1ca00-8c17-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9oz2d9d-500w.jpg]]"
  ],
  [
    "The type of isomerism shown by the complex\n[CoCl[[SUB:2]](en)[[SUB:2]]] is",
    [
      "geometrical isomerism",
      "coordination isomerism",
      "ionization isomerism",
      "linkage isomerism."
    ],
    1,
    "NEET 2018 · Isomerism Of Coordination Compounds",
    "[CoCl[[SUB:2]](en)[[SUB:2]]] shows geometrical isomerism and exist in cis and trans form.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka15k6ot/ec0dacaf-07c5-4ba4-afad-9efb21b9cc87/85c068d0-92ca-11ea-aedc-f1c8d8e0194b/file-1qpqahkka15k6ou-424w.png]]"
  ],
  [
    "The geometry and magnetic behaviour of the\ncomplex [Ni(CO)[[SUB:4]]] are",
    [
      "square planar geometry and diamagnetic",
      "tetrahedral geometry and diamagnetic",
      "square planar geometry and paramagnetic",
      "tetrahedral geometry and paramagnetic."
    ],
    2,
    "NEET 2018 · Crystal Field Theory Cft",
    "Ni(28) : [Ar]3d[[SUP:8]]4s[[SUP:2]]\n\nCO is a strong field ligand, so unpaired\nelectrons get paired. Hence, configuration\nwould be:\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka15r0o1/da563cb9-f712-4beb-90b2-a10349d92b0e/43c39910-92cb-11ea-aedc-f1c8d8e0194b/file-1qpqahkka15r0o2-443w.png]]\n\nFor, four ‘CO’-ligands hybridisation would be sp3\nand thus the complex would be diamagnetic and of\ntetrahedral geometry."
  ],
  [
    "Iron carbonyl, Fe(CO)[[SUB:5]]\nis",
    [
      "tetranuclear",
      "mononuclear",
      "trinuclear",
      "dinuclear"
    ],
    2,
    "NEET 2018 · Nomenclature Of Coordination Compounds",
    "Based on the number of metal atoms present\nin a complex, they are classified into mononuclear,\ndinuclear, trinuclear and so on. e.g. :\n\nFe(CO)[[SUB:5]] : mononuclear\n\nCo[[SUB:2]](CO)[[SUB:8]] : dinuclear\n\nFe[[SUB:3]](CO)[[SUB:12]] : trinuclear"
  ],
  [
    "An example of a sigma bonded organometallic compound is",
    [
      "Grignard's reagent",
      "ferrocene",
      "cobaltocene",
      "ruthenocene."
    ],
    1,
    "NEET 2017 · Application Of Coordination Compound And Organometallic Compounds",
    "Grignard's reagent is an organometallic compound in which carbon atom is bonded to metal ion with sigma bond while in ruthenocene, ferrocene and cobaltocene are the organo metallic compounds in which carbon atom is attached to metal ion through $\\pi$-bonding."
  ],
  [
    "The correct order of the stoichiometries of AgCl formed when AgNO[[SUB:3]] in excess is treated with the complexes : CoCl[[SUB:3]].6NH[[SUB:3]], CoCl[[SUB:3]].5NH[[SUB:3]], CoCl[[SUB:3]].4NH[[SUB:3]] respectively is",
    [
      "3AgCl, 1AgCl, 2AgCl",
      "3AgCl, 2AgCl, 1AgCl",
      "2AgCl, 3AgCl, 2AgCl",
      "1AgCl, 3AgCl, 2AgCl"
    ],
    2,
    "NEET 2017 · Application Of Coordination Compound And Organometallic Compounds",
    "[Co(NH[[SUB:3]])[[SUB:6]]]Cl[[SUB:3]] + 3AgNO[[SUB:3]] $\\rightarrow$ 3AgCl $\\downarrow$ + [Co(NH[[SUB:3]])[[SUB:6]]](NO[[SUB:3]])[[SUB:3]]\n\n[Co(NH[[SUB:3]])[[SUB:5]]Cl]Cl[[SUB:2]] + 2AgNO[[SUB:3]] $\\rightarrow$ 2AgCl $\\downarrow$ + [Co(NH[[SUB:3]])[[SUB:5]]Cl](NO[[SUB:3]])[[SUB:2]]\n\n[Co(NH[[SUB:3]])[[SUB:4]]Cl[[SUB:2]]]Cl + AgNO[[SUB:3]] $\\rightarrow$ AgCl $\\downarrow$ + [Co(NH[[SUB:3]])[[SUB:4]]Cl[[SUB:2]]]NO[[SUB:3]]"
  ],
  [
    "Correct increasing order for the wavelengths of absorption in the visible region for the complexes of Co[[SUP:3+]] is",
    [
      "[Co(H[[SUB:2]]O)[[SUB:6]]][[SUP:3+]], [Co(en)[[SUB:3]]][[SUP:3+]], [Co(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]]",
      "[Co(H[[SUB:2]]O)[[SUB:6]]][[SUP:3+]], [Co(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]], [Co(en)[[SUB:3]]][[SUP:3+]]",
      "[Co(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]], [Co(en)[[SUB:3]]][[SUP:3+]], [Co(H[[SUB:2]]O)[[SUB:6]]][[SUP:3+]]",
      "[Co(en)[[SUB:3]]][[SUP:3+]], [Co(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]], [Co(H[[SUB:2]]O)[[SUB:6]]][[SUP:3+]]"
    ],
    4,
    "NEET 2017 · Crystal Field Theory Cft",
    "Increasing order of wavelength of absorption is\n\n$\\Delta$[[SUB:0]] = en > NH[[SUB:3]] > H[[SUB:2]]O\n\n$\\Delta$[[SUB:0]] = E = $\\frac{hc}{\\lambda}$\n\nThus, increasing order of wavelength of absorption is:\n\n[Co(en)[[SUB:3]]][[SUP:3+]] $<$ [Co(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]] $<$ [Co(H[[SUB:2]]O)[[SUB:6]]][[SUP:3+]]"
  ],
  [
    "Pick out the correct statement with respect to [Mn(CN)[[SUB:6]]][[SUP:3$-$]].",
    [
      "It is sp[[SUP:3]]d[[SUP:2]] hybridised and tetrahedral.",
      "It is d[[SUP:2]]sp[[SUP:3]] hybridised and octahedral.",
      "It is dsp[[SUP:2]] hybridised and square planar.",
      "It is sp[[SUP:3]]d[[SUP:2]] hybridised and octahedral."
    ],
    2,
    "NEET 2017 · Crystal Field Theory Cft",
    "[[SUB:25]]Mn = [Ar] 3d[[SUP:5]]4s[[SUP:2]]\n\nMn[[SUP:+3]]\n= [Ar] 3d[[SUP:4]]\n\nCN[[SUP:–]] is a strong field ligand thus, it causes pairing of electrons in 3d-orbital.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8ojtgqx/9ca614c8-ef1c-44f5-935f-a04c8fc23f95/dfca6f90-780f-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8ojtgqy-320w.png]]\n\nAs, coordination number of Mn = 6, so it will form an octahedral complex."
  ],
  [
    "The correct increasing order of trans-effect of the following species is",
    [
      "NH[[SUB:3]] > CN[[SUP:$-$]] > Br[[SUP:$-$]] > C[[SUB:6]]H[[SUB:5]][[SUP:$-$]]",
      "CN[[SUP:$-$]] > C[[SUB:6]]H[[SUB:5]][[SUP:$-$]] > Br[[SUP:$-$]] > NH[[SUB:3]]",
      "Br[[SUP:$-$]] > CN[[SUP:$-$]] > NH[[SUB:3]] > C[[SUB:6]]H[[SUB:5]][[SUP:$-$]]",
      "CN[[SUP:$-$]] > Br[[SUP:$-$]] > C[[SUB:6]]H[[SUB:5]][[SUP:$-$]] > NH[[SUB:3]]"
    ],
    2,
    "NEET 2016 Phase 2 · Application Of Coordination Compound And Organometallic Compounds",
    "The intensity of the trans-effect as measured by the increase in rate of substitution of the trans ligand) follows the sequence :\n\nCN[[SUP:$-$]] > C[[SUB:6]]H[[SUB:5]][[SUP:$-$]] > Br[[SUP:$-$]] > NH[[SUB:3]]"
  ],
  [
    "Jahn-Teller effect is not observed in high spin complexes of",
    [
      "d[[SUP:7]]",
      "d[[SUP:8]]",
      "d[[SUP:4]]",
      "d[[SUP:9]]"
    ],
    2,
    "NEET 2016 Phase 2 · Crystal Field Theory Cft",
    "Jahn-Teller distortion is generally significant for asymmetrically occupied e[[SUB:g]] orbitals as they are directed towards the ligands and the energy gain is more.\n\nOn the other hand in unevenly occupied t[[SUB:2g]] orbitals, the John-Teller distortion is very weak. Since the t[[SUB:2g]] orbitals does not point directly at the ligand and thus energy gain is less.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8om1m4d/297a353d-3d73-4f07-bd32-289f5ad97db8/94ac4ed0-7818-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8om1m4e-320w.png]]"
  ],
  [
    "Which of the following has longest C$-$O bond length? (Free C$-$O bond length in CO is 1.128 $A^{o}$.)",
    [
      "[Fe(CO)[[SUB:4]]][[SUP:2$-$]]",
      "[Mn(CO)[[SUB:6]]][[SUP:+]]",
      "Ni(CO)[[SUB:4]]",
      "[Co(CO)[[SUB:4]]][[SUP:$-$]]"
    ],
    1,
    "NEET 2016 Phase 1 · Crystal Field Theory Cft",
    "[Fe(CO)[[SUB:4]]][[SUP:2$-$]] has the lowest C—O bond order means the longest bond length.\n\nSince metal atom is carrying maximum –ve charge therefore it would show maximum synergic bonding as a resultant C—O bond length would be maximum."
  ],
  [
    "The hybridization involved in complex [Ni(CN)[[SUB:4]]][[SUP:$2-$]] is (At. No. Ni = 28)",
    [
      "sp[[SUP:3]]",
      "d[[SUP:2]]sp[[SUP:2]]",
      "d[[SUP:2]]sp[[SUP:3]]",
      "dsp[[SUP:2]]"
    ],
    4,
    "AIPMT 2015 · Werner's Theory And Valence Bond Theory",
    "Electronic configuration of Ni[[SUP:2+]] : 3d[[SUP:8]]4s[[SUP:0]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8omigxw/4c498197-b4b2-4cf6-b85c-b308655f052a/696d6040-781a-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8omigxx-500w.png]]\n\nPairing of electrons in d-orbital takes place due to the presence of strong field ligand (CN [[SUP:-]])."
  ],
  [
    "The name of complex ion, [Fe(CN)[[SUB:6]]][[SUP:3$-$]] is",
    [
      "hexacyanitoferrate (III) ion",
      "tricyanoferrate (III) ion",
      "hexacyanidoferrate (III) ion",
      "hexacyanoiron (III) ion."
    ],
    3,
    "AIPMT 2015 · Nomenclature Of Coordination Compounds",
    "[Fe(CN)[[SUB:6]]]\n[[SUP:3–]]\n\nx – 6 = –3\n\nx = +6 – 3\n\nx = +3\n\nHexa cyanido ferrate (III) ion."
  ],
  [
    "The sum of coordination number and oxidation number of the metal M in the complex [M(en)[[SUB:2]](C[[SUB:2]]O[[SUB:4]])]Cl (where en is ethylenediamine) is",
    [
      "6",
      "7",
      "8",
      "9"
    ],
    4,
    "AIPMT 2015 · Coordination Number",
    "[M (en)[[SUB:2]](C[[SUB:2]]O[[SUB:4]])]Cl\n\nx + 0 – 2 – 2 – 1 = 0\n\nx = + 2 + 1\n\nx = + 3\n\nWe know that coordination number is defined as the total number of binding sites attached to the metal.\n\n$\\therefore$ Coordination number = 6\n\nSum of oxidation number and coordination number = 3 + 6 = 9"
  ],
  [
    "Number of possible isomers for the complex [Co(en)[[SUB:2]]Cl[[SUB:2]]]Cl will be (en = ethylenediamine)",
    [
      "1",
      "3",
      "4",
      "2"
    ],
    2,
    "AIPMT 2015 · Isomerism Of Coordination Compounds",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8opvm5m/d5de8caa-6180-4e8f-986b-3e2eec6fc083/925c94a0-7827-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8opvm5n-320w.png]]\n\n$\\therefore$ Total possible isomers = 3"
  ],
  [
    "Cobalt (III) chloride forms several octahedral complexes with ammonia. Which of the following will not give test for chloride ions with silver nitrate at 25[[SUP:o]]C?",
    [
      "CoCl[[SUB:3]] $\\cdot$ 5NH[[SUB:3]]",
      "CoCl[[SUB:3]] $\\cdot$ 6NH[[SUB:3]]",
      "CoCl[[SUB:3]] $\\cdot$ 3NH[[SUB:3]]",
      "CoCl[[SUB:3]] $\\cdot$ 4NH[[SUB:3]]"
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Application Of Coordination Compound And Organometallic Compounds",
    "As For octahedral complexes, coordination number is 6.\n\nCoCl[[SUB:3]] . 3NH[[SUB:3]] or [Co(NH[[SUB:3]])[[SUB:3]]Cl[[SUB:3]]] will not give test for chloride ions with silver nitrate due to absence of ionisable chloride atoms."
  ],
  [
    "Which of these statements about [Co(CN)[[SUB:6]]][[SUP:3$-$]] is true?",
    [
      "[Co(CN)[[SUB:6]]][[SUP:3$-$]] has four unpaired electrons and will be in a high-spin configuration.",
      "[Co(CN)[[SUB:6]]][[SUP:3$-$]] has no unpaired electrons and will be in a high-spin configuration.",
      "[Co(CN)[[SUB:6]]][[SUP:3$-$]] has no unpaired electrons and will be in a low-spin configuration.",
      "[Co(CN)[[SUB:6]]][[SUP:3$-$]] has four unpaired electrons and will be in a low-spin configuration."
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Crystal Field Theory Cft",
    "[Co(CN)[[SUB:6]]][[SUP:3$-$]]\n\noxidation no. of Co = +3\n\nCo[[SUP:+3]] = [Ar] 3d[[SUP:6]] 4s[[SUP:0]]\n\nCN[[SUP:–]] is a strong field ligand and as it approaches the metal ion the electrons must pair up.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8oxrmzl/132397f3-613b-4352-b702-cd1bce38c229/6ccd2910-7846-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8oxrmzm-680w.png]]\n\n$\\therefore$ [Co(CN)6][[SUP:3–]] has no unpaired electrons and will be in a low spin configuration."
  ],
  [
    "Among the following complexes the one which shows zero crystal field stabilization energy (CFSE) is",
    [
      "[Mn(H[[SUB:2]]O)[[SUB:6]]][[SUP:3+]]",
      "[Fe(H[[SUB:2]]O)[[SUB:6]]][[SUP:3+]]",
      "[Co(H[[SUB:2]]O)[[SUB:6]]][[SUP:2+]]",
      "[Co(H[[SUB:2]]O)[[SUB:6]]][[SUP:3+]]"
    ],
    2,
    "AIPMT 2014 · Crystal Field Theory Cft",
    "CFSE for octahedral complex\n\n= [– 0.4 (t[[SUB:2g]] electrons) + 0.6 (e[[SUB:g]] electrons)] $\\Delta$[[SUB:0]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8oxysdm/83d8fbcd-4411-49cd-9686-7603059affce/33a0f8a0-7847-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8oxysdn-320w.png]]"
  ],
  [
    "Which of the following complexes is used to be as an anticancer agent?",
    [
      "mer-[Co(NH[[SUB:3]])[[SUB:3]]Cl[[SUB:3]]]",
      "cis-PtCl[[SUB:2]](NH[[SUB:3]])[[SUB:2]]]",
      "cis-K[[SUB:2]][PtCl[[SUB:2]]Br[[SUB:2]]",
      "Na[[SUB:2]]CoCl[[SUB:4]]"
    ],
    2,
    "AIPMT 2014 · Application Of Coordination Compound And Organometallic Compounds",
    "Among the options listed, Option B, cis-PtCl[[SUB:2]](NH[[SUB:3]])[[SUB:2]]], is the one used as an anticancer agent. This compound is commonly known as Cisplatin. It's a platinum-based drug used in chemotherapy and is effective in treating various types of cancers, including testicular, ovarian, and bladder cancer.\nThe effectiveness of Cisplatin in cancer treatment lies in its ability to form platinum-DNA adducts, which interfere with DNA repair mechanisms, leading to cell apoptosis (programmed cell death) in rapidly dividing cells, such as cancer cells."
  ],
  [
    "Nitrogen detection in an organic compound is carried out by Lassaigne's test. The blue colour formed corresponds to which of the following formulae?",
    [
      "Fe[[SUB:3]][Fe(CN)[[SUB:6]]][[SUB:2]]",
      "Fe[[SUB:4]][Fe(CN)[[SUB:6]]][[SUB:3]]",
      "Fe[[SUB:4]][Fe(CN)[[SUB:6]]][[SUB:2]]",
      "Fe[[SUB:3]][Fe(CN)[[SUB:6]]][[SUB:3]]"
    ],
    2,
    "NEET 2013 (Karnataka) · Application Of Coordination Compound And Organometallic Compounds",
    "The prussian blue colour is of Fe[[SUB:4]] [Fe(CN)[[SUB:6]]][[SUB:3]] ferric ferrocyanide."
  ],
  [
    "Crystal field splitting energy for high spin d[[SUP:4]] octahedral complex is",
    [
      "$-$ 1.2 $\\Delta$[[SUB:o]]",
      "$-$ 0.6 $\\Delta$[[SUB:0]]",
      "$-$ 0.8 $\\Delta$[[SUB:o]]",
      "$-$ 1.6 $\\Delta$[[SUB:o]]"
    ],
    2,
    "NEET 2013 (Karnataka) · Crystal Field Theory Cft",
    "High spin d[[SUP:4]] = t[[SUB:2g]][[SUP:3]] e[[SUB:g]][[SUP:1]]\n\nCFSE for octahedral complex\n\n= [– 0.4 (t[[SUB:2g]] electrons) + 0.6 (e[[SUB:g]] electrons)] $\\Delta$[[SUB:0]]\n\n= (– 0.4 $\\times$ 3 + 0.6 $\\times$ 1) $\\Delta$[[SUB:0]]\n\n= (-1.2 + 0.6) $\\Delta$[[SUB:0]] = -0.6$\\Delta$[[SUB:0]]"
  ],
  [
    "In a particular isomer of [Co(NH[[SUB:3]])[[SUB:4]]Cl[[SUB:2]]][[SUP:+]], the Cl$-$Co$-$Cl angle is 90[[SUP:o]], this isomer is known as",
    [
      "optical isomer",
      "cis-isomer",
      "position isomer",
      "linkage isomer."
    ],
    2,
    "NEET 2013 (Karnataka) · Isomerism Of Coordination Compounds",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8oz0izn/f5dbcb61-8786-424b-b999-62541f52b8e9/4d1fee40-784b-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8oz0izo-365w.png]]"
  ],
  [
    "The anion of acetylacetone (acac) forms Co (acac)[[SUB:3]] chelate with Co[[SUP:3+]]. The rings of the chelate are",
    [
      "five membered",
      "four membered",
      "six membered",
      "three membered."
    ],
    3,
    "NEET 2013 (Karnataka) · Isomerism Of Coordination Compounds",
    "Chelating ligands having conjugated double bonds form more stable six membered rings."
  ],
  [
    "The correct IUPAC name for [CrF[[SUB:2]](en)[[SUB:2]]]Cl is",
    [
      "chloro difluorido ethylene diaminechromium (III) chloride",
      "difluoridobis (ethylene diamine) chromium (III) chloride",
      "difluorobis-(ethylene diamine) chromium (III) chloride",
      "chloro difluoridobis (ethylene diamine) chromium (III)"
    ],
    2,
    "NEET 2013 (Karnataka) · Nomenclature Of Coordination Compounds",
    "IUPAC name of [CrF[[SUB:2]](en)[[SUB:2]]]Cl is\n\nDifluoridobis(ethylenediamine) chromium (III) chloride."
  ],
  [
    "Which among the following is a paramagnetic complex?",
    [
      "[Co(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]]",
      "[Pt(en)Cl[[SUB:2]]]",
      "[CoBr[[SUB:4]]]$2-$",
      "Mo(CO)[[SUB:6]]"
    ],
    3,
    "NEET 2013 (Karnataka) · Crystal Field Theory Cft",
    "Co[[SUP:2+]] : [Ar]3d[[SUP:7]]4s[[SUP:0]], here, Br[[SUP:–]] is a weak field ligand so will not cause pairing of d-electrons in Co[[SUP:2+]].\n\n$\\therefore$ [CoBr[[SUB:4]]][[SUP:2–]] will exhibit paramagnetic behaviour due to unpaired electrons."
  ],
  [
    "Which is diamagnetic?",
    [
      "[Co(F)[[SUB:6]]][[SUP:3$-$]]",
      "[Ni(CN)[[SUB:4]]][[SUP:2$-$]]",
      "[NiCl[[SUB:4]]][[SUP:2$-$]]",
      "[Fe(CN)[[SUB:6]]][[SUP:3$-$]]"
    ],
    2,
    "NEET 2013 (Karnataka) · Crystal Field Theory Cft",
    "Ni[[SUP:+2]] = 3d[[SUP:8]]\n\nCN[[SUP:–]] is a strong ligand and causes pairing of 3d electrons of Ni[[SUP:2+]].\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8q2591u/67a46de1-bbaa-4685-97e9-531d65e707bd/54876f20-78e4-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8q2591v-320w.png]]\n\nAs no unpaired electrons presents so it is diamagnetic."
  ],
  [
    "A magnetic moment at 1.73 BM will be shown by one among of the following",
    [
      "TiCl[[SUB:4]]",
      "[CoCl[[SUB:6]]][[SUP:4$-$]]",
      "[Cu(NH[[SUB:3]])[[SUB:4]]][[SUP:2+]]",
      "[Ni(CN)[[SUB:4]]]2[[SUP:$-$]]"
    ],
    3,
    "NEET 2013 · Crystal Field Theory Cft",
    "For $\\mu$ = 1.73 B.M. n will be :\n\n1.73 = $\\sqrt{n(n+2)}$\n\n$\\Rightarrow$ n = 1\n\nIn [Cu(NH[[SUB:3]])[[SUB:4]]][[SUP:2+]]. Cu[[SUP:+2]] = [Ar]3d[[SUP:9]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8oyieih/a37d82e9-580b-4333-9836-2b306a2454a5/551a15a0-7849-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8oyieii-311w.png]]\n\nNH[[SUB:3]] = Strong field ligand\n\nHere, unpaired electron gets excited to higher energy level but it still remains unpaired."
  ],
  [
    "An excess of AgNO[[SUB:3]] is added to 100 mL of a 0.01 M solution of dichlorotetraaquachromium (III) chloride. The number of moles of AgCl precipitated would be",
    [
      "0.003",
      "0.01",
      "0.001",
      "0.002"
    ],
    3,
    "NEET 2013 · Application Of Coordination Compound And Organometallic Compounds",
    "In dichlorotetraaquachromium(III) chloride, $[\\mathrm{Cr}(\\mathrm{H}_{2}\\mathrm{O})_{4}\\mathrm{Cl}_{2}]\\mathrm{Cl}$, two chloride ions are bonded to chromium inside the coordination sphere and only one chloride ion is outside it, so only one $\\mathrm{Cl}^{-}$ per formula unit is ionisable.\n$[\\mathrm{Cr}(\\mathrm{H}_{2}\\mathrm{O})_{4}\\mathrm{Cl}_{2}]\\mathrm{Cl}\\ +\\ \\mathrm{AgNO}_{3}\\ \\ [\\mathrm{Cr}(\\mathrm{H}_{2}\\mathrm{O})_{4}\\mathrm{Cl}_{2}]\\mathrm{NO}_{3}\\ +\\ \\mathrm{AgCl}$\nOne mole of the complex therefore precipitates one mole of $\\mathrm{AgCl}$.\n$n=MV=0.01\\times \\frac{100}{1000}=0.001\\ \\text{mol}$\nThe number of moles of $\\mathrm{AgCl}$ precipitated is $0.001$.\nHence, the correct option is (C)."
  ],
  [
    "Low spin complex of d[[SUP:6]]-cation in an octahedral field will have the following energy",
    [
      "$\\frac{-12}{5}\\Delta _{o}+P$",
      "$\\frac{-12}{5}\\Delta _{o}+3P$",
      "$\\frac{-2}{5}\\Delta _{o}+2P$",
      "$\\frac{-2}{5}\\Delta _{o}+P$"
    ],
    2,
    "AIPMT 2012 Mains · Crystal Field Theory Cft",
    "For low spin d[[SUP:6]] complex electronic configuration\n\n= $t_{2g}^{6}e_{g}^{0}$\n\n$\\therefore$ x = 6, y = 0, z = 3\n\nC.F.S.E. = (– 0.4 × 6 + 0 × 0.6)$\\Delta$[[SUB:0]] + 3P\n\n= $-\\frac{12}{5}\\Delta _{0}+3P$"
  ],
  [
    "Red precipitate is obtained when ethanol solution of dimethylglyoxime is added to ammoniacal Ni(II). Which of the following statements is not true?\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8u1zck6/05bf5b65-90ef-41a6-bde4-7b0403fc926b/d2fb8f60-7b16-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8u1zck7-680w.jpg]]",
    [
      "Red complex has a square planar geometry.",
      "Complex has symmetrical H-bonding.",
      "Red complex has a tetrahedral geometry.",
      "Dimethylglyoxime functions as bidentate ligand."
    ],
    3,
    "AIPMT 2012 Mains · Crystal Field Theory Cft",
    "Ni[[SUP:+2]] + 2Dmg– → [Ni(Dmg)[[SUB:2]]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8u2f2st/a2ed7488-1e8d-43fc-acd5-44f40c027c84/8863b9d0-7b18-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8u2f2su-488w.png]]\n\nDimethyl glyoxime acts as bidentate ligand."
  ],
  [
    "Which one of the following is an outer orbital complex and exhibits paramagnetic behaviour?",
    [
      "[Ni(NH[[SUB:3]])[[SUB:6]]][[SUP:2+]]",
      "[Zn(NH[[SUB:3]])[[SUB:6]]][[SUP:2+]]",
      "[Cr(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]]",
      "[Co(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]]"
    ],
    1,
    "AIPMT 2012 Prelims · Werner's Theory And Valence Bond Theory",
    "Those orbitals which utilizes 3d-orbitals for bonding and exhibit paramagnetic behaviour forms outer orbital complex.\n\nNi[[SUP:+2]] = [Ar] 3d[[SUP:8]]4s[[SUP:0]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8q2f8n1/8e938a7b-c212-4917-8324-9798dd749a3c/6a4d82d0-78e5-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8q2f8n2-320w.png]]\n\n$\\therefore$ It forms outer orbital complex.\n\n(b) [Zn(NH[[SUB:3]])[[SUB:6]]][[SUP:2+]] $\\Rightarrow$ outer orbital complex but diamagnetic\n\n(c) [Cr(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]] $\\Rightarrow$ inner orbital complex but paramagnetic\n\n(d) [Co(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]] $\\Rightarrow$ inner orbital complex but diamagnetic"
  ],
  [
    "Which of the following carbonyls will have the\nstrongest C–O bond ?",
    [
      "Cr (CO)[[SUB:6]]",
      "Fe (CO)[[SUB:5]]",
      "Mn (CO)[[SUB:6]][[SUP:+]]",
      "V(CO)[[SUB:6]][[SUP:-]]"
    ],
    3,
    "AIPMT 2011 Mains · Werner's Theory And Valence Bond Theory",
    "Due to positive oxidation state of Mn back\ndonation in π* ABMO of CO is minimum\ntherefore C–O bond is strongest."
  ],
  [
    "Which of the following complex compounds will\nexhibit highest paramagnetic behaviour?\n\n(At. No. Ti = 22, Cr = 24, Co = 27, Zn = 30)",
    [
      "[Cr (NH[[SUB:3]])[[SUB:6]]]\n[[SUP:3+]]",
      "[Co (NH[[SUB:3]])[[SUB:6]]][[SUP:3+]]",
      "[Zn (NH[[SUB:3]])[[SUB:6]]][[SUP:2+]]",
      "[Ti(NH[[SUB:3]])[[SUB:6]]]\n[[SUP:3+]]"
    ],
    1,
    "AIPMT 2011 Mains · Crystal Field Theory Cft",
    "[Cr(NH[[SUB:3]])[[SUB:6]]][[SUP:+3]] [Ar] 3d[[SUP:3]]\n4s[[SUP:0]]\n\nthree unpaired electron are present in t[[SUB:2g]] orbited"
  ],
  [
    "Of the following complex ions, which is diamagnetic in nature?",
    [
      "[NiCl[[SUB:4]]][[SUP:2$-$]]",
      "[Ni(CN)[[SUB:4]]][[SUP:2$-$]]",
      "[CuCl[[SUB:4]]][[SUP:2$-$]]",
      "[CoF[[SUB:6]]][[SUP:3$-$]]"
    ],
    2,
    "AIPMT 2011 Prelims · Crystal Field Theory Cft",
    "For [Ni(CN)[[SUB:4]]][[SUP:2–]]\n\nNi[[SUP:+2]] = 3d[[SUP:8]]4s[[SUP:0]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8q3kkg7/22b10acf-6cdf-4f75-9509-1e06e9454a9c/e799c970-78e9-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8q3kkg8-320w.png]]\n\nCN– is a strong field ligand thus, it pair up the electrons.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8q3lrdz/7530ee88-1456-4bce-868a-81c5a98a566b/08c4ff70-78ea-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8q3lre0-320w.png]]\n\n$\\therefore$ [Ni(CN)[[SUB:4]]][[SUP:–2]] is diamagnetic in nature."
  ],
  [
    "The complexes [Co(NH[[SUB:3]])[[SUB:6]]] [Cr(CN)[[SUB:6]]] and [Cr(NH[[SUB:3]])[[SUB:6]]] [Co(CN)[[SUB:6]]] are the examples of which type of isomerism?",
    [
      "Linkage isomerism",
      "Ionization isomerism",
      "Coordination isomerism",
      "Geometrical isomerism"
    ],
    3,
    "AIPMT 2011 Prelims · Isomerism Of Coordination Compounds",
    "Coordination isomerism arises from the interchange of ligands between cationic and anionic entities of different metal ions present in the complex.\n\n[Co (NH[[SUB:3]])[[SUB:6]]] [Cr(CN)[[SUB:6]]] is an isomer of [Co(CN)[[SUB:6]]] [Cr(NH[[SUB:3]])[[SUB:6]]]"
  ],
  [
    "The complex, [Pt(Py)(NH[[SUB:3]])BrCl] will have how many geometrical isomers ?",
    [
      "3",
      "4",
      "0",
      "2"
    ],
    1,
    "AIPMT 2011 Prelims · Isomerism Of Coordination Compounds",
    "Complexes of the type M[[SUB:ABCD]] may exist in three isomeric forms.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8q3ylv6/3baf5d54-9fe6-4ffc-94dc-b0abd1bb9464/6e05c120-78eb-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8q3ylv7-680w.png]]\n\nSimilarly, [Pt(Py)(NH[[SUB:3]])BrCl] may exist in three isomeric form in which\n\nM = Pt, A = Py, B = NH[[SUB:3]], C = Br, D = Cl."
  ],
  [
    "The d-electron configurations of Cr[[SUP:2+]], Mn[[SUP:2+]], Fe[[SUP:2+]] and Co[[SUP:2+]] are d[[SUP:4]], d[[SUP:5]], d[[SUP:6]] and d[[SUP:7]] respectively. Which one of the following will exhibit minimum paramagnetic behaviour?\n\n(At. Nos. Cr = 24, Mn = 25, Fe = 26, Co = 27)",
    [
      "[Mn(H[[SUB:2]]O)[[SUB:6]]][[SUP:2+]]",
      "[Fe(H[[SUB:2]]O)[[SUB:6]]][[SUP:2+]]",
      "[Co(H[[SUB:2]]O)[[SUB:6]]][[SUP:2+]]",
      "[Cr(H[[SUB:2]]O)[[SUB:6]]][[SUP:2+]]"
    ],
    3,
    "AIPMT 2011 Prelims · Crystal Field Theory Cft",
    "[Mn(H[[SUB:2]]O)[[SUB:6]]][[SUP:2+]] : Mn[[SUP:2+]] = 3d[[SUP:5]]\n\n$\\therefore$ Number of unpaired electron = 5\n\n[Fe(H[[SUB:2]]O)[[SUB:6]]][[SUP:2+]] : Fe[[SUP:2+]] = 3d[[SUP:6]]\n\n$\\therefore$ Number of unpaired electrons = 4\n\n[Co(H[[SUB:2]]O)[[SUB:6]]][[SUP:2+]] : Co[[SUP:2+]] = 3d[[SUP:7]]\n\n$\\therefore$ Number of unpaired electrons = 3\n\n[Cr(H[[SUB:2]]O)[[SUB:6]]][[SUP:2+]] : Cr[[SUP:2+]] = 3d[[SUP:4]]\n\nNumber of unpaired electrons = 4\n\nMinimum paramagnetic behaviour is shown by [Co(H[[SUB:2]]O)[[SUB:6]]][[SUP:2+]]."
  ],
  [
    "Which of the following carbonyls will have the strongest C $-$ O bond?",
    [
      "Mn(CO)[[SUB:6]][[SUP:+]]",
      "Cr(CO)[[SUB:6]]",
      "V(CO)[[SUB:6]][[SUP:$-$]]",
      "Fe(CO)[[SUB:5]]"
    ],
    1,
    "AIPMT 2011 Prelims · Crystal Field Theory Cft",
    "As + ve charge on the central metal atom increases, the less readily the metal can donate electron density into the $\\pi$* orbitals of CO ligand to weaken the C – O bond. Hence, the C – O bond would be strongest in Mn(CO)[[SUB:6]][[SUP:+]]."
  ],
  [
    "Which of the following complex compounds will exhibit highest paramagnetic behaviour?",
    [
      "[Ti(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]]",
      "[Cr(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]]",
      "[Co(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]]",
      "[Zn(NH[[SUB:3]])[[SUB:6]]][[SUP:2+]]"
    ],
    2,
    "AIPMT 2011 Prelims · Crystal Field Theory Cft",
    "Ti[[SUP:3+]] $\\rightarrow$ [Ar] 3d[[SUP:1]]4s[[SUP:0]] (1 unpaired electron)\n\nCr[[SUP:3+]] $\\rightarrow$ [Ar] 3d[[SUP:3]] 4s[[SUP:0]] (3 unpaired electrons)\n\nCo[[SUP:3+]] $\\rightarrow$ [Ar] 3d[[SUP:6]] 4s[[SUP:0]] (0 unpaired electrons because of pairing)\n\nZn[[SUP:2+]] $\\rightarrow$ [Ar] 3d[[SUP:10]] (no unpaired electrons)\n\n[Cr(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]] exhibits highest paramagnetic behaviour as it contains 3 unpaired electrons."
  ],
  [
    "Which one of the following complexes is not expected to exhibit isomerism?",
    [
      "[Ni(NH[[SUB:3]])[[SUB:4]](H[[SUB:2]]O)[[SUB:2]]][[SUP:2+]]",
      "[Pt(NH[[SUB:3]])[[SUB:2]]Cl[[SUB:2]]]",
      "[Ni(NH[[SUB:3]])[[SUB:2]]Cl[[SUB:2]]]",
      "[Ni(en)[[SUB:3]]][[SUP:2+]]"
    ],
    3,
    "AIPMT 2010 Mains · Isomerism Of Coordination Compounds",
    "In [Ni(NH[[SUB:3]])[[SUB:2]]Cl[[SUB:2]]] is in sp[[SUP:3]] hybridisation, thus tetrahedral in shape. Hence the four ligands are not different to exhibit optical isomerism."
  ],
  [
    "Which of the following complex ions is not expected to absorb visible light?",
    [
      "[Ni(CN)[[SUB:4]]][[SUP:2$-$]]",
      "[Cr(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]]",
      "[Fe(H[[SUB:2]]O)[[SUB:6]]][[SUP:2+]]",
      "[Ni(H[[SUB:2]]O)[[SUB:6]]][[SUP:2+]]"
    ],
    1,
    "AIPMT 2010 Prelims · Crystal Field Theory Cft",
    "A transition metal complex absorbs visible light only if it has unpaired electrons.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8q88z4h/2f54e8a0-1bc8-42e4-a2f5-457763c19a73/32df5410-78fc-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8q88z4i-500w.png]]\n\nPairing occur because CN[[SUP:–]] is a strong field ligand. Thus, [Ni(CN)[[SUB:4]]][[SUP:2–]] does not contain any unpaired electron so it does not absorb visible light.\n\nAll other in the option contains pair of electrons thus absorb visible light."
  ],
  [
    "Crystal field stabilization energy for high spin d[[SUP:4]] octahedral complex is",
    [
      "$-$ 1.8 $\\Delta$[[SUB:0]]",
      "$-$ 1.6 $\\Delta$[[SUB:0]] + P",
      "$-$ 1.2 $\\Delta$[[SUB:0]]",
      "$-$ 0.6 $\\Delta$[[SUB:0]]"
    ],
    4,
    "AIPMT 2010 Prelims · Crystal Field Theory Cft",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8qza1sq/69a5bdd1-43ff-4f98-91d9-341728478b09/e73bdfa0-7965-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8qza1sr-500w.png]]\n\n$\\therefore$ CFSE = [(– 3 $\\times$ 0.4) + (1 $\\times$ 0.6)] $\\Delta$[[SUB:0]] = – 0.6$\\Delta$[[SUB:0]]"
  ],
  [
    "The existance of two different coloured complexes with the composition of [Co(NH[[SUB:3]])[[SUB:4]]Cl[[SUB:2]]][[SUP:+]] is due to",
    [
      "linkage isomerism",
      "geometrical isomerism",
      "coordination isomerism",
      "ionization isomerism."
    ],
    2,
    "AIPMT 2010 Prelims · Isomerism Of Coordination Compounds",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8r2xtvh/0e88699b-f0c7-4997-9bb6-98436b669f4e/37eb82d0-7974-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8r2xtvi-318w.png]]"
  ],
  [
    "Out of TiF[[SUB:6]][[SUP:2$-$]], CoF[[SUB:6]][[SUP:3$-$]], Cu[[SUB:2]]Cl[[SUB:2]] and NiCl[[SUB:4]][[SUP:2$-$]] (Z of Ti = 22, Co = 27, Cu = 29, Ni = 28) the colourless species are",
    [
      "Cu[[SUB:2]]Cl[[SUB:2]] and NiCl[[SUB:4]][[SUP:2$-$]]",
      "TiF[[SUB:6]][[SUP:2$-$]] and Cu[[SUB:2]]Cl[[SUB:2]]",
      "CoF[[SUB:6]][[SUP:3$-$]] and NiCl[[SUB:4]][[SUP:2$-$]]",
      "TiF[[SUB:6]][[SUP:2$-$]] and CoF[[SUB:6]][[SUP:3$-$]]"
    ],
    2,
    "AIPMT 2009 · Crystal Field Theory Cft",
    "In TiF[[SUB:6]][[SUP:2–]], Ti is present as Ti[[SUP:+4]]\n\nTi[[SUP:+4]] = [Ar] 3d[[SUP:0]] 4s[[SUP:0]]\n\nHence, TiF[[SUB:6]][[SUP:2–]] is colourless due to empty d orbital.\n\nIn Cu[[SUB:2]]Cl[[SUB:2]], Cu is present as Cu[[SUP:+]]\n\nCu[[SUP:+]] = [Ar] 3d[[SUP:10]] 4s[[SUP:0]]\n\nDue to absence of unpaired electrons, Cu[[SUB:2]]Cl[[SUB:2]] is colourless."
  ],
  [
    "Which of the following does not show optical isomerism?\n\n(en = ethylenediamine)",
    [
      "[Co(NH[[SUB:3]])[[SUB:3]]Cl[[SUB:3]]][[SUP:0]]",
      "[Co(en)Cl[[SUB:2]](NH[[SUB:3]])[[SUB:2]]][[SUP:+]]",
      "[Co(en)[[SUB:3]]][[SUP:3+]]",
      "[Co(en)[[SUB:2]]Cl[[SUB:2]]][[SUP:+]]"
    ],
    1,
    "AIPMT 2009 · Isomerism Of Coordination Compounds",
    "The octahedral coordination compounds of the type MA[[SUB:3]]B[[SUB:3]] exhibit fac-mer isomerism.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9jv1t/d2d4a9f3-c47f-43db-85f4-6a59b7dd4dad/1cf24610-d630-11f1-a59d-f97ee908d368/file-6y3zli1mvy9jv1u.png]]"
  ],
  [
    "Which of the following complex ions is expected to absorb visible light?\n\n(At. nos. Zn = 30, Sc = 21, Ti = 22, Cr = 24)",
    [
      "[Ti(en)[[SUB:2]](NH[[SUB:3]])[[SUB:2]]][[SUP:4+]]",
      "[Cr(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]]",
      "[Zn(NH[[SUB:3]])[[SUB:6]]][[SUP:2+]]",
      "[Sc(H[[SUB:2]]O)[[SUB:3]](NH[[SUB:3]])[[SUB:3]]][[SUP:3+]]"
    ],
    2,
    "AIPMT 2009 · Crystal Field Theory Cft",
    "In [Cr(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]], Cr is present as Cr[[SUP:+3]]\n\nCr[[SUP:+3]] = [Ar] 3d[[SUP:3]]4s[[SUP:0]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8r8uzy8/f055c8a5-8e21-4c63-b9e9-587cef3f6494/5ff61800-798b-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8r8uzy9-475w.png]]\n\nDue to presence of 3 unpaired electrons it absorbs light of visible region."
  ],
  [
    "Which of the following complexes exhibits the highest paramagnetic behaviour?\n\nwhere gly = glycine, en = ethylenediamine and bpy = bipyridyl moities.\n\n(At. nos. Ti = 22, V = 23, Fe = 26, Co = 27)",
    [
      "[Co(ox)[[SUB:2]](OH)[[SUB:2]]][[SUP:$-$]]",
      "[Ti(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]]",
      "[V(gly)[[SUB:2]](OH)[[SUB:2]](NH[[SUB:3]])[[SUB:2]]][[SUP:+]]",
      "[Fe(en)(bpy)(NH[[SUB:3]])[[SUB:2]]][[SUP:2+]]"
    ],
    1,
    "AIPMT 2008 · Crystal Field Theory Cft",
    "In [Co(ox)[[SUB:2]](OH)[[SUB:2]]][[SUP:$-$]]\n\nCo[[SUP:+5]] = [Ar] 3d[[SUP:4]] (4 unpaired electrons)\n\nOX and OH are weak field ligands.\n\nIn [Ti(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]]\n\nTi[[SUP:+3]] = [Ar] 3d[[SUP:1]] (one unpaired electron)\n\nIn [V(gly)[[SUB:2]](OH)[[SUB:2]](NH[[SUB:3]])[[SUB:2]]][[SUP:+]]\n\nV[[SUP:+5]] = [Ar] 4r[[SUP:0]]3d[[SUP:0]] (no unpaired electron)\n\nIn [Fe(en)(bpy)(NH[[SUB:3]])[[SUB:2]]][[SUP:2+]]\n\nFe[[SUP:+2]] = [Ar] 3d[[SUP:6]] (4 unpaired electrons)\n\nBut due to presence of strong field ligand like NH[[SUB:3]], bpy and en thus Fe[[SUP:+2]] contains no unpaired electron.\n\n$\\therefore$ Complex [Co(ox)[[SUB:2]](OH)[[SUB:2]]][[SUP:$-$]] has maximum number of unpaired electrons, thus show maximum paramagnetism."
  ],
  [
    "In which of the following coordination entities the magnitude of $\\Delta$[[SUB:o]] (CFSE in octahedral field) will be maximum?\n\n(At. No. Co = 27)",
    [
      "[Co(CN)[[SUB:6]]][[SUP:3$-$]]",
      "[Co(C[[SUB:2]]O[[SUB:4]])[[SUB:3]]]3[[SUP:$-$]]",
      "[Co(H[[SUB:2]]O)[[SUB:6]]][[SUP:3+]]",
      "[Co(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]]"
    ],
    1,
    "AIPMT 2008 · Crystal Field Theory Cft",
    "In all the given options the central metal atom is same and contain same number of d electrons. Thus, CFSE is decided by ligands. In case of strong field ligand, CFSE is maximum, CN[[SUP:–]] is a strong field ligand hence is [Co(CN)[[SUB:6]]][[SUP:3–]] so CFSE is maximum."
  ],
  [
    "Which of the following will give a pair of enantiomorphs?\n\n(en = NH[[SUB:2]]CH[[SUB:2]]CH[[SUB:2]]NH[[SUB:2]])",
    [
      "[Cr(NH[[SUB:3]])[[SUB:6]]][Co(CN)[[SUB:6]]]",
      "[Co(en)[[SUB:2]]Cl[[SUB:2]]]Cl",
      "[Pt(NH[[SUB:3]])[[SUB:4]]][PtCl[[SUB:6]]]",
      "[Co(NH[[SUB:3]])[[SUB:4]]Cl[[SUB:2]]]NO[[SUB:2]]"
    ],
    2,
    "AIPMT 2007 · Isomerism Of Coordination Compounds",
    "Either a pair of crystals, molecules or compounds that are mirror images of each other but are not identical, and that rotate the plane of polarised light equally, but in opposite directions are called as enantiomorphs.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8rgrhip/1767e94b-11f6-47ee-b277-c469568cfed3/47544e10-79aa-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8rgrhiq-320w.png]]"
  ],
  [
    "The d electron configurations of Cr[[SUP:2+]], Mn[[SUP:2+]], Fe[[SUP:2+]] and Ni[[SUP:2+]] are 3d[[SUP:4]], 3d[[SUP:5]], 3d[[SUP:6]] and 3d[[SUP:8]] respectively. Which one of the following aqua complexes will exhibit the minimum paramagnetic behaviour?\n\n(At. No. Cr = 24, Mn = 25, Fe = 26, Ni = 28)",
    [
      "[Fe(H[[SUB:2]]O)[[SUB:6]]][[SUP:2+]]",
      "[Ni(H[[SUB:2]]O)[[SUB:6]]][[SUP:2+]]",
      "[Cr(H[[SUB:2]]O)[[SUB:6]]][[SUP:2+]]",
      "[Mn(H[[SUB:2]]O)[[SUB:6]]][[SUP:2+]]"
    ],
    2,
    "AIPMT 2007 · Crystal Field Theory Cft",
    "Cr[[SUP:2+]] = 3d[[SUP:4]] (4 unpaired electrons)\n\nMn[[SUP:2+]] = 3d[[SUP:5]] (5 unpaired electrons)\n\nFe[[SUP:2+]] = 3d[[SUP:6]] (4 unpaired electrons)\n\nNi[[SUP:2+]] = 3d[[SUP:8]] (2 unpaired electrons)\n\nThus, [Ni(H[[SUB:2]]O)[[SUB:6]]][[SUP:2+]] exhibit minimum paramagnetic behaviour.\n\nGreater the number of unpaired electrons, higher is the paramagnetism. Hence Ni[[SUP:2+]] will exhibit the minimum paramagnetic behaviour."
  ],
  [
    "[Cr(H[[SUB:2]]O)[[SUB:6]]]Cl[[SUB:3]] (At. no. of Cr = 24) has a magnetic momen of 3.83 B.M. The correct distribution of 3d electrons in the chromium of the complex is",
    [
      "$3d^{1}_{xy},\\ 3d^{1}_{yz},\\ 3d^{1}_{z^{2}}$",
      "$3d^{1}_{(x^{2}-y^{2})},\\ 3d^{1}_{z^{2}},\\ 3d^{1}_{xz}$",
      "$3d^{1}_{xy},\\ \\ 3d^{1}_{(x^{2}-y^{2})},\\ 3d^{1}_{yz}$",
      "$3d^{1}_{xy},\\ 3d^{1}_{yz},\\ 3d^{1}_{xz}$"
    ],
    4,
    "AIPMT 2006 · Crystal Field Theory Cft",
    "3.83 = $\\sqrt{n(n+2)}$\n\n$\\Rightarrow$ n = 3\n\nThus, number of unpaired electrons in d-orbitals subshells of chromium (Cr = 24) = 3\n\n$\\therefore$ Configuration of Cr = 1s[[SUP:2]] 2s[[SUP:2]] 2p[[SUP:6]] 3s[[SUP:2]] 3p[[SUP:6]] 3d[[SUP:3]]\n\nIn 3d[[SUP:3]] the distribution of electrons\n\n$3d^{1}_{xy},\\ 3d^{1}_{yz},\\ 3d^{1}_{xz}$, $3d^{0}_{x^{2}-y^{2}},3d^{0}_{z^{2}}$"
  ],
  [
    "[Co(NH[[SUB:3]])[[SUB:4]](NO[[SUB:2]])[[SUB:2]]]Cl exhibits",
    [
      "linkage isomerism, geometrical isomerism and optical isomerism",
      "linkage isomerism, ionization isomerism and optical isomerism",
      "linkage isomerism, ionization isomerism and geometrical isomerism",
      "ionization isomerism, geometrical isomerism and oprical isomerism."
    ],
    3,
    "AIPMT 2006 · Isomerism Of Coordination Compounds",
    "Ionization isomerism arises when the coordination compounds give different ions in solution.\n\nCo(NH[[SUB:3]])[[SUB:4]](NO[[SUB:2]])[[SUB:2]]]Cl ⇌ Co(NH[[SUB:3]])[[SUB:4]](NO[[SUB:2]])[[SUB:2]]][[SUP:+]] + Cl[[SUP:-]]\n\nCo(NH[[SUB:3]])[[SUB:4]](NO[[SUB:2]])[[SUB:2]]]Cl and Co(NH[[SUB:3]])[[SUB:4]](ONO)[[SUB:2]]]Cl are linkage isomers as NO[[SUB:2]][[SUP:–]] is linked through N or through O.\n\nOctahedral complexes of the type MA[[SUB:4]]B[[SUB:2]] exhibit geometrical isomerism.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8sj6hph/23e6d18b-8399-4d0f-b47f-e3b27edea4a2/83850550-7a40-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8sj6hpi-320w.png]]"
  ],
  [
    "Which one of the following is an inner orbital complex as well as diamagnetic in behaviour?",
    [
      "[Zn(NH[[SUB:3]])[[SUB:6]]][[SUP:2+]]",
      "[Cr(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]]",
      "[Co(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]]",
      "[Ni(NH[[SUB:3]])[[SUB:6]]][[SUP:2+]]"
    ],
    3,
    "AIPMT 2005 · Crystal Field Theory Cft",
    "In [Co(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]]\n\nCo[[SUP:+3]] = [[[SUB:18]]Ar] 3d[[SUP:6]]4s[[SUP:0]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8sx4cmw/99310be5-828c-438b-8a27-040967fb8c0e/07caa780-7a77-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8sx4cmx-320w.png]]\n\n[Co(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]] is an inner orbital complex as well as diamagnetic in behaviour (due to absence of unpaired electrons)."
  ],
  [
    "Which one of the following is expected to exhibit optical isomerism? (en = ethylenediamine)",
    [
      "cis-[Pt(NH[[SUB:3]])[[SUB:2]]Cl[[SUB:2]]]",
      "trans-[Pt(NH[[SUB:3]])[[SUB:2]]Cl[[SUB:2]]]",
      "cis-[Co(en)[[SUB:2]]Cl[[SUB:2]]][[SUP:+]]",
      "trans-[Co(en)[[SUB:2]]Cl[[SUB:2]]][[SUP:+]]"
    ],
    3,
    "AIPMT 2005 · Isomerism Of Coordination Compounds",
    "cis-[Co(en)[[SUB:2]]Cl[[SUB:2]]][[SUP:+]] show optical isomerism because it forms a non-superimposable mirror image.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8sy0y0k/21dc1a77-be93-49a4-84af-9bdb4465349f/92330f40-7a7a-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8sy0y0l-369w.png]]\n\nWhile trans-form contains plain of symmetry thus optically inactive.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8sy947l/b1fed77c-fd80-4a35-a668-ccb10b14e87b/75755010-7a7b-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8sy947m-320w.png]]"
  ],
  [
    "Which of the following coordination compounds would exhibit optical isomerism?",
    [
      "Pentaamminenitrocobalt (III) iodide",
      "Diamminedichloroplatinum (II)",
      "trans-Dicyanobis (ethyleneddiamine) chromium (III) chloride",
      "tris-(Ethylenediamine) cobalt (III) bromide."
    ],
    4,
    "AIPMT 2004 · Isomerism Of Coordination Compounds",
    "tris-(Ethylenediamine) cobalt (III) bromide [Co(en)3]Br[[SUB:3]] exhibits optical isomerism.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8syc679/598884a2-252e-4087-8a19-ce0bd2257f75/ca6c6950-7a7b-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8syc67a-500w.png]]"
  ],
  [
    "Among [Ni(CO)[[SUB:4]]], [Ni(CN)[[SUB:4]]][[SUP:2$-$]], [NiCl[[SUB:4]]][[SUP:2$-$]] species, the hybridisation states at the Ni atom are, respectively\n\n[Atomic number of Ni = 28]",
    [
      "sp[[SUP:3]], dsp[[SUP:2]], dsp[[SUP:2]]",
      "sp[[SUP:3]], dsp[[SUP:2]], sp[[SUP:3]]",
      "sp[[SUP:3]], sp[[SUP:3]], dsp[[SUP:2]]",
      "dsp[[SUP:2]], sp[[SUP:3]], sp[[SUP:3]]"
    ],
    2,
    "AIPMT 2004 · Werner's Theory And Valence Bond Theory",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8syl4uh/cfcd5f5b-5821-49ac-a8f5-4e69b5df803e/c3a8bb90-7a7c-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8syl4ui-320w.png]]"
  ],
  [
    "CN[[SUP:$-$]] is a strong field ligand. This is due to the fact that",
    [
      "it carries negative charge",
      "it is a pseudohalide",
      "it can accept electrons from metal species",
      "it forms high spin complexes with metal species."
    ],
    2,
    "AIPMT 2004 · Crystal Field Theory Cft",
    "CN[[SUP:–]] is a pseudohalide, i.e., it is a stronger coordinating ligand with the ability to form $\\sigma$ and $\\pi$-bonds."
  ],
  [
    "Considering H[[SUB:2]]O as a weak field ligand, the number of unpaired electrons in [Mn(H[[SUB:2]]O)[[SUB:6]]][[SUP:2+]] will be (atomic number of Mn = 25)",
    [
      "three",
      "five",
      "two",
      "four"
    ],
    2,
    "AIPMT 2004 · Crystal Field Theory Cft",
    "In [Mn(H[[SUB:2]]O)[[SUB:6]]][[SUP:2+]]\n\nMn[[SUP:+2]] = [Ar] 3d[[SUP:5]]4s[[SUP:0]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8sywc68/6f60b794-00f2-4f16-88c1-da15bca5124f/fb381a00-7a7d-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8sywc69-424w.png]]\n\nIn presence of weak field ligand H[[SUB:2]]O, there will be no pairing of electrons. So it will form a high spin complex, i.e. the number of unpaired electrons = 5."
  ],
  [
    "Which of the following does not have a metal carbon bond?",
    [
      "Al(OC[[SUB:2]]H[[SUB:5]])[[SUB:3]]",
      "C[[SUB:2]]H[[SUB:5]]MgBr",
      "K[Pt (C[[SUB:2]]H[[SUB:4]])Cl[[SUB:3]]]",
      "Ni(CO)[[SUB:4]]"
    ],
    1,
    "AIPMT 2004 · Application Of Coordination Compound And Organometallic Compounds",
    "Al(OC[[SUB:2]]H[[SUB:5]])[[SUB:3]] does not have metal-carbon bond. Its structure is\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8syzvhk/5c326b60-163c-4163-8456-f07e8123a1fd/5d911a80-7a7e-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8syzvhl-320w.png]]"
  ],
  [
    "In an octahedral structure, the pair of $d$ orbitals involved in d[[SUP:2]]sp[[SUP:3]] hybridisation is",
    [
      "d [[SUB:x2$-$y2]], d [[SUB:z2]]",
      "d [[SUB:xz]], d [[SUB:x2$-$y2]]",
      "d [[SUB:z2]], d [[SUB:xz]]",
      "d [[SUB:xy]], d [[SUB:yz]]"
    ],
    1,
    "AIPMT 2004 · Werner's Theory And Valence Bond Theory",
    "In the formation of d[[SUP:2]]sp[[SUP:3]] hybrid orbitals, two (n – 1)d orbitals of e[[SUB:g]] set [i.e. (n – 1)d[[SUB:z2]] and (n – 1)d[[SUB:x2 – y2]] orbitals)], one ns and three np (np[[SUB:x]], np[[SUB:y]] and np[[SUB:z]]) orbitals combine together and form six d[[SUP:2]]sp[[SUP:3]] hybrid orbitals."
  ],
  [
    "Which of the following is considered to be an anticancer species?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8u2jj7o/1ca27ca7-bcc7-4683-a9aa-bff6a654420c/044dfc40-7b19-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8u2jj7p-325w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8u2lo08/5b0fc100-f8e2-423d-be29-859126e19836/3fa02480-7b19-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8u2lo09-325w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8u2nj9o/2b5394bb-228a-4b4b-b83b-469947b6320d/739588c0-7b19-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8u2nj9p-333w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8u2plvu/f4e8cb4c-4020-4fc8-9e32-864f5df8cbe5/ad3916a0-7b19-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8u2plvv-364w.jpg]]"
    ],
    3,
    "AIPMT 2004 · Application Of Coordination Compound And Organometallic Compounds",
    "Diaminodichloroplatinum (II) commonly known as cis - platin is found to have anticancer property."
  ],
  [
    "The number of unpaired electrons in the complex ion [CoF[[SUB:6]]][[SUP:3$-$]] is\n\n(Atomic no. : Co = 27)",
    [
      "2",
      "3",
      "4",
      "zero"
    ],
    3,
    "AIPMT 2003 · Crystal Field Theory Cft",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8t2kiq1/5811ffc2-574a-49e5-96ea-e0baced72fcf/5715fb90-7a8c-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8t2kiq2-320w.png]]\n\nThus, the number of unpaired electrons = 4."
  ],
  [
    "Among the following which is not the $\\pi$-bonded organometallic compound?",
    [
      "K [PtCl[[SUB:3]] ($\\eta$[[SUP:2]] $-$ C[[SUB:2]]H[[SUB:4]])]",
      "Fe ($\\eta$[[SUP:5]] $-$ C[[SUB:5]]H[[SUB:5]])[[SUB:2]]",
      "Cr ($\\eta$[[SUP:6]] $-$ C[[SUB:6]]H[[SUB:6]])[[SUB:2]]",
      "(CH[[SUB:3]])[[SUB:4]]Sn"
    ],
    4,
    "AIPMT 2003 · Application Of Coordination Compound And Organometallic Compounds",
    "$\\pi$-bonded organometallic compound includes organometallic compounds of alkenes, alkynes and some other carbon containing compounds having electrons in their p orbitals."
  ],
  [
    "Which one of the following octahedral complexes will not show geometrical isomerism? ($A$ and $B$ are monodentate ligands)",
    [
      "$[MA_{4}B_{2}]$",
      "$[MA_{5}B]$",
      "$[MA_{2}B_{4}]$",
      "$[MA_{3}B_{3}]$"
    ],
    2,
    "AIPMT 2003 · Isomerism Of Coordination Compounds",
    "In an octahedron all six positions are equivalent, so geometrical isomers arise only when like ligands can be placed in different relative positions (cis/trans or fac/mer).\n$[MA_{4}B_{2}]$ and $[MA_{2}B_{4}]$: the two like ligands can be cis ($90^{\\circ }$ apart) or trans ($180^{\\circ }$ apart), so cis and trans isomers exist.\n$[MA_{3}B_{3}]$: facial (fac) and meridional (mer) isomers exist.\n$[MA_{5}B]$: the single ligand $B$ may sit at any of the six equivalent positions, giving only one arrangement, so this complex shows no geometrical isomerism."
  ],
  [
    "According to IUPAC nomenclature sodium nitroprusside is named as",
    [
      "sodium pentacyanonitrosyl ferrate (II)",
      "sodium pentacyanonitrosyl ferrate (III)",
      "sodium nitroferricyanide",
      "sodium nitroferrocyanide"
    ],
    2,
    "AIPMT 2003 · Nomenclature Of Coordination Compounds",
    "Sodium nitroprusside is $\\mathrm{Na}_{2}[\\mathrm{Fe}(\\mathrm{CN})_{5}(\\mathrm{NO})]$; the complex is an anion, so the metal is named \"ferrate\".\nLigands in alphabetical order: five cyano ($\\mathrm{CN}^{-}$) and one nitrosyl ($\\mathrm{NO}$, counted as a neutral ligand).\nOxidation number of Fe: $2(+1)+x+5(-1)+0=0\\Rightarrow x=+3$\nSo the name is sodium pentacyanonitrosylferrate(III); \"nitroferricyanide\" and \"nitroferrocyanide\" are old trivial names, not IUPAC names."
  ],
  [
    "Atomic number of Cr and Fe are respectively 24 and 26, which of the following is paramagetic with the spin of electron?",
    [
      "[Cr(CO)[[SUB:6]]]",
      "[Fe(CO)[[SUB:5]]]",
      "[Fe(CN)[[SUB:6]]][[SUP:4$-$]]",
      "[Cr(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]]"
    ],
    4,
    "AIPMT 2002 · Crystal Field Theory Cft",
    "Atoms, ions or molecules containing unpaired electrons are paramagnetic.\n\nIn [Cr(NH[[SUB:3]])[[SUB:6]]][[SUP:3+]]\n\nCr[[SUP:+3]]= [Ar]3d[[SUP:3]]4s[[SUP:0]]\n\nThe three d-electrons of Cr[[SUP:3+]] occupy three separate d-orbitals (Hund's rule) whatever the ligand, so no pairing takes place.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8t3owmf/ec1c3681-0f36-49ea-8c4b-2ae49f79dd1d/ba305370-7a90-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8t3owmg-320w.png]]\n\nHere, Number of unpaired electrons = 3\n\nSo it is paramagnetic.\n\nIn other cases pairing of d-electrons take place in presence of strong field ligands such as CO or CN[[SUP:–]].\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8t3qxjt/18538403-6a5e-4d92-b9a2-8894f962c2ee/f2860490-7a90-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8t3qxju-320w.png]]"
  ],
  [
    "The hypothetical complex chloro diaquatriammine cobalt(III) chloride can be represented as",
    [
      "[CoCl(NH[[SUB:3]])[[SUB:3]](H[[SUB:2]]O)[[SUB:2]]]Cl[[SUB:2]]",
      "[Co(NH[[SUB:3]])[[SUB:3]](H[[SUB:2]]O)Cl[[SUB:3]]]",
      "[Co(NH[[SUB:2]])[[SUB:3]](H[[SUB:2]]O)[[SUB:2]]Cl]",
      "[Co(NH[[SUB:3]])[[SUB:3]](H[[SUB:2]]O)[[SUB:3]]]Cl[[SUB:3]]"
    ],
    1,
    "AIPMT 2002 · Nomenclature Of Coordination Compounds",
    "The hypothetical complex \"chloro diaquatriammine cobalt(III) chloride\" can be broken down as follows :\n\n• \"chloro\" indicates the presence of a chloride ion (Cl⁻) as a ligand.\n\n• \"diaqua\" indicates the presence of two water molecules (H₂O) as ligands.\n\n• \"triammine\" indicates the presence of three ammonia molecules (NH₃) as ligands.\n\n• \"cobalt(III)\" indicates that cobalt is in the +3 oxidation state.\n\n• The additional \"chloride\" at the end suggests the presence of chloride ions outside the coordination sphere, likely as counterions.\n\nGiven this, let's analyze the options :\n\n• Option A - [CoCl(NH₃)₃(H₂O)₂]Cl₂ : This matches the description. It has one chloro ligand, three ammonia ligands, two water ligands, and two chloride ions as counterions, with cobalt in the +3 oxidation state.\n\n• Option B - [Co(NH₃)₃(H₂O)Cl₃] : Incorrect, as it suggests three chloride ligands inside the coordination sphere, which is not specified in the name.\n\n• Option C - [Co(NH₂)₃(H₂O)₂Cl] : Incorrect, as NH₂ is not the same as NH₃ (ammonia), and it also suggests a different ligand arrangement.\n\n• Option D - [Co(NH₃)₃(H₂O)₃]Cl₃ : Incorrect, as it has three water molecules instead of two and lacks the chloro ligand inside the coordination sphere.\n\nTherefore, the correct representation is Option A - [CoCl(NH₃)₃(H₂O)₂]Cl₂."
  ],
  [
    "In the silver plating of copper, K[Ag(CN)[[SUB:2]]] is used instead of AgNO[[SUB:3]]. The reason is",
    [
      "a thin layer of Ag is formed on Cu",
      "more voltage is required",
      "Ag[[SUP:+]] ions are completely removed from solution",
      "less availability of Ag[[SUP:+]] ions, as Cu can not displace Ag from [Ag(CN)[[SUB:2]]][[SUP:$-$]] ion."
    ],
    4,
    "AIPMT 2002 · Application Of Coordination Compound And Organometallic Compounds",
    "Copper being more electropositive readily precipitate silver from their salt (Ag[[SUP:+]]) solution.\n\nCu + 2AgNO[[SUB:3]] $\\rightarrow$ Cu(NO[[SUB:3]])[[SUB:2]] + Ag\n\nIn K[Ag(CN)[[SUB:2]]] solution a complex anion [Ag(CN)[[SUB:2]]][[SUP:–]] is formed so Ag[[SUP:+]] ions are less available in the solution and Cu cannot displace Ag from this complex ion."
  ],
  [
    "CuSO[[SUB:4]] when reacts with KCN forms CuCN, which is insoluble in water. It is soluble in excess of KCN, due to formation of the following complex",
    [
      "K[[SUB:2]][Cu(CN)[[SUB:4]]]",
      "K[[SUB:3]][Cu(CN)[[SUB:4]]]",
      "CuCN[[SUB:2]]",
      "Cu[KCu(CN)[[SUB:4]]]."
    ],
    2,
    "AIPMT 2002 · Application Of Coordination Compound And Organometallic Compounds",
    "Copper sulphate reacts with KCN to give white ppt of CuCN and cyanogen gas. The insoluble copper cyanide dissolves in excess of KCN and give soluble potassium cuprocyanide\n\n2CuSO[[SUB:4]] + 4KCN $\\rightarrow$ 2CuCN + (CN)[[SUB:2]] + 2K[[SUB:2]]SO[[SUB:4]]\n\nCuCN + 3KCN $\\rightarrow$ K[[SUB:3]][Cu(CN)[[SUB:4]]]"
  ],
  [
    "Which of the following will give maximum number of isomers?",
    [
      "[Co(NH[[SUB:3]])[[SUB:4]]Cl[[SUB:2]]]",
      "[Ni(en)(NH[[SUB:3]])[[SUB:4]]][[SUP:2+]]",
      "[Ni(C[[SUB:2]]O[[SUB:4]])(en)[[SUB:2]]][[SUP:2$-$]]",
      "[Cr(SCN)[[SUB:2]](NH[[SUB:3]])[[SUB:4]]][[SUP:+]]"
    ],
    4,
    "AIPMT 2001 · Isomerism Of Coordination Compounds",
    "In [Cr(SCN)[[SUB:2]](NH[[SUB:3]])[[SUB:4]]][[SUP:+]], SCN[[SUP:-]] is an ambidentate ligand, so it shows linkage isomerism (Cr-SCN or Cr-NCS, for each of the two ligands), and the cis and trans arrangements give geometrical isomerism. Together these give the largest number of isomers among the options. (The cis form has a plane of symmetry, so it is not optically active.)"
  ],
  [
    "Coordination number of Ni in [Ni(C[[SUB:2]]O[[SUB:4]])[[SUB:3]]][[SUP:4$-$]] is",
    [
      "3",
      "6",
      "4",
      "2"
    ],
    2,
    "AIPMT 2001 · Coordination Number",
    "Coordination number of nickel in [Ni(C[[SUB:2]]O[[SUB:4]])[[SUB:3]]][[SUP:4$-$]] is 6 because C[[SUB:2]]O[[SUB:4]][[SUP:2–]] is a bidentate ligand."
  ],
  [
    "Which of the following organometallic compounds is $\\sigma$ and $\\pi$ bonded?",
    [
      "[Fe($\\eta$[[SUP:5]] $-$ C[[SUB:2]]H[[SUB:5]])[[SUB:2]]]",
      "K[PtCl[[SUB:3]]($\\eta$[[SUP:2]] $-$ C[[SUB:2]]H[[SUB:4]])]",
      "[Co(CO)[[SUB:5]]NH[[SUB:3]]][[SUP:2+]]",
      "Fe(CH[[SUB:3]])[[SUB:3]]"
    ],
    3,
    "AIPMT 2001 · Werner's Theory And Valence Bond Theory",
    "[Co(CO)[[SUB:5]]NH[[SUB:3]]][[SUP:2+]] : In this complex, Co-atom is attached with NH[[SUB:3]] through $\\sigma$ bonding and with CO with dative $\\pi$-bond."
  ],
  [
    "Which statement is incorrect?",
    [
      "Ni(CO)[[SUB:4]] $-$ tetrahedral, paramagnetic",
      "[Ni(CN)[[SUB:4]]][[SUP:2$-$]] - square planar, diamagnetic",
      "Ni(CO)[[SUB:4]] - tetrahedral, diamagnetic",
      "[Ni(Cl)[[SUB:4]]][[SUP:2$-$]] - tetrahedral, paramagnetic."
    ],
    1,
    "AIPMT 2001 · Crystal Field Theory Cft",
    "In Ni(CO)[[SUB:4]], Ni in zero oxidation state\n\nNi(0) = [Ar] 3d[[SUP:8]]4s[[SUP:2]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8tukpsl/85994c86-5d01-4d86-be6f-69204e64cbd4/dc2a0c50-7af9-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8tukpsm-500w.png]]\n\nIt has no unpaired electron so acts as diamagnetic and has tetrahedral structure."
  ],
  [
    "Which of the following will exhibit maximum ionic conductivity?",
    [
      "K[[SUB:4]][Fe(CN)[[SUB:6]]]",
      "[Co(NH[[SUB:3]])[[SUB:6]]]Cl[[SUB:3]]",
      "[Cu(NH[[SUB:3]])[[SUB:4]]]Cl[[SUB:2]]",
      "[Ni(CO)[[SUB:4]]"
    ],
    1,
    "AIPMT 2001 · Application Of Coordination Compound And Organometallic Compounds",
    "Ionic conductance increases with increasing the number of ions, produced after decomposition.\n\nIn K[[SUB:4]][Fe(CN)[[SUB:6]]], it produces maximum 5 ions thus show more conductivity.\n\nK[[SUB:4]][Fe(CN)[[SUB:6]]] ⇌ 4K[[SUP:+]] + [Fe(CN)[[SUB:6]]][[SUP:4–]]"
  ],
  [
    "In quantitative analysis of second group in laboratory, H[[SUB:2]]S gas is passed in acidic medium for precipitation. When Cu[[SUP:2+]] react with KCN, then for product, true statement is",
    [
      "K[[SUB:2]][Cu(CN)[[SUB:4]]] more soluble",
      "K[[SUB:2]][Cd(CN)[[SUB:4]]] less stable",
      "K[[SUB:2]][Cu(CN)[[SUB:2]]] less stable",
      "K[[SUB:2]][Cd(CN)[[SUB:3]]] more stable"
    ],
    3,
    "AIPMT 2000 · Application Of Coordination Compound And Organometallic Compounds",
    "K[[SUB:3]][Cu(CN)[[SUB:2]]] = 3(+1)+x+2(-1) = 0\n\n$\\Rightarrow$ x = -1\n\n$\\therefore$ the oxidation no. of 'Cu' is -1 (-ve), so this complex is unstable so it is not formed."
  ],
  [
    "Shape of Fe(CO)[[SUB:5]] is",
    [
      "octahedral",
      "square planar",
      "trigonal bipyramidal",
      "square pyramidal."
    ],
    3,
    "AIPMT 2000 · Werner's Theory And Valence Bond Theory",
    "In Fe(CO)[[SUB:5]], the Fe-atom is dsp[[SUP:3]] hybridised and has shape of trigonal bipyramidal.\n\n[[SUB:26]]Fe = [Ar]3d[[SUP:6]]4s[[SUP:2]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8tutix7/ba95e56e-ec3c-4054-86c0-8860d9c4ed25/d1235db0-7afa-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8tutix8-500w.png]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8tuvdo3/64271d1a-49d1-441b-b64a-9704e63810f7/04b2d430-7afb-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8tuvdo4-284w.png]]"
  ],
  [
    "Which complex compound will give four isomers?",
    [
      "[Fe(en)[[SUB:3]]]Cl[[SUB:3]]",
      "[Co(en)[[SUB:2]]Cl[[SUB:2]]]Cl",
      "[Fe(PPh[[SUB:3]])[[SUB:3]]NH[[SUB:3]]ClBr]Cl",
      "[Co(PPh[[SUB:3]])[[SUB:3]]Cl]Cl[[SUB:3]]"
    ],
    3,
    "AIPMT 2000 · Isomerism Of Coordination Compounds",
    "[Fe(PPh[[SUB:3]])[[SUB:3]]NH[[SUB:3]]ClBr]Cl is an octahedral complex of the type [Ma[[SUB:3]]bcd]. It has four geometrical isomers: one fac form, with the three PPh[[SUB:3]] on one face, and three mer forms, with the three PPh[[SUB:3]] in one plane and NH[[SUB:3]], Cl or Br trans to the middle PPh[[SUB:3]]. The fac form is also optically active, but that does not add a geometrical isomer.\n\nThe other complexes do not give four. [Co(en)[[SUB:2]]Cl[[SUB:2]]]Cl has only three isomers: trans, and the d and l forms of cis (see the figure; the cis form in (i) is one of the two forms in (ii), so it is not counted again). [Fe(en)[[SUB:3]]]Cl[[SUB:3]] has only d and l forms, and [Co(PPh[[SUB:3]])[[SUB:3]]Cl]Cl[[SUB:3]] has no geometrical or optical isomers.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8tv2wsd/f306f780-951a-4e8d-8226-1d7bb0dd798c/d621a2d0-7afb-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8tv2wse-491w.png]]"
  ],
  [
    "The total number of possible isomers for the complex compound $[\\mathrm{Cu}^{\\mathrm{II}}(\\mathrm{NH}_{3})_{4}][\\mathrm{Pt}^{\\mathrm{II}}\\mathrm{Cl}_{4}]$",
    [
      "3",
      "6",
      "5",
      "4"
    ],
    4,
    "AIPMT 1998 · Isomerism Of Coordination Compounds",
    "Both cation and anion are complexes, so coordination isomerism is possible by exchanging ligands between the two metal ions (each keeps coordination number 4).\n(i) $[\\mathrm{Cu}(\\mathrm{NH}_{3})_{4}][\\mathrm{PtCl}_{4}]$\n(ii) $[\\mathrm{Cu}(\\mathrm{NH}_{3})_{3}\\mathrm{Cl}][\\mathrm{Pt}(\\mathrm{NH}_{3})\\mathrm{Cl}_{3}]$\n(iii) $[\\mathrm{Pt}(\\mathrm{NH}_{3})_{3}\\mathrm{Cl}][\\mathrm{Cu}(\\mathrm{NH}_{3})\\mathrm{Cl}_{3}]$\n(iv) $[\\mathrm{Pt}(\\mathrm{NH}_{3})_{4}][\\mathrm{CuCl}_{4}]$\nTotal = 4 isomers."
  ],
  [
    "A co-ordination complex compound of cobalt has the molecular formula containing five ammonia molecules, one nitro group and two chlorine atoms for one cobalt atom. One mole of this compound produces three mole ions in an aqueous solution. On reacting this solution with excess of $\\mathrm{AgNO}_{3}$ solution, we get two moles of AgCl precipitate. The ionic formula for this complex would be",
    [
      "$[\\mathrm{Co}(\\mathrm{NH}_{3})_{4}(\\mathrm{NO}_{2})\\mathrm{Cl}][(\\mathrm{NH}_{3})\\mathrm{Cl}]$",
      "$[\\mathrm{Co}(\\mathrm{NH}_{3})_{5}\\mathrm{Cl}][\\mathrm{Cl}(\\mathrm{NO}_{2})]$",
      "$[\\mathrm{Co}(\\mathrm{NH}_{3})_{5}(\\mathrm{NO}_{2})]\\mathrm{Cl}_{2}$",
      "$[\\mathrm{Co}(\\mathrm{NH}_{3})_{5}][(\\mathrm{NO}_{2})_{2}\\mathrm{Cl}_{2}]$"
    ],
    3,
    "AIPMT 1998 · Werner's Theory And Valence Bond Theory",
    "Two moles of AgCl per mole means both Cl atoms are outside the coordination sphere as free $\\mathrm{Cl}^{-}$ ions.\nThree moles of ions per mole: one complex cation + $2\\mathrm{Cl}^{-}$.\nSo all 5 $\\mathrm{NH}_{3}$ and the $\\mathrm{NO}_{2}$ group are inside the sphere (coordination number 6).\n$[\\mathrm{Co}(\\mathrm{NH}_{3})_{5}(\\mathrm{NO}_{2})]\\mathrm{Cl}_{2}\\rightarrow [\\mathrm{Co}(\\mathrm{NH}_{3})_{5}(\\mathrm{NO}_{2})]^{2+}+2\\mathrm{Cl}^{-}$; $2\\mathrm{Cl}^{-}+2\\mathrm{AgNO}_{3}\\rightarrow 2\\mathrm{AgCl}\\downarrow +2\\mathrm{NO}_{3}^{-}$"
  ],
  [
    "IUPAC name of $[\\mathrm{Pt}(\\mathrm{NH}_{3})_{3}(\\mathrm{Br})(\\mathrm{NO}_{2})\\mathrm{Cl}]\\mathrm{Cl}$ is",
    [
      "Triammine chlorobromonitro platinum (IV) chloride",
      "Triammine bromonitrochloro platinum (IV) chloride",
      "Triammine bromochloronitro platinum (IV) chloride",
      "Triammine nitrochlorobromo platinum (IV) chloride"
    ],
    3,
    "AIPMT 1998 · Nomenclature Of Coordination Compounds",
    "Oxidation state of Pt: $x+3(0)+(-1)+(-1)+(-1)=+1\\Rightarrow x=+4$.\nLigands are named in alphabetical order (ignoring the prefix \"tri\"): ammine, bromo, chloro, nitro.\nThe complex cation is named first and the outer $\\mathrm{Cl}^{-}$ as chloride: triamminebromochloronitroplatinum(IV) chloride."
  ],
  [
    "The formula of dichlorobis(urea)copper(II) is",
    [
      "$[\\mathrm{Cu}\\{\\mathrm{O}=\\mathrm{C}(\\mathrm{NH}_{2})_{2}\\}\\mathrm{Cl}]\\mathrm{Cl}$",
      "$[\\mathrm{CuCl}_{2}]\\{\\mathrm{O}=\\mathrm{C}(\\mathrm{NH}_{2})_{2}\\}$",
      "$[\\mathrm{Cu}\\{\\mathrm{O}=\\mathrm{C}(\\mathrm{NH}_{2})_{2}\\}\\mathrm{Cl}_{2}]$",
      "$[\\mathrm{CuCl}_{2}\\{\\mathrm{O}=\\mathrm{C}(\\mathrm{NH}_{2})_{2}\\}_{2}]$."
    ],
    4,
    "AIPMT 1997 · Nomenclature Of Coordination Compounds",
    "Ligands: two chlorido and two urea, $\\mathrm{O}=\\mathrm{C}(\\mathrm{NH}_{2})_{2}$ (bonded through O); the central ion is $\\mathrm{Cu}^{2+}$.\nCharge on the coordination sphere: $+2+2(-1)+2(0)=0$, so it is a neutral complex with no counter ion.\nFormula: $[\\mathrm{CuCl}_{2}\\{\\mathrm{O}=\\mathrm{C}(\\mathrm{NH}_{2})_{2}\\}_{2}]$; only option 4 has both Cl and both urea ligands inside the coordination sphere."
  ],
  [
    "The number of geometrical isomers of the complex $[\\mathrm{Co}(\\mathrm{NO}_{2})_{3}(\\mathrm{NH}_{3})_{3}]$ is",
    [
      "4",
      "0",
      "2",
      "3"
    ],
    3,
    "AIPMT 1997 · Isomerism Of Coordination Compounds",
    "The complex is octahedral, of the type $[\\mathrm{MA}_{3}\\mathrm{B}_{3}]$.\nThe three $\\mathrm{NO}_{2}$ groups can occupy one face of the octahedron (fac isomer) or lie along a meridian, in one plane with the metal (mer isomer).\nNo other arrangement is possible, so there are 2 geometrical isomers."
  ],
  [
    "The coordination number and oxidation state of Cr in $\\mathrm{K}_{3}\\mathrm{Cr}(\\mathrm{C}_{2}\\mathrm{O}_{4})_{3}$ are respectively",
    [
      "3 and $+3$",
      "3 and 0",
      "6 and $+3$",
      "4 and $+2$"
    ],
    3,
    "AIPMT 1995 · Coordination Number",
    "The complex ion is $[\\mathrm{Cr}(\\mathrm{C}_{2}\\mathrm{O}_{4})_{3}]^{3-}$; oxalate is a bidentate ligand.\nCoordination number $=3\\times 2=6$.\nOxidation state: $3(+1)+x+3(-2)=0\\Rightarrow x=+3$."
  ],
  [
    "The number of geometrical isomers for $[\\mathrm{Pt}(\\mathrm{NH}_{3})_{2}\\mathrm{Cl}_{2}]$ is",
    [
      "3",
      "4",
      "1",
      "2"
    ],
    4,
    "AIPMT 1995 · Isomerism Of Coordination Compounds",
    "$\\mathrm{Pt}(\\mathrm{II})$ ($5d^{8}$) forms a square planar complex of the type $[\\mathrm{MA}_{2}\\mathrm{B}_{2}]$.\nThe two Cl ligands can be adjacent (cis) or opposite (trans) to each other.\nSo there are 2 geometrical isomers (cis and trans)."
  ],
  [
    "In metal carbonyl having general formula $M(\\mathrm{CO})_{x}$ where $M$ = metal, $x=4$ and the metal is bonded to",
    [
      "carbon and oxygen",
      "$\\mathrm{C}\\equiv \\mathrm{O}$",
      "oxygen",
      "carbon."
    ],
    4,
    "AIPMT 1995 · Synergic Bonding",
    "In a metal carbonyl such as $\\mathrm{Ni}(\\mathrm{CO})_{4}$, CO donates the lone pair on its carbon atom to the metal, forming an M←C σ bond.\nThe metal back-donates d electrons into the vacant π* orbital of CO, forming an M→C π bond (synergic bonding).\nBoth bonds are between the metal and carbon; the oxygen atom is not bonded to the metal."
  ],
  [
    "Which of the following ligands is expected to be bidentate?",
    [
      "$\\mathrm{CH}_{3}\\mathrm{NH}_{2}$",
      "$\\mathrm{CH}_{3}\\mathrm{C}\\equiv \\mathrm{N}$",
      "Br",
      "$\\mathrm{C}_{2}\\mathrm{O}_{4}^{2-}$"
    ],
    4,
    "AIPMT 1994 · Coordination Number",
    "A bidentate ligand has two donor atoms that can bind the same metal ion at the same time.\n$\\mathrm{CH}_{3}\\mathrm{NH}_{2}$ (N), $\\mathrm{CH}_{3}\\mathrm{C}\\equiv \\mathrm{N}$ (N) and bromide have only one donor atom each, so they are monodentate.\nOxalate, ${}^{-}\\mathrm{OOC}-\\mathrm{COO}^{-}$, binds through two O atoms and forms a five-membered chelate ring, so it is bidentate."
  ],
  [
    "The complex ion $[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]^{3+}$ is formed by $sp^{3}d^{2}$ hybridisation. Hence the ion should possess",
    [
      "octahedral geometry",
      "tetrahedral geometry",
      "square planar geometry",
      "tetragonal geometry."
    ],
    1,
    "AIPMT 1990 · Werner's Theory And Valence Bond Theory",
    "Mixing one $s$, three $p$ and two $d$ orbitals gives six equivalent hybrid orbitals directed to the six corners of a regular octahedron.\nSo a six-coordinate ion using $sp^{3}d^{2}$ (or $d^{2}sp^{3}$) hybrid orbitals is octahedral.\n$sp^{3}$ would give a tetrahedral and $dsp^{2}$ a square planar ion.\n(In fact $\\mathrm{Co}^{3+}$ ($3d^{6}$) with the strong-field ligand $\\mathrm{NH}_{3}$ uses inner $d$ orbitals, $d^{2}sp^{3}$; the geometry is octahedral either way.)"
  ],
  [
    "Hypo is used in photography to",
    [
      "reduce AgBr grains to metallic silver",
      "convert metallic silver to silver salt",
      "remove undecomposed silver bromide as a soluble complex",
      "remove reduced silver."
    ],
    3,
    "AIPMT 1988 · Application Of Coordination Compound And Organometallic Compounds",
    "After developing, the film still holds the AgBr that was not exposed; it must be removed (\"fixing\"), or it would darken later in light.\nHypo, $\\mathrm{Na}_{2}\\mathrm{S}_{2}\\mathrm{O}_{3}$, dissolves this AgBr as a soluble complex:\n$\\mathrm{AgBr}+2\\mathrm{S}_{2}\\mathrm{O}_{3}^{2-}\\rightarrow [\\mathrm{Ag}(\\mathrm{S}_{2}\\mathrm{O}_{3})_{2}]^{3-}+\\mathrm{Br}^{-}$\nThe metallic silver of the image stays on the film; reducing AgBr is the job of the developer, not of hypo."
  ],
  [
    "Out of the following complex compounds, which of the compound will be having the minimum conductance solution?",
    [
      "$[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]\\mathrm{Cl}_{3}$",
      "$[\\mathrm{Co}(\\mathrm{NH}_{3})_{5}\\mathrm{Cl}]\\mathrm{Cl}$",
      "$[\\mathrm{Co}(\\mathrm{NH}_{3})_{3}\\mathrm{Cl}_{3}]$",
      "$[\\mathrm{Co}(\\mathrm{NH}_{3})_{4}\\mathrm{Cl}_{2}]$"
    ],
    3,
    "NEET 2025 · Werner's Theory And Valence Bond Theory",
    "Official NEET 2025 Answer Key: Multiple correct options (C & D).\n\nConductance of any complex depends on the following factor.\n(1) Number of ions produced by complex.\n(2) If number of ions are same then we will check charge on complex unit.\n(1) $[\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]\\mathrm{Cl}_{3}\\rightarrow [\\mathrm{Co}(\\mathrm{NH}_{3})_{6}]^{+3}+3\\mathrm{Cl}^{-}$\n(2) $[\\mathrm{Co}(\\mathrm{NH}_{3})_{5}\\mathrm{Cl}]\\mathrm{Cl}\\rightarrow [\\mathrm{Co}(\\mathrm{NH}_{3})_{5}\\mathrm{Cl}]^{+}+\\mathrm{Cl}^{-}$\n\n$\\ \\text{ (3) }[\\mathrm{Co}^{+3}(\\mathrm{NH}_{3})_{3}\\mathrm{Cl}_{3}]$\n$\\text{ (4) }[\\mathrm{Co}^{+2}(\\mathrm{NH}_{3})_{4}\\mathrm{Cl}_{2}]\\}$\nBoth complex units have no charge. Therefore both complex units have same conductance."
  ]
];

export const chem23Pyqs: Question[] = buildChapterPyqs('chem-ch23', RAW_PYQS);
