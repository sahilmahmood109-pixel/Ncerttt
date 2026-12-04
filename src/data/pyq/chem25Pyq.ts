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
    "The pair of molecules that are metamers among the following is :",
    [
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}$ and $\\mathrm{CH}_{3}-\\mathrm{CH}\\ (\\mathrm{OH}\\ )-\\mathrm{CH}_{3}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{3}$ and $(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{CHCH}_{2}\\ \\mathrm{CH}_{3}$",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosftxd9/dc8ff606-2c8d-4323-a255-4e63bc087c7e/740dedd0-4866-11f1-9a9b-01b18b992690/file-jaoe38c1mosftxda.png]]",
      "$\\mathrm{CH}_{3}\\mathrm{OCH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{3}\\ \\text{ and }\\ \\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{OCH}_{2}\\ \\mathrm{CH}_{3}$"
    ],
    4,
    "NEET 2026 · Properties Preparation And Uses Of Ethers",
    "Metamerism arises due to different alkyl chains on either side of the functional group in the molecule pair of molecules $\\mathrm{CH}_{3}\\mathrm{OCH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{3}$ and $\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{OCH}_{2}\\ \\mathrm{CH}_{3}$ are metamers of each other."
  ],
  [
    "$\\text{ Match List I with List II: }$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg1ekw/db700158-ceb8-430b-b015-a87e8e0536de/4403b100-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg1ekx.png]]\nChoose the correct answer from the options given below :",
    [
      "A-II, B-III, C-I, D-IV",
      "A-II, B-III, C-IV, D-I",
      "A-II, B-IV, C-III, D-I",
      "A-I, B-III, C-IV, D-II"
    ],
    2,
    "NEET 2026 · Properties Preparation And Uses Of Alcohols",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg15ng/23301d86-08c9-46c4-81ae-9f0de0296b7a/3d1df1c0-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg15nh.png]]\n\n$\\text{ }B.\\mathrm{CH}_{3}\\mathrm{COOH}\\ \\overset{\\text{ (i) }\\mathrm{CH}_{3}\\ \\mathrm{OH}\\ ,\\mathrm{H}^{+}}{\\underset{\\text{ (ii) }\\mathrm{H}_{2}\\ \\text{, catalyst }}{\\rightarrow \\leftarrow }}\\ \\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}$\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg1681/2ce3c63f-a9cc-4e45-bee9-a7d6fc22882a/3d8f0310-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg1682.png]]\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg16hj/6944e419-7e6b-4178-af91-d081e264de62/3dc33270-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg16hk.png]]"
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
    "Identify D in the following sequence of reactions:\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly0saejv/d3c97a02-bda4-4f36-b6dc-447d265e0b52/99ca0fb0-3673-11ef-bd34-d351820baf6f/file-jaoe38c1ly0saejw.png]]",
    [
      "n-propyl alcohol",
      "isopropyl alcohol",
      "propanal",
      "propionic acid"
    ],
    1,
    "NEET 2024 (Re-Examination) · Properties Preparation And Uses Of Alcohols",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly0sb99f/0778c250-a7c8-430e-ad77-fb9fbb127fba/b1830f30-3673-11ef-bd34-d351820baf6f/file-jaoe38c1ly0sb99g.png]]"
  ],
  [
    "Which one of the following alcohols reacts instantaneously with Lucas reagent?",
    [
      "$\\mathrm{CH}_{3}-\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ \\mathrm{OH}$",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvw1yzsv/fbb0226d-2f4f-45b8-809e-5c9eb9f26169/1dc7dde0-0c41-11ef-b4c0-ef0d845e519a/file-1lvw1yzsw.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvw1zddc/efdd748a-6d6b-4e27-a807-dd19349538de/28434700-0c41-11ef-b4c0-ef0d845e519a/file-1lvw1zddd.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvw1znyk/c82dfe50-8040-47f3-bc57-8b42e747d439/307164c0-0c41-11ef-b4c0-ef0d845e519a/file-1lvw1znyl.png]]"
    ],
    4,
    "NEET 2024 · Properties Preparation And Uses Of Alcohols",
    "Tertiary alcohols react instantaneously with Lucas reagent and give immediate turbidity. In case of tertiary alcohols, they form halides easily with Lucas reagent (conc. $\\mathrm{HCl}$ and $\\mathrm{ZnCl}_{2}$)"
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
    "Major products A and B formed in the following reaction sequence, are\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lvxapu83/ed4839f6-6a88-47a0-92f0-1c75378283c0/1a01e1b0-0cf0-11ef-8fd9-4fe7827a9d5a/file-1lvxapu8c.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvxaqcog/006f6b29-69b4-4591-a818-41e322944158/28421b00-0cf0-11ef-8fd9-4fe7827a9d5a/file-1lvxaqcoh.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvxaqs3q/f29ffb93-2a60-45e6-b88e-b7344704e497/342c5660-0cf0-11ef-8fd9-4fe7827a9d5a/file-1lvxaqs3r.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvxarauy/29ea17e9-69b1-4be3-89e1-1e091f6e71ea/42a971a0-0cf0-11ef-8fd9-4fe7827a9d5a/file-1lvxarauz.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvxaua11/a425cdd3-9cc5-4c97-9c77-9b73c2d007d8/95728750-0cf0-11ef-8fd9-4fe7827a9d5a/file-1lvxaua12.png]]"
    ],
    1,
    "NEET 2024 · Properties Preparation And Uses Of Phenols",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1lvxav1yg/f764928d-8f10-4d50-b22e-448d1eb47849/ab057280-0cf0-11ef-8fd9-4fe7827a9d5a/file-1lvxav1yh.png]]"
  ],
  [
    "Consider the following reaction and identify the product (P).\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lho6x7qo/44baefb6-9795-4815-9209-20be8783ea16/2d710700-f2c3-11ed-809d-67228f56bb79/file-1lho6x7qp.png]]",
    [
      "$\\mathrm{CH}_{3}\\mathrm{CH}\\ =\\mathrm{CH}\\ -\\mathrm{CH}_{3}$",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lho6xzlv/0fd9a5cc-84c7-4889-a7fd-5a1eeeb0527c/42f7bd30-f2c3-11ed-809d-67228f56bb79/file-1lho6xzlw.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lho6yo5b/0b938985-170b-460a-8304-bdc82a18ca1c/55eccc00-f2c3-11ed-809d-67228f56bb79/file-1lho6yo5c.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lho6z89l/24c2aee7-646d-4cc9-9d97-94424ec097ad/65773890-f2c3-11ed-809d-67228f56bb79/file-1lho6z89m.png]]"
    ],
    4,
    "NEET 2023 · Properties Preparation And Uses Of Alcohols",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1lho7034x/8d6181f9-9345-4c4c-b809-7d460cefd1bc/7d4ff510-f2c3-11ed-809d-67228f56bb79/file-1lho7034y.png]]"
  ],
  [
    "Consider the following reaction\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lhu5x2h3/5626a7a0-052a-48d3-9fef-6c69c73f601f/f4240d70-f60b-11ed-9fa4-ad2c1361782f/file-1lhu5x2h4.png]]\n\nIdentify products A and B :-",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu5xgds/ad7e9d31-b64a-4fa8-a349-2ab33d3b4aaf/fee27300-f60b-11ed-9fa4-ad2c1361782f/file-1lhu5xgdt.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu5xqt2/8a6fe1c9-7570-42e6-9055-eb46c67914e3/06f01070-f60c-11ed-9fa4-ad2c1361782f/file-1lhu5xqt3.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu5y1w4/91e3cd68-a8ed-4de5-8044-e5dda63f97ff/0f7ffd40-f60c-11ed-9fa4-ad2c1361782f/file-1lhu5y1w5.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu5ycb9/30c03cf9-dfe5-4804-b21e-b32c1f3126bf/178cb050-f60c-11ed-9fa4-ad2c1361782f/file-1lhu5ycba.png]]"
    ],
    2,
    "NEET 2023 · Properties Preparation And Uses Of Ethers",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu5yowg/d2ae0161-2873-482f-9ed3-96f77de940b9/21462900-f60c-11ed-9fa4-ad2c1361782f/file-1lhu5yowh.png]]"
  ],
  [
    "Which amongst the following will be most readily dehydrated under acidic conditions?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu63nwh/93f7d3f5-a650-4289-95c7-5a9a7e9b1292/ab8c4310-f60c-11ed-9fa4-ad2c1361782f/file-1lhu63nwi.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu63y2v/bfe7fa39-f557-4e6e-b53f-00ee71e293de/b368e570-f60c-11ed-9fa4-ad2c1361782f/file-1lhu63y2w.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu64bov/f243c8f9-0b4f-461b-81e3-89f52a6a73b8/bdec8bf0-f60c-11ed-9fa4-ad2c1361782f/file-1lhu64bow.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu64mjt/21056862-2ac7-4598-a7d7-808ef591d56a/c65038a0-f60c-11ed-9fa4-ad2c1361782f/file-1lhu64mju.png]]"
    ],
    1,
    "NEET 2023 · Properties Preparation And Uses Of Alcohols",
    "Due to presence of conjugation in product.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lhu63dxv/559eafc9-8a69-42af-8bde-0319bb52604b/a3da5a30-f60c-11ed-9fa4-ad2c1361782f/file-1lhu63dxw.png]]"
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
    "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl4cy52/ea79beb6-194f-488b-b702-5ee6eddc4a19/f01ed760-a1e1-11ed-86df-09b64f1bed76/file-1ldl4cy53.png]]\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1ldl4dgh0/368e26ef-e0d9-4a51-96d1-2d38075ce1c7/fe482d50-a1e1-11ed-86df-09b64f1bed76/file-1ldl4dgh1.png]]"
  ],
  [
    "Which one of the following reaction sequence is incorrect method to prepare phenol?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl535fx/2248d76a-58c3-4c68-b13a-33dd8695a656/c8cc96e0-a1e4-11ed-86df-09b64f1bed76/file-1ldl535fy.png]]",
      "Aniline, NaNO[[SUB:2]] + HCl, H[[SUB:2]]O, heating",
      "Cumene, O[[SUB:2]], H[[SUB:3]]O[[SUP:+]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl52b9r/39630194-ff21-4567-bee2-1175c1dd87c7/b17df1f0-a1e4-11ed-86df-09b64f1bed76/file-1ldl52b9s.png]]"
    ],
    4,
    "NEET 2022 Phase 2 · Properties Preparation And Uses Of Phenols",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl54b8w/e5e41963-4b6e-4137-b1f6-09228b2277b5/e9177f00-a1e4-11ed-86df-09b64f1bed76/file-1ldl54b8x.png]]\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1ldl55122/7c2a46bb-73f8-4d54-a6c7-6b84b8e27851/fd078fa0-a1e4-11ed-86df-09b64f1bed76/file-1ldl55123.png]]\n\nAt STP condition substitution at sp[[SUP:2]] carbon atom is not feasible."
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
    "[[IMG:https://app-content.cdn.examgoal.net/image/1l67lb0om/d1073fc5-bba9-4412-a443-de5ca638f5c1/b8eb0d60-0fdb-11ed-9c4d-73052477100a/file-1l67lb0on.png]]\n\n$\\bullet$ Nitro group has electron withdrawing tendency. It can withdraw electrons both by $-$I effect and $-$R effect. Thus the acidic strength of monosubstituted nitrophenol is higher than phenol.\n$\\bullet$ Nitro group present at o- and p-positions will have strong $-$R effect while nitro group present at m-position will influence only $-$I effect hence acidity or o/p isomer will be more meta isomer."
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
    "Which of the following substituted phenols is the strongest acid ?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil8238/d02e6b50-7227-4198-8707-9fc7ed00f391/37d56540-cd91-11f1-8742-bb11dc653829/file-6y3zli1mvil8239.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil89hr/8f973260-d65a-45fc-abbd-deba89fcb699/3d8d79f0-cd91-11f1-8742-bb11dc653829/file-6y3zli1mvil89hs.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil8hxe/50980727-793f-4bb4-9b28-36060833677a/44116a20-cd91-11f1-9134-b3e96126f840/file-6y3zli1mvil8hxf.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil8oen/e4795571-c7cd-4eed-b5dc-83dc42c5ad27/4912b1f0-cd91-11f1-9134-b3e96126f840/file-6y3zli1mvil8oeo.png]]"
    ],
    2,
    "NEET 2020 Phase 2 · Properties Preparation And Uses Of Phenols",
    "A group that withdraws electrons stabilises the phenoxide ion and increases acidity; an electron-releasing group does the opposite.\n$-\\mathrm{NO}_{2}$ at the para position withdraws electrons by $-I$ and $-R$ effects and delocalises the negative charge of the phenoxide ion, so p-nitrophenol is the strongest acid.\n$-\\mathrm{CH}_{3}$, $-\\mathrm{C}_{2}\\ \\mathrm{H}_{5}$ (+I, hyperconjugation) and $-\\mathrm{OCH}_{3}$ (+R) release electrons, so these phenols are even weaker acids than phenol."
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
    "Anisole on cleavage with HI gives :",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixcbunz/3220c737-b3e1-4da6-9f65-becd0b2c171e/cdb518f0-42df-11eb-a18d-7b008893a728/file-1kixcbuo0-320w.jpeg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixcdm0s/c6ccec24-80a6-4296-a0f5-b546cfec041e/fea5efc0-42df-11eb-a18d-7b008893a728/file-1kixcdm0t-320w.jpeg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixcfd82/9aa816fa-d01b-496e-9041-45e842ca50a3/2f786920-42e0-11eb-a18d-7b008893a728/file-1kixcfd83-320w.jpeg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixch4cx/f6d8741c-8e17-4e59-82d2-abb2461112ef/603d9c10-42e0-11eb-a18d-7b008893a728/file-1kixch4cy-500w.jpeg]]"
    ],
    4,
    "NEET 2020 Phase 1 · Properties Preparation And Uses Of Ethers",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixckej4/8f447aa3-980d-4e36-8615-8c9e7ef4dafe/bb86c010-42e0-11eb-a18d-7b008893a728/file-1kixckej5-1040w.jpeg]]"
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
    "The structure of intermediate A in the following reaction, is :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9oz5osq/d2836780-9bfa-4535-bead-152fc96d434b/140902a0-8c18-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9oz5osr-500w.jpg]]",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9ozt8u8/025c5d0b-71b2-46d6-8bfa-2212491ff2a3/a3209000-8c1a-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9ozt8u9-339w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9oztupf/de7b3de1-31e4-4394-962c-f08d29df54f7/b404c030-8c1a-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9oztupg-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9ozuj4p/db7452c9-77ed-49de-9c4c-5ff60d866f41/c6e2c490-8c1a-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9ozuj4q-412w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9ozv48t/77794deb-1653-4790-bb2e-2d0854716d21/d73255e0-8c1a-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9ozv48u-320w.jpg]]"
    ],
    2,
    "NEET 2019 · Properties Preparation And Uses Of Alcohols",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9ozxqeh/4593ffa2-4fc9-477b-9061-abaa9f00a926/1fee54a0-8c1b-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9ozxqei-470w.jpg]]"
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
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka17773q/d98f5f19-28ab-499d-9771-4a5d2498351e/eecfa560-92d0-11ea-aedc-f1c8d8e0194b/file-1qpqahkka17773r-320w.png]]"
  ],
  [
    "In the reaction,\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka17jdj5/9fb8c45d-f0d2-4e8b-a2c1-52f347e40e9a/417c8b10-92d2-11ea-aedc-f1c8d8e0194b/file-1qpqahkka17jdj6-500w.png]]\n\nthe electrophile involved is",
    [
      "dichloromethyl cation ($C^{+}$HCl[[SUB:2]])",
      "formyl cation ($C^{+}$HO)",
      "dichloromethyl anion ($\\bar{C}$HCl[[SUB:2]])",
      "dichlorocarbene (:CCl[[SUB:2]])"
    ],
    4,
    "NEET 2018 · Properties Preparation And Uses Of Phenols",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka17vg7v/9bd04cdb-cb40-41d0-a240-3a7e662783e7/91458ab0-92d3-11ea-aedc-f1c8d8e0194b/file-1qpqahkka17vg7w-320w.png]]"
  ],
  [
    "Compound A, C[[SUB:8]]H[[SUB:10]]O, is found to react with\nNaOI (produced by reacting Y with NaOH) and\nyields a yellow precipitate with characteristic\nsmell. A and Y are respectively",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka17zfz5/2f64263b-db15-44eb-8f49-c25a30ce3e19/00523110-92d4-11ea-aedc-f1c8d8e0194b/file-1qpqahkka17zfz6-320w.png]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka180827/2c8a18b0-3f13-4c44-82e6-5cc4b3addb3d/160415f0-92d4-11ea-aedc-f1c8d8e0194b/file-1qpqahkka180828-320w.png]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka1821kt/5a2ec8d0-9fd8-4647-9b54-a1e60819f3ba/48a052d0-92d4-11ea-aedc-f1c8d8e0194b/file-1qpqahkka1821ku-320w.png]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka183hch/7a0713a5-4113-4f9e-bc82-014d2b48c64d/709dc010-92d4-11ea-aedc-f1c8d8e0194b/file-1qpqahkka183hci-320w.png]]"
    ],
    3,
    "NEET 2018 · Properties Preparation And Uses Of Phenols",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka187gtl/5bf55d3e-9df4-46f5-804a-8df438e17cc3/df728d90-92d4-11ea-aedc-f1c8d8e0194b/file-1qpqahkka187gtm-500w.png]]"
  ],
  [
    "Identify the major products P, Q and R in the\nfollowing sequence of reactions :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9vrwn/6a86937f-f17f-48d9-8fc6-80f1b8827066/683a5170-d631-11f1-ac00-bf8977ce7098/file-6y3zli1mvy9vrwo.png]]",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka18jpj5/5620d974-d95b-45be-a06d-45e24a369004/33e2a710-92d6-11ea-aedc-f1c8d8e0194b/file-1qpqahkka18jpj6-320w.png]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka18o25h/75de9cf4-4e3d-49c8-beb8-3cfb1729bed9/acdef150-92d6-11ea-aedc-f1c8d8e0194b/file-1qpqahkka18o25i-468w.png]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka18qfct/6eb1041e-3277-47fc-b1d5-d333fd56e120/eeb04ed0-92d6-11ea-aedc-f1c8d8e0194b/file-1qpqahkka18qfcu-320w.png]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka18svie/06e4bd26-0e46-485d-b579-433fffdd0b0d/32c95260-92d7-11ea-aedc-f1c8d8e0194b/file-1qpqahkka18svif-320w.png]]"
    ],
    4,
    "NEET 2018 · Properties Preparation And Uses Of Phenols",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka18vynl/35895513-530e-4918-9e23-9f5cc24c13f3/88a48a10-92d7-11ea-aedc-f1c8d8e0194b/file-1qpqahkka18vynm-445w.png]]"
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
    "In case of phenyl methyl ether, methyl\nphenyl oxonium ion\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4fdfqsa/b79d70a4-a2cc-41f4-bc47-182aa18f0e16/0014dba0-23d3-11ea-9e2f-733b46d80788/file-7khtfk4fdfqsb-274w.jpg]]\n\nis formed\nby protonation of ether. The O—CH[[SUB:3]]\nbond is weaker\nthan O—C[[SUB:6]]H[[SUB:5]]\nbond as O—C[[SUB:6]]H[[SUB:5]]\nhas partial double\nbond character. Therefore, the attack by I–\nion breaks\nO—CH[[SUB:3]]\nbond to form CH[[SUB:3]]I.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4fe4t0s/2133984b-5438-494e-8cd8-e6dbd6afaf4e/b90992c0-23d5-11ea-9e2f-733b46d80788/file-7khtfk4fe4t0t-320w.jpg]]"
  ],
  [
    "Which one is the most acidic compound?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4ffbzlb/bd47340a-41cb-4b8b-88d1-42cc28c4b56f/69e7e7f0-23da-11ea-9e2f-733b46d80788/file-7khtfk4ffbzlc-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4ffka2r/d3800695-733a-4890-b003-e7b90f171ef8/507a6530-23db-11ea-9e2f-733b46d80788/file-7khtfk4ffka2s-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4ffrisd/06ae2f53-ea58-45c1-9fa0-79d66ec68426/19df18d0-23dc-11ea-9e2f-733b46d80788/file-7khtfk4ffrise-487w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4ffuzep/c5f7fe25-0afd-41cc-ba00-b4efc8f0bc32/7a236a20-23dc-11ea-9e2f-733b46d80788/file-7khtfk4ffuzeq-320w.jpg]]"
    ],
    3,
    "NEET 2017 · Properties Preparation And Uses Of Phenols",
    "Electron withdrawing group at o and\np-position w.r.t. OH group of phenol, increase the\nacidic strength.\n\nPicric acid (2, 4, 6-trinitrophenol) is extremely more\nacidic among the given compounds due to the\npresence of three strong electron withdrawing\ngroups ( NO[[SUB:2]] group) at ortho and para-positions."
  ],
  [
    "The reaction\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8jyw91m/51c1d25c-7e23-4920-a7de-8f97047fd87b/eaf542a0-758a-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8jyw91n-860w.jpg]]\n\ncan be classified as",
    [
      "dehydration reaction",
      "Williamson alcohol synthesis reaction",
      "Williamson ether synthesis reaction",
      "alcohol formation reaction."
    ],
    3,
    "NEET 2016 Phase 1 · Properties Preparation And Uses Of Ethers",
    "The treatment of sodium alkoxide with a suitable alkyl halide to form an ether is called as Williamson ether synthesis reaction."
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
    "This is Reimer–Tiemann reaction.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4fg2pwr/0a536379-c5e1-4935-9c28-74de086c6866/514607b0-23dd-11ea-9e2f-733b46d80788/file-7khtfk4fg2pws-320w.jpg]]"
  ],
  [
    "Which of the following reaction(s) can be used for the preparation of alkyl halides?\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8jwj9xx/4e5cab0b-e4c4-483b-9883-f9326d115388/afdfc450-7581-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8jwj9xy-500w.jpg]]",
    [
      "(I) and (II) only",
      "(IV) only",
      "(III) and (IV) only",
      "(I), (III) and (IV) only"
    ],
    4,
    "AIPMT 2015 · Properties Preparation And Uses Of Alcohols",
    "Lucas reagent [HCl + ZnCl[[SUB:2]]] can be used for\n\n1[[SUP:o]] / 2[[SUP:o]] / 3[[SUP:o]]-alcohol but if ZnCl[[SUB:2]] is absent then\nonly 3[[SUP:o]] alcohol can be used because it is most\nreactive due to 3[[SUP:o]] carbocation."
  ],
  [
    "The reaction,\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8jyqr76/a0904e96-675e-425e-8139-843e0d337761/52208120-758a-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8jyqr77-860w.jpg]]\n\nis called",
    [
      "Etard reaction",
      "Gattermann-Koch reaction",
      "Williamson synthesis",
      "Williamson continuous etherification process"
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Properties Preparation And Uses Of Ethers",
    "Williamson synthesis is the best method for the preparation of ethers."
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
    "Phenols react with alkyl halides in alkaline\nmedium to form ethers. Therefore,\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4fgczvu/8adc4dff-5f5f-4659-8347-ebad984eb57a/6f11f0a0-23de-11ea-9e2f-733b46d80788/file-7khtfk4fgczvv-500w.jpg]]"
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
    "Acid reacts with sodium hydrogen carbonate\nas follows :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4fgkv48/8672efb6-cf5e-496a-9786-bcf0a97f8a95/49dc6080-23df-11ea-9e2f-733b46d80788/file-7khtfk4fgkv49-500w.jpg]]\n\nAmong all the given options ortho-nitrophenol is\nweaker acid than HCO[[SUB:3]] hence, it does not react\nwith NaHCO[[SUB:3]]."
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
    "The iodoform test is positive for alcohols\n\nwith formula R — CHOH — CH[[SUB:3]]\n.\n\nAmong C[[SUB:6]]H[[SUB:14]]O\nisomers, the ones with positive iodoform test are:\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4fgsihw/225f4766-137d-4d8f-b4e0-ca9daaf63baf/1e95c640-23e0-11ea-9e2f-733b46d80788/file-7khtfk4fgsihx-500w.jpg]]"
  ],
  [
    "Phenol is distilled with Zn dust followed by Friedel-Crafts alkylation with propyl chloride in the presence of $\\mathrm{AlCl}_{3}$ to give a compound (B). (B) is oxidised in the presence of air to form the compound (C). The structural formula of (C) is",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvin2m3d/af90868c-40c4-48ba-ae47-22c7c3da15f3/72b05d80-cd98-11f1-ad85-93d8688d4aa8/file-6y3zli1mvin2m3e.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvin2q96/337af931-f887-4793-a530-dc1891540078/75e76ca0-cd98-11f1-ad85-93d8688d4aa8/file-6y3zli1mvin2q97.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvin2tsv/4ab4860f-c2c4-41c3-ad3a-4c9aa19d5c26/78a4def0-cd98-11f1-ad85-93d8688d4aa8/file-6y3zli1mvin2tsw.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvin2xwi/8590daa6-c657-40ba-bd9b-f0a7c67be5a6/7bcfe020-cd98-11f1-ad85-93d8688d4aa8/file-6y3zli1mvin2xwj.png]]"
    ],
    2,
    "NEET 2013 (Karnataka) · Properties Preparation And Uses Of Phenols",
    "Distillation with zinc dust reduces phenol to benzene: $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{OH}\\ +\\mathrm{Zn}\\ \\rightarrow \\ \\mathrm{C}_{6}\\ \\mathrm{H}_{6}\\ +\\mathrm{ZnO}$.\nIn the Friedel-Crafts alkylation the n-propyl carbocation rearranges by a hydride shift to the more stable isopropyl carbocation: $\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}^{+}\\ \\rightarrow \\ (\\mathrm{CH}_{3}\\ )_{2}\\mathrm{CH}^{+}$.\nSo (B) is isopropylbenzene (cumene), $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}\\ (\\mathrm{CH}_{3}\\ )_{2}$.\nCumene is oxidised by air at its tertiary benzylic C–H: $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}\\ (\\mathrm{CH}_{3}\\ )_{2}+\\mathrm{O}_{2}\\ \\rightarrow \\ \\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{C}(\\mathrm{CH}_{3}\\ )_{2}-\\mathrm{O}-\\mathrm{O}-\\mathrm{H}$.\n(C) is cumene hydroperoxide; the ring carries no OH and no COOH group."
  ],
  [
    "Among the following ethers, which one will produce methyl alcohol on treatment with hot concentrated HI?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8jvzvwc/732aaccb-2e32-4f29-8bcc-7f4ea994920b/94a6d7c0-757f-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8jvzvwd-495w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8jw1vkp/2a299ce3-1379-4a01-8829-03463edaebba/cc053090-757f-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8jw1vkq-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8jw48gs/b4cb61b3-4ab7-445d-a453-6159af466b73/0d98c1c0-7580-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8jw48gt-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8jw5utb/484cc1b5-5895-4b3b-87d1-783e786b452c/3aab4cf0-7580-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8jw5utc-320w.jpg]]"
    ],
    1,
    "NEET 2013 · Properties Preparation And Uses Of Ethers",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8jwfrjf/b3f6a5c4-7963-46a4-b413-7ace3a0e24fb/4e3b1fb0-7581-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8jwfrjg-320w.png]]"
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
    "In the following sequence of reactions\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8jvmf0h/1177fac0-b904-40e9-ab49-554bc543ea6d/1e16ef10-757e-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8jvmf0i-680w.jpg]]\n\nthe end product (C) is",
    [
      "acetone",
      "methane",
      "acetaldehyde",
      "ethyl alcohol"
    ],
    4,
    "AIPMT 2012 Prelims · Properties Preparation And Uses Of Alcohols",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8jvweo7/7fcdd3b2-1a39-4cfb-8091-6cc521d28582/33eae570-757f-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8jvweo8-500w.jpg]]"
  ],
  [
    "In the following reactions,\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9k4rf/24cddfc6-54c4-475f-8d42-7dd8f268b5e1/2472beb0-d630-11f1-a59d-f97ee908d368/file-6y3zli1mvy9k4rg.png]]\n\nthe major products (A) and (C) are respectively",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j9vo3x/3e271498-4de7-473a-ac86-cec583a2da9e/168e87d0-7529-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j9vo3y-860w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j9y6ry/cfc7b9e8-f17e-4010-a53d-246a36593c2c/5c9885f0-7529-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j9y6rz-860w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8ja0s5v/60f7e989-bf25-444b-be5f-a64adfffce15/a4bc1540-7529-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8ja0s5w-860w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8ja35n8/ffdf5fdc-2bd4-4df7-9627-a3415c55c182/e6c46140-7529-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8ja35n9-860w.jpg]]"
    ],
    2,
    "AIPMT 2011 Prelims · Properties Preparation And Uses Of Alcohols",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8jaaqqe/4e1a799d-e84b-4349-9a42-c061808e5488/b9b89760-752a-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8jaaqqf-475w.png]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8jabo81/c2d8ee86-dda4-4b15-9193-4de8a1829208/d3975d10-752a-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8jabo82-462w.png]]"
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
    "Glycerol when treated with excess HI\nproduces 2–iodopropane.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4i5vlja/12a583e5-9e24-4d04-af3a-03db800b683c/c9e32660-255b-11ea-9e2f-733b46d80788/file-7khtfk4i5vljb-320w.jpg]]"
  ],
  [
    "Following compounds are given\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4i62qas/bfaeb91d-ea9e-4496-9381-566b449a5e4f/903b3640-255c-11ea-9e2f-733b46d80788/file-7khtfk4i62qat-680w.jpg]]\n\nWhich of the above compound(s), on being warmed with iodine solution and NaOH, will give iodoform?",
    [
      "(i), (iii) and (iv)",
      "Only (ii)",
      "(i), (ii) and (iii)",
      "(i) and (ii)"
    ],
    3,
    "AIPMT 2010 Mains · Properties Preparation And Uses Of Alcohols",
    "The iodoform test is exhibited by ethyl\nalcohol, acetaldehyde, acetone, methyl ketones,\nthose alcohols which possess\nCH[[SUB:3]]CH(OH)— group,\nacetophenone, $\\alpha$-hydroxypropionic acid, keto acid,\n2-aminoalkanes, etc."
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
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4i6dq5b/56902971-9617-4bbf-a5c9-f673df2cc7ed/c203b2f0-255d-11ea-9e2f-733b46d80788/file-7khtfk4i6dq5c-500w.jpg]]"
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
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j99gql/a9f3ec86-b65f-4706-8898-022af62ecac5/ad0fead0-7526-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j99gqm-426w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j9brbq/ffbff9f3-d9ca-4571-899b-2c6372d025d2/ecdc0270-7526-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j9brbr-344w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j9e1lw/83600a92-017c-41c3-9019-09f2fe581d4d/2c6bad50-7527-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j9e1lx-338w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j9fhzu/bd3d8a59-84a0-4f54-9965-f2a878aea190/54e353a0-7527-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j9fhzv-464w.jpg]]"
    ],
    2,
    "AIPMT 2010 Prelims · Properties Preparation And Uses Of Phenols",
    "Phenol is most acidic among the given options. In phenol, the electron withdrawing phenyl ring polarises the O-H bond thereby facilitating the release of H[[SUP:+]].\n\nIn option (A) the -I effect of phenyl ring is diminished by -CH[[SUB:2]] group.\n\nMoreover, the phenolate ion is stabilised by resonance."
  ],
  [
    "Consider the following reaction :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j8t4dk/2502d40c-4582-49ad-bc1c-4fc23807139e/e6913590-7524-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j8t4dl-860w.jpg]]\n\nthe product Z is",
    [
      "benzaldehyde",
      "benzoic acid",
      "benzene",
      "toluene"
    ],
    2,
    "AIPMT 2009 · Properties Preparation And Uses Of Phenols",
    "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9p1m7/8e8ed13f-5d9d-42dc-bc25-3981aacfd0fa/ad107ff0-d630-11f1-a59d-f97ee908d368/file-6y3zli1mvy9p1m8.png]]"
  ],
  [
    "HOCH[[SUB:2]]CH[[SUB:2]]OH on heating with periodic acid gives",
    [
      "2HCOOH",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j8xn6z/0483c72a-abb8-439b-8fbe-e082a859cf2b/6456c7b0-7525-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j8xn70-214w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j8z982/2fa5fcb3-2f5e-4ea4-8a48-167208a4462b/912a7520-7525-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j8z983-327w.jpg]]",
      "2CO[[SUB:2]]"
    ],
    3,
    "AIPMT 2009 · Properties Preparation And Uses Of Alcohols",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j92b4o/9aa5be0d-9631-4060-99a3-90f8bf0008b7/e610c580-7525-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j92b4p-446w.png]]"
  ],
  [
    "Consider the following reaction :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j8o37q/c0ec514a-75a9-4d71-9a6c-243628f44c77/5a9f8e60-7524-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j8o37r-1040w.jpg]]\n\nthe product Z is",
    [
      "CH[[SUB:3]]CH[[SUB:2]] $-$ O $-$ CH[[SUB:2]] $-$ CH[[SUB:3]]",
      "CH[[SUB:3]] $-$ CH[[SUB:2]] $-$ O $-$ SO[[SUB:3]]H",
      "CH[[SUB:3]]CH[[SUB:2]]OH",
      "CH[[SUB:2]]$=$CH[[SUB:2]]"
    ],
    3,
    "AIPMT 2009 · Properties Preparation And Uses Of Alcohols",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j955k9/6747a14f-cf32-4ffb-8e2b-a4b4ff4ff949/35314590-7526-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j955ka-500w.png]]"
  ],
  [
    "In the reaction :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j5945g/95839474-a60b-43f3-b60f-8bc8dd9c4e3d/fed28040-7516-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j5945h-680w.jpg]]\n\nWhich of the following compounds will be formed?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j5bd85/3407c009-2a77-4ec0-a300-4eca8c3ea24e/3d735e50-7517-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j5bd86-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j5g1ux/2b403942-ba51-4201-abc5-2eee5cf969ce/bfb72590-7517-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j5g1uy-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j5ipui/c6fae0e8-ef96-400c-bf6c-50dc1e37c4a3/09dd3ba0-7518-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j5ipuj-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j8f54q/e0767633-3400-46a6-8c26-996b33c38032/61d251a0-7523-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j8f54r-500w.jpg]]"
    ],
    3,
    "AIPMT 2007 · Properties Preparation And Uses Of Ethers",
    "In the cleavage of mixed ethers with two different alkyl groups, the alcohol and alkyl iodide that form depend on the nature of alkyl group. When primary or secondary alkyl groups are present, it is the lower alkyl group that forms alkyl iodide therefore\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j8jyp4/ef65dd87-2fdf-4b62-abcf-49b6ecbd73eb/e7e5be80-7523-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j8jyp5-320w.png]]"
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
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4i6ksnu/b8b86096-e4be-4654-b4c0-d81b1a9ee05b/869ef7a0-255e-11ea-9e2f-733b46d80788/file-7khtfk4i6ksnv-680w.jpg]]"
  ],
  [
    "The major organic product in the reaction is\n\nCH[[SUB:3]] $-$ O $-$ CH(CH[[SUB:3]])[[SUB:2]] + HI $\\rightarrow$ products",
    [
      "CH[[SUB:3]]I + (CH[[SUB:3]])[[SUB:2]]CHOH",
      "CH[[SUB:3]]OH + (CH[[SUB:3]])[[SUB:2]]CHI",
      "ICH[[SUB:2]]OCH(CH[[SUB:3]])[[SUB:2]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j4t7ov/e1fa652e-118d-41c0-83e5-1a2d5355154b/449c5300-7515-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j4t7ow-332w.jpg]]"
    ],
    1,
    "AIPMT 2006 · Properties Preparation And Uses Of Ethers",
    "In case of unsymmetric ethers when treated with HI then I[[SUP:–]] attaches to smaller and less complex alkyl group as it follows S[[SUB:N]]2 mechanism\n\nCH[[SUB:3]] $-$ O $-$ CH(CH[[SUB:3]])[[SUB:2]] + HI $\\rightarrow$ CH[[SUB:3]]I + (CH[[SUB:3]])[[SUB:2]]CHOH"
  ],
  [
    "Which one of the following compounds is most acidic?",
    [
      "Cl $-$ CH[[SUB:2]] $-$ CH[[SUB:2]] $-$ OH",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j47s59/cefbf4b8-9de6-4ab0-afef-f2eeda0cf784/f09c2ed0-7512-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j47s5a-399w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j49vbu/451e8dce-0086-4ad8-8aef-54f96f40a690/2ab00ab0-7513-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j49vbv-478w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8j4c0ot/5e9fe2a0-825e-458d-8d69-d04201fb3fde/667232d0-7513-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8j4c0ou-463w.jpg]]"
    ],
    3,
    "AIPMT 2005 · Properties Preparation And Uses Of Alcohols",
    "Phenols are more acidic than alcohols as they are resonance stabilised whereas alcohols are not.\n\nFurther –NO[[SUB:2]] is an electron withdrawing group which increases acidic character and facilitates release of proton, whereas –CH[[SUB:3]] is an electron donating group which decreases acidic character, thus removal of H[[SUP:+]] becomes difficult."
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
    "n-propyl alcohol on oxidation with K[[SUB:2]]Cr[[SUB:2]]O[[SUB:7]] gives\nan aldehyde which on further oxidation gives an\nacid.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4i8a8uc/2fae614a-b60c-4ddc-8929-c5de8a90e4cd/337a5040-2565-11ea-9e2f-733b46d80788/file-7khtfk4i8a8ud-860w.jpg]]\n\nIsopropyl alcohol on oxidation gives a ketone\nwith the same number of carbon atoms as original\nalcohol.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4i8bfma/3e18cbcf-3760-4c61-877b-43d02c26124e/54857b20-2565-11ea-9e2f-733b46d80788/file-7khtfk4i8bfmb-680w.jpg]]"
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
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4i8eazw/47cf3622-cfcd-485e-aee2-0c8c02a1a620/a460e6c0-2565-11ea-9e2f-733b46d80788/file-7khtfk4i8eazx-500w.jpg]]"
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
    "Reaction of\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvip5ozj/56a13655-39f1-4f63-8c2c-49d5157b0a25/9a9c44f0-cda0-11f1-823e-534132b4381e/file-6y3zli1mvip5ozk.png]]\n\nwith $R\\mathrm{MgX}$ leads to formation of",
    [
      "$R\\mathrm{CHOH}\\ R$",
      "$R\\mathrm{CHOHCH}_{3}$",
      "$R\\mathrm{CH}_{2}\\mathrm{CH}_{2}\\ \\mathrm{OH}$",
      "$R_{2}\\mathrm{CHCH}_{2}\\mathrm{OH}$"
    ],
    3,
    "AIPMT 1998 · Properties Preparation And Uses Of Alcohols",
    "The compound is ethylene oxide (oxirane), a strained three-membered cyclic ether.\nThe nucleophilic $\\bar{R}$ of the Grignard reagent attacks a ring carbon and opens the ring: $R\\mathrm{MgX}\\ +\\mathrm{CH}_{2}\\mathrm{CH}_{2}\\ \\mathrm{O}\\ \\rightarrow \\ R\\mathrm{CH}_{2}\\mathrm{CH}_{2}\\ \\mathrm{OMgX}$.\nHydrolysis: $R\\mathrm{CH}_{2}\\mathrm{CH}_{2}\\ \\mathrm{OMgX}\\ +\\mathrm{H}_{2}\\mathrm{O}\\ \\rightarrow \\ R\\mathrm{CH}_{2}\\mathrm{CH}_{2}\\ \\mathrm{OH}\\ +\\mathrm{Mg}(\\mathrm{OH}\\ )\\mathrm{X}$\nSo a primary alcohol with two more carbon atoms than $R$ is formed."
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
