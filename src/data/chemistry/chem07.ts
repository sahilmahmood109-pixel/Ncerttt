import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem07Pyqs } from '../pyq/chem07Pyq';
import { sc07Module } from '../sahilChemistry/sc07';

const ID = 'chem-ch7';

export const chem07: ChapterMeta = {
  id: ID,
  code: '7',
  title: 'Equilibrium',
  shortTitle: 'Equilibrium',
  classLevel: 'Class XI',
  subject: 'chemistry',
  maxMarks: 720,
  questions: [
    // SECTION-I: NCERT Liners (1-22)
    tf(ID, 1, 'At equilibrium, the rate of evaporation of a liquid is equal to the rate of condensation.', true, 'NCERT-XI, Pg. 185'),
    tf(ID, 2, 'Equilibrium can be established only in chemical reaction.', false, 'NCERT-XI, Pg. 185'),
    tf(ID, 3, 'The equilibrium between ice and water in a perfectly insulated thermos flask at 273 K and 1 atm pressure is static in nature.', false, 'NCERT-XI, Pg. 186'),
    tf(ID, 4, 'The temperature at which the solid and liquid phases are at equilibrium is called the normal melting point.', true, 'NCERT-XI, Pg. 186'),
    tf(ID, 5, 'Vapour pressure of water increases with the temperature.', true, 'NCERT-XI, Pg. 187'),
    tf(ID, 6, 'Boiling point of the liquid is independent on the atmospheric pressure.', false, 'NCERT-XI, Pg. 187'),
    tf(ID, 7, 'The concentration of sugar in a saturated aqueous solution depends upon the temperature.', true, 'NCERT-XI, Pg. 188'),
    tf(ID, 8, 'At equilibrium all measurable properties of the system remain constant.', true, 'NCERT-XI, Pg. 189'),
    tf(ID, 9, 'Equilibrium constant for the reverse reaction is same as that of the equilibrium constant for the reaction in the forward direction.', false, 'NCERT-XI, Pg. 193'),
    tf(ID, 10, 'For the reaction, H₂(g) + I₂(g) ⇌ 2HI(g), Kc and Kp are equal.', true, 'NCERT-XI, Pg. 197'),
    tf(ID, 11, 'For the reaction, N₂O₄(g) ⇌ 2NO₂(g), Δn = 0.', false, 'NCERT-XI, Pg. 202'),
    tf(ID, 12, 'The value of equilibrium constant is dependent of initial concentration of the reactant and products.', false, 'NCERT-XI, Pg. 198'),
    tf(ID, 13, 'If reaction quotient, Qc > Kc, then the reaction will proceed in the forward direction.', false, 'NCERT-XI, Pg. 199'),
    tf(ID, 14, 'The equilibrium constant for an exothermic reaction decreases as the temperature increases.', true, 'NCERT-XI, Pg. 204'),
    tf(ID, 15, 'Acid can turn blue litmus paper into red.', true, 'NCERT-XI, Pg. 206'),
    tf(ID, 16, 'The electrostatic forces between two charges are inversely proportional to dielectric constant of the medium.', true, 'NCERT-XI, Pg. 206'),
    tf(ID, 17, 'In aqueous solution the H⁺ ion is further hydrated to give H₅O₂⁺, H₇O₃⁺ and H₉O₄⁺.', true, 'NCERT-XI, Pg. 207'),
    tf(ID, 18, 'The conjugate acid-base pair differ by only one proton.', true, 'NCERT-XI, Pg. 208'),
    tf(ID, 19, 'Ionic product of water Kw cannot change with temperature.', false, 'NCERT-XI, Pg. 211'),
    tf(ID, 20, 'HF is stronger acid than CH₃COOH.', true, 'NCERT-XI, Pg. 212'),
    tf(ID, 21, 'For polyprotic acid the higher order ionization constants (Ka₂, Ka₃) are smaller than lower order ionization constant (Ka₁).', true, 'NCERT-XI, Pg. 217'),
    tf(ID, 22, 'In the same group of the periodic table, H–A bond polarity becomes the deciding factor for determining the acid strength.', false, 'NCERT-XI, Pg. 217'),

    // SECTION-II: Assertion-Reason (1-12)
    ar(ID, 1, 'In reaction, C(s) + CO₂(g) ⇌ 2CO(g), when pressure is increased, the reaction goes in the reverse direction.', 'The number of gaseous moles decreases in the forward direction.', 3),
    ar(ID, 2, 'HCl, HI, H₂SO₄, HNO₃ are termed as strong acids.', 'They act as proton (H⁺) donors.', 2),
    ar(ID, 3, 'Precipitate formation takes place when IP > Ksp.', 'IP = Ksp is true for saturated solution.', 1),
    ar(ID, 4, 'pH of NH₄OH solution decreases when NH₄Cl is added to it.', 'NH₄Cl provides a common ion NH₄⁺ to NH₄OH.', 1),
    ar(ID, 5, 'For the reaction 2HI(g) ⇌ H₂(g) + I₂(g), change in pressure does not affect the equilibrium state.', 'For the reaction 2HI(g) ⇌ H₂(g) + I₂(g), Δng = 0.', 1),
    ar(ID, 6, 'Whenever an equilibrium is disturbed by a change in concentration, pressure or volume, the composition of the equilibrium mixture changes.', 'When a change in temperature occurs, the value of equilibrium constant, Kc is changed.', 2),
    ar(ID, 7, 'Ionisation of acetic acid is suppressed by adding sodium acetate.', 'Addition of acetate ion to acetic acid solution decreases the dissociation of acetic acid due to common ion effect.', 1),
    ar(ID, 8, 'A catalyst does not alter the concentration of the reactants and products in a state of equilibrium.', 'A catalyst increases the speed of both forward and backward reactions to the same extent.', 1),
    ar(ID, 9, 'The value of equilibrium constant is independent of initial concentrations of the reactants and products.', 'Equilibrium constant is applicable only when concentration of the reactants and products have attained their equilibrium state.', 2),
    ar(ID, 10, 'For Ni(s) + 4CO(g) ⇌ Ni(CO)₄(g), Kc = [Ni(CO)₄] / [CO]⁴.', 'For heterogeneous equilibrium, the concentrations of pure solids or liquids are not considered in the expression of equilibrium constant.', 1),
    ar(ID, 11, 'A chemical equilibrium remains undisturbed when an inert gas is added to the system at constant volume.', 'The addition of an inert gas at constant volume does not change the partial pressure or the molar concentration of the substances involved in the reaction.', 1),
    ar(ID, 12, 'AlCl₃ is a Lewis acid.', 'AlCl₃ can accept electron pair.', 1),

    // SECTION-III: Check Your Understanding (1-12)
    mcq(
      ID,
      1,
      'In which among the following mixtures common ion effect can be observed?',
      ['CH₃COOH + NaOH', 'NH₄OH + HCl', 'NaHCO₃ + H₂CO₃', 'HCl + NaCl'],
      3,
      'NaHCO₃ ⇌ Na⁺ + HCO₃⁻ and H₂CO₃ ⇌ H⁺ + HCO₃⁻ share the common ion HCO₃⁻, suppressing the dissociation of weak electrolyte H₂CO₃.'
    ),
    mcq(
      ID,
      2,
      'Ionisation constant of 0.1 M CH₃COOH is 1.7 × 10⁻⁵. The pH of 0.1 M CH₃COOH is',
      ['2.88', '4.82', '1.18', '3.18'],
      1,
      'pH = ½(pKa – log c) = ½(4.76 – log 10⁻¹) = ½(5.76) = 2.88.'
    ),
    mcq(
      ID,
      3,
      'The degree of dissociation of 0.1 M CH₃COOH solution if equal volume of 0.1 M HCl is added into the solution (Ka of CH₃COOH = 1.74 × 10⁻⁵) is',
      ['8.8 × 10⁻⁶', '3.48 × 10⁻⁵', '3.48 × 10⁻⁴', '3.48 × 10⁻⁶'],
      3,
      'After mixing equal volumes, [H⁺] from HCl = 0.05 M. By common ion effect, α = Ka / [H⁺] = (1.74 × 10⁻⁵) / 0.05 = 3.48 × 10⁻⁴.'
    ),
    mcq(
      ID,
      4,
      'Aqueous solution of which of the following salt will have the highest pH?',
      ['KCl', 'KHCO₃', 'K₂CO₃', 'NH₄Br'],
      3,
      'CO₃²⁻ undergoes anionic hydrolysis (CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻) to a greater extent than HCO₃⁻, making K₂CO₃ the most alkaline with the highest pH.'
    ),
    mcq(
      ID,
      5,
      'The pH of a solution containing equimolar mixture of NH₄OH and CH₃COOH at 27°C will be [pKa(CH₃COOH) = 4.76, pKb(NH₄OH) = 4.75]',
      ['6.005', '7.005', '8.005', '9.005'],
      2,
      'Equimolar NH₄OH + CH₃COOH forms salt CH₃COONH₄ (weak acid + weak base): pH = 7 + ½(pKa – pKb) = 7 + ½(4.76 – 4.75) = 7.005.'
    ),
    mcq(
      ID,
      6,
      'In which among the following salts only cation undergoes hydrolysis?',
      ['KCl', 'CH₃COONa', 'NaCl', 'NH₄Cl'],
      4,
      'NH₄Cl is a salt of weak base (NH₄OH) and strong acid (HCl), so only its cation NH₄⁺ undergoes hydrolysis: NH₄⁺ + H₂O ⇌ NH₄OH + H⁺.'
    ),
    mcq(
      ID,
      7,
      'Which of the following will make acidic buffer?',
      [
        '50 ml of 0.1 M CH₃COOH + 50 ml of 0.1 M NaOH',
        '50 ml of 0.1 M HCl + 100 ml of 0.1 M NaOH',
        '100 ml of 0.1 M CH₃COONa + 50 ml of 0.1 M HCl',
        '50 ml of 0.1 M NaOH + 25 ml of 0.1 M CH₃COOH',
      ],
      3,
      '10 meq CH₃COONa + 5 meq HCl leaves 5 meq CH₃COONa and forms 5 meq CH₃COOH, creating an acidic buffer mixture.'
    ),
    mcq(
      ID,
      8,
      'Solution of 0.1 N NH₄OH and 0.01 N NH₄Cl has pH 10.25. Then the pKb of NH₄OH is',
      ['5.75', '3.75', '4.75', '6.75'],
      3,
      'pOH = 14 – 10.25 = 3.75. Using pOH = pKb + log([Salt]/[Base]) ⇒ 3.75 = pKb + log(0.01/0.1) = pKb – 1 ⇒ pKb = 4.75.'
    ),
    mcq(
      ID,
      9,
      'The dissociation constant of a weak acid is 10⁻⁵. In order to prepare a buffer solution with a pH = 4, the [Salt]/[Acid] ratio should be',
      ['10', '10⁻¹', '100', '10⁻²'],
      2,
      'pH = pKa + log([Salt]/[Acid]) ⇒ 4 = 5 + log([Salt]/[Acid]) ⇒ log([Salt]/[Acid]) = –1 ⇒ [Salt]/[Acid] = 10⁻¹.'
    ),
    mcq(
      ID,
      10,
      'The solubility product of BaF₂ in water is 1.0 × 10⁻⁶ at 298 K. The molar solubility of BaF₂ is',
      ['10⁻² / 4', '10⁻² / (4)^(1/2)', '10⁻² / (4)^(1/3)', '10⁻² × (4)^(1/3)'],
      3,
      'For BaF₂ ⇌ Ba²⁺ + 2F⁻, Ksp = 4S³ ⇒ S = (Ksp / 4)^(1/3) = (1.0 × 10⁻⁶ / 4)^(1/3) = 10⁻² / (4)^(1/3).'
    ),
    mcq(
      ID,
      11,
      'The correct order of solubility for the given salts CuCl (Ksp = 1.7 × 10⁻⁶), PbCO₃ (Ksp = 7.4 × 10⁻¹⁴) and SnS (Ksp = 1.0 × 10⁻²⁵) is',
      ['CuCl > SnS > PbCO₃', 'CuCl > PbCO₃ > SnS', 'PbCO₃ > SnS > CuCl', 'SnS > PbCO₃ > CuCl'],
      2,
      'All three are AB-type salts (S = √Ksp). Since Ksp order is CuCl > PbCO₃ > SnS, solubility order is CuCl > PbCO₃ > SnS.'
    ),
    mcq(
      ID,
      12,
      'The solubility of AgCl is minimum in',
      ['H₂O', '0.1 M NaCl', 'NH₃ (aq.)', 'NaI (aq.)'],
      2,
      'In 0.1 M NaCl, Cl⁻ exerts the common ion effect on AgCl(s) ⇌ Ag⁺ + Cl⁻, suppressing its solubility to the minimum.'
    ),

    // SECTION-IV: NEET PYQs (1988–2026: Chemical & Ionic Equilibrium)
    ...chem07Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc07Module,
  ],
};
