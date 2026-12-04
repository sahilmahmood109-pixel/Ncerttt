import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "$\\text{ One of the products formed in the following reaction is }$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fwqw/f5d9d4a9-7378-418d-9aa0-00cda94613ab/5a1e7080-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fwqx.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fwyy/eeb6879b-acdf-41ad-af12-9b9e656ea9c4/5a4ad7b0-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fwyz.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fxd9/9aa95593-b632-47fa-b9f8-e76bada76567/5a9945d0-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fxda.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fxxw/345570f6-082d-49f1-98ec-85de0433d0c7/5b0aa540-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fxxx.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fygw/79f3e54a-bebd-457d-8272-e8f5a990a67b/5b730400-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fygx.png]]"
    ],
    1,
    "RE-NEET 2026 · Aliphatic Amines",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fh9r/54f34eb1-67bd-4cd3-be0b-00aecf4355fe/4e29fbf0-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fh9s.png]]\n$\\text{ Grignard reagents react with amines to extract proton and convert into corresponding hydrocarbon. }$"
  ],
  [
    "Given below are two statements:\nStatement-I : Oxidation of p-nitrotoluene with acidic $\\mathrm{KMnO}_{4}$ gives an acid that is stronger than benzoic acid.\nStatement-II : Reduction of p-nitrotoluene with $\\mathrm{Sn}/\\mathrm{HCl}$ followed by neutralization gives an amine that is more basic than aniline.\nIn light of the above statements, choose the most appropriate answer from the options given below.",
    [
      "Statement-I is incorrect but Statement-II is correct",
      "Both Statement-I and Statement-II are correct",
      "Both Statement-I and Statement-II are incorrect",
      "Statement-I is correct but Statement-II is incorrect"
    ],
    2,
    "RE-NEET 2026 · Aromatic Amines",
    "$\\text{ Oxidation of p-nitrotoluene with acidic }\\mathrm{KMnO}_{4}\\ \\text{ converts into p-nitrobenzoic acid. }$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0firm/16d5c2b8-0f01-424f-b6bb-69699234ac94/4f51da20-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0firn.png]]\n\n$\\text{ because of -I effect and -M effect, making p -nitrobenzoic acid as stronger acid than benzoic acid. }$\nReduction of p-nitrotoluene with $\\mathrm{Sn}/\\mathrm{HCl}$ followed by neutralization reduces the ( $-\\mathrm{NO}_{2}$ ) to an amino group ( $-\\mathrm{NH}_{2}$ ), forming p-toluidine.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fjwt/1376daf8-1b44-4127-9c71-c1f18d498911/503423d0-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fjwu.png]]\n\n$\\text{ i.e., }\\mathrm{p}\\text{-methylaniline is more basic than aniline due to the }\\ +\\mathrm{I}\\text{ effect and hyperconjugation. }$"
  ],
  [
    "$\\text{ Identify the reactions which give aniline as the major product. }$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp1594l/4beec0e4-4f9e-4384-8a48-89f8554a9524/1ae93a50-6e1f-11f1-900e-4106e508ad92/file-jaoe38c1mqp1594m.png]]\nChoose the correct answer from the options given below.",
    [
      "C and D only",
      "A and B only",
      "B and D only",
      "A and C only"
    ],
    3,
    "RE-NEET 2026 · Aromatic Amines",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0flnx/bd913770-b661-47a7-87d8-b47e69b84e13/518ed1d0-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0flny.png]]"
  ],
  [
    "Select the reagents that reduce nitriles to primary amines.\nA. (i) $\\mathrm{LiAlH}_{4}$; (ii) $\\mathrm{H}_{2}\\mathrm{O}$\nB. $\\mathrm{Sn}+\\mathrm{HCl}$\nC. $\\mathrm{H}_{2}/\\mathrm{Ni}$\nD. $\\mathrm{Na}(\\mathrm{Hg}\\ )/\\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ \\mathrm{OH}$\nE. $\\mathrm{Br}_{2}/\\mathrm{aq}.\\mathrm{NaOH}$\nChoose the correct answer from the options given below.",
    [
      "B, D and E only",
      "A, C and D only",
      "A, D and E only",
      "A, B and C only"
    ],
    2,
    "NEET 2026 · Aliphatic Amines",
    "• $\\mathrm{R}-\\mathrm{CN}\\ \\overset{\\mathrm{Na}(\\mathrm{Hg}\\ )/\\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ \\mathrm{OH}}{\\rightarrow \\leftarrow }\\ \\mathrm{R}-\\mathrm{CH}_{2}\\ -\\mathrm{NH}_{2}$\n\n• $\\mathrm{R}-\\mathrm{CN}\\ \\overset{\\text{ (i) }\\mathrm{LiAlH}_{4}}{\\underset{\\text{ (ii) }\\mathrm{H}_{2}\\ \\mathrm{O}}{\\rightarrow \\leftarrow }}\\ \\mathrm{R}-\\mathrm{CH}_{2}\\ -\\mathrm{NH}_{2}$\n\n• $\\mathrm{R}-\\mathrm{CN}\\ \\overset{\\mathrm{Sn}+\\mathrm{HCl}}{\\rightarrow \\leftarrow }\\ \\mathrm{R}-\\mathrm{CHO}$\n\n• $\\mathrm{R}-\\mathrm{CN}\\ \\overset{\\mathrm{H}_{2}/\\mathrm{Ni}}{\\rightarrow \\leftarrow }\\ \\mathrm{R}-\\mathrm{CH}_{2}\\ -\\mathrm{NH}_{2}$"
  ],
  [
    "$\\text{ The following two reactions give the same foul smelling product }Z\\text{. }$\n$\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{Cl}\\ \\overset{\\mathrm{X}}{\\rightarrow \\leftarrow }\\ \\mathrm{Z}$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg1d9s/9388a213-edf4-4a7e-bc97-c98f15b67eae/4300e700-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg1d9t.png]]\n\n$X$ and $Z$, respectively, are :",
    [
      "$\\mathrm{X}=\\mathrm{AgCN}\\ ;\\mathrm{Z}=\\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ \\mathrm{NC}$",
      "$\\mathrm{X}=\\mathrm{KCN}\\ ;\\mathrm{Z}=\\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ \\mathrm{CN}$",
      "$\\mathrm{X}=\\mathrm{AgCN}\\ ;\\mathrm{Z}=\\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ \\mathrm{CN}$",
      "$\\mathrm{X}=\\mathrm{KCN}\\ ;\\mathrm{Z}=\\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ \\mathrm{NC}$"
    ],
    1,
    "NEET 2026 · Aliphatic Amines",
    "$\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{Cl}\\ \\overset{\\mathrm{AgCN}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{NC}\\ (\\mathrm{Z})_{\\text{ (foul smell compound) }}$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg14tf/8f8092b0-c5a5-40a7-8ed3-748dd0ee28cc/3c78ff30-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg14tg.png]]\n$\\text{ So, }X\\ =\\mathrm{AgCN}Z=\\mathrm{C}_{2}\\ \\mathrm{H}_{5}\\ \\mathrm{NC}$"
  ],
  [
    "$\\text{ Two products }X\\text{ and }\\ Y\\text{ are formed in the following reaction sequence. }$\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg1ja0/35160466-ff7c-458c-8da7-9793b6731ac1/47a4a580-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg1ja1.png]]\nThe suitable method that can be used for the separation of products X and Y is :",
    [
      "Fractional distillation",
      "Sublimation",
      "Differential extraction",
      "Continuous extraction"
    ],
    1,
    "NEET 2026 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg18jo/c34bc1a7-c3f3-4706-857c-3a80eff99bfe/3f5a7440-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg18jp.png]]\n\nThe ortho and para isomers are separated by fractional distillation under reduced pressure.\no-isomer, (M.P. $\\rightarrow -4^{\\circ }\\mathrm{C}$, B.P. $\\rightarrow 222^{\\circ }\\ \\mathrm{C}$ )\np-isomer, (M.P. $\\rightarrow 54^{\\circ }\\ \\mathrm{C}$, B.P. $\\rightarrow 238^{\\circ }\\ \\mathrm{C}$ )"
  ],
  [
    "The major product Z formed in the following sequence of reactions is\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1moshjmtr/ab47c52a-f13c-45d2-a2e9-bc5d69db9927/2813fdf0-486d-11f1-9a9b-01b18b992690/file-jaoe38c1moshjmts.png]]",
    [
      "$\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{NO}_{2}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{5}\\ -\\mathrm{N}=\\mathrm{N}-\\mathrm{OH}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{OH}$",
      "$\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{NH}_{2}$"
    ],
    3,
    "NEET 2026 · Aliphatic Amines",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mosg1gsv/d80c183c-31a7-4e4f-a188-3ba6c3a956d5/45bafdf0-4867-11f1-9a9b-01b18b992690/file-jaoe38c1mosg1gsw.png]]"
  ],
  [
    "The correct order of decreasing basic strength of the given amines is:",
    [
      "N -ethylethanamine > ethanamine > N-methylaniline > benzenamine",
      "benzenamine $>$ ethanamine $>\\mathrm{N}$-methylaniline $>\\mathrm{N}$-ethylethanamine",
      "N -methylaniline > benzenamine > ethanamine > N-ethylethanamine",
      "N-ethylethanamine > ethanamine > benzenamine > N-methylaniline"
    ],
    1,
    "NEET 2025 · Aliphatic Amines",
    "Lower is the value of $\\mathrm{pK}_{\\mathrm{b}}$, higher is the basicity\nAlso aliphatic amines are stronger bases than aromatic amines.\npKb : Benzenamine > N-Methylaniline > Ethanamine > N-Ethylethanamine\nBasic strength : N-Ethylethanamine > Ethanamine > N-Methylaniline > Benzenamine"
  ],
  [
    "Given below are two statements :\nStatement-I : Benzenediazonium salt is prepared by the reaction of aniline with nitrous acid at $273-278\\ \\text{ }\\mathrm{K}$. It decomposes easily in the dry state.\nStatement-II : Insertion of iodine into the benzene ring is difficult and hence iodobenzene is prepared through the reaction of benzenediazonium salt with KI.\nIn the light of the above statements, choose the most appropriate answer from the options given below:",
    [
      "Statement I is correct but Statement II is incorrect",
      "Statement I is incorrect but Statement II is correct",
      "Both Statement I and Statement II are correct",
      "Both Statement I and Statement II are incorrect"
    ],
    3,
    "NEET 2025 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Benzene diazonium chloride is prepared by the reaction of aniline with nitrous acid at 273-278 K .\nNitrous acid is produced in the reaction mixture by reaction of $\\mathrm{NaNO}_{2}$ with HCl.\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{NH}_{2}\\ +\\mathrm{NaNO}_{2}\\ +2\\mathrm{HCl}\\ \\overset{273-278\\ \\text{ }\\mathrm{K}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ N{^{+}_{2}}^{+}\\ \\bar{\\mathrm{Cl}}\\ +\\mathrm{NaCl}\\ +2\\mathrm{H}_{2}\\ \\mathrm{O}$\nBenzene diazonium chloride decomposes easily in the dry state\nlodobenzene is prepared by shaking benzene diazonium salt with KI because direct insertion of iodine into benzene ring is difficult\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mar0rioq/de4b1330-db7a-4228-9485-c0111889779a/b8342ba0-3273-11f0-9170-5f0db76e6cec/file-jaoe38c1mar0rior.png]]"
  ],
  [
    "The major product X formed in the following reaction sequence is :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9vlms/79fb511b-9bfc-41ca-8340-aa7c2233bbf6/6361a040-d631-11f1-ac00-bf8977ce7098/file-6y3zli1mvy9vlmt.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1lxzur57k/03237f79-1e0d-4ef1-899b-d0b12dc7a750/74eff200-35f0-11ef-9249-ed72a73ab672/file-jaoe38c1lxzur57l.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1lxzv38h9/1b7b01fe-e54f-48a6-8b1c-02d10fe65234/c52c25d0-35f1-11ef-9249-ed72a73ab672/file-jaoe38c1lxzv38ha.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1lxzv3yh4/c0a22464-9f11-42df-b845-5ed26006f9c9/d9412390-35f1-11ef-9249-ed72a73ab672/file-jaoe38c1lxzv3yh5.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1lxzv4mkp/45538fc6-f6ce-4529-b004-61f4eb237154/ebdfd500-35f1-11ef-9249-ed72a73ab672/file-jaoe38c1lxzv4mkw.png]]"
    ],
    3,
    "NEET 2024 (Re-Examination) · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly00394q/c8c173d1-1a9f-40ec-8236-5a7e680a1446/53523e90-3605-11ef-af55-897468a79b54/file-jaoe38c1ly00394r.png]]"
  ],
  [
    "The major product D formed in the following reaction sequence is :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly07dyam/443b396e-760b-4bd1-854b-1374c85b576a/dcc196f0-3621-11ef-878b-075055d0a074/file-jaoe38c1ly07dyan.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly07vq6o/fb9a4ce7-60b6-402a-b8f1-b203d0016f33/cb0e4500-3623-11ef-b6fc-5f83feff7de1/file-jaoe38c1ly07vq6p.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly07w3zk/9d693a04-08f4-4d39-958e-dabeae3cc259/d5b7c300-3623-11ef-b6fc-5f83feff7de1/file-jaoe38c1ly07w3zl.png]]",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{OH}$",
      "$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{Cl}$"
    ],
    3,
    "NEET 2024 (Re-Examination) · Aliphatic Amines",
    "[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1ly08n9x7/01f180c0-2557-4186-9427-fc21c16cf2ef/c9261cb0-3626-11ef-a35d-0bbc2ecefdee/file-jaoe38c1ly08n9x8.png]]"
  ],
  [
    "The compound that does not undergo Friedel-Crafts alkylation reaction but gives a positive carbylamine test\nis :",
    [
      "Aniline",
      "Pyridine",
      "N-methylaniline",
      "Triethylamine"
    ],
    1,
    "NEET 2024 (Re-Examination) · Aromatic Amines",
    "For positive carbylamine test, there must be the presence of primary amine.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9vpl3/b4624c74-1bf4-45c7-afca-da71aa595328/666f5570-d631-11f1-ac00-bf8977ce7098/file-6y3zli1mvy9vpl4.png]]"
  ],
  [
    "Given below are two statements:\nStatement I : Aniline does not undergo Friedel-Crafts alkylation reaction.\nStatement II : Aniline cannot be prepared through Gabriel synthesis.\nIn the light of the above statements, choose the correct answer from the options given below:",
    [
      "Both statement I and Statement II are true",
      "Both Statement I and Statement II are false",
      "Statement I is correct but Statement II is false",
      "Statement I is incorrect but Statement II is true"
    ],
    1,
    "NEET 2024 · Aromatic Amines",
    "$\\bullet$ Aniline does not undergo Friedel-Crafts alkylation reaction due to salt formation with aluminium chloride, the Lewis acid, which is used as a catalyst.\n$\\bullet$ Aniline (aromatic primary amine) cannot be prepared by Gabriel phthalimide synthesis because aryl halides do not undergo nucleophilic substitution with anion formed by phthalimide."
  ],
  [
    "Identify the major product C formed in the following reaction sequence :\n$\\mathrm{CH}_{3}-\\mathrm{CH}_{2}\\ -\\mathrm{CH}_{2}\\ -\\mathrm{I}\\overset{\\mathrm{NaCN}}{\\rightarrow \\leftarrow }\\ \\mathrm{A}$\n$\\overset{\\mathrm{O}\\bar{\\mathrm{H}}}{\\underset{\\mathrm{Partialhydrolysis}}{\\longrightarrow }}\\mathrm{B}\\overset{\\mathrm{NaOH}}{\\underset{\\mathrm{Br}_{2}}{\\longrightarrow }}\\ \\mathrm{C}_{(\\mathrm{major}\\ )}$",
    [
      "propylamine",
      "butylamine",
      "butanamide",
      "$\\alpha$-bromobutanoic acid"
    ],
    1,
    "NEET 2024 · Aliphatic Amines",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1lvxcbmbv/9566f755-1665-498e-a6ce-982e620b6ecb/60d589b0-0cf6-11ef-8404-b1bcafd2a6d1/file-1lvxcbmbw.png]]\n\n$\\bullet$ Step-I is $\\mathrm{S}_{\\mathrm{N}}$ reaction with $\\mathrm{C}^{\\ominus }\\mathrm{N}$ nucleophile.\n$\\bullet$ Step-II will give amide.\n$\\bullet$ Step-III is Hoffmann bromamide degradation reaction."
  ],
  [
    "Choose the correct sequence of reagents in the conversion of 4-nitrotoluene to 2-bromotoluene.",
    [
      "$\\mathrm{NaNO}_{2}/\\mathrm{HCl}\\ ;\\mathrm{Sn}\\ /\\mathrm{HCl}\\ ;\\mathrm{Br}_{2}\\ ;\\mathrm{H}_{2}\\ \\mathrm{O}/\\mathrm{H}_{3}\\ \\mathrm{PO}_{2}$",
      "$\\mathrm{Sn}/\\mathrm{HCl}\\ ;\\mathrm{NaNO}_{2}\\ /\\mathrm{HCl}\\ ;\\mathrm{Br}_{2}\\ ;\\mathrm{H}_{2}\\ \\mathrm{O}/\\mathrm{H}_{3}\\ \\mathrm{PO}_{2}$",
      "$\\mathrm{Br}_{2};\\mathrm{Sn}\\ /\\mathrm{HCl}\\ ;\\mathrm{NaNO}_{2}\\ /\\mathrm{HCl}\\ ;\\mathrm{H}_{2}\\ \\mathrm{O}/\\mathrm{H}_{3}\\ \\mathrm{PO}_{2}$",
      "$\\mathrm{Sn}/\\mathrm{HCl}\\ ;\\mathrm{Br}_{2}\\ ;\\mathrm{NaNO}_{2}\\ /\\mathrm{HCl}\\ ;\\mathrm{H}_{2}\\ \\mathrm{O}/\\mathrm{H}_{3}\\ \\mathrm{PO}_{2}$"
    ],
    3,
    "NEET 2023 Manipur · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1litmtd6g/86ed27c2-c1f1-4191-9592-3ac63363c68e/77192780-098d-11ee-a44e-8b2ccbee719a/file-6y3zli1litmtd6h.png]]"
  ],
  [
    "Identify the product in the following reaction:\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lhu51bao/b8b9b59d-1837-46cc-a275-a7b93009cd58/810feff0-f608-11ed-93ba-c908a8ed0190/file-1lhu51bap.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu539pm/7d6a836c-fa49-4246-8195-145a92976108/b774f4a0-f608-11ed-9fa4-ad2c1361782f/file-1lhu539pn.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu53xz1/1eb5fb4c-71eb-4775-8314-abde549be934/ca32c6d0-f608-11ed-9fa4-ad2c1361782f/file-1lhu53xz2.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu54eoz/cab8df2c-630c-4ea8-9281-dd0645d160e3/d71d5b30-f608-11ed-9fa4-ad2c1361782f/file-1lhu54ep0.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu54x7o/03e75f58-7ec2-4c8b-959c-46ce5087cb0d/e56b9e40-f608-11ed-9fa4-ad2c1361782f/file-1lhu54x7p.png]]"
    ],
    1,
    "NEET 2023 · Aromatic Amines",
    "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9ji04/5ef2d4b2-d72d-4663-a900-542934ba1769/12de2a40-d630-11f1-a59d-f97ee908d368/file-6y3zli1mvy9ji05.png]]"
  ],
  [
    "Which of the following reactions will NOT give primary amine as the product?",
    [
      "$\\mathrm{CH}_{3}\\mathrm{CN}\\ \\underset{(\\text{ii) }\\ \\mathrm{H}_{3}\\ \\mathrm{O}^{\\oplus }}{\\overset{\\text{ (i) }\\mathrm{LiAlH}_{4}}{\\longrightarrow }}$ Product",
      "$\\mathrm{CH}_{3}\\mathrm{NC}\\ \\underset{(\\text{ii) }\\ \\mathrm{H}_{3}\\ \\mathrm{O}^{\\oplus }}{\\overset{\\text{ (i) }\\mathrm{LiAlH}_{4}}{\\longrightarrow }}$ Product",
      "$\\mathrm{CH}_{3}\\mathrm{CONH}_{2}\\ \\underset{(\\text{ii) }\\ \\mathrm{H}_{3}\\ \\mathrm{O}^{\\oplus }}{\\overset{\\text{ (i) }\\mathrm{LiAlH}_{4}}{\\longrightarrow }}$ Product",
      "$\\mathrm{CH}_{3}\\mathrm{CONH}_{2}\\ \\overset{\\mathrm{Br}_{2}/\\mathrm{KOH}}{\\longrightarrow }$ Product"
    ],
    2,
    "NEET 2023 · Aliphatic Amines",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu5ip7e/a647e86d-3f88-472b-91c5-4ec4a7f8f2c5/649007a0-f60a-11ed-9fa4-ad2c1361782f/file-1lhu5ip7f.png]]\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lhu5j7i1/9e2a68a0-d514-4450-a27e-dc54ad834798/72b20a90-f60a-11ed-9fa4-ad2c1361782f/file-1lhu5j7i2.png]]"
  ],
  [
    "The product formed from the following reaction sequence is :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1ldl3sw44/3ba69ca1-eff6-438f-bb48-902d173cb6aa/c25f5540-a1df-11ed-86df-09b64f1bed76/file-1ldl3sw45.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl3zy0j/68527d75-6783-4e07-80fc-f7829c9c444c/86814b40-a1e0-11ed-86df-09b64f1bed76/file-1ldl3zy0k.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl3uzxv/816e435c-954f-4868-9c92-43d39223b574/fcf24c30-a1df-11ed-86df-09b64f1bed76/file-1ldl3uzxw.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl3vlwj/a79f7023-55bc-4c08-83b7-7d61df72281e/0de98f30-a1e0-11ed-86df-09b64f1bed76/file-1ldl3vlwk.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl3wc0p/ca17da72-4161-4902-8d07-4e824f4a207e/22160c90-a1e0-11ed-86df-09b64f1bed76/file-1ldl3wc0q.png]]"
    ],
    2,
    "NEET 2022 Phase 2 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1ldl3x4o6/c0740bfe-9bda-480c-bfbb-11f8203935e0/38381860-a1e0-11ed-86df-09b64f1bed76/file-1ldl3x4o7.png]]"
  ],
  [
    "Which of the following sequence of reactions is suitable to synthesize chlorobenzene?",
    [
      "Benzene, Cl[[SUB:2]], anhydrous FeCl[[SUB:3]]",
      "Phenol, NaNO[[SUB:2]], HCl, CuCl",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67kzgvo/567f3e28-6558-4e09-95c7-2894255b041f/77b82f40-0fda-11ed-9c4d-73052477100a/file-1l67kzgvp.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67ky8z9/dfe2aae7-bcea-4030-b55c-f085b69155cb/55ceb250-0fda-11ed-9c4d-73052477100a/file-1l67ky8za.png]]"
    ],
    1,
    "NEET 2022 Phase 1 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1l67kzx7g/8555dc80-6017-43fd-81be-9f040108f729/8454f1c0-0fda-11ed-9c4d-73052477100a/file-1l67kzx7h.png]]\n\nBenzene reacts with chlorine in presence of anhydrous FeCl[[SUB:3]] to give chlorobenzene."
  ],
  [
    "Given below are two statements\nStatement I : Primary aliphatic amines react with HNO[[SUB:2]] to give unstable diazonium salts.\nStatement II : Primary aromatic amines react with HNO[[SUB:2]] to form diazonium salts which are stable even above 300 K.\nIn the light of the above statements, choose the most appropriate answer from the options given below.",
    [
      "Both Statement I and Statement II are correct.",
      "Both Statement I and Statement II are incorrect.",
      "Statement I is correct but Statement II is incorrect.",
      "Statement I is incorrect but Statement II is correct."
    ],
    3,
    "NEET 2022 Phase 1 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "$\\bullet$ Primary aliphatic amines react with HNO[[SUB:2]] and give unstable diazonium salt which turns into alcohol\n$R-NH_{2}\\ +HNO_{2}\\ \\overset{}{\\longrightarrow }\\ [R-N_{2}^{+}\\ -C\\bar{l}\\ ]\\ \\overset{H_{2}O}{\\longrightarrow }\\ ROH\\ +N_{2}\\ +HCl$\n$\\bullet$ Primary aromatic amines reacts with HNO[[SUB:2]] and give stable diazonium salt which are stable at 273 to 278 K.\n$C_{6}H_{5}\\ -NH_{2}\\ +HNO_{2}\\ \\overset{273-278\\ K}{\\longrightarrow }\\ C_{6}\\ H_{5}\\ N_{2}^{+}\\ C\\bar{l}$"
  ],
  [
    "The product formed from the following reaction sequence is\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1l67m0cci/4fd928f0-9d5d-480f-8914-9bc85dd5d965/79283d30-0fde-11ed-9c4d-73052477100a/file-1l67m0ccj.png]]",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67m3bjc/39074f4d-ab80-4fe6-977c-1d1dea2e24f6/cbf54a80-0fde-11ed-9c4d-73052477100a/file-1l67m3bjd.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67m3zbz/e593e0ab-8f77-413f-9504-30b638c2a34e/de56f2f0-0fde-11ed-9c4d-73052477100a/file-1l67m3zc0.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67m4k55/d741ba41-e5a9-4c86-9f81-bc31171114d2/ee6a3e90-0fde-11ed-9c4d-73052477100a/file-1l67m4k56.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1l67m54p4/b45f3fab-8dea-471d-b3ff-0f5e78672634/fe4b0880-0fde-11ed-9c4d-73052477100a/file-1l67m54p5.png]]"
    ],
    4,
    "NEET 2022 Phase 1 · Aromatic Amines",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1l67m6ykn/66f06180-e5e0-4b79-8a71-1a87e3280fae/312e3970-0fdf-11ed-9c4d-73052477100a/file-1l67m6yko.png]]"
  ],
  [
    "Identify the compound that will react with Hinsberg's reagent to give a solid which dissolves in alkali.",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwr4mmao/31d407b1-8a86-40a5-9f2c-ab0b6762bf40/03848600-54a0-11ec-8b23-1f92a292dda0/file-1kwr4mmap.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwr4nb2b/74650b18-e123-48bb-8593-8eb9a3253101/16a69840-54a0-11ec-8b23-1f92a292dda0/file-1kwr4nb2c.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwr4o0ru/a6345f1a-b7a8-4217-8580-21271399a1e5/2a8284a0-54a0-11ec-8b23-1f92a292dda0/file-1kwr4o0rv.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/1kwr4oz3p/67313194-2986-4651-a478-e54da5c005d9/45074e50-54a0-11ec-8b23-1f92a292dda0/file-1kwr4oz3q.png]]"
    ],
    3,
    "NEET 2021 · Aromatic Amines",
    "$\\bullet$ Benzenesulphonyl chloride (C[[SUB:6]]H[[SUB:5]]SO[[SUB:2]]Cl) is also known as Hinsberg's reagent.\n\n$\\bullet$The reaction of Hinsberg's reagent (C[[SUB:6]]H[[SUB:5]]SO[[SUB:2]]Cl) with primary amine (CH[[SUB:3]]CH[[SUB:2]]NH[[SUB:2]]) yields N-ethylbenzene sulphonamide.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwr4xxp8/8bd3c43a-b046-4483-bf9b-5b79aa132e34/3e3a51c0-54a1-11ec-8b23-1f92a292dda0/file-1kwr4xxp9.png]]\n\n$\\bullet$ The reaction of Hinsberg's reagent (C[[SUB:6]]H[[SUB:5]]SO[[SUB:2]]Cl) with secondary amine (C[[SUB:2]]H[[SUB:5]]NHCH[[SUB:3]]) gives, N-Ethyl-N-Methyl benzene sulphonamide\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwr546ln/fd8306f1-ab4a-4507-a922-40d8334bbb38/ebf543b0-54a1-11ec-8b23-1f92a292dda0/file-1kwr546lo.png]]\n\n$\\bullet$ 3${}^{\\circ }$ amine do not react with Hinsberg reagent."
  ],
  [
    "The reagent 'R' in the given sequence of chemical reaction is :\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1kwmpjqaf/ce51f5b8-e891-491f-9a9e-f67d9653fcd8/e7a3f580-5231-11ec-b801-3d7bce6b1ee5/file-1kwmpjqag.png]]",
    [
      "CuCN/KCN",
      "H[[SUB:2]]O",
      "CH[[SUB:3]]CH[[SUB:2]]OH",
      "HI"
    ],
    3,
    "NEET 2021 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1kwmpsg2u/2a32be81-a8d8-4ccb-9900-ca3d65f4c739/da08e060-5232-11ec-b801-3d7bce6b1ee5/file-1kwmpsg2v.jpeg]]\n\nReagent R is C[[SUB:2]]H[[SUB:5]]OH with diazonium salt."
  ],
  [
    "Reaction of propanamide with ethanolic sodium hydroxide and bromine will give",
    [
      "Aniline",
      "Ethylamine",
      "Methylamine",
      "Propylamine"
    ],
    2,
    "NEET 2020 Phase 2 · Aliphatic Amines",
    "This is the Hoffmann bromamide degradation: an amide with $\\mathrm{Br}_{2}$ and NaOH gives a primary amine with one carbon atom less.\n$\\mathrm{CH}_{3}\\mathrm{CH}_{2}\\ \\mathrm{CONH}_{2}\\ +\\mathrm{Br}_{2}\\ +4\\mathrm{NaOH}\\ \\rightarrow \\ \\mathrm{CH}_{3}\\ \\mathrm{CH}_{2}\\ \\mathrm{NH}_{2}\\ +\\mathrm{Na}_{2}\\ \\mathrm{CO}_{3}\\ +2\\mathrm{NaBr}\\ +2\\mathrm{H}_{2}\\ \\mathrm{O}$\nPropanamide (3 C) gives ethylamine (2 C)."
  ],
  [
    "Which of the following amine will give the carbylamine test?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixem0sm/dd32bced-f78a-47f0-8207-7d72a5686615/bacaa260-42e8-11eb-a9fd-9b02cc75f68d/file-1kixem0sn-391w.jpeg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixemn6i/120c41b0-6cb1-4246-93a9-b2d2f78911b3/cc1583a0-42e8-11eb-a9fd-9b02cc75f68d/file-1kixemn6j-397w.jpeg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1kixengdi/5b73ebbf-2b7b-4239-9bd8-846c150e304e/e2a2d460-42e8-11eb-a9fd-9b02cc75f68d/file-1kixengdj-405w.jpeg]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvy9k9p8/29b1d62f-5437-41ba-8729-9ee3e72db7aa/284375c0-d630-11f1-a59d-f97ee908d368/file-6y3zli1mvy9k9p9.png]]"
    ],
    4,
    "NEET 2020 Phase 1 · Aromatic Amines",
    "Aliphatic and aromatic primary amines give carbylamine reaction (isocyanide test)."
  ],
  [
    "The amine that reacts with Hinsberg’s reagent to give an alkali insoluble product is",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil4eef/04d19e70-e469-455a-817f-9049669f4542/d21b5f70-cd90-11f1-9134-b3e96126f840/file-6y3zli1mvil4eeg.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil4ihn/0a3163d5-458e-49e1-b78d-05ca304ed035/d54416b0-cd90-11f1-9134-b3e96126f840/file-6y3zli1mvil4iho.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil4kyf/e4a05ef9-3ca3-4e1a-95d8-053f28447e4f/d72bc270-cd90-11f1-9134-b3e96126f840/file-6y3zli1mvil4kyg.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvil4no9/8deb3853-0670-4c17-b5d2-7818ec99c6a8/d9452c90-cd90-11f1-9134-b3e96126f840/file-6y3zli1mvil4noa.png]]"
    ],
    2,
    "NEET 2019 (Odisha) · Aliphatic Amines",
    "Hinsberg's reagent is benzenesulphonyl chloride, $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{SO}_{2}\\ \\mathrm{Cl}$.\nA primary amine gives $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{SO}_{2}\\ \\mathrm{NHR}$; the H on N is acidic, so the product dissolves in alkali.\nA secondary amine gives $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{SO}_{2}\\ \\mathrm{NR}_{2}$, which has no H on N and is insoluble in alkali; a tertiary amine does not react.\nOptions (1) and (4) carry an $\\mathrm{NH}_{2}$ group (primary amines) and option (3) is triethylamine (tertiary).\nOption (2), $[(\\mathrm{CH}_{3}\\ )_{2}\\mathrm{CH}\\ ]_{2}\\mathrm{NH}$ (diisopropylamine), is the secondary amine."
  ],
  [
    "The correct order of the basic strength of methyl substituted amines in aqueous solution is :",
    [
      "(CH[[SUB:3]])[[SUB:3]]N > (CH[[SUB:3]])[[SUB:2]]NH > CH[[SUB:3]]NH[[SUB:2]]",
      "CH[[SUB:3]]NH[[SUB:2]] > (CH[[SUB:3]])[[SUB:2]]NH > (CH[[SUB:3]])[[SUB:3]]N",
      "(CH[[SUB:3]])[[SUB:2]]NH > CH[[SUB:3]]NH[[SUB:2]] > (CH[[SUB:3]])[[SUB:3]]N",
      "(CH[[SUB:3]])[[SUB:3]]N > CH[[SUB:3]]NH[[SUB:2]] > (CH[[SUB:3]])[[SUB:2]]NH"
    ],
    3,
    "NEET 2019 · Aliphatic Amines",
    "The basic strength of methyl substituted amines\nin aqueous form is together affected by inductive\neffect, solvation effect and steric hindrance. So, the\ncorrect order of basic strength will be :\n\n(CH[[SUB:3]])[[SUB:2]]NH > CH[[SUB:3]]NH[[SUB:2]] > (CH[[SUB:3]])[[SUB:3]]N"
  ],
  [
    "The major product of the following reaction is :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9p12i0x/26b0a11a-c6e2-4b22-a82f-9857a83dbf56/8da27310-8c1f-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9p12i0y-320w.jpg]]",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9p13byz/65346825-d7f5-460f-8a68-5a92af0afc55/a4c462b0-8c1f-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9p13bz0-258w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9p13y2m/2c0ef71f-0473-4e0b-aed7-4e05ad24079c/b5d6f5e0-8c1f-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9p13y2n-226w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9p14mwk/0ceda578-4bc7-42a1-acbf-973e127c4457/c905b250-8c1f-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9p14mwl-269w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9p158af/36e06cd4-a702-4bfe-ba4d-f8d3523491a2/d98a8470-8c1f-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9p158ag-244w.jpg]]"
    ],
    4,
    "NEET 2019 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9p182os/61727d99-67ad-4060-a184-3d73766d820d/28a44dc0-8c20-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9p182ot-320w.jpg]]"
  ],
  [
    "Nitration of aniline in strong acidic medium\nalso gives m-nitroaniline because",
    [
      "inspite of substituents nitro group always\ngoes to only m-position",
      "in electrophilic substitution reactions\namino group is meta directive",
      "in absence of substituents nitro group\nalways goes to m-position",
      "in acidic (strong) medium aniline is present\nas anilinium ion."
    ],
    4,
    "NEET 2018 · Aromatic Amines",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka1askf1/caa43a94-3076-432a-a759-8edf69310d82/fc79b0d0-92de-11ea-aedc-f1c8d8e0194b/file-1qpqahkka1askf2-464w.png]]\n\nIn acidic medium, aniline is protonated to form\nanilinium ion which is m-directing. Hence besides\npara (51%) and ortho (2%), meta product (47%) is\nalso formed in significant yield."
  ],
  [
    "The correct increasing order of basic strength for the following compounds is\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8vnlm7x/2dd53cf0-3f6f-43f7-a58d-f287266f9e7f/269b76d0-7bf8-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8vnlm7y-500w.jpg]]",
    [
      "III < I < II",
      "III < II < I",
      "II < I < III",
      "II < III < I"
    ],
    3,
    "NEET 2017 · Aliphatic Amines",
    "– NO[[SUB:2]] group has strong – R effect and – CH[[SUB:3]] shows +R effect.\n\n$\\therefore$ Order of basic strength is\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8vxku6k/513f2c79-5c69-485b-98f2-6f3d3745c99c/2c3d80c0-7c1f-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8vxku6l-477w.png]]"
  ],
  [
    "Which of the following reactions is appropriate for converting acetamide to methanamine?",
    [
      "Hoffmann hypobromamide reaction",
      "Stephen's reaction",
      "Gabriel phthalimide synthesis",
      "Carbylamine reaction"
    ],
    1,
    "NEET 2017 · Aliphatic Amines",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8wxnf64/d1d91360-743e-4fd3-b534-d05ec1865b55/3cb893d0-7cac-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8wxnf65-488w.png]]\n\nIt is called Hoffmann's hypobromamide reaction."
  ],
  [
    "Which one of the following nitro-compounds does not react with nitrous acid?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8wxzxp0/92c3cb58-a43e-48f7-8237-80ab2ca5db83/98bd7140-7cad-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8wxzxp1-481w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8wy41eo/4e4ceda3-4013-4e21-9133-5e7d230dc8ee/0ad84200-7cae-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8wy41ep-481w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8wy25is/e1ea7d2a-880c-4cb1-b95d-ff11ff5a42d2/d6679340-7cad-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8wy25it-384w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8wy6wyg/a6c68db0-c32a-446c-a553-97ed0216a72c/5ad58d80-7cae-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8wy6wyh-379w.jpg]]"
    ],
    3,
    "NEET 2016 Phase 2 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Tertiary nitroalkanes do not react with nitrous acid as they do not contain $\\alpha$-hydrogen atom."
  ],
  [
    "A given nitrogen-containing aromatic compound 'A' reacts with Sn/HCl, followed by HNO[[SUB:2]] to give instable compound 'B'. 'B', on treatment with phenol, forms a beautiful coloured compound 'C' with the molecular formula C[[SUB:12]]H[[SUB:10]]N[[SUB:2]]O. The structure of compound 'A' is",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8x6hsj2/ae27f95e-0df3-4114-b5e3-ecb1ac9c8570/d2590ce0-7cce-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8x6hsj3-349w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8x6k3hx/33c20ffe-e518-43f4-9c4c-7b49df4cba8c/12705e50-7ccf-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8x6k3hy-317w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8x6peu9/fa0ddbe8-6f8e-4c93-ad87-cce11d1177d4/a63f4420-7ccf-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8x6peua-306w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8x6s9s9/58765630-6be7-4781-8d33-1562c0cd06d7/f5c4c790-7ccf-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8x6s9sa-371w.jpg]]"
    ],
    2,
    "NEET 2016 Phase 2 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8x77jg1/78153de4-da4d-4579-bb1c-c694693b103e/9e5e4a10-7cd1-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8x77jg2-680w.png]]"
  ],
  [
    "The correct statement regarding the basicity of arylamines is",
    [
      "arylamines are generally more basic than alkylamines because of aryl group",
      "arylamines are generally more basic than alkylamines, because the nitrogen atom in arylamines is sp-hybridised",
      "arylamines are generally less basic than alkylamines because the nitrogen lone-pair electrons are delocalised by interaction with the aromatic ring $\\pi$-electron system",
      "arylamines are generally more basic than alkylamines because the nitrogen lone-pair electrons are not delocalised by interaction with the aromatic ring $\\pi$-electron system."
    ],
    3,
    "NEET 2016 Phase 1 · Aromatic Amines",
    "In arylamines, lone pair of electrons on nitrogen atom is delocalized over the benzene ring, thus not available for donation so arylamine are less basic than alkylamines."
  ],
  [
    "The product formed by the reaction of an aldehyde with a primary amine is",
    [
      "carboxylic acid",
      "aromatic acid",
      "Schiff's base",
      "ketone"
    ],
    3,
    "NEET 2016 Phase 1 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8x7ee5a/88d18506-350e-412b-9552-10a6e5cfcf81/5cf073e0-7cd2-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8x7ee5b-320w.png]]"
  ],
  [
    "The following reaction\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8x7gv3d/5d7aff40-e429-4444-a82f-e1c4cf3d97f0/a1a60590-7cd2-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8x7gv3e-1220w.jpg]]\n\nis known by the name",
    [
      "Perkin's reaction",
      "Acetylation reaction",
      "Schotten-Baumann reaction",
      "Friedel-Craft's reaction"
    ],
    3,
    "AIPMT 2015 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Schotten-Bauman reaction is a method to synthesize amides from amines and acid chlorides."
  ],
  [
    "Method by which aniline cannot be prepared is",
    [
      "degradation of benzamide with bromine in alkaline solution",
      "reduction of nitrobenzene with H[[SUB:2]]/Pd in ethanol",
      "potassium salt of phthalimide treated with chlorobenzene followed by hydrolysis with aqueous NaOH solution",
      "hydrolysis of phenylisocyanide with acidic solution."
    ],
    3,
    "AIPMT 2015 · Aromatic Amines",
    "Because arylhalides do not undergo nucleophilic substitution reaction with potassium phthalimide easily."
  ],
  [
    "The number of structural isomers possible from the molecular formula C[[SUB:3]]H[[SUB:9]]N is",
    [
      "5",
      "2",
      "3",
      "4"
    ],
    4,
    "AIPMT 2015 · Aliphatic Amines",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8x8rckj/522ed5ca-6b0d-434f-805e-bcfb1a30995c/ae5e9b30-7cd7-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8x8rckk-320w.png]]\n\nTotal 4 structural isomers are possible."
  ],
  [
    "The electrolytic reduction of nitrobenzene in strongly acidic medium produces",
    [
      "azobenzene",
      "aniline",
      "$p$-aminophenol",
      "azoxybenzene."
    ],
    3,
    "AIPMT 2015 Cancelled Paper · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8x8t6vq/231787fb-2192-4b81-9d89-437e6bd8a080/e197db60-7cd7-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8x8t6vr-320w.png]]"
  ],
  [
    "In the following reaction, the product (A) is\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8x99861/91e6227e-2cc5-4cf9-b1fa-cae70c120146/9f887890-7cd9-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8x99862-860w.jpg]]",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8x8xukb/68922f9f-56e7-49fe-b652-88b093d65b08/631fccb0-7cd8-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8x8xukc-680w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8x90y2k/d2531fa1-02c0-4a78-af38-8efd62e44c35/b942e2d0-7cd8-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8x90y2l-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8x943yh/639b5cf9-8af1-4690-93e1-11f6aa80e732/113c3f90-7cd9-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8x943yi-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8x97mn4/a6c2012c-9c3e-43c9-99bf-da87a2fb4634/73189600-7cd9-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8x97mn5-500w.jpg]]"
    ],
    4,
    "AIPMT 2014 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8x9i04r/b4f76018-9237-47a2-abff-9f3c02227588/939bafb0-7cda-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8x9i04s-320w.png]]"
  ],
  [
    "Which of the following will be most stable diazonium salt RN[[SUB:2]][[SUP:+]]X[[SUP:$-$]]?",
    [
      "CH[[SUB:3]]N[[SUB:2]][[SUP:+]]X[[SUP:$-$]]",
      "C[[SUB:6]]H[[SUB:5]]N[[SUB:2]][[SUP:+]]X[[SUP:$-$]]",
      "CH[[SUB:3]]CH[[SUB:2]]N[[SUB:2]][[SUP:+]]X[[SUP:$-$]]",
      "C[[SUB:6]]H[[SUB:5]]CH[[SUB:2]]N[[SUB:2]][[SUP:+]]X[[SUP:$-$]]"
    ],
    2,
    "AIPMT 2014 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Diazonium salt containing aryl group directly linked to the nitrogen atom is most stable due to resonance stabilization.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8x9prj3/f8b25c9c-cf6a-495e-9798-5588c987346c/6b6fc2f0-7cdb-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8x9prj4-500w.png]]"
  ],
  [
    "On hydrolysis of a ''compound'', two compounds are obtained. One of which one treatment with sodium nitrite and hydrochloric acid gives a product which does not respond to iodoform test. The second one reduces Tollens reagent and Fehling's solution. The ''compound'' is",
    [
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]NC",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]CN",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]ON $=$ O",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]CON(CH[[SUB:3]])[[SUB:2]]"
    ],
    1,
    "NEET 2013 (Karnataka) · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Hydrolysis of propyl isocyanide (CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]NC) gives CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]NH[[SUB:2]] + HCOOH.\n\nOn treatment with NaNO[[SUB:2]] and HCl I(CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]NH[[SUB:2]]) gives CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]]OH which does not give iodoform test. II (HCOOH) reduces Tollen’s reagent and Fehling’s solution.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8xexapx/ff1803e7-ad30-43f0-9a76-1244bc1454f5/ca91eb50-7cef-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8xexapy-500w.png]]"
  ],
  [
    "Some reactions of amines are given. Which one is not correct?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8xf6644/fb83f17f-6bff-4351-ae72-d166cbeef076/c14b6340-7cf0-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8xf6645-1760w.jpg]]",
      "CH[[SUB:3]]CH[[SUB:2]]NH[[SUB:2]] + HNO[[SUB:2]] $\\rightarrow$ CH[[SUB:3]]CH[[SUB:2]]OH + N[[SUB:2]]",
      "CH[[SUB:3]]NH[[SUB:2]] + C[[SUB:6]]H[[SUB:5]]SO[[SUB:2]]Cl $\\rightarrow$ CH[[SUB:3]]NHSO[[SUB:2]]C[[SUB:6]]H[[SUB:5]]",
      "(CH[[SUB:3]])[[SUB:2]]NH + NaNO[[SUB:2]] + HCl  $\\rightarrow$ (CH[[SUB:3]])[[SUB:2]]N $-$ N $=$ O"
    ],
    1,
    "NEET 2013 (Karnataka) · Diazonium Salts And Other Nitrogen Containing Compounds",
    "N,N-Dimethylaniline, (CH[[SUB:3]])[[SUB:2]]N-C[[SUB:6]]H[[SUB:5]], is a tertiary aromatic amine. With NaNO[[SUB:2]] + HCl (nitrous acid) it does not form a diazonium salt; it undergoes ring nitrosation at the para position to give p-nitroso-N,N-dimethylaniline. Only primary aromatic amines give diazonium salts, so the reaction in option (A) is not correct.\n(B) primary aliphatic amine gives alcohol + N[[SUB:2]]; (C) Hinsberg reaction of a primary amine gives a sulphonamide; (D) a secondary amine gives an N-nitrosoamine. All are correct."
  ],
  [
    "Nitrobenzene on reaction with conc. HNO[[SUB:3]]/H[[SUB:2]]SO[[SUB:4]] at 80$-$100[[SUP:o]]C forms which one of the following products?",
    [
      "1, 4-Dinitrobenzene",
      "1, 2, 4 - Trinitrobenzene",
      "1, 2-Dinitrobenzene",
      "1, 3-Dinitrobenzene"
    ],
    4,
    "NEET 2013 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8x9togw/0448e227-9ea4-4062-8690-b1442ddc0199/d84f0200-7cdb-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8x9togx-320w.png]]"
  ],
  [
    "In the reaction\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8xa2b6h/a7e25933-baae-437a-b923-fcd80807a5d3/c85367a0-7cdc-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8xa2b6i-500w.jpg]]\n\nA is",
    [
      "H[[SUB:3]]PO[[SUB:2]] and H[[SUB:2]]O",
      "H[[SUP:+]]/H[[SUB:2]]O",
      "HgSO[[SUB:4]]/H[[SUB:2]]SO[[SUB:4]]",
      "Cu[[SUB:2]]Cl[[SUB:2]]"
    ],
    1,
    "NEET 2013 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "H[[SUB:3]]PO[[SUB:2]] and H[[SUB:2]]O works as a reducing agent."
  ],
  [
    "An organic compound (C[[SUB:3]]H[[SUB:9]]N) (A), when treated with nitrous acid, gave an alcohol and N[[SUB:2]] gas was evolved. (A) on warming with CHCl[[SUB:3]] and caustic potash gave (C) which on reduction gave isopropylmethylamine. Predict the structure of (A)",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8xfw7q6/ca204107-d816-4814-98f7-1f7fc4ed41c3/9593f3e0-7cf3-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8xfw7q7-372w.jpg]]",
      "CH[[SUB:3]]CH[[SUB:2]] $-$ NH $-$ CH[[SUB:3]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8xfz10r/f226a8d6-d9e8-4c99-9891-0e467db52882/e3d362c0-7cf3-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8xfz10s-384w.jpg]]",
      "CH[[SUB:3]]CH[[SUB:2]]CH[[SUB:2]] $-$ NH[[SUB:2]]"
    ],
    1,
    "AIPMT 2012 Mains · Diazonium Salts And Other Nitrogen Containing Compounds",
    "As A gives alcohol on treatment with nitrous acid thus it should be primary amine. C[[SUB:3]]H[[SUB:9]]N has two possible structure with –NH[[SUB:2]] group.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8xgre20/afa46400-4eaf-4e80-ac47-6adfb57237c4/f88cd680-7cf6-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8xgre21-500w.png]]\n\nAs it gives isopropylmethylamine thus it should be isopropyl amine not n-propyl amine.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8xgw8rz/42dcf444-ed95-4620-b8fb-5008f707306b/7f84aff0-7cf7-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8xgw8s0-500w.png]]"
  ],
  [
    "Which of the following compounds is most basic?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yj7xmb/a6a95ce0-2351-4f51-b7bc-b6a0ee4d70ea/5f845430-7d8d-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yj7xmc-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yjazmh/01dffc50-8b69-4784-8880-f3acbb7ad374/b47e53a0-7d8d-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yjazmi-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yjfq12/1d58d448-5fe0-4ba9-b019-b3344746122f/38207260-7d8e-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yjfq13-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yjheo1/4b43438d-4451-427f-9f77-7b02f3e13203/66f7df10-7d8e-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yjheo2-485w.jpg]]"
    ],
    2,
    "AIPMT 2011 Mains · Aromatic Amines",
    "In benzylamine the electron pair present on the nitrogen is not delocalised with the benzene ring."
  ],
  [
    "In a set of reactions m-bromobenzoic acid gave a product D. Identify the product D.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k55nvsbk/d029d2a7-f56f-4dbb-a958-3fbaeb7446fb/3a63e200-3248-11ea-92dd-4b9c3519996f/file-7k9k2k55nvsbl-680w.jpg]]",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k55o1kmj/6ca55204-783c-4224-8185-5246884dd4e8/db4cf7b0-3248-11ea-92dd-4b9c3519996f/file-7k9k2k55o1kmk-374w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k55o9dp5/546e7c05-d385-402c-b813-c64c791fc697/b46c2890-3249-11ea-92dd-4b9c3519996f/file-7k9k2k55o9dp6-346w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k55oa0n1/186b8e90-ece1-4864-9feb-fc90778b09a5/c624e6d0-3249-11ea-92dd-4b9c3519996f/file-7k9k2k55oa0n2-290w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k55oahj2/1ea329e4-c32a-483e-b029-28b15eddb46f/d330e5e0-3249-11ea-92dd-4b9c3519996f/file-7k9k2k55oahj3-352w.jpg]]"
    ],
    3,
    "AIPMT 2011 Prelims · Aromatic Amines",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k55oykw5/05703522-4fa9-4a7f-a58a-78e2212d6ae3/71356750-324c-11ea-92dd-4b9c3519996f/file-7k9k2k55oykw6-320w.jpg]]"
  ],
  [
    "What is the product obtained in the following reaction?\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8ybn6p6/5a38c202-1e2e-47e9-a605-836bdc5756fd/bea297b0-7d6f-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8ybn6p7-320w.jpg]]",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8ybd73d/cc8424df-051e-4564-927f-87e1b5efbb13/a8d928a0-7d6e-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8ybd73e-437w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8ybfst7/7b59401c-b5e8-4db2-bc95-20c340eab322/f13e06b0-7d6e-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8ybfst8-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8ybirfg/3da77450-4f3d-4a98-b226-e76c2d8e8ab9/439a29c0-7d6f-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8ybirfh-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8ybludw/ae84d7d0-fc4c-4ec8-bac8-d24f8f6560bc/99504d40-7d6f-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8ybludx-342w.jpg]]"
    ],
    1,
    "AIPMT 2011 Prelims · Aromatic Amines",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8ybqe3t/43eaceb1-b245-4e39-9aa9-17b91f1fb53c/17c88d90-7d70-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8ybqe3u-500w.png]]"
  ],
  [
    "Acetamide is treated with the following reagents separately. Which one of these would yield methyl amine?",
    [
      "NaOH/Br[[SUB:2]]",
      "Sodalime",
      "Hot conc.H[[SUB:2]]SO[[SUB:4]]",
      "PCl[[SUB:5]]"
    ],
    1,
    "AIPMT 2010 Prelims · Aliphatic Amines",
    "Among the given reagents only NaOH/\nBr[[SUB:2]] converts -CONH[[SUB:2]] group to -NH[[SUB:2]] group.\nThis is known as Hofmann bromamide reaction.\n\nCH[[SUB:3]]-CONH[[SUB:2]] + NaOH +Br[[SUB:2]]\n\n   $\\rightarrow$ CH[[SUB:3]]NH[[SUB:2]] + NaBr + Na[[SUB:2]]CO[[SUB:3]] + H[[SUB:2]]O"
  ],
  [
    "Which of the following statements about primary amines is false?",
    [
      "Alkyl amines are stronger bases than aryl amines.",
      "Alkyl amines react with nitrous acid to produce alcohols.",
      "Aryl amines react with nitrous acid to produce phenols.",
      "Alkyl amines are stronger bases than ammonia."
    ],
    3,
    "AIPMT 2010 Prelims · Aliphatic Amines",
    "Aryl amines react with nitrous acid to form diazonium salt.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8xhit2l/7aea8dd0-aece-408b-8e17-311169ccf505/f2ff25d0-7cf9-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8xhit2m-500w.png]]"
  ],
  [
    "Aniline in a set of the following reactions yielded a coloured product Y.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8ymld4w/6a76e0d3-5234-44c0-b890-c1da9f2ec1e2/9068bc00-7d9a-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8ymld4x-680w.jpg]]\n\nThe structure of 'Y' would be",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8ymna01/2d4bc85e-b5f7-43d7-aa39-3748dbaca3fa/c59b3420-7d9a-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8ymna02-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8ymppzc/946dd092-c940-4023-a909-7d68a754ea4d/0991bb90-7d9b-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8ymppzd-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8ymrdd8/65b47cff-61fd-48e2-add8-fba9a89c59c6/377181d0-7d9b-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8ymrdd9-680w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8ymu5t8/9b5054bf-cd39-4a24-b9c5-d367d69f08d5/8508c9d0-7d9b-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8ymu5t9-680w.jpg]]"
    ],
    1,
    "AIPMT 2010 Prelims · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yn4iko/c8f0ddc2-0cd2-4228-b0cb-e374c0e7c5eb/a4fbd880-7d9c-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yn4ikp-320w.png]]"
  ],
  [
    "Nitrobenzene can be prepared from benzene by using a mixture of conc. HNO[[SUB:3]] and conc. H[[SUB:2]]SO[[SUB:4]]. In the mixture, nitric acid acts as a/an",
    [
      "acid",
      "base",
      "catalyst",
      "reducing agent"
    ],
    2,
    "AIPMT 2009 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8xksqzw/3fe583e9-7c6b-4b39-a525-8c9ea96a4b41/c2df6ec0-7d06-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8xksqzx-320w.png]]\n\nNitric acid acts as a base by accepting a proton."
  ],
  [
    "Predict the product.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yo8shy/ac35f463-dd0d-4acd-8fe3-f91ddfbd1e33/05040e60-7da1-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yo8shz-680w.jpg]]",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8ynxzlp/81376d56-a638-4818-9928-ace2e96729cb/d89a62d0-7d9f-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8ynxzlq-382w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yo0lpg/f970f464-cdc3-4a19-8cbb-054840196c9b/214c0150-7da0-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yo0lph-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yo2xso/498e1a25-0f27-4916-b618-6449446be328/62410890-7da0-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yo2xsp-382w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yo70t6/8afe552c-81e6-4f7e-a850-15f41a55c428/d3d173a0-7da0-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yo70t7-439w.jpg]]"
    ],
    4,
    "AIPMT 2009 · Aromatic Amines",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8ysmvx9/e7fb6de3-53f3-4d6a-a58e-e0ee1de05a38/31819cd0-7db2-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8ysmvxa-500w.png]]"
  ],
  [
    "In a reaction of aniline a coloured product C was obtained.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yz8bfu/ef355aa2-a055-46d2-af84-8bf01a57dc86/fc4254a0-7dcb-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yz8bfv-860w.jpg]]\n\nThe structure of C would be",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yza8q8/e30beb8c-6257-4fa0-803d-07ce4f51c2b3/31c86b00-7dcc-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yza8q9-680w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yzfpwo/76087c59-9097-40e4-8b7c-dc220b8d76cf/ca195680-7dcc-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yzfpwp-680w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yzljkm/9c14268e-cdd2-4f69-862e-34f5d7b7ef7b/6c0f9670-7dcd-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yzljkn-680w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yzpb1p/f3f25464-b0af-4b18-bd64-1bb945ee0d5b/d4b634e0-7dcd-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yzpb1q-320w.jpg]]"
    ],
    2,
    "AIPMT 2008 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8z00e0r/fa784d49-19df-4058-8ed3-d6f62f6044ad/08e8acb0-7dcf-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8z00e0s-320w.png]]"
  ],
  [
    "Which one of the following on reduction with lithium aluminium hydride yields a secondary amine?",
    [
      "Methyl isocyanide",
      "Acetamide",
      "Methyl cyanide",
      "Nitroethane"
    ],
    1,
    "AIPMT 2007 · Aliphatic Amines",
    "Reduction of alkyl isocyanides in presence of LiAlH[[SUB:4]] yields secondary amines containing methyl as one of the alkyl group.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8y9stpl/6ac4f269-ac5f-4d36-a02f-9c7f9ce812be/8932a590-7d68-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8y9stpm-500w.png]]"
  ],
  [
    "Which of the following is more basic than aniline?",
    [
      "Benzylamine",
      "Diphenylamine",
      "Triphenylamine",
      "$p$-Nitroaniline"
    ],
    1,
    "AIPMT 2006 · Aromatic Amines",
    "Benzylamine is more basic than aniline. The reason is that in aniline, the lone pair of nitrogen is conjugated with benzene ring so it is not available readily for others. On the other hand in Benzylamine, nitrogen is not directly attached with ring so lone pairs are not conjugated with ring."
  ],
  [
    "Electrolytic reduction of nitrobenzene in weakly acidic medium gives",
    [
      "N-phenylhydroxylamine",
      "nitrosobenzene",
      "aniline",
      "p-hydroxyaniline."
    ],
    3,
    "AIPMT 2005 · Aromatic Amines",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8y9zlo9/b518eab8-7066-400f-845c-840aee50cbb2/45a74690-7d69-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8y9zloa-500w.png]]"
  ],
  [
    "Aniline in a set of reactions yielded a product D.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8z08pol/daafce1b-8e85-4d23-93b8-1597d31b8a2c/f0640350-7dcf-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8z08pom-680w.jpg]]\n\nThe structure of the product D would be",
    [
      "C[[SUB:6]]H[[SUB:5]]NHOH",
      "C[[SUB:6]]H[[SUB:5]]NHCH[[SUB:2]]CH[[SUB:3]]",
      "C[[SUB:6]]H[[SUB:5]]CH[[SUB:2]]NH[[SUB:2]]",
      "C[[SUB:6]]H[[SUB:5]]CH[[SUB:2]]OH"
    ],
    4,
    "AIPMT 2005 · Aromatic Amines",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8z0oqc0/eb83bb6d-a7b4-40b0-a6d6-6bed63513927/add6e500-7dd1-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8z0oqc1-488w.png]]"
  ],
  [
    "In a reaction of aniline a coloured product C was obtained.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yz8bfu/ef355aa2-a055-46d2-af84-8bf01a57dc86/fc4254a0-7dcb-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yz8bfv-860w.jpg]]\n\nThe structure of C would be",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yza8q8/e30beb8c-6257-4fa0-803d-07ce4f51c2b3/31c86b00-7dcc-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yza8q9-680w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yzfpwo/76087c59-9097-40e4-8b7c-dc220b8d76cf/ca195680-7dcc-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yzfpwp-680w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yzljkm/9c14268e-cdd2-4f69-862e-34f5d7b7ef7b/6c0f9670-7dcd-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yzljkn-680w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yzpb1p/f3f25464-b0af-4b18-bd64-1bb945ee0d5b/d4b634e0-7dcd-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yzpb1q-320w.jpg]]"
    ],
    2,
    "AIPMT 2004 · Aromatic Amines",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8z00e0r/fa784d49-19df-4058-8ed3-d6f62f6044ad/08e8acb0-7dcf-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8z00e0s-320w.png]]"
  ],
  [
    "The final product C, obtained in this reaction\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk9075q8p/e88da95a-c743-46f2-b714-f062f00d6859/c5f2c090-7e77-11ea-aedc-f1c8d8e0194b/file-1qpqahkk9075q8q-500w.jpg]]\n\nwould be",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk90781zk/da6c9143-24b4-44b3-886e-e22b0d319805/06a40810-7e78-11ea-aedc-f1c8d8e0194b/file-1qpqahkk90781zl-355w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk907a9c9/20eb9e53-26f4-4a94-9e61-726c9b7c1f87/43f02b90-7e78-11ea-aedc-f1c8d8e0194b/file-1qpqahkk907a9ca-321w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk907c1h5/b0f217dc-1d1e-42e5-ab5d-003da608f2a2/757b4690-7e78-11ea-aedc-f1c8d8e0194b/file-1qpqahkk907c1h6-321w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk907duh9/becb2ab1-2d56-433c-80e8-a39665c878a7/a7b1e3d0-7e78-11ea-aedc-f1c8d8e0194b/file-1qpqahkk907duha-321w.jpg]]"
    ],
    3,
    "AIPMT 2003 · Aromatic Amines",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk907q64g/29587aac-a62c-455a-bd73-6f012d772c3c/fe664800-7e79-11ea-aedc-f1c8d8e0194b/file-1qpqahkk907q64h-476w.png]]"
  ],
  [
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk90c6usw/da7c0b44-fbd0-4ef1-9635-04126faabcb1/72ed2700-7e8b-11ea-aedc-f1c8d8e0194b/file-1qpqahkk90c6usx-500w.jpg]]\n\nProduct 'P' in the above reaction is",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk90c9brs/2b618d47-ab72-4bc8-bdb3-aafad4ec7028/b7a74c90-7e8b-11ea-aedc-f1c8d8e0194b/file-1qpqahkk90c9brt-341w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk90cc0y2/fd5b8b15-97e7-493e-8021-0bf20c5d0210/02b7c2a0-7e8c-11ea-aedc-f1c8d8e0194b/file-1qpqahkk90cc0y3-346w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk90cdz1z/03718e0e-8785-4e9f-b915-d92153c79671/38e00c70-7e8c-11ea-aedc-f1c8d8e0194b/file-1qpqahkk90cdz20-388w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk90cgexq/1d156a0a-0a35-444f-aea3-9516640df6e3/7cc30be0-7e8c-11ea-aedc-f1c8d8e0194b/file-1qpqahkk90cgexr-341w.jpg]]"
    ],
    2,
    "AIPMT 2002 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk90cl4me/1b433c52-4a61-437f-b0f5-26ab95311bad/ffd6f460-7e8c-11ea-aedc-f1c8d8e0194b/file-1qpqahkk90cl4mf-487w.png]]"
  ],
  [
    "Intermediates formed during reaction of\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yab0qn/2e52e649-6c29-432b-9f06-80d166a032de/833140f0-7d6a-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yab0qo-500w.jpg]]\n\nare",
    [
      "RCONHBr and RNCO",
      "RNHCOBr and RNCO",
      "RNH $-$ Br and RCONHBr",
      "RCONBr[[SUB:2]]"
    ],
    1,
    "AIPMT 2001 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "The Hofmann bromamide reaction is as :\n\nRCONH[[SUB:2]] + Br[[SUB:2]] + KOH $\\rightarrow$ RNH[[SUB:2]]\n\nThe mechanism is as follows :\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk8yb7yoe/8e06a8eb-47ef-45a2-ad51-db8dc637f8f3/174d06e0-7d6e-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8yb7yof-680w.png]]"
  ],
  [
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk90cxpjw/46a123e8-d56f-4de8-8257-9c8f88d781fe/5db7e4d0-7e8e-11ea-aedc-f1c8d8e0194b/file-1qpqahkk90cxpjx-860w.jpg]]\n\nthen A is",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk90coqpl/07efb846-6412-4374-94de-6bcbd1e14722/64548290-7e8d-11ea-aedc-f1c8d8e0194b/file-1qpqahkk90coqpm-182w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk90cs3qo/168d45d6-3f10-43f6-9fca-183c6cc97fe4/c1d2af00-7e8d-11ea-aedc-f1c8d8e0194b/file-1qpqahkk90cs3qp-182w.jpg]]",
      "CH[[SUB:3]]NH[[SUB:2]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk90cv8sw/5c672107-43fb-415d-8e0b-4b6aa6399097/19293c10-7e8e-11ea-aedc-f1c8d8e0194b/file-1qpqahkk90cv8sx-182w.jpg]]"
    ],
    2,
    "AIPMT 2000 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkk90dgbyx/5b99fc0f-fdbb-4cd2-a2ac-d7354085af4c/63996890-7e90-11ea-aedc-f1c8d8e0194b/file-1qpqahkk90dgbyy-320w.png]]"
  ],
  [
    "Amides can be converted into amines by a reaction named after",
    [
      "Perkin",
      "Claisen",
      "Hofmann",
      "Kekule"
    ],
    3,
    "AIPMT 1999 · Aliphatic Amines",
    "In the Hofmann bromamide degradation an amide is heated with bromine and aqueous NaOH to give a primary amine with one carbon atom less.\n$\\mathrm{RCONH}_{2}+\\mathrm{Br}_{2}\\ +4\\mathrm{NaOH}\\ \\rightarrow \\ \\mathrm{RNH}_{2}\\ +\\mathrm{Na}_{2}\\ \\mathrm{CO}_{3}\\ +2\\mathrm{NaBr}\\ +2\\mathrm{H}_{2}\\ \\mathrm{O}$"
  ],
  [
    "Phenyl isocyanides are prepared from which of the following reaction?",
    [
      "Rosenmund's reaction",
      "Carbylamine reaction",
      "Reimer-Tiemann reaction",
      "Wurtz reaction"
    ],
    2,
    "AIPMT 1999 · Aromatic Amines",
    "Aniline (a primary amine) heated with chloroform and alcoholic KOH gives foul-smelling phenyl isocyanide; this is the carbylamine reaction.\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{NH}_{2}\\ +\\mathrm{CHCl}_{3}\\ +3\\mathrm{KOH}\\ \\rightarrow \\ \\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{NC}\\ +3\\mathrm{KCl}\\ +3\\mathrm{H}_{2}\\ \\mathrm{O}$\nRosenmund reduction gives aldehydes from acid chlorides, Reimer–Tiemann gives salicylaldehyde from phenol, and Wurtz gives alkanes."
  ],
  [
    "Aniline is reacted with bromine water and the resulting product is treated with an aqueous solution of sodium nitrite in presence of dilute hydrochloric acid. The compound so formed is converted to a tetrafluoroborate which is subsequently heated. The final product is",
    [
      "1, 3, 5-tribromobenzene",
      "p-bromofluorobenzene",
      "p-bromoaniline",
      "2, 4, 6-tribromofluorobenzene"
    ],
    4,
    "AIPMT 1998 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "Bromine water brominates all the ortho and para positions of aniline: 2,4,6-tribromoaniline (white precipitate).\n$\\mathrm{NaNO}_{2}$ + dil. HCl ($0$–$5^{\\circ }\\mathrm{C}$) diazotises the $-\\mathrm{NH}_{2}$ group: 2,4,6-tribromobenzenediazonium chloride.\nWith $\\mathrm{HBF}_{4}$ it gives the diazonium tetrafluoroborate, $\\mathrm{ArN}_{2}^{+}\\mathrm{BF}_{4}^{-}$.\nOn heating (Balz–Schiemann reaction): $\\mathrm{ArN}_{2}^{+}\\mathrm{BF}_{4}^{-}\\ \\overset{\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{ArF}\\ +\\mathrm{N}_{2}\\ +\\mathrm{BF}_{3}$, so the product is 2,4,6-tribromofluorobenzene."
  ],
  [
    "The compound obtained by heating a mixture of ethyl amine and chloroform with ethanolic potassium hydroxide (KOH) is",
    [
      "an amide",
      "an amide and nitro compound",
      "an ethyl isocyanide",
      "an alkyl halide."
    ],
    3,
    "AIPMT 1997 · Aliphatic Amines",
    "This is the carbylamine (isocyanide) reaction of a primary amine:\n$\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{NH}_{2}\\ +\\mathrm{CHCl}_{3}\\ +3\\mathrm{KOH}\\overset{\\Delta }{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{NC}\\ +3\\mathrm{KCl}\\ +3\\mathrm{H}_{2}\\ \\mathrm{O}$\nThe product is ethyl isocyanide (ethyl carbylamine), $\\mathrm{C}_{2}\\mathrm{H}_{5}\\ \\mathrm{N}\\equiv \\mathrm{C}$, recognised by its very unpleasant smell.\nOnly primary amines give this reaction; secondary and tertiary amines do not."
  ],
  [
    "An aniline on nitration gives",
    [
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8vdfw/3a83f7f8-83b7-4f85-b368-37cebed5f145/b22f17d0-cded-11f1-9978-33bb8718e1dc/file-6y3zli1mvj8vdfx.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8vjj9/b4ffeca6-ccef-43e3-b6c0-c1da71e59262/b6e3ed50-cded-11f1-9978-33bb8718e1dc/file-6y3zli1mvj8vjja.png]]",
      "[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1mvj8vq5o/495bc5ff-e187-4044-b613-bdcaa594c7b7/bc0196c0-cded-11f1-b859-4358a04d71be/file-6y3zli1mvj8vq5p.png]]",
      "both (a) and (c)."
    ],
    4,
    "AIPMT 1996 · Aromatic Amines",
    "The $-\\mathrm{NH}_{2}$ group is strongly activating and ortho/para-directing, so nitration of aniline puts $-\\mathrm{NO}_{2}$ at the ortho and para positions.\nThe products are o-nitroaniline (structure (c)) and p-nitroaniline (structure (a)); the para isomer predominates because the ortho positions are more hindered.\nStructure (b) is a dinitrotoluene, which cannot be formed from aniline.\n(In practice mixed acid also oxidises aniline and, through the anilinium ion, gives much m-nitroaniline, so the $-\\mathrm{NH}_{2}$ group is first protected by acetylation.)"
  ],
  [
    "Which product is formed, when acetonitrile is hydrolysed partially with cold concentrated HCl?",
    [
      "Methyl cyanide",
      "Acetic anhydride",
      "Acetic acid",
      "Acetamide"
    ],
    4,
    "AIPMT 1995 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "A nitrile is hydrolysed in two stages: nitrile → amide → carboxylic acid.\nCold concentrated HCl stops the reaction at the first stage (partial hydrolysis):\n$\\mathrm{CH}_{3}\\mathrm{C}\\equiv \\mathrm{N}+\\mathrm{H}_{2}\\ \\mathrm{O}\\overset{\\text{cold conc. HCl}}{\\rightarrow \\leftarrow }\\ \\mathrm{CH}_{3}\\mathrm{CONH}_{2}$\nComplete hydrolysis (heating with dilute acid or alkali) would go on to acetic acid; methyl cyanide is acetonitrile itself."
  ],
  [
    "When aniline reacts with oil of bitter almonds ($\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CHO}$) condensation takes place and benzal derivative is formed. This is known as",
    [
      "Schiff's base",
      "Benedict's reagent",
      "Millon's base",
      "Schiff's reagent."
    ],
    1,
    "AIPMT 1995 · Aromatic Amines",
    "A primary amine condenses with an aldehyde, with loss of water, to give an imine ($\\mathrm{C}=\\mathrm{N}$ compound) called a Schiff's base (an anil when the amine is aromatic):\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CHO}\\ +\\mathrm{H}_{2}\\ \\mathrm{NC}_{6}\\ \\mathrm{H}_{5}\\rightarrow \\ \\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{CH}\\ =\\mathrm{NC}_{6}\\ \\mathrm{H}_{5}\\ +\\mathrm{H}_{2}\\ \\mathrm{O}$\nThe product here is benzylideneaniline. Schiff's reagent and Benedict's reagent are test reagents for aldehydes, and Millon's reagent is a test for proteins."
  ],
  [
    "The action of nitrous acid on an aliphatic primary amine gives",
    [
      "secondary amine",
      "nitro alkane",
      "alcohol",
      "alkyl nitrite."
    ],
    3,
    "AIPMT 1994 · Aliphatic Amines",
    "Nitrous acid ($\\mathrm{NaNO}_{2}$ + HCl) converts a primary aliphatic amine into an alkyldiazonium ion, which is unstable and decomposes at once in water with evolution of nitrogen:\n$R\\mathrm{NH}_{2}+\\mathrm{HNO}_{2}\\ \\rightarrow \\ [R\\mathrm{N}_{2}^{+}\\ ]\\rightarrow \\ R\\mathrm{OH}\\ +\\mathrm{N}_{2}\\uparrow +\\mathrm{H}_{2}\\ \\mathrm{O}$\nThe main product is the alcohol; the quantitative evolution of $\\mathrm{N}_{2}$ is used to estimate amino groups."
  ],
  [
    "Which one of the following order is wrong, with respect to the property indicated?",
    [
      "Benzoic acid $>$ phenol $>$ cyclohexanol (acid strength)",
      "Aniline $>$ cyclohexylamine $>$ benzamide (basic strength)",
      "Formic acid $>$ acetic acid $>$ propanoic acid (acid strength)",
      "Fluoroacetic acid $>$ chloroacetic acid $>$ bromoacetic acid (acid strength)"
    ],
    2,
    "AIPMT 1994 · Aromatic Amines",
    "First order correct: benzoic acid ($\\mathrm{p}K_{a}\\ \\approx 4.2$) $>$ phenol ($\\approx 10$) $>$ cyclohexanol ($\\approx 16$).\nSecond order wrong: cyclohexylamine is a simple alkylamine, while in aniline the N lone pair is delocalised into the ring and in benzamide into the $\\mathrm{C}=\\mathrm{O}$ group. The correct order is cyclohexylamine $>$ aniline $>$ benzamide.\nThird order correct: the +I effect grows from H to $\\mathrm{CH}_{3}$ to $\\mathrm{C}_{2}\\mathrm{H}_{5}$, so acid strength falls.\nFourth order correct: the −I effect is F $>$ Cl $>$ Br, so fluoroacetic acid is the strongest."
  ],
  [
    "Diazo coupling is useful to prepare some",
    [
      "pesticides",
      "dyes",
      "proteins",
      "vitamins."
    ],
    2,
    "AIPMT 1994 · Diazonium Salts And Other Nitrogen Containing Compounds",
    "In diazo coupling an arenediazonium salt reacts with a phenol or an aromatic amine to give an azo compound, $\\mathrm{Ar}-\\mathrm{N}=\\mathrm{N}-\\mathrm{Ar}^{'}$:\n$\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{N}_{2}^{+}\\ \\bar{\\mathrm{Cl}}\\ +\\mathrm{C}_{6}\\ \\mathrm{H}_{5}\\ \\mathrm{OH}\\overset{\\bar{\\mathrm{OH}}}{\\rightarrow \\leftarrow }\\ \\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{N}=\\mathrm{NC}_{6}\\ \\mathrm{H}_{4}\\ \\mathrm{OH}\\ +\\mathrm{HCl}$ (p-hydroxyazobenzene, orange)\nThe $-\\mathrm{N}=\\mathrm{N}-$ group extends conjugation between the two rings, so azo compounds are coloured; the reaction is used to make azo dyes such as methyl orange."
  ],
  [
    "For carbylamine reaction, we need hot alcoholic KOH and",
    [
      "any primary amine and chloroform",
      "chloroform and silver powder",
      "a primary amine and an alkyl halide",
      "a monoalkylamine and trichloromethane."
    ],
    1,
    "AIPMT 1992 · Aliphatic Amines",
    "In the carbylamine reaction a primary amine, aliphatic or aromatic, is heated with chloroform and alcoholic KOH to give a foul-smelling isocyanide:\n$R\\mathrm{NH}_{2}+\\mathrm{CHCl}_{3}\\ +3\\mathrm{KOH}\\ \\overset{\\Delta }{\\rightarrow \\leftarrow }\\ R\\mathrm{NC}+3\\mathrm{KCl}\\ +3\\mathrm{H}_{2}\\ \\mathrm{O}$\nSecondary and tertiary amines do not respond.\nChloroform with silver powder gives acetylene, and an amine with an alkyl halide undergoes alkylation."
  ],
  [
    "Indicate which nitrogen compound amongst the following would undergo Hofmann reaction (i.e., reaction with $\\mathrm{Br}_{2}$ and strong KOH) to furnish the primary amine ($R-\\mathrm{NH}_{2}$)?",
    [
      "$R\\mathrm{CONHCH}_{3}$",
      "$R\\mathrm{COONH}_{4}$",
      "$R\\mathrm{CONH}_{2}$",
      "$R-\\mathrm{CO}\\ -\\mathrm{NHOH}$"
    ],
    3,
    "AIPMT 1989 · Aliphatic Amines",
    "The Hofmann bromamide degradation needs an unsubstituted amide, $R\\mathrm{CONH}_{2}$: one N–H is replaced by Br and the second is lost as HBr before the alkyl group migrates to nitrogen.\n$R\\mathrm{CONH}_{2}+\\mathrm{Br}_{2}\\ +4\\mathrm{KOH}\\ \\rightarrow \\ R\\mathrm{NH}_{2}+\\mathrm{K}_{2}\\ \\mathrm{CO}_{3}\\ +2\\mathrm{KBr}\\ +2\\mathrm{H}_{2}\\ \\mathrm{O}$\nThe amine formed has one carbon atom fewer than the amide.\n$R\\mathrm{CONHCH}_{3}$ has only one N–H and cannot give $R\\mathrm{NH}_{2}$, and $R\\mathrm{COONH}_{4}$ is only an ammonium salt."
  ]
];

export const chem27Pyqs: Question[] = buildChapterPyqs('chem-ch27', RAW_PYQS);
