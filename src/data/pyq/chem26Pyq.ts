import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "Consider the following reaction, and choose the correct option.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fs5p/b0fb33e6-7483-4508-be7b-18b1b14f6e45/5692ffd0-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fs5q.png]]",
    [
      "Compound $\\mathbf{P}$ is obtained by the hydrogenation of benzoyl chloride with Pd on $\\mathrm{BaSO}_{4}$",
      "On treating compound $\\mathbf{P}$ with saturated $\\mathrm{NaHCO}_{3}$ solution, brisk effervescence is observed",
      "Compound $\\mathbf{P}$ can be prepared by treating benzene with anhydrous $\\mathrm{AlCl}_{3}$ and $\\mathrm{CH}_{3}\\mathrm{COCl}$",
      "On treating with bromine water, compound $\\mathbf{P}$ gives a white precipitate"
    ],
    1,
    "RE-NEET 2026 · Method Of Preparation For Aldehydes",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp7rkc9/f68c75e9-8194-4500-880a-28d92542f0c8/fe2641a0-6e38-11f1-b043-b1d7aa1c37ea/file-jaoe38c1mqp7rkca.png]]\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fehw/fad10c77-6412-4332-9a6f-4be056202fb4/4c056e40-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fehx.png]]"
  ],
  [
    "$\\text{ The compound that CANNOT be obtained from the aldol condensation reaction shown below, is }$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0g0qr/33f9b5fd-797f-4170-834b-9aa4b2290172/5d34b130-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0g0qs.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0g13d/030422d3-8803-40c0-9e67-b574375eb6a5/5d79f790-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0g13e.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0g1nd/af212380-1a8e-4213-9155-d726b6bd8b25/5de7d490-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0g1ne.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0g29e/3dd34dcf-9adb-4f3b-8e13-f25550825b94/5e60d520-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0g29f.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0g2r7/69588308-840a-4a0a-89fa-b71ebe6662cf/5ec2a430-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0g2r8.png]]"
    ],
    2,
    "RE-NEET 2026 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fmlf/771e5caa-154d-442a-957b-652b087f106f/5246d730-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fmlg.png]]\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fn76/da111ea4-e659-4031-8c42-ad504113c81e/52be5120-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fn77.png]]\n\n$\\text{ Therefore, compound }2\\text{ cannot be obtained by aldol condensation of given compounds. }$"
  ],
  [
    "$\\text{ For the following reaction sequence, choose the correct option }$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp2k7lr/d30f4644-0f1c-4fab-8afc-6718cdb61bc2/a40030f0-6e24-11f1-900e-4106e508ad92/file-jaoe38c1mqp2k7ls.png]]",
    [
      "Both $\\mathbf{P}$ and $\\mathbf{Q}$ are carbonyl compounds",
      "If $\\mathbf{P}$ is the sodium salt of a carboxylic acid, $\\mathbf{Q}$ is a primary alcohol",
      "$\\mathbf{P}$ and $\\mathbf{Q}$ are aromatic compounds",
      "If $\\mathbf{P}$ gives a carboxylic acid on acidification, $\\mathbf{Q}$ gives a poisonous gas on exposure to air and light"
    ],
    4,
    "RE-NEET 2026 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fujt/fa0be274-742a-497c-a7dd-884bfbd1e2ce/586c0590-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fuju.png]]"
  ],
  [
    "Compound $\\mathrm{P}(\\mathrm{C}_{8}\\ \\mathrm{H}_{8}\\ \\mathrm{O})$ gives a red orange precipitate with 2,4-DNP reagent and it does not reduce Fehling's reagent. On drastic oxidation with chromic acid, $P$ gives an aromatic product $Q$ that produces effervescence on treating with aq. $\\mathrm{NaHCO}_{3}$. Compounds P and Q , respectively, are :",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg19f5/30937ed7-92a4-4adf-b0ba-6f1a63a6f33c/40075610-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg19f6.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg1ai5/0f82faf8-2cfd-48b9-9157-c67768bd6b22/40dd91d0-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg1ai6.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg1bfi/0dc0c1e1-42cb-4256-810e-29891009ce06/4194d3e0-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg1bfj.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg1cfk/0e6080e2-af90-43c5-b1c9-ad08b39e1d3b/425ae300-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg1cfl.png]]"
    ],
    4,
    "NEET 2026 · Tests For Aldehyde And Ketones",
    "$\\text{ Degree of unsaturation }=(8+1)-(\\frac{8}{2})$\n$=9-4=5$\n$\\text{ In question it is mentioned that oxidation under drastic condition, therefore it must be ketone }$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg12ji/58eb25a3-868d-4a8e-a417-06415f35563d/3ab72af0-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg12jj.png]]"
  ],
  [
    "In a test tube containing a salt, a few drops of dilute $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ was added, which gave colourless vapours having the smell of vinegar. The vapours turned the blue litmus paper red.\nIdentify the correct anion from the following :",
    [
      "Sulphide, $\\mathrm{S}^{2-}$",
      "Sulphate, $\\mathrm{SO}_{4}^{2-}$",
      "Acetate, $\\mathrm{CH}_{3}\\bar{\\mathrm{COO}}$",
      "Carbonate, $\\mathrm{CO}_{3}^{2-}$"
    ],
    3,
    "NEET 2026 · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg1dyo/b4923e0d-7726-4802-bded-988a365bc010/43899f00-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg1dyp.png]]\n\n$\\text{ So, correct Answer is : Acetate, }\\mathrm{CH}_{3}\\ \\bar{\\mathrm{COO}}$"
  ],
  [
    "Identify the suitable reagent for the following conversion.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqb1idf/8ce8f42f-322d-4e61-b006-a8faef8a0398/20b1d930-320f-11f0-a6b4-79d8b1cd7994/file-jaoe38c1maqb1idg.png]]",
    [
      "(i) $\\mathrm{NaBH}_{4}$, (ii) $\\mathrm{H}^{+}/\\mathrm{H}_{2}\\ \\mathrm{O}$",
      "$\\mathrm{H}_{2}\\ /\\mathrm{Pd}\\ -\\mathrm{BaSO}_{4}$",
      "(i) $\\mathrm{LiAlH}_{4}$, (ii) $\\mathrm{H}^{+}/\\mathrm{H}_{2}\\ \\mathrm{O}$",
      "(i) $\\mathrm{AlH}(\\mathrm{iBu}\\ )_{2}$, (ii) $\\mathrm{H}_{2}\\mathrm{O}$"
    ],
    4,
    "NEET 2025 · Preparation Methods For Both Aldehydes And Ketones",
    "Esters are reduced to aldehydes with DIBAL-H\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqb2uk2/26a80faa-f804-4845-b635-6e3cb7df2efa/45ea8120-320f-11f0-a6b4-79d8b1cd7994/file-jaoe38c1maqb2uk3.png]]"
  ],
  [
    "The correct order of decreasing acidity of the following aliphatic acids is",
    [
      "$\\mathrm{HCOOH}>\\mathrm{CH}_{3}\\ \\mathrm{COOH}\\ >(\\mathrm{CH}_{3}\\ )_{2}\\ \\mathrm{CHCOOH}\\ >(\\mathrm{CH}_{3}\\ )_{3}\\ \\mathrm{CCOOH}$",
      "$\\mathrm{HCOOH}>(\\mathrm{CH}_{3}\\ )_{3}\\ \\mathrm{CCOOH}\\ >(\\mathrm{CH}_{3}\\ )_{2}\\ \\mathrm{CHCOOH}\\ >\\mathrm{CH}_{3}\\ \\mathrm{COOH}$",
      "$(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{CCOOH}\\ >(\\mathrm{CH}_{3}\\ )_{2}\\ \\mathrm{CHCOOH}\\ >\\mathrm{CH}_{3}\\ \\mathrm{COOH}\\ >\\mathrm{HCOOH}$",
      "$\\mathrm{CH}_{3}\\mathrm{COOH}\\ >(\\mathrm{CH}_{3}\\ )_{2}\\ \\mathrm{CHCOOH}\\ >(\\mathrm{CH}_{3}\\ )_{3}\\ \\mathrm{CCOOH}\\ >\\mathrm{HCOOH}$"
    ],
    1,
    "NEET 2025 · Preparation Properties And Uses Of Carboxylic Acids",
    "Electron donating group decreases the acidity of carboxylic acids.\nSo correct order is\n$\\mathrm{HCOOH}>\\mathrm{CH}_{3}\\ \\mathrm{COOH}\\ >(\\mathrm{CH}_{3}\\ )_{2}\\ \\mathrm{CHCOOH}\\ >(\\mathrm{CH}_{3}\\ )_{3}\\ \\mathrm{CCOOH}$"
  ],
  [
    "The major product of the following reaction is\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mar0taeh/0f6d3eb9-8a25-4fce-97fd-069330c47369/e96c1d90-3273-11f0-9170-5f0db76e6cec/file-jaoe38c1mar0taei.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mar0ts0k/02411272-0fbe-4ff8-92a7-7dd01b60ac94/f7073d40-3273-11f0-9170-5f0db76e6cec/file-jaoe38c1mar0ts0l.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mar0u7t6/101c1830-ca91-4e46-b57b-fb788bb450bd/033ab6a0-3274-11f0-9170-5f0db76e6cec/file-jaoe38c1mar0u7t7.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mar0ulsh/0a2b0d38-a504-41ad-90f0-145abf49827e/0e077410-3274-11f0-9170-5f0db76e6cec/file-jaoe38c1mar0ulsi.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mar0v2bl/a8ddbeb2-e5b7-4f6c-81ff-4ae688d8b13a/1acca620-3274-11f0-9170-5f0db76e6cec/file-jaoe38c1mar0v2bm.png]]"
    ],
    4,
    "NEET 2025 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mar0vkwr/4e48bef7-9d4c-4a50-b487-9ddde427f52a/292856b0-3274-11f0-9170-5f0db76e6cec/file-jaoe38c1mar0vkws.png]]"
  ],
  [
    "Select the incorrect reaction among the following :",
    [
      "$\\mathrm{CH}_{3}\\mathrm{COCl}\\ \\overset{\\mathrm{H}_{2}\\mathrm{O}}{\\underset{\\Delta }{\\rightarrow \\leftarrow }}\\ \\mathrm{CH}_{3}\\ \\mathrm{COOH}$",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly03kqh8/75a2950c-deec-4737-a335-234888e6e80b/f4dd74c0-3612-11ef-89cd-638d7b23690e/file-jaoe38c1ly03kqh9.png]]",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{OH}\\ \\overset{\\text{ (i) }\\mathrm{KMnO}_{4}\\ /\\bar{\\mathrm{OH}}}{\\underset{\\text{ (ii) }\\mathrm{H}_{3}\\ \\mathrm{O}^{\\oplus }}{\\rightarrow \\leftarrow }}\\ \\mathrm{CH}_{3}\\ \\mathrm{COOH}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}\\ \\overset{\\mathrm{CrO}_{3}-\\mathrm{H}_{2}\\ \\mathrm{SO}_{4}}{\\rightarrow \\leftarrow }\\ \\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{COOH}$"
    ],
    2,
    "NEET 2024 (Re-Examination) · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly03sb0v/c586f97b-534e-4b10-b3b0-dd4658ed87b7/c76665f0-3613-11ef-89cd-638d7b23690e/file-jaoe38c1ly03sb0w.png]]"
  ],
  [
    "Identify the correct reagents that would bring about the following transformation.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9pr9f/739326df-db8a-48b4-8b6c-4cf006688ec1/c0dfe930-d630-11f1-a59d-f97ee908d368/file-6y3zli1mvy9pr9g.png]]",
    [
      "(i) $\\mathrm{H}_{2}\\mathrm{O}/\\mathrm{H}^{+}$\n(ii) $\\mathrm{CrO}_{3}$",
      "(i) $\\mathrm{BH}_{3}$\n(ii) $\\mathrm{H}_{2}\\mathrm{O}_{2}\\ /\\mathrm{O}^{\\ominus }\\mathrm{H}$\n(iii) PCC",
      "(i) $\\mathrm{BH}_{3}$\n(ii) $\\mathrm{H}_{2}\\mathrm{O}_{2}\\ /\\mathrm{O}^{\\ominus }\\mathrm{H}$\n(iii) alk. $\\mathrm{KMnO}_{4}$",
      "(i) $\\mathrm{H}_{2}\\mathrm{O}/\\mathrm{H}^{+}$\n(ii) PCC"
    ],
    2,
    "NEET 2024 · Method Of Preparation For Aldehydes",
    "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9vgjo/ce7b6250-a7b5-4291-9c4f-c8cedb2de02d/5f739d30-d631-11f1-ac00-bf8977ce7098/file-6y3zli1mvy9vgjp.png]]"
  ],
  [
    "Fehling's solution 'A' is",
    [
      "aqueous copper sulphate",
      "alkaline copper sulphate",
      "alkaline solution of sodium potassium tartrate (Rochelle's salt)",
      "aqueous sodium citrate"
    ],
    1,
    "NEET 2024 · Tests For Aldehyde And Ketones",
    "Fehling's solution is a chemical reagent used to differentiate between water-soluble carbohydrates and ketone-functional groups, and as a test for monosaccharides. It is used specially in the Fehling's test for reducing sugars. The test involves two solutions, generally known as Fehling's A and Fehling's B, which are mixed together and added to perform the test.\nFehling's solution 'A' is an aqueous solution of copper(II) sulfate. Thus, the correct option is:\nOption A: aqueous copper sulphate\nThe function of Fehling's A is to provide copper(II) ions, $Cu^{2+}$, which act as the oxidizing agent in the reaction with the reducing sugar. When Fehling's Solution A and B are mixed and heated with a reducing sugar, the copper(II) ions are reduced to copper(I) oxide, which precipitates as a red solid, indicating a positive result.\nFehling's Solution B, on the other hand, contains alkaline sodium potassium tartrate, which helps to maintain the solution in an alkaline condition and keeps the copper(II) ions in solution.\nThus, in summary, Fehling's A consists of aqueous copper sulfate, which directly matches with Option A."
  ],
  [
    "Match List I with List II.\n\n[[TABLE]]\n[[TH]] || List I (Reaction) || || List II (Reagents/Condition)\nA. || [[IMG:https://app-content.cdn.examgoal.net/image/1lvwpja26/15fc2e13-74dd-49b2-a8e9-5db78370359c/43dbece0-0c9d-11ef-aac0-6b0dd6a161fa/file-1lvwpja27.png]] || I. || [[IMG:https://app-content.cdn.examgoal.net/image/1lvwpk8vo/7cb256d3-9d8f-4e99-a580-221df107bfa3/5ec19b40-0c9d-11ef-aac0-6b0dd6a161fa/file-1lvwpk8vp.png]]\nB. || [[IMG:https://app-content.cdn.examgoal.net/image/1lvwpkx3e/a6638fc3-565a-4201-9bf4-48126e37dc58/71761ea0-0c9d-11ef-aac0-6b0dd6a161fa/file-1lvwpkx3f.png]] || II. || CrO${}_{3}$\nC. || [[IMG:https://app-content.cdn.examgoal.net/image/1lvwpowdm/ea82d31f-d212-4c97-8024-02e084e5d3f3/e0253bb0-0c9d-11ef-aac0-6b0dd6a161fa/file-1lvwpowdn.png]] || III. || KMnO${}_{4}$/KOH, $\\Delta$\nD. || [[IMG:https://app-content.cdn.examgoal.net/image/1lvwppq9n/df122fb1-8554-4929-a1e4-8c8b821a1cae/f73be0b0-0c9d-11ef-aac0-6b0dd6a161fa/file-1lvwppq9o.png]] || IV. || (i) O${}_{3}$ (ii) Zn-H${}_{2}$O\n[[/TABLE]]\n\nChoose the correct answer from the options given below:",
    [
      "A-IV, B-I, C-III, D-II",
      "A-III, B-I, C-II, D-IV",
      "A-IV, B-I, C-II, D-III",
      "A-I, B-IV, C-II, D-III"
    ],
    3,
    "NEET 2024 · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1lvwprwkq/372f203f-28fe-4152-9574-d4f53ed0b7dd/33b990a0-0c9e-11ef-aac0-6b0dd6a161fa/file-1lvwprwkr.png]]\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lvwpshgp/3753479e-c3ff-4859-b89c-3d7caef600fc/43dc4590-0c9e-11ef-aac0-6b0dd6a161fa/file-1lvwpshgq.png]]\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lvwpxyjx/433f4b58-a074-43b2-b45b-1044b360cea0/dc1b7dd0-0c9e-11ef-aac0-6b0dd6a161fa/file-1lvwpxyjy.png]]\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lvwq0nbb/a827d8e3-f377-401b-a393-14a85ce4fa64/26da5170-0c9f-11ef-aac0-6b0dd6a161fa/file-1lvwq0nbc.png]]"
  ],
  [
    "For the given reaction:\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lvx9cgba/5e860964-803e-40ca-b8dd-f00ef8c3452e/bc9bea70-0cea-11ef-8c44-b3b3022c76bd/file-1lvx9cgbb.png]]\n\n'P' is",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvx9d4j5/4adac9ae-6617-4e74-92d4-5490ed8b4ab8/cf510a10-0cea-11ef-8c44-b3b3022c76bd/file-1lvx9d4j6.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvx9dfhg/171b659a-5922-4510-93ea-4905c56f8586/d7c70640-0cea-11ef-8c44-b3b3022c76bd/file-1lvx9dfhh.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvx9dotr/ae675c6b-0b30-4030-bba1-c07b91b4e35e/defe67f0-0cea-11ef-8c44-b3b3022c76bd/file-1lvx9dots.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvx9e698/e9442a7e-b348-409f-b982-2c72342c9bcf/ec7536c0-0cea-11ef-8c44-b3b3022c76bd/file-1lvx9e699.png]]"
    ],
    2,
    "NEET 2024 · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1lvx9ekdf/255f149b-1276-4544-a60d-354002e062d8/f75ccf30-0cea-11ef-8c44-b3b3022c76bd/file-1lvx9ekdg.png]]"
  ],
  [
    "Consider the given reaction:\n$\\mathrm{CH}_{3}\\mathrm{COCH}_{3}\\ \\overset{\\text{ dil }\\mathrm{Ba}\\ (\\mathrm{OH}\\ )_{2}}{\\longrightarrow }\\ \\text{ ”X\" }$\nThe functional groups present in compound \"$\\mathrm{X}$\" are:",
    [
      "ketone and double bond",
      "double bond and aldehyde",
      "alcohol and aldehyde",
      "alcohol and ketone"
    ],
    4,
    "NEET 2023 Manipur · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1litna52c/48401108-2e24-4065-9ed0-ba98b46bde3e/4995ee40-098f-11ee-a44e-8b2ccbee719a/file-6y3zli1litna52d.png]]\n\nFunctional groups present in product are alcohol and ketone."
  ],
  [
    "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1litn7yl1/09301a70-5171-451b-8b98-67d6103aa90f/0cf61050-098f-11ee-a44e-8b2ccbee719a/file-6y3zli1litn7yl2.png]]\n\nIdentify 'X' in above reactions",
    [
      "B${}_{2}$H${}_{6}$",
      "LiAlH${}_{4}$",
      "NaBH${}_{4}$",
      "H${}_{2}$/Pd"
    ],
    1,
    "NEET 2023 Manipur · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1litn81fz/904d5ca4-11b0-4649-aba5-220a719d1336/0f2b8df0-098f-11ee-a44e-8b2ccbee719a/file-6y3zli1litn81g0.png]]"
  ],
  [
    "The following conversion is known as:\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1litn58yf/bcc1c8af-5c3a-4aec-9668-9f83742402eb/c18bba70-098e-11ee-a44e-8b2ccbee719a/file-6y3zli1litn58yg.png]]",
    [
      "Stephen reaction",
      "Gattermann-Koch reaction",
      "Etard reaction",
      "Rosenmund reaction"
    ],
    4,
    "NEET 2023 Manipur · Reactions Involving Aldehydes",
    "Rosenmund reaction\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1litn5bxd/9e87485b-e5f6-444d-a61d-3afb7c5eaf70/c3d73110-098e-11ee-a44e-8b2ccbee719a/file-6y3zli1litn5bxe.png]]"
  ],
  [
    "Reagents which can be used to convert alcohols to carboxylic acids, are\n(A) $\\mathrm{CrO}_{3}-\\mathrm{H}_{2}\\ \\mathrm{SO}_{4}$\n(B) $\\mathrm{K}_{2}\\mathrm{Cr}_{2}\\ \\mathrm{O}_{7}\\ +\\mathrm{H}_{2}\\ \\mathrm{SO}_{4}$\n(C) $\\mathrm{KMnO}_{4}+\\mathrm{KOH}\\ /\\mathrm{H}_{3}\\ \\mathrm{O}^{+}$\n(D) $\\mathrm{Cu},573\\ \\text{ }\\mathrm{K}$\n(E) $\\mathrm{CrO}_{3},(\\mathrm{CH}_{3}\\ \\mathrm{CO}\\ )_{2}\\ \\mathrm{O}$\nChoose the most appropriate answer from the options given below :",
    [
      "(B), (C) and (D) only",
      "(B), (D) and (E) only",
      "(A), (B) and (C) only",
      "(A), (B) and (E) only"
    ],
    3,
    "NEET 2023 Manipur · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1litn32am/1a45402d-4a0a-4ffa-a119-777183d516aa/84c827e0-098e-11ee-a44e-8b2ccbee719a/file-6y3zli1litn32an.png]]"
  ],
  [
    "Identify the product in the following reaction\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1litmm9wg/6d508cc8-cdd1-4ffb-8819-647e0fe32e05/b1e6fa00-098c-11ee-a44e-8b2ccbee719a/file-6y3zli1litmm9wh.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1litmmd9s/d77895fd-986d-4c07-80de-3e63049cc7a3/b4817b00-098c-11ee-a44e-8b2ccbee719a/file-6y3zli1litmmd9t.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1litmmh15/27e727fd-e155-4ce8-b64f-7bfe15c88dc1/b7690a90-098c-11ee-a44e-8b2ccbee719a/file-6y3zli1litmmh16.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1litmmkyt/5b1db6be-0a41-47ac-8dd5-6ae9133b77b5/ba733d50-098c-11ee-a44e-8b2ccbee719a/file-6y3zli1litmmkyu.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1litmmpae/49ce096b-888f-41e0-ace6-205b197a2d7d/bdc9e260-098c-11ee-a44e-8b2ccbee719a/file-6y3zli1litmmpaf.png]]"
    ],
    2,
    "NEET 2023 Manipur · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1litmhrr3/4224554c-069e-43a7-bbb1-6289aea4b9ed/34a564f0-098c-11ee-a44e-8b2ccbee719a/file-6y3zli1litmhrr4.png]]"
  ],
  [
    "The major product formed in the following conversion is ___________.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1litloerb/91121160-f2e4-49d7-b1b1-25655e3a3b70/0425a6d0-0989-11ee-90c9-d3acb705bb8a/file-1litloerh.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1litlohwk/fbfd9da9-0e94-4549-9b4a-b2b1efae2762/0692d640-0989-11ee-90c9-d3acb705bb8a/file-1litlohwl.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1litlol1g/50620acd-d951-445d-ad50-bb0986941b89/08fef440-0989-11ee-90c9-d3acb705bb8a/file-1litlol1h.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1litloob9/c545754c-757c-4cdd-8a7d-5e3ce7e5a741/0b861450-0989-11ee-90c9-d3acb705bb8a/file-1litlooba.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1litlorq2/659ad4bb-143a-4f71-b205-01550ab1d8ee/0e28aba0-0989-11ee-90c9-d3acb705bb8a/file-1litlorq3.png]]"
    ],
    1,
    "NEET 2023 Manipur · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1litlov4i/54589891-9d17-4c90-b05a-8c5c8000e342/10c94720-0989-11ee-90c9-d3acb705bb8a/file-1litlov4j.png]]"
  ],
  [
    "Identify product $(\\mathrm{A})$ in the following reaction :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9je7u/60876e96-b5cd-4369-8f86-f1931559cdc6/0ff191a0-d630-11f1-a59d-f97ee908d368/file-6y3zli1mvy9je7v.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lho6o2zg/329239ad-721c-4ea1-8333-b289e64484cc/2f7c35c0-f2c2-11ed-809d-67228f56bb79/file-1lho6o2zh.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lho6ohxs/b1587c4d-0aea-4906-8f10-5fe8a3c1c238/3b095d00-f2c2-11ed-809d-67228f56bb79/file-1lho6ohxt.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lho6osff/4fd0c030-3c75-4c90-af5a-8f89f4387b03/4323cbb0-f2c2-11ed-809d-67228f56bb79/file-1lho6osfg.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lho6p2gy/d22b97a4-350a-440d-973a-b0d42db26ae3/4ae5ba20-f2c2-11ed-809d-67228f56bb79/file-1lho6p2gz.png]]"
    ],
    4,
    "NEET 2023 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1lho6ljdu/1bd4109d-5531-47ab-9055-7176c48fe1fe/e8b9e420-f2c1-11ed-809d-67228f56bb79/file-1lho6ljdv.png]]"
  ],
  [
    "Complete the following reaction:\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lhu5ptoy/6c8a4146-13d5-4fb4-a5d6-8fb76ba12905/2ab17720-f60b-11ed-9fa4-ad2c1361782f/file-1lhu5ptoz.png]]\n\n[C] is _______.",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu5q54l/77345921-8521-4dfa-af95-b3391aa8e09d/3386aa50-f60b-11ed-9fa4-ad2c1361782f/file-1lhu5q54m.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu5qh84/e7ad1ed9-ea6f-4063-ac95-470c0cdc1946/3cdf1740-f60b-11ed-9fa4-ad2c1361782f/file-1lhu5qh85.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu5qrv2/e0ef1b48-c870-487b-b7cd-dc1484e6fe1f/4516aae0-f60b-11ed-9fa4-ad2c1361782f/file-1lhu5qrv3.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu5r2r0/13a18e6e-4853-47bb-b1b1-8623697e9716/4d7faec0-f60b-11ed-9fa4-ad2c1361782f/file-1lhu5r2r1.png]]"
    ],
    3,
    "NEET 2023 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu5rgyb/f3d80de8-8469-458a-b5fc-8694d57a7847/58785e30-f60b-11ed-9fa4-ad2c1361782f/file-1lhu5rgyc.png]]"
  ],
  [
    "Identify the major product obtained in the following reaction:\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lhu6aef2/f0f88690-89a0-4996-808d-4ef00269c3e9/66e2c9e0-f60d-11ed-9fa4-ad2c1361782f/file-1lhu6aef3.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu6axte/be686257-37d7-4b92-bfae-ca1fb8b67452/75e7b2c0-f60d-11ed-9fa4-ad2c1361782f/file-1lhu6axv0.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu6b94r/17c742fc-e8fd-4bb2-8c1a-db8c56a9aade/7e9c8cb0-f60d-11ed-9fa4-ad2c1361782f/file-1lhu6b94s.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu6bl8y/1fa6a84b-acb8-4eb6-b1d1-09f15d71cea8/87f8a320-f60d-11ed-9fa4-ad2c1361782f/file-1lhu6bl8z.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu6c0wk/4231ee1a-c59c-411f-a269-f3eae976221e/9410a540-f60d-11ed-9fa4-ad2c1361782f/file-1lhu6c0wl.png]]"
    ],
    2,
    "NEET 2023 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu6cc63/c0561f3e-723c-43dc-b3a2-177c2d762d9d/9cc446b0-f60d-11ed-9fa4-ad2c1361782f/file-1lhu6cc64.png]]"
  ],
  [
    "Identify the final product [D] obtained in the following sequence of reactions.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lhu6iol0/a1a05958-a6b9-444d-88d8-136962759793/4d361b40-f60e-11ed-9fa4-ad2c1361782f/file-1lhu6iol1.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu6jdy9/36eca4a4-f476-4ab3-a628-ee6187430cf3/60cebd10-f60e-11ed-9fa4-ad2c1361782f/file-1lhu6jdya.png]]",
      "C${}_{4}$H${}_{10}$",
      "$\\mathrm{HC}\\equiv \\mathrm{C}^{\\ominus }\\ \\mathrm{Na}^{+}$",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu6j2zw/2d9647f9-039e-4c20-9be4-943e7ce0b5c7/585899d0-f60e-11ed-9fa4-ad2c1361782f/file-1lhu6j2zx.png]]"
    ],
    4,
    "NEET 2023 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu6oe1t/822d1f25-45a2-4761-bc9d-60b5d38c80ee/ebee2020-f60e-11ed-9fa4-ad2c1361782f/file-1lhu6oe1u.png]]"
  ],
  [
    "Which of the following reactions is not an example for nucleophilic addition-elimination reaction?",
    [
      "CH[[SUB:3]]CHO + NH[[SUB:3]] $\\rightleftharpoons$ CH[[SUB:3]]CH = NH + H[[SUB:2]]O",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl41m0y/3f54e106-9e32-47d8-853a-5d8ce9bc4e9c/b4dcaa20-a1e0-11ed-86df-09b64f1bed76/file-1ldl41m0z.png]]",
      "CH[[SUB:3]]CHO + NH[[SUB:2]]OH $\\rightleftharpoons$ CH[[SUB:3]]CH = N $-$ OH + H[[SUB:2]]O",
      "CH[[SUB:3]]CHO + C[[SUB:6]]H[[SUB:5]]NHNH[[SUB:2]] $\\rightleftharpoons$ CH[[SUB:3]]CH = N $-$ NHC[[SUB:6]]H[[SUB:5]] + H[[SUB:2]]O"
    ],
    2,
    "NEET 2022 Phase 2 · Chemical Reactions For Aldehydes And Ketones",
    "It is an example of nucleophilic addition reaction\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1ldl42o3q/d835812a-c1e6-48d4-a453-30763d70ed37/d2469260-a1e0-11ed-86df-09b64f1bed76/file-1ldl42o3r.png]]"
  ],
  [
    "The product formed from the following reaction sequence is\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1ldl45lzr/87b9ad5f-f234-45ce-b8f0-e05f9dd4bcf3/2412aa70-a1e1-11ed-86df-09b64f1bed76/file-1ldl45lzs.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl490in/347ea3b1-fac7-47fb-a07f-3c11f733bce5/82b866f0-a1e1-11ed-86df-09b64f1bed76/file-1ldl490io.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl48i87/91a25074-84a4-40c7-a54d-f289d8465725/74977570-a1e1-11ed-86df-09b64f1bed76/file-1ldl48i88.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl481jw/5a018adf-18f1-486b-b7ae-8aec1ae2697a/67b5e1c0-a1e1-11ed-86df-09b64f1bed76/file-1ldl481jx.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl47r4w/e6bdfbb4-98b0-4642-b649-8479a6d8137f/5fa9f200-a1e1-11ed-86df-09b64f1bed76/file-1ldl47r4x.png]]"
    ],
    3,
    "NEET 2022 Phase 2 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl49s9x/5bcc34d1-f421-4ebc-9191-82fb5f03b95c/9829c060-a1e1-11ed-86df-09b64f1bed76/file-1ldl49s9y.png]]"
  ],
  [
    "Match List-I with List-II :\n\n[[TABLE]]\n[[TH]] || List-I (Reaction) || || List-II (Product formed)\n(a) || Gabriel synthesis || (i) || Benzaldehyde\n(b) || Kolbe synthesis || (ii) || Ethers\n(c) || Williamson synthesis || (iii) || Primary amines\n(d) || Etard reaction || (iv) || Salicylic acid\n[[/TABLE]]\n\nChoose the correct answer from the options given below :",
    [
      "(a) - (iii), (b) - (iv), (c) - (ii), (d) - (i)",
      "(a) - (iii), (b) - (i), (c) - (ii), (d) - (iv)",
      "(a) - (ii), (b) - (iii), (c) - (i), (d) - (iv)",
      "(a) - (iv), (b) - (iii), (c) - (i), (d) - (ii)"
    ],
    1,
    "NEET 2022 Phase 2 · Preparation Properties And Uses Of Carboxylic Acids",
    "$\\bullet$ Gabriel phthalimide synthesis is used for preparation of aliphatic primary amines.\n$\\bullet$ Kolbe synthesis with phenol gives salicylic acid\n$\\bullet$ Williamson synthesis gives ether on reaction of alkyl halide and alcoxide\n$\\bullet$ Etard reaction gives benzaldehyde from benzene"
  ],
  [
    "The incorrect method to synthesize benzaldehyde is",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl5l6nf/7bc70163-f7f4-4ae2-90a4-032cdc13860b/be4bebb0-a1e6-11ed-86df-09b64f1bed76/file-1ldl5l6ng.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl5lixn/2b175e13-d869-4050-8b8f-3e842ea74493/c7c945c0-a1e6-11ed-86df-09b64f1bed76/file-1ldl5lixo.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl5luik/c36865b4-ffd4-4635-b20c-9d6b3a50f0a2/d0bb4fc0-a1e6-11ed-86df-09b64f1bed76/file-1ldl5luil.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl5m92c/d284f02f-51b5-4105-a379-c807bdd8ac9c/dbf88240-a1e6-11ed-86df-09b64f1bed76/file-1ldl5m92d.png]]"
    ],
    1,
    "NEET 2022 Phase 2 · Method Of Preparation For Aldehydes",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl5ilj7/e2930e7b-d06e-4574-beb1-82d311a40273/765dc440-a1e6-11ed-86df-09b64f1bed76/file-1ldl5ilj8.png]]\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1ldl5iyxv/b3ebb94d-f89e-423d-b538-769a14648df2/80b8fb30-a1e6-11ed-86df-09b64f1bed76/file-1ldl5iyxw.png]]"
  ],
  [
    "Given below are two statements :\nStatement I : The boiling points of aldehydes and ketones are higher than hydrocarbons of comparable molecular masses because of weak molecular association in aldehydes and ketones due to dipole - dipole interactions.\nStatement II : The boiling points of aldehydes and ketones are lower than the alcohols of similar molecular masses due to the absence of H-bonding.\nIn the light of the above statements, choose the most appropriate answer from the given below",
    [
      "Both Statement I and Statement II are correct",
      "Both Statement I and Statement II are incorrect",
      "Statement I is correct but Statement II is incorrect",
      "Statement I is incorrect but Statement II is correct"
    ],
    1,
    "NEET 2022 Phase 1 · Chemical Reactions For Aldehydes And Ketones",
    "$\\bullet$ The boiling points of aldehydes and ketones are higher than hydrocarbons of comparable molecular masses due to weak molecular association in aldehydes and ketones arising out of the dipole - dipole interaction.\n$\\bullet$ Alcohols involved intermolecular hydrogen bonding, because of which the boiling point of aldehydes and ketones are lower than the alcohols of similar molecular masses."
  ],
  [
    "RMgX + CO[[SUB:2]] $\\overset{dry}{\\underset{ether}{\\longrightarrow }}$ Y $\\overset{H_{3}O^{+}}{\\longrightarrow }$ RCOOH\nWhat is Y in the above reaction?",
    [
      "RCOO[[SUP:$-$]]Mg[[SUP:+]]X",
      "R[[SUB:3]]CO[[SUP:$-$]]Mg[[SUP:+]]X",
      "RCOO[[SUP:$-$]]X[[SUP:+]]",
      "(RCOO)[[SUB:2]]Mg"
    ],
    1,
    "NEET 2022 Phase 1 · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1l67lhp71/220fb6b8-69ca-4800-bda8-9f351f5928bc/72b527d0-0fdc-11ed-9c4d-73052477100a/file-1l67lhp72.png]]\n\nHere Y is RCOO[[SUP:$-$]]Mg[[SUP:+]]X"
  ],
  [
    "Match List-I with List-II.\n\n[[TABLE]]\n[[TH]] || List - I (Products formed) || || List - II (Reaction of carbonyl compound with)\n(a) || Cyanohydrin || (i) || NH${}_{2}$OH\n(b) || Acetal || (ii) || RNH${}_{2}$\n(c) || Schiff's base || (iii) || Alcohol\n(d) || Oxime || (iv) || HCN\n[[/TABLE]]\n\nChoose the correct answer from the options given below",
    [
      "(a) - (iii), (b) - (iv), (c) - (ii), (d) - (i)",
      "(a) - (ii), (b) - (iii), (c) - (iv), (d) - (i)",
      "(a) - (i), (b) - (iii), (c) - (ii), (d) - (iv)",
      "(a) - (iv), (b) - (iii), (c) - (ii), (d) - (i)"
    ],
    4,
    "NEET 2022 Phase 1 · Chemical Reactions For Aldehydes And Ketones",
    "[[TABLE]]\n[[TH]] || List - I (Products formed) || || List - II (Reaction of carbonyl compound with)\n(a) || Cyanohydrin || $\\rightarrow$ || HCN\n(b) || Acetal || $\\rightarrow$ || Alcohol\n(c) || Schiff's base || $\\rightarrow$ || RNH${}_{2}$\n(d) || Oxime || $\\rightarrow$ || NH${}_{2}$OH\n[[/TABLE]]\n\n(a) - (iv), (b) - (iii), (c) - (ii), (d) - (i)\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1l67llhdb/bf3647ef-f6b0-4827-bd33-51923c26235c/dbe62bf0-0fdc-11ed-9c4d-73052477100a/file-1l67llhdc.png]]"
  ],
  [
    "Which one of the following is not formed when acetone reacts with 2-pentanone in the presence of dilute NaOH followed by heating?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67mj7gl/58e3473e-ba16-4ece-9ef7-1ac745c97420/85c16b50-0fe0-11ed-9c4d-73052477100a/file-1l67mj7gm.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67miruw/9550fee4-1029-464d-89e6-f784ffb6f1da/79b3f080-0fe0-11ed-9c4d-73052477100a/file-1l67mirux.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67miah8/d6b8a08b-a6ce-4cfe-a5de-594856cfa9ec/6c470cc0-0fe0-11ed-9c4d-73052477100a/file-1l67miah9.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67mhw3b/3a6dbfca-53b8-483f-8bd1-7aa6b4701d68/612a0c70-0fe0-11ed-9c4d-73052477100a/file-1l67mhw3c.png]]"
    ],
    2,
    "NEET 2022 Phase 1 · Chemical Reactions For Aldehydes And Ketones",
    "Cross Aldol condensation reaction:\nBoth reactants contain $\\alpha$-Hydrogens, so multiple products are possible which are as follows:\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1l67mf1fi/116ad217-6e7c-4f69-af9c-60d527ae873b/11dc61e0-0fe0-11ed-9c4d-73052477100a/file-1l67mf1fj.png]]"
  ],
  [
    "What is the IUPAC name of the organic compound formed in the following chemical reaction?\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwmpce1d/87554025-c696-45f8-9e90-d2f92f51098d/1b830810-5231-11ec-b801-3d7bce6b1ee5/file-1kwmpce1e.png]]",
    [
      "2-methylbutan-2-ol",
      "2-methylpropan-2-ol",
      "pentan-2-ol",
      "pentan-3-ol"
    ],
    1,
    "NEET 2021 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1kwmped3y/9503cd1b-dcf3-4fa5-a88e-665e242b2f01/5269e6f0-5231-11ec-a605-117f1dc7c894/file-1kwmped3z.png]]\n\nIUPAC name of product is\n2-methylbutan-2-ol."
  ],
  [
    "[[IMG:https://app-content.cdn.examgoal.net/image/1kwr5ggsz/9c1eb898-11a5-4cf7-a3cc-0c77d068d234/418cc630-54a3-11ec-8b23-1f92a292dda0/file-1kwr5ggt0.png]]\n\nConsider the above reaction and identify the missing reagent/chemical.",
    [
      "DIBAL-H",
      "B[[SUB:2]]H[[SUB:6]]",
      "Red Phosphorus",
      "CaO"
    ],
    4,
    "NEET 2021 · Chemical Reactions For Aldehydes And Ketones",
    "In this reaction, removal of carbon dioxide takes place. So, this is a decarboxylation reaction. A decarboxylation reaction takes place with soda lime (NaOH + CaO).\n\nSo, missing reagent is CaO."
  ],
  [
    "Match List-I with List-II\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwr5u4r8/cd134971-841a-4301-980b-fc6c13356b90/bd921540-54a4-11ec-8b23-1f92a292dda0/file-1kwr5u4r9.png]]\n\nChoose the correct answer from the options given below.",
    [
      "(a)-(ii), (b)-(iii), (c)-(iv), (d)-(i)",
      "(a)-(iv), (b)-(i), (c)-(ii), (d)-(iii)",
      "(a)-(iii), (b)-(ii), (c)-(i), (d)-(iv)",
      "(a)-(i), (b)-(iv), (c)-(iii), (d)-(ii)"
    ],
    1,
    "NEET 2021 · Preparation Properties And Uses Of Carboxylic Acids",
    "$\\bullet$ Gattermann-Koch reaction :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwr5wei1/704448f0-bc45-4f7a-9d78-21c50dd00b31/fcb76590-54a4-11ec-8b23-1f92a292dda0/file-1kwr5wei2.png]]\n\n$\\bullet$ Haloform reaction :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwr5z2pn/f07b4a32-6265-4230-9211-de99dff1921c/470994b0-54a5-11ec-8b23-1f92a292dda0/file-1kwr5z2po.png]]\n\n$\\bullet$ Esterification :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwr61xm2/401f49a2-31ce-4dc3-8afc-0979ecb61a49/96868ca0-54a5-11ec-8b23-1f92a292dda0/file-1kwr61xm3.png]]\n\n$\\bullet$ Hell-Volhard-Zelinsky reaction :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwr63dik/57975ed0-026f-4e83-b244-28a1eb572230/be9e86c0-54a5-11ec-8b23-1f92a292dda0/file-1kwr63dil.png]]"
  ],
  [
    "The intermediate compound 'X' in the following chemical reaction is :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwr68fad/e267001b-76e4-44e2-b740-411cbb043522/4b08b950-54a6-11ec-8b23-1f92a292dda0/file-1kwr68fae.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwr6eftb/04d44326-07d3-44ae-abbb-24b35ced31fc/f24ba1f0-54a6-11ec-8b23-1f92a292dda0/file-1kwr6eftc.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwr6ezcj/3c6a7cf3-1b02-47d9-aa20-6b17dbca4a1a/01628c30-54a7-11ec-8b23-1f92a292dda0/file-1kwr6ezck.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwr6fixq/1c7a972f-30db-4d5f-ad19-2a78100e2d7f/10844be0-54a7-11ec-8b23-1f92a292dda0/file-1kwr6fixr.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwr6g2dt/41b56e45-e556-4a47-a798-d3af40224acd/1f89f810-54a7-11ec-8b23-1f92a292dda0/file-1kwr6g2du.png]]"
    ],
    1,
    "NEET 2021 · Preparation Methods For Both Aldehydes And Ketones",
    "This is Etard reaction in which reaction of toluene with chromyl chloride in CCl[[SUB:4]] followed by hydrolysis gives benzaldehyde. Toluene reacts with chromyl chloride to form a precipitate called the Etard complex.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwr6ieog/2386880e-79f4-48e6-bf2c-e498c6caf59d/60a7bd00-54a7-11ec-8b23-1f92a292dda0/file-1kwr6ieoh.png]]"
  ],
  [
    "The product formed in the following chemical reaction is :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwp5s1s0/7b672ed1-228b-4933-a489-d7e48ea15c57/f25a5000-538a-11ec-b08d-fdda68d60bf0/file-1kwp5s1s1.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwp5ve6q/ceb85b8f-870b-49c8-893d-e7fbce5641b8/4f5da720-538b-11ec-b08d-fdda68d60bf0/file-1kwp5ve6r.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwp5w7om/fa661e72-0ef5-4346-842d-f0939d2f0632/6626c860-538b-11ec-b08d-fdda68d60bf0/file-1kwp5w7on.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwp5wyo2/7698ce60-52bf-4757-a2f8-d06418dcf619/7aff1620-538b-11ec-b08d-fdda68d60bf0/file-1kwp5wyo3.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwp5y6l0/5f151d21-db19-4de9-ad51-32b80d9fc1b9/9ceb7940-538b-11ec-b08d-fdda68d60bf0/file-1kwp5y6l1.png]]"
    ],
    4,
    "NEET 2021 · Chemical Reactions For Aldehydes And Ketones",
    "NaBH[[SUB:4]] is a reducing agent. It reduces carbonyl group into alcohols but does not reduce esters.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9j215/70ccc420-4221-4311-b466-06618a7ee3be/0687bf90-d630-11f1-a59d-f97ee908d368/file-6y3zli1mvy9j216.png]]"
  ],
  [
    "Identify compound (A) in the following reaction :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil7oom/b958429c-d0a3-4c0c-9886-cdff55b1744a/2d7a5560-cd91-11f1-9134-b3e96126f840/file-6y3zli1mvil7oon.png]]",
    [
      "Benzoic acid",
      "Benzoyl chloride",
      "Toluene",
      "Acetophenone"
    ],
    2,
    "NEET 2020 Phase 2 · Method Of Preparation For Aldehydes",
    "$\\mathrm{H}_{2}$ over Pd poisoned with $\\mathrm{BaSO}_{4}$ is the Rosenmund reduction: an acyl chloride is reduced to an aldehyde.\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COCl}\\ +\\mathrm{H}_{2}\\overset{\\mathrm{Pd}/\\mathrm{BaSO}_{4}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CHO}\\ +\\mathrm{HCl}$\nThe product is benzaldehyde, so A is benzoyl chloride; the poisoned catalyst stops the reduction at the aldehyde stage.\nBenzoic acid, toluene and acetophenone are not converted into benzaldehyde by this reagent."
  ],
  [
    "Which of the following acid will form an (a) Anhydride on heating and (b) Acid imide on strong heating with ammonia?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil9yao/657877f9-d04a-4c9a-b334-ec2e599a56a0/6c858e00-cd91-11f1-8742-bb11dc653829/file-6y3zli1mvil9yap.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvila2m5/93525a0a-8331-4641-989e-79a06f740f6d/6fdb96d0-cd91-11f1-8742-bb11dc653829/file-6y3zli1mvila2m6.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvila65r/76ad1c3f-6d62-4cbf-a5cc-113654ab4e95/729893f0-cd91-11f1-8742-bb11dc653829/file-6y3zli1mvila65s.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvilac2s/8f4c1299-9132-4d7a-be99-47b76d149248/772ac640-cd91-11f1-9134-b3e96126f840/file-6y3zli1mvilac2t.png]]"
    ],
    2,
    "NEET 2020 Phase 2 · Preparation Properties And Uses Of Carboxylic Acids",
    "A cyclic anhydride and a cyclic imide can form only when the two –COOH groups are close together (ortho), giving a five-membered ring.\nPhthalic acid (benzene-1,2-dicarboxylic acid) on heating: $\\mathrm{C}_{6}\\mathrm{H}_{4}\\ (\\mathrm{COOH}\\ )_{2}\\ \\overset{\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\ \\mathrm{H}_{4}\\ (\\mathrm{CO}\\ )_{2}\\mathrm{O}+\\mathrm{H}_{2}\\ \\mathrm{O}$ (phthalic anhydride).\nWith ammonia on strong heating: $\\mathrm{C}_{6}\\mathrm{H}_{4}\\ (\\mathrm{COOH}\\ )_{2}+\\mathrm{NH}_{3}\\ \\overset{\\mathrm{strong}\\text{ }\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\ \\mathrm{H}_{4}\\ (\\mathrm{CO}\\ )_{2}\\mathrm{NH}\\ +2\\mathrm{H}_{2}\\ \\mathrm{O}$ (phthalimide).\nIsophthalic (meta) and terephthalic (para) acids cannot close such a ring, and 3-hydroxybenzoic acid has only one –COOH group."
  ],
  [
    "Identify compound X in the following sequence of reactions :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1kixcp2ac/19d19318-7f49-460e-b7aa-6ef28467c3c7/3d1d3050-42e1-11eb-a18d-7b008893a728/file-1kixcp2ad-500w.jpeg]]",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixcqb78/7be6fb99-5805-40d8-bbea-77cabc98977a/5fcedf40-42e1-11eb-a18d-7b008893a728/file-1kixcqb79-423w.jpeg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixcv5a7/62922900-2d7d-4909-be9b-9406ec7835df/e64860f0-42e1-11eb-a18d-7b008893a728/file-1kixcv5a8-405w.jpeg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixcywb8/9d3bd07b-d9d9-41c7-b8e3-df056b969300/4e96cd40-42e2-11eb-a18d-7b008893a728/file-1kixcywb9-420w.jpeg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixczwwe/8d91d794-3f38-4465-bf68-2c1b15cc4f12/6ada36e0-42e2-11eb-a18d-7b008893a728/file-1kixczwwf-461w.jpeg]]"
    ],
    2,
    "NEET 2020 Phase 1 · Preparation Methods For Both Aldehydes And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixd9t2j/b581dbba-3570-4773-9abc-db284711d3b3/7dfc53b0-42e3-11eb-a18d-7b008893a728/file-1kixd9t2k-1040w.jpeg]]"
  ],
  [
    "Reaction between benzaldehyde and acetophenone in presence of dilute NaOH is known as :",
    [
      "Cannizzaro's reaction",
      "Cross Cannizzaro's reaction",
      "Cross Aldol condensation",
      "Aldol condensation"
    ],
    3,
    "NEET 2020 Phase 1 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixdo499/28899d58-02c1-4126-9e4a-c068623bbc1e/0bf483d0-42e5-11eb-a18d-7b008893a728/file-1kixdo49a-860w.jpeg]]\n\nIn the presence of dil. OH[[SUP:-]], benzaldehyde and acetophenone will react to undergo cross-aldol condensation."
  ],
  [
    "Reaction between acetone and methylmagnesium chloride followed by hydrolysis will give :",
    [
      "Sec. butyl alcohol",
      "Tert. butyl alcohol",
      "Isobutyl alcohol",
      "Isopropyl alcohol"
    ],
    2,
    "NEET 2020 Phase 1 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixddc4a/6fdce156-9378-486f-afcc-6872885c36e0/e020afa0-42e3-11eb-a18d-7b008893a728/file-1kixddc4b-680w.jpeg]]"
  ],
  [
    "The reaction that does not give benzoic acid as the major product is",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil60sn/c7e1fc11-f127-4287-904c-c159698e6168/ff373970-cd90-11f1-8742-bb11dc653829/file-6y3zli1mvil60so.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil65df/2148976d-513a-4260-9396-f4950d3b9f10/02c06030-cd91-11f1-9134-b3e96126f840/file-6y3zli1mvil65dg.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil688e/fde04b7b-2795-4905-9228-8cecb5014c54/04f604e0-cd91-11f1-9134-b3e96126f840/file-6y3zli1mvil688f.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil6b7x/6d908b43-f484-4338-b427-4de15fd34a08/0744afd0-cd91-11f1-9134-b3e96126f840/file-6y3zli1mvil6b7y.png]]"
    ],
    4,
    "NEET 2019 (Odisha) · Preparation Properties And Uses Of Carboxylic Acids",
    "Acidified $\\mathrm{KMnO}_{4}$ and $\\mathrm{K}_{2}\\mathrm{Cr}_{2}\\ \\mathrm{O}_{7}$ are strong oxidising agents: they oxidise benzyl alcohol ($\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}$) completely to benzoic acid.\nNaOCl converts the methyl ketone acetophenone ($\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COCH}_{3}$) into sodium benzoate (haloform reaction); $\\mathrm{H}_{3}\\mathrm{O}^{+}$ then gives benzoic acid.\nPCC is a mild oxidising agent and stops at the aldehyde stage: $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}\\ \\rightarrow \\ \\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{CHO}$ (benzaldehyde).\nSo the reaction with PCC does not give benzoic acid."
  ],
  [
    "Carboxylic acids have higher boiling points\nthan aldehydes, ketones and even alcohols of\ncomparable molecular mass. It is due to their",
    [
      "formation of intramolecular H-bonding",
      "formation of carboxylate ion",
      "more extensive association of carboxylic\nacid via van der Waals’ forces of attraction",
      "formation of intermolecular H-bonding."
    ],
    4,
    "NEET 2018 · Preparation Properties And Uses Of Carboxylic Acids",
    "Due to the formation of intermolecular\nH-bonding, association occurs in carboxylic acids. So, they have higher boiling points than aldehydes,\nketones and even alcohols of comparable molecular\nmass.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka1ai866/7f93a6b4-7991-4f44-a8c6-0f15d94d3754/dcec8fe0-92dd-11ea-aedc-f1c8d8e0194b/file-1qpqahkka1ai867-360w.png]]"
  ],
  [
    "Of the following, which is the product formed when cyclohexanone undergoes aldol condensation followed by heating?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4r95dlg/d10bae7f-8227-4972-ab55-9fc71941daca/a313dd40-2a5b-11ea-b02d-85de9d4f33fc/file-7k8kck4r95dlh-413w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4r96b3n/29d8f993-2377-42bb-9bce-f6aae82e8f6e/bcf5b030-2a5b-11ea-b02d-85de9d4f33fc/file-7k8kck4r96b3o-416w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4r96wfs/535d5807-8db5-45d7-91c8-6d59c7941744/cd713380-2a5b-11ea-b02d-85de9d4f33fc/file-7k8kck4r96wft-413w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4r97aoh/1bb94a86-47a1-4c60-b4d5-35dee4179350/d8718410-2a5b-11ea-b02d-85de9d4f33fc/file-7k8kck4r97aoi-416w.jpg]]"
    ],
    1,
    "NEET 2017 · Preparation Methods For Both Aldehydes And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4r9a9ef/b7c89a8c-2d41-4692-bf9b-e7147cdbf5ea/2ae1f270-2a5c-11ea-b02d-85de9d4f33fc/file-7k8kck4r9a9eg-860w.jpg]]"
  ],
  [
    "Consider the reactions,\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4r9k1sp/37156034-e4c8-41f0-9421-29bd4a76d40d/3b19c090-2a5d-11ea-b02d-85de9d4f33fc/file-7k8kck4r9k1sq-500w.jpg]]\n\nIdentify A, X, Y and Z.",
    [
      "A-Methoxymethane, X-Ethanol,\n\nY-Ethanoic acid, Z-Semicarbazide.",
      "A-Ethanal, X-Ethanol,\n\nY-But-2-enal, Z-Semicarbazone.",
      "A-Ethanol, X-Acetaldehyde,\n\nY-Butanone, Z-Hydrazone.",
      "A-Methoxymethane, X-Ethanoic acid,\n\nY-Acetate ion, Z-Hydrazine."
    ],
    2,
    "NEET 2017 · Chemical Reactions For Aldehydes And Ketones",
    "Since, A gives silver mirror test, it must be\nan aldehyde and aldehydes are formed by oxidation\nof 1[[SUP:o]] alcohols. Thus, ‘X’ is a 1[[SUP:o]] alcohol, i.e.,\nCH[[SUB:3]]CH[[SUB:2]]OH.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4r9pert/c71831b3-1a0e-40e3-991e-6ccd3f09333c/d02b5f90-2a5d-11ea-b02d-85de9d4f33fc/file-7k8kck4r9peru-500w.jpg]]"
  ],
  [
    "The correct order of strengths of the carboxylic acids\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4raghs5/ffc448eb-903c-42a5-ba65-d28de55a4961/c1574350-2a60-11ea-b02d-85de9d4f33fc/file-7k8kck4raghs6-860w.jpg]]\n\nis",
    [
      "I > II > III",
      "II > III > I",
      "III > II > I",
      "II > I > III"
    ],
    2,
    "NEET 2016 Phase 2 · Preparation Properties And Uses Of Carboxylic Acids",
    "We know, Acidic strength $\\propto$ – I effect\n\nAs oxygen is more electron withdrawing (II) and\n(III) show greater – I effect than (I). Thus, (I) is least\nacidic. Out of (II) and (III), (II) is more acidic than\n(III) as distance of O increases from —COOH group\nand acidic strength decreases."
  ],
  [
    "The correct structure of the product 'A' formed in the reaction\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4raq5a4/d9d74e2c-7f4b-4fd1-b722-afa337f5da76/cdc697c0-2a61-11ea-b02d-85de9d4f33fc/file-7k8kck4raq5a5-500w.jpg]]",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4rgmaqk/7b6810a3-d096-4508-ac24-8d01b9a20771/d98781c0-2a78-11ea-b02d-85de9d4f33fc/file-7k8kck4rgmaql-161w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4rgy78g/5f0a60cc-811d-4f4d-a94e-34bfd20b8d67/24887200-2a7a-11ea-b02d-85de9d4f33fc/file-7k8kck4rgy78h-155w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4rh9ab9/8f912b75-d690-4e4a-bef3-a96a78daece1/58cfaa50-2a7b-11ea-b02d-85de9d4f33fc/file-7k8kck4rh9aba-161w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4rhclt4/a31a9cb3-281f-4005-9270-6c3a7f66af5d/b51e7e80-2a7b-11ea-b02d-85de9d4f33fc/file-7k8kck4rhclt5-212w.jpg]]"
    ],
    2,
    "NEET 2016 Phase 2 · Tests For Aldehyde And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4ri5ls9/8338a9e4-7b92-46ac-ac9f-ad84cc473593/db90d790-2a7e-11ea-b02d-85de9d4f33fc/file-7k8kck4ri5lsa-680w.jpg]]\n\nWhen H[[SUB:2]], Pd/C catalyst is used then C=C is reduced\nat faster rate than C=O bond."
  ],
  [
    "Which of the following reagents would distinguish cis-cyclopenta-1-2-diol from the trans-isomer?",
    [
      "MnO[[SUB:2]]",
      "Aluminimum isopropoxide",
      "Acetone",
      "Ozone"
    ],
    3,
    "NEET 2016 Phase 1 · Tests For Aldehyde And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4jpewgk/4c912728-d9a1-4fce-add2-abe407f01c1e/f8cd9940-2634-11ea-9e2f-733b46d80788/file-7khtfk4jpewgl-500w.jpg]]\n\nTrans isomer does not react with acetone as removal\nof H[[SUB:2]]O molecule is difficult."
  ],
  [
    "The correct statement regarding a carbonyl compound with a hydrogen atom on its alpha-carbon, is",
    [
      "a carbonyl compound with a hydrogen atom on its alpha-carbon rapidly equilibrates with its corresponding enol and this process is known as carbonylation",
      "a carbonyl compound with a hydrogen atom on its alpha-carbon rapidly equilibrates with its corresponding enol and this process is known as keto-enol tautomerism",
      "a carbonyl compound with a hydrogen atom on its alpha-carbon never equilibrates with its corresponding enol",
      "a carbonyl compound with a hydrogen atom on its alpha-carbon rapidly equilibrates with its corresponding enol and this process is known as aldehyde-ketone equilibration."
    ],
    2,
    "NEET 2016 Phase 1 · Chemical Reactions For Aldehydes And Ketones",
    "Keto-enol tautomerism is as follows :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4jpo8u0/d0f62d43-aacb-43da-abfd-431b8d579494/fca4c380-2635-11ea-9e2f-733b46d80788/file-7khtfk4jpo8u1-458w.jpg]]"
  ],
  [
    "The oxidation of benzene by V[[SUB:2]]O[[SUB:5]] in the presence of air produces",
    [
      "maleic anhydride",
      "benzoic acid",
      "benzaldehyde",
      "benzoic anhydride."
    ],
    1,
    "AIPMT 2015 · Method Of Preparation For Aldehydes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4jqd6oh/01a6db0e-df88-4dfe-b9cd-9ffee54d782b/b2356810-2638-11ea-9e2f-733b46d80788/file-7khtfk4jqd6oi-860w.jpg]]"
  ],
  [
    "Reaction of a carbonyl compound with one of the following reagents involves nucleophilic addition followed by elimination of water. The reagent is",
    [
      "hydrazine in presence of feebly acidic solution",
      "hydrocyanic acid",
      "sodium hydrogen sulphate",
      "a Grignard reagent."
    ],
    1,
    "AIPMT 2015 · Chemical Reactions For Aldehydes And Ketones",
    "Carbonyl compounds react with ammonia\nderivatives in weakly acidic medium as follows :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4jqgql7/8b561353-2374-4aaa-9ec1-dd606902ba52/1503e6b0-2639-11ea-9e2f-733b46d80788/file-7khtfk4jqgql8-680w.jpg]]"
  ],
  [
    "Which one of the following esters gets hydrolysed most easily under alkaline conditions?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4riu806/c7bd1973-c960-4be0-9a6a-ed9773f85d2d/88264a60-2a81-11ea-b02d-85de9d4f33fc/file-7k8kck4riu807-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4rivjvb/8815bba7-cf46-472d-b943-ee754e96534a/ad1fc670-2a81-11ea-b02d-85de9d4f33fc/file-7k8kck4rivjvc-405w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4riwyhy/f6043101-3871-4e2d-9e8c-f9875ffcd97b/d43bd460-2a81-11ea-b02d-85de9d4f33fc/file-7k8kck4riwyhz-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4riyopj/464768d5-4754-4a6b-a1fe-6bf084ff024c/044a3a70-2a82-11ea-b02d-85de9d4f33fc/file-7k8kck4riyopk-320w.jpg]]"
    ],
    4,
    "AIPMT 2015 · Preparation Properties And Uses Of Carboxylic Acids",
    "Among the substituent attached to the\nbenzene ring, –NO[[SUB:2]] group is the most electron\nwithdrawing, thus withdraws electron density\nfrom carbonyl carbon thus facilitate the attack\nof OH[[SUP:–]] ion."
  ],
  [
    "Treatment of cyclopentanone\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3etggie/16537c5e-b358-435c-a1f6-4b5b57b416f7/a5fde360-0fb8-11ea-a7bc-b7b08ce8d541/file-7kejek3etggif-293w.jpg]]\n\nwith methyl lithium gives which of the following species ?",
    [
      "Cyclopentanonyl radical",
      "Cyclopentanonyl biradical",
      "Cyclopentanonyl anion",
      "Cyclopentanonyl cation"
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3etn1x7/0568c04c-bff4-41c9-9820-35aa51953b61/5d62e4b0-0fb9-11ea-a7bc-b7b08ce8d541/file-7kejek3etn1x8-484w.jpg]]"
  ],
  [
    "An organic compound 'X' having molecular formula C[[SUB:5]]H[[SUB:10]]O yields phenylhydrazone and gives negative response to the iodoform test and Tollens' test. It produces n-pentane on reduction. 'X' could be",
    [
      "3-pentanone",
      "n-amyl alcohol",
      "pentanal",
      "2-pentanone"
    ],
    1,
    "AIPMT 2015 Cancelled Paper · Tests For Aldehyde And Ketones",
    "As the compound X yields phenyl hydrazone\nand gives negative response to the iodoform test\nand Tollen’s test so it must contain a C = O group\nbut neither a methyl ketone nor an aldehyde.\nThus, the structure of X will be\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1lrsm0pel/f075f436-379f-4d5c-85bd-00d3b491ef02/83d66dc0-bb2b-11ee-bd74-6fd9e225e2b1/file-6y3zli1lrsm0pem.png]]"
  ],
  [
    "Which one is most reactive towards nucleophilic addition reaction?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4rj9lfn/9eaba957-ef0c-43fc-9e24-e47a4103eed5/33a93130-2a83-11ea-b02d-85de9d4f33fc/file-7k8kck4rj9lfo-318w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4rjhuoj/f35fa445-6349-4293-b93e-32f0950c7371/1946ee30-2a84-11ea-b02d-85de9d4f33fc/file-7k8kck4rjhuok-357w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4rjjq47/b562349b-82f0-4ccb-a7e5-08f7bd098894/4d5e8070-2a84-11ea-b02d-85de9d4f33fc/file-7k8kck4rjjq48-175w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4rjlh3u/6a37a9ab-e306-4d60-9035-edad011abd3f/7e0703a0-2a84-11ea-b02d-85de9d4f33fc/file-7k8kck4rjlh3v-175w.jpg]]"
    ],
    4,
    "AIPMT 2014 · Reactions Involving Aldehydes",
    "Electron withdrawing (–I, –M) groups are more\nreactive towards nucleophilic addition reactions.\nThus, correct order is :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4rjorwm/c7809095-1255-4ad6-90f9-ab7ecf85994f/d9cc0e60-2a84-11ea-b02d-85de9d4f33fc/file-7k8kck4rjorwn-320w.jpg]]"
  ],
  [
    "Reaction by which benzaldehyde cannot be prepared",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k54e8c9e/02cda25c-e111-41b2-ac3a-36fcee7339b2/b38fb810-3195-11ea-92dd-4b9c3519996f/file-7k9k2k54e8c9f-680w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k54eodyj/bdfdc170-2aeb-442b-acc2-7eccfb7e7e4f/71d1f7b0-3197-11ea-92dd-4b9c3519996f/file-7k9k2k54eodyk-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k54ep8t0/0826d9e0-ca22-4c8f-a11a-c4d9b7e515a2/89a5f940-3197-11ea-92dd-4b9c3519996f/file-7k9k2k54ep8t1-680w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k54epqm0/8bfe65ac-ee80-4de5-869a-8cdfbd839cf6/97671780-3197-11ea-92dd-4b9c3519996f/file-7k9k2k54epqm1-680w.jpg]]"
    ],
    2,
    "NEET 2013 · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k54eyunj/7d55cdf0-e153-46d1-b7c8-67fd1d05071e/94cec3f0-3198-11ea-92dd-4b9c3519996f/file-7k9k2k54eyunk-320w.jpg]]"
  ],
  [
    "The order of stability of the following tautomeric compounds is\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9jyu5/5cd9fc2e-e611-4833-83cc-9502a64bd655/1fdf2cd0-d630-11f1-a59d-f97ee908d368/file-6y3zli1mvy9jyu6.png]]",
    [
      "II > I > III",
      "II > III > I",
      "I > II > III",
      "III > II > I"
    ],
    4,
    "NEET 2013 · Chemical Reactions For Aldehydes And Ketones",
    "Enolic form predominates in compounds\ncontaining two carbonyl groups separated by a\n–CH[[SUB:2]]\ngroup. This is due to following two\nfactors.\n\n(i) Presence of conjugation which increases\nstability.\n\n(ii) Formation of intramolecular hydrogen\nbond between enolic hydroxyl group and\nsecond carbonyl group which leads to\nstabilisation of the molecule.\n\nHence the correct answer is III > II > I"
  ],
  [
    "Consider the reaction :\n\nRCHO + NH[[SUB:2]]NH[[SUB:2]] $\\rightarrow$ RCH $=$ N $-$ NH[[SUB:2]]\n\nWhat sort of reaction is it?",
    [
      "Electrophilic addition-elimination reaction",
      "Free radical addition-elimination reaction",
      "Electrophilic substitution-elimination reaction",
      "Nucleophilic addition-elimination reaction"
    ],
    4,
    "AIPMT 2012 Mains · Chemical Reactions For Aldehydes And Ketones",
    "RCHO + NH[[SUB:2]]NH[[SUB:2]] $\\rightarrow$ RCH $=$ N $-$ NH[[SUB:2]]\n\nSuch reactions take place in slightly acidic\nmedium and involve nucleophilic addition of the\nammonia derivative."
  ],
  [
    "Consider the following reaction\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k55nc17k/1f1dcffe-caa0-4f46-b5a9-581e07ab85c8/1512e200-3246-11ea-92dd-4b9c3519996f/file-7k9k2k55nc17l-320w.jpg]]\n\nThe product A is",
    [
      "C[[SUB:6]]H[[SUB:5]]CHO",
      "C[[SUB:6]]H[[SUB:5]]OH",
      "C[[SUB:6]]H[[SUB:5]]COCH[[SUB:3]]",
      "C[[SUB:6]]H[[SUB:5]]Cl"
    ],
    1,
    "AIPMT 2012 Mains · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k55np3qk/5af9a365-4a7f-4eee-b923-092aa4f5db59/808b96c0-3247-11ea-92dd-4b9c3519996f/file-7k9k2k55np3ql-420w.jpg]]\n\nIt is Rosenmund’s reaction."
  ],
  [
    "CH[[SUB:3]]CHO and C[[SUB:6]]H[[SUB:5]]CH[[SUB:2]]CHO can be distinguished chemically by",
    [
      "Benedict's test",
      "Iodoform test",
      "Tollen's reagent test",
      "Fehling's solution test"
    ],
    2,
    "AIPMT 2012 Prelims · Tests For Aldehyde And Ketones",
    "CH[[SUB:3]]CHO gives Iodoform test but\nC[[SUB:6]]H[[SUB:5]]CH[[SUB:2]]CHO does not give Iodoform test due\nto absence of methyl group."
  ],
  [
    "The correct order of decreasing acid strength of trichloroacetic acid (A), trifluoroacetic acid (B), acetic acid (C) and formic acid (D) is",
    [
      "B > A > D > C",
      "B > D > C > A",
      "A > B > C > D",
      "A > C > B > D"
    ],
    1,
    "AIPMT 2012 Prelims · Preparation Properties And Uses Of Carboxylic Acids",
    "As –I effect increases, COOH group\nbecomes more electron deficient and tendency to\nloose H[[SUP:+]]\nions increases i.e., acid strength increases.\nAs +I effect increases, acid strength decreases.\nThus, correct order of acid strength is\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4jsfcxg/ef18d9a8-99cf-4ba3-9964-afdb62f8e1ce/c0e99f40-2640-11ea-9e2f-733b46d80788/file-7khtfk4jsfcxh-500w.jpg]]"
  ],
  [
    "Predict the products in the given reaction.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k54gzzls/d02e68d5-aa57-4b95-8cda-231083f9bb6a/86b33000-31a0-11ea-92dd-4b9c3519996f/file-7k9k2k54gzzlt-320w.jpg]]",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k54h0p6v/2e265fda-a081-488c-a12b-68d777e079a7/9a76d970-31a0-11ea-92dd-4b9c3519996f/file-7k9k2k54h0p6w-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k54h1h9l/77762f7e-ff5b-463f-9ec3-b5b4c1fd68e1/b02710a0-31a0-11ea-92dd-4b9c3519996f/file-7k9k2k54h1h9m-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k54h22dd/9dbaff13-2da9-4bf1-9b7f-8a0f0a7920c7/c0747f10-31a0-11ea-92dd-4b9c3519996f/file-7k9k2k54h22de-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k54h2m59/f2796672-4a52-46db-a2c6-fce8e12b235c/cfbb04d0-31a0-11ea-92dd-4b9c3519996f/file-7k9k2k54h2m5a-500w.jpg]]"
    ],
    3,
    "AIPMT 2012 Prelims · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k54h61rv/3e906414-9f0c-4fdd-87f1-be7fb94fc693/2f3af4b0-31a1-11ea-92dd-4b9c3519996f/file-7k9k2k54h61rw-320w.jpg]]"
  ],
  [
    "Acetone is treated with excess of ethanol in the presence of hydrochloric acid. The product obtained is",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k54uqgno/18d99755-7f7c-41e4-b754-a50a694c2948/3d96d940-31d6-11ea-92dd-4b9c3519996f/file-7k9k2k54uqgnp-481w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k54urwea/06a545e5-4cdc-43b3-8c16-3100c623f900/658e7a20-31d6-11ea-92dd-4b9c3519996f/file-7k9k2k54urweb-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k54utpdw/90fb1124-7716-4ef5-9df0-e61b4f798bfd/97c25840-31d6-11ea-92dd-4b9c3519996f/file-7k9k2k54utpdx-404w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k54uv8u7/3c93f32e-d752-4c54-a796-6f06663fa4a4/c29860f0-31d6-11ea-92dd-4b9c3519996f/file-7k9k2k54uv8u8-404w.jpg]]"
    ],
    4,
    "AIPMT 2012 Prelims · Tests For Aldehyde And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k54v55sh/9b65e80f-4115-47d4-964e-0619e0e37931/d6553720-31d7-11ea-92dd-4b9c3519996f/file-7k9k2k54v55si-500w.jpg]]"
  ],
  [
    "Match the compounds given in List-I with List-II and select the suitable option using the code given below.\n\n[[TABLE]]\n[[TH]]List-I || List-II\n(A) || Benzaldehyde || (i) || Phenolphthalein\n(B) || Phthalic anhydride || (ii) || Benzoin condensation\n(C) || Phenyl benzoate || (iii) || Oil of wintergreen\n(D) || Methyl salicylate || (iv) || Fries rearrangement\n[[/TABLE]]",
    [
      "(A)-(iv), (B)-(i), (C)-(iii), (D)-(ii)",
      "(A)-(iv), (B)-(ii), (C)-(iii), (D)-(i)",
      "(A)-(ii), (B)-(iii), (C)-(iv), (D)-(i)",
      "(A)-(ii), (B)-(i), (C)-(iv), (D)-(iii)"
    ],
    4,
    "AIPMT 2011 Mains · Reactions Involving Aldehydes",
    "(A) Benzaldehyde (ii) Benzoin\ncondensation\n\n(B) Phthalic anhydride (i) Phenolphthalein\n\n(C) Phenyl benzoate (iv) Fries\nrearrangement\n\n(D) methyl salicylate (iii) Oil of\nwintergreen"
  ],
  [
    "The order of reactivity of phenyl magnesium bromide (PhMgBr) with the following compounds:\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k55p4b7s/86cac63f-53e6-4bc2-bf5c-48253ff732df/1096a480-324d-11ea-92dd-4b9c3519996f/file-7k9k2k55p4b7t-680w.jpg]]",
    [
      "III > II > I",
      "II > I > III",
      "I > III > II",
      "I > II > III"
    ],
    4,
    "AIPMT 2011 Mains · Chemical Reactions For Aldehydes And Ketones",
    "The reactivity of the carbonyl group\ntowards the nucleophilic addition reactions\ndepend upon the magnitude of the positive\ncharge on the carbonyl carbon atom (electronic\nfactor) and also on the crowding around the carboxyl carbon atom in the transition state\n(steric factor). Both these factors predict the\nfollowing order\n\nI > II > III"
  ],
  [
    "An organic compound A on treatment with NH[[SUB:3]] gives B, which on heating gives C. C when treated with Br[[SUB:2]] in the presence of KOH produces ethyl amine. Compound A is",
    [
      "CH[[SUB:3]]COOH",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]COOH",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k55v9x8p/1a0168e2-406e-4ad9-b0da-1da8cdf12cb1/236c5790-3265-11ea-92dd-4b9c3519996f/file-7k9k2k55v9x8q-378w.jpg]]",
      "CH[[SUB:3]]CH[[SUB:2]]COOH"
    ],
    4,
    "AIPMT 2011 Mains · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k55veaqq/a1ee6401-3cb4-4d6b-8552-b45789958f3d/9d16bc20-3265-11ea-92dd-4b9c3519996f/file-7k9k2k55veaqr-497w.jpg]]"
  ],
  [
    "Which one is a nucleophilic substitution reaction among the following ?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hmpkub/31e79807-c6ed-4168-accd-d0dcde3828ce/9da9f130-1144-11ea-a7bc-b7b08ce8d541/file-7kejek3hmpkuc-680w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hms9hx/ac2f18bc-d99d-4d85-9c01-06cdf9b8e7e1/e8540450-1144-11ea-a7bc-b7b08ce8d541/file-7kejek3hms9hy-500w.jpg]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9op46/9a3f7b74-1cf7-48b0-afa8-207e433d7aee/a3686c60-d630-11f1-a59d-f97ee908d368/file-6y3zli1mvy9op47.png]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hn8efa/1525c6aa-4459-4aee-8955-af4c35c9758d/a9148a60-1146-11ea-a7bc-b7b08ce8d541/file-7kejek3hn8efb-500w.jpg]]"
    ],
    3,
    "AIPMT 2011 Prelims · Chemical Reactions For Aldehydes And Ketones",
    "Because of high electronegativities of the\nhalogen atom, the carbon halogen (C – X) bond is a highly\npolarised covalent bond. Thus, the carbon atom\nof the C – X bond becomes a good site for attack\nby nucleophiles (electron rich species).\nNucleophilic substitution reactions are the most\ncommon reactions of alkyl halides."
  ],
  [
    "Clemmensen reduction of a ketone is carried out in the presence of which of the following?",
    [
      "Glycol with KOH",
      "Zn-Hg with HCl",
      "LiAlH[[SUB:4]]",
      "H[[SUB:2]] and Pt as catalyst"
    ],
    2,
    "AIPMT 2011 Prelims · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4jtivtp/01d2ec6e-82c0-400d-9e12-522f90ebce15/0c10d4d0-2645-11ea-9e2f-733b46d80788/file-7khtfk4jtivtq-320w.jpg]]"
  ],
  [
    "Which one of the following compounds will be most readily dehydrated?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4mu6jvd/113cc422-305f-4218-9ebc-aad6b3da41dc/f832e980-27ed-11ea-b02d-85de9d4f33fc/file-7k8kck4mu6jve-402w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4mum50h/7041b3c9-82d8-40cb-bf96-29e9729b92f7/a9ab1510-27ef-11ea-b02d-85de9d4f33fc/file-7k8kck4mum50i-400w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4mvp1ey/e6a26264-89c2-4271-921f-1ee0769499a6/e3720ca0-27f3-11ea-b02d-85de9d4f33fc/file-7k8kck4mvp1ez-402w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4mwbjei/5d8d62e9-7470-42e8-bd84-7cbf5e0a32ad/552445a0-27f6-11ea-b02d-85de9d4f33fc/file-7k8kck4mwbjej-402w.jpg]]"
    ],
    3,
    "AIPMT 2010 Mains · Chemical Reactions For Aldehydes And Ketones",
    "The intermediate is carbocation which is\ndestabilised by C = O group (present on -\ncarbon to the –OH group) in the first three cases.\nIn (c), –hydrogen is more acidic which can be\nremoved as water. Moreover, the positive charge\non the intermediate carbocation is relatively away\nfrom the C = O group."
  ],
  [
    "In a set of reactions, ethylbenzene yielded a product D.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8h3h6qe/1c9830a2-f044-44be-a49e-44587d098b96/7bbbb670-73f6-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8h3h6qf-860w.jpg]]\n\nD would be",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8e0p5n5/e71f00ed-9b11-4a5a-ae09-cc58e6a7c53f/44072410-7245-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8e0p5n6-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8h3wt1v/3dd2e2e5-9956-4c1a-b826-febd3ffb6e07/2e1c4630-73f8-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8h3wt1w-465w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8h3cl4e/17a21960-09a4-49a1-bcb2-387d47ff6b18/fbcd50e0-73f5-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8h3cl4f-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8h3fac4/126ebe0f-f65f-4473-9f9b-f8da64b0b44e/46e60450-73f6-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8h3fac5-392w.jpg]]"
    ],
    4,
    "AIPMT 2010 Prelims · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8h40ive/5859b7d9-0981-4eb6-b147-fae5de98a885/957bbea0-73f8-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8h40ivf-320w.png]]"
  ],
  [
    "Which of the following reactions will not result in the formation of carbon-carbon bonds?",
    [
      "Reimer-Tiemann reaction",
      "Cannizzaro reaction",
      "Wurtz reaction",
      "Friedel-Crafts acylation"
    ],
    2,
    "AIPMT 2010 Prelims · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4jxbf9k/5e69e074-200f-4c17-a168-88035a20d3c2/e1206880-2653-11ea-9e2f-733b46d80788/file-7khtfk4jxbf9l-320w.jpg]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4jxd7fh/74ed6bb6-ea30-4e7f-94f5-7c7770057ee6/12b128d0-2654-11ea-9e2f-733b46d80788/file-7khtfk4jxd7fi-320w.jpg]]\n\nHere you can see no new C–C bond is formed in\nCannizzaro reaction."
  ],
  [
    "Among the given compounds, the most susceptible to nucleophilic attack at the carbonyl group is",
    [
      "CH[[SUB:3]]COOCH[[SUB:3]]",
      "CH[[SUB:3]]CONH[[SUB:2]]",
      "CH[[SUB:3]]COOCOCH[[SUB:3]]",
      "CH[[SUB:3]]COCl"
    ],
    4,
    "AIPMT 2010 Prelims · Chemical Reactions For Aldehydes And Ketones",
    "CH[[SUB:3]]COCl is most susceptible to\nnucleophilic attack. The susceptibility of a substrate\ntowards nucleophilic attack depends on how good\na leaving group is attached to it. Cl[[SUP:–]]\nis a weak base\nand therefore a good leaving group."
  ],
  [
    "Trichloroacetaldehyde, CCl[[SUB:3]]CHO reacts with chlorobenzene in presence of sulphuric acid and produces",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4mwn7wv/1ff6f4ad-ee9c-42b8-a5ac-d43a443dda19/99f9c5f0-27f7-11ea-b02d-85de9d4f33fc/file-7k8kck4mwn7ww-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4nxo0l4/e1f9599b-7203-4cdd-ae85-9a28ad54a673/61e76780-2888-11ea-b02d-85de9d4f33fc/file-7k8kck4nxo0l5-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4nxuf7z/565d70b0-1029-4180-9898-979fa83b0c00/141061f0-2889-11ea-b02d-85de9d4f33fc/file-7k8kck4nxuf80-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4nxqogk/db1afd06-eb03-4f4a-a396-66973fb5384f/abf6c140-2888-11ea-b02d-85de9d4f33fc/file-7k8kck4nxqogl-500w.jpg]]"
    ],
    3,
    "AIPMT 2009 · Reactions Involving Aldehydes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4ny6qfq/e33a362b-15d9-450f-ab87-e20f4fde8535/6a6fef60-288a-11ea-b02d-85de9d4f33fc/file-7k8kck4ny6qfr-1220w.jpg]]"
  ],
  [
    "Propionic acid with Br[[SUB:2]]/P yields a dibromo product. Its structure would be",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4oegyw7/f561f2c6-f991-4ae0-9b3b-ce6cc897e7f6/1920db70-28ca-11ea-b02d-85de9d4f33fc/file-7k8kck4oegyw8-500w.jpg]]",
      "CH[[SUB:2]](Br) $-$ CH[[SUB:2]] $-$ COBr",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4oemwg7/0390819d-40c6-4118-914a-2be7b788461f/be184d70-28ca-11ea-b02d-85de9d4f33fc/file-7k8kck4oemwg8-500w.jpg]]",
      "CH[[SUB:2]](Br) $-$ CH(Br) $-$ COOH"
    ],
    3,
    "AIPMT 2009 · Preparation Properties And Uses Of Carboxylic Acids",
    "This is Hell–Volhard–Zelinsky reaction.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4ohb3vj/6e1415e4-b00b-4fb3-a761-c14d8cf16cea/31824ef0-28d5-11ea-b02d-85de9d4f33fc/file-7k8kck4ohb3vk-500w.jpg]]\n\nIn\nthis reaction, acids containing $\\alpha$-H react with\nBr[[SUB:2]]\n/red P giving product in which the $\\alpha$-hydrogens\nare substituted by Br."
  ],
  [
    "A strong base can abstract an $\\alpha$-hydrogen from",
    [
      "ketone",
      "alkane",
      "alkene",
      "amine"
    ],
    1,
    "AIPMT 2008 · Chemical Reactions For Aldehydes And Ketones",
    "As the carbonyl carbon is electron deficient so\nmost susceptible to attack by ncleophilic reagent or\nbase.\n\nThus $\\alpha$-hydrogen is the easily obstructed from\nketones by a base."
  ],
  [
    "The relative reactivities of acyl compounds towards nucleophilic substitution are in the order of",
    [
      "Acid anhydride > Amide > Ester > Acyl chloride",
      "Acyl chloride > Ester > Acid anhydride > Amide",
      "Acyl chloride > Acid anhydride > Ester > Amide",
      "Ester > Acyl chloride > Amide > Acid anhydride."
    ],
    3,
    "AIPMT 2008 · Tests For Aldehyde And Ketones",
    "The more the basic character of the leaving\ngroup, the lesser is the reactivity the basic\ncharacter follows the order\n\nNH[[SUB:2]][[SUP:–]] > OR[[SUP:–]] > RCOO[[SUP:–]] > Cl[[SUP:–]]\n\nHence, the relative reactivities of acyl\ncompounds towards nucleophilic substitution\nfollow the order\n\nAcyl halides > Acid anhydride\n> Ester > Amide."
  ],
  [
    "Acetophenone when reacted with a base, C[[SUB:2]]H[[SUB:5]]ONa, yields a stable compound which has the structure",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4olqxmj/15731c87-3934-4854-a0f3-bef0bd2abf15/8e24d8b0-28e6-11ea-b02d-85de9d4f33fc/file-7k8kck4olqxmk-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4olsycp/235fb9b0-7b3e-493d-ba8e-017bf5f96263/c652dd90-28e6-11ea-b02d-85de9d4f33fc/file-7k8kck4olsycq-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4om0tg5/2b2e626f-5b9b-40bf-8aad-cabe8d3056be/a1022450-28e7-11ea-b02d-85de9d4f33fc/file-7k8kck4om0tg6-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4om2tvg/9b5335f9-1886-434a-8441-3580a5ded00c/d8f47fc0-28e7-11ea-b02d-85de9d4f33fc/file-7k8kck4om2tvh-320w.jpg]]"
    ],
    3,
    "AIPMT 2008 · Chemical Reactions For Aldehydes And Ketones",
    "This reaction is known as aldol condensation.\n\nC[[SUB:2]]H[[SUB:5]]ONa $\\Rightarrow$ C[[SUB:2]]H[[SUB:5]]O[[SUP:-]] + Na[[SUP:+]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4ond5zf/187e87b3-5f59-417f-a980-b89ad8c16801/e187d5b0-28ec-11ea-b02d-85de9d4f33fc/file-7k8kck4ond5zg-500w.jpg]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4onf7bm/8f05e3c7-dd54-4bd1-97a9-b5393942f77b/1a2edb20-28ed-11ea-b02d-85de9d4f33fc/file-7k8kck4onf7bn-320w.jpg]]"
  ],
  [
    "Reduction of aldehydes and ketones into hydrocarbons using zinc amalgam and conc. HCl is called",
    [
      "Cope reduction",
      "Dow reduction",
      "Wolf-Kishner reduction",
      "Clemmensen reduction"
    ],
    4,
    "AIPMT 2007 · Chemical Reactions For Aldehydes And Ketones",
    "Clemmensen reduction : Aldehydes and\nketones are reduced to the corresponding alkanes\nby means of amalgamated Zinc and HCl.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4r4kt8m/c2937e55-6e2a-4216-8030-eb5b943e489a/c2a73a60-2a49-11ea-b02d-85de9d4f33fc/file-7k8kck4r4kt8n-500w.jpg]]"
  ],
  [
    "The product formed in Aldol condensation is",
    [
      "a beta-hydroxy aldehyde or a beta-hydroxy ketone",
      "an alpha-hydroxy aldehyde or ketone",
      "an alpha, beta unsaturated ester",
      "a beta-hydroxy acid."
    ],
    1,
    "AIPMT 2007 · Chemical Reactions For Aldehydes And Ketones",
    "The aldehydes or ketones containing $\\alpha$-H\natom in presence of dilute alkali undergo self\ncondensation reaction to form $\\beta$-hydroxyaldehyde\nor $\\beta$-hydroxyketone. This reaction is known as Aldol\ncondensation."
  ],
  [
    "Which one of the following on treatment with 50% aqueous sodium hydroxide yields the corresponding alcohol and acid?",
    [
      "C[[SUB:6]]H[[SUB:5]]CHO",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]CHO",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k56om8f5/ca1c92aa-c415-4b3f-bb6b-aef50ca2364e/e2838910-32d7-11ea-92dd-4b9c3519996f/file-7k9k2k56om8f6-323w.jpg]]",
      "C[[SUB:6]]H[[SUB:5]]CH[[SUB:2]]CHO"
    ],
    1,
    "AIPMT 2007 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k56ox85w/5a0eabe3-7da1-485e-8b74-c99a7d65573e/14374540-32d9-11ea-92dd-4b9c3519996f/file-7k9k2k56ox85x-480w.jpg]]"
  ],
  [
    "Consider the following compounds\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k56p3uv2/e0adb5ce-e7af-4481-b41a-d9658f14de3f/cc9af1e0-32d9-11ea-92dd-4b9c3519996f/file-7k9k2k56p3uv3-320w.jpg]]\n\nThe correct decreasing order of their reactivity towards hydrolysis is",
    [
      "(i) > (ii) > (iii) > (iv)",
      "(iv) > (ii) > (i) > (iii)",
      "(ii) > (iv) > (i) > (iii)",
      "(ii) > (iv) > (iii) > (i)"
    ],
    3,
    "AIPMT 2007 · Chemical Reactions For Aldehydes And Ketones",
    "The ease of hydrolysis depends upon the\nmagnitude of the +ve charge on the carbonyl group.\nElectron-withdrawing groups increase the\nmagnitude of positive charge and electron donating\ngroups decrease the magnitude of positive charge.\nHence, the decreasing order of reactivity towards\nhydrolysis is\n\n(ii) > (iv) > (i) > (iii)"
  ],
  [
    "Which of the following represents the correct order of the acidity in the given compounds ?",
    [
      "FCH[[SUB:2]]COOH > CH[[SUB:3]]COOH > BrCH[[SUB:2]]COOH > ClCH[[SUB:2]]COOH",
      "BrCH[[SUB:2]]COOH > ClCH[[SUB:2]]COOH > FCH[[SUB:2]]COOH > CH[[SUB:3]]COOH",
      "FCH[[SUB:2]]COOH > ClCH[[SUB:2]]COOH > BrCH[[SUB:2]]COOH > CH[[SUB:3]]COOH",
      "CH[[SUB:3]]COOH > BrCH[[SUB:2]]COOH > ClCH[[SUB:2]]COOH > FCH[[SUB:2]]COOH"
    ],
    3,
    "AIPMT 2007 · Preparation Properties And Uses Of Carboxylic Acids",
    "Acidity decreases as the –I effect of the group\ndecreases, F is the most electronegative atom and\nhence it has highest –I effect among the halogens.\n\nFCH[[SUB:2]]COOH > ClCH[[SUB:2]]COOH > BrCH[[SUB:2]]COOH > CH[[SUB:3]]COOH"
  ],
  [
    "A carbonyl compound reacts with hydrogen cyanide to form cyanohydrin which on hydrolysis forms a racemic mixture of $\\alpha$-hydroxy acid. The carbonyl compound is",
    [
      "formaldehyde",
      "acetaldehyde",
      "acetone",
      "diethyl ketone"
    ],
    2,
    "AIPMT 2006 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k8kck4r738h4/32878ae4-7a51-4412-9198-196923e15e24/953ee280-2a53-11ea-b02d-85de9d4f33fc/file-7k8kck4r738h5-500w.jpg]]"
  ],
  [
    "Nucleophilic addition reaction will be most favoured in",
    [
      "CH[[SUB:3]]CHO",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k56pc7ta/fdf5235d-1dea-4486-9a70-d6e8ce31490e/b51541f0-32da-11ea-92dd-4b9c3519996f/file-7k9k2k56pc7tb-472w.jpg]]",
      "(CH[[SUB:3]])[[SUB:2]]C $=$ O",
      "CH[[SUB:3]]CH[[SUB:2]]CHO"
    ],
    1,
    "AIPMT 2006 · Chemical Reactions For Aldehydes And Ketones",
    "Aldehydes are more reactive than ketones\ndue to +I effect of –CH[[SUB:3]]\ngroup. There are two –CH[[SUB:3]]\ngroup in acetone which reduces +ve charge\ndensity on carbon atom of carbonyl group. More\nhindered carbonyl group too becomes less\nreactive. So in the given case CH[[SUB:3]]CHO is the\nright choice."
  ],
  [
    "In a set of reactions propionic acid yielded a compound D.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k56q61ym/a828b704-3024-48e2-8ade-f98661af216e/f2d618e0-32dd-11ea-92dd-4b9c3519996f/file-7k9k2k56q61yn-680w.jpg]]\n\nThe structure of D would be",
    [
      "CH[[SUB:3]]CH[[SUB:2]]NH[[SUB:2]]",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]NH[[SUB:2]]",
      "CH[[SUB:3]]CH[[SUB:2]]CONH[[SUB:2]]",
      "CH[[SUB:3]]CH[[SUB:2]]NHCH[[SUB:3]]"
    ],
    1,
    "AIPMT 2006 · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k56qa51y/3bec81b0-b2eb-4192-90a4-f0b773e8ceee/64763b60-32de-11ea-92dd-4b9c3519996f/file-7k9k2k56qa51z-408w.jpg]]"
  ],
  [
    "Self condensation of two moles of ethyl acetate in presence of sodium ethoxide yields",
    [
      "ethyl propionate",
      "ethyl butyrate",
      "acetoacetic ester",
      "methyl acetoacetate"
    ],
    3,
    "AIPMT 2006 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k56qdnww/c6eadf79-a15a-4824-b093-6b48668ce0bf/c6753500-32de-11ea-92dd-4b9c3519996f/file-7k9k2k56qdnwx-320w.jpg]]"
  ],
  [
    "The major organic product formed from the following reaction :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k56qhfic/d4a35b9c-a333-41d2-a878-a7d877d4f76e/2f33c840-32df-11ea-92dd-4b9c3519996f/file-7k9k2k56qhfid-320w.jpg]]\n\nis",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k56s670l/853439e1-6aae-488f-a863-e1352274ddd7/c8ffd350-32e5-11ea-92dd-4b9c3519996f/file-7k9k2k56s670m-438w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k56tqamg/71f160e9-7c0c-4a86-ba98-e6a1ae193b12/e1190c80-32eb-11ea-92dd-4b9c3519996f/file-7k9k2k56tqamh-319w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k56u6eov/9b4b282f-ca18-43d9-8b69-8e40b908c96b/a12f96f0-32ed-11ea-92dd-4b9c3519996f/file-7k9k2k56u6eow-318w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k56u9aoi/1dd21bcc-ef5e-4b9a-8e67-738f418809f3/f1840320-32ed-11ea-92dd-4b9c3519996f/file-7k9k2k56u9aoj-318w.jpg]]"
    ],
    2,
    "AIPMT 2005 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k56uwi09/7ba32777-5be7-4920-ad75-65a851262493/76c938a0-32f0-11ea-92dd-4b9c3519996f/file-7k9k2k56uwi0a-498w.jpg]]"
  ],
  [
    "In a set of reactions acetic acid yielded a product D.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57sbanj/815277ac-8e67-4a28-a843-8eddc9ff45f4/1f8113f0-3373-11ea-92dd-4b9c3519996f/file-7k9k2k57sbank-860w.jpg]]\n\nThe structure of D would be",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57tkxm4/3fdc6d16-79e7-4814-b3a9-a171d1982841/14a6f6c0-3378-11ea-92dd-4b9c3519996f/file-7k9k2k57tkxm5-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57toput/48b758e1-0b09-43f0-90c5-9fdf61f8df63/7de54150-3378-11ea-92dd-4b9c3519996f/file-7k9k2k57topuu-439w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57ttxul/4719eeb5-4fa3-4487-9e57-a62b023796eb/0f1dc4d0-3379-11ea-92dd-4b9c3519996f/file-7k9k2k57ttxum-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57tyizu/c5a8b4af-5016-489c-bb58-f9a995bd4260/8eb000a0-3379-11ea-92dd-4b9c3519996f/file-7k9k2k57tyizv-488w.jpg]]"
    ],
    4,
    "AIPMT 2005 · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57u6xir/41dd33e5-2816-46b8-9628-69fc740d4967/78619830-337a-11ea-92dd-4b9c3519996f/file-7k9k2k57u6xis-320w.jpg]]\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57u79f1/952fb4c4-56d6-45fa-8468-027a4f54a3e8/819231d0-337a-11ea-92dd-4b9c3519996f/file-7k9k2k57u79f2-320w.jpg]]"
  ],
  [
    "The $-$ OH group of an alcohol or the $-$ COOH group of a carboxylic acid can be replaced by $-$ Cl using",
    [
      "phosphorus pentachloride",
      "hypochlorous acid",
      "chlorine",
      "hydrochloric acid"
    ],
    1,
    "AIPMT 2004 · Preparation Properties And Uses Of Carboxylic Acids",
    "ROH + PCl[[SUB:5]] $\\rightarrow$ RCl + POCl[[SUB:3]]\n+ HCl\n\nRCOOH + PCl[[SUB:5]] $\\rightarrow$ RCOCl + POCl[[SUB:3]]\n+ HCl"
  ],
  [
    "Which one of the following can be oxidised to the corresponding carbonyl compound?",
    [
      "2-Hydroxypropane",
      "ortho-Nitrophenol",
      "Phenol",
      "2-Methyl-2-hydroxypropane"
    ],
    1,
    "AIPMT 2004 · Preparation Methods For Both Aldehydes And Ketones",
    "Carbonyl compounds (aldehydes and\nketones) are obtained by the oxidation of 1° and\n2° alcohols respectively. Among the given\noptions, only (a) is 2° alcohol hence it can be\noxidized to ketone.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57uaf4f/2f0bfb1c-3c06-4c8b-acf9-8d3dc0749e79/d967d9f0-337a-11ea-92dd-4b9c3519996f/file-7k9k2k57uaf4g-320w.jpg]]"
  ],
  [
    "In this reaction :\n\nCH[[SUB:3]]CHO + HCN $\\rightarrow$ CH[[SUB:3]]CH(OH)CN\n\n           $\\overset{HOH}{\\longrightarrow }$ CH[[SUB:3]]CH(OH)COOH\n\nan asymmetric centre is generated. The acid obtained would be",
    [
      "$D$-isomer",
      "$L$-isomer",
      "50% $D$ + 50% $L$-isomer",
      "20% $D$ + 80% $L$-isomer"
    ],
    3,
    "AIPMT 2003 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57uei2q/dd5dbd1e-c1af-422d-a5d7-a08e0ae38c4c/4aec5e20-337b-11ea-92dd-4b9c3519996f/file-7k9k2k57uei2r-500w.jpg]]"
  ],
  [
    "When $m$-chlorobenzaldehyde is treated with 50% KOH solution, the product(s) obtained is (are)",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57uilf3/4b7144fd-e3d8-4346-a8ba-a64b0274d597/bcbe17f0-337b-11ea-92dd-4b9c3519996f/file-7k9k2k57uilf4-680w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57ulse7/1707fab4-7ddd-48ba-a034-045e4947a663/158ee8f0-337c-11ea-92dd-4b9c3519996f/file-7k9k2k57ulse8-680w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57uo2q0/21f5596e-7582-4628-bddb-e199c8aea927/55279480-337c-11ea-92dd-4b9c3519996f/file-7k9k2k57uo2q1-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57uq1th/50aeb9ed-6b2a-4087-bb2e-794c3a5949a9/8c132e50-337c-11ea-92dd-4b9c3519996f/file-7k9k2k57uq1ti-500w.jpg]]"
    ],
    2,
    "AIPMT 2003 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57usev6/d493ed31-843f-427b-871b-a0c188411e1a/cdc59220-337c-11ea-92dd-4b9c3519996f/file-7k9k2k57usev7-320w.jpg]]\n\nIt is a Cannizzaro reaction."
  ],
  [
    "$A$ and $B$ in the following reactions are :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57uxby2/412b8362-ce9b-4962-8dfc-c3b798825ac5/568fe1a0-337d-11ea-92dd-4b9c3519996f/file-7k9k2k57uxby3-680w.jpg]]",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57uzhm9/2027af2a-5ee6-4d08-99a5-3b57f468a211/928fd610-337d-11ea-92dd-4b9c3519996f/file-7k9k2k57uzhma-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57v2za4/a8edca18-95a0-45b9-a15c-0d79340b2b16/f3a225c0-337d-11ea-92dd-4b9c3519996f/file-7k9k2k57v2za5-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57v60r8/7f8afc63-e8fb-4be5-8e70-9822e00ef155/48335140-337e-11ea-92dd-4b9c3519996f/file-7k9k2k57v60r9-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57v7zce/b82e5670-297e-45f2-9e59-895fcbf5a057/7eba5ce0-337e-11ea-92dd-4b9c3519996f/file-7k9k2k57v7zcf-500w.jpg]]"
    ],
    4,
    "AIPMT 2003 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57vab25/8693b7a5-922a-4661-8b82-30d692325965/bf6562d0-337e-11ea-92dd-4b9c3519996f/file-7k9k2k57vab26-320w.jpg]]"
  ],
  [
    "In a set of the given reactions, acetic acid yielded a product C.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57w9vg8/929028ad-19e0-44b9-ab40-a7e55b35879f/9c77bf80-3382-11ea-92dd-4b9c3519996f/file-7k9k2k57w9vg9-860w.jpg]]\n\nProduct $C$ would be",
    [
      "CH[[SUB:3]]CH(OH)C[[SUB:2]]H[[SUB:5]]",
      "CH[[SUB:3]]COC[[SUB:6]]H[[SUB:6]]",
      "CH[[SUB:3]]CH(OH)C[[SUB:6]]H[[SUB:5]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57wk7pk/603f4693-2f2c-4338-ba8b-1c44a6da23e8/bc077880-3383-11ea-92dd-4b9c3519996f/file-7k9k2k57wk7pl-316w.jpg]]"
    ],
    4,
    "AIPMT 2003 · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57wul7w/9164fe5e-7c1d-490d-92d5-df96012e28bc/dc8e62c0-3384-11ea-92dd-4b9c3519996f/file-7k9k2k57wul7x-320w.jpg]]"
  ],
  [
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8imji6r/cf7069f3-1290-489b-84c5-8771173d42cb/d24d9940-74cd-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8imji6s-500w.jpg]]\n\nIn the above reaction product P is",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8imchni/9dc49e09-3c24-40ab-ad43-a0fd8756fb03/0f39b7e0-74cd-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8imchnj-267w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8imdurk/87e5635b-5342-45e2-96dd-6ca131fdf490/352a1710-74cd-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8imdurl-267w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8imfb5s/13367211-bb40-4b57-aca4-163f823624c1/5da36b10-74cd-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8imfb5t-267w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8imhzum/4d7b97d1-cc62-4ea1-9df9-15f46b88887d/a8540de0-74cd-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8imhzun-481w.jpg]]"
    ],
    2,
    "AIPMT 2002 · Preparation Properties And Uses Of Carboxylic Acids",
    "Grignard reagent forms addition product with bubbled carbon dioxide which on hydrolysis with HCl yields benzoic acid.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8imajuf/520fd446-3022-4123-b2c9-a8db7e554ace/d94cf070-74cc-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8imajug-320w.png]]"
  ],
  [
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57x8a75/2daa553c-5fd1-4673-a2b6-e10e2d752270/595ef110-3386-11ea-92dd-4b9c3519996f/file-7k9k2k57x8a76-320w.jpg]]\n\nare",
    [
      "resonating structures",
      "tautomers",
      "geometrical isomers",
      "optical isomers."
    ],
    1,
    "AIPMT 2002 · Tests For Aldehyde And Ketones",
    "They are resonating forms because the\nposition of the atomic nuclei remain the same and\nonly electron redistribution has occurred."
  ],
  [
    "In the following reaction product $P$ is\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57xr3m8/6428540f-9e42-42da-907d-fe4bcf85ed14/64a93100-3388-11ea-92dd-4b9c3519996f/file-7k9k2k57xr3m9-472w.jpg]]",
    [
      "RCH[[SUB:2]]OH",
      "RCOOH",
      "RCHO",
      "RCH[[SUB:3]]"
    ],
    3,
    "AIPMT 2002 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57y64r6/9de3b244-4d73-4f75-882e-fbc31a7d9c96/06ad3720-338a-11ea-92dd-4b9c3519996f/file-7k9k2k57y64r7-320w.jpg]]"
  ],
  [
    "Which of the following is incorrect?",
    [
      "FeCl[[SUB:3]] is used in detection of phenol.",
      "Fehling solution is used in detection of glucose",
      "Tollen's reagent is used in detection of unsaturation.",
      "NaHSO[[SUB:3]] is used in detection of carbonyl compound."
    ],
    3,
    "AIPMT 2001 · Tests For Aldehyde And Ketones",
    "Tollen's reagent is used to detect aldehydic\ngroup. Tollen's reagent is an ammonical solution\nof silver nitrate. When aldehyde is added to\nTollen's reagent, silver oxide is reduced to metallic\nsilver which deposits as mirror.\n\nRCHO + Ag[[SUB:2]]O $\\rightarrow$ RCOOH + 2Ag"
  ],
  [
    "Which of the following give positive Fehling solution test?",
    [
      "Sucrose",
      "Glucose",
      "Fats",
      "Protein"
    ],
    2,
    "AIPMT 2001 · Tests For Aldehyde And Ketones",
    "Glucose reduces Fehling solution because\nglucose has free –CHO group which is readily\noxidised."
  ],
  [
    "Which alkene on ozonolysis gives CH[[SUB:3]]CH[[SUB:2]]CHO and CH[[SUB:3]]COCH[[SUB:3]]?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9pos8/70231333-6227-4fbe-afc7-b883d6ebfbce/bef5f380-d630-11f1-a59d-f97ee908d368/file-6y3zli1mvy9pos9.png]]",
      "CH[[SUB:3]]CH[[SUB:2]]CH $=$ CHCH[[SUB:2]]CH[[SUB:3]]",
      "CH[[SUB:3]]CH[[SUB:2]]CH $=$ CHCH[[SUB:3]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8luzeww/c1d1b740-7503-466d-b8e6-5054bd7420ff/2fb38400-7695-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8luzewx-481w.jpg]]"
    ],
    1,
    "AIPMT 2001 · Chemical Reactions For Aldehydes And Ketones",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8lv6tnl/7d3fdede-f6e2-439d-bf33-e09f6950d63d/fdc0b110-7695-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8lv6tnm-500w.png]]"
  ],
  [
    "First product of the reaction between RCHO and NH[[SUB:2]]NH[[SUB:2]] is",
    [
      "RCH $=$ NNH[[SUB:2]]",
      "RCH $=$ NH",
      "RCH[[SUB:2]]NH[[SUB:2]]",
      "RCON[[SUB:3]]"
    ],
    1,
    "AIPMT 2000 · Reactions Involving Aldehydes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k57zumnj/acacefe9-9f82-444e-8229-9682b1e2f1e5/990d3bf0-3390-11ea-92dd-4b9c3519996f/file-7k9k2k57zumnk-500w.jpg]]"
  ],
  [
    "Benzoic acid may be converted into ethyl benzoate\nby reaction with :",
    [
      "ethyl alcohol",
      "ethyl alcohol and dry HCl",
      "ethyl chloride",
      "sodium ethoxide."
    ],
    2,
    "AIPMT 2000 · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k580pt4i/6752a90a-fed3-4a5b-ad19-45e9fc004944/fc225920-3393-11ea-92dd-4b9c3519996f/file-7k9k2k580pt4j-320w.jpg]]\n\nHere H[[SUB:2]]O is continuously removed from reaction so\nthat reaction always proceeds to product formation\ni.e., Ethyl benzoate."
  ],
  [
    "Reduction by LiAlH[[SUB:4]] of hydrolysed product of an ester gives",
    [
      "two alcohols",
      "two aldehydes",
      "one acid and one alcohol",
      "two acids."
    ],
    1,
    "AIPMT 2000 · Preparation Properties And Uses Of Carboxylic Acids",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k5812pn4/510e2a3a-d653-45c1-bfbe-5f3a06ede054/62f66500-3395-11ea-92dd-4b9c3519996f/file-7k9k2k5812pn5-500w.jpg]]"
  ],
  [
    "Polarisation in acrolein can be described as",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8ltpy5o/a0330615-8004-47a8-b1cf-e8dd92c9d7bc/3f58bdd0-7690-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8ltpy5p-483w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8ludm11/f3682296-d86a-4bfc-a6bf-59a4aac0680a/d1656f50-7692-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8ludm12-320w.png]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8lue49g/cdc11a89-1e2c-4e95-a858-90520396ab40/df7b3d40-7692-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8lue49h-320w.png]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8luepq3/afd192a0-4116-4dd4-8937-8eeec6a9914a/f00f78b0-7692-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8luepq4-320w.png]]"
    ],
    4,
    "AIPMT 2000 · Reactions Involving Aldehydes",
    "O-atom is more electronegative than C-atom, therefore O-atom bears partial –ve charge and C-atom to which it is attached bear partial +ve charge.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8luk4ia/374e3a9e-650e-492d-b1e0-a7e2040be529/86869b20-7693-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8luk4ib-500w.png]]"
  ],
  [
    "Aldol condensation will not take place in",
    [
      "$\\mathrm{HCHO}$",
      "$\\mathrm{CH}_{3}\\mathrm{CHO}$",
      "$\\mathrm{CH}_{3}\\mathrm{COCH}_{3}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHO}$"
    ],
    1,
    "AIPMT 1999 · Chemical Reactions For Aldehydes And Ketones",
    "Aldol condensation needs at least one $\\alpha$-hydrogen, which is removed by the base to form the enolate (carbanion).\nHCHO has no $\\alpha$-carbon and hence no $\\alpha$-hydrogen, so it does not undergo aldol condensation (it gives the Cannizzaro reaction instead).\n$\\mathrm{CH}_{3}\\mathrm{CHO}$, $\\mathrm{CH}_{3}\\mathrm{COCH}_{3}$ and $\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHO}$ all have $\\alpha$-hydrogens."
  ],
  [
    "Which one of the following compounds will react with $\\mathrm{NaHCO}_{3}$ solution to give sodium salt and carbon dioxide?",
    [
      "Acetic acid",
      "n-hexanol",
      "Phenol",
      "Both (b) and (c)"
    ],
    1,
    "AIPMT 1999 · Preparation Properties And Uses Of Carboxylic Acids",
    "Only acids stronger than carbonic acid ($\\mathrm{p}K_{a}\\ \\approx 6.4$) can liberate $\\mathrm{CO}_{2}$ from $\\mathrm{NaHCO}_{3}$.\nAcetic acid ($\\mathrm{p}K_{a}\\ =4.76$) reacts: $\\mathrm{CH}_{3}\\mathrm{COOH}\\ +\\mathrm{NaHCO}_{3}\\ \\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{COONa}\\ +\\mathrm{CO}_{2}\\ +\\mathrm{H}_{2}\\ \\mathrm{O}$\nPhenol ($\\mathrm{p}K_{a}\\ \\approx 10$) and n-hexanol ($\\mathrm{p}K_{a}\\ \\approx 16$) are weaker acids than carbonic acid, so they do not react."
  ],
  [
    "In the reaction\n$\\mathrm{CH}_{3}\\mathrm{CN}\\ +2\\mathrm{H}\\overset{\\mathrm{HCl}}{\\underset{\\mathrm{SnCl}_{2}}{\\rightarrow \\leftarrow }}\\ \\mathrm{X}\\overset{\\mathrm{Boiling}\\text{ }\\mathrm{H}_{2}\\ \\mathrm{O}}{\\rightarrow \\leftarrow }\\ \\mathrm{Y}$,\nthe term Y is",
    [
      "acetone",
      "ethanamine",
      "acetaldehyde",
      "dimethyl amine"
    ],
    3,
    "AIPMT 1999 · Method Of Preparation For Aldehydes",
    "This is Stephen reduction. $\\mathrm{SnCl}_{2}$ and HCl reduce the nitrile to an imine, obtained as its hydrochloride (X):\n$\\mathrm{CH}_{3}\\mathrm{C}\\equiv \\mathrm{N}+2[\\mathrm{H}]\\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CH}\\ =\\mathrm{NH}$\nBoiling water hydrolyses the imine to the aldehyde:\n$\\mathrm{CH}_{3}\\mathrm{CH}\\ =\\mathrm{NH}\\ +\\mathrm{H}_{2}\\ \\mathrm{O}\\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CHO}\\ +\\mathrm{NH}_{3}$\nSo Y is acetaldehyde (ethanal)."
  ],
  [
    "Iodoform test is not given by",
    [
      "2-pentanone",
      "ethanol",
      "ethanal",
      "3-pentanone"
    ],
    4,
    "AIPMT 1998 · Tests For Aldehyde And Ketones",
    "The iodoform test is given by compounds having a $\\mathrm{CH}_{3}\\mathrm{CO}\\ -$ group, or a $\\mathrm{CH}_{3}\\mathrm{CH}\\ (\\mathrm{OH}\\ )-$ group that is oxidised to it.\n2-pentanone ($\\mathrm{CH}_{3}\\mathrm{COCH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{3}$) and ethanal ($\\mathrm{CH}_{3}\\mathrm{CHO}$) have $\\mathrm{CH}_{3}\\mathrm{CO}\\ -$; ethanol ($\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{OH}$) has $\\mathrm{CH}_{3}\\mathrm{CH}\\ (\\mathrm{OH}\\ )-$ → all give yellow $\\mathrm{CHI}_{3}$.\n3-pentanone ($\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{COCH}_{2}\\ \\mathrm{CH}_{3}$) has no methyl group on the carbonyl carbon → no iodoform."
  ],
  [
    "Which one of the following esters cannot undergo Claisen self-condensation?",
    [
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{COOC}_{2}\\ \\mathrm{H}_{5}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COOC}_{2}\\ \\mathrm{H}_{5}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}_{2}\\ \\mathrm{COOC}_{2}\\ \\mathrm{H}_{5}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{11}\\ \\mathrm{CH}_{2}\\ \\mathrm{COOC}_{2}\\ \\mathrm{H}_{5}$"
    ],
    2,
    "AIPMT 1998 · Preparation Properties And Uses Of Carboxylic Acids",
    "In Claisen condensation a base removes an α-hydrogen of the ester to form an enolate, which attacks a second ester molecule.\nSo an ester needs at least one α-hydrogen (on the carbon next to $-\\mathrm{COOC}_{2}\\ \\mathrm{H}_{5}$) for self-condensation.\nIn ethyl benzoate, $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COOC}_{2}\\ \\mathrm{H}_{5}$, the carbonyl carbon is attached directly to the benzene ring: no α-hydrogen, so it cannot self-condense.\nThe other three esters have a $-\\mathrm{CH}_{2}\\ -$ group next to the carbonyl carbon."
  ],
  [
    "An ester ($A$) with molecular formula $\\mathrm{C}_{9}\\mathrm{H}_{10}\\ \\mathrm{O}_{2}$ was treated with excess of $\\mathrm{CH}_{3}\\mathrm{MgBr}$ and the complex so formed was treated with $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ to give an olefin ($B$). Ozonolysis of ($B$) gave a ketone with molecular formula $\\mathrm{C}_{8}\\mathrm{H}_{8}\\ \\mathrm{O}$ which shows +ve iodoform test. The structure of ($A$) is",
    [
      "$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COOC}_{2}\\ \\mathrm{H}_{5}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COOC}_{6}\\ \\mathrm{H}_{5}$",
      "$\\mathrm{H}_{3}\\mathrm{COCH}_{2}\\ \\mathrm{COC}_{6}\\ \\mathrm{H}_{5}$",
      "$p\\text{-}\\mathrm{H}_{3}\\mathrm{CO}\\ -\\mathrm{C}_{6}\\ \\mathrm{H}_{4}\\ -\\mathrm{COCH}_{3}$"
    ],
    1,
    "AIPMT 1998 · Preparation Properties And Uses Of Carboxylic Acids",
    "A ketone $\\mathrm{C}_{8}\\mathrm{H}_{8}\\ \\mathrm{O}$ giving the iodoform test must be acetophenone, $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COCH}_{3}$.\nOzonolysis giving acetophenone (and HCHO) means $B$ is $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{C}(\\mathrm{CH}_{3}\\ )=\\mathrm{CH}_{2}$.\n$B$ comes from dehydration of the tertiary alcohol $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{C}(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{OH}$, which forms when 2 mol $\\mathrm{CH}_{3}\\mathrm{MgBr}$ add to $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COOC}_{2}\\ \\mathrm{H}_{5}$.\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COOC}_{2}\\ \\mathrm{H}_{5}\\ \\overset{2\\mathrm{CH}_{3}\\ \\mathrm{MgBr}\\ ,\\text{ }\\mathrm{H}_{3}\\ \\mathrm{O}^{+}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{C}(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{OH}\\ \\overset{\\mathrm{H}_{2}\\mathrm{SO}_{4}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{C}(\\mathrm{CH}_{3}\\ )=\\mathrm{CH}_{2}\\ \\overset{\\mathrm{O}_{3}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{COCH}_{3}$\nEthyl benzoate has the formula $\\mathrm{C}_{9}\\mathrm{H}_{10}\\ \\mathrm{O}_{2}$, so $A=\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COOC}_{2}\\ \\mathrm{H}_{5}$."
  ],
  [
    "Ketones $[R\\mathrm{CO}\\ R_{1}\\ ]$ where $R=R_{1}\\ =$ alkyl group. It can be obtained in one step by",
    [
      "oxidation of tertiary alcohol",
      "reaction of acid halide with alcohols",
      "hydrolysis of esters",
      "oxidation of primary alcohol."
    ],
    1,
    "AIPMT 1997 · Preparation Methods For Both Aldehydes And Ketones",
    "An acid halide and an alcohol give an ester: $R\\mathrm{COCl}\\ +R^{'}\\mathrm{OH}\\ \\rightarrow \\ R\\mathrm{COO}\\ R^{'}\\ +\\mathrm{HCl}$; hydrolysis of an ester gives back an acid and an alcohol. Neither route gives a ketone.\nA primary alcohol is oxidised to an aldehyde and then to a carboxylic acid, never to a ketone.\nA tertiary alcohol resists mild oxidants, but a strong acidic oxidant dehydrates it and cleaves the alkene formed, giving a ketone with fewer carbon atoms:\n$(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{C}-\\mathrm{OH}\\overset{\\mathrm{K}_{2}\\mathrm{Cr}_{2}\\ \\mathrm{O}_{7}\\ /\\mathrm{H}_{2}\\ \\mathrm{SO}_{4}}{\\rightarrow \\leftarrow }\\ \\mathrm{CH}_{3}\\mathrm{COCH}_{3}$ (+ $\\mathrm{CO}_{2}$, $\\mathrm{H}_{2}\\mathrm{O}$)\nSo, of the routes offered, only the oxidation of a tertiary alcohol yields a ketone with $R=R_{1}\\ =$ alkyl."
  ],
  [
    "Phenylmethanol can be prepared by reducing the benzaldehyde with",
    [
      "$\\mathrm{CH}_{3}\\mathrm{Br}$ and Na",
      "$\\mathrm{CH}_{3}\\mathrm{I}$ and Mg",
      "$\\mathrm{CH}_{3}\\mathrm{Br}$",
      "Zn and HCl."
    ],
    4,
    "AIPMT 1997 · Chemical Reactions For Aldehydes And Ketones",
    "Phenylmethanol (benzyl alcohol) is $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}$: the $-\\mathrm{CHO}$ group has to take up two hydrogen atoms.\nZinc and HCl supply nascent hydrogen, which reduces the aldehyde group:\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CHO}\\ +2[\\mathrm{H}]\\overset{\\mathrm{Zn}/\\mathrm{HCl}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}$\n$\\mathrm{CH}_{3}\\mathrm{I}$ with Mg gives a Grignard reagent, which adds a $\\mathrm{CH}_{3}$ group (giving 1-phenylethanol, not phenylmethanol); $\\mathrm{CH}_{3}\\mathrm{Br}$ with Na is a Wurtz-type reagent. Neither is a reducing agent."
  ],
  [
    "Aldol condensation will not take place in",
    [
      "$\\mathrm{CH}_{3}\\mathrm{COCH}_{3}$",
      "$\\mathrm{CH}_{3}\\mathrm{CHO}$",
      "$\\mathrm{HCHO}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHO}$"
    ],
    3,
    "AIPMT 1996 · Chemical Reactions For Aldehydes And Ketones",
    "Aldol condensation needs at least one α-hydrogen (on the carbon next to $\\mathrm{C}=\\mathrm{O}$); the base removes it to form the enolate ion that attacks a second molecule.\n$\\mathrm{CH}_{3}\\mathrm{COCH}_{3}$, $\\mathrm{CH}_{3}\\mathrm{CHO}$ and $\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHO}$ all have α-hydrogens.\nHCHO has no α-carbon at all, so it cannot form an enolate; with concentrated alkali it undergoes the Cannizzaro reaction instead."
  ],
  [
    "The oxidation of toluene to benzaldehyde by chromyl chloride is called",
    [
      "Etard reaction",
      "Riemer–Tiemann reaction",
      "Wurtz reaction",
      "Cannizzaro's reaction."
    ],
    1,
    "AIPMT 1996 · Method Of Preparation For Aldehydes",
    "Chromyl chloride ($\\mathrm{CrO}_{2}\\mathrm{Cl}_{2}$) in $\\mathrm{CS}_{2}$ or $\\mathrm{CCl}_{4}$ oxidises the methyl group of toluene to a brown chromium complex, which on hydrolysis gives benzaldehyde:\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}_{3}\\overset{\\text{(i) }\\mathrm{CrO}_{2}\\mathrm{Cl}_{2}\\ ,\\text{ }\\mathrm{CS}_{2}}{\\underset{\\text{(ii) }\\mathrm{H}_{3}\\mathrm{O}^{+}}{\\rightarrow \\leftarrow }}\\ \\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CHO}$\nThis is the Etard reaction.\nReimer–Tiemann gives salicylaldehyde from phenol, Wurtz couples alkyl halides with sodium, and Cannizzaro is the disproportionation of aldehydes without α-hydrogen."
  ],
  [
    "Which of the following compound gives benzoic acid on hydrolysis?",
    [
      "Chlorobenzene",
      "Benzoyl chloride",
      "Chlorophenol",
      "Chlorotoluene"
    ],
    2,
    "AIPMT 1996 · Preparation Properties And Uses Of Carboxylic Acids",
    "An acid chloride is hydrolysed readily, even by water, to its parent carboxylic acid:\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COCl}\\ +\\mathrm{H}_{2}\\ \\mathrm{O}\\rightarrow \\ \\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COOH}\\ +\\mathrm{HCl}$\nIn chlorobenzene and chlorophenol the Cl is on the ring (replaced only under drastic conditions, giving phenols), and chlorotoluene has no carbon at the oxidation level of a $-\\mathrm{COOH}$ group."
  ],
  [
    "The order of reactivity of carbonyl compounds for nucleophilic addition is",
    [
      "$\\mathrm{Ar}_{2}\\mathrm{C}=\\mathrm{O}>R_{2}\\ \\mathrm{C}=\\mathrm{O}>\\mathrm{ArCHO}\\ >R\\mathrm{CHO}\\ >\\mathrm{H}_{2}\\ \\mathrm{C}=\\mathrm{O}$",
      "$\\mathrm{H}_{2}\\mathrm{C}=\\mathrm{O}>R_{2}\\ \\mathrm{C}=\\mathrm{O}>\\mathrm{Ar}_{2}\\ \\mathrm{C}=\\mathrm{O}>R\\mathrm{CHO}\\ >\\mathrm{ArCHO}$",
      "$\\mathrm{H}_{2}\\mathrm{C}=\\mathrm{O}>R\\mathrm{CHO}\\ >\\mathrm{ArCHO}\\ >R_{2}\\ \\mathrm{C}=\\mathrm{O}>\\mathrm{Ar}_{2}\\ \\mathrm{C}=\\mathrm{O}$",
      "$\\mathrm{ArCHO}>\\mathrm{Ar}_{2}\\ \\mathrm{C}=\\mathrm{O}>R\\mathrm{CHO}\\ >R_{2}\\ \\mathrm{C}=\\mathrm{O}>\\mathrm{H}_{2}\\ \\mathrm{C}=\\mathrm{O}$"
    ],
    3,
    "AIPMT 1995 · Chemical Reactions For Aldehydes And Ketones",
    "Nucleophilic addition is faster when the carbonyl carbon is more positive and less crowded.\nAlkyl groups (+I effect) and aryl groups (conjugation with $\\mathrm{C}=\\mathrm{O}$) reduce the positive charge on the carbonyl carbon and add bulk; the aryl group does so more strongly.\nSo every H replaced by $R$ or Ar lowers the reactivity:\n$\\mathrm{H}_{2}\\mathrm{C}=\\mathrm{O}$ (no substituent) $>R\\mathrm{CHO}\\ >\\mathrm{ArCHO}$ (one substituent) $>R_{2}\\ \\mathrm{C}=\\mathrm{O}\\ >\\mathrm{Ar}_{2}\\mathrm{C}=\\mathrm{O}$ (two substituents)"
  ],
  [
    "The oxidation of toluene with $\\mathrm{CrO}_{3}$ in the presence of $(\\mathrm{CH}_{3}\\ \\mathrm{CO}\\ )_{2}\\mathrm{O}$ gives a product $A$, which on treatment with aqueous NaOH produces",
    [
      "$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COONa}$",
      "2, 4-diacetyl toluene",
      "$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CHO}$",
      "$(\\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{CO}\\ )_{2}\\mathrm{O}$"
    ],
    3,
    "AIPMT 1995 · Method Of Preparation For Aldehydes",
    "With $\\mathrm{CrO}_{3}$ in acetic anhydride the $-\\mathrm{CH}_{3}$ group of toluene is oxidised only to the aldehyde stage, and the aldehyde is trapped at once as benzylidene diacetate, which resists further oxidation:\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}_{3}\\overset{\\mathrm{CrO}_{3},\\text{ }(\\mathrm{CH}_{3}\\ \\mathrm{CO}\\ )_{2}\\mathrm{O}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}\\ (\\mathrm{OCOCH}_{3}\\ ){_{2}}_{A}$\nHydrolysis of this gem-diacetate by aqueous alkali sets the aldehyde free:\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}\\ (\\mathrm{OCOCH}_{3}\\ )_{2}+2\\mathrm{NaOH}\\rightarrow \\ \\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CHO}\\ +2\\mathrm{CH}_{3}\\ \\mathrm{COONa}\\ +\\mathrm{H}_{2}\\ \\mathrm{O}$"
  ],
  [
    "Which one of the following product is formed when adipic acid is heated?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8uy57/fe19c6e5-9054-4a99-8f58-66ccbddb3f57/a65de2b0-cded-11f1-b859-4358a04d71be/file-6y3zli1mvj8uy58.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8v1b7/38b31c2f-921a-45b4-8bcc-0ca6edfbb526/a8d01b30-cded-11f1-b859-4358a04d71be/file-6y3zli1mvj8v1b8.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8v4mh/8cbde426-e2ce-4fe4-bb87-4bae76257c9c/ab5f5190-cded-11f1-b859-4358a04d71be/file-6y3zli1mvj8v4mi.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8v8zf/65614de4-2f5d-4ab0-afb7-6fabfa67dc10/aebd70b0-cded-11f1-9978-33bb8718e1dc/file-6y3zli1mvj8v8zg.png]]"
    ],
    4,
    "AIPMT 1995 · Preparation Properties And Uses Of Carboxylic Acids",
    "Adipic acid is hexanedioic acid, $\\mathrm{HOOC}(\\mathrm{CH}_{2}\\ )_{4}\\mathrm{COOH}$, a 1,6-dicarboxylic acid.\nOn heating, succinic and glutaric acids (1,4- and 1,5-diacids) lose water and form 5- or 6-membered cyclic anhydrides; adipic acid would need a strained 7-membered anhydride ring.\nInstead it loses both $\\mathrm{CO}_{2}$ and $\\mathrm{H}_{2}\\mathrm{O}$ and closes a five-membered carbon ring (Blanc's rule):\n$\\mathrm{HOOC}(\\mathrm{CH}_{2}\\ )_{4}\\mathrm{COOH}\\overset{\\Delta }{\\rightarrow \\leftarrow }\\ (\\mathrm{CH}_{2}\\ )_{4}\\mathrm{C}=\\mathrm{O}+\\mathrm{CO}_{2}\\ +\\mathrm{H}_{2}\\ \\mathrm{O}$\nThe product is cyclopentanone, the ring ketone drawn in the last option; the first option is the 7-membered anhydride and the second is adipic acid itself."
  ],
  [
    "Compound $A$ has a molecular formula $\\mathrm{C}_{2}\\mathrm{Cl}_{3}\\ \\mathrm{OH}$. It reduces Fehling's solution and on oxidation, it gives a monocarboxylic acid $B$. If $A$ is obtained by the action of chlorine on ethyl alcohol, then compound $A$ is",
    [
      "methyl chloride",
      "monochloro acetic acid",
      "chloral",
      "chloroform."
    ],
    3,
    "AIPMT 1994 · Method Of Preparation For Aldehydes",
    "Chlorine first oxidises ethanol to acetaldehyde and then replaces its three α-hydrogens:\n$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{OH}\\ +\\mathrm{Cl}_{2}\\rightarrow \\ \\mathrm{CH}_{3}\\mathrm{CHO}\\ +2\\mathrm{HCl}$\n$\\mathrm{CH}_{3}\\mathrm{CHO}\\ +3\\mathrm{Cl}_{2}\\rightarrow \\ \\mathrm{CCl}_{3}\\mathrm{CHO}\\ +3\\mathrm{HCl}$\nChloral, $\\mathrm{CCl}_{3}\\mathrm{CHO}$, has the formula $\\mathrm{C}_{2}\\mathrm{HCl}_{3}\\ \\mathrm{O}$ $(=\\mathrm{C}_{2}\\mathrm{Cl}_{3}\\ \\mathrm{OH}\\ )$. Its $-\\mathrm{CHO}$ group reduces Fehling's solution and is oxidised to the monocarboxylic acid $B=\\mathrm{CCl}_{3}\\mathrm{COOH}$ (trichloroacetic acid)."
  ],
  [
    "Which of the following compound will undergo self aldol condensation in the presence of cold dilute alkali?",
    [
      "$\\mathrm{CH}\\equiv \\mathrm{C}-\\mathrm{CHO}$",
      "$\\mathrm{CH}_{2}=\\mathrm{CHCHO}$",
      "$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CHO}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHO}$"
    ],
    4,
    "AIPMT 1994 · Chemical Reactions For Aldehydes And Ketones",
    "Self aldol condensation needs an acidic α-hydrogen on the $sp^{3}$ carbon next to $\\mathrm{C}=\\mathrm{O}$, which the base removes to give the enolate ion.\nIn $\\mathrm{CH}\\equiv \\mathrm{C}-\\mathrm{CHO}$ the α-carbon carries no hydrogen, in $\\mathrm{CH}_{2}=\\mathrm{CHCHO}$ the only α-hydrogen is vinylic (on an $sp^{2}$ carbon) and not acidic, and $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CHO}$ has no α-hydrogen.\n$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHO}$ has two α-hydrogens on its $\\mathrm{CH}_{2}$ group:\n$2\\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CHO}\\overset{\\text{dil. NaOH}}{\\rightarrow \\leftarrow }\\ \\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}\\ (\\mathrm{OH}\\ )\\mathrm{CH}\\ (\\mathrm{CH}_{3}\\ )\\mathrm{CHO}$"
  ],
  [
    "Which of the following compounds will give positive test with Tollens' reagent?",
    [
      "Acetic acid",
      "Acetone",
      "Acetamide",
      "Acetaldehyde"
    ],
    4,
    "AIPMT 1994 · Tests For Aldehyde And Ketones",
    "Tollens' reagent (ammoniacal silver nitrate) is a mild oxidant: it oxidises aldehydes and is itself reduced to metallic silver (silver mirror).\n$\\mathrm{CH}_{3}\\mathrm{CHO}\\ +2[\\mathrm{Ag}\\ (\\mathrm{NH}_{3}\\ )_{2}]^{+}\\ +3\\bar{\\mathrm{OH}}\\rightarrow \\ \\mathrm{CH}_{3}\\bar{\\mathrm{COO}}\\ +2\\mathrm{Ag}\\ \\downarrow +4\\mathrm{NH}_{3}\\ +2\\mathrm{H}_{2}\\ \\mathrm{O}$\nAcetic acid and acetamide are already at the acid oxidation level and acetone is a ketone, so none of them reduces Tollens' reagent."
  ],
  [
    "An acyl halide is formed when $\\mathrm{PCl}_{5}$ reacts with an",
    [
      "amide",
      "ester",
      "acid",
      "alcohol."
    ],
    3,
    "AIPMT 1994 · Preparation Properties And Uses Of Carboxylic Acids",
    "$\\mathrm{PCl}_{5}$ replaces the $-\\mathrm{OH}$ of a carboxylic acid by Cl, giving an acyl (acid) chloride:\n$\\mathrm{CH}_{3}\\mathrm{COOH}\\ +\\mathrm{PCl}_{5}\\rightarrow \\ \\mathrm{CH}_{3}\\mathrm{COCl}\\ +\\mathrm{POCl}_{3}\\ +\\mathrm{HCl}$\nWith an alcohol $\\mathrm{PCl}_{5}$ gives an alkyl chloride ($R\\mathrm{Cl}$), not an acyl halide, and it dehydrates an amide to a nitrile."
  ],
  [
    "Sodium formate on heating yields",
    [
      "oxalic acid and $\\mathrm{H}_{2}$",
      "sodium oxalate and $\\mathrm{H}_{2}$",
      "$\\mathrm{CO}_{2}$ and NaOH",
      "sodium oxalate."
    ],
    2,
    "AIPMT 1993 · Preparation Properties And Uses Of Carboxylic Acids",
    "On strong heating two formate ions are joined through their carbon atoms with loss of their two C–H hydrogens as $\\mathrm{H}_{2}$:\n$2\\mathrm{HCOONa}\\overset{\\Delta }{\\rightarrow \\leftarrow }\\ (\\mathrm{COONa}\\ )_{2}+\\mathrm{H}_{2}\\ \\uparrow$\nSo sodium oxalate and hydrogen are formed together; sodium oxalate alone leaves out the hydrogen, and the free acid cannot form from its sodium salt without an acid."
  ],
  [
    "$(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}=\\mathrm{CHCOCH}_{3}$ can be oxidised to $(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}=\\mathrm{CHCOOH}$ by",
    [
      "chromic acid",
      "NaOI",
      "Cu at $300^{\\circ }\\mathrm{C}$",
      "$\\mathrm{KMnO}_{4}$"
    ],
    2,
    "AIPMT 1993 · Chemical Reactions For Aldehydes And Ketones",
    "The change is $-\\mathrm{COCH}_{3}\\ \\rightarrow \\ -\\mathrm{COOH}$ with the $\\mathrm{C}=\\mathrm{C}$ bond left intact: a methyl ketone loses one carbon.\nSodium hypoiodite ($\\mathrm{I}_{2}$ + NaOH) does exactly this through the haloform reaction and does not attack the $\\mathrm{C}=\\mathrm{C}$ bond:\n$(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}=\\mathrm{CHCOCH}_{3}\\overset{\\mathrm{NaOI}}{\\rightarrow \\leftarrow }\\ (\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}=\\mathrm{CHCOONa}\\ +\\mathrm{CHI}_{3}\\ \\overset{\\mathrm{H}^{+}}{\\rightarrow \\leftarrow }\\ (\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}=\\mathrm{CHCOOH}$\nChromic acid and $\\mathrm{KMnO}_{4}$ would also cleave the $\\mathrm{C}=\\mathrm{C}$ bond, and Cu at $300^{\\circ }\\mathrm{C}$ only dehydrogenates alcohols."
  ],
  [
    "$A$ is a lighter phenol and $B$ is an aromatic carboxylic acid. Separation of a mixture of $A$ and $B$ can be carried out easily by using a solution of",
    [
      "sodium hydroxide",
      "sodium sulphate",
      "calcium chloride",
      "sodium bicarbonate."
    ],
    4,
    "AIPMT 1992 · Preparation Properties And Uses Of Carboxylic Acids",
    "Carboxylic acids are stronger acids than carbonic acid, while phenols are weaker.\nSo the acid $B$ dissolves in aqueous $\\mathrm{NaHCO}_{3}$ as its sodium salt, with effervescence of $\\mathrm{CO}_{2}$: $\\mathrm{ArCOOH}+\\mathrm{NaHCO}_{3}\\rightarrow \\ \\mathrm{ArCOONa}+\\mathrm{H}_{2}\\ \\mathrm{O}+\\mathrm{CO}_{2}\\ \\uparrow$\nThe phenol $A$ does not react and is separated from the aqueous layer.\nNaOH would dissolve both, and $\\mathrm{Na}_{2}\\mathrm{SO}_{4}$ or $\\mathrm{CaCl}_{2}$ reacts with neither."
  ],
  [
    "In which of the following, the number of carbon atoms does not remain same when carboxylic acid is obtained by oxidation?",
    [
      "$\\mathrm{CH}_{3}\\mathrm{COCH}_{3}$",
      "$\\mathrm{CCl}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHO}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHO}$"
    ],
    1,
    "AIPMT 1992 · Chemical Reactions For Aldehydes And Ketones",
    "Primary alcohols and aldehydes are oxidised at the end carbon, so the acid keeps every carbon atom:\n$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{OH}\\ \\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CHO}\\ \\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{COOH}$ and $\\mathrm{CCl}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CHO}\\ \\rightarrow \\ \\mathrm{CCl}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{COOH}$\nA ketone can be oxidised only by breaking a C–C bond next to the carbonyl group, so it gives acids with fewer carbon atoms:\n$\\mathrm{CH}_{3}\\mathrm{COCH}_{3}\\overset{[\\mathrm{O}]}{\\rightarrow \\leftarrow }\\ \\mathrm{CH}_{3}\\mathrm{COOH}\\ +\\mathrm{CO}_{2}\\ +\\mathrm{H}_{2}\\ \\mathrm{O}$"
  ],
  [
    "Benzoic acid gives benzene on being heated with $X$ and phenol gives benzene on being heated with $Y$. Therefore $X$ and $Y$ are respectively",
    [
      "soda-lime and copper",
      "Zn dust and NaOH",
      "Zn dust and soda-lime",
      "soda-lime and zinc dust."
    ],
    4,
    "AIPMT 1992 · Preparation Properties And Uses Of Carboxylic Acids",
    "Heating an acid (as its sodium salt) with soda-lime (NaOH + CaO) removes the carboxyl group as carbonate (decarboxylation):\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COOH}\\ +2\\mathrm{NaOH}\\overset{\\mathrm{CaO}}{\\underset{\\Delta }{\\rightarrow \\leftarrow }}\\ \\mathrm{C}_{6}\\mathrm{H}_{6}\\ +\\mathrm{Na}_{2}\\ \\mathrm{CO}_{3}\\ +\\mathrm{H}_{2}\\ \\mathrm{O}$, so $X$ = soda-lime.\nDistilling phenol with zinc dust removes the oxygen atom:\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{OH}\\ +\\mathrm{Zn}\\overset{\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\mathrm{H}_{6}\\ +\\mathrm{ZnO}$, so $Y$ = zinc dust."
  ],
  [
    "Acetaldehyde reacts with",
    [
      "electrophiles only",
      "nucleophiles only",
      "free radicals only",
      "both electrophiles and nucleophiles."
    ],
    2,
    "AIPMT 1991 · Reactions Involving Aldehydes",
    "The carbonyl bond is polar, $\\mathrm{C}^{\\delta +}=\\mathrm{O}^{\\delta -}$, and the electron-poor carbonyl carbon is the reactive centre.\nThe characteristic reactions of acetaldehyde (with HCN, $\\mathrm{NaHSO}_{3}$, Grignard reagents, ammonia derivatives) are nucleophilic additions at this carbon.\nAn electrophile such as $\\mathrm{H}^{+}$ only activates the carbonyl oxygen; the product-forming step is the attack of the nucleophile."
  ],
  [
    "The reagent (s) which can be used to distinguish acetophenone from benzophenone is (are)",
    [
      "2,4-dinitrophenylhydrazine",
      "aqueous solution of $\\mathrm{NaHSO}_{3}$",
      "Benedict reagent",
      "$\\mathrm{I}_{2}$ and NaOH."
    ],
    4,
    "AIPMT 1990 · Tests For Aldehyde And Ketones",
    "Acetophenone, $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COCH}_{3}$, is a methyl ketone; benzophenone, $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COC}_{6}\\ \\mathrm{H}_{5}$, is not.\nOnly the methyl ketone gives the iodoform test (yellow precipitate of $\\mathrm{CHI}_{3}$):\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COCH}_{3}\\ +3\\mathrm{I}_{2}+4\\mathrm{NaOH}\\rightarrow \\ \\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{COONa}\\ +\\mathrm{CHI}_{3}\\ \\downarrow +3\\mathrm{NaI}\\ +3\\mathrm{H}_{2}\\ \\mathrm{O}$\nBoth ketones give 2,4-DNP derivatives, neither adds $\\mathrm{NaHSO}_{3}$ appreciably (aryl ketones are too hindered), and neither reduces Benedict's solution."
  ],
  [
    "The compound formed when malonic acid is heated with urea is",
    [
      "cinnamic acid",
      "butyric acid",
      "barbituric acid",
      "crotonic acid."
    ],
    3,
    "AIPMT 1989 · Preparation Properties And Uses Of Carboxylic Acids",
    "Malonic acid, $\\mathrm{CH}_{2}(\\mathrm{COOH}\\ )_{2}$, condenses with both $-\\mathrm{NH}_{2}$ groups of urea, losing two molecules of water, and closes a six-membered ring:\n$\\mathrm{CH}_{2}(\\mathrm{COOH}\\ )_{2}+(\\mathrm{NH}_{2}\\ )_{2}\\mathrm{CO}\\overset{\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{CH}_{2}(\\mathrm{CONH}\\ )_{2}\\mathrm{CO}\\ +2\\mathrm{H}_{2}\\ \\mathrm{O}$\nThe cyclic product (malonylurea, $\\mathrm{C}_{4}\\mathrm{H}_{4}\\ \\mathrm{N}_{2}\\ \\mathrm{O}_{3}$) is barbituric acid, the parent compound of the barbiturate drugs."
  ],
  [
    "$3\\mathrm{CH}_{3}\\ \\mathrm{COCH}{_{3}}_{(A)}\\overset{\\mathrm{HCl}}{\\underset{-3\\mathrm{H}_{2}\\mathrm{O}}{\\rightarrow \\leftarrow }}\\ (\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}=\\mathrm{CH}\\ -\\mathrm{CO}\\ -\\mathrm{CH}\\ =\\mathrm{C}(\\mathrm{CH}_{3}\\ ){_{2}}_{(B)}$\nThis polymer ($B$) is obtained when acetone is saturated with hydrogen chloride gas, $B$ can be",
    [
      "phorone",
      "formose",
      "diacetone alcohol",
      "mesityl oxide."
    ],
    1,
    "AIPMT 1989 · Chemical Reactions For Aldehydes And Ketones",
    "Dry HCl condenses acetone step by step (aldol-type addition followed by dehydration).\nTwo molecules give mesityl oxide: $2\\mathrm{CH}_{3}\\ \\mathrm{COCH}_{3}\\overset{\\mathrm{HCl}}{\\rightarrow \\leftarrow }\\ (\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}=\\mathrm{CHCOCH}_{3}\\ +\\mathrm{H}_{2}\\ \\mathrm{O}$\nA third molecule condenses at its other methyl group: $(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}=\\mathrm{CHCOCH}_{3}\\ +\\mathrm{CH}_{3}\\ \\mathrm{COCH}_{3}\\rightarrow \\ (\\mathrm{CH}_{3}\\ )_{2}\\mathrm{C}=\\mathrm{CH}\\ -\\mathrm{CO}\\ -\\mathrm{CH}\\ =\\mathrm{C}(\\mathrm{CH}_{3}\\ )_{2}+\\mathrm{H}_{2}\\ \\mathrm{O}$\n$B$, a ketone with a $\\mathrm{C}=\\mathrm{C}$ bond on each side of $\\mathrm{C}=\\mathrm{O}$, is phorone, $\\mathrm{C}_{9}\\mathrm{H}_{14}\\ \\mathrm{O}$."
  ],
  [
    "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8tj02/fb718aaa-dccd-4cf0-b77c-00720d59edca/7edc3520-cded-11f1-9978-33bb8718e1dc/file-6y3zli1mvj8tj03.png]]\n\nThe given compound describes a condensation polymer which can be obtained in two ways : either treating 3 molecules of acetone ($\\mathrm{CH}_{3}\\mathrm{COCH}_{3}$) with conc. $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ or passing propyne ($\\mathrm{CH}_{3}\\mathrm{C}\\equiv \\mathrm{CH}$) through a red hot tube. The polymer is",
    [
      "phorone",
      "mesityl oxide",
      "deacetonyl alcohol",
      "mesitylene."
    ],
    4,
    "AIPMT 1989 · Chemical Reactions For Aldehydes And Ketones",
    "The compound is 1,3,5-trimethylbenzene, $\\mathrm{C}_{6}\\mathrm{H}_{3}\\ (\\mathrm{CH}_{3}\\ )_{3}$, i.e. mesitylene.\nConc. $\\mathrm{H}_{2}\\mathrm{SO}_{4}$ condenses three acetone molecules with loss of three molecules of water:\n$3\\mathrm{CH}_{3}\\ \\mathrm{COCH}_{3}\\overset{\\text{conc. }\\mathrm{H}_{2}\\mathrm{SO}_{4}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\mathrm{H}_{3}\\ (\\mathrm{CH}_{3}\\ )_{3}+3\\mathrm{H}_{2}\\ \\mathrm{O}$\nThree propyne molecules trimerise in a red-hot iron tube to the same product: $3\\mathrm{CH}_{3}\\ \\mathrm{C}\\equiv \\mathrm{CH}\\overset{\\text{red hot Fe tube}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\mathrm{H}_{3}\\ (\\mathrm{CH}_{3}\\ )_{3}$\nPhorone and mesityl oxide are open-chain unsaturated ketones and diacetone alcohol is a β-hydroxy ketone; none of them is aromatic."
  ],
  [
    "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8tf8k/3e9efe4e-fe1b-4dba-b01f-b6ce7f51bd56/7bf3e240-cded-11f1-9978-33bb8718e1dc/file-6y3zli1mvj8tf8l.png]]\n\nThe above shown polymer is obtained when a carbonyl compound is allowed to stand. It is a white solid. The polymer is",
    [
      "trioxane",
      "formose",
      "paraformaldehyde",
      "metaldehyde."
    ],
    1,
    "AIPMT 1989 · Reactions Involving Aldehydes",
    "The ring has three $\\mathrm{CH}_{2}$ groups alternating with three O atoms, i.e. $(\\mathrm{CH}_{2}\\ \\mathrm{O})_{3}$, a cyclic trimer of formaldehyde:\n$3\\mathrm{HCHO}\\rightarrow \\ (\\mathrm{HCHO}\\ )_{3}$ (1,3,5-trioxane, also called metaformaldehyde), a white crystalline solid.\nParaformaldehyde is the open-chain polymer $\\mathrm{HO}(\\mathrm{CH}_{2}\\ \\mathrm{O})_{n}\\mathrm{H}$, formose is a sugar mixture formed from HCHO in alkali, and metaldehyde is a cyclic polymer of acetaldehyde."
  ],
  [
    "If formaldehyde and KOH are heated, then we get",
    [
      "methane",
      "methyl alcohol",
      "ethyl formate",
      "acetylene."
    ],
    2,
    "AIPMT 1988 · Reactions Involving Aldehydes",
    "Formaldehyde has no α-hydrogen, so with concentrated alkali it undergoes the Cannizzaro reaction: one molecule is oxidised and the other is reduced.\n$2\\mathrm{HCHO}\\ +\\mathrm{KOH}\\rightarrow \\ \\mathrm{HCOOK}+\\mathrm{CH}_{3}\\ \\mathrm{OH}$\nThe products are potassium formate and methyl alcohol."
  ],
  [
    "Formalin is an aqueous solution of",
    [
      "fluorescein",
      "formic acid",
      "formaldehyde",
      "furfuraldehyde."
    ],
    3,
    "AIPMT 1988 · Reactions Involving Aldehydes",
    "Formalin is an aqueous solution containing about 40% formaldehyde (HCHO), usually with a little methanol added to slow down polymerisation.\nIt is used to preserve biological specimens and as a disinfectant."
  ],
  [
    "Among the following the strongest acid is",
    [
      "$\\mathrm{CH}_{3}\\mathrm{COOH}$",
      "$\\mathrm{CH}_{2}\\mathrm{ClCH}_{2}\\ \\mathrm{COOH}$",
      "$\\mathrm{CH}_{2}\\mathrm{ClCOOH}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{COOH}$"
    ],
    3,
    "AIPMT 1988 · Preparation Properties And Uses Of Carboxylic Acids",
    "Electron-withdrawing (−I) groups stabilise the carboxylate ion and raise acid strength; alkyl groups (+I) lower it.\nCl is −I, and its effect falls off quickly with distance, so Cl on the α-carbon ($\\mathrm{CH}_{2}\\mathrm{ClCOOH}$, $\\mathrm{p}K_{a}\\ \\approx 2.9$) is much more effective than on the β-carbon ($\\mathrm{CH}_{2}\\mathrm{ClCH}_{2}\\ \\mathrm{COOH}$, $\\mathrm{p}K_{a}\\ \\approx 4.0$).\n$\\mathrm{CH}_{3}\\mathrm{COOH}$ ($\\mathrm{p}K_{a}$ 4.76) and $\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{COOH}$ ($\\mathrm{p}K_{a}$ 4.87) are weaker still."
  ],
  [
    "Which of the following is the correct decreasing order of acidic strength of\n(i) methanoic acid (ii) ethanoic acid (iii) propanoic acid (iv) butanoic acid",
    [
      "$(\\mathrm{i})>(\\mathrm{ii})>(\\mathrm{iii})>(\\mathrm{iv})$",
      "$(\\mathrm{ii})>(\\mathrm{iii})>(\\mathrm{iv})>(\\mathrm{i})$",
      "$(\\mathrm{i})>(\\mathrm{iv})>(\\mathrm{iii})>(\\mathrm{ii})$",
      "$(\\mathrm{iv})>(\\mathrm{i})>(\\mathrm{iii})>(\\mathrm{ii})$"
    ],
    1,
    "AIPMT 1988 · Preparation Properties And Uses Of Carboxylic Acids",
    "Alkyl groups are electron-releasing (+I); they intensify the negative charge on the carboxylate ion, destabilise it and so lower acid strength.\nMethanoic acid, HCOOH, has no alkyl group and is clearly the strongest ($\\mathrm{p}K_{a}$ 3.75 against 4.76 for ethanoic acid).\nThe +I effect grows from $\\mathrm{CH}_{3}$ to $\\mathrm{C}_{2}\\mathrm{H}_{5}$ to $\\mathrm{C}_{3}\\mathrm{H}_{7}$, giving methanoic $>$ ethanoic $>$ propanoic $>$ butanoic acid."
  ],
  [
    "Which of the following compounds will give a yellow precipitate with iodine and alkali?",
    [
      "Acetophenone",
      "Methyl acetate",
      "Acetamide",
      "2-Hydroxypropane"
    ],
    1,
    "AIPMT 2012 Mains · Tests For Aldehyde And Ketones",
    "Official AIPMT 2012 Mains Answer Key: Multiple correct options (A & D).\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7khtfk4jtek38/c964a827-27b1-4471-bfb2-71c7bafc37a7/93c38f40-2644-11ea-9e2f-733b46d80788/file-7khtfk4jtek39-320w.jpg]]"
  ]
];

export const chem26Pyqs: Question[] = buildChapterPyqs('chem-ch26', RAW_PYQS);
