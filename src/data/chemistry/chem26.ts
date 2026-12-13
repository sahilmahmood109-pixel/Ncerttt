import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem26Pyqs } from '../pyq/chem26Pyq';
import { sc26Module } from '../sahilChemistry/sc26';

const ID = 'chem-ch26';

export const chem26: ChapterMeta = {
  id: ID,
  code: '26',
  title: 'Aldehydes, Ketones and Carboxylic Acids',
  shortTitle: 'Aldehydes & Ketones',
  classLevel: 'Class XII',
  subject: 'chemistry',
  maxMarks: 796,
  questions: [
    // SECTION-I: NCERT Liners (1-39)
    tf(ID, 1, 'Addition of water to ethyne in the presence of H₂SO₄ and HgSO₄ gives ethanol.', false, 'NCERT-XII, Pg. 362'),
    tf(ID, 2, 'In Rosenmund reduction acid chloride is converted to aldehyde.', true, 'NCERT-XII, Pg. 362'),
    tf(ID, 3, 'Nitriles are reduced to corresponding imine with stannous chloride in presence of hydrochloric acid.', true, 'NCERT-XII, Pg. 362'),
    tf(ID, 4, 'Esters are reduced to ketones with DIBAL-H.', false, 'NCERT-XII, Pg. 362'),
    tf(ID, 5, 'Toluene on reaction with CrO₂Cl₂ followed by hydrolysis gives benzaldehyde.', true, 'NCERT-XII, Pg. 362'),
    tf(ID, 6, 'Toluene is converted to benzylidene diacetate on treating with CrO₃ in acetic anhydride.', true, 'NCERT-XII, Pg. 363'),
    tf(ID, 7, 'Benzal chloride on reaction with H₂O at 100°C gives benzyl alcohol.', false, 'NCERT-XII, Pg. 363'),
    tf(ID, 8, 'In Gattermann-Koch reaction the reagents used are CO and HCl in presence of anhydrous AlCl₃ and CuCl.', true, 'NCERT-XII, Pg. 363'),
    tf(ID, 9, 'Benzoyl chloride on reaction with dimethylcadmium gives benzophenone as major product.', false, 'NCERT-XII, Pg. 363'),
    tf(ID, 10, 'Alkyl nitrile on reaction with Grignard reagent followed by hydrolysis yields ketone.', true, 'NCERT-XII, Pg. 364'),
    tf(ID, 11, 'Methanal is a gas at room temperature but ethanal is a volatile liquid.', true, 'NCERT-XII, Pg. 365'),
    tf(ID, 12, 'Boiling points of aldehydes and ketones are lower than hydrocarbons and ethers of comparable molecular masses.', false, 'NCERT-XII, Pg. 365'),
    tf(ID, 13, 'Propanone is miscible with water in all proportions.', true, 'NCERT-XII, Pg. 365'),
    tf(ID, 14, 'HCN addition to a carbonyl compound is catalysed by a base.', true, 'NCERT-XII, Pg. 367'),
    tf(ID, 15, 'Product obtained by the reaction of NaHSO₃ with acetaldehyde is insoluble in water.', false, 'NCERT-XII, Pg. 367'),
    tf(ID, 16, 'Hemiacetal is obtained on reaction of an aldehyde with one equivalent of monohydric alcohol in presence of dry HCl.', true, 'NCERT-XII, Pg. 367'),
    tf(ID, 17, 'Addition of ammonia and its derivatives (H₂N–Z) to an aldehyde is catalysed by acid.', true, 'NCERT-XII, Pg. 368'),
    tf(ID, 18, 'Butanal is converted to butanoic acid by Tollens\' reagent.', true, 'NCERT-XII, Pg. 369'),
    tf(ID, 19, 'Fehling solution A is alkaline sodium potassium tartrate.', false, 'NCERT-XII, Pg. 369'),
    tf(ID, 20, 'Benzaldehyde does not respond to Tollens\' test.', false, 'NCERT-XII, Pg. 369'),
    tf(ID, 21, 'sec-Butanol gives positive iodoform test.', true, 'NCERT-XII, Pg. 370'),
    tf(ID, 22, 'Acetophenone on reaction with chromic acid gives benzoic acid as major product.', true, 'NCERT-XII, Pg. 371'),
    tf(ID, 23, 'But-2-enal can be prepared by heating ethanal with dilute NaOH solution.', true, 'NCERT-XII, Pg. 371'),
    tf(ID, 24, 'Propanone when heated with Ba(OH)₂ forms intermediate product 4-hydroxy-3-methylpentan-2-one.', false, 'NCERT-XII, Pg. 371'),
    tf(ID, 25, 'Benzaldehyde undergoes disproportionation reaction when heated with concentrated alkali.', true, 'NCERT-XII, Pg. 372'),
    tf(ID, 26, 'Benzaldehyde on nitration gives p-nitrobenzaldehyde as major product.', false, 'NCERT-XII, Pg. 373'),
    tf(ID, 27, '1-Decanol is oxidized to decanal in presence of Jones reagent.', false, 'NCERT-XII, Pg. 375'),
    tf(ID, 28, 'Common name of pentanedioic acid is adipic acid.', false, 'NCERT-XII, Pg. 374'),
    tf(ID, 29, 'Benzamide on acidic hydrolysis gives benzoic acid.', true, 'NCERT-XII, Pg. 376'),
    tf(ID, 30, 'Benzyl magnesium bromide on reaction with dry ice followed by acidification gives phenyl acetic acid.', true, 'NCERT-XII, Pg. 376'),
    tf(ID, 31, 'Most carboxylic acids exist as dimer in aprotic solvents.', true, 'NCERT-XII, Pg. 379'),
    tf(ID, 32, 'Phenol does not evolve CO₂ on treatment with NaHCO₃.', true, 'NCERT-XII, Pg. 379'),
    tf(ID, 33, 'FCH₂COOH is a stronger acid than NO₂CH₂COOH.', false, 'NCERT-XII, Pg. 381'),
    tf(ID, 34, 'pKa of benzoic acid is greater than 4-methoxybenzoic acid.', false, 'NCERT-XII, Pg. 381'),
    tf(ID, 35, 'Acetamide is obtained by heating ammonium acetate.', true, 'NCERT-XII, Pg. 382'),
    tf(ID, 36, 'Phthalamide on strong heating gives phthalimide.', true, 'NCERT-XII, Pg. 383'),
    tf(ID, 37, 'Sodium butanoate when heated with soda lime gives n-butane as major product.', false, 'NCERT-XII, Pg. 383'),
    tf(ID, 38, 'α-Chloroacetic acid can be prepared by Hell–Volhard–Zelinsky reaction.', true, 'NCERT-XII, Pg. 383'),
    tf(ID, 39, 'm-Bromobenzoic acid is obtained by reacting benzoic acid and Br₂ in presence of FeBr₃.', true, 'NCERT-XII, Pg. 384'),

    // SECTION-II: Assertion-Reason (1-10)
    ar(ID, 1, 'In acetaldehyde, carbonyl carbon behaves as an electrophilic centre and carbonyl oxygen as a nucleophilic centre.', 'The carbon–oxygen bond is polarised due to higher electronegativity of oxygen relative to carbon.', 1),
    ar(ID, 2, 'Electronically, ketones are less reactive than aldehydes.', 'The alkyl groups reduce the electrophilicity of carbonyl carbon of ketone more effectively than in aldehydes.', 1),
    ar(ID, 3, 'Benzaldehyde is more reactive than propanal in nucleophilic addition reaction.', 'Carbonyl carbon of benzaldehyde is more electrophilic than carbonyl carbon of propanal.', 4),
    ar(ID, 4, 'In acetaldehyde, α-hydrogen is acidic in nature.', 'Conjugate base of acetaldehyde is stabilised by resonance.', 1),
    ar(ID, 5, 'Carboxylic acids are higher boiling liquids than ketones of comparable molecular masses.', 'Carboxylic acids are extensively associated through intermolecular hydrogen bonding.', 1),
    ar(ID, 6, 'Cinnamaldehyde does not reduce Tollens\' reagent.', 'Cinnamaldehyde is prepared by heating acetophenone and benzaldehyde in presence of dilute alkali.', 4),
    ar(ID, 7, 'Benzoic acid on reaction with sodium bicarbonate evolves carbon dioxide gas.', 'This reaction is used to detect the presence of carboxyl group in benzoic acid.', 2),
    ar(ID, 8, 'Lower the value of equilibrium constant (Ka) stronger is the acid.', 'Higher the value of pKa, stronger is the acid.', 4),
    ar(ID, 9, 'Conjugate base of phenol is less stable than conjugate base of benzoic acid.', 'Conjugate base of phenol is not stabilised by resonance.', 3),
    ar(ID, 10, 'pKa of acrylic acid is less than propanoic acid.', 'Electronegativity of sp² carbon attached with carboxyl group is more than that of sp³ carbon attached with carboxyl group.', 1),

    // SECTION-III: Check Your Understanding (1-12)
    mcq(
      ID,
      1,
      'Consider the reaction sequence: Ph–CH(Br)–CH₃ —(aq. KOH)→ A (major) —(CrO₃)→ B —(KMnO₄/KOH)→ C —(H₃O⁺)→ D —(SOCl₂)→ E —(H₂/Pd-BaSO₄)→ F —(NH₂–NH–CO–NH₂)→ G. Product B in the given reaction sequence is',
      [
        'Benzaldehyde (Ph–CHO)',
        'Styrene (Ph–CH=CH₂)',
        'Acetophenone (Ph–CO–CH₃)',
        '2-Phenylacetaldehyde (Ph–CH₂–CHO)',
      ],
      3,
      'Ph–CH(Br)CH₃ + aq. KOH gives 1-phenylethanol, Ph–CH(OH)CH₃ (A). Oxidation with CrO₃ yields acetophenone, Ph–CO–CH₃ (B).'
    ),
    mcq(
      ID,
      2,
      'In the above sequence (where D is benzoic acid, Ph–COOH), the incorrect statement about (D) is',
      [
        'It liberates CO₂ on reaction with NaHCO₃',
        'It does not undergo Friedel-Crafts reaction',
        'It forms acetal on reaction with ethylene glycol in presence of dry HCl',
        'It gives benzyl alcohol on reaction with B₂H₆ followed by hydrolysis',
      ],
      3,
      'Carboxylic acids do not form acetals/ketals with ethylene glycol in dry HCl (aldehydes and ketones do). Statements (1), (2), and (4) are true for benzoic acid.'
    ),
    mcq(
      ID,
      3,
      'In the above sequence (D = PhCOOH → E = PhCOCl —(H₂/Pd-BaSO₄)→ F), product (F) is',
      ['Benzyl alcohol', 'Toluene', 'Benzaldehyde', 'Cyclohexanecarbaldehyde'],
      3,
      'Rosenmund reduction of benzoyl chloride (PhCOCl, E) with H₂ over Pd/BaSO₄ yields benzaldehyde (PhCHO, F).'
    ),
    mcq(
      ID,
      4,
      'In the above sequence (F = PhCHO + semicarbazide NH₂–NH–CO–NH₂ → G), structure of product (G) is',
      [
        'Ph–CH=N–NH–CO–NH₂',
        'Ph–CH=N–CO–NH–NH₂',
        'Ph–CH₂–NH–NH–CO–NH₂',
        'Ph–CH₂–NH–CO–NH–NH₂',
      ],
      1,
      'Condensation occurs via the more nucleophilic hydrazine-end –NH₂ (not the amide –NH₂ whose lone pair is delocalised with C=O), forming benzaldehyde semicarbazone: Ph–CH=N–NH–CO–NH₂.'
    ),
    mcq(
      ID,
      5,
      'Hydrocarbon (X) C₆H₁₂ on reductive ozonolysis gives (A) and (B). (A) + I₂/aq. NaOH then H₃O⁺ gives yellow ppt (C, CHI₃) and acid (D). (D) + LiAlH₄/H₃O⁺ gives (E). Dehydration of (E) gives alkene (F), which on hydrogenation gives isobutane. (B) + acetaldehyde/dil. NaOH/Δ gives acrolein. Compound (E) is',
      [
        '(CH₃)₂CH–CH₂OH (2-Methylpropan-1-ol)',
        '(CH₃)₃C–OH (2-Methylpropan-2-ol)',
        'CH₃CH₂CH₂CH₂OH (Butan-1-ol)',
        'CH₃CH₂CH(OH)CH₃ (Butan-2-ol)',
      ],
      1,
      '(B) is HCHO (HCHO + CH₃CHO → CH₂=CH–CHO, acrolein). (A) is 3-methylbutan-2-one ((CH₃)₂CH–CO–CH₃). Iodoform reaction gives isobutyric acid (CH₃)₂CHCOOH (D), whose LiAlH₄ reduction yields 2-methylpropan-1-ol, (CH₃)₂CH–CH₂OH (E).'
    ),
    mcq(
      ID,
      6,
      'In the above problem, structure of hydrocarbon (X) (C₆H₁₂) will be',
      [
        '3-Methylpent-1-ene',
        '4-Methylpent-2-ene',
        '2,3-Dimethylbut-1-ene ((CH₃)₂CH–C(CH₃)=CH₂)',
        'Hex-2-ene',
      ],
      3,
      'Combining ozonolysis products (CH₃)₂CH–CO–CH₃ (A) and H₂C=O (B) gives (X) = 2,3-dimethylbut-1-ene, (CH₃)₂CH–C(CH₃)=CH₂.'
    ),
    mcq(
      ID,
      7,
      'Number of σ bonds and π bonds present in acrolein (CH₂=CH–CHO) respectively are',
      ['7 and 2', '9 and 2', '9 and 1', '7 and 1'],
      1,
      'Acrolein (CH₂=CH–CH=O) has 2 C–C σ + 1 C–O σ + 4 C–H σ = 7 σ bonds, and 1 C=C π + 1 C=O π = 2 π bonds.'
    ),
    mcq(
      ID,
      8,
      'Number of enolisable α-hydrogen atom(s) present in compound (A) (3-methylbutan-2-one, (CH₃)₂CH–CO–CH₃) is',
      ['6', '4', '3', '1'],
      2,
      'In (CH₃)₂CH–CO–CH₃, there is 1 α-H on the –CH(CH₃)₂ carbon and 3 α-H on the –CH₃ carbon = 4 enolisable α-hydrogens.'
    ),
    mcq(
      ID,
      9,
      'Consider the sequence: CH₃CH₂–OH —(HBr)→ A —(KCN)→ B —(i. DIBAL-H, ii. H₂O)→ C —(C₆H₅CHO, dil. NaOH, Δ)→ D. Incorrect statement about C is',
      [
        'It reduces Fehling\'s solution',
        'It does not give haloform reaction',
        'It gives positive test with 2,4-DNP',
        'It undergoes disproportionation reaction in alkaline medium',
      ],
      4,
      '(C) is propanal (CH₃CH₂CHO). Because propanal possesses α-hydrogens, it undergoes aldol condensation—not Cannizzaro disproportionation—in alkaline medium.'
    ),
    mcq(
      ID,
      10,
      'In the above sequence (propanal C + C₆H₅CHO + dil. NaOH, Δ → D), structure of compound D is',
      [
        'CH₃–CH=C(Ph)–CHO',
        'Ph–CH=C(CH₃)–CHO',
        'C₆H₅–CH=CH–CH₂–CHO',
        'Ph–CH₂–CH(CH₃)–CHO',
      ],
      2,
      'Cross-aldol condensation between benzaldehyde (no α-H) and propanal (2 α-H at C-2) yields 2-methyl-3-phenylprop-2-enal: Ph–CH=C(CH₃)–CHO.'
    ),
    mcq(
      ID,
      11,
      'An organic compound (X) C₉H₁₀O forms 2,4-DNP derivative, reduces Tollens\' reagent but not Fehling\'s solution. (X) + Zn-Hg/conc. HCl gives (Y), while vigorous oxidation of (X) gives 1,4-benzenedicarboxylic acid. Compound (Y) is',
      [
        'p-Tolylmethanol (4-Methylbenzyl alcohol)',
        '1-Ethyl-4-methylbenzene (p-Ethyltoluene)',
        '4-Methylstyrene',
        '1-(4-Methylphenyl)ethanol',
      ],
      2,
      'Since (X) is a 1,4-disubstituted aromatic aldehyde (reduces Tollens\' but not Fehling\'s) of formula C₉H₁₀O, (X) is 4-ethylbenzaldehyde. Clemmensen reduction (Zn-Hg/HCl) converts –CHO to –CH₃, giving 1-ethyl-4-methylbenzene (Y).'
    ),
    mcq(
      ID,
      12,
      'In the above problem, structure of compound (X) (C₉H₁₀O) is',
      [
        '2-Ethylbenzaldehyde',
        '4-Methylacetophenone',
        '2-Methylacetophenone',
        '4-Ethylbenzaldehyde',
      ],
      4,
      '(X) must be an aromatic aldehyde (reduces Tollens\' but not Fehling\'s) with para substituents (gives terephthalic / 1,4-benzenedicarboxylic acid on vigorous oxidation), hence 4-ethylbenzaldehyde.'
    ),

    // SECTION-IV: NEET PYQs (1988–2026)
    ...chem26Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc26Module,
  ],
};
