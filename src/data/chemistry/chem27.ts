import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem27Pyqs } from '../pyq/chem27Pyq';
import { sc27Module } from '../sahilChemistry/sc27';

const ID = 'chem-ch27';

export const chem27: ChapterMeta = {
  id: ID,
  code: '27',
  title: 'Amines',
  shortTitle: 'Amines',
  classLevel: 'Class XII',
  subject: 'chemistry',
  maxMarks: 480,
  questions: [
    // SECTION-I: NCERT Liners (1-24)
    tf(ID, 1, 'Adrenaline and ephedrine contain secondary amino group.', true, 'NCERT-XII, Pg. 389'),
    tf(ID, 2, 'Nitro compounds are reduced to amines by passing hydrogen gas in the presence of finely divided nickel catalyst.', true, 'NCERT-XII, Pg. 392'),
    tf(ID, 3, 'The order of reactivity of halides with amines is RI > RBr > RCl.', true, 'NCERT-XII, Pg. 393'),
    tf(ID, 4, 'Gabriel synthesis is used for the preparation of primary and secondary amines.', false, 'NCERT-XII, Pg. 394'),
    tf(ID, 5, 'In Hoffmann bromamide degradation reaction a primary amine is converted to amide.', false, 'NCERT-XII, Pg. 394'),
    tf(ID, 6, 'Primary and secondary amines are engaged in intermolecular association due to hydrogen bonding.', true, 'NCERT-XII, Pg. 395'),
    tf(ID, 7, 'Order of boiling points of isomeric amines is : Secondary > Primary > Tertiary.', false, 'NCERT-XII, Pg. 396'),
    tf(ID, 8, 'Amines are Lewis bases.', true, 'NCERT-XII, Pg. 397'),
    tf(ID, 9, 'Larger is the value of pKb, stronger is the base.', false, 'NCERT-XII, Pg. 397'),
    tf(ID, 10, 'Aliphatic amines are stronger bases than ammonia.', true, 'NCERT-XII, Pg. 397'),
    tf(ID, 11, 'Trimethyl amine is stronger base than methyl amine in aqueous medium.', false, 'NCERT-XII, Pg. 399'),
    tf(ID, 12, 'Primary and tertiary amines react with acid chlorides by nucleophilic substitution reaction.', false, 'NCERT-XII, Pg. 400'),
    tf(ID, 13, 'In carbylamine reaction, primary amine is converted to isocyanide.', true, 'NCERT-XII, Pg. 401'),
    tf(ID, 14, 'Nitrous acid is prepared by the reaction of mineral acid and sodium nitrite.', true, 'NCERT-XII, Pg. 401'),
    tf(ID, 15, 'Secondary and tertiary amines do not react with benzene sulphonyl chloride.', false, 'NCERT-XII, Pg. 401'),
    tf(ID, 16, '–NHCOCH₃ group of acetanilide is meta directing towards electrophilic substitution reaction.', false, 'NCERT-XII, Pg. 402'),
    tf(ID, 17, 'Direct nitration of aniline gives significant amount of meta nitroaniline.', true, 'NCERT-XII, Pg. 403'),
    tf(ID, 18, 'p-Aminobenzene sulphonic acid is commonly known as sulphanilic acid.', true, 'NCERT-XII, Pg. 403'),
    tf(ID, 19, 'Benzenediazonium chloride is a colourless crystalline solid.', true, 'NCERT-XII, Pg. 405'),
    tf(ID, 20, 'The yield in Gattermann reaction is found to be better than Sandmeyer reaction.', false, 'NCERT-XII, Pg. 405'),
    tf(ID, 21, 'Benzenediazonium chloride solution on reaction with KI gives iodobenzene.', true, 'NCERT-XII, Pg. 405'),
    tf(ID, 22, 'Diazonium fluoroborate when heated with NaNO₂ in presence of copper gives 4-fluoronitrobenzene.', false, 'NCERT-XII, Pg. 405'),
    tf(ID, 23, 'p-Aminoazobenzene is an orange dye.', false, 'NCERT-XII, Pg. 406'),
    tf(ID, 24, 'Benzenediazonium chloride on reaction with ethanol gives benzene as major product.', true, 'NCERT-XII, Pg. 406'),

    // SECTION-II: Assertion-Reason (1-10)
    ar(ID, 1, '(CH₃)₃N is a simple amine.', 'CH₃–N(C₂H₅)–CD₃ is a quaternary amine.', 3),
    ar(ID, 2, 'Reduction of nitrobenzene using Fe and HCl is preferred over Sn and HCl.', 'With Fe, only small amount of HCl is required to initiate the reaction as FeCl₂ formed gets hydrolysed to release hydrochloric acid.', 1),
    ar(ID, 3, 'Benzyl halide on reaction with an ethanolic solution of ammonia undergoes nucleophilic substitution reaction.', 'Carbon–halogen bond in benzyl halide is easily cleaved by a nucleophile.', 1),
    ar(ID, 4, 'Aromatic primary amines cannot be prepared by Gabriel\'s phthalimide synthesis.', 'Aryl halides do not undergo nucleophilic substitution with anion formed by phthalimide.', 1),
    ar(ID, 5, 'Freshly synthesised aniline is a colourless liquid.', 'It develops dark colour on storage.', 2),
    ar(ID, 6, 'Aniline is more stable than anilinium ion.', 'Greater the number of resonating structures, greater is the stability of a compound.', 1),
    ar(ID, 7, 'Primary aliphatic amines react with nitrous acid and liberate nitrogen gas quantitatively.', 'Quantitative evolution of nitrogen is used in estimation of amino acids.', 2),
    ar(ID, 8, 'N-Ethylbenzenesulphonamide is soluble in dil. NaOH.', 'The hydrogen attached to nitrogen in sulphonamide is strongly acidic in nature.', 1),
    ar(ID, 9, 'Aniline is ortho/para directing in nature.', 'Anilinium ion is meta directing.', 2),
    ar(ID, 10, 'Aniline does not undergo Friedel-Crafts reaction.', 'Aniline forms salt with anhydrous aluminium chloride.', 1),

    // SECTION-III: Check Your Understanding (1-10)
    mcq(
      ID,
      1,
      'Consider the reaction sequence: Benzoic acid (C₆H₅COOH) —(i. NH₃, ii. Δ)→ A —(Br₂/KOH)→ B —(Br₂/Water)→ C —(NaNO₂/HCl, 0–5°C)→ D —(H₃PO₂/H₂O)→ E. Product (B) in the given reaction sequence is',
      [
        'Benzylamine (C₆H₅CH₂NH₂)',
        'Bromobenzene (C₆H₅Br)',
        'Aniline (C₆H₅NH₂)',
        'Benzoyl bromide (C₆H₅COBr)',
      ],
      3,
      'C₆H₅COOH + NH₃/Δ gives benzamide (A, C₆H₅CONH₂). Hoffmann bromamide degradation (Br₂/KOH) converts A into aniline (B, C₆H₅NH₂).'
    ),
    mcq(
      ID,
      2,
      'Consider the following statements about compound B (aniline):\n(a) It is soluble in aqueous HCl solution\n(b) It is more basic than pyridine\n(c) It gives foul smelling substance on reaction with chloroform and ethanolic potassium hydroxide\nThe correct statements are',
      ['a and b only', 'b and c only', 'a, b and c', 'a and c only'],
      4,
      'Aniline forms water-soluble anilinium chloride in HCl (a) and gives foul-smelling phenyl isocyanide in the carbylamine test (c). It is LESS basic than pyridine because its lone pair is delocalised into the benzene ring, so (b) is false.'
    ),
    mcq(
      ID,
      3,
      'In the above sequence (Aniline B —(Br₂/H₂O)→ C —(NaNO₂/HCl, 0–5°C)→ D —(H₃PO₂/H₂O)→ E), product (E) will be',
      ['4-Bromophenol', '2-Bromo-4-chlorophenol', '1,3,5-Tribromobenzene', 'Bromobenzene'],
      3,
      'Aniline + Br₂/H₂O gives 2,4,6-tribromoaniline (C), diazotisation gives 2,4,6-tribromobenzenediazonium chloride (D), and reduction with H₃PO₂/H₂O replaces –N₂⁺Cl⁻ with –H to give 1,3,5-tribromobenzene (E).'
    ),
    mcq(
      ID,
      4,
      'Consider the following statements about compound (A) (benzamide, C₆H₅CONH₂):\n(a) It gives benzonitrile on reaction with P₂O₅\n(b) It is reduced to benzylamine by LiAlH₄\n(c) It undergoes hydrolysis faster in alkaline medium than benzoyl chloride\nThe incorrect statement(s) is/are',
      ['b and c only', 'c only', 'a and c only', 'a, b and c'],
      2,
      'Because Cl⁻ is a much better leaving group than NH₂⁻, benzoyl chloride hydrolyses much faster than benzamide. Hence only statement (c) is incorrect.'
    ),
    mcq(
      ID,
      5,
      'Aromatic compound (A) C₈H₈N₂O₂ on strong heating gives (B) with evolution of NH₃. (B) + ethanolic KOH gives (C), which with allyl bromide gives (D). Alkaline hydrolysis of (D) yields amine (E) and salt (F). Acidification of (F) gives (G) which forms a cyclic anhydride on heating. Structure of compound (G) is',
      [
        '4-(Carboxymethyl)benzoic acid',
        '2-(Carboxymethyl)benzoic acid',
        'Isophthalic acid (Benzene-1,3-dicarboxylic acid)',
        'Phthalic acid (Benzene-1,2-dicarboxylic acid)',
      ],
      4,
      'This is the Gabriel phthalimide synthesis: phthalamide (A) —(Δ)→ phthalimide (B) → potassium phthalimide (C) → N-allylphthalimide (D) → allylamine (E) + sodium phthalate (F) → phthalic acid (G), which forms phthalic anhydride on heating.'
    ),
    mcq(
      ID,
      6,
      'In the above Gabriel phthalimide synthesis problem, identify compound (B)',
      [
        'Isoindoline',
        'Phthalimide',
        '4-Hydroxybenzamide',
        '4-Aminophenol',
      ],
      2,
      'Strong heating of phthalamide (A, C₈H₈N₂O₂) eliminates NH₃ to form cyclic phthalimide (B).'
    ),
    mcq(
      ID,
      7,
      'Consider the following statements about amine (E) (allylamine, CH₂=CH–CH₂–NH₂):\n(a) It forms allyl alcohol on reaction with nitrous acid\n(b) It forms sulphonamide on reaction with Hinsberg\'s reagent which is insoluble in aqueous alkali\n(c) It does not react with benzoyl chloride\nThe correct statement(s) is/are',
      ['a only', 'a and b only', 'b and c only', 'a, b and c'],
      1,
      'As a primary aliphatic amine, allylamine reacts with HNO₂ to give allyl alcohol + N₂ (a is true). Its Hinsberg sulphonamide has an acidic N–H and IS soluble in alkali (b false), and it readily reacts with benzoyl chloride (c false).'
    ),
    mcq(
      ID,
      8,
      'Which among the following compounds has highest pKb (weakest base)?',
      ['N,N-Dimethylaniline', 'Aniline', '4-Nitroaniline (p-Nitroaniline)', '4-Methoxyaniline (p-Anisidine)'],
      3,
      'The strong electron-withdrawing –NO₂ group at the para position decreases electron density on the –NH₂ nitrogen, making 4-nitroaniline the weakest base with the highest pKb.'
    ),
    mcq(
      ID,
      9,
      'Number of resonating structures of aniline and anilinium ion respectively are',
      ['4 and 4', '5 and 4', '5 and 2', '4 and 3'],
      3,
      'Aniline has 5 resonating structures (2 Kekulé + 3 charge-separated involving the N lone pair), whereas anilinium ion (–NH₃⁺ has no lone pair) has only 2 Kekulé resonating structures.'
    ),
    mcq(
      ID,
      10,
      'Correct order of basic strength of the given compounds is:\n(i) N-Methylaniline (C₆H₅–NHCH₃)\n(ii) p-Methoxyaniline (p-CH₃O–C₆H₄–NH₂)\n(iii) p-Methylaniline (p-CH₃–C₆H₄–NH₂)',
      ['(ii) > (iii) > (i)', '(iii) > (ii) > (i)', '(i) > (ii) > (iii)', '(ii) > (i) > (iii)'],
      1,
      'Strong +R effect of p-OCH₃ makes (ii) most basic; p-methylaniline (iii) has hyperconjugation stabilisation making it more basic than N-methylaniline (i) in aqueous phase: (ii) > (iii) > (i).'
    ),

    // SECTION-IV: NEET PYQs (1988–2026)
    ...chem27Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc27Module,
  ],
};
