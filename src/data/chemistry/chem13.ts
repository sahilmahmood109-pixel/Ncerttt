import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem13Pyqs } from '../pyq/chem13Pyq';
import { sc13Module } from '../sahilChemistry/sc13';

const ID = 'chem-ch13';

export const chem13: ChapterMeta = {
  id: ID,
  code: '13',
  title: 'Hydrocarbons',
  shortTitle: 'Hydrocarbons',
  classLevel: 'Class XI',
  subject: 'chemistry',
  maxMarks: 600,
  questions: [
    // SECTION-I: NCERT Liners (1-25)
    tf(ID, 1, 'C₇H₁₆ has nine structural isomers.', true, 'NCERT-XI, Pg. 376'),
    tf(ID, 2, 'Ethyl chloride on reaction with zinc and dilute HCl gives ethene.', false, 'NCERT-XI, Pg. 379'),
    tf(ID, 3, 'Solvent used in Wurtz reaction is dry ether.', true, 'NCERT-XI, Pg. 379'),
    tf(ID, 4, 'Sodium acetate on heating with soda lime gives ethane as major product.', false, 'NCERT-XI, Pg. 379'),
    tf(ID, 5, 'Electrolysis of aqueous solution of sodium butanoate gives H₂ gas at anode.', false, 'NCERT-XI, Pg. 379'),
    tf(ID, 6, 'Melting point of 2,2-dimethylpropane is more than 2-methylbutane.', true, 'NCERT-XI, Pg. 380'),
    tf(ID, 7, 'For a given alkane, the rate of reaction of alkanes with halogens in presence of light is F₂ > Cl₂ > Br₂ > I₂.', true, 'NCERT-XI, Pg. 381'),
    tf(ID, 8, 'One mole of butane requires four moles of O₂ for complete combustion.', false, 'NCERT-XI, Pg. 381'),
    tf(ID, 9, 'Methane on reaction with oxygen in presence of copper catalyst at 523 K and 100 atm pressure gives methanal as major product.', false, 'NCERT-XI, Pg. 382'),
    tf(ID, 10, '2-Methylpropane on reaction with KMnO₄ gives 2-methylpropan-2-ol.', true, 'NCERT-XI, Pg. 382'),
    tf(ID, 11, 'n-Alkanes on heating in presence of anhydrous AlCl₃ and HCl gas isomerise to branched chain alkanes.', true, 'NCERT-XI, Pg. 382'),
    tf(ID, 12, 'n-Hexane on reaction with V₂O₅ at 773 K and 10–20 atm pressure gives cyclohexane as major product.', false, 'NCERT-XI, Pg. 382'),
    tf(ID, 13, 'Ethane has infinite number of conformational isomers.', true, 'NCERT-XI, Pg. 383'),
    tf(ID, 14, 'Conformations of ethane other than eclipsed and staggered are called skew conformations.', true, 'NCERT-XI, Pg. 383'),
    tf(ID, 15, 'Boiling point of trans-but-2-ene is greater than cis-but-2-ene.', false, 'NCERT-XI, Pg. 386'),
    tf(ID, 16, 'But-2-yne on reaction with Na in presence of liquid ammonia gives trans-but-2-ene as major product.', true, 'NCERT-XI, Pg. 387'),
    tf(ID, 17, 'Dehydrohalogenation reaction to prepare alkene is also known as β-elimination reaction.', true, 'NCERT-XI, Pg. 388'),
    tf(ID, 18, 'The reactivity order of addition of hydrogen halides to an alkene follows the order : HCl > HBr > HI.', false, 'NCERT-XI, Pg. 389'),
    tf(ID, 19, 'Addition of HBr to propene in presence of dibenzoyl peroxide gives 2-bromopropane as major product.', false, 'NCERT-XI, Pg. 390'),
    tf(ID, 20, 'Ethane does not decolorise the reddish-brown colour of bromine taken in CCl₄ solution.', true, 'NCERT-XI, Pg. 389'),
    tf(ID, 21, 'Calcium carbide on hydrolysis gives ethene gas.', false, 'NCERT-XI, Pg. 394'),
    tf(ID, 22, 'Polyacetylene, under special conditions, conducts electricity.', true, 'NCERT-XI, Pg. 395'),
    tf(ID, 23, 'The absence of pure double bond in benzene accounts for the reluctance of benzene to show addition reactions under normal conditions.', true, 'NCERT-XI, Pg. 399'),
    tf(ID, 24, 'Phenanthrene is aromatic in nature and contains 10 π electrons.', false, 'NCERT-XI, Pg. 399'),
    tf(ID, 25, 'In arenium ion, one carbon atom is sp³ hybridised.', true, 'NCERT-XI, Pg. 401'),

    // SECTION-II: Assertion-Reason (1-10)
    ar(ID, 1, 'Methane cannot be prepared by Kolbe\'s electrolytic method.', 'An aqueous solution of sodium or potassium salt of carboxylic acid on electrolysis gives alkane containing even number of carbon atoms.', 1),
    ar(ID, 2, 'Eclipsed and staggered are two conformations of ethane.', 'In all the conformations, the bond angles and bond lengths remain same.', 2),
    ar(ID, 3, 'Of all the conformations of ethane, the staggered form has the lower torsional strain than the eclipsed form.', 'Magnitude of torsional strain depends upon the angle of rotation about C–C bond.', 2),
    ar(ID, 4, 'Soda lime is a decarboxylating agent.', 'Soda lime is a mixture of sodium hydroxide and calcium oxide.', 2),
    ar(ID, 5, 'Propene on reaction with HBr gives 2-bromopropane as major product.', 'Addition of HBr with alkene takes place according to Markovnikov\'s rule.', 1),
    ar(ID, 6, '2-Butyne on controlled hydrogenation in presence of Lindlar\'s catalyst gives cis-2-butene.', 'Partial reduction of alkyne using Lindlar catalyst is \'syn\' hydrogenation.', 1),
    ar(ID, 7, 'Vicinal dihalides on heating with zinc dust form an alkene.', 'Dihalides in which two halogen atoms are attached to two adjacent carbon atoms are known as vicinal dihalides.', 2),
    ar(ID, 8, 'Alkanes are non-polar molecules.', 'The C–C and C–H bonds in alkanes are covalent in nature.', 2),
    ar(ID, 9, 'Boiling point of n-pentane is higher than neopentane.', 'Surface area of n-pentane is higher than neopentane.', 1),
    ar(ID, 10, 'Friedel-Crafts acylation of benzene is done using acetic anhydride in presence of anhydrous AlCl₃.', 'Friedel-Crafts acylation is an example of electrophilic substitution reaction.', 2),

    // SECTION-III: Check Your Understanding (1-12)
    mcq(
      ID,
      1,
      'Consider the reaction sequence: CH₃–CH₂–Cl —(KOH, ethanol, Δ)→ (A) —(Br₂/CCl₄)→ (B) —(NaNH₂, 2 eq)→ (C) —(Red hot Fe tube)→ (D) —(PhCOCl, anhyd. AlCl₃)→ (E).\nConsider the following statements about (A):\n(a) (A) on reaction with Baeyer\'s reagent gives ethylene glycol\n(b) It is the monomer of polythene\n(c) (A) on reaction with cold concentrated sulphuric acid forms ethyl hydrogen sulphate\n(d) It shows geometrical isomerism\nThe correct statements are',
      ['(a) and (b) only', '(a), (b), (c) and (d)', '(a), (b) and (c) only', '(a) and (c) only'],
      3,
      '(A) is ethene (CH₂=CH₂). Ethene does not show geometrical isomerism because each doubly bonded carbon carries two identical H atoms. Statements (a), (b), and (c) are correct.'
    ),
    mcq(
      ID,
      2,
      'In the above sequence (CH₃CH₂Cl → A → B → C → D → E), the incorrect statement about (C) is',
      [
        'It is more acidic than ethene',
        'It liberates H₂ gas on reaction with sodium',
        'A gem dibromide is formed on reaction of (C) with excess of HBr',
        'It does not decolorise bromine-CCl₄ solution',
      ],
      4,
      '(C) is acetylene (CH≡CH), which readily adds bromine across its triple bond to form 1,1,2,2-tetrabromoethane, thereby decolorising reddish-brown Br₂/CCl₄.'
    ),
    mcq(
      ID,
      3,
      'In the above sequence (where D is benzene and E is benzophenone, C₆H₅–CO–C₆H₅), the number of σ and π bonds present in compound (E) respectively are',
      ['22 and 6', '23 and 6', '25 and 7', '14 and 4'],
      3,
      'Benzophenone (C₁₃H₁₀O) has two phenyl rings (each 6 C–C σ + 5 C–H σ + 3 π) plus two ring–carbonyl C–C σ bonds and one C=O (1 σ + 1 π): total 25 σ bonds and 7 π bonds.'
    ),
    mcq(
      ID,
      4,
      'An organic compound (A) of molecular formula C₆H₁₂Br₂ on reaction with zinc dust gives alkene (B). (B) on reductive ozonolysis gives (C) and (D). (D) can also be obtained by heating methane and O₂ in presence of Mo₂O₃. (B) on heating with acidified KMnO₄ gives 2-methylbutanoic acid, while (B) with dilute H₂SO₄ gives (E) as major product. Structure of compound (C) is',
      [
        'CH₃–CH(CH₃)–CH₂–CHO (3-Methylbutanal)',
        'CH₃–CH₂–CH(CH₃)–CHO (2-Methylbutanal)',
        'CH₃–CH₂–CO–CH₂–CH₃ (Pentan-3-one)',
        'CH₃–CO–CH₂–CH₃ (Butan-2-one)',
      ],
      2,
      'Since (D) is HCHO (from CH₄ + O₂/Mo₂O₃) and oxidative cleavage gives 2-methylbutanoic acid, alkene (B) is 3-methylpent-1-ene (CH₃CH₂CH(CH₃)CH=CH₂). Its reductive ozonolysis yields 2-methylbutanal (C) and HCHO (D).'
    ),
    mcq(
      ID,
      5,
      'In the above problem (hydration of 3-methylpent-1-ene, B, with dilute H₂SO₄), compound (E) as major product will be',
      [
        '3-Methylpentan-1-ol',
        '3-Methylpentan-3-ol',
        '2-Methylpentan-2-ol',
        '3-Methylpentan-2-ol',
      ],
      2,
      'Protonation of 3-methylpent-1-ene gives a 2° carbocation that undergoes a 1,2-hydride shift to form the more stable 3° carbocation, yielding 3-methylpentan-3-ol as the major alcohol (E).'
    ),
    mcq(
      ID,
      6,
      'Which of the following compounds on reductive ozonolysis will give compound (D) (methanal, HCHO)?',
      [
        '2-Methylbut-2-ene',
        '3-Methylbut-1-ene',
        'Pent-2-ene',
        '2,3-Dimethylbut-2-ene',
      ],
      2,
      'Only a terminal alkene (=CH₂) gives HCHO on reductive ozonolysis. 3-Methylbut-1-ene ((CH₃)₂CH–CH=CH₂) yields 2-methylpropanal + HCHO.'
    ),
    mcq(
      ID,
      7,
      'In the above problem (where C₆H₁₂Br₂ + Zn → 3-methylpent-1-ene), the structure of vicinal dibromide (A) is',
      [
        '2,3-Dibromo-2-methylpentane',
        '1,2-Dibromo-2-ethylbutane',
        '1,2-Dibromo-3-methylpentane',
        '1,3-Dibromo-2-methylpentane',
      ],
      3,
      'Dehalogenation of 1,2-dibromo-3-methylpentane (CH₃CH₂CH(CH₃)CH(Br)CH₂Br) with Zn dust removes the vicinal Br atoms to form 3-methylpent-1-ene (B).'
    ),
    mcq(
      ID,
      8,
      'Consider the reaction sequence: A + NaOH —(CaO, Δ)→ Benzene; Benzene + CH₃CH₂CH₂Cl (anh. AlCl₃) → B (Major); Benzene + 3Cl₂ (UV, 500 K) → C. Compound (A) will be',
      [
        'Benzaldehyde (C₆H₅CHO)',
        'Benzyl alcohol (C₆H₅CH₂OH)',
        'Sodium benzoate (C₆H₅COONa)',
        'Sodium phenoxide (C₆H₅ONa)',
      ],
      3,
      'Soda-lime decarboxylation of sodium benzoate (C₆H₅COONa) with NaOH + CaO on heating yields benzene.'
    ),
    mcq(
      ID,
      9,
      'In the above sequence (Benzene + n-propyl chloride/anh. AlCl₃ → B; Benzene + 3Cl₂/UV 500 K → C), compounds (B) and (C) respectively are',
      [
        'Cumene (isopropylbenzene) and hexachlorobenzene (C₆Cl₆)',
        'n-Propylbenzene and hexachlorobenzene (C₆Cl₆)',
        'Cumene (isopropylbenzene) and gammaxane (hexachlorocyclohexane, C₆H₆Cl₆)',
        'n-Propylbenzene and gammaxane (hexachlorocyclohexane, C₆H₆Cl₆)',
      ],
      3,
      'n-Propyl cation rearranges to isopropyl cation in Friedel-Crafts alkylation giving cumene (B); photochemical chlorination of benzene in UV at 500 K gives addition product gammaxane/BHC (C₆H₆Cl₆) (C).'
    ),
    mcq(
      ID,
      10,
      'Out of the given six species—(i) cyclopropenyl cation, (ii) pyrrole, (iii) cyclopentadienyl anion, (iv) benzene, (v) tropylium cation, (vi) cyclopentadienyl cation—how many are aromatic in nature?',
      ['5', '6', '4', '3'],
      1,
      'Species (i) 2π, (ii) 6π, (iii) 6π, (iv) 6π, and (v) 6π are cyclic, planar, conjugated with (4n+2)π electrons (aromatic). Only (vi) has 4π electrons (antiaromatic). Thus 5 are aromatic.'
    ),
    mcq(
      ID,
      11,
      'Antiaromatic species among the following is',
      ['Benzene', 'Furan', 'Cyclobutadiene', 'Cyclohexa-1,3-diene'],
      3,
      'Cyclobutadiene is a cyclic, planar, conjugated 4n π (4π) system and is antiaromatic in nature.'
    ),
    mcq(
      ID,
      12,
      'The pair of species which are both meta directing in nature towards electrophilic substitution reaction is',
      ['–COR and –NHCOCH₃', '–COOH and –OCH₃', '–SO₃H and –CHO', '–CN and –NHR'],
      3,
      '–SO₃H and –CHO are both deactivating meta-directing groups, whereas –NHCOCH₃, –OCH₃, and –NHR are ortho/para-directing.'
    ),

    // SECTION-IV: NEET PYQs (1988–2026)
    ...chem13Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc13Module,
  ],
};
