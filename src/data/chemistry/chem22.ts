import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem22Pyqs } from '../pyq/chem22Pyq';
import { sc22Module } from '../sahilChemistry/sc22';

const ID = 'chem-ch22';

export const chem22: ChapterMeta = {
  id: ID,
  code: '22',
  title: 'The d- and f-Block Elements',
  shortTitle: 'd- and f-Block',
  classLevel: 'Class XII',
  subject: 'chemistry',
  maxMarks: 648,
  questions: [
    // SECTION-I: NCERT Liners (1-40)
    tf(ID, 1, 'General outer orbitals electronic configuration of d-block elements: (n–1)d¹⁻¹⁰ ns¹⁻².', true, 'NCERT-XII, Pg. 216'),
    tf(ID, 2, 'Melting point: Cr > V > Ti > Mn.', true, 'NCERT-XII, Pg. 218'),
    tf(ID, 3, 'Generally metals of second and third transition series have greater enthalpies of atomisation than corresponding elements of first transition series.', true, 'NCERT-XII, Pg. 219'),
    tf(ID, 4, 'The filling of 4f before 5d orbital results in a regular decrease in atomic radii of lanthanoid elements called lanthanoid contraction.', true, 'NCERT-XII, Pg. 219'),
    tf(ID, 5, 'All Cu(II) halides are known except the fluorides.', false, 'NCERT-XII, Pg. 226'),
    tf(ID, 6, 'In 3d series elements enthalpy of atomisation of Mn is lowest.', false, 'NCERT-XII, Pg. 221'),
    tf(ID, 7, 'Ionisation energy of Mn⁺ is higher than Cr⁺.', false, 'NCERT-XII, Pg. 222'),
    tf(ID, 8, 'Third ionisation enthalpy of Fe is lower than that of Mn.', true, 'NCERT-XII, Pg. 222'),
    tf(ID, 9, 'Scandium(II) is virtually unknown.', true, 'NCERT-XII, Pg. 223'),
    tf(ID, 10, 'The E°(M²⁺/M) values for Mn, Ni and Zn are less negative than expected from the trend.', false, 'NCERT-XII, Pg. 224'),
    tf(ID, 11, 'Cr²⁺ is oxidising and Mn³⁺ is reducing.', false, 'NCERT-XII, Pg. 224'),
    tf(ID, 12, 'The E°(M²⁺/M) for copper is positive.', true, 'NCERT-XII, Pg. 224'),
    tf(ID, 13, 'Cu²⁺(aq.) is more stable than Cu⁺(aq.) due to the much more negative ΔhydH° of Cu²⁺(aq.) than Cu⁺(aq.).', true, 'NCERT-XII, Pg. 226'),
    tf(ID, 14, 'The highest Mn fluoride is MnF₇.', false, 'NCERT-XII, Pg. 226'),
    tf(ID, 15, 'Ferrates (VI) [FeO₄]²⁻ readily decompose to Fe₂O₃ and O₂.', true, 'NCERT-XII, Pg. 226'),
    tf(ID, 16, 'Oxidising power: VO₂⁺ < Cr₂O₇²⁻ < MnO₄⁻.', true, 'NCERT-XII, Pg. 226'),
    tf(ID, 17, 'E° value for the Mn³⁺/Mn²⁺ couple is much more positive than that for Cr³⁺/Cr²⁺ couple.', true, 'NCERT-XII, Pg. 227'),
    tf(ID, 18, 'The magnetic moment of Co²⁺ in aqueous solution is 3.87 BM.', true, 'NCERT-XII, Pg. 228'),
    tf(ID, 19, 'Aquated Fe²⁺ is yellow coloured.', false, 'NCERT-XII, Pg. 229'),
    tf(ID, 20, 'Fe(III) catalyses the reaction between iodide and persulphate ions.', true, 'NCERT-XII, Pg. 230'),
    tf(ID, 21, 'Interstitial compounds are formed when H, C or N are trapped in the crystal lattice of d-block elements.', true, 'NCERT-XII, Pg. 230'),
    tf(ID, 22, 'Brass is an alloy of copper and zinc.', true, 'NCERT-XII, Pg. 230'),
    tf(ID, 23, 'V₂O₅ is an acidic oxide.', false, 'NCERT-XII, Pg. 231'),
    tf(ID, 24, 'Permanganate titrations in presence of hydrochloric acid are unsatisfactory.', true, 'NCERT-XII, Pg. 234'),
    tf(ID, 25, 'Pyrolusite ore is used for the preparation of potassium permanganate.', true, 'NCERT-XII, Pg. 240'),
    tf(ID, 26, 'In faintly alkaline medium permanganate oxidises iodide to iodine.', false, 'NCERT-XII, Pg. 234'),
    tf(ID, 27, 'Acidified permanganate solution oxidises oxalates to carbon dioxide.', true, 'NCERT-XII, Pg. 233'),
    tf(ID, 28, 'KMnO₄ on heating decomposes at 513 K to K₂MnO₄, MnO₂ and O₂.', true, 'NCERT-XII, Pg. 233'),
    tf(ID, 29, 'CrO₄²⁻ ⇌ (H⁺ / OH⁻) ⇌ Cr₂O₇²⁻.', true, 'NCERT-XII, Pg. 232'),
    tf(ID, 30, 'Lanthanum is an f-block element.', false, 'NCERT-XII, Pg. 234'),
    tf(ID, 31, 'Common oxidation state of lanthanoids is +3.', true, 'NCERT-XII, Pg. 235'),
    tf(ID, 32, 'Pr, Nd, Tb and Dy exhibit +4 oxidation states only in fluoride.', false, 'NCERT-XII, Pg. 235'),
    tf(ID, 33, 'All the lanthanoids are silvery white soft metals and tarnish rapidly in air.', true, 'NCERT-XII, Pg. 236'),
    tf(ID, 34, 'Mischmetal alloy consists of lanthanoid metal (~95%) and iron (~5%).', true, 'NCERT-XII, Pg. 237'),
    tf(ID, 35, 'Magnetic properties of lanthanoids are more complex than those of the actinoids.', false, 'NCERT-XII, Pg. 239'),
    tf(ID, 36, 'MnO₂ is used in dry battery cells.', true, 'NCERT-XII, Pg. 239'),
    tf(ID, 37, 'Elements of group 11 are called coinage metals.', true, 'NCERT-XII, Pg. 239'),
    tf(ID, 38, 'Yb²⁺ (Z = 70) is paramagnetic in nature.', false, 'NCERT-XII, Pg. 236'),
    tf(ID, 39, 'Ziegler catalysts (TiCl₄ with Al(CH₃)₃) are used to manufacture polyethylene.', true, 'NCERT-XII, Pg. 240'),
    tf(ID, 40, 'AgBr is used in photography industry.', true, 'NCERT-XII, Pg. 240'),

    // SECTION-II: Assertion-Reason (1-7)
    ar(ID, 1, 'Zinc, cadmium and mercury are not regarded as transition metals.', 'They have completely filled electronic (d¹⁰) configuration in their ground state as well as in their common oxidation states.', 1),
    ar(ID, 2, 'Cr(VI) in the form of dichromate in acidic medium is a strong oxidising agent, unlike MoO₃ and WO₃.', 'Mo(VI) and W(VI) are found to be more stable than Cr(VI).', 1),
    ar(ID, 3, 'Ce(IV) is unstable.', 'Lanthanoids cannot exhibit +4 oxidation state.', 4),
    ar(ID, 4, 'In transition elements, ions of the same charge in a given series show progressive decrease in radius with increasing atomic number.', 'Transition elements exhibit variable oxidation states.', 2),
    ar(ID, 5, 'Transition metals and their compounds are effective catalysts.', 'They have the ability to adopt multiple oxidation states and to form complexes.', 1),
    ar(ID, 6, '5f electrons can participate in bonding to a far greater extent than 4f electrons.', '5f orbitals are not as buried as 4f orbitals.', 1),
    ar(ID, 7, 'From titanium (Z = 22) to copper (Z = 29), a significant increase in density is observed.', 'Metallic radius increases from titanium to copper.', 3),

    // SECTION-III: Check Your Understanding (1-10)
    mcq(
      ID,
      1,
      'Consider the preparation sequence: FeCr₂O₄ + Na₂CO₃ + Air → (A) + Fe₂O₃ + CO₂; (A) + (B) → C; C + KCl → D (Orange). D is used as primary standard in volumetric analysis. Compounds A and B respectively are',
      ['Na₂Cr₂O₇ and HCl', 'Na₂Cr₂O₇ and H₂SO₄', 'Na₂CrO₄ and H₂SO₄', 'Na₂CrO₄ and NaOH'],
      3,
      '4FeCr₂O₄ + 8Na₂CO₃ + 7O₂ → 8Na₂CrO₄ (A) + 2Fe₂O₃ + 8CO₂. Then 2Na₂CrO₄ + H₂SO₄ (B) → Na₂Cr₂O₇ (C) + Na₂SO₄ + H₂O.'
    ),
    mcq(
      ID,
      2,
      'In acidic medium, orange compound D (K₂Cr₂O₇) oxidises iodides (I⁻) into',
      ['IO⁻', 'I₂', 'IO₃⁻', 'IO₄⁻'],
      2,
      'In acidic medium, K₂Cr₂O₇ oxidises KI to I₂: K₂Cr₂O₇ + 7H₂SO₄ + 6KI → Cr₂(SO₄)₃ + 4K₂SO₄ + 3I₂ + 7H₂O.'
    ),
    mcq(
      ID,
      3,
      'Select the incorrect statement among the following regarding A (Na₂CrO₄), C (Na₂Cr₂O₇), and D (K₂Cr₂O₇)',
      [
        'C is more soluble in water than D.',
        'D consists of two tetrahedra sharing one corner with Cr–O–Cr bond angle of 126°.',
        'Aqueous solution of A is yellow coloured.',
        'Oxidation state of Cr in D is +3.',
      ],
      4,
      'In K₂Cr₂O₇ (D), the oxidation state of chromium is +6, not +3.'
    ),
    mcq(
      ID,
      4,
      'Which among the following actinoid elements shows maximum number of different oxidation states in its compounds?',
      ['Pa', 'Cm', 'Lr', 'Np'],
      4,
      'Neptunium (Np) exhibits the maximum range of oxidation states (+3, +4, +5, +6, and +7) among the given actinoids.'
    ),
    mcq(
      ID,
      5,
      'Which among the following pairs of elements have nearly same atomic radii due to lanthanoid contraction?',
      ['Zr and Hf', 'Sc and Zr', 'Nb and Zr', 'Zr and Ta'],
      1,
      'Due to lanthanoid contraction, 4d and 5d elements of the same group such as Zr (Z = 40) and Hf (Z = 72) have virtually identical atomic radii.'
    ),
    mcq(
      ID,
      6,
      'The incorrect statement among the following is',
      [
        'Actinoid contraction is greater from element to element than lanthanoid contraction.',
        'Lanthanoids on reaction with H₂O give oxygen gas.',
        'Ce(+4) solutions are widely used as oxidising agent in volumetric analysis.',
        'Actinoids are highly reactive metals especially when finely divided.',
      ],
      2,
      'Lanthanoids react with water to form hydroxides and liberate hydrogen gas (H₂), not oxygen gas: 2Ln + 6H₂O → 2Ln(OH)₃ + 3H₂.'
    ),
    mcq(
      ID,
      7,
      'The correct electronic configuration of Gd (Z = 64) is',
      ['[Xe] 4f⁸ 6s²', '[Xe] 4f⁶ 5d² 6s²', '[Xe] 4f⁷ 5d¹ 6s²', '[Xe] 4f⁷ 5d² 6s¹'],
      3,
      'Gadolinium (Z = 64) attains extra stability of a half-filled 4f⁷ subshell, giving configuration [Xe] 4f⁷ 5d¹ 6s².'
    ),
    mcq(
      ID,
      8,
      'Which among the following elements does not exhibit variable oxidation state?',
      ['Ni', 'V', 'Co', 'Zn'],
      4,
      'Zinc (3d¹⁰ 4s²) shows only a single oxidation state (+2) in its compounds.'
    ),
    mcq(
      ID,
      9,
      'Which of the 3d series of the transition metals exhibits the largest number of oxidation states?',
      ['Ti', 'Mn', 'Fe', 'Cr'],
      2,
      'Manganese (3d⁵ 4s²) exhibits the greatest number of oxidation states in the 3d series: +2, +3, +4, +5, +6, and +7.'
    ),
    mcq(
      ID,
      10,
      'Which among the following elements does not exhibit +2 oxidation state?',
      ['Sc', 'Cu', 'V', 'Cr'],
      1,
      'Scandium (3d¹ 4s²) exhibits only +3 oxidation state in its compounds.'
    ),

    // SECTION-IV: NEET PYQs (1989–2026)
    ...chem22Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc22Module,
  ],
};
