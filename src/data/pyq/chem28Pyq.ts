import { Question } from '../../types/ncert';
import { buildChapterPyqs, RawPyqTuple } from './pyqHelper';

const RAW_PYQS: RawPyqTuple[] = [
  [
    "The correct statement about peptides and proteins is",
    [
      "In $\\alpha$-helices, the polypeptide chain is twisted into a left-handed screw (helix) through intramolecular hydrogen bonds",
      "Tertiary structure of proteins has two or more polypeptide subunits",
      "Only the proteins having a quaternary structure are biologically active",
      "In $\\beta$-pleated sheet structures, peptide chains are held together by intermolecular hydrogen bonds"
    ],
    4,
    "RE-NEET 2026 · Proteins And Enzymes",
    "In $\\beta$-pleated sheet structure, peptide chains are held together by intermolecular hydrogen bonds.\nThis is only correct statement.\nRemaining (1), (2) and (3) are incorrect statements."
  ],
  [
    "The amino acid that gives a red-blood colour on treating its sodium fusion extract with sodium nitroprusside is",
    [
      "serine",
      "leucine",
      "threonine",
      "methionine"
    ],
    4,
    "RE-NEET 2026 · Proteins And Enzymes",
    "In case both nitrogen and sulphur are present in an organic compound, it gives blood red colour with sodium nitroprusside.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/jaoe38c1mqp0fq9o/481d1373-c04f-4572-9d87-9bf461b31bcd/551d4fc0-6e1c-11f1-900e-4106e508ad92/file-jaoe38c1mqp0fq9p.png]]"
  ],
  [
    "$\\text{ Match the vitamins in List I with their sources in List II }$\n\n$\\ \\text{ List I }\\ \\ \\text{ List II }$\n$\\text{ A. }\\ \\text{ vitamin A }\\ \\text{ I. }\\ \\text{ meat }\\text{ B. }\\ \\text{ vitamin B }_{12}\\ \\text{ II. }\\ \\text{ sunflower oil }$\n$\\text{ C. }\\ \\text{ vitamin E }\\ \\text{ III. }\\ \\text{ green leafy vegetables }$\n$\\text{ D }\\ \\text{ vitamin K }\\ \\text{ IV. }\\ \\text{ carrots }$\n\nChoose the correct answer from the options given below.",
    [
      "A-III, B-I, C-IV, D-II",
      "A-II, B-III, C-IV, D-I",
      "A-IV, B-I, C-II, D-III",
      "A-IV, B-II, C-I, D-III"
    ],
    3,
    "RE-NEET 2026 · Vitamins And Nucleic Acids",
    "[[TABLE]]\n|| Vitamin || Sources\nA. || Vitamin A || Carrot\nB. || Vitamin B ${}_{12}$ || Meat\nC. || Vitamin E || Sunflower oil\nD || Vitamin K || Green leafy vegetables\n[[/TABLE]]"
  ],
  [
    "The correct statement with regard to the secondary structure of DNA/RNA is",
    [
      "RNA possesses a single strand helix structure and contains thymine as one of the four bases",
      "DNA possesses a double strand helix structure and contains thymine as one of the four bases",
      "RNA possesses a double strand helix structure and contains uracil as one of the four bases",
      "DNA possesses a single strand helix structure and contains uracil as one of the four bases"
    ],
    2,
    "NEET 2026 · Vitamins And Nucleic Acids",
    "• RNA is typically single stranded but it contains uracil, not thymine.\n\n• DNA in its secondary structure has a double strand helix consisting of two polynucleotide chains. Its four nitrogenous bases are adenine (A), guanine (G), cytosine (C) and thymine (T)."
  ],
  [
    "Sugar ' $X$ '\nA. is found in honey\nB. is a keto sugar\nC. exists in $\\alpha$ and $\\beta$-anomeric forms.\nD. Is laevorotatory.\n' X ' is :",
    [
      "Maltose",
      "Sucrose",
      "D-Glucose",
      "D-Fructose"
    ],
    4,
    "NEET 2025 · Carbohydrates",
    "D-Fructose is found in honey and is a keto sugar.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/6y3zli1maqvgy3m/9d2bee25-69eb-4729-92d9-b25bb9ef263d/04906820-325f-11f0-99a5-1f284161922b/file-6y3zli1maqvgy3n.png]]\n\n$\\text{ D-(-) - Fructose }$"
  ],
  [
    "Match List-I with List-II.\n\n[[TABLE]]\n[[TH]] || List - I (Name of Vitamin) || || List - II (Deficiency disease)\nA || Vitamin $B_{12}$ || I || Cheilosis\nB || Vitamin $D$ || II || Convulsions\nC || Vitamin $B_{2}$ || III || Rickets\nD || Vitamin $B_{6}$ || IV || Pernicious anaemia\n[[/TABLE]]\n\nChoose the correct answer from the options given below:",
    [
      "A-II, B-III, C-I, D-IV",
      "A-IV, B-III, C-II, D-I",
      "A-I, B-III, C-II, D-IV",
      "A-IV, B-III, C-I, D-II"
    ],
    4,
    "NEET 2025 · Vitamins And Nucleic Acids",
    "[[TABLE]]\n[[TH]] || List - I (Name of Vitamin) || || List - II (Deficiency disease)\nA || Vitamin $B_{12}$ || I || Pernicious anaemia\nB || Vitamin $D$ || II || Rickets\nC || Vitamin $B_{2}$ || III || Cheilosis\nD || Vitamin $B_{6}$ || IV || Convulsions\n[[/TABLE]]"
  ],
  [
    "Given below are two statements :\nStatement I : Glycogen is similar to amylose in its structure.\nStatement II : Glycogen is found in yeast and fungi also.\nIn the light of the above statements, choose the correct answer from the options given below :",
    [
      "Statement I is true but Statement II is false.",
      "Statement I is false but Statement II is true.",
      "Both Statement I and Statement II are true.",
      "Both Statement I and Statement II are false."
    ],
    2,
    "NEET 2024 (Re-Examination) · Carbohydrates",
    "Let's analyze the statements one by one:\nStatement I: Glycogen is similar to amylose in its structure.\nThis statement is not correct. Glycogen and amylose are both polysaccharides, but they have different structures. Amylose is a linear polymer of glucose units linked by α-1,4-glycosidic bonds, which makes it a component of starch. Glycogen, on the other hand, is a highly branched polymer of glucose with α-1,4-glycosidic bonds in the linear chains and α-1,6-glycosidic bonds at the branching points. This high level of branching makes glycogen structurally distinct from amylose.\nStatement II: Glycogen is found in yeast and fungi also.\nThis statement is correct. Glycogen is a form of energy storage in many organisms, including animals, plants, bacteria, and fungi. In fungi and yeasts, glycogen serves as a reserve of glucose which can be mobilized when needed.\nTherefore, the correct option is:\nOption B\n\nStatement I is false but Statement II is true."
  ],
  [
    "The reagents with which glucose does not react to give the corresponding tests/products are\nA. Tollen's reagent\nB. Schiff's reagent\nC. HCN\nD. $\\mathrm{NH}_{2}\\mathrm{OH}$\nE. $\\mathrm{NaHSO}_{3}$\nChoose the correct options from the given below:",
    [
      "B and C",
      "A and D",
      "B and E",
      "E and D"
    ],
    3,
    "NEET 2024 · Carbohydrates",
    "Let's analyze each reagent and its reaction with glucose to determine which ones do not react accordingly.\nGlucose is an aldohexose, meaning it has an aldehyde group in its straight-chain form and can form a cyclic hemiacetal structure. This structure is predominant under physiological conditions.\nA. Tollen's Reagent: Tollen's reagent is a solution of silver nitrate in ammonia, used to detect reducing sugars. Glucose, having a free aldehyde group or an easily openable hemiacetal in its cyclic form, can reduce Tollen's reagent to metallic silver, showing a positive test. Thus, glucose reacts with Tollen's reagent.\nB. Schiff's Reagent: Schiff's reagent is used to detect aldehydic groups. It is sensitive to free aldehydes, turning pink when aldehydes are present. Since the aldehyde form of glucose is present in very minute amounts at equilibrium (most glucose is in the cyclic form), it generally does not react strongly with Schiff's reagent, leading to a negative test.\nC. HCN: Hydrogen cyanide (HCN) can react with carbonyl groups to form cyanohydrins. In the case of glucose, the reactive aldehyde group can react with HCN to form glucosyl cyanohydrin. Thus, glucose does react with HCN.\nD. $\\mathrm{NH}_{2}\\mathrm{OH}$ (Hydroxylamine): Hydroxylamine reacts with carbonyl compounds to form oximes. Glucose, containing an aldehyde group, can react with hydroxylamine to form glucose oxime. Therefore, glucose reacts with hydroxylamine.\nE. $\\mathrm{NaHSO}_{3}$ (Sodium Bisulfite): Sodium bisulfite reacts with aldehydes to form bisulfite adducts. However, because glucose in solution predominantly exists in its cyclic form rather than the open-chain form, it does not readily react with sodium bisulfite. Hence, glucose generally does not react with sodium bisulfite, unless placed under certain conditions that favor the open-chain form.\nIn conclusion, the reagents with which glucose does not react to give the corresponding tests/products are:\nB. Schiff's Reagent and\nE. $\\mathrm{NaHSO}_{3}$\nTherefore, the correct answer is Option C: B and E."
  ],
  [
    "Given below are two statements:\nStatement I : A unit formed by the attachment of a base to 1' position of sugar is known as nucleoside\nStatement II : When nucleoside is linked to phosphorous acid at 5' position of sugar moiety, we get nucleotide.\nIn the light of the above statements, choose the correct answer from the options given below:",
    [
      "Both Statement I and Statement II are false",
      "Statement I is true but Statement II is false",
      "Statement I is false but Statement II is true",
      "Both Statement I and Statement II are true"
    ],
    2,
    "NEET 2023 · Vitamins And Nucleic Acids",
    "[[IMG:https://app-content.cdn.examgoal.net/image/1lhu5a4xy/66dda35e-6860-40e1-840e-bacf344a1c36/766ff260-f609-11ed-9fa4-ad2c1361782f/file-1lhu5a4xz.png]]\n\nBase link with 1' position of sugar in nucleoside so statement I is correct.\n\n[[IMG:https://app-content.cdn.examgoal.net/image/1lhu60cx2/461f90c4-62c3-4639-b0fd-1d63de48baf1/4fa2c060-f60c-11ed-9fa4-ad2c1361782f/file-1lhu60cx3.png]]\n\n$\\rightarrow$ When nucleoside is linked to phosphoric acid at 5' position of sugar moiety we get a nucleotide\nStatement II is incorrect because not link with phosphorous acid."
  ],
  [
    "The incorrect statement about denaturation of proteins is :",
    [
      "Uncoiling of the helical structure takes place",
      "It results due to change of temperature and/or pH",
      "It results in loss of biological activity of proteins",
      "A protein is formed from amino acids linked by peptide bonds"
    ],
    4,
    "NEET 2022 Phase 2 · Proteins And Enzymes",
    "$\\bullet$ Proteins are polymers of $\\alpha$-amino acids and they are connected to each other by peptide bond, but this is not denaturation process.\n$\\bullet$ Due to denaturation globules unfold and helix get uncoiled and protein loses its biological activity.\nDenaturation can be caused if protein in its native form, is subjected to physical change like change in temperature or chemical change like change in pH"
  ],
  [
    "The incorrect statement regarding enzymes is",
    [
      "Enzymes are biocatalysts.",
      "Like chemical catalysts enzymes reduce the activation energy of bio processes.",
      "Enzymes are polysaccharides.",
      "Enzymes are very specific for a particular reaction and substrate."
    ],
    3,
    "NEET 2022 Phase 1 · Proteins And Enzymes",
    "Enzymes are complex nitrogenous organic compounds which are produced by living plants and animals. They are protein molecules of high molecular mass. They are not polysaccharides."
  ],
  [
    "Deficiency of which vitamin causes osteomalacia ?",
    [
      "Vitamin E",
      "Vitamin A",
      "Vitamin D",
      "Vitamin K"
    ],
    3,
    "NEET 2020 Phase 2 · Vitamins And Nucleic Acids",
    "Vitamin D deficiency causes rickets in children and osteomalacia (softening of bones and joint pain) in adults.\nVitamin A deficiency: xerophthalmia and night blindness; vitamin E: increased fragility of RBCs and muscular weakness; vitamin K: increased blood clotting time."
  ],
  [
    "Which of the following statement is not true about glucose?",
    [
      "It is an aldopentose.",
      "It is an aldohexose.",
      "It contains five hydroxyl groups.",
      "It is a reducing sugar."
    ],
    1,
    "NEET 2020 Phase 2 · Carbohydrates",
    "Glucose, $\\mathrm{C}_{6}\\mathrm{H}_{12}\\ \\mathrm{O}_{6}$, has the open-chain structure $\\mathrm{OHC}-(\\mathrm{CHOH}\\ )_{4}-\\mathrm{CH}_{2}\\ \\mathrm{OH}$.\nIt has six carbon atoms and an aldehyde group, so it is an aldohexose, not an aldopentose.\nIt has five –OH groups (four secondary, one primary).\nIts free aldehyde (hemiacetal) group reduces Tollens' reagent and Fehling's solution, so it is a reducing sugar."
  ],
  [
    "Which of the following is a basic amino acid?",
    [
      "Alanine",
      "Tyrosine",
      "Lysine",
      "Serine"
    ],
    3,
    "NEET 2020 Phase 1 · Proteins And Enzymes",
    "Lysine is a basic amino acid it contains more number of $-$\nNH[[SUB:2]] groups as compared to $-$\nCOOH groups due to their symmetrical."
  ],
  [
    "Sucrose on hydrolysis gives :",
    [
      "$\\alpha$-D-Glucose + $\\beta$-D-Glucose",
      "$\\alpha$-D-Glucose + $\\beta$-D-Fructose",
      "$\\alpha$-D-Fructose + $\\beta$-D-Fructose",
      "$\\alpha$-D-Glucose + $\\alpha$-D-Fructose"
    ],
    2,
    "NEET 2020 Phase 1 · Carbohydrates",
    "Sucrose is a disaccharide composed of two monosaccharide units, glucose and fructose, joined together via a glycosidic bond. Upon hydrolysis, this bond is broken, and the two constituent monosaccharides are released. Hydrolysis of sucrose results in the formation of one molecule of glucose and one molecule of fructose. However, it is important to specify the configurations of these monosaccharides as they exist in specific forms.\nSucrose $\\overset{Hydrolysis}{\\longrightarrow }$\n$\\alpha$-D-Glucose + $\\beta$-D-Fructose\nGlucose in sucrose is in the $\\alpha$-D form while fructose is in the $\\beta$-D configuration. Thus, the correct answer reflecting the products of sucrose hydrolysis is:\nOption B: $\\alpha$-D-Glucose + $\\beta$-D-Fructose\nThis reflects the correct stereochemistry and identity of the monosaccharides produced from the hydrolysis of sucrose."
  ],
  [
    "Which structure(s) of proteins remain(s) intact during denaturation process?",
    [
      "Tertiary structure only",
      "Both secondary and tertiary structures",
      "Primary structure only",
      "Secondary structure only"
    ],
    3,
    "NEET 2019 (Odisha) · Proteins And Enzymes",
    "On denaturation (by heat or change in pH) the hydrogen bonds and other interactions that hold the folded shape are broken.\nThe helices and sheets uncoil, so the secondary and tertiary structures are destroyed and the protein loses its biological activity.\nThe peptide bonds are not broken, so the primary structure (the amino acid sequence) remains intact."
  ],
  [
    "The non-essential amino acid among the following is :",
    [
      "alanine",
      "lysine",
      "valine",
      "leucine"
    ],
    1,
    "NEET 2019 · Proteins And Enzymes",
    "Non Essential amino acid is Alanine."
  ],
  [
    "The difference between amylose and amylopectin\nis",
    [
      "amylopectin have 1 $\\rightarrow$ 4 $\\alpha$-linkage and\n1 $\\rightarrow$ 6 $\\alpha$-linkage",
      "amylose have 1 $\\rightarrow$ 4 $\\alpha$-linkage and\n1 $\\rightarrow$ 6 $\\beta$-linkage",
      "amylopectin have 1 $\\rightarrow$ 4 $\\alpha$-linkage and\n1 $\\rightarrow$ 6 $\\beta$-linkage",
      "amylose is made up of glucose and\ngalactose"
    ],
    1,
    "NEET 2018 · Carbohydrates",
    "Amylose and amylopectin are polymers of\n$\\alpha$-D-glucose, so $\\beta$-link is not possible.\nAmylose is linear with 1 $\\rightarrow$ 4 $\\alpha$-linkage\nwhereas amylopectin is branched and has\nboth 1 $\\rightarrow$ 4 and 1 $\\rightarrow$ 6 $\\alpha$-linkages."
  ],
  [
    "Which of the following compounds can form a\nzwitter ion?",
    [
      "Aniline",
      "Acetanilide",
      "Benzoic acid",
      "Glycine"
    ],
    4,
    "NEET 2018 · Proteins And Enzymes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/1qpqahkka1b8jbh/25ad9fab-45f0-431a-91ad-401f131116c4/b892a7d0-92e0-11ea-aedc-f1c8d8e0194b/file-1qpqahkka1b8jbi-320w.png]]"
  ],
  [
    "Which of the following statements is not correct?",
    [
      "Ovalbumin is a simple food reserve in egg-white.",
      "Blood proteins thrombin and fibrinogen are involved in blood clotting.",
      "Denaturation makes the proteins more active.",
      "Insulin maintains sugar level in the blood of a human body."
    ],
    3,
    "NEET 2017 · Proteins And Enzymes",
    "Denaturation changes the structure of a\nprotein and protein loses its activity."
  ],
  [
    "The central dogma of molecular genetics states that the genetic information flows from",
    [
      "Amino acids $\\rightarrow$ Proteins $\\rightarrow$ DNA",
      "DNA $\\rightarrow$ Carbohydrates $\\rightarrow$ Proteins",
      "DNA $\\rightarrow$ RNA $\\rightarrow$ Proteins",
      "DNA $\\rightarrow$ RNA $\\rightarrow$ Carbohydrates"
    ],
    3,
    "NEET 2016 Phase 2 · Vitamins And Nucleic Acids",
    "The central dogma of molecular genetics is\n\nDNA $\\overset{Transcription}{\\longrightarrow }$ RNA $\\overset{Translation}{\\longrightarrow }$ Proteins"
  ],
  [
    "The correct corresponding order of names of four aldoses with configuration given below\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59escbj/c1bf09a0-ab2b-4b52-aa65-1f98033fbe13/cb09aef0-3457-11ea-92dd-4b9c3519996f/file-7k9k2k59escbk-680w.jpg]]\n\nrespectively, is",
    [
      "L-erythrose, L-threose, L-erythrose, D-threose",
      "D-threose, D-erythrose, L-threose, L-erythrose",
      "L-erythrose, L-threose, D-erythrose, D-threose",
      "D-erythrose, D-threose. L-erythrose, L-threose"
    ],
    4,
    "NEET 2016 Phase 2 · Carbohydrates",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59ex5vr/a3a6aa3a-64ad-4c19-bfd5-3d0e10ac4972/511c3170-3458-11ea-92dd-4b9c3519996f/file-7k9k2k59ex5vs-386w.jpg]]"
  ],
  [
    "The correct statement regarding RNA and DNA, respectively is",
    [
      "The sugar component in RNA is a arabinose and the sugar component in DNA is ribose",
      "The sugar component in RNA is 2'-deoxyribose and the sugar component in DNA is arabinose",
      "the sugar component in RNA is arabinose and the sugar component in DNA is 2'-deoxyibose",
      "the sugar component in RNA is ribose and the sugar component in DNA is 2'-deoxyribose."
    ],
    4,
    "NEET 2016 Phase 1 · Vitamins And Nucleic Acids",
    "Sugar in DNA is 2'-deoxyribose whereas\nsugar in RNA is ribose."
  ],
  [
    "In a protein molecule various amino acids are linked together by",
    [
      "peptide bond",
      "dative bond",
      "$\\alpha$-glycosidic bond",
      "$\\beta$-glycosidic bond."
    ],
    1,
    "NEET 2016 Phase 1 · Proteins And Enzymes",
    "In a protein molecule various amino acids are\nlinked together by peptide bond."
  ],
  [
    "Which one given below is a non-reducing sugar?",
    [
      "Glucose",
      "Sucrose",
      "Maltose",
      "Lactose"
    ],
    2,
    "NEET 2016 Phase 1 · Carbohydrates",
    "All monosaccharides whether aldoses or\nketoses are reducing sugars. Disaccharides such\nas sucrose in which the two monosaccharide units\nare linked through their reducing centres i.e.,\naldehydic or ketonic groups are non-reducing."
  ],
  [
    "Which of the following hormones is produced under the condition of stress which simulate glycogenlysis in the liver of human beings?",
    [
      "Thyroxin",
      "Insulin",
      "Adrenaline",
      "Estradiol"
    ],
    3,
    "AIPMT 2014 · Proteins And Enzymes",
    "Adrenaline is a hormone produced by\nadrenal glands during high stress or exciting\nsituations. This powerful hormone is part of the\nhuman body’s acute stress response system,\nalso called the fight or flight response"
  ],
  [
    "D(+)-glucose reacts with hydroxyl amine and yields an oxime. The structure of the oxime would be",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59f1f47/f5c1cb81-5687-49a5-9427-191d7aa1e9ae/c77aed70-3458-11ea-92dd-4b9c3519996f/file-7k9k2k59f1f48-452w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59f6ar4/b5fde22d-4b10-4221-aca1-4d0bd089a6f5/4f27bf00-3459-11ea-92dd-4b9c3519996f/file-7k9k2k59f6ar5-473w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59fb8mk/4510455b-2e86-455d-94d4-3251b83c52b8/d88eeac0-3459-11ea-92dd-4b9c3519996f/file-7k9k2k59fb8ml-459w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59fgbug/f98e86ed-8469-4262-aea9-d4ab4c7244ad/66173780-345a-11ea-92dd-4b9c3519996f/file-7k9k2k59fgbuh-454w.jpg]]"
    ],
    4,
    "AIPMT 2014 · Proteins And Enzymes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59fjmso/98da8c1d-0a05-4efe-9c3e-9dae18895e6e/c1fa2a80-345a-11ea-92dd-4b9c3519996f/file-7k9k2k59fjmsp-431w.jpg]]"
  ],
  [
    "In DNA, the linkages between different nitrogenous bases are",
    [
      "phosphate linkage",
      "H-bonding",
      "glycosidic linkage",
      "peptide linkage"
    ],
    2,
    "NEET 2013 (Karnataka) · Vitamins And Nucleic Acids",
    "Nitrogeneous bases are linked together by\nhydrogen bonds."
  ],
  [
    "Deficiency of vitamin B[[SUB:1]] causes the disease",
    [
      "convulsions",
      "beri-beri",
      "cheilosis",
      "sterility"
    ],
    2,
    "AIPMT 2012 Prelims · Vitamins And Nucleic Acids",
    "Deficiency of vitamin B[[SUB:1]] causes Beri-beri."
  ],
  [
    "Which one of the following sets of monosaccharides forms sucrose?",
    [
      "$\\alpha$-$D$-galactopyranose\n\nand $\\alpha$-$D$ glucopyranose",
      "$\\alpha$-$D$-glucopyranose\n\nand $\\beta$-$D$ fructofuranose",
      "$\\beta$-$D$-glucopyranose\n\nand $\\alpha$-$D$ fructofuranose",
      "$\\alpha$-$D$-glucopyranose\n\nand $\\beta$-$D$ fructopyranose"
    ],
    2,
    "AIPMT 2012 Prelims · Carbohydrates",
    "Sucrose is formed by the condensation of\n$\\alpha$-D-glucopyranose and $\\beta$-D-fructofuranose."
  ],
  [
    "Which of the following is not a fat soluble vitamin?",
    [
      "Vitamin B complex",
      "Vitamin D",
      "Vitamin E",
      "Vitamin A"
    ],
    1,
    "AIPMT 2011 Mains · Vitamins And Nucleic Acids",
    "Vitamin B complex is not a fat soluble vitamin.\nIt is a water soluble vitamin."
  ],
  [
    "Which of the statements about ''Denaturation'' given below are correct?\n\n(1) Denaturation of proteins causes loss of secondary and tertiary structures of the protein.\n\n(2) Denaturation leads to the conversion of double strand of DNA into single strand.\n\n(3) Denaturation affects primary structure which gets distorted.",
    [
      "(2) and (3)",
      "(1) and (3)",
      "(1) and (2)",
      "(1), (2) and (3)"
    ],
    3,
    "AIPMT 2011 Mains · Proteins And Enzymes",
    "When the proteins are subjected to the\naction of heat, mineral acids or alkali, the water\nsoluble form of globular protein changes to water\ninsoluble fibrous protein. This is called\ndenaturation of proteins. During denaturation\nsecondary and tertiary structures of protein are\ndestroyed but primary structure remains intact."
  ],
  [
    "Which one of the following statements is not true regarding (+) lactose?",
    [
      "On hydrolysis (+) lactose gives equal amount of D(+) glucose and D(+) galactose.",
      "(+) Lactose is a $\\beta$-glucoside formed by the union of a molecule of D(+) glucose and a molecule of D(+) galactose.",
      "(+) Lactose is a reducing sugar and does not exihibit mutarotation.",
      "(+) Lactose, C[[SUB:12]]H[[SUB:22]]O[[SUB:11]] contains 8-OH groups"
    ],
    3,
    "AIPMT 2011 Prelims · Carbohydrates",
    "(+) Lactose is a reducing sugar and all\nreducing sugar shows mutarotation."
  ],
  [
    "Fructose reduces Tollen's reagent due to",
    [
      "asymmetric carbons",
      "primary alcoholic group",
      "secondary alcoholic group",
      "enolisation of fructose followed by conversion to aldehyde by base"
    ],
    4,
    "AIPMT 2010 Mains · Carbohydrates",
    "Under alkaline conditions of the reagent,\nfructose gets converted into a mixture of glucose\nand mannose (Lobry de Bruyn van Ekenstein\nrearrangement) both of which contain the –CHO\ngroup and hence reduce Tollens’ reagent to give\nsilver mirror test."
  ],
  [
    "Which one of the following does not exhibit the phenomenon of mutarotation?",
    [
      "(+) Sucrose",
      "(+) Lactose",
      "(+) Maltose",
      "($-$) Fructose"
    ],
    1,
    "AIPMT 2010 Prelims · Carbohydrates",
    "Sucrose does not show mutarotation.\n\nOnly those sugars which have a free aldehyde or ketone group are capable\nof showing mutarotation."
  ],
  [
    "The segment of DNA which acts as the instrumental manual for the synthesis of the protein is",
    [
      "ribose",
      "gene",
      "nucleoside",
      "nucleotide"
    ],
    2,
    "AIPMT 2009 · Vitamins And Nucleic Acids",
    "The DNA sequence that codes for a specific\nprotein is called a Gene and thus every protein\nin a cell has a corrosponding gene."
  ],
  [
    "Which of the following hormones contains iodine?",
    [
      "Testosterone",
      "Adrenaline",
      "Thyroxine",
      "Insulin"
    ],
    3,
    "AIPMT 2009 · Proteins And Enzymes",
    "Thyroxine contains iodine\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k584d8fq/d1302f3a-cb2d-4252-bb57-45b63056109f/42f5b960-33a2-11ea-92dd-4b9c3519996f/file-7k9k2k584d8fr-500w.jpg]]"
  ],
  [
    "In DNA, the complimentary bases are",
    [
      "adenine and guanine; thymine and cytosine",
      "uracil and adenine; cytosine and guanine",
      "adenine and thymine; guanine and cytosine",
      "adenine and thymine; guanine and uracil."
    ],
    3,
    "AIPMT 2008 · Vitamins And Nucleic Acids",
    "DNA contains two types of nitrogeneous\nbases\n\nPurine $\\rightarrow$ Adenine (A) and guanine (G)\n\nPyrimidine $\\rightarrow$ Cytosine (C) and thymine (T)\n\nThe purine and pyrimidine bases pair only in certain\ncombination. Adenine pairs with thymine (A : T) by\ntwo hydrogen bonds and guanine with cytosine (G : C) by three hydrogen bonds."
  ],
  [
    "Which of the following is an amine hormone?",
    [
      "Insulin",
      "Progesterone",
      "Thyroxine",
      "Oxypurin"
    ],
    3,
    "AIPMT 2008 · Proteins And Enzymes",
    "Thyroxine is an amino hormone."
  ],
  [
    "RNA and DNA are chiral molecules, their chirality is due to",
    [
      "chiral bases",
      "chiral phosphate ester units",
      "$D$-sugar component",
      "$L$-sugar component"
    ],
    3,
    "AIPMT 2007 · Vitamins And Nucleic Acids",
    "Each nucleic acid consists of a pentose\nsugar a heterocyclic base, and phosphoric acid.\nThe sugar present in DNA is -D (–) -2-deoxy\nribose and the sugar present in RNA is D (–)-\nribose. The chirality of DNA and RNA molecules\nare due to the presence of sugar components."
  ],
  [
    "Which of the following vitamins is water-soluble?",
    [
      "Vitamin E",
      "Vitamin K",
      "Vitamin A",
      "Vitamin B"
    ],
    4,
    "AIPMT 2007 · Vitamins And Nucleic Acids",
    "Vitamin B is water soluble whereas all other\nare water insoluble."
  ],
  [
    "The human body does not produce",
    [
      "enzymes",
      "DNA",
      "vitamins",
      "hormones"
    ],
    3,
    "AIPMT 2006 · Vitamins And Nucleic Acids",
    "Vitamins are not produced in human body\nand they have to be taken from an outside source."
  ],
  [
    "Which one of the following is a peptide hormone?",
    [
      "Adrenaline",
      "Glucagon",
      "Testosterone",
      "Thyroxine"
    ],
    2,
    "AIPMT 2006 · Proteins And Enzymes",
    "Glucagon is a single chain peptide of 29\namino acids, synthesised by the $\\alpha$-cells in the islets\nof Langerhans of the pancreas."
  ],
  [
    "During the process of digestion, the proteins present in food materials are hydrolysed to amino acids. The two enzymes involved in the process-\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59gdfgi/99f24068-bdb0-48f5-a15b-4482f8bb72bf/fe954620-345d-11ea-92dd-4b9c3519996f/file-7k9k2k59gdfgj-500w.jpg]]\n\nare respectively",
    [
      "invertase and zymase",
      "amylase and maltase",
      "diastage and lipase",
      "pepsin and trypsin"
    ],
    4,
    "AIPMT 2006 · Proteins And Enzymes",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59gfqrx/4e0e094b-f382-45d0-9ecc-d6460bb077ec/3ef18fd0-345e-11ea-92dd-4b9c3519996f/file-7k9k2k59gfqry-320w.jpg]]"
  ],
  [
    "Which functional group participates in disulphide bond formation in proteins?",
    [
      "Thioester",
      "Thioether",
      "Thiol",
      "Thiolactone"
    ],
    3,
    "AIPMT 2005 · Proteins And Enzymes",
    "Disulphide bond may be reduced to thiol\nby means of reagents i.e., NaBH[[SUB:4]]\n, which shows the\npresence of thiol group in disulphide bond\nformation."
  ],
  [
    "The cell membranes are mainly composed of",
    [
      "fats",
      "proteins",
      "phospholipids",
      "carbohydrates"
    ],
    3,
    "AIPMT 2005 · Carbohydrates",
    "Cell membranes (Plasma membranes) constitutes bilayer of phospholipid with embedded\nproteins. In humans, lipids accounts for upto\n79% of cell membrance."
  ],
  [
    "A sequence of how many nucleotides in messenger RNA makes a codon for an amino acid?",
    [
      "Three",
      "Four",
      "One",
      "Two"
    ],
    1,
    "AIPMT 2004 · Vitamins And Nucleic Acids",
    "There are four bases in mRNA, i.e., adenine,\ncytosine, guanine and uracil. They form triplets and\neach triplet behave as a code for the synthesis of a\nparticular amino acid."
  ],
  [
    "The hormone that helps in the conversion of glucose to glycogen is",
    [
      "cortisone",
      "bile acids",
      "adrenaline",
      "insulin"
    ],
    4,
    "AIPMT 2004 · Proteins And Enzymes",
    "Insulin is a hormone secreted by the\npancreas that lowers blood glucose level by\npromoting the uptake of glucose by cells and the\nconversion of glucose to glycogen by the liver and\nskeletal muscle."
  ],
  [
    "The correct statement in respect of protein haemoglobin is that it",
    [
      "functions as a catalyst for biological reactions",
      "maintains blood sugar level",
      "acts as an oxygen carrier in the blood",
      "forms antibodies and offers resistance to diseases."
    ],
    3,
    "AIPMT 2004 · Proteins And Enzymes",
    "Haemoglobin acts as an oxygen carrier in\nthe blood since it reacts with oxygen to form\nunstable oxyhaemoglobin which easily breaks\nto give back haemoglobin and oxygen."
  ],
  [
    "Number of chiral carbons in $\\beta$-$D$-(+) glucose is",
    [
      "five",
      "six",
      "three",
      "four"
    ],
    1,
    "AIPMT 2004 · Carbohydrates",
    "$\\beta$-$D$-(+) glucose is the cyclic (pyranose) form of glucose, in which C1 is joined to the ring oxygen through a hemiacetal link.\n\nA chiral carbon carries four different groups. In this structure:\n\nC1 has H, OH, ring O and C2\n\nC2 has H, OH, C1 and C3\n\nC3 has H, OH, C2 and C4\n\nC4 has H, OH, C3 and C5\n\nC5 has H, ring O, C4 and C6\n\nC6 (CH[[SUB:2]]OH) has two H atoms, so it is not chiral.\n\nSo, $\\beta$-$D$-(+) glucose has five chiral carbons. The open-chain form has only four (C2 to C5); cyclisation makes C1 chiral as well, which gives the $\\alpha$ and $\\beta$ anomers."
  ],
  [
    "The helical structure of protein is stablised by",
    [
      "dipeptide bonds",
      "hydrogen bonds",
      "ether bonds",
      "peptide bonds"
    ],
    2,
    "AIPMT 2004 · Proteins And Enzymes",
    "The $\\alpha$-helix structure is formed when the\nchain of $\\alpha$-amino acids coils as a right handed\nscrew (called $\\alpha$-helix) because of the formation\nof hydrogen bonds between amide groups of\nthe same peptide chain, i.e., NH group in one\nunit is linked to carbonyl oxygen of the third\nunit by hydrogen bonding. This hydrogen\nbonding between different units is responsible\nfor holding helix in a position."
  ],
  [
    "Which of the following structures represents the peptide chain?",
    [
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59ja1xi/507dd63b-9344-4c39-a6f8-4b8073da635c/5c17de60-3469-11ea-92dd-4b9c3519996f/file-7k9k2k59ja1xj-320w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59jgpvu/8f3774b1-d237-4356-a550-6ed4b206fdf2/1573a6a0-346a-11ea-92dd-4b9c3519996f/file-7k9k2k59jgpvv-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59jk3w7/ad678317-38f7-4b52-b320-2c370d989d54/73b39c70-346a-11ea-92dd-4b9c3519996f/file-7k9k2k59jk3w8-500w.jpg]]",
      "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59jm3rj/09f66247-fa72-43e4-8c82-626b50f04c01/ab3841f0-346a-11ea-92dd-4b9c3519996f/file-7k9k2k59jm3rk-680w.jpg]]"
    ],
    3,
    "AIPMT 2004 · Proteins And Enzymes",
    "In peptide linkage i.e., (– CONH) group,\nthe carboxyl group of one amino acid molecule forms\nan amide by combination with the amino group of\nthe next amino acid molecule with the liberation of\nwater molecule.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59jrisu/4ce8d2ea-eb51-4721-8800-f9ba20339a75/41e170e0-346b-11ea-92dd-4b9c3519996f/file-7k9k2k59jrisv-414w.jpg]]"
  ],
  [
    "Vitamin B[[SUB:12]] contains",
    [
      "Fe (II)",
      "Co (III)",
      "Zn (II)",
      "Ca (II)"
    ],
    2,
    "AIPMT 2003 · Vitamins And Nucleic Acids",
    "Vit B[[SUB:12]] also called Cyanocobaltamin, is\nanti-pernicious anaemia vitamin."
  ],
  [
    "Glycolysis is",
    [
      "oxidation of glucose to glutamate",
      "conversion of pyruvate to citrate",
      "oxidation of glucose to pyruvate",
      "conversion of glucose to haem."
    ],
    3,
    "AIPMT 2003 · Proteins And Enzymes",
    "Glycolysis is the oxidation of glucose. It is an\nanaerobic process and involves the degradation of\nglucose into two molecules of pyruvate with the\ngeneration of two molecules of ATP."
  ],
  [
    "Phospholipids are esters of glycerol with",
    [
      "three carboxylic acid residues",
      "two carboxylic acid residues and one phosphate group",
      "one carboxylic acid residue and two phosphate groups",
      "three phosphate groups."
    ],
    2,
    "AIPMT 2003 · Vitamins And Nucleic Acids",
    "Phospholipids are derivatives of glycerol\nin which two of the hydroxyl groups are\nesterified with fatty acids while the third is\nesterified with some derivative of phosphoric\nacid with some alcohol such as choline,\nethanolamine, serine or inositol.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59l2nnr/72d0652b-efe6-43f4-9e89-44904e999284/60a9e570-3470-11ea-92dd-4b9c3519996f/file-7k9k2k59l2nns-427w.jpg]]"
  ],
  [
    "Chargaff's rule states that in an organism",
    [
      "amount of adenine (A) is equal to that of thymine (T) and the amount of guanine (G) is equal to that of cytosine (C)",
      "amount of adenine (A) is equal to that of guanine (G) and the amount of thymine (T) is equal to that of cytosine (C)",
      "amount of adenine (A) is equal to that of cytosine (C) and the amount of thymine (T) is equal to that of guanine (G)",
      "amounts of all bases are equal."
    ],
    1,
    "AIPMT 2003 · Vitamins And Nucleic Acids",
    "Amount of A = T and amount of G = C, this is\nstated by Chargaff’s rule."
  ],
  [
    "Enzymes are made up of",
    [
      "edible proteins",
      "proteins with specific structure",
      "nitrogen containing carbohydrates",
      "carbohydrates."
    ],
    2,
    "AIPMT 2002 · Proteins And Enzymes",
    "Enzymes are proteins that act as catalyst\nfor bio-chemical processes of life. They speed up\nthese reactions enormously and with a high degree\nof selectivity."
  ],
  [
    "Which is not true statement?",
    [
      "$\\alpha$-carbon of $\\alpha$-amino acid is asymmetric.",
      "All proteins are found in $L$-form",
      "Human body can synthesise all proteins they need.",
      "At pH = 7 both amino and carboxylic groups exist in ionised form."
    ],
    2,
    "AIPMT 2002 · Proteins And Enzymes",
    "Some proteins are also found in the D-form."
  ],
  [
    "Which of the following is correct about H-bonding in nucleotide?",
    [
      "A $-$ T, G $-$ C",
      "A $-$ G, T $-$ C",
      "G $-$ T, A $-$ C",
      "A $-$ A, T $-$ T"
    ],
    1,
    "AIPMT 2001 · Vitamins And Nucleic Acids",
    "Guanine G is linked to cytosine C by three\nhydrogen bonds and adenine A is linked with\nthymine T by two hydrogen bonds. It is abbreviated\nas : G ≡ C and A = T"
  ],
  [
    "Which of the following is correct?",
    [
      "Cycloheptane is an aromatic compound.",
      "Diastase is an enzyme",
      "Acetophenone is an ether.",
      "All of these."
    ],
    2,
    "AIPMT 2001 · Proteins And Enzymes",
    "Diastase is an enzyme. (The protein\nproduced by living systems which acts as a\nbiological catalyst). Enzymes are characterised by\nthe name ending with -ase."
  ],
  [
    "Which is the correct statement?",
    [
      "Starch is a polymer of $\\alpha$-glucose.",
      "Amylose is a component of cellulose.",
      "Proteins are composed of only one type of amino acid.",
      "In cyclic structure of fructose, there are four carbons and one oxygen atom."
    ],
    1,
    "AIPMT 2001 · Carbohydrates",
    "Starch is also know as amylum which\noccurs in all green plants. A molecule of starch\n(C[[SUB:6]]H[[SUB:10]]O[[SUB:5]])[[SUB:n]] is built of a large number of\n$\\alpha$-glucose ring joined through oxygen-atom."
  ],
  [
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59lzljd/3e808493-c8d6-48b8-8af6-89f87b9baf31/f4b9eb90-3473-11ea-92dd-4b9c3519996f/file-7k9k2k59lzlje-320w.jpg]]\n\nWhich statement is incorrect about peptide bond?",
    [
      "C $-$ N bond length in proteins is longer than usual bond length of C $-$ N bond.",
      "Spectroscopic analysis shows planar structure of\ngroup.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59m2zlg/ec677b96-66e4-4e6b-96ba-f467f128a17e/53035740-3474-11ea-92dd-4b9c3519996f/file-7k9k2k59m2zlh-296w.jpg]]",
      "C $-$ N bond length in proteins is smaller than usual bond length of C $-$ N bond.",
      "None of the above."
    ],
    1,
    "AIPMT 2001 · Proteins And Enzymes",
    "Due to resonance C — N bond in protein\nacquires double bond character and is smaller\nthan usual C — N bond.\n\n[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59m5wxe/a2427958-6362-4bbf-b61d-75b217674a58/a4611d20-3474-11ea-92dd-4b9c3519996f/file-7k9k2k59m5wxf-500w.jpg]]\n\nThe question asks for the incorrect statement. Statement (A) says this bond is longer than usual, so (A) is incorrect. Statements (B) and (C) are correct: the same resonance also keeps the group planar."
  ],
  [
    "$\\alpha$ -$D$-glucose and $\\beta$-$D$-glucose are",
    [
      "epimers",
      "anomers",
      "enantiomers",
      "diastereomers"
    ],
    2,
    "AIPMT 2000 · Carbohydrates",
    "[[IMG:https://neetcare-image.cdn.examgoal.net/7k9k2k59m8zoh/b48a4e21-d443-4ffb-a01c-226a73aabca2/f9eed110-3474-11ea-92dd-4b9c3519996f/file-7k9k2k59m8zoi-500w.jpg]]\n\nHere 1[[SUP:st]] carbon atom becomes asymmetric giving\ntwo isomers which differ in the configuration of the\nasymmetric carbon. These two isomers are called as\nanomers."
  ],
  [
    "Which one is responsible for production of energy in bio-reaction?",
    [
      "Thyroxine",
      "Adrenaline",
      "Oestrogen",
      "Progesterone"
    ],
    1,
    "AIPMT 2000 · Carbohydrates",
    "It is a hormone secreted from thyroid gland.\nIt controls various biochemical reactions involving\nburning of proteins, carbohydrates, fats to release\nenergy."
  ],
  [
    "Mg is present in",
    [
      "chlorophyll",
      "haemoglobin",
      "vitamin-D",
      "vitamin-B"
    ],
    1,
    "AIPMT 2000 · Vitamins And Nucleic Acids",
    "Chlorophyll is an organometallic complex with\nMg as central metal. It’s formula is C[[SUB:55]]H[[SUB:72]]MgN[[SUB:2]]O[[SUB:6]]."
  ],
  [
    "Which of the following is the sweetest sugar?",
    [
      "Sucrose",
      "Glucose",
      "Fructose",
      "Maltose"
    ],
    3,
    "AIPMT 1999 · Carbohydrates",
    "Fructose is the sweetest of the common sugars.\nTaking sucrose as 1, the relative sweetness is about 1.7 for fructose, 0.7 for glucose and 0.3 for maltose."
  ],
  [
    "In DNA the complementary bases are",
    [
      "adenine and thymine, guanine and cytosine",
      "uracil and adenine, cytosine and guanine",
      "adenine and guanine, thymine and cytosine",
      "adenine and thymine, guanine and uracil"
    ],
    1,
    "AIPMT 1998 · Vitamins And Nucleic Acids",
    "In the DNA double helix a purine always pairs with a pyrimidine through hydrogen bonds: adenine with thymine (2 H-bonds) and guanine with cytosine (3 H-bonds).\nUracil occurs in RNA, not in DNA, and adenine–guanine are both purines, so the other pairings are wrong."
  ],
  [
    "The number of molecules of ATP produced in the lipid metabolism of a molecule of palmitic acid is",
    [
      "130",
      "36",
      "56",
      "86"
    ],
    1,
    "AIPMT 1998 · Proteins And Enzymes",
    "Palmitic acid ($\\mathrm{C}_{15}\\mathrm{H}_{31}\\ \\mathrm{COOH}$, 16 C) undergoes 7 cycles of β-oxidation giving 8 acetyl-CoA, 7 $\\mathrm{FADH}_{2}$ and 7 NADH.\nWith the classical yields: 8 acetyl-CoA × 12 = 96 ATP; 7 $\\mathrm{FADH}_{2}$ × 2 = 14 ATP; 7 NADH × 3 = 21 ATP; total = 131 ATP.\nOne ATP is used to activate the acid (to palmitoyl-CoA), so the net yield is about 130 ATP (129 if the ATP → AMP step is counted as two).\n36 is the yield from one glucose molecule, not from palmitic acid."
  ],
  [
    "Glucose molecule reacts with '$X$' number of molecules of phenylhydrazine to yield osazone. The value of '$X$' is",
    [
      "four",
      "one",
      "two",
      "three"
    ],
    4,
    "AIPMT 1998 · Carbohydrates",
    "1st molecule of $\\mathrm{C}_{6}\\mathrm{H}_{5}\\ \\mathrm{NHNH}_{2}$ condenses with the C-1 aldehyde group to form the phenylhydrazone.\n2nd molecule oxidises the C-2 $\\mathrm{CHOH}$ group to $\\mathrm{C}=\\mathrm{O}$ (it is itself reduced to aniline and $\\mathrm{NH}_{3}$).\n3rd molecule condenses with this new C-2 carbonyl group, giving glucosazone.\nSo 3 molecules of phenylhydrazine are used."
  ],
  [
    "Haemoglobin is",
    [
      "a vitamin",
      "a carbohydrate",
      "an enzyme",
      "a globular protein."
    ],
    4,
    "AIPMT 1997 · Proteins And Enzymes",
    "Haemoglobin is a conjugated protein made of four polypeptide chains (two α and two β), each carrying a haem group with $\\mathrm{Fe}^{2+}$.\nThe chains are coiled and folded into a compact, nearly spherical, water-soluble molecule, which is typical of globular proteins.\nIts job is to carry $\\mathrm{O}_{2}$ in the blood; it does not catalyse a reaction, so it is not an enzyme."
  ],
  [
    "The function of enzymes in the living system is to",
    [
      "catalyse biochemical reactions",
      "provide energy",
      "transport oxygen",
      "provide immunity."
    ],
    1,
    "AIPMT 1997 · Proteins And Enzymes",
    "Enzymes are biological catalysts, mostly globular proteins.\nEach enzyme speeds up a specific biochemical reaction by lowering its activation energy and is regenerated unchanged.\nEnergy comes from the oxidation of food (stored as ATP), oxygen is carried by haemoglobin and immunity is given by antibodies."
  ],
  [
    "The secondary structure of a protein refers to",
    [
      "regular folding patterns of continuous portions of the polypeptide chain",
      "three-dimensional structure, specially the bond between amino acid residues that are distant from each other in the polypeptide chain",
      "mainly denatured proteins and structures of prosthetic groups",
      "linear sequence of amino acid residues in the polypeptide chain."
    ],
    1,
    "AIPMT 1995 · Proteins And Enzymes",
    "Primary structure is the sequence of amino acid residues in the chain (the last option).\nSecondary structure is the regular, repeating folding of continuous stretches of the chain, the α-helix and the β-pleated sheet, held by hydrogen bonds between the $\\mathrm{C}=\\mathrm{O}$ and $\\mathrm{N}-\\mathrm{H}$ groups of the backbone.\nTertiary structure is the overall three-dimensional folding, with interactions between residues far apart in the chain (the second option)."
  ],
  [
    "The oxidation of glucose is one of the most important reactions in a living cell. What is the number of ATP molecules generated in cells from one molecule of glucose?",
    [
      "28",
      "38",
      "12",
      "18"
    ],
    2,
    "AIPMT 1995 · Carbohydrates",
    "Complete aerobic oxidation: $\\mathrm{C}_{6}\\mathrm{H}_{12}\\ \\mathrm{O}_{6}\\ +6\\mathrm{O}_{2}\\rightarrow \\ 6\\mathrm{CO}_{2}\\ +6\\mathrm{H}_{2}\\ \\mathrm{O}$\nClassical count: glycolysis gives 2 ATP + 2 NADH (6 ATP); pyruvate → acetyl CoA gives 2 NADH (6 ATP); the Krebs cycle gives 2 ATP + 6 NADH (18 ATP) + 2 $\\mathrm{FADH}_{2}$ (4 ATP).\nTotal $=2+6+6+2+18\\ +4=38$ ATP per glucose molecule."
  ],
  [
    "The $\\alpha$-D-glucose and $\\beta$-D-glucose differ from each other due to difference in carbon atom with respect to its",
    [
      "number of OH groups",
      "size of hemiacetal ring",
      "conformation",
      "configuration."
    ],
    4,
    "AIPMT 1995 · Carbohydrates",
    "$\\alpha$- and $\\beta$-D-glucose are the two cyclic (pyranose) forms of glucose; both have the same six-membered hemiacetal ring and the same five OH groups.\nThey differ only in the arrangement of H and OH on C-1, the hemiacetal (anomeric) carbon: in the Haworth projection the C-1 OH is below the ring in the $\\alpha$-form and above it in the $\\beta$-form.\nIsomers that differ in configuration at C-1 in this way are called anomers."
  ],
  [
    "Which of the following statements about enzymes are true?",
    [
      "Enzymes catalyse chemical reactions by increasing the activation energy.",
      "Enzymes are highly specific both in binding chiral substrates and in catalysing their reactions.",
      "Enzymes lack in nucleophilic groups.",
      "Pepsin is proteolytic enzyme."
    ],
    2,
    "AIPMT 1995 · Proteins And Enzymes",
    "First statement false: enzymes lower the activation energy by providing an alternative path.\nSecond statement true: the active site is chiral, so an enzyme binds a particular substrate (often only one enantiomer) and catalyses one particular reaction.\nThird statement false: active sites contain nucleophilic groups such as $-\\mathrm{OH}$ of serine, $-\\mathrm{SH}$ of cysteine and the imidazole ring of histidine.\nFourth statement also true: pepsin of the gastric juice hydrolyses proteins to peptides."
  ],
  [
    "Chemically considering digestion is basically",
    [
      "anabolism",
      "hydrogenation",
      "hydrolysis",
      "dehydrogenation."
    ],
    3,
    "AIPMT 1994 · Proteins And Enzymes",
    "In digestion, enzymes break large food molecules into small, absorbable ones by reaction with water: starch → glucose, proteins → amino acids, fats → fatty acids + glycerol.\nEach step breaks a glycosidic, peptide or ester bond with addition of water, so digestion is hydrolysis.\nAnabolism is the opposite process, the building up of large molecules."
  ],
  [
    "An example of biopolymer is",
    [
      "teflon",
      "neoprene",
      "nylon-66",
      "DNA."
    ],
    4,
    "AIPMT 1994 · Vitamins And Nucleic Acids",
    "A biopolymer is a polymer made by living organisms.\nDNA is a natural polymer of deoxyribonucleotides joined by phosphodiester bonds.\nTeflon (polytetrafluoroethylene), neoprene (polychloroprene) and nylon-66 (from hexamethylenediamine and adipic acid) are synthetic polymers."
  ],
  [
    "By the action of enzymes, the rate of biochemical reaction",
    [
      "does not change",
      "increases",
      "decreases",
      "either (a) or (c)"
    ],
    2,
    "AIPMT 1994 · Proteins And Enzymes",
    "Enzymes are biological catalysts, mostly globular proteins.\nAn enzyme binds its substrate to form an enzyme–substrate complex, which provides a reaction path of lower activation energy.\nSo enzymes increase the rate of biochemical reactions enormously (often millions of times) without being used up."
  ],
  [
    "Enzymes take part in a reaction and",
    [
      "decrease the rate of a chemical reaction",
      "increase the rate of a chemical reaction",
      "both (a) and (b)",
      "none of these."
    ],
    2,
    "AIPMT 1993 · Proteins And Enzymes",
    "Enzymes are biocatalysts: the substrate binds at the active site to form an enzyme–substrate complex, which reacts by a path of lower activation energy.\nSo the reaction becomes much faster, and the enzyme is set free unchanged at the end."
  ],
  [
    "The couplings between base units of DNA is through",
    [
      "hydrogen bonding",
      "electrostatic bonding",
      "covalent bonding",
      "van der Waals forces."
    ],
    1,
    "AIPMT 1992 · Vitamins And Nucleic Acids",
    "The two strands of the DNA double helix are held together by pairing of complementary bases.\nAdenine pairs with thymine through two hydrogen bonds, and guanine pairs with cytosine through three hydrogen bonds.\n(Within each strand the nucleotides are joined by covalent phosphodiester bonds, but the base–base coupling is by hydrogen bonds.)"
  ],
  [
    "On hydrolysis of starch, we finally get",
    [
      "glucose",
      "fructose",
      "both (a) and (b)",
      "sucrose."
    ],
    1,
    "AIPMT 1991 · Carbohydrates",
    "Starch (amylose + amylopectin) is a polymer of $\\alpha$-D-glucose units only, joined by glycosidic links.\nComplete hydrolysis by dilute acid (or by enzymes) passes through dextrins and maltose and ends in glucose:\n$(\\mathrm{C}_{6}\\ \\mathrm{H}_{10}\\ \\mathrm{O}_{5}\\ )_{n}+n\\mathrm{H}_{2}\\mathrm{O}\\ \\overset{\\mathrm{H}^{+}}{\\rightarrow \\leftarrow }\\ n\\mathrm{C}_{6}\\mathrm{H}_{12}\\ \\mathrm{O}_{6}$"
  ]
];

export const chem28Pyqs: Question[] = buildChapterPyqs('chem-ch28', RAW_PYQS);
