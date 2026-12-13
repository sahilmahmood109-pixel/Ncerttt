import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem06Pyqs } from '../pyq/chem06Pyq';
import { sc06Module } from '../sahilChemistry/sc06';

const ID = 'chem-ch6';

export const chem06: ChapterMeta = {
  id: ID,
  code: '6',
  title: 'Thermodynamics',
  shortTitle: 'Thermodynamics',
  classLevel: 'Class XI',
  subject: 'chemistry',
  maxMarks: 560,
  questions: [
    // SECTION-I: NCERT Liners (1-20)
    tf(ID, 1, 'For one mole of ideal gas, Cᵥ = Cₚ – R.', true, 'NCERT-XI, Pg. 169'),
    tf(ID, 2, 'No work is done during free expansion of an ideal gas.', true, 'NCERT-XI, Pg. 166'),
    tf(ID, 3, 'Heat absorbed by the system at constant pressure is equal to the change in internal energy of the system.', false, 'NCERT-XI, Pg. 169'),
    tf(ID, 4, 'Standard enthalpy of fusion for melting of ice is positive.', true, 'NCERT-XI, Pg. 171'),
    tf(ID, 5, 'The standard molar enthalpy of formation (ΔfH°) is zero for Cl₂(g) but non-zero for Br₂(g).', true, 'NCERT-XI, Pg. 173'),
    tf(ID, 6, 'Entropy is maximum for a system in equilibrium.', true, 'NCERT-XI, Pg. 183'),
    tf(ID, 7, 'Entropy of any pure crystalline substance approaches zero as temperature approaches absolute zero.', true, 'NCERT-XI, Pg. 185'),
    tf(ID, 8, 'For reversible expansion of an ideal gas under isothermal condition, ΔU = 0.', true, 'NCERT-XI, Pg. 166'),
    tf(ID, 9, 'ΔrH° = ΔfH° (CaCO₃(s)) for CaO(s) + CO₂(g) → CaCO₃(s).', false, 'NCERT-XI, Pg. 174'),
    tf(ID, 10, 'Tea placed in a thermos flask is an example of closed system.', false, 'NCERT-XI, Pg. 162'),
    tf(ID, 11, 'For adiabatic process, the change in internal energy determines the amount of work done by the system.', true, 'NCERT-XI, Pg. 166'),
    tf(ID, 12, 'ΔH = ΔU for C(s) + 2H₂O(g) → 2H₂(g) + CO₂(g).', false, 'NCERT-XI, Pg. 167'),
    tf(ID, 13, 'A reaction is spontaneous at only high temperature when ΔH and ΔS both are positive.', true, 'NCERT-XI, Pg. 186'),
    tf(ID, 14, 'Standard enthalpy of combustion is defined as the enthalpy change of a substance, when reactants undergoes combustion and produces one mole of products present in their standard states at the specified temperature.', false, 'NCERT-XI, Pg. 176'),
    tf(ID, 15, 'Specific heat capacity is the quantity of heat required to raise the temperature of one unit mass of a substance by one degree Celsius.', true, 'NCERT-XI, Pg. 168'),
    tf(ID, 16, 'Bomb calorimeter is used to determine change in internal energy for chemical reactions.', true, 'NCERT-XI, Pg. 169'),
    tf(ID, 17, 'Third law of thermodynamics is applicable to pure crystalline substances.', true, 'NCERT-XI, Pg. 185'),
    tf(ID, 18, 'Free energy of a system is minimum at equilibrium.', true, 'NCERT-XI, Pg. 186'),
    tf(ID, 19, 'First law of thermodynamics states that the energy of an isolated system is constant.', true, 'NCERT-XI, Pg. 164'),
    tf(ID, 20, 'Reversible process tends to complete in finite time.', false, 'NCERT-XI, Pg. 165'),

    // SECTION-II: Assertion-Reason (1-10)
    ar(ID, 1, 'Variables like P, V, T are called state functions.', 'Their values depend only on the state of the system and not on how it is reached.', 1),
    ar(ID, 2, 'Less heat is required to vaporise 1 mole of acetone than to vaporise 1 mole of water.', 'Molecular mass of acetone is higher than the molecular mass of water.', 2),
    ar(ID, 3, 'Heat (q) has randomising influence on the system.', 'Whenever heat is added to the system, it increases molecular motions causing increased randomness in the system.', 1),
    ar(ID, 4, 'The internal energy change during reversible isothermal expansion of an ideal gas is zero.', 'Change in internal energy is the function of temperature.', 1),
    ar(ID, 5, 'Thermodynamic properties are macroscopic in nature.', 'Law of thermodynamics apply only when a system is in equilibrium or moves from one equilibrium state to another equilibrium state.', 2),
    ar(ID, 6, 'ΔH_reaction is negative for exothermic reaction.', 'Enthalpy of reactants is greater than enthalpy of products in an exothermic reaction.', 1),
    ar(ID, 7, 'For adiabatic process, ΔU = W.', 'In an adiabatic process, no heat is transferred between the system and surrounding.', 1),
    ar(ID, 8, 'A spontaneous process is irreversible and may only be reversed by some external agency.', 'Total entropy change of a spontaneous process is positive.', 2),
    ar(ID, 9, 'Heat absorbed or evolved in a system is Q = CΔT.', 'The magnitude of rise in temperature depends on the heat capacity (C) of a substance.', 2),
    ar(ID, 10, 'Pressure is an intensive property.', 'Volume is an extensive property.', 2),

    // SECTION-III: Check Your Understanding (1-10)
    mcq(
      ID,
      1,
      'Based on the Born-Haber enthalpy diagram for NaCl (ΔfH° = –411.2, ΔsubH° = +108.4, ΔiH° = +495.6, ½ΔbondH° = +121, ΔegH° = –348.6 kJ mol⁻¹), the ΔlatticeH° for Na⁺Cl⁻(s) → Na⁺(g) + Cl⁻(g) in Born-Haber cycle is',
      ['1485.2 kJ mol⁻¹', '–787.6 kJ mol⁻¹', '–1485.2 kJ mol⁻¹', '787.6 kJ mol⁻¹'],
      4,
      'For NaCl(s) → Na⁺(g) + Cl⁻(g), ΔlatticeH° = 411.2 + 108.4 + 121 + 495.6 – 348.6 = 787.6 kJ mol⁻¹.',
      'chem6_s3_p1'
    ),
    mcq(
      ID,
      2,
      'The standard enthalpy of solution (ΔsolH°) for one mole of NaCl(s) when ΔhydH° = –783.6 kJ mol⁻¹, is',
      ['15 kJ mol⁻¹', '4 kJ mol⁻¹', '–15 kJ mol⁻¹', '–4 kJ mol⁻¹'],
      2,
      'ΔsolH° = ΔlatticeH° + ΔhydH° = 787.6 – 783.6 = +4 kJ mol⁻¹.',
      'chem6_s3_p1'
    ),
    mcq(
      ID,
      3,
      'One mole of a perfect ideal gas undergoes the cyclic process shown in the P-V diagram (A → B → C → A). The line AB in the P-V diagram represents',
      ['Isobaric expansion', 'Isochoric change', 'Isothermal expansion', 'Adiabatic expansion'],
      1,
      'AB occurs at constant pressure (2 atm) with volume increasing from 10 L to 20 L, so AB is an isobaric expansion. BC is an isochoric change and CA is isothermal compression.',
      'chem6_s3_p2'
    ),
    mcq(
      ID,
      4,
      'In the above cyclic process (A → B → C → A), which among the following property is not zero for the overall process?',
      ['ΔU', 'q', 'ΔS', 'ΔH'],
      2,
      'ΔU, ΔH and ΔS are zero for a complete cyclic process because they are state functions, whereas q is non-zero as heat is a path function.',
      'chem6_s3_p2'
    ),
    mcq(
      ID,
      5,
      'The total work done involved in the overall cyclic process (A → B → C → A) is',
      ['25.16 L atm', '–25.16 L atm', '–6.14 L atm', '+6.14 L atm'],
      3,
      'W_AB = –P(V_B – V_A) = –2(20 – 10) = –20 L atm; W_BC = 0 (isochoric); W_CA = –2.303 × PV log(V_A/V_C) = –2.303 × 20 × log(10/20) = +13.86 L atm. Total W = –20 + 13.86 = –6.14 L atm.',
      'chem6_s3_p2'
    ),
    mcq(
      ID,
      6,
      'From standard enthalpy of vaporisation data (NH₃: 23.35, H₂O: 40.79, C₆H₆: 30.8, CCl₄: 30.0 kJ mol⁻¹), which among the following has the strongest intermolecular forces of attractions?',
      ['NH₃', 'H₂O', 'C₆H₆', 'CCl₄'],
      2,
      'Higher the enthalpy of vaporisation (ΔvapH° = 40.79 kJ mol⁻¹ for H₂O), stronger are the intermolecular forces of attraction.'
    ),
    mcq(
      ID,
      7,
      'Given for benzene (C₆H₆): melting point T_f = 278.65 K and ΔfusH° = 9.83 kJ mol⁻¹. The entropy of fusion (ΔfusS) for C₆H₆(s) → C₆H₆(l) is',
      ['28.34 J mol⁻¹ K⁻¹', '27.39 J mol⁻¹ K⁻¹', '20.5 J mol⁻¹ K⁻¹', '35.27 J mol⁻¹ K⁻¹'],
      4,
      'ΔfusS = ΔfusH° / T_f = 9.83 / 278.65 = 0.03527 kJ mol⁻¹ K⁻¹ = 35.27 J mol⁻¹ K⁻¹.'
    ),
    mcq(
      ID,
      8,
      'Which among the following relation is true for a reaction to be spontaneous at all temperatures?',
      ['ΔH > 0, ΔS < 0', 'ΔH < 0, ΔS < 0', 'ΔH < 0, ΔS > 0', 'ΔH > 0, ΔS > 0'],
      3,
      'For a reaction to be spontaneous at all temperatures, ΔG = ΔH – TΔS must always be negative, which requires ΔH < 0 and ΔS > 0.'
    ),
    mcq(
      ID,
      9,
      'For the reaction N₂(g) + 3H₂(g) → 2NH₃(g), ΔH = –95.4 kJ and ΔS = –198.3 J K⁻¹. The temperature above/below which reaction transitions (the book states: temperature below which reaction will always be non-spontaneous; crossover temperature T = ΔH/ΔS) is',
      ['526 K', '500 K', '495 K', '481 K'],
      4,
      'T_eq = ΔH / ΔS = (–95.4 × 1000) / (–198.3) = 481 K. At T = 481 K, ΔG = 0.'
    ),
    mcq(
      ID,
      10,
      'For the reaction H₂(g) → 2H(g), the correct option is',
      ['ΔH > 0, ΔS > 0', 'ΔH < 0, ΔS > 0', 'ΔH < 0, ΔS < 0', 'ΔH > 0, ΔS < 0'],
      1,
      'Breaking H–H bond is endothermic (ΔH > 0) and increases the number of gaseous particles from 1 to 2, increasing randomness (ΔS > 0).'
    ),

    // SECTION-IV: NEET PYQs (1990–2026)
    ...chem06Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc06Module,
  ],
};
