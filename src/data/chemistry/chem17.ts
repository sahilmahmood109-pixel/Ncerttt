import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem17Pyqs } from '../pyq/chem17Pyq';
import { sc17Module } from '../sahilChemistry/sc17';

const ID = 'chem-ch17';

export const chem17: ChapterMeta = {
  id: ID,
  code: '17',
  title: 'Electrochemistry',
  shortTitle: 'Electrochemistry',
  classLevel: 'Class XII',
  subject: 'chemistry',
  maxMarks: 540,
  questions: [
    // SECTION-I: NCERT Liners (1-22)
    tf(ID, 1, 'In galvanic cell, reduction takes place at cathode.', true, 'NCERT-XII, Pg. 67'),
    tf(ID, 2, 'In galvanic cell, anode is negatively charged.', true, 'NCERT-XII, Pg. 67'),
    tf(ID, 3, 'In Daniell cell, copper rod is cathode and iron rod is anode.', false, 'NCERT-XII, Pg. 67'),
    tf(ID, 4, 'Electrolytes of two half cells of a cell are intermixed through salt bridge.', false, 'NCERT-XII, Pg. 67'),
    tf(ID, 5, 'Conduction of electricity takes place due to flow of electrons through salt bridge.', false, 'NCERT-XII, Pg. 67'),
    tf(ID, 6, 'Emf of the cell is cell potential when no current is drawn from the cell.', true, 'NCERT-XII, Pg. 68'),
    tf(ID, 7, 'In the standard hydrogen half-cell, the pressure of hydrogen gas is one bar and the concentration of hydrogen ion in the solution is one molar.', true, 'NCERT-XII, Pg. 68'),
    tf(ID, 8, 'For a galvanic cell, Nernst equation can be written as E_cell = E°_cell – (RT/nF) ln Q, where Q is reaction quotient of cell reaction.', true, 'NCERT-XII, Pg. 72'),
    tf(ID, 9, 'At equilibrium state, E°_cell = 0.', false, 'NCERT-XII, Pg. 73'),
    tf(ID, 10, 'For the spontaneous cell reaction E_cell > 0 and ΔrG < 0.', true, 'NCERT-XII, Pg. 75'),
    tf(ID, 11, 'The electronic conduction decreases with increase in temperature.', true, 'NCERT-XII, Pg. 76'),
    tf(ID, 12, 'The conductivity of electrolytic solution increases with the increase in temperature.', true, 'NCERT-XII, Pg. 77'),
    tf(ID, 13, 'The conductivity of a solution at any given concentration is the conductance of one unit volume of solution kept between Pt electrodes with unit area of cross section and at distance of unit length.', true, 'NCERT-XII, Pg. 80'),
    tf(ID, 14, 'Kohlrausch law of independent migration of ions is applicable for strong electrolytes only.', false, 'NCERT-XII, Pg. 83'),
    tf(ID, 15, 'In a mercury cell, the product at cathode is Hg(l).', true, 'NCERT-XII, Pg. 88'),
    tf(ID, 16, 'For deposition of one mole of Cu from Cu₂I₂, 2F charge is required.', false, 'NCERT-XII, Pg. 88'),
    tf(ID, 17, 'Overpotential is the extra potential that has to be applied for the electrochemical reactions which are kinetically slow.', true, 'NCERT-XII, Pg. 87'),
    tf(ID, 18, 'Mercury cell is a type of secondary cell.', false, 'NCERT-XII, Pg. 88'),
    tf(ID, 19, 'The cell potential of mercury cell does not remain constant during its life.', false, 'NCERT-XII, Pg. 89'),
    tf(ID, 20, 'During discharging of lead storage battery, PbSO₄(s) on anode and cathode is converted into Pb and PbO₂ respectively.', false, 'NCERT-XII, Pg. 89'),
    tf(ID, 21, 'Fuel cell is a type of galvanic cell which converts the energy of combustion of fuels like hydrogen, methane etc. directly into electrical energy.', true, 'NCERT-XII, Pg. 90'),
    tf(ID, 22, 'Mg or Zn metals provide a sacrificial electrode which corrodes itself and saves the object.', true, 'NCERT-XII, Pg. 91'),

    // SECTION-II: Assertion-Reason (1-10)
    ar(ID, 1, 'Cu does not dissolve in HCl.', 'Hydrogen ions cannot oxidise Cu.', 1),
    ar(ID, 2, 'Platinum or gold are used as inert electrodes.', 'Electrodes of platinum and gold do not participate in the reaction but provide their surface for oxidation and reduction reactions.', 1),
    ar(ID, 3, 'Fluorine gas is the strongest oxidising agent.', 'The standard electrode potential for fluorine is highest.', 1),
    ar(ID, 4, 'Equilibrium constant of the reaction can be calculated from the corresponding E° value of the cell.', 'Higher the value of E°_cell, smaller is the value of equilibrium constant.', 3),
    ar(ID, 5, 'In manufacturing of sulphuric acid by contact process 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), the value of Kc is very high i.e., Kc = 1.7 × 10²⁶.', 'Platinum or divanadium penta-oxide (V₂O₅) is used as catalyst to increase the rate of the reaction.', 2),
    ar(ID, 6, 'When electrolytes are dissolved in water, the conductivity increases.', 'They furnish their own ions in the solution.', 1),
    ar(ID, 7, 'Conductivity always decreases with decrease in concentration for both weak and strong electrolytes.', 'Number of ions per unit volume that carry the current in a solution decreases on dilution.', 1),
    ar(ID, 8, 'Molar conductivity decreases with increase in dilution.', 'The total volume, V of solution containing 1 mole of electrolyte decreases.', 4),
    ar(ID, 9, 'For a weak electrolyte, the limiting molar conductivity cannot be obtained by extrapolation of Λm to zero concentration.', 'At infinite dilution, Λm increases steeply for weak electrolytes.', 1),
    ar(ID, 10, 'Corrosion of metals is essentially an electrochemical phenomenon.', 'Rusting of iron is an example of corrosion.', 2),

    // SECTION-III: Check Your Understanding (1-12)
    mcq(
      ID,
      1,
      'Variation of molar conductivity (Λm) with dilution is represented by the Debye-Hückel-Onsager equation Λm = Λ°m – A c^(1/2). This equation holds good for:\n(a) Non electrolyte\n(b) Strong electrolyte\n(c) Weak electrolyte',
      ['Only (a)', 'Only (b)', 'Both (b) and (c)', '(a), (b) and (c)'],
      2,
      'The linear equation Λm = Λ°m – A c^(1/2) holds good only for strong electrolytes (shown as straight line X in the plot).',
      'chem17_s3_p1'
    ),
    mcq(
      ID,
      2,
      'Select the incorrect statement among the following regarding molar conductivity (Λm)',
      [
        'When concentration of electrolyte approaches zero, the molar conductivity is known as limiting molar conductivity',
        'The value of constant \'A\' is independent of solvent and temperature for a given electrolyte',
        'The value of constant \'A\' for NaCl and KCl are same',
        'The variation of Λm for strong and weak electrolytes in a given solvent and temperature are different',
      ],
      2,
      'Constant A depends on the type of electrolyte (1-1, 2-1, etc.) as well as on the solvent and temperature.',
      'chem17_s3_p1'
    ),
    mcq(
      ID,
      3,
      'From the molar conductivity vs c^(1/2) graph, which among the following can be electrolyte \'Y\' (steeply rising curve on dilution)?',
      ['MgSO₄', 'Al₂(SO₄)₃', 'NaCl', 'CH₃COOH'],
      4,
      'Curve Y rises steeply near zero concentration, which is characteristic of a weak electrolyte such as acetic acid (CH₃COOH).',
      'chem17_s3_p1'
    ),
    mcq(
      ID,
      4,
      'Given standard reduction potentials at 298 K: Sn²⁺/Sn = –0.14 V, Ni²⁺/Ni = –0.25 V, Mg²⁺/Mg = –2.36 V, Cu²⁺/Cu = +0.34 V, Zn²⁺/Zn = –0.76 V, Fe³⁺/Fe²⁺ = +0.77 V. The cell representation with spontaneous cell reaction is',
      [
        'Cu(s) | Cu²⁺(1M) || Mg²⁺(1M) | Mg(s)',
        'Sn(s) | Sn²⁺(1M) || Ni²⁺(1M) | Ni(s)',
        'Zn(s) | Zn²⁺(1M) || Ni²⁺(1M) | Ni(s)',
        'Cu(s) | Cu²⁺(1M) || Zn²⁺(1M) | Zn(s)',
      ],
      3,
      'For Zn | Zn²⁺ || Ni²⁺ | Ni, E°_cell = E°(Ni²⁺/Ni) – E°(Zn²⁺/Zn) = –0.25 – (–0.76) = +0.51 V > 0, so the reaction is spontaneous.'
    ),
    mcq(
      ID,
      5,
      'From the above standard reduction potential data (Sn²⁺/Sn = –0.14 V, Ni²⁺/Ni = –0.25 V, Mg²⁺/Mg = –2.36 V, Cu²⁺/Cu = +0.34 V, Zn²⁺/Zn = –0.76 V, Fe³⁺/Fe²⁺ = +0.77 V), the strongest reducing agent among the following is',
      ['Zn', 'Cu', 'Sn', 'Mg'],
      4,
      'Mg has the most negative standard reduction potential (–2.36 V), making it the strongest reducing agent.'
    ),
    mcq(
      ID,
      6,
      'From the same standard reduction potential data, the strongest oxidising agent among the following is',
      ['Fe²⁺', 'Fe³⁺', 'Cu²⁺', 'Zn²⁺'],
      2,
      'Fe³⁺/Fe²⁺ has the highest positive standard reduction potential (+0.77 V), making Fe³⁺ the strongest oxidising agent.'
    ),
    mcq(
      ID,
      7,
      'In the electrochemical cell Ni(s) | Ni²⁺(1M) || Cu²⁺(1M) | Cu(s), the emf of cell is E₁. When the concentration of Ni²⁺ and Cu²⁺ are both changed to 0.01 M, the emf changes to E₂. The correct relationship between E₁ and E₂ is',
      ['E₁ > E₂', 'E₁ < E₂', 'E₁ = E₂', 'E₁ = 0 ≠ E₂'],
      3,
      'Reaction: Ni(s) + Cu²⁺(aq) → Ni²⁺(aq) + Cu(s). Since Q = [Ni²⁺]/[Cu²⁺] = 1 in both cases (1/1 and 0.01/0.01), E₁ = E₂ = E°_cell.'
    ),
    mcq(
      ID,
      8,
      'The oxidation potential of hydrogen electrode dipped in a solution of pH = 4 at 25°C and pH₂ = 1 atm, would be',
      ['0.01475 V', '0.236 V', '0.0295 V', '0.118 V'],
      2,
      'For H₂ → 2H⁺ + 2e⁻, E_ox = –(0.059/2) log([H⁺]² / pH₂) = +0.059 × pH = 0.059 × 4 = 0.236 V.'
    ),
    mcq(
      ID,
      9,
      'For a spontaneous cell reaction, which of the following is the correct relationship for ΔG° and Keq?',
      ['ΔG° < 0, Keq > 1', 'ΔG° < 0, Keq < 1', 'ΔG° > 0, Keq > 1', 'ΔG° > 0, Keq < 1'],
      1,
      'Since ΔG° = –RT ln Keq, a spontaneous reaction under standard conditions has ΔG° < 0 and Keq > 1.'
    ),
    mcq(
      ID,
      10,
      'The correct statement(s) regarding electrolysis of concentrated aqueous CuSO₄ solution using Cu electrodes is/are:\n(a) H₂ gas is produced at cathode\n(b) O₂ gas is produced at anode\n(c) Cu is oxidised at anode\n(d) Cu is deposited at cathode',
      ['(a) and (b) only', '(c) and (d) only', '(a) and (c) only', '(b) and (d) only'],
      2,
      'With active copper electrodes, Cu anode oxidises to Cu²⁺ ions while Cu²⁺ ions are reduced and deposited as Cu at the cathode.'
    ),
    mcq(
      ID,
      11,
      'During electrolysis of aqueous NaCl solution using \'Pt\' electrodes, the product(s) is/are:\n(a) H₂\n(b) Cl₂\n(c) NaOH',
      ['Only (a) and (b)', 'Only (b) and (c)', 'Only (a) and (c)', '(a), (b) and (c)'],
      4,
      'Net reaction: NaCl(aq) + H₂O(l) → NaOH(aq) + ½H₂(g) + ½Cl₂(g). All three—H₂ (cathode), Cl₂ (anode), and NaOH (solution)—are produced.'
    ),
    mcq(
      ID,
      12,
      'During electrolysis of molten Al₂O₃ using Al electrodes, moles of Al₂O₃ consumed on passing 12 F charge is',
      ['1 mole', '2 mole', '3 mole', '4 mole'],
      2,
      '1 mole of Al₂O₃ provides 2 moles of Al³⁺, requiring 2 × 3 = 6 F of charge for reduction (2Al³⁺ + 6e⁻ → 2Al). Hence 12 F reduces 2 moles of Al₂O₃.'
    ),

    // SECTION-IV: NEET PYQs (1992–2026)
    ...chem17Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc17Module,
  ],
};
