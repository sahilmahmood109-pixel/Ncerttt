import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { sc29Module } from '../sahilChemistry/sc29';

const ID = 'chem-ch29';

export const chem29: ChapterMeta = {
  id: ID,
  code: '29',
  title: 'Principles Related to Practical Chemistry',
  shortTitle: 'Practical Chemistry',
  classLevel: 'Class XII',
  subject: 'chemistry',
  maxMarks: 120,
  questions: [
    // SECTION-I: NCERT Liners (1-10)
    tf(ID, 1, 'Lassaigne\'s extract is prepared by fusing the organic compound with metallic sodium to convert covalent N, S and halogens into ionic NaCN, Na₂S and NaX.', true, 'Practical Chemistry, Lassaigne Test'),
    tf(ID, 2, 'In the detection of nitrogen by Lassaigne\'s test, Prussian blue colour is due to the formation of ferric ferrocyanide, Fe₄[Fe(CN)₆]₃.', true, 'Practical Chemistry, Qualitative Analysis'),
    tf(ID, 3, 'If both nitrogen and sulphur are present in an organic compound, sodium fusion gives sodium thiocyanate (NaSCN) which produces blood-red colour with Fe³⁺.', true, 'Practical Chemistry, Qualitative Analysis'),
    tf(ID, 4, 'Lead acetate test gives a black precipitate of PbS in the detection of sulphur.', true, 'Practical Chemistry, Qualitative Analysis'),
    tf(ID, 5, 'Before testing for halogens with AgNO₃ in Lassaigne\'s extract, the extract is boiled with concentrated HNO₃ to decompose NaCN and Na₂S.', true, 'Practical Chemistry, Halogen Detection'),
    tf(ID, 6, 'Mohr\'s salt is a double salt with the formula FeSO₄·(NH₄)₂SO₄·6H₂O, and dilute H₂SO₄ is added during its preparation to prevent hydrolysis of Fe²⁺ ions.', true, 'Practical Chemistry, Inorganic Preparations'),
    tf(ID, 7, 'In acid-base titrations involving strong acid and weak base, phenolphthalein is the most suitable indicator.', false, 'Practical Chemistry, Volumetric Analysis'),
    tf(ID, 8, 'During KMnO₄ titration against oxalic acid, the reaction mixture is heated to 60–70°C because the redox reaction is slow at room temperature and Mn²⁺ acts as an autocatalyst.', true, 'Practical Chemistry, Redox Titration'),
    tf(ID, 9, 'In qualitative salt analysis, Group III cations (Fe³⁺, Al³⁺, Cr³⁺) are precipitated as hydroxides by adding NH₄OH in the presence of NH₄Cl.', true, 'Practical Chemistry, Cation Analysis'),
    tf(ID, 10, 'Dimethylglyoxime (DMG) gives a bright scarlet/rose-red precipitate with Ni²⁺ ions in ammoniacal medium.', true, 'Practical Chemistry, Group IV Cations'),

    // SECTION-II: Assertion-Reason (1-5)
    ar(ID, 1, 'Dilute H₂SO₄ is used instead of dilute HCl or HNO₃ in KMnO₄ titrations.', 'HCl is oxidised to Cl₂ by KMnO₄ whereas HNO₃ is itself a strong oxidising agent.', 1),
    ar(ID, 2, 'NH₄Cl is added before NH₄OH in Group III cation analysis.', 'NH₄Cl suppresses the ionisation of NH₄OH by common ion effect so that only Group III hydroxides with low Ksp precipitate.', 1),
    ar(ID, 3, 'Hydrazine (NH₂–NH₂) does not give Lassaigne\'s test for nitrogen.', 'Hydrazine does not contain carbon, so it cannot form cyanide ion (CN⁻) on fusion with metallic sodium.', 1),
    ar(ID, 4, 'Brown ring test is used for the confirmation of nitrate (NO₃⁻) ion.', 'The brown ring is due to the formation of [Fe(H₂O)₅(NO)]SO₄ at the interface of aqueous solution and concentrated H₂SO₄.', 1),
    ar(ID, 5, '2,4-DNP test is given by both aldehydes and ketones.', '2,4-Dinitrophenylhydrazine reacts with the carbonyl group (>C=O) to form yellow, orange or red precipitates of 2,4-dinitrophenylhydrazones.', 1),

    // SECTION-III: Check Your Understanding (1-5)
    mcq(
      ID,
      1,
      'Which reagent is used to distinguish between phenolic –OH group and carboxylic –COOH group in laboratory practicals?',
      [
        'Sodium metal',
        'Aqueous NaHCO₃ solution (effervescence of CO₂)',
        'NaOH solution',
        'Litmus test',
      ],
      2,
      'Carboxylic acids react with aqueous NaHCO₃ to liberate brisk effervescence of CO₂, whereas simple phenols do not react with NaHCO₃ (and instead give a violet/neutral FeCl₃ test).'
    ),
    mcq(
      ID,
      2,
      'In the qualitative inorganic analysis of basic radicals, H₂S gas is passed in the presence of dilute HCl to precipitate which group of cations?',
      [
        'Group I (Pb²⁺)',
        'Group II (Cu²⁺, Pb²⁺, As³⁺)',
        'Group III (Fe³⁺, Al³⁺)',
        'Group IV (Zn²⁺, Mn²⁺, Ni²⁺, Co²⁺)',
      ],
      2,
      'Group II cations have very low Ksp for their sulphides, so H₂S is passed in the presence of dilute HCl (which suppresses S²⁻ concentration via common ion effect) to selectively precipitate Group II sulphides.'
    ),
    mcq(
      ID,
      3,
      'In sodium nitroprusside test for sulphur in Lassaigne\'s extract, the purple/violet coloration is due to the formation of:',
      [
        'Na₄[Fe(CN)₅(NOS)]',
        'Fe₄[Fe(CN)₆]₃',
        '[Fe(SCN)]²⁺',
        'Na₂[Fe(CN)₅(NO)]',
      ],
      1,
      'S²⁻ + [Fe(CN)₅NO]²⁻ → [Fe(CN)₅(NOS)]⁴⁻ (purple/violet complex: sodium thionitroprusside).'
    ),
    mcq(
      ID,
      4,
      'Lucas reagent (anhydrous ZnCl₂ + conc. HCl) produces immediate turbidity at room temperature with:',
      [
        'Primary alcohol (1°)',
        'Secondary alcohol (2°)',
        'Tertiary alcohol (3°)',
        'Methanol',
      ],
      3,
      'Tertiary (3°) alcohols react immediately with Lucas reagent via a stable 3° carbocation intermediate to give white turbidity of alkyl chloride.'
    ),
    mcq(
      ID,
      5,
      'Which compound is formed during the Chromyl Chloride test for chloride (Cl⁻) ions?',
      [
        'CrO₂Cl₂ (reddish-brown vapours)',
        'CrCl₃',
        'K₂CrO₄',
        'Cr₂O₃',
      ],
      1,
      'Solid chloride salt heated with K₂Cr₂O₇ and conc. H₂SO₄ evolves reddish-brown vapours of chromyl chloride (CrO₂Cl₂), which dissolve in NaOH to give a yellow solution of Na₂CrO₄.'
    ),
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc29Module,
  ],
};
