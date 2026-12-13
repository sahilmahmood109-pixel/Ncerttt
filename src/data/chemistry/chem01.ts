import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem01Pyqs } from '../pyq/chem01Pyq';
import { sc01Module } from '../sahilChemistry/sc01';

const ID = 'chem-ch1';

export const chem01: ChapterMeta = {
  id: ID,
  code: '1',
  title: 'Some Basic Concepts of Chemistry',
  shortTitle: 'Basic Concepts',
  classLevel: 'Class XI',
  subject: 'chemistry',
  maxMarks: 560,
  questions: [
    // SECTION-I: NCERT Liners (1-26)
    tf(ID, 1, 'Drugs like azidothymidine and Taxol are used as remedy for the treatment of AIDS.', false, 'NCERT-XI, Pg. 4'),
    tf(ID, 2, 'Cisplatin is an effective drug in cancer therapy.', true, 'NCERT-XI, Pg. 4'),
    tf(ID, 3, 'The constituents of a compound cannot be separated into simpler substances by physical methods.', true, 'NCERT-XI, Pg. 6'),
    tf(ID, 4, 'SI units of amount of substance and time are mole and second respectively.', true, 'NCERT-XI, Pg. 7'),
    tf(ID, 5, 'The temperature which is same at both Fahrenheit and Celsius scale is –40.', true, 'NCERT-XI, Pg. 10'),
    tf(ID, 6, 'Boiling point of water on Fahrenheit scale is 212°F.', true, 'NCERT-XI, Pg. 10'),
    tf(ID, 7, 'Negative temperature on Kelvin scale is not possible.', true, 'NCERT-XI, Pg. 10'),
    tf(ID, 8, 'Scientific notation for 0.00016 is 1.6 × 10⁻³.', false, 'NCERT-XI, Pg. 11'),
    tf(ID, 9, 'Zeros at the right of a number after decimal are not significant.', false, 'NCERT-XI, Pg. 12'),
    tf(ID, 10, 'Precision refers to the agreement of a particular value to the true value of the result.', false, 'NCERT-XI, Pg. 13'),
    tf(ID, 11, 'If 7.25 is to be rounded off to 2 digits, then it should be written as 7.3.', false, 'NCERT-XI, Pg. 13'),
    tf(ID, 12, 'A given compound always contains exactly the same proportion of elements by mass.', true, 'NCERT-XI, Pg. 15'),
    tf(ID, 13, 'SO₂ and SO₃ are the two gases showing law of multiple proportions but the same is not followed by CO and CO₂.', false, 'NCERT-XI, Pg. 15'),
    tf(ID, 14, 'Law of gaseous volume was well explained by Dalton\'s atomic theory.', false, 'NCERT-XI, Pg. 16'),
    tf(ID, 15, '1 amu = 1.66056 × 10⁻²⁴ g.', true, 'NCERT-XI, Pg. 17'),
    tf(ID, 16, 'If relative abundance of 3 isotopes of carbon ¹²C, ¹³C and ¹⁴C are 98.892, 1.108 and 2 × 10⁻¹⁰ respectively, then the average atomic mass of carbon would be 12.01 u.', true, 'NCERT-XI, Pg. 17'),
    tf(ID, 17, 'Term formula unit mass is used for the compounds like CO₂, CH₄ etc.', false, 'NCERT-XI, Pg. 17'),
    tf(ID, 18, 'Mass of 5.6 L of CO₂ gas at STP is 22 g.', false, 'NCERT-XI, Pg. 18'),
    tf(ID, 19, 'Mass percentage of nitrogen in urea is 60%.', false, 'NCERT-XI, Pg. 18'),
    tf(ID, 20, 'Percentage composition is useful to check the purity of a given sample of a compound.', true, 'NCERT-XI, Pg. 19'),
    tf(ID, 21, 'A balanced chemical equation has the same number of atoms of each element on both sides of the equation. This statement is in accordance with law of conservation of mass.', true, 'NCERT-XI, Pg. 21'),
    tf(ID, 22, 'Moles of methane required to produce 88 g of CO₂ in sufficient oxygen supply is 2.', true, 'NCERT-XI, Pg. 22'),
    tf(ID, 23, 'Mass percentage of solution in which 2 g solute is added in 48 g of water is 2%.', false, 'NCERT-XI, Pg. 23'),
    tf(ID, 24, 'The volume of water to be added to change the molarity of 200 mL 0.5 M aqueous solution to 0.1 M is 800 mL.', true, 'NCERT-XI, Pg. 23'),
    tf(ID, 25, 'If the mole fraction of solute in a solution is 0.35, then mole fraction of water would be 0.75.', false, 'NCERT-XI, Pg. 23'),
    tf(ID, 26, 'Stock solution is the solution which has molarity equal to molality.', false, 'NCERT-XI, Pg. 24'),

    // SECTION-II: Assertion-Reason (1-17)
    ar(ID, 1, '232.508 can be written as 2.32508 × 10² in scientific notation.', 'In scientific notation, any number is represented in the form N × 10ⁿ (where n is an exponent having positive or negative values and N can vary between 1 to 10).', 1),
    ar(ID, 2, 'Irrespective of the source, a given compound always contains same elements in the same proportion.', 'This law is referred to as law of multiple proportions.', 3),
    ar(ID, 3, 'All the isotopes of a given element show same chemical behaviour.', 'Chemical properties of atoms are controlled by the number of electrons, which are determined by the number of protons in the nucleus that is same in all the isotopes of an element.', 1),
    ar(ID, 4, 'One gram molecule of carbon dioxide is 44 g.', 'One mole is equal to one gram molecule.', 1),
    ar(ID, 5, 'Equal mole of H₂ and N₂ have same volume at same temperature and pressure.', '1 mole gas at STP occupies 22.4 L volume.', 2),
    ar(ID, 6, 'Significant figure are meaningful digits which are known with certainty.', 'Exact numbers have infinite significant figures.', 2),
    ar(ID, 7, 'SI unit of amount of substance is mole.', 'Mole is the amount of substance of a system which contains as many elementary entities as there are atoms in 0.012 kg of carbon-12.', 2),
    ar(ID, 8, 'Glucose is a pure substance.', 'Glucose contains carbon, hydrogen and oxygen in a fixed proportion.', 1),
    ar(ID, 9, '2 g of H₂ reacts with 16 g of O₂ to give 18 g of H₂O.', 'Matter can neither be created nor destroyed in a chemical reaction.', 1),
    ar(ID, 10, 'One atomic mass unit is defined as a mass exactly equal to one twelfth the mass of one carbon-12 atom, 1 amu = 1/Nₐ gram.', 'Both 106 g of sodium carbonate and 12 g of graphite contain 1 g atom of carbon atoms.', 2),
    ar(ID, 11, '40 grams of NaOH dissolved in 200 mL of aqueous solution has molarity 5.', 'Molarity is number of moles of solute present in one litre of solution.', 1),
    ar(ID, 12, '100 g of CaCO₃ on heating forms 56 g of CaO.', '22.4 L of CO₂ is evolved at STP in the above conversion.', 2),
    ar(ID, 13, 'Molar volume of gases change considerably with temperature and pressure.', 'Molar volume of an ideal gas at STP is 22.4 L.', 2),
    ar(ID, 14, 'Molar mass is the mass of one mole of a substance in gram.', 'Molar mass of NH₃ = 17 g mol⁻¹.', 2),
    ar(ID, 15, 'Mole fraction is a unitless quantity.', 'Mole fraction is the ratio of number of moles of a particular component to the total number of moles of the solution.', 1),
    ar(ID, 16, 'Atomicity of nitrogen molecule is 2.', 'One mole of nitrogen molecule contains two mole of nitrogen atoms.', 2),
    ar(ID, 17, 'The standard unit for expressing the mass of an atom is a.m.u.', 'One a.m.u. = 1 / (6.02 × 10²³) g.', 2),

    // SECTION-III: Check Your Understanding (1-13)
    mcq(
      ID,
      1,
      'Problem 1: 1 volume of hydrogen + 1 volume of hydrogen + 1 volume of oxygen → 2 volumes of water vapour.\n\n2 volume of H₂ and 1 volume of O₂ combines to produce 2 volume of water vapour. This statement is in accordance with',
      [
        'Law of constant proportions by mass',
        'Law of multiple proportions',
        'Gay Lussac\'s law of gaseous volume',
        'Dalton\'s atomic theory',
      ],
      3,
      'According to Gay-Lussac\'s law of gaseous volumes, when gases combine or are produced in a chemical reaction they do so in a simple ratio by volume, provided all gases are at the same temperature and pressure.'
    ),
    mcq(
      ID,
      2,
      'In Haber Process, 30 L of dihydrogen and 10 L of dinitrogen were taken for reaction but the yield was only 50% of the expected product. The volumes of the various gases in the mixture post reaction are',
      [
        '15 L dihydrogen, 5 L dinitrogen and 20 L ammonia',
        '10 L dihydrogen, 5 L dinitrogen and 10 L ammonia',
        '10 L dihydrogen, 5 L dinitrogen and 20 L ammonia',
        '15 L dihydrogen, 5 L dinitrogen and 10 L ammonia',
      ],
      4,
      'N₂(g) + 3H₂(g) ⇌ 2NH₃(g). Ideally 10 L N₂ + 30 L H₂ → 20 L NH₃. At 50% yield, 5 L N₂ and 15 L H₂ react to form 10 L NH₃, leaving 5 L N₂, 15 L H₂ and 10 L NH₃.'
    ),
    mcq(
      ID,
      3,
      'Volume of oxygen gas needed for the production of 400 mL of CO₂ by the oxidation of 400 mL of carbon monoxide is',
      ['200 mL', '100 mL', '400 mL', '600 mL'],
      1,
      '2CO(g) + O₂(g) → 2CO₂(g). Therefore, 400 mL CO requires 200 mL O₂ to produce 400 mL CO₂.'
    ),
    mcq(
      ID,
      4,
      'Problem 2: Percentage composition of a compound is the relative mass of each constituent in 100 parts of it. Empirical formula represents the simplest whole number ratio of atoms, while molecular formula shows the exact number of different atoms in a molecule.\n\nThe percentage by mass of nitrogen in nitric acid is',
      ['14.63%', '20.22%', '22.22%', '28.29%'],
      3,
      'Molar mass of HNO₃ = 1 + 14 + 48 = 63 g mol⁻¹. Mass % of N = (14 / 63) × 100 = 22.22%.'
    ),
    mcq(
      ID,
      5,
      'Choose the incorrect statement from the following:',
      [
        'If the mass percentage of various elements present in a compound is known, its molecular formula can be obtained using their simple ratio',
        'Empirical formula mass and molecular mass of a compound may or may not be same',
        'Percentage by mass of carbon is more than that of oxygen in ethanol',
        'The ratio of molecular mass to empirical formula mass is always a simple whole number',
      ],
      1,
      'From mass percentages alone, only the empirical formula can be obtained; to find the molecular formula, the molar mass of the compound also needs to be known.'
    ),
    mcq(
      ID,
      6,
      'An organic compound has three elements carbon, hydrogen and oxygen in it and the mass percentage of carbon and oxygen in it is 40% and 53.34% respectively. The empirical formula and possible organic compound is',
      [
        'CH₂O and Ethanol',
        'CH₂O and Glucose',
        'C₂H₄O₂ and Ethanoic acid',
        'C₂H₄O and Ethanal',
      ],
      2,
      'C = 40/12 = 3.33, O = 53.34/16 = 3.33, H = 6.66/1 = 6.66 → ratio 1:2:1 → empirical formula CH₂O, which matches glucose (C₆H₁₂O₆).'
    ),
    mcq(
      ID,
      7,
      'Percentage of oxygen by mass in sulphuric acid is approximately',
      ['76.38%', '72.22%', '60.44%', '65.31%'],
      4,
      'In H₂SO₄ (molar mass 98 g mol⁻¹), % of O by mass = (64 / 98) × 100 = 65.31%.'
    ),
    mcq(
      ID,
      8,
      'Problem 3: In a chemical reaction, the reactant consumed completely is the limiting reagent while the remaining reactant is the excess reagent.\n\n1.6 g of methane is burnt in 9.6 g of oxygen and excess reagent is allowed to further take part in other reaction. Choose the correct option showing correct amount of excess reagent and its possible reaction.',
      [
        '0.2 mol of O₂, 2H₂ + O₂ → 2H₂O',
        '3.2 g of O₂, 2H₂ + O₂ → 2H₂O',
        '0.05 mol of CH₄, CH₄ + Cl₂ → CH₃Cl + HCl',
        '0.2 g of CH₄, CH₄ + Cl₂ → CH₃Cl + HCl',
      ],
      2,
      'CH₄ + 2O₂ → CO₂ + 2H₂O. Moles given: CH₄ = 1.6/16 = 0.1 mol; O₂ = 9.6/32 = 0.3 mol. 0.1 mol CH₄ needs 0.2 mol O₂, leaving 0.1 mol O₂ = 3.2 g O₂ as excess reagent.'
    ),
    mcq(
      ID,
      9,
      'Amount of water produced when 2 mol of CO₂ is passed through lime water is',
      ['36 g of water', '54 g of water', '72 g of water', '90 g of water'],
      1,
      'Ca(OH)₂(aq) + CO₂(g) → CaCO₃ + H₂O. 2 mol CO₂ produces 2 mol H₂O = 2 × 18 = 36 g of water.'
    ),
    mcq(
      ID,
      10,
      'Phosphine (PH₃) is a poisonous gas which decomposes to form molecular phosphorus (P₄) and hydrogen gas. If 200 mL of PH₃ decomposed then observed change in volume is',
      [
        '100 mL increase in volume',
        '100 mL decrease in volume',
        '200 mL increase in volume',
        '200 mL decrease in volume',
      ],
      1,
      '4PH₃(g) → P₄(s) + 6H₂(g). 200 mL of PH₃ gives 300 mL of H₂ (solid P₄ volume negligible). Change in volume = 300 – 200 = 100 mL increase.'
    ),
    mcq(
      ID,
      11,
      'Problem 4: Molarity represents moles of solute per litre of solution while molality represents moles of solute per kg of solvent.\n\nConsider the following statements and choose the correct option.\nStatement I: Both molality and molarity represent concentration of solution but the value of molarity remains constant over all the range of temperatures.\nStatement II: Volume is a temperature dependent property.',
      [
        'Both the statements are correct',
        'Both the statements are incorrect',
        'Statement I is correct while statement II is incorrect',
        'Statement II is correct while statement I is incorrect',
      ],
      4,
      'Volume depends on temperature, so molarity varies with temperature. Hence Statement II is correct and Statement I is incorrect.'
    ),
    mcq(
      ID,
      12,
      'Molality of a 2 M aqueous solution of glucose is (density of solution = 1.2 g mL⁻¹)',
      ['3.125 M', '2.38 m', '1.612 M', '0.612 m'],
      2,
      'In 1 L solution: mass of solution = 1200 g; moles of glucose = 2 mol (360 g). Mass of solvent = 1200 – 360 = 840 g = 0.84 kg. Molality = 2 / 0.84 = 2.38 m.'
    ),
    mcq(
      ID,
      13,
      'Mass of CH₃COOH in its 212 g of 1 molal aqueous solution is',
      ['6 g', '3 g', '12 g', '24 g'],
      3,
      '1 molal solution contains 60 g CH₃COOH in 1000 g water (total 1060 g solution). Therefore, 212 g solution contains (60 / 1060) × 212 = 12 g of CH₃COOH.'
    ),

    // SECTION-IV: NEET PYQs (1988–2026)
    ...chem01Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc01Module,
  ],
};
