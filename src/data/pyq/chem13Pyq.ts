import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "Given below are two statements :\nStatement I : trans-But-2-ene upon treatment with $\\mathrm{Br}_{2}$ in $\\mathrm{CCl}_{4}$ gives the following product.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0ftx2/b6868755-87ce-4e72-9bef-9ff157787676/57ef0d60-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0ftx3.png]]\n\nStatement II : cis-But-2-ene upon treatment with alkaline $\\mathrm{KMnO}_{4}$ gives the following product.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fvm1/fb757019-349a-432e-bfed-296653fe2b56/593dfb90-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fvm2.png]]\n\nIn the light of the above statements, choose the most appropriate answer from the options given below.",
    [
      "Statement I is incorrect but Statement II is correct",
      "Both Statement I and Statement II are correct",
      "Both Statement I and Statement II are incorrect",
      "Statement I is correct but Statement II is incorrect"
    ],
    1,
    "RE-NEET 2026 · Reaction Of Alkenes",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0ffv9/21a3008d-ab38-4db6-8f78-ffca59728da8/4d149450-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0ffva.png]]\nTherefore, statement-I is incorrect.\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fgqj/02c8e2d7-fd2c-4e5e-90b0-d9a14f0e23f7/4dc064b0-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fgqk.png]]"
  ],
  [
    "Among the following, the compound having conjugated double bonds is",
    [
      "hepta-1,6-diene",
      "hepta-1,3-diene",
      "hepta-1,4-diene",
      "hepta-1,5-diene"
    ],
    2,
    "RE-NEET 2026 · Properties And Preparation Of Alkenes",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0frm9/8ad95751-62ac-4fc1-9481-ff91f9d71144/56283010-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0frma.png]]\n\nAn organic compound (diene) with two double bonds separated by one single bond is termed as conjugated diene."
  ],
  [
    "Consider the following reaction sequences and choose the correct option.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp2k75v/b51d0db0-f42c-429b-b71f-fac984937741/a3a8e930-6e24-11f1-900e-4106e508ad92/file-jaoe38c1mqp2k75w.png]]",
    [
      "$\\mathbf{M}$ and $\\mathbf{N}$ are stereoisomers",
      "$\\mathbf{K}$ and $\\mathbf{L}$ are geometrical isomers",
      "$\\mathbf{K}$ and $\\mathbf{L}$ are enantiomers",
      "$\\mathbf{M}$ and $\\mathbf{N}$ are geometrical isomers"
    ],
    2,
    "RE-NEET 2026 · Reaction Of Alkynes",
    "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9vur4/7e705fba-9283-487a-85df-4c75b9fc2e42/6a6d3700-d631-11f1-ac00-bf8977ce7098/file-6y3zli1mvy9vur5.png]]"
  ],
  [
    "The number of chlorine atoms present in the organic products $X$ and $Y$ of the following reactions, respectively, are :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg1mof/c62ff07f-28da-46e8-8d1b-68fdb4bc175b/4a4519f0-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg1mog.png]]",
    [
      "3 and 3",
      "6 and 3",
      "6 and 6",
      "3 and 6"
    ],
    3,
    "NEET 2026 · Aromatic Hydrocarbons",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg1jqh/076467c0-e294-4640-9476-34b9a0ea48b0/47ff2190-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg1jqi.png]]"
  ],
  [
    "Which one of the following reactions does NOT give benzene as the product?",
    [
      "$\\mathrm{H}-\\mathrm{C}\\equiv \\mathrm{C}-\\mathrm{H}\\overset{\\text{ red hot Iron Tube }}{\\underset{\\text{ at }873\\ \\text{ }\\mathrm{K}}{\\rightarrow \\leftarrow }}$",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqre94k/42ec87af-75bf-4b33-9561-0c528ca54258/15235e50-324f-11f0-9497-ffe8ce0d3464/file-jaoe38c1maqre94l.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqremz2/d395c1e2-c9ad-4237-ab73-dd633285e106/1fd58ee0-324f-11f0-9497-ffe8ce0d3464/file-jaoe38c1maqremz3.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqrf0mr/b0654258-d766-42af-b577-199d590e84eb/2a628430-324f-11f0-9497-ffe8ce0d3464/file-jaoe38c1maqrf0ms.png]]"
    ],
    2,
    "NEET 2025 · Aromatic Hydrocarbons",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqrfa6u/f9f386c2-25a0-4c17-a4c0-d81aca5b2d59/31c4c670-324f-11f0-9497-ffe8ce0d3464/file-jaoe38c1maqrfa6v.png]]"
  ],
  [
    "Which one of the following compounds does not decolourize bromine water?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqzc3fs/de634d9d-eb0e-44ed-81d4-bf756a657e8c/2228b590-326e-11f0-9170-5f0db76e6cec/file-jaoe38c1maqzc3ft.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqzcbri/e5105e29-618f-40e8-940f-f8cd86cd6dad/2896fae0-326e-11f0-9170-5f0db76e6cec/file-jaoe38c1maqzcbrj.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqzcjaj/b56e8892-8975-423c-b7fe-4372071392c5/2e67c7b0-326e-11f0-9170-5f0db76e6cec/file-jaoe38c1maqzcjak.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqzcr17/fad607bf-7aae-41f7-973a-4c52e914af27/34628ab0-326e-11f0-9170-5f0db76e6cec/file-jaoe38c1maqzcr18.png]]"
    ],
    3,
    "NEET 2025 · Properties And Preparation Of Alkenes",
    "Test for unsaturation i.e. Bromine water Reddish orange colour of bromine solution in $\\mathrm{CCl}_{4}$ will discharge when bromine adds to an unsaturation site.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqzdcnn/1f45ded0-c796-4f31-857a-109284889ad0/4516aa30-326e-11f0-9170-5f0db76e6cec/file-jaoe38c1maqzdcno.png]]"
  ],
  [
    "Predict the major product ' $P$ ' in the following sequence of reactions-\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqzonrh/79280dab-203f-49d6-9487-697f3b99091f/7f918fd0-326f-11f0-9170-5f0db76e6cec/file-jaoe38c1maqzonri.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqzp7qj/505decc6-0599-4cc1-b3ed-99e90fa1d136/8eff73b0-326f-11f0-9170-5f0db76e6cec/file-jaoe38c1maqzp7qk.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqzpiv3/cfa690b8-691b-486f-b567-668c64eafacb/9797c4f0-326f-11f0-9170-5f0db76e6cec/file-jaoe38c1maqzpiv4.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqzpt7j/abd83c15-00ea-4191-b229-348b183de92f/9f95aaf0-326f-11f0-9170-5f0db76e6cec/file-jaoe38c1maqzpt7k.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqzq5pa/10eb4e2b-f5a4-4f32-8581-2524b3ba2352/a93c37e0-326f-11f0-9170-5f0db76e6cec/file-jaoe38c1maqzq5pb.png]]"
    ],
    3,
    "NEET 2025 · Reaction Of Alkenes",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqzqhcf/bd91e82c-4a5e-4ece-992a-1b6f2ef1ded7/b23a9df0-326f-11f0-9170-5f0db76e6cec/file-jaoe38c1maqzqhcg.png]]"
  ],
  [
    "Given below are two statements:\nStatement I: Propene on treatment with diborane gives an addition product with the formula\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1lxzqfvvi/d6b5159c-2d5e-4056-aa2d-e39d31a8d684/974f23e0-35df-11ef-aeb7-d1813e9e0e49/file-jaoe38c1lxzqfvvj.png]]\n\nStatement II: Oxidation of\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1lxzqgcg7/eeaa9586-9792-4731-8f22-f5591657946b/a41ce170-35df-11ef-aeb7-d1813e9e0e49/file-jaoe38c1lxzqgcg8.png]]\n\nwith hydrogen peroxide in presence of $\\mathrm{NaOH}$ gives propan-2-ol.\nIn the light of the above statements, choose the most appropriate answer from the options given below:",
    [
      "Statement I is correct but Statement II is incorrect",
      "Statement I is incorrect but Statement II is correct",
      "Both Statement I and Statement II are correct",
      "Both Statement I and Statement II are incorrect"
    ],
    2,
    "NEET 2024 (Re-Examination) · Reaction Of Alkenes",
    "$\\mathrm{CH}_{3}\\mathrm{CH}\\ =\\mathrm{CH}_{2}\\ +(\\mathrm{H}-\\mathrm{BH}_{2}\\ )_{2}\\ \\longrightarrow \\ \\mathrm{CH}_{3}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{BH}_{2}\\ \\overset{\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}}{\\rightarrow \\leftarrow }\\ (\\mathrm{CH}_{3}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ )_{2}\\ \\mathrm{BH}$\n$\\overset{\\mathrm{CH}_{3}\\mathrm{CH}\\ =\\mathrm{CH}_{2}}{\\rightarrow \\leftarrow }(\\mathrm{CH}_{3}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ )_{3}\\ \\text{ }\\mathrm{B}\\ \\overset{\\mathrm{H}_{2}\\mathrm{O}_{2}\\ /\\mathrm{OH}\\bar{}}{\\rightarrow \\leftarrow }$ $\\mathrm{CH}_{3}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{OH}_{\\mathrm{Propan}\\ -1-\\mathrm{ol}(\\mathrm{Major}\\ )}$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1lxzqt23h/552620c1-ed69-4912-a9fc-c12411fc0d5e/05a248d0-35e1-11ef-aeb7-d1813e9e0e49/file-jaoe38c1lxzqt23i.png]]\n\nStatement I is incorrect but Statement II is correct."
  ],
  [
    "Baeyer's reagent is :",
    [
      "Acidic potassium permanganate solution",
      "Acidic potassium dichromate solution",
      "Cold, dilute, aqueous solution of potassium permanganate",
      "Hot, concentrated solution of potassium permanganate"
    ],
    3,
    "NEET 2024 (Re-Examination) · Reaction Of Alkenes",
    "The correct answer is Option C: Cold, dilute, aqueous solution of potassium permanganate. Here's why:\nBaeyer's reagent is a chemical test used to detect the presence of unsaturation in organic compounds, particularly the presence of carbon-carbon double bonds (C=C). It relies on the oxidizing power of potassium permanganate (KMnO[[SUB:4]]).\nHere's a breakdown of why the other options are incorrect:\n\n• Option A: Acidic potassium permanganate solution - While acidic potassium permanganate is a strong oxidizing agent, it is too reactive and would oxidize other functional groups present in the molecule, making it unsuitable for specifically detecting unsaturation.\n\n• Option B: Acidic potassium dichromate solution - Acidic potassium dichromate is another strong oxidizing agent, but it is not typically used for detecting unsaturation. It is commonly used for oxidizing alcohols to aldehydes or ketones.\n\n• Option D: Hot, concentrated solution of potassium permanganate - A hot, concentrated solution of potassium permanganate would be too harsh and could lead to over-oxidation, making it unreliable for detecting unsaturation.\n\nWhy Cold, Dilute, Aqueous Potassium Permanganate Works\nIn Baeyer's test, the cold, dilute, aqueous solution of potassium permanganate acts as a mild oxidant. The purple color of the permanganate solution disappears as it reacts with the double bond, forming a brown precipitate of manganese dioxide (MnO[[SUB:2]]).\nThe reaction can be represented as follows:\n$3R-CH\\ =CH\\ -R^{'}\\ +2KMnO_{4}\\ +4H_{2}\\ O\\longrightarrow \\ 3R-CH(OH)-CH(OH)-R^{'}\\ +2MnO_{2}\\ +2KOH$\nThe disappearance of the purple color and the formation of the brown precipitate indicate the presence of an unsaturated compound. This reaction is highly specific to alkenes and alkynes because they are readily oxidized by the permanganate ion."
  ],
  [
    "The alkane that can be oxidized to the corresponding alcohol by KMnO${}_{4}$ as per the equation\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly0u7llq/d3615045-f232-4984-99f2-ed97923d993c/1e1143e0-367b-11ef-b45a-3185835e7cc6/file-jaoe38c1ly0u7llr.png]]\n\nis, when :",
    [
      "$\\mathrm{R}_{1}=\\mathrm{H};\\mathrm{R}_{2}\\ =\\mathrm{H};\\mathrm{R}_{3}\\ =\\mathrm{H}$",
      "$\\mathrm{R}_{1}=\\mathrm{CH}_{3}\\ ;\\mathrm{R}_{2}\\ =\\mathrm{CH}_{3}\\ ;\\mathrm{R}_{3}\\ =\\mathrm{CH}_{3}$",
      "$\\mathrm{R}_{1}=\\mathrm{CH}_{3}\\ ;\\mathrm{R}_{2}\\ =\\mathrm{H};\\mathrm{R}_{3}\\ =\\mathrm{H}$",
      "$\\mathrm{R}_{1}=\\mathrm{CH}_{3}\\ ;\\mathrm{R}_{2}\\ =\\mathrm{CH}_{3}\\ ;\\mathrm{R}_{3}\\ =\\mathrm{H}$"
    ],
    2,
    "NEET 2024 (Re-Examination) · Reaction Of Alkanes",
    "Generally alkanes resist oxidation but alkane with tertiary H atom(s) can be oxidised to corresponding\nalcohols by KMnO${}_{4}$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly0udqap/453f0fd9-db25-447e-ad71-1228d8f29a3c/c88c4d10-367b-11ef-b45a-3185835e7cc6/file-jaoe38c1ly0udqaq.png]]\n\n$\\therefore \\mathrm{R}_{1}\\ \\Rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{R}_{2}\\ \\Rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{R}_{3}\\ \\Rightarrow \\ \\mathrm{CH}_{3}$"
  ],
  [
    "Given below are two statements:\nStatement I : The boiling point of three isomeric pentanes follows the order\nn-pentane > isopentane > neopentane\nStatement II : When branching increases, the molecule attains a shape of sphere. This results in smaller surface area for contact, due to which the intermolecular forces between the spherical molecules are weak, thereby lowering the boiling point.\nIn the light of the above statements, choose the most appropriate answer from the options given below:",
    [
      "Both Statement I and Statement II are correct",
      "Both Statement I and Statement II are incorrect",
      "Statement I is correct but Statement II is incorrect",
      "Statement I is incorrect but Statement II is correct"
    ],
    1,
    "NEET 2024 · Properties And Preparation Of Alkanes",
    "The two statements provided deal with molecular structure and boiling points of isomers of pentane. Let's analyze both statements:\nStatement I: This statement lists the boiling point order of the three isomers of pentane as n-pentane > isopentane > neopentane. To verify this statement, let's consider the molecular structure and boiling points of each isomer:\n\n• n-pentane: It is a straight-chain alkane with the formula $C_{5}H_{12}$, and it has the highest boiling point among the isomers because of its larger surface area which allows for greater van der Waals forces (dispersion forces).\n\n• isopentane (also known as methylbutane): It has one branch in its carbon chain. The branching reduces the surface area slightly, which slightly weakens the van der Waals forces compared to n-pentane.\n\n• neopentane (also known as dimethylpropane): It has a highly branched structure making it almost spherical. This shape minimizes the surface area significantly, thereby reducing the van der Waals forces drastically compared to the other two isomers.\n\nThus, the boiling point order correctly reflects the influence of molecular structure and intermolecular forces. Hence, Statement I is correct.\nStatement II: This statement elaborates on why branching leads to lower boiling points. The assertion is that increased branching gives the molecule a more spherical shape, which then results in a smaller surface area, and thus weaker intermolecular forces (primarily van der Waals forces). Weaker intermolecular forces correspond with a lower energy requirement for the liquid to gas phase transition, thereby lowering the boiling point. This explanation is coherent with concepts in physical chemistry regarding molecular interactions and phase change. Therefore, Statement II is also correct.\nIn summary, both Statement I and Statement II are correct, reflecting the accurate relationship between molecular structure, intermolecular forces, and physical properties like boiling points. Therefore, the correct answer is:\nOption A: Both Statement I and Statement II are correct."
  ],
  [
    "The decreasing order of boiling points of the following alkanes is :\n(a) heptane\n(b) butane\n(c) 2-methylbutane\n(d) 2-methylpropane\n(e) hexane\nChoose the correct answer from the options given below :",
    [
      "(a) > (e) > (c) > (b) > (d)",
      "(a) > (c) > (e) > (d) > (b)",
      "(c) > (d) > (a) > (e) > (b)",
      "(a) > (e) > (b) > (c) > (d)"
    ],
    1,
    "NEET 2022 Phase 2 · Properties And Preparation Of Alkanes",
    "$\\bullet$ With increase in number of carbons in alkane, boiling point increases\n$\\bullet$ In case of isomeric alkanes, greater is the number of branches, lesser is the boiling point.\nBoiling point order : $\\mathrm{Heptane}_{(a)}>\\mathrm{Hexane}_{(e)}\\ >2-\\mathrm{methylbutane}_{(c)}\\ >\\mathrm{butane}_{(b)}\\ >2-\\mathrm{methylpropane}_{(d)}$"
  ],
  [
    "The products A and B in the following reaction sequence are :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1ldl578lf/6a12ac29-1420-46ec-856d-a4145259c444/3a787930-a1e5-11ed-86df-09b64f1bed76/file-1ldl578lg.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl59caa/b40780f1-f052-4f87-ad84-db2591a3ed73/74f09520-a1e5-11ed-86df-09b64f1bed76/file-1ldl59cab.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl59opg/6966da78-82e9-4d73-b4dd-8bfcaccb2a64/7e891850-a1e5-11ed-86df-09b64f1bed76/file-1ldl59oph.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl5a0l9/f8414eff-ef95-4915-994d-51c488f79aa4/87b6f2d0-a1e5-11ed-86df-09b64f1bed76/file-1ldl5a0la.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl5afzx/800f9620-ba47-49c3-96b6-772aa5acdf42/939dd2d0-a1e5-11ed-86df-09b64f1bed76/file-1ldl5afzy.png]]"
    ],
    3,
    "NEET 2022 Phase 2 · Reaction Of Alkenes",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl5cdqd/4aa0d78e-3764-45f5-814f-f1b7c0d6eb6a/c97c1b50-a1e5-11ed-86df-09b64f1bed76/file-1ldl5cdqe.png]]"
  ],
  [
    "The incorrect method for the synthesis of alkenes is",
    [
      "Treating vicinal dihalides with Zn metal",
      "Treating of alkynes with Na in liquid NH[[SUB:3]]",
      "Heating alkyl halides with alcoholic KOH",
      "Treating alkyl halides in aqueous KOH solution"
    ],
    4,
    "NEET 2022 Phase 2 · Reaction Of Alkenes",
    "Alkenes can be prepared\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1ldl5edik/cc8a0704-0de9-4663-bafa-86e9e79ee9ac/00ef82c0-a1e6-11ed-86df-09b64f1bed76/file-1ldl5edil.png]]\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1ldl5es8k/912c6198-5288-44a9-bf7f-224158051f13/0c4ee340-a1e6-11ed-86df-09b64f1bed76/file-1ldl5es8l.png]]"
  ],
  [
    "Compound X on reaction with O[[SUB:3]] followed by Zn/H[[SUB:2]]O gives formaldehyde and 2-methyl propanal as products. The compound X is",
    [
      "3-Methylbut-1-ene",
      "2-Methylbut-1-ene",
      "2-Methylbut-2-ene",
      "Pent-2-ene"
    ],
    1,
    "NEET 2022 Phase 1 · Reaction Of Alkenes",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1l67madxa/aa19aad1-f8c6-4539-b029-57ddde23502f/907761e0-0fdf-11ed-9c4d-73052477100a/file-1l67madxb.png]]\n\nThe given reaction is the reductive ozonolysis of an alkene. The alkene will be\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1l67mbu15/7aa0d989-f481-4ba2-9238-b57e64523805/b8b7cb90-0fdf-11ed-9c4d-73052477100a/file-1l67mbu16.png]]"
  ],
  [
    "Which of the following compound is most reactive in electrophilic aromatic substitution?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil98u4/aa857e83-efce-4903-8ba0-fdb56f30df5c/58dac3c0-cd91-11f1-8742-bb11dc653829/file-6y3zli1mvil98u5.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil9gna/f70ad3d5-c2ce-4aa7-b7f2-34ae37749e27/5ee34260-cd91-11f1-9134-b3e96126f840/file-6y3zli1mvil9gnb.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil9m21/2b2a3627-3425-473b-83b3-bbdc9fff7ac1/63110d90-cd91-11f1-9134-b3e96126f840/file-6y3zli1mvil9m22.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil9rix/70a3f005-e590-4232-a4f0-26341514b6b7/674a9890-cd91-11f1-9134-b3e96126f840/file-6y3zli1mvil9riy.png]]"
    ],
    1,
    "NEET 2020 Phase 2 · Aromatic Hydrocarbons",
    "The higher the electron density on the ring, the faster the attack of the electrophile.\n$-\\mathrm{OH}$ (phenol) donates electrons by its strong $+R$ effect, so it is strongly activating.\n$-\\mathrm{Cl}$ withdraws electrons ($-I>+R$), so chlorobenzene is slightly deactivated; $-\\mathrm{NO}_{2}$ ($-R$, $-I$) strongly deactivates the ring.\nReactivity: phenol $>$ benzene $>$ chlorobenzene $>$ nitrobenzene, so phenol is the most reactive."
  ],
  [
    "Which of the following is a free radical substitution reaction?",
    [
      "Propene with $\\mathrm{HBr}/(\\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{COO}\\ )_{2}$",
      "Benzene with $\\mathrm{Br}_{2}/\\mathrm{AlCl}_{3}$",
      "Acetylene with HBr",
      "Methane with $\\mathrm{Br}_{2}/h\\nu$"
    ],
    4,
    "NEET 2020 Phase 2 · Reaction Of Alkanes",
    "Methane + $\\mathrm{Br}_{2}$ in light: $\\mathrm{Br}_{2}\\overset{\\mathrm{h}\\nu }{\\rightarrow \\leftarrow }\\ 2\\mathrm{Br}^{\\bullet }$, then $\\mathrm{CH}_{4}+\\mathrm{Br}^{\\bullet }\\ \\rightarrow \\ ^{\\bullet }\\mathrm{CH}_{3}\\ +\\mathrm{HBr}$ and ${}^{\\bullet }\\mathrm{CH}_{3}\\ +\\mathrm{Br}_{2}\\ \\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{Br}\\ +\\mathrm{Br}^{\\bullet }$.\nAn H atom is replaced by Br through free radicals – free radical substitution.\nPropene + HBr in the presence of benzoyl peroxide: free radical addition (anti-Markovnikov), not substitution.\nBenzene + $\\mathrm{Br}_{2}/\\mathrm{AlCl}_{3}$: electrophilic substitution; acetylene + HBr: electrophilic addition."
  ],
  [
    "An alkene on ozonolysis gives methanal as one of the products, Its structure is :",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixao076/249823d2-16f1-46ee-88a0-3fad4350b27e/4d6ede20-42d9-11eb-a18d-7b008893a728/file-1kixao077-500w.jpeg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixapd1g/20071955-c06f-4152-ab17-f3007a289f00/73296040-42d9-11eb-a18d-7b008893a728/file-1kixapd1h-500w.jpeg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixaqhxs/a6b46339-a9ba-473c-a923-3b8e51d6418d/92c12500-42d9-11eb-a18d-7b008893a728/file-1kixaqhxt-320w.jpeg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixarq4i/ee426a85-5d88-431d-8b88-fae4dbe9966c/b4e33e20-42d9-11eb-a18d-7b008893a728/file-1kixarq4j-500w.jpeg]]"
    ],
    2,
    "NEET 2020 Phase 1 · Reaction Of Alkenes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixavkwd/362e75cd-cbc6-4721-885a-1096d9e68116/201653d0-42da-11eb-a18d-7b008893a728/file-1kixavkwe-680w.jpeg]]"
  ],
  [
    "The alkane that gives only one mono-chloro product on chlorination with $\\mathrm{Cl}_{2}$ in presence of diffused sunlight is",
    [
      "Isopentane",
      "2, 2-dimethylbutane",
      "neopentane",
      "n-pentane"
    ],
    3,
    "NEET 2019 (Odisha) · Reaction Of Alkanes",
    "Neopentane, $\\mathrm{C}(\\mathrm{CH}_{3}\\ )_{4}$, has all 12 hydrogen atoms equivalent, so it gives only one monochloro product, $(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{C}-\\mathrm{CH}_{2}\\ \\mathrm{Cl}$ (1-chloro-2,2-dimethylpropane).\nNumber of monochloro products of the others: isopentane 4, 2,2-dimethylbutane 3, n-pentane 3 (structural isomers)."
  ],
  [
    "In the following reaction,\n$\\mathrm{H}_{3}\\mathrm{C}-\\mathrm{C}\\equiv \\mathrm{CH}\\text{ }\\overset{\\text{red hot iron tube}}{\\underset{873\\text{ }\\mathrm{K}}{\\rightarrow \\leftarrow }}\\ \\text{ }\\mathrm{A}$\nthe number of sigma ($\\sigma$) bonds present in the product A, is",
    [
      "18",
      "21",
      "9",
      "24"
    ],
    2,
    "NEET 2019 (Odisha) · Reaction Of Alkynes",
    "Propyne passed through a red hot iron tube at 873 K undergoes cyclic trimerisation: $3\\mathrm{CH}_{3}\\ -\\mathrm{C}\\equiv \\mathrm{CH}\\ \\rightarrow \\ \\mathrm{C}_{6}\\ \\mathrm{H}_{3}\\ (\\mathrm{CH}_{3}\\ )_{3}$.\nA is mesitylene (1,3,5-trimethylbenzene), $\\mathrm{C}_{9}\\mathrm{H}_{12}$.\n$\\mathrm{C}-\\mathrm{C}$ $\\sigma$ bonds: 6 in the ring + 3 ring–$\\mathrm{CH}_{3}$ bonds = 9.\n$\\mathrm{C}-\\mathrm{H}$ $\\sigma$ bonds: 3 on the ring + 9 in the three $\\mathrm{CH}_{3}$ groups = 12.\nTotal $\\sigma$ bonds $=9+12\\ =21$."
  ],
  [
    "Among the following, the reaction that proceeds through an electrophilic substitution, is :",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9nd4uw4/889a0a9a-e446-463a-add0-244866c9c9ac/2b716240-8b35-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9nd4uw5-680w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9nd60ks/95359c00-df54-40a8-bac8-a7657f20c4a3/4ba4cac0-8b35-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9nd60kt-860w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9nd6pyp/b11a8b05-fafc-4bf0-a4ae-48f3da0c72a6/5f411610-8b35-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9nd6pyq-680w.jpg]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9pdcb/d959e800-6fc7-4a9b-aa53-b1e16e1deadf/b61f39b0-d630-11f1-a59d-f97ee908d368/file-6y3zli1mvy9pdcc.png]]"
    ],
    4,
    "NEET 2019 · Aromatic Hydrocarbons",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9ndbvdg/323a3f46-59c9-4cef-b27c-3856806bd839/ee7abc50-8b35-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9ndbvdh-320w.jpg]]"
  ],
  [
    "The most suitable reagent for the following conversion, is :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9oak5dz/c5d6c83f-bcb5-4b91-a47e-9bf621505a0b/e1f33570-8bb7-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9oak5e0-500w.png]]",
    [
      "Zn / HCl",
      "Hg[[SUP:2+]] / H[[SUP:+]]\n, H[[SUB:2]]O",
      "Na / liquid NH[[SUB:3]]",
      "H[[SUB:2]], Pd/C, quinoline"
    ],
    4,
    "NEET 2019 · Reaction Of Alkynes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9obb26q/6d564648-eabb-4522-99fa-d52e7c36c28d/ce52eb20-8bba-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9obb26r-500w.png]]"
  ],
  [
    "An alkene “A” on reaction with O[[SUB:3]] and Zn + H[[SUB:2]]O gives propanone and ethanal in equimolar ratio. Addition\nof HCl to alkene “A” gives “B” as the major product. The structure of product “B” is :",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9objahm/edf61b85-4a76-443b-88f8-48bc0a47a803/b3360ab0-8bbb-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9objahn-444w.png]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9obl4ou/2f8dfc85-370c-4410-8488-63880f74349b/e65951e0-8bbb-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9obl4ov-372w.png]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9obqb9j/f8b68b10-1d0c-4e20-86e2-2cdde5848895/76793970-8bbc-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9obqb9k-492w.png]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9obra71/537e3525-5be0-41ef-8335-26af25e385b6/9174e0d0-8bbc-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9obra72-484w.png]]"
    ],
    1,
    "NEET 2019 · Reaction Of Alkenes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9obthgu/baa41064-99f2-4105-8749-cff9f0995034/ceb14ce0-8bbc-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9obthgv-320w.png]]"
  ],
  [
    "Hydrocarbon (A) reacts with bromine by\nsubstitution to form an alkyl bromide which by\nWurtz reaction is converted to gaseous\nhydrocarbon containing less than four carbon\natoms. (A) is",
    [
      "CH $\\equiv$ CH",
      "CH[[SUB:2]] = CH[[SUB:2]]",
      "CH[[SUB:3]] - CH[[SUB:3]]",
      "CH[[SUB:4]]"
    ],
    4,
    "NEET 2018 · Reaction Of Alkanes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka0tr9lm/10dc950f-e7cf-45f6-852a-2d431a5713a7/5d1d5ba0-929c-11ea-aedc-f1c8d8e0194b/file-1qpqahkka0tr9ln-416w.png]]\n\nThe question asks for the starting hydrocarbon (A), so (A) is CH[[SUB:4]]. CH[[SUB:3]] - CH[[SUB:3]] is the Wurtz product here, not (A). If (A) were CH[[SUB:3]] - CH[[SUB:3]], its bromide C[[SUB:2]]H[[SUB:5]]Br would give butane, which has four carbon atoms. CH $\\equiv$ CH and CH[[SUB:2]] = CH[[SUB:2]] add bromine rather than undergo substitution."
  ],
  [
    "Which one is the correct order of acidity?",
    [
      "CH$\\equiv$CH > CH[[SUB:3]] $-$C$\\equiv$CH\n\n                    > CH[[SUB:2]] $=$ CH[[SUB:2]] > CH[[SUB:3]]$-$CH[[SUB:3]]",
      "CH $\\equiv$ CH > CH[[SUB:2]] $=$ CH[[SUB:2]]\n\n                    > CH[[SUB:3]]$-$C $\\equiv$ CH > CH[[SUB:3]] $-$CH[[SUB:3]]",
      "CH[[SUB:3]]$-$CH[[SUB:3]] > CH[[SUB:2]] $=$ CH[[SUB:2]]\n\n                    > CH[[SUB:3]] $-$C $\\equiv$ CH > CH$\\equiv$CH",
      "CH[[SUB:2]]$=$CH[[SUB:2]] > CH[[SUB:3]] $-$ CH $=$ CH[[SUB:2]]\n\n                    > CH[[SUB:3]] $-$ C$\\equiv$ CH > CH $\\equiv$ CH"
    ],
    1,
    "NEET 2017 · Properties And Preparation Of Alkynes",
    "Greater the s-character of C-atom in hydrocarbons,\ngreater the electronegativity of that carbon and\nthus greater the acidic nature of the H attached to\nelectronegative carbon.\n\nThus CH$\\equiv$CH > CH[[SUB:3]] $-$C$\\equiv$CH\n\n                    > CH[[SUB:2]] $=$ CH[[SUB:2]] > CH[[SUB:3]]$-$CH[[SUB:3]]"
  ],
  [
    "Predict the correct intermediate and product in the following reaction :\n\n$H_{3}C-C\\equiv CH\\ \\overset{H_{2}O,H_{2}\\ SO_{4}}{\\underset{HgSO_{4}}{\\longrightarrow }}\\ Intermediate_{(A)}\\ \\rightarrow \\ \\mathrm{Pr}oduct_{(B)}$",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kd4dk77hnxxd/2c32854d-6d48-41d7-b303-961a7745552c/e9876f10-5ae1-11ea-b62d-51ccc5d4afb6/file-7kd4dk77hnxxe-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kd4dk77hqhs4/30b0174b-b79d-428f-90f3-cf29aa46bf6e/307bf440-5ae2-11ea-b62d-51ccc5d4afb6/file-7kd4dk77hqhs5-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kd4dk77hshj8/a26e9e21-dc77-4de2-9982-45732c202a0a/67e96840-5ae2-11ea-b62d-51ccc5d4afb6/file-7kd4dk77hshj9-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kd4dk77hujqy/24068d74-5f96-4e3e-9c43-8968f8140f84/a13d9da0-5ae2-11ea-b62d-51ccc5d4afb6/file-7kd4dk77hujqz-500w.jpg]]"
    ],
    3,
    "NEET 2017 · Reaction Of Alkynes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kd4dk77hxvvj/66b45e30-6ea0-49bc-9432-b81e24e8e8a9/fe0942f0-5ae2-11ea-b62d-51ccc5d4afb6/file-7kd4dk77hxvvk-500w.jpg]]"
  ],
  [
    "Which of the following can be used as the halide component for Friedel-Crafts reaction?",
    [
      "Chlorobenzene",
      "Bromobenzene",
      "Chloroethene",
      "Isopropyl chloride"
    ],
    4,
    "NEET 2016 Phase 2 · Aromatic Hydrocarbons",
    "Friedel–Crafts reaction :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kd4dk77igncc/91fc0cbf-3191-4d73-9901-fa05d39deff8/07d176c0-5ae5-11ea-b62d-51ccc5d4afb6/file-7kd4dk77igncd-500w.jpg]]\n\nChlorobenzene, bromobenzene and chloroethene\nare not suitable halide components as lone pair of\nelectrons of halogen are delocalized with $\\pi$-bonds\nto attain double bond (C = X) character."
  ],
  [
    "In which of the following molecules, all atoms are coplanar?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kd4dk77ilgxb/2015673d-d238-4ad6-8659-8d4165509417/8de817f0-5ae5-11ea-b62d-51ccc5d4afb6/file-7kd4dk77ilgxc-219w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kd4dk77ingje/afff8d26-d19a-4970-b654-db958437ee57/c539eda0-5ae5-11ea-b62d-51ccc5d4afb6/file-7kd4dk77ingjf-219w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kd4dk77ipevr/43a41cbc-b38c-407c-86b8-1c611c760812/fb909a70-5ae5-11ea-b62d-51ccc5d4afb6/file-7kd4dk77ipevs-395w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kd4dk77ir9vh/4dbdcb20-c313-406f-8e98-3dbe4d042302/2f5096d0-5ae6-11ea-b62d-51ccc5d4afb6/file-7kd4dk77ir9vi-415w.jpg]]"
    ],
    1,
    "NEET 2016 Phase 2 · Aromatic Hydrocarbons",
    "Biphenyl is coplanar as all carbon atoms are sp[[SUP:2]]\nhybridised."
  ],
  [
    "In pyrrole the electron density is maximum on\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kd4dk77jkkq4/9e6ae129-4b99-48de-9057-6b46b22a7646/5e2982c0-5ae9-11ea-b62d-51ccc5d4afb6/file-7kd4dk77jkkq5-369w.jpg]]",
    [
      "2 and 3",
      "3 and 4",
      "2 and 4",
      "2 and 5"
    ],
    4,
    "NEET 2016 Phase 2 · Aromatic Hydrocarbons",
    "Pyrrole has maximum electron density on\n2 and 5. It generally reacts with electrophiles at the\nC-2 or C-5 due to the highest degree of stability of\nthe protonated intermediate.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kd4dk77k3lgf/0b84fc0c-973b-4bf9-8fca-60114b16e334/6f19aef0-5aeb-11ea-b62d-51ccc5d4afb6/file-7kd4dk77k3lgg-500w.jpg]]\n\nAttack at position 3 or 4 yields a carbocation that is\na hybrid of structures (I) and (II). Attack at position\n2 or 5 yields a carbocation that is a hybrid not only\nof structures (III) and (IV) (analogous to I and II) but\nalso of structure (V). The extra stabilization conferred\nby (V) makes this ion the more stable one.\n\nAlso, attack at position 2 or 5 is faster because the\ndeveloping positive charge is accommodated by\nthree atoms of the ring instead of by only two."
  ],
  [
    "Which of the following compounds shall not produce propene by reaction with HBr followed by elimination or direct only elimination reaction ?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kexsk7a5u44t/4e6056a2-1732-434c-8211-4a06177307e3/01938ac0-5c5a-11ea-a92e-65ddcab57d18/file-7kexsk7a5u44u-346w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kexsk7a68gk4/75cd2416-bd05-47d7-a391-c237447f4e3a/9080c940-5c5b-11ea-a92e-65ddcab57d18/file-7kexsk7a68gk5-497w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kexsk7a5y3ni/7797dec7-cec4-4036-a897-7e081226f533/707131e0-5c5a-11ea-a92e-65ddcab57d18/file-7kexsk7a5y3nj-428w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kexsk7a6730s/e1adfc1a-9010-4026-a599-c8cecf18dccf/6a3ca4c0-5c5b-11ea-a92e-65ddcab57d18/file-7kexsk7a6730t-471w.jpg]]"
    ],
    3,
    "NEET 2016 Phase 2 · Properties And Preparation Of Alkenes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kexsk7a6am3u/d8bc4c34-4b0e-49fb-91aa-266022658e70/cc682ca0-5c5b-11ea-a92e-65ddcab57d18/file-7kexsk7a6am3v-320w.png]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kexsk7a6cr40/1bcc95b7-2670-4a2f-8f43-d7eab5e90540/07e42400-5c5c-11ea-a92e-65ddcab57d18/file-7kexsk7a6cr41-500w.png]]"
  ],
  [
    "In the given reaction,\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk859x40u/b1a13ca2-4b81-49c6-bb9f-3351cddc4189/45914be0-6d76-11ea-aedc-f1c8d8e0194b/file-1qpqahkk859x40v-320w.jpg]]\n\nthe product P is",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk85a1ayy/feb79322-9de2-4d25-a75b-01df516247ba/ba2bc2a0-6d76-11ea-aedc-f1c8d8e0194b/file-1qpqahkk85a1ayz-428w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk859u4mg/06267091-391f-4f42-9ce2-250e95c40b29/f29a9680-6d75-11ea-aedc-f1c8d8e0194b/file-1qpqahkk859u4mh-428w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk859b4fr/ee1532ab-1d65-4d0b-8d92-1526c324bd94/e2162470-6d73-11ea-aedc-f1c8d8e0194b/file-1qpqahkk859b4fs-402w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk859f1c4/abde5420-6b2f-4c23-b413-63a08e0d871a/4eed9b50-6d74-11ea-aedc-f1c8d8e0194b/file-1qpqahkk859f1c5-403w.jpg]]"
    ],
    3,
    "NEET 2016 Phase 2 · Aromatic Hydrocarbons",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk85a8cxq/9a3f0fff-0471-4bcf-9890-02fbabd8e57c/7e5a89e0-6d77-11ea-aedc-f1c8d8e0194b/file-1qpqahkk85a8cxr-320w.png]]"
  ],
  [
    "The compound that will react most readily with gaseous bromine has the formula",
    [
      "C[[SUB:3]]H[[SUB:6]]",
      "C[[SUB:2]]H[[SUB:2]]",
      "C[[SUB:4]]H[[SUB:10]]",
      "C[[SUB:2]]H[[SUB:4]]"
    ],
    1,
    "NEET 2016 Phase 2 · Reaction Of Alkenes",
    "Propene is most reactive towards Br[[SUB:2]] (gaseous) than CH[[SUB:2]] = CH[[SUB:2]], HC $\\equiv$ CH and butane due to most electron\ndensity."
  ],
  [
    "For the following reactions :\n\n(A)  CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]Br + KOH $\\rightarrow$\n\n                 CH[[SUB:3]]CH $=$ CH[[SUB:2]] + KBr + H[[SUB:2]]O\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3dg9ed9/bf505f43-1fa8-4774-a1da-6e1a079b55bb/42581ad0-0ef8-11ea-a7bc-b7b08ce8d541/file-7kejek3dg9eda-860w.jpg]]\n\nWhich of the following statements is correct?",
    [
      "(A) is elimination, (B) and (C) are substitution reactions.",
      "(A) is substitution, (B) and (C) are addition reactions.",
      "(A) and (B) are elimination reactions and (C) is addition reaction.",
      "(A) is elimination, (B) is substitution and (C) is addition reaction."
    ],
    4,
    "NEET 2016 Phase 1 · Reaction Of Alkenes",
    "(A) Saturated compound is converted into unsaturated\ncompound by removal of group of atoms hence, it\nis an elimination reaction.\n\n(B) —Br group is replaced by —OH group hence, it is a\nsubstitution reaction.\n\n(C) Addition of Br[[SUB:2]] converts an unsaturated compound\ninto a saturated compound hence, it is an addition\nreaction."
  ],
  [
    "Consider the nitration of benzene using mixed conc.H[[SUB:2]]SO[[SUB:4]] and HNO[[SUB:3]]. If a large amount of KHSO[[SUB:4]] is added to the mixture, the rate of nitration will be",
    [
      "unchanged",
      "doubled",
      "faster",
      "slower"
    ],
    4,
    "NEET 2016 Phase 1 · Aromatic Hydrocarbons",
    "H[[SUB:2]]SO[[SUB:4]] + HNO[[SUB:3]] $\\rightarrow$ $NO_{2}^{+}$ + $HSO_{4}^{-}$ + $H_{3}O^{+}$\n\nKHSO[[SUB:4]] $\\rightarrow$ K[[SUP:+]] + $HSO_{4}^{-}$\n\nDue to common ion effect backward reaction will take place so the formation $NO_{2}^{+}$\ndecrease so nitration\nprocess will become slower."
  ],
  [
    "The pair of electrons in the given carbanion, CH[[SUB:3]]C $\\equiv$ C[[SUP:$-$]], is present in which of the following orbitals?",
    [
      "sp[[SUP:2]]",
      "sp",
      "2p",
      "sp[[SUP:3]]"
    ],
    2,
    "NEET 2016 Phase 1 · Properties And Preparation Of Alkynes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk85bjxb4/4dbc722c-623d-4232-a875-b1a92dc61a5b/a91ec600-6d7c-11ea-aedc-f1c8d8e0194b/file-1qpqahkk85bjxb5-325w.png]]\n\nThus, pair of electrons is present in sp-hybridised orbital."
  ],
  [
    "In the reaction\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk85bngn5/9d7394ef-56e8-4fea-8ec5-9ce6addf1e04/0b7b9710-6d7d-11ea-aedc-f1c8d8e0194b/file-1qpqahkk85bngn6-860w.jpg]]\n\nX and Y are",
    [
      "X = 2-Butyne, Y = 2-Hexyne",
      "X = 1-Butyne, Y = 2-Hexyne",
      "X = 1-Butyne, Y = 3-Hexyne",
      "X = 2-Butyne, Y = 3-Hexyne"
    ],
    3,
    "NEET 2016 Phase 1 · Reaction Of Alkynes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk85bug0p/88f7a2d9-8e11-4443-b651-5740d5097ac2/cdaa4890-6d7d-11ea-aedc-f1c8d8e0194b/file-1qpqahkk85bug0q-500w.png]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk85bx4sr/9e475f7c-f722-4464-8124-369d54019b89/186cc5b0-6d7e-11ea-aedc-f1c8d8e0194b/file-1qpqahkk85bx4ss-680w.png]]"
  ],
  [
    "Which of the following is not the product of dehydration of\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3diw9fr/4f6232ba-33ef-4553-a511-7b0f70e515b1/90676d70-0f02-11ea-a7bc-b7b08ce8d541/file-7kejek3diw9fs-320w.jpg]]",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3dj2r4o/0b22e249-add2-4ee3-8390-3c2bff543703/44ecf580-0f03-11ea-a7bc-b7b08ce8d541/file-7kejek3dj2r4p-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3dj7k6k/eb3fb4cf-4900-4c8b-8957-1c926a0eddb1/ca9ac2c0-0f03-11ea-a7bc-b7b08ce8d541/file-7kejek3dj7k6l-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3djeml9/0a62bb4d-208e-4e51-9ca8-cf155c5beca6/8f20f8d0-0f04-11ea-a7bc-b7b08ce8d541/file-7kejek3djemla-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3djphqt/a912c7bf-984e-498b-98fe-168e68b0d695/bd494450-0f05-11ea-a7bc-b7b08ce8d541/file-7kejek3djphqu-320w.jpg]]"
    ],
    1,
    "AIPMT 2015 · Properties And Preparation Of Alkenes",
    "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9jr3z/4267e0fb-b6d1-45c8-a82f-5e229b617c4c/19e728f0-d630-11f1-a59d-f97ee908d368/file-6y3zli1mvy9jr40.png]]"
  ],
  [
    "In the reaction with HCl, an alkene reacts in accordance with the Markovnikov's rule to give a product 1-chloro-1-methylcyclohexane. The possible alkene is",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk85cpffn/9627e3de-fbcf-4de2-ae98-3d36cafdfeb9/2b4bfb30-6d81-11ea-aedc-f1c8d8e0194b/file-1qpqahkk85cpffo-315w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk85cy9ol/a809ab87-55ff-4015-9ae1-d91cf3cd03a4/21230260-6d82-11ea-aedc-f1c8d8e0194b/file-1qpqahkk85cy9om-315w.jpg]]",
      "(A) and (B)",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk85d1g5i/16880765-3c8d-40ed-848c-9e99978498e3/798fe170-6d82-11ea-aedc-f1c8d8e0194b/file-1qpqahkk85d1g5j-214w.jpg]]"
    ],
    3,
    "AIPMT 2015 · Reaction Of Alkenes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk85d39vp/255c3d03-781d-4757-a8ae-865f05034ff6/ac559f50-6d82-11ea-aedc-f1c8d8e0194b/file-1qpqahkk85d39vq-490w.png]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk85d4aoq/3e8150f1-8c06-4a51-8bbf-d3f7c3a495c0/c8c437a0-6d82-11ea-aedc-f1c8d8e0194b/file-1qpqahkk85d4aor-320w.png]]"
  ],
  [
    "2,3-Dimethyl-2-butene can be prepared by heating which of the following compounds with a strong acid?",
    [
      "(CH[[SUB:3]])[[SUB:3]]CCH $=$ CH[[SUB:2]]",
      "(CH[[SUB:3]])[[SUB:2]]C $=$ CHCH[[SUB:2]]CH[[SUB:3]]",
      "(CH[[SUB:3]])[[SUB:2]]CHCH[[SUB:2]]CH $=$ CH[[SUB:2]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk85ri6wk/b42e6321-55bd-4a07-86be-ab2080391004/0afb1340-6dbb-11ea-aedc-f1c8d8e0194b/file-1qpqahkk85ri6wl-320w.jpg]]"
    ],
    1,
    "AIPMT 2015 · Reaction Of Alkenes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk85rl7ay/6bc9e186-bd7f-414d-9d85-e1cd17c401df/5eb789a0-6dbb-11ea-aedc-f1c8d8e0194b/file-1qpqahkk85rl7az-320w.png]]"
  ],
  [
    "A single compound of the structure,\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk85s729f/3785f33e-1ffb-4099-96a1-e3c50147b167/be9f7830-6dbd-11ea-aedc-f1c8d8e0194b/file-1qpqahkk85s729g-489w.jpg]]\n\nis obtainable from ozonolysis of which of the following cyclic compounds?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk85rsmxy/96c04ae9-f979-4169-a87a-ab0315213839/2d762c60-6dbc-11ea-aedc-f1c8d8e0194b/file-1qpqahkk85rsmxz-302w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk85ry8ca/0a46de0e-fa3e-49c4-b4ca-004801bd35e1/c90971a0-6dbc-11ea-aedc-f1c8d8e0194b/file-1qpqahkk85ry8cb-376w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk85s0jgm/2d4de4ed-15a3-4df7-a131-9a77dacb248e/093ed260-6dbd-11ea-aedc-f1c8d8e0194b/file-1qpqahkk85s0jgn-478w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk85s3vvp/2394f443-4fbe-48b7-b134-83eecedbfba1/66442550-6dbd-11ea-aedc-f1c8d8e0194b/file-1qpqahkk85s3vvq-393w.jpg]]"
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Aromatic Hydrocarbons",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk85s9svr/78805f4f-dd57-4db1-bb0e-67ef5d7c8b3f/0ace0870-6dbe-11ea-aedc-f1c8d8e0194b/file-1qpqahkk85s9svs-320w.png]]"
  ],
  [
    "Given :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk88ga235/54fa4bd1-f52a-49a8-b9a9-35c42dc88c15/7e506810-6f35-11ea-aedc-f1c8d8e0194b/file-1qpqahkk88ga236-860w.jpg]]\n\nThe enthalpy of hydrogenation of these compounds will be in the order as",
    [
      "II > III > I",
      "II > I > III",
      "I > II > III",
      "III > II > I"
    ],
    4,
    "AIPMT 2015 Cancelled Paper · Properties And Preparation Of Alkenes",
    "Enthalpy of hydrogenation is inversely proportional to the stability of alkenes.\n\nStability of alkenes : I $>$ II $>$ III\n\nEnthalpy of hydrogenation : I $<$ II $<$ III"
  ],
  [
    "What products are formed when the following compound is treated with Br[[SUB:2]] in the presence of FeBr[[SUB:3]]?\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk88h0sok/1a2659fa-e2f2-426c-ba8e-f87ffaaff3cb/65e54f40-6f38-11ea-aedc-f1c8d8e0194b/file-1qpqahkk88h0sol-378w.jpg]]",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk88gjdvt/a6beb9ff-bafb-4664-8b4b-402074c9acc1/81b56f90-6f36-11ea-aedc-f1c8d8e0194b/file-1qpqahkk88gjdvu-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk88glf6y/757a127f-9450-459e-928b-bb62bd72e905/ba56a8a0-6f36-11ea-aedc-f1c8d8e0194b/file-1qpqahkk88glf6z-680w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk88gonog/99aaabe9-a727-4f3b-a5d2-fa7811b7966f/14526510-6f37-11ea-aedc-f1c8d8e0194b/file-1qpqahkk88gonoh-680w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk88gw35p/93d17f0f-9a48-4d6a-bd5a-e2199a5c89f8/e2f171e0-6f37-11ea-aedc-f1c8d8e0194b/file-1qpqahkk88gw35q-500w.jpg]]"
    ],
    3,
    "AIPMT 2014 · Aromatic Hydrocarbons",
    "Methyl group is ortho para directing but due to steric hindrance effect, generated by two -CH[[SUB:3]]groups substitution will not take place on position (I). Substitution therefore takes place only at positions (II) and (III). These two positions are equivalent by symmetry, so the two structures in option (C) are one compound, 1-bromo-2,4-dimethylbenzene, drawn in two orientations. Options (A) and (B) are the same pair as each other and include the hindered product of position (I), and option (D) has Br meta to both -CH[[SUB:3]] groups. Hence option (C) is the answer.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk88h4kuy/00410cb4-b6a0-4cfb-8e46-f7c804cab2e7/cf16efa0-6f38-11ea-aedc-f1c8d8e0194b/file-1qpqahkk88h4kuz-337w.png]]\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9wzxw/018ac427-0b45-4a59-be94-28bb5c0c8a12/8a3e5b40-d631-11f1-ac00-bf8977ce7098/file-6y3zli1mvy9wzxx.png]]"
  ],
  [
    "Identify Z in the sequence of reactions :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk88jolx8/e29f0f0e-ed24-45b0-aea3-a5fd94ec3161/ce5a23c0-6f42-11ea-aedc-f1c8d8e0194b/file-1qpqahkk88jolx9-680w.jpg]]",
    [
      "CH[[SUB:3]] $-$(CH[[SUB:2]])[[SUB:3]] $-$ O $-$ CH[[SUB:2]]CH[[SUB:3]]",
      "(CH[[SUB:3]])[[SUB:2]]CH $-$ O $-$ CH[[SUB:2]]CH[[SUB:3]]",
      "CH[[SUB:3]](CH[[SUB:2]])[[SUB:4]] $-$ O $-$ CH[[SUB:3]]",
      "CH[[SUB:3]]CH[[SUB:2]] $-$ CH(CH[[SUB:3]]) $-$ O $-$ CH[[SUB:2]]CH[[SUB:3]]"
    ],
    1,
    "AIPMT 2014 · Reaction Of Alkenes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk88kp9hr/66d9d60f-85d4-42a8-bd7e-1aa998976cb3/c9b07500-6f46-11ea-aedc-f1c8d8e0194b/file-1qpqahkk88kp9hs-466w.png]]"
  ],
  [
    "Which of the following organic compounds has same hybridization as its combustion product (CO[[SUB:2]])?",
    [
      "Ethane",
      "Ethyne",
      "Ethene",
      "Ethanol"
    ],
    2,
    "AIPMT 2014 · Properties And Preparation Of Alkynes",
    "The combustion reaction of ethyne is\n\nC[[SUB:2]]H[[SUB:2]] + $\\frac{5}{2}$O[[SUB:2]] $\\rightarrow$ 2CO[[SUB:2]] + H[[SUB:2]]O\n\nBoth ethyne and CO[[SUB:2]] have sp-hybridisation."
  ],
  [
    "In the following reaction :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk89owu5c/3f9f1389-2c72-4957-9622-74a1e042a4d6/09796a00-6fe4-11ea-aedc-f1c8d8e0194b/file-1qpqahkk89owu5d-320w.jpg]]\n\nProduct 'P' will not give",
    [
      "Tollen's reagent test",
      "Brady's reagent test",
      "Victor Meyer test",
      "Iodoform test"
    ],
    3,
    "NEET 2013 (Karnataka) · Reaction Of Alkynes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk89pmljp/bb7122a1-597b-44f7-a784-d7d5a220176d/d5de2c50-6fe6-11ea-aedc-f1c8d8e0194b/file-1qpqahkk89pmljq-320w.png]]\n\nCH[[SUB:3]]CHO does not give Victor Meyer test."
  ],
  [
    "Which of the following compounds will not undergo Friedal-Craft's reaction easily?",
    [
      "Nitrobenzene",
      "Toluene",
      "Cumene",
      "Xylene"
    ],
    1,
    "NEET 2013 · Aromatic Hydrocarbons",
    "Nitrobenzene is strongly deactivated, hence will not undergo Friedel-Crafts reaction."
  ],
  [
    "Which of the following reagents will be able to distinguish between 1-butyne and 2-butyne?",
    [
      "NaNH[[SUB:2]]",
      "HCl",
      "O[[SUB:2]]",
      "Br[[SUB:2]]"
    ],
    1,
    "AIPMT 2012 Mains · Reaction Of Alkynes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8axu39i/e189a965-d9fc-4994-af54-b37e444a3f85/b7e67a60-7093-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8axu39j-320w.png]]"
  ],
  [
    "Among the following compounds the one that is most reactive towards electrophilic nitration is",
    [
      "benzoic acid",
      "nitrobenzene",
      "toluene",
      "benzene"
    ],
    3,
    "AIPMT 2012 Prelims · Aromatic Hydrocarbons",
    "Due to electron releasing group like —R,\n—OH etc. increases the electron density at ortho\nand para position and thus makes the benzene\nring more reactive towards electrophile. On the\nother hand, electron withdrawing groups like —\nCOOH, —NO[[SUB:2]] etc. reduces electron density and\nthus reduces the reactivity of benzene towards\nelectrophile. Thus, the order is\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3gfhgg6/71745aa8-1f4a-4461-a210-d64eba281bcd/933e7260-109b-11ea-a7bc-b7b08ce8d541/file-7kejek3gfhgg7-469w.jpg]]"
  ],
  [
    "In the following reaction\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8ax7h7t/a776f006-cf26-4a6a-8bcd-5c2ef6a18bf8/4311a4a0-7091-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8ax7h7u-680w.jpg]]\n\nThe major product is",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8afj5qn/2c7349e7-b48e-438c-832b-d8645a3e32b8/23969d00-704c-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8afj5qo-491w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8afmeck/e431f5de-36a9-4cd9-a978-487b5147cfab/7daa4e40-704c-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8afmecl-491w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8afpzgk/6cd5097b-bc9c-4ab2-8f6e-3802a3db6bd5/e1668840-704c-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8afpzgl-491w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8afthjl/b82afbd0-12b7-4a8e-adb5-8d82df03c94f/42cc4f20-704d-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8afthjm-491w.jpg]]"
    ],
    1,
    "AIPMT 2012 Prelims · Reaction Of Alkenes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8axlm8l/5427ce92-66c7-4c87-b432-169a73bce546/cc46a760-7092-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8axlm8m-320w.png]]"
  ],
  [
    "Liquid hydrocarbons can be converted to a mixture of gaseous hydrocarbons by",
    [
      "oxidation",
      "cracking",
      "distillation under reduced pressure",
      "hydrolysis"
    ],
    2,
    "AIPMT 2010 Prelims · Reaction Of Alkanes",
    "On cracking or pyrolysis, the hydrocarbon with higher molecular mass gives a mixture of hydrocarbons having lower molecular masses. Hence, liquid hydrocarbons can be converted into a mixture of gaseous hydrocarbons. (Lower hydrocarbons exist in gaseous state while higher ones are in liquid state or solid state.)"
  ],
  [
    "The reaction of toluene with Cl[[SUB:2]] in presence of FeCl[[SUB:3]] gives X and reaction in presence of light gives Y. Thus, X and Y are",
    [
      "X = Benzal chloride, Y = o-chlorotoluene",
      "X = m-chloroluene, Y = p-chlorotoluene",
      "X = o- and p-chlorotoluene,\nY = Trichloromethyl benzene",
      "X = Benzyl chloride, Y = m-chlorotoluene"
    ],
    3,
    "AIPMT 2010 Prelims · Aromatic Hydrocarbons",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8dzww41/a01db31f-40f8-4565-be6f-585eab26c4ed/32027010-7242-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8dzww42-500w.png]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8dzxa7e/be3f58bd-2180-402a-9348-8dd9ef0f2ac7/3ce574a0-7242-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8dzxa7f-500w.png]]"
  ],
  [
    "The state of hybridisation of C[[SUB:2]], C[[SUB:3]], C[[SUB:5]] and C[[SUB:6]] of the hydrocarbon,\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8h89vnl/cabe5462-b3c0-4fc6-91c8-3b36b9a5f52b/3e285620-7409-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8h89vnm-500w.jpg]]\n\nis in the following sequence",
    [
      "sp[[SUP:3]], sp[[SUP:2]], sp[[SUP:2]] and sp",
      "sp, sp[[SUP:2]], sp[[SUP:2]] and sp[[SUP:3]]",
      "sp, sp[[SUP:2]], sp[[SUP:3]] and sp[[SUP:2]]",
      "sp, sp[[SUP:3]], sp[[SUP:2]] and sp[[SUP:3]]"
    ],
    4,
    "AIPMT 2009 · Properties And Preparation Of Alkynes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8h8hvgs/02dfcb66-ad72-4437-af98-53e4550d3773/1c7becc0-740a-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8h8hvgt-500w.png]]\n\n$\\therefore$ C[[SUB:2]] - sp, C[[SUB:3]] - sp[[SUP:3]], C[[SUB:5]] - sp[[SUP:2]] and C[[SUB:6]] - sp[[SUP:3]]"
  ],
  [
    "Which of the following compounds will exhibit cis-trans (geometrical) isomerism?",
    [
      "Butanol",
      "2-Butyne",
      "2-Butenol",
      "2-Butene"
    ],
    4,
    "AIPMT 2009 · Properties And Preparation Of Alkenes",
    "Alkenes with double bonds cannot undergo free rotation and can have different geometrical shapes with two different groups on each end of the double bond.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8h8ylwl/ad8380bd-8beb-40ad-8730-aa89c6ceb53e/edda9950-740b-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8h8ylwm-680w.png]]"
  ],
  [
    "Benzene reacts with CH[[SUB:3]]Cl in the presence of anhydrons AlCl[[SUB:3]] to form",
    [
      "chlorobenzene",
      "benzyl chloride",
      "xylene",
      "toluene."
    ],
    4,
    "AIPMT 2009 · Aromatic Hydrocarbons",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8h96bc9/3474eef2-a6a2-4c96-a5b0-193600ad9e4e/c42a7d90-740c-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8h96bca-320w.png]]"
  ],
  [
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8helnjq/9b113314-2d2c-419a-9cab-7fd20832c154/fc610160-7421-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8helnjr-500w.jpg]]\n\nA (predominantly) is",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8h9kmxw/e3028c65-f308-4639-bfa6-bcddd4eb17cd/52749e40-740e-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8h9kmxx-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8he4fvk/6f4b5fb0-2d4e-448b-822c-fe6725229543/1db29600-7420-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8he4fvl-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8he6ss2/9016208e-20bd-41ef-863d-cff485c529ed/5f487120-7420-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8he6ss3-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8he8emc/25c468f6-3e69-4471-947b-2551f197eca6/8bf6e350-7420-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8he8emd-320w.jpg]]"
    ],
    4,
    "AIPMT 2008 · Reaction Of Alkenes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hegv6m/c4b7df6b-e235-444b-b891-6e9d21d5ccfa/773b4fe0-7421-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hegv6n-303w.png]]\n\nWe know that in case of an unsymmetrical alkene there is the possibility of forming two products. In such cases the formation of major product is decided on the basis of Markownikoffs rule which is rationalized in terms of stability of the carbocation. Also 3[[SUP:o]] carbocation is more stable than 2[[SUP:o]] carbocation and 2[[SUP:o]] carbocation is more stable than 1[[SUP:o]] carbocation."
  ],
  [
    "In the hydrocarbon,\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8heshbi/6a095a51-fe00-4b99-8ae0-947037f1d448/ba3b4ce0-7422-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8heshbj-500w.jpg]]\n\nThe state of hybridization of carbons 1, 3 and 5 are in the following sequence",
    [
      "sp, sp[[SUP:2]], sp[[SUP:3]]",
      "sp[[SUP:3]], sp[[SUP:2]], sp",
      "sp[[SUP:2]], sp, sp[[SUP:3]]",
      "sp, sp[[SUP:3]], sp[[SUP:2]]"
    ],
    4,
    "AIPMT 2008 · Properties And Preparation Of Alkynes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8heppn8/a05b4784-7977-4342-8a36-adbb36407820/6d3c4d40-7422-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8heppn9-320w.png]]\n\nThe state of hybridization of carbons 1, 3 and 5\nare sp, sp[[SUP:3]] and sp[[SUP:2]]\nrespectively."
  ],
  [
    "Predict the product C obtained in the following reaction of 1-butyne.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hf62zk/21f5a7b0-88f7-4d9c-8f2f-c5bb273a3c4c/347d1a00-7424-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hf62zl-680w.jpg]]",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hewl0c/27af4627-34da-4cca-8dc4-d4c3c32420b8/2c5189c0-7423-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hewl0d-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8heyrs1/42b81a1f-0896-48c0-b75d-e96354814ba9/692a7910-7423-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8heyrs2-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hf0z4c/966d2b3f-6386-4436-b881-0afba791d78b/a674a0c0-7423-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hf0z4d-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hf42k6/6c578214-bc56-401e-8663-d5ab5b9f1cd7/fc8a4960-7423-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hf42k7-320w.jpg]]"
    ],
    3,
    "AIPMT 2007 · Properties And Preparation Of Alkynes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hfg5nq/0c31e9d0-7c2f-4a81-89d4-becf6106ac9d/4ca4eb70-7425-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hfg5nr-500w.png]]"
  ],
  [
    "Which of the compound with molecular formula C[[SUB:5]]H[[SUB:10]] yields acetone on ozonolysis?",
    [
      "3-Methyl- 1 -butene",
      "Cyclopentane",
      "2-Methyl-1-butene",
      "2-Methyl-2-butene"
    ],
    4,
    "AIPMT 2007 · Reaction Of Alkenes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hg24qf/5b4bfea2-14a4-4856-b390-0b4d85ec95e6/afbae870-7427-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hg24qg-500w.png]]\n\nSo, 2-methyl-2-butene yields acetone on ozonolysis."
  ],
  [
    "Which one of the following alkenes will react faster with H[[SUB:2]] under catalytic hydrogenation conditions ?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hgck10/2c75c248-a855-49fc-876f-ecca1385f64d/d1a2c240-7428-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hgck11-344w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hgfn82/7f35e57c-1f2f-46f9-aaab-4b8513b47d2a/27883320-7429-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hgfn83-343w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hgi8dh/55361838-b36e-4fd4-8399-ac78df724d7c/6f7d1150-7429-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hgi8di-342w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hgzptn/c112d35c-5d59-4a24-88d1-21691ab2b31a/55b914b0-742b-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hgzpto-341w.jpg]]"
    ],
    1,
    "AIPMT 2005 · Reaction Of Alkenes",
    "Greater the number of alkyl groups(R) attached to the double bonded carbon atoms more stable is the alkene. Further the relative rates of hydrogenation decrease with increase of steric hindrance.\nThus, the stability of alkene will be\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hhje1o/aebbce0f-80c4-444f-af04-74836b075b63/78cef1c0-742d-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hhje1p-470w.png]]\n\nHence alkene which will react faster with H[[SUB:2]] is that which is most unstable.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hhlv0r/bc9de9d5-00f1-401b-9a93-bb96b7c767ec/bd8a01b0-742d-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hhlv0s-320w.png]]"
  ],
  [
    "Products of the following reaction :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hnyczy/f87146ce-eedc-4616-a392-97c9afcf7add/8fe95df0-7446-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hnyczz-500w.jpg]]",
    [
      "CH[[SUB:3]]COOH + CO[[SUB:2]]",
      "CH[[SUB:3]]COOH + HOOC.CH[[SUB:2]]CH[[SUB:3]]",
      "CH[[SUB:3]]CHO + CH[[SUB:3]]CH[[SUB:2]]CHO",
      "CH[[SUB:3]]COOH + CH[[SUB:3]]COCH[[SUB:3]]"
    ],
    2,
    "AIPMT 2005 · Reaction Of Alkynes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hobpo1/0ca45302-c2dd-4c69-ba53-7680fd7365f4/03376210-7448-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hobpo2-500w.png]]"
  ],
  [
    "Using anhydrous AlCl[[SUB:3]] as catalyst, which one of the following reactions produces ethylbenzene (PhEt)?",
    [
      "H[[SUB:3]]C $-$ CH[[SUB:2]]OH + C[[SUB:6]]H[[SUB:6]]",
      "CH[[SUB:3]] $-$ CH $=$ CH[[SUB:2]] + C[[SUB:6]]H[[SUB:6]]",
      "H[[SUB:2]]C $=$ CH[[SUB:2]] + C[[SUB:6]]H[[SUB:6]]",
      "H[[SUB:3]]C $-$ CH[[SUB:3]] + C[[SUB:6]]H[[SUB:6]]"
    ],
    3,
    "AIPMT 2004 · Aromatic Hydrocarbons",
    "With ethene in presence of anhydrous AlCl[[SUB:3]], benzene gives ethyl benzene (PhEt).\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hoebma/481b15a9-2bfa-4b05-b08a-43671401f06f/4bcaa320-7448-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hoebmb-500w.png]]"
  ],
  [
    "Reaction of HBr with propene in the presence of peroxide gives",
    [
      "isopropyl bromide",
      "3-bromopropane",
      "allyl bromide",
      "n-propyl bromide"
    ],
    4,
    "AIPMT 2004 · Reaction Of Alkenes",
    "Reaction of HBr with propene in the presence of peroxide gives n-propyl bromide. This addition reaction is an example of anti-Markovnikov’s addition reaction.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8honlpt/0db5394a-8414-40a7-ba73-95ac59313e53/4ddfd210-7449-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8honlpu-860w.png]]"
  ],
  [
    "The compound\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hos71l/5e2b42b1-f8e2-48b0-b38d-4504c090a2d3/cd95e990-7449-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hos71m-320w.jpg]]\n\non reaction with NaIO[[SUB:4]] in the presence of KMnO[[SUB:4]] gives",
    [
      "CH[[SUB:3]]COCH[[SUB:3]]",
      "CH[[SUB:3]]COCH[[SUB:3]] + CH[[SUB:3]]COOH",
      "CH[[SUB:3]]COCH[[SUB:3]] + CH[[SUB:3]]CHO",
      "CH[[SUB:3]]CHO + CO[[SUB:2]]"
    ],
    2,
    "AIPMT 2003 · Properties And Preparation Of Alkenes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8houisd/f2b9b26f-4549-4307-9d54-a17955c1627e/0e4694d0-744a-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8houise-500w.png]]"
  ],
  [
    "Which one of the following is a free-radical substitution reaction ?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hpkcm6/94b5c800-b520-47db-b845-622593ab0363/dc8bafe0-744c-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hpkcm7-860w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hpmz02/4ba80377-bf3d-4e6b-aa48-2690f902e30d/2574d920-744d-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hpmz03-860w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hqtaqs/43a50688-b149-4cd2-8957-c148b781118d/be82fd50-7451-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hqtaqt-860w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hqvvj0/33d764b7-c146-4fca-ac57-163356549e81/062f60d0-7452-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hqvvj1-860w.jpg]]"
    ],
    1,
    "AIPMT 2003 · Aromatic Hydrocarbons",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8hr1f21/b0c3e156-4606-49c7-b5f9-1274f2cba8eb/a050c690-7452-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8hr1f22-320w.png]]"
  ],
  [
    "The correct order of reactivity towards the electrophilic substitution of the compounds aniline (I), benzene (II) and nitrobenzene (III) is",
    [
      "III > II > I",
      "II > III > I",
      "I < II > III",
      "I > II > III"
    ],
    4,
    "AIPMT 2003 · Aromatic Hydrocarbons",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8im3x7b/15ecbb2a-3e42-4eaa-ae4f-1c1151c102dd/20f48e70-74cc-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8im3x7c-436w.png]]\n\n–NH[[SUB:2]] group is electron donating hence increases electron density on ring. Benzene is also electron rich due to delocalisation of electrons. –NO[[SUB:2]] group is electron withdrawing hence, decreases electron density on ring. Thus, correct order for electrophilic substitution is I $>$ II $>$ III."
  ],
  [
    "When CH[[SUB:3]]CH[[SUB:2]]CHCl[[SUB:2]] is treated with NaNH[[SUB:2]], the product formed is",
    [
      "CH[[SUB:3]] $-$ CH $=$ CH[[SUB:2]]",
      "CH[[SUB:3]] $-$ C $\\equiv$ CH",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8imm81g/12abd0ea-cf36-4636-9f3c-73cf2fc17a01/1de42f40-74ce-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8imm81h-481w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8imo7m2/729b6a3e-623f-4022-8fd0-a5516622ab7a/552e15b0-74ce-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8imo7m3-481w.jpg]]"
    ],
    2,
    "AIPMT 2002 · Reaction Of Alkynes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8imqqc7/91ddf63a-baab-491f-be40-fac14962fae1/9b435e70-74ce-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8imqqc8-500w.png]]"
  ],
  [
    "In preparation of alkene from alcohol using Al[[SUB:2]]O[[SUB:3]] which is the effective factor ?",
    [
      "Porosity of Al[[SUB:2]]O[[SUB:3]]",
      "Temperature",
      "Concentration",
      "Surface area of Al[[SUB:2]]O[[SUB:3]]"
    ],
    2,
    "AIPMT 2001 · Properties And Preparation Of Alkenes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8inz054/f4a8f9ef-b105-41cd-9ced-932a6a411547/6a702f80-74d3-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8inz055-500w.png]]"
  ],
  [
    "Increasing order of electrophilic substitution for following compounds\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8ity0pr/ebb4ceb5-8438-4180-9da2-5036f083c2bf/c5d8caf0-74ea-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8ity0ps-680w.jpg]]",
    [
      "IV < I < II < III",
      "III < II < I < IV",
      "I < IV < III < II",
      "II < III < I < IV"
    ],
    1,
    "AIPMT 2000 · Aromatic Hydrocarbons",
    "Among —CH[[SUB:3]], —OCH[[SUB:3]] and CF[[SUB:3]],\n\nCH[[SUB:3]] and —OCH[[SUB:3]] are electron donating groups. Hence, they activate the benzene ring. In these the order of activation is —OCH[[SUB:3]] $>$ —CH[[SUB:3]] while —CF[[SUB:3]] group deactivates the benzene nucleus. So, it shows lower rate of electrophilic substitution on benzene ring. Thus, order of electrophilic substitution is :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8iur4d6/5c3b0d0f-b8fa-4692-82b9-b01cda7d14b5/ef21eab0-74ed-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8iur4d7-320w.png]]"
  ],
  [
    "In Friedel-Crafts reaction , toluene can be prepared by",
    [
      "C[[SUB:6]]H[[SUB:6]] + CH[[SUB:3]]Cl",
      "C[[SUB:6]]H[[SUB:5]]Cl + CH[[SUB:4]]",
      "C[[SUB:6]]H[[SUB:6]] + CH[[SUB:2]]Cl[[SUB:2]]",
      "C[[SUB:6]]H[[SUB:6]] + CH[[SUB:3]]COCl"
    ],
    1,
    "AIPMT 2000 · Aromatic Hydrocarbons",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8iuu291/695ca4b6-7b4e-494c-906b-8c2399b0f90f/40ecf150-74ee-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8iuu292-320w.png]]"
  ],
  [
    "Which reagent converts propene to 1-propanol ?",
    [
      "H[[SUB:2]]O, H[[SUB:2]]SO[[SUB:4]]",
      "B[[SUB:2]]H[[SUB:6]], H[[SUB:2]]O[[SUB:2]], OH[[SUP:$-$]]",
      "Hg(OAc)[[SUB:2]], NaBH[[SUB:4]]/H[[SUB:2]]O",
      "Aq. KOH"
    ],
    2,
    "AIPMT 2000 · Reaction Of Alkenes",
    "Propene adds to diborane (B[[SUB:2]]H[[SUB:6]]) giving an addition product. The addition compound on oxidation gives 1-propanol. Here addition of water takes place according to anti-Markownikoff’s rule."
  ],
  [
    "Which is maximum stable?",
    [
      "1-Butene",
      "cis-2-Butene",
      "trans-2-Butene",
      "All have same stability."
    ],
    3,
    "AIPMT 2000 · Properties And Preparation Of Alkenes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8iv3w0p/4f683281-b78c-44d8-b779-7ef0c6821c32/52340c90-74ef-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8iv3w0q-489w.png]]\n\nThis is most stable as the repulsion between two methyl groups is least."
  ],
  [
    "2-Butene shows geometrical isomerism due to",
    [
      "restricted rotation about double bond",
      "free rotation about double bond",
      "free rotation about single bond",
      "chiral carbon"
    ],
    1,
    "AIPMT 2000 · Properties And Preparation Of Alkenes",
    "Due to restricted rotation about double bond, 2-butene shows geometrical isomerism.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8iw1shz/a84cd60e-3beb-4971-9bda-f50f3f817ebd/00feb970-74f3-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8iw1si0-500w.png]]"
  ],
  [
    "When acetylene is passed through dil. $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ in presence of $\\mathrm{HgSO}_{4}$, the compound formed is",
    [
      "ether",
      "ketone",
      "acetic acid",
      "acetaldehyde"
    ],
    4,
    "AIPMT 1999 · Reaction Of Alkynes",
    "This is hydration of an alkyne: water adds across the triple bond in the presence of $\\mathrm{Hg}^{2+}$ and dilute acid.\n$\\mathrm{HC}\\equiv \\mathrm{CH}\\ +\\mathrm{H}_{2}\\ \\mathrm{O}\\overset{\\mathrm{HgSO}_{4}}{\\underset{\\mathrm{dil}.\\text{ }\\mathrm{H}_{2}\\ \\mathrm{SO}_{4}}{\\rightarrow \\leftarrow }}\\ [\\mathrm{CH}_{2}\\ =\\mathrm{CH}\\ -\\mathrm{OH}\\ ]\\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CHO}$\nThe unstable enol (vinyl alcohol) tautomerises to acetaldehyde."
  ],
  [
    "In Friedel-Craft's alkylation, besides $\\mathrm{AlCl}_{3}$ the other reactants are",
    [
      "$\\mathrm{C}_{6}\\mathrm{H}_{6}\\ +\\mathrm{NH}_{2}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{6}\\ +\\mathrm{CH}_{4}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{6}\\ +\\mathrm{CH}_{3}\\ \\mathrm{Cl}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{6}\\ +\\mathrm{CH}_{3}\\ \\mathrm{COCl}$"
    ],
    3,
    "AIPMT 1999 · Aromatic Hydrocarbons",
    "In Friedel–Crafts alkylation benzene reacts with an alkyl halide in the presence of anhydrous $\\mathrm{AlCl}_{3}$, which generates the alkyl carbocation:\n$\\mathrm{C}_{6}\\mathrm{H}_{6}\\ +\\mathrm{CH}_{3}\\ \\mathrm{Cl}\\ \\overset{\\mathrm{anhyd}.\\text{ }\\mathrm{AlCl}_{3}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{CH}_{3}\\ +\\mathrm{HCl}$\n$\\mathrm{C}_{6}\\mathrm{H}_{6}\\ +\\mathrm{CH}_{3}\\ \\mathrm{COCl}$ is Friedel–Crafts acylation (gives acetophenone), and $\\mathrm{CH}_{4}$ has no halogen to form an electrophile."
  ],
  [
    "Which of the following compounds will be more easily attacked by an electrophile?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvip6s92/ca6b12b9-a5a8-45fb-abb7-999858236072/b8f10260-cda0-11f1-8284-03c1931fac62/file-6y3zli1mvip6s93.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvip6vy7/9275569a-9e63-44b1-abff-65f6b9b45e66/bbcc5cf0-cda0-11f1-8284-03c1931fac62/file-6y3zli1mvip6vy8.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvip70rc/59772061-803a-4351-8f01-1c14001bf2c0/bf839890-cda0-11f1-823e-534132b4381e/file-6y3zli1mvip70rd.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvip74at/e51f9d63-ccc5-4e29-a0af-db31d1775287/c23fab50-cda0-11f1-823e-534132b4381e/file-6y3zli1mvip74au.png]]"
    ],
    3,
    "AIPMT 1999 · Aromatic Hydrocarbons",
    "The options are benzene, chlorobenzene, phenol and toluene.\n–OH is a strongly activating group: the lone pair on oxygen is donated into the ring (+R effect), greatly increasing its electron density.\n–$\\mathrm{CH}_{3}$ activates the ring only weakly (+I effect and hyperconjugation), while –Cl deactivates it because its –I effect outweighs its +R effect.\nReactivity towards electrophiles: phenol $>$ toluene $>$ benzene $>$ chlorobenzene, so phenol is attacked most easily."
  ],
  [
    "Which one of these, is not compatible with arenes?",
    [
      "Greater stability",
      "Delocalisation of $\\pi$-electrons",
      "Electrophilic additions",
      "Resonance"
    ],
    3,
    "AIPMT 1998 · Aromatic Hydrocarbons",
    "Arenes are aromatic: their $\\pi$-electrons are delocalised over the ring (resonance), which gives them extra stability.\nAddition would destroy this aromatic stability, so arenes undergo electrophilic substitution, not electrophilic addition."
  ],
  [
    "Which one of the following compounds will be most easily attacked by an electrophile?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvip5sm9/aaae5cdb-fb33-4a39-b6e8-df0593da01d0/9d6a5910-cda0-11f1-823e-534132b4381e/file-6y3zli1mvip5sma.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvip5xyv/c836879a-6e62-46f7-8af2-becf250f99ea/a18c6470-cda0-11f1-823e-534132b4381e/file-6y3zli1mvip5xyw.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvip62ce/582719ef-ee0b-42c8-8fbe-f46654590c02/a4edb7e0-cda0-11f1-823e-534132b4381e/file-6y3zli1mvip62cf.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvip65qc/9bdae421-7bb7-4518-9c6a-9a55a4cba37a/a78b9440-cda0-11f1-823e-534132b4381e/file-6y3zli1mvip65qd.png]]"
    ],
    4,
    "AIPMT 1998 · Aromatic Hydrocarbons",
    "The options are chlorobenzene, benzene, toluene and phenol.\n$-\\mathrm{OH}$ strongly activates the ring by its $+R$ effect (lone pair of O delocalised into the ring), so phenol reacts fastest.\n$-\\mathrm{CH}_{3}$ activates only weakly ($+I$, hyperconjugation); $-\\mathrm{Cl}$ deactivates the ring ($-I$ outweighs $+R$).\nReactivity towards electrophiles: phenol $>$ toluene $>$ benzene $>$ chlorobenzene."
  ],
  [
    "Which of the following reaction is expected to readily give a hydrocarbon product in good yields?",
    [
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{3}\\ \\overset{\\mathrm{Cl}_{2}}{\\underset{\\mathrm{h}\\nu }{\\rightarrow \\leftarrow }}$",
      "$(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{CHCl}\\ \\overset{\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{OH}}{\\rightarrow \\leftarrow }$",
      "$R\\mathrm{COOK}\\overset{\\text{Electrolysis}}{\\underset{\\text{Oxidation}}{\\rightarrow \\leftarrow }}$",
      "$R\\mathrm{COOAg}\\overset{\\mathrm{I}_{2}}{\\rightarrow \\leftarrow }$"
    ],
    3,
    "AIPMT 1997 · Properties And Preparation Of Alkanes",
    "Kolbe’s electrolysis: on electrolysing an aqueous solution of the potassium salt of a carboxylic acid, $R\\bar{\\mathrm{COO}}$ is oxidised at the anode, loses $\\mathrm{CO}_{2}$, and the radicals $R^{\\bullet }$ combine.\n$2R\\mathrm{COOK}\\ +2\\mathrm{H}_{2}\\mathrm{O}\\ \\overset{\\text{electrolysis}}{\\rightarrow \\leftarrow }\\ R-R+2\\mathrm{CO}_{2}\\ +2\\mathrm{KOH}\\ +\\mathrm{H}_{2}$\nSo the alkane $R-R$ is obtained in good yield.\nThe others: ethane with $\\mathrm{Cl}_{2}/h\\nu$ gives chloroethane (and polychloro products), $(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{CHCl}$ in ethanol mainly undergoes solvolysis to an ether, and $R\\mathrm{COOAg}$ with $\\mathrm{I}_{2}$ gives an alkyl iodide or ester, not a hydrocarbon."
  ],
  [
    "In a reaction,\n$\\mathrm{CH}_{2}=\\mathrm{CH}_{2}\\ \\overset{\\text{Hypochlorous}}{\\underset{\\text{acid}}{\\rightarrow \\leftarrow }}\\text{ }M\\ \\overset{R}{\\rightarrow \\leftarrow }\\ \\mathrm{CH}_{2}\\mathrm{OH}_{|}$\n$\\mathrm{CH}_{2}\\mathrm{OH}$\n\nwhere M = Molecule and R = Reagent. M and R are",
    [
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{OH}$ and HCl",
      "$\\mathrm{CH}_{2}=\\mathrm{CH}_{2}$ and heat",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{Cl}$ and NaOH",
      "$\\mathrm{CH}_{2}\\mathrm{Cl}-\\mathrm{CH}_{2}\\ \\mathrm{OH}$ and aq. $\\mathrm{NaHCO}_{3}$."
    ],
    4,
    "AIPMT 1997 · Reaction Of Alkenes",
    "Hypochlorous acid ($\\mathrm{HO}^{\\delta -}-\\mathrm{Cl}^{\\delta +}$) adds to ethene: Cl goes to one carbon and OH to the other.\n$\\mathrm{CH}_{2}=\\mathrm{CH}_{2}\\ +\\mathrm{HOCl}\\ \\rightarrow \\ \\mathrm{CH}_{2}\\ \\mathrm{Cl}-\\mathrm{CH}_{2}\\ \\mathrm{OH}$ (ethylene chlorohydrin, M)\nHydrolysis of its C–Cl bond by aqueous $\\mathrm{NaHCO}_{3}$ (R) gives ethylene glycol:\n$\\mathrm{CH}_{2}\\mathrm{Cl}-\\mathrm{CH}_{2}\\ \\mathrm{OH}\\ +\\mathrm{NaHCO}_{3}\\ \\rightarrow \\ \\mathrm{CH}_{2}\\ \\mathrm{OH}\\ -\\mathrm{CH}_{2}\\ \\mathrm{OH}\\ +\\mathrm{NaCl}\\ +\\mathrm{CO}_{2}$"
  ],
  [
    "The cylindrical shape of an alkyne is due to",
    [
      "two sigma C – C and one $\\pi$ C – C bonds",
      "one sigma C – C and two $\\pi$ C – C bonds",
      "three sigma C – C bonds",
      "three $\\pi$ C – C bonds."
    ],
    2,
    "AIPMT 1997 · Properties And Preparation Of Alkynes",
    "In C≡C each carbon is $sp$ hybridised: one σ bond is formed by $sp$–$sp$ overlap along the axis, and two π bonds by sideways overlap of the two pairs of unhybridised p orbitals ($p_{y}$–$p_{y}$ and $p_{z}$–$p_{z}$) at right angles.\nThe two perpendicular π electron clouds merge into a cylinder of electron density around the C–C axis.\nSo the cylindrical shape arises from one σ and two π bonds."
  ],
  [
    "In the commercial gasolines, the type of hydrocarbons which are more desirable is",
    [
      "linear unsaturated hydrocarbon",
      "toluene",
      "branched hydrocarbon",
      "straight-chain hydrocarbon."
    ],
    3,
    "AIPMT 1997 · Properties And Preparation Of Alkanes",
    "A good petrol should burn smoothly in the engine without knocking, i.e. it should have a high octane number.\nBranched-chain alkanes knock far less than straight-chain alkanes: iso-octane (2,2,4-trimethylpentane) is rated 100, while n-heptane is rated 0.\nSo branched hydrocarbons are the more desirable type in gasoline."
  ],
  [
    "Among the following compounds (I-III) the correct reaction with electrophile is\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8vwy6/047f6460-c329-4ae6-bc80-46f6c2ace09e/c140aae0-cded-11f1-b859-4358a04d71be/file-6y3zli1mvj8vwy7.png]]",
    [
      "$\\mathrm{I}>\\mathrm{II}>\\mathrm{III}$",
      "$\\mathrm{I}=\\mathrm{II}>\\mathrm{III}$",
      "$\\mathrm{II}>\\mathrm{III}\\ >\\mathrm{I}$",
      "$\\mathrm{III}<\\mathrm{I}<\\mathrm{II}$"
    ],
    1,
    "AIPMT 1997 · Aromatic Hydrocarbons",
    "Reactivity towards an electrophile depends on the electron density of the benzene ring.\n$-\\mathrm{OCH}_{3}$ releases electrons by its +R effect, so anisole (I) is more reactive than benzene (II).\n$-\\mathrm{NO}_{2}$ withdraws electrons (−R, −I), so nitrobenzene (III) is less reactive than benzene.\nOrder: $\\mathrm{I}>\\mathrm{II}>\\mathrm{III}$."
  ],
  [
    "The most stable conformation of n-butane is",
    [
      "gauche",
      "staggered",
      "skew boat",
      "eclipsed."
    ],
    2,
    "AIPMT 1997 · Properties And Preparation Of Alkanes",
    "Rotation about the C2–C3 bond of n-butane gives eclipsed and staggered conformations.\nIn eclipsed forms the C–H bonds and $\\mathrm{CH}_{3}$ groups are closest, causing maximum torsional and steric strain; in staggered forms they are farthest apart.\nThe staggered anti form ($\\mathrm{CH}_{3}$ groups at $180^{\\circ }$) is the most stable; gauche ($\\mathrm{CH}_{3}$ groups at $60^{\\circ }$) is a less stable staggered form, and “skew boat” is a cyclohexane conformation."
  ],
  [
    "Which of the following is used as an antiknocking material?",
    [
      "Glyoxal",
      "Freon",
      "T.E.L.",
      "Ethyl alcohol"
    ],
    3,
    "AIPMT 1996 · Reaction Of Alkanes",
    "Knocking is the premature, uncontrolled ignition of the fuel–air mixture in a petrol engine.\nTetraethyl lead (T.E.L.), $\\mathrm{Pb}(\\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ )_{4}$, added in small amounts to petrol, suppresses knocking and raises the octane number (it is now banned because of lead pollution).\nGlyoxal (OHC–CHO) is a dialdehyde and freons (chlorofluorocarbons) are refrigerants; neither is an antiknock agent."
  ],
  [
    "Electrophile in the case of chlorination of benzene in the presence of $\\mathrm{FeCl}_{3}$ is",
    [
      "Cl",
      "$\\mathrm{FeCl}_{3}$",
      "$\\mathrm{Cl}^{+}$",
      "$\\bar{\\mathrm{Cl}}$"
    ],
    3,
    "AIPMT 1996 · Aromatic Hydrocarbons",
    "The Lewis acid $\\mathrm{FeCl}_{3}$ polarises the Cl–Cl bond and generates the chloronium ion:\n$\\mathrm{Cl}_{2}+\\mathrm{FeCl}_{3}\\ \\rightarrow \\ \\mathrm{Cl}^{+}\\ +\\mathrm{FeCl}_{4}^{-}$\n$\\mathrm{Cl}^{+}$ attacks the ring to give the σ-complex; $\\mathrm{FeCl}_{4}^{-}$ then takes $\\mathrm{H}^{+}$ from it, forming chlorobenzene, HCl and regenerating $\\mathrm{FeCl}_{3}$."
  ],
  [
    "The reaction,\n$\\mathrm{CH}_{2}=\\mathrm{CH}\\ -\\mathrm{CH}_{3}\\ +\\mathrm{HBr}\\ \\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CHBr}\\ -\\mathrm{CH}_{3}$ is",
    [
      "electrophilic substitution",
      "free radical addition",
      "nucleophilic addition",
      "electrophilic addition."
    ],
    4,
    "AIPMT 1996 · Reaction Of Alkenes",
    "The π electrons of propene attack the electrophile $\\mathrm{H}^{+}$ of HBr, forming the more stable $2^{\\circ }$ carbocation $\\mathrm{CH}_{3}\\mathrm{C}^{+}\\mathrm{HCH}_{3}$.\n$\\bar{\\mathrm{Br}}$ then combines with this carbocation to give 2-bromopropane (the Markovnikov product).\nTwo groups add across the double bond and the first step is attack by an electrophile, so it is electrophilic addition (free-radical addition, with peroxide, would give 1-bromopropane)."
  ],
  [
    "Which of the following has zero dipole moment?",
    [
      "1-Butene",
      "2-Methyl-1-propene",
      "cis-2-Butene",
      "trans-2-Butene"
    ],
    4,
    "AIPMT 1996 · Properties And Preparation Of Alkenes",
    "In trans-2-butene the two $\\mathrm{CH}_{3}$ groups are on opposite sides of the C=C and the molecule has a centre of symmetry, so the two $\\mathrm{C}-\\mathrm{CH}_{3}$ bond moments cancel and $\\mu =0$.\nIn cis-2-butene the bond moments add ($\\mu \\approx 0.33\\ \\text{ }\\mathrm{D}$); 1-butene and 2-methylpropene are also unsymmetrical and polar."
  ],
  [
    "The alkene $R-\\mathrm{CH}=\\mathrm{CH}_{2}$ reacts readily with $\\mathrm{B}_{2}\\mathrm{H}_{6}$ and the product on oxidation with alkaline hydrogen peroxides produces",
    [
      "$R-\\mathrm{C}_{|}$\n$\\mathrm{CH}_{3}\\ =\\mathrm{O}$",
      "$R-\\mathrm{C}_{|}\\mathrm{H}$\n$\\mathrm{OH}\\ -\\mathrm{C}_{|}\\mathrm{H}_{2}$\n$\\mathrm{OH}$",
      "$R-\\mathrm{CH}_{2}-\\mathrm{CHO}$",
      "$R-\\mathrm{CH}_{2}-\\mathrm{CH}_{2}\\ -\\mathrm{OH}$"
    ],
    4,
    "AIPMT 1995 · Reaction Of Alkenes",
    "Hydroboration: $\\mathrm{BH}_{3}$ adds across the C=C with boron going to the less substituted (terminal) carbon:\n$3R\\mathrm{CH}=\\mathrm{CH}_{2}\\ +\\mathrm{BH}_{3}\\ \\rightarrow \\ (R\\mathrm{CH}_{2}\\mathrm{CH}_{2}\\ )_{3}\\mathrm{B}$\nOxidation with alkaline $\\mathrm{H}_{2}\\mathrm{O}_{2}$ replaces each B by OH: $(R\\mathrm{CH}_{2}\\mathrm{CH}_{2}\\ )_{3}\\mathrm{B}\\overset{\\mathrm{H}_{2}\\mathrm{O}_{2}\\ ,\\text{ }\\bar{\\mathrm{OH}}}{\\rightarrow \\leftarrow }\\ 3R\\mathrm{CH}_{2}\\mathrm{CH}_{2}\\ \\mathrm{OH}$\nThe net result is anti-Markovnikov addition of water, giving the primary alcohol $R\\mathrm{CH}_{2}\\mathrm{CH}_{2}\\ \\mathrm{OH}$."
  ],
  [
    "One of the following which does not observe the anti-Markownikoff’s addition of HBr, is",
    [
      "pent-2-ene",
      "propene",
      "but-2-ene",
      "but-1-ene"
    ],
    3,
    "AIPMT 1994 · Reaction Of Alkenes",
    "The anti-Markovnikov (peroxide or Kharasch) effect matters only for an unsymmetrical alkene, where the two possible modes of addition give different products.\nBut-2-ene, $\\mathrm{CH}_{3}\\mathrm{CH}\\ =\\mathrm{CHCH}_{3}$, is symmetrical: HBr gives 2-bromobutane whichever way it adds, so it shows neither Markovnikov nor anti-Markovnikov addition.\nPropene and but-1-ene, with HBr in the presence of peroxide, give the anti-Markovnikov products 1-bromopropane and 1-bromobutane."
  ],
  [
    "The reactive species in the nitration of benzene is",
    [
      "$\\mathrm{NO}_{3}$",
      "$\\mathrm{HNO}_{3}$",
      "$\\mathrm{NO}_{2}^{+}$",
      "$\\mathrm{NO}_{2}^{-}$"
    ],
    3,
    "AIPMT 1994 · Aromatic Hydrocarbons",
    "The nitrating mixture (conc. $\\mathrm{HNO}_{3}$ + conc. $\\mathrm{H}_{2}\\mathrm{SO}_{4}$) produces the nitronium ion:\n$\\mathrm{HNO}_{3}+2\\mathrm{H}_{2}\\ \\mathrm{SO}_{4}\\ \\rightleftharpoons \\ \\mathrm{NO}_{2}^{+}\\ +\\mathrm{H}_{3}\\ \\mathrm{O}^{+}\\ +2\\mathrm{HSO}_{4}^{-}$\nThe electrophile $\\mathrm{NO}_{2}^{+}$ attacks the benzene ring to form the σ-complex, which loses $\\mathrm{H}^{+}$ to give nitrobenzene."
  ],
  [
    "The restricted rotation about carbon carbon double bond in 2-butene is due to",
    [
      "overlap of one s and $sp^{2}$-hybridized orbitals",
      "overlap of two $sp^{2}$-hybridized orbitals",
      "overlap of one p and one $sp^{2}$-hybridized orbitals",
      "sideways overlap of two p-orbitals."
    ],
    4,
    "AIPMT 1993 · Properties And Preparation Of Alkenes",
    "A C=C bond consists of a σ bond (head-on overlap of two $sp^{2}$ orbitals) and a π bond (sideways overlap of two unhybridised p orbitals).\nThe σ bond is symmetrical about the bond axis and would allow rotation, but rotation would twist the p orbitals out of line and break the π bond.\nSo the sideways overlap of the two p orbitals (the π bond) restricts rotation."
  ],
  [
    "$R-\\mathrm{CH}_{2}-\\mathrm{CCl}_{2}\\ -R\\overset{\\text{Reagent}}{\\rightarrow \\leftarrow }\\ R-\\mathrm{C}\\equiv \\mathrm{C}\\ -R$\nThe reagent is",
    [
      "Na",
      "HCl in $\\mathrm{H}_{2}\\mathrm{O}$",
      "KOH in $\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{OH}$",
      "Zn in alcohol."
    ],
    3,
    "AIPMT 1993 · Properties And Preparation Of Alkynes",
    "The starting compound is a gem-dihalide; removing two molecules of HCl from adjacent carbons (double dehydrohalogenation) gives the alkyne.\n$R\\mathrm{CH}_{2}\\mathrm{CCl}_{2}\\ R+2\\mathrm{KOH}\\text{ }(\\mathrm{alc}\\ .)\\ \\rightarrow \\ R\\mathrm{C}\\equiv \\mathrm{C}\\ R+2\\mathrm{KCl}\\ +2\\mathrm{H}_{2}\\mathrm{O}$\nAlcoholic KOH is the dehydrohalogenating reagent; aqueous HCl causes no elimination, and Na or Zn would remove the halogen atoms without forming the C≡C bond."
  ],
  [
    "Reduction of 2-butyne with sodium in liquid ammonia gives predominantly",
    [
      "cis-2-butene",
      "no reaction",
      "trans-2-butene",
      "n-butane."
    ],
    3,
    "AIPMT 1993 · Reaction Of Alkynes",
    "Na in liquid $\\mathrm{NH}_{3}$ (dissolving-metal reduction) adds the two H atoms from opposite sides through a radical anion that takes the more stable trans geometry.\n$\\mathrm{CH}_{3}\\mathrm{C}\\equiv \\mathrm{CCH}_{3}\\ \\overset{\\mathrm{Na}/\\mathrm{liq}.\\text{ }\\mathrm{NH}_{3}}{\\rightarrow \\leftarrow }$ trans-$\\mathrm{CH}_{3}\\mathrm{CH}\\ =\\mathrm{CHCH}_{3}$\nReduction stops at the alkene stage; Lindlar’s catalyst ($\\mathrm{H}_{2}$, Pd/$\\mathrm{BaSO}_{4}$) would give the cis-alkene instead."
  ],
  [
    "A compound is treated with $\\mathrm{NaNH}_{2}$ to give sodium salt. Identify the compound.",
    [
      "$\\mathrm{C}_{2}\\mathrm{H}_{2}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{6}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{6}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{4}$"
    ],
    1,
    "AIPMT 1993 · Reaction Of Alkynes",
    "Only a compound with an acidic hydrogen reacts with the strong base $\\mathrm{NaNH}_{2}$ to form a sodium salt.\nEthyne has acidic $\\equiv \\mathrm{C}-\\mathrm{H}$ hydrogens ($sp$ carbon): $\\mathrm{HC}\\equiv \\mathrm{CH}\\ +\\mathrm{NaNH}_{2}\\ \\rightarrow \\ \\mathrm{HC}\\ \\equiv \\bar{\\mathrm{C}}\\ \\mathrm{Na}^{+}\\ +\\mathrm{NH}_{3}$\nBenzene, ethane and ethene ($sp^{2}$ and $sp^{3}$ C–H) are not acidic enough to react."
  ],
  [
    "Reactivity of hydrogen atoms attached to different carbon atoms in alkanes has the order",
    [
      "tertiary $>$ primary $>$ secondary",
      "primary $>$ secondary $>$ tertiary",
      "both (1) and (2)",
      "tertiary $>$ secondary $>$ primary."
    ],
    4,
    "AIPMT 1993 · Reaction Of Alkanes",
    "In free-radical substitution (e.g. halogenation) the hydrogen removed most easily is the one whose removal gives the most stable alkyl radical.\nRadical stability is $3^{\\circ }>2^{\\circ }\\ >1^{\\circ }$, and the C–H bond dissociation enthalpy is lowest for a $3^{\\circ }$ C–H bond.\nSo the reactivity order is tertiary $>$ secondary $>$ primary."
  ],
  [
    "Which is the correct symbol relating the two Kekule structures of benzene?",
    [
      "$\\rightleftharpoons$",
      "$\\longrightarrow$",
      "$\\equiv$",
      "$\\longleftrightarrow$"
    ],
    4,
    "AIPMT 1993 · Aromatic Hydrocarbons",
    "The two Kekulé structures are resonance (canonical) structures: they differ only in the positions of the π electrons and neither exists on its own.\nResonance structures are joined by a double-headed arrow $\\longleftrightarrow$.\nThe equilibrium sign $\\rightleftharpoons$ would wrongly imply two real species interconverting."
  ],
  [
    "Benzene reacts with n-propyl chloride in the presence of anhydrous $\\mathrm{AlCl}_{3}$ to give",
    [
      "3-propyl-1-chlorobenzene",
      "n-propylbenzene",
      "no reaction",
      "isopropylbenzene."
    ],
    4,
    "AIPMT 1993 · Aromatic Hydrocarbons",
    "This is Friedel–Crafts alkylation: $\\mathrm{AlCl}_{3}$ pulls $\\bar{\\mathrm{Cl}}$ away from $\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{Cl}$, giving the 1° carbocation $\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{C}^{+}\\mathrm{H}_{2}$.\nA 1,2-hydride shift turns it into the more stable 2° carbocation $(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}^{+}\\mathrm{H}$.\nThis electrophile attacks benzene, so the main product is isopropylbenzene (cumene), $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}\\ (\\mathrm{CH}_{3}\\ )_{2}$."
  ],
  [
    "When hydrochloric acid gas is treated with propene in presence of benzoyl peroxide, it gives",
    [
      "2-chloropropane",
      "allyl chloride",
      "no reaction",
      "n-propyl chloride"
    ],
    1,
    "AIPMT 1993 · Reaction Of Alkenes",
    "The peroxide (Kharasch) effect, i.e. anti-Markovnikov addition, is shown only by HBr.\nFor HCl the H–Cl bond is too strong for the free-radical chain to proceed, so the addition stays ionic and follows Markovnikov's rule even in the presence of peroxide.\n$\\mathrm{CH}_{3}\\mathrm{CH}\\ =\\mathrm{CH}_{2}\\ +\\mathrm{HCl}\\ \\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CHClCH}_{3}$ (2-chloropropane)."
  ],
  [
    "Among the following compounds the one that is most reactive towards electrophilic nitration is",
    [
      "benzoic acid",
      "nitrobenzene",
      "toluene",
      "benzene"
    ],
    3,
    "AIPMT 1992 · Aromatic Hydrocarbons",
    "Electron-releasing groups increase the electron density of the ring and speed up electrophilic substitution; electron-withdrawing groups slow it down.\n$-\\mathrm{CH}_{3}$ (+I effect and hyperconjugation) activates the ring, while $-\\mathrm{COOH}$ and $-\\mathrm{NO}_{2}$ (−I and −R effects) deactivate it.\nOrder of reactivity: toluene $>$ benzene $>$ benzoic acid $>$ nitrobenzene."
  ],
  [
    "Select the true statement about benzene amongst the following",
    [
      "because of unsaturation benzene easily undergoes addition",
      "there are two types of C – C bonds in benzene molecule",
      "there is cyclic delocalisation of $\\pi$-electrons in benzene",
      "monosubstitution of benzene gives three isomeric products."
    ],
    3,
    "AIPMT 1992 · Aromatic Hydrocarbons",
    "The six π electrons of benzene are delocalised over the whole ring (resonance); this cyclic delocalisation gives benzene its aromatic stability.\nBecause of this stability benzene prefers substitution to addition, so statement 1 is false.\nAll six C–C bonds are equal (1.39 Å), so statement 2 is false; all six H atoms are equivalent, so a monosubstituted benzene has only one isomer and statement 4 is false."
  ],
  [
    "Cyclic hydrocarbon ‘A’ has all the carbon and hydrogen atoms in a single plane. All the carbon-carbon bonds have the same length, less than 1.54 Å, but more than 1.34 Å. The bond angle will be",
    [
      "$109^{\\circ }28^{'}$",
      "$100^{\\circ }$",
      "$180^{\\circ }$",
      "$120^{\\circ }$"
    ],
    4,
    "AIPMT 1989 · Aromatic Hydrocarbons",
    "A C–C single bond is 1.54 Å and a C=C bond is 1.34 Å; equal C–C bonds of intermediate length mean delocalised π bonding.\nA planar cyclic hydrocarbon with such bonds is benzene (all C–C = 1.39 Å).\nEach carbon is $sp^{2}$ hybridised and the ring is a regular hexagon, so every bond angle is $120^{\\circ }$."
  ],
  [
    "Acetylenic hydrogens are acidic because",
    [
      "sigma electron density of C – H bond in acetylene is nearer to carbon, which has 50% s-character",
      "acetylene has only open hydrogen in each carbon",
      "acetylene contains least number of hydrogens among the possible hydrocarbons having two carbons",
      "Acetylene belongs to the class of alkynes with molecular formula, $\\mathrm{C}_{n}\\mathrm{H}_{2n-2}$."
    ],
    1,
    "AIPMT 1989 · Properties And Preparation Of Alkynes",
    "The carbon of $\\equiv \\mathrm{C}-\\mathrm{H}$ is $sp$ hybridised (50% s-character), so it is more electronegative than an $sp^{2}$ or $sp^{3}$ carbon.\nThe C–H bonding pair is held closer to carbon, so H can be removed as $\\mathrm{H}^{+}$; the acetylide ion formed is stable because its lone pair lies in an $sp$ orbital close to the nucleus.\nThe other statements do not explain acidity: ethene and ethane, with $sp^{2}$ and $sp^{3}$ carbons, are not acidic."
  ],
  [
    "Which is the most suitable reagent among the following to distinguish compound (3) from rest of the compounds?\n(1) $\\mathrm{CH}_{3}-\\mathrm{C}\\equiv \\mathrm{C}-\\mathrm{CH}_{3}$\n(2) $\\mathrm{CH}_{3}-\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{3}$\n(3) $\\mathrm{CH}_{3}-\\mathrm{CH}_{2}\\ \\mathrm{C}\\equiv \\mathrm{CH}$\n(4) $\\mathrm{CH}_{3}-\\mathrm{CH}\\ =\\mathrm{CH}_{2}$",
    [
      "Bromine in carbon tetrachloride",
      "Bromine in acetic acid",
      "Alk. $\\mathrm{KMnO}_{4}$",
      "Ammoniacal silver nitrate."
    ],
    4,
    "AIPMT 1989 · Reaction Of Alkynes",
    "Compound (3), but-1-yne, is a terminal alkyne and has an acidic $\\equiv \\mathrm{C}-\\mathrm{H}$.\nWith ammoniacal $\\mathrm{AgNO}_{3}$ it gives a white precipitate of silver butynide: $\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{C}\\equiv \\mathrm{CH}\\ \\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{C}\\equiv \\mathrm{CAg}\\ \\downarrow$\nBut-2-yne (no $\\equiv \\mathrm{C}-\\mathrm{H}$), butane and propene give no precipitate.\n$\\mathrm{Br}_{2}$ (in $\\mathrm{CCl}_{4}$ or acetic acid) and alkaline $\\mathrm{KMnO}_{4}$ are decolourised by (1), (3) and (4) alike, so they cannot single out (3)."
  ]
];

export const chem13Pyqs: Question[] = buildChapterPyqs('chem-ch13', RAW_PYQS);
