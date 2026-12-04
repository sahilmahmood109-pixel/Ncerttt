import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "The highest occupied molecular orbital for $\\mathrm{Ne}_{2}$ is",
    [
      "$\\sigma ^{*}_{2p}$",
      "$\\pi _{2p}$",
      "$\\sigma _{2p}$",
      "$\\pi ^{*}_{2p}$"
    ],
    1,
    "RE-NEET 2026 · Molecular Orbital Theory",
    "$\\mathrm{Ne}_{2}:\\sigma 1\\ \\mathrm{s}^{2}<\\sigma ^{*}1\\ \\mathrm{s}^{2}<\\sigma 2\\ \\mathrm{s}^{2}<\\sigma ^{*}2\\ \\mathrm{s}^{2}<\\sigma 2\\mathrm{p}_{\\mathrm{z}}^{2}<(\\pi 2\\mathrm{p}_{\\mathrm{x}}^{2}=\\pi 2\\mathrm{p}_{\\mathrm{y}}^{2})<\\pi ^{*}2\\mathrm{p}_{\\mathrm{x}}^{2}=\\pi ^{*}2\\mathrm{p}_{\\mathrm{y}}^{2}<\\sigma ^{*}2\\mathrm{p}_{\\mathrm{z}}^{2}\\sigma ^{*}2p_{z}$ i.e. $\\sigma ^{*}2p$ is highest occupied orbital."
  ],
  [
    "Match the species in List-I with their geometry in List-II.\n\n[[TABLE]]\n[[TH]]List-I || List-II\nA. $\\mathrm{PCl}_{5}$ || I. Tetrahedral\nB. $\\mathrm{BrF}_{5}$ || II. Square Planar\nC. $\\mathrm{BF}_{4}^{-}$ || III. Trigonal bipyramidal\nD. $[\\mathrm{Ni}(\\mathrm{CN})_{4}]^{2-}$ || IV. Square pyramidal\n[[/TABLE]]\n\nChoose the correct answer from the options given below:",
    [
      "A-III, B-II, C-I, D-IV",
      "A-IV, B-III, C-I, D-II",
      "A-III, B-IV, C-I, D-II",
      "A-III, B-I, C-II, D-IV"
    ],
    3,
    "RE-NEET 2026 · Hybridization And Vsepr Theory",
    "[[TABLE]]\n[[TH]]Compound || Hybridization of central atom/ion || Geometry\nA. $\\mathrm{PCl}_{5}$ || $sp^{3}d$ || Trigonal bipyramidal\nB. $\\mathrm{BrF}_{5}$ || $sp^{3}d^{2}$ || Square pyramidal\nC. $\\mathrm{BF}_{4}^{-}$ || $sp^{3}$ || Tetrahedral\nD. $[\\mathrm{Ni}(\\mathrm{CN})_{4}]^{2-}$ || $dsp^{2}$ || Square planar\n[[/TABLE]]"
  ],
  [
    "$\\text{ Match List I with List II : }$\n\n[[TABLE]]\n[[TH]]List-I || List-II\nA. || $\\mathrm{C}_{2}\\mathrm{H}_{4}$ || I. || $3\\sigma$ bonds, $2\\pi$ bonds\nB. || $\\mathrm{C}_{2}\\mathrm{H}_{2}$ || II. || $3\\sigma$ bonds, one lone pair\nC. || $\\mathrm{CH}_{4}$ || III. || $4\\sigma$ bonds\nD. || $\\mathrm{NH}_{3}$ || IV. || $5\\sigma$ bonds, $1\\pi$ bond\n[[/TABLE]]\nChoose the correct answer from the options given below :",
    [
      "A-III, B-IV, C-II, D-I",
      "A-IV, B-I, C-III, D-II",
      "A-I, B-II, C-IV, D-III",
      "A-II, B-III, C-I, D-IV"
    ],
    2,
    "NEET 2026 · Valence Bond Theory",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg13c3/04b229fd-da85-4a76-af71-d3d67cae3329/3b540730-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg13c4.png]]\n\nNumber of $\\sigma$ bonds $=5$\nNumber of $\\pi$ bond $=1$\n$\\mathrm{C}_{2}\\mathrm{H}_{2}\\Rightarrow \\mathrm{H}-\\mathrm{C}\\equiv \\mathrm{C}-\\mathrm{H}$\nNumber of $\\sigma$-bonds $=3$\nNumber of $\\pi$-bonds $=2$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg13qr/445547dc-9952-4b64-96e2-403bf3500270/3ba4bf40-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg13qs.png]]\n$\\text{ Number of }\\sigma \\text{-bonds }=4$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg14bq/a5266756-e4db-4d46-8752-ad4d2a002626/3c17cc60-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg14br.png]]\n\nNumber of $\\sigma$-bonds $=3$\nNumber of lone pair = one A-IV, B-I, C-III, D-II"
  ],
  [
    "Identify the correct statement about $\\mathrm{ClF}_{3}$ from the following options :",
    [
      "It has T-shaped geometry with two lone pairs on Cl atom.",
      "It has T-shaped geometry with three lone pairs on Cl atom.",
      "It has a trigonal pyramidal geometry with two lone pairs on Cl atom.",
      "It has a planar trigonal geometry with two lone pairs on Cl atom."
    ],
    1,
    "NEET 2026 · Hybridization And Vsepr Theory",
    "$\\mathrm{ClF}_{3}$ has two lone pairs of electrons on Cl atom with bent T -shape structure (geometry)\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg1bnm/c3a033fb-7741-4d48-8c79-56e42f7884a8/41c16220-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg1bnn.png]]"
  ],
  [
    "$\\text{ The correct formal charges on oxygen atoms numbered }2,1\\text{ and }3\\text{ respectively are : }$\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg1luq/78ce0057-e979-4c93-95ed-4b7286cff491/49a1fc20-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg1lur.png]]",
    [
      "$-1,0,+1$",
      "$0,+1,-1$",
      "$0,0,0$",
      "$+1,0,-1$"
    ],
    2,
    "NEET 2026 · Lewis Theory",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1moshdewp/600271a5-0975-4c5c-8e17-d211ff2d6803/7b1b4a90-486c-11f1-9a9b-01b18b992690/file-jaoe38c1moshdewq.png]]\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg1f1q/30f37a2a-ea8c-4a68-abe6-5ba15304d9f7/446028e0-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg1f1r.png]]\n\nFormal charge on $2^{\\text{nd }}$ oxygen atom $=6-\\frac{1}{2}(4)-4=0$\nFormal charge on $1^{\\text{st }}$ oxygen atom $=6-\\frac{1}{2}(6)-2=+1$\nFormal charge on $3^{\\text{rd }}$ oxygen atom $=6-\\frac{1}{2}(2)-6=-1$"
  ],
  [
    "Given below are two statements :\n\nStatement I: A hypothetical diatomic molecule with bond order zero is quite stable.\n\nStatement II: As bond order increases, the bond length increases.\n\nIn the light of the above statements, choose the most appropriate answer from the options given below:",
    [
      "Statement I is true but Statement II is false",
      "Statement I is false but Statement II is true",
      "Both Statement I and Statement II are true",
      "Both Statement I and Statement II are false"
    ],
    4,
    "NEET 2025 · Molecular Orbital Theory",
    "$\\cdot$ A positive bond order means a stable molecule while a negative or zero bond order means an unstable molecule.\n$\\cdot$ When bond order increases, the bond length decreases."
  ],
  [
    "Match List-I with List-II\n\n[[TABLE]]\n[[TH]] || List - I || || List - II\nA || $\\mathrm{XeO}_{3}$ || I || $\\mathrm{sp}^{3}\\ \\mathrm{d}$; linear\nB || $\\mathrm{XeF}_{2}$ || II || $\\mathrm{sp}^{3}$; pyramidal\nC || $\\mathrm{XeOF}_{4}$ || III || $sp^{3}d^{3}$; distorted octahedral\nD || $\\mathrm{XeF}_{6}$ || IV || $sp^{3}d^{2}$; square pyramidal\n[[/TABLE]]\n\nChoose the correct answer from the options given below :",
    [
      "A-IV, B-II, C-III, D-I",
      "A-IV, B-II, C-I, D-III",
      "A-II, B-I, C-IV, D-III",
      "A-II, B-I, C-III, D-IV"
    ],
    3,
    "NEET 2025 · Hybridization And Vsepr Theory",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqrtxz5/c4fe67b6-25ee-4be2-bc0c-82b89b1010e9/c9786b10-3250-11f0-9497-ffe8ce0d3464/file-jaoe38c1maqrtxz6.png]]"
  ],
  [
    "Identify the correct orders against the property mentioned\nA. $\\mathrm{H}_{2}\\mathrm{O}>\\mathrm{NH}_{3}>\\mathrm{CHCl}_{3}$-dipole moment\nB. $\\mathrm{XeF}_{4}>\\mathrm{XeO}_{3}>\\mathrm{XeF}_{2}$ - number of lone pairs on central atom\nC. $\\mathrm{O}-\\mathrm{H}>\\mathrm{C}-\\mathrm{H}>\\mathrm{N}-\\mathrm{O}-$ bond length\nD. $\\mathrm{N}_{2}>\\mathrm{O}_{2}>\\mathrm{H}_{2}-$ bond enthalpy\nChoose the correct answer from the options given below:",
    [
      "A, C only",
      "B, C only",
      "A, D only",
      "B, D only"
    ],
    3,
    "NEET 2025 · Bond Parameters",
    "A.\n\n[[TABLE]]\n[[TH]] || $\\mu (D)$\n$\\mathrm{H}_{2}\\mathrm{O}$ || 1.85\n$\\mathrm{NH}_{3}$ || 1.47\n$\\mathrm{CHCl}_{3}$ || 1.04\n[[/TABLE]]\n\nB. $\\mathrm{XeF}_{4}:2$ lone pairs of electron\n$\\mathrm{XeO}_{3}:1$ lone pair of electron\n$\\mathrm{XeF}_{2}$ : 3 lone pairs of electron\nC. Order of Bond length :- $\\mathrm{N}-\\mathrm{O}>\\mathrm{C}-\\mathrm{H}>\\mathrm{O}-\\mathrm{H}$\nD. $\\mathrm{N}_{2}$ Bond order is 3\n$\\mathrm{H}_{2}$ Bond order is 1\n$\\mathrm{O}_{2}$ Bond order is 2"
  ],
  [
    "Which of the following molecules has \"NON ZERO\" dipole moment value?",
    [
      "$\\mathrm{CCl}_{4}$",
      "$\\mathrm{HI}$",
      "$\\mathrm{CO}_{2}$",
      "$\\mathrm{BF}_{3}$"
    ],
    2,
    "NEET 2024 (Re-Examination) · Dipole Moment",
    "Dipole moment of a molecule depends both on shape and bond dipole.\n\n[[TABLE]]\n[[TH]]Molecule || Shape || $\\mu$(Debye)\n$\\mathrm{CCl}_{4}$ || [[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1lxzrwpv9/be910103-89f0-484c-ae71-d5807d14ec78/548db250-35e5-11ef-8763-517a7b01df3c/file-jaoe38c1lxzrwpva.png]] || 0\n$\\mathrm{HI}$ || $\\mathrm{H}-\\mathrm{I}$ || 0.38\n$\\mathrm{CO}_{2}$ || $\\mathrm{O}=\\mathrm{C}=\\mathrm{O}$ || 0\n$\\mathrm{BF}_{3}$ || [[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1lxzryj3m/660ed813-695b-460d-9c11-058925ae4b2b/86f1a120-35e5-11ef-8763-517a7b01df3c/file-jaoe38c1lxzryj3n.png]] || 0\n[[/TABLE]]"
  ],
  [
    "Arrange the following compounds in increasing order of their solubilities in chloroform:\n$\\mathrm{NaCl},\\mathrm{CH}_{3}\\mathrm{OH}$, cyclohexane, $\\mathrm{CH}_{3}\\mathrm{CN}$",
    [
      "$\\mathrm{NaCl}<\\mathrm{CH}_{3}\\mathrm{CN}<\\mathrm{CH}_{3}\\mathrm{OH}<$ Cyclohexane",
      "$\\mathrm{CH}_{3}\\mathrm{OH}<\\mathrm{CH}_{3}\\mathrm{CN}<\\mathrm{NaCl}<$ Cyclohexane",
      "$\\mathrm{NaCl}<\\mathrm{CH}_{3}\\mathrm{OH}<\\mathrm{CH}_{3}\\mathrm{CN}<$ Cyclohexane",
      "Cyclohexane $<\\mathrm{CH}_{3}\\mathrm{CN}<\\mathrm{CH}_{3}\\mathrm{OH}<\\mathrm{NaCl}$"
    ],
    3,
    "NEET 2024 (Re-Examination) · Van Der Walls Forces",
    "Chloroform is a weakly polar organic solvent, so ionic NaCl is the least soluble in it and non-polar cyclohexane is the most soluble.\nBetween the two polar compounds, $\\mathrm{CH}_{3}\\mathrm{OH}$ molecules are held together by strong intermolecular hydrogen bonds, which must be broken for it to dissolve. $\\mathrm{CH}_{3}\\mathrm{CN}$ has no O–H group and no such hydrogen bonding among its molecules, so it dissolves more readily in $\\mathrm{CHCl}_{3}$.\nHence the increasing order of solubility is:\n$\\mathrm{NaCl}<\\mathrm{CH}_{3}\\mathrm{OH}<\\mathrm{CH}_{3}\\mathrm{CN}<$ Cyclohexane"
  ],
  [
    "Identify the incorrect statement about $\\mathrm{PCl}_{5}$.",
    [
      "$\\mathrm{PCl}_{5}$ possesses two different $\\mathrm{Cl}-\\mathrm{P}-\\mathrm{Cl}$ bond angles",
      "All five $\\mathrm{P}-\\mathrm{Cl}$ bonds are identical in length",
      "$\\mathrm{PCl}_{5}$ exhibits $sp^{3}d$ hybridisation",
      "$\\mathrm{PCl}_{5}$ consists of five $\\mathrm{P}-\\mathrm{Cl}$ (sigma) bonds"
    ],
    2,
    "NEET 2024 (Re-Examination) · Hybridization And Vsepr Theory",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly02pc0a/7ed4fd1a-f31f-4c0c-8747-a12e6fb81f20/8b9a76a0-360f-11ef-89cd-638d7b23690e/file-jaoe38c1ly02pc0b.png]]\n\nIt is $sp^{3}d$ hybridised with axial to equatorial angle of $90^{\\circ }$ and equatorial bond angles of $120^{\\circ }$. It has five $\\mathrm{P}-\\mathrm{Cl}$ sigma bonds.\nAxial bonds are longer than equatorial bonds."
  ],
  [
    "Match List-I with List-II:\n\n[[TABLE]]\n[[TH]] || List - I Molecule || || List - II Bond enthalpy (kJ mol${}^{-1}$)\n(A) || HCl || (I) || 435.8\n(B) || N${}_{2}$ || (II) || 498\n(C) || H${}_{2}$ || (III) || 946.0\n(D) || O${}_{2}$ || (IV) || 431.0\n[[/TABLE]]\n\nChoose the correct answer from the options given below:",
    [
      "A-III, B-IV, C-I, D-II",
      "A-IV, B-I, C-III, D-II",
      "A-IV, B-III, C-II, D-I",
      "A-IV, B-III, C-I, D-II"
    ],
    4,
    "NEET 2024 (Re-Examination) · Bond Parameters",
    "[[TABLE]]\n[[TH]]Molecule || Bond enthalpy (kJ mol${}^{-1}$)\nHCl || 431.0\nN${}_{2}$ || 946.0\nH${}_{2}$ || 435.8\nO${}_{2}$ || 498\n[[/TABLE]]"
  ],
  [
    "Match List I with List II.\n\n[[TABLE]]\n[[TH]] || List I (Molecule) || || List II (Number and types of bond/s between two carbon atoms)\nA. || ethane || I. || one $\\sigma$-bond and two $\\pi$-bonds\nB. || ethene || II. || two $\\pi$-bonds\nC. || carbon molecule, C${}_{2}$ || III. || one $\\sigma$-bond\nD. || ethyne || IV. || one $\\sigma$-bond and one $\\pi$-bond\n[[/TABLE]]\n\nChoose the correct answer from the options given below :",
    [
      "A-I, B-IV, C-II, D-III",
      "A-IV, B-III, C-II, D-I",
      "A-III, B-IV, C-II, D-I",
      "A-III, B-IV, C-I, D-II"
    ],
    3,
    "NEET 2024 · Covalent And Co Ordinate Bond",
    "[[TABLE]]\n[[TH]](A) || Ethane [[IMG:https://app-content.cdn.examgoal.net/image/1lvvswpub/11af82fc-35f4-4e5c-89a7-fe55a09d5d5e/ac4e9230-0c1d-11ef-b886-4b5ff2bc7df7/file-1lvvswpuc.png]] || one ($\\mathrm{C}-\\mathrm{C})$ $\\sigma$ bond\n(B) || Ethene [[IMG:https://app-content.cdn.examgoal.net/image/1lvvsxf15/a6a15388-9bce-4680-b3a7-38b212994b2d/bfc3f490-0c1d-11ef-8a9a-93d0d54303df/file-1lvvsxf16.png]] || $\\text{ one }(C-C)\\sigma \\text{ and one }(C-C)\\pi \\text{ bond }$\n(C) || C${}_{2}$ || two $(\\mathrm{C}-\\mathrm{C})\\pi$ bonds\n(D) || Ethyne $\\mathrm{H}-\\mathrm{C}\\equiv \\mathrm{C}-\\mathrm{H}$ || $\\text{ two }(C-C)\\pi \\text{ bonds and one }(C-C)\\sigma \\text{ bond }$\n[[/TABLE]]"
  ],
  [
    "Given below are two statements:\nStatement I: The boiling point of hydrides of Group 16 elements follow the order\n$\\mathrm{H}_{2}\\mathrm{O}>\\mathrm{H}_{2}\\mathrm{Te}>\\mathrm{H}_{2}\\mathrm{Se}>\\mathrm{H}_{2}\\mathrm{S}\\text{. }$\nStatement II: On the basis of molecular mass, $\\mathrm{H}_{2}\\mathrm{O}$ is expected to have lower boiling point than the other members of the group but due to the presence of extensive $\\mathrm{H}$-bonding in $\\mathrm{H}_{2}\\mathrm{O}$, it has higher boiling point.\nIn the light of the above statements, choose the correct answer from the options given below:",
    [
      "Both Statement I and Statement II are true",
      "Both Statement I and Statement II are false",
      "Statement I is true but Statement II is false",
      "Statement I is false but Statement II is true"
    ],
    1,
    "NEET 2024 · Hydrogen Bonding",
    "The given question involves understanding the boiling points of Group 16 hydrides and the effect of molecular mass and hydrogen bonding on these boiling points.\nStatement I claims that the boiling points of Group 16 hydrides follow this order:\n\n$\\mathrm{H}_{2}\\mathrm{O}>\\mathrm{H}_{2}\\mathrm{Te}>\\mathrm{H}_{2}\\mathrm{Se}>\\mathrm{H}_{2}\\mathrm{S}.$\nThis statement is indeed true. Water ($\\mathrm{H}_{2}\\mathrm{O}$) has a much higher boiling point compared to the other hydrides in Group 16. This anomaly primarily arises due to the extensive hydrogen bonding present in water, which greatly increases its boiling point. In the absence of such strong hydrogen bonding, heavier molecules like $\\mathrm{H}_{2}\\mathrm{Te}$, $\\mathrm{H}_{2}\\mathrm{Se}$, and $\\mathrm{H}_{2}\\mathrm{S}$ would typically have higher boiling points due to increased van der Waals forces (attributable to larger molecular mass and size). But in this case, $\\mathrm{H}_{2}\\mathrm{O}$ surpasses them because hydrogen bonds are much stronger than van der Waals forces.\nStatement II states that based on molecular mass alone, $\\mathrm{H}_{2}\\mathrm{O}$ should have a lower boiling point than the other Group 16 hydrides but has a higher boiling point due to extensive hydrogen bonding. This statement is also true. Water, having a lower molecular mass, would typically have a lower boiling point if we consider only molecular mass. However, the strong hydrogen bonds between water molecules contribute to a much higher boiling point. Hydrogen bonding significantly impacts physical properties like boiling point because it requires more energy to break these bonds during the phase change from liquid to gas.\nIn summary, based on the analysis of the two statements:\nOption A: Both Statement I and Statement II are true is the correct answer. Each statement is correct, and both relate accurately to the anomalous behavior of water among the hydrides of Group 16 elements."
  ],
  [
    "Intramolecular hydrogen bonding is present in",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvvtql40/416b05db-755e-4102-83ee-b183903c1224/eaed4600-0c20-11ef-8a9a-93d0d54303df/file-1lvvtql41.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvvtqwwy/9ad2aa42-846c-4994-b11c-7a95b244fdf4/f40b9020-0c20-11ef-8a9a-93d0d54303df/file-1lvvtqwwz.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvvtrwo2/1be18860-56d8-4c46-b8d4-63152d8b1572/0faa0730-0c21-11ef-8a9a-93d0d54303df/file-1lvvtrwo3.png]]",
      "HF"
    ],
    1,
    "NEET 2024 · Hydrogen Bonding",
    "In o-nitrophenol intramolecular H-bonding is present.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lvvtshq8/fe1b9c00-36c7-4358-adf6-512bab03f4cf/1fee9c00-0c21-11ef-8a9a-93d0d54303df/file-1lvvtshq9.png]]"
  ],
  [
    "Match List I with List II.\n\n[[TABLE]]\n[[TH]] || List I (Compound) || || List II (Shape/geometry)\nA. || NH${}_{3}$ || I. || Trigonal Pyramidal\nB. || BrF${}_{5}$ || II. || Square Planar\nC. || XeF${}_{4}$ || III. || Octahedral\nD. || SF${}_{6}$ || IV. || Square Pyramidal\n[[/TABLE]]\n\nChoose the correct answer from the options given below:",
    [
      "A-I, B-IV, C-II, D-III",
      "A-II, B-IV, C-III, D-I",
      "A-III, B-IV, C-I, D-II",
      "A-II, B-III, C-IV, D-I"
    ],
    1,
    "NEET 2024 · Hybridization And Vsepr Theory",
    "$\\mathrm{NH}_{3}\\Rightarrow sp^{3}$ hybridised with 1 lone pair.\nStructure will be Trigonal Pyramidal.\n$\\mathrm{BrF}_{5}\\Rightarrow sp^{3}d^{2}$ hybridised with 1 lone pair.\nStructure will be Square Pyramidal.\n$\\mathrm{XeF}_{4}\\Rightarrow sp^{3}d^{2}$ with two lone pairs.\nStructure will be Square Planar.\n$\\mathrm{SF}_{6}\\Rightarrow sp^{3}d^{2}$ with no lone pair.\nStructure will be Octahedral.\nA-I, B-IV, C-II, D-III"
  ],
  [
    "Identify the correct answer.",
    [
      "Three resonance structures can be drawn for ozone",
      "$\\mathrm{BF}_{3}$ has non-zero dipole moment",
      "Dipole moment of $\\mathrm{NF}_{3}$ is greater than that of $\\mathrm{NH}_{3}$",
      "Three canonical forms can be drawn for $\\mathrm{CO}_{3}^{2-}$ ion"
    ],
    4,
    "NEET 2024 · Resonance",
    "(1) In ozone; there are two resonating structures.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lvxbwup1/7b5c45ba-62e1-4f7b-ac22-462fba39dc65/c628c950-0cf4-11ef-8404-b1bcafd2a6d1/file-1lvxbwup2.png]]"
  ],
  [
    "The correct order of dipole moments for molecules $\\mathrm{NH}_{3},\\mathrm{H}_{2}\\ \\mathrm{S},\\mathrm{CH}_{4}$ and $\\mathrm{HF}$, is:",
    [
      "$\\mathrm{CH}_{4}>\\mathrm{H}_{2}\\mathrm{S}>\\mathrm{NH}_{3}>\\mathrm{HF}$",
      "$\\mathrm{H}_{2}\\mathrm{S}>\\mathrm{NH}_{3}>\\mathrm{HF}>\\mathrm{CH}_{4}$",
      "$\\mathrm{NH}_{3}>\\mathrm{HF}>\\mathrm{CH}_{4}>\\mathrm{H}_{2}\\mathrm{S}$",
      "$\\mathrm{HF}>\\mathrm{NH}_{3}>\\mathrm{H}_{2}\\ \\mathrm{S}>\\mathrm{CH}_{4}$"
    ],
    4,
    "NEET 2023 Manipur · Dipole Moment",
    "$\\mathrm{HF}>\\mathrm{NH}_{3}>\\mathrm{H}_{2}\\mathrm{S}>\\mathrm{CH}_{4}$\n(Non-polar)"
  ],
  [
    "Which one of the following represents all isoelectronic species ?",
    [
      "$\\mathrm{Na}^{+},\\mathrm{Cl}^{-},\\mathrm{O}^{-},\\mathrm{NO}^{+}$",
      "$\\mathrm{N}_{2}\\mathrm{O},\\mathrm{N}_{2}\\mathrm{O}_{4},\\mathrm{NO}^{+},\\mathrm{NO}$",
      "$\\mathrm{Na}^{+},\\mathrm{Mg}^{2+},\\mathrm{O}^{-},\\mathrm{F}^{-}$",
      "$\\mathrm{Ca}^{2+},\\mathrm{Ar},\\mathrm{K}^{+},\\mathrm{Cl}^{-}$"
    ],
    4,
    "NEET 2023 Manipur · Ionic Bond",
    "Total number of electrons is the same\n$\\mathrm{Ca}^{+2},\\mathrm{Ar},\\mathrm{K}^{+},\\mathrm{Cl}^{-}\\rightarrow 18$ electrons"
  ],
  [
    "Which one of the following statements is incorrect related to Molecular Orbital Theory?",
    [
      "The $\\pi ^{*}$ antibonding molecular orbital has a node between the nuclei.",
      "In the formation of bonding molecular orbital, the two electron waves of the bonding atoms reinforce each other.",
      "Molecular orbitals obtained from $2\\mathrm{P}_{\\mathrm{x}}$ and $2\\mathrm{P}_{\\mathrm{y}}$ orbitals are symmetrical around the bond axis.",
      "A $\\pi$-bonding molecular orbital has larger electron density above and below the internuclear axis."
    ],
    3,
    "NEET 2023 Manipur · Molecular Orbital Theory",
    "In the formation of $\\mathrm{BMO}$, the two electron waves of the bonding atoms reinforce each other due to constructive interference.\nMolecular orbitals obtained from $2\\mathrm{P}_{\\mathrm{x}}$ and $2\\mathrm{P}_{\\mathrm{y}}$ orbitals are 'unsymmetrical' around bond axis."
  ],
  [
    "Given below are two statements:\nStatement I : Hydrated chlorides and bromides of $\\mathrm{Ca},\\mathrm{Sr}$ and $\\mathrm{Ba}$ on heating undergo hydrolysis.\nStatement II : Hydrated chlorides and bromides of $\\mathrm{Be}$ and $\\mathrm{Mg}$ on heating undergo dehydration.\nIn the light of the above statements, choose the correct answer from the options given below :",
    [
      "Statement-I is correct but Statement-II is false.",
      "Statement-I is incorrect but Statement-II is true.",
      "Both Statement-I and Statement-II are true.",
      "Both Statement-I and Statement-II are false."
    ],
    4,
    "NEET 2023 Manipur · Hydrolysis",
    "Hydrated chlorides and Bromides of $\\mathrm{Ca},\\mathrm{Sr}$ and $\\mathrm{Ba}$ are Ionic so undergo dehydration after heating. Hydrated chlorides and Bromides of $\\mathrm{Be}$ and $\\mathrm{Mg}$ are covalent so undergo hydrolysis on Heating."
  ],
  [
    "Amongst the following, the total number of species NOT having eight electrons around central atom in its outer most shell, is\n$\\mathrm{NH}_{3},\\mathrm{AlCl}_{3},\\mathrm{BeCl}_{2},\\mathrm{CCl}_{4},\\mathrm{PCl}_{5}$ :",
    [
      "2",
      "4",
      "1",
      "3"
    ],
    4,
    "NEET 2023 · Hybridization And Vsepr Theory",
    "Total number of species = 3\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lho6qo63/819fbff9-6d8c-41dc-b9bb-fd3c54e58e77/777818d0-f2c2-11ed-809d-67228f56bb79/file-1lho6qo65.png]]"
  ],
  [
    "The correct order of energies of molecular orbitals of $\\mathrm{N}_{2}$ molecule, is",
    [
      "$\\sigma 1\\ \\mathrm{s}<\\sigma ^{*}1\\ \\mathrm{s}<\\sigma 2\\ \\mathrm{s}<\\sigma ^{*}2\\ \\mathrm{s}<\\sigma 2\\mathrm{p}_{\\mathrm{z}}<(\\pi 2\\mathrm{p}_{\\mathrm{x}}=\\pi 2\\mathrm{p}_{\\mathrm{y}})<(\\pi ^{*}2\\mathrm{p}_{\\mathrm{x}}=\\pi ^{*}2\\mathrm{p}_{\\mathrm{y}})<\\sigma ^{*}2\\mathrm{p}_{\\mathrm{z}}$",
      "$\\sigma 1\\ \\mathrm{s}<\\sigma ^{*}1\\ \\mathrm{s}<\\sigma 2\\ \\mathrm{s}<\\sigma ^{*}2\\ \\mathrm{s}<\\sigma 2\\mathrm{p}_{\\mathrm{z}}<\\sigma ^{*}2\\mathrm{p}_{\\mathrm{z}}<(\\pi 2\\mathrm{p}_{\\mathrm{x}}=\\pi 2\\mathrm{p}_{\\mathrm{y}})<(\\pi ^{*}2\\mathrm{p}_{\\mathrm{x}}=\\pi ^{*}2\\mathrm{p}_{\\mathrm{y}})$",
      "$\\sigma 1\\ \\mathrm{s}<\\sigma ^{*}1\\ \\mathrm{s}<\\sigma 2\\ \\mathrm{s}<\\sigma ^{*}2\\ \\mathrm{s}<(\\pi 2\\mathrm{p}_{\\mathrm{x}}=\\pi 2\\mathrm{p}_{\\mathrm{y}})<(\\pi ^{*}2\\mathrm{p}_{\\mathrm{x}}=\\pi ^{*}2\\mathrm{p}_{\\mathrm{y}})<\\sigma 2\\mathrm{p}_{\\mathrm{z}}<\\sigma ^{*}2\\mathrm{p}_{\\mathrm{z}}$",
      "$\\sigma 1\\ \\mathrm{s}<\\sigma ^{*}1\\ \\mathrm{s}<\\sigma 2\\ \\mathrm{s}<\\sigma ^{*}2\\ \\mathrm{s}<(\\pi 2\\mathrm{p}_{\\mathrm{x}}=\\pi 2\\mathrm{p}_{\\mathrm{y}})<\\sigma 2\\mathrm{p}_{\\mathrm{z}}<(\\pi ^{*}2\\mathrm{p}_{\\mathrm{x}}=\\pi ^{*}2\\mathrm{p}_{\\mathrm{y}})<\\sigma ^{*}2\\mathrm{p}_{\\mathrm{z}}$"
    ],
    4,
    "NEET 2023 · Molecular Orbital Theory",
    "Molecular orbital (energy) diagram / sequence of N${}_{2}$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lho6t382/2cb15233-829e-4579-9d32-bda4e21fad50/bab73720-f2c2-11ed-809d-67228f56bb79/file-1lho6t383.png]]"
  ],
  [
    "Intermolecular forces are forces of attraction and repulsion between interacting particles that will include:\nA. dipole - dipole forces.\nB. dipole - induced dipole forces\nC. hydrogen bonding\nD. covalent bonding\nE. dispersion forces\nChoose the most appropriate answer from the options given below :",
    [
      "A, B, C, D are correct",
      "A, B, C, E are correct",
      "A, C, D, E are correct",
      "B, C, D, E are correct"
    ],
    2,
    "NEET 2023 · Van Der Walls Forces",
    "Intermolecular forces means force of attraction between two or more molecules\ndipole-dipole (attraction between two or more polar molecules).\nDipole induced dipole (attraction between polar and non polar molecules)\nHydrogen bonding (it is a special type of dipole-dipole and ion-dipole attraction)\nDispersion forces (mainly acts between non polar molecules).\nCovalent bonding (acts between atom not between molecules )"
  ],
  [
    "Match List-I with List-II :\n\n[[TABLE]]\n[[TH]] || List-I (Molecules) || || List-II (Shape)\n(a) || NH${}_{3}$ || (i) || Square pyramidal\n(b) || ClF${}_{3}$ || (ii) || Trigonal bipyramidal\n(c) || PCl${}_{5}$ || (iii) || Trigonal pyramidal\n(d) || BrF${}_{5}$ || (iv) || T-shape\n[[/TABLE]]\n\nChoose the correct answer from the options given below :",
    [
      "(a) - (iii), (b) - (iv), (c) - (i), (d) - (ii)",
      "(a) - (ii), (b) - (iii), (c) - (iv), (d) - (i)",
      "(a) - (iii), (b) - (iv), (c) - (ii), (d) - (i)",
      "(a) - (iv), (b) - (iii), (c) - (i), (d) - (ii)"
    ],
    3,
    "NEET 2022 Phase 2 · Hybridization And Vsepr Theory",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl3n4hs/8c846080-1154-4fe2-be3c-7bc391a7667b/21fd9800-a1df-11ed-86df-09b64f1bed76/file-1ldl3n4ht.png]]\n\n(a) - (iii), (b) - (iv), (c) - (ii), (d) - (i)"
  ],
  [
    "The correct order of bond angles in the following compounds/species is :",
    [
      "CO[[SUB:2]] < NH[[SUB:3]] < H[[SUB:2]]O < $\\mathrm{N}\\mathrm{H}_{4}^{+}$",
      "H[[SUB:2]]O < NH[[SUB:3]] < $\\mathrm{N}\\mathrm{H}_{4}^{+}$ < CO[[SUB:2]]",
      "H[[SUB:2]]O < $\\mathrm{N}\\mathrm{H}_{4}^{+}$ < NH[[SUB:3]] < CO[[SUB:2]]",
      "H[[SUB:2]]O < $\\mathrm{N}\\mathrm{H}_{4}^{+}$ = NH[[SUB:3]] < CO[[SUB:2]]"
    ],
    2,
    "NEET 2022 Phase 2 · Hybridization And Vsepr Theory",
    "CO[[SUB:2]] $\\Rightarrow$ sp hybridisation, bond angle = 180${}^{\\circ }$\nNH${}_{4}^{+}$ $\\Rightarrow$ sp[[SUP:3]] hybridisation, bond angle = 109${}^{\\circ }$ 28'\nNH[[SUB:3]] $\\Rightarrow$ sp[[SUP:3]] hybridisation with one lone pair on central atom, bond angle $\\simeq$ 107${}^{\\circ }$\nH[[SUB:2]]O $\\Rightarrow$ sp[[SUP:3]] hybridisation with two lone pairs on central atom, bond angle $\\simeq$ 104.5${}^{\\circ }$"
  ],
  [
    "Amongst the following which one will have maximum 'lone pair - lone pair' electron repulsions?",
    [
      "ClF[[SUB:3]]",
      "IF[[SUB:5]]",
      "SF[[SUB:4]]",
      "XeF[[SUB:2]]"
    ],
    4,
    "NEET 2022 Phase 1 · Hybridization And Vsepr Theory",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1l67kru40/d03fc530-b1c3-46b3-87f2-22b31e345555/a377a300-0fd9-11ed-9c4d-73052477100a/file-1l67kru41.png]]\n\nXeF[[SUB:2]] having maximum lone pairs, so, it has maximum 'lone pair-lone pair' electron repulsions."
  ],
  [
    "Which amongst the following is incorrect statement?",
    [
      "The bond orders of O${}_{2}^{+}$, O[[SUB:2]], O${}_{2}^{-}$ and O${}_{2}^{2-}$ are 2.5, 2, 1.5 and 1, respectively",
      "C[[SUB:2]] molecule has four electrons in its two degenerate $\\pi$ molecular orbitals",
      "H${}_{2}^{+}$ ion has one electron",
      "O${}_{2}^{+}$ ion is diamagnetic"
    ],
    4,
    "NEET 2022 Phase 1 · Molecular Orbital Theory",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1l67lso0u/b337124a-02b5-4206-b42d-2d5bc30efafa/a3b3ebe0-0fdd-11ed-9c4d-73052477100a/file-1l67lso0v.png]]\n\nDue to one unpaired electron in $\\pi$ * 2p molecular orbital, O${}_{2}^{+}$ is a paramagnetic ion."
  ],
  [
    "BF[[SUB:3]] is planar and electron deficient compound. Hybridization and number of electrons around the central atom, respectively are :",
    [
      "sp[[SUP:2]] and 8",
      "sp[[SUP:3]] and 4",
      "sp[[SUP:3]] and 6",
      "sp[[SUP:2]] and 6"
    ],
    4,
    "NEET 2021 · Hybridization And Vsepr Theory",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1kwmj53k8/f36d5f1e-505e-43cc-a380-911b17a0e88b/d9fafc80-5218-11ec-89a2-db10779d67b0/file-1kwmj53k9.png]]\n\n$\\cdot$ Number of electrons around boron atom is 6.\n\n$\\cdot$ Hybridization of B is sp[[SUP:2]].\n\n$\\cdot$ Shape is trigonal planar."
  ],
  [
    "Match List - I with List - II :\n\n[[TABLE]]\n[[TH]] || List - I || || List - II\n(a) || $PCl_{5}$ || (i) || Square pyramidal\n(b) || $SF_{6}$ || (ii) || Trigonal planar\n(c) || $BrF_{5}$ || (iii) || Octahedral\n(d) || $BF_{3}$ || (iv) || Trigonal bipyramidal\n[[/TABLE]]\n\nChoose the correct answer from the options given below.",
    [
      "(a)-(iv), (b)-(iii), (c)-(ii), (d)-(i)",
      "(a)-(iv), (b)-(iii), (c)-(i), (d)-(ii)",
      "(a)-(ii), (b)-(iii), (c)-(iv), (d)-(i)",
      "(a)-(iii), (b)-(i), (c)-(iv), (d)-(ii)"
    ],
    2,
    "NEET 2021 · Hybridization And Vsepr Theory",
    "(a)\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwmixpk9/5168f7b0-deeb-4ea2-aa66-5c5f5af7a85a/0c809990-5218-11ec-ad63-a15ed6db68a5/file-1kwmixpka.png]]\n\nHybridisation of P → sp[[SUP:3]]d\n\nStructure of PCl[[SUB:5]] → Trigonal bipyramidal\n\n(b)\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwmj0n8p/68f116bb-fc75-4112-8b9a-32590b16fe70/5e230990-5218-11ec-89a2-db10779d67b0/file-1kwmj0n8q.png]]\n\nHybridisation of S → sp[[SUP:3]]d[[SUP:2]]\n\nStructure of SF[[SUB:6]] → Octahedral\n\n(c)\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwmj30q3/3716d00c-6e9d-47b7-8bca-d621037e7c32/a02ba3b0-5218-11ec-89a2-db10779d67b0/file-1kwmj30q4.png]]\n\nHybridisation of Br → sp[[SUP:3]]d[[SUP:2]]\n\nStructure of BrF[[SUB:5]] → Square pyramidal\n\n(d)\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwmj53k8/f36d5f1e-505e-43cc-a380-911b17a0e88b/d9fafc80-5218-11ec-89a2-db10779d67b0/file-1kwmj53k9.png]]\n\nHybridisation of B → sp[[SUP:2]]\n\nStructure of BF[[SUB:3]] → Trigonal planar"
  ],
  [
    "The correct sequence of bond enthalpy of 'C-X' bond is :",
    [
      "CH[[SUB:3]] - Cl > CH[[SUB:3]] - F > CH[[SUB:3]] - Br > CH[[SUB:3]] - I",
      "CH[[SUB:3]] - F < CH[[SUB:3]] - Cl < CH[[SUB:3]] - Br < CH[[SUB:3]] - I",
      "CH[[SUB:3]] - F > CH[[SUB:3]] - Cl > CH[[SUB:3]] - Br > CH[[SUB:3]] - I",
      "CH[[SUB:3]] - F < CH[[SUB:3]] - Cl > CH[[SUB:3]] - Br > CH[[SUB:3]] - I"
    ],
    3,
    "NEET 2021 · Bond Parameters",
    "On moving down the group from F to I, the size of atom increases. Order of the size of halogen atoms is I > Br > Cl > F.\n\nSo, the bond length of C—X bond also increases from F to I and hence, the bond enthalpy decreases from F to I. Correct order of bond length of C—X bond is\n\nH[[SUB:3]]C - I > H[[SUB:3]]C - Br > H[[SUB:3]]C - Cl > H[[SUB:3]]C - F.\n\nCorrect order of bond enthalpy is\n\nH[[SUB:3]]C - F > H[[SUB:3]]C - Cl > CH[[SUB:3]] - Br > H[[SUB:3]]C - I."
  ],
  [
    "Which of the following molecules is non-polar in nature?",
    [
      "NO[[SUB:2]]",
      "POCl[[SUB:3]]",
      "CH[[SUB:2]]O",
      "SbCl[[SUB:5]]"
    ],
    4,
    "NEET 2021 · Dipole Moment",
    "SbCl[[SUB:5]] :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwkpxotw/671c7f3b-ff64-4468-a80a-3179640fb5cb/da8abb40-5119-11ec-aebf-1d1a9ec2f164/file-1kwkpxotx.jpeg]]\n\nNet vector summation of bond moments will be zero so SbCl[[SUB:5]] is a non-polar molecule.\n\n$\\cdot$ NO[[SUB:2]] :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9j6cs/62601eef-33b7-4172-b98d-51611836553d/09deb2c0-d630-11f1-a59d-f97ee908d368/file-6y3zli1mvy9j6ct.png]]\n\n$\\cdot$ POCl[[SUB:3]] :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwkpgi05/426087f6-2ac9-49b2-a672-08988122dfe1/fc836550-5117-11ec-8b37-65948d6947dd/file-1kwkpgi06.jpeg]]\n\n$\\cdot$ CH[[SUB:2]]O :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwkpjkbk/52469031-390b-4d86-b538-702a6c596731/51bae2f0-5118-11ec-aebf-1d1a9ec2f164/file-1kwkpjkbl.jpeg]]"
  ],
  [
    "The potential energy (y) curve for $\\mathrm{H}_{2}$ formation as a function of internuclear distance (x) of the H atoms is shown below.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil7rmp/50b37f3d-a976-49e9-920e-5fac4445ee53/2fc11110-cd91-11f1-9134-b3e96126f840/file-6y3zli1mvil7rmq.png]]\n\nThe bond energy of $\\mathrm{H}_{2}$ is",
    [
      "$(c-a)$",
      "$(b-a)$",
      "$\\frac{(c-a)}{2}$",
      "$\\frac{(b-a)}{2}$"
    ],
    2,
    "NEET 2020 Phase 2 · Valence Bond Theory",
    "At large internuclear distance the two H atoms do not interact; their potential energy is a.\nAs they approach, the energy falls to a minimum b at the equilibrium bond length, where the H–H bond is formed.\nEnergy change on forming the bond $=b-a$; the bond energy is the depth of this well, so it is given by $(b-a)$ (numerically $a-b$).\nc is only the zero of the axis, and halving would give the energy per atom, not per bond."
  ],
  [
    "Among the compounds shown below which one revealed a linear structure?",
    [
      "$\\mathrm{N}_{2}\\mathrm{O}$",
      "$\\mathrm{NO}_{2}$",
      "$\\mathrm{HOCl}$",
      "$\\mathrm{O}_{3}$"
    ],
    1,
    "NEET 2020 Phase 2 · Hybridization And Vsepr Theory",
    "$\\mathrm{N}_{2}\\mathrm{O}$ ($\\mathrm{N}\\equiv \\mathrm{N}^{+}-\\mathrm{O}^{-}\\leftrightarrow \\mathrm{N}^{-}=\\mathrm{N}^{+}=\\mathrm{O}$): the central N has two σ bonds and no lone pair, so it is sp hybridised and the molecule is linear.\n$\\mathrm{NO}_{2}$: central N is sp² with an odd electron, so the molecule is bent (about 134°).\n$\\mathrm{HOCl}$: O has two bond pairs and two lone pairs, so the molecule is bent.\n$\\mathrm{O}_{3}$: central O is sp² with one lone pair, so the molecule is bent (about 117°)."
  ],
  [
    "Identify the wrongly matched pair.\nMolecule – Shape or geometry of molecule",
    [
      "$\\mathrm{NH}_{3}$ – Trigonal pyramidal",
      "$\\mathrm{PCl}_{5}$ – Trigonal planar",
      "$\\mathrm{SF}_{6}$ – Octahedral",
      "$\\mathrm{BeCl}_{2}$ – Linear"
    ],
    2,
    "NEET 2020 Phase 2 · Hybridization And Vsepr Theory",
    "$\\mathrm{NH}_{3}$: 3 bond pairs + 1 lone pair (sp³) – trigonal pyramidal, correct.\n$\\mathrm{PCl}_{5}$: 5 bond pairs, no lone pair on P (sp³d) – trigonal bipyramidal, not trigonal planar, so this pair is wrong.\n$\\mathrm{SF}_{6}$: 6 bond pairs (sp³d²) – octahedral, correct.\n$\\mathrm{BeCl}_{2}$: 2 bond pairs (sp), $\\mathrm{Cl}-\\mathrm{Be}-\\mathrm{Cl}$ – linear, correct."
  ],
  [
    "How many (i) $\\mathrm{sp}^{2}$ hybridised carbon atoms and (ii) $\\pi$ bonds are present in the following compound?\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvilaqdj/25411730-a549-444b-958c-cfe80504821b/82366170-cd91-11f1-8742-bb11dc653829/file-6y3zli1mvilaqdk.png]]",
    [
      "8, 5",
      "7, 5",
      "8, 6",
      "7, 6"
    ],
    4,
    "NEET 2020 Phase 2 · Hybridization And Vsepr Theory",
    "The compound is $\\mathrm{C}_{6}\\mathrm{H}_{5}-\\mathrm{C}\\equiv \\mathrm{C}-\\mathrm{COOCH}_{3}$.\nBenzene ring: 6 sp² carbons and 3 π bonds.\n$\\mathrm{C}\\equiv \\mathrm{C}$: 2 sp carbons and 2 π bonds.\nEster group: the C=O carbon is sp² (1 π bond); the $\\mathrm{CH}_{3}$ carbon is sp³.\nsp² carbons $=6+1=7$; π bonds $=3+2+1=6$."
  ],
  [
    "Which of the following set of molecules will have zero dipole moment?",
    [
      "Boron trifluoride, hydrogen fluoride, carbon dioxide, 1, 3-dichlorobenzene",
      "Nitrogen trifluoride, beryllium difluoride, water, 1, 3-dichlorobenzene",
      "Boron trifluoride, beryllium difluoride, carbon dioxide, 1, 4-dichlorobenzene",
      "Ammonia, beryllium difluoride, water, 1, 4-dichlorobenzene"
    ],
    3,
    "NEET 2020 Phase 1 · Dipole Moment",
    "Due to their symmetrical structure, BF[[SUB:3]], BeF[[SUB:2]], CO[[SUB:2]] and 1, 4-dichloro benzene molecules have a zero dipole moment.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1kiwriwep/bcfd5667-6908-4c96-81f0-3e71361bbd70/72015010-428e-11eb-a33e-6b3c646419c1/file-1kiwriweq-500w.jpeg]]"
  ],
  [
    "Identify a molecule which does not exist.",
    [
      "Li[[SUB:2]]",
      "C[[SUB:2]]",
      "O[[SUB:2]]",
      "He[[SUB:2]]"
    ],
    4,
    "NEET 2020 Phase 1 · Molecular Orbital Theory",
    "For He[[SUB:2]] molecule\nTotal number of electron = 4\nElectronic configuration is $\\sigma$1s[[SUP:2]], $\\sigma$*1s[[SUP:2]]\nBond order = $\\frac{[N_{b}-N_{a}]}{2}$\n\n= $\\frac{[2-2]}{2}$\n\n= 0\nSo bond order = 0\nSince, bond order is zero, so He[[SUB:2]] molecule does not exist."
  ],
  [
    "Which of the following is paramagnetic?",
    [
      "$\\mathrm{O}_{2}$",
      "$\\mathrm{N}_{2}$",
      "$\\mathrm{H}_{2}$",
      "$\\mathrm{Li}_{2}$"
    ],
    1,
    "NEET 2019 (Odisha) · Molecular Orbital Theory",
    "$\\mathrm{O}_{2}$ (16 electrons): $(\\sigma 1s)^{2}(\\sigma ^{*}1s)^{2}(\\sigma 2s)^{2}(\\sigma ^{*}2s)^{2}(\\sigma 2p_{z})^{2}(\\pi 2p_{x})^{2}(\\pi 2p_{y})^{2}(\\pi ^{*}2p_{x})^{1}(\\pi ^{*}2p_{y})^{1}$\nThe two degenerate $\\pi ^{*}$ orbitals hold one electron each, so $\\mathrm{O}_{2}$ has two unpaired electrons and is paramagnetic.\nIn $\\mathrm{N}_{2}$, $\\mathrm{H}_{2}$ and $\\mathrm{Li}_{2}$ all electrons are paired, so they are diamagnetic."
  ],
  [
    "Which of the following is the correct order of dipole moment?",
    [
      "$\\mathrm{H}_{2}\\mathrm{O}<\\mathrm{NF}_{3}<\\mathrm{NH}_{3}<\\mathrm{BF}_{3}$",
      "$\\mathrm{NH}_{3}<\\mathrm{BF}_{3}<\\mathrm{NF}_{3}<\\mathrm{H}_{2}\\mathrm{O}$",
      "$\\mathrm{BF}_{3}<\\mathrm{NF}_{3}<\\mathrm{NH}_{3}<\\mathrm{H}_{2}\\mathrm{O}$",
      "$\\mathrm{BF}_{3}<\\mathrm{NH}_{3}<\\mathrm{NF}_{3}<\\mathrm{H}_{2}\\mathrm{O}$"
    ],
    3,
    "NEET 2019 (Odisha) · Dipole Moment",
    "$\\mathrm{BF}_{3}$ is trigonal planar: the three equal B–F bond dipoles at 120° cancel, so $\\mu =0$.\nIn $\\mathrm{NF}_{3}$ the N–F bond dipoles point away from N, opposite to the lone-pair moment, so the resultant is small (about 0.24 D).\nIn $\\mathrm{NH}_{3}$ the N–H bond dipoles point towards N, in the same direction as the lone-pair moment, so the resultant is larger (about 1.47 D).\n$\\mathrm{H}_{2}\\mathrm{O}$ is bent with very polar O–H bonds and has the largest moment (about 1.85 D).\nOrder: $\\mathrm{BF}_{3}<\\mathrm{NF}_{3}<\\mathrm{NH}_{3}<\\mathrm{H}_{2}\\mathrm{O}$"
  ],
  [
    "The number of sigma ($\\sigma$) and pi ($\\pi$) bonds in pent-2-en-4-yne is -",
    [
      "11 $\\sigma$ bonds and 2 $\\pi$ bonds",
      "13 $\\sigma$ bonds and no $\\pi$ bonds",
      "10 $\\sigma$ bonds and 3 $\\pi$ bonds",
      "8 $\\sigma$ bonds and 5 $\\pi$ bonds"
    ],
    3,
    "NEET 2019 · Covalent And Co Ordinate Bond",
    "H–C $\\equiv$ C – CH = CH – CH[[SUB:3]]\n\nHere, 10 $\\sigma$ bonds and 3 $\\pi$ bonds are present."
  ],
  [
    "The correct structure of tribromooctaoxide is :",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9efijaz/54088a2f-21ad-4a72-aee3-c66319b5a1b7/6c3bd0b0-864b-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9efijb0-312w.png]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9efjb62/3512c55c-8c13-4a8c-b922-a8e87735e5a2/81c1eaa0-864b-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9efjb63-326w.png]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9efjyac/3cb3366c-2cf7-40c0-b414-abdfd53e93df/939dc140-864b-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9efjyad-316w.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9oihc/8191b1e0-6a1b-4a3c-81a8-e836741ef848/9e487900-d630-11f1-a59d-f97ee908d368/file-6y3zli1mvy9oihd.png]]"
    ],
    4,
    "NEET 2019 · Lewis Theory",
    "Br[[SUB:3]]O[[SUB:8]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkkaak1e2w/325a0166-166b-4c40-ad11-525ad80819b1/31de9080-97f6-11ea-aedc-f1c8d8e0194b/file-1qpqahkkaak1e2x-375w.jpg]]"
  ],
  [
    "Which of the following diatomic molecular species has only $\\pi$ bonds according to Molecular Orbital Theory?",
    [
      "C[[SUB:2]]",
      "Be[[SUB:2]]",
      "O[[SUB:2]]",
      "N[[SUB:2]]"
    ],
    1,
    "NEET 2019 · Molecular Orbital Theory",
    "$C_{2}$ has 12 electrons.\n\nMolecular orbital configuration of $C_{2}$\n\n= $\\sigma _{1s^{2}}\\ \\sigma ^{*}_{1s^{2}}\\ \\sigma _{2s^{2}}\\ \\sigma ^{*}_{2s^{2}}\\ \\pi _{2p_{x}^{2}}\\ =\\ \\pi _{2p_{y}^{2}}$\n\nHere no unpaired electron present, so it is diamagnetic.\n\nHere, Bond order = $\\frac{8-4}{2}$ = 2. So here two bonds are present. For this two bond formation 4 electrons are required which is present in $\\pi _{2p_{x}^{2}}$ and $\\pi _{2p_{y}^{2}}$\n\nSo, in C[[SUB:2]] molecule, only $\\pi$ electron occupied the bonding molecular orbital."
  ],
  [
    "Consider the following species : CN[[SUP:+]]\n, CN[[SUP:–]]\n, NO\nand CN. Which one of these will have the\nhighest bond order?",
    [
      "NO",
      "CN[[SUP:–]]",
      "CN[[SUP:+]]",
      "CN"
    ],
    2,
    "NEET 2018 · Molecular Orbital Theory",
    "Molecular orbital configuration of NO (15 electrons) is\n\n= $\\sigma _{1s^{2}}\\ \\sigma ^{*}_{1s^{2}}\\ \\sigma _{2s^{2}}\\ \\sigma ^{*}_{2s^{2}}\\ \\sigma _{2p_{z}^{2}}\\ \\pi _{2p_{x}^{2}}\\ =\\ \\pi _{2p_{y}^{2}}\\ \\pi ^{*}_{2p_{x}^{1}}\\ =\\ \\pi ^{*}_{2p_{y}^{o}}$\n\n$\\therefore$ N[[SUB:b]] = 10\n\nN[[SUB:a]] = 5\n\n$\\therefore$ BO = $\\frac{1}{2}[10-5]$ = 2.5\n\nMolecular orbital configuration of CN[[SUP:–]] (14 electrons) is\n\n= $\\sigma _{1s^{2}}\\ \\sigma ^{*}_{1s^{2}}\\ \\sigma _{2s^{2}}\\ \\sigma ^{*}_{2s^{2}}\\ \\pi _{2p_{x}^{2}}\\ =\\ \\pi _{2p_{y}^{2}}\\ \\sigma _{2p_{z}^{2}}$\n\n$\\therefore$ N[[SUB:b]] = 10\n\nN[[SUB:a]] = 4\n\n$\\therefore$ BO = $\\frac{1}{2}[10-4]$ = 3\n\nMolecular orbital configuration of CN (13 electrons) is\n\n= $\\sigma _{1s^{2}}\\ \\sigma ^{*}_{1s^{2}}\\ \\sigma _{2s^{2}}\\ \\sigma ^{*}_{2s^{2}}\\ \\pi _{2p_{x}^{2}}\\ =\\ \\pi _{2p_{y}^{2}}\\ \\sigma _{2p_{z}^{1}}$\n\n$\\therefore$ N[[SUB:b]] = 9\n\nN[[SUB:a]] = 4\n\n$\\therefore$ BO = $\\frac{1}{2}[9-4]$ = 2.5\n\nMolecular orbital configuration of CN[[SUP:+]] (12 electrons) is\n\n= $\\sigma _{1s^{2}}\\ \\sigma ^{*}_{1s^{2}}\\ \\sigma _{2s^{2}}\\ \\sigma ^{*}_{2s^{2}}\\ \\pi _{2p_{x}^{2}}\\ =\\ \\pi _{2p_{y}^{2}}$\n\n$\\therefore$ N[[SUB:b]] = 8\n\nN[[SUB:a]] = 4\n\n$\\therefore$ BO = $\\frac{1}{2}[8-4]$ = 2\n\nHence, CN[[SUP:–]]\nhas highest bond order."
  ],
  [
    "In the structure of ClF[[SUB:3]]\n, the number of lone\npairs of electrons on central atom ‘Cl’ is",
    [
      "one",
      "two",
      "four",
      "three"
    ],
    2,
    "NEET 2018 · Hybridization And Vsepr Theory",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9zmie1k/bb864510-ec00-4dec-9837-793593a88a55/3db60180-91f3-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9zmie1l-253w.png]]\n\nHence, Cl has 2 lone pairs of electrons."
  ],
  [
    "The species, having bond angles of 120[[SUP:o]] is",
    [
      "ClF[[SUB:3]]",
      "NCl[[SUB:3]]",
      "BCl[[SUB:3]]",
      "PH[[SUB:3]]"
    ],
    3,
    "NEET 2017 · Hybridization And Vsepr Theory",
    "BCl[[SUB:3]]-Trigonal planar, sp[[SUP:2]]-hybridised, 120[[SUP:o]] angle"
  ],
  [
    "Which one of the following pairs of species have the same bond order ?",
    [
      "O[[SUB:2]], NO[[SUP:+]]",
      "CN[[SUP:$-$]], CO",
      "N[[SUB:2]], O[[SUB:2]][[SUP:$-$]]",
      "CO, NO"
    ],
    2,
    "NEET 2017 · Molecular Orbital Theory",
    "CN[[SUP:-]] and CO have same no. of electrons and have same bond order equal to 3."
  ],
  [
    "Which one of the following compounds shows the presence of intramolecular hydrogen bond?",
    [
      "H[[SUB:2]]O[[SUB:2]]",
      "HCN",
      "Cellulose",
      "Concentrated acetic acid"
    ],
    3,
    "NEET 2016 Phase 2 · Hydrogen Bonding",
    "H[[SUB:2]]O[[SUB:2]], HCN and conc. CH[[SUB:3]]COOH form intermolecular hydrogen bonding while cellulose has intramolecular hydrogen bonding."
  ],
  [
    "The hybridizations of atomic orbitals of nitrogen in NO${}_{2}^{+}$, NO${}_{3}^{-}$  and  NH${}_{4}^{+}$  respectively are",
    [
      "sp, sp[[SUP:3]] and sp[[SUP:2]]",
      "sp[[SUP:2]], sp[[SUP:3]] and sp[[SUP:3]]",
      "sp, sp[[SUP:2]] and sp[[SUP:3]]",
      "sp[[SUP:2]], sp and sp[[SUP:3]]"
    ],
    3,
    "NEET 2016 Phase 2 · Hybridization And Vsepr Theory",
    "X = $\\frac{1}{2}$ (VE + MA - c + a)\n\nFor $NO_{2}^{+}$, X = $\\frac{1}{2}$ (5 + 0 - 1) = 2, so sp hybridisation\n\nFor $NO_{3}^{-}$, X = $\\frac{1}{2}$ (5 + 0 + 1) = 3, so sp[[SUP:2]] hybridisation\n\nFor $NH^{+}_{4}$, X = $\\frac{1}{2}$ (5 + 4 - 1) = 4, so sp[[SUP:3]] hybridisation"
  ],
  [
    "The correct geometry and hybridization for XeF[[SUB:4]] are",
    [
      "octahedral, sp[[SUP:3]]d[[SUP:2]]",
      "trigonal bipyramidal, sp[[SUP:3]]d",
      "planar triangle, sp[[SUP:3]]d[[SUP:3]]",
      "square planar, sp[[SUP:3]]d[[SUP:2]]"
    ],
    4,
    "NEET 2016 Phase 2 · Hybridization And Vsepr Theory",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka6r6ykb/dd04e548-c7e6-4149-8098-161045637362/0a0b74b0-95df-11ea-aedc-f1c8d8e0194b/file-1qpqahkka6r6ykc-222w.png]]\n\nXe has 4 bond pairs and 2 lone pairs, so it is sp[[SUP:3]]d[[SUP:2]] hybridised. The six electron pairs point to the corners of an octahedron, but the two lone pairs sit opposite each other, so the atoms form a square planar molecule. Hence XeF[[SUB:4]] is square planar, sp[[SUP:3]]d[[SUP:2]]."
  ],
  [
    "Among the following, which one is a wrong statement ?",
    [
      "PH[[SUB:5]] and BiCl[[SUB:5]] do not exist.",
      "p$\\pi$-d$\\pi$ bonds are present in SO[[SUB:2]].",
      "SeF[[SUB:4]] and CH[[SUB:4]] have same shape.",
      "I[[SUB:3]][[SUP:+]] has bent geometry."
    ],
    3,
    "NEET 2016 Phase 2 · Hybridization And Vsepr Theory",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka6r976p/31b1aa52-cbee-4608-a55b-19f5ca5ba8c7/4852c110-95df-11ea-aedc-f1c8d8e0194b/file-1qpqahkka6r976q-320w.png]]"
  ],
  [
    "Consider the molecules CH[[SUB:4]], NH[[SUB:3]] and H[[SUB:2]]O.\n\nWhich of the given statements is false?",
    [
      "The H $-$ O $-$ H bond angle in H[[SUB:2]]O is smaller than the H $-$ N $-$ H bond angle in NH[[SUB:3]].",
      "The H $-$ C $-$ H bond angle in CH[[SUB:4]] is larger than the H $-$ N $-$ H bond angle in NH[[SUB:3]].",
      "The H $-$ C $-$ H bond angle in CH[[SUB:4]], the H $-$ N $-$ H bond angle in NH[[SUB:3]], and the H $-$ O $-$ H bond angle in H[[SUB:2]]O are all greater than 90[[SUP:o]].",
      "The H $-$ O $-$ H bond angle in H[[SUB:2]]O is larger than the H $-$ C $-$ H bond angle in CH[[SUB:4]]."
    ],
    4,
    "NEET 2016 Phase 1 · Hybridization And Vsepr Theory",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka6ra5p1/952eb9ec-6d02-4e7c-a618-e6c277032870/62fb1850-95df-11ea-aedc-f1c8d8e0194b/file-1qpqahkka6ra5p2-320w.png]]\n\nIn CH[[SUB:4]], there is no lone pair of electrons so it is\nperfectly tetrahedral in shape and has H-C-H bond\nangle of 109°28′ but in NH[[SUB:3]] there is one lone pair\nwhich due to more repulsion with bond pairs of\nelectrons pushes them more closer thus bond angle\ndecreases to 107°. In H[[SUB:2]]O, there are two lone pair\nof electrons which suppress the bond angle more\nto 104.5°."
  ],
  [
    "Predict the correct order among the following :",
    [
      "bond pair - bond pair > lone pair - bond pair > lone pair - lone pair",
      "lone pair - bond pair > bond pair - bond pair > lone pair - lone pair",
      "lone pair - lone pair > lone pair - bond pair > bond pair - bond pair",
      "lone pair - lone pair > bond pair - bond pair > lone pair - bond pair"
    ],
    3,
    "NEET 2016 Phase 1 · Hybridization And Vsepr Theory",
    "According to VSEPR theory, the repulsive forces between lone pair and lone pair are greater than between lone pair and bond pair which are further greater than bond pair and bond pair."
  ],
  [
    "In which of the following pairs, both the species are not isostructural ?",
    [
      "Diamond, Silicon carbide",
      "NH[[SUB:3]], PH[[SUB:3]]",
      "XeF[[SUB:4]], XeO[[SUB:4]]",
      "SiCl[[SUB:4]], PCl[[SUB:4]][[SUP:+]]"
    ],
    3,
    "AIPMT 2015 · Hybridization And Vsepr Theory",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka6rb879/735f1982-7676-43a6-acf9-e443f1f9bca6/80b9d750-95df-11ea-aedc-f1c8d8e0194b/file-1qpqahkka6rb87a-320w.png]]"
  ],
  [
    "Decreasing order of stability of O[[SUB:2]], O[[SUB:2]][[SUP:$-$]], O[[SUB:2]][[SUP:+]] and O[[SUB:2]][[SUP:2$-$]] is",
    [
      "O[[SUB:2]][[SUP:2$-$]]  >  O[[SUB:2]][[SUP:$-$]]  >  O[[SUB:2]]  >  O[[SUB:2]][[SUP:+]]",
      "O[[SUB:2]]  >  O[[SUB:2]][[SUP:+]]  >  O[[SUB:2]][[SUP:2$-$]]  >  O[[SUB:2]][[SUP:$-$]]",
      "O[[SUB:2]][[SUP:$-$]]  >  O[[SUB:2]][[SUP:2$-$]]  >  O[[SUB:2]][[SUP:+]]  >  O[[SUB:2]]",
      "O[[SUB:2]][[SUP:+]]  >  O[[SUB:2]]  >  O[[SUB:2]][[SUP:$-$]]  >  O[[SUB:2]][[SUP:2$-$]]"
    ],
    4,
    "AIPMT 2015 · Molecular Orbital Theory",
    "According to molecular orbital theory as bond order decreases stability of the molecule decreases.\n\nBond order = $\\frac{1}{2}$(N[[SUB:b]] - N[[SUB:a]])\n\nBond order of $O_{2}^{+}$ = $\\frac{1}{2}$(10 - 5) = 2.5\n\nBond order of $O_{2}$ = $\\frac{1}{2}$(10 - 6) = 2\n\nBond order of $O_{2}^{-}$ = $\\frac{1}{2}$(10 - 7) = 1.5\n\nBond order of $O_{2}^{2-}$ = $\\frac{1}{2}$(10 - 8) = 1.0\n\nHence the correct order is $O_{2}^{+}$ > $O_{2}$ > $O_{2}^{-}$ > $O_{2}^{2-}$"
  ],
  [
    "Which of the following pairs of ions are isoelectronic and isostructural ?",
    [
      "SO[[SUB:3]][[SUP:2$-$]],  NO[[SUB:3]][[SUP:$-$]]",
      "ClO[[SUB:3]][[SUP:$-$]],  SO[[SUB:3]][[SUP:2$-$]]",
      "CO[[SUB:3]][[SUP:2$-$]], SO[[SUB:3]][[SUP:2$-$]]",
      "ClO[[SUB:3]][[SUP:$-$]], CO[[SUB:3]][[SUP:2$-$]],"
    ],
    2,
    "AIPMT 2015 Cancelled Paper · Hybridization And Vsepr Theory",
    "[[TABLE]]\n[[TH]]Species || Hybridisation || Shape || No. of e[[SUP:-]]\n$SO_{3}^{2-}$ || sp[[SUP:3]] || Pyramidal || 42\n$ClO_{3}^{-}$ || sp[[SUP:3]] || Pyramidal || 42\n$CO_{3}^{2-}$ || sp[[SUP:2]] || Triangular planar || 32\n$NO_{3}^{-}$ || sp[[SUP:2]] || Triangular planar || 32\n[[/TABLE]]"
  ],
  [
    "The correct bond order in the following species is",
    [
      "O[[SUB:2]][[SUP:+]] < O[[SUB:2]][[SUP:$-$]] < O[[SUB:2]][[SUP:2+]]",
      "O[[SUB:2]][[SUP:$-$]] < O[[SUB:2]][[SUP:+]] < O[[SUB:2]][[SUP:2+]]",
      "O[[SUB:2]][[SUP:2+]] < O[[SUB:2]][[SUP:+]] < O[[SUB:2]][[SUP:$-$]]",
      "O[[SUB:2]][[SUP:2+]] < O[[SUB:2]][[SUP:$-$]] < O[[SUB:2]][[SUP:+]]"
    ],
    2,
    "AIPMT 2015 Cancelled Paper · Molecular Orbital Theory",
    "Bond order $=\\frac{1}{2}$ [N[[SUB:b]] $-$ N[[SUB:a]]]\n\nN[[SUB:b]] = No of electrons in bonding molecular orbital\n\nN[[SUB:a]] $=$ No of electrons in anti bonding molecular orbital\n\nIn O atom 8 electrons present, so in O[[SUB:2]], 8 $\\times$ 2 = 16 electrons present.\n\nThen in $O_{2}^{+}$ no of electrons = 15\n\nin $O_{2}^{-}$ no of electrons = 17\n\nin $O_{2}^{2+}$ no of electrons = 14\n\n$\\therefore$ Molecular orbital configuration of O[[SUB:2]] (16 electrons) is\n\n$\\sigma _{1s^{2}}\\ \\ \\sigma ^{*}_{1s^{2}}$ $\\sigma _{2s^{2}}\\ \\ \\sigma ^{*}_{2s^{2}}$ $\\sigma _{2p_{z}^{2}}\\ \\ \\pi _{2p_{x}^{2}}=\\pi _{2p_{y}^{2}}\\ \\ \\pi ^{*}_{2p_{x}^{1}}\\ \\ =\\pi ^{*}_{2p_{y}^{1}}$\n\n$\\therefore$N[[SUB:a]] = 6\n\nN[[SUB:b]] = 10\n\n$\\therefore$ BO = $\\frac{1}{2}[10-6]=2$\n\nMolecular orbital configuration of O${}_{2}^{+}$ (15 electrons) is\n\n$\\sigma _{1s^{2}}\\ \\sigma ^{*}_{1s^{2}}\\ \\sigma _{2s^{2}}\\ \\sigma ^{*}_{2s^{2}}\\ \\sigma _{2p_{z}^{2}}\\ \\pi _{2p_{x}^{2}}\\ =\\ \\pi _{2p_{y}^{2}}\\ \\pi ^{*}_{2p_{x}^{1}}\\ =\\ \\pi ^{*}_{2p_{y}^{o}}$\n\n$\\therefore$ N[[SUB:b]] = 10\n\nN[[SUB:a]] = 5\n\n$\\therefore$ BO = $\\frac{1}{2}[10-5]$ = 2.5\n\nMolecular orbital configuration of $O_{2}^{-}$ (17 electrons) is\n\n$\\sigma _{1s^{2}}\\ \\sigma ^{*}_{1s^{2}}\\ \\sigma _{2s^{2}}\\ \\sigma ^{*}_{2s^{2}}\\ \\sigma _{2p_{z}^{2}}\\ \\pi _{2p_{x}^{2}}\\ =\\ \\pi _{2p_{y}^{2}}\\ \\pi ^{*}_{2p_{x}^{2}}\\ =\\ \\pi ^{*}_{2p_{y}^{1}}$\n\n$\\therefore$ N[[SUB:b]] = 10\n\nN[[SUB:a]] = 7\n\n$\\therefore$ BO = $\\frac{1}{2}[10-7]$ = 1.5\n\nMolecular orbital configuration of O ${}_{2}^{2+}$ (14 electrons) is\n\n$\\sigma _{1s^{2}}\\ \\sigma ^{*}_{1s^{2}}\\ \\sigma _{2s^{2}}\\ \\sigma ^{*}_{2s^{2}}\\ \\sigma _{2p_{z}^{2}}\\ \\pi _{2p_{x}^{2}}\\ =\\ \\pi _{2p_{y}^{2}}\\ \\pi ^{*}_{2p_{x}^{0}}\\ =\\ \\pi ^{*}_{2p_{y}^{0}}$\n\n$\\therefore$ N[[SUB:b]] = 10\n\nN[[SUB:a]] = 4\n\n$\\therefore$ BO = $\\frac{1}{2}$ [ 10 $-$ 4] = 3\n\n[[TABLE]]\n[[TH]] || $O_{2}^{-}$ || $O_{2}$ || $O_{2}^{+}$ || $O_{2}^{2+}$\nB.O. : || 1.5 || 2.0 || 2.5 || 3.0\n[[/TABLE]]"
  ],
  [
    "Which of the following options represents the correct bond order ?",
    [
      "O[[SUB:2]][[SUP:$-$]]  > O[[SUB:2]] < O[[SUB:2]][[SUP:+]]",
      "O[[SUB:2]][[SUP:$-$]]  <  O[[SUB:2]]  >  O[[SUB:2]][[SUP:+]]",
      "O[[SUB:2]][[SUP:$-$]]  >  O[[SUB:2]]  >  O[[SUB:2]][[SUP:+]]",
      "O[[SUB:2]][[SUP:$-$]]  <  O[[SUB:2]]  <  O[[SUB:2]][[SUP:+]]"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Molecular Orbital Theory",
    "Bond order $=\\frac{1}{2}$ [N[[SUB:b]] $-$ N[[SUB:a]]]\n\nN[[SUB:b]] = No of electrons in bonding molecular orbital\n\nN[[SUB:a]] $=$ No of electrons in anti bonding molecular orbital\n\nIn O atom 8 electrons present, so in O[[SUB:2]], 8 $\\times$ 2 = 16 electrons present.\n\nThen in $O_{2}^{+}$ no of electrons = 15\n\nin $O_{2}^{-}$ no of electrons = 17\n\n$\\therefore$ Molecular orbital configuration of O[[SUB:2]] (16 electrons) is\n\n$\\sigma _{1s^{2}}\\ \\ \\sigma ^{*}_{1s^{2}}$ $\\sigma _{2s^{2}}\\ \\ \\sigma ^{*}_{2s^{2}}$ $\\sigma _{2p_{z}^{2}}\\ \\ \\pi _{2p_{x}^{2}}=\\pi _{2p_{y}^{2}}\\ \\ \\pi ^{*}_{2p_{x}^{1}}\\ \\ =\\pi ^{*}_{2p_{y}^{1}}$\n\n$\\therefore$N[[SUB:a]] = 6\n\nN[[SUB:b]] = 10\n\n$\\therefore$ BO = $\\frac{1}{2}[10-6]=2$\n\nMolecular orbital configuration of O${}_{2}^{+}$ (15 electrons) is\n\n$\\sigma _{1s^{2}}\\ \\sigma ^{*}_{1s^{2}}\\ \\sigma _{2s^{2}}\\ \\sigma ^{*}_{2s^{2}}\\ \\sigma _{2p_{z}^{2}}\\ \\pi _{2p_{x}^{2}}\\ =\\ \\pi _{2p_{y}^{2}}\\ \\pi ^{*}_{2p_{x}^{1}}\\ =\\ \\pi ^{*}_{2p_{y}^{o}}$\n\n$\\therefore$ N[[SUB:b]] = 10\n\nN[[SUB:a]] = 5\n\n$\\therefore$ BO = $\\frac{1}{2}[10-5]$ = 2.5\n\nMolecular orbital configuration of $O_{2}^{-}$ (17 electrons) is\n\n$\\sigma _{1s^{2}}\\ \\sigma ^{*}_{1s^{2}}\\ \\sigma _{2s^{2}}\\ \\sigma ^{*}_{2s^{2}}\\ \\sigma _{2p_{z}^{2}}\\ \\pi _{2p_{x}^{2}}\\ =\\ \\pi _{2p_{y}^{2}}\\ \\pi ^{*}_{2p_{x}^{2}}\\ =\\ \\pi ^{*}_{2p_{y}^{1}}$\n\n$\\therefore$ N[[SUB:b]] = 10\n\nN[[SUB:a]] = 7\n\n$\\therefore$ BO = $\\frac{1}{2}[10-7]$ = 1.5\n\n[[TABLE]]\n[[TH]] || $O_{2}^{-}$ || $O_{2}$ || $O_{2}^{+}$\nB.O. : || 1.5 || 2.0 || 2.5\n[[/TABLE]]"
  ],
  [
    "Maximum bond angle at nitrogen is present in which of the following ?",
    [
      "NO[[SUB:2]][[SUP:+]]",
      "NO[[SUB:3]][[SUP:$-$]]",
      "NO[[SUB:2]]",
      "NO[[SUB:2]][[SUP:$-$]]"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Hybridization And Vsepr Theory",
    "[[TABLE]]\n[[TH]]Species || $NO_{3}^{-}$ || $NO_{2}$ || $NO_{2}^{-}$ || $NO_{2}^{+}$\nHybridisation || sp[[SUP:2]] || sp[[SUP:2]] || sp[[SUP:2]] || sp(linear)\nBond Angle || 120[[SUP:o]] || 134[[SUP:o]] || 115[[SUP:o]] || 180[[SUP:o]]\n[[/TABLE]]"
  ],
  [
    "Which of the following species contains equal number of $\\sigma$- and $\\pi$-bonds ?",
    [
      "(CN)[[SUB:2]]",
      "CH[[SUB:2]](CN)[[SUB:2]]",
      "HCO[[SUB:3]][[SUP:$-$]]",
      "XeO[[SUB:4]]"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Back Bonding",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3etwj2f/494aceea-37b7-45ae-ab83-fac1ef48d9b5/64e9a970-0fba-11ea-a7bc-b7b08ce8d541/file-7kejek3etwj2g-245w.jpg]]\n\nNumber of $\\sigma$ bonds = 4\n\nNumber of $\\pi$ bonds = 4"
  ],
  [
    "Which of the following molecules has the maximum dipole moment ?",
    [
      "CO[[SUB:2]]",
      "CH[[SUB:4]]",
      "NH[[SUB:3]]",
      "NF[[SUB:3]]"
    ],
    3,
    "AIPMT 2014 · Dipole Moment",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka6rcprw/3afd1321-b237-45f9-8e71-9694152e1943/aa1c2bc0-95df-11ea-aedc-f1c8d8e0194b/file-1qpqahkka6rcprx-320w.png]]\n\nEven though for CO[[SUB:2]] and CH[[SUB:4]] the C - O and\nC - H bonds are polar but due to their symmetrical\nstructure they have zero dipole moment.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka6rdx65/8375842c-726a-4245-b990-413d62ae396b/cba1ddd0-95df-11ea-aedc-f1c8d8e0194b/file-1qpqahkka6rdx66-320w.png]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka6rfblw/7c5d8723-ec20-4432-a3be-d961a1b02e1c/f2981440-95df-11ea-aedc-f1c8d8e0194b/file-1qpqahkka6rfblx-320w.png]]\n\nIn NH[[SUB:3]], H is less electronegative than N and hence the dipole moment of each N-H bond\nis towards N which is in the similar direction of lone pair but for NF[[SUB:3]]\nthe dipole moment of N-F bond is in opposite\ndirection of lone pair which reduce the value of\nnet dipole moment."
  ],
  [
    "Which one of the following species has plane triangular shape ?",
    [
      "N[[SUB:3]][[SUP:$-$]]",
      "NO[[SUB:3]][[SUP:$-$]]",
      "NO[[SUB:2]][[SUP:$-$]]",
      "CO[[SUB:2]]"
    ],
    2,
    "AIPMT 2014 · Hybridization And Vsepr Theory",
    "Hybridisation of N[[SUB:3]][[SUP:–]] is sp, so it is linear in\nshape.\n\nHybridisation of NO[[SUB:3]][[SUP:–]]\nis sp[[SUP:2]],\nso it is plane\ntriangular in shape.\n\nHybridisation of NO[[SUB:2]][[SUP:–]]\nis sp[[SUP:2]], so it is bent (V-shaped) in shape.\n\nHybridisation of CO[[SUB:2]] is sp, so it is linear in shape."
  ],
  [
    "The pair of species that has the same bond order in the following is",
    [
      "CO, NO[[SUP:+]]",
      "NO[[SUP:$-$]], CN[[SUP:$-$]]",
      "O[[SUB:2]], N[[SUB:2]]",
      "O[[SUB:2]], B[[SUB:2]]"
    ],
    1,
    "NEET 2013 (Karnataka) · Molecular Orbital Theory",
    "CO = 6 + 8 = 14 electrons\n\nNO[[SUP:+]] = 7 + 8 - 1 = 14 electrons\n\nBoth have electronic configuration:\n\n$\\sigma 1s^{2}$ $\\sigma ^{*}1s^{2}$ $\\sigma 2s^{2}$ $\\sigma ^{*}2s^{2}$ $\\sigma 2p_{z}^{2}$ $\\pi 2p_{x}^{2}$ $\\pi 2p_{y}^{2}$\n\nBond order = $\\frac{10-4}{2}$ = 3"
  ],
  [
    "The outer orbitals of C in ethene molecule can be considered to be hybridized to give three equivalent sp[[SUP:2]] orbitals. The total number of sigma $(\\sigma )$ and pi $(\\pi )$ bonds in ethene molecule is",
    [
      "3 sigma $(\\sigma )$ and 2 pi $(\\pi )$ bonds",
      "4 sigma $(\\sigma )$ and 1 pi $(\\pi )$ bonds",
      "5 sigma $(\\sigma )$ and 1 pi $(\\pi )$ bonds",
      "1 sigma $(\\sigma )$ and 2 pi $(\\pi )$ bonds"
    ],
    3,
    "NEET 2013 (Karnataka) · Hybridization And Vsepr Theory",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8lvd5mw/9a783341-ea1f-474c-b3ae-113603f8ed26/addcc480-7696-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8lvd5mx-301w.png]]"
  ],
  [
    "In which of the following pair both the species have sp[[SUP:3]] hybridization ?",
    [
      "SiF[[SUB:4]], BeH[[SUB:2]]",
      "NF[[SUB:3]], H[[SUB:2]]O",
      "NF[[SUB:3]], BF[[SUB:3]]",
      "H[[SUB:2]]S, BF[[SUB:3]]"
    ],
    2,
    "NEET 2013 (Karnataka) · Hybridization And Vsepr Theory",
    "NF[[SUB:3]] and H[[SUB:2]]O are sp[[SUP:3]]-hybridisation"
  ],
  [
    "In which of the following ionization processes the bond energy increases and the magnetic behaviour changes from paramagnetic to diamagnetic.",
    [
      "O[[SUB:2]] $\\rightarrow$ O[[SUB:2]][[SUP:+]]",
      "C[[SUB:2]] $\\rightarrow$ C[[SUB:2]][[SUP:+]]",
      "NO $\\rightarrow$ NO[[SUP:+]]",
      "N[[SUB:2]] $\\rightarrow$ N[[SUB:2]][[SUP:+]]"
    ],
    3,
    "NEET 2013 (Karnataka) · Molecular Orbital Theory",
    "Molecular orbital configuration of\n\nO[[SUB:2]][[SUP:+]] $\\Rightarrow$ $\\sigma 1s^{2}\\sigma ^{*}1s^{2}\\sigma 2s^{2}\\sigma ^{*}2s^{2}\\sigma 2p_{z}^{2}\\pi 2p_{y}^{2}\\pi ^{*}2p_{x}^{1}\\pi ^{*}2p_{y}^{1}$ $\\Rightarrow$ Paramagnetic\n\nBond order = $\\frac{10-5}{2}=2.5$\n\nC[[SUB:2]] $\\Rightarrow$ $\\sigma 1s^{2}\\sigma ^{*}1s^{2}\\sigma 2s^{2}\\sigma ^{*}2s^{2}\\sigma 2p_{z}^{2}\\pi 2p_{y}^{2}$ $\\Rightarrow$ Diamagnetic\n\nBond order = $\\frac{8-4}{2}=2$\n\nC[[SUB:2]][[SUP:+]] $\\Rightarrow$ $\\sigma 1s^{2}\\sigma ^{*}1s^{2}\\sigma 2s^{2}\\sigma ^{*}2s^{2}\\sigma 2p_{z}^{2}\\pi 2p_{y}^{1}$ $\\Rightarrow$ Paramagnetic\n\nBond order = $\\frac{7-4}{2}=1.5$\n\nNO $\\Rightarrow$ $\\sigma 1s^{2}\\sigma ^{*}1s^{2}\\sigma 2s^{2}\\sigma ^{*}2s^{2}\\sigma 2p_{z}^{2}\\pi 2p_{y}^{2}\\pi ^{*}2p_{x}^{1}$ $\\Rightarrow$ Paramagnetic\n\nBond order = $\\frac{10-5}{2}=2.5$\n\nNO[[SUP:+]] $\\Rightarrow$ $\\sigma 1s^{2}\\sigma ^{*}1s^{2}\\sigma 2s^{2}\\sigma ^{*}2s^{2}\\sigma 2p_{z}^{2}\\pi 2p_{x}^{2}\\pi 2p_{y}^{2}$ $\\Rightarrow$ Diamagnetic\n\nBond order = $\\frac{10-4}{2}=3$\n\nN[[SUB:2]] $\\Rightarrow$ $\\sigma 1s^{2}\\sigma ^{*}1s^{2}\\sigma 2s^{2}\\sigma ^{*}2s^{2}\\pi 2p_{x}^{2}\\pi 2p_{y}^{2}\\sigma 2p_{z}^{2}$ $\\Rightarrow$ Paramagnetic\n\nBond order = $\\frac{10-4}{2}=3$\n\nN[[SUB:2]][[SUP:+]] $\\Rightarrow$ $\\sigma 1s^{2}\\sigma ^{*}1s^{2}\\sigma 2s^{2}\\sigma ^{*}2s^{2}\\pi 2p_{x}^{2}\\pi 2p_{y}^{2}\\sigma 2p_{z}^{1}$ $\\Rightarrow$ Paramagnetic\n\nBond order = $\\frac{9-4}{2}=2.5$"
  ],
  [
    "Which of the following is electron-deficient ?",
    [
      "(BH[[SUB:3]])[[SUB:2]]",
      "PH[[SUB:3]]",
      "(CH[[SUB:3]])[[SUB:2]]",
      "(SiH[[SUB:3]])[[SUB:2]]"
    ],
    1,
    "NEET 2013 · Molecular Orbital Theory",
    "Boron hydrides are electron deficient compound because\nboron atom has three half-filled orbitals in excited\nstate."
  ],
  [
    "XeF[[SUB:2]] is isostructural with",
    [
      "SbCl[[SUB:3]]",
      "BaCl[[SUB:2]]",
      "TeF[[SUB:2]]",
      "ICl[[SUB:2]][[SUP:$-$]]"
    ],
    4,
    "NEET 2013 · Hybridization And Vsepr Theory",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek2ogr2do/4207281a-7381-47df-b86d-9e5d9b959f4a/9569a0c0-013a-11ea-a7bc-b7b08ce8d541/file-7kejek2ogr2dp-500w.jpg]]"
  ],
  [
    "Which of the following is a polar molecule?",
    [
      "SiF[[SUB:4]]",
      "XeF[[SUB:4]]",
      "BF[[SUB:3]]",
      "SF[[SUB:4]]"
    ],
    4,
    "NEET 2013 · Dipole Moment",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek2po4wd1/d88031cb-fa7b-42ac-bdd3-4d234bb564d0/3ea54050-01e4-11ea-a7bc-b7b08ce8d541/file-7kejek2po4wd2-860w.jpg]]\n\nThe given molecules SiF[[SUB:4]], XeF[[SUB:4]], and BF[[SUB:3]] are symmetric molecules that is why due to cancellation of bond dipoles they are non-polar even though they contain polar\nbonds.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9wi4q/70e6a9c1-79e4-4393-85c9-8082cdb79f83/7c7c52a0-d631-11f1-ac00-bf8977ce7098/file-6y3zli1mvy9wi4r.png]]\n\nBut in SF[[SUB:4]] there are four S—F bonds and one lone\npair due to which its structure is unsymmetrical.\nHence, it is a polar molecule."
  ],
  [
    "Which of the following is paramagnetic?",
    [
      "CN[[SUP:$-$]]",
      "NO[[SUP:+]]",
      "CO",
      "O[[SUB:2]][[SUP:$-$]]"
    ],
    4,
    "NEET 2013 · Molecular Orbital Theory",
    "$O_{2}^{-}$ superoxide has one unpaired electron."
  ],
  [
    "Dipole-induced dipole interactions are present in which of the following pairs",
    [
      "HCl and He atoms",
      "SiF[[SUB:4]] and He atoms",
      "H[[SUB:2]]O and alcohol",
      "Cl[[SUB:2]] and CCl[[SUB:4]]"
    ],
    1,
    "NEET 2013 · Van Der Walls Forces",
    "HCl is polar ($\\mu$ $\\neq$ 0) and He is non-polar ($\\mu$ = 0) gives dipole-induced dipole interaction."
  ],
  [
    "Identify the correct order of solubility in aqueous medium.",
    [
      "Na[[SUB:2]]S > CuS > ZnS",
      "Na[[SUB:2]]S > ZnS > CuS",
      "CuS > ZnS > Na[[SUB:2]]S",
      "ZnS > Na[[SUB:2]]S > CuS"
    ],
    2,
    "NEET 2013 · Ionic Bond",
    "Water is a polar compound so the salt which\nis more polar or having more ionic character will\nbe more soluble in it. According to Fajan's rule,\nionic character of compound increases with\nincrease in the size of cation. Now, among the given\ncompounds, the size of cations are in the order as\nfollows :\n\nNa[[SUP:+]] > Zn[[SUP:2+]] > Cu[[SUP:2+]]\n\nThus, the order of ionic character and the solubility\norder in aqueous medium is as follows :\n\nNa[[SUB:2]]S > ZnS > CuS"
  ],
  [
    "During change of O[[SUB:2]] to O${}_{2}^{-}$ ion, the electron adds on which one of the following orbitals ?",
    [
      "$\\pi ^{*}$ orbital",
      "$\\pi$ orbital",
      "$\\sigma ^{*}$ orbital",
      "$\\sigma$ orbital"
    ],
    1,
    "AIPMT 2012 Mains · Molecular Orbital Theory",
    "Electronic configuration of O[[SUB:2]]\n\n$\\sigma 1s^{2}\\sigma ^{*}1s^{2}\\sigma 2s^{2}\\sigma ^{*}2s^{2}\\sigma 2p_{z}^{2}\\pi 2p_{y}^{2}\\pi ^{*}2p_{x}^{1}\\pi ^{*}2p_{y}^{1}$\n\nThus the incoming electron will enter in $\\pi ^{*}2p_{x}$ to form $O_{2}^{-}$"
  ],
  [
    "Four diatomic species are listed below. Identify the correct order in which the bond order is increasing in them",
    [
      "$NO<O_{2}^{-}<C_{2}^{2-}<He_{2}^{+}$",
      "$O_{2}^{-}<NO<C_{2}^{2-}<He_{2}^{+}$",
      "$C_{2}^{2-}<He_{2}^{+}<O_{2}^{-}<NO$",
      "$He_{2}^{+}<O_{2}^{-}<NO<C_{2}^{2-}$"
    ],
    4,
    "AIPMT 2012 Mains · Molecular Orbital Theory",
    "[[TABLE]]\n[[TH]]Diatomic species || Bond order\nNO || 2.5\n$O_{2}^{-}$ || 1.5\n$C^{2-}_{2}$ || 3.0\n$He_{2}^{+}$ || 0.5\n[[/TABLE]]\n\nThe increasing order: $He_{2}^{+}<O_{2}^{-}<NO<C_{2}^{2-}$"
  ],
  [
    "Which one of the following pairs is isostructural (i.e., having the same shape and hybridization) ?",
    [
      "[BCl[[SUB:3]] and BrCl[[SUB:3]]]",
      "[NH[[SUB:3]] and NO${}_{3}^{-}$]",
      "[NF[[SUB:3]] and BF[[SUB:3]]]",
      "[BF${}_{4}^{-}$ and NH${}_{4}^{+}$]"
    ],
    4,
    "AIPMT 2012 Prelims · Hybridization And Vsepr Theory",
    "BCl[[SUB:3]] $\\Rightarrow$ sp[[SUP:2]], trigonal planar\n\nBrCl[[SUB:3]] $\\Rightarrow$ sp[[SUP:3]]d, T-shaped\n\nNH[[SUB:3]] $\\Rightarrow$ sp[[SUP:3]], pyramidal\n\nNO[[SUB:3]][[SUP:-]] $\\Rightarrow$ sp[[SUP:2]], trigonal planar\n\nNF[[SUB:3]] $\\Rightarrow$ sp[[SUP:3]], pyramidal\n\nBF[[SUB:3]] $\\Rightarrow$ sp[[SUP:2]], trigonal planar\n\nBF[[SUB:4]][[SUP:-]] $\\Rightarrow$ sp[[SUP:3]], tetrahedral\n\nNH[[SUB:4]][[SUP:+]] $\\Rightarrow$ sp[[SUP:3]], tetrahedral"
  ],
  [
    "Bond order of 1.5 is shown by",
    [
      "O[[SUB:2]][[SUP:+]]",
      "O[[SUB:2]][[SUP:$-$]]",
      "O[[SUB:2]]2[[SUP:$-$]]",
      "O[[SUB:2]]"
    ],
    2,
    "AIPMT 2012 Prelims · Molecular Orbital Theory",
    "Configuration of O[[SUB:2]]\n\n$\\sigma 1s^{2}\\sigma ^{*}1s^{2}\\sigma 2s^{2}\\sigma ^{*}2s^{2}\\sigma 2p_{z}^{2}\\pi 2p_{y}^{2}\\pi ^{*}2p_{x}^{1}\\pi ^{*}2p_{y}^{1}$\n\nBond order = $\\frac{No.ofe^{-}inbondingM.O-No.ofe^{-}inantibondingM.O}{2}$\n\nBond order of O[[SUB:2]][[SUP:+]] = $\\frac{10-5}{2}$ = 2.5\n\nBond order of O[[SUB:2]][[SUP:-]] = $\\frac{10-7}{2}$ = 1.5\n\nBond order of O[[SUB:2]][[SUP:2-]] = $\\frac{10-8}{2}$ = 1\n\nBond order of O[[SUB:2]] = $\\frac{10-6}{2}$ = 2"
  ],
  [
    "Which of the following species contains three bond pairs and one lone pair arround the central atom ?",
    [
      "H[[SUB:2]]O",
      "BF[[SUB:3]]",
      "NH[[SUB:2]][[SUP:$-$]]",
      "PCl[[SUB:3]]"
    ],
    4,
    "AIPMT 2012 Prelims · Hybridization And Vsepr Theory",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8lvsbrg/dba9a96b-7a3c-435b-820b-718e2352361c/53bb6cc0-7698-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8lvsbrh-320w.png]]"
  ],
  [
    "The pair of species with the same bond order is",
    [
      "O${}_{2}^{2-}$, B[[SUB:2]]",
      "O${}_{2}^{+}$, NO[[SUP:+]]",
      "NO, CO",
      "N[[SUB:2]], O[[SUB:2]]"
    ],
    1,
    "AIPMT 2012 Prelims · Molecular Orbital Theory",
    "O[[SUB:2]][[SUP:2-]] $\\rightarrow$ 1\n\nB[[SUB:2]] $\\rightarrow$ 1\n\nO[[SUB:2]][[SUP:+]] $\\rightarrow$ 2.5\n\nNO[[SUP:+]] $\\rightarrow$ 3\n\nNO $\\rightarrow$ 2.5\n\nCO $\\rightarrow$ 3\n\nN[[SUB:2]] $\\rightarrow$ 3\n\nO[[SUB:2]] $\\rightarrow$ 2"
  ],
  [
    "Which of the following structures is the most preferred and hence of lowest energy for SO[[SUB:3]]?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka6rjoce/f90a2104-d4f4-427e-bdf6-39e2c243ea4c/6bab41e0-95e0-11ea-aedc-f1c8d8e0194b/file-1qpqahkka6rjocf-310w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka6rr5x9/724929b0-6e07-4f79-a84d-32ace66500f2/3be9cde0-95e1-11ea-aedc-f1c8d8e0194b/file-1qpqahkka6rr5xa-321w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka6rwejh/f8687622-a330-4378-b3ce-766e5ed51de4/cd9d74d0-95e1-11ea-aedc-f1c8d8e0194b/file-1qpqahkka6rweji-321w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka6ry2ty/836ca1b9-ad50-41b6-87bc-561574f58958/fc303760-95e1-11ea-aedc-f1c8d8e0194b/file-1qpqahkka6ry2tz-321w.jpg]]"
    ],
    4,
    "AIPMT 2011 Mains · Hybridization And Vsepr Theory",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka6s1jzj/38e0e5ef-d981-44c5-93f5-9a97cfe2d6e9/5cde1ff0-95e2-11ea-aedc-f1c8d8e0194b/file-1qpqahkka6s1jzk-172w.png]]\n\nhas maximum number of covalent bonds."
  ],
  [
    "The pairs of species of oxygen and their\nmagnetic behaviours are noted below. Which of\nthe following presents the correct description?",
    [
      "$O_{2}^{-},O_{2}^{2-}$ - Both diamagnetic",
      "$O_{2}^{+},O_{2}$ - Both paramagnetic",
      "O, $O_{2}^{2-}$ - Both paramagnetic",
      "$O^{+},O_{2}^{2-}$ - Both paramagnetic"
    ],
    2,
    "AIPMT 2011 Mains · Molecular Orbital Theory",
    "O[[SUB:2]][[SUP:+]] = KKσ2s[[SUP:2]] σ*2s[[SUP:2]] σ2p[[SUB:z]][[SUP:2]] (π2p[[SUB:x]][[SUP:2]]\n= π2p[[SUB:y]][[SUP:2]]) (π*2p[[SUB:x]][[SUP:1]])\n\nO[[SUB:2]] = KKσ2s[[SUP:2]] σ*2s[[SUP:2]] σ2p[[SUB:z]][[SUP:2]]\n(π2p[[SUB:x]][[SUP:2]] = π2p[[SUB:y]][[SUP:2]])\n(π*2p[[SUB:x]]\n[[SUP:1]] = π*2p[[SUB:y]][[SUP:1]])\n\nO[[SUB:2]] and O[[SUB:2]][[SUP:+]]\ncontain unpaired electron in π*\nABMO so paramagnetic."
  ],
  [
    "Which of the following has the minimum bond length ?",
    [
      "O[[SUB:2]][[SUP:+]]",
      "O[[SUB:2]][[SUP:$-$]]",
      "O[[SUB:2]][[SUP:2$-$]]",
      "O[[SUB:2]]"
    ],
    1,
    "AIPMT 2011 Prelims · Molecular Orbital Theory",
    "Electronic configuration\n\nO[[SUB:2]] : $\\sigma 1s^{2}\\sigma ^{*}1s^{2}\\sigma 2s^{2}\\sigma ^{*}2s^{2}\\sigma 2p_{z}^{2}\\pi 2p_{y}^{2}\\pi ^{*}2p_{y}^{1}\\pi ^{*}2p_{z}^{1}$\n\nBond order = $\\frac{1}{2}(8-4)$ = 2\n\nO[[SUB:2]][[SUP:+]] : Bond order = $\\frac{1}{2}(8-3)$ = 2.5\n\nO[[SUB:2]][[SUP:-]] : Bond order = $\\frac{1}{2}(8-5)$ = 1.5\n\nO[[SUB:2]][[SUP:2-]] : Bond order = $\\frac{1}{2}(8-6)$ = 1\n\nAs bond order increases, bond length decreases."
  ],
  [
    "Which of the two ions from the list given below that have the geometry that is explained by the same hybridization of orbitals, NO${}_{2}^{-}$, NO${}_{3}^{-}$, NH${}_{2}^{-}$, NH${}_{4}^{+}$, SCN[[SUP:$-$]]?",
    [
      "NO${}_{2}^{-}$ and NO${}_{3}^{-}$",
      "NH${}_{4}^{+}$ and NO${}_{3}^{-}$",
      "SCN[[SUP:$-$]] and NH${}_{2}^{-}$",
      "NO${}_{2}^{-}$ and NH${}_{2}^{-}$"
    ],
    1,
    "AIPMT 2011 Prelims · Hybridization And Vsepr Theory",
    "[[TABLE]]\n[[TH]]Ions || Hybridisation\n$NO_{2}^{-}$ || $sp^{2}$\n$NO_{3}^{-}$ || $sp^{2}$\n$NH^{-}_{2}$ || $sp^{3}$\n$NH^{+}_{4}$ || $sp^{3}$\n$SCN^{-}$ || sp\n[[/TABLE]]"
  ],
  [
    "The correct order of increasing bond length of C $-$ H, C $-$ O, C $-$ C and C$=$C is",
    [
      "C $-$ H < C$=$C < C $-$ O < C $-$ C",
      "C $-$ C < C$=$C < C $-$ O < C $-$ H",
      "C $-$ O < C $-$ H < C $-$ C < C$=$C",
      "C $-$ H < C $-$ O < C $-$ C < C$=$C"
    ],
    1,
    "AIPMT 2011 Prelims · Bond Parameters",
    "Increasing order of bond length is\n\n$C-H_{107pm}<C=C_{134pm}<C-O_{141pm}<C-C_{154pm}$"
  ],
  [
    "The pairs of species of oxygen and their magnetic behavior are noted below. Which of the following presents the correct description?",
    [
      "O${}_{2}^{-}$, O${}_{2}^{2-}$ - Both diamagnetic",
      "O[[SUP:+]], O${}_{2}^{2-}$ - Both paramagnetic",
      "O${}_{2}^{+}$, O[[SUB:2]] - Both paramagnetic",
      "O, O${}_{2}^{2-}$ - Both paramagnetic"
    ],
    3,
    "AIPMT 2011 Prelims · Molecular Orbital Theory",
    "$O_{2}^{+}$ and $O_{2}$ are paramagnetic in nature as they contain one and two unpaired electrons respectively."
  ],
  [
    "In which of the following molecules the central atom does not have sp[[SUP:3]] hybridization?",
    [
      "CH[[SUB:4]]",
      "SF[[SUB:4]]",
      "BF[[SUB:4]][[SUP:$-$]]",
      "NH[[SUB:4]][[SUP:+]]"
    ],
    2,
    "AIPMT 2010 Mains · Hybridization And Vsepr Theory",
    "For neutral molecules\n\nNo. of electron pairs = No. of atoms bonded to it + 1/2[Gp. no. of central atom - Valency of central atom]\n\n$\\therefore$For CH[[SUB:4]], no. of e[[SUP:-]] pairs = 4 + 1/2[4 - 4] = 4 (sp[[SUP:3]] hybridisation)\n\nFor SF[[SUB:4]], no. of e[[SUP:-]] pairs = 4 + 1/2[6 - 4] = 5 (sp[[SUP:3]]d hybridisation)\n\nand For ions,\n\nNo. of electron pairs = No. of atoms bonded to it + 1/2[Gp. no. of central atom - Valency of central atom $\\pm$ No. of electrons]\n\n$\\therefore$For BF[[SUB:4]][[SUP:-]], no. of e[[SUP:-]] pairs = 4 + 1/2[3 - 4 + 1] = 4 (sp[[SUP:3]] hybridisation)\n\nFor NH[[SUB:4]][[SUP:+]], no. of e[[SUP:-]] pairs = 4 + 1/2[5 - 4 - 1] = 4 (sp[[SUP:3]] hybridisation)"
  ],
  [
    "Some of the properties of the two species, $NO_{3}^{-}$ and $H_{3}O^{+}$ are described below. Which one of them is correct?",
    [
      "Dissimilar in hybridization for the central atom with different structures.",
      "Isostructural with same hybridization for the central atom.",
      "Isostructural with different hybridization for the central atom",
      "Similar in hybridization for the central atom with different structures."
    ],
    1,
    "AIPMT 2010 Mains · Hybridization And Vsepr Theory",
    "No. of electron pairs = No. of atoms bonded to it + 1/2[Gp. no. of central atom - Valency of central atom $\\pm$ No. of electrons]\n\nFor NO[[SUB:3]][[SUP:-]] = 3 + 1/2[5 - 6 + 1] = 3 (sp[[SUP:2]] hybridisation)\n\nFor H[[SUB:3]]O[[SUP:+]] = 3 + 1/2[6 - 3 - 1] = 4 (sp[[SUP:3]] hybridisation)"
  ],
  [
    "In which of the following pairs of molecules/ ions, the central atoms have sp[[SUP:2]] hybridisation ?",
    [
      "NO${}_{2}^{-}$ and NH[[SUB:3]]",
      "BF[[SUB:3]] and NO${}_{2}^{-}$",
      "NH${}_{2}^{-}$ and H[[SUB:2]]O",
      "BF[[SUB:3]] and NH${}_{2}^{-}$"
    ],
    2,
    "AIPMT 2010 Prelims · Hybridization And Vsepr Theory",
    "The hybridisation of the central atom can be calculated as\n\nH =\n$\\frac{1}{2}⎡⎣⎢⎛⎝⎜No.\\ of\\ electrons$\n$in\\ valence\\ shell$\n$of\\ atom⎞⎠⎟+⎛⎝⎜No.\\ of\\ monovalent$\n$atoms\\ around$\n$central\\ atom⎞⎠⎟$\n$-(Ch\\mathrm{arge}\\ on$\n$cation)+(Ch\\mathrm{arge}\\ on$\n$anion)⎤⎦⎥$\n\n$\\therefore$ For BF[[SUB:3]], H = $\\frac{1}{2}[(3)+(3)-(0)+(0)]\\Rightarrow 3\\Rightarrow$ sp[[SUP:2]] hybridisation\n\n$\\therefore$ For NO[[SUB:2]][[SUP:-]], H = $\\frac{1}{2}[(5)+(0)-(0)+(1)]\\Rightarrow 3\\Rightarrow$ sp[[SUP:2]] hybridisation"
  ],
  [
    "Which one of the following species does not exist under normal conditions?",
    [
      "Be[[SUB:2]][[SUP:+]]",
      "Be[[SUB:2]]",
      "B[[SUB:2]]",
      "Li[[SUB:2]]"
    ],
    2,
    "AIPMT 2010 Prelims · Molecular Orbital Theory",
    "Be[[SUB:2]] does not exists\n\nBe[[SUB:2]] has an electronic configuration of :\n\n$\\sigma 1s^{2}\\sigma ^{*}1s^{2}\\sigma 2s^{2}\\sigma ^{*}2s^{2}$\n\n$\\therefore$ Bond order = $\\frac{4-4}{2}=0$\n\nThus, Be[[SUB:2]] does not exists"
  ],
  [
    "In which one of the following species the central atom has the type of hybridization which is not the same as that present in the other three ?",
    [
      "SF[[SUB:4]]",
      "I[[SUB:3]][[SUP:$-$]]",
      "SbCl[[SUB:5]][[SUP:2$-$]]",
      "PCl[[SUB:5]]"
    ],
    3,
    "AIPMT 2010 Prelims · Hybridization And Vsepr Theory",
    "The hybridisation of the central atom can be calculated as\n\nH =\n$\\frac{1}{2}⎡⎣⎢⎛⎝⎜No.\\ of\\ electrons$\n$in\\ valence\\ shell$\n$of\\ atom⎞⎠⎟+⎛⎝⎜No.\\ of\\ monovalent$\n$atoms\\ around$\n$central\\ atom⎞⎠⎟$\n$-(Ch\\mathrm{arge}\\ on$\n$cation)+(Ch\\mathrm{arge}\\ on$\n$anion)⎤⎦⎥$\n\nApplying that formula we find that all the given species except [SbCl[[SUB:5]]][[SUP:2-]] have central atom with sp[[SUP:3]]d ( corresponding to H = 5) hybridisation. In [SbCl[[SUB:5]]][[SUP:2-]] Sb is sp[[SUP:3]]d[[SUP:2]] hybridized."
  ],
  [
    "What is the dominant intermolecular force or bond that must be overcome in converting liquid CH[[SUB:3]]OH to a gas?",
    [
      "Dipole-dipole interaction",
      "Covalent bonds",
      "London dispersion force",
      "Hydrogen bonding"
    ],
    4,
    "AIPMT 2009 · Hydrogen Bonding",
    "Methanol can undergo intermolecular association through H-bonding as the - OH group in alcohols is highly polarised.\n\n$---O^{|^{CH3}}\\text{---}H---O^{|^{CH3}}\\text{---}H---O^{|^{CH3}}\\text{---}H---$\n\nAs a result, in order to convert liquid CH[[SUB:3]]OH to gaseous state, the strong hydrogen bonds must be broken."
  ],
  [
    "According to MO theory which of the lists ranks the nitrogen species in terms of increasing bond order ?",
    [
      "$N^{2-}_{2}<N^{-}_{2}<N_{2}$",
      "$N_{2}<N^{2-}_{2}<N^{-}_{2}$",
      "$N^{-}_{2}<N^{2-}_{2}<N_{2}$",
      "$N^{-}_{2}<N_{2}<N^{2-}_{2}$"
    ],
    1,
    "AIPMT 2009 · Molecular Orbital Theory",
    "According to MOT, the molecular orbital electronic configuration of\n\n$N_{2}:(\\sigma 1s)^{2}(\\sigma ^{*}1s)^{2}(\\sigma 2s)^{2}(\\sigma ^{*}2s)^{2}(\\pi 2p_{x})^{2}(\\pi 2p_{y})^{2}(\\pi 2p_{z})^{2}$\n\n$\\therefore$ B.O = $\\frac{10-4}{2}=3$\n\n$N_{2}^{-}:(\\sigma 1s)^{2}(\\sigma ^{*}1s)^{2}(\\sigma 2s)^{2}(\\sigma ^{*}2s)^{2}(\\pi 2p_{x})^{2}(\\pi 2p_{y})^{2}(\\pi 2p_{z})^{2}(\\pi ^{*}2p_{x})^{1}$\n\n$\\therefore$ B.O = $\\frac{10-5}{2}=2.5$\n\n$N_{2}^{2-}:(\\sigma 1s)^{2}(\\sigma ^{*}1s)^{2}(\\sigma 2s)^{2}(\\sigma ^{*}2s)^{2}(\\pi 2p_{x})^{2}(\\pi 2p_{y})^{2}(\\pi 2p_{z})^{2}(\\pi ^{*}2p_{x})^{1}(\\pi ^{*}2p_{y})^{1}$\n\n$\\therefore$ B.O = $\\frac{10-6}{2}=2$\n\nHence the order : $N^{2-}_{2}$ < $N^{-}_{2}$ < $N_{2}$"
  ],
  [
    "In which of the following molecules/ions BF[[SUB:3]], NO${}_{2}^{-}$, NH${}_{2}^{-}$ and H[[SUB:2]]O, the central atom is sp[[SUP:2]] hybridised?",
    [
      "NH${}_{2}^{-}$ and H[[SUB:2]]O",
      "NO${}_{2}^{-}$ and H[[SUB:2]]O",
      "BF[[SUB:3]] and NO${}_{2}^{-}$",
      "NO${}_{2}^{-}$ and NH${}_{2}^{-}$"
    ],
    3,
    "AIPMT 2009 · Molecular Orbital Theory",
    "BF[[SUB:3]] $\\rightarrow$ sp[[SUP:2]]\n\nNO[[SUB:2]][[SUP:-]] $\\rightarrow$ sp[[SUP:2]]\n\nNH[[SUB:2]][[SUP:-]] $\\rightarrow$ sp[[SUP:3]]\n\nH[[SUB:2]]O $\\rightarrow$ sp[[SUP:3]]"
  ],
  [
    "Four diatomic species are listed below. Identify the correct order in which the bond order is increasing in them",
    [
      "$NO<O_{2}^{-}<C_{2}^{2-}<He_{2}^{+}$",
      "$O_{2}^{-}<NO<C_{2}^{2-}<He_{2}^{+}$",
      "$C_{2}^{2-}<He_{2}^{+}<O_{2}^{-}<NO$",
      "$He_{2}^{+}<O_{2}^{-}<NO<C_{2}^{2-}$"
    ],
    4,
    "AIPMT 2008 · Molecular Orbital Theory",
    "Molecular orbital configuration of NO (15 electrons) is\n\n$\\sigma _{1s^{2}}\\ \\sigma ^{*}_{1s^{2}}\\ \\sigma _{2s^{2}}\\ \\sigma ^{*}_{2s^{2}}\\ \\sigma _{2p_{z}^{2}}\\ \\pi _{2p_{x}^{2}}\\ =\\ \\pi _{2p_{y}^{2}}\\ \\pi ^{*}_{2p_{x}^{1}}\\ =\\ \\pi ^{*}_{2p_{y}^{o}}$\n\n$\\therefore$ N[[SUB:b]] = 10\n\nN[[SUB:a]] = 5\n\n$\\therefore$ BO = $\\frac{1}{2}[10-5]$ = 2.5\n\nMolecular orbital configuration of $O_{2}^{-}$ (17 electrons) is\n\n$\\sigma _{1s^{2}}\\ \\sigma ^{*}_{1s^{2}}\\ \\sigma _{2s^{2}}\\ \\sigma ^{*}_{2s^{2}}\\ \\sigma _{2p_{z}^{2}}\\ \\pi _{2p_{x}^{2}}\\ =\\ \\pi _{2p_{y}^{2}}\\ \\pi ^{*}_{2p_{x}^{2}}\\ =\\ \\pi ^{*}_{2p_{y}^{1}}$\n\n$\\therefore$ N[[SUB:b]] = 10\n\nN[[SUB:a]] = 7\n\n$\\therefore$ BO = $\\frac{1}{2}[10-7]$ = 1.5\n\nMolecular orbital configuration of $C^{2-}_{2}$ (14 electrons) is\n\n$\\sigma _{1s^{2}}\\ \\sigma ^{*}_{1s^{2}}\\ \\sigma _{2s^{2}}\\ \\sigma ^{*}_{2s^{2}}\\ \\pi _{2p_{x}^{2}}\\ =\\ \\pi _{2p_{y}^{2}}\\ \\sigma _{2p_{z}^{2}}$\n\n$\\therefore$ N[[SUB:b]] = 10\n\nN[[SUB:a]] = 4\n\n$\\therefore$ BO = $\\frac{1}{2}[10-4]$ = 3\n\nConfiguration of $He_{2}^{+}$ (3 electrons) is = $\\sigma _{1s^{2}}$ $\\sigma ^{*}_{1s^{1}}$\n\n$\\therefore$ Bond order = $\\frac{1}{2}$ (2 $-$1) = 0.5\n\n$\\therefore$ Correct order is :\n\n$He_{2}^{+}<O_{2}^{-}<NO<C_{2}^{2-}$"
  ],
  [
    "The correct order of increasing bond angles in the following triatomic species is",
    [
      "NO${}_{2}^{+}$ < NO[[SUB:2]] < NO${}_{2}^{-}$",
      "NO${}_{2}^{+}$ < NO${}_{2}^{-}$ < NO[[SUB:2]]",
      "NO${}_{2}^{-}$ < NO${}_{2}^{+}$ < NO[[SUB:2]]",
      "NO${}_{2}^{-}$ < NO[[SUB:2]] < NO${}_{2}^{+}$"
    ],
    4,
    "AIPMT 2008 · Dipole Moment",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8mo269y/b2f93781-2400-401c-8299-e90e3cc2dbe2/e533ae60-7706-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8mo269z-320w.png]]\n\nWe know that higher the number of lone pair of electron on central atom, greater is the lp – lp repulsion between Nitrogen and oxygen atoms. Thus smaller is bond angle.\n\nThe correct order of bond angle is\n\nNO${}_{2}^{-}$ < NO[[SUB:2]] < NO${}_{2}^{+}$"
  ],
  [
    "In which of the following pairs, the two species are isostructural?",
    [
      "SO${}_{3}^{2-}$ and NO${}_{3}^{-}$",
      "BF[[SUB:3]] and NF[[SUB:3]]",
      "BrO${}_{3}^{-}$ and XeO[[SUB:3]]",
      "SF[[SUB:4]] and XeF[[SUB:4]]"
    ],
    3,
    "AIPMT 2007 · Molecular Orbital Theory",
    "Hybridisation of Br in BrO[[SUB:3]][[SUP:–]] :\n\n= $\\frac{1}{2}(7+0-0+1)$ = 4\n\nFour hybrid orbital means sp[[SUP:3]] hybridisation.\n\nHybridisation of Xe in XeO[[SUB:3]] :\n\n= $\\frac{1}{2}(8+0-0+0)$ = 4\n\nFour hybrid orbital means sp[[SUP:3]] hybridisation.\n\nThus, both BrO[[SUB:3]][[SUP:–]] and XeO[[SUB:3]] are sp[[SUP:3]] hybridised with three bond pairs of electrons and one lone pair of electrons and results in trigonal pyramidal shape.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8mohcu1/97fea339-512c-497e-ab6f-f040e385dde8/8b67a290-7708-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8mohcu2-320w.png]]"
  ],
  [
    "The correct order of C $-$ O bond length among CO, CO${}_{3}^{2-}$, CO[[SUB:2]] is",
    [
      "CO < CO${}_{3}^{2-}$ < CO[[SUB:2]]",
      "CO${}_{3}^{2-}$ < CO[[SUB:2]] < CO",
      "CO < CO[[SUB:2]] < CO${}_{3}^{2-}$",
      "CO[[SUB:2]] < CO${}_{3}^{2-}$ < CO"
    ],
    3,
    "AIPMT 2007 · Dipole Moment",
    "All these structures exhibit resonance and can be represented by the following resonating structures.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8mp58xg/c25c25fa-4a64-4de7-8825-1578d237c66a/23cec340-770b-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8mp58xh-320w.png]]\n\nMore single bond character in resonance hybrid, more is the bond length. Hence the increasing bond length is\n\nCO $<$ CO[[SUB:2]] $<$ CO${}_{3}^{2-}$"
  ],
  [
    "Which of the following is not a correct statement?",
    [
      "Multiple bonds are always shorter than corresponding single bonds.",
      "The electron-deficient molecules can act as Lewis acids.",
      "The canonical structures have no real existence.",
      "Every AB[[SUB:5]] molecule does in fact have square pyramid structure."
    ],
    4,
    "AIPMT 2006 · Molecular Orbital Theory",
    "AB[[SUB:5]] molecule has generally trigonal bipyramidal structure. Sometimes due to presence of lone pair of electrons the structure gets distorted."
  ],
  [
    "Which of the following is not isostructural with SiCl[[SUB:4]] ?",
    [
      "NH[[SUB:4]][[SUP:+]]",
      "SCl[[SUB:4]]",
      "SO[[SUB:4]][[SUP:2$-$]]",
      "PO[[SUB:4]][[SUP:3$-$]]"
    ],
    2,
    "AIPMT 2006 · Hybridization And Vsepr Theory",
    "SiCl[[SUB:4]], NH[[SUB:4]][[SUP:+]], SO[[SUB:4]][[SUP:2-]] and PO[[SUB:4]][[SUP:3-]] ions are the examples of molecules/ions which are of AB[[SUB:4]] type and have tetrahedral structure. SCl[[SUB:4]] is AB[[SUB:4]](lone pair) types species. Although the arrangement of five sp[[SUP:3]]d hybrid orbitals in space is trigonal bipyramidal, due to the presence of one lone pair of electron in the basal hybrid orbital, the shape of AB[[SUB:4]](lone pair) species gets distorted and becomes distorted tetrahedral or see-saw."
  ],
  [
    "Which of the following species has a linear shape?",
    [
      "O[[SUB:3]]",
      "NO[[SUB:2]][[SUP:$-$]]",
      "SO[[SUB:2]]",
      "NO[[SUB:2]][[SUP:+]]"
    ],
    4,
    "AIPMT 2006 · Hybridization And Vsepr Theory",
    "Due to sp hybridisation of N[[SUP:+]], NO[[SUB:2]][[SUP:+]] ion has linear shape.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8mpemn0/db464716-b3bb-430b-afed-eac601fa175c/28ae35c0-770c-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8mpemn1-255w.png]]"
  ],
  [
    "The electronegativity difference berween N and F is greater than that between N and H yet the dipole moment of NH[[SUB:3]] (1.5D) is larger than that of NF[[SUB:3]] (0.2 D). This is because",
    [
      "in NH[[SUB:3]] the atomic dipole and bond dipole are in the opposite directions whereas in NF[[SUB:3]] these are in the same direction",
      "in NH[[SUB:3]] as well as in NF[[SUB:3]] the atomic dipole and bond dipole are in the same direction",
      "in NH[[SUB:3]] the atomic dipole and bond dipole are in the same direction whereas in NF[[SUB:3]] these are in opposite directions",
      "in NH[[SUB:3]] as well as in NF[[SUB:3]] the atomic dipole and bond dipole are in opposite directions."
    ],
    3,
    "AIPMT 2006 · Dipole Moment",
    "The dipole moment of NF[[SUB:3]] is 0.24 D and of NH[[SUB:3]] is 1.48 D. In NF[[SUB:3]], the dipole moment vector are aligned in opposite direction to that of the dipole moment vector of lone pair on N–atom which partly cancel out. On the other hand, N–H bonds in NH[[SUB:3]] are in the same direction of dipole moment of the lone pair on N-atom which adds up the new resultant dipole moment.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk93av9aj/031a9423-7394-427c-92cb-3811757243aa/a13a99b0-802c-11ea-aedc-f1c8d8e0194b/file-1qpqahkk93av9ak-320w.png]]"
  ],
  [
    "The number of unpaired electrons in a paramagnetic diatomic molecule of an element with atomic number 16 is",
    [
      "2",
      "3",
      "4",
      "1"
    ],
    1,
    "AIPMT 2006 · Molecular Orbital Theory",
    "The element with $Z=16$ is sulphur; its diatomic molecule $\\mathrm{S}_{2}$ has 12 valence electrons, like $\\mathrm{O}_{2}$.\nValence MO configuration: $\\sigma 3s^{2}\\ \\sigma ^{*}3s^{2}\\ \\sigma 3p_{z}^{2}\\ \\pi 3p_{x}^{2}\\ \\pi 3p_{y}^{2}\\ \\pi ^{*}3p_{x}^{1}\\ \\pi ^{*}3p_{y}^{1}$\nThe two degenerate $\\pi ^{*}$ orbitals hold one electron each (Hund's rule), so $\\mathrm{S}_{2}$ is paramagnetic with 2 unpaired electrons."
  ],
  [
    "Which of the following molecules has trigonal planar geometry?",
    [
      "BF[[SUB:3]]",
      "NH[[SUB:3]]",
      "PCl[[SUB:3]]",
      "IF[[SUB:3]]"
    ],
    1,
    "AIPMT 2005 · Hybridization And Vsepr Theory",
    "IF[[SUB:3]] has three bond pairs and two lone pairs, thus, it has sp[[SUP:3]]d hybridization.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8mpi0lg/24fc8e9e-1c26-418e-9a4f-cd3b9939c462/86e3a440-770c-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8mpi0lh-436w.png]]\n\nPCl[[SUB:3]] has three bond pairs and one lone pair thus, it has sp[[SUP:3]] hybridization.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8mpltqt/3a06146d-5e0c-4c5b-b73f-ea3d6108d7fa/f0d56050-770c-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8mpltqu-311w.png]]\n\nNH[[SUB:3]] has three bond pairs and one lone pair thus, it has sp[[SUP:3]] hybridisation.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8mpn3zd/7bfab25c-499d-4154-bf89-55ca0a945d7b/148d0d90-770d-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8mpn3ze-294w.png]]\n\nBF[[SUB:3]] has three bond pairs and no lone pair thus, it has sp[[SUP:2]] hybridisation.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8mpp9cc/f0eb96c5-47a5-4563-a1ff-d7c5e08d158e/504f5cc0-770d-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8mpp9cd-371w.png]]"
  ],
  [
    "The correct order in which the O $-$ O bond length increases in the following is",
    [
      "O[[SUB:2]] < H[[SUB:2]]O[[SUB:2]] < O[[SUB:3]]",
      "O[[SUB:3]] < H[[SUB:2]]O[[SUB:2]] < O[[SUB:2]]",
      "H[[SUB:2]]O[[SUB:2]] < O[[SUB:2]] < O[[SUB:3]]",
      "O[[SUB:2]] < O[[SUB:3]] < H[[SUB:2]]O[[SUB:2]]"
    ],
    4,
    "AIPMT 2005 · Molecular Orbital Theory",
    "Bond lengths of O $-$ O in O[[SUB:2]] is 1.21 Å, in H[[SUB:2]]O[[SUB:2]] is 1.48 Å and in O[[SUB:3]] is 1.28Å. Therefore, correct order of the O $-$ O bond length is H[[SUB:2]]O[[SUB:2]] > O[[SUB:3]] > O[[SUB:2]] or O[[SUB:2]] < O[[SUB:3]] < H[[SUB:2]]O[[SUB:2]]"
  ],
  [
    "The surface tension of which of the following liquids is maximum ?",
    [
      "C[[SUB:2]]H[[SUB:5]]OH",
      "CH[[SUB:3]]OH",
      "H[[SUB:2]]O",
      "C[[SUB:6]]H[[SUB:6]]"
    ],
    3,
    "AIPMT 2005 · Van Der Walls Forces",
    "Hydrogen bonding in H[[SUB:2]]O > C[[SUB:2]]H[[SUB:5]]OH > CH[[SUB:3]]OH\n\nHence, H[[SUB:2]]O has maximum surface tension."
  ],
  [
    "The correct sequence of increasing covalent character is represented by",
    [
      "LiCl < NaCl < BeCl[[SUB:2]]",
      "BeCl[[SUB:2]] < LiCl < NaCl",
      "NaCl < LiCl < BeCl[[SUB:2]]",
      "BeCl[[SUB:2]] < NaCl < LiCl"
    ],
    3,
    "AIPMT 2005 · Lewis Theory",
    "As difference of electronegativity increases % iconic charecter increases and covalent charecter decreases i.e, electronegativity difference decreases covalent charecter increases. Further greater the charge on the cation more will be its covalent character. Be has maximum (+2) charge."
  ],
  [
    "Which of the following would have a permanent dipole moment?",
    [
      "SiF[[SUB:4]]",
      "SF[[SUB:4]]",
      "XeF[[SUB:4]]",
      "BF[[SUB:3]]"
    ],
    2,
    "AIPMT 2005 · Dipole Moment",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk94bprux/8ce62690-99de-4314-8a40-e210ad6176ed/ba7ea390-80bc-11ea-aedc-f1c8d8e0194b/file-1qpqahkk94bpruy-443w.png]]"
  ],
  [
    "Among the following, the pair in which the two species are not isostructural is",
    [
      "SiF[[SUB:4]] and SF[[SUB:4]]",
      "IO[[SUB:3]][[SUP:$-$]] and XeO[[SUB:3]]",
      "BH[[SUB:4]][[SUP:$-$]] and NH[[SUB:4]][[SUP:+]]",
      "PF[[SUB:6]][[SUP:$-$]] and SF[[SUB:6]]"
    ],
    1,
    "AIPMT 2004 · Hybridization And Vsepr Theory",
    "SiF[[SUB:4]] has symmetrical tetrahedral shape which is due to sp[[SUP:3]] hybridisation of the central silicon atom in its excited state configuration.\n\nSF[[SUB:4]] has distorted tetrahedral or sea-saw geometry which arises due to sp[[SUP:3]]d hybridisation of the central sulphur atom and due to the presence of one lone pair of electrons in one of the equatorial hybrid orbital."
  ],
  [
    "In a regular octahedral molecule, MX[[SUB:6]] the number of X $-$ M $-$ X bonds at 180[[SUP:o]] is",
    [
      "three",
      "two",
      "six",
      "four"
    ],
    1,
    "AIPMT 2004 · Hybridization And Vsepr Theory",
    "The MX[[SUB:6]] molecule with regular octahedral geometry is as follows :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8mpub10/9ba0a897-33d3-4594-97c7-4b7c171912d5/dca85140-770d-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8mpub11-500w.png]]\n\nThus, there are three X—M—X bonds with bond angle 180[[SUP:o]]."
  ],
  [
    "H[[SUB:2]]O is dipolar, whereas BeF[[SUB:2]] is not. It is because",
    [
      "the electronegativity of F is greater than that of O",
      "H[[SUB:2]]O involves hydrogen bonding whereas BeF[[SUB:2]] is a discrete molecule",
      "H[[SUB:2]]O is linear and BeF[[SUB:2]] is angular",
      "H[[SUB:2]]O is angular and BeF[[SUB:2]] is linear."
    ],
    4,
    "AIPMT 2004 · Dipole Moment",
    "In H[[SUB:2]]O the central atom oxygen has two lone pairs of electrons and two bond pairs of electrons. Thus, the shape of H[[SUB:2]]O is bent or V-shape. Thus, the two dipoles of H-O bonds have some resultant value as they are not exactly in the opposite direction to cancel out each other. While in BeF[[SUB:2]], there are two bond pairs on central atom Be, hence it is linear in shape. Thus, the two dipoles of bonds are exactly in opposite direction to each other and cancel each other to give net zero dipole moment.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8mq03ax/ac898d6a-d0b3-4ed5-ab81-dfe80b1c11e7/7d8b9a90-770e-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8mq03ay-320w.png]]"
  ],
  [
    "In BrF[[SUB:3]] molecule, the lone pairs occupy equatorial positions to minimize",
    [
      "lone pair - bond pair repulsion only",
      "bond pair - bond pair repulsion only",
      "lone pair - lone pair repulsion and lone pair - bond pair repulsion",
      "lone pair - lone pair repulsion only."
    ],
    3,
    "AIPMT 2004 · Hybridization And Vsepr Theory",
    "BrF[[SUB:3]] has 3 bond pairs (bp) and 2 lone pairs (lp) on Br, arranged in a trigonal bipyramid. Counting the repulsions at 90°, which are the ones that matter:\n\nBoth lone pairs equatorial (T-shape): lp-lp = 0, lp-bp = 4, bp-bp = 2\n\nOne axial, one equatorial: lp-lp = 1, lp-bp = 3, bp-bp = 2\n\nBoth axial: lp-lp = 0, lp-bp = 6, bp-bp = 0\n\nRepulsion decreases in the order lp-lp > lp-bp > bp-bp. The equatorial arrangement avoids the 90° lp-lp repulsion of the second arrangement and has fewer lp-bp repulsions than the third. So the lone pairs occupy equatorial positions to minimize both lone pair - lone pair and lone pair - bond pair repulsion."
  ],
  [
    "Which one of the following statements is not correct for sigma- and pi- bonds formed between two carbon atoms?",
    [
      "sigma-bond is stronger than a pi-bond.",
      "Bond energies of sigma- and pi-bonds are of the order of 264 kJ/mol and 347 kJ/mol, respectively",
      "Free rotation of atoms about a sigma-bond is allowed but not in case of a pi-bond.",
      "Sigma-bond determines the direction between carbon atoms but a pi-bond has no primary effect in this regard."
    ],
    2,
    "AIPMT 2003 · Hybridization And Vsepr Theory",
    "As sigma bond is stronger than the $\\pi$(pi) bond, so it must be having higher bond energy than $\\pi$(pi) bond."
  ],
  [
    "Which of the following has p$\\pi$ $-$ d$\\pi$ bonding?",
    [
      "NO[[SUB:3]][[SUP:$-$]]",
      "SO[[SUB:3]][[SUP:2$-$]]",
      "BO[[SUB:3]][[SUP:3$-$]]",
      "CO[[SUB:3]][[SUP:2$-$]]"
    ],
    2,
    "AIPMT 2002 · Covalent And Co Ordinate Bond",
    "Electronic structure of S atom in excited state\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8mryp3p/4edf2205-beef-48e3-b28d-56791932b9ed/29065c50-7716-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8mryp3q-320w.png]]\n\nIn 'S' unhybride d- orbital is present, which will\ninvolved in bond formation with oxygen\natom.\n\nIn oxygen two unpaired p- orbital is present in\nthese one is involved in $\\sigma$ bond formation\nwhile other is used in $\\pi$ bond formation.\n\nSo, in SO[[SUB:3]][[SUP:2$-$]], p$\\pi$ $-$ d$\\pi$ bonding present."
  ],
  [
    "In NO[[SUB:3]][[SUP:$-$]] ion number of bond pair and lone pair of electrons on nitrogen atom are",
    [
      "2, 2",
      "3, 1",
      "1, 3",
      "4, 0"
    ],
    4,
    "AIPMT 2002 · Lewis Theory",
    "$O^{-}\\text{---}N^{\\uparrow ^{O}}=O$\n\nIn NO[[SUB:3]][[SUP:-]] ion, nitrogen has 4 bond pair of electrons and no lone pair of electrons."
  ],
  [
    "Which of the following is isoelectronic?",
    [
      "CO[[SUB:2]], NO[[SUB:2]]",
      "NO[[SUB:2]][[SUP:$-$]], CO[[SUB:2]]",
      "CN[[SUP:$-$]], CO",
      "SO[[SUB:2]], CO[[SUB:2]]"
    ],
    3,
    "AIPMT 2002 · Molecular Orbital Theory",
    "In CO, the number of electrons\n\n$\\Rightarrow$ 6 + 8 = 14 [ Z of C = 6 and O = 8]\n\nElectronic configuration of molecular orbital of CO :\n\n$(\\sigma 1s)^{2}(\\sigma ^{*}1s)^{2}(\\sigma 2s)^{2}(\\sigma ^{*}2s)^{2}(\\pi 2p_{x})^{2}(\\pi 2p_{y})^{2}(\\pi 2p_{z})^{2}$\n\nCN[[SUP:-]] also get (6 + 7 + 1) 14 electrons and the configuration is similar to that CO.\n\nSo, CN and CO is isoelectronic."
  ],
  [
    "Which of the following two are isostructural?",
    [
      "XeF[[SUB:2]], IF[[SUB:2]][[SUP:$-$]]",
      "NH[[SUB:3]], BF[[SUB:3]]",
      "CO[[SUB:3]][[SUP:2$-$]], SO[[SUB:3]][[SUP:2$-$]]",
      "PCl[[SUB:5]], ICl[[SUB:5]]"
    ],
    1,
    "AIPMT 2001 · Hybridization And Vsepr Theory",
    "Compounds with same shape and same hybridisation are known as isostructural.\n\nXeF[[SUB:2]], IF[[SUB:2]][[SUP:-]] $\\rightarrow$ both are sp[[SUP:3]]d hybridised linear molecules."
  ],
  [
    "In which of the following bond angle is maximum ?",
    [
      "NH[[SUB:3]]",
      "NH[[SUB:4]][[SUP:+]]",
      "PCl[[SUB:3]]",
      "SCl[[SUB:2]]"
    ],
    2,
    "AIPMT 2001 · Hybridization And Vsepr Theory",
    "Bond angle is maximum in NH[[SUB:4]][[SUP:+]] tetrahedral molecule with bond angle 109°."
  ],
  [
    "Nitrogen forms N[[SUB:2]], but phosphorus does not form P[[SUB:2]], however, it converts P[[SUB:4]], reason is",
    [
      "triple bond present between phosphorus atom",
      "p$\\pi$ $-$ p$\\pi$ bonding is weak",
      "p$\\pi$ $-$ p$\\pi$ bonding is strong",
      "multiple bonds form easily."
    ],
    2,
    "AIPMT 2001 · Hybridization And Vsepr Theory",
    "For strong $\\pi$-bonding, p$\\pi$ - p$\\pi$ bonding should be strong. In case of P, due to larger size as compared to N-atom, p$\\pi$ - p$\\pi$ bonding is not so strong."
  ],
  [
    "In X - H --- Y, X and Y both are electronegative elements. Then",
    [
      "electron density on X will increase and on H will decrease",
      "in both electron density will increase",
      "in both electron density will decrease",
      "on X electron density will decrease and on H increases."
    ],
    1,
    "AIPMT 2001 · Hydrogen Bonding",
    "As X and Y both are electronegative elements thus both attracts the electron density from H thus, electron density on H decreases and on X it increases."
  ],
  [
    "d$\\pi$ $-$ p$\\pi$ bond present in",
    [
      "CO[[SUB:3]][[SUP:2$-$]]",
      "PO[[SUB:4]][[SUP:3-]]",
      "NO[[SUB:3]][[SUP:$-$]]",
      "NO[[SUB:2]][[SUP:$-$]]"
    ],
    2,
    "AIPMT 2000 · Covalent And Co Ordinate Bond",
    "In PO[[SUB:4]][[SUP:3–]], P atom has vacant d-orbitals, thus it can form p$\\pi$ - d$\\pi$ bond. ‘N’ and ‘C’ have no vacant ‘d’ orbital in their valence shell, so they cannot form such bond."
  ],
  [
    "Right order of dissociation energy N[[SUB:2]] and N[[SUB:2]][[SUP:+]] is",
    [
      "N[[SUB:2]] > N[[SUB:2]][[SUP:+]]",
      "N[[SUB:2]] = N[[SUB:2]][[SUP:+]]",
      "N[[SUB:2]][[SUP:+]] > N[[SUP:2]]",
      "none"
    ],
    1,
    "AIPMT 2000 · Molecular Orbital Theory",
    "$N_{2}$ has 14 electrons.\n\nMoleculer orbital configuration of $N_{2}$\n\n= $\\sigma _{1s^{2}}\\ \\sigma ^{*}_{1s^{2}}\\ \\sigma _{2s^{2}}\\ \\sigma ^{*}_{2s^{2}}\\ \\pi _{2p_{x}^{2}}\\ =\\ \\pi _{2p_{y}^{2}}\\ \\sigma _{2p_{z}^{2}}$\n\n$\\therefore$ N[[SUB:b]] = 10\n\nN[[SUB:a]] = 4\n\n$\\therefore$ BO = $\\frac{1}{2}[10-4]$ = 3\n\nN[[SUB:2]][[SUP:+]] has 13 electrons.\n\nMoleculer orbital configuration of N[[SUB:2]][[SUP:+]]\n\n= $\\sigma _{1s^{2}}\\ \\sigma ^{*}_{1s^{2}}\\ \\sigma _{2s^{2}}\\ \\sigma ^{*}_{2s^{2}}\\ \\pi _{2p_{x}^{2}}\\ =\\ \\pi _{2p_{y}^{2}}\\ \\sigma _{2p_{z}^{1}}$\n\n$\\therefore$ N[[SUB:b]] = 9\n\nN[[SUB:a]] = 4\n\n$\\therefore$ BO = $\\frac{1}{2}[9-4]$ = 2.5\n\nAs the bond order in N[[SUB:2]] is more than N[[SUB:2]][[SUP:+]] so the dissociation energy of N[[SUB:2]] is higher than N[[SUB:2]][[SUP:+]]."
  ],
  [
    "Which species does not exhibit paramagnetism?",
    [
      "N[[SUB:2]][[SUP:+]]",
      "O[[SUB:2]][[SUP:$-$]]",
      "CO",
      "NO"
    ],
    3,
    "AIPMT 2000 · Molecular Orbital Theory",
    "Those species which have unpaired electrons are called paramagnetic species.\n\nAnd those species which have no unpaired electrons are called diamagnetic species.\n\n(A) N[[SUB:2]][[SUP:+]] has 13 electrons.\n\nMolecular orbital configuration of N[[SUB:2]][[SUP:+]]\n\n= $\\sigma _{1s^{2}}\\ \\sigma ^{*}_{1s^{2}}\\ \\sigma _{2s^{2}}\\ \\sigma ^{*}_{2s^{2}}\\ \\pi _{2p_{x}^{2}}\\ =\\ \\pi _{2p_{y}^{2}}\\ \\sigma _{2p_{z}^{1}}$\n\nHere 1 unpaired electrons present, so it is paramagnetic.\n\n(B) Molecular orbital configuration of $O_{2}^{-}$ (17 electrons) is\n\n$\\sigma _{1s^{2}}\\ \\sigma ^{*}_{1s^{2}}\\ \\sigma _{2s^{2}}\\ \\sigma ^{*}_{2s^{2}}\\ \\sigma _{2p_{z}^{2}}\\ \\pi _{2p_{x}^{2}}\\ =\\ \\pi _{2p_{y}^{2}}\\ \\pi ^{*}_{2p_{x}^{2}}\\ =\\ \\pi ^{*}_{2p_{y}^{1}}$\n\nHere 1 unpaired electrons present, so it is paramagnetic.\n\n(C) CO has 14 electrons.\n\nMolecular orbital configuration of CO\n\n= $\\sigma _{1s^{2}}\\ \\sigma ^{*}_{1s^{2}}\\ \\sigma _{2s^{2}}\\ \\sigma ^{*}_{2s^{2}}\\ \\pi _{2p_{x}^{2}}\\ =\\ \\pi _{2p_{y}^{2}}\\ \\sigma _{2p_{z}^{2}}$\n\nHere 0 unpaired electrons present, so it is diamagnetic.\n\n(D) Molecular orbital configuration of NO (15 electrons) is\n\n$\\sigma _{1s^{2}}\\ \\sigma ^{*}_{1s^{2}}\\ \\sigma _{2s^{2}}\\ \\sigma ^{*}_{2s^{2}}\\ \\sigma _{2p_{z}^{2}}\\ \\pi _{2p_{x}^{2}}\\ =\\ \\pi _{2p_{y}^{2}}\\ \\pi ^{*}_{2p_{x}^{1}}\\ =\\ \\pi ^{*}_{2p_{y}^{o}}$\n\nHere 1 unpaired electrons present, so it is paramagnetic."
  ],
  [
    "Which compound has planar structure?",
    [
      "XeF[[SUB:4]]",
      "XeOF[[SUB:2]]",
      "XeO[[SUB:2]]F[[SUB:2]]",
      "XeO[[SUB:4]]"
    ],
    1,
    "AIPMT 2000 · Hybridization And Vsepr Theory",
    "XeF[[SUB:4]] is sp[[SUP:3]]d[[SUP:2]] hybridised and it is square planar :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk94gz0om/8a75e71d-5fe4-470c-b2bd-9b00b7cd9fdd/493d5d60-80d1-11ea-aedc-f1c8d8e0194b/file-1qpqahkk94gz0on-343w.png]]"
  ],
  [
    "The number of anti-bonding electrons in $\\mathrm{O}_{2}^{2-}$ molecular ion on the basis of molecular orbital theory is (Atomic no. of O is 8)",
    [
      "5",
      "2",
      "4",
      "6"
    ],
    4,
    "AIPMT 1998 · Molecular Orbital Theory",
    "$\\mathrm{O}_{2}^{2-}$ has $8+8+2=18$ electrons.\nConfiguration: $KK\\ \\sigma 2s^{2}\\ \\sigma ^{*}2s^{2}\\ \\sigma 2p_{z}^{2}\\ \\pi 2p_{x}^{2}=\\pi 2p_{y}^{2}\\ \\pi ^{*}2p_{x}^{2}=\\pi ^{*}2p_{y}^{2}$ (KK = the inner $\\sigma 1s^{2}\\ \\sigma ^{*}1s^{2}$ shell).\nAntibonding valence electrons: $\\sigma ^{*}2s^{2}$ (2) $+\\pi ^{*}2p_{x}^{2}$ (2) $+\\pi ^{*}2p_{y}^{2}$ (2) $=6$."
  ],
  [
    "In $\\mathrm{PO}_{4}^{3-}$ ion, the formal charge on each oxygen atom and P–O bond order respectively are",
    [
      "$-0.75,\\ 0.6$",
      "$-0.75,\\ 1.0$",
      "$-0.75,\\ 1.25$",
      "$-3,\\ 1.25$"
    ],
    3,
    "AIPMT 1998 · Resonance",
    "$\\mathrm{PO}_{4}^{3-}$ is a resonance hybrid of four equivalent structures, each with one P=O bond and three P–O${}^{-}$ bonds.\nThe total charge $-3$ is shared equally by the four O atoms: formal charge on each O $=\\frac{-3}{4}=-0.75$.\nTotal number of P–O bonds in one structure $=5$, spread over 4 P–O links.\nBond order $=\\frac{5}{4}=1.25$"
  ],
  [
    "$\\mathrm{N}_{2}$ and $\\mathrm{O}_{2}$ are converted into monocations, $\\mathrm{N}_{2}^{+}$ and $\\mathrm{O}_{2}^{+}$ respectively. Which is wrong?",
    [
      "In $\\mathrm{O}_{2}$ paramagnetism decreases.",
      "$\\mathrm{N}_{2}^{+}$ becomes diamagnetic.",
      "In $\\mathrm{N}_{2}$, the N–N bond weakens.",
      "In $\\mathrm{O}_{2}$, the O–O bond order increases."
    ],
    2,
    "AIPMT 1997 · Molecular Orbital Theory",
    "$\\mathrm{N}_{2}$ (14 electrons) has bond order 3 and no unpaired electron. Removing one electron from the bonding orbital $\\sigma 2p_{z}$ gives $\\mathrm{N}_{2}^{+}$ with bond order 2.5 and one unpaired electron.\nSo $\\mathrm{N}_{2}^{+}$ is paramagnetic, not diamagnetic, and its N–N bond is weaker than in $\\mathrm{N}_{2}$.\n$\\mathrm{O}_{2}$ (16 electrons) has bond order 2 and two unpaired electrons in $\\pi ^{*}2p$. Removing one antibonding electron gives $\\mathrm{O}_{2}^{+}$ with bond order 2.5 and one unpaired electron.\nSo in $\\mathrm{O}_{2}^{+}$ the paramagnetism decreases and the bond order increases. Only statement 2 is wrong."
  ],
  [
    "$\\mathrm{N}_{2}$ and $\\mathrm{O}_{2}$ are converted into monoanions $\\mathrm{N}_{2}^{-}$ and $\\mathrm{O}_{2}^{-}$ respectively, which of the following statements is wrong?",
    [
      "In $\\mathrm{O}_{2}$, bond length increases.",
      "$\\mathrm{N}_{2}^{-}$ becomes diamagnetic.",
      "In $\\mathrm{N}_{2}$, then N–N bond weakens.",
      "In $\\mathrm{O}_{2}$, the O–O bond order increases."
    ],
    4,
    "AIPMT 1997 · Molecular Orbital Theory",
    "$\\mathrm{O}_{2}^{-}$ (17 electrons): the extra electron enters the antibonding $\\pi ^{*}2p$ orbital, so the bond order falls from 2 to 1.5 and the O–O bond becomes longer.\nHence \"the O–O bond order increases\" is wrong.\n$\\mathrm{N}_{2}^{-}$ (15 electrons): the extra electron also enters $\\pi ^{*}2p$, so the bond order falls from 3 to 2.5 and the N–N bond weakens.\nNote that this single $\\pi ^{*}2p$ electron is unpaired, so $\\mathrm{N}_{2}^{-}$ is paramagnetic; statement 2 is also incorrect (see flag)."
  ],
  [
    "The high density of water compared to ice is due to",
    [
      "dipole-induced dipole interactions",
      "induced dipole induced dipole interactions",
      "hydrogen bonding interactions",
      "dipole-dipole interactions"
    ],
    3,
    "AIPMT 1997 · Hydrogen Bonding",
    "In ice, each $\\mathrm{H}_{2}\\mathrm{O}$ molecule is hydrogen-bonded tetrahedrally to four others, giving an open cage-like structure with large empty spaces.\nOn melting, some of these hydrogen bonds break and the molecules come closer, partly filling the empty spaces.\nSo a given mass of liquid water occupies less volume than ice; this higher density is due to hydrogen bonding."
  ],
  [
    "The bond length between hybridised carbon atom and other carbon atom is minimum in",
    [
      "propene",
      "propyne",
      "propane",
      "butane."
    ],
    2,
    "AIPMT 1996 · Bond Parameters",
    "The carbon–carbon bond length decreases as the bond order increases: $\\mathrm{C}-\\mathrm{C}\\approx 154\\ \\mathrm{pm}$, $\\mathrm{C}=\\mathrm{C}\\approx 134\\ \\mathrm{pm}$, $\\mathrm{C}\\equiv \\mathrm{C}\\approx 120\\ \\mathrm{pm}$.\nPropane and butane contain only C–C single bonds and propene contains one C=C double bond.\nPropyne, $\\mathrm{CH}_{3}-\\mathrm{C}\\equiv \\mathrm{CH}$, contains a triple bond between two $sp$ carbons, so it has the shortest carbon–carbon bond."
  ],
  [
    "Which of the following has $sp^{2}$-hybridisation?",
    [
      "$\\mathrm{BeCl}_{2}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{2}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{6}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{4}$"
    ],
    4,
    "AIPMT 1996 · Hybridization And Vsepr Theory",
    "$\\mathrm{BeCl}_{2}$: Be has two bond pairs and no lone pair, so it is $sp$ (linear).\n$\\mathrm{C}_{2}\\mathrm{H}_{2}$: each C forms two $\\sigma$ bonds (H–C≡C–H), so it is $sp$.\n$\\mathrm{C}_{2}\\mathrm{H}_{6}$: each C forms four $\\sigma$ bonds, so it is $sp^{3}$.\n$\\mathrm{C}_{2}\\mathrm{H}_{4}$: each C forms three $\\sigma$ bonds (two C–H, one C–C) and one $\\pi$ bond, so it is $sp^{2}$ (planar, $120^{\\circ }$)."
  ],
  [
    "The structure and hybridisation of $\\mathrm{Si}(\\mathrm{CH}_{3})_{4}$ is",
    [
      "octahedral, $sp^{3}d$",
      "tetrahedral, $sp^{3}$",
      "bent, $sp$",
      "trigonal, $sp^{2}$"
    ],
    2,
    "AIPMT 1996 · Hybridization And Vsepr Theory",
    "Si (group 14) uses its four valence electrons to form four σ bonds with the four $\\mathrm{CH}_{3}$ groups.\nThere is no lone pair on Si: 4 bond pairs + 0 lone pairs → $sp^{3}$ hybridisation.\nFour $sp^{3}$ orbitals point to the corners of a regular tetrahedron, so the molecule is tetrahedral (like $\\mathrm{CH}_{4}$ and $\\mathrm{SiCl}_{4}$)."
  ],
  [
    "Which of the following species is paramagnetic?",
    [
      "CO",
      "$\\mathrm{CN}^{-}$",
      "$\\mathrm{O}_{2}^{2-}$",
      "NO"
    ],
    4,
    "AIPMT 1995 · Molecular Orbital Theory",
    "A species is paramagnetic if it has at least one unpaired electron.\nCO and $\\mathrm{CN}^{-}$ have 14 electrons each (isoelectronic with $\\mathrm{N}_{2}$); all their electrons are paired, so they are diamagnetic.\n$\\mathrm{O}_{2}^{2-}$ has 18 electrons; its $\\pi ^{*}2p$ orbitals are completely filled, so it is diamagnetic.\nNO has 15 electrons; the last electron occupies a $\\pi ^{*}2p$ orbital singly, so NO is paramagnetic."
  ],
  [
    "The correct order of the O–O bond length in $\\mathrm{O}_{2}$, $\\mathrm{H}_{2}\\mathrm{O}_{2}$ and $\\mathrm{O}_{3}$ is",
    [
      "$\\mathrm{O}_{2}>\\mathrm{H}_{2}\\mathrm{O}_{2}>\\mathrm{O}_{3}$",
      "$\\mathrm{H}_{2}\\mathrm{O}_{2}>\\mathrm{O}_{3}>\\mathrm{O}_{2}$",
      "$\\mathrm{O}_{2}>\\mathrm{O}_{3}>\\mathrm{H}_{2}\\mathrm{O}_{2}$",
      "$\\mathrm{O}_{3}>\\mathrm{H}_{2}\\mathrm{O}_{2}>\\mathrm{O}_{2}$"
    ],
    2,
    "AIPMT 1995 · Bond Parameters",
    "The higher the O–O bond order, the shorter the bond.\n$\\mathrm{H}_{2}\\mathrm{O}_{2}$ (H–O–O–H): O–O single bond, bond order 1 (about 148 pm).\n$\\mathrm{O}_{3}$: two equivalent resonance structures, each O–O bond has bond order 1.5 (about 128 pm).\n$\\mathrm{O}_{2}$: O=O double bond, bond order 2 (about 121 pm).\nBond length: $\\mathrm{H}_{2}\\mathrm{O}_{2}>\\mathrm{O}_{3}>\\mathrm{O}_{2}$."
  ],
  [
    "The ground state electronic configuration of valence shell electrons in nitrogen molecule $(\\mathrm{N}_{2})$ is written as $KK,\\sigma 2s^{2},\\sigma ^{*}2s^{2},\\pi 2p_{x}^{2}=\\pi 2p_{y}^{2}\\sigma 2p_{z}^{2}$. Hence the bond order in nitrogen molecule is",
    [
      "2",
      "3",
      "0",
      "1"
    ],
    2,
    "AIPMT 1995 · Molecular Orbital Theory",
    "$KK$ (the inner $\\sigma 1s^{2}\\ \\sigma ^{*}1s^{2}$) contributes equal bonding and antibonding electrons and cancels out.\nValence bonding electrons: $\\sigma 2s^{2}+\\pi 2p_{x}^{2}+\\pi 2p_{y}^{2}+\\sigma 2p_{z}^{2}$, so $N_{b}=8$.\nValence antibonding electrons: $\\sigma ^{*}2s^{2}$, so $N_{a}=2$.\nBond order $=\\frac{1}{2}(N_{b}-N_{a})=\\frac{1}{2}(8-2)=3$"
  ],
  [
    "In which of the following compounds there is more than one kind of hybridization (sp, $sp^{2}$, $sp^{3}$) for carbon?",
    [
      "$\\mathrm{CH}_{2}=\\mathrm{CH}-\\mathrm{CH}=\\mathrm{CH}_{2}$",
      "$\\mathrm{H}-\\mathrm{C}\\equiv \\mathrm{C}-\\mathrm{H}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\mathrm{CH}_{2}\\mathrm{CH}_{3}$",
      "$\\mathrm{CH}_{3}-\\mathrm{CH}=\\mathrm{CH}-\\mathrm{CH}_{3}$"
    ],
    4,
    "AIPMT 1995 · Hybridization And Vsepr Theory",
    "Buta-1,3-diene: all four carbons are $sp^{2}$. Ethyne: both carbons are $sp$. Butane: all carbons are $sp^{3}$.\nBut-2-ene, $\\mathrm{CH}_{3}-\\mathrm{CH}=\\mathrm{CH}-\\mathrm{CH}_{3}$: the two $\\mathrm{CH}_{3}$ carbons are $sp^{3}$ and the two doubly bonded carbons are $sp^{2}$.\nOnly but-2-ene has more than one kind of hybridised carbon."
  ],
  [
    "The $\\mathrm{BCl}_{3}$ is a planar molecule whereas $\\mathrm{NCl}_{3}$ is pyramidal because",
    [
      "nitrogen atom is smaller than boron atom",
      "$\\mathrm{BCl}_{3}$ has no lone pair but $\\mathrm{NCl}_{3}$ has a lone pair of electrons",
      "B—Cl bond is more polar than N—Cl bond",
      "N—Cl bond is more covalent than B—Cl bond."
    ],
    2,
    "AIPMT 1995 · Hybridization And Vsepr Theory",
    "B in $\\mathrm{BCl}_{3}$: 3 bond pairs and no lone pair, so it is $sp^{2}$ hybridised and the molecule is trigonal planar.\nN in $\\mathrm{NCl}_{3}$: 3 bond pairs and 1 lone pair, so it is $sp^{3}$ hybridised; the lone pair takes one corner of the tetrahedron and the shape is trigonal pyramidal.\nThe difference in shape comes from the lone pair on N (VSEPR theory), not from atomic size or bond polarity."
  ],
  [
    "Which of the following molecules has the highest bond order?",
    [
      "$\\mathrm{O}_{2}^{-}$",
      "$\\mathrm{O}_{2}$",
      "$\\mathrm{O}_{2}^{+}$",
      "$\\mathrm{O}_{2}^{2-}$"
    ],
    3,
    "AIPMT 1994 · Molecular Orbital Theory",
    "Bond order $=\\frac{1}{2}(N_{b}-N_{a})$; for all these oxygen species $N_{b}=10$.\n$\\mathrm{O}_{2}^{+}$ (15 electrons, $N_{a}=5$): $\\frac{1}{2}(10-5)=2.5$\n$\\mathrm{O}_{2}$ (16, $N_{a}=6$): 2; $\\mathrm{O}_{2}^{-}$ (17, $N_{a}=7$): 1.5; $\\mathrm{O}_{2}^{2-}$ (18, $N_{a}=8$): 1\nThe highest bond order is that of $\\mathrm{O}_{2}^{+}$."
  ],
  [
    "Which of the following molecule does not possess a permanent dipole moment?",
    [
      "$\\mathrm{CS}_{2}$",
      "$\\mathrm{SO}_{3}$",
      "$\\mathrm{H}_{2}\\mathrm{S}$",
      "$\\mathrm{SO}_{2}$"
    ],
    1,
    "AIPMT 1994 · Dipole Moment",
    "$\\mathrm{CS}_{2}$ (S=C=S) is linear: the two equal C=S bond dipoles point in opposite directions and cancel, so $\\mu =0$.\n$\\mathrm{H}_{2}\\mathrm{S}$ (two lone pairs on S) and $\\mathrm{SO}_{2}$ (one lone pair on S) are bent, so their bond dipoles give a resultant dipole moment.\n$\\mathrm{SO}_{3}$ is a symmetrical trigonal planar molecule, so its three S–O bond dipoles also cancel (see flag)."
  ],
  [
    "The table shown below gives the bond dissociation energies ($E_{\\mathrm{diss}}$) for single covalent bonds of carbon (C) atoms with element A, B, C and D. Which element has the smallest atoms?\n\n[[TABLE]]\nBond || $E_{\\mathrm{diss}}\\ (\\mathrm{kJ}\\ \\mathrm{mol}^{-1})$\nC-A || 240\nC-B || 328\nC-C || 276\nC-D || 485\n[[/TABLE]]",
    [
      "C",
      "D",
      "A",
      "B"
    ],
    2,
    "AIPMT 1994 · Bond Parameters",
    "For single bonds formed by the same atom (carbon), a smaller partner atom gives a shorter bond with better orbital overlap, so more energy is needed to break it.\nHence the bond dissociation energy is highest for the smallest partner atom.\nC–D has the highest value ($485\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$), so D has the smallest atoms."
  ],
  [
    "Among the following which compound will show the highest lattice energy?",
    [
      "KF",
      "NaF",
      "CsF",
      "RbF"
    ],
    2,
    "AIPMT 1993 · Ionic Bond",
    "Lattice energy $\\propto \\frac{z^{+}z^{-}}{r^{+}+r^{-}}$: it is larger for higher ionic charges and smaller ions.\nAll four are fluorides of univalent alkali metal ions, so only the cation size differs: $\\mathrm{Na}^{+}<\\mathrm{K}^{+}<\\mathrm{Rb}^{+}<\\mathrm{Cs}^{+}$.\nThe smallest cation, $\\mathrm{Na}^{+}$, gives the highest lattice energy, so NaF has the highest lattice energy."
  ],
  [
    "Which one of the following is the correct order of interactions?",
    [
      "Covalent $<$ hydrogen bonding $<$ van der Waals' $<$ dipole-dipole",
      "van der Waals' $<$ hydrogen bonding $<$ dipole $<$ covalent",
      "van der Waals' $<$ dipole-dipole $<$ hydrogen bonding $<$ covalent",
      "Dipole-dipole $<$ van der Waals' $<$ hydrogen bonding $<$ covalent."
    ],
    3,
    "AIPMT 1993 · Van Der Walls Forces",
    "van der Waals' (London dispersion) forces between molecules are the weakest attractions.\nDipole–dipole attractions between polar molecules are somewhat stronger.\nA hydrogen bond (about $10-40\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$) is a specially strong dipole–dipole attraction involving H bonded to F, O or N, so it is stronger than ordinary dipole–dipole forces.\nA covalent bond (a few hundred $\\mathrm{kJ}\\ \\mathrm{mol}^{-1}$) is far stronger than all intermolecular forces.\nOrder: van der Waals' $<$ dipole-dipole $<$ hydrogen bonding $<$ covalent."
  ],
  [
    "Which of the following statements is not correct?",
    [
      "Double bond is shorter than a single bond.",
      "Sigma bond is weaker than a $\\pi$ (pi) bond.",
      "Double bond is stronger than a single bond.",
      "Covalent bond is stronger than hydrogen bond."
    ],
    2,
    "AIPMT 1993 · Bond Parameters",
    "A σ bond is formed by head-on (axial) overlap, which is greater than the sideways overlap that forms a π bond, so a σ bond is stronger than a π bond. Statement 2 is wrong.\nA double bond (σ + π) is shorter and stronger than a single bond: C=C 1.34 Å, about $610\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$; C–C 1.54 Å, about $348\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$.\nA covalent bond (about $150\\text{–}500\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$) is much stronger than a hydrogen bond (about $10\\text{–}40\\ \\mathrm{kJ}\\ \\mathrm{mol}^{-1}$)."
  ],
  [
    "When the hybridization state of carbon atom changes from $sp^{3}$ to $sp^{2}$ and finally to $sp$, the angle between the hybridized orbitals",
    [
      "decreases gradually",
      "decreases considerably",
      "is not affected",
      "increases progressively."
    ],
    4,
    "AIPMT 1993 · Hybridization And Vsepr Theory",
    "$sp^{3}$: tetrahedral, $109^{\\circ }28^{'}$; $sp^{2}$: trigonal planar, $120^{\\circ }$; $sp$: linear, $180^{\\circ }$.\nAs the s-character rises (25% → 33% → 50%), the angle between the hybrid orbitals increases progressively."
  ],
  [
    "Strongest bond is in between",
    [
      "CsF",
      "NaCl",
      "both (a) and (b)",
      "none of the above."
    ],
    1,
    "AIPMT 1993 · Ionic Bond",
    "The ionic character (strength of ionic attraction) of a bond is greatest when the electronegativity difference between the atoms is largest.\nCs is the most electropositive metal (EN 0.7) and F the most electronegative element (EN 4.0): $\\Delta \\mathrm{EN}=3.3$ for CsF, against $3.0-0.9=2.1$ for NaCl.\nSo the Cs–F bond is the most ionic, and CsF is taken as having the strongest bond."
  ],
  [
    "Which of the following species has four lone pairs of electrons?",
    [
      "I",
      "O",
      "$\\mathrm{Cl}^{-}$",
      "He"
    ],
    3,
    "AIPMT 1993 · Lewis Theory",
    "Count the valence electrons and pair them up.\nI: $5s^{2}\\ 5p^{5}$ (7 electrons) gives 3 lone pairs and 1 unpaired electron; O: $2s^{2}\\ 2p^{4}$ gives 2 lone pairs and 2 unpaired electrons.\n$\\mathrm{Cl}^{-}$: $3s^{2}\\ 3p^{6}$ (8 electrons) gives 4 lone pairs; He: $1s^{2}$ gives only 1 pair.\nSo $\\mathrm{Cl}^{-}$ has four lone pairs."
  ],
  [
    "Which one of the following has the shortest carbon carbon bond length?",
    [
      "Benzene",
      "Ethene",
      "Ethyne",
      "Ethane"
    ],
    3,
    "AIPMT 1992 · Bond Parameters",
    "Bond length decreases as the carbon–carbon bond order increases.\nEthane: bond order 1, about 154 pm. Benzene: bond order 1.5 (resonance), about 139 pm.\nEthene: bond order 2, about 134 pm. Ethyne ($\\mathrm{HC}\\equiv \\mathrm{CH}$): bond order 3, about 120 pm.\nSo ethyne has the shortest carbon–carbon bond."
  ],
  [
    "Which structure is linear?",
    [
      "$\\mathrm{SO}_{2}$",
      "$\\mathrm{CO}_{2}$",
      "$\\mathrm{CO}_{3}^{2-}$",
      "$\\mathrm{SO}_{4}^{2-}$"
    ],
    2,
    "AIPMT 1992 · Hybridization And Vsepr Theory",
    "$\\mathrm{CO}_{2}$: C forms two $\\sigma$ bonds and has no lone pair, so it is $sp$ hybridised and O=C=O is linear ($180^{\\circ }$).\n$\\mathrm{SO}_{2}$: S has two bonding domains and one lone pair, so the molecule is bent.\n$\\mathrm{CO}_{3}^{2-}$ is trigonal planar ($sp^{2}$) and $\\mathrm{SO}_{4}^{2-}$ is tetrahedral ($sp^{3}$)."
  ],
  [
    "Strongest hydrogen bond is shown by",
    [
      "water",
      "ammonia",
      "hydrogen fluoride",
      "hydrogen sulphide."
    ],
    3,
    "AIPMT 1992 · Hydrogen Bonding",
    "The strength of a hydrogen bond increases with the electronegativity (and small size) of the atom to which H is bonded.\nElectronegativity: F (4.0) $>$ O (3.5) $>$ N (3.0) $>$ S (2.5).\nSo the F–H···F hydrogen bond in HF is the strongest; S in $\\mathrm{H}_{2}\\mathrm{S}$ is not electronegative enough to form significant hydrogen bonds."
  ],
  [
    "Which of the following bonds will be most polar?",
    [
      "$\\mathrm{N}-\\mathrm{Cl}$",
      "$\\mathrm{O}-\\mathrm{F}$",
      "$\\mathrm{N}-\\mathrm{F}$",
      "$\\mathrm{N}-\\mathrm{N}$"
    ],
    3,
    "AIPMT 1992 · Bond Parameters",
    "Bond polarity increases with the electronegativity difference of the bonded atoms (Pauling: N 3.0, Cl 3.0, O 3.5, F 4.0).\nDifferences: N–Cl ≈ 0, O–F = 0.5, N–F = 1.0, N–N = 0.\nN–F has the largest difference, so it is the most polar bond."
  ],
  [
    "In compound X, all the bond angles are exactly $109^{\\circ }28^{'}$, X is",
    [
      "chloromethane",
      "carbon tetrachloride",
      "iodoform",
      "chloroform."
    ],
    2,
    "AIPMT 1991 · Hybridization And Vsepr Theory",
    "An $sp^{3}$ carbon gives the ideal tetrahedral angle of $109^{\\circ }28^{'}$ only when all four attached atoms are identical.\nIn $\\mathrm{CCl}_{4}$ the four C–Cl bonds are identical, so the molecule is a regular tetrahedron and every Cl–C–Cl angle is exactly $109^{\\circ }28^{'}$.\n$\\mathrm{CH}_{3}\\mathrm{Cl}$, $\\mathrm{CHI}_{3}$ and $\\mathrm{CHCl}_{3}$ carry two different kinds of atoms (H and halogen), so the tetrahedron is distorted and the angles differ slightly from $109^{\\circ }28^{'}$."
  ],
  [
    "The shortest C–C bond distance is found in",
    [
      "diamond",
      "ethane",
      "benzene",
      "acetylene."
    ],
    4,
    "AIPMT 1991 · Bond Parameters",
    "C–C bond length decreases as the bond order (and the s-character of the bonding orbitals) increases.\nDiamond and ethane: single bonds between $sp^{3}$ carbons, 1.54 Å.\nBenzene: bond order 1.5, 1.39 Å. Acetylene: triple bond between $sp$ carbons, 1.20 Å.\nSo acetylene has the shortest C–C distance."
  ],
  [
    "A $sp^{3}$ hybrid orbital contains",
    [
      "$1/4$ s-character",
      "$1/2$ s-character",
      "$1/3$ s-character",
      "$2/3$ s-character."
    ],
    1,
    "AIPMT 1991 · Hybridization And Vsepr Theory",
    "$sp^{3}$ hybridisation mixes one s and three p orbitals to give four equivalent hybrid orbitals.\nEach hybrid orbital therefore has $\\frac{1}{4}$ s-character (25%) and $\\frac{3}{4}$ p-character (75%)."
  ],
  [
    "A straight chain hydrocarbon has the molecular formula $\\mathrm{C}_{8}\\mathrm{H}_{10}$. The hybridization of the carbon atoms from one end of the chain to the other are respectively $sp^{3}$, $sp^{2}$, $sp^{2}$, $sp^{3}$, $sp^{2}$, $sp^{2}$, $sp$ and $sp$. The structural formula of the hydrocarbon would be",
    [
      "$\\mathrm{CH}_{3}\\mathrm{C}\\equiv \\mathrm{CCH}_{2}-\\mathrm{CH}=\\mathrm{CHCH}=\\mathrm{CH}_{2}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}-\\mathrm{CH}=\\mathrm{CHCH}=\\mathrm{CHC}\\equiv \\mathrm{CH}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}=\\mathrm{CHCH}_{2}-\\mathrm{C}\\equiv \\mathrm{CCH}=\\mathrm{CH}_{2}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}=\\mathrm{CHCH}_{2}-\\mathrm{CH}=\\mathrm{CHC}\\equiv \\mathrm{CH}$"
    ],
    4,
    "AIPMT 1991 · Hybridization And Vsepr Theory",
    "A carbon with only single bonds is $sp^{3}$, a carbon of C=C is $sp^{2}$ and a carbon of C≡C is $sp$.\nThe required sequence means: C1 saturated, C2=C3, C4 saturated, C5=C6, C7≡C8.\n$\\mathrm{CH}_{3}-\\mathrm{CH}=\\mathrm{CH}-\\mathrm{CH}_{2}-\\mathrm{CH}=\\mathrm{CH}-\\mathrm{C}\\equiv \\mathrm{CH}$ fits exactly and contains 8 C and 10 H.\nOption 1 runs $sp^{3},sp,sp,\\ldots$; option 2 runs $sp^{3},sp^{3},\\ldots$; option 3 has $sp$ carbons at positions 5 and 6."
  ],
  [
    "Among $\\mathrm{LiCl}$, $\\mathrm{BeCl}_{2}$, $\\mathrm{BCl}_{3}$ and $\\mathrm{CCl}_{4}$, the covalent bond character follows the order",
    [
      "$\\mathrm{BeCl}_{2}>\\mathrm{BCl}_{3}>\\mathrm{CCl}_{4}<\\mathrm{LiCl}$",
      "$\\mathrm{BeCl}_{2}<\\mathrm{BCl}_{3}<\\mathrm{CCl}_{4}<\\mathrm{LiCl}$",
      "$\\mathrm{LiCl}<\\mathrm{BeCl}_{2}<\\mathrm{BCl}_{3}<\\mathrm{CCl}_{4}$",
      "$\\mathrm{LiCl}>\\mathrm{BeCl}_{2}>\\mathrm{BCl}_{3}>\\mathrm{CCl}_{4}$"
    ],
    3,
    "AIPMT 1990 · Ionic Bond",
    "From Li to C across period 2 the charge on the (hypothetical) cation rises ($\\mathrm{Li}^{+}$, $\\mathrm{Be}^{2+}$, $\\mathrm{B}^{3+}$, $\\mathrm{C}^{4+}$) and its size falls.\nSo the polarising power of the cation on $\\mathrm{Cl}^{-}$ increases (Fajans' rules), and the electronegativity difference with Cl decreases.\nBoth effects increase the covalent character: $\\mathrm{LiCl}<\\mathrm{BeCl}_{2}<\\mathrm{BCl}_{3}<\\mathrm{CCl}_{4}$."
  ],
  [
    "Which statement is NOT correct?",
    [
      "A sigma bond is weaker than a pi bond.",
      "A sigma bond is stronger than a pi bond.",
      "A double bond is stronger than a single bond.",
      "A double bond is shorter than a single bond."
    ],
    1,
    "AIPMT 1990 · Valence Bond Theory",
    "A $\\sigma$ bond is formed by head-on (axial) overlap, which is larger than the sideways overlap that forms a $\\pi$ bond, so a $\\sigma$ bond is stronger than a $\\pi$ bond.\nA double bond ($\\sigma +\\pi$) holds the atoms more strongly and more closely than a single bond ($\\sigma$ only), so it is both stronger and shorter.\nStatements 2, 3 and 4 are correct; statement 1 is not."
  ],
  [
    "Which one shows maximum hydrogen bonding?",
    [
      "$\\mathrm{H}_{2}\\mathrm{O}$",
      "$\\mathrm{H}_{2}\\mathrm{Se}$",
      "$\\mathrm{H}_{2}\\mathrm{S}$",
      "HF"
    ],
    1,
    "AIPMT 1990 · Hydrogen Bonding",
    "S and Se are not electronegative enough, so $\\mathrm{H}_{2}\\mathrm{S}$ and $\\mathrm{H}_{2}\\mathrm{Se}$ show practically no hydrogen bonding.\nEach $\\mathrm{H}_{2}\\mathrm{O}$ molecule has two H atoms and two lone pairs on O, so it can take part in four hydrogen bonds, building a three-dimensional network (as in ice).\nEach HF molecule has only one H atom, so on average it forms only two hydrogen bonds (zig-zag chains), although each F–H···F bond is individually stronger.\nThe extent of hydrogen bonding is therefore maximum in water."
  ],
  [
    "Linear combination of two hybridized orbitals belonging to two atoms and each having one electron leads to the formation of",
    [
      "sigma bond",
      "double bond",
      "co-ordinate covalent bond",
      "pi bond."
    ],
    1,
    "AIPMT 1990 · Valence Bond Theory",
    "Hybrid orbitals point along the line joining the two nuclei, so they can overlap only head-on (axially), which forms a $\\sigma$ bond.\nEach orbital brings one electron, so it is an ordinary covalent bond, not a coordinate bond (where one atom supplies both electrons).\nA $\\pi$ bond needs sideways overlap of unhybridised $p$ orbitals, and a double bond needs one $\\sigma$ and one $\\pi$ bond."
  ],
  [
    "Which one of the following formulae does not correctly represent the bonding capacities of the two atoms involved?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8u1z7/ba4ed372-dad1-4b8c-b25f-74422198d72d/8d84cd30-cded-11f1-9978-33bb8718e1dc/file-6y3zli1mvj8u1z8.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8u5ul/27969c45-a36f-4575-894b-4c8c59c1b21c/90827cd0-cded-11f1-9978-33bb8718e1dc/file-6y3zli1mvj8u5um.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8u8sx/0b65df60-1e89-4299-a776-410b63e9768e/92ca9810-cded-11f1-9978-33bb8718e1dc/file-6y3zli1mvj8u8sy.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8ue0h/4a8ace8c-d39e-458f-a654-199e94fa5779/96d0de10-cded-11f1-b859-4358a04d71be/file-6y3zli1mvj8ue0i.png]]"
    ],
    4,
    "AIPMT 1990 · Lewis Theory",
    "Normal covalencies: H 1, F 1, O 2, C 4; N and P can form four bonds in an onium ion or by using a coordinate bond.\nOption 1, $[\\mathrm{PH}_{4}]^{+}$: $\\mathrm{P}^{+}$ forms four P–H bonds, which is correct.\nOption 2, $\\mathrm{OF}_{2}$: O forms two bonds and each F one bond, which is correct.\nOption 3, $\\mathrm{HNO}_{3}$: N forms one double bond, one single bond and one coordinate bond (N→O), four bonds in all, which is correct.\nOption 4: the left carbon (H–C=) has only three bonds and the right carbon (=C(=O)–OH) has five, so the covalency of carbon (4) is not respected."
  ],
  [
    "Which of the following molecule does not have a linear arrangement of atoms?",
    [
      "$\\mathrm{H}_{2}\\mathrm{S}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{2}$",
      "$\\mathrm{Be}_{2}$",
      "$\\mathrm{CO}_{2}$"
    ],
    1,
    "AIPMT 1989 · Hybridization And Vsepr Theory",
    "In $\\mathrm{H}_{2}\\mathrm{S}$ the S atom has two bond pairs and two lone pairs; the lone pairs make the molecule bent (H–S–H angle about $92^{\\circ }$).\n$\\mathrm{C}_{2}\\mathrm{H}_{2}$ (H–C≡C–H) and $\\mathrm{CO}_{2}$ (O=C=O) have $sp$ hybridised carbon and are linear.\n$\\mathrm{BeH}_{2}$ (H–Be–H, $sp$) is linear, and any diatomic species such as $\\mathrm{Be}_{2}$ is necessarily linear."
  ],
  [
    "In which one of the following molecules the central atom can be said to adopt $sp^{2}$ hybridization?",
    [
      "$\\mathrm{BeF}_{2}$",
      "$\\mathrm{BF}_{3}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{2}$",
      "$\\mathrm{NH}_{3}$"
    ],
    2,
    "AIPMT 1989 · Hybridization And Vsepr Theory",
    "Count the $\\sigma$ bonds plus lone pairs on the central atom (steric number).\n$\\mathrm{BeF}_{2}$: 2 + 0 = 2, so $sp$. $\\mathrm{C}_{2}\\mathrm{H}_{2}$: each C has 2 + 0 = 2, so $sp$.\n$\\mathrm{NH}_{3}$: 3 + 1 = 4, so $sp^{3}$.\n$\\mathrm{BF}_{3}$: 3 + 0 = 3, so B is $sp^{2}$ hybridised and the molecule is trigonal planar."
  ],
  [
    "$\\mathrm{H}_{2}\\mathrm{O}$ has a net dipole moment while $\\mathrm{BeF}_{2}$ has zero dipole moment because",
    [
      "$\\mathrm{H}_{2}\\mathrm{O}$ molecule is linear while $\\mathrm{BeF}_{2}$ is bent",
      "$\\mathrm{BeF}_{2}$ molecule is linear while $\\mathrm{H}_{2}\\mathrm{O}$ is bent",
      "fluorine has more electronegativity than oxygen",
      "beryllium has more electronegativity than oxygen."
    ],
    2,
    "AIPMT 1989 · Dipole Moment",
    "Both molecules contain polar bonds; the net dipole moment depends on the shape.\n$\\mathrm{BeF}_{2}$ (F–Be–F) is linear ($180^{\\circ }$), so the two equal Be–F bond dipoles are opposite and cancel: $\\mu =0$.\nIn $\\mathrm{H}_{2}\\mathrm{O}$ the two lone pairs on O make the molecule bent (about $104.5^{\\circ }$), so the two O–H bond dipoles add up to a resultant (about 1.85 D).\nElectronegativity values alone cannot explain a zero dipole moment, and Be is in fact less electronegative than O."
  ],
  [
    "Which of the following possesses a sp-carbon in its structure?",
    [
      "$\\mathrm{CH}_{2}=\\mathrm{CCl}-\\mathrm{CH}=\\mathrm{CH}_{2}$",
      "$\\mathrm{CCl}_{2}=\\mathrm{CCl}_{2}$",
      "$\\mathrm{CH}_{2}=\\mathrm{C}=\\mathrm{CH}_{2}$",
      "$\\mathrm{CH}_{2}=\\mathrm{CH}-\\mathrm{CH}=\\mathrm{CH}_{2}$"
    ],
    3,
    "AIPMT 1989 · Hybridization And Vsepr Theory",
    "A carbon that forms two π bonds (two double bonds or one triple bond) keeps two unhybridised p orbitals, so it is $sp$ hybridised.\nIn allene, $\\mathrm{CH}_{2}=\\mathrm{C}=\\mathrm{CH}_{2}$, the central carbon forms two C=C bonds, so it is an $sp$ carbon.\nIn the other three compounds every carbon forms only one double bond, so all are $sp^{2}$."
  ],
  [
    "The angle between the overlapping of one s-orbital and one p-orbital is",
    [
      "$180^{\\circ }$",
      "$120^{\\circ }$",
      "$109^{\\circ }28^{'}$",
      "$120^{\\circ },60^{\\circ }$"
    ],
    1,
    "AIPMT 1988 · Hybridization And Vsepr Theory",
    "Mixing (overlapping) one $s$ orbital with one $p$ orbital gives two $sp$ hybrid orbitals.\nThe two $sp$ orbitals point in opposite directions along the axis of the original $p$ orbital, so the angle between them is $180^{\\circ }$ (e.g. $\\mathrm{BeCl}_{2}$, $\\mathrm{C}_{2}\\mathrm{H}_{2}$).\nFor comparison, $sp^{2}$ gives $120^{\\circ }$ and $sp^{3}$ gives $109^{\\circ }28^{'}$."
  ],
  [
    "Equilateral shape has",
    [
      "sp hybridisation",
      "$sp^{2}$ hybridisation",
      "$sp^{3}$ hybridisation",
      "$dsp^{3}$ hybridisation."
    ],
    2,
    "AIPMT 1988 · Hybridization And Vsepr Theory",
    "The three $sp^{2}$ hybrid orbitals lie in one plane at $120^{\\circ }$ to one another and point to the corners of an equilateral triangle (trigonal planar shape, e.g. $\\mathrm{BF}_{3}$, $\\mathrm{BCl}_{3}$).\n$sp$ gives a linear shape, $sp^{3}$ a tetrahedral shape and $dsp^{3}$ a trigonal bipyramidal shape."
  ],
  [
    "The Cl–C–Cl angle in 1, 1, 2, 2-tetrachloroethene and tetrachloromethane respectively will be about",
    [
      "$120^{\\circ }$ and $109.5^{\\circ }$",
      "$90^{\\circ }$ and $109.5^{\\circ }$",
      "$109.5^{\\circ }$ and $90^{\\circ }$",
      "$109.5^{\\circ }$ and $120^{\\circ }$"
    ],
    1,
    "AIPMT 1988 · Hybridization And Vsepr Theory",
    "In tetrachloroethene, $\\mathrm{Cl}_{2}\\mathrm{C}=\\mathrm{CCl}_{2}$, each carbon is $sp^{2}$ hybridised and trigonal planar, so the Cl–C–Cl angle is about $120^{\\circ }$.\nIn tetrachloromethane, $\\mathrm{CCl}_{4}$, carbon is $sp^{3}$ hybridised and tetrahedral, so the Cl–C–Cl angle is $109.5^{\\circ }$."
  ],
  [
    "Which of the following pairs of compounds is isoelectronic and isostructural ?",
    [
      "TeI[[SUB:2]], XeF[[SUB:2]]",
      "IBr[[SUB:2]][[SUP:$-$]], XeF[[SUB:2]]",
      "IF[[SUB:3]], XeF[[SUB:2]]",
      "BeCl[[SUB:2]], XeF[[SUB:2]]"
    ],
    2,
    "NEET 2017 · Hybridization And Vsepr Theory",
    "Isoelectronic here means the same number of valence electrons, and isostructural means the same shape.\n\n[[TABLE]]\n[[TH]]Species || Valence electrons || Structure\nXeF[[SUB:2]] || 22 || Linear\nTeI[[SUB:2]] || 20 || Bent\nIBr[[SUB:2]][[SUP:$-$]] || 22 || Linear\nIF[[SUB:3]] || 28 || T-shaped\nBeCl[[SUB:2]] || 16 || Linear\n[[/TABLE]]\n\nOnly IBr[[SUB:2]][[SUP:$-$]] matches XeF[[SUB:2]] in both: 22 valence electrons and a linear shape. BeCl[[SUB:2]] is also linear, but it has only 16 valence electrons."
  ],
  [
    "Which of the following pairs of ions is isoelectronic and isostructural ?",
    [
      "$CO_{3}^{2-},\\ \\ NO_{3}^{-}$",
      "$ClO_{3}^{-},\\ \\ CO_{3}^{2-}$",
      "$SO_{3}^{2-},\\ \\ NO_{3}^{-}$",
      "$ClO_{3}^{-},\\ \\ SO_{3}^{2-}$"
    ],
    1,
    "NEET 2016 Phase 2 · Hybridization And Vsepr Theory",
    "Official NEET 2016 Phase 2 Answer Key: Multiple correct options (A & D).\n\n$CO_{3}^{2-}$: 6 + 24 + 2 = 32; sp[[SUP:2]]; trigonal planar\n$NO_{3}^{-}$: 7 + 24 + 1 = 32; sp[[SUP:2]]; trigonal planar\nSo, these are isoelectronic as well as isostructural.\n\n$ClO_{3}^{-}$: 17 + 24 + 1 = 42; sp[[SUP:3]] with one lone pair; pyramidal\n$SO_{3}^{2-}$: 16 + 24 + 2 = 42; sp[[SUP:3]] with one lone pair; pyramidal\nSo, this pair is also isoelectronic and isostructural.\n\nOptions A and D are both correct."
  ],
  [
    "Main axis of a diatomic molecule is z, molecular orbital p[[SUB:x]] and p[[SUB:y]] overlap to form which of the following orbitals.",
    [
      "$\\pi$ molecular orbital",
      "$\\sigma$ molecular orbital",
      "$\\delta$ molecular orbital",
      "No bond will form"
    ],
    1,
    "AIPMT 2001 · Valence Bond Theory",
    "Official AIPMT 2001 Answer Key: Multiple correct options (A & D).\n\nTaking z as the internuclear axis, the p[[SUB:x]] and p[[SUB:y]] orbitals are perpendicular to it, so each can overlap only sidewise. p[[SUB:x]] of one atom overlaps with p[[SUB:x]] of the other, and p[[SUB:y]] with p[[SUB:y]], each giving a $\\pi$ molecular orbital. This is option A, if the question means these two types of p orbital.\nRead literally, a p[[SUB:x]] orbital on one atom and a p[[SUB:y]] orbital on the other are perpendicular and have zero net overlap, so no bond forms. This is option D. Both options are accepted here."
  ]
];

export const chem04Pyqs: Question[] = buildChapterPyqs('chem-ch4', RAW_PYQS);
