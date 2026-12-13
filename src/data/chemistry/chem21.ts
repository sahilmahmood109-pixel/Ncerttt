import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem21Pyqs } from '../pyq/chem21Pyq';
import { sc21Module } from '../sahilChemistry/sc21';

const ID = 'chem-ch21';

export const chem21: ChapterMeta = {
  id: ID,
  code: '21',
  title: 'The p-Block Elements (Group 15 to 18)',
  shortTitle: 'p-Block (XII)',
  classLevel: 'Class XII',
  subject: 'chemistry',
  maxMarks: 760,
  questions: [
    // SECTION-I: NCERT Liners (1-59)
    tf(ID, 1, 'Arsenic and antimony are metalloids.', true, 'NCERT-XII, Pg. 172'),
    tf(ID, 2, 'Melting point of Bi is more than that of Sb.', false, 'NCERT-XII, Pg. 171'),
    tf(ID, 3, 'Potassium nitrate is known as Chile saltpetre.', false, 'NCERT-XII, Pg. 170'),
    tf(ID, 4, 'Ca₉(PO₄)₆·CaF₂ is known as fluorapatite.', true, 'NCERT-XII, Pg. 171'),
    tf(ID, 5, 'Symbol of Moscovium (Z = 115) is Mc.', true, 'NCERT-XII, Pg. 171'),
    tf(ID, 6, 'The only well characterised Bi(V) compound is BiF₅.', true, 'NCERT-XII, Pg. 172'),
    tf(ID, 7, 'Nitrous acid disproportionates in acid solution.', true, 'NCERT-XII, Pg. 172'),
    tf(ID, 8, 'Basic nature : NH₃ > PH₃ > AsH₃ > SbH₃.', true, 'NCERT-XII, Pg. 173'),
    tf(ID, 9, 'Boiling point : NH₃ > SbH₃ > AsH₃ > PH₃.', false, 'NCERT-XII, Pg. 173'),
    tf(ID, 10, 'Thermal decomposition of barium azide gives very pure N₂(g).', true, 'NCERT-XII, Pg. 174'),
    tf(ID, 11, 'Thermal decomposition of ammonium dichromate gives NH₃(g).', false, 'NCERT-XII, Pg. 174'),
    tf(ID, 12, 'In Haber\'s process for the formation of NH₃, iron oxide with K₂O and Al₂O₃ is used as catalyst.', true, 'NCERT-XII, Pg. 176'),
    tf(ID, 13, 'Liq-NH₃ and liq-N₂ are used as refrigerant.', true, 'NCERT-XII, Pg. 175-176'),
    tf(ID, 14, 'In Haber\'s process for the manufacture of NH₃, the favourable conditions are low pressure and high temperature.', false, 'NCERT-XII, Pg. 176'),
    tf(ID, 15, 'N₂O₅ is a blue solid.', false, 'NCERT-XII, Pg. 178'),
    tf(ID, 16, 'Pb(NO₃)₂ on heating at 673 K gives N₂O.', false, 'NCERT-XII, Pg. 178'),
    tf(ID, 17, 'NO₂ is an odd electron molecule.', true, 'NCERT-XII, Pg. 179'),
    tf(ID, 18, 'On large scale nitric acid is prepared by Ostwald\'s process.', true, 'NCERT-XII, Pg. 179'),
    tf(ID, 19, 'Cu on reaction with conc. HNO₃ gives NO(g).', false, 'NCERT-XII, Pg. 180'),
    tf(ID, 20, 'Zn on reaction with dilute HNO₃ gives N₂O(g).', true, 'NCERT-XII, Pg. 180'),
    tf(ID, 21, 'In brown ring test brown complex [Fe(H₂O)₅(NO)]³⁺ is formed.', false, 'NCERT-XII, Pg. 180'),
    tf(ID, 22, 'The bond angles in P₄ molecule are only 60°.', true, 'NCERT-XII, Pg. 181'),
    tf(ID, 23, 'Phosphine is prepared by heating white phosphorus with concentrated NaOH solution in an inert atmosphere of CO₂.', true, 'NCERT-XII, Pg. 181'),
    tf(ID, 24, 'Red phosphorus is soluble in carbon disulphide.', false, 'NCERT-XII, Pg. 181'),
    tf(ID, 25, 'Calcium carbide and calcium phosphide are used in Holme\'s signals.', true, 'NCERT-XII, Pg. 182'),
    tf(ID, 26, 'White phosphorus on reaction with thionyl chloride gives PCl₅.', false, 'NCERT-XII, Pg. 182'),
    tf(ID, 27, 'PCl₃ fumes in moisture.', true, 'NCERT-XII, Pg. 183'),
    tf(ID, 28, 'All the five bonds in PCl₅ molecule are equivalent.', false, 'NCERT-XII, Pg. 183'),
    tf(ID, 29, 'Phosphorous acid on heating gives phosphoric acid and phosphine.', true, 'NCERT-XII, Pg. 184'),
    tf(ID, 30, 'Hypophosphorous acid is a good reducing agent.', true, 'NCERT-XII, Pg. 185'),
    tf(ID, 31, 'Hypophosphoric acid contains one P–P bond.', true, 'NCERT-XII, Pg. 184'),
    tf(ID, 32, 'Pyrophosphorous acid (H₄P₂O₅) is a tetrabasic acid.', false, 'NCERT-XII, Pg. 184'),
    tf(ID, 33, 'Negative electron gain enthalpy (–ΔegH): O > S > Se > Te > Po.', false, 'NCERT-XII, Pg. 186'),
    tf(ID, 34, 'Tellurium is a metalloid.', true, 'NCERT-XII, Pg. 187'),
    tf(ID, 35, 'Boiling point : H₂O > H₂Te > H₂Se > H₂S.', true, 'NCERT-XII, Pg. 188'),
    tf(ID, 36, 'All the 16th group hydrides except water possess reducing property.', true, 'NCERT-XII, Pg. 188'),
    tf(ID, 37, 'SO₂ is reducing while TeO₂ is an oxidising agent.', true, 'NCERT-XII, Pg. 188'),
    tf(ID, 38, 'Pb₃O₄ is a mixed oxide.', true, 'NCERT-XII, Pg. 190'),
    tf(ID, 39, 'Transition temperature for Rhombic Sulphur and Monoclinic Sulphur is 319 K.', false, 'NCERT-XII, Pg. 192'),
    tf(ID, 40, 'At elevated temperatures (~1000 K), sulphur predominantly exists as S₂ which is paramagnetic in nature.', true, 'NCERT-XII, Pg. 192'),
    tf(ID, 41, 'Sulphuric acid is used to manufacture more volatile acids from their corresponding salts.', true, 'NCERT-XII, Pg. 196'),
    tf(ID, 42, '(–ΔegH) : Cl > F > Br > I.', true, 'NCERT-XII, Pg. 198'),
    tf(ID, 43, 'Bond dissociation enthalpy : F₂ > Cl₂ > Br₂ > I₂.', false, 'NCERT-XII, Pg. 198'),
    tf(ID, 44, 'Bromine is a gas at room temperature.', false, 'NCERT-XII, Pg. 199'),
    tf(ID, 45, 'F₂ is strongest oxidising halogen.', true, 'NCERT-XII, Pg. 200'),
    tf(ID, 46, 'Acidic nature : HI > HBr > HCl > HF.', true, 'NCERT-XII, Pg. 201'),
    tf(ID, 47, 'Boiling point : HF > HI > HBr > HCl.', true, 'NCERT-XII, Pg. 201'),
    tf(ID, 48, 'Stability of oxides : I > Cl > Br.', true, 'NCERT-XII, Pg. 201'),
    tf(ID, 49, 'ClO₂ is used as a bleaching agent for paper pulp and textiles.', true, 'NCERT-XII, Pg. 201'),
    tf(ID, 50, 'Deacon\'s process is used for the manufacture of chlorine.', true, 'NCERT-XII, Pg. 202'),
    tf(ID, 51, 'Composition of bleaching powder is Ca(OCl)₂·CaCl₂·Ca(OH)₂·2H₂O.', true, 'NCERT-XII, Pg. 203'),
    tf(ID, 52, 'Cold and dilute NaOH on reaction with Cl₂ produces a mixture of chloride and hypochlorite.', true, 'NCERT-XII, Pg. 203'),
    tf(ID, 53, 'ClCH₂CH₂SCH₂CH₂Cl is known as tear gas.', false, 'NCERT-XII, Pg. 204'),
    tf(ID, 54, 'Aqua regia is a mixture of one part of concentrated HCl and three parts of concentrated HNO₃.', false, 'NCERT-XII, Pg. 204'),
    tf(ID, 55, 'HCl on reaction with finely powdered iron forms ferrous chloride.', true, 'NCERT-XII, Pg. 205'),
    tf(ID, 56, 'BrF₃ is used for the production of UF₆ in the enrichment of ²³⁵U.', true, 'NCERT-XII, Pg. 207'),
    tf(ID, 57, 'BrF₅ on hydrolysis gives HF and HBrO₃.', true, 'NCERT-XII, Pg. 207'),
    tf(ID, 58, 'XeF₂ on hydrolysis gives Xe, HF and O₂.', true, 'NCERT-XII, Pg. 210'),
    tf(ID, 59, 'Neon bulbs are used in botanical gardens and in greenhouses.', true, 'NCERT-XII, Pg. 211'),

    // SECTION-II: Assertion-Reason (1-15)
    ar(ID, 1, 'P can form PF₆⁻.', 'P has vacant d orbitals in the outermost shell which can be used for bonding.', 1),
    ar(ID, 2, 'In vapour state, sulphur existing as S₂ molecule is paramagnetic like O₂.', 'S₂ has two unpaired electrons in the antibonding π* orbitals.', 1),
    ar(ID, 3, 'The concentrated sulphuric acid must be added slowly into water with constant stirring.', 'It is a low volatile liquid.', 2),
    ar(ID, 4, 'Noble gases have very low melting and boiling points.', 'They have stable electronic configuration.', 2),
    ar(ID, 5, 'Helium is used in filling balloons for meteorological observations.', 'Helium is a non-inflammable and light gas.', 1),
    ar(ID, 6, 'Hypophosphorous acid is a good reducing agent.', 'It contains one P–H bond.', 3),
    ar(ID, 7, 'Single N–N bond is weaker than the single P–P bond.', 'Interelectronic repulsion of the non-bonding electrons is greater in N–N bond.', 1),
    ar(ID, 8, 'The negative electron gain enthalpy of fluorine is less than that of chlorine.', 'Fluorine is more electronegative than chlorine.', 2),
    ar(ID, 9, 'Interhalogen compounds are more reactive than halogens (except F₂).', 'X–X bond is weaker than X–X\' bond (X and X\' are different halogens).', 3),
    ar(ID, 10, 'Nitrogen has maximum covalency of four.', 'Only four orbitals (one s and three p) are available for bonding.', 1),
    ar(ID, 11, 'White phosphorus is less stable than the other allotropic forms of phosphorus.', 'White phosphorus is polymeric and consists of P₄ tetrahedra linked together.', 3),
    ar(ID, 12, 'The ionisation enthalpy of group 15 elements is much greater than that of group 14 elements in the corresponding periods.', 'Group 15 elements have extra stable half-filled p orbitals electronic configuration and smaller size.', 1),
    ar(ID, 13, 'Cr and Al do not dissolve in concentrated nitric acid.', 'They form a passive film of oxide on their surface.', 1),
    ar(ID, 14, 'From Arsenic to Bismuth, only a small increase in covalent radius is observed.', 'Arsenic is a metalloid and Bismuth is a metal.', 2),
    ar(ID, 15, 'All Halogens are coloured.', 'Halogens have maximum negative electron gain enthalpy in the corresponding periods.', 2),

    // SECTION-III: Check Your Understanding (1-11)
    mcq(
      ID,
      1,
      'Consider reactions of Cl₂(g): Cl₂ + hot conc. NaOH → A (sodium salt of oxoacid); Cl₂ + dry slaked lime → Bleaching powder; Cl₂ + SO₂ (charcoal catalyst) → B; B + white phosphorus → C —(hydrolysis)→ Oxoacid of phosphorus (D). Oxidation state of central atom in A is',
      ['1', '3', '5', '7'],
      3,
      '3Cl₂ + 6NaOH (hot & conc.) → 5NaCl + NaClO₃ (A) + 3H₂O. In NaClO₃, oxidation state of Cl is +5.'
    ),
    mcq(
      ID,
      2,
      'Which one of the following is present as an active ingredient in bleaching powder for bleaching action?',
      ['CaOCl₂', 'Ca(OCl)₂', 'CaCl₂', 'Ca(OH)₂'],
      2,
      '2Ca(OH)₂ + 2Cl₂ → Ca(OCl)₂ + CaCl₂ + 2H₂O. Hypochlorite, Ca(OCl)₂, is the active bleaching ingredient.'
    ),
    mcq(
      ID,
      3,
      'In the above sequence (Cl₂ + SO₂ —(charcoal)→ B; B + P₄ → C), compounds B and C respectively are',
      ['SOCl₂ and PCl₅', 'SO₂Cl₂ and PCl₃', 'SOCl₂ and PCl₃', 'SO₂Cl₂ and PCl₅'],
      4,
      'SO₂(g) + Cl₂(g) —(charcoal)→ SO₂Cl₂ (B, sulphuryl chloride). P₄ + 10SO₂Cl₂ → 4PCl₅ (C) + 10SO₂.'
    ),
    mcq(
      ID,
      4,
      'In the above sequence (C + H₂O → D), oxoacid D and its basicity respectively are',
      ['Orthophosphoric acid and 3', 'Phosphinic acid and 1', 'Phosphonic acid and 2', 'Hypophosphoric acid and 3'],
      1,
      'PCl₅ + 4H₂O → H₃PO₄ (orthophosphoric acid, D) + 5HCl. H₃PO₄ has three –OH groups, so its basicity is 3.'
    ),
    mcq(
      ID,
      5,
      'Neutral oxide(s) of nitrogen among the following are',
      ['NO and N₂O', 'NO and N₂O₃', 'N₂O only', 'NO, N₂O and N₂O₃'],
      1,
      'Among oxides of nitrogen, NO and N₂O are neutral oxides, whereas N₂O₃, NO₂/N₂O₄, and N₂O₅ are acidic.'
    ),
    mcq(
      ID,
      6,
      'Which among the following oxides is anhydride of nitric acid?',
      ['N₂O₃', 'NO₂', 'N₂O₅', 'N₂O'],
      3,
      'N₂O₅ + H₂O → 2HNO₃, so dinitrogen pentoxide (N₂O₅) is the anhydride of nitric acid.'
    ),
    mcq(
      ID,
      7,
      'Incorrect statement among the following regarding oxides of nitrogen is',
      [
        'NO₂ is angular molecule and N–O bond length is intermediate between a single and a double bond',
        'On heating NH₄NO₃, N₂O is obtained',
        'N₂O₃ is obtained by mixing NO and N₂O₄ at 250 K',
        'Covalence of nitrogen in N₂O₅ is five',
      ],
      4,
      'Nitrogen has no d-orbitals so its maximum covalency is 4. In N₂O₅, each N atom forms 4 bonds (covalency = 4, oxidation state = +5).'
    ),
    mcq(
      ID,
      8,
      'In the Contact process for manufacture of sulphuric acid, the catalyst used in the catalytic converter is',
      ['Al₂O₃(s)', 'V₂O₅(s)', 'Fe₂O₃(s)', 'MnO₂(s)'],
      2,
      'Divanadium pentoxide, V₂O₅(s), is used as the catalyst in the catalytic oxidation of SO₂ to SO₃.'
    ),
    mcq(
      ID,
      9,
      'The favourable conditions for maximum yield of SO₃(g) by the oxidation of SO₂(g) in Contact process are',
      [
        'Low temperature and low pressure',
        'High temperature and low pressure',
        'High temperature and high pressure',
        'Low temperature and high pressure',
      ],
      4,
      '2SO₂(g) + O₂(g) ⇌ 2SO₃(g), ΔH° = –196.6 kJ mol⁻¹. Since the forward reaction is exothermic and decreases gaseous moles, low temperature and high pressure favour maximum yield.'
    ),
    mcq(
      ID,
      10,
      'The formula of oleum is',
      ['H₂S₂O₈', 'H₂S₂O₇', 'H₂S₂O₆', 'H₂S₂O₃'],
      2,
      'Absorption of SO₃ in conc. H₂SO₄ yields oleum (pyrosulphuric acid): H₂SO₄ + SO₃ → H₂S₂O₇.'
    ),
    mcq(
      ID,
      11,
      'The purity of sulphuric acid obtained by Contact process is',
      ['88–90%', '50–58%', '96–98%', '72–74%'],
      3,
      'Dilution of oleum with water in the Contact process yields sulphuric acid that is 96–98% pure.'
    ),

    // SECTION-IV: NEET PYQs (1988–2026)
    ...chem21Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc21Module,
  ],
};
