import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "In the given reaction sequence, X and Z respectively are:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2026_q112_1.svg]]",
    [
      "X = POCl₃; Z = 2-bromopropane",
      "X = POCl₃; Z = 1-bromopropane $X=\\mathrm{POCl_3};\\; Z=\\mathrm{CH_3CH_2CH_2Br}$",
      "X = H₃PO₃; Z = 2-bromopropane",
      "X = H₃PO₃; Z = 1-bromopropane"
    ],
    2,
    "NEET 2026 · Haloalkanes",
    "Alcohol + PCl₅ gives RCl + POCl₃ (X) + HCl. Elimination gives propene (Y). Peroxide-catalyzed HBr addition gives anti-Markovnikov 1-bromopropane (Z)."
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
    "Direct halogenation of toluene (Fe/dark) is NOT suitable for the preparation of the corresponding haloarene due to high reactivity of halogen, when X is:",
    [
      "F",
      "I",
      "Cl",
      "Br"
    ],
    1,
    "NEET 2024 (Re-Examination) · Haloarenes",
    "Direct fluorination (X = F) is violently exothermic and uncontrollable due to fluorine's high reactivity; fluoroarenes are prepared via the Balz-Schiemann reaction."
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
    "The correct order for the rate of β-dehydrohalogenation for the following compounds is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2023-manipur_q109_1.svg]]",
    [
      "(i) < (ii) < (iii)",
      "(ii) < (i) < (iii)",
      "(iii) < (ii) < (i)",
      "(ii) < (iii) < (i)"
    ],
    4,
    "NEET 2023 Manipur · Haloalkanes",
    "Rate of β-elimination rises with stability of the resulting alkene: (i) gives a conjugated diene (fastest), (iii) gives a more substituted internal alkene (2°), and (ii) gives a terminal alkene (slowest)."
  ],
  [
    "Identify 'X' in the following reaction:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2023-manipur_q119_1.svg]]",
    [
      "1-Chloro-4-deuteriobenzene $\\mathrm{Cl-C_6H_4-D}$",
      "1,4-Di(deuteroxy)benzene $\\mathrm{DO-C_6H_4-OD}$",
      "1,4-Dideuteriobenzene $\\mathrm{D-C_6H_4-D}$",
      "1-Bromo-4-deuteriobenzene $\\mathrm{Br-C_6H_4-D}$"
    ],
    1,
    "NEET 2023 Manipur · Haloarenes",
    "Because the C–Br bond is weaker than C–Cl, 1 mol of Mg selectively forms the Grignard reagent at the Br site. Quenching with D₂O gives 1-chloro-4-deuteriobenzene."
  ],
  [
    "The given compound is an example of:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2023_q106_1.svg]]",
    [
      "aryl halide",
      "allylic halide",
      "vinylic halide",
      "benzylic halide"
    ],
    2,
    "NEET 2023 · Haloarenes",
    "The halogen atom (X) is bonded to an sp³-hybridized carbon atom directly adjacent to a C=C double bond — the definition of an allylic halide."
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
    "The major product of the following chemical reaction is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2021_q090_1.svg]]",
    [
      "1-Bromo-3-methylbutane $\\mathrm{(CH_3)_2CH-CH_2-CH_2-Br}$",
      "3-Methylbutyl benzoate $\\mathrm{(CH_3)_2CH-CH_2-CH_2-OCOC_6H_5}$",
      "2-Bromo-3-methylbutane $\\mathrm{(CH_3)_2CH-CH(Br)-CH_3}$",
      "2-Bromo-2-methylbutane $\\mathrm{(CH_3)_2C(Br)-CH_2-CH_3}$"
    ],
    1,
    "NEET 2021 · Haloalkanes",
    "In presence of benzoyl peroxide (Kharasch effect), HBr adds to unsymmetrical alkenes via a free-radical anti-Markovnikov pathway, giving 1-bromo-3-methylbutane as the major product."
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
    "Which of the following will NOT undergo Sₙ1 reaction with OH⁻?",
    [
      "Benzyl chloride $\\mathrm{C_6H_5CH_2Cl}$",
      "Allyl chloride $\\mathrm{CH_2=CH-CH_2Cl}$",
      "tert-Butyl chloride $\\mathrm{(CH_3)_3CCl}$",
      "2-Phenylethyl chloride $\\mathrm{C_6H_5CH_2CH_2Cl}$"
    ],
    4,
    "NEET 2020 Phase 2 · Haloalkanes",
    "Benzyl, allyl, and tert-butyl chlorides all form resonance-stabilized or tertiary carbocations. 2-Phenylethyl chloride forms an unstable primary carbocation, so it does not undergo Sₙ1 reaction."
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
    "The hydrolysis reaction that takes place at the slowest rate, among the following is:",
    [
      "Benzyl chloride + aq. NaOH → Benzyl alcohol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2019-odisha_q100_opt1.svg]]",
      "o-Chlorotoluene + aq. NaOH → o-Cresoxide\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2019-odisha_q100_opt2.svg]]",
      "Chloroethane + aq. NaOH → Ethanol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2019-odisha_q100_opt3.svg]]",
      "Allyl chloride + aq. NaOH → Allyl alcohol\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2019-odisha_q100_opt4.svg]]"
    ],
    2,
    "NEET 2019 (Odisha) · Haloarenes",
    "Aryl halides like o-chlorotoluene undergo hydrolysis slowest because the C–Cl bond has partial double bond character due to resonance and the ring carbon is sp² hybridized."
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
    "Identify product A and predict the type of reaction:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2017_q095_1.svg]]",
    [
      "o-Anisidine and elimination-addition reaction\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2017_q095_opt1.svg]]",
      "o-Bromoanisole and cine substitution reaction\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2017_q095_opt2.svg]]",
      "Anisole and cine substitution\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2017_q095_opt3.svg]]",
      "m-Anisidine and substitution reaction\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/neet-2017_q095_opt4.svg]]"
    ],
    4,
    "NEET 2017 · Haloarenes",
    "Official NEET 2017 key gives option D (m-anisidine via substitution); the electron-withdrawing –OCH₃ group (-I) directs the negative charge in the benzyne intermediate to favor meta substitution."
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
    "Which of the following compounds will undergo racemisation when hydrolysed by aqueous KOH?\n\n$$\\text{(i) PhCH}_2\\text{Cl}\\quad \\text{(ii) CH}_3\\text{CH}_2\\text{CH}_2\\text{Cl}\\quad \\text{(iii) (CH}_3)_2\\text{CHCH}_2\\text{Cl}\\quad \\text{(iv) CH}_3\\text{CH(Cl)C}_2\\text{H}_5$$",
    [
      "(i) and (ii)",
      "(ii) and (iv)",
      "(iv)",
      "(i) and (iv)"
    ],
    3,
    "AIPMT 2014 · Haloalkanes",
    "Only compound (iv), 2-chlorobutane, has a chiral carbon atom and can therefore undergo racemisation upon hydrolysis."
  ],
  [
    "In the replacement reaction below, the reaction will be most favourable if M happens to be:\n\n$$\\text{R}_3\\text{C}-\\text{I} + \\text{MF} \\longrightarrow \\text{R}_3\\text{C}-\\text{F} + \\text{MI}$$",
    [
      "Na",
      "K",
      "Rb",
      "Li"
    ],
    3,
    "AIPMT 2012 Mains · Haloalkanes",
    "The reaction is driven by the largest decrease in lattice energy on converting MF to MI (smallest F⁻ prefers large cation? Actually larger cation Rb⁺ gives weaker lattice energy in RbF so F⁻ is most reactive/available for exchange)."
  ],
  [
    "Which of the following compounds undergoes nucleophilic substitution reaction (SNAr) most easily?",
    [
      "p-Nitrochlorobenzene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-mains_q060_opt1.svg]]",
      "p-Chlorotoluene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-mains_q060_opt2.svg]]",
      "p-Chloroanisole\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-mains_q060_opt3.svg]]",
      "Chlorobenzene\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2011-mains_q060_opt4.svg]]"
    ],
    1,
    "AIPMT 2011 Mains · Haloarenes",
    "Electron-withdrawing groups like –NO₂ at the ortho/para position stabilize the Meisenheimer carbanion intermediate, greatly accelerating nucleophilic aromatic substitution (option A)."
  ],
  [
    "Consider the reactions below. The mechanisms of reactions (i) and (ii) are respectively:\n\n$$\\text{(i)}\\ (\\text{CH}_3)_2\\text{CHCH}_2\\text{Br} \\xrightarrow{\\text{C}_2\\text{H}_5\\text{OH}} (\\text{CH}_3)_2\\text{CHCH}_2\\text{OC}_2\\text{H}_5 + \\text{HBr} \\\\ \\text{(ii)}\\ (\\text{CH}_3)_2\\text{CHCH}_2\\text{Br} \\xrightarrow{\\text{C}_2\\text{H}_5\\text{O}^-} (\\text{CH}_3)_2\\text{CHCH}_2\\text{OC}_2\\text{H}_5 + \\text{Br}^-$$",
    [
      "$\\text{S}_{\\text{N}}1\\ \\text{and}\\ \\text{S}_{\\text{N}}2$",
      "$\\text{S}_{\\text{N}}1\\ \\text{and}\\ \\text{S}_{\\text{N}}1$",
      "$\\text{S}_{\\text{N}}2\\ \\text{and}\\ \\text{S}_{\\text{N}}2$",
      "$\\text{S}_{\\text{N}}2\\ \\text{and}\\ \\text{S}_{\\text{N}}1$"
    ],
    3,
    "AIPMT 2011 Mains · Haloalkanes",
    "Isobutyl bromide is a primary alkyl halide; no rearranged product is formed in either reaction, so both proceed via SN2 (no carbocation rearrangement)."
  ],
  [
    "In the following reaction, the product 'X' is:\n\n$$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Br} \\xrightarrow[\\text{2. H}_3\\text{O}^+]{\\text{1. Mg, Ether}} X$$",
    [
      "$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{OCH}_2\\text{C}_6\\text{H}_5$",
      "$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{OH}$",
      "$\\text{C}_6\\text{H}_5\\text{CH}_3$",
      "$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CH}_2\\text{C}_6\\text{H}_5$"
    ],
    3,
    "AIPMT 2010 Mains · Haloarenes",
    "Benzyl bromide forms benzylmagnesium bromide (C₆H₅CH₂MgBr) with Mg in dry ether, which undergoes protonolysis with H₃O⁺ to yield toluene (C₆H₅CH₃)."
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
    "The correct order of increasing reactivity of the C–X bond towards nucleophiles in the following compounds is:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2010-prelims_q112_1.svg]]",
    [
      "$\\text{I} < \\text{II} < \\text{IV} < \\text{III}$",
      "$\\text{II} < \\text{III} < \\text{I} < \\text{IV}$",
      "$\\text{IV} < \\text{III} < \\text{I} < \\text{II}$",
      "$\\text{III} < \\text{II} < \\text{I} < \\text{IV}$"
    ],
    1,
    "AIPMT 2010 Prelims · Haloarenes",
    "Aryl halides are least reactive (I); electron-withdrawing –NO₂ groups activate aryl halides toward SNAr (II); alkyl halides react more readily with 3° > 2° in SN1 reactivity: I < II < IV < III."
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
    "In the reaction sequence given below, what is the final product Z?\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2002_q113_1.svg]]",
    [
      "$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NHCOCH}_3$",
      "$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NH}_2$",
      "$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CONHCH}_3$",
      "$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CONHCOCH}_3$"
    ],
    1,
    "AIPMT 2002 · Haloalkanes",
    "CH₃CH₂Cl → CH₃CH₂CN (X) → CH₃CH₂CH₂NH₂ (Y, catalytic hydrogenation) → CH₃CH₂CH₂NHCOCH₃ (Z, acetylation with acetic anhydride)."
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
    "The compound 2-chlorobutane obtained by chlorination of n-butane will be:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-2001_q107_1.svg]]",
    [
      "meso form",
      "racemic mixture",
      "d-form",
      "l-form"
    ],
    2,
    "AIPMT 2001 · Haloalkanes",
    "Free-radical chlorination of n-butane proceeds via a planar sp² secondary radical intermediate. Attack of Cl₂ occurs equally from either face, giving a 50:50 racemic mixture of d- and l-2-chlorobutane."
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
    "The following reaction is described as:\n\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/aipmt-1997_q083_1.svg]]",
    [
      "$\\text{S}_\\text{N}2$",
      "$\\text{S}_\\text{N}0$",
      "$\\text{S}_\\text{E}2$",
      "$\\text{S}_\\text{N}1$"
    ],
    1,
    "AIPMT 1997 · Haloalkanes",
    "Backside attack by OH⁻ causes complete Walden inversion of configuration at the chiral carbon — characteristic of an SN2 mechanism."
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
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/chem_q001_opt1.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/chem_q001_opt2.svg]]",
      "[[IMG:/assets/pyq-diagrams/neet-chem-vec/chem_q001_opt3.svg]]",
      "$\\text{C}_6\\text{H}_5\\text{Cl}$\n[[IMG:/assets/pyq-diagrams/neet-chem-vec/chem_q001_opt4.svg]]"
    ],
    1,
    "AIPMT 1989 · Haloarenes",
    "Three strongly electron-withdrawing −NO₂ groups at the ortho and para positions greatly stabilize the Meisenheimer carbanion intermediate during nucleophilic aromatic substitution."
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
    "Assertion (A): 1-Iodobutane undergoes Sₙ2 reaction faster than 1-chlorobutane. Reason (R): Iodine is a better leaving group because of its large size.",
    [
      "A is true but R is false",
      "A is false but R is true",
      "Both A and R are true and R is the correct explanation of A",
      "Both A and R are true but R is not the correct explanation of A"
    ],
    3,
    "NEET 2025 · Haloalkanes",
    "The C–I bond is weaker and I⁻ is better stabilized due to its larger size and polarizability, making it a much better leaving group than Cl⁻."
  ]
];

export const chem24Pyqs: Question[] = buildChapterPyqs('chem-ch24', RAW_PYQS);
