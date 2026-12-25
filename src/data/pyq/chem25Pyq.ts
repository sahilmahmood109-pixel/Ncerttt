import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "Arrange the following compounds in the increasing order of polarity\nA. $\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{OCH}_{2}\\ \\mathrm{CH}_{3}$\nB. $\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{OH}$\nC. $\\mathrm{CH}_{3}\\mathrm{COCH}_{3}$\nD. $\\mathrm{CH}_{3}\\mathrm{COOH}$\nChoose the correct answer from the options given below.",
    [
      "$\\mathrm{A}<\\mathrm{C}<\\mathrm{B}<\\mathrm{D}$",
      "$\\mathrm{A}<\\mathrm{B}<\\mathrm{C}<\\mathrm{D}$",
      "$\\mathrm{C}<\\mathrm{A}<\\mathrm{D}<\\mathrm{B}$",
      "$\\mathrm{C}<\\mathrm{A}<\\mathrm{B}<\\mathrm{D}$"
    ],
    1,
    "RE-NEET 2026 · Properties Preparation And Uses Of Alcohols",
    "On the basis of polarity the correct order is\n$\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{OC}_{2}\\ \\mathrm{H}_{5}\\ <\\mathrm{CH}_{3}\\ \\mathrm{COCH}_{3}\\ <\\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}\\ <\\mathrm{CH}_{3}\\ \\mathrm{COOH}$\nSo correct order is\n$A<C<B<D$"
  ],
  [
    "The pair of molecules that are metamers among the following is:",
    [
      "Propan-1-ol and Propan-2-ol (position isomers) $\\mathrm{CH_3CH_2CH_2OH\\;\\&\\;CH_3CH(OH)CH_3}$",
      "Pentane and Isopentane (chain isomers) $\\mathrm{C_5H_{12}\\;\\&\\;(CH_3)_2CHCH_2CH_3}$",
      "Acetone and Propanal (functional isomers) $\\mathrm{CH_3COCH_3\\;\\&\\;CH_3CH_2CHO}$",
      "Methyl propyl ether and Diethyl ether $\\mathrm{CH_3OC_3H_7\\;\\&\\;C_2H_5OC_2H_5}$"
    ],
    4,
    "NEET 2026 · Properties Preparation And Uses Of Ethers",
    "Metamers have the same functional group (ether, –O–) but different alkyl chains attached on either side of the oxygen atom."
  ],
  [
    "Match List I with List II: A. Cumene → Phenol + acetone, B. CH₃COOH → CH₃CH₂OH, C. Propan-1-ol → Propan-2-ol, D. Benzene → Phenol. Reagents: (I) Oleum/NaOH/H⁺, (II) O₂/H₃O⁺, (III) EtOH/H⁺, H₂/cat, (IV) conc. H₂SO₄, Δ, H⁺/H₂O.",
    [
      "A-II, B-III, C-I, D-IV",
      "A-II, B-III, C-IV, D-I",
      "A-II, B-IV, C-III, D-I",
      "A-I, B-III, C-IV, D-II"
    ],
    2,
    "NEET 2026 · Properties Preparation And Uses Of Alcohols",
    "Cumene process (A-II), esterification + hydrogenolysis (B-III), dehydration + Markovnikov hydration (C-IV), and sulfonation-alkali fusion to phenol (D-I)."
  ],
  [
    "The functional group that can be identified through phthalein dye test is :",
    [
      "Aldehyde",
      "Phenolic",
      "Carboxylic acid",
      "Alcohol"
    ],
    2,
    "NEET 2026 · Properties Preparation And Uses Of Phenols",
    "Phthalein Dye test: Phenol on heating with phthalic anhydride in presence of concentrated sulphuric acid forms a colourless condensation compound called phenolphthalein. On further reaction with NaOH it gives pink colour.\nSo phenolic group is correct answer."
  ],
  [
    "Identify D in the following sequence of reactions:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2024-re-examination_q136_1.svg]]",
    [
      "n-propyl alcohol",
      "isopropyl alcohol",
      "propanal",
      "propionic acid"
    ],
    1,
    "NEET 2024 (Re-Examination) · Properties Preparation And Uses Of Alcohols",
    "Ethanol → C₂H₅I\n(A) → C₂H₅MgI (B). Addition of ethylmagnesium iodide to formaldehyde (HCHO) followed by hydrolysis gives propan-1-ol (n-propyl alcohol, D)."
  ],
  [
    "Which one of the following alcohols reacts instantaneously with Lucas reagent?",
    [
      "Butan-1-ol (1°) $\\mathrm{CH_3CH_2CH_2CH_2OH}$",
      "Butan-2-ol (2°) $\\mathrm{CH_3CH_2CH(OH)CH_3}$",
      "2-Methylpropan-1-ol (1°) $\\mathrm{(CH_3)_2CHCH_2OH}$",
      "2-Methylpropan-2-ol (3°) $\\mathrm{(CH_3)_3COH}$"
    ],
    4,
    "NEET 2024 · Properties Preparation And Uses Of Alcohols",
    "Tertiary alcohols (2-methylpropan-2-ol) form a stable 3° carbocation immediately, producing instant turbidity with Lucas reagent (conc. HCl + anhyd. ZnCl₂)."
  ],
  [
    "The products $\\mathrm{A}$ and $\\mathrm{B}$ obtained in the following reactions, respectively, are\n$3\\mathrm{ROH}\\ +\\mathrm{PCl}_{3}\\ \\rightarrow \\ 3\\mathrm{RCl}\\ +\\mathrm{AROH}+\\mathrm{PCl}_{5}\\ \\rightarrow \\ \\mathrm{RCl}\\ +\\mathrm{HCl}\\ +\\mathrm{B}$",
    [
      "$\\mathrm{POCl}_{3}$ and $\\mathrm{H}_{3}\\mathrm{PO}_{3}$",
      "$\\mathrm{POCl}_{3}$ and $\\mathrm{H}_{3}\\mathrm{PO}_{4}$",
      "$\\mathrm{H}_{3}\\mathrm{PO}_{4}$ and $\\mathrm{POCl}_{3}$",
      "$\\mathrm{H}_{3}\\mathrm{PO}_{3}$ and $\\mathrm{POCl}_{3}$"
    ],
    4,
    "NEET 2024 · Properties Preparation And Uses Of Alcohols",
    "Let's analyze the given reactions and determine the products $\\mathrm{A}$ and $\\mathrm{B}$.\nReaction with PCl[[SUB:3]]:\nWhen an alcohol ($\\mathrm{ROH}$) reacts with phosphorus trichloride ($\\mathrm{PCl}_{3}$), the hydroxyl group ($\\mathrm{OH}$) of the alcohol is replaced by a chloro group ($\\mathrm{Cl}$), resulting in the formation of an alkyl chloride ($\\mathrm{RCl}$). Additionally, the reaction produces phosphorous acid as a byproduct. This can be represented as:\n\n$3\\mathrm{ROH}\\ +\\mathrm{PCl}_{3}\\ \\rightarrow \\ 3\\mathrm{RCl}\\ +\\mathrm{H}_{3}\\ \\mathrm{PO}_{3}$\n\nHere, $\\mathrm{A}$ is $\\mathrm{H}_{3}\\mathrm{PO}_{3}$ (phosphorous acid).\nReaction with PCl[[SUB:5]]:\nWhen an alcohol reacts with phosphorus pentachloride ($\\mathrm{PCl}_{5}$), it also replaces the hydroxyl group with a chloro group. The reaction differs slightly in the byproducts; phosphorus oxychloride ($\\mathrm{POCl}_{3}$) and hydrogen chloride ($\\mathrm{HCl}$) are produced:\n\n$\\mathrm{ROH}+\\mathrm{PCl}_{5}\\ \\rightarrow \\ \\mathrm{RCl}\\ +\\mathrm{HCl}\\ +\\mathrm{POCl}_{3}$\n\nHere, $\\mathrm{B}$ is $\\mathrm{POCl}_{3}$ (phosphorus oxychloride).\nThus, in the reactions provided:\n\n• $\\mathrm{A}=\\mathrm{H}_{3}\\ \\mathrm{PO}_{3}$\n\n• $\\mathrm{B}=\\mathrm{POCl}_{3}$\n\nMatching these findings against the provided options, we see that Option D correctly identifies $\\mathrm{A}$ as $\\mathrm{H}_{3}\\mathrm{PO}_{3}$ and $\\mathrm{B}$ as $\\mathrm{POCl}_{3}$:\nOption D: $\\mathrm{H}_{3}\\mathrm{PO}_{3}$ and $\\mathrm{POCl}_{3}$\nThis is the correct answer."
  ],
  [
    "Major products A and B formed in the following reaction sequence are:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2024_q143_1.svg]]",
    [
      "A = 1-bromo-2-methylcyclohexane, B = 1-methylcyclohexene",
      "A = 1-bromo-2-methylcyclohexane, B = 3-methylcyclohexene",
      "A = 2-bromo-6-methylcyclohexanol, B = 2-methylcyclohexenol",
      "A = 2-bromo-6-methylcyclohexanol, B = 2-methylcyclohexanone"
    ],
    1,
    "NEET 2024 · Properties Preparation And Uses Of Phenols",
    "PBr₃ replaces –OH with –Br to give A. Dehydrobromination with alc. KOH/Δ yields the more substituted Saytzeff alkene, 1-methylcyclohexene (B)."
  ],
  [
    "Consider the following reaction and identify the product (P):\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2023_q094_1.svg]]",
    [
      "2-Methylbut-2-ene $\\mathrm{CH_3CH=C(CH_3)_2}$",
      "2-Bromo-3-methylbutane $\\mathrm{CH_3CH(Br)CH(CH_3)_2}$",
      "Neopentyl bromide $\\mathrm{(CH_3)_3CCH_2Br}$",
      "2-Bromo-2-methylbutane $\\mathrm{CH_3CH_2C(Br)(CH_3)_2}$"
    ],
    4,
    "NEET 2023 · Properties Preparation And Uses Of Alcohols",
    "Protonation and loss of H₂O gives a 2° carbocation that undergoes a 1,2-hydride shift to form the more stable 3° carbocation, which traps Br⁻ to give 2-bromo-2-methylbutane."
  ],
  [
    "Consider the following reaction. Identify products A and B:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2023_q109_1.svg]]",
    [
      "A = benzyl alcohol, B = iodobenzene $A=\\mathrm{PhCH_2OH},\\; B=\\mathrm{PhI}$",
      "A = benzyl iodide, B = phenol $A=\\mathrm{PhCH_2I},\\; B=\\mathrm{PhOH}$",
      "A = toluene, B = iodobenzene $A=\\mathrm{PhCH_3},\\; B=\\mathrm{PhI}$",
      "A = toluene, B = phenol $A=\\mathrm{PhCH_3},\\; B=\\mathrm{PhOH}$"
    ],
    2,
    "NEET 2023 · Properties Preparation And Uses Of Ethers",
    "The Ph–O bond resists cleavage due to resonance, while the benzylic C–O bond breaks easily via Sₙ1/Sₙ2 with HI, yielding benzyl iodide\n(A) and phenol (B)."
  ],
  [
    "Which amongst the following will be most readily dehydrated under acidic conditions?",
    [
      "Pentane-2,4-diol (no –NO₂ withdrawing group) $\\mathrm{CH_3CH(OH)CH_2CH(OH)CH_3}$",
      "3-Nitrobutane-1,2-diol (strong -I near –OH) $\\mathrm{CH_3CH(NO_2)CH(OH)CH_2OH}$",
      "4-Nitropentan-2-ol (-I group) $\\mathrm{CH_3CH(NO_2)CH_2CH_2CH(OH)CH_3}$",
      "4-Nitropentan-2-ol isomer (-I near –OH) $\\mathrm{CH_3CH(NO_2)CH_2CH(OH)CH_3}$"
    ],
    1,
    "NEET 2023 · Properties Preparation And Uses Of Alcohols",
    "Acid-catalyzed dehydration proceeds through a carbocation intermediate. Electron-withdrawing –NO₂ groups in B, C, and D destabilize the carbocation, so pentane-2,4-diol\n(A) dehydrates fastest."
  ],
  [
    "Match the reagents (List-I) with the product (List-II) obtained from phenol.\n\n[[TABLE]]\n[[TH]] || List-I || || List-II\n(a) || (i) NaOH (ii) CO${}_{2}$ (iii) H${}^{+}$ || (i) || Benzoquinone\n(b) || (i) Aqueous NaOH + CHCl${}_{3}$ (ii) H${}^{+}$ || (ii) || Benzene\n(c) || Zn dust, $\\Delta$ || (iii) || Salicyl aldehyde\n(d) || Na${}_{2}$Cr${}_{2}$O${}_{7}$, H${}_{2}$SO${}_{4}$ || (iv) || Salicylic acid\n[[/TABLE]]\n\nChoose the correct answer from the options given below :",
    [
      "(a) - (iv), (b) - (ii), (c) - (i), (d) - (iii)",
      "(a) - (iii), (b) - (iv), (c) - (i), (d) - (ii)",
      "(a) - (ii), (b) - (i), (c) - (iv), (d) - (iii)",
      "(a) - (iv), (b) - (iii), (c) - (ii), (d) - (i)"
    ],
    4,
    "NEET 2022 Phase 2 · Properties Preparation And Uses Of Phenols",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_e8371142b910.webp]]\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_d24e6940f190.webp]]"
  ],
  [
    "Which one of the following reaction sequences is an INCORRECT method to prepare phenol?",
    [
      "Benzene, oleum, NaOH, H₃O⁺",
      "Aniline, NaNO₂ + HCl, H₂O, heating",
      "Cumene, O₂, H₃O⁺",
      "Chlorobenzene, NaOH, STP conditions"
    ],
    4,
    "NEET 2022 Phase 2 · Properties Preparation And Uses Of Phenols",
    "Dow's process (chlorobenzene → phenol) requires drastic conditions (623 K, 300 atm), not STP conditions, because of the strong aryl C–Cl bond."
  ],
  [
    "Given below are two statements:\nStatement I: The acidic strength of monosubstituted nitrophenol is higher than phenol because of electron withdrawing nitro group.\nStatement II : o-nitrophenol, m-nitrophenol and p-nitrophenol will have same acidic strength as they have one nitro group attached to the phenolic ring.\nIn the light of the above statements, choose the most appropriate answer from the options given below :",
    [
      "Both Statement I and Statement II are correct.",
      "Both Statement I and Statement II are incorrect.",
      "Statement I is correct but Statement II is incorrect.",
      "Statement I is incorrect but Statement II is correct."
    ],
    3,
    "NEET 2022 Phase 1 · Properties Preparation And Uses Of Phenols",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_9cfbae4bbdfb.webp]]\n\n$\\bullet$ Nitro group has electron withdrawing tendency. It can withdraw electrons both by $-$I effect and $-$R effect. Thus the acidic strength of monosubstituted nitrophenol is higher than phenol.\n$\\bullet$ Nitro group present at o- and p-positions will have strong $-$R effect while nitro group present at m-position will influence only $-$I effect hence acidity or o/p isomer will be more meta isomer."
  ],
  [
    "Given below are two statements:\nStatement I : In Lucas test, primary, secondary and tertiary alcohols are distinguished on the basis of their reactivity with conc. HCl + ZnCl[[SUB:2]], known as Lucas Reagent.\nStatement II : Primary alcohols are most reactive and immediately produce turbidity at room temperature on reaction with Lucas Reagent.\nIn the light of the above statements, choose the most appropriate answer from the options given below:",
    [
      "Both Statement I and Statement II are correct",
      "Both Statement I and Statement II are incorrect",
      "Statement I is correct but Statement II is incorrect",
      "Statement I is incorrect but Statement II is correct"
    ],
    3,
    "NEET 2022 Phase 1 · Properties Preparation And Uses Of Alcohols",
    "Primary, secondary and tertiary alcohols can be differentiated by their reaction with (HCl + anhy ZnCl[[SUB:2]]) Lucas reagent\n$\\bullet$ 3${}^{\\circ }$ alcohol $\\overset{ZnCl_{2}+HCl}{\\longrightarrow }$ Immediate turbidity at room temperature\n$\\bullet$ 2${}^{\\circ }$ alcohol $\\overset{ZnCl_{2}+HCl}{\\longrightarrow }$ Turbidity after 5 minutes at room temperature\n$\\bullet$ 1${}^{\\circ }$ alcohol $\\overset{ZnCl_{2}+HCl}{\\longrightarrow }$ Does not give turbidity at room temperature"
  ],
  [
    "Which of the following substituted phenols is the strongest acid?",
    [
      "p-Cresol $p\\text{-}\\mathrm{CH_3C_6H_4OH}$",
      "p-Nitrophenol $p\\text{-}\\mathrm{NO_2C_6H_4OH}$",
      "p-Methoxyphenol $p\\text{-}\\mathrm{CH_3OC_6H_4OH}$",
      "p-Ethylphenol $p\\text{-}\\mathrm{C_2H_5C_6H_4OH}$"
    ],
    2,
    "NEET 2020 Phase 2 · Properties Preparation And Uses Of Phenols",
    "The strongly electron-withdrawing –NO₂ group (-M, -I) stabilizes the p-nitrophenoxide conjugate base, making p-nitrophenol the strongest acid among the four."
  ],
  [
    "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}\\ =\\mathrm{CH}_{2}\\ \\overset{\\mathrm{B}_{2}\\mathrm{H}_{6}}{\\underset{\\mathrm{H}_{2}\\mathrm{O},\\text{ }\\mathrm{H}_{2}\\ \\mathrm{O}_{2}\\ ,\\text{ }\\bar{\\mathrm{OH}}}{\\rightarrow \\leftarrow }}\\ \\mathrm{Z}$\nWhat is Z?",
    [
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{3}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{C}$\n$|$\n$\\mathrm{OH}\\ \\mathrm{HCH}_{3}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CHO}$"
    ],
    2,
    "NEET 2020 Phase 2 · Properties Preparation And Uses Of Alcohols",
    "This is hydroboration–oxidation.\n$\\mathrm{B}_{2}\\mathrm{H}_{6}$ adds across the C=C with boron going to the terminal (less substituted) carbon: $6\\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}\\ =\\mathrm{CH}_{2}\\ +\\mathrm{B}_{2}\\ \\mathrm{H}_{6}\\ \\rightarrow \\ 2(\\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ )_{3}\\mathrm{B}$\nAlkaline $\\mathrm{H}_{2}\\mathrm{O}_{2}$ replaces boron by –OH: $(\\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ )_{3}\\mathrm{B}+3\\mathrm{H}_{2}\\ \\mathrm{O}_{2}\\ \\overset{\\bar{\\mathrm{OH}}}{\\rightarrow \\leftarrow }\\ 3\\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}\\ +\\mathrm{B}(\\mathrm{OH}\\ )_{3}$\nNet result: anti-Markovnikov addition of water, so Z is butan-1-ol, $\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}$."
  ],
  [
    "Anisole on cleavage with HI gives:",
    [
      "Iodobenzene + CH₃OH $\\mathrm{C_6H_5I + CH_3OH}$",
      "Phenol + C₂H₅I $\\mathrm{C_6H_5OH + C_2H_5I}$",
      "Iodobenzene + C₂H₅OH $\\mathrm{C_6H_5I + C_2H_5OH}$",
      "Phenol + CH₃I $\\mathrm{C_6H_5OH + CH_3I}$"
    ],
    4,
    "NEET 2020 Phase 1 · Properties Preparation And Uses Of Ethers",
    "The aryl C–O bond in anisole is stronger due to partial double-bond character (resonance), so I⁻ attacks the methyl carbon via Sₙ2, yielding phenol and methyl iodide (CH₃I)."
  ],
  [
    "When vapours of a secondary alcohol is passed over heated copper at 573 K, the product formed is",
    [
      "an alkene",
      "a carboxylic acid",
      "an aldehyde",
      "a ketone"
    ],
    4,
    "NEET 2019 (Odisha) · Properties Preparation And Uses Of Alcohols",
    "Heated copper at 573 K dehydrogenates alcohols (removes $\\mathrm{H}_{2}$).\nA secondary alcohol gives a ketone: $\\mathrm{R}-\\mathrm{CH}\\ (\\mathrm{OH}\\ )-\\mathrm{R}^{'}\\ \\overset{\\mathrm{Cu},\\text{ }573\\ \\text{ }\\mathrm{K}}{\\rightarrow \\leftarrow }\\ \\mathrm{R}-\\mathrm{CO}\\ -\\mathrm{R}^{'}\\ +\\mathrm{H}_{2}$.\nA primary alcohol would give an aldehyde and a tertiary alcohol is dehydrated to an alkene; no carboxylic acid is formed."
  ],
  [
    "The major products C and D formed in the following reaction respectively are\n$\\mathrm{H}_{3}\\mathrm{C}-\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{O}-\\mathrm{C}(\\mathrm{CH}_{3}\\ )_{3}\\text{ }\\overset{\\text{excess HI}}{\\underset{\\Delta }{\\rightarrow \\leftarrow }}\\ \\text{ }\\mathrm{C}+\\mathrm{D}$",
    [
      "$\\mathrm{H}_{3}\\mathrm{C}-\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{OH}$ and $\\mathrm{HO}-\\mathrm{C}(\\mathrm{CH}_{3}\\ )_{3}$",
      "$\\mathrm{H}_{3}\\mathrm{C}-\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{I}$ and $\\mathrm{I}-\\mathrm{C}(\\mathrm{CH}_{3}\\ )_{3}$",
      "$\\mathrm{H}_{3}\\mathrm{C}-\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{OH}$ and $\\mathrm{I}-\\mathrm{C}(\\mathrm{CH}_{3}\\ )_{3}$",
      "$\\mathrm{H}_{3}\\mathrm{C}-\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{I}$ and $\\mathrm{HO}-\\mathrm{C}(\\mathrm{CH}_{3}\\ )_{3}$"
    ],
    2,
    "NEET 2019 (Odisha) · Properties Preparation And Uses Of Ethers",
    "The ether carries a tertiary alkyl group, so cleavage by HI follows $\\mathrm{S}_{\\mathrm{N}}1$: after protonation the stable tert-butyl carbocation leaves and takes up $\\bar{\\mathrm{I}}$.\n$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ -\\mathrm{O}-\\mathrm{C}(\\mathrm{CH}_{3}\\ )_{3}+\\mathrm{HI}\\ \\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}\\ +(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{C}-\\mathrm{I}$\nWith excess HI the alcohol is converted further: $\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}\\ +\\mathrm{HI}\\ \\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{I}+\\mathrm{H}_{2}\\ \\mathrm{O}$.\nSo C is $\\mathrm{H}_{3}\\mathrm{C}-\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{I}$ and D is $\\mathrm{I}-\\mathrm{C}(\\mathrm{CH}_{3}\\ )_{3}$."
  ],
  [
    "The structure of intermediate A in the following reaction is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2019_q106_1.svg]]",
    [
      "Isopropyl phenyl ether $\\mathrm{C_6H_5-O-CH(CH_3)_2}$",
      "Cumene hydroperoxide $\\mathrm{C_6H_5-C(CH_3)_2-O-O-H}$",
      "Isopropyl phenyl peroxide $\\mathrm{C_6H_5-O-O-CH(CH_3)_2}$",
      "1-Methylmethoxy-1-phenylperoxide $\\mathrm{C_6H_5-CH(CH_3)-O-O-CH_3}$"
    ],
    2,
    "NEET 2019 · Properties Preparation And Uses Of Alcohols",
    "Aerial oxidation of cumene inserts O₂ into the benzylic tertiary C–H bond to give cumene hydroperoxide (B), which undergoes acid-catalyzed Hock rearrangement to phenol and acetone."
  ],
  [
    "The compound A on treatment with Na gives\nB, and with PCl[[SUB:5]]\ngives C. B and C react together\nto give diethyl ether. A, B and C are in the order",
    [
      "C[[SUB:2]]H[[SUB:5]]OH, C[[SUB:2]]H[[SUB:6]]\n, C[[SUB:2]]H[[SUB:5]]Cl",
      "C[[SUB:2]]H[[SUB:5]]OH, C[[SUB:2]]H[[SUB:5]]Cl\n, C[[SUB:2]]H[[SUB:5]]ONa",
      "C[[SUB:2]]H[[SUB:5]]Cl, C[[SUB:2]]H[[SUB:6]]\n, C[[SUB:2]]H[[SUB:5]]OH",
      "C[[SUB:2]]H[[SUB:5]]OH, C[[SUB:2]]H[[SUB:5]]ONa\n, C[[SUB:2]]H[[SUB:5]]Cl"
    ],
    4,
    "NEET 2018 · Properties Preparation And Uses Of Ethers",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_c2b395e20676.webp]]"
  ],
  [
    "In the given reaction, the electrophile involved is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2018_q105_1.svg]]",
    [
      "dichloromethyl cation $^+\\mathrm{CHCl_2}$",
      "formyl cation $^+\\mathrm{CHO}$",
      "dichloromethyl anion $^-\\mathrm{CHCl_2}$",
      "dichlorocarbene $:\\mathrm{CCl_2}$"
    ],
    4,
    "NEET 2018 · Properties Preparation And Uses Of Phenols",
    "In the Reimer-Tiemann reaction, CHCl₃ reacts with strong base (NaOH) to generate neutral dichlorocarbene (:CCl₂), which acts as the electrophile attacking the phenoxide ring."
  ],
  [
    "Compound A (C₈H₁₀O) is found to react with NaOI (produced by reacting Y with NaOH) and yields a yellow precipitate with characteristic smell. A and Y are respectively:",
    [
      "p-Tolylmethanol and I₂ $\\mathrm{p\\text{-}CH_3C_6H_4CH_2OH\\; and\\; I_2}$",
      "2-Phenylethanol and I₂ $\\mathrm{C_6H_5CH_2CH_2OH\\; and\\; I_2}$",
      "1-Phenylethanol and I₂ $\\mathrm{C_6H_5CH(OH)CH_3\\; and\\; I_2}$",
      "2,4-Dimethylphenol and I₂ $\\mathrm{(CH_3)_2C_6H_3OH\\; and\\; I_2}$"
    ],
    3,
    "NEET 2018 · Properties Preparation And Uses Of Phenols",
    "A positive iodoform test (yellow CHI₃ ppt with NaOH + I₂) requires a CH₃CH(OH)– or CH₃CO– group. Only 1-phenylethanol (C₆H₅CH(OH)CH₃) contains this moiety."
  ],
  [
    "Identify the major products P, Q and R in the following sequence of reactions:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2018_q107_1.svg]]",
    [
      "P = cumene, Q = phenol, R = propan-2-ol $P=\\mathrm{PhCH(CH_3)_2},\\; Q=\\mathrm{PhOH},\\; R=\\mathrm{CH_3CH(OH)CH_3}$",
      "P = n-propylbenzene, Q = benzaldehyde, R = benzoic acid $P=\\mathrm{PhCH_2CH_2CH_3},\\; Q=\\mathrm{PhCHO},\\; R=\\mathrm{PhCOOH}$",
      "P = n-propylbenzene, Q = benzaldehyde, R = ethanol $P=\\mathrm{PhCH_2CH_2CH_3},\\; Q=\\mathrm{PhCHO},\\; R=\\mathrm{CH_3CH_2OH}$",
      "P = cumene, Q = phenol, R = acetone $P=\\mathrm{PhCH(CH_3)_2},\\; Q=\\mathrm{PhOH},\\; R=\\mathrm{CH_3COCH_3}$"
    ],
    4,
    "NEET 2018 · Properties Preparation And Uses Of Phenols",
    "Friedel-Crafts alkylation with 1-chloropropane undergoes carbocation rearrangement to form isopropylbenzene (cumene, P). Aerial oxidation and acid hydrolysis cleave cumene hydroperoxide into phenol (Q) and acetone (R)."
  ],
  [
    "The heating of phenyl methyl ether with HI produces",
    [
      "iodobenzene",
      "phenol",
      "benzene",
      "ethyl chloride."
    ],
    2,
    "NEET 2017 · Properties Preparation And Uses Of Ethers",
    "In case of phenyl methyl ether, methyl\nphenyl oxonium ion\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_1136c04e2cf7.webp]]\n\nis formed\nby protonation of ether. The O—CH[[SUB:3]]\nbond is weaker\nthan O—C[[SUB:6]]H[[SUB:5]]\nbond as O—C[[SUB:6]]H[[SUB:5]]\nhas partial double\nbond character. Therefore, the attack by I–\nion breaks\nO—CH[[SUB:3]]\nbond to form CH[[SUB:3]]I.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_074d6996bac1.webp]]"
  ],
  [
    "Which one is the most acidic compound?",
    [
      "Phenol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2017_q097_opt1.svg]]",
      "4-Nitrophenol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2017_q097_opt2.svg]]",
      "2,4,6-Trinitrophenol (Picric acid)\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2017_q097_opt3.svg]]",
      "4-Methylphenol (p-Cresol)\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2017_q097_opt4.svg]]"
    ],
    3,
    "NEET 2017 · Properties Preparation And Uses Of Phenols",
    "Three strongly electron-withdrawing –NO₂ groups at the ortho and para positions stabilize the phenoxide ion by both -I and -M effects, making picric acid far more acidic than the others."
  ],
  [
    "The given reaction can be classified as:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2016-phase-1_q095_1.svg]]",
    [
      "dehydration reaction",
      "Williamson alcohol synthesis reaction",
      "Williamson ether synthesis reaction",
      "alcohol formation reaction"
    ],
    3,
    "NEET 2016 Phase 1 · Properties Preparation And Uses Of Ethers",
    "Sodium alkoxide reacts with methyl iodide via an Sₙ2 mechanism to form an unsymmetrical ether (cyclopentyl methyl ether) — the Williamson ether synthesis."
  ],
  [
    "Reaction of phenol with chloroform in presence of dilute sodium hydroxide finally introduces which one of the following functional group?",
    [
      "$-$COOH",
      "$-$CHCl[[SUB:2]]",
      "$-$CHO",
      "$-$CH[[SUB:2]]Cl"
    ],
    3,
    "AIPMT 2015 · Properties Preparation And Uses Of Phenols",
    "This is Reimer–Tiemann reaction.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_1de6500d4a08.webp]]"
  ],
  [
    "Which of the following reaction(s) can be used for the preparation of alkyl halides?\n\n$$\\text{(I) }\\text{CH}_3\\text{CH}_2\\text{OH}+\\text{HCl}\\xrightarrow{\\text{anh. ZnCl}_2}\\quad \\text{(II) }\\text{CH}_3\\text{CH}_2\\text{OH}+\\text{HCl}\\longrightarrow \\\\ \\text{(III) }(\\text{CH}_3)_3\\text{COH}+\\text{HCl}\\longrightarrow\\quad \\text{(IV) }(\\text{CH}_3)_2\\text{CHOH}+\\text{HCl}\\xrightarrow{\\text{anh. ZnCl}_2}$$",
    [
      "(I) and (II) only",
      "(IV) only",
      "(III) and (IV) only",
      "(I), (III) and (IV) only"
    ],
    4,
    "AIPMT 2015 · Properties Preparation And Uses Of Alcohols",
    "Primary (I) and secondary (IV) alcohols require anhydrous ZnCl₂ (Lucas reagent) to react with HCl, whereas tertiary alcohols (III) react readily with HCl alone."
  ],
  [
    "The ether synthesis reaction shown below is called:\n\n$$(\\text{CH}_3)_3\\text{C}-\\text{ONa} + \\text{CH}_3\\text{CH}_2\\text{Cl} \\xrightarrow{-\\text{NaCl}} (\\text{CH}_3)_3\\text{C}-\\text{O}-\\text{CH}_2\\text{CH}_3$$",
    [
      "Étard reaction",
      "Gattermann–Koch reaction",
      "Williamson synthesis",
      "Williamson continuous etherification process"
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Properties Preparation And Uses Of Ethers",
    "SN2 reaction of an alkoxide ion with a primary alkyl halide to prepare an ether is the Williamson ether synthesis."
  ],
  [
    "Among the following sets of reactants which one produces anisole?",
    [
      "CH[[SUB:3]]CHO ; RMgX",
      "C[[SUB:6]]H[[SUB:5]]OH ; NaOH ; CH[[SUB:3]]I",
      "C[[SUB:6]]H[[SUB:5]]OH ; neutral FeCl[[SUB:3]]",
      "C[[SUB:6]]H[[SUB:5]]CH[[SUB:3]] ; CH[[SUB:3]]COCl ; AlCl[[SUB:3]]"
    ],
    2,
    "AIPMT 2014 · Properties Preparation And Uses Of Ethers",
    "Phenols react with alkyl halides in alkaline\nmedium to form ethers. Therefore,\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_94ce914bb916.webp]]"
  ],
  [
    "Which of the following will not be soluble in sodium hydrogen carbonate?",
    [
      "2, 4, 6 - Trinitrophenol",
      "Benzoic acid",
      "o-Nitrophenol",
      "Benzenesulphonic acid"
    ],
    3,
    "AIPMT 2014 · Properties Preparation And Uses Of Phenols",
    "Acid reacts with sodium hydrogen carbonate\nas follows :\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_c79c13022265.webp]]\n\nAmong all the given options ortho-nitrophenol is\nweaker acid than HCO[[SUB:3]] hence, it does not react\nwith NaHCO[[SUB:3]]."
  ],
  [
    "Number of isomeric alcohols of molecular formula C[[SUB:6]]H[[SUB:14]]O which give positive iodoform test is",
    [
      "three",
      "four",
      "five",
      "two"
    ],
    2,
    "NEET 2013 (Karnataka) · Properties Preparation And Uses Of Alcohols",
    "The iodoform test is positive for alcohols\n\nwith formula R — CHOH — CH[[SUB:3]]\n.\n\nAmong C[[SUB:6]]H[[SUB:14]]O\nisomers, the ones with positive iodoform test are:\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_a413b1b39580.webp]]"
  ],
  [
    "Phenol is distilled with Zn dust followed by Friedel–Crafts alkylation with propyl chloride in the presence of AlCl₃ to give (B).\n(B) is oxidised in air to form (C). The structural formula of\n(C) is:",
    [
      "Salicylic acid\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2013-karnataka_q121_opt1.svg]]",
      "Cumene hydroperoxide\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2013-karnataka_q121_opt2.svg]]",
      "2-hydroxycumene hydroperoxide\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2013-karnataka_q121_opt3.svg]]",
      "Benzoic acid\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2013-karnataka_q121_opt4.svg]]"
    ],
    2,
    "NEET 2013 (Karnataka) · Properties Preparation And Uses Of Phenols",
    "Phenol → benzene (Zn dust) → isopropylbenzene/cumene (B, via carbocation rearrangement) → cumene hydroperoxide (C, aerial oxidation, option B)."
  ],
  [
    "Among the following ethers, which one will produce methyl alcohol (CH₃OH) on treatment with hot concentrated HI?",
    [
      "tert-butyl methyl ether $(\\text{CH}_3)_3\\text{C}-\\text{O}-\\text{CH}_3$",
      "isobutyl methyl ether $(\\text{CH}_3)_2\\text{CHCH}_2-\\text{O}-\\text{CH}_3$",
      "propyl methyl ether $\\text{CH}_3\\text{CH}_2\\text{CH}_2-\\text{O}-\\text{CH}_3$",
      "sec-butyl methyl ether $\\text{CH}_3\\text{CH}_2\\text{CH(CH}_3)-\\text{O}-\\text{CH}_3$"
    ],
    1,
    "NEET 2013 · Properties Preparation And Uses Of Ethers",
    "Because (CH₃)₃C⁺ is a very stable tertiary carbocation, cleavage of tert-butyl methyl ether proceeds via SN1, giving tert-butyl iodide and methanol (CH₃OH)."
  ],
  [
    "Which of the following compounds can be used as antifreeze in automobile radiators?",
    [
      "Methyl alcohol",
      "Glycol",
      "Nitrophenol",
      "Ethyl alcohol"
    ],
    2,
    "AIPMT 2012 Mains · Properties Preparation And Uses Of Alcohols",
    "Glycol is used as an antifreeze in automobiles."
  ],
  [
    "In the following sequence of reactions, the end product C is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2012-prelims_q108_1.svg]]",
    [
      "acetone",
      "methane",
      "acetaldehyde",
      "ethyl alcohol"
    ],
    4,
    "AIPMT 2012 Prelims · Properties Preparation And Uses Of Alcohols",
    "CH₃Br → CH₃CN (A, KCN) → CH₃COOH (B, acidic hydrolysis) → CH₃CH₂OH (C, reduction by LiAlH₄ in ether)."
  ],
  [
    "In the following reactions, the major products A and C are respectively:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-prelims_q102_1.svg]]",
    [
      "$\\text{CH}_2=\\text{C(CH}_3)\\text{CH}_2\\text{CH}_3 \\text{ and } \\text{CH}_3\\text{CH(CH}_3)\\text{CH}_2\\text{CH}_2\\text{Br}$",
      "$\\text{CH}_3\\text{C(CH}_3)=\\text{CHCH}_3 \\text{ and } \\text{CH}_3\\text{C(Br)(CH}_3)\\text{CH}_2\\text{CH}_3$",
      "$\\text{CH}_2=\\text{C(CH}_3)\\text{CH}_2\\text{CH}_3 \\text{ and } \\text{CH}_3\\text{C(Br)(CH}_3)\\text{CH}_2\\text{CH}_3$",
      "$\\text{CH}_3\\text{C(CH}_3)=\\text{CHCH}_3 \\text{ and } \\text{CH}_3\\text{CH(CH}_3)\\text{CH(Br)CH}_3$"
    ],
    2,
    "AIPMT 2011 Prelims · Properties Preparation And Uses Of Alcohols",
    "Acid-catalysed dehydration with rearrangement yields the more substituted Saytzeff alkene 2-methylbut-2-ene (A). Subsequent Markovnikov addition of HBr (no peroxide) gives 2-bromo-2-methylbutane (C)."
  ],
  [
    "Among the following four compounds\n\n(i) Phenol\n\n(ii) Methyl phenol\n\n(iii) Meta-nitrophenol\n\n(iv) Para-nitrophenol\n\nThe acidity order is",
    [
      "(iv) > (iii) > (i) > (ii)",
      "(iii) > (iv) > (i) > (ii)",
      "(i) > (iv) > (iii) > (ii)",
      "(ii) > (i) > (iii) > (iv)"
    ],
    1,
    "AIPMT 2010 Mains · Properties Preparation And Uses Of Phenols",
    "In phenols, the presence of electron\nreleasing groups decrease the acidity, whereas\npresence of electron withdrawing groups increase\nthe acidity, compared to phenol.\n\nAmong the meta\nand para-nitrophenols, the latter is more acidic as\nthe presence of –NO[[SUB:2]]\ngroup at para position\nstabilises the phenoxide ion to a greater extent than\nwhen it is present at meta position. Thus, correct\norder of acidity is :\n\n(iv) > (iii) > (i) > (ii)"
  ],
  [
    "When glycerol is treated with excess of HI, it produces",
    [
      "2-iodopropane",
      "allyl iodide",
      "propene",
      "glycerol triiodide"
    ],
    1,
    "AIPMT 2010 Mains · Properties Preparation And Uses Of Alcohols",
    "Glycerol when treated with excess HI\nproduces 2–iodopropane.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_9ad66b7f0cc9.webp]]"
  ],
  [
    "Which of the following compound(s), on being warmed with iodine solution and NaOH, will give iodoform (CHI₃)?\n\n$$\\text{(i) CH}_3\\text{CH}_2\\text{OH}\\quad \\text{(ii) CH}_3\\text{COCH}_3\\quad \\text{(iii) (CH}_3)_2\\text{CHOH}\\quad \\text{(iv) CH}_3\\text{OH}$$",
    [
      "(i), (iii) and (iv)",
      "Only (ii)",
      "(i), (ii) and (iii)",
      "(i) and (ii)"
    ],
    3,
    "AIPMT 2010 Mains · Properties Preparation And Uses Of Alcohols",
    "Compounds containing CH₃CO– or CH₃CH(OH)– give a positive iodoform test: ethanol (i), acetone (ii), and propan-2-ol (iii). Methanol (iv) does not."
  ],
  [
    "Match the compounds given in List I with their characteristic reactions given in List II. Select the correct option.\n\n[[TABLE]]\n[[TH]]List I (Compounds) || List II (Reactions)\nA. || CH[[SUB:3]](CH[[SUB:2]])[[SUB:3]]NH[[SUB:2]] || (i) || Alkaline hydrolysis\nB. || CH[[SUB:3]]C$\\equiv$CH || (ii) || With KOH (alcohol) and CHCl[[SUB:3]] produces bad smell\nC. || CH[[SUB:3]]CH[[SUB:2]]COOCH[[SUB:3]] || (iii) || Gives white ppt. with ammoniacal AgNO[[SUB:3]]\nD. || CH[[SUB:3]]CH(OH)CH[[SUB:3]] || (iv) || With Lucas reagent cloudiness appears after 5 minutes\n[[/TABLE]]",
    [
      "A-(ii), B-(i), C-(iv), D-(iii)",
      "A-(iii), B-(ii), C-(i), D-(iv)",
      "A-(ii), B-(iii), C-(i), D-(iv)",
      "A-(iv), B-(ii), C-(iii), D-(i)"
    ],
    3,
    "AIPMT 2010 Mains · Properties Preparation And Uses Of Alcohols",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_8ce5fe3776e5.webp]]"
  ],
  [
    "Given are cyclohexanol (I), acetic acid (II), 2, 4, 6-trinitrophenol (III) and phenol (IV). In these the order of decreasing acidic character will be",
    [
      "III > II > IV > I",
      "II > III > I > IV",
      "II > III > IV > I",
      "III > IV > II > I"
    ],
    1,
    "AIPMT 2010 Prelims · Properties Preparation And Uses Of Phenols",
    "As we know that phenols and carboxylic\nacids are more acidic than aliphatic alcohols thus\ncyclohexanol is least acidic.\n\nOn the other hand III is more acidic than IV because\nof the presence of three highly electron\nwithdrawing NO[[SUB:2]] groups on the benzene ring which\nmakes the OH bond extremely polarized. This\nfacilitates the release of H[[SUP:+]].\n\nIn acetic acid the electron withdrawing $-C_{|}=O$\n\ngroup polarizes the O-H bond and increases the\nacid strength.\n\nThus, acetic acid is more acidic than phenol or\ncyclohexanol.\n\nThus, the order of acidic strength will be\n\nIII > II > IV > I"
  ],
  [
    "Which of the following compounds has the most acidic nature?",
    [
      "Benzyl alcohol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q114_opt1.svg]]",
      "Phenol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q114_opt2.svg]]",
      "Cyclohexanol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q114_opt3.svg]]",
      "Dicyclohexylmethanol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q114_opt4.svg]]"
    ],
    2,
    "AIPMT 2010 Prelims · Properties Preparation And Uses Of Phenols",
    "Phenol is far more acidic than aliphatic/alicyclic alcohols because its conjugate base (phenoxide ion) is strongly stabilized by resonance over the benzene ring."
  ],
  [
    "HOCH[[SUB:2]]CH[[SUB:2]]OH on heating with periodic acid gives",
    [
      "2HCOOH",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_d42bfd2a8c20.webp]]",
      "[[IMG:/assets/pyq-diagrams/chem-legacy/c_aae888bf0ff7.webp]]",
      "2CO[[SUB:2]]"
    ],
    3,
    "AIPMT 2009 · Properties Preparation And Uses Of Alcohols",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_d96bcafccee9.webp]]"
  ],
  [
    "Consider the following reaction sequence. The final product Z is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2009_q106_1.svg]]",
    [
      "$\\text{CH}_3\\text{CH}_2\\text{OCH}_2\\text{CH}_3$",
      "$\\text{CH}_3\\text{CH}_2\\text{OSO}_3\\text{H}$",
      "$\\text{CH}_3\\text{CH}_2\\text{OH}$",
      "$\\text{CH}_2=\\text{CH}_2$"
    ],
    3,
    "AIPMT 2009 · Properties Preparation And Uses Of Alcohols",
    "Ethanol → bromoethane (X, PBr₃) → ethene (Y, alc. KOH elimination) → ethyl hydrogen sulphate → ethanol (Z, hydrolysis)."
  ],
  [
    "In the reaction shown below, which of the following products will be formed?\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2007_q103_1.svg]]",
    [
      "$(\\text{CH}_3)_2\\text{CHCH}_3 + \\text{CH}_3\\text{CH}_2\\text{OH}$",
      "$(\\text{CH}_3)_2\\text{CHCH}_2\\text{OH} + \\text{CH}_3\\text{CH}_3$",
      "$(\\text{CH}_3)_2\\text{CHCH}_2\\text{OH} + \\text{CH}_3\\text{CH}_2\\text{I}$",
      "$(\\text{CH}_3)_2\\text{CHCH}_2\\text{I} + \\text{CH}_3\\text{CH}_2\\text{OH}$"
    ],
    3,
    "AIPMT 2007 · Properties Preparation And Uses Of Ethers",
    "SN2 cleavage by I⁻ attacks the less sterically hindered ethyl carbon rather than the β-branched isobutyl carbon, giving isobutyl alcohol and ethyl iodide (option C)."
  ],
  [
    "The general molecular formula, which represents the homologous series of alkanols is",
    [
      "C[[SUB:n]]H[[SUB:2n+2]]O",
      "C[[SUB:n]]H[[SUB:2n]]O[[SUB:2]]",
      "C[[SUB:n]]H[[SUB:2n]]O",
      "C[[SUB:n]]H[[SUB:2n]][[SUB:+1]]O"
    ],
    1,
    "AIPMT 2006 · Properties Preparation And Uses Of Alcohols",
    "General molecular formula of alkanols is\n\nC[[SUB:n]]H[[SUB:2n+2]]O or C[[SUB:n]]H[[SUB:2n+1]]OH"
  ],
  [
    "Ethylene oxide when treated with Grignard reagent yields",
    [
      "primary alcohol",
      "secondary alcohol",
      "tertiary alcohol",
      "cyclopropyl alcohol"
    ],
    1,
    "AIPMT 2006 · Properties Preparation And Uses Of Alcohols",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_369be08d937a.webp]]"
  ],
  [
    "The major organic products in the cleavage reaction of isopropyl methyl ether with HI are:\n\n$$(\\text{CH}_3)_2\\text{CH}-\\text{O}-\\text{CH}_3 + \\text{HI} \\longrightarrow \\ ?$$",
    [
      "$\\text{CH}_3\\text{I} + (\\text{CH}_3)_2\\text{CHOH}$",
      "$\\text{CH}_3\\text{OH} + (\\text{CH}_3)_2\\text{CHI}$",
      "$\\text{ICH}_2\\text{OCH}(\\text{CH}_3)_2$",
      "$\\text{CH}_3\\text{OC(I)}(\\text{CH}_3)_2$"
    ],
    1,
    "AIPMT 2006 · Properties Preparation And Uses Of Ethers",
    "For a primary–secondary mixed ether, protonated ether undergoes SN2 attack by I⁻ at the less sterically hindered methyl carbon, giving CH₃I and isopropyl alcohol."
  ],
  [
    "Which one of the following compounds is most acidic?",
    [
      "$\\text{ClCH}_2\\text{CH}_2\\text{OH}$",
      "Phenol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2005_q103_opt2.svg]]",
      "o-Nitrophenol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2005_q103_opt3.svg]]",
      "o-Cresol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2005_q103_opt4.svg]]"
    ],
    3,
    "AIPMT 2005 · Properties Preparation And Uses Of Alcohols",
    "The strongly electron-withdrawing –NO₂ group (–M, –I) stabilizes the o-nitrophenoxide conjugate base, making o-nitrophenol the most acidic among the four."
  ],
  [
    "Which one of the following will not form a yellow precipitate on heating with an alkaline solution of iodine?",
    [
      "CH[[SUB:3]]CH(OH)CH[[SUB:3]]",
      "CH[[SUB:3]]CH[[SUB:2]]CH(OH)CH[[SUB:3]]",
      "CH[[SUB:3]]OH",
      "CH[[SUB:3]]CH[[SUB:2]]OH"
    ],
    3,
    "AIPMT 2004 · Properties Preparation And Uses Of Alcohols",
    "Formation of a yellow precipitate on heating\na compound with an alkaline solution of iodine is\nknown as iodoform reaction. Methyl alcohol does\nnot respond to this test. Iodoform test is exhibited\nby ethyl alcohol, acetaldehyde, acetone, methyl\nketones and those alcohols which possess\nCH[[SUB:3]]CH(OH) – group."
  ],
  [
    "n-propyl alcohol and isopropyl alcohol can be chemically distinguished by which reagent",
    [
      "PCl[[SUB:5]]",
      "reduction",
      "oxidation with potassium dichromate",
      "ozonolysis."
    ],
    3,
    "AIPMT 2002 · Properties Preparation And Uses Of Alcohols",
    "n-propyl alcohol on oxidation with K[[SUB:2]]Cr[[SUB:2]]O[[SUB:7]] gives\nan aldehyde which on further oxidation gives an\nacid.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_cb5f3561f16c.webp]]\n\nIsopropyl alcohol on oxidation gives a ketone\nwith the same number of carbon atoms as original\nalcohol.\n\n[[IMG:/assets/pyq-diagrams/chem-legacy/c_e14bb944639d.webp]]"
  ],
  [
    "When phenol is treated with CHCl[[SUB:3]] and NaOH, the product formed is",
    [
      "benzaldehyde",
      "salicylaldehyde",
      "salicylic acid",
      "benzoic acid."
    ],
    2,
    "AIPMT 2002 · Properties Preparation And Uses Of Phenols",
    "[[IMG:/assets/pyq-diagrams/chem-legacy/c_9d05ca6e0718.webp]]"
  ],
  [
    "Which of the following is correct?",
    [
      "On reduction, any aldehyde gives secondary alcohol.",
      "Reaction of vegetable oil with H[[SUB:2]]SO[[SUB:4]] gives glycerine",
      "Alcoholic iodine with NaOH gives iodoform.",
      "Sucrose on reaction with NaCl gives invert sugar."
    ],
    3,
    "AIPMT 2001 · Properties Preparation And Uses Of Alcohols",
    "C[[SUB:2]]H[[SUB:5]]OH + 4I[[SUB:2]] + NaOH $\\rightarrow$\n\nCHI[[SUB:3]] + NaI\n+ HCOONa + H[[SUB:2]]O\n\nIodoform is a pale yellow solid which crystallises in\nhexagonal plates."
  ],
  [
    "The ionization constant of phenol is higher than that of ethanol because",
    [
      "phenoxide ion is bulkier than ethoxide",
      "phenoxide ion is stronger base than ethoxide",
      "phenoxide ion is stabilized through delocalization",
      "phenoxide ion is less stable than ethoxide"
    ],
    3,
    "AIPMT 2000 · Properties Preparation And Uses Of Phenols",
    "$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{OH}\\ \\rightleftharpoons \\ \\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\bar{\\mathrm{O}}\\ +\\mathrm{H}^{+}$ and $\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{OH}\\ \\rightleftharpoons \\ \\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ \\bar{\\mathrm{O}}\\ +\\mathrm{H}^{+}$\nIn phenoxide ion the negative charge on oxygen is delocalised over the benzene ring (ortho and para positions) by resonance, so the ion is stabilised and the ionisation of phenol is favoured.\nIn ethoxide ion the charge stays on oxygen and the $+I$ effect of the ethyl group even intensifies it, so ethoxide is less stable and a stronger base.\nHence phenol ionises more and has the higher ionisation constant; bulk of the ion is not the reason."
  ],
  [
    "Ethyl chloride is converted into diethyl ether by",
    [
      "Wurtz synthesis",
      "Grignard reaction",
      "Perkin's reaction",
      "Williamson's synthesis"
    ],
    4,
    "AIPMT 1999 · Properties Preparation And Uses Of Ethers",
    "An alkyl halide reacts with a sodium alkoxide ($S_{N}2$) to give an ether; this is Williamson's synthesis.\n$\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{Cl}\\ +\\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ \\mathrm{ONa}\\ \\rightarrow \\ \\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ -\\mathrm{O}-\\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ +\\mathrm{NaCl}$\nWurtz reaction (Na, dry ether) would give butane, and the Grignard and Perkin reactions do not form ethers."
  ],
  [
    "Which one of the following compounds is resistant to nucleophilic attack by hydroxyl ions?",
    [
      "Methyl acetate",
      "Acetonitrile",
      "Dimethyl ether",
      "Acetamide"
    ],
    3,
    "AIPMT 1998 · Properties Preparation And Uses Of Ethers",
    "Methyl acetate, acetonitrile and acetamide have an electron-deficient carbon (C=O or C≡N) that $\\bar{\\mathrm{OH}}$ attacks: they are hydrolysed by alkali (ester → acetate + methanol, nitrile and amide → acetate + $\\mathrm{NH}_{3}$).\nDimethyl ether has no such multiple-bonded carbon, and $\\mathrm{CH}_{3}\\bar{\\mathrm{O}}$ is a very poor leaving group, so $\\bar{\\mathrm{OH}}$ does not attack it.\nEthers are therefore stable towards bases and nucleophiles."
  ],
  [
    "Reaction of ethylene oxide (oxirane) with a Grignard reagent (RMgX), followed by hydrolysis, leads to the formation of:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-1998_q101_1.svg]]",
    [
      "$R\\text{CH}(\\text{OH})R$",
      "$R\\text{CH}(\\text{OH})\\text{CH}_3$",
      "$R\\text{CH}_2\\text{CH}_2\\text{OH}$",
      "$R_2\\text{CHCH}_2\\text{OH}$"
    ],
    3,
    "AIPMT 1998 · Properties Preparation And Uses Of Alcohols",
    "Nucleophilic ring opening of ethylene oxide by RMgX adds two carbons and yields a primary alcohol RCH₂CH₂OH after hydrolysis."
  ],
  [
    "When 3,3-dimethyl-2-butanol is heated with $\\mathrm{H}_{2}\\mathrm{SO}_{4}$, the major product obtained is",
    [
      "2,3-dimethyl-2-butene",
      "cis and trans isomers of 2,3-dimethyl-2-butene",
      "2,3-dimethyl-1-butene",
      "3,3-dimethyl-1-butene."
    ],
    1,
    "AIPMT 1995 · Properties Preparation And Uses Of Alcohols",
    "$(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{C}-\\mathrm{CH}\\ (\\mathrm{OH}\\ )-\\mathrm{CH}_{3}$ is protonated and loses water, giving the 2° carbocation $(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{C}-\\mathrm{C}^{+}\\mathrm{H}-\\mathrm{CH}_{3}$.\nA 1,2-methyl shift converts it into the more stable 3° carbocation $(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}^{+}-\\mathrm{CH}\\ (\\mathrm{CH}_{3}\\ )-\\mathrm{CH}_{3}$.\nLoss of $\\mathrm{H}^{+}$ from the neighbouring CH gives the most substituted (Saytzeff) alkene $(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}=\\mathrm{C}(\\mathrm{CH}_{3}\\ )_{2}$, i.e. 2,3-dimethyl-2-butene.\nEach double-bond carbon of this alkene carries two identical $\\mathrm{CH}_{3}$ groups, so it has no cis–trans isomers."
  ],
  [
    "On heating glycerol with conc. $\\mathrm{H}_{2}\\mathrm{SO}_{4}$, a compound is obtained which has bad odour. The compound is",
    [
      "acrolein",
      "formic acid",
      "allyl alcohol",
      "glycerol sulphate."
    ],
    1,
    "AIPMT 1994 · Properties Preparation And Uses Of Alcohols",
    "Conc. $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ (or $\\mathrm{KHSO}_{4}$) acts as a dehydrating agent; on heating, glycerol loses two molecules of water.\n$\\mathrm{CH}_{2}\\mathrm{OH}\\ -\\mathrm{CHOH}\\ -\\mathrm{CH}_{2}\\ \\mathrm{OH}\\ \\rightarrow \\ \\mathrm{CH}_{2}\\ =\\mathrm{CH}\\ -\\mathrm{CHO}\\ +2\\mathrm{H}_{2}\\ \\mathrm{O}$\nThe product, acrolein (propenal), has a sharp, irritating smell; this reaction is used as a test for glycerol."
  ],
  [
    "The compound which does not react with sodium is",
    [
      "$\\mathrm{CH}_{3}\\mathrm{COOH}$",
      "$\\mathrm{CH}_{3}\\mathrm{CHOHCH}_{3}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{OH}$",
      "$\\mathrm{CH}_{3}\\mathrm{OCH}_{3}$"
    ],
    4,
    "AIPMT 1994 · Properties Preparation And Uses Of Alcohols",
    "Sodium reacts with compounds that have an acidic hydrogen on oxygen, liberating $\\mathrm{H}_{2}$: $2\\mathrm{ROH}\\ +2\\mathrm{Na}\\ \\rightarrow \\ 2\\mathrm{RONa}\\ +\\mathrm{H}_{2}$.\n$\\mathrm{CH}_{3}\\mathrm{COOH}$, $\\mathrm{CH}_{3}\\mathrm{CHOHCH}_{3}$ and $\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{OH}$ all contain an O–H group.\nDimethyl ether, $\\mathrm{CH}_{3}-\\mathrm{O}-\\mathrm{CH}_{3}$, has no hydrogen on oxygen, so it does not react with Na (sodium is even used to dry ethers)."
  ],
  [
    "Ethanol and dimethyl ether form a pair of functional isomers. The boiling point of ethanol is higher than that of dimethyl ether, due to the presence of",
    [
      "H-bonding in ethanol",
      "H-bonding in dimethyl ether",
      "$\\mathrm{CH}_{3}$ group in ethanol",
      "$\\mathrm{CH}_{3}$ group in dimethyl ether."
    ],
    1,
    "AIPMT 1993 · Properties Preparation And Uses Of Alcohols",
    "Both have the formula $\\mathrm{C}_{2}\\mathrm{H}_{6}\\ \\mathrm{O}$ (molar mass 46), so their van der Waals forces are similar.\nEthanol has an O–H group, so its molecules are associated through intermolecular hydrogen bonds, which need extra energy to break on boiling.\nDimethyl ether has no hydrogen on oxygen and cannot form such bonds, so it boils at about −24 °C against 78 °C for ethanol."
  ],
  [
    "Increasing order of acid strength among p-methoxyphenol, p-methylphenol and p-nitrophenol is",
    [
      "p-nitrophenol, p-methoxyphenol, p-methylphenol",
      "p-methylphenol, p-methoxyphenol, p-nitrophenol",
      "p-nitrophenol, p-methylphenol, p-methoxyphenol",
      "p-methoxyphenol, p-methylphenol, p-nitrophenol."
    ],
    4,
    "AIPMT 1993 · Properties Preparation And Uses Of Phenols",
    "Electron-withdrawing groups stabilise the phenoxide ion and raise acidity; electron-donating groups destabilise it and lower acidity.\n$-\\mathrm{NO}_{2}$ at the para position withdraws electrons (−R, −I), so p-nitrophenol is by far the strongest acid.\n$-\\mathrm{OCH}_{3}$ (+R) and $-\\mathrm{CH}_{3}$ (+I, hyperconjugation) both donate; the +R effect of para $-\\mathrm{OCH}_{3}$ is taken as the stronger, so p-methoxyphenol is the weakest acid.\nIncreasing acid strength: p-methoxyphenol $<$ p-methylphenol $<$ p-nitrophenol."
  ],
  [
    "Which one of the following on oxidation gives a ketone?",
    [
      "Primary alcohol",
      "Secondary alcohol",
      "Tertiary alcohol",
      "All of these."
    ],
    2,
    "AIPMT 1993 · Properties Preparation And Uses Of Alcohols",
    "Oxidation of an alcohol removes the H of the O–H group and one H from the carbon carrying OH.\nA 2° alcohol $\\mathrm{R}_{2}\\mathrm{CHOH}$ has one H on that carbon, so it gives a ketone: $\\mathrm{R}_{2}\\mathrm{CHOH}\\ \\overset{[\\mathrm{O}]}{\\rightarrow \\leftarrow }\\ \\mathrm{R}_{2}\\ \\mathrm{C}=\\mathrm{O}$.\nA 1° alcohol gives an aldehyde (and then an acid); a 3° alcohol has no H on that carbon and resists oxidation."
  ],
  [
    "What is formed when a primary alcohol undergoes catalytic dehydrogenation?",
    [
      "Aldehyde",
      "Ketone",
      "Alkene",
      "Acid"
    ],
    1,
    "AIPMT 1993 · Properties Preparation And Uses Of Alcohols",
    "When the vapour of a 1° alcohol is passed over heated copper (573 K), a molecule of hydrogen is removed.\n$\\mathrm{RCH}_{2}\\mathrm{OH}\\ \\overset{\\mathrm{Cu},\\text{ }573\\ \\text{ }\\mathrm{K}}{\\rightarrow \\leftarrow }\\ \\mathrm{RCHO}\\ +\\mathrm{H}_{2}$\nThe product is an aldehyde; a 2° alcohol would give a ketone, while a 3° alcohol gives an alkene (by dehydration)."
  ],
  [
    "Methanol is industrially prepared by",
    [
      "oxidation of $\\mathrm{CH}_{4}$ by steam at 900°C",
      "reduction of HCHO using $\\mathrm{LiAlH}_{4}$",
      "reaction HCHO with a solution of NaOH",
      "reduction of CO using $\\mathrm{H}_{2}$ and $\\mathrm{ZnO}-\\mathrm{Cr}_{2}\\ \\mathrm{O}_{3}$."
    ],
    4,
    "AIPMT 1992 · Properties Preparation And Uses Of Alcohols",
    "Methanol is made on a large scale from synthesis gas: CO is hydrogenated at high pressure (200–300 atm) and 573–673 K over a $\\mathrm{ZnO}-\\mathrm{Cr}_{2}\\ \\mathrm{O}_{3}$ catalyst.\n$\\mathrm{CO}+2\\mathrm{H}_{2}\\ \\overset{\\mathrm{ZnO}-\\mathrm{Cr}_{2}\\ \\mathrm{O}_{3}}{\\rightarrow \\leftarrow }\\ \\mathrm{CH}_{3}\\ \\mathrm{OH}$\n$\\mathrm{LiAlH}_{4}$ reduction or the Cannizzaro reaction of HCHO can also give methanol, but these are costly laboratory methods."
  ],
  [
    "HBr reacts fastest with",
    [
      "2-methylpropan-1-ol",
      "methylpropan-2-ol",
      "propan-2-ol",
      "propan-1-ol."
    ],
    2,
    "AIPMT 1992 · Properties Preparation And Uses Of Alcohols",
    "Alcohols react with HX by protonation of –OH and loss of water; for 3° and 2° alcohols the rate depends on the stability of the carbocation formed ($S_{N}1$).\nOrder of reactivity: 3° $>$ 2° $>$ 1°.\nMethylpropan-2-ol, $(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{COH}$, is the only 3° alcohol here; it forms the stable $(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{C}^{+}$ ion and reacts fastest."
  ],
  [
    "When phenol is treated with excess bromine water. It gives",
    [
      "m-bromophenol",
      "o- and p-bromophenols",
      "2,4-dibromophenol",
      "2,4,6-tribromophenol."
    ],
    4,
    "AIPMT 1992 · Properties Preparation And Uses Of Phenols",
    "The –OH group strongly activates the ring (+R) at the ortho and para positions.\nIn water, phenol partly ionises to the even more activated phenoxide ion and $\\mathrm{Br}_{2}$ is polarised, so all three o/p positions are brominated.\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{OH}\\ +3\\mathrm{Br}_{2}\\ \\rightarrow \\ \\mathrm{C}_{6}\\ \\mathrm{H}_{2}\\ \\mathrm{Br}_{3}\\ \\mathrm{OH}\\ \\downarrow +3\\mathrm{HBr}$\nA white precipitate of 2,4,6-tribromophenol forms (monobromination needs $\\mathrm{Br}_{2}$ in $\\mathrm{CS}_{2}$ at low temperature)."
  ],
  [
    "The compound which reacts fastest with Lucas reagent at room temperature is",
    [
      "butan-1-ol",
      "butan-2-ol",
      "2-methylpropan-1-ol",
      "2-methylpropan-2-ol."
    ],
    4,
    "AIPMT 1989 · Properties Preparation And Uses Of Alcohols",
    "Lucas reagent (conc. HCl + anhydrous $\\mathrm{ZnCl}_{2}$) converts alcohols into alkyl chlorides through carbocations; the insoluble chloride makes the solution turbid.\n3° alcohols give turbidity at once, 2° alcohols in about 5 minutes, and 1° alcohols not at all at room temperature.\n2-Methylpropan-2-ol, $(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{COH}$, is the only 3° alcohol, so it reacts fastest."
  ],
  [
    "Which one of the following compounds will be most readily attacked by an electrophile?",
    [
      "Chlorobenzene",
      "Benzene",
      "Phenol",
      "Toluene"
    ],
    3,
    "AIPMT 1989 · Properties Preparation And Uses Of Phenols",
    "Electrophilic substitution is faster when the ring is richer in electrons.\n–OH donates a lone pair strongly into the ring (+R), so phenol is highly activated.\n$-\\mathrm{CH}_{3}$ activates only weakly (+I, hyperconjugation), while –Cl deactivates (its −I effect outweighs +R).\nOrder of reactivity: phenol $>$ toluene $>$ benzene $>$ chlorobenzene."
  ],
  [
    "Propene, $\\mathrm{CH}_{3}\\mathrm{CH}\\ =\\mathrm{CH}_{2}$ can be converted into 1-propanol by oxidation. Indicate which set of reagents amongst the following is ideal for the above conversion?",
    [
      "$\\mathrm{KMnO}_{4}$ (alkaline)",
      "Osmium tetroxide ($\\mathrm{OsO}_{4}/\\mathrm{CH}_{2}\\ \\mathrm{Cl}_{2}$)",
      "$\\mathrm{B}_{2}\\mathrm{H}_{6}$ and alk. $\\mathrm{H}_{2}\\mathrm{O}_{2}$",
      "$\\mathrm{O}_{3}/\\mathrm{Zn}$."
    ],
    3,
    "AIPMT 1989 · Properties Preparation And Uses Of Alcohols",
    "Hydroboration–oxidation adds H and OH across the double bond in the anti-Markovnikov sense: boron, and finally OH, goes to the terminal carbon.\n$6\\mathrm{CH}_{3}\\ \\mathrm{CH}\\ =\\mathrm{CH}_{2}\\ +\\mathrm{B}_{2}\\ \\mathrm{H}_{6}\\ \\rightarrow \\ 2(\\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ )_{3}\\mathrm{B}$\n$(\\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ )_{3}\\mathrm{B}+3\\mathrm{H}_{2}\\ \\mathrm{O}_{2}\\ \\overset{\\bar{\\mathrm{OH}}}{\\rightarrow \\leftarrow }\\ 3\\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}\\ +\\mathrm{B}(\\mathrm{OH}\\ )_{3}$\nAlkaline $\\mathrm{KMnO}_{4}$ and $\\mathrm{OsO}_{4}$ give the diol (propane-1,2-diol), and $\\mathrm{O}_{3}/\\mathrm{Zn}$ cleaves the C=C bond into aldehydes."
  ],
  [
    "Phenol is heated with $\\mathrm{CHCl}_{3}$ and aqueous KOH when salicylaldehyde is produced. This reaction is known as",
    [
      "Rosenmund's reaction",
      "Reimer-Tiemann reaction",
      "Friedel-Crafts reaction",
      "Sommelet reaction."
    ],
    2,
    "AIPMT 1989 · Properties Preparation And Uses Of Phenols",
    "In alkali, $\\mathrm{CHCl}_{3}$ gives dichlorocarbene, $:\\mathrm{CCl}_{2}$, which attacks the ortho position of the phenoxide ion.\nThe $-\\mathrm{CHCl}_{2}$ group so formed is hydrolysed by the alkali to –CHO, and acidification gives salicylaldehyde (2-hydroxybenzaldehyde).\nThis ortho-formylation of phenol is the Reimer–Tiemann reaction.\nRosenmund's reaction reduces acid chlorides to aldehydes; the Sommelet reaction converts benzyl halides to aldehydes with hexamine."
  ],
  [
    "Which one is formed when sodium phenoxide is heated with ethyl iodide?",
    [
      "Phenetole",
      "Ethyl phenyl alcohol",
      "Phenol",
      "None of these"
    ],
    1,
    "AIPMT 1988 · Properties Preparation And Uses Of Ethers",
    "This is Williamson's synthesis: the phenoxide ion displaces iodide from ethyl iodide by $S_{N}2$.\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{ONa}\\ +\\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ \\mathrm{I}\\rightarrow \\ \\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{OC}_{2}\\ \\mathrm{H}_{5}\\ +\\mathrm{NaI}$\nThe product, ethoxybenzene ($\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{OC}_{2}\\ \\mathrm{H}_{5}$), is called phenetole."
  ],
  [
    "Phenol is heated with $\\mathrm{CHCl}_{3}$ and aqueous KOH when salicylaldehyde is produced. This reaction is known as",
    [
      "Rosenmund's reaction",
      "Reimer-Tiemann reaction",
      "Friedel-Crafts reaction",
      "Sommelet reaction."
    ],
    2,
    "AIPMT 1988 · Properties Preparation And Uses Of Phenols",
    "In alkali, $\\mathrm{CHCl}_{3}$ gives dichlorocarbene, $:\\mathrm{CCl}_{2}$, which attacks the ortho position of the phenoxide ion.\nThe $-\\mathrm{CHCl}_{2}$ group so formed is hydrolysed by the alkali to –CHO, and acidification gives salicylaldehyde (2-hydroxybenzaldehyde).\nThis ortho-formylation of phenol is the Reimer–Tiemann reaction.\nRosenmund's reaction reduces acid chlorides to aldehydes; the Sommelet reaction converts benzyl halides to aldehydes with hexamine."
  ],
  [
    "Lucas reagent is",
    [
      "conc. HCl and anhydrous $\\mathrm{ZnCl}_{2}$",
      "conc. $\\mathrm{HNO}_{3}$ and hydrous $\\mathrm{ZnCl}_{2}$",
      "conc. HCl and hydrous $\\mathrm{ZnCl}_{2}$",
      "conc. $\\mathrm{HNO}_{3}$ and anhydrous $\\mathrm{ZnCl}_{2}$."
    ],
    1,
    "AIPMT 1988 · Properties Preparation And Uses Of Alcohols",
    "Lucas reagent is a solution of anhydrous zinc chloride in concentrated hydrochloric acid.\nAnhydrous $\\mathrm{ZnCl}_{2}$ is a Lewis acid: it bonds to the oxygen of –OH and helps it leave, so that $\\bar{\\mathrm{Cl}}$ can replace it.\nThe reagent distinguishes 1°, 2° and 3° alcohols by how fast turbidity (insoluble alkyl chloride) appears."
  ]
];

export const chem25Pyqs: Question[] = buildChapterPyqs('chem-ch25', RAW_PYQS);
