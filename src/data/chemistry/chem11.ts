import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem11Pyqs } from '../pyq/chem11Pyq';
import { sc11Module } from '../sahilChemistry/sc11';

const ID = 'chem-ch11';

export const chem11: ChapterMeta = {
  id: ID,
  code: '11',
  title: 'The p-Block Elements (Group 13 & 14)',
  shortTitle: 'p-Block (XI)',
  classLevel: 'Class XI',
  subject: 'chemistry',
  maxMarks: 608,
  questions: [
    // SECTION-I: NCERT Liners (1-57)
    tf(ID, 1, 'The maximum oxidation state shown by a p-block element is equal to the total number of valence electrons.', true, 'NCERT-XI, Pg. 315'),
    tf(ID, 2, 'Kernite is Na₂B₄O₇·4H₂O.', true, 'NCERT-XI, Pg. 317'),
    tf(ID, 3, 'Atomic number of radioactive element Nihonium is 113.', true, 'NCERT-XI, Pg. 317'),
    tf(ID, 4, 'Atomic radius of Ga is less than that of Al.', true, 'NCERT-XI, Pg. 317'),
    tf(ID, 5, 'Order of first ionization enthalpy : B > Ga > Al > In > Tl.', false, 'NCERT-XI, Pg. 318'),
    tf(ID, 6, 'Order of electronegativity : B > Ga > In > Tl > Al.', false, 'NCERT-XI, Pg. 318'),
    tf(ID, 7, 'Gallium has unusually low melting point (303 K).', true, 'NCERT-XI, Pg. 318'),
    tf(ID, 8, 'Stability of +1 oxidation state : Al < Ga < In < Tl.', true, 'NCERT-XI, Pg. 318'),
    tf(ID, 9, 'Indium oxide is amphoteric in nature.', false, 'NCERT-XI, Pg. 319'),
    tf(ID, 10, 'Concentrated nitric acid renders Al passive by forming a passive oxide layer on the surface.', true, 'NCERT-XI, Pg. 319'),
    tf(ID, 11, 'White fumes appear around the bottle of anhydrous aluminium chloride.', true, 'NCERT-XI, Pg. 320'),
    tf(ID, 12, 'AlCl₃ is dimerised through halogen bridging.', true, 'NCERT-XI, Pg. 320'),
    tf(ID, 13, 'Maximum covalence of Boron is 6.', false, 'NCERT-XI, Pg. 320'),
    tf(ID, 14, 'Borax dissolves in water to give an acidic solution.', false, 'NCERT-XI, Pg. 320'),
    tf(ID, 15, 'Borax gives brown coloured bead with CoO in borax bead test.', false, 'NCERT-XI, Pg. 320'),
    tf(ID, 16, 'Orthoboric acid can be prepared by acidifying an aqueous solution of borax.', true, 'NCERT-XI, Pg. 321'),
    tf(ID, 17, 'Boric acid is weak monobasic Lewis acid.', true, 'NCERT-XI, Pg. 321'),
    tf(ID, 18, 'Orthoboric acid on heating above 370 K forms HBO₂.', true, 'NCERT-XI, Pg. 321'),
    tf(ID, 19, 'Diborane is produced on an industrial scale by the reaction of NaBH₄ with I₂.', false, 'NCERT-XI, Pg. 321'),
    tf(ID, 20, 'Diborane is colourless, non-toxic gas.', false, 'NCERT-XI, Pg. 321'),
    tf(ID, 21, 'Boranes are readily hydrolysed by water to give boric acid.', true, 'NCERT-XI, Pg. 321'),
    tf(ID, 22, 'Diborane undergoes cleavage reaction with CO to give borane adduct.', true, 'NCERT-XI, Pg. 321'),
    tf(ID, 23, 'B₃N₃H₆ is known as inorganic benzene.', true, 'NCERT-XI, Pg. 321'),
    tf(ID, 24, 'Boron fibres are used in making bullet-proof vest.', true, 'NCERT-XI, Pg. 322'),
    tf(ID, 25, 'Boron-10 (¹⁰B) isotope has high ability to absorb neutrons.', true, 'NCERT-XI, Pg. 322'),
    tf(ID, 26, 'An aqueous solution of orthoboric acid is generally used as a mild antiseptic.', true, 'NCERT-XI, Pg. 322'),
    tf(ID, 27, 'Flerovium (Z = 114) is a naturally occurring radioactive element.', false, 'NCERT-XI, Pg. 323'),
    tf(ID, 28, 'Correct order of first ionization enthalpy : C > Si > Ge > Sn > Pb.', false, 'NCERT-XI, Pg. 323'),
    tf(ID, 29, 'Silicon and germanium are metalloids.', false, 'NCERT-XI, Pg. 324'),
    tf(ID, 30, 'Lead compounds in +2 state are stable due to inert pair effect.', true, 'NCERT-XI, Pg. 324'),
    tf(ID, 31, 'Hybridisation of Si in SiF₆²⁻ is sp³d².', true, 'NCERT-XI, Pg. 324'),
    tf(ID, 32, 'GeO₂ is amphoteric in nature.', false, 'NCERT-XI, Pg. 324'),
    tf(ID, 33, 'Tin decomposes steam to form monoxide and dihydrogen gas.', false, 'NCERT-XI, Pg. 324'),
    tf(ID, 34, 'All tetra fluorides of 14th group are covalent compounds.', false, 'NCERT-XI, Pg. 324'),
    tf(ID, 35, 'PbI₄ has doubtful existence.', true, 'NCERT-XI, Pg. 324'),
    tf(ID, 36, 'Order of Catenation : C >> Si > Ge ≈ Sn.', true, 'NCERT-XI, Pg. 325'),
    tf(ID, 37, 'Diamond is the hardest natural substance on the Earth.', true, 'NCERT-XI, Pg. 326'),
    tf(ID, 38, 'Fullerenes are the only pure form of carbon.', true, 'NCERT-XI, Pg. 327'),
    tf(ID, 39, 'ΔfH° : Diamond > Fullerene (C₆₀) > Graphite.', false, 'NCERT-XI, Pg. 327'),
    tf(ID, 40, 'Pure CO can be prepared by dehydration of formic acid with conc. H₂SO₄ at 373 K.', true, 'NCERT-XI, Pg. 327'),
    tf(ID, 41, 'Mixture of CO and N₂ is known as producer gas.', true, 'NCERT-XI, Pg. 327'),
    tf(ID, 42, 'CO-haemoglobin complex is more stable than oxygen-haemoglobin complex.', true, 'NCERT-XI, Pg. 328'),
    tf(ID, 43, 'H₂CO₃ / HCO₃⁻ buffer system helps to maintain the pH of human blood.', true, 'NCERT-XI, Pg. 328'),
    tf(ID, 44, 'CO₂ is used as fire extinguisher.', true, 'NCERT-XI, Pg. 328'),
    tf(ID, 45, 'CO₂ molecule has two resonating structures.', false, 'NCERT-XI, Pg. 328'),
    tf(ID, 46, 'Quartz, cristobalite and tridymite are amorphous forms of silica.', false, 'NCERT-XI, Pg. 328'),
    tf(ID, 47, 'Silicon dioxide is a giant molecule in which eight membered rings are formed.', true, 'NCERT-XI, Pg. 329'),
    tf(ID, 48, 'Quartz is extensively used as a piezoelectric material.', true, 'NCERT-XI, Pg. 329'),
    tf(ID, 49, 'Kieselguhr is a crystalline form of silica.', false, 'NCERT-XI, Pg. 329'),
    tf(ID, 50, 'CH₃Cl on reaction with Si in presence of copper as catalyst at 573 K forms mixture of MeSiCl₃, Me₂SiCl₂, Me₃SiCl and Me₄Si.', true, 'NCERT-XI, Pg. 329'),
    tf(ID, 51, 'Feldspar is naturally occurring silicate.', true, 'NCERT-XI, Pg. 330'),
    tf(ID, 52, 'The basic structural unit of silicate is SiO₄⁴⁻.', true, 'NCERT-XI, Pg. 330'),
    tf(ID, 53, 'Hydrated zeolites are used as ion exchangers in softening of \'hard\' water.', true, 'NCERT-XI, Pg. 330'),
    tf(ID, 54, 'CO is a neutral oxide.', true, 'NCERT-XI, Pg. 331'),
    tf(ID, 55, 'ZSM-5 is used to convert alkanes directly into gasoline.', false, 'NCERT-XI, Pg. 330'),
    tf(ID, 56, 'Glass and cement are man-made silicates.', true, 'NCERT-XI, Pg. 330'),
    tf(ID, 57, 'Correct order of atomic radius: B < Al < Ga < In < Tl.', false, 'NCERT-XI, Pg. 318'),

    // SECTION-II: Assertion-Reason (1-29)
    ar(ID, 1, 'There is discontinuity observed in the ionization enthalpy values between Al and Ga, similarly between In and Tl.', 'Screening effect of d and f electrons is poor.', 1),
    ar(ID, 2, 'Boron has unusually high melting point.', 'Boron has very strong crystalline lattice.', 1),
    ar(ID, 3, 'Boron forms only covalent compounds.', 'The sum of first three ionization enthalpies of boron is very high due to small size of boron. This prevents it to form +3 ion.', 1),
    ar(ID, 4, 'Boron is unable to form BF₆³⁻ ion.', 'Boron is unable to expand its octet due to non-availability of d orbitals.', 1),
    ar(ID, 5, 'Boric acid is polymeric.', 'There is presence of hydrogen bonds in boric acid.', 1),
    ar(ID, 6, 'Increased content of CO₂ in atmosphere is considered as a cause of increase in "Greenhouse effect".', 'Carbon monoxide is highly poisonous to human body due to higher stability of its haemoglobin complex as compared to that of oxyhaemoglobin complex.', 2),
    ar(ID, 7, 'Tl³⁺ is more stable in solution than Tl⁺.', 'Aluminium dissolves in dilute HCl and liberates chlorine gas.', 4),
    ar(ID, 8, 'Aluminium shows amphoteric character whereas boron does not.', 'Aluminium dissolves in mineral acids and aqueous alkalies whereas boron does not react with acids and alkalies even at moderate temperature.', 1),
    ar(ID, 9, 'The atomic radius of gallium (135 pm) is less than that of aluminium (143 pm).', 'The heavier elements do form π bonds but this involves d orbitals (dπ–pπ or dπ–dπ).', 2),
    ar(ID, 10, 'Boric acid is considered as a weak acid.', 'Boric acid is not able to release H⁺ ions on its own. It receives OH⁻ ions from water molecule to complete its octet and in turn releases H⁺ ions.', 1),
    ar(ID, 11, 'Graphite conducts electricity.', 'Electrons are mobile and delocalised over the whole sheet of graphite.', 1),
    ar(ID, 12, 'Orthoboric acid is a weak monobasic acid.', 'Basicity of orthoboric acid is one.', 2),
    ar(ID, 13, 'Acidic strength of halides of boron follow the order : BI₃ > BBr₃ > BCl₃ > BF₃.', 'Boron is the element of group 13.', 2),
    ar(ID, 14, 'Thallium can show +1 oxidation state.', 'Thallium exhibits inert pair effect.', 1),
    ar(ID, 15, 'Al is a metal.', 'Al₂O₃ is amphoteric oxide.', 2),
    ar(ID, 16, 'At room temperature, SiO₂ is a solid while CO₂ is a gas.', 'CO₂ is monomeric, having linear structure while SiO₂ is a 3-D network solid.', 1),
    ar(ID, 17, 'Silica in its normal form is almost non-reactive.', 'Si–O bond in silica has very high bond enthalpy.', 1),
    ar(ID, 18, 'Hybridisation of B in BF₄⁻ is sp³.', 'Boron trifluoride is a Lewis acid.', 2),
    ar(ID, 19, 'Pb⁴⁺ has more oxidising power than that of Pb²⁺.', 'Due to inert pair effect Pb²⁺ is more stable.', 1),
    ar(ID, 20, '[SiCl₆]²⁻ is not known.', 'Six large chloride ions cannot be accommodated around Si⁴⁺ due to limitation of its size.', 1),
    ar(ID, 21, 'Silicones are hydrophobic in nature.', 'Simple silicones consist of (–R₂Si–O–)n chain.', 2),
    ar(ID, 22, 'Carbon is able to show allotropic forms.', 'Carbon has property of catenation and pπ–pπ bond formation.', 1),
    ar(ID, 23, 'CCl₄ doesn\'t undergo hydrolysis while SiCl₄ does.', 'There is the presence of vacant d orbital in silicon while carbon doesn\'t have d orbital.', 1),
    ar(ID, 24, 'The correct molecular formula of borax is Na₂[B₄O₅(OH)₄]·8H₂O.', 'Borax contains the tetranuclear unit [B₄O₅(OH)₄]²⁻.', 1),
    ar(ID, 25, 'CO molecule acts as an electron pair donor and reacts with certain metals when heated to form metal carbonyls.', 'In CO molecule, there are one sigma and two pi bonds between carbon and oxygen.', 2),
    ar(ID, 26, 'Carbon dioxide can be obtained as a solid in the form of dry ice.', 'Dry ice is used as a refrigerant for ice-cream and frozen food.', 2),
    ar(ID, 27, 'BF₃ behaves as Lewis acid.', 'The availability of 3 valence electrons (2s² 2p¹) in Boron for covalent bond formation using four orbitals (2s, 2pₓ, 2pᵧ and 2p_z) leads to electron deficient BF₃.', 1),
    ar(ID, 28, 'B–F bond lengths in BF₃ are shorter than the sum of the covalent radii.', 'pπ–pπ interaction exists and all B–F bonds are equivalent.', 1),
    ar(ID, 29, 'AlCl₃ forms dimer Al₂Cl₆ but it dissolves in H₂O forming [Al(H₂O)₆]³⁺ and Cl⁻ ions.', 'Aqueous solution of AlCl₃ is acidic due to hydrolysis.', 2),

    // SECTION-III: Check Your Understanding (1-10)
    mcq(
      ID,
      1,
      'Based on the bonding structure of diborane (B₂H₆), hybridisation of boron in diborane is',
      ['sp²', 'sp³', 'sp', 'sp³d'],
      2,
      'Each boron atom in B₂H₆ is tetrahedrally surrounded by two terminal H atoms and two bridging H atoms, so boron is sp³ hybridised.'
    ),
    mcq(
      ID,
      2,
      'Diborane (B₂H₆) contains',
      ['Two 2c-2e bonds', 'Two 3c-2e bonds', 'Four 3c-2e bonds', 'Six 2c-2e bonds'],
      2,
      'Diborane contains four terminal 2-centre-2-electron (2c-2e) B–H bonds and two bridging 3-centre-2-electron (3c-2e) B–H–B banana bonds.'
    ),
    mcq(
      ID,
      3,
      'The maximum number of atoms in a plane of B₂H₆ molecule is',
      ['8', '4', '3', '6'],
      4,
      'The two boron atoms and four terminal hydrogen atoms lie in one plane (6 atoms), while the two bridging H atoms lie one above and one below the plane.'
    ),
    mcq(
      ID,
      4,
      'Hybridisation of carbons in Diamond, Graphite and Buckminster-fullerene (C₆₀) respectively are',
      ['sp³, sp² and sp²', 'sp³, sp² and sp³', 'sp², sp² and sp³', 'sp³, sp³ and sp²'],
      1,
      'Diamond has sp³ hybridised carbons, while both graphite and Buckminster-fullerene (C₆₀) have sp² hybridised carbons.'
    ),
    mcq(
      ID,
      5,
      'Buckminster fullerene (C₆₀) contains',
      [
        '20 six-membered rings and 14 five-membered rings',
        '12 six-membered rings and 14 five-membered rings',
        '12 six-membered rings and 20 five-membered rings',
        '20 six-membered rings and 12 five-membered rings',
      ],
      4,
      'Buckminster-fullerene (C₆₀) has a soccer-ball shape containing 20 six-membered rings and 12 five-membered rings.'
    ),
    mcq(
      ID,
      6,
      'Incorrect statement among the following regarding diamond and graphite is',
      [
        'Graphite has layered structure and layers are held by van der Waals forces.',
        'Graphite cleaves easily between the layers so used as a dry lubricant.',
        'Density of Diamond is more than that of graphite.',
        'Diamond is covalent so it has low melting point.',
      ],
      4,
      'Diamond has a giant 3D covalent network involving strong C–C bonds, which are very difficult to break, giving it an extraordinarily high melting point.'
    ),
    mcq(
      ID,
      7,
      'Consider the reaction sequence: CH₃Cl + Si —(Cu powder, 570 K)→ (B) —(H₂O)→ (C) —(Polymerise, –H₂O)→ (D, Linear silicon polymer). The repeating unit in D is',
      ['–((CH₃)₃SiO)–', '–((CH₃)₂SiO)–', '–(CH₃SiO₂)–', '–(CH₃SiO)–'],
      2,
      '2CH₃Cl + Si → (CH₃)₂SiCl₂ (B) —(+2H₂O)→ (CH₃)₂Si(OH)₂ (C) —(polymerise)→ linear silicone with repeating unit –((CH₃)₂SiO)–.'
    ),
    mcq(
      ID,
      8,
      'The chain length of the linear silicone polymer (D) can be controlled by adding',
      ['(CH₃)₄Si', '(CH₃)₂SiCl₂', 'CH₃SiCl₃', '(CH₃)₃SiCl'],
      4,
      'Adding (CH₃)₃SiCl hydrolyses to (CH₃)₃SiOH, which has only one –OH group and acts as a chain-terminating blocker.'
    ),
    mcq(
      ID,
      9,
      'In the above sequence (CH₃Cl + Si → B → C → D), compound (C) is',
      ['CH₃Si(OH)₃', '(CH₃)₃SiOH', '(CH₃)₂Si(OH)₂', '(CH₃)₂SiO'],
      3,
      'Hydrolysis of dimethyldichlorosilane, (CH₃)₂SiCl₂ (B), produces dimethylsilanediol, (CH₃)₂Si(OH)₂ (C).'
    ),
    mcq(
      ID,
      10,
      'Correct statement regarding the silicone polymer (D) is/are',
      [
        'It is water repelling in nature',
        'It has high dielectric strength and thermal stability',
        'It is used as grease',
        'All of these',
      ],
      4,
      'Silicones are surrounded by non-polar alkyl groups, making them water repelling, thermally stable, high in dielectric strength, and useful as sealants, greases, and waterproofing agents.'
    ),

    // SECTION-IV: NEET PYQs (1988–2026)
    ...chem11Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc11Module,
  ],
};
