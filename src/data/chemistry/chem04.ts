import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem04Pyqs } from '../pyq/chem04Pyq';
import { sc04Module } from '../sahilChemistry/sc04';

const ID = 'chem-ch4';

export const chem04: ChapterMeta = {
  id: ID,
  code: '4',
  title: 'Chemical Bonding and Molecular Structure',
  shortTitle: 'Chemical Bonding',
  classLevel: 'Class XI',
  subject: 'chemistry',
  maxMarks: 876,
  questions: [
    // SECTION-I: NCERT Liners (1-28)
    tf(ID, 1, 'According to Kossel, in the periodic table, the highly electronegative halogens and highly electropositive alkali metals are separated by the noble gases.', true, 'NCERT-XI, Pg. 101'),
    tf(ID, 2, 'In carbon dioxide, the total number of lone pair of electrons on both the oxygen atoms and on the carbon atom are 4 and 0 respectively.', true, 'NCERT-XI, Pg. 104'),
    tf(ID, 3, 'Sulphur atom in sulphur dichloride does not have complete octet though it is stable.', false, 'NCERT-XI, Pg. 106'),
    tf(ID, 4, 'Electron gain process is always exothermic while process of ionisation is always endothermic.', false, 'NCERT-XI, Pg. 106'),
    tf(ID, 5, 'In ionic compounds, crystal structure gets stabilised due to the energy released in the formation of lattice enthalpy.', true, 'NCERT-XI, Pg. 106'),
    tf(ID, 6, 'Covalent radius of an atom, is always larger than its van der Waals radius.', false, 'NCERT-XI, Pg. 107'),
    tf(ID, 7, 'Larger the bond dissociation enthalpy, stronger will be the bond in the molecule.', true, 'NCERT-XI, Pg. 108'),
    tf(ID, 8, 'Enthalpy needed to break the two O–H bonds in water molecule is not same.', true, 'NCERT-XI, Pg. 108'),
    tf(ID, 9, 'N₂, CO and NO⁺ have same bond order.', true, 'NCERT-XI, Pg. 109'),
    tf(ID, 10, 'The bond length of two O–O bonds in resonance hybrid of ozone molecule is equal but smaller than both the O–O bond lengths of canonical forms.', false, 'NCERT-XI, Pg. 109'),
    tf(ID, 11, 'Hydrogen molecule is a covalent species in which there is no ionic character.', false, 'NCERT-XI, Pg. 110'),
    tf(ID, 12, 'In the formation of π bond, the atomic orbitals overlap in such a way that their axes and internuclear axis remain perpendicular to each other.', false, 'NCERT-XI, Pg. 120'),
    tf(ID, 13, 'Ethyne is the molecule with equal number of σ and π bonds.', false, 'NCERT-XI, Pg. 124'),
    tf(ID, 14, 'Atomic orbitals of proper symmetry and comparable energies combine to form molecular orbitals.', true, 'NCERT-XI, Pg. 125'),
    tf(ID, 15, 'Li₂ is diamagnetic and exists in vapour phase.', true, 'NCERT-XI, Pg. 130'),
    tf(ID, 16, 'The examples of the molecules showing intra molecular hydrogen bonding are HF molecule, alcohol and water.', false, 'NCERT-XI, Pg. 132'),
    tf(ID, 17, 'Formation of AlCl₄⁻ from AlCl₃ results in change in hybridisation from sp² to sp³.', true, 'NCERT-XI, Pg. 135'),
    tf(ID, 18, 'Nitrogen does not form NCl₅ due to the absence of d orbitals.', true, 'NCERT-XI, Pg. 124'),
    tf(ID, 19, 'Water molecule, has sp³ hybridised oxygen atom with bond angle of 109.5°.', false, 'NCERT-XI, Pg. 122'),
    tf(ID, 20, 'BeCl₂ molecule has hybrid orbitals with 50% s character as well as a linear geometry.', true, 'NCERT-XI, Pg. 121'),
    tf(ID, 21, 'Formal charge on central atom of ozone molecule is zero.', false, 'NCERT-XI, Pg. 105'),
    tf(ID, 22, 'SF₆ and NO are the examples of expanded octet and odd electron molecules respectively.', true, 'NCERT-XI, Pg. 105'),
    tf(ID, 23, 'Lattice enthalpy is a quantitative measure of stability of a compound.', true, 'NCERT-XI, Pg. 107'),
    tf(ID, 24, 'Carbon dioxide has three canonical forms and zero dipole moment.', true, 'NCERT-XI, Pg. 110, 111'),
    tf(ID, 25, '1, 2, 4-Trichlorobenzene is a non-polar molecule.', false, 'NCERT-XI, Pg. 111'),
    tf(ID, 26, 'SF₄ has a folded square shape.', true, 'NCERT-XI, Pg. 116'),
    tf(ID, 27, 'pₓ and pᵧ orbitals have different orientation and this results in zero overlap.', true, 'NCERT-XI, Pg. 119'),
    tf(ID, 28, 'The value of bond enthalpy increases as the bond length of the molecule decreases.', true, 'NCERT-XI, Pg. 118'),

    // SECTION-II: Assertion-Reason (1-12)
    ar(ID, 1, '2p_z orbital of one atom cannot combine with the 2pₓ or 2pᵧ orbital of the another atom.', '2p_z orbital and 2pₓ or 2pᵧ orbitals have different orientation.', 1),
    ar(ID, 2, 'Sigma bond is stronger as compared to the pi bond.', 'Extent of overlapping of orbitals in case of sigma bond is larger than that of pi bond.', 1),
    ar(ID, 3, 'An atomic orbital is monocentric while a molecular orbital is polycentric.', 'An electron in an atomic orbital is influenced by one nucleus whereas in a molecular orbital, it is influenced by two or more nuclei depending upon the number of atoms in a molecule.', 1),
    ar(ID, 4, 'H₂O is a liquid while H₂S is a gas.', 'Small size and high electronegativity of oxygen atom leads to high intermolecular hydrogen bonding.', 1),
    ar(ID, 5, 'CsCl is more ionic than NaCl.', 'Cs⁺ has larger size than Na⁺.', 2),
    ar(ID, 6, 'Generally, the lowest energy structure of a molecule is the one with the smallest formal charges on the atoms.', 'Formal charge helps in the selection of the lowest energy structure.', 2),
    ar(ID, 7, 'The hybrid orbitals are more effective in forming stable bond than pure atomic orbitals.', 'The number of hybrid orbitals is equal to the number of the atomic orbitals that get hybridised.', 2),
    ar(ID, 8, 'H₂O and XeF₄ both have plane of symmetry.', 'H₂O is polar molecule whereas XeF₄ is non-polar molecule.', 2),
    ar(ID, 9, 'Oxygen-oxygen bond lengths in O₃ molecule are intermediate between a double and single bond.', 'O₃ molecule is resonance hybrid of two canonical forms.', 1),
    ar(ID, 10, 'Ionisation potential of Be is more than that of B.', 'The first electron released for Be is from filled s-orbital but that for B is from partially filled p-orbital.', 1),
    ar(ID, 11, 'BF₃ is planar while NH₃ is pyramidal.', 'B in BF₃ is sp² hybridised with no lone pair but N in NH₃ is sp³ hybridized with one lone pair of electron.', 1),
    ar(ID, 12, 'Generally ionic salt does not dissolve in non-polar solvent.', 'In case of a non-polar (covalent) solvent, solvation enthalpy is small and hence not sufficient to overcome lattice enthalpy of the ionic compound.', 1),

    // SECTION-III: Check Your Understanding (1-12)
    mcq(
      ID,
      1,
      'Problem 1: Hybridisation types and shapes — Square planar (dsp²), Trigonal bipyramidal (sp³d), Square pyramidal (sp³d²), Octahedral (sp³d² / d²sp³).\n\nWhich of the following species has same shape as that of [Ni(CN)₄]²⁻?',
      ['CH₄', 'NH₄⁺', 'SF₄', 'XeF₄'],
      4,
      '[Ni(CN)₄]²⁻ is dsp² hybridised with square planar shape, the same shape as XeF₄ (sp³d² with 2 lone pairs).'
    ),
    mcq(
      ID,
      2,
      'The pair of species which have same hybridisation and different shape is',
      [
        'SF₆ and [CrF₆]³⁻',
        'PF₅ and BrF₅',
        'SF₆ and BrF₅',
        'PF₅ and [CrF₆]³⁻',
      ],
      3,
      'Both SF₆ and BrF₅ have sp³d² hybridised central atoms, but SF₆ is octahedral while BrF₅ (1 lone pair) is square pyramidal.'
    ),
    mcq(
      ID,
      3,
      'Select the correct statement from the following:',
      [
        'In PCl₅, 4 P–Cl bonds lie in one plane and make an angle of 90° while one bond is above the equatorial plane at an angle of 90°',
        'Bond pairs at equatorial position suffer more repulsive interaction than axial bonds',
        'PCl₅ molecule becomes more reactive due to weaker axial bonds',
        'Bond dipole of all 5 P–Cl bonds is equal in PCl₅',
      ],
      3,
      'In trigonal bipyramidal PCl₅, axial bonds suffer greater repulsion and are longer and weaker than equatorial bonds, making PCl₅ reactive.'
    ),
    mcq(
      ID,
      4,
      'Problem 2: For diatomic molecules 1 (B₂), 2 (C₂), 3 (N₂) [with 2s–2p mixing] and 4 (O₂), 5 (F₂), 6 (Ne₂) [without 2s–2p mixing], Bond order = ½(N_b – N_a).\n\nChoose the pair of molecules which have similarity in magnetic nature and same energies of their π2pₓ molecular orbitals.',
      ['2 and 3', '3 and 4', '4 and 5', '2 and 5'],
      1,
      'Molecules 2 (C₂) and 3 (N₂) are both diamagnetic (no unpaired electrons) and both have the same π2pₓ = π2pᵧ orbital ordering below σ2p_z.'
    ),
    mcq(
      ID,
      5,
      'Identify molecules 3 (N₂), 4 (O₂), 5 (F₂) and 6 (Ne₂) on the basis of electronic configuration and choose the incorrect statement from the following:',
      [
        'Molecule "4" is O₂ and its superoxide ion has bond order 1.5',
        'Molecule "5" is diamagnetic but its uninegative ion will be paramagnetic with bond order 0.5',
        'Unipositive ion of "3" has paramagnetic nature with bond order 1.5',
        'Possibility of formation of diatomic molecule 6 is negligible as its bond order is zero',
      ],
      3,
      'N₂⁺ (unipositive ion of molecule 3) has 13 electrons → B.O. = ½(9 – 4) = 2.5 (not 1.5).'
    ),
    mcq(
      ID,
      6,
      'Which of the following is correct corresponding to molecule 2 (C₂)?',
      [
        'It is paramagnetic',
        'It has 6 electrons in bonding molecular orbitals',
        'Because of the presence of four electrons in 2 π molecular orbitals, molecule "2" consists of only pi bonds',
        'Formation of dipositive cation by it, does not change its magnetic behaviour and bond order',
      ],
      3,
      'C₂ (B.O. = 2) is diamagnetic and its double bond consists of both π bonds due to four electrons in the two π2p MOs.'
    ),
    mcq(
      ID,
      7,
      'Problem 3: Dipole moment is a vector quantity that depends on both individual bond dipoles and spatial arrangement of bonds.\n\nWhich of the following set of molecules have zero dipole moment?',
      [
        'CO₂, HI, BF₃, H₂',
        'CCl₄, BF₃, CO₂, CH₄',
        'H₂, HF, CHCl₃, CH₄',
        'CH₄, CCl₄, CO₂, HBr',
      ],
      2,
      'CCl₄ (tetrahedral), BF₃ (trigonal planar), CO₂ (linear), and CH₄ (tetrahedral) are all symmetric with μ = 0.'
    ),
    mcq(
      ID,
      8,
      'The correct order of increasing value of dipole moment of the following species is',
      [
        'H₂O < NF₃ < NH₃',
        'H₂O < NH₃ < NF₃',
        'NH₃ < NF₃ < H₂O',
        'NF₃ < NH₃ < H₂O',
      ],
      4,
      'Dipole moments: NF₃ (0.23 D) < NH₃ (1.47 D) < H₂O (1.85 D).'
    ),
    mcq(
      ID,
      9,
      'Consider the following statements and choose the correct option.\nStatement I: A polyatomic molecule can have zero dipole moment.\nStatement II: It is necessary for a polyatomic molecule to have linear geometry to exhibit dipole moment zero.',
      [
        'Statement I is correct and statement II is incorrect',
        'Statement II is correct and statement I is incorrect',
        'Both the statements are correct',
        'Both the statements are incorrect',
      ],
      1,
      'Symmetric non-linear polyatomic molecules like CH₄, BF₃, and SF₆ also have zero dipole moment. Hence Statement I is correct and Statement II is incorrect.'
    ),
    mcq(
      ID,
      10,
      'Problem 4: Electron pair arrangements around a central atom — Trigonal planar (3), Tetrahedral (4), Trigonal bipyramidal (5), Octahedral (6).\n\nConsider the given statements and choose the correct one.',
      [
        'XeF₄ is a molecule which has square pyramid geometry due to the presence of lone pair on Xe atom',
        'BrF₅ has a regular trigonal bipyramidal shape due to the presence of 5 bond pairs on it',
        'Octahedral arrangement of electron pairs around central atom can lead to the formation of 2 shapes i.e. square pyramidal and trigonal bipyramidal',
        'Lone pair of electrons around central atom are less in square pyramid than those in square planar',
      ],
      4,
      'From an octahedral arrangement (6 pairs), square pyramidal (e.g. BrF₅) has 1 lone pair whereas square planar (e.g. XeF₄) has 2 lone pairs.'
    ),
    mcq(
      ID,
      11,
      'Match the following columns and choose the correct answer:\nColumn I (Molecule): (i) ClF₃, (ii) SO₂, (iii) SF₄, (iv) NF₃\nColumn II (Shape): (a) Bent, (b) See-saw, (c) Trigonal Pyramidal, (d) T-shape',
      [
        '(i)-d, (ii)-c, (iii)-b, (iv)-a',
        '(i)-d, (ii)-a, (iii)-c, (iv)-d',
        '(i)-d, (ii)-a, (iii)-b, (iv)-c',
        '(i)-a, (ii)-d, (iii)-b, (iv)-c',
      ],
      3,
      'ClF₃ is T-shape (d), SO₂ is Bent (a), SF₄ is See-saw (b), and NF₃ is Trigonal pyramidal (c).'
    ),
    mcq(
      ID,
      12,
      'Choose the species from the following with planar shape and maximum number of lone pair of electrons around central atom.',
      ['SF₄', 'H₂O', 'ClF₃', 'XeF₂'],
      4,
      'XeF₂ is linear (planar) with 3 lone pairs around the central Xe atom (whereas ClF₃ has 2, H₂O has 2, and SF₄ has 1).'
    ),

    // SECTION-IV: NEET PYQs (1988–2026)
    ...chem04Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc04Module,
  ],
};
