import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem28Pyqs } from '../pyq/chem28Pyq';
import { sc28Module } from '../sahilChemistry/sc28';

const ID = 'chem-ch28';

export const chem28: ChapterMeta = {
  id: ID,
  code: '28',
  title: 'Biomolecules',
  shortTitle: 'Biomolecules',
  classLevel: 'Class XII',
  subject: 'chemistry',
  maxMarks: 504,
  questions: [
    // SECTION-I: NCERT Liners (1-28)
    tf(ID, 1, 'Sucrose on boiling with dilute HCl in alcoholic solution gives glucose and fructose in equal amount.', true, 'NCERT-XII, Pg. 412'),
    tf(ID, 2, 'Glucose is also known as dextrose.', true, 'NCERT-XII, Pg. 413'),
    tf(ID, 3, 'Glucose on prolonged heating with HI gives hexanal.', false, 'NCERT-XII, Pg. 413'),
    tf(ID, 4, 'Glucose does not form cyanohydrin on reaction with HCN.', false, 'NCERT-XII, Pg. 413'),
    tf(ID, 5, 'Glucose on reaction with Br₂ water forms gluconic acid.', true, 'NCERT-XII, Pg. 413'),
    tf(ID, 6, 'Acetylation of glucose with acetic anhydride gives glucose pentaacetate.', true, 'NCERT-XII, Pg. 413'),
    tf(ID, 7, 'On oxidation with nitric acid, glucose as well as gluconic acid both yield saccharic acid.', true, 'NCERT-XII, Pg. 414'),
    tf(ID, 8, 'Glyceraldehyde contains one asymmetric carbon atom.', true, 'NCERT-XII, Pg. 414'),
    tf(ID, 9, '(+) Isomer of glyceraldehyde has \'D\' configuration.', true, 'NCERT-XII, Pg. 414'),
    tf(ID, 10, 'Glucose reacts with NaHSO₃ to give hydrogen sulphite addition product.', false, 'NCERT-XII, Pg. 415'),
    tf(ID, 11, 'Pentaacetate of glucose does not react with NH₂OH.', true, 'NCERT-XII, Pg. 415'),
    tf(ID, 12, 'α and β forms of glucose are called anomers.', true, 'NCERT-XII, Pg. 416'),
    tf(ID, 13, 'Six membered cyclic structure of glucose is called furanose structure.', false, 'NCERT-XII, Pg. 416'),
    tf(ID, 14, 'Fructose is an aldohexose.', false, 'NCERT-XII, Pg. 416'),
    tf(ID, 15, 'D-Fructose is dextrorotatory compound.', false, 'NCERT-XII, Pg. 416'),
    tf(ID, 16, 'α-D-Fructofuranose contains five chiral centres.', false, 'NCERT-XII, Pg. 416'),
    tf(ID, 17, 'Hydrolysis of sucrose brings a change in the sign of rotation, from dextro to laevo and the product is known as invert sugar.', true, 'NCERT-XII, Pg. 417'),
    tf(ID, 18, 'Starch is a polymer of β-glucose.', false, 'NCERT-XII, Pg. 418'),
    tf(ID, 19, 'Amylose is water insoluble component of starch.', false, 'NCERT-XII, Pg. 418'),
    tf(ID, 20, 'Cellulose occurs exclusively in plants.', true, 'NCERT-XII, Pg. 419'),
    tf(ID, 21, 'Cysteine contains sulphur atom.', true, 'NCERT-XII, Pg. 421'),
    tf(ID, 22, 'In zwitter ionic form, amino acids show amphoteric behaviour.', true, 'NCERT-XII, Pg. 422'),
    tf(ID, 23, 'Myosin is a globular protein.', false, 'NCERT-XII, Pg. 422'),
    tf(ID, 24, 'During denaturation of protein, primary structure remains intact.', true, 'NCERT-XII, Pg. 425'),
    tf(ID, 25, 'Osteomalacia is caused by the deficiency of vitamin K.', false, 'NCERT-XII, Pg. 426'),
    tf(ID, 26, 'In DNA, adenine forms hydrogen bonds with thymine.', true, 'NCERT-XII, Pg. 429'),
    tf(ID, 27, 'Thyroxine produced in the thyroid gland is an iodinated derivative of tyrosine.', true, 'NCERT-XII, Pg. 430'),
    tf(ID, 28, 'Progesterone is responsible for preparing the uterus for implantation of fertilised egg.', true, 'NCERT-XII, Pg. 431'),

    // SECTION-II: Assertion-Reason (1-6)
    ar(ID, 1, 'All monosaccharides, whether aldose or ketose, are reducing sugars.', 'All those carbohydrates which reduce Fehling\'s solution and Tollens\' reagent are called reducing sugars.', 2),
    ar(ID, 2, 'Sucrose is a non-reducing sugar.', 'Reducing groups of glucose and fructose are involved in glycosidic bond formation.', 1),
    ar(ID, 3, 'Maltose is a reducing sugar.', 'In maltose, free aldehyde group can be produced at C1 of one of the two glucose moieties in solution.', 1),
    ar(ID, 4, 'Amylopectin is insoluble in water and constitutes about 80–85% of starch.', 'Amylopectin is a branched chain polymer of β-D-glucose units.', 3),
    ar(ID, 5, 'Glycine is optically active.', 'Glycine has one asymmetric carbon.', 4),
    ar(ID, 6, 'In DNA molecule, the sugar moiety is β-D-2-deoxyribose.', 'In RNA molecule, it is β-D-2-arabinose.', 3),

    // SECTION-III: Check Your Understanding (1-11)
    mcq(
      ID,
      1,
      'The given Haworth structure (sucrose, with a C1–O–C2 glycosidic linkage between a pyranose and a furanose ring) is composed of',
      [
        'α-D-Glucose and α-D-Fructose',
        'β-D-Glucose and β-D-Fructose',
        'α-D-Glucose and β-D-Fructose',
        'β-D-Glucose and α-D-Fructose',
      ],
      3,
      'Sucrose is a disaccharide held together by a glycosidic linkage between C1 of α-D-glucose and C2 of β-D-fructose.',
      'chem28_s3_1'
    ),
    mcq(
      ID,
      2,
      'Which among the following is NOT a reducing sugar?',
      ['Maltose', 'Galactose', 'Lactose', 'Sucrose'],
      4,
      'In sucrose, the reducing groups (C1 of glucose and C2 of fructose) are locked in the glycosidic bond, so it does not reduce Tollens\' or Fehling\'s reagent.'
    ),
    mcq(
      ID,
      3,
      'The compound which does NOT contain glycosidic linkage is',
      ['Maltose', 'Lactose', 'Fructose', 'Cellulose'],
      3,
      'Fructose is a monosaccharide and therefore contains no glycosidic linkage, whereas maltose, lactose, and cellulose are di-/polysaccharides.'
    ),
    mcq(
      ID,
      4,
      'Consider the following statements:\n(a) Sucrose is dextrorotatory compound\n(b) Maltose is composed of two α-D-glucose units\n(c) Number of –OH groups present in lactose are 10\nThe correct statement(s) is/are',
      ['(a) and (b) only', '(b) only', '(b) and (c) only', '(a), (b) and (c)'],
      1,
      'Sucrose is dextrorotatory (+66.5°) and maltose has two α-D-glucose units. Lactose (C₁₂H₂₂O₁₁) has 8 free –OH groups (not 10), so only (a) and (b) are correct.'
    ),
    mcq(
      ID,
      5,
      'Structure of the pentose sugar moiety present in DNA (β-D-2-deoxyribose) is',
      [
        'Structure (1) — β-D-Ribose (–OH up at C1, –OH down at C2 and C3)',
        'Structure (2) — β-D-2-Deoxyribose (–OH up at C1, –H at C2, –OH down at C3)',
        'Structure (3) — α-D-2-Deoxyribose (–OH down at C1, –H at C2, –OH down at C3)',
        'Structure (4) — α-D-Ribose (–OH down at C1, –OH down at C2 and C3)',
      ],
      2,
      'DNA contains β-D-2-deoxyribose (Structure 2), which has the anomeric –OH above the ring at C1 (β) and lacks an oxygen at C2 (two H atoms at C2).',
      'chem28_s3_5'
    ),
    mcq(
      ID,
      6,
      'The nitrogenous base which is absent in RNA is',
      ['Thymine', 'Adenine', 'Guanine', 'Cytosine'],
      1,
      'RNA contains uracil in place of thymine; thymine is present in DNA and absent in RNA.'
    ),
    mcq(
      ID,
      7,
      'Bicyclic nitrogenous base (purine) among the following is',
      ['Cytosine', 'Thymine', 'Adenine', 'Uracil'],
      3,
      'Adenine (and guanine) is a bicyclic purine base, whereas cytosine, thymine, and uracil are monocyclic pyrimidines.'
    ),
    mcq(
      ID,
      8,
      'Complete hydrolysis of RNA gives',
      [
        'β-D-ribose and phosphoric acid only',
        'β-D-2-deoxyribose and phosphoric acid only',
        'β-D-ribose, phosphoric acid and nitrogen containing heterocyclic compounds',
        'β-D-2-deoxyribose and nitrogen containing heterocyclic compounds only',
      ],
      3,
      'Complete hydrolysis of RNA yields β-D-ribose, phosphoric acid, and nitrogen-containing heterocyclic bases (A, G, C, U).'
    ),
    mcq(
      ID,
      9,
      'Fat soluble vitamin among the following is',
      ['Thiamine', 'Pyridoxine', 'Vitamin C', 'Vitamin A'],
      4,
      'Vitamins A, D, E, and K are fat-soluble; B-complex vitamins (thiamine, pyridoxine) and Vitamin C are water-soluble.'
    ),
    mcq(
      ID,
      10,
      'Rickets is caused by the deficiency of',
      ['Vitamin B₁₂', 'Vitamin D', 'Vitamin K', 'Riboflavin'],
      2,
      'Deficiency of Vitamin D causes rickets (bone deformities) in children and osteomalacia in adults.'
    ),
    mcq(
      ID,
      11,
      'Match the vitamins in Column I with their deficiency diseases in Column II:\na. Thiamine  —  (i) Scurvy\nb. Riboflavin  —  (ii) Beri Beri\nc. Pyridoxine  —  (iii) Cheilosis\nd. Ascorbic acid  —  (iv) Convulsions',
      [
        'a(ii), b(iii), c(iv), d(i)',
        'a(iii), b(ii), c(iv), d(i)',
        'a(iv), b(iii), c(ii), d(i)',
        'a(iv), b(iii), c(i), d(ii)',
      ],
      1,
      'Thiamine (B₁) → Beri Beri; Riboflavin (B₂) → Cheilosis; Pyridoxine (B₆) → Convulsions; Ascorbic acid (Vit. C) → Scurvy.'
    ),

    // SECTION-IV: NEET PYQs (1988–2026)
    ...chem28Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc28Module,
  ],
};
