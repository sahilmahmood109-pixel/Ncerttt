import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem12Pyqs } from '../pyq/chem12Pyq';
import { sc12Module } from '../sahilChemistry/sc12';

const ID = 'chem-ch12';

export const chem12: ChapterMeta = {
  id: ID,
  code: '12',
  title: 'Organic Chemistry – Some Basic Principles and Techniques',
  shortTitle: 'Basic Organic Chem',
  classLevel: 'Class XI',
  subject: 'chemistry',
  maxMarks: 716,
  questions: [
    // SECTION-I: NCERT Liners (1-27)
    tf(ID, 1, 'The change in hybridisation affects the electronegativity of carbon atom.', true, 'NCERT-XI, Pg. 335'),
    tf(ID, 2, 'In ethene, p orbitals on adjacent carbon atoms have parallel orientation.', true, 'NCERT-XI, Pg. 335'),
    tf(ID, 3, 'Number of σ-bonds present in a urea molecule is 6.', false, 'NCERT-XI, Pg. 335'),
    tf(ID, 4, 'Tetrahydrofuran is a homocyclic compound.', false, 'NCERT-XI, Pg. 339'),
    tf(ID, 5, 'Tropone is non-benzenoid aromatic compound.', true, 'NCERT-XI, Pg. 339'),
    tf(ID, 6, 'Thiophene is nitrogen containing heterocyclic aromatic compound.', false, 'NCERT-XI, Pg. 340'),
    tf(ID, 7, 'The structural unit, (CH₃)₃CCH₂– is a neopentyl group.', true, 'NCERT-XI, Pg. 341'),
    tf(ID, 8, 'The order of decreasing priority of the functional groups: –COCl > –CN > –CONH₂ > –CHO.', false, 'NCERT-XI, Pg. 344'),
    tf(ID, 9, 'IUPAC group prefix for –CHO is called carbamoyl.', false, 'NCERT-XI, Pg. 345'),
    tf(ID, 10, 'IUPAC name of cyclohexane ring bearing two methyl groups on one carbon and an ethyl group at the 3-position is 1-Ethyl-3,3-dimethylcyclohexane.', false, 'NCERT-XI, Pg. 343'),
    tf(ID, 11, 'IUPAC name of benzene ring substituted with –F at C-1, –NO₂ at C-2, and –C₂H₅ at C-4 is 4-Ethyl-1-fluoro-2-nitrobenzene.', true, 'NCERT-XI, Pg. 348'),
    tf(ID, 12, '2-Methylpentane and 3-Methylpentane are chain isomers.', true, 'NCERT-XI, Pg. 348'),
    tf(ID, 13, 'Methoxypropane and ethoxyethane are metamers to each other.', true, 'NCERT-XI, Pg. 349'),
    tf(ID, 14, 'Tert-butyl cation is more stable than isopropyl cation.', true, 'NCERT-XI, Pg. 349'),
    tf(ID, 15, 'Methyl carbocation is pyramidal in shape.', false, 'NCERT-XI, Pg. 350'),
    tf(ID, 16, 'Carbon of methyl anion is sp³ hybridised.', true, 'NCERT-XI, Pg. 350'),
    tf(ID, 17, 'Homolytic cleavage leads to the formation of free radicals.', true, 'NCERT-XI, Pg. 350'),
    tf(ID, 18, 'A reagent that brings an electron pair to the reactive site is called electrophile.', false, 'NCERT-XI, Pg. 351'),
    tf(ID, 19, 'Canonical structures are hypothetical and individually do not represent any real molecule / ion.', true, 'NCERT-XI, Pg. 353'),
    tf(ID, 20, 'Benzene is a hybrid of two resonance structures.', true, 'NCERT-XI, Pg. 353'),
    tf(ID, 21, '–NHCOR shows –R effect when attached with benzene ring.', false, 'NCERT-XI, Pg. 358'),
    tf(ID, 22, 'Fractional distillation is used to separate different fractions of crude oil in petroleum industry.', true, 'NCERT-XI, Pg. 358'),
    tf(ID, 23, 'Column chromatography is a type of partition chromatography.', false, 'NCERT-XI, Pg. 360'),
    tf(ID, 24, 'AgCl and AgI are soluble in NH₄OH.', false, 'NCERT-XI, Pg. 363'),
    tf(ID, 25, 'Ammonium phosphomolybdate is a yellow colour compound.', true, 'NCERT-XI, Pg. 363'),
    tf(ID, 26, 'Sulphur is estimated by Dumas method.', false, 'NCERT-XI, Pg. 364'),
    tf(ID, 27, '[Fe(SCN)]²⁺ is a blood red colour species.', true, 'NCERT-XI, Pg. 363'),

    // SECTION-II: Assertion-Reason (1-11)
    ar(ID, 1, '(CH₃)₂CH⁺ is more stable than CH₃CH₂⁺ and CH₃⁺ cation.', 'Hyperconjugation interaction in CH₃CH₂⁺ is greater than in (CH₃)₂CH⁺.', 3),
    ar(ID, 2, '1-Propanol and 2-propanol are position isomers.', 'Position isomers have same molecular formula but different position of substituents.', 1),
    ar(ID, 3, '1,3-Butadiene is a planar molecule.', 'Each carbon of 1,3-butadiene is sp² hybridised.', 1),
    ar(ID, 4, 'Ethylene glycol cannot be purified by steam distillation.', 'Ethylene glycol is miscible with water due to presence of hydrogen bonding.', 1),
    ar(ID, 5, 'Nitro group when attached to benzene ring reduces the electron density in the benzene ring.', '–NO₂ has strong –I and –R effect.', 1),
    ar(ID, 6, 'Biphenyl (C₆H₅–C₆H₅) has 12 π electrons.', 'Biphenyl (C₆H₅–C₆H₅) is an aromatic compound.', 2),
    ar(ID, 7, 'The allyl free radical is more stable than ethyl free radical.', 'The allyl free radical is stabilised by resonance.', 1),
    ar(ID, 8, 'A free radical is formed in homolytic fission of covalent bond.', 'A free radical is paramagnetic species.', 2),
    ar(ID, 9, 'Inductive effect is a permanent effect.', 'Inductive effect weakens steadily with increasing distance from the substituent.', 2),
    ar(ID, 10, 'Benzene is more stable than the hypothetical cyclohexatriene.', 'The presence of delocalised π-electrons in benzene makes it more stable.', 1),
    ar(ID, 11, 'Nitrogen, sulphur, halogen and phosphorus present in an organic compound are detected by Lassaigne\'s test.', 'In the above test the elements present in the compound are converted from covalent form into the ionic form by fusing the compound with sodium metal.', 2),

    // SECTION-III: Check Your Understanding (1-11)
    mcq(
      ID,
      1,
      'Mixture of chloroform and aniline is purified by',
      ['Distillation', 'Fractional distillation', 'Differential extraction', 'Distillation under reduced pressure'],
      1,
      'Liquids having a sufficient difference in boiling points (CHCl₃: 334 K, aniline: 457 K) are separated by simple distillation.'
    ),
    mcq(
      ID,
      2,
      'Consider the following statements about chromatography:\n(a) Silica gel can be used as an adsorbent in column chromatography\n(b) Thin layer chromatography is a type of adsorption chromatography\n(c) In paper chromatography, the chromatography paper contains water trapped in it, which acts as stationary phase\nThe correct statements are',
      ['(a) and (b) only', '(b) and (c) only', '(a) and (c) only', '(a), (b) and (c)'],
      4,
      'All three statements are correct per NCERT: silica gel/alumina are adsorbents in column chromatography, TLC is adsorption chromatography, and water trapped in paper acts as the stationary phase in partition paper chromatography.'
    ),
    mcq(
      ID,
      3,
      'In the Lassaigne\'s test for nitrogen in an organic compound, the Prussian blue colour is obtained due to the formation of',
      ['Na₄[Fe(CN)₆]', 'Fe₂[Fe(CN)₆]', 'Fe₃[Fe(CN)₆]', 'Fe₄[Fe(CN)₆]₃'],
      4,
      '6CN⁻ + Fe²⁺ → [Fe(CN)₆]⁴⁻; then 3[Fe(CN)₆]⁴⁻ + 4Fe³⁺ → Fe₄[Fe(CN)₆]₃ (Prussian blue).'
    ),
    mcq(
      ID,
      4,
      'Colour of [Fe(CN)₅NOS]⁴⁻ is',
      ['Blood red', 'Violet', 'Green', 'Yellow'],
      2,
      'In Lassaigne\'s test for sulphur, S²⁻ + [Fe(CN)₅NO]²⁻ → [Fe(CN)₅NOS]⁴⁻, which produces a violet colour.'
    ),
    mcq(
      ID,
      5,
      'In Carius method of estimation of halogen, 0.8 g of an organic compound gave 0.94 g of AgBr. The percentage of bromine present in the organic compound is (Atomic mass of Ag = 108 u and Br = 80 u)',
      ['34%', '62%', '25%', '50%'],
      4,
      '188 g of AgBr contains 80 g Br. % of Br = (80 × 0.94 × 100) / (188 × 0.8) = 50%.'
    ),
    mcq(
      ID,
      6,
      'Which among the following compounds can be estimated by Kjeldahl\'s method? (The others contain nitro, ring-nitrogen, or azo groups)',
      [
        'CH₃CH₂CH₂–NO₂ (1-Nitropropane)',
        'Pyrrolidine (nitrogen present in ring)',
        'C₆H₅–N=N–C₆H₅ (Azobenzene)',
        'CH₃CH₂CONH₂ (Propanamide)',
      ],
      4,
      'Kjeldahl\'s method is NOT applicable to compounds containing nitrogen in nitro, azo groups, or nitrogen present in a ring, as their nitrogen does not convert to ammonium sulphate. Propanamide (4) is readily estimated.'
    ),
    mcq(
      ID,
      7,
      'Consider the following carbocations:\n(i) CH₂=CH–CH₂–CH₂⁺ (1° homoallylic)\n(ii) CH₂=CH–CH⁺–CH₃ (2° allylic)\n(iii) CH₃–CH⁺–CH₂–CH₃ (2° alkyl)\nThe correct order of stability is',
      ['(ii) > (i) > (iii)', '(i) > (ii) > (iii)', '(ii) > (iii) > (i)', '(iii) > (ii) > (i)'],
      3,
      '2° allylic carbocation (ii) is most stable due to resonance + hyperconjugation; 2° alkyl carbocation (iii) is more stable than 1° non-conjugated carbocation (i). Thus (ii) > (iii) > (i).'
    ),
    mcq(
      ID,
      8,
      'Hyperconjugation effect is NOT observed in:\n(i) CH₂=CH–CH⁺–CH=CH₂ (divinyl methyl cation, no α-C–H)\n(ii) p-CH₃–C₆H₄–CH₂⁺\n(iii) 2-Methylbut-1-ene (CH₂=C(CH₃)CH₂CH₃)\n(iv) Toluene (C₆H₅–CH₃)',
      ['(i) and (iii) only', '(i), (ii) and (iii) only', '(i) only', '(i), (ii) and (iv) only'],
      3,
      'Hyperconjugation requires α C–H σ-bonds on a saturated carbon directly attached to an unsaturated/electron-deficient centre. Only (i) lacks α-hydrogen atoms on an sp³ carbon.'
    ),
    mcq(
      ID,
      9,
      'Consider the following statements:\n(a) Electromeric effect is a permanent effect\n(b) Inductive effect operates through σ-bond\n(c) Aniline has five resonating structures\n(d) –CN when attached with benzene shows –I and +R effect\nThe correct statements are',
      ['(b) and (c) only', '(a), (b) and (c) only', '(c) and (d) only', '(a), (b), (c) and (d)'],
      1,
      'Electromeric effect is a temporary effect (a is false), and –CN shows –I and –R effect (d is false). Only (b) and (c) are correct.'
    ),
    mcq(
      ID,
      10,
      'Correct order of stability of the given benzyl carbanions is:\n(i) p-NO₂–C₆H₄–CH₂⁻\n(ii) C₆H₅–CH₂⁻\n(iii) p-OCH₃–C₆H₄–CH₂⁻',
      ['(iii) > (i) > (ii)', '(iii) > (ii) > (i)', '(i) > (ii) > (iii)', '(i) > (iii) > (ii)'],
      3,
      'Electron-withdrawing –NO₂ at para position stabilises the carbanion by –R and –I effect, whereas electron-donating –OCH₃ destabilises it by +R effect: (i) > (ii) > (iii).'
    ),
    mcq(
      ID,
      11,
      'Nucleophile among the following is',
      ['BF₃', 'AlCl₃', 'SO₃', 'H₂O'],
      4,
      'BF₃, AlCl₃, and SO₃ are electron-deficient electrophiles, whereas H₂O has lone pairs on oxygen to donate and acts as a nucleophile.'
    ),

    // SECTION-IV: NEET PYQs (1988–2026)
    ...chem12Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc12Module,
  ],
};
