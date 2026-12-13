import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem16Pyqs } from '../pyq/chem16Pyq';
import { sc16Module } from '../sahilChemistry/sc16';

const ID = 'chem-ch16';

export const chem16: ChapterMeta = {
  id: ID,
  code: '16',
  title: 'Solutions',
  shortTitle: 'Solutions',
  classLevel: 'Class XII',
  subject: 'chemistry',
  maxMarks: 484,
  questions: [
    // SECTION-I: NCERT Liners (1-30)
    tf(ID, 1, 'Solutions are homogeneous mixtures of two or more than two components.', true, 'NCERT-XII, Pg. 35'),
    tf(ID, 2, '10% glucose in water by mass, means 10 g of glucose is present in 100 g of water.', false, 'NCERT-XII, Pg. 36'),
    tf(ID, 3, 'The concentration of pollutants in water or atmosphere is often expressed in terms of ppm.', true, 'NCERT-XII, Pg. 37'),
    tf(ID, 4, 'Molarity (M) is defined as number of moles of solute dissolved in one litre of solution.', true, 'NCERT-XII, Pg. 38'),
    tf(ID, 5, 'Molality (m) of a solution is independent of temperature.', true, 'NCERT-XII, Pg. 39'),
    tf(ID, 6, 'Molality of a solution containing 2.5 g of ethanoic acid in 75 g of benzene is 1.56 mol kg⁻¹.', false, 'NCERT-XII, Pg. 39'),
    tf(ID, 7, 'Copper dissolved in gold is an example of solid solution.', true, 'NCERT-XII, Pg. 36'),
    tf(ID, 8, 'Lower the value of K_H at a given pressure, the lower will be the solubility of the gas in the liquid.', false, 'NCERT-XII, Pg. 41'),
    tf(ID, 9, 'People living at high altitudes or climbers have low concentration of oxygen in the blood and tissues.', true, 'NCERT-XII, Pg. 43'),
    tf(ID, 10, 'For an ideal solution of volatile liquids, the partial vapour pressure of each component of the solution is directly proportional to its mole fraction present in solution.', true, 'NCERT-XII, Pg. 44'),
    tf(ID, 11, 'For a binary mixture of equal moles of volatile liquids, at equilibrium, the vapour phase will be always rich in the component which is more volatile.', true, 'NCERT-XII, Pg. 45'),
    tf(ID, 12, 'For an ideal solution, ΔmixH = 0 and ΔmixV = 0.', true, 'NCERT-XII, Pg. 47'),
    tf(ID, 13, 'Solution of bromoethane and chloroethane behaves as an ideal solution.', true, 'NCERT-XII, Pg. 47'),
    tf(ID, 14, 'The relative lowering of vapour pressure for a solution of non-volatile solute in volatile solvent is equal to the molality of the solute in the solution.', false, 'NCERT-XII, Pg. 50'),
    tf(ID, 15, 'Molarity of a solution (density = 1.15 g/ml) containing 120 g of urea in 1000 g water is 2.05 M.', true, 'NCERT-XII, Pg. 39'),
    tf(ID, 16, 'A liquid will boil when its vapour pressure becomes equal to the atmospheric pressure.', true, 'NCERT-XII, Pg. 50'),
    tf(ID, 17, 'Unit of ebullioscopic constant (K_b) is K kg L⁻¹.', false, 'NCERT-XII, Pg. 51'),
    tf(ID, 18, 'The freezing point of a substance is the temperature at which its vapour pressure in liquid phase is equal to its vapour pressure in the solid phase.', true, 'NCERT-XII, Pg. 52'),
    tf(ID, 19, 'The freezing point of solution containing 0.1 mol of glucose in 100 g of water (K_f = 1.86 K kg mol⁻¹) is –0.186°C.', false, 'NCERT-XII, Pg. 52'),
    tf(ID, 20, 'The value of K_f can be calculated by using K_f = (R × M₁ × T_f²) / (1000 × ΔfusH).', true, 'NCERT-XII, Pg. 53'),
    tf(ID, 21, 'The flow of solvent from a concentrated solution to the dilute solution across a semipermeable membrane is known as osmosis.', false, 'NCERT-XII, Pg. 55'),
    tf(ID, 22, 'Osmotic pressure of 0.1 M aqueous glucose solution is more than that of 0.05 M aqueous urea solution at the same temperature.', true, 'NCERT-XII, Pg. 55'),
    tf(ID, 23, 'Two solutions having same osmotic pressure at a given temperature are called isotonic solutions.', true, 'NCERT-XII, Pg. 56'),
    tf(ID, 24, 'Solution containing more than 0.9% (mass / volume) sodium chloride is hypotonic with respect to living cells.', false, 'NCERT-XII, Pg. 56'),
    tf(ID, 25, 'Reverse osmosis is used in desalination of sea water.', true, 'NCERT-XII, Pg. 57'),
    tf(ID, 26, 'The value of van\'t Hoff factor for ethanoic acid in benzene is nearly 0.5.', true, 'NCERT-XII, Pg. 58'),
    tf(ID, 27, 'Relative lowering of vapour pressure is a colligative property.', true, 'NCERT-XII, Pg. 61'),
    tf(ID, 28, 'Value of K_b, molal elevation constant, depends on nature of solute.', false, 'NCERT-XII, Pg. 53'),
    tf(ID, 29, 'For a solution containing equal moles of benzene (p° = 700 mm of Hg) and toluene (600 mm of Hg) the mole fraction of benzene in vapour phase is nearly 0.54.', true, 'NCERT-XII, Pg. 45'),
    tf(ID, 30, 'Aqueous solution of urea containing 0.1 mole fraction of urea is 6.17 molal.', true, 'NCERT-XII, Pg. 39'),

    // SECTION-II: Assertion-Reason (1-10)
    ar(ID, 1, 'Mass %, mole fraction and molality are independent of temperature but molarity is a function of temperature.', 'Volume changes with temperature but the mass does not.', 1),
    ar(ID, 2, 'The saturated solution contains maximum amount of solute dissolved in given amount of solvent.', 'The solubility does not depend on temperature.', 3),
    ar(ID, 3, 'Pressure does not have any significant effect on solubility of solids in liquids.', 'Solids and liquids are highly incompressible.', 1),
    ar(ID, 4, 'The solubility of gases in liquids decreases with rise in temperature.', 'Dissolution of gases in liquids is endothermic process.', 3),
    ar(ID, 5, 'Addition of a non-volatile solute to a solvent decreases the vapour pressure of solution.', 'The decrease in vapour pressure of solution depends on the quantity of non-volatile solute present in the solution.', 1),
    ar(ID, 6, 'Mixture of chloroform and acetone forms a solution with negative deviation from Raoult\'s Law.', 'Entropy of mixing for above solution is less than zero.', 2),
    ar(ID, 7, 'The boiling point of a solution containing non-volatile solute is always higher than that of the boiling point of the pure solvent in which the solution is prepared.', 'Elevation in boiling point is directly proportional to the molal concentration of the solute in a solution.', 1),
    ar(ID, 8, 'Osmotic pressure is a colligative property.', 'It depends on the temperature.', 2),
    ar(ID, 9, 'The osmotic pressure method is more useful than other methods for determination of molar masses of macromolecules.', 'Magnitude of osmotic pressure is large even for very dilute solution.', 1),
    ar(ID, 10, 'The value of van\'t Hoff factor (i) for ethanoic acid in benzene is less than unity.', 'Molecules of ethanoic acid dimerise in benzene due to hydrogen bonding.', 1),

    // SECTION-III: Check Your Understanding (1-11)
    mcq(
      ID,
      1,
      'Two solutions A and B on mixing show positive deviation from Raoult\'s Law. If the boiling temperature of pure A and B are 340 K and 390 K respectively then the boiling temperature of resulting solution may be',
      ['393 K', '342 K', '386 K', '337 K'],
      4,
      'A solution showing large positive deviation forms a minimum-boiling azeotrope whose boiling point is lower than that of either pure liquid A (340 K) or B (390 K), so 337 K.'
    ),
    mcq(
      ID,
      2,
      'Which of the following mixture shows positive deviation from Raoult\'s Law?',
      ['Acetone + Chloroform', 'Ethanol + Acetone', 'Phenol + Aniline', 'Benzene + Toluene'],
      2,
      'Adding acetone to ethanol breaks some hydrogen bonds between ethanol molecules, weakening intermolecular attractions and causing positive deviation from Raoult\'s Law.'
    ),
    mcq(
      ID,
      3,
      'The azeotropic composition of aqueous nitric acid is',
      ['68% HNO₃ + 32% H₂O by mass', '76% HNO₃ + 28% H₂O by mass', '52% HNO₃ + 48% H₂O by mass', '45% HNO₃ + 55% H₂O by mass'],
      1,
      '68% nitric acid and 32% water by mass forms a maximum-boiling azeotrope (b.p. 393.5 K).'
    ),
    mcq(
      ID,
      4,
      'Consider the following statements:\n(A) Components of azeotropic binary mixture cannot be separated by fractional distillation\n(B) Ethanol-water azeotropic mixture contains approximately 95% by volume of ethanol\n(C) A solution containing components A and B follows Raoult\'s law if A–B attractions remain same as A–A and B–B attractive forces\nWhich are correct?',
      ['A and B only', 'B and C only', 'A, B and C', 'A and C only'],
      3,
      'All three statements (A, B, and C) accurately describe azeotropes and ideal solutions per NCERT.'
    ),
    mcq(
      ID,
      5,
      'If degree of dissociation of CaCl₂ in water is 25%, then for the solution',
      [
        '(ΔT_b)observed = 0.25 × (ΔT_b)calculated',
        '(T_b)observed = 0.25 × (T_b)calculated',
        '(ΔT_b)observed = 1.5 × (ΔT_b)calculated',
        '(T_b)observed = 1.5 × (T_b)calculated',
      ],
      3,
      'CaCl₂ → Ca²⁺ + 2Cl⁻ (n = 3). van\'t Hoff factor i = 1 + (n – 1)α = 1 + 2(0.25) = 1.5. Hence (ΔT_b)observed = 1.5 × (ΔT_b)calculated.'
    ),
    mcq(
      ID,
      6,
      'van\'t Hoff factor for ethanoic acid in aqueous medium at infinite dilution is',
      ['1', '0.5', '2', '1.33'],
      3,
      'At infinite dilution, even weak electrolytes like ethanoic acid dissociate completely into 2 ions (CH₃COO⁻ and H⁺), so i = 2.'
    ),
    mcq(
      ID,
      7,
      'The degree of dissociation of silver nitrate (AgNO₃, M = 170 g/mol) in its aqueous solution in which its observed molecular weight is 140 g/mol, will be',
      ['32.7%', '21.4%', '47.2%', '37.1%'],
      2,
      'For AgNO₃ → Ag⁺ + NO₃⁻, i = 1 + α = M_normal / M_observed = 170 / 140 = 1.214 ⇒ α = 0.214 = 21.4%.'
    ),
    mcq(
      ID,
      8,
      'For a solution containing 1 mole of KCl in 2 mole of H₂O, the relative lowering of vapour pressure is 0.4. The percentage ionisation of KCl in the solution is',
      ['33.33%', '44.66%', '28.72%', '51.25%'],
      1,
      'RLVP = (i·n) / (i·n + N) = i / (i + 2) = 0.4 ⇒ i = 0.4i + 0.8 ⇒ 0.6i = 0.8 ⇒ i = 1.333. For KCl (n = 2), α = i – 1 = 0.3333 = 33.33%.'
    ),
    mcq(
      ID,
      9,
      'The Henry Law constants of four gases P, Q, R and S in water are 38.5, 10.42, 1.26 and 2.11 bar at 298 K and 1 atm. Identify the gas having maximum solubility in water',
      ['P', 'Q', 'R', 'S'],
      3,
      'Lower the value of Henry\'s law constant K_H, higher is the solubility of the gas (x = p / K_H). R has the lowest K_H (1.26 bar), so it has maximum solubility.'
    ),
    mcq(
      ID,
      10,
      'If air contains O₂ and N₂ in 1 : 4 mole ratio, then number of moles of N₂ dissolved in two moles of water at 5 atm pressure will be (Given : K_H for N₂ in water at 25°C is 10⁵ atm)',
      ['4 × 10⁻⁵', '2 × 10⁻⁶', '6 × 10⁻⁸', '8 × 10⁻⁵'],
      4,
      'p_N₂ = 5 × (4/5) = 4 atm. By Henry\'s law, p_N₂ = K_H × (n_N₂ / n_H₂O) ⇒ 4 = 10⁵ × (n_N₂ / 2) ⇒ n_N₂ = 8 × 10⁻⁵ mol.'
    ),
    mcq(
      ID,
      11,
      'Consider the following statements:\n(A) Solubility of gases in liquids decreases with rise in temperature\n(B) To avoid bends, the tanks used by scuba divers are filled with air diluted with helium\n(C) Temperature does not have significant effect on solubility of solids in liquids\nThe correct statements are',
      ['A and B', 'B and C', 'A and C', 'A, B and C'],
      1,
      'Statements A and B are correct; statement C is false because solubility of solids in liquids is significantly affected by temperature changes.'
    ),

    // SECTION-IV: NEET PYQs (1988–2026)
    ...chem16Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc16Module,
  ],
};
