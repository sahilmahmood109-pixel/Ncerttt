import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem03Pyqs } from '../pyq/chem03Pyq';
import { sc03Module } from '../sahilChemistry/sc03';

const ID = 'chem-ch3';

export const chem03: ChapterMeta = {
  id: ID,
  code: '3',
  title: 'Classification of Elements and Periodicity in Properties',
  shortTitle: 'Periodicity',
  classLevel: 'Class XI',
  subject: 'chemistry',
  maxMarks: 480,
  questions: [
    // SECTION-I: NCERT Liners (1-27)
    tf(ID, 1, 'According to Law of Triads, the middle element of each of the Triads had an atomic weight about half way between the atomic weights of the other two.', true, 'NCERT-XI, Pg. 75'),
    tf(ID, 2, 'Newland\'s Law of Octaves seemed to be true only for elements up to calcium.', true, 'NCERT-XI, Pg. 75'),
    tf(ID, 3, 'Lothar Meyer plotted the physical properties such as atomic volume, melting point and boiling point against atomic number.', false, 'NCERT-XI, Pg. 75-76'),
    tf(ID, 4, 'According to Mendeleev\'s Periodic Law, "The properties of the elements are a periodic function of their atomic weights".', true, 'NCERT-XI, Pg. 76'),
    tf(ID, 5, 'Mendeleev left the gaps under aluminium and silicon, for the undiscovered elements Eka-Aluminium and Eka-silicon.', true, 'NCERT-XI, Pg. 76'),
    tf(ID, 6, 'The IUPAC name and symbol for the element with atomic number 120 are unbinilium and Ubn.', true, 'NCERT-XI, Pg. 80-81'),
    tf(ID, 7, 'Lanthanoid series starts with Cerium (Z = 58) and ends at Lutetium (Z = 71).', true, 'NCERT-XI, Pg. 81'),
    tf(ID, 8, 'Seventh period of modern periodic table includes most of the man-made radioactive elements.', true, 'NCERT-XI, Pg. 81'),
    tf(ID, 9, 'All the group 1 elements (alkali metals) have ns¹⁻² valence shell electronic configuration.', false, 'NCERT-XI, Pg. 82'),
    tf(ID, 10, 'The elements in a particular group have the same number and the same distribution of electrons in their outermost shell.', true, 'NCERT-XI, Pg. 82'),
    tf(ID, 11, 'The s-block and p-block elements together are called representative elements.', true, 'NCERT-XI, Pg. 84'),
    tf(ID, 12, 'Group 16 and group 17 elements are known as halogens and chalcogens respectively.', false, 'NCERT-XI, Pg. 84'),
    tf(ID, 13, 'The noble gases exhibit very high chemical reactivity.', false, 'NCERT-XI, Pg. 84'),
    tf(ID, 14, 'The non-metallic character increases as we move from left to right across a period and metallic character increases as we go down the group.', true, 'NCERT-XI, Pg. 84'),
    tf(ID, 15, 'The general outer electronic configuration of d-block elements is (n–1)d¹⁻¹⁰ ns⁰⁻².', true, 'NCERT-XI, Pg. 84'),
    tf(ID, 16, 'Actinoids, Th(Z = 90) to Lr(Z = 103) are characterised by outer electronic configuration (n–2)f¹⁻¹⁴ (n–1)d¹⁻² ns².', false, 'NCERT-XI, Pg. 84'),
    tf(ID, 17, 'The elements after uranium are called Transuranium elements.', true, 'NCERT-XI, Pg. 84'),
    tf(ID, 18, 'The element with Z = 117 belongs to group 17 and electronic configuration is [Rn]5f¹⁴ 6d¹⁰ 7s² 7p⁵.', true, 'NCERT-XI, Pg. 84'),
    tf(ID, 19, 'Caesium and gallium have very low melting points.', true, 'NCERT-XI, Pg. 85'),
    tf(ID, 20, 'The order of increasing metallic character is P < Si < Be < Mg < Na.', true, 'NCERT-XI, Pg. 85'),
    tf(ID, 21, 'Silicon, germanium, arsenic, antimony and tellurium are semi-metals or metalloids.', true, 'NCERT-XI, Pg. 85'),
    tf(ID, 22, 'Electronegativity generally decreases across a period from left to right and increases down a group in a periodic table.', false, 'NCERT-XI, Pg. 91'),
    tf(ID, 23, 'Electronegativity is inversely related to the metallic properties of elements.', true, 'NCERT-XI, Pg. 92'),
    tf(ID, 24, 'The oxidation state of Al is +3 in [Al(H₂O)₅Cl]²⁺ complex ion.', true, 'NCERT-XI, Pg. 94'),
    tf(ID, 25, 'The normal oxide formed by the element on extreme left in the modern periodic table is most acidic in nature.', false, 'NCERT-XI, Pg. 94'),
    tf(ID, 26, 'Al₂O₃, As₂O₃ are amphoteric oxide.', true, 'NCERT-XI, Pg. 94'),
    tf(ID, 27, 'CO, NO and N₂O are neutral oxides.', true, 'NCERT-XI, Pg. 94'),

    // SECTION-II: Assertion-Reason (1-11)
    ar(ID, 1, 'The physical and chemical properties of the elements are periodic functions of their atomic numbers.', 'Periodicity based on atomic number was illustrated by Mendeleev\'s periodic law.', 3),
    ar(ID, 2, 'Filling of 4p orbitals start with Ga (Z = 31) with electronic configuration 4s² 3d¹⁰ 4p¹.', '3d orbitals get completely filled at copper with electronic configuration 3d¹⁰ 4s².', 3),
    ar(ID, 3, 'Noble gases exhibit very low chemical reactivity.', 'Noble gases have completely filled orbitals in the valence shell and are very stable.', 1),
    ar(ID, 4, 'Lanthanoids and actinoids are called f-block elements.', 'The last electron added to each element of lanthanoids and actinoids is filled in f-orbital.', 1),
    ar(ID, 5, '2p electron of boron is more shielded from the nucleus by the inner core of electrons than the 2s electrons of beryllium.', 'It is easier to remove the 2p electron from boron compared to the removal of a 2s-electron from beryllium.', 2),
    ar(ID, 6, 'Across a period, increasing nuclear charge outweighs the shielding.', 'As we move from left to right along a period of periodic table, the outermost electrons are held more and more tightly to the nucleus.', 2),
    ar(ID, 7, 'The elements become more metallic as we go down in a group.', 'The non-metallic character increases as we go from left to right across the periodic table.', 2),
    ar(ID, 8, 'Each d-block series contains 10 elements.', 'The d-orbitals can have five possible orientations in space and can accommodate maximum of 10 electrons in the d-subshell.', 1),
    ar(ID, 9, 'The maximum covalency of first member of group 13 of the modern periodic table is four.', 'The first member has only four valence orbitals available for bonding.', 1),
    ar(ID, 10, 'The addition of an electron to O⁻(g) is an endothermic process.', 'O²⁻ has stable inert gas electronic configuration.', 2),
    ar(ID, 11, 'Li and Mg show diagonal relationship.', 'Li and Mg are diagonal to each other in the periodic table.', 2),

    // SECTION-III: Check Your Understanding (1-12)
    mcq(
      ID,
      1,
      'Problem 1: Removal of an electron forms a cation (smaller radius) while gain of an electron forms an anion (larger radius).\n\nWhich one of the following is correct order of the size of given species?',
      ['I > I⁺ > I⁻', 'I⁻ > I > I⁺', 'I⁺ > I > I⁻', 'I⁻ > I⁺ > I'],
      2,
      'A cation is smaller than its parent atom due to higher effective nuclear charge, while an anion is larger due to decreased Zeff. Hence I⁻ > I > I⁺.'
    ),
    mcq(
      ID,
      2,
      'Which of the following has the smallest size?',
      ['N', 'B', 'C', 'F'],
      4,
      'Atomic size generally decreases across a period from left to right due to increasing effective nuclear charge. Thus F is the smallest.'
    ),
    mcq(
      ID,
      3,
      'Which of the following order of ionic radii is correctly represented?',
      [
        'O²⁻ > F⁻ > Na⁺ > Mg²⁺',
        'Mg²⁺ > Na⁺ > F⁻ > O²⁻',
        'F⁻ > O²⁻ > Mg²⁺ > Na⁺',
        'Na⁺ > Mg²⁺ > O²⁻ > F⁻',
      ],
      1,
      'All four ions are isoelectronic (10 electrons). Greater positive nuclear charge pulls electrons closer, so O²⁻ > F⁻ > Na⁺ > Mg²⁺.'
    ),
    mcq(
      ID,
      4,
      'The atomic radii of Be and Al respectively are',
      ['143 pm and 111 pm', '111 pm and 111 pm', '111 pm and 143 pm', '143 pm and 143 pm'],
      3,
      'Atomic radius of Be is 111 pm and atomic radius of Al is 143 pm.'
    ),
    mcq(
      ID,
      5,
      'Problem 2: Ionization enthalpy is the energy required to remove an electron from an isolated gaseous atom X(g) → X⁺(g) + e⁻.\n\nWhich one of the following arrangements represents the correct order of ionization enthalpy of the given atomic species?',
      [
        'Li < Na < Rb < K < Cs',
        'Cs < Rb < K < Na < Li',
        'Rb < K < Cs < Li < Na',
        'K < Li < Na < Rb < Cs',
      ],
      2,
      'Down a group, atomic radius increases and the outermost electron is farther from the nucleus, so ionization enthalpy decreases: Cs < Rb < K < Na < Li.'
    ),
    mcq(
      ID,
      6,
      'With which of the following configuration an atom has the highest ionization enthalpy?',
      ['1s² 2s² 2p⁵', '1s² 2s² 2p³', '1s² 2s² 2p⁴', '1s² 2s² 2p⁶'],
      4,
      'Noble gas configuration (1s² 2s² 2p⁶, Ne) has completely filled stable valence orbitals and thus the highest ionization enthalpy in its period.'
    ),
    mcq(
      ID,
      7,
      'The first ionization enthalpies (kJ mol⁻¹) of Be and B respectively are',
      ['801, 899', '899, 801', '899, 899', '801, 801'],
      2,
      'It is easier to remove a 2p electron from boron than a more penetrating, filled 2s electron from beryllium. Thus Be = 899 and B = 801 kJ mol⁻¹.'
    ),
    mcq(
      ID,
      8,
      'Among the second period elements, the actual ionization enthalpies are in the order',
      [
        'Li < B < Be < C < O < N < F < Ne',
        'B < Li < C < Be < O < N < F < Ne',
        'Li < B < C < Be < O < N < F < Ne',
        'Li < Be < B < C < N < O < F < Ne',
      ],
      1,
      'Due to filled 2s² stability of Be and half-filled 2p³ stability of N, IE₁(Be) > IE₁(B) and IE₁(N) > IE₁(O): Li < B < Be < C < O < N < F < Ne.'
    ),
    mcq(
      ID,
      9,
      'Problem 3: Electron gain enthalpy (ΔₑgH) is the enthalpy change accompanying X(g) + e⁻ → X⁻(g).\n\nWhich among the following will have the highest negative electron gain enthalpy?',
      ['F', 'Cl', 'P', 'S'],
      2,
      'Adding an electron to the compact 2p-orbital of F causes greater inter-electronic repulsion than in the larger 3p-orbital of Cl. Hence Cl has the most negative ΔₑgH.'
    ),
    mcq(
      ID,
      10,
      'An element with positive electron gain enthalpy is',
      ['O', 'Li', 'Na', 'Ne'],
      4,
      'Noble gases like Ne have large positive electron gain enthalpies because an incoming electron must enter the next higher principal quantum level.'
    ),
    mcq(
      ID,
      11,
      'The element with highest negative electron gain enthalpy will belong to',
      ['Period 2, group 18', 'Period 2, group 17', 'Period 3, group 17', 'Period 2, group 1'],
      3,
      'Chlorine (Period 3, group 17) has the most negative electron gain enthalpy in the periodic table.'
    ),
    mcq(
      ID,
      12,
      'If IE₁ of Na = 5.1 eV, then the value of electron gain enthalpy of Na⁺ is',
      ['+ 5.1 eV', '– 5.1 eV', '– 10.2 eV', '+ 10.2 eV'],
      2,
      'Na(g) → Na⁺(g) + e⁻ has IE₁ = +5.1 eV, so the reverse process Na⁺(g) + e⁻ → Na(g) has ΔₑgH = –5.1 eV.'
    ),

    // SECTION-IV: NEET PYQs (1989–2026)
    ...chem03Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc03Module,
  ],
};
