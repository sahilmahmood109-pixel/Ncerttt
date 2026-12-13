import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem18Pyqs } from '../pyq/chem18Pyq';
import { sc18Module } from '../sahilChemistry/sc18';

const ID = 'chem-ch18';

export const chem18: ChapterMeta = {
  id: ID,
  code: '18',
  title: 'Chemical Kinetics',
  shortTitle: 'Chemical Kinetics',
  classLevel: 'Class XII',
  subject: 'chemistry',
  maxMarks: 520,
  questions: [
    // SECTION-I: NCERT Liners (1-26)
    tf(ID, 1, 'Unit of rate of chemical reaction is concentration time⁻¹.', true, 'NCERT-XII, Pg. 97'),
    tf(ID, 2, '(–d[R]/dt) represents the instantaneous rate of a reaction.', true, 'NCERT-XII, Pg. 98'),
    tf(ID, 3, 'Rate law is the expression in which rate is given in the terms of molar concentration of reactants with each term raised to the stoichiometric coefficient of the reacting species in a balanced chemical equation.', false, 'NCERT-XII, Pg. 101'),
    tf(ID, 4, 'The sum of powers of the concentration of the reactants in the rate law expression is called the order of that chemical reaction.', true, 'NCERT-XII, Pg. 102'),
    tf(ID, 5, 'The reactions taking place in one step are called elementary reactions.', true, 'NCERT-XII, Pg. 102'),
    tf(ID, 6, 'Unit of rate constant for a second order reaction is mol L⁻¹ s⁻¹.', false, 'NCERT-XII, Pg. 103'),
    tf(ID, 7, 'The number of reacting species taking part in an elementary reaction, which must collide simultaneously in order to bring about a chemical reaction is called molecularity of a reaction.', true, 'NCERT-XII, Pg. 103'),
    tf(ID, 8, 'Molecularity is applicable to elementary as well as complex reactions.', false, 'NCERT-XII, Pg. 104'),
    tf(ID, 9, 'Order of a reaction can be zero and even a fraction.', true, 'NCERT-XII, Pg. 104'),
    tf(ID, 10, 'The decomposition of gaseous ammonia on a hot platinum surface is a first order reaction at high pressure.', false, 'NCERT-XII, Pg. 106'),
    tf(ID, 11, 'The thermal decomposition of HI on gold surface is an example of zero order reaction.', true, 'NCERT-XII, Pg. 106'),
    tf(ID, 12, 'For zero order reaction: k = ([R]₀ – [R]) / t.', true, 'NCERT-XII, Pg. 106'),
    tf(ID, 13, 'Hydrogenation of ethene is an example of zero order reaction.', false, 'NCERT-XII, Pg. 107'),
    tf(ID, 14, 'For first order reaction t₁/₂ is independent of [R]₀.', true, 'NCERT-XII, Pg. 111'),
    tf(ID, 15, 'Inversion of cane sugar is an example of pseudo first order reaction.', true, 'NCERT-XII, Pg. 112'),
    tf(ID, 16, 'In Arrhenius equation, the factor e^(–Ea/RT) corresponds to the fraction of molecules that have kinetic energy greater than Ea.', true, 'NCERT-XII, Pg. 114'),
    tf(ID, 17, 'Inhibitor is the substance which decreases the rate of reaction.', true, 'NCERT-XII, Pg. 116'),
    tf(ID, 18, 'A catalyst can alter the Gibbs energy of a reaction.', false, 'NCERT-XII, Pg. 116'),
    tf(ID, 19, 'A catalyst catalyses the forward reaction more than a backward reaction.', false, 'NCERT-XII, Pg. 116'),
    tf(ID, 20, 'The number of collisions per second per unit volume of the reaction mixture is known as collision frequency (Z).', true, 'NCERT-XII, Pg. 117'),
    tf(ID, 21, 'Modified form of Arrhenius equation is: k = P Z_AB e^(–Ea/RT).', true, 'NCERT-XII, Pg. 118'),
    tf(ID, 22, 'The rate of reaction always depends on the concentration of reactants.', false, 'NCERT-XII, Pg. 105'),
    tf(ID, 23, 'Lower the activation energy of a reaction, more will be the rate of reaction.', true, 'NCERT-XII, Pg. 113'),
    tf(ID, 24, 'For a first order reaction, t_99.99% = 8 t_90%.', false, 'NCERT-XII, Pg. 107'),
    tf(ID, 25, 'For the reaction, A + 2B → 3C, –d[A]/dt = –(1/2)d[B]/dt = (1/3)d[C]/dt.', true, 'NCERT-XII, Pg. 99'),
    tf(ID, 26, 'Minimum value of Ea for an endothermic reaction will be zero.', false, 'NCERT-XII, Pg. 117'),

    // SECTION-II: Assertion-Reason (1-9)
    ar(ID, 1, 'Rate law for any reaction cannot be predicted by merely looking at the balanced chemical equation.', 'The exponents of the concentration terms may or may not be same as their stoichiometric coefficients.', 1),
    ar(ID, 2, 'The overall order of a reaction having rate expression, Rate = k[A]^(3/2)[B]⁻¹ is 0.5.', 'The sum of powers of the concentration of the reactants in the rate law expression is called the order of that chemical reaction.', 1),
    ar(ID, 3, 'Molecularity greater than three is not observed.', 'For complex reaction, molecularity has no meaning.', 2),
    ar(ID, 4, 't₁/₂ for a zero order reaction is directly proportional to the initial concentration of the reactants.', 'For a zero order reaction, t₁/₂ = [A]₀ / k.', 3),
    ar(ID, 5, 'Increasing the temperature or decreasing the activation energy will result in an exponential increase in the rate constant.', 'According to Arrhenius equation, rate constant, k = A e^(–Ea/RT).', 1),
    ar(ID, 6, 'A catalyst increases the rate of a spontaneous reaction.', 'It does not undergo any permanent chemical change.', 2),
    ar(ID, 7, 'Catalyst does not alter the equilibrium constant of a reaction.', 'It catalyses the forward as well as backward reactions to the same extent.', 1),
    ar(ID, 8, 'Average rate cannot be used to predict the rate of a reaction at a particular instant.', 'Average rate depends upon the change in concentration of reactants or products and the time taken for that change to occur.', 2),
    ar(ID, 9, 'Molecularity and order of an elementary reaction are same.', 'The values of both molecularity and order of reaction range from 1 to 3.', 3),

    // SECTION-III: Check Your Understanding (1-10)
    mcq(
      ID,
      1,
      'For the reaction 2A + B → C, initial rate data: (i) [A]=0.05 M, [B]=0.05 M, Rate=0.045 M s⁻¹; (ii) [A]=0.10 M, [B]=0.05 M, Rate=0.090 M s⁻¹; (iii) [A]=0.20 M, [B]=0.10 M, Rate=0.72 M s⁻¹. The overall order of the reaction is',
      ['0', '3', '1', '2'],
      2,
      'Doubling [A] doubles rate (order in A = 1). Doubling both [A] and [B] increases rate by 8× (2¹ × 2²), so order in B = 2. Overall order = 1 + 2 = 3.'
    ),
    mcq(
      ID,
      2,
      'Using the same kinetic data for 2A + B → C (Rate = k[A][B]², with [A]=0.05 M, [B]=0.05 M giving Rate=0.045 M s⁻¹), the rate constant of the reaction is',
      ['4.2 × 10² M⁻² s⁻¹', '5.4 × 10² M⁻¹ s⁻¹', '3.8 × 10² M⁻¹ s⁻¹', '3.6 × 10² M⁻² s⁻¹'],
      4,
      'k = Rate / ([A][B]²) = 0.045 / (0.05 × 0.05²) = 0.045 / 0.000125 = 360 = 3.6 × 10² M⁻² s⁻¹.'
    ),
    mcq(
      ID,
      3,
      'For the above reaction (Rate = 3.6 × 10² [A][B]²), the reaction rate when [A] and [B] are 0.25 M and 0.15 M respectively will be',
      ['1.852 M s⁻¹', '2.666 M s⁻¹', '2.025 M s⁻¹', '3.233 M s⁻¹'],
      3,
      'Rate = 3.6 × 10² × (0.25) × (0.15)² = 360 × 0.25 × 0.0225 = 2.025 M s⁻¹.'
    ),
    mcq(
      ID,
      4,
      'For the above reaction (Rate = k[A][B]²), if B is present in excess then overall order of the reaction will be',
      ['0', '2', '1', '3'],
      3,
      'When B is in large excess, [B] remains essentially constant, so Rate = k\'[A]¹ (pseudo first order, overall order = 1).'
    ),
    mcq(
      ID,
      5,
      'The rate constant for a first order reaction whose reaction rate is 0.06 M s⁻¹ at 10 minutes and 0.02 M s⁻¹ at 20 minutes will be nearly',
      ['1.83 × 10⁻³ s⁻¹', '2.45 × 10⁻³ s⁻¹', '3.42 × 10⁻² s⁻¹', '1.45 × 10⁻² s⁻¹'],
      1,
      'k = [1 / (t₂ – t₁)] ln(Rate₁ / Rate₂) = [1 / (10 × 60)] ln(0.06 / 0.02) = (ln 3) / 600 = 1.0986 / 600 ≈ 1.83 × 10⁻³ s⁻¹.'
    ),
    mcq(
      ID,
      6,
      'If 75% of a first order reaction is completed in 80 minutes, 50% of the same reaction would be completed in',
      ['20 minute', '40 minute', '60 minute', '10 minute'],
      2,
      'For a first order reaction, t_75% = 2 × t_50%, so t_50% = 80 / 2 = 40 minutes.'
    ),
    mcq(
      ID,
      7,
      'For the first order reaction, A(g) → B(g) + 2C(g), if P_i is the initial pressure of A and P_t is the total pressure at time t, then the rate constant (k) of the reaction is given by',
      [
        'k = (2.303 / t) log(3P_i / (2P_i – P_t))',
        'k = (2.303 / t) log(P_i / (2P_i – P_t))',
        'k = (2.303 / t) log(P_i / (3P_i – P_t))',
        'k = (2.303 / t) log(2P_i / (3P_i – P_t))',
      ],
      4,
      'At time t: P_A = P_i – x, P_B = x, P_C = 2x ⇒ P_t = P_i + 2x ⇒ x = (P_t – P_i)/2 ⇒ P_A = (3P_i – P_t)/2. Thus k = (2.303/t) log(2P_i / (3P_i – P_t)).'
    ),
    mcq(
      ID,
      8,
      'For a first order reaction X → Y, the temperature (T) dependent rate constant (k) is given by log k = –(3000)(1/T) + 4. The activation energy (Ea) and pre-exponential factor (A) respectively are',
      ['57.44 kJ mol⁻¹ and 4 s⁻¹', '43.11 kJ mol⁻¹ and 1 × 10⁻⁴ s⁻¹', '57.44 kJ mol⁻¹ and 1 × 10⁴ s⁻¹', '13.81 kJ mol⁻¹ and 1 × 10⁴ s⁻¹'],
      3,
      'Comparing with log k = log A – Ea/(2.303 RT): log A = 4 ⇒ A = 1 × 10⁴ s⁻¹; Ea = 2.303 × 8.314 × 3000 J mol⁻¹ = 57.44 kJ mol⁻¹.'
    ),
    mcq(
      ID,
      9,
      'The activation energy is lowered by 8.314 kJ/mol for the catalysed reaction. The ratio of the rate of the catalysed reaction to that of the uncatalysed reaction at 500 K is (given e² = 7.38)',
      ['15', '7.38', '8.37', '4.69'],
      2,
      'k_cat / k_uncat = e^((Ea – Ea\')/RT) = e^(8314 / (8.314 × 500)) = e² = 7.38.'
    ),
    mcq(
      ID,
      10,
      'The correct plot for Arrhenius equation showing variation of rate constant (k) with temperature (T) is',
      [
        'Plot (1) — Linear decrease of k with T',
        'Plot (2) — Linear increase of k with T',
        'Plot (3) — Exponential decrease of k with T',
        'Plot (4) — Exponential increase of k with T',
      ],
      4,
      'According to Arrhenius equation k = A e^(–Ea/RT), rate constant k increases exponentially with temperature T (Plot 4).',
      'chem18_s3_10'
    ),

    // SECTION-IV: NEET PYQs (1994–2026)
    ...chem18Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc18Module,
  ],
};
