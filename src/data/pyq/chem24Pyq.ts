import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "$\\text{ In the following reaction sequence, }\\mathrm{X}\\text{ and }\\ \\mathrm{Z}\\text{ respectively are : }$\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_ab773e3df1b2.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_cb3fbb48da77.webp]]",
      "$\\mathrm{X}=\\mathrm{POCl}_{3}\\ ;\\mathrm{Z}=\\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ -\\mathrm{Br}$",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_eff964b73b51.webp]]",
      "$\\mathrm{X}=\\mathrm{H}_{3}\\ \\mathrm{PO}_{3}\\ ;\\mathrm{Z}=\\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ -\\mathrm{Br}$"
    ],
    2,
    "NEET 2026 · Haloalkanes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_4ccc68b87bf2.webp]]\n$\\text{ }So,\\mathrm{X}=\\mathrm{POCl}_{3}\\mathrm{Z}=\\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{Br}$"
  ],
  [
    "The major product $\\mathrm{C}$ in the below mentioned reaction is:\n$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{Br}\\ \\overset{\\text{ alc. }\\mathrm{KOH}}{\\underset{\\Delta }{\\rightarrow \\leftarrow }}\\ \\mathrm{A}\\overset{\\mathrm{HBr}}{\\rightarrow \\leftarrow }\\ \\mathrm{B}\\overset{\\text{ aq. }\\mathrm{KOH}}{\\underset{\\Delta }{\\rightarrow \\leftarrow }}\\ \\mathrm{C}$",
    [
      "Propan-1-ol",
      "Propan-2-ol",
      "Propane",
      "Propyne"
    ],
    2,
    "NEET 2024 (Re-Examination) · Haloalkanes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_9051441e75df.webp]]"
  ],
  [
    "The following reaction method\n\nis not suitable for the preparation of the corresponding haloarene products, due to high reactivity of halogen, when X is :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2024-re-examination_q144_1.webp]]",
    [
      "F",
      "I",
      "Cl",
      "Br"
    ],
    1,
    "NEET 2024 (Re-Examination) · Haloarenes",
    "$\\bullet$ Aryl chlorides and bromides can easily be prepared by electrophilic substitution of arenes (toluene)\nwith Cl${}_{2}$ and Br${}_{2}$ respectively in the presence of Lewis acid catalyst (Fe in dark).\n$\\bullet$ Reaction with I${}_{2}$ is reversible and requires the presence of oxidising agent.\n$\\bullet$ Corresponding fluoroarene is not prepared by this method due to high reactivity of fluorine. Hence, ‘X’ is F."
  ],
  [
    "The compound that will undergo S[[SUB:N]]1 reaction with the fastest rate is",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_c18ae9101ea5.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_601e9776fb26.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_70723290bcec.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_0ebacc18079b.webp]]"
    ],
    4,
    "NEET 2024 · Haloalkanes",
    "Reactivity towards $\\mathrm{S}_{\\mathrm{N}}1$ depends upon stability of carbocation.\nOrder of stability is\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_09be04e6cc7e.webp]]"
  ],
  [
    "Which amongst the following reactions of alkyl halides produces isonitrile as a major product?\n(A) $\\mathrm{R}-\\mathrm{X}+\\mathrm{HCN}\\ \\rightarrow$\n(B) $\\mathrm{R}-\\mathrm{X}+\\mathrm{AgCN}\\ \\rightarrow$\n(C) $\\mathrm{R}-\\mathrm{X}+\\mathrm{KCN}\\ \\rightarrow$\n(D) $\\mathrm{R}-\\mathrm{X}+\\mathrm{NaCN}\\ \\overset{\\mathrm{H}_{2}\\mathrm{O}}{\\underset{\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{OH}}{\\longrightarrow }}$\nChoose the most appropriate answer from the options given below:",
    [
      "(D) only",
      "(C) and (D) only",
      "(B) only",
      "(A) and (B) only"
    ],
    3,
    "NEET 2023 Manipur · Haloalkanes",
    "$[\\mathrm{B}]\\mathrm{R}-\\mathrm{X}+\\mathrm{Ag}\\ -\\mathrm{C}\\equiv \\mathrm{N}\\rightarrow \\ \\mathrm{R}-\\mathrm{NC}$ Isonitrile"
  ],
  [
    "The correct order for the rate of $\\alpha ,\\beta$-dehydrohalogenation for the following compounds is _________.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023-manipur_q109_1.webp]]",
    [
      "(i) < (ii) < (iii)",
      "(ii) < (i) < (iii)",
      "(iii) < (ii) < (i)",
      "(ii) < (iii) < (i)"
    ],
    4,
    "NEET 2023 Manipur · Haloalkanes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_4ede171456a8.webp]]\n\nRate of Dehydrohalogenation : II < III < I"
  ],
  [
    "Identify 'X' in the following reaction.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023-manipur_q119_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023-manipur_q119_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023-manipur_q119_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023-manipur_q119_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023-manipur_q119_5.webp]]"
    ],
    1,
    "NEET 2023 Manipur · Haloarenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_07ef93fb8a9b.webp]]"
  ],
  [
    "The given compound\n\nis an example of _________.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2023_q106_1.webp]]",
    [
      "aryl halide",
      "allylic halide",
      "vinylic halide",
      "benzylic halide"
    ],
    2,
    "NEET 2023 · Haloarenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_af1a50299e57.webp]]"
  ],
  [
    "Predict the order of reactivity of the following four isomers towards S[[SUB:N]]2 reaction.\n(I) CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]CH[[SUB:2]]Cl\n(II) CH[[SUB:3]]CH[[SUB:2]]CH(Cl)CH[[SUB:3]]\n(III) (CH[[SUB:3]])[[SUB:2]]CHCH[[SUB:2]]Cl\n(IV) (CH[[SUB:3]])[[SUB:3]]CCl",
    [
      "(IV) > (II) > (III) > (I)",
      "(IV) > (III) > (II) > (I)",
      "(I) > (II) > (III) > (IV)",
      "(I) > (III) > (II) > (IV)"
    ],
    4,
    "NEET 2022 Phase 2 · Haloalkanes",
    "$\\bullet$ Lesser the steric hinderance on halide carbon, more will be the reactivity of alkyl halide towards S[[SUB:N]]2 reaction.\n$\\bullet$ So correct order towards S[[SUB:N]]2 reactivity is :\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_0c4d91f3f3fa.webp]]"
  ],
  [
    "The major product of the following chemical reaction is :\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q090_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q090_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q090_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q090_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2021_q090_5.webp]]"
    ],
    1,
    "NEET 2021 · Haloalkanes",
    "Addition of HBr to an alkene in presence of a peroxide (benzoyl peroxide [(C[[SUB:6]]H[[SUB:5]]CO)[[SUB:2]]O[[SUB:2]]] gives an anti-Markownikoff’s product. Anti-Markownikoff’s rule states that hydrogen is added to a more substituted carbon atom of an unsymmetrical alkene.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_1bda98d66432.webp]]"
  ],
  [
    "The major product formed in dehydrohalogenation reaction of 2-Bromo pentane is Pent-2-ene. This product formation is based on?",
    [
      "Huckel's Rule",
      "Saytzeff's Rule",
      "Hund's Rule",
      "Hofmann Rule"
    ],
    2,
    "NEET 2021 · Haloalkanes",
    "Major product formed in dehydrohalogenation reaction of 2-bromopentane is pent-2-ene because according to Saytzeff's Rule, in dehydrohalogenation reactions, the preferred product is that alkene which has greater number of alkyl group(s) attached to the doubly bonded carbon atoms.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_2ce1fa65d560.webp]]"
  ],
  [
    "Which of the following will NOT undergo $\\mathrm{S}_{\\mathrm{N}}1$ reaction with $\\mathrm{O}-\\mathrm{H}$ ?\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-2_q094_1.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2020-phase-2_q094_2.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_dd40151b5880.webp]]",
      "$\\mathrm{CH}_{2}=\\mathrm{CH}\\ -\\mathrm{CH}_{2}\\ \\mathrm{Cl}$",
      "$(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{CCl}$",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_6b4fd572340b.webp]]"
    ],
    4,
    "NEET 2020 Phase 2 · Haloalkanes",
    "$\\mathrm{S}_{\\mathrm{N}}1$ goes through a carbocation, so it needs a stable carbocation.\nBenzyl chloride and allyl chloride give resonance-stabilised benzyl and allyl cations; $(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{CCl}$ gives a stable 3° carbocation. All three undergo $\\mathrm{S}_{\\mathrm{N}}1$.\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{Cl}$ would give a primary carbocation that is not conjugated with the ring (it is one carbon away), so it does not react by $\\mathrm{S}_{\\mathrm{N}}1$."
  ],
  [
    "Which of the following alkane cannot be made in good yield by Wurtz reaction?",
    [
      "2, 3-Dimethylbutane",
      "n-Heptane",
      "n-Butane",
      "n-Hexane"
    ],
    2,
    "NEET 2020 Phase 1 · Haloalkanes",
    "Wurtz reaction is used to prepare symmetrical alkanes like\n\nR[[SUB:1]]$-$\nX + 2Na + X$-$\nR[[SUB:2]]$\\overset{Dryether}{\\longrightarrow }$\n\nR[[SUB:1]]$-$R[[SUB:1]] + R[[SUB:1]]$-$\nR[[SUB:2]] + R[[SUB:2]]$-$\nR[[SUB:2]] + 2NaX\n\nUsing Wurtz reaction, n-Heptane can not be produced in good production because it is unsymmetrical alkane."
  ],
  [
    "Elimination reaction of 2-Bromo-pentane to form pent-2-ene is :\n(A) $\\beta$-Elimination reaction\n(B) Follows Zaitsev rule\n(C) Dehydrohalogenation reaction\n(D) Dehydration reaction",
    [
      "(A), (C), (D)",
      "(B), (C), (D)",
      "(A), (B), (D)",
      "(A), (B), (C)"
    ],
    4,
    "NEET 2020 Phase 1 · Haloalkanes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_d9e5b0d757b5.webp]]\n\nSince $\\beta$-hydrogen is abstracted it is $\\beta$-elimination.\nSince more substituted alkene is formed (stable and major product), it follows Zaitsev's rule or Saytzev's rule.\nSince H and Br are removed, it is dehydrohalogenation."
  ],
  [
    "The hydrolysis reaction that takes place at the slowest rate, among the following is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2019-odisha_q100_1.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2019-odisha_q100_2.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_d190bf0cb2d8.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_62c168621c07.webp]]",
      "$\\mathrm{H}_{3}\\mathrm{C}-\\mathrm{CH}_{2}\\ -\\mathrm{Cl}\\ \\overset{\\mathrm{aq}.\\text{ }\\mathrm{NaOH}}{\\rightarrow \\leftarrow }\\ \\mathrm{H}_{3}\\ \\mathrm{C}-\\mathrm{CH}_{2}\\ -\\mathrm{OH}$",
      "$\\mathrm{H}_{2}\\mathrm{C}=\\mathrm{CH}\\ -\\mathrm{CH}_{2}\\ \\mathrm{Cl}\\ \\overset{\\mathrm{aq}.\\text{ }\\mathrm{NaOH}}{\\rightarrow \\leftarrow }\\ \\mathrm{H}_{2}\\ \\mathrm{C}=\\mathrm{CH}\\ -\\mathrm{CH}_{2}\\ \\mathrm{OH}$"
    ],
    2,
    "NEET 2019 (Odisha) · Haloarenes",
    "Option 2 is an aryl halide (2-chlorotoluene). Resonance of the Cl lone pair with the ring gives the C–Cl bond partial double-bond character, and the $\\mathrm{sp}^{2}$ carbon holds it more tightly.\nThe phenyl cation is unstable and the ring blocks backside attack, so neither $\\mathrm{S}_{\\mathrm{N}}1$ nor $\\mathrm{S}_{\\mathrm{N}}2$ occurs easily; replacement of Cl by OH needs about 623 K and high pressure.\nBenzyl chloride (option 1) and allyl chloride (option 4) hydrolyse fastest through resonance-stabilised carbocations, and ethyl chloride (option 3) is an ordinary primary alkyl halide.\nSo the hydrolysis in option 2 is the slowest."
  ],
  [
    "The compound C[[SUB:7]]H[[SUB:8]]\nundergoes the following\nreactions :\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_a1a01c41d397.webp]]\n\nThe product ‘C’ is",
    [
      "m–bromotoluene",
      "o–bromotoluene",
      "3–bromo–2,4,6–trichlorotoluene",
      "p–bromotoluene"
    ],
    1,
    "NEET 2018 · Haloarenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_86a07c03cadb.webp]]"
  ],
  [
    "Identify $A$ and predict the type of reaction.\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2017_q095_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2017_q095_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2017_q095_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2017_q095_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/neet-2017_q095_5.webp]]"
    ],
    4,
    "NEET 2017 · Haloarenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_d693bcbe9da7.webp]]\n\nm-Bromoanisole gives only the respective\nmeta substituted aniline. This is a substitution\nreaction which goes by an elimination-addition\npathway."
  ],
  [
    "Consider the reaction,\n\nCH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]Br + NaCN $\\rightarrow$ CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]CN + NaBr\n\nThis reaction will be the fastest in",
    [
      "ethanol",
      "methanol",
      "N, N' -dimethylformamide (DMF)",
      "Water"
    ],
    3,
    "NEET 2016 Phase 2 · Haloalkanes",
    "The reaction,\n\nCH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]Br + NaCN $\\rightarrow$ CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]CN + NaBr\n\nfollows S[[SUB:N]]2 mechanism which is favoured by polar aprotic solvent i.e., N, N'–dimethylformamide (DMF)."
  ],
  [
    "In an S[[SUB:N]]1 reaction on chiral centers, there is",
    [
      "inversion more than retention leading to partial racemisation",
      "100% retention",
      "100% inversion",
      "100% racemisation"
    ],
    1,
    "AIPMT 2015 · Haloalkanes",
    "In case of optically active alkyl halides,\nS[[SUB:N]]1 reaction is accompanied by racemisation. The\ncarbocation formed in the slow step being sp[[SUP:2]]\nhybridised is planar and attack of nucleophile may\ntake place from either side resulting in a mixture of\nproducts, one having the same configuration and\nother having inverted configuration.\n\nThe isomer corresponding to inversion is present\nin slight excess because S[[SUB:N]]1 also depends upon\nthe degree of shielding of the front side of the\nreacting carbon."
  ],
  [
    "The reaction of C[[SUB:6]]H[[SUB:5]]CH $=$ CHCH[[SUB:3]] with HBr produces",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_ccfba1803446.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_54d188bd9e99.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_830e2d71008a.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_a14aea89f086.webp]]"
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Haloarenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_8ac1b29b23cb.webp]]"
  ],
  [
    "Which of the following compounds will undergo racemisation when solution of KOH hydrolyses?\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2014_q101_1.webp]]",
    [
      "(i) and (ii)",
      "(ii) and (iv)",
      "(iv)",
      "(i) and (iv)"
    ],
    3,
    "AIPMT 2014 · Haloalkanes",
    "Out of the given four compounds only (iv)\ncompound is chiral and hence only this\ncompound will undergo racemisation."
  ],
  [
    "In the replacement reaction\n\nThe reaction will be most favourable if M happens to be\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2012-mains_q061_1.webp]]",
    [
      "Na",
      "K",
      "Rb",
      "Li"
    ],
    3,
    "AIPMT 2012 Mains · Haloalkanes",
    "Tertiary alkyl halides show S[[SUB:N]]1\nmechanism\nto the greater extent. In the given reaction negative\nion will attack on carbocation. Thus, greater the\ntendency of ionization (greater ionic character in\nM-F bond) more favourable will be reaction. In the\ngiven options Rb-F is most ionic and hence it will be\nmost favourable for S[[SUB:N]]1\nmechanism."
  ],
  [
    "Which of the following compounds undergoes nucleophilic substitution reaction most easily?",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-mains_q060_1.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-mains_q060_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-mains_q060_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-mains_q060_4.webp]]"
    ],
    1,
    "AIPMT 2011 Mains · Haloarenes",
    "Electron withdrawing group like -NO[[SUB:2]] facilitates nucleophilic substitution reaction in chlorobenzene."
  ],
  [
    "Consider the reactions.\n\nThe mechanisms of reactions (i) and (ii) are respectively\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2011-mains_q062_1.webp]]",
    [
      "S[[SUB:N]]1 and S[[SUB:N]]2",
      "S[[SUB:N]]1 and S[[SUB:N]]1",
      "S[[SUB:N]]2 and S[[SUB:N]]2",
      "S[[SUB:N]]2 and S[[SUB:N]]1"
    ],
    3,
    "AIPMT 2011 Mains · Haloalkanes",
    "These reactions are purely S[[SUB:N]]2\nreactions as in\nreaction (i) and (ii) no rearrangement takes\nplace (rearrangement occurs in S[[SUB:N]]1\nmechanism).\nSimple substitution of nucleophile takes place."
  ],
  [
    "In the following reaction\n\nthe product 'X' is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2014_q108_1.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2014_q108_2.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2014_q108_3.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2014_q108_4.webp]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2014_q108_5.webp]]"
    ],
    3,
    "AIPMT 2010 Mains · Haloarenes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_0b1147e3c271.webp]]"
  ],
  [
    "Which one is most reactive towards S[[SUB:N]]1 reaction?",
    [
      "C[[SUB:6]]H[[SUB:5]]CH(C[[SUB:6]]H[[SUB:5]])Br",
      "C[[SUB:6]]H[[SUB:5]]CH(CH[[SUB:3]])Br",
      "C[[SUB:6]]H[[SUB:5]]C(CH[[SUB:3]])(C[[SUB:6]]H[[SUB:5]])Br",
      "C[[SUB:6]]H[[SUB:5]]CH[[SUB:2]]Br"
    ],
    3,
    "AIPMT 2010 Prelims · Haloalkanes",
    "S[[SUB:N]]1 reactions involve the formation of\ncarbocations, hence higher the stability of\nintermediate carbocation, more will be reactivity\nof the parent alkyl halide. The tertiary carbocation\nformed from (c) is stabilized by two phenyl groups\nand one methyl group, hence most stable."
  ],
  [
    "The correct order of increasing reactivity of\n\nC$-$X bond towards nucleophile in the following compounds is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2010-prelims_q112_1.webp]]",
    [
      "I < II < IV < III",
      "II < III < I < IV",
      "IV < III < I < II",
      "III < II < I < IV"
    ],
    1,
    "AIPMT 2010 Prelims · Haloarenes",
    "The order of reactivity is dependent on the\nstability of the intermediate carbocation formed by\ncleavage of C—X bond. The 3° carbocation formed\nin III will be more stable than its 2° homologue (IV)\nwhich in turn will be more stable than arenium\nion (I). Moreover, the aryl halide has a double\nbond character in the C—X bond which makes\nthe cleavage more difficult. On other hand II will\nbe more reactive than I due to presence of electron\nwithdrawing —NO[[SUB:2]] group. C—X bond becomes\nweak and undergoes nucleophilic substitution\nreaction\n\nSo Correct order is I < II < IV < III."
  ],
  [
    "Which of the following reactions is an example of nucleophilic substitution reaction?",
    [
      "2RX + 2Na $\\rightarrow$ R $-$ R + 2NaX",
      "RX + H[[SUB:2]] $\\rightarrow$ RH + HX",
      "RX + Mg $\\rightarrow$ RMgX",
      "RX + KOH $\\rightarrow$ ROH + KX"
    ],
    4,
    "AIPMT 2009 · Haloalkanes",
    "In nucleophilic substitution, a nucleophile\nprovides an electron pair to the substrate and\nthe leaving group departs with an electron pair."
  ],
  [
    "In a S[[SUB:N]]2 substitution reaction of the type\n\nR $-$ Br + Cl[[SUP:$-$]] $\\overset{DMF}{\\longrightarrow }$ R$-$Cl + Br[[SUP:$-$]]\n\nwhich one of the following has the highest relative rate?",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_cfb83727957e.webp]]",
      "CH[[SUB:3]]CH[[SUB:2]]Br",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]Br",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_690514be5391.webp]]"
    ],
    2,
    "AIPMT 2008 · Haloalkanes",
    "S[[SUB:N]]2 mechanism is followed in case of\nprimary and secondary halides i.e., S[[SUB:N]]2 reaction\nis favoured by small groups on the carbon atom\nattached to halogens so\n\nCH[[SUB:3]]\n– X > R – CH[[SUB:2]]\n– X > R[[SUB:2]]CH – X > R[[SUB:3]]C – X"
  ],
  [
    "CH[[SUB:3]] $-$ CHCl $-$ CH[[SUB:2]] $-$ CH[[SUB:3]] has a chiral centre. Which one of the following represents its R-configuration?",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_4cdb7ce8ea36.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_34cedbdb495a.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_d6765551698b.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_ecaadf99e711.webp]]"
    ],
    2,
    "AIPMT 2007 · Haloalkanes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_4c5323d080a8.webp]]"
  ],
  [
    "Which of the following is not chiral?",
    [
      "2-Hydroxypropanoic acid",
      "2-Butanol",
      "2,3-Dibromopentane",
      "3-Bromopentane"
    ],
    4,
    "AIPMT 2006 · Haloalkanes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_bc4adec075d7.webp]]\n\nDue to absence of asymmetric carbon atom."
  ],
  [
    "Which of the following undergoes nucleophilic substitution exclusively by S[[SUB:N]]1 mechanism?",
    [
      "Ethyl chloride",
      "Isopropyl chloride",
      "Chlorobenzene",
      "Benzyl chloride"
    ],
    4,
    "AIPMT 2005 · Haloalkanes",
    "S[[SUB:N]]1 reaction is favoured by heavy groups\non the carbon atom attached to halogen i.e\n\nBenzyl > allyl > tertiary >\nsecondary > primary alkyl halides"
  ],
  [
    "Which of the following is least reactive in a nucleophilic substitution reaction?",
    [
      "(CH[[SUB:3]])[[SUB:3]]C $-$ Cl",
      "CH[[SUB:2]]$=$CHCl",
      "CH[[SUB:3]]CH[[SUB:2]]Cl",
      "CH[[SUB:2]]$=$CHCH[[SUB:2]]Cl"
    ],
    2,
    "AIPMT 2004 · Haloalkanes",
    "Chlorine of vinyl chloride (CH[[SUB:2]]=CHCl) is\nnon-reactive in substitution reaction because it shows\nthe following resonating structure due to +M effect\nof –Cl atom.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_09263e90d76d.webp]]\n\nIn second Cl–atom has positive charge and partial\ndouble bond character with C of vinyl group, so it\nis more tightly attracted towards the nucleus and it\ndoes not get replaced by nucleophile in nucleophilic\nsubstitution reaction."
  ],
  [
    "Reactivity order of halides for dehydrologenation is",
    [
      "$R-F>R-Cl>R-Br>R-\\mathrm{I}$",
      "$R-\\mathrm{I}>R-Br>R-Cl>R-F$",
      "$R-\\mathrm{I}>R-Cl>R-Br>R-F$",
      "$R-F>R-\\mathrm{I}>R-Br>R-Cl$"
    ],
    2,
    "AIPMT 2002 · Haloalkanes",
    "atomic radii order :\n\nI > Br > Cl > F\n\nF, Cl, Br, I belongs to the same group orderly. Atomic radii go on increasing as the nuclear charge increases from top to bottom in a group. The decreasing order of bond length C – I > C – Br > C – Cl > C – F. The order of bond dissociation energy\n\nR – F > R – Cl > R – Br > R – I. During dehydrohalogenation C – I bond breaks more easily than C – F bond.So reactivity order of halides\n\n$R-\\mathrm{I}>R-Br>R-Cl>R-F$"
  ],
  [
    "Z in the above reaction sequence is\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2002_q113_1.webp]]",
    [
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]NHCOCH[[SUB:3]]",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]NH[[SUB:2]]",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]CONHCH[[SUB:3]]",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]CONHCOCH[[SUB:3]]"
    ],
    1,
    "AIPMT 2002 · Haloalkanes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_5e7792bb82d3.webp]]"
  ],
  [
    "An organic compound A(C[[SUB:4]]H[[SUB:9]]Cl) on reaction with Na/diethyl ether gives a hydrocarbon which on monochlorination gives only one chloro derivative then, A is",
    [
      "t-butyl chloride",
      "s-butyl chloride",
      "iso-butyl chloride",
      "n-butyl chloride"
    ],
    1,
    "AIPMT 2001 · Haloalkanes",
    "2C[[SUB:4]]H[[SUB:9]]Cl+2Na $\\overset{Dryether}{\\longrightarrow }$ C[[SUB:4]]H[[SUB:9]] - C[[SUB:4]]H[[SUB:9]] + 2NaCl\n\nIn C[[SUB:4]]H[[SUB:9]] - C[[SUB:4]]H[[SUB:9]] i.e., (H[[SUB:3]]C)[[SUB:3]]C—C(CH[[SUB:3]])[[SUB:3]] there are primary hydrogens only.\n\nThus, only one chloro derivative is possible.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_b1c6c30ff6af.webp]]"
  ],
  [
    "obtained by chlorination of n-butane will be\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-2001_q107_1.webp]]",
    [
      "meso form",
      "racemic mixture",
      "d-form",
      "$l$-form"
    ],
    2,
    "AIPMT 2001 · Haloalkanes",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_560da67796a9.webp]]\n\nChlorination of n-butane takes place via free\nradical formation."
  ],
  [
    "Gammexane is",
    [
      "chlorobenzene",
      "benzyl chloride",
      "bromobenzene",
      "benzene hexachloride"
    ],
    4,
    "AIPMT 1999 · Some Important Polyhalogens Compounds",
    "Gammexane (lindane) is the $\\gamma$-isomer of benzene hexachloride (BHC), $\\mathrm{C}_{6}\\mathrm{H}_{6}\\ \\mathrm{Cl}_{6}$ (1,2,3,4,5,6-hexachlorocyclohexane).\nIt is made by adding chlorine to benzene in sunlight and is used as an insecticide."
  ],
  [
    "2-bromopentane is heated with potassium ethoxide in ethanol. The major product obtained is",
    [
      "2-ethoxypentane",
      "pentene-1",
      "trans-pentene-2",
      "cis-pentene-2"
    ],
    3,
    "AIPMT 1998 · Haloalkanes",
    "A strong base ($\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\bar{\\mathrm{O}}$) in ethanol on heating causes β-elimination (dehydrohalogenation) rather than substitution.\nBy Saytzeff's rule the more substituted alkene, pent-2-ene, is the major product (not pent-1-ene).\nOf the two pent-2-enes, the trans isomer is more stable (less steric strain) and is formed in larger amount.\n$\\mathrm{CH}_{3}\\mathrm{CHBrCH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{3}\\ \\overset{\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{OK}\\ ,\\text{ }\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{CH}_{3}\\ \\mathrm{CH}\\ =\\mathrm{CHCH}_{2}\\ \\mathrm{CH}_{3}$ (mainly trans)"
  ],
  [
    "The following reaction is described as\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1997_q083_1.webp]]",
    [
      "$\\mathrm{S}_{\\mathrm{N}}2$",
      "$\\mathrm{S}_{\\mathrm{N}}0$",
      "$\\mathrm{S}_{\\mathrm{E}}2$",
      "$\\mathrm{S}_{\\mathrm{N}}1$"
    ],
    1,
    "AIPMT 1997 · Haloalkanes",
    "The nucleophile $\\bar{\\mathrm{OH}}$ replaces $\\bar{\\mathrm{Br}}$ on the secondary carbon of 2-bromooctane, so this is nucleophilic substitution.\nIn the product the OH group is on the side opposite to where Br was, and the other three groups have turned over like an umbrella: the configuration is inverted (Walden inversion).\nComplete inversion through a one-step backside attack is characteristic of the $\\mathrm{S}_{\\mathrm{N}}2$ mechanism; an $\\mathrm{S}_{\\mathrm{N}}1$ reaction would give racemisation."
  ],
  [
    "The alkyl halide is converted into an alcohol by",
    [
      "elimination",
      "dehydrohalogenation",
      "addition",
      "substitution."
    ],
    4,
    "AIPMT 1997 · Haloalkanes",
    "With aqueous KOH (or moist $\\mathrm{Ag}_{2}\\mathrm{O}$) the $\\bar{\\mathrm{OH}}$ ion takes the place of the halogen:\n$\\mathrm{R}-\\mathrm{X}+\\bar{\\mathrm{OH}}\\ \\rightarrow \\ \\mathrm{R}-\\mathrm{OH}\\ +\\bar{\\mathrm{X}}$\nOne group (X) is replaced by another (OH), so this is a nucleophilic substitution.\nElimination (dehydrohalogenation, with alcoholic KOH) would give an alkene, not an alcohol."
  ],
  [
    "Replacement of Cl of chlorobenzene to give phenol requires drastic conditions. But chlorine of 2,4-dinitrochlorobenzene is readily replaced because",
    [
      "$\\mathrm{NO}_{2}$ donates $\\bar{e}$ at meta position",
      "$\\mathrm{NO}_{2}$ withdraws $\\bar{e}$ from ortho/para positions",
      "$\\mathrm{NO}_{2}$ make ring electron rich at ortho and para",
      "$\\mathrm{NO}_{2}$ withdraws $\\bar{e}$ from meta position."
    ],
    2,
    "AIPMT 1997 · Haloarenes",
    "The substitution goes by addition–elimination: $\\bar{\\mathrm{OH}}$ first adds to the carbon carrying Cl, giving a negatively charged intermediate (Meisenheimer complex).\nThe negative charge of this intermediate sits on the carbons ortho and para to the attacked carbon.\n$\\mathrm{NO}_{2}$ groups at positions 2 and 4 withdraw electrons from exactly these positions (−R, −I) and spread the charge onto their oxygen atoms, stabilising the intermediate.\nSo the reaction is fast; chlorobenzene has no such stabilisation and needs about 623 K and high pressure."
  ],
  [
    "Grignard reagent is prepared by the reaction between",
    [
      "magnesium and alkane",
      "magnesium and aromatic hydrocarbon",
      "zinc and alkyl halide",
      "magnesium and alkyl halide."
    ],
    4,
    "AIPMT 1994 · Haloalkanes",
    "A Grignard reagent is an alkylmagnesium halide, RMgX.\nIt is made by treating an alkyl halide with magnesium turnings in dry ether:\n$\\mathrm{R}-\\mathrm{X}+\\mathrm{Mg}\\ \\overset{\\text{dry ether}}{\\rightarrow \\leftarrow }\\ \\mathrm{RMgX}$\nZinc with alkyl halides gives organozinc compounds (Frankland's reagent), not Grignard reagents."
  ],
  [
    "Reaction of t-butyl bromide with sodium methoxide produces",
    [
      "sodium t-butoxide",
      "t-butyl methyl ether",
      "isobutane",
      "isobutylene."
    ],
    4,
    "AIPMT 1994 · Haloalkanes",
    "$(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{C}-\\mathrm{Br}$ is a 3° halide: its crowded carbon blocks $S_{N}2$ attack, while $\\mathrm{CH}_{3}\\bar{\\mathrm{O}}$ is a strong base.\nThe base therefore removes a β-hydrogen and elimination (E2) takes place.\n$(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{CBr}\\ +\\mathrm{CH}_{3}\\ \\mathrm{ONa}\\ \\rightarrow \\ (\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}=\\mathrm{CH}_{2}\\ +\\mathrm{CH}_{3}\\ \\mathrm{OH}\\ +\\mathrm{NaBr}$\nThe product is isobutylene (2-methylpropene); the ether would need $(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{CONa}$ with $\\mathrm{CH}_{3}\\mathrm{Br}$."
  ],
  [
    "When chlorine is passed through propene at 400°C, which of the following is formed?",
    [
      "PVC",
      "Allyl chloride",
      "Propyl chloride",
      "1, 2-Dichloroethane"
    ],
    2,
    "AIPMT 1993 · Haloalkanes",
    "At room temperature $\\mathrm{Cl}_{2}$ adds across the C=C bond, but at high temperature (about 400–500 °C) free-radical substitution at the allylic carbon takes over.\nThe allylic C–H bond is weak because the allyl radical formed is stabilised by resonance.\n$\\mathrm{CH}_{3}-\\mathrm{CH}\\ =\\mathrm{CH}_{2}\\ +\\mathrm{Cl}_{2}\\ \\overset{400^{\\circ }\\mathrm{C}}{\\rightarrow \\leftarrow }\\ \\mathrm{ClCH}_{2}\\ -\\mathrm{CH}\\ =\\mathrm{CH}_{2}\\ +\\mathrm{HCl}$\nThe product is allyl chloride (3-chloropropene)."
  ],
  [
    "Chlorobenzene reacts with Mg in dry ether to give a compound ($A$) which further reacts with ethanol to yield",
    [
      "phenol",
      "benzene",
      "ethyl benzene",
      "phenyl ether."
    ],
    2,
    "AIPMT 1993 · Haloarenes",
    "$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{Cl}\\ +\\mathrm{Mg}\\ \\overset{\\text{dry ether}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{MgCl}$ ($A$, phenylmagnesium chloride)\nThe carbon bonded to Mg behaves as $\\mathrm{C}_{6}\\mathrm{H}_{5}^{-}$, a very strong base, and takes the acidic O–H proton of ethanol.\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{MgCl}\\ +\\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ \\mathrm{OH}\\ \\rightarrow \\ \\mathrm{C}_{6}\\ \\mathrm{H}_{6}\\ +\\mathrm{Mg}\\ (\\mathrm{OC}_{2}\\ \\mathrm{H}_{5}\\ )\\mathrm{Cl}$\nSo the product is benzene."
  ],
  [
    "Industrial preparation of chloroform employs acetone and",
    [
      "phosgene",
      "calcium hypochlorite",
      "chlorine gas",
      "sodium chloride."
    ],
    2,
    "AIPMT 1993 · Some Important Polyhalogens Compounds",
    "Chloroform is made by distilling acetone (or ethanol) with bleaching powder, whose active part is calcium hypochlorite, $\\mathrm{Ca}(\\mathrm{OCl}\\ )_{2}$.\nThis is a haloform reaction: $\\bar{\\mathrm{OCl}}$ chlorinates the $\\mathrm{CH}_{3}$ group next to C=O, and the trichloro ketone is then cleaved by the base.\n$2\\mathrm{CH}_{3}\\ \\mathrm{COCH}_{3}\\ +3\\mathrm{Ca}\\ (\\mathrm{OCl}\\ )_{2}\\ \\rightarrow \\ 2\\mathrm{CHCl}_{3}\\ +(\\mathrm{CH}_{3}\\ \\mathrm{COO}\\ )_{2}\\mathrm{Ca}\\ +2\\mathrm{Ca}\\ (\\mathrm{OH}\\ )_{2}$"
  ],
  [
    "Which chloro derivative of benzene among the following would undergo hydrolysis most readily with aqueous sodium hydroxide to furnish the corresponding hydroxy derivative?\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1989_q082_1.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1989_q082_2.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/aipmt-1989_q082_3.webp]]",
    [
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_68a97059af9a.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_a79e8904711c.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_9b57897bde65.webp]]",
      "$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{Cl}$"
    ],
    1,
    "AIPMT 1989 · Haloarenes",
    "Aryl chlorides are hydrolysed by $\\bar{\\mathrm{OH}}$ through an addition–elimination path; electron-withdrawing groups at the ortho and para positions stabilise the anionic intermediate and speed up the reaction.\nOption 1 (2,4,6-trinitrochlorobenzene) has $-\\mathrm{NO}_{2}$ groups at both ortho positions and the para position, so it is hydrolysed even on warming with water.\nOption 2 (one para $-\\mathrm{NO}_{2}$) needs aqueous NaOH at about 443 K, and chlorobenzene needs about 623 K and high pressure.\nOption 3 carries $-\\mathrm{NMe}_{2}$, an electron-donating group, which makes the substitution even harder."
  ],
  [
    "Phosgene is a common name for",
    [
      "phosphoryl chloride",
      "thionyl chloride",
      "carbon dioxide and phosphine",
      "carbonyl chloride."
    ],
    4,
    "AIPMT 1988 · Some Important Polyhalogens Compounds",
    "Phosgene is $\\mathrm{COCl}_{2}$, carbonyl chloride, a very poisonous gas.\nIt forms when chloroform is slowly oxidised by air in light: $2\\mathrm{CHCl}_{3}\\ +\\mathrm{O}_{2}\\ \\overset{\\mathrm{light}}{\\rightarrow \\leftarrow }\\ 2\\mathrm{COCl}_{2}\\ +2\\mathrm{HCl}$; hence chloroform is stored in dark, completely filled bottles.\nPhosphoryl chloride is $\\mathrm{POCl}_{3}$ and thionyl chloride is $\\mathrm{SOCl}_{2}$."
  ],
  [
    "Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A) :\n\nundergoes $S_{N}2$ reaction faster than\n\nReason (R) : Iodine is a better leaving group because of its large size.\nIn the light of the above statements, choose the correct answer from the options given below:\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q098_1.webp]]\n\n[[IMG:/assets/pyq-diagrams/neet-chem/neet-2025_q098_2.webp]]",
    [
      "$\\mathbf{A}$ is true but $\\mathbf{R}$ is false",
      "$\\mathbf{A}$ is false but $\\mathbf{R}$ is true",
      "Both $\\mathbf{A}$ and $\\mathbf{R}$ are true and $\\mathbf{R}$ is the correct explanation of $\\mathbf{A}$",
      "Both $\\mathbf{A}$ and $\\mathbf{R}$ are true but $\\mathbf{R}$ is not the correct explanation of $\\mathbf{A}$"
    ],
    3,
    "NEET 2025 · Haloalkanes",
    "Rate of $S_{N}2$ reaction of\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_4607e007316d.webp]]\nis faster than\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_f9ba285b88f6.webp]]\n\nBecause iodine is a good leaving group due to large size of iodine. Which stabilises the $\\bar{\\mathrm{I}}$ion."
  ]
];

export const chem24Pyqs: Question[] = buildChapterPyqs('chem-ch24', RAW_PYQS);
