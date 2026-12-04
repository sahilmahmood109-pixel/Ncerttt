import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "$\\text{ The following carbocation is stabilized by the interaction of the empty }p\\text{ orbital with }$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0g3zf/a48184ef-7782-43eb-a348-676edc23b0f4/5fb58fb0-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0g3zg.png]]",
    [
      "empty $\\sigma ^{*}$ and empty $\\pi ^{*}$ orbitals",
      "filled $\\sigma$ and filled $\\pi$ orbitals",
      "empty $\\sigma$ and empty $\\pi ^{*}$ orbitals",
      "empty $\\sigma ^{*}$ and filled $\\pi$ orbitals"
    ],
    2,
    "RE-NEET 2026 · Stability Of Intermediate",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fp5m/f51927b0-c268-40ac-b38c-0e2b17ab2937/544147a0-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fp5n.png]]\nDue to resonance it is stabilised by filled $\\pi$ orbital.\nDue to hyperconjugation, it is stabilised by filled $\\sigma$ orbitals."
  ],
  [
    "$\\text{ The correct IUPAC name of the following compound is : }$\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg18mi/533dfb5f-8f07-4c6a-b102-a41f5208a818/3f6a04a0-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg18mj.png]]",
    [
      "3-ethyl-5-methylheptane",
      "2,4-diethylhexane",
      "3-methyl-5-ethylheptane",
      "3,5-diethylhexane"
    ],
    1,
    "NEET 2026 · Iupac Nomenclature",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg11db/195f4322-3b66-4979-a5dc-d200afddd19b/39cf3bf0-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg11dc.png]]\nIUPAC name : 3-ethyl-5-methylheptane\n\n• Numbering of parent chain should follow lowest locant rule.\n\n• Prefixes should be written in alphabetical order."
  ],
  [
    "During Lassaigne's test, the elements present in an organic compound are converted from :",
    [
      "Ionic form to ionic form",
      "Covalent form to ionic form",
      "Covalent form to covalent form",
      "Ionic form to covalent form"
    ],
    2,
    "NEET 2026 · Qualitative Analysis Of Organic Compounds",
    "In Lassaigne's test, the elements present in an organic compound are converted from covalent form to ionic form.\nSo, the correct answer is:\nOption B: Covalent form to ionic form\nReason:\nIn organic compounds, elements like nitrogen, sulphur, and halogens are usually present in the covalent state. Since covalent compounds do not give the usual ionic reactions directly, the compound is fused with sodium. This converts these elements into ionic sodium salts, such as:\n$\\text{NaCN, Na}_{2}\\text{S, NaX}$\nThese ionic forms can then be easily tested.\nTherefore, the answer is:\n$\\underline{\\text{Covalent form to ionic form}}$"
  ],
  [
    "Which one of the following reactions does NOT belong to \"Lassaigne's test\"?",
    [
      "$\\mathrm{Na}+\\mathrm{X}\\overset{}{\\underset{\\Delta }{\\rightarrow \\leftarrow }}\\ +\\mathrm{NaX}$",
      "$2\\mathrm{CuO}\\ +\\mathrm{C}\\overset{}{\\underset{\\Delta }{\\rightarrow \\leftarrow }}\\ 2\\mathrm{Cu}\\ +\\mathrm{CO}_{2}$",
      "$\\mathrm{Na}+\\mathrm{C}+\\mathrm{N}\\underset{\\Delta }{\\longrightarrow }\\ \\mathrm{NaCN}$",
      "$2\\mathrm{Na}\\ +\\mathrm{S}\\underset{\\Delta }{\\longrightarrow }\\ \\mathrm{Na}_{2}\\ \\text{ }\\mathrm{S}$"
    ],
    2,
    "NEET 2025 · Qualitative Analysis Of Organic Compounds",
    "Nitrogen, sulphur, halogens and phosphorus present in an organic compound are detected by \"Lassaigne's test\".\n\n$\\mathrm{Na}+\\mathrm{C}+\\mathrm{N}\\overset{\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{NaCN}2\\mathrm{Na}\\ +\\mathrm{S}\\overset{\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{Na}_{2}\\ \\text{ }\\mathrm{S}$\n$\\mathrm{Na}+\\mathrm{X}\\overset{\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{NaX}_{(\\mathrm{X}=\\mathrm{Cl},\\mathrm{Br},\\mathrm{l})}$"
  ],
  [
    "How many products (including stereoisomers) are expected from monochlorination of the following compound?\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqs2mh9/b3add9c6-c4ff-4c68-8735-8418a58f6374/badf1fd0-3251-11f0-9497-ffe8ce0d3464/file-jaoe38c1maqs2mha.png]]",
    [
      "5",
      "6",
      "2",
      "3"
    ],
    2,
    "NEET 2025 · Isomerism",
    "Possible monochlorination products:\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqs3c38/11375c88-22ca-4293-a802-c6782b298f29/cea7ab40-3251-11f0-9497-ffe8ce0d3464/file-jaoe38c1maqs3c39.png]]\n\nTotal 6 isomers."
  ],
  [
    "Total number of possible isomers (both structural as well as stereoisomers) of cyclic ethers of molecular formula $\\mathrm{C}_{4}\\mathrm{H}_{8}\\ \\mathrm{O}$ is :",
    [
      "10",
      "11",
      "6",
      "8"
    ],
    1,
    "NEET 2025 · Isomerism",
    "For cyclic ethers O should be in ring * carbon here is chiral\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1maqvlqgm/020ead98-e062-43f9-85ed-1697d7147000/89b57d60-325f-11f0-99a5-1f284161922b/file-6y3zli1maqvlqgn.png]]\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1maqvm6wo/4330caca-8aac-41dd-94f2-bba34169fbe1/9669bf80-325f-11f0-99a5-1f284161922b/file-6y3zli1maqvm6wp.png]]\n\nTotal number of isomers $=2+1+1+1+2+1+2=10$"
  ],
  [
    "Among the given compounds I-III, the correct order of bond dissociation energy of C-H bond marked with * is :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1maqwz74n/aee4055d-f622-42ac-9894-9bf83781f22d/e93b6e70-3264-11f0-99a5-1f284161922b/file-6y3zli1maqwz74o.png]]",
    [
      "III $>$ II $>$ I",
      "II $>$ III $>$ I",
      "II $>$ I $>$ III",
      "I $>$ II $>$ III"
    ],
    3,
    "NEET 2025 · Stability Of Intermediate",
    "I.\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1maqx12qa/8efcef55-5d3a-4999-8a7e-ed7bf1a25959/1d73cf20-3265-11f0-99a5-1f284161922b/file-6y3zli1maqx12qb.png]]\ncarbon of this bond is sp${}^{2}$ hybridised\nII.\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1maqx1r00/902f3f46-10d7-4e5c-bf2e-d91d14a36659/30334f00-3265-11f0-99a5-1f284161922b/file-6y3zli1maqx1r01.png]]\ncarbon of this bond is sp hybridised\nIII.\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1maqx2a6k/6a552268-875b-4269-b938-834702357e56/3f04a4c0-3265-11f0-99a5-1f284161922b/file-6y3zli1maqx2a6l.png]]\ncarbon of this bond is sp${}^{3}$ hybridised\nHigher the percentage s character, stronger is C-H bond. Correct order of bond dissociation energy of C-H bond:\n$II>I>III$"
  ],
  [
    "Match List-I with List-II\n\n[[TABLE]]\n[[TH]] || List - I (Mixture) || || List - II (Method of separation)\nA || $\\mathrm{CHCl}_{3}+\\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{NH}_{2}$ || I || Distillation under reduced pressure\nB || Crude oil in petroleum industry || II || Steam distillation\nC || Glycerol from spent-lye || III || Fractional distillation\nD || Aniline - water || IV || Simple distillation\n[[/TABLE]]\n\nChoose the correct answer from the options given below:",
    [
      "A-III, B-IV, C-I, D-II",
      "A-III, B-IV, C-II, D-I",
      "A-IV, B-III, C-I, D-II",
      "A-IV, B-III, C-II, D-I"
    ],
    3,
    "NEET 2025 · Purification Of Organic Compounds",
    "[[TABLE]]\n[[TH]] || List - I (Mixture) || || List - II (Method of separation)\nA || $\\mathrm{CHCl}_{3}+\\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{NH}_{2}$ || I || Simple distillation\nB || Crude oil in petroleum industry || II || Fractional distillation\nC || Glycerol from spent-lye || III || Distillation under reduced pressure\nD || Aniline - water || IV || Steam distillation\n[[/TABLE]]"
  ],
  [
    "Which one of the following compounds can exist as cis-trans isomers?",
    [
      "1, 1-Dimethylcyclopropane",
      "1, 2-Dimethylcyclohexane",
      "Pent-1-ene",
      "2-Methylhex-2-ene"
    ],
    2,
    "NEET 2025 · Isomerism",
    "Cis-trans isomers shown by:\nCondition: Restricted rotation around double bond\nOr\nDifferent group around double bond\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mar0cdri/b6db3c86-8cf3-4b5f-9c58-8d079738403f/1343db00-3272-11f0-9170-5f0db76e6cec/file-jaoe38c1mar0cdrk.png]]"
  ],
  [
    "Match List-I with List-II\n\n[[TABLE]]\n[[TH]] || List - I (Ion) || || List - II (Group Number in Cation Analysis)\nA || $\\mathrm{Co}^{2+}$ || I || Group-I\nB || $\\mathrm{Mg}^{2+}$ || II || Group-III\nC || $\\mathrm{Pb}^{2+}$ || III || Group-IV\nD || $\\mathrm{Al}^{3+}$ || IV || Group-VI\n[[/TABLE]]\n\nChoose the correct answer from the options given below :",
    [
      "A-III, B-II, C-IV, D-I",
      "A-III, B-II, C-I, D-IV",
      "A-III, B-IV, C-II, D-I",
      "A-III, B-IV, C-I, D-II"
    ],
    4,
    "NEET 2025 · Qualitative Analysis Of Organic Compounds",
    "[[TABLE]]\n[[TH]] || List - I (Ion) || || List - II (Group Number in Cation Analysis)\nA || $\\mathrm{Co}^{2+}$ || I || Group-IV\nB || $\\mathrm{Mg}^{2+}$ || II || Group-VI\nC || $\\mathrm{Pb}^{2+}$ || III || Group-I\nD || $\\mathrm{Al}^{3+}$ || IV || Group-III\n[[/TABLE]]"
  ],
  [
    "The correct IUPAC name of the compound\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly02xdyu/03fae68a-baf5-4848-8f27-c7cc065529fb/6b972960-3610-11ef-89cd-638d7b23690e/file-jaoe38c1ly02xdyv.png]]\n\nis :",
    [
      "4-ethyl-1-fluoro-2-nitrobenzene",
      "4-ethyl-1-fluoro-6-nitrobenzene",
      "3-ethyl-6-fluoro-1-nitrobenzene",
      "1-ethyl-4-fluoro-3-nitrobenzene"
    ],
    1,
    "NEET 2024 (Re-Examination) · Iupac Nomenclature",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly0307i7/6ee881f0-7bfa-431d-97f7-543846fae667/ba06a8f0-3610-11ef-89cd-638d7b23690e/file-jaoe38c1ly0307i8.png]]\n\n$\\text{ 4-ethyl-1-fluoro-2-nitrobenzene }$"
  ],
  [
    "A steam volatile organic compound which is immiscible with water has a boiling point of $250^{\\circ }\\mathrm{C}$. During steam distillation, a mixture of this organic compound and water will boil :",
    [
      "above $100^{\\circ }\\mathrm{C}$ but below $250^{\\circ }\\mathrm{C}$",
      "above $250^{\\circ }\\mathrm{C}$",
      "at $250^{\\circ }\\mathrm{C}$",
      "close to but below $100^{\\circ }\\mathrm{C}$"
    ],
    4,
    "NEET 2024 (Re-Examination) · Purification Of Organic Compounds",
    "Steam distillation is a separation technique used for purifying organic compounds that are immiscible with water and have high boiling points. In this method, the organic compound co-distills with water. The key concept here is that the total vapor pressure of the mixture is the sum of the vapor pressures of the organic compound and water. When the total vapor pressure equals atmospheric pressure, the mixture will boil.\nFor a compound that has a boiling point of $250^{\\circ }\\mathrm{C}$ and is immiscible with water, during steam distillation, the boiling point of the mixture will be influenced by both the vapor pressure of water and the organic compound. Since water has a boiling point of $100^{\\circ }\\mathrm{C}$, steam distillation allows the mixture to boil at a temperature lower than the boiling point of the organic compound when in pure form. This is because the partial pressures of both the water and the organic compound add up to reach the atmospheric pressure more quickly than either would alone.\nPractically, the mixture will boil at a temperature close to the boiling point of water, which is $100^{\\circ }\\mathrm{C}$. Hence, the correct answer is:\nOption D close to but below $100^{\\circ }\\mathrm{C}$"
  ],
  [
    "Match List-I with List-II :\n\n[[TABLE]]\n[[TH]] || List - I (Test/reagent) || || List - II (Radical identified)\n(A) || Lake Test || (I) || NO${}_{3}^{-}$\n(B) || Nessler's Reagent || (II) || Fe${}^{3+}$\n(C) || Potassium sulphocyanide || (III) || Al${}^{3+}$\n(D) || Brown Ring Test || (IV) || NH${}_{4}^{+}$\n[[/TABLE]]\n\nChoose the correct answer from the options given below :",
    [
      "A-IV, B-II, C-III, D-I",
      "A-II, B-IV, C-III, D-I",
      "A-II, B-III, C-IV, D-I",
      "A-III, B-IV, C-II, D-I"
    ],
    4,
    "NEET 2024 (Re-Examination) · Qualitative Analysis Of Organic Compounds",
    "$\\text{ Lake test }\\ -\\ \\mathrm{Al}^{3+}$\n$\\text{ Nessler’s reagent }\\ -\\ \\mathrm{NH}_{4}^{+}$\n$\\text{Potassium sulphocyanide }\\ -\\ \\mathrm{Fe}^{3+}$\n$\\text{ Brown ring test }\\ -\\ \\mathrm{NO}_{3}^{-}$"
  ],
  [
    "Methyl group attached to a positively charged carbon atom stabilizes the carbocation due to",
    [
      "–I inductive effect",
      "electromeric effect",
      "hyperconjugation",
      "mesomeric effect"
    ],
    3,
    "NEET 2024 (Re-Examination) · Stability Of Intermediate",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly0vcpe0/41a8de4f-608b-43d0-92f2-49e6fc740042/952aa080-367f-11ef-9361-ddcbb8a49b50/file-jaoe38c1ly0vcpe1.png]]\n\nMethyl group attached to a positively charged carbon atom stabilizes the carbocation due to hyperconjugation and +I effect."
  ],
  [
    "The most stable carbocation among the following is :",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvw4xdnv/d3db1ac2-12bc-42fc-ad8c-d974246f2bc6/ac4203b0-0c4c-11ef-80c6-772aa978e693/file-1lvw4xdnw.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvw4xqj9/953db0e9-ed99-4202-93d8-a25a36678487/b6337c50-0c4c-11ef-80c6-772aa978e693/file-1lvw4xqja.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvw4y4kx/3e9df747-807d-4f59-be7c-6fae4dd7ed16/c10d5920-0c4c-11ef-80c6-772aa978e693/file-1lvw4y4ky.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvw4yg08/1b6297aa-a235-47fd-88ac-ad7ee00f3256/c9e09080-0c4c-11ef-80c6-772aa978e693/file-1lvw4yg09.png]]"
    ],
    4,
    "NEET 2024 · Stability Of Intermediate",
    "The stability of carbocation can be described by the hyperconjugation. Greater the extent of hyperconjugation, more is the stability of carbocation.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lvw4zo4u/831229db-c89f-43e8-95b0-9e14702e80fe/ebf737f0-0c4c-11ef-80c6-772aa978e693/file-1lvw4zo4v.png]]\n\nStability order of carbocations $=(4)>(2)>(1)>(3)$"
  ],
  [
    "A compound with a molecular formula of $\\mathrm{C}_{6}\\mathrm{H}_{14}$ has two tertiary carbons. Its IUPAC name is :",
    [
      "n-hexane",
      "2-methylpentane",
      "2,3-dimethylbutane",
      "2,2-dimethylbutane"
    ],
    3,
    "NEET 2024 · Iupac Nomenclature",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1lvwm7weh/d53e28ea-d80d-4fb9-bfa5-64e2be0701c5/4c0562a0-0c90-11ef-b793-21d3b99c5566/file-1lvwm7wej.png]]"
  ],
  [
    "On heating, some solid substances change from solid to vapour state without passing through liquid state. The technique used for the purification of such solid substances based on the above principle is known as",
    [
      "Crystallization",
      "Sublimation",
      "Distillation",
      "Chromatography"
    ],
    2,
    "NEET 2024 · Purification Of Organic Compounds",
    "The technique described in the question is known as sublimation. Sublimation is a process where a solid turns directly into a gas without passing through the intermediate liquid state. This physical change occurs under specific conditions of temperature and pressure and is characteristic of certain substances.\nOption B: Sublimation is the correct answer because it directly describes the process of solid substances transforming into vapour without becoming liquid first. For example, substances like iodine, naphthalene, and dry ice (solid carbon dioxide) sublimate when heated under normal atmospheric conditions. Sublimation is not only a fascinating chemical process but is also exploited in various scientific and industrial applications, including purification of substances, where impurities do not sublimate and can thus be easily separated from the vaporized material.\nThe other options provided do not describe this process:\n\n• Crystallization (Option A) involves the formation of solid crystals from a homogeneous solution. It is typically used to purify solids wherein the impurities remain dissolved in the solvent.\n\n• Distillation (Option C) is a process used to separate mixtures based on differences in the conditions required to change the phase (liquid phase) of the components of the mixture. It does not involve direct transition from solid to gas.\n\n• Chromatography (Option D) is a method for separating components of a mixture based on differences in their movement through a stationary medium under the influence of a solvent or carrier gas. It does not involve the phase transition of solid to gas directly."
  ],
  [
    "During the preparation of Mohr's salt solution (Ferrous ammonium sulphate), which of the following acid is added to prevent hydrolysis of $\\mathrm{Fe}^{2+}$ ion?",
    [
      "dilute hydrochloric acid",
      "concentrated sulphuric acid",
      "dilute nitric acid",
      "dilute sulphuric acid"
    ],
    4,
    "NEET 2024 · Qualitative Analysis Of Organic Compounds",
    "Mohr's salt is the ammonium iron(II) sulfate, with the chemical formula $(\\mathrm{NH}_{4}\\ )_{2}\\mathrm{Fe}(\\mathrm{SO}_{4}\\ )_{2}\\cdot 6\\mathrm{H}_{2}\\ \\mathrm{O}$. It is known for its stability compared to the other iron(II) salts which tend to readily oxidize to iron(III) salts when exposed to the air. To prevent the oxidation and hydrolysis of the $\\mathrm{Fe}^{2+}$ ion during the preparation of Mohr's salt, an acid is added. This acid serves several purposes: it maintains the acidic environment necessary to prevent hydrolysis, aids in the solubilization of iron(II) sulfate, and minimizes the oxidation of $\\mathrm{Fe}^{2+}$ ions to $\\mathrm{Fe}^{3+}$.\nThe options provided give four different types of acids, from which one needs to be selected for the preparation of this salt. We can evaluate them based on their appropriateness:\n\n• Dilute Hydrochloric Acid: While capable of maintaining a low pH to prevent oxidation, HCl can potentially introduce chloride ions ($\\bar{\\mathrm{Cl}}$), which can form complexes with iron, changing the composition of the solution.\n\n• Concentrated Sulphuric Acid: This choice is too strong and can lead to excessive acidity as well as potential safety issues during handling and dilution. It is unnecessary for this application.\n\n• Dilute Nitric Acid: Nitric acid is an oxidizing agent and can promote the oxidation of $\\mathrm{Fe}^{2+}$ to $\\mathrm{Fe}^{3+}$, which is undesirable in the preparation of Mohr's salt.\n\n• Dilute Sulphuric Acid: This is a very common choice since it helps maintain the stability of the $\\mathrm{Fe}^{2+}$ ion without contributing extraneous ions that could form undesired complexes or products. Moreover, it keeps the solution acidic, helping prevent oxidation and hydrolysis, while not introducing any oxidizing characteristics.\n\nGiven these considerations, the best choice for preventing hydrolysis of the $\\mathrm{Fe}^{2+}$ ion during the preparation of Mohr's salt is Dilute Sulphuric Acid (Option D). This is because it maintains the suitable acidic conditions needed for stabilizing the ferrous ion and does not interfere with the redox stability of the iron by providing an oxidative chemical environment."
  ],
  [
    "Match List - I with List - II\n\n[[TABLE]]\n[[TH]] || List - I (Mixtures/Sample) || || List - II (Technique used for purification)\n(A) || Glycerol from spent lye || (I) || Steam distillation\n(B) || Chloroform + Aniline || (II) || Fractional distillation\n(C) || Fractions of crude oil || (III) || Distillation under reduced pressure\n(D) || Aniline + Water || (IV) || Distillation\n[[/TABLE]]\n\nChoose the correct answer from the options given below :",
    [
      "(A) - (III), (B) - (IV), (C) - (II), (D) - (I)",
      "(A) - (IV), (B) - (II), (C) - (I), (D) - (III)",
      "(A) - (I), (B) - (II), (C) - (III), (D) - (IV)",
      "(A) - (I), (B) - (III), (C) - (II), (D) - (IV)"
    ],
    1,
    "NEET 2023 Manipur · Purification Of Organic Compounds",
    "(A) Glycerol from spent lye $\\rightarrow$ Distillation under reduced pressure\n(B) Chloroform + Aniline $\\rightarrow$ Distillation\n(C) Fractions of crude oil $\\rightarrow$ Fractional distillation\n(D) Aniline + H${}_{2}$O $\\rightarrow$ Steam distillation"
  ],
  [
    "Which amongst the following compounds/species is least basic?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1litn0utq/0d0b7ff4-617e-4e1c-9592-be168e27f567/4764d2e0-098e-11ee-a44e-8b2ccbee719a/file-6y3zli1litn0utr.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1litn0r8n/9937be1d-b907-470e-8112-ed74e945d11d/449fbf70-098e-11ee-a44e-8b2ccbee719a/file-6y3zli1litn0r8o.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1litn0nlq/6848d721-4db1-4b5c-9943-7cfbba45d91d/41d099e0-098e-11ee-a44e-8b2ccbee719a/file-6y3zli1litn0nlr.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1litn0jz4/54873064-e0bb-4f6f-81d9-70bb3c7a5b4a/3f032200-098e-11ee-a44e-8b2ccbee719a/file-6y3zli1litn0jz5.png]]"
    ],
    2,
    "NEET 2023 Manipur · Acid And Base Strength",
    "A base is a substance that can easily donate a lone pair of electrons to accept a proton ($H^{+}$). To find out which of these species is the least basic, let us look at how available the lone pairs of electrons are in each case.\nLet us examine the neutral molecules in Option A and Option C first.\nOption A is urea, $(\\text{H}_{2}\\text{N})_{2}\\text{C=O}$, and Option C is guanidine, $(\\text{H}_{2}\\text{N})_{2}\\text{C=NH}$. Both of these are neutral molecules and have lone pairs on their nitrogen and oxygen atoms. Because they are electrically neutral, they can easily accept a proton. In fact, guanidine is a very strong organic base because accepting a proton gives a highly stable cation.\nNow look at Option B and Option D. Both of these species already carry a positive charge, meaning they have already accepted a proton. Adding another $H^{+}$ ion to an already positively charged species is very difficult due to strong electrostatic repulsion between like charges. Also, the lone pairs on the remaining $-\\text{NH}_{2}$ groups are pulled tightly towards the positive charge through resonance, making them unavailable for donation. So, the positively charged species in Option B and Option D are much less basic than the neutral molecules in Option A and Option C.\nTo choose the least basic species between Option B and Option D, let us compare them closely:\n\n• Option B is protonated urea: $(\\text{H}_{2}\\text{N})_{2}\\text{C}^{+}\\ -\\text{OH}$\n\n• Option D is protonated guanidine (guanidinium ion): $(\\text{H}_{2}\\text{N})_{2}\\text{C}=\\text{NH}_{2}^{+}$\n\nIn Option B, the central carbon atom is attached to two nitrogen atoms and one oxygen atom. Oxygen is more electronegative than nitrogen. Because of its higher electronegativity, the oxygen atom pulls electron density away from the rest of the molecule much more strongly (stronger $-I$ effect) than the nitrogen atom in Option D.\nFurthermore, the lone pairs on the two $-\\text{NH}_{2}$ groups in Option B are strongly delocalized into the empty orbital of the positively charged carbon atom to stabilize it. Because the electron density is held very tightly due to the positive charge and the presence of the electronegative oxygen atom, Option B has the least tendency to donate a lone pair to another proton.\nTherefore, Option B is the least basic species among the given options.\nCorrect Answer: Option B"
  ],
  [
    "Which amongst the following compounds will show geometrical isomerism?",
    [
      "Pent-1-ene",
      "2, 3-Dimethylbut-2-ene",
      "2-Methylprop-1-ene",
      "3, 4-Dimethylhex-3-ene"
    ],
    4,
    "NEET 2023 Manipur · Isomerism",
    "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1litmxprd/29942e47-8cda-44b5-957c-e3c4de63ddd9/f00dd0a0-098d-11ee-a44e-8b2ccbee719a/file-6y3zli1litmxpre.png]]"
  ],
  [
    "Given below are two statements:\nStatement I : In an organic compound, when inductive and electromeric effects operate in opposite directions, the inductive effect predominates.\nStatement II : Hyperconjugation is observed in o-xylene.\nIn the light of the above statements, choose the correct answer from the options given below :",
    [
      "Statement-I is true but Statement-II is false.",
      "Statement-I is false but Statement-II is true.",
      "Both Statement-I and Statement-II are true.",
      "Both Statement-I and Statement-II are false."
    ],
    2,
    "NEET 2023 Manipur · Electron Displacement Effect",
    "To address these statements, let's analyze each one :\nStatement I : \"In an organic compound, when inductive and electromeric effects operate in opposite directions, the inductive effect predominates.\"\n\n• The inductive effect refers to the transmission of charge through a chain of atoms in a molecule by electrostatic induction. It's a permanent effect.\n\n• The electromeric effect is a temporary effect, occurring when a reagent approaches a double bond or a polar molecule and causes electrons to shift entirely from one atom to another.\n\n• Generally, in organic chemistry, the inductive effect is considered to be a weaker effect compared to the electromeric effect. When both effects are present and oppose each other, the electromeric effect, being a more dominant electronic effect, usually prevails.\n\nStatement II : \"Hyperconjugation is observed in o-xylene.\"\n\n• Hyperconjugation is a phenomenon where electrons in a sigma bond (usually C-H or C-C) are delocalized into an adjacent empty or partially filled p-orbital or pi-orbital, stabilizing the system.\n\n• o-Xylene is an aromatic compound with two methyl groups attached to the benzene ring in ortho positions. However, hyperconjugation typically occurs in alkenes or carbocations where there is an adjacent p-orbital. In o-xylene, the aromatic system is already stabilized by resonance, and the hyperconjugation of the methyl groups does not significantly contribute to this stability.\n\nBased on these explanations :\n\n• Statement I is false because the electromeric effect is generally stronger than the inductive effect.\n\n• Statement II is true as hyperconjugation can be observed in o-xylene, although its impact on the molecule's stability is minimal compared to the aromatic resonance.\n\nThus, the correct option is :\n\nOption B : Statement-I is false but Statement-II is true."
  ],
  [
    "The number of $\\sigma$ bonds, $\\pi$ bonds and lone pair of electrons in pyridine, respectively are:",
    [
      "12, 3, 0",
      "11, 3, 1",
      "12, 2, 1",
      "11, 2, 0"
    ],
    2,
    "NEET 2023 · Iupac Nomenclature",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1lho6vn9k/c1c705b8-60be-47d5-aaf4-d15e1c0bce0d/01d0d080-f2c3-11ed-809d-67228f56bb79/file-1lho6vn9l.png]]"
  ],
  [
    "In Lassaigne's extract of an organic compound, both nitrogen and sulphur are present, which gives blood red colour with $\\mathrm{Fe}^{3+}$ due to the formation of-",
    [
      "NaSCN",
      "$[\\mathrm{Fe}(\\mathrm{CN}\\ )_{5}\\mathrm{NOS}\\ ]^{4-}$",
      "$[\\mathrm{Fe}(\\mathrm{SCN}\\ )]^{2+}$",
      "$\\mathrm{Fe}_{4}[\\mathrm{Fe}\\ (\\mathrm{CN}_{6}\\ )\\ ]_{3}\\ \\cdot \\mathrm{xH}_{2}\\ \\mathrm{O}$"
    ],
    3,
    "NEET 2023 · Purification Of Organic Compounds",
    "Sol. In case nitrogen and sulphur both are present in an organic compound, sodium thiocyanate is formed, it give blood red colour and no prussian blue since there are no free cyanide Ions\n$\\mathrm{Na}+\\mathrm{C}+\\mathrm{N}+\\mathrm{S}\\rightarrow \\ \\mathrm{NaSCN}$\n$\\mathrm{Fe}^{+3}+\\mathrm{SCN}^{\\ominus }\\ \\longrightarrow \\ [\\mathrm{Fe}(\\mathrm{SCN}\\ )]^{2+}$ Blood red"
  ],
  [
    "Consider the following compounds/species:\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mpfjrepq/f028fdfe-8b33-41a7-ab06-749f119cb5f2/d97ad5e0-551b-11f1-b615-554cc3124049/file-6y3zli1mpfjrepr.png]]\n\nThe number of compounds/species which obey Huckel's rule is ___________.",
    [
      "6",
      "2",
      "5",
      "4"
    ],
    4,
    "NEET 2023 · Aromaticity",
    "Huckle's rule = (4n + 2)$\\pi$ electrons\nComp (i), (ii), (v), (vii) obey Huckle's rule"
  ],
  [
    "Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A) : Chlorine is an electron withdrawing group but it is ortho, para directing in electrophilic aromatic substitution.\nReason (R) : Inductive effect of chlorine destabilises the intermediate carbocation formed during the electrophilic substitution, however due to the more pronounced resonance effect, the halogen stabilises the carbocation at ortho and para positions.\nIn the light of the above statements, choose the most appropriate answer from the options given below :",
    [
      "(A) is not correct but (R) is correct",
      "Both (A) and (R) are correct and (R) is the correct explanation of (A)",
      "Both (A) and (R) are correct but (R) is not the correct explanation of (A)",
      "(A) is correct but (R) is not correct"
    ],
    2,
    "NEET 2022 Phase 2 · Electron Displacement Effect",
    "Chlorine withdraws electrons through its $-$I effect, which destabilises the intermediate carbocation and makes the ring less reactive. So chlorine is an electron withdrawing group, and (A) is correct.\nChlorine also releases electrons through its +R effect. This resonance stabilises the carbocation, and the effect is more pronounced when the electrophile attacks the ortho and para positions, because only then can the positive charge reach the carbon bonded to chlorine. Reactivity is controlled by the $-$I effect, but orientation is controlled by resonance, so substitution takes place at the ortho and para positions.\nHence both (A) and (R) are correct and (R) is the correct explanation of (A)."
  ],
  [
    "What is the hybridization shown by C[[SUB:1]] and C[[SUB:2]] carbons, respectively in the given compound?\nOHC $-$ CH = CH $-$ CH[[SUB:2]]COOCH[[SUB:3]]",
    [
      "sp[[SUP:3]] and sp[[SUP:3]]",
      "sp[[SUP:2]] and sp[[SUP:3]]",
      "sp[[SUP:2]] and sp[[SUP:2]]",
      "sp[[SUP:3]] and sp[[SUP:2]]"
    ],
    2,
    "NEET 2022 Phase 2 · Iupac Nomenclature",
    "$-$COOCH[[SUB:3]] has higher priority than $-$ C = C $-$ and $-$ CHO in IUPAC nomenclature.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1ldl4bacg/7841003a-cb50-4143-8c95-5039bf039071/c1ee3200-a1e1-11ed-86df-09b64f1bed76/file-1ldl4bach.png]]\n\nC[[SUB:1]] = sp[[SUP:2]]\nC[[SUB:2]] = sp[[SUP:3]]"
  ],
  [
    "Which of the following is the most stable carbocation?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl4iw7n/b94a97a3-8c49-4f9a-8eea-6e8fccb77e34/957c8540-a1e2-11ed-86df-09b64f1bed76/file-1ldl4iw7o.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl4j8w5/289171a3-281d-459f-ba18-63db2f5a2b88/9f47ff50-a1e2-11ed-86df-09b64f1bed76/file-1ldl4j8w6.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl4jjxi/dd2f58cc-ec3a-4ed8-b254-288d6b55ffb1/a7ceeb70-a1e2-11ed-86df-09b64f1bed76/file-1ldl4jjxj.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl4k04e/a8bed3a9-50f6-472f-9c00-ce59468ddb88/b450abe0-a1e2-11ed-86df-09b64f1bed76/file-1ldl4k04f.png]]"
    ],
    1,
    "NEET 2022 Phase 2 · Stability Of Intermediate",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl4ks5v/878294e2-dafc-464f-8bc3-3f29b52ae48a/c9f9de30-a1e2-11ed-86df-09b64f1bed76/file-1ldl4ks5w.png]]\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1ldl4u7at/0e0e4526-91aa-472a-aec1-7097902259eb/cff39a50-a1e3-11ed-86df-09b64f1bed76/file-1ldl4u7au.png]]\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1ldl4v5eq/db26892c-85a4-4b3d-ad7e-83df8752adfa/ea4cc020-a1e3-11ed-86df-09b64f1bed76/file-1ldl4v5er.png]]\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1ldl4za9h/cc2bb57c-3a5e-45c2-acda-9561c5688b56/5d493e50-a1e4-11ed-86df-09b64f1bed76/file-1ldl4za9i.png]]"
  ],
  [
    "Which compound amongst the following is not an aromatic compound?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67klu0j/3f1129aa-6c6e-47fa-af1a-4fca2a05eb02/fc89b830-0fd8-11ed-9c4d-73052477100a/file-1l67klu0k.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67kl9op/9329eadd-03c7-4c6f-b490-0d3cf4f191b5/ecd5a390-0fd8-11ed-9c4d-73052477100a/file-1l67kl9oq.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67kkiwt/515db7cf-c8fd-41c3-b795-cee79b21490d/d826d6d0-0fd8-11ed-9c4d-73052477100a/file-1l67kkiwu.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67kk2dt/b3143f3f-90e6-486f-b93e-3c7507d08a53/cb626810-0fd8-11ed-9c4d-73052477100a/file-1l67kk2du.png]]"
    ],
    4,
    "NEET 2022 Phase 1 · Aromaticity",
    "Planar, cyclic, conjugated species containing (4n + 2)$\\pi$ electrons will be aromatic in nature (n is an integer)\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1l67koemm/99807960-5ef8-4470-bf21-b22e4c5b4b29/441462e0-0fd9-11ed-9c4d-73052477100a/file-1l67koemn.png]]\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1l67knk60/a2efbdf2-1777-4035-8647-09e97b93452f/2c8c8580-0fd9-11ed-9c4d-73052477100a/file-1l67knk61.png]]"
  ],
  [
    "The incorrect statement regarding chirality is",
    [
      "S[[SUB:N]]1 reaction yields 1 : 1 mixture of both enantiomers",
      "The product obtained by S[[SUB:N]]2 reaction of haloalkane having chirality at the reactive site shows inversion of configuration",
      "Enantiomers are superimposable mirror images on each other",
      "A racemic mixture shows zero optical rotation"
    ],
    3,
    "NEET 2022 Phase 1 · Isomerism",
    "The stereoisomers related to each other as non-superimposable mirror image are called enantiomers."
  ],
  [
    "The Kjeldahl's method for the estimation of nitrogen can be used to estimate the amount of nitrogen in which one of the following compounds?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67l7bx2/962d84ac-0ded-4916-8fb9-7beae8ab2f55/525c2b60-0fdb-11ed-9c4d-73052477100a/file-1l67l7bx3.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67l7wzu/d8fe4fad-a651-4e94-b45b-fa916d3aab5a/62a442a0-0fdb-11ed-9c4d-73052477100a/file-1l67l7wzv.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67l8h72/4b1524b3-0210-41fe-a21a-a5866d56c57b/723f29f0-0fdb-11ed-9c4d-73052477100a/file-1l67l8h73.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67l8wnb/7b0623f4-b972-4e4f-b6ba-c128d38e1d7c/7e2e9570-0fdb-11ed-9c4d-73052477100a/file-1l67l8wnc.png]]"
    ],
    3,
    "NEET 2022 Phase 1 · Purification Of Organic Compounds",
    "Kjeldahl method is not applicable to compounds containing nitrogen in nitro group, azo groups and nitrogen present in the ring (e.g., pyridine) as nitrogen of these compounds does not change to ammonium sulphate under these conditions."
  ],
  [
    "The correct IUPAC name of the following compound is\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1l67luecj/5370d98c-4a9e-4f1f-b9c2-b69ef32b48d5/d3d8e730-0fdd-11ed-9c4d-73052477100a/file-1l67lueck.png]]",
    [
      "1-bromo-5-chloro-4-methylhexan-3-ol",
      "6-bromo-2-chloro-4-methylhexan-4-ol",
      "1-bromo-4-methyl-5-chlorohexan-3-ol",
      "6-bromo-4-methyl-2-chlorohexan-4-ol"
    ],
    1,
    "NEET 2022 Phase 1 · Iupac Nomenclature",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1l67lvzom/14a681dd-6d5e-469d-a8b3-4bd61c2b27b5/00236770-0fde-11ed-9c4d-73052477100a/file-1l67lvzon.png]]"
  ],
  [
    "The compound which shows metamerism is :",
    [
      "C[[SUB:4]]H[[SUB:10]]O",
      "C[[SUB:5]]H[[SUB:12]]",
      "C[[SUB:3]]H[[SUB:8]]O",
      "C[[SUB:3]]H[[SUB:6]]O"
    ],
    1,
    "NEET 2021 · Isomerism",
    "Metamerism compound which have\nsame molecular formula but different\nnumber of carbon atoms on either sides of functional group are known as\nmetamers and this phenomenon is\nknown as metamerism.\n\nCompounds with formula C[[SUB:4]]H[[SUB:10]]O has ether functional group in\nwhich following arrangements\nare possible. So, it shows\nmetamerism. For example\n\nCH[[SUB:3]] - CH[[SUB:2]] - O - CH[[SUB:2]] - CH[[SUB:3]],\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwmotnj3/3578763b-c658-414e-9148-858844aaf02a/12787ef0-522f-11ec-a605-117f1dc7c894/file-1kwmotnj4.png]]\n\nand CH[[SUB:3]] - O - CH[[SUB:2]] - CH[[SUB:2]] - CH[[SUB:3]] are metamers as structure of alkyl chains are different around the functional group."
  ],
  [
    "The correct structure of 2, 6-dimethyl-dec-4-ene is",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwr2cmi2/6586285a-7d85-46ea-920b-845519329278/1b5394a0-5497-11ec-8b23-1f92a292dda0/file-1kwr2cmi3.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwr2d9zg/b4681ed5-085d-46ff-94f5-3455941c6ea7/2d7770c0-5497-11ec-8b23-1f92a292dda0/file-1kwr2d9zh.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwr2dwki/49fb98d5-a19d-4fdd-9a89-bd22fdaf5b06/3ee9b020-5497-11ec-8b23-1f92a292dda0/file-1kwr2dwkj.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwr2efj7/9aa29a6a-8514-4305-aa60-734026612b01/4d8fd730-5497-11ec-8b23-1f92a292dda0/file-1kwr2efj8.png]]"
    ],
    1,
    "NEET 2021 · Iupac Nomenclature",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1kwr2ge1o/f5c4340c-c6a2-4d71-beb2-a7a3bfe64318/840815c0-5497-11ec-8b23-1f92a292dda0/file-1kwr2ge1p.png]]\n\nThe structure can be identified with the help of branches at 2 and 6 positions and a double bond at 4 position."
  ],
  [
    "Dihedral angle of least stable conformer of ethane is :",
    [
      "0${}^{\\circ }$",
      "120${}^{\\circ }$",
      "180${}^{\\circ }$",
      "60${}^{\\circ }$"
    ],
    1,
    "NEET 2021 · Isomerism",
    "Ethane has two conformers (i) Eclipsed (ii) Staggered\n\nEclipsed conformer is least stable while staggered conformer is most stable. In eclipsed conformer the dihedral angle is 0${}^{\\circ }$.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwo2jpva/7d57e0cc-7f79-49c2-ac77-60d4b9ae2b72/86a4b560-52f1-11ec-a574-0f19f709ddbf/file-1kwo2jpvb.png]]"
  ],
  [
    "A liquid compound (x) can be purified by steam distillation only if it is",
    [
      "Not steam volatile, immiscible with water",
      "Steam volatile, immiscible with water",
      "Not steam volatile, miscible with water",
      "Steam volatile, miscible with water"
    ],
    2,
    "NEET 2020 Phase 2 · Purification Of Organic Compounds",
    "In steam distillation the mixture boils when $p_{\\mathrm{liquid}}+p_{\\mathrm{water}}$ equals the atmospheric pressure, i.e. below the boiling point of the liquid.\nThe compound must be steam volatile so that it distils over with steam, and immiscible with water so that it separates from the condensed water (e.g. aniline).\nA non-volatile compound does not distil, and a miscible one cannot be separated from water."
  ],
  [
    "Paper chromatography is an example of :",
    [
      "Partition chromatography",
      "Thin layer chromatography",
      "Column chromatography",
      "Adsorption chromatography"
    ],
    1,
    "NEET 2020 Phase 1 · Purification Of Organic Compounds",
    "Paper chromatography is a type of partition chromatography in which a special quality paper known as chromatography paper is used."
  ],
  [
    "A tertiary butyl carbocation is more stable than a secondary butyl carbocation because of which of the following?",
    [
      "+R effect of $-$\nCH[[SUB:3]] groups",
      "$-$\nR effect of $-$\nCH[[SUB:3]] groups",
      "Hyperconjugation",
      "$-$\nI effect of $-$\nCH[[SUB:3]] groups"
    ],
    3,
    "NEET 2020 Phase 1 · Stability Of Intermediate",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixaexdr/b994f2a5-e926-4566-bf5d-2d0a4fd41123/50f9a800-42d8-11eb-a18d-7b008893a728/file-1kixaexds-860w.jpeg]]\n\nMore the number of $\\alpha$$-$\nH atoms, more will be the hyper conjugation effect hence more will be the stability of carbocation."
  ],
  [
    "The most stable carbocation, among the following, is",
    [
      "$\\mathrm{CH}_{3}-\\mathrm{CH}_{2}\\ -\\mathrm{C}^{\\oplus }\\mathrm{H}_{2}$",
      "$(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{C}-\\mathrm{C}^{\\oplus }\\mathrm{H}-\\mathrm{CH}_{3}$",
      "$\\mathrm{CH}_{3}-\\mathrm{CH}_{2}\\ -\\mathrm{C}^{\\oplus }\\mathrm{H}-\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{3}$",
      "$\\mathrm{CH}_{3}-\\mathrm{C}^{\\oplus }\\mathrm{H}-\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{3}$"
    ],
    4,
    "NEET 2019 (Odisha) · Stability Of Intermediate",
    "(1) is a primary carbocation; (2), (3) and (4) are secondary carbocations, stabilised by hyperconjugation with the C–H bonds on the carbons next to $\\mathrm{C}^{+}$ (α-hydrogens).\nNumber of α-H: (1) 2; (2) 3 (the $\\mathrm{C}(\\mathrm{CH}_{3}\\ )_{3}$ carbon has no H); (3) 2 + 2 = 4; (4) 3 + 2 = 5.\nMore α-hydrogens give more hyperconjugative structures, so (4) is the most stable."
  ],
  [
    "The compound that is most difficult to protonate is :",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9ncv8c1/49c99e16-4f25-4d86-b322-1bacc1b7072d/1fbc3610-8b34-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9ncv8c2-375w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9ncvth7/3a2f1b5f-8cdf-4587-9d65-9a6f24a3c160/30116cb0-8b34-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9ncvth8-431w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9ncwbzk/e4b6ae92-f7a1-4883-af63-40deec792fac/3e5e0210-8b34-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9ncwbzl-477w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9ncwugx/608ba01f-fffd-40d5-ab29-c39ad9a9a139/4ca4f220-8b34-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9ncwugy-384w.jpg]]"
    ],
    4,
    "NEET 2019 · Acid And Base Strength",
    "In Ph - OH, the lone pair of electrons on O atom causes delocalization\nwhich makes it difficult to protonate due to less\navailability of electrons."
  ],
  [
    "Which of the following carbocations is\nexpected to be most stable?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka01uvp2/8e5aa56e-25d1-402e-b457-68617e2dcdef/41fe8960-922f-11ea-aedc-f1c8d8e0194b/file-1qpqahkka01uvp3-172w.png]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka01wvwk/103265bd-cb01-4e14-b132-36363637eb16/79c60440-922f-11ea-aedc-f1c8d8e0194b/file-1qpqahkka01wvwl-146w.png]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka01xf5z/b509ec25-0aaf-4575-a417-307536da0a2c/88a71170-922f-11ea-aedc-f1c8d8e0194b/file-1qpqahkka01xf60-220w.png]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka01xyxz/5d1cd718-b3bc-4b2a-b9b2-310830f7bcc9/97ee3370-922f-11ea-aedc-f1c8d8e0194b/file-1qpqahkka01xyy0-205w.png]]"
    ],
    3,
    "NEET 2018 · Stability Of Intermediate",
    "Each structure is the σ-complex (arenium ion) formed when the electrophile $\\mathrm{Y}^{+}$ attacks nitrobenzene. Its positive charge is delocalised over the two carbons ortho and the carbon para to the carbon that carries $\\mathrm{Y}$.\nIn (A), (B) and (D), $\\mathrm{Y}$ is ortho or para to the $\\mathrm{NO}_{2}$ group, so one resonance structure places the positive charge on the carbon bonded to $\\mathrm{NO}_{2}$. The strongly electron-withdrawing $\\mathrm{NO}_{2}$ group destabilises such an ion; (B) and (D) show exactly this structure.\nIn (C), $\\mathrm{Y}$ is meta to $\\mathrm{NO}_{2}$, so the positive charge never lies on the carbon bonded to $\\mathrm{NO}_{2}$. This ion is the least destabilised and hence the most stable.\nHence, the correct option is (C)."
  ],
  [
    "Which of the following molecules represents\nthe order of hybridisation sp[[SUP:2]]\n, sp[[SUP:2]]\n, sp, sp from\nleft to right atoms?",
    [
      "HC $\\equiv$ C — C $\\equiv$ CH",
      "CH[[SUB:2]] =\nCH — C $\\equiv$ CH",
      "CH[[SUB:2]] =\nCH — CH = CH[[SUB:2]]",
      "CH[[SUB:3]] — CH = CH — CH[[SUB:3]]"
    ],
    2,
    "NEET 2018 · Iupac Nomenclature",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka02fx65/c38b8fa6-f669-4e1f-a9a8-057f25987c90/8b203ce0-9231-11ea-aedc-f1c8d8e0194b/file-1qpqahkka02fx66-320w.png]]"
  ],
  [
    "The most suitable method of separation of 1 : 1 mixture of ortho and para-nitrophenols is",
    [
      "chromatography",
      "crystallisation",
      "steam distillation",
      "sublimation."
    ],
    3,
    "NEET 2017 · Purification Of Organic Compounds",
    "Steam distillation is the most suitable method\nof separation of 1 : 1 mixture of ortho and para\nnitrophenols as there is intramolecular hydrogen\nbonding in o-nitrophenol."
  ],
  [
    "The correct statement regarding electrophile is",
    [
      "electrophile is a negatively charged species and form a bond by accepting a pair of electrons from another electrophile",
      "electrophiles are generally neutral species and can form a bond by accepting a pair of electrons from a nucleophile",
      "electrophile can be either neutral or positively charged species and can form a bond by accepting a pair of electrons from a nucleophile",
      "electrophile is a negatively charged species and can form a bond by accepting a pair of electrons from a nucleophile."
    ],
    3,
    "NEET 2017 · Attacking Reagents",
    "Electrophile can be either neutral or positively charged species and can form a bond by accepting a pair of\nelectrons from a nucleophile."
  ],
  [
    "The IUPAC name of the compound\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3ddbwbe/b4d94d93-f919-4751-873a-8abcce33794f/cc708ba0-0eec-11ea-a7bc-b7b08ce8d541/file-7kejek3ddbwbf-500w.jpg]]",
    [
      "5-formylhex-2-en-3-one",
      "5-methyl-4-oxohex-2-en-5-al",
      "3-keto-2-methylhex-5-enal",
      "3-keto-2-methylhex-4-enal"
    ],
    4,
    "NEET 2017 · Iupac Nomenclature",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3ddkdgi/666cbc3b-60a5-415c-b646-33d122ebc0c8/b8279020-0eed-11ea-a7bc-b7b08ce8d541/file-7kejek3ddkdgj-500w.jpg]]"
  ],
  [
    "With respect to the conformers of ethane, which of the following statements is true?",
    [
      "Bond angle changes but bond length remains same.",
      "Both bond angle and bond length change.",
      "Both bond angle and bond length remain same.",
      "Bond angle remains same but bond length changes."
    ],
    3,
    "NEET 2017 · Isomerism",
    "Conformers are the isomers which are formed\nby rotation about single bonds without any cleavage\nof any bond. These conformers have same bond\nangle between them and have same bond length\nwhile their dihedral angle changes."
  ],
  [
    "Which among the given molecules can exhibit tautomerism?\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3ddqhbr/35c525b3-c816-45bf-97c5-fb81afe7db12/61ff5470-0eee-11ea-a7bc-b7b08ce8d541/file-7kejek3ddqhbs-680w.jpg]]",
    [
      "III only",
      "Both I and III",
      "Both I and II",
      "Both II and III"
    ],
    1,
    "NEET 2016 Phase 2 · Isomerism",
    "$\\alpha$-hydrogen at bridge carbon never participates\nin tautomerism. Thus, only (III) exhibits tautomerism.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3ddusrk/cd2e042b-82eb-44c4-aee3-9f30e2d32070/da120200-0eee-11ea-a7bc-b7b08ce8d541/file-7kejek3ddusrl-320w.jpg]]"
  ],
  [
    "Which of the following biphenyls is optically active ?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3ddyisy/44476c88-631d-4af9-b400-5cfe768166ec/419cd030-0eef-11ea-a7bc-b7b08ce8d541/file-7kejek3ddyisz-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3dfuitz/ef3ef156-569b-443d-a3d3-2a204f89043c/a4a7de70-0ef6-11ea-a7bc-b7b08ce8d541/file-7kejek3dfuiu0-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3dexmbd/0d5c79cc-90d5-4713-aa7f-4b60d1176fb3/11a50290-0ef3-11ea-a7bc-b7b08ce8d541/file-7kejek3dexmbe-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3dfeq6n/da187a69-3965-46b7-990c-8e5ea0a9ef6c/ed6379f0-0ef4-11ea-a7bc-b7b08ce8d541/file-7kejek3dfeq6o-320w.jpg]]"
    ],
    4,
    "NEET 2016 Phase 1 · Isomerism",
    "Ortho substituted biphenyls are optically active\nas both the rings are not in one plane and their\nmirror images are non-superimposable."
  ],
  [
    "The correct statement regarding the comparison of staggered and eclipsed conformations of ethane, is",
    [
      "the eclipsed conformation of ethane is more stable than staggered conformation even though the eclipsed conformation has torsional strain",
      "the staggered conformation of ethane is more stable than eclipsed conformation, because staggered conformation has no torsional strain",
      "the staggered conformation of ethane is less stable than eclipsed conformation, because staggered conformation has torsional strain",
      "the eclipsed conformation of ethane is more stable than staggered conformation, because eclipsed conformation has no torsional strain."
    ],
    2,
    "NEET 2016 Phase 1 · Isomerism",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk85asbs7/e21f6a67-9cc2-4333-8dc0-76ddaf3f98a8/a9a53b70-6d79-11ea-aedc-f1c8d8e0194b/file-1qpqahkk85asbs8-320w.png]]\n\nIn staggered conformation any two hydrogen atoms on adjacent carbon atoms are as far apart as possible there by minimising repulsion between the electron clouds $\\sigma$- of bonds of two non-bonded H-atoms (torsional strain)"
  ],
  [
    "Which of the following statements is not correct for a nucleophile?",
    [
      "Ammonia is a nucleophile.",
      "Nucleophiles attack low e[[SUP:$-$]] density sites.",
      "Nucleophiles are not electron seeking.",
      "Nucleophile is a Lewis acid."
    ],
    4,
    "AIPMT 2015 · Attacking Reagents",
    "Nucleophile is a species that provide electron\nwhile species which are deficient of electrons are\ntermed as lewis acid, hence nucleophiles are\nusually lewis bases."
  ],
  [
    "The possible stereo-structures of CH[[SUB:3]]CHOHCOOH, which are optically active, are called",
    [
      "atropisomers",
      "enantiomers",
      "mesomers",
      "diastereomers"
    ],
    2,
    "AIPMT 2015 · Isomerism",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k5ax0kw7/a674d4f5-3318-4843-84ba-918c394e4f83/dd1bbd70-352b-11ea-92dd-4b9c3519996f/file-7k9k2k5ax0kw8-360w.jpg]]\n\nThey are enantiomers (non-superimposable\nmirror images)"
  ],
  [
    "The total number of $\\pi$-bond electrons in the following structure is\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3etpafs/1aa56c2d-9222-4401-9b16-82a87caa24af/9b954980-0fb9-11ea-a7bc-b7b08ce8d541/file-7kejek3etpaft-320w.jpg]]",
    [
      "12",
      "16",
      "4",
      "8"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Iupac Nomenclature",
    "No. of double bonds = 4\n\nNo. of $\\pi$ bond electrons\n\n= 2 × no. of double bond\n\n= 2 × 4 = 8"
  ],
  [
    "Given :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3eu0jvt/d3e68f9a-0b57-410a-864b-df8b6464a813/d4c7a990-0fba-11ea-a7bc-b7b08ce8d541/file-7kejek3eu0jvu-680w.jpg]]\n\nWhich of the given compounds can exhibit tautomerism?",
    [
      "II and III",
      "I, II and III",
      "I and II",
      "I and III"
    ],
    2,
    "AIPMT 2015 Cancelled Paper · Isomerism",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3eu6x2j/cb98db51-7330-4129-ab11-4b56cfe81cb4/85d262c0-0fbb-11ea-a7bc-b7b08ce8d541/file-7kejek3eu6x2k-492w.jpg]]\n\nIn first two cases $\\alpha$-H participates in tautomerism.\n\nAnd in third case, $\\gamma$-H participate in tautomerism."
  ],
  [
    "Which of the following is the most correct electron displacement for a nucleophilic reaction to take place?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3eug5al/bef651f6-9af8-454d-bd89-804d2404128c/8674c7d0-0fbc-11ea-a7bc-b7b08ce8d541/file-7kejek3eug5am-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3eui8zi/6692e004-d61b-410e-ac4b-a25d08422397/c0ed31e0-0fbc-11ea-a7bc-b7b08ce8d541/file-7kejek3eui8zj-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3eulbee/21867782-c97d-4788-8320-c744e907fe6d/1637e960-0fbd-11ea-a7bc-b7b08ce8d541/file-7kejek3eulbef-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3eunk8a/12fde405-e070-4215-933d-c55d89a11285/54a868a0-0fbd-11ea-a7bc-b7b08ce8d541/file-7kejek3eunk8b-320w.jpg]]"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Attacking Reagents",
    "$\\pi$ bond is transferred after leaving Cl[[SUP:–]] then nucleophile will attack a stable carbocation.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3evecxt/a93caecb-f2c0-47bc-b3fb-933e22535be4/3ddf6710-0fc0-11ea-a7bc-b7b08ce8d541/file-7kejek3evecxu-860w.jpg]]"
  ],
  [
    "In Duma's method for estimation of nitrogen, 0.25 g of an organic compound gave 40 mL of nitrogen collected at 300 K temperature and 725 mm pressure. If the aqueous tension at 300 K is 25 mm, the percentage of nitrogen in the compound is",
    [
      "16.75",
      "15.76",
      "17.36",
      "18.20"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Qualitative Analysis Of Organic Compounds",
    "Pressure of dry nitrogen after subtracting the aqueous tension: $P_{1}=725\\ -25\\ =700\\ \\text{ }\\text{mm}$, with $V_{1}=40\\text{ }\\text{mL}$ and $T_{1}=300\\ \\text{ }\\text{K}$.\nVolume of nitrogen at STP ($P_{2}=760\\ \\text{ }\\text{mm}$, $T_{2}=273\\ \\text{ }\\text{K}$):\n$V_{2}=\\frac{P_{1}V_{1}T_{2}}{T_{1}P_{2}}\\ =\\frac{700\\times 40\\ \\times 273}{300\\times 760}\\ \\approx 33.5\\ \\text{ }\\text{mL}$\nAt STP, 22400 mL of $\\mathrm{N}_{2}$ has a mass of 28 g, so for 0.25 g of the compound:\n$\\%\\mathrm{N}=\\frac{28\\times V_{2}\\ \\times 100}{22400\\times 0.25}\\ =\\frac{28\\times 33.5\\ \\times 100}{22400\\times 0.25}\\ =16.75$\nHence, the correct option is (A)."
  ],
  [
    "Consider the following compounds :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3g28x0b/45719129-ed45-42bb-99c7-3d370210a75f/cf130eb0-1067-11ea-a7bc-b7b08ce8d541/file-7kejek3g28x0c-860w.jpg]]\n\nHyperconjugation occurs in",
    [
      "III only",
      "I and III",
      "I only",
      "II only"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Electron Displacement Effect",
    "Only structure (III) has $\\alpha$-H in conjugation with\nfree radical.\n\nSo, hyperconjugation is possible in III only."
  ],
  [
    "The enolic form of ethyl acetoacetate as shown below has\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9pfgs/089ee2e5-e8c9-4b34-a64c-df7c17baf8f2/b7c34cc0-d630-11f1-a59d-f97ee908d368/file-6y3zli1mvy9pfgt.png]]",
    [
      "9 sigma bonds and 2 pi-bonds",
      "9 sigma bonds and 1 pi-bond",
      "18 sigma bonds and 2 pi-bonds",
      "16 sigma bonds and 1 pi-bond."
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Isomerism",
    "The given structure has 18$\\sigma$ bonds and 2$\\pi$\nbonds."
  ],
  [
    "In which of the following compounds, the C$-$Cl bond ionisation shall give most stable carbonium ion?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3g3d4ec/abf08412-6bd3-4112-a869-9638d8c137f4/2d260440-106c-11ea-a7bc-b7b08ce8d541/file-7kejek3g3d4ed-366w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3g46qgx/53bb011e-ea37-4058-a0c8-d529ee8ba268/64a9df10-106f-11ea-a7bc-b7b08ce8d541/file-7kejek3g46qgy-363w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3g4gylw/cdf9b2dc-beb0-4972-90fa-fbe26d798a3d/810a9f40-1070-11ea-a7bc-b7b08ce8d541/file-7kejek3g4gylx-410w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3g4mkn0/657fd3be-ddeb-4522-8d34-98ca877c4b88/1d1b03c0-1071-11ea-a7bc-b7b08ce8d541/file-7kejek3g4mkn1-320w.jpg]]"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Stability Of Intermediate",
    "Tertiary butyl chloride will give the most\nstable tertiary carbonium ion among the other\ngiven compounds due to hyperconjugation.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3g4whl7/9fc60011-2b9a-465f-8755-5aecb28437f9/30d73db0-1072-11ea-a7bc-b7b08ce8d541/file-7kejek3g4whl8-320w.jpg]]"
  ],
  [
    "In the Kjeldahl's method for estimation of nitrogen present in a soil sample, ammonia evolved from 0.75 g of sample neutralized 10 mL of 1 M H[[SUB:2]]SO[[SUB:4]]. The percentage of nitrogen in the soil is",
    [
      "37.33",
      "45.33",
      "35.33",
      "43.33"
    ],
    1,
    "AIPMT 2014 · Qualitative Analysis Of Organic Compounds",
    "10 ml, 1 M H[[SUB:2]]SO[[SUB:4]] = 20 ml, 1 M NH[[SUB:3]]\n\n$\\because$ wt of N in one mole NH[[SUB:3]] = 14\n\n$\\therefore$ 20 × 10[[SUP:–3]] mol NH[[SUB:3]] $\\rightarrow$\n20 × 10[[SUP:–3]] × 14 nitrogen\n\n$\\therefore$ 0.75 g of sample contains = $\\frac{14\\times 20\\times 10^{-3}}{0.75}\\times 100$\n\n= 37.33%"
  ],
  [
    "Arrange the following in increasing order of stability\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3g5wa4j/3d5b013d-c11a-404e-a89d-e542023c03e6/14347930-1076-11ea-a7bc-b7b08ce8d541/file-7kejek3g5wa4k-320w.jpg]]",
    [
      "5 < 4 < 3 < 1< 2",
      "4 < 5 < 3 < 1 < 2",
      "1 < 5 < 4 < 3 < 2",
      "5 < 4 < 3 < 2 < 1"
    ],
    1,
    "NEET 2013 (Karnataka) · Stability Of Intermediate",
    "Greater the number of e[[SUP:–]] donating alkyl\ngroups (+I effect), greater will be the stability of\ncarbocations."
  ],
  [
    "What is the hybridisation state of benzyl carbonium ion?\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3g6xcvi/a67b7329-a3d9-47fd-b9e5-2377338e62f0/1b4458e0-107a-11ea-a7bc-b7b08ce8d541/file-7kejek3g6xcvj-335w.jpg]]",
    [
      "sp[[SUP:2]]",
      "spd[[SUP:2]]",
      "sp[[SUP:2]]d",
      "sp[[SUP:3]]"
    ],
    1,
    "NEET 2013 (Karnataka) · Stability Of Intermediate",
    "In the benzyl carbocation ($\\mathrm{C}_{6}\\mathrm{H}_{5}\\mathrm{C}^{+}\\mathrm{H}_{2}$), the positively charged benzylic carbon forms three $\\sigma$-bonds: two with hydrogen atoms and one with the ring carbon. It possesses zero lone pairs of electrons.\nThe steric number of this carbon atom is:\n$\\text{Steric number}=3+0=3$\nA steric number of 3 corresponds to $\\text{sp}^{2}$ hybridisation, with the vacant unhybridised $p$-orbital participating in resonance with the $\\pi$-electron system of the aromatic ring.\nHence, the correct option is (A)."
  ],
  [
    "Homolytic fission of the following alkanes forms free radicals CH[[SUB:3]] $-$ CH[[SUB:3]], CH[[SUB:3]] $-$ CH[[SUB:2]] $-$ CH[[SUB:3]], (CH[[SUB:3]])[[SUB:2]]CH $-$ CH[[SUB:3]], CH[[SUB:3]] $-$ CH[[SUB:2]] $-$CH(CH[[SUB:3]])[[SUB:2]].\n\nIncreasing order of stability of the radicals is",
    [
      "$(CH_{3}\\ )_{2}C^{\\bullet }-CH_{2}\\ CH_{3}\\ <CH_{3}\\ -C^{\\bullet }H\\ -CH_{3}$\n$<CH_{3}\\ -C^{\\bullet }H_{2}\\ <(CH_{3}\\ )_{3}\\ C^{\\bullet }$",
      "$CH_{3}\\ -C^{\\bullet }H_{2}\\ <CH_{3}\\ -C^{\\bullet }HH-CH_{3}\\ <$\n$(CH_{3}\\ )_{2}C^{\\bullet }-CH_{2}\\ -CH_{3}\\ <(CH_{3}\\ )_{3}\\ C^{\\bullet }$",
      "$CH_{3}\\ -C^{\\bullet }H_{2}\\ <CH_{3}\\ -C^{\\bullet }H\\ -CH_{3}\\ <$\n$(CH_{3}\\ )_{3}C^{\\bullet }<(CH_{3}\\ )_{2}\\ C^{\\bullet }-CH_{2}\\ CH_{3}$",
      "$(CH_{3}\\ )_{3}C^{\\bullet }<(CH_{3}\\ )_{2}\\ C^{\\bullet }-CH_{2}\\ CH_{3}\\ <$\n$CH_{3}\\ -C^{\\bullet }H\\ -CH_{3}\\ <CH_{3}\\ -C^{\\bullet }H_{2}$"
    ],
    2,
    "NEET 2013 (Karnataka) · Stability Of Intermediate",
    "Stability depends on number of\nhyperconjugative structure. More the number of hyperconjugative structure, the greater is the stability."
  ],
  [
    "Which of the following chemical system is non aromatic ?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk88l5z0g/918a44ef-d8bc-42c0-b04e-d1fc5771bcdb/9a591800-6f48-11ea-aedc-f1c8d8e0194b/file-1qpqahkk88l5z0h-171w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk88la9is/6e4a6e34-61e9-4421-ab0d-2f89dd5798b9/11b3e740-6f49-11ea-aedc-f1c8d8e0194b/file-1qpqahkk88la9it-374w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk88le942/ebedcece-c80e-4697-9ae4-82b8cdb70d8f/809f9820-6f49-11ea-aedc-f1c8d8e0194b/file-1qpqahkk88le943-171w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk88lgidc/b68ec80b-d1bd-4a8b-99af-a1f4662a71cd/bf64a000-6f49-11ea-aedc-f1c8d8e0194b/file-1qpqahkk88lgidd-185w.jpg]]"
    ],
    4,
    "NEET 2013 (Karnataka) · Aromaticity",
    "The molecules which do not satisfy Huckel rule or (4n + 2)$\\pi$-electron rule are said to be non-aromatic.\n\nThe compound (d) has four $\\pi$ electrons. It does not follow (4n + 2)$\\pi$ rule. So it is non-aromatic compound."
  ],
  [
    "Given :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k5au9nfm/15abf19c-7fa6-4555-9717-88099568b63f/1df6fc20-3521-11ea-92dd-4b9c3519996f/file-7k9k2k5au9nfn-320w.jpg]]\n\nI and II are",
    [
      "identical",
      "a pair of conformers",
      "a pair of geometrical isomers",
      "a pair of optical isomers"
    ],
    2,
    "NEET 2013 (Karnataka) · Isomerism",
    "Conformers are form of stereoisomers in\nwhich isomers can be interconverted by rotation\nabout single bonds. I and II are staggered and\neclipsed conformers respectively."
  ],
  [
    "The radical,\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3g8gyrz/753ce08b-8276-4dce-84a4-ff1c988dbd3a/25b049f0-1080-11ea-a7bc-b7b08ce8d541/file-7kejek3g8gys0-335w.jpg]]\n\nis aromatic because it has",
    [
      "7 p-orbitals and 7 unpaired electrons",
      "6 p-orbitals and 7 unpaired electrons",
      "6 p-orbitals and 6 unpaired electrons",
      "7 p-orbitals and 6 unpaired electrons."
    ],
    3,
    "NEET 2013 · Aromaticity",
    "In benzyl free radical it has 6 p orbitals, each containing one\nunpaired electron, in a six membered cyclic\nstructure is in accordance with Huckel rule of\naromaticity.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3g8mw5q/4dd9599c-d8a8-480b-81fe-39b579eeb188/ca8566e0-1080-11ea-a7bc-b7b08ce8d541/file-7kejek3g8mw5r-394w.jpg]]"
  ],
  [
    "The structure of isobutyl group in an organic compound is",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3gdyqg9/9f33f590-9914-46c1-af96-49fe7a55f90d/a177b590-1095-11ea-a7bc-b7b08ce8d541/file-7kejek3gdyqga-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3ge1kwe/68d35a9f-51c4-4fcb-b841-3c83a8e66754/f09b42e0-1095-11ea-a7bc-b7b08ce8d541/file-7kejek3ge1kwf-285w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3ge3xsd/0ed9165f-f554-4ac1-93c1-b4ef55bb6bc5/322e37d0-1096-11ea-a7bc-b7b08ce8d541/file-7kejek3ge3xse-391w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3ge5gwf/43d65161-2556-47fc-856d-7dde57a8a882/5cc0f5f0-1096-11ea-a7bc-b7b08ce8d541/file-7kejek3ge5gwg-458w.jpg]]"
    ],
    3,
    "NEET 2013 · Iupac Nomenclature",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3ge8n5e/107e2a56-d2f2-4cab-9f52-ba9cfa4cc247/b5023120-1096-11ea-a7bc-b7b08ce8d541/file-7kejek3ge8n5f-391w.jpg]]"
  ],
  [
    "Structure of the compound whose IUPAC name is 3-Ethyl-2-hydroxy-4-methylhex-3-en-5-ynoic acid is",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3gedqh6/92791ab8-59eb-4005-a72f-b3ef7923c2c1/429fdaa0-1097-11ea-a7bc-b7b08ce8d541/file-7kejek3gedqh7-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3gefkoc/13df47a1-4993-4ab8-865f-fed7d5dae639/75c2fac0-1097-11ea-a7bc-b7b08ce8d541/file-7kejek3gefkod-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3geh353/b923e34f-ab22-4c2b-8a60-017cbfc4803c/9fd5b370-1097-11ea-a7bc-b7b08ce8d541/file-7kejek3geh354-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3gemvsf/739cb5a7-d5f8-45d8-8d60-8e1f9888735e/4102aff0-1098-11ea-a7bc-b7b08ce8d541/file-7kejek3gemvsg-500w.jpg]]"
    ],
    4,
    "NEET 2013 · Iupac Nomenclature",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3gez4f0/e48e95c7-1aab-483c-bd67-465ebbf4a4f8/956275c0-1099-11ea-a7bc-b7b08ce8d541/file-7kejek3gez4f1-500w.jpg]]\n\nIUPAC name of the structure is\n\n3-Ethyl-2-hydroxy-4-methylhex-3-en-5-ynoic acid"
  ],
  [
    "Some meta-directing substituents in aromatic substitution are given. Which one is most deactivating ?",
    [
      "$-$COOH",
      "$-$ NO[[SUB:2]]",
      "$-$ C $\\equiv$ N",
      "$-$ SO[[SUB:3]]H"
    ],
    2,
    "NEET 2013 · Electron Displacement Effect",
    "$-$ NO[[SUB:2]] is most deactivating due to -I ans -M effect."
  ],
  [
    "Which nomenclature is not according to IUPAC system?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3gfro20/159280e3-0f97-4f46-8792-8079d6dc8eb9/af361080-109c-11ea-a7bc-b7b08ce8d541/file-7kejek3gfro21-458w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3gftwpg/fca3ab69-beeb-4c11-8fc1-af2a08e7f290/ed832940-109c-11ea-a7bc-b7b08ce8d541/file-7kejek3gftwph-320w.jpg]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9ovty/7fc2e9e6-9401-4a2f-a6eb-ae2a1d177f63/a8988c60-d630-11f1-a59d-f97ee908d368/file-6y3zli1mvy9ovtz.png]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3gfyfgo/76108d0c-1994-458f-8e5f-5a5fd60bb16f/6b3cd480-109d-11ea-a7bc-b7b08ce8d541/file-7kejek3gfyfgp-320w.jpg]]"
    ],
    1,
    "AIPMT 2012 Prelims · Iupac Nomenclature",
    "In IUPAC nomenclature, preference is given\nto multiple bond than halogen substituent.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3ggl73u/4def83db-2c84-45b0-b915-3ab59435f74f/e46489a0-109f-11ea-a7bc-b7b08ce8d541/file-7kejek3ggl73v-443w.jpg]]"
  ],
  [
    "Which of the following acids does not exhibit optical isomerism?",
    [
      "Maleic acid",
      "$\\alpha$-amino acids",
      "Lactic acid",
      "Tartaric acid"
    ],
    1,
    "AIPMT 2012 Prelims · Isomerism",
    "HOOC – CH = CH – COOH (Maleic acid) does not show optical isomerism."
  ],
  [
    "The IUPAC name of the following compound is\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3ghw0tq/102694e4-e3ea-409e-bd3f-b203be5198d7/fa9214e0-10a4-11ea-a7bc-b7b08ce8d541/file-7kejek3ghw0tr-473w.jpg]]",
    [
      "trans-2-chloro-3-iodo-2-pentene",
      "cis-3-iodo-4-chloro-3-pentane",
      "trans-3-iodo-4-chloro-3-pentene",
      "cis-2-chloro -3-iodo-2-pentene."
    ],
    1,
    "AIPMT 2011 Mains · Iupac Nomenclature",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3ghzu7o/2bff19d1-62fb-4ef1-b96e-88d2370e43fc/64b2f740-10a5-11ea-a7bc-b7b08ce8d541/file-7kejek3ghzu7p-474w.jpg]]\n\n$\\therefore$ IUPAC name is trans-2-chloro-3-iodo-2-pentene."
  ],
  [
    "Considering the state of hybridization of carbon atoms, find out the molecule among the following which is linear ?",
    [
      "CH[[SUB:3]] $-$ CH $=$ CH $-$ CH[[SUB:3]]",
      "CH[[SUB:3]] $-$ C$\\equiv$C $-$ CH[[SUB:3]]",
      "CH[[SUB:2]] $=$ CH $-$ CH[[SUB:2]] $-$ C$\\equiv$CH",
      "CH[[SUB:3]] $-$ CH[[SUB:2]] $-$ CH[[SUB:2]] $-$ CH[[SUB:3]]"
    ],
    2,
    "AIPMT 2011 Prelims · Iupac Nomenclature",
    "The carbon atoms which have sp\nhybridization form a linear molecule. Among the\ngiven compounds,\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3gi67bt/ac10339a-2e34-40b5-87be-33ae3624e206/15af5890-10a6-11ea-a7bc-b7b08ce8d541/file-7kejek3gi67bu-320w.jpg]]\n\nhas sp\nhybridized carbon atoms which has bond angle 180[[SUP:o]] are attached to sp[[SUP:3]]\nhybridised carbon atoms. So, it is linear."
  ],
  [
    "Which one of the following is most reactive towards electrophilic reagent?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3gibytz/3a6a4e98-8940-49de-b5b2-7630c46b9fac/b5fa3270-10a6-11ea-a7bc-b7b08ce8d541/file-7kejek3gibyu0-373w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3giekdi/dedadf5b-3f3b-43bc-9198-8d0dbe4831a2/fe3c9460-10a6-11ea-a7bc-b7b08ce8d541/file-7kejek3giekdj-362w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3gihsll/72f13a18-1fc4-4b86-8242-8356d1c1ebea/58046f90-10a7-11ea-a7bc-b7b08ce8d541/file-7kejek3gihslm-461w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3gijj1n/38e1a233-1340-4469-b0f0-5c67b642071d/88415fb0-10a7-11ea-a7bc-b7b08ce8d541/file-7kejek3gijj1o-408w.jpg]]"
    ],
    2,
    "AIPMT 2011 Prelims · Electron Displacement Effect",
    "+R effect of -OH group is greater than of -OCH[[SUB:3]] group. That is why it is highly reactive towards electrophilic\nsubstitutions."
  ],
  [
    "The correct IUPAC name for the compound is\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3giuxo4/0dc46c8e-5735-42da-b710-bfc7a72b4d19/c573eb40-10a8-11ea-a7bc-b7b08ce8d541/file-7kejek3giuxo5-458w.jpg]]",
    [
      "4-ethyl-3-propylhex-1-ene",
      "3-ethyl-4-ethenylheptane",
      "3-ethyl-4-propylhex-5-ene",
      "3-(1-ethylpropyl)hex-1-ene"
    ],
    1,
    "AIPMT 2011 Prelims · Iupac Nomenclature",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3giyt4h/de479a27-2f02-4352-a8fb-9c7b04812a80/312d9610-10a9-11ea-a7bc-b7b08ce8d541/file-7kejek3giyt4i-320w.jpg]]\n\n4-ethyl-3-propylhex-1-ene"
  ],
  [
    "The Lassaigne's extract is boiled with conc. HNO[[SUB:3]] while testing for halogens. By doing so it",
    [
      "decomposes Na[[SUB:2]]S and NaCN, formed",
      "helps in the precipitation of AgCl",
      "increases the solubility product of AgCl",
      "increases the concentration of N${}_{3}^{-}$ ions"
    ],
    1,
    "AIPMT 2011 Prelims · Qualitative Analysis Of Organic Compounds",
    "In case of Lassaigne’s test of halogens, it is\nnecessary to remove NaCN and Na[[SUB:2]]S from the\nsodium extract, if nitrogen and sulphur are present.\nThis is done by boiling the sodium extract with\nconc. HNO[[SUB:3]].\n\nNaCN + HNO[[SUB:3]] $\\rightarrow$ NaNO[[SUB:3]]\n+ HCN $\\uparrow$\n\nNa[[SUB:2]]S + 2HNO[[SUB:3]] $\\rightarrow$ 2NaNO[[SUB:3]]\n+ H[[SUB:2]]S $\\uparrow$"
  ],
  [
    "Which of the following species is not electrophilic in nature?",
    [
      "$C^{+}l$",
      "BH[[SUB:3]]",
      "H[[SUB:3]]$O^{+}$",
      "$N^{+}$O[[SUB:2]]"
    ],
    3,
    "AIPMT 2010 Mains · Attacking Reagents",
    "H[[SUB:3]]$O^{+}$ has a lone pair of\nelectrons on oxygen atom, thus it is not an\nelectrophile. Also the octet is complete"
  ],
  [
    "The IUPAC name of the compound\n\nCH[[SUB:3]]CH$=$CHC$\\equiv$CH is",
    [
      "pent-4-yn-2-ene",
      "pent-3-en-1-yne",
      "pent-2-en-4-yne",
      "pent-1-yn-3-ene"
    ],
    2,
    "AIPMT 2010 Mains · Iupac Nomenclature",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3ho8dn0/8ca44b96-9618-464c-99b8-be16db475095/919a44c0-114a-11ea-a7bc-b7b08ce8d541/file-7kejek3ho8dn1-420w.jpg]]\n\nIf a molecule contains both carbon-carbon\ndouble and triple bonds, those two are treated at par in\nseeking the lowest number combination. However,\nif the sum of numbers turns out to be the same\nstarting from either of the carbon chain, then lowest\nnumber is given to the C = C double bond."
  ],
  [
    "Which of the following conformers for ethylene glycol is most stable?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8h7ipw2/eb1b5e12-9fb2-4988-8a66-5c8f1b1cdb0b/4adb6720-7406-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8h7ipw3-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8h7l38k/002e331e-825b-427f-89fe-f5b7070ab627/8cc94d50-7406-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8h7l38l-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8h7ogk4/a0f1cc91-8b3c-4f65-b493-c685b8279452/ea80d940-7406-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8h7ogk5-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8h7q4lc/1b4d9e62-b6ff-48f0-a47a-6d4437360b9e/18e0f310-7407-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8h7q4ld-320w.jpg]]"
    ],
    4,
    "AIPMT 2010 Mains · Isomerism",
    "The conformation (d) is most stable because of intramolecular H-bonding.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8h80msy/14e9555d-833c-411a-a0cc-4578e2d208dc/3d099520-7408-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8h80msz-311w.png]]"
  ],
  [
    "Which one of the following is most reactive towards electrophilic reagent?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3gibytz/3a6a4e98-8940-49de-b5b2-7630c46b9fac/b5fa3270-10a6-11ea-a7bc-b7b08ce8d541/file-7kejek3gibyu0-373w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3giekdi/dedadf5b-3f3b-43bc-9198-8d0dbe4831a2/fe3c9460-10a6-11ea-a7bc-b7b08ce8d541/file-7kejek3giekdj-362w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3gihsll/72f13a18-1fc4-4b86-8242-8356d1c1ebea/58046f90-10a7-11ea-a7bc-b7b08ce8d541/file-7kejek3gihslm-461w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3gijj1n/38e1a233-1340-4469-b0f0-5c67b642071d/88415fb0-10a7-11ea-a7bc-b7b08ce8d541/file-7kejek3gijj1o-408w.jpg]]"
    ],
    2,
    "AIPMT 2010 Prelims · Electron Displacement Effect",
    "+R effect of -OH group is greater than of -OCH[[SUB:3]] group. That is why it is highly reactive towards electrophilic\nsubstitutions."
  ],
  [
    "In the following the most stable conformation of n-butane is",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8dz7oye/490b39ec-5396-443f-b6e7-4f9cbee1a268/7540ab60-723f-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8dz7oyf-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8dzag6w/5ede4581-5f3a-4e20-b365-21c89e33911b/c1e8ff80-723f-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8dzag6x-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8dzchdo/15172ca2-9e26-45d9-8ba2-ba9213472699/fa7243c0-723f-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8dzchdp-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8dzgk19/765cacda-f2a5-42f7-953a-e1298bac82cd/6bbc08e0-7240-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8dzgk1a-320w.jpg]]"
    ],
    2,
    "AIPMT 2010 Prelims · Isomerism",
    "The anti-conformation is the most stable conformation of n-butane. In this, the bulky methyl groups are as far apart as possible thereby keeping steric repulsion at a minimum."
  ],
  [
    "The IUPAC name of the compound having the formula\n\nCH$\\equiv$C$-$CH$=$CH[[SUB:2]] is",
    [
      "1-butyne-3-ene",
      "but-1-yne-3-ene",
      "1-butene-3-yne",
      "3-butene-1-yne."
    ],
    3,
    "AIPMT 2009 · Iupac Nomenclature",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hof7ck/4cd00b67-01fa-4fb9-b601-78230fc03e4e/4f685b40-114b-11ea-a7bc-b7b08ce8d541/file-7kejek3hof7cl-320w.jpg]]\n\nSince the sum of numbers starting from either side\nof the carbon chain turns out to be the same, so\nlowest number is given to the C = C end."
  ],
  [
    "Base strength of\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hor186/fde24749-9779-4865-85a3-b604a94524d5/98639070-114c-11ea-a7bc-b7b08ce8d541/file-7kejek3hor187-500w.jpg]]\n\nis in the order of",
    [
      "(i) > (iii) > (ii)",
      "(i) > (ii) > (iii)",
      "(ii) > (i) > (iii)",
      "(iii) > (ii) > (i)"
    ],
    2,
    "AIPMT 2008 · Acid And Base Strength",
    "Weaker the acid, stronger is its conjugate base.\nAmong alkane, alkene and alkyne, alkynes are most\nacidic and alkanes are least acidic, so the order of\nbase strength is :\n\n(i) > (ii) > (iii)"
  ],
  [
    "Which one of the following is most reactive towards electrophilic attack?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hpznzt/142a1791-6426-4a5b-bbcd-3042d7b4ae3d/71940290-1151-11ea-a7bc-b7b08ce8d541/file-7kejek3hpznzu-345w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hq5x7v/d7382460-ba23-42dd-8a66-fc573f70cc50/1f8ee3b0-1152-11ea-a7bc-b7b08ce8d541/file-7kejek3hq5x7w-285w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hqeyxc/7e66f3ff-6c75-40d6-9f75-c5b4f0350231/1b28d500-1153-11ea-a7bc-b7b08ce8d541/file-7kejek3hqeyxd-346w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hqhxiv/f0866e13-b2e2-4c1f-bf7a-aaaf832a9bce/6d810070-1153-11ea-a7bc-b7b08ce8d541/file-7kejek3hqhxiw-413w.jpg]]"
    ],
    1,
    "AIPMT 2008 · Attacking Reagents",
    "Groups like, –Cl and –NO[[SUB:2]]\nshows –I effect.\n–I groups attached to the benzene ring decrease\nthe electron density in the benzene ring and hence less reactive towards\nelectrophilic attack.\n\nOn the other hand, –OH not only shows –I effect\nbut also +M effect which predominates the –I\ncharacter and electron density is increased in the\nbenzene ring which facilitates electrophilic attack."
  ],
  [
    "The stability of carbanions in the following.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hqqnlz/b795130f-207d-47bd-852b-0b94036613fd/6020d170-1154-11ea-a7bc-b7b08ce8d541/file-7kejek3hqqnm0-500w.jpg]]\n\nis in the order of",
    [
      "(iv) > (ii) > (iii) > (i)",
      "(i) > (iii) > (ii) > (iv)",
      "(i) > (ii) > (iii) > (iv)",
      "(ii) > (iii) > (iv) > (i)"
    ],
    3,
    "AIPMT 2008 · Stability Of Intermediate",
    "The carbanion which has more s-character\nwill be more stable. Thus, the order of stability is :\n\n(i) > (ii) > (iii) > (iv)"
  ],
  [
    "How many stereoisomers does this molecule have?\n\nCH[[SUB:3]]CH$=$CHCH[[SUB:2]]CHBrCH[[SUB:3]]",
    [
      "8",
      "2",
      "4",
      "6"
    ],
    3,
    "AIPMT 2008 · Isomerism",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k5cifv6o/5b31b618-21d8-4ad6-ba61-f8407b8bfce6/6e8e7a00-360c-11ea-92dd-4b9c3519996f/file-7k9k2k5cifv6p-377w.jpg]]\n\nBoth geometrical isomerism (cis-trans form) and\noptical isomerism is possible in the given compound.\n\nNo. of optical isomer = 2[[SUP:n]]\n= 2[[SUP:1]]\n= 2\n\n(where n = no. of asymmetric carbon)\n\nHence total no. of stereoisomers = 2 + 2 = 4"
  ],
  [
    "For (i) I[[SUP:$-$]], (ii) Cl[[SUP:$-$]], (iii) Br[[SUP:$-$]], the increasing order of nucleophilicity would be",
    [
      "Cl[[SUP:$-$]] < Br[[SUP:$-$]] < I[[SUP:$-$]]",
      "I[[SUP:$-$]] < Cl[[SUP:$-$]] < Br[[SUP:$-$]]",
      "Br[[SUP:$-$]] < Cl[[SUP:$-$]] < I[[SUP:$-$]]",
      "I[[SUP:$-$]] < Br[[SUP:$-$]] < Cl[[SUP:$-$]]"
    ],
    1,
    "AIPMT 2007 · Attacking Reagents",
    "Nucleophilicity increases down the periodic\ntable :\n\nI[[SUP:–]]\n> Br[[SUP:–]]\n> Cl[[SUP:–]]\n> F[[SUP:–]]"
  ],
  [
    "The order of decreasing reactivity towards an electrophilic reagent, for the following would be\n\n(i) benzene\n\n(ii) toluene\n\n(iii) chlorobenzene\n\n(iv) phenol",
    [
      "(ii) > (iv) > (i) > (iii)",
      "(iv) > (iii) > (ii) > (i)",
      "(iv) > (ii) > (i) > (iii)",
      "(i) > (ii) > (iii) > (iv)"
    ],
    3,
    "AIPMT 2007 · Attacking Reagents",
    "Benzene having any activating group, i.e.,\nOH, R etc. undergoes electrophilic substitution\nvery easily as compared to benzene itself. Thus,\ntoluene (C[[SUB:6]]H[[SUB:5]]CH[[SUB:3]]) and phenol (C[[SUB:6]]H[[SUB:5]]OH) undergo\nelectrophilic substitution very readily than benzene.\nChlorine with +E and +M effect deactivates the\nring due to strong –I effect. So, it is difficult to\ncarry out the substitution in chlorobenzene than in\nbenzene, so correct order is\n\n(iv) > (ii) > (i) > (iii)"
  ],
  [
    "If there is no rotation of plane polarised light by a compound in a specific solvent, thought to be chiral, it may mean that",
    [
      "the compound is certainly meso",
      "there is no compound in the solvent",
      "the compound may be a racemic mixture",
      "the compound is certainly a chiral."
    ],
    3,
    "AIPMT 2007 · Isomerism",
    "A sample of a chiral compound shows no net rotation of plane polarised light when it is a racemic mixture. It contains equal amounts of the two enantiomers, and their equal and opposite rotations cancel (external compensation).\n\nThe other options do not follow. A meso compound is also optically inactive, but it is achiral, and zero rotation alone does not establish anything with certainty, because a racemic mixture gives the same result. Zero rotation also does not mean that no compound is present in the solvent."
  ],
  [
    "The IUPAC name of\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hsx7h2/64c24610-4f27-4282-82b4-2addbf7e6b05/e895db60-115c-11ea-a7bc-b7b08ce8d541/file-7kejek3hsx7h3-320w.jpg]]\n\nis",
    [
      "1-chloro-1-oxo-2, 3-dimethylpentane",
      "2-ethyl-3-methylbutanoyl chloride",
      "2, 3-dimethylpentanoyl chloride",
      "3, 4-dimethylpentanoyl chloride."
    ],
    3,
    "AIPMT 2006 · Iupac Nomenclature",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3ht6hwe/c1b0efef-36c0-489d-b338-c976a0e50879/eaebe3e0-115d-11ea-a7bc-b7b08ce8d541/file-7kejek3ht6hwf-320w.jpg]]"
  ],
  [
    "Names of some compounds are given. Which one is not in IUPAC system?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hvaxgw/0eb578b6-d8d2-4304-a6d5-57b59fa40529/38717f00-1166-11ea-a7bc-b7b08ce8d541/file-7kejek3hvaxgx-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hvf9kd/72a1f14f-b77b-4013-b265-79686a64d3b0/b1062dd0-1166-11ea-a7bc-b7b08ce8d541/file-7kejek3hvf9ke-421w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hviesj/206941e6-b0c3-4754-bb2e-029d770e3e1b/087d3b30-1167-11ea-a7bc-b7b08ce8d541/file-7kejek3hviesk-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hvlfaq/b7106a20-678c-433c-8dbf-f5455b47cc0a/5c4ec030-1167-11ea-a7bc-b7b08ce8d541/file-7kejek3hvlfar-475w.jpg]]"
    ],
    1,
    "AIPMT 2005 · Iupac Nomenclature",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hw4xc2/626fb918-c0bf-4c5f-8d13-929d6ad50c60/7a9d2a20-1169-11ea-a7bc-b7b08ce8d541/file-7kejek3hw4xc3-500w.jpg]]"
  ],
  [
    "The chirality of the compound\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hwn7c6/f6b4cef2-4166-4e13-b461-dc48609fdaef/76e7ff70-116b-11ea-a7bc-b7b08ce8d541/file-7kejek3hwn7c7-358w.jpg]]",
    [
      "R",
      "S",
      "E",
      "Z"
    ],
    1,
    "AIPMT 2005 · Isomerism",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hws8qz/9af3a1ce-cdcf-455f-9ae4-1246af857f51/030aa1b0-116c-11ea-a7bc-b7b08ce8d541/file-7kejek3hws8r0-320w.jpg]]"
  ],
  [
    "Which amongst the following is the most stable carbocation?",
    [
      "$C^{+}$H[[SUB:3]]",
      "CH[[SUB:3]]$C^{+}$H[[SUB:2]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hwytby/9f120f34-0ab1-4662-9583-8a3f591b8bdf/b9cbc1e0-116c-11ea-a7bc-b7b08ce8d541/file-7kejek3hwytbz-233w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hx236r/103e4863-23de-4532-bb51-e392ce94e841/14d62f30-116d-11ea-a7bc-b7b08ce8d541/file-7kejek3hx236s-267w.jpg]]"
    ],
    4,
    "AIPMT 2005 · Stability Of Intermediate",
    "3[[SUP:o]] C is more stable due to the stabilization of the\ncharge by three methyl groups (or inductive effect).\nIt can also be explained on the basis of\nhyperconjugation."
  ],
  [
    "Which one of the following pairs represents stereoisomerism?",
    [
      "Structural isomerism and gemetrical isomerism",
      "Optical isomerism and geometrical isomerism",
      "Chain isomerism and rotational isomerism",
      "Linkage isomerism and geometrical isomerism."
    ],
    2,
    "AIPMT 2005 · Isomerism",
    "Pair of optical isomerism and geometrical\nisomerism are able to exhibit the phenomenon of stereoisomerism because both type of isomers differ\nonly in their orientation in space."
  ],
  [
    "The best method for the separation of naphthalene and benzoic acid from their mixture is",
    [
      "distillation",
      "sublimation",
      "chromatography",
      "crystallisation."
    ],
    2,
    "AIPMT 2005 · Purification Of Organic Compounds",
    "Sublimation would be the best method because\nit is applicable for those organic compounds which\npass directly from solid to vapour state on heating\nand vice versa on cooling. In these compounds\nnaphthalene is volatile and benzoic acid is nonvolatile due to the formation of dimer via intermolecular hydrogen\nbonding."
  ],
  [
    "The molecular formula of diphenyl methane,\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hy3tki/294d4d95-f068-4d6d-a021-ebccb0ac66d6/2e278520-1171-11ea-a7bc-b7b08ce8d541/file-7kejek3hy3tkj-500w.jpg]]\n\nHow many structural isomers are possible when one of the hydrogens is replaced by a chlorine atom ?",
    [
      "6",
      "4",
      "8",
      "7"
    ],
    2,
    "AIPMT 2004 · Isomerism",
    "Only four structural isomers are possible\nfor diphenyl methane.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hy6t2d/6476b87b-25b0-4f8a-bcf4-f726231d1e8f/81314d50-1171-11ea-a7bc-b7b08ce8d541/file-7kejek3hy6t2e-421w.jpg]]"
  ],
  [
    "Name of the compound given below is\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3j6u2u1/8d318872-0e8b-4119-9fa8-f56280ac5dea/1a080c90-1220-11ea-a7bc-b7b08ce8d541/file-7kejek3j6u2u2-320w.jpg]]",
    [
      "4-ethyl-3-methyloctane",
      "3-methyl-4-ethyloctane",
      "2, 3-diethylheptane",
      "5-ethyl-6-methyloctane"
    ],
    1,
    "AIPMT 2003 · Iupac Nomenclature",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3j78sqg/10748beb-fdf6-48bd-a557-7967a7113cec/b35def80-1221-11ea-a7bc-b7b08ce8d541/file-7kejek3j78sqh-320w.jpg]]"
  ],
  [
    "Which one of the following orders of acid strength is correct ?",
    [
      "RCOOH > ROH > HOH > HC $\\equiv$ CH",
      "RCOOH > HOH > ROH > HC $\\equiv$ CH",
      "RCOOH > HOH > HC $\\equiv$ CH > ROH",
      "RCOOH > HC $\\equiv$ CH > HOH > ROH"
    ],
    2,
    "AIPMT 2003 · Acid And Base Strength",
    "Carboxylic acid is much stronger than water\nand alcohol. Since the carboxylate ion after the\nremoval of proton is stabilised by resonating\nstructures as higher is the tendency to donate\nproton, stronger is the acid.\n\nThe – OH in alcohols is almost neutral.\n\nAcetylene is also weakest acid.\n\nThus the correct\norder is\n\nRCOOH > HOH > ROH > HC $\\equiv$ CH\n\ndepending upon the rate of donation of proton."
  ],
  [
    "Which of the following pairs of compounds are enantiomers?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k5ck8geu/4cf8d2e7-d118-46f2-a8ab-3388835a8533/72bd2b60-3613-11ea-92dd-4b9c3519996f/file-7k9k2k5ck8gev-680w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k5ckaf72/3e770a70-9b12-42e2-83fd-a30021a7d8ee/a96af8e0-3613-11ea-92dd-4b9c3519996f/file-7k9k2k5ckaf73-680w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k5ckchp1/6d77ea2f-4b5d-4272-8f88-bc1889e1e15e/e2f77c50-3613-11ea-92dd-4b9c3519996f/file-7k9k2k5ckchp2-680w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k5ckdv6q/d3e5da8f-4c14-4b7d-8900-290c399bc784/0932a020-3614-11ea-92dd-4b9c3519996f/file-7k9k2k5ckdv6r-680w.jpg]]"
    ],
    1,
    "AIPMT 2003 · Isomerism",
    "These two are non-superimposable mirror\nimages of each other, so they are enantiomers."
  ],
  [
    "IUPAC name of the following is\n\nCH[[SUB:2]] $=$ CH $-$ CH[[SUB:2]] $-$ CH[[SUB:2]] $-$ C $\\equiv$ CH",
    [
      "1-hexyne-5-ene",
      "1, 5 -hexenyne",
      "1-hexene-5-yne",
      "1,5-hexynene."
    ],
    3,
    "AIPMT 2002 · Iupac Nomenclature",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3j99kbs/4fc1714e-fa6a-428a-a15b-8e66644b9aef/9af09a80-1229-11ea-a7bc-b7b08ce8d541/file-7kejek3j99kbt-320w.jpg]]\n\nIUPAC Name is 1-hexene-5-yne."
  ],
  [
    "Geometrical isomers differ in",
    [
      "position of functional group",
      "position of atoms",
      "spatial arrangement of atoms",
      "length of carbon chain."
    ],
    3,
    "AIPMT 2002 · Isomerism",
    "Geometrical isomers have same molecular\nformula but differ in the position of atoms or\ngroups in space due to hindered rotation about a\ndouble bond."
  ],
  [
    "The incorrect IUPAC name is",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3jc97rf/1c423740-0e91-479c-922e-4f00d4bc70fe/4c9ee5b0-1235-11ea-a7bc-b7b08ce8d541/file-7kejek3jc97rg-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3jcbmfu/5d784431-fa76-41b3-a8b5-ee352bc84504/8f93dba0-1235-11ea-a7bc-b7b08ce8d541/file-7kejek3jcbmfv-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3jcdz0z/96560ed4-719b-4567-844e-938234b9428b/d0eb4e30-1235-11ea-a7bc-b7b08ce8d541/file-7kejek3jcdz10-500w.jpg]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9wwp8/d3f8fc03-7ec6-4ff0-a77a-b9564f17053d/87bd7cc0-d631-11f1-ac00-bf8977ce7098/file-6y3zli1mvy9wwp9.png]]"
    ],
    1,
    "AIPMT 2001 · Iupac Nomenclature",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3jcp999/e1ca0957-064e-4ce4-bda8-5fb2c3d154c6/0ab8dcd0-1237-11ea-a7bc-b7b08ce8d541/file-7kejek3jcp99a-680w.jpg]]"
  ],
  [
    "In steam distillation of toluene, the pressure of toluene in vapour is",
    [
      "equal to pressure of barometer",
      "Less than pressure of barometer",
      "equal to vapour pressure of toluene in simple distillation",
      "more than vapour pressure of toluene in simple distillation."
    ],
    2,
    "AIPMT 2001 · Purification Of Organic Compounds",
    "In steam distillation of toluene, the pressure of\ntoluene in vapour is less than pressure of barometer,\nbecause it is carried out when a solid or liquid is\ninsoluble in water and is volatile with steam but the\nimpurities are non-volatile."
  ],
  [
    "The correct acidic order of the following is\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8io1kcy/8e2a2dca-d6e8-46d8-9f2d-71f88d043b1c/b1ac9320-74d3-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8io1kcz-680w.jpg]]",
    [
      "I > II > III",
      "III > I > II",
      "II > III > I",
      "I > III > II"
    ],
    2,
    "AIPMT 2001 · Acid And Base Strength",
    "Presence of electron withdrawing groups (– NO[[SUB:2]], –X, – CN) increase the acidity of phenols while the presence of electron releasing groups (– NH[[SUB:2]], – CH[[SUB:3]]) decrease the acidity of phenols. This explains the following order of acidity.\n\np-nitrophenol > phenol > p-cresol."
  ],
  [
    "A compound of molecular formula C[[SUB:7]]H[[SUB:16]] shows optical isomerism, compound will be",
    [
      "2, 3-dimethylpentane",
      "2, 2-dimethylbutane",
      "2-methylhexane",
      "none of these"
    ],
    1,
    "AIPMT 2001 · Isomerism",
    "Organic compounds exhibit the property of enantiomerism (optical isomerism) only when their molecules are chiral. Most chiral compounds have a chiral centre, which is an atom bonded to four different atoms or groups.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8u32vcl/4af1fc70-e7fc-4a51-ac00-8df1c36fb816/1e0db650-7b1b-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8u32vcm-411w.png]]\n\n2,3-Dimethylpentane has one chiral C-atom and does not have any element of symmetry."
  ],
  [
    "Dihedral angle in staggered form of ethane is",
    [
      "0[[SUP:o]]",
      "12[[SUP:o]]",
      "60[[SUP:o]]",
      "180[[SUP:o]]"
    ],
    3,
    "AIPMT 2000 · Isomerism",
    "The staggered form of ethane has the following structure and the dihedral angle is 60[[SUP:o]], which means ‘H’ atoms are at an angle of 60[[SUP:o]] to each other.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8iwd1fa/a040b868-4bf2-468a-b18a-1a7ac331316a/39ca4160-74f4-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8iwd1fb-254w.png]]"
  ],
  [
    "The (R)- and (S)-enantiomers of an optically active compound differ in",
    [
      "their solubility in achiral solvents",
      "their reactivity with achiral reagents",
      "their optical rotation of plane polarised light",
      "their melting points"
    ],
    3,
    "AIPMT 2000 · Isomerism",
    "Enantiomers are non-superimposable mirror images; in an achiral environment they have identical physical and chemical properties.\nSo their melting points, solubility in achiral solvents and reactivity with achiral reagents are the same.\nThey differ only in the direction in which they rotate plane polarised light: one is dextrorotatory and the other laevorotatory, by the same angle."
  ],
  [
    "The most suitable method of the separation of a mixture of ortho and para-nitrophenol mixed in the ratio of 1 : 1 is",
    [
      "distillation",
      "crystallisation",
      "vaporisation",
      "colour spectrum"
    ],
    1,
    "AIPMT 1999 · Purification Of Organic Compounds",
    "o-Nitrophenol has intramolecular hydrogen bonding, so its molecules are not associated; it is volatile (steam volatile) and has a lower boiling point.\np-Nitrophenol has intermolecular hydrogen bonding, so its molecules are associated and it is much less volatile.\nBecause of this large difference in volatility the two isomers are separated by distillation (in practice steam distillation, in which the ortho isomer distils over with steam)."
  ],
  [
    "IUPAC name of the compound\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvip5m4t/a9bddc64-919d-481f-b11b-2fa64892efbc/9867ffd0-cda0-11f1-823e-534132b4381e/file-6y3zli1mvip5m4u.png]]",
    [
      "trans-3-iodo-4-chloro-3-pentene",
      "cis-2-chloro-3-iodo-2-pentene",
      "trans-2-chloro-3-iodo-2-pentene",
      "cis-3-iodo-4-chloro-3-pentene"
    ],
    3,
    "AIPMT 1998 · Iupac Nomenclature",
    "The compound is $\\mathrm{CH}_{3}-\\mathrm{C}(\\mathrm{Cl})=\\mathrm{C}(\\mathrm{I})-\\mathrm{CH}_{2}\\ \\mathrm{CH}_{3}$; the longest chain containing the double bond has 5 carbons (pentene).\nNumbering from the $\\mathrm{CH}_{3}$ end gives the double bond the lower locant: C-2, so Cl is on C-2 and I on C-3 (prefixes in alphabetical order: chloro, iodo).\nThe chain carbons C-1 ($\\mathrm{CH}_{3}$) and C-4 ($\\mathrm{CH}_{2}$ of the ethyl group) lie on opposite sides of the double bond, so the isomer is trans.\nName: trans-2-chloro-3-iodo-2-pentene (trans-2-chloro-3-iodopent-2-ene)."
  ],
  [
    "Which one of the following orders is correct regarding the $-I$ effect of the substituents?",
    [
      "$-\\mathrm{NR}_{2}\\ <-\\mathrm{OR}\\ >-\\mathrm{F}$",
      "$-\\mathrm{NR}_{2}\\ >-\\mathrm{OR}\\ >-\\mathrm{F}$",
      "$-\\mathrm{NR}_{2}\\ <-\\mathrm{OR}\\ <-\\mathrm{F}$",
      "$-\\mathrm{NR}_{2}\\ >-\\mathrm{OR}\\ <-\\mathrm{F}$"
    ],
    3,
    "AIPMT 1998 · Electron Displacement Effect",
    "The $-I$ (electron-withdrawing inductive) effect increases with the electronegativity of the atom attached to the carbon chain.\nElectronegativity: N (3.0) $<$ O (3.5) $<$ F (4.0).\nSo the $-I$ effect is $-\\mathrm{NR}_{2}\\ <-\\mathrm{OR}\\ <-\\mathrm{F}$."
  ],
  [
    "Which of the following compounds is not chiral?",
    [
      "$\\mathrm{DCH}_{2}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{Cl}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHDCl}$",
      "$\\mathrm{CH}_{3}\\mathrm{CHDCH}_{2}\\ \\mathrm{Cl}$",
      "$\\mathrm{CH}_{3}\\mathrm{CHClCH}_{2}\\ \\mathrm{D}$"
    ],
    1,
    "AIPMT 1998 · Isomerism",
    "A molecule is chiral if it has a carbon bonded to four different groups.\n$\\mathrm{DCH}_{2}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{Cl}$: every carbon carries at least two H atoms, so there is no chiral carbon → achiral.\n$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHDCl}$: C-1 has H, D, Cl, $\\mathrm{C}_{2}\\mathrm{H}_{5}$ → chiral.\n$\\mathrm{CH}_{3}\\mathrm{CHDCH}_{2}\\ \\mathrm{Cl}$: C-2 has H, D, $\\mathrm{CH}_{3}$, $\\mathrm{CH}_{2}\\mathrm{Cl}$ → chiral.\n$\\mathrm{CH}_{3}\\mathrm{CHClCH}_{2}\\ \\mathrm{D}$: C-2 has H, Cl, $\\mathrm{CH}_{3}$, $\\mathrm{CH}_{2}\\mathrm{D}$ → chiral."
  ],
  [
    "Tautomerism is exhibited by",
    [
      "$R_{3}\\mathrm{CNO}_{2}$",
      "$R\\mathrm{CH}_{2}\\mathrm{NO}_{2}$",
      "$(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{CNO}$",
      "$(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{NH}$"
    ],
    2,
    "AIPMT 1997 · Isomerism",
    "Tautomerism needs a mobile hydrogen on the atom next to a group that can accept it (an α-hydrogen).\n$R\\mathrm{CH}_{2}\\mathrm{NO}_{2}$ has α-hydrogens and shows nitro–aci (nitro–isonitro) tautomerism: $R\\mathrm{CH}_{2}-\\mathrm{NO}_{2}\\ \\rightleftharpoons \\ R\\mathrm{CH}=\\mathrm{N}(\\mathrm{O})\\mathrm{OH}$\n$R_{3}\\mathrm{CNO}_{2}$ and $(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{CNO}$ have no α-hydrogen, and $(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{NH}$ has no group that can accept a shifting hydrogen."
  ],
  [
    "Which of the following technique is most suitable for purification of cyclohexanone from a mixture containing benzoic acid, isoamyl alcohol, cyclohexane and cyclohexanone?",
    [
      "Sublimation",
      "Evaporation",
      "Crystallisation",
      "IR spectroscopy"
    ],
    4,
    "AIPMT 1997 · Purification Of Organic Compounds",
    "Cyclohexanone (b.p. 155 °C) is a liquid mixed with two other liquids, cyclohexane (b.p. 81 °C) and isoamyl alcohol (b.p. 131 °C), and a solid, benzoic acid.\nSuch liquids with well-separated boiling points are separated by fractional distillation; sublimation, evaporation and crystallisation are methods for solids and cannot give pure liquid cyclohexanone.\nOf the options, only IR spectroscopy is specific to cyclohexanone: its strong C=O band near $1715\\text{ }\\mathrm{cm}^{-1}$ identifies it and checks its purity, but IR is an analytical technique, not a method of purification."
  ],
  [
    "The number of isomers in $\\mathrm{C}_{4}\\mathrm{H}_{10}\\ \\mathrm{O}$ will be",
    [
      "7",
      "8",
      "5",
      "6"
    ],
    1,
    "AIPMT 1996 · Isomerism",
    "Alcohols (4): butan-1-ol, butan-2-ol, 2-methylpropan-1-ol and 2-methylpropan-2-ol.\nEthers (3): $\\mathrm{CH}_{3}\\mathrm{OCH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{3}$ (1-methoxypropane), $\\mathrm{CH}_{3}\\mathrm{OCH}\\ (\\mathrm{CH}_{3}\\ )_{2}$ (2-methoxypropane) and $\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{OC}_{2}\\ \\mathrm{H}_{5}$ (ethoxyethane).\nTotal structural isomers $=4+3=7$."
  ],
  [
    "The IUPAC name of $(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{CH}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ \\mathrm{Br}$ is",
    [
      "1-bromo-3-methylbutane",
      "2-methyl-3-bromopropane",
      "1-bromopentane",
      "2-methyl-4-bromobutane."
    ],
    1,
    "AIPMT 1996 · Iupac Nomenclature",
    "The longest chain contains four carbons (butane): $\\mathrm{C}^{4}\\mathrm{H}_{3}\\ -\\mathrm{C}^{3}\\mathrm{H}(\\mathrm{CH}_{3}\\ )-\\mathrm{C}^{2}\\mathrm{H}_{2}\\ -\\mathrm{C}^{1}\\mathrm{H}_{2}\\ \\mathrm{Br}$\nNumbering from the Br end gives the lowest locant set {1, 3} (not {2, 4}).\nWith the prefixes in alphabetical order, the name is 1-bromo-3-methylbutane."
  ],
  [
    "The IUPAC name for\n\n$\\mathrm{CH}_{3}\\mathrm{CH}\\ =\\mathrm{CHCH}_{2}\\ \\mathrm{C}_{|}\\mathrm{H}$\n$\\mathrm{NH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{COOH}$\n\nis",
    [
      "3-amino-5-heptenoic acid",
      "$\\beta$-amino-$\\delta$-heptenoic acid",
      "5-amino-2-heptenoic acid",
      "5-amino-hex-2-enecarboxylic acid."
    ],
    1,
    "AIPMT 1995 · Iupac Nomenclature",
    "The principal group is –COOH, so its carbon is C1; the longest chain containing it has seven carbons (heptenoic acid).\nNumbering from COOH: C1 COOH, C2 $\\mathrm{CH}_{2}$, C3 $\\mathrm{CH}(\\mathrm{NH}_{2}\\ )$, C4 $\\mathrm{CH}_{2}$, C5 =CH, C6 =CH, C7 $\\mathrm{CH}_{3}$.\nDouble bond at C5 and amino group at C3: 3-aminohept-5-enoic acid (3-amino-5-heptenoic acid).\nGreek-letter locants (option 2) are not IUPAC, and options 3 and 4 number the chain from the wrong end."
  ],
  [
    "In the reaction $\\mathrm{CH}_{3}\\mathrm{CHO}\\ +\\mathrm{HCN}\\ \\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CH}\\ (\\mathrm{OH}\\ )\\mathrm{CN}$, a chiral centre is produced. This product is",
    [
      "dextrorotatory",
      "racemic mixture",
      "meso compound",
      "laevorotatory."
    ],
    2,
    "AIPMT 1995 · Isomerism",
    "The carbonyl carbon of $\\mathrm{CH}_{3}\\mathrm{CHO}$ is trigonal planar, so $\\bar{\\mathrm{CN}}$ can attack it from either face with equal probability.\nAttack from the two faces gives the two enantiomers of $\\mathrm{CH}_{3}\\mathrm{CH}\\ (\\mathrm{OH}\\ )\\mathrm{CN}$ in equal amounts.\nAn equimolar mixture of enantiomers is a racemic mixture, which is optically inactive.\nA meso compound needs at least two chiral centres and an internal mirror plane; this product has only one chiral centre."
  ],
  [
    "The most suitable method of separation of 1 : 1 mixture of ortho and para-nitrophenols is",
    [
      "chromatography",
      "crystallisation",
      "steam distillation",
      "sublimation."
    ],
    3,
    "AIPMT 1993 · Purification Of Organic Compounds",
    "o-Nitrophenol has intramolecular hydrogen bonding between the –OH and the adjacent –$\\mathrm{NO}_{2}$ group, so its molecules are not associated and it is volatile in steam.\np-Nitrophenol has intermolecular hydrogen bonding, so its molecules are associated and it is much less volatile.\nOn steam distillation o-nitrophenol distils over with the steam while the para isomer remains behind."
  ],
  [
    "2-Methyl-2-butene will be represented as",
    [
      "$\\mathrm{CH}_{3}-\\mathrm{C}^{|}\\mathrm{H}$\n$\\mathrm{CH}_{3}\\ -\\mathrm{CH}_{2}\\ \\mathrm{CH}_{3}$",
      "$\\mathrm{CH}_{3}-\\mathrm{C}_{|}$\n$\\mathrm{CH}_{3}\\ =\\mathrm{CH}\\ -\\mathrm{CH}_{3}$",
      "$\\mathrm{CH}_{3}-\\mathrm{CH}_{2}\\ -\\mathrm{C}_{|}$\n$\\mathrm{CH}_{3}\\ =\\mathrm{CH}_{2}$",
      "$\\mathrm{CH}_{3}-\\mathrm{C}_{|}\\mathrm{H}$\n$\\mathrm{CH}_{3}\\ -\\mathrm{CH}\\ =\\mathrm{CH}_{2}$"
    ],
    2,
    "AIPMT 1992 · Iupac Nomenclature",
    "2-Methyl-2-butene: a four-carbon chain (butene) with the C=C between C2 and C3 and a methyl group on C2.\nStructure: $\\mathrm{CH}_{3}-\\mathrm{C}(\\mathrm{CH}_{3}\\ )=\\mathrm{CH}\\ -\\mathrm{CH}_{3}$, which is option 2.\nOption 1 is 2-methylbutane, option 3 is 2-methylbut-1-ene and option 4 is 3-methylbut-1-ene."
  ],
  [
    "The IUPAC name of\n\n$\\mathrm{CH}_{3}-\\mathrm{C}_{|}\\mathrm{H}$\n$\\mathrm{OH}\\ -\\mathrm{CH}\\ =\\mathrm{C}_{|}$\n$\\mathrm{CH}_{3}\\ -\\mathrm{CHO}$",
    [
      "4-hydroxy-1-methylpentanal",
      "4-hydroxy-2-methylpent-2-en-1al",
      "2-hydroxy-4-methylpent-3-en-5-al",
      "2-hydroxy-3-methylpent-2-en-5-al"
    ],
    2,
    "AIPMT 1992 · Iupac Nomenclature",
    "The principal group is –CHO, so its carbon is C1; the five-carbon chain containing it also contains the C=C.\nNumbering: C1 = CHO, C2 = $\\mathrm{C}(\\mathrm{CH}_{3}\\ )$, C3 = CH, C4 = CH(OH), C5 = $\\mathrm{CH}_{3}$; the double bond is between C2 and C3.\nSubstituents: hydroxy at C4 and methyl at C2.\nName: 4-hydroxy-2-methylpent-2-en-1-al (4-hydroxy-2-methylpent-2-enal)."
  ],
  [
    "How many isomers of $\\mathrm{C}_{5}\\mathrm{H}_{11}\\ \\mathrm{OH}$ will be primary alcohols?",
    [
      "5",
      "4",
      "2",
      "3"
    ],
    2,
    "AIPMT 1992 · Isomerism",
    "A primary alcohol is $\\mathrm{R}-\\mathrm{CH}_{2}\\ \\mathrm{OH}$; here R must be one of the four $\\mathrm{C}_{4}\\mathrm{H}_{9}$ groups.\n$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}$: pentan-1-ol\n$(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{CHCH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}$: 3-methylbutan-1-ol\n$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}\\ (\\mathrm{CH}_{3}\\ )\\mathrm{CH}_{2}\\ \\mathrm{OH}$: 2-methylbutan-1-ol\n$(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{CCH}_{2}\\ \\mathrm{OH}$: 2,2-dimethylpropan-1-ol\nSo there are 4 primary alcohols (structural isomers)."
  ],
  [
    "Isomers of a substance must have the same",
    [
      "structural formula",
      "physical properties",
      "chemical properties",
      "molecular formula."
    ],
    4,
    "AIPMT 1991 · Isomerism",
    "Isomers are compounds that have the same molecular formula but different structures or different arrangements of atoms in space.\nBecause their structures differ, their structural formulae differ, and in general so do their physical and chemical properties."
  ],
  [
    "Which of the following is the most stable carbocation (carbonium ion)?",
    [
      "$\\mathrm{CH}_{3}\\mathrm{C}^{+}\\mathrm{H}_{2}$",
      "$(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}^{+}\\mathrm{H}$",
      "$(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{C}^{+}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{C}^{+}\\mathrm{H}_{2}$"
    ],
    3,
    "AIPMT 1991 · Stability Of Intermediate",
    "Alkyl carbocations are stabilised by the +I effect and hyperconjugation of the attached alkyl groups, so the order is $3^{\\circ }>2^{\\circ }\\ >1^{\\circ }$.\n$(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{C}^{+}$ has nine α C–H bonds for hyperconjugation, $(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}^{+}\\mathrm{H}$ six and $\\mathrm{CH}_{3}\\mathrm{C}^{+}\\mathrm{H}_{2}$ three.\nThe benzyl cation is a $1^{\\circ }$ cation stabilised by resonance with the ring; its stability is close to, but slightly below, that of the tert-butyl cation (gas-phase hydride affinities).\nSo $(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{C}^{+}$ is the most stable."
  ],
  [
    "In sodium fusion test of organic compounds, the nitrogen of the organic compound is converted into",
    [
      "sodamide",
      "sodium cyanide",
      "sodium nitrite",
      "sodium nitrate."
    ],
    2,
    "AIPMT 1991 · Qualitative Analysis Of Organic Compounds",
    "On fusion with sodium, the carbon and nitrogen of the compound combine with sodium to form sodium cyanide:\n$\\mathrm{Na}+\\mathrm{C}+\\mathrm{N}\\overset{\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{NaCN}$\nIn the extract, $\\bar{\\mathrm{CN}}$ is detected by boiling with $\\mathrm{FeSO}_{4}$ and acidifying, which gives Prussian blue, $\\mathrm{Fe}_{4}[\\mathrm{Fe}(\\mathrm{CN}\\ )_{6}]_{3}$."
  ],
  [
    "Kjeldahl’s method is used in the estimation of",
    [
      "nitrogen",
      "halogens",
      "sulphur",
      "oxygen."
    ],
    1,
    "AIPMT 1990 · Qualitative Analysis Of Organic Compounds",
    "In Kjeldahl’s method the compound is heated with conc. $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ (with a little $\\mathrm{K}_{2}\\mathrm{SO}_{4}$ and $\\mathrm{CuSO}_{4}$), which converts its nitrogen into $(\\mathrm{NH}_{4}\\ )_{2}\\mathrm{SO}_{4}$.\nThe mixture is heated with excess NaOH and the $\\mathrm{NH}_{3}$ set free is absorbed in a known volume of standard acid.\nFrom the acid used up, $\\%\\text{ }\\mathrm{N}=\\frac{1.4\\times N\\ \\times V}{m}$ ($N$ = normality and $V$ = volume in mL of acid used, $m$ = mass of compound in g)."
  ],
  [
    "An organic compound X(molecular formula $\\mathrm{C}_{6}\\mathrm{H}_{7}\\ \\mathrm{O}_{2}\\ \\mathrm{N}$) has six carbon atoms in a ring system, two double bonds and a nitro group as substituent, X is",
    [
      "homocyclic but not aromatic",
      "aromatic but not homocyclic",
      "homocyclic and aromatic",
      "heterocyclic and aromatic."
    ],
    1,
    "AIPMT 1990 · Aromaticity",
    "The ring is made of six carbon atoms only; the N atom is in the $-\\mathrm{NO}_{2}$ substituent outside the ring. So X is homocyclic (carbocyclic).\n$\\mathrm{C}_{6}\\mathrm{H}_{7}\\ \\mathrm{O}_{2}\\ \\mathrm{N}=\\mathrm{C}_{6}\\mathrm{H}_{7}\\ -\\mathrm{NO}_{2}$: a cyclohexadiene ring ($\\mathrm{C}_{6}\\mathrm{H}_{8}$ less one H) carrying the nitro group.\nWith only two C=C bonds, one ring carbon is $sp^{3}$, so there is no continuous cyclic conjugation of $6\\pi$ electrons and X is not aromatic (nitrobenzene, which is aromatic, would be $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{NO}_{2}$)."
  ],
  [
    "Which one of the following can exhibit cis-trans isomerism?",
    [
      "$\\mathrm{CH}_{3}-\\mathrm{CHCl}\\ -\\mathrm{COOH}$",
      "$\\mathrm{H}-\\mathrm{C}\\equiv \\mathrm{C}-\\mathrm{Cl}$",
      "$\\mathrm{ClCH}=\\mathrm{CHCl}$",
      "$\\mathrm{ClCH}_{2}-\\mathrm{CH}_{2}\\ \\mathrm{Cl}$"
    ],
    3,
    "AIPMT 1989 · Isomerism",
    "Cis-trans (geometrical) isomerism needs restricted rotation about a C=C bond and two different groups on each doubly bonded carbon.\nIn $\\mathrm{ClCH}=\\mathrm{CHCl}$ each alkene carbon carries H and Cl, so cis and trans forms exist.\n$\\mathrm{CH}_{3}\\mathrm{CHClCOOH}$ has a chiral carbon (optical isomerism only), $\\mathrm{HC}\\equiv \\mathrm{CCl}$ is linear, and $\\mathrm{ClCH}_{2}\\mathrm{CH}_{2}\\ \\mathrm{Cl}$ has free rotation about its C–C single bond."
  ],
  [
    "Lassaigne’s test is used in qualitative analysis to detect",
    [
      "nitrogen",
      "sulphur",
      "chlorine",
      "all of these."
    ],
    4,
    "AIPMT 1989 · Qualitative Analysis Of Organic Compounds",
    "In Lassaigne’s test the compound is fused with sodium metal, which converts N, S and halogens into ionic sodium compounds.\n$\\mathrm{Na}+\\mathrm{C}+\\mathrm{N}\\rightarrow \\ \\mathrm{NaCN}$, $2\\mathrm{Na}\\ +\\mathrm{S}\\rightarrow \\ \\mathrm{Na}_{2}\\ \\mathrm{S}$, $\\mathrm{Na}+\\mathrm{Cl}\\ \\rightarrow \\ \\mathrm{NaCl}$\nThe sodium fusion extract then gives Prussian blue (nitrogen), a violet colour with sodium nitroprusside (sulphur) and a white precipitate with $\\mathrm{AgNO}_{3}$ (chlorine).\nSo the test detects nitrogen, sulphur and chlorine."
  ],
  [
    "Which of the following is an optically active compound?",
    [
      "1-Butanol",
      "1-Propanol",
      "2-Chlorobutane",
      "4-Hydroxyheptane"
    ],
    3,
    "AIPMT 1989 · Isomerism",
    "A compound with one chiral carbon (a carbon bearing four different groups) is optically active.\nIn 2-chlorobutane, $\\mathrm{CH}_{3}-\\mathrm{C}^{*}\\mathrm{H}(\\mathrm{Cl})-\\mathrm{CH}_{2}\\ \\mathrm{CH}_{3}$, C-2 carries H, Cl, $\\mathrm{CH}_{3}$ and $\\mathrm{C}_{2}\\mathrm{H}_{5}$, so it is chiral.\n1-Butanol and 1-propanol have no carbon with four different groups.\n4-Hydroxyheptane, $(\\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ )_{2}\\mathrm{CHOH}$, has two identical propyl groups on C-4, so it is not chiral."
  ],
  [
    "How many chain isomers could be obtained from the alkane $\\mathrm{C}_{6}\\mathrm{H}_{14}$?",
    [
      "Four",
      "Five",
      "Six",
      "Seven"
    ],
    2,
    "AIPMT 1988 · Isomerism",
    "Chain isomers of $\\mathrm{C}_{6}\\mathrm{H}_{14}$ differ only in the carbon skeleton.\nSix-carbon chain: hexane.\nFive-carbon chain: 2-methylpentane and 3-methylpentane.\nFour-carbon chain: 2,2-dimethylbutane and 2,3-dimethylbutane.\nTotal $=1+2+2=5$ chain isomers."
  ],
  [
    "Which of the following is correct with respect\nto – I effect of the substituents? (R = alkyl)",
    [
      "– NH[[SUB:2]]\n< – OR < – F",
      "– NR[[SUB:2]]\n< – OR < – F",
      "– NH[[SUB:2]]\n> – OR > – F",
      "– NR[[SUB:2]]\n> – OR > – F"
    ],
    1,
    "NEET 2018 · Electron Displacement Effect",
    "Official NEET 2018 Answer Key: Multiple correct options (A & B).\n\n– I effect increases on increasing\nelectronegativity of atom. So, correct order\nof – I effect is\n\n– NH[[SUB:2]]\n< – OR < – F\n\nAlso, – NR[[SUB:2]]\n< – OR < – F"
  ]
];

export const chem12Pyqs: Question[] = buildChapterPyqs('chem-ch12', RAW_PYQS);
