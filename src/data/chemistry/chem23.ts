import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem23Pyqs } from '../pyq/chem23Pyq';
import { sc23Module } from '../sahilChemistry/sc23';

const ID = 'chem-ch23';

export const chem23: ChapterMeta = {
  id: ID,
  code: '23',
  title: 'Coordination Compounds',
  shortTitle: 'Coordination Comp.',
  classLevel: 'Class XII',
  subject: 'chemistry',
  maxMarks: 680,
  questions: [
    // SECTION-I: NCERT Liners (1-34)
    tf(ID, 1, 'Carnallite (KCl·MgCl₂·6H₂O) is an example of double salt.', true, 'NCERT-XII, Pg. 246'),
    tf(ID, 2, 'In aqueous solution K₄[Fe(CN)₆] dissociates into K⁺, Fe²⁺ and CN⁻ ions.', false, 'NCERT-XII, Pg. 246'),
    tf(ID, 3, 'One mole of CoCl₃·5NH₃ on adding excess AgNO₃ gives 3 moles of AgCl.', false, 'NCERT-XII, Pg. 245'),
    tf(ID, 4, 'In [NiCl₂(H₂O)₄], Ni²⁺ acts as a Lewis acid.', true, 'NCERT-XII, Pg. 247'),
    tf(ID, 5, 'SCN⁻ behaves as an ambidentate ligand.', true, 'NCERT-XII, Pg. 247'),
    tf(ID, 6, 'Ethane-1,2-diamine is a chelate ligand.', true, 'NCERT-XII, Pg. 247'),
    tf(ID, 7, 'Coordination number of Fe in [Fe(C₂O₄)₃]³⁻ is three.', false, 'NCERT-XII, Pg. 247'),
    tf(ID, 8, 'Oxidation number of copper in [Cu(CN)₄]³⁻ is +1.', true, 'NCERT-XII, Pg. 248'),
    tf(ID, 9, '[Co(NH₃)₄Cl₂]⁺ is known as heteroleptic complex.', true, 'NCERT-XII, Pg. 248'),
    tf(ID, 10, 'IUPAC name of [NiCl₂(PPh₃)₂] is dichloridobis(triphenylphosphine)nickel(II).', true, 'NCERT-XII, Pg. 249'),
    tf(ID, 11, 'IUPAC name of Hg[Co(SCN)₄] is mercury(I) tetrathiocyanato-S-cobaltate(III).', true, 'NCERT-XII, Pg. 250'),
    tf(ID, 12, 'Tetrahedral complexes having two different types of unidentate ligands coordinated with the central metal ion show geometrical isomerism.', false, 'NCERT-XII, Pg. 252'),
    tf(ID, 13, 'Optical isomers are mirror images that cannot be superimposed on one another.', true, 'NCERT-XII, Pg. 252'),
    tf(ID, 14, 'The magnetic moment of coordination compounds can be measured by the magnetic susceptibility experiments.', true, 'NCERT-XII, Pg. 256'),
    tf(ID, 15, 'Octahedral complex [MX₂L₄] shows cis-trans isomerism.', true, 'NCERT-XII, Pg. 251'),
    tf(ID, 16, '[Co(NH₃)₃(NO₂)₃] has facial and meridional isomers.', true, 'NCERT-XII, Pg. 252'),
    tf(ID, 17, '[Co(NH₃)₆][Cr(CN)₆] and [Cr(NH₃)₆][Co(CN)₆] are coordination isomers.', true, 'NCERT-XII, Pg. 253'),
    tf(ID, 18, '[Co(NH₃)₆]³⁺ is sp³d² hybridised complex entity.', false, 'NCERT-XII, Pg. 255'),
    tf(ID, 19, '[CoF₆]³⁻ is called spin free complex.', true, 'NCERT-XII, Pg. 255'),
    tf(ID, 20, '[Ni(CN)₄]²⁻ has tetrahedral geometry.', false, 'NCERT-XII, Pg. 256'),
    tf(ID, 21, '[Mn(CN)₆]³⁻ has magnetic moment of four unpaired electrons.', false, 'NCERT-XII, Pg. 256'),
    tf(ID, 22, '[Co(C₂O₄)₃]³⁻ is diamagnetic in nature.', true, 'NCERT-XII, Pg. 256'),
    tf(ID, 23, 'The spin only magnetic moment of [MnBr₄]²⁻ is 1.73 BM.', false, 'NCERT-XII, Pg. 257'),
    tf(ID, 24, 'Valence bond theory does not distinguish between weak and strong ligands.', true, 'NCERT-XII, Pg. 257'),
    tf(ID, 25, 'Valence bond theory successfully explains the colour exhibited by coordination compounds.', false, 'NCERT-XII, Pg. 257'),
    tf(ID, 26, 'The crystal field splitting for octahedral complexes Δ₀, depends upon the field produced by the ligand and charge on the metal ion both.', true, 'NCERT-XII, Pg. 258'),
    tf(ID, 27, 'Ligand field strength: I⁻ < S²⁻ < OH⁻ < edta⁴⁻ < en.', true, 'NCERT-XII, Pg. 258'),
    tf(ID, 28, 'For the same metal, the same ligands and metal-ligand distances, Δ₀ = (4/9) Δₜ.', false, 'NCERT-XII, Pg. 259'),
    tf(ID, 29, 'In tetrahedral coordination entity formation, e orbitals have more energy than t₂ orbitals.', false, 'NCERT-XII, Pg. 259'),
    tf(ID, 30, '[Co(CN)₆]³⁻ is pale yellow colour entity.', true, 'NCERT-XII, Pg. 259'),
    tf(ID, 31, 'Ruby is aluminium oxide (Al₂O₃) containing about 0.5–1% Cr³⁺ ions.', true, 'NCERT-XII, Pg. 260'),
    tf(ID, 32, 'Hardness of water is estimated by titration with Na₂EDTA.', true, 'NCERT-XII, Pg. 262'),
    tf(ID, 33, 'Rhodium complex, [(Ph₃P)₃RhCl], a Wilkinson catalyst, is used for the hydrogenation of alkenes.', true, 'NCERT-XII, Pg. 263'),
    tf(ID, 34, 'Cis-platin inhibits the growth of tumors.', true, 'NCERT-XII, Pg. 263'),

    // SECTION-II: Assertion-Reason (1-5)
    ar(ID, 1, 'NO₂⁻ ion is an ambidentate ligand.', 'It can coordinate either through nitrogen or through oxygen to a central metal atom/ion.', 1),
    ar(ID, 2, '[CoF₆]³⁻ is an outer orbital complex.', 'The complex has octahedral geometry.', 2),
    ar(ID, 3, 'During formation of octahedral complex, d_(x²–y²) and d_(z²) orbitals will be raised in energy relative to the average energy in the spherical crystal field.', 'They are pointed towards the axes and experience more repulsion.', 1),
    ar(ID, 4, 'On heating [Ti(H₂O)₆]Cl₃, it becomes colourless.', 'The complex does not have unpaired electrons.', 3),
    ar(ID, 5, 'cis-[CrCl₂(ox)₂]³⁻ is optically active.', 'The complex does not have plane or centre of symmetry.', 1),

    // SECTION-III: Check Your Understanding (1-10)
    mcq(
      ID,
      1,
      'Complex X of formula Cr(NH₃)₄Cl₂Br exists as two isomers: Isomer (A) with excess AgNO₃ gives a white precipitate readily soluble in dil. aq. NH₃; Isomer (B) with excess AgNO₃ gives a pale yellow precipitate soluble in concentrated NH₃. Isomer (A) is',
      ['[Cr(NH₃)₄ClBr]Cl', '[Cr(NH₃)₄Cl₂]Br', '[Cr(NH₃)₃Cl₂Br]·NH₃', '[Cr(NH₃)Cl₂Br]·3NH₃'],
      1,
      'A white precipitate soluble in dilute aq. NH₃ is AgCl, proving that Cl⁻ is the counter-ion outside the coordination sphere: [Cr(NH₃)₄ClBr]Cl.'
    ),
    mcq(
      ID,
      2,
      'In the above scheme for Cr(NH₃)₄Cl₂Br, Isomer (B) (which gives a pale yellow precipitate soluble in conc. NH₃ with AgNO₃) is',
      ['[Cr(NH₃)₃Cl₂Br]·NH₃', '[Cr(NH₃)Cl₂Br]·3NH₃', '[Cr(NH₃)₄Cl₂]Br', '[Cr(NH₃)₄ClBr]Cl'],
      3,
      'Pale yellow AgBr (soluble in conc. NH₃) confirms Br⁻ is the counter-ion outside the coordination sphere: [Cr(NH₃)₄Cl₂]Br.'
    ),
    mcq(
      ID,
      3,
      'Isomers A ([Cr(NH₃)₄ClBr]Cl) and B ([Cr(NH₃)₄Cl₂]Br) are related as',
      ['Solvate Isomers', 'Ionization Isomers', 'Coordinate Isomers', 'Linkage Isomers'],
      2,
      'A and B have the same molecular formula but yield different ions (Cl⁻ vs Br⁻) in solution, so they are ionization isomers.'
    ),
    mcq(
      ID,
      4,
      'Hybridisation of central metal Cr³⁺ in Isomers (A) and (B) respectively are',
      ['d²sp³ and sp³d²', 'sp³d² and sp³d²', 'sp³d² and d²sp³', 'd²sp³ and d²sp³'],
      4,
      'Cr³⁺ has 3d³ configuration, leaving two inner 3d orbitals vacant regardless of ligand strength; hence both isomers are d²sp³ hybridised.'
    ),
    mcq(
      ID,
      5,
      'For which of the following metal carbonyl complexes is the C–O bond length maximum?',
      ['[Mn(CO)₆]⁺', '[Ni(CO)₄]', '[Cr(CO)₆]', '[V(CO)₆]⁻'],
      4,
      'Greater negative charge on the central metal increases dπ → π*(CO) back-donation, decreasing C–O bond order and maximising C–O bond length in [V(CO)₆]⁻.'
    ),
    mcq(
      ID,
      6,
      'Which among the following is an organometallic species?',
      ['Fe(CO)₅', '[Co(NH₃)₆]Cl₃', 'K₂[PdCl₄]', 'K₃[Fe(C₂O₄)₃]'],
      1,
      'Organometallic compounds contain at least one direct metal–carbon (M–C) bond, as in iron pentacarbonyl, Fe(CO)₅.'
    ),
    mcq(
      ID,
      7,
      'Consider the following statements:\n(a) Hexacarbonylchromium(0) is octahedral in shape\n(b) Octacarbonyldicobalt(0) has a Co–Co bond\n(c) CO is a π-acid ligand\nThe correct statement(s) is/are',
      ['a and b only', 'b and c only', 'a only', 'a, b and c'],
      4,
      'Cr(CO)₆ is octahedral, Co₂(CO)₈ contains a Co–Co bond bridged by two CO ligands, and CO accepts π-electron density into its π* orbital (π-acid ligand). All three are correct.'
    ),
    mcq(
      ID,
      8,
      'Which of the following coordination entities is chiral?',
      ['[Cr(NH₃)₅Br]²⁺', '[Co(en)₃]³⁺', '[Fe(CN)₆]³⁻', 'trans-[CoCl₂(en)₂]⁺'],
      2,
      '[Co(en)₃]³⁺ lacks any plane or centre of symmetry and exists as non-superimposable d and l mirror images (chiral / optically active).'
    ),
    mcq(
      ID,
      9,
      '[Co(NH₃)₄(CN)₂]Br can exhibit',
      [
        'Linkage, solvate and optical isomerism',
        'Linkage, ionization and optical isomerism',
        'Linkage, geometrical and optical isomerism',
        'Linkage, ionization and geometrical isomerism',
      ],
      4,
      'CN⁻ is ambidentate (linkage isomerism), Br⁻ can exchange with CN⁻ (ionization isomerism), and [MA₄B₂] shows cis-trans geometrical isomerism.'
    ),
    mcq(
      ID,
      10,
      'Number of geometrical isomers possible for the square planar complex compound [Pt(NH₃)(py)(NO₂)(Br)] is',
      ['3', '4', '5', '6'],
      1,
      'A square planar complex of type [Mabcd] with four different unidentate ligands has exactly 3 geometrical isomers (fixing one ligand, any of the other 3 can be trans to it).'
    ),

    // SECTION-IV: NEET PYQs (1988–2026)
    ...chem23Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc23Module,
  ],
};
