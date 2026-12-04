import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "$\\text{ In the following reaction sequence, }\\mathrm{X}\\text{ and }\\ \\mathrm{Z}\\text{ respectively are : }$\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg1glk/9b2acb72-1e3e-46f6-a6d2-0da5ab1612d7/4592dc80-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg1gll.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg1hkv/5ce904c7-e2d7-49f7-ad18-62fb64ce824c/4654ccf0-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg1hkw.png]]",
      "$\\mathrm{X}=\\mathrm{POCl}_{3}\\ ;\\mathrm{Z}=\\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ -\\mathrm{Br}$",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg1i9p/b020eda6-3636-4933-bc5c-dcfcf557dbb3/46dd36d0-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg1i9q.png]]",
      "$\\mathrm{X}=\\mathrm{H}_{3}\\ \\mathrm{PO}_{3}\\ ;\\mathrm{Z}=\\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ -\\mathrm{Br}$"
    ],
    2,
    "NEET 2026 · Haloalkanes",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg17be/9756da44-ac7e-483e-bb4d-615f13e683d7/3e673aa0-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg17bf.png]]\n$\\text{ }So,\\mathrm{X}=\\mathrm{POCl}_{3}\\mathrm{Z}=\\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{CH}_{2}\\ \\mathrm{Br}$"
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
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly09ss23/96a8f2a1-ae88-4925-ae8f-08443f87136d/4b554db0-362b-11ef-a05f-cb2126b8c389/file-jaoe38c1ly09ss24.png]]"
  ],
  [
    "The following reaction method\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly0tzg5s/301f05b6-b892-43a4-9efd-1a72b0e4b123/3b63c900-367a-11ef-b45a-3185835e7cc6/file-jaoe38c1ly0tzg5t.png]]\n\nis not suitable for the preparation of the corresponding haloarene products, due to high reactivity of halogen, when X is :",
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
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvw193mk/0b55544a-591f-4da1-b658-39cb78422f6d/4db296b0-0c3e-11ef-be51-dd10a63f5d14/file-1lvw193ml.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvw19g7i/297a92cb-a36b-4cdd-933a-fce1825313cd/576ad6e0-0c3e-11ef-be51-dd10a63f5d14/file-1lvw19g7j.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvw19v5x/cd62d8fc-6623-459d-9587-aa023ba456c7/62f87350-0c3e-11ef-be51-dd10a63f5d14/file-1lvw19v5y.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lvw1ad7z/6e31f5da-def1-41b2-b996-d220f7589a93/70eb4ff0-0c3e-11ef-be51-dd10a63f5d14/file-1lvw1ad80.png]]"
    ],
    4,
    "NEET 2024 · Haloalkanes",
    "Reactivity towards $\\mathrm{S}_{\\mathrm{N}}1$ depends upon stability of carbocation.\nOrder of stability is\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lvw1b8jn/8998e1af-4451-4889-854c-6286b1e123a9/891dc530-0c3e-11ef-be51-dd10a63f5d14/file-1lvw1b8jo.png]]"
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
    "The correct order for the rate of $\\alpha ,\\beta$-dehydrohalogenation for the following compounds is _________.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1litmw2xz/2570fc81-e3eb-4d4b-b5db-cdaa110aac14/c29e7f70-098d-11ee-a44e-8b2ccbee719a/file-6y3zli1litmw2y0.png]]",
    [
      "(i) < (ii) < (iii)",
      "(ii) < (i) < (iii)",
      "(iii) < (ii) < (i)",
      "(ii) < (iii) < (i)"
    ],
    4,
    "NEET 2023 Manipur · Haloalkanes",
    "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9jnhw/15ced924-692d-4a7e-a0a2-34d08daad084/171c9740-d630-11f1-a59d-f97ee908d368/file-6y3zli1mvy9jnhx.png]]\n\nRate of Dehydrohalogenation : II < III < I"
  ],
  [
    "Identify 'X' in the following reaction.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1litm3f7f/021710c4-0f85-4df2-b4ed-0329ab38d5bb/a5a058b0-098a-11ee-a943-d566c9aa4314/file-1litm3f7g.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1litm3hp4/4e51decb-c33d-447a-accd-91fabb4b314d/a78d0d80-098a-11ee-a943-d566c9aa4314/file-1litm3hp5.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1litm3kbv/a5465657-5bf2-45e1-a5da-3a968240b7fd/a99587b0-098a-11ee-a943-d566c9aa4314/file-1litm3kbw.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1litm3n1h/c57e1dc0-201e-4456-b0a0-2bd9aedc9f90/abadb950-098a-11ee-a943-d566c9aa4314/file-1litm3n1i.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1litm3pro/8502dd8b-0310-4611-ae3e-941a797422d6/adc94650-098a-11ee-a943-d566c9aa4314/file-1litm3prp.png]]"
    ],
    1,
    "NEET 2023 Manipur · Haloarenes",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1litm3spd/e7011b7d-a902-4b03-b53e-64f21fabdcf0/b00db810-098a-11ee-a943-d566c9aa4314/file-1litm3spe.png]]"
  ],
  [
    "The given compound\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lhu5ksw7/c4bfcbea-6307-4eaa-912e-a241328fd798/9f07d570-f60a-11ed-9fa4-ad2c1361782f/file-1lhu5ksw8.png]]\n\nis an example of _________.",
    [
      "aryl halide",
      "allylic halide",
      "vinylic halide",
      "benzylic halide"
    ],
    2,
    "NEET 2023 · Haloarenes",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu5ldhi/fbf12783-6c5f-4da8-b550-6a87401b2d8c/aeeff260-f60a-11ed-9fa4-ad2c1361782f/file-1lhu5ldhj.png]]"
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
    "$\\bullet$ Lesser the steric hinderance on halide carbon, more will be the reactivity of alkyl halide towards S[[SUB:N]]2 reaction.\n$\\bullet$ So correct order towards S[[SUB:N]]2 reactivity is :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1ldl3iloi/142deaf2-85d7-40be-a1f8-4b9b49ade971/a4387b10-a1de-11ed-af67-938f5dd4ea9c/file-1ldl3iloj.png]]"
  ],
  [
    "The major product of the following chemical reaction is :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwpa6sjk/f5489a51-b189-4379-a06b-3a65ff926d25/30df8000-539c-11ec-bfd6-3905384ffb4d/file-1kwpa6sjl.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwpc8x15/a0a952cb-4aae-4f98-9018-f2964c591d75/3e375b80-53a4-11ec-82ee-8b817390522d/file-1kwpc8x16.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwpc9iho/a4982c7c-dace-4b79-8c8b-b33fb21b999c/4ecb21c0-53a4-11ec-82ee-8b817390522d/file-1kwpc9ihp.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwpcaz1h/f7789dab-ed82-4dd9-ad15-57f0e6341cdc/77632150-53a4-11ec-82ee-8b817390522d/file-1kwpcaz1i.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwpcbno7/5cfef92c-1664-4dd5-8cc4-49ec4b61576d/8a6a0a70-53a4-11ec-82ee-8b817390522d/file-1kwpcbno8.png]]"
    ],
    1,
    "NEET 2021 · Haloalkanes",
    "Addition of HBr to an alkene in presence of a peroxide (benzoyl peroxide [(C[[SUB:6]]H[[SUB:5]]CO)[[SUB:2]]O[[SUB:2]]] gives an anti-Markownikoff’s product. Anti-Markownikoff’s rule states that hydrogen is added to a more substituted carbon atom of an unsymmetrical alkene.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwpcrl0j/9f344998-a7b1-4272-945d-893830705e15/454ec730-53a6-11ec-82ee-8b817390522d/file-1kwpcrl0k.png]]"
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
    "Major product formed in dehydrohalogenation reaction of 2-bromopentane is pent-2-ene because according to Saytzeff's Rule, in dehydrohalogenation reactions, the preferred product is that alkene which has greater number of alkyl group(s) attached to the doubly bonded carbon atoms.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwmkczfv/a898c6bf-ce73-414a-a690-3a0dab27c079/9e6633b0-521d-11ec-b7d8-7df5f94f6429/file-1kwmkczfw.png]]"
  ],
  [
    "Which of the following will NOT undergo $\\mathrm{S}_{\\mathrm{N}}1$ reaction with $\\mathrm{O}-\\mathrm{H}$ ?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil8u9y/13c5c5c3-3922-4e9f-b08b-ce7c345a8e95/4d9b6e60-cd91-11f1-9134-b3e96126f840/file-6y3zli1mvil8u9z.png]]",
      "$\\mathrm{CH}_{2}=\\mathrm{CH}\\ -\\mathrm{CH}_{2}\\ \\mathrm{Cl}$",
      "$(\\mathrm{CH}_{3}\\ )_{3}\\mathrm{CCl}$",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil90f8/88beaf12-69f6-42f7-96d2-1ffae2e3e2a2/525af240-cd91-11f1-8742-bb11dc653829/file-6y3zli1mvil90f9.png]]"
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
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixc4048/eefffa71-713d-4460-91f8-35261dc6a5fc/f3720180-42de-11eb-a18d-7b008893a728/file-1kixc4049-860w.jpeg]]\n\nSince $\\beta$-hydrogen is abstracted it is $\\beta$-elimination.\nSince more substituted alkene is formed (stable and major product), it follows Zaitsev's rule or Saytzev's rule.\nSince H and Br are removed, it is dehydrohalogenation."
  ],
  [
    "The hydrolysis reaction that takes place at the slowest rate, among the following is",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil5w5m/c44303eb-0f18-444a-bbc0-c68861c90ec1/fba1b6a0-cd90-11f1-8742-bb11dc653829/file-6y3zli1mvil5w5n.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil5ye4/7a45739c-c4b9-472a-ba3d-3a95f88da194/fd5be9c0-cd90-11f1-8742-bb11dc653829/file-6y3zli1mvil5ye5.png]]",
      "$\\mathrm{H}_{3}\\mathrm{C}-\\mathrm{CH}_{2}\\ -\\mathrm{Cl}\\ \\overset{\\mathrm{aq}.\\text{ }\\mathrm{NaOH}}{\\rightarrow \\leftarrow }\\ \\mathrm{H}_{3}\\ \\mathrm{C}-\\mathrm{CH}_{2}\\ -\\mathrm{OH}$",
      "$\\mathrm{H}_{2}\\mathrm{C}=\\mathrm{CH}\\ -\\mathrm{CH}_{2}\\ \\mathrm{Cl}\\ \\overset{\\mathrm{aq}.\\text{ }\\mathrm{NaOH}}{\\rightarrow \\leftarrow }\\ \\mathrm{H}_{2}\\ \\mathrm{C}=\\mathrm{CH}\\ -\\mathrm{CH}_{2}\\ \\mathrm{OH}$"
    ],
    2,
    "NEET 2019 (Odisha) · Haloarenes",
    "Option 2 is an aryl halide (2-chlorotoluene). Resonance of the Cl lone pair with the ring gives the C–Cl bond partial double-bond character, and the $\\mathrm{sp}^{2}$ carbon holds it more tightly.\nThe phenyl cation is unstable and the ring blocks backside attack, so neither $\\mathrm{S}_{\\mathrm{N}}1$ nor $\\mathrm{S}_{\\mathrm{N}}2$ occurs easily; replacement of Cl by OH needs about 623 K and high pressure.\nBenzyl chloride (option 1) and allyl chloride (option 4) hydrolyse fastest through resonance-stabilised carbocations, and ethyl chloride (option 3) is an ordinary primary alkyl halide.\nSo the hydrolysis in option 2 is the slowest."
  ],
  [
    "The compound C[[SUB:7]]H[[SUB:8]]\nundergoes the following\nreactions :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka17avac/64c82607-515e-480b-978a-f992cbea46b5/54eb7a40-92d1-11ea-aedc-f1c8d8e0194b/file-1qpqahkka17avad-500w.png]]\n\nThe product ‘C’ is",
    [
      "m–bromotoluene",
      "o–bromotoluene",
      "3–bromo–2,4,6–trichlorotoluene",
      "p–bromotoluene"
    ],
    1,
    "NEET 2018 · Haloarenes",
    "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9knwq/9fc44774-8868-4481-afeb-6af0ac08c5d2/333d36a0-d630-11f1-a59d-f97ee908d368/file-6y3zli1mvy9knwr.png]]"
  ],
  [
    "Identify $A$ and predict the type of reaction.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59o772p/3f6dafb9-f757-4b64-b233-082acdffcb2d/9a491010-347c-11ea-92dd-4b9c3519996f/file-7k9k2k59o772q-320w.jpg]]",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59o975x/405f6b00-eda7-4f63-b7eb-be64386ba325/d1f90b50-347c-11ea-92dd-4b9c3519996f/file-7k9k2k59o975y-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59oauk0/d6efba67-75a2-438c-9783-3216376eb8b8/ffd9e300-347c-11ea-92dd-4b9c3519996f/file-7k9k2k59oauk1-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59olpd5/ad827f5c-0e36-4e54-b306-c5ebe1d9a3d5/2dbdf990-347e-11ea-92dd-4b9c3519996f/file-7k9k2k59olpd6-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59ok4so/0c8c54ab-54d2-4b72-8fd0-f9438193efbf/020b4c80-347e-11ea-92dd-4b9c3519996f/file-7k9k2k59ok4sp-500w.jpg]]"
    ],
    4,
    "NEET 2017 · Haloarenes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59oqww6/6245893d-0776-437a-a75c-459f4c08bfaf/be9a7a60-347e-11ea-92dd-4b9c3519996f/file-7k9k2k59oqww7-500w.jpg]]\n\nm-Bromoanisole gives only the respective\nmeta substituted aniline. This is a substitution\nreaction which goes by an elimination-addition\npathway."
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
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8u8m11y/10169633-cce0-41eb-9d0a-3b3288e7266e/c07ac760-7b30-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8u8m11z-435w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8u8o074/215bee29-1686-4ecc-a548-927554299760/f76fd710-7b30-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8u8o075-340w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8u8pqt6/0b031ec5-645a-44be-bb94-d50f4f1b7cab/27cd95a0-7b31-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8u8pqt7-361w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8u8s1ql/07f12681-c03e-4084-8acd-37fcd09b1732/67dd1ee0-7b31-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8u8s1qm-361w.jpg]]"
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Haloarenes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8u8terf/9977be32-ed1d-4d73-9977-5219b119ea71/8dbb7cb0-7b31-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8u8terg-496w.png]]"
  ],
  [
    "Which of the following compounds will undergo racemisation when solution of KOH hydrolyses?\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k5aye2ym/9a55926e-5d5f-48c9-bd56-758d9ab2357d/3db679e0-3531-11ea-92dd-4b9c3519996f/file-7k9k2k5aye2yn-680w.jpg]]",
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
    "In the replacement reaction\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k5az5jqc/9fd2343f-f2f9-4d90-ad6a-931985a08273/39839e40-3534-11ea-92dd-4b9c3519996f/file-7k9k2k5az5jqd-320w.jpg]]\n\nThe reaction will be most favourable if M happens to be",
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
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3ghfdoj/b737e6bc-f7d1-4b04-8c9d-3295e3d4bc95/2bbef530-10a3-11ea-a7bc-b7b08ce8d541/file-7kejek3ghfdok-387w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3ghh0pa/4dbcff8e-8dcd-42d3-9add-c054da684509/59568ee0-10a3-11ea-a7bc-b7b08ce8d541/file-7kejek3ghh0pb-171w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3ghks8t/674fa76f-fc02-4044-be82-495fc3c44e61/c20a9ad0-10a3-11ea-a7bc-b7b08ce8d541/file-7kejek3ghks8u-192w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3ghn0v3/7e602b73-1b66-444d-ba4a-be0536319140/00514af0-10a4-11ea-a7bc-b7b08ce8d541/file-7kejek3ghn0v4-292w.jpg]]"
    ],
    1,
    "AIPMT 2011 Mains · Haloarenes",
    "Electron withdrawing group like -NO[[SUB:2]] facilitates nucleophilic substitution reaction in chlorobenzene."
  ],
  [
    "Consider the reactions.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k5c7pqxs/0500ce3d-e8ca-4fa5-a68b-ac1c5078caa0/7cf25a00-35e2-11ea-92dd-4b9c3519996f/file-7k9k2k5c7pqxt-860w.jpg]]\n\nThe mechanisms of reactions (i) and (ii) are respectively",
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
    "In the following reaction\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k5c8hcro/ad6d9706-eeb5-4fbd-b2bb-5fbb89bbdd30/7ca82a40-35e5-11ea-92dd-4b9c3519996f/file-7k9k2k5c8hcrp-500w.jpg]]\n\nthe product 'X' is",
    [
      "C[[SUB:6]]H[[SUB:5]]CH[[SUB:2]]OCH[[SUB:2]]C[[SUB:6]]H[[SUB:5]]",
      "C[[SUB:6]]H[[SUB:5]]CH[[SUB:2]]OH",
      "C[[SUB:6]]H[[SUB:5]]CH[[SUB:3]]",
      "C[[SUB:6]]H[[SUB:5]]CH[[SUB:2]]CH[[SUB:2]]C[[SUB:6]]H[[SUB:5]]"
    ],
    3,
    "AIPMT 2010 Mains · Haloarenes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k5c8t44p/0dad3858-ad1b-4ccf-ade9-e1a0437e5f09/c3b1a190-35e6-11ea-92dd-4b9c3519996f/file-7k9k2k5c8t44q-346w.jpg]]"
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
    "The correct order of increasing reactivity of\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9p5vi/6abdc658-e162-4ead-98de-6e73f07a9ff2/b05aa1e0-d630-11f1-a59d-f97ee908d368/file-6y3zli1mvy9p5vj.png]]\n\nC$-$X bond towards nucleophile in the following compounds is",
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
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k5cirbsm/98bc8585-92a0-408d-9b9c-c48654708ab0/ad49c870-360d-11ea-92dd-4b9c3519996f/file-7k9k2k5cirbsn-493w.jpg]]",
      "CH[[SUB:3]]CH[[SUB:2]]Br",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]Br",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k5ciswof/d1bd22d2-52ee-4959-bf38-9b96e0e4dd20/d93a8ff0-360d-11ea-92dd-4b9c3519996f/file-7k9k2k5ciswog-493w.jpg]]"
    ],
    2,
    "AIPMT 2008 · Haloalkanes",
    "S[[SUB:N]]2 mechanism is followed in case of\nprimary and secondary halides i.e., S[[SUB:N]]2 reaction\nis favoured by small groups on the carbon atom\nattached to halogens so\n\nCH[[SUB:3]]\n– X > R – CH[[SUB:2]]\n– X > R[[SUB:2]]CH – X > R[[SUB:3]]C – X"
  ],
  [
    "CH[[SUB:3]] $-$ CHCl $-$ CH[[SUB:2]] $-$ CH[[SUB:3]] has a chiral centre. Which one of the following represents its R-configuration?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hrq1ua/f565e51b-8718-4eb3-b7f8-520d0b05007f/3870eb20-1158-11ea-a7bc-b7b08ce8d541/file-7kejek3hrq1ub-285w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hrro7u/e6131e7c-9805-4d58-b051-74b28265899c/65891ba0-1158-11ea-a7bc-b7b08ce8d541/file-7kejek3hrro7v-287w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hrw3m1/2594762f-c1d2-4f9c-b239-c669ce8b776a/e0a9f390-1158-11ea-a7bc-b7b08ce8d541/file-7kejek3hrw3m2-285w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hrxxw7/4e72bec2-2513-474b-a9d5-fb7aa72c203f/13dd8e70-1159-11ea-a7bc-b7b08ce8d541/file-7kejek3hrxxw8-323w.jpg]]"
    ],
    2,
    "AIPMT 2007 · Haloalkanes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kejek3hrkxcj/c8429259-b010-4911-82ba-29f24e929a75/a9ecd940-1157-11ea-a7bc-b7b08ce8d541/file-7kejek3hrkxck-186w.jpg]]"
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
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k5cjp2sv/c90dfcc9-79d4-4bc1-901a-6cd530baeda1/57d9fff0-3611-11ea-92dd-4b9c3519996f/file-7k9k2k5cjp2sw-320w.jpg]]\n\nDue to absence of asymmetric carbon atom."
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
    "Chlorine of vinyl chloride (CH[[SUB:2]]=CHCl) is\nnon-reactive in substitution reaction because it shows\nthe following resonating structure due to +M effect\nof –Cl atom.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k5ck4zz6/84bb5da0-3ccd-47c0-be78-266a27833256/129dc730-3613-11ea-92dd-4b9c3519996f/file-7k9k2k5ck4zz7-439w.jpg]]\n\nIn second Cl–atom has positive charge and partial\ndouble bond character with C of vinyl group, so it\nis more tightly attracted towards the nucleus and it\ndoes not get replaced by nucleophile in nucleophilic\nsubstitution reaction."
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
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kd4dk77g06gz/4fd9b239-8c55-48d4-b5b5-4149cc3aeeb4/6b94c130-5adb-11ea-b62d-51ccc5d4afb6/file-7kd4dk77g06h0-860w.jpg]]\n\nZ in the above reaction sequence is",
    [
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]NHCOCH[[SUB:3]]",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]NH[[SUB:2]]",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]CONHCH[[SUB:3]]",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]CONHCOCH[[SUB:3]]"
    ],
    1,
    "AIPMT 2002 · Haloalkanes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kd4dk77g452p/f31ed8ce-9875-462c-9248-21ed2168b3de/d9bd2210-5adb-11ea-b62d-51ccc5d4afb6/file-7kd4dk77g452q-465w.jpg]]"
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
    "2C[[SUB:4]]H[[SUB:9]]Cl+2Na $\\overset{Dryether}{\\longrightarrow }$ C[[SUB:4]]H[[SUB:9]] - C[[SUB:4]]H[[SUB:9]] + 2NaCl\n\nIn C[[SUB:4]]H[[SUB:9]] - C[[SUB:4]]H[[SUB:9]] i.e., (H[[SUB:3]]C)[[SUB:3]]C—C(CH[[SUB:3]])[[SUB:3]] there are primary hydrogens only.\n\nThus, only one chloro derivative is possible.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8u3cp7v/e824fbe4-2894-4247-90a5-540e68c31d73/2f68a7b0-7b1c-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8u3cp7w-320w.png]]"
  ],
  [
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kd4dk77ga5i3/200a18ea-bb15-4cc8-89eb-923290a4a87e/80ec82b0-5adc-11ea-b62d-51ccc5d4afb6/file-7kd4dk77ga5i4-320w.jpg]]\n\nobtained by chlorination of n-butane will be",
    [
      "meso form",
      "racemic mixture",
      "d-form",
      "$l$-form"
    ],
    2,
    "AIPMT 2001 · Haloalkanes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7kd4dk77ggnqe/afaa037e-9d9f-4e7e-9f6f-a49ff15dc711/35dc8c60-5add-11ea-b62d-51ccc5d4afb6/file-7kd4dk77ggnqf-320w.jpg]]\n\nChlorination of n-butane takes place via free\nradical formation."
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
    "The following reaction is described as\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8vu9u/17ceb3b6-4c7c-479a-be20-f85fbdf43330/bf2f7e20-cded-11f1-b859-4358a04d71be/file-6y3zli1mvj8vu9v.png]]",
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
    "Which chloro derivative of benzene among the following would undergo hydrolysis most readily with aqueous sodium hydroxide to furnish the corresponding hydroxy derivative?",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8t1bs/33f93c44-ef59-4c99-a4c1-7f4413578531/71350780-cded-11f1-b859-4358a04d71be/file-6y3zli1mvj8t1bt.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8t5ic/ff875907-16d8-46c7-9fd3-15685fa7f037/74700e40-cded-11f1-b859-4358a04d71be/file-6y3zli1mvj8t5id.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8t8de/5eefc797-205e-4f9f-8b5b-a07d9d4c4722/76a62820-cded-11f1-b859-4358a04d71be/file-6y3zli1mvj8t8df.png]]",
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
    "Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A) :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqer459/f9848b2d-eb80-41d4-92c0-8c4eb63be9d5/a42146d0-321d-11f0-b797-6b961952230d/file-jaoe38c1maqer45a.png]]\n\nundergoes $S_{N}2$ reaction faster than\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqertws/294a7989-6b85-470e-be3f-c3e22e509e8b/b80856c0-321d-11f0-b797-6b961952230d/file-jaoe38c1maqertwt.png]]\n\nReason (R) : Iodine is a better leaving group because of its large size.\nIn the light of the above statements, choose the correct answer from the options given below:",
    [
      "$\\mathbf{A}$ is true but $\\mathbf{R}$ is false",
      "$\\mathbf{A}$ is false but $\\mathbf{R}$ is true",
      "Both $\\mathbf{A}$ and $\\mathbf{R}$ are true and $\\mathbf{R}$ is the correct explanation of $\\mathbf{A}$",
      "Both $\\mathbf{A}$ and $\\mathbf{R}$ are true but $\\mathbf{R}$ is not the correct explanation of $\\mathbf{A}$"
    ],
    3,
    "NEET 2025 · Haloalkanes",
    "Rate of $S_{N}2$ reaction of\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqet8xq/fe1e93ee-4bdf-40e5-bf26-7301842457c7/df72f9e0-321d-11f0-b797-6b961952230d/file-jaoe38c1maqet8xr.png]]\nis faster than\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1maqetk92/01b00f2c-1a1e-4025-916b-8e7a99bdf6d9/e8308660-321d-11f0-b797-6b961952230d/file-jaoe38c1maqetk93.png]]\n\nBecause iodine is a good leaving group due to large size of iodine. Which stabilises the $\\bar{\\mathrm{I}}$ion."
  ]
];

export const chem24Pyqs: Question[] = buildChapterPyqs('chem-ch24', RAW_PYQS);
