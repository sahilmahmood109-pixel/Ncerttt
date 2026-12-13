import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem02Pyqs } from '../pyq/chem02Pyq';
import { sc02Module } from '../sahilChemistry/sc02';

const ID = 'chem-ch2';

export const chem02: ChapterMeta = {
  id: ID,
  code: '2',
  title: 'Structure of Atom',
  shortTitle: 'Structure of Atom',
  classLevel: 'Class XI',
  subject: 'chemistry',
  maxMarks: 568,
  questions: [
    // SECTION-I: NCERT Liners (1-27)
    tf(ID, 1, 'The cathode rays start from anode and move towards the cathode.', false, 'NCERT-XI, Pg. 30'),
    tf(ID, 2, 'For canal rays the charge to mass ratio depends on the gas from which these originate.', true, 'NCERT-XI, Pg. 32'),
    tf(ID, 3, 'Thomson\'s atomic model explains the electrical neutrality of an atom.', true, 'NCERT-XI, Pg. 33'),
    tf(ID, 4, 'The radio frequency used for broadcasting is around 10¹⁰ Hz.', false, 'NCERT-XI, Pg. 38'),
    tf(ID, 5, 'Energy is emitted or absorbed by atoms and molecules in continuous manner.', false, 'NCERT-XI, Pg. 44'),
    tf(ID, 6, 'The black body emits and absorbs radiations of all frequencies uniformly.', true, 'NCERT-XI, Pg. 40'),
    tf(ID, 7, 'The kinetic energy of a photo electron is directly proportional to the intensity of radiation.', false, 'NCERT-XI, Pg. 42'),
    tf(ID, 8, 'The Balmer series of lines for hydrogen atom appear in the visible region.', true, 'NCERT-XI, Pg. 46'),
    tf(ID, 9, 'The study of emission or absorption spectra is referred as spectroscopy.', true, 'NCERT-XI, Pg. 44'),
    tf(ID, 10, 'Line emission spectra is used in chemical analysis to identify unknown atoms.', true, 'NCERT-XI, Pg. 44'),
    tf(ID, 11, 'The angular momentum of an electron is not quantised.', false, 'NCERT-XI, Pg. 46'),
    tf(ID, 12, 'In hydrogen atom the de Broglie wavelength of an electron in the second Bohr orbit is 222 pm.', false, 'NCERT-XI, Pg. 50'),
    tf(ID, 13, 'An orbital is designated by three quantum numbers while an electron in an atom is designated by four quantum numbers.', true, 'NCERT-XI, Pg. 59'),
    tf(ID, 14, 'According to the Heisenberg\'s uncertainty principle Δv · Δx ≤ h / (4πm).', false, 'NCERT-XI, Pg. 51'),
    tf(ID, 15, 'The energy of 2s orbital is less than the energy of 2p orbital for Hydrogen atom.', false, 'NCERT-XI, Pg. 60'),
    tf(ID, 16, 'Be²⁺ and Na⁺ are isoelectronic.', false, 'NCERT-XI, Pg. 70'),
    tf(ID, 17, 'Larger the value of n the larger is the radius of orbit for H like species.', true, 'NCERT-XI, Pg. 48'),
    tf(ID, 18, 'Maximum number of electrons in a subshell of an atom is 4l + 2 where l represents azimuthal quantum number.', true, 'NCERT-XI, Pg. 56'),
    tf(ID, 19, 'Magnetic quantum number gives information about the spatial orientation of an atomic orbital.', true, 'NCERT-XI, Pg. 56'),
    tf(ID, 20, 'Two electrons occupying the same orbital are distinguished by magnetic quantum number.', false, 'NCERT-XI, Pg. 57'),
    tf(ID, 21, 'The four quantum numbers of valence electron of potassium are 4, 0, 1, ½.', false, 'NCERT-XI, Pg. 63'),
    tf(ID, 22, 'The outer electronic configuration of the ground state of chromium atom is 3d⁴ 4s².', false, 'NCERT-XI, Pg. 65'),
    tf(ID, 23, 'The energy of the electron in the 3p orbital is less than that in the 4s orbital in the hydrogen atom.', true, 'NCERT-XI, Pg. 60'),
    tf(ID, 24, 'Smaller the size of the orbit lower is the energy of the orbit.', true, 'NCERT-XI, Pg. 47'),
    tf(ID, 25, 'According to Rutherford\'s atomic model atoms have mostly empty space.', true, 'NCERT-XI, Pg. 34'),
    tf(ID, 26, 'The energy of the orbitals in the same subshell decrease with increase in the atomic number.', true, 'NCERT-XI, Pg. 61'),
    tf(ID, 27, 'The maximum number of electrons in the subshell with principal quantum number n is equal to n².', false, 'NCERT-XI, Pg. 56'),

    // SECTION-II: Assertion-Reason (1-13)
    ar(ID, 1, 'Rutherford model cannot explain the stability of an atom.', 'According to electromagnetic theory of Maxwell, a moving electron in an orbit will emit radiation and the orbit will thus continue to shrink.', 1),
    ar(ID, 2, 'For l = 0, the only permitted value of mₗ is 0.', 'Values of mₗ varies from –l to +l.', 1),
    ar(ID, 3, 'The third electron of lithium is not allowed to be filled in 1s orbital.', 'Pauli\'s exclusion principle states that "only two electrons may exist in the same orbital and these electrons must have opposite spin".', 1),
    ar(ID, 4, 'The ratio of orbit angular momentum and orbital angular momentum of 4d electron is 4 : √6.', 'Orbital angular momentum is √(l(l + 1)) · h/(2π) while orbit angular momentum is nh/(2π).', 1),
    ar(ID, 5, 'The orbital wave function ψ is a mathematical function of the coordinates of the electron.', 'ψ² at a point gives the probability density of the electron at that point.', 2),
    ar(ID, 6, 'yz-plane and xy-plane are the nodal planes for dₓz orbital.', 'There are no nodal planes for d_z² orbital.', 2),
    ar(ID, 7, 'Circumference (2πr) of the shell is integral multiple of de Broglie wavelength of electron in shell.', 'de Broglie wavelength of any particle of mass (m) and moving with a velocity (v) is h/(mv).', 2),
    ar(ID, 8, 'While filling electrons in a subshell, they are first singly occupied with parallel spin.', 'This arrangement of electrons lead to minimum repulsion and maximum stability.', 1),
    ar(ID, 9, 'The series of spectral lines observed in the visible region of the atomic spectrum of hydrogen is known as Balmer series.', 'The visible lines of the hydrogen spectrum obey the formula ν̄ = R(1/2² – 1/n²).', 2),
    ar(ID, 10, 'The s orbital electron spends more time close to the nucleus in comparison to p orbital electron.', 's-orbital has spherical shape.', 2),
    ar(ID, 11, 'Electronic configuration of Ca (Z = 20) is 1s² 2s² 2p⁶ 3s² 3p⁶ 4s².', 'Energy of 4s < 3d. Hence, 4s is filled before 3d as decided by Aufbau rule.', 1),
    ar(ID, 12, 'The electronic configuration of nitrogen atom is represented as 1s² 2s² 2pₓ¹ 2pᵧ¹ 2p_z¹ (three parallel unpaired spins in 2p) and not as 1s² 2s² 2pₓ² 2pᵧ¹ 2p_z⁰.', 'The electronic configuration of the ground state of an atom is the one which has the greatest multiplicity.', 1),
    ar(ID, 13, 'Classical mechanics fails when applied to microscopic objects like electrons, atoms, molecules etc.', 'Classical mechanics ignores the concept of dual behaviour of matter.', 1),

    // SECTION-III: Check Your Understanding (1-12)
    mcq(
      ID,
      1,
      'Problem 1: Light exhibits dual behaviour — particle-like properties when interacting with matter (black body radiation, photoelectric effect) and wave-like properties when propagating (interference, diffraction).\n\nThe radiation emitted by hot bodies is',
      ['X-rays', 'Micro wave', 'γ-rays', 'Black body radiation'],
      4,
      'Black body radiation is also called hot body radiation.'
    ),
    mcq(
      ID,
      2,
      'The number of photons emitted from a monochromatic light of wavelength 5000 Å to give 1 J energy are',
      ['2.5 × 10¹⁶', '3.5 × 10¹⁸', '2.5 × 10¹⁸', '2.5 × 10¹⁹'],
      3,
      'n = (E × λ) / (h × c) = (1 × 5000 × 10⁻¹⁰) / (6.63 × 10⁻³⁴ × 3 × 10⁸) = 2.5 × 10¹⁸ photons.'
    ),
    mcq(
      ID,
      3,
      'The threshold energy is given as ε₀ and radiation of energy ε falls on metal then velocity is',
      [
        '[2(ε – ε₀) / M]^(1/2)',
        '[2ε₀ – ε / M]^(1/2)',
        '[2(ε – ε₀) / M]^(3/2)',
        '[2(ε₀ – ε) / M]^(3/2)',
      ],
      1,
      'By Einstein\'s photoelectric equation: ε = ε₀ + ½Mv² ⇒ v = [2(ε – ε₀)/M]^(1/2).'
    ),
    mcq(
      ID,
      4,
      'Problem 2: According to Max Born, ψ² at a point gives the probability density of the electron. Regions where ψ² reduces to zero are called nodes (radial nodes = n – l – 1, angular nodes = l).\n\nThe number of radial nodes in 4s and 4p orbitals are respectively',
      ['2, 0', '2, 2', '3, 1', '3, 2'],
      4,
      'Radial nodes = n – l – 1. For 4s: 4 – 0 – 1 = 3. For 4p: 4 – 1 – 1 = 2.'
    ),
    mcq(
      ID,
      5,
      'The correct probability density distribution curve ψ²(r) with respect to distance r for 2s orbital is',
      [
        'Curve (1): starts high, drops to zero, then rises to a tall secondary peak',
        'Curve (2): starts high at nucleus, drops to one radial node (zero), then rises to a smaller secondary hump and tapers to zero',
        'Curve (3): monotonically decreases to zero with no node (1s orbital)',
        'Curve (4): dips below the r-axis (negative ψ²)',
      ],
      2,
      'For the 2s orbital, ψ²(r) is always non-negative, starts high near r = 0, touches zero once (1 radial node), rises to a smaller secondary peak, and decays asymptotically.',
      'chem2_s3_5'
    ),
    mcq(
      ID,
      6,
      'How many nodes are present in the given ψ(r) vs r(nm) diagram (monotonically decaying positive curve approaching the r-axis without crossing zero)?',
      ['2', '1', '0', '3'],
      3,
      'This graph represents the orbital wave function ψ(r) for a 1s orbital, which has 0 nodes.',
      'chem2_s3_6'
    ),
    mcq(
      ID,
      7,
      'Problem 3: In a hydrogen-like single-electron species, orbital energy depends only on n, whereas in multi-electron atoms it depends on both n and l.\n\nHow many degenerate orbitals for n = 3 are in Be³⁺ ion?',
      ['5', '8', '9', '16'],
      3,
      'Be³⁺ is a single-electron species (hydrogen-like). For n = 3, all 3s (1), 3p (3), and 3d (5) orbitals are degenerate: 1 + 3 + 5 = 9 orbitals.'
    ),
    mcq(
      ID,
      8,
      'For single-electron species the correct order of energy of given orbitals is',
      [
        '5p > 5s > 4f > 4d',
        '3s = 3p = 3d > 2s = 2p > 1s',
        '3d > 3p > 3s = 2p > 2s > 1s',
        '3d > 3p > 3s > 2p > 2s > 1s',
      ],
      2,
      'For single-electron species, energy depends only on principal quantum number n: 3s = 3p = 3d > 2s = 2p > 1s.'
    ),
    mcq(
      ID,
      9,
      'The energies of orbitals in a multi-electron system depend on',
      [
        'n (principal quantum number) only',
        '(n + l) both (principal and azimuthal quantum number)',
        'l (azimuthal quantum number) only',
        'm (magnetic quantum number) only',
      ],
      2,
      'In a multi-electron atom, orbital energies depend on both n and l according to the (n + l) rule.'
    ),
    mcq(
      ID,
      10,
      'Problem 4: An atom is represented as ᴬ_Z X, where A is mass number and Z is atomic number. Isobars have the same A but different Z; isotopes have the same Z but different A.\n\nNumber of neutron, proton and electron in Al³⁺ will be (mass number of Al is 27)',
      ['14, 13 and 10', '13, 14 and 13', '10, 13 and 14', '13, 13 and 10'],
      1,
      'For Al (Z = 13, A = 27): protons = 13, neutrons = 27 – 13 = 14, and in Al³⁺ electrons = 13 – 3 = 10.'
    ),
    mcq(
      ID,
      11,
      'The atoms which have different chemical properties but identical weights are called',
      ['Isothermals', 'Isotopes', 'Isobars', 'Isotones'],
      3,
      'Isobars have different atomic numbers (hence different chemical properties) but the same mass number.'
    ),
    mcq(
      ID,
      12,
      'On which of the following do the chemical properties of atom mainly depend?',
      ['Protons', 'Neutrons', 'Protons and neutrons both', 'Electrons'],
      4,
      'The chemical properties of an atom mainly depend on its electrons (particularly valence electrons).'
    ),

    // SECTION-IV: NEET PYQs (1988–2026)
    ...chem02Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc02Module,
  ],
};
