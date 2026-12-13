import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem24Pyqs } from '../pyq/chem24Pyq';
import { sc24Module } from '../sahilChemistry/sc24';

const ID = 'chem-ch24';

export const chem24: ChapterMeta = {
  id: ID,
  code: '24',
  title: 'Haloalkanes and Haloarenes',
  shortTitle: 'Haloalkanes',
  classLevel: 'Class XII',
  subject: 'chemistry',
  maxMarks: 432,
  questions: [
    // SECTION-I: NCERT Liners (1-37)
    tf(ID, 1, 'In vinyl halide, the halogen atom is bonded to a sp² hybridised carbon atom.', true, 'NCERT-XII, Pg. 291'),
    tf(ID, 2, 'IUPAC name of isobutyl chloride is 2-chloro-2-methylpropane.', false, 'NCERT-XII, Pg. 291'),
    tf(ID, 3, 'The reactions of primary and secondary alcohols with HCl require ZnCl₂.', true, 'NCERT-XII, Pg. 294'),
    tf(ID, 4, 'The order of reactivity of alcohols with a given haloacid is 1° > 2° > 3°.', false, 'NCERT-XII, Pg. 294'),
    tf(ID, 5, 'Propene on reaction with HI gives 2-iodopropane as major product.', true, 'NCERT-XII, Pg. 295'),
    tf(ID, 6, 'Addition of bromine in CCl₄ to an alkene results in discharge of reddish brown colour.', true, 'NCERT-XII, Pg. 295'),
    tf(ID, 7, 'Synthesis of alkyl fluorides is accomplished by Finkelstein reaction.', false, 'NCERT-XII, Pg. 296'),
    tf(ID, 8, 'Pure alkyl halides are colourless compounds.', true, 'NCERT-XII, Pg. 297'),
    tf(ID, 9, 'For same alkyl group, the boiling point order of alkyl halides is, RI > RBr > RF > RCl.', false, 'NCERT-XII, Pg. 298'),
    tf(ID, 10, 'Boiling point of 2-bromobutane is greater than 1-bromobutane.', false, 'NCERT-XII, Pg. 298'),
    tf(ID, 11, 'Melting point of 1,4-dichlorobenzene is greater than 1,2-dichlorobenzene.', true, 'NCERT-XII, Pg. 299'),
    tf(ID, 12, 'Cyanide is an ambident nucleophile.', true, 'NCERT-XII, Pg. 300'),
    tf(ID, 13, 'Methyl chloride on reaction with KNO₂ gives nitromethane as major product.', false, 'NCERT-XII, Pg. 300'),
    tf(ID, 14, 'The reaction between methyl chloride and hydroxide ion to yield methanol and chloride ion follows second-order kinetics.', true, 'NCERT-XII, Pg. 301'),
    tf(ID, 15, 'In SN2 reaction, intermediate species is not formed.', true, 'NCERT-XII, Pg. 302'),
    tf(ID, 16, 'In transition state of SN2 reaction, the carbon atom is simultaneously bonded to incoming nucleophile and outgoing leaving group.', true, 'NCERT-XII, Pg. 302'),
    tf(ID, 17, 'SN1 reactions are generally carried out in polar aprotic solvents.', false, 'NCERT-XII, Pg. 303'),
    tf(ID, 18, 'SN1 reaction occurs in one step.', false, 'NCERT-XII, Pg. 303'),
    tf(ID, 19, 'In SN1 reaction, the intermediate species formed is a carbocation.', true, 'NCERT-XII, Pg. 303'),
    tf(ID, 20, 'If a compound rotates plane-polarised light in clockwise direction, it is called laevorotatory or l-form.', false, 'NCERT-XII, Pg. 305'),
    tf(ID, 21, '(+) and (–) isomers of a compound are called optical isomers.', true, 'NCERT-XII, Pg. 305'),
    tf(ID, 22, 'The objects which are non-superimposable on their mirror image are called chiral.', true, 'NCERT-XII, Pg. 306'),
    tf(ID, 23, 'Chiral molecules are optically inactive.', false, 'NCERT-XII, Pg. 306'),
    tf(ID, 24, 'Butan-2-ol is a chiral molecule.', true, 'NCERT-XII, Pg. 307'),
    tf(ID, 25, 'The stereoisomers related to each other as non-superimposable mirror images are called enantiomers.', true, 'NCERT-XII, Pg. 307'),
    tf(ID, 26, 'A mixture containing two enantiomers in equal proportions is called racemic mixture.', true, 'NCERT-XII, Pg. 307'),
    tf(ID, 27, 'Two different compounds with same configuration at asymmetric centre may have different optical rotation.', true, 'NCERT-XII, Pg. 308'),
    tf(ID, 28, 'SN2 reactions of optically active halides are accompanied by retention of configuration.', false, 'NCERT-XII, Pg. 309'),
    tf(ID, 29, 'In case of optically active alkyl halides, SN1 reactions are accompanied by racemisation.', true, 'NCERT-XII, Pg. 309'),
    tf(ID, 30, 'Grignard reagent is an example of organometallic compound.', true, 'NCERT-XII, Pg. 310'),
    tf(ID, 31, 'The presence of electron-withdrawing group (–NO₂) at ortho- and para-positions increases the reactivity of haloarenes towards nucleophilic substitution reaction.', true, 'NCERT-XII, Pg. 312'),
    tf(ID, 32, 'Electrophilic substitution reaction in haloarenes occurs at a faster rate than benzene.', false, 'NCERT-XII, Pg. 314'),
    tf(ID, 33, 'Chlorobenzene does not undergo Friedel-Crafts reaction.', false, 'NCERT-XII, Pg. 315'),
    tf(ID, 34, 'Diphenyl is obtained from chlorobenzene using Fittig reaction.', true, 'NCERT-XII, Pg. 316'),
    tf(ID, 35, 'Phosgene gas is obtained on the reaction of chloroform with O₂ in presence of light.', true, 'NCERT-XII, Pg. 317'),
    tf(ID, 36, 'Freon 12 is obtained from carbon tetrachloride by Swarts reaction.', true, 'NCERT-XII, Pg. 318'),
    tf(ID, 37, 'DDT is an insecticide.', true, 'NCERT-XII, Pg. 318'),

    // SECTION-II: Assertion-Reason (1-10)
    ar(ID, 1, 'Alkyl chloride is prepared from alcohols, preferably by the action of thionyl chloride.', 'The other products formed in the above reaction are escapable gases.', 1),
    ar(ID, 2, '3° alkyl halides undergo SN1 reaction very fast.', 'SN1 reaction is independent of concentration of nucleophile.', 2),
    ar(ID, 3, 'Allylic halides show high reactivity towards SN1 reaction.', 'Allylic carbocation formed gets stabilized through resonance.', 1),
    ar(ID, 4, 'In optically active alkyl halides, the product formed as a result of SN2 mechanism has the inverted configuration as compared to the reactant.', 'Product formed in the above reaction is optically active.', 2),
    ar(ID, 5, '2-Bromopentane on reaction with alcoholic KOH gives pent-2-ene as the major product.', 'In dehydrohalogenation reactions, the preferred product is that alkene which has the greater number of alkyl groups attached to the doubly bonded carbon atoms.', 1),
    ar(ID, 6, 'C–Cl bond length in haloarene is less than that in haloalkane.', 'sp² hybridized carbon of haloarene is more electronegative and can hold the electron pair of C–X bond more tightly than sp³ hybridized carbon in haloalkane.', 1),
    ar(ID, 7, 'Diethyl ether plays an important role in stabilizing Grignard reagent.', 'Grignard reagents are highly reactive and react with any source of proton to give hydrocarbon.', 2),
    ar(ID, 8, 'Chloroform is stored in brown bottles.', 'Chloroform is a polar molecule.', 2),
    ar(ID, 9, '2-Bromopropane is optically inactive compound.', '2-Bromopropane is achiral compound.', 1),
    ar(ID, 10, '(–)-2-Methylbutan-1-ol when heated with HCl gives (+)-1-chloro-2-methylbutane.', 'In above reaction inversion in configuration takes place.', 3),

    // SECTION-III: Check Your Understanding (1-11)
    mcq(
      ID,
      1,
      'Primary alkyl halide C₄H₉Br (A) heated with alcoholic KOH gives major product (B). (B) + HBr gives (C), an isomer of (A). (A) + Na gives (D), C₈H₁₈, different from the product of n-butyl bromide + Na. (A) + Mg/dry ether → (E) —(D₂O)→ (F). Structure of compound (A) is',
      [
        'CH₃CH₂CH₂CH₂Br (1-Bromobutane)',
        'CH₃CH₂CH(Br)CH₃ (2-Bromobutane)',
        '(CH₃)₂CH–CH₂Br (1-Bromo-2-methylpropane / isobutyl bromide)',
        '(CH₃)₃C–Br (2-Bromo-2-methylpropane)',
      ],
      3,
      '(A) is a primary C₄H₉Br different from n-butyl bromide, so (A) is isobutyl bromide, (CH₃)₂CH–CH₂Br. With alc. KOH it gives (CH₃)₂C=CH₂ (B), which adds HBr to form (CH₃)₃CBr (C).'
    ),
    mcq(
      ID,
      2,
      'In the above problem (A = isobutyl bromide), compounds (D) (from Wurtz reaction with Na) and (F) (from Grignard reagent E + D₂O) respectively are',
      [
        '2,2,3,3-Tetramethylbutane and (CH₃)₂CH–CH₂OD',
        '2,2,3,3-Tetramethylbutane and (CH₃)₂CH–CH₂D',
        '2,5-Dimethylhexane and (CH₃)₂CH–CH₂OD',
        '2,5-Dimethylhexane and (CH₃)₂CH–CH₂D',
      ],
      4,
      'Wurtz coupling of 2 moles of (CH₃)₂CHCH₂Br yields 2,5-dimethylhexane (D). Grignard reagent (CH₃)₂CHCH₂MgBr + D₂O yields (CH₃)₂CHCH₂D (F).'
    ),
    mcq(
      ID,
      3,
      'Which compound on reaction with HBr in presence of benzoyl peroxide gives compound (A) (1-bromo-2-methylpropane) as major product?',
      [
        'But-1-ene (CH₃CH₂CH=CH₂)',
        '2-Methylpropan-1-ol ((CH₃)₂CHCH₂OH)',
        '2-Methylpropene ((CH₃)₂C=CH₂)',
        '2,2-Dimethyloxirane',
      ],
      3,
      'Anti-Markovnikov addition of HBr to 2-methylpropene ((CH₃)₂C=CH₂) in presence of benzoyl peroxide yields 1-bromo-2-methylpropane (A) as the major product.'
    ),
    mcq(
      ID,
      4,
      'Consider the scheme: Aniline (C₆H₅NH₂) —(P)→ (A) —(Q)→ Chlorobenzene (C₆H₅Cl) —(Na / Solvent)→ (B). Reagent Q in the given reaction sequence is',
      ['HCl', 'Cl₂', 'HCl / ZnCl₂', 'Cu₂Cl₂'],
      4,
      'P is NaNO₂/HCl (0–5°C) forming benzenediazonium chloride (A); Q is Cu₂Cl₂ (Sandmeyer reaction) converting A to chlorobenzene.'
    ),
    mcq(
      ID,
      5,
      'In the above sequence (Chlorobenzene + Na / Solvent → B), compound B is',
      ['4,4\'-Dichlorobiphenyl', 'trans-4,4\'-Dichlorostilbene', 'Biphenyl (Diphenyl, C₆H₅–C₆H₅)', 'Benzene'],
      3,
      'Reaction of chlorobenzene with sodium in dry ether is the Fittig reaction, yielding diphenyl (biphenyl, C₆H₅–C₆H₅).'
    ),
    mcq(
      ID,
      6,
      'Solvent used in the Fittig reaction of chlorobenzene with sodium is',
      ['Methanol', 'Dry acetone', 'Dry ether', 'Ethanol'],
      3,
      'Fittig reaction (like Wurtz reaction) is performed in dry ether so that sodium does not react with protic solvents.'
    ),
    mcq(
      ID,
      7,
      'In a nucleophilic substitution at a chiral carbon C(C₂H₅)(CH₃)(H)(X) with nucleophile Y, product A retains the exact spatial position of X, product B has inverted geometry, and A(50%) + B(50%) is an equimolar mixture. Consider the statements:\n(a) If (A) is the only compound obtained, the process is called inversion of configuration\n(b) If 50:50 mixture of A and B is obtained then the process is called racemisation\n(c) If (B) is the only compound obtained, the process is called retention of configuration\nThe correct statement(s) is/are',
      ['(b) only', '(a) and (c) only', '(a), (b) and (c)', '(b) and (c) only'],
      1,
      'In (A), retention of configuration occurred; in (B), inversion of configuration occurred. Therefore (a) and (c) are swapped/false, and only (b) is correct.',
      'chem24_s3_p3'
    ),
    mcq(
      ID,
      8,
      'In the same stereochemical scheme (A = retention, B = inversion), the correct statements among the following are:\n(a) Mechanism involved in the formation of A(50%) + B(50%) is SN1\n(b) Compounds A and B are superimposable mirror images of each other\n(c) Formation of B(100%) is achieved by SN2 mechanism\n(d) Mixture containing 50% each of compounds (A) and (B) is optically inactive',
      ['(a) and (c) only', '(a), (b) and (c) only', '(a), (c) and (d) only', '(a), (b), (c) and (d)'],
      3,
      'Enantiomers A and B are non-superimposable mirror images, so (b) is false. Statements (a), (c), and (d) are correct.',
      'chem24_s3_p3'
    ),
    mcq(
      ID,
      9,
      'Which among the following is most preferred solvent for SN1 reaction?',
      ['DMF', 'Acetone', 'Methanol', 'DMSO'],
      3,
      'SN1 reactions are accelerated in polar protic solvents (like methanol, water, acetic acid) that solvate both the carbocation and the leaving anion.'
    ),
    mcq(
      ID,
      10,
      'Correct order of SN2 rate for the given substrates is:\n(i) (CH₃)₃C–CH₂–Br\n(ii) CH₃CH₂CH₂–Br\n(iii) (CH₃)₂CH–CH₂–Br',
      ['(i) > (ii) > (iii)', '(iii) > (ii) > (i)', '(ii) > (iii) > (i)', '(ii) > (i) > (iii)'],
      3,
      'Greater the steric hindrance near the α-carbon (β-branching), slower the backside SN2 attack: n-propyl (ii) > isobutyl (iii) > neopentyl (i).'
    ),
    mcq(
      ID,
      11,
      'Consider the following chlorides:\n(i) CH₂=CH–CH₂–CH₂Cl (1° homoallylic)\n(ii) CH₃–CH₂–CH(Cl)–CH₃ (2° alkyl)\n(iii) CH₂=CH–CH(Cl)–CH₃ (2° allylic)\nThe correct order of SN1 rate will be',
      ['(i) > (ii) > (iii)', '(iii) > (ii) > (i)', '(iii) > (i) > (ii)', '(ii) > (iii) > (i)'],
      2,
      'SN1 rate parallels carbocation stability: 2° allylic carbocation (iii, resonance + hyperconjugation) > 2° alkyl carbocation (ii) > 1° non-conjugated carbocation (i). Thus (iii) > (ii) > (i).'
    ),

    // SECTION-IV: NEET PYQs (1988–2026)
    ...chem24Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc24Module,
  ],
};
