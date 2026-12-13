import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem25Pyqs } from '../pyq/chem25Pyq';
import { sc25Module } from '../sahilChemistry/sc25';

const ID = 'chem-ch25';

export const chem25: ChapterMeta = {
  id: ID,
  code: '25',
  title: 'Alcohols, Phenols and Ethers',
  shortTitle: 'Alcohols & Phenols',
  classLevel: 'Class XII',
  subject: 'chemistry',
  maxMarks: 512,
  questions: [
    // SECTION-I: NCERT Liners (1-30)
    tf(ID, 1, 'In allylic alcohols, the –OH group is attached to a sp³ hybridised carbon adjacent to the carbon–carbon double bond.', true, 'NCERT-XII, Pg. 324'),
    tf(ID, 2, 'IUPAC name of glycerol is propane-1,3-diol.', false, 'NCERT-XII, Pg. 326'),
    tf(ID, 3, 'Benzene-1,3-diol is called catechol.', false, 'NCERT-XII, Pg. 327'),
    tf(ID, 4, 'The C–O–H bond angle in alcohols is slightly less than the tetrahedral angle (109°28\').', true, 'NCERT-XII, Pg. 328'),
    tf(ID, 5, 'Alkenes react with water in the presence of acid as catalyst to form alcohols.', true, 'NCERT-XII, Pg. 329'),
    tf(ID, 6, 'Propene on hydroboration-oxidation gives propan-2-ol as major product.', false, 'NCERT-XII, Pg. 330'),
    tf(ID, 7, 'Carboxylic acids are reduced to primary alcohols by lithium aluminium hydride.', true, 'NCERT-XII, Pg. 330'),
    tf(ID, 8, 'Acetone on reaction with methyl magnesium bromide followed by hydrolysis gives butan-2-ol as major product.', false, 'NCERT-XII, Pg. 331'),
    tf(ID, 9, 'Phenol is also known as picric acid.', false, 'NCERT-XII, Pg. 331'),
    tf(ID, 10, 'Benzene sulphonic acid on reaction with molten NaOH gives sodium phenoxide.', true, 'NCERT-XII, Pg. 332'),
    tf(ID, 11, 'Cumene is oxidised in the presence of air to cumene hydroperoxide.', true, 'NCERT-XII, Pg. 332'),
    tf(ID, 12, 'Methanol is miscible with water in all proportions.', true, 'NCERT-XII, Pg. 334'),
    tf(ID, 13, 'Alcohols on reaction with sodium form sodium alkoxide.', true, 'NCERT-XII, Pg. 335'),
    tf(ID, 14, 'pKa of o-nitrophenol is greater than phenol.', false, 'NCERT-XII, Pg. 337'),
    tf(ID, 15, 'Tertiary butyl alcohol reacts faster than isobutyl alcohol with Lucas reagent.', true, 'NCERT-XII, Pg. 338'),
    tf(ID, 16, 'Ethanol undergoes dehydration by heating it with concentrated H₂SO₄ at 443 K to give ethene.', true, 'NCERT-XII, Pg. 338'),
    tf(ID, 17, 'Relative ease of dehydration of alcohols in acidic medium follows the order: tertiary > secondary > primary.', true, 'NCERT-XII, Pg. 339'),
    tf(ID, 18, 'Pyridinium chlorochromate oxidises primary alcohol to aldehyde.', true, 'NCERT-XII, Pg. 340'),
    tf(ID, 19, '2-Methylpropan-2-ol on reaction with copper at 573 K gives ketone as major product.', false, 'NCERT-XII, Pg. 340'),
    tf(ID, 20, 'o-Nitrophenol is steam volatile due to intramolecular hydrogen bonding.', true, 'NCERT-XII, Pg. 341'),
    tf(ID, 21, 'Bromination of phenol does not require the presence of Lewis acid.', true, 'NCERT-XII, Pg. 342'),
    tf(ID, 22, 'Salicylaldehyde can be prepared from phenol using Reimer-Tiemann reaction.', true, 'NCERT-XII, Pg. 343'),
    tf(ID, 23, 'Oxidation of phenol with chromic acid produces benzoquinone.', true, 'NCERT-XII, Pg. 343'),
    tf(ID, 24, 'Ethanol is known as wood spirit.', false, 'NCERT-XII, Pg. 344'),
    tf(ID, 25, 'Sugar in molasses is converted to glucose and fructose in presence of an enzyme, zymase.', false, 'NCERT-XII, Pg. 344'),
    tf(ID, 26, 'Fermentation takes place in anaerobic conditions.', true, 'NCERT-XII, Pg. 344'),
    tf(ID, 27, 'Ethanol on reaction with H₂SO₄ at 413 K gives diethyl ether as major product.', true, 'NCERT-XII, Pg. 345'),
    tf(ID, 28, 'Williamson synthesis involves SN2 attack of an alkoxide ion on primary alkyl halide.', true, 'NCERT-XII, Pg. 345'),
    tf(ID, 29, 'The cleavage of ethers takes place with concentrated HI or HBr at high temperature.', true, 'NCERT-XII, Pg. 347'),
    tf(ID, 30, 'Anisole does not undergo Friedel-Crafts reaction.', false, 'NCERT-XII, Pg. 350'),

    // SECTION-II: Assertion-Reason (1-10)
    ar(ID, 1, 'The bond angle in ether is slightly greater than the tetrahedral angle.', 'In ether, there is repulsive interaction between the bulky alkyl groups.', 1),
    ar(ID, 2, 'Boiling point of alcohols is higher than ether.', 'Alcohols are associated by intermolecular hydrogen bonding.', 1),
    ar(ID, 3, 'Alcohols are acidic in nature.', 'Ethyl alcohol is soluble in water.', 2),
    ar(ID, 4, 'Alcohols act as Brønsted bases.', 'Unshared electron pairs are present on oxygen atom of alcohols.', 1),
    ar(ID, 5, 'Phenol dissolves in aqueous alkali.', 'Phenol is stronger acid than benzoic acid.', 3),
    ar(ID, 6, 'Phenoxide ion is more stable than methoxide ion.', 'Phenol is more acidic than MeOH.', 2),
    ar(ID, 7, 'o-Nitrophenol is more acidic than p-nitrophenol.', 'pKa of o-nitrophenol is lower than p-nitrophenol.', 4),
    ar(ID, 8, 'Introduction of acetyl group in alcohol is known as acetylation.', 'Acetylation of phenol produces aspirin.', 3),
    ar(ID, 9, 'Reaction of sodium methoxide with tert-butyl bromide gives 2-methylpropene.', 'Sodium methoxide is a nucleophile.', 2),
    ar(ID, 10, 'The bond between O–C of CH₃OH is weaker than the bond between O–C₆H₅ of phenol.', 'In phenol carbon of phenyl group is sp² hybridized and there is a partial double bond character between oxygen and carbon.', 1),

    // SECTION-III: Check Your Understanding (1-10)
    mcq(
      ID,
      1,
      'Consider the sequence: Ph–C(CH₃)₂–CH₂–CH₂–Br —(C₂H₅ONa, Δ)→ A (Major) —(i. B₂H₆/THF, ii. H₂O₂/OH⁻)→ B (Major) —(Cu, 573 K)→ C —(i. CH₃MgBr, ii. H₃O⁺)→ D —(CrO₃)→ E. Major product (B) is',
      [
        'Ph–C(CH₃)₂–CH(OH)–CH₃ (3-Methyl-3-phenylbutan-2-ol)',
        'Ph–CH(CH₃)–CH₂–CH₂OH (3-Phenylbutan-1-ol)',
        'Ph–C(CH₃)₂–CH₂–CH₂OH (3-Methyl-3-phenylbutan-1-ol)',
        'Ph–C(CH₃)₂–C(OH)(CH₃)₂',
      ],
      3,
      'Elimination with C₂H₅ONa gives alkene Ph–C(CH₃)₂–CH=CH₂ (A). Hydroboration-oxidation adds H₂O anti-Markovnikov to yield the primary alcohol Ph–C(CH₃)₂–CH₂–CH₂OH (B).'
    ),
    mcq(
      ID,
      2,
      'In the above sequence (B = Ph–C(CH₃)₂–CH₂–CH₂OH), the incorrect statement about (B) is',
      [
        'It liberates hydrogen gas on reaction with sodium',
        'It gives immediate turbidity with Lucas reagent',
        'It undergoes acetylation with CH₃COCl in presence of pyridine',
        'It reacts with phenyl magnesium bromide to give benzene',
      ],
      2,
      '(B) is a primary alcohol, which reacts very slowly with Lucas reagent (ZnCl₂/conc. HCl) and does not give immediate turbidity (only 3° alcohols do).'
    ),
    mcq(
      ID,
      3,
      'In the above sequence (B —(Cu, 573 K)→ C —(CH₃MgBr/H₃O⁺)→ D —(CrO₃)→ E), product (E) will be',
      [
        'Ph–C(CH₃)₂–CH₂–CO–CH₃ (4-Methyl-4-phenylpentan-2-one)',
        'Ph–C(CH₃)₂–CO–CH₂–CH₃',
        'Ph–CH(CH₃)–CH₂–CO–CH₃',
        'Ph–C(CH₃)₂–CH(CH₃)–CHO',
      ],
      1,
      'Cu at 573 K oxidises 1° alcohol B to aldehyde Ph–C(CH₃)₂CH₂CHO (C); CH₃MgBr/H₃O⁺ forms 2° alcohol Ph–C(CH₃)₂CH₂CH(OH)CH₃ (D); CrO₃ oxidises D to ketone Ph–C(CH₃)₂CH₂COCH₃ (E).'
    ),
    mcq(
      ID,
      4,
      'Compound (A) C₆H₅Cl + NaOH (623 K, 300 atm) then HCl gives (B). (B) + bromine water gives white precipitate (C). (B) + aq. NaOH + CO₂ then H₃O⁺ gives major product (D). Acetylation of (D) gives analgesic (E). Compound (C) is',
      ['4-Bromophenol', '2-Bromophenol', '2,4,6-Tribromophenol', 'Phenol'],
      3,
      '(B) is phenol. Treatment of phenol with bromine water causes trisubstitution to yield a white precipitate of 2,4,6-tribromophenol (C).'
    ),
    mcq(
      ID,
      5,
      'Consider the following statements about compound (B) (phenol):\n(a) It is less acidic than ethanol\n(b) It is reduced to benzene on reaction with zinc dust\n(c) It evolves H₂ gas on reaction with sodium metal\n(d) It gives picric acid on reaction with concentrated HNO₃\nThe correct statements are',
      ['(a), (b) and (c) only', '(b), (c) and (d) only', '(b) and (c) only', '(a), (b), (c) and (d)'],
      2,
      'Phenol is MORE acidic than ethanol due to resonance stabilisation of the phenoxide ion, so (a) is false. Statements (b), (c), and (d) are correct.'
    ),
    mcq(
      ID,
      6,
      'In the above sequence (Kolbe\'s reaction on phenol → salicylic acid D → acetylation → analgesic E), structure of product (E) (aspirin) is',
      [
        '2-Acetoxybenzaldehyde (o-CH₃COO–C₆H₄–CHO)',
        'Methyl 2-acetoxybenzoate (o-CH₃COO–C₆H₄–COOCH₃)',
        'Methyl 2-hydroxybenzoate (o-HO–C₆H₄–COOCH₃)',
        '2-Acetoxybenzoic acid (o-CH₃COO–C₆H₄–COOH)',
      ],
      4,
      'Acetylation of salicylic acid (2-hydroxybenzoic acid, D) with acetic anhydride yields aspirin, 2-acetoxybenzoic acid (E).'
    ),
    mcq(
      ID,
      7,
      'Compound (B) (phenol) on reaction with aqueous NaOH followed by treatment with CH₃–Br gives',
      ['p-Cresol (4-Methylphenol)', 'Anisole (C₆H₅–O–CH₃)', 'm-Cresol (3-Methylphenol)', 'o-Cresol (2-Methylphenol)'],
      2,
      'Phenol + NaOH → C₆H₅O⁻Na⁺ —(CH₃Br, Williamson ether synthesis)→ C₆H₅–O–CH₃ (anisole).'
    ),
    mcq(
      ID,
      8,
      'Consider the sequence: Benzene + CH₃CH₂CH₂Cl (anhyd. AlCl₃) → A (Major) —(O₂)→ B —(H₃O⁺)→ Phenol + C; C —(i. CH₃MgBr, ii. H₃O⁺)→ D —(SOCl₂)→ E —(CH₃ONa)→ F. Compounds A and B respectively are',
      [
        'n-Propylbenzene and C₆H₅–CH(OOH)–CH₂CH₃',
        'Cumene (C₆H₅–CH(CH₃)₂) and Cumene hydroperoxide (C₆H₅–C(CH₃)₂–O–O–H)',
        'Isopropylbenzene and C₆H₅–CH(CH₃)–CH₂–O–O–H',
        'Cumene and C₆H₅–O–CH(CH₃)₂',
      ],
      2,
      'Friedel-Crafts alkylation of benzene with 1-chloropropane gives rearranged cumene (A); aerial oxidation gives cumene hydroperoxide (B).'
    ),
    mcq(
      ID,
      9,
      'In the above sequence (where C is acetone, D is tert-butyl alcohol, E is tert-butyl chloride), product (F) formed on treating E with CH₃ONa is',
      [
        'CH₃CH₂CH₂–O–CH₃',
        '(CH₃)₃C–O–CH₃',
        'CH₂=C(CH₃)₂ (2-Methylpropene)',
        'CH₃CH₂CH(CH₃)–O–CH₃',
      ],
      3,
      'Reaction of 3° alkyl halide tert-butyl chloride (E) with strong base CH₃O⁻Na⁺ favours E2 elimination over SN2 substitution, giving 2-methylpropene (F).'
    ),
    mcq(
      ID,
      10,
      'In the above sequence, product (D) (tert-butyl alcohol, (CH₃)₃C–OH) on reaction with sodium followed by treatment with methyl bromide majorly gives',
      [
        'CH₃–CH(CH₃)–O–CH₂CH₃',
        '(CH₃)₃C–O–CH₃ (tert-Butyl methyl ether)',
        '(CH₃)₂CH–CH₂–O–CH₃',
        'CH₃CH₂CH(CH₃)–O–CH₃',
      ],
      2,
      'Sodium tert-butoxide ((CH₃)₃CO⁻Na⁺) undergoes smooth SN2 Williamson synthesis with primary halide CH₃–Br to give tert-butyl methyl ether, (CH₃)₃C–O–CH₃.'
    ),

    // SECTION-IV: NEET PYQs (1988–2026)
    ...chem25Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc25Module,
  ],
};
