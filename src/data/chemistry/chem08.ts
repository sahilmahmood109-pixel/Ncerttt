import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';
import { chem08Pyqs } from '../pyq/chem08Pyq';
import { sc08Module } from '../sahilChemistry/sc08';

const ID = 'chem-ch8';

export const chem08: ChapterMeta = {
  id: ID,
  code: '8',
  title: 'Redox Reactions',
  shortTitle: 'Redox Reactions',
  classLevel: 'Class XI',
  subject: 'chemistry',
  maxMarks: 332,
  questions: [
    // SECTION-I: NCERT Liners (1-22)
    tf(ID, 1, 'Oxidation is the addition of oxygen / electronegative element to a substance or removal of hydrogen / electropositive element from a substance.', true, 'NCERT-XI, Pg. 264'),
    tf(ID, 2, 'On placing Zn strip in aqueous solution of Cu(NO₃)₂, blue colour of solution disappears.', true, 'NCERT-XI, Pg. 266'),
    tf(ID, 3, '2Na(s) + H₂(g) → 2NaH(g) is a redox reaction.', true, 'NCERT-XI, Pg. 264'),
    tf(ID, 4, 'Loss of electron(s) by any species is called reduction.', false, 'NCERT-XI, Pg. 265'),
    tf(ID, 5, 'Reducing agent is donor of electron(s).', true, 'NCERT-XI, Pg. 265'),
    tf(ID, 6, 'The electron releasing tendency of the metals is in the order : Zn > Cu > Ag.', true, 'NCERT-XI, Pg. 267'),
    tf(ID, 7, 'In S₈, sulphur atom bears an oxidation number of zero.', true, 'NCERT-XI, Pg. 268'),
    tf(ID, 8, 'In all its compounds, fluorine has an oxidation number of –1.', true, 'NCERT-XI, Pg. 268'),
    tf(ID, 9, 'An oxidising agent increases the oxidation number of an element in a given substance.', true, 'NCERT-XI, Pg. 269'),
    tf(ID, 10, 'In Na₂O₂, oxidation state of oxygen is –2.', false, 'NCERT-XI, Pg. 268'),
    tf(ID, 11, 'Conversion of Mn(II)O to Mn(IV)O₂ is oxidation of manganese.', true, 'NCERT-XI, Pg. 269'),
    tf(ID, 12, '3Mg(s) + N₂(g) —(Δ)→ Mg₃N₂(s) is a type of combination reaction.', true, 'NCERT-XI, Pg. 270'),
    tf(ID, 13, '2KClO₃(s) —(Δ)→ 2KCl(s) + 3O₂(g) is a type of displacement reaction.', false, 'NCERT-XI, Pg. 270'),
    tf(ID, 14, 'All alkali metals and some alkaline earth metals (Ca, Sr and Ba) which are very good reductants, will displace hydrogen from cold water.', true, 'NCERT-XI, Pg. 271'),
    tf(ID, 15, 'Fluorine is the strongest oxidising agent among all the halogens.', true, 'NCERT-XI, Pg. 271'),
    tf(ID, 16, 'In Br₃O₈, central Bromine atom is in +4 oxidation state.', true, 'NCERT-XI, Pg. 273'),
    tf(ID, 17, 'In S₄O₆²⁻ ion, each of the two extreme sulphurs exhibits oxidation state of +5 and the middle sulphurs as zero.', true, 'NCERT-XI, Pg. 273'),
    tf(ID, 18, 'MnO₄⁻ acts as a self indicator.', true, 'NCERT-XI, Pg. 277'),
    tf(ID, 19, 'The standard electrode potential (E°) of hydrogen electrode is 0.00 volts.', true, 'NCERT-XI, Pg. 278'),
    tf(ID, 20, 'A negative E° means that the redox couple is a stronger oxidising agent than the H⁺ | H₂ couple.', false, 'NCERT-XI, Pg. 279'),
    tf(ID, 21, 'Highest oxidation state of 16th group element is +6.', true, 'NCERT-XI, Pg. 269'),
    tf(ID, 22, 'ClO₃⁻ does not show disproportionation.', false, 'NCERT-XI, Pg. 272'),

    // SECTION-II: Assertion-Reason (1-15)
    ar(ID, 1, 'The term oxidation was used to describe the addition of oxygen to an element or a compound.', 'In superoxides, oxidation number of oxygen is +2.', 3),
    ar(ID, 2, 'Fluorine acts as a stronger oxidising agent than oxygen.', 'Fluorine is more electronegative than oxygen.', 2),
    ar(ID, 3, 'NaOH + HCl → NaCl + H₂O is a redox reaction.', 'Na is undergoing oxidation in above reaction.', 4),
    ar(ID, 4, 'The half reactions that involve loss of electrons are called oxidation reactions.', 'The half reactions that involve gain of electrons are called reduction reactions.', 2),
    ar(ID, 5, 'The atoms of transition elements usually display several positive oxidation states.', 'The highest oxidation number exhibited by an atom of an element generally decreases across the period in the periodic table.', 3),
    ar(ID, 6, 'In polyatomic ions, the algebraic sum of all the oxidation numbers of atoms of ions is equal to the charge on ion.', 'In ions, composed of only one atom, the oxidation number is equal to the charge on the ion.', 2),
    ar(ID, 7, 'The sum of oxidation number of three oxygen atoms and one carbon atom in the carbonate ion [CO₃]²⁻ is equal to –2.', 'The algebraic sum of the oxidation number of all the atoms in a compound must be zero.', 2),
    ar(ID, 8, 'In the following chemical reaction between H₂S(g) and Cl₂(g), H₂S(g) is oxidized to S(s): H₂S(g) + Cl₂(g) → 2HCl(g) + S(s).', 'Electropositive element, hydrogen has been removed from S.', 1),
    ar(ID, 9, 'Br⁻ and I⁻ can be identified by \'Layer test\'.', 'Br₂ and I₂ are coloured and dissolve in CCl₄ and can easily be identified from the colour of solution.', 1),
    ar(ID, 10, 'Fluorine is the best oxidant among hydrohalic compounds.', 'Hydroiodic acid is the best reductant.', 2),
    ar(ID, 11, 'In acidic medium, potassium dichromate acts as a powerful oxidising agent.', 'K₂Cr₂O₇ reduces to give Cr²⁺ in acidic medium.', 3),
    ar(ID, 12, 'P₄ + OH⁻ → PH₃ + H₂PO₂⁻ is a disproportionation reaction.', 'In above reaction, P₄ is undergoing reduction as well as oxidation.', 1),
    ar(ID, 13, 'Chlorine is used to purify drinking water.', 'Excess of chlorine is removed by treating with sulphur dioxide.', 2),
    ar(ID, 14, 'Oxidation state of hydrogen in CaH₂ is –1.', 'CaH₂ is a metal hydride and for hydrides, hydrogen is assigned the oxidation number of –1.', 1),
    ar(ID, 15, 'In the reaction, Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), Cu²⁺ ions act as oxidising agent and Zn atoms act as a reducing agent.', 'A substance which readily gain electrons from other substances is an oxidising agent while reducing agent is a substance which can lose electrons to other substances.', 1),

    // SECTION-III: Check Your Understanding (1-10)
    mcq(
      ID,
      1,
      'In the chemical reaction: xMnO₄⁻(aq) + Br⁻(aq) + H₂O(l) → yMnO₂(s) + BrO₃⁻(aq) + zOH⁻(aq), x, y and z respectively are',
      ['2, 2, 1', '1, 1, 2', '2, 2, 2', '1, 1, 4'],
      3,
      'Balanced equation in basic medium: 2MnO₄⁻(aq) + Br⁻(aq) + H₂O(l) → 2MnO₂(s) + BrO₃⁻(aq) + 2OH⁻(aq), so x = 2, y = 2, z = 2.'
    ),
    mcq(
      ID,
      2,
      'How many moles of sodium sulphite are oxidised by two moles of potassium dichromate in acidic medium?',
      ['2', '3', '4', '6'],
      4,
      'Balanced redox reaction: Cr₂O₇²⁻ + 3SO₃²⁻ + 8H⁺ → 2Cr³⁺ + 3SO₄²⁻ + 4H₂O. 1 mole of Cr₂O₇²⁻ oxidises 3 moles of SO₃²⁻, so 2 moles oxidise 6 moles.'
    ),
    mcq(
      ID,
      3,
      'In acidic and alkaline medium permanganate ion reduces to',
      ['Mn²⁺ and Mn²⁺ respectively', 'Mn²⁺ and MnO₂ respectively', 'MnO₂ and MnO₂ respectively', 'MnO₂ and Mn²⁺ respectively'],
      2,
      'In acidic medium, MnO₄⁻ reduces to Mn²⁺ (+7 → +2), whereas in neutral/weakly alkaline medium it reduces to MnO₂ (+7 → +4).'
    ),
    mcq(
      ID,
      4,
      'The product(s) formed when white phosphorus undergoes disproportionation in the alkaline medium is/are',
      ['PH₃ and H₂PO₂⁻', 'PH₃ only', 'H₃PO₃ and H₂PO₄⁻', 'H₂PO₄⁻ only'],
      1,
      'P₄(s) + 3OH⁻(aq) + 3H₂O(l) → PH₃(g) + 3H₂PO₂⁻(aq). Phosphorus goes from 0 to –3 in PH₃ and +1 in H₂PO₂⁻.'
    ),
    mcq(
      ID,
      5,
      'Which among the following species does not show disproportionation reaction?',
      ['ClO⁻', 'ClO₂⁻', 'ClO₃⁻', 'ClO₄⁻'],
      4,
      'ClO₄⁻ cannot disproportionate because chlorine is already in its highest possible oxidation state (+7).'
    ),
    mcq(
      ID,
      6,
      'Which of the following reaction is an example of disproportionation reaction?',
      [
        '2Pb(NO₃)₂(s) → 2PbO(s) + 4NO₂(g) + O₂(g)',
        'NaH(s) + H₂O(l) → NaOH(aq) + H₂(g)',
        'Cl₂(g) + 2NaOH(aq) → NaClO(aq) + NaCl(aq) + H₂O(l)',
        'CH₄(g) + 4Cl₂(g) → CCl₄(l) + 4HCl(g)',
      ],
      3,
      'In Cl₂(g) + 2NaOH(aq) → NaClO(aq) + NaCl(aq) + H₂O(l), Cl₂ (0) is simultaneously oxidised to +1 (NaClO) and reduced to –1 (NaCl).'
    ),
    mcq(
      ID,
      7,
      'Which halogen does not show a disproportionation tendency?',
      ['Br₂', 'I₂', 'F₂', 'Cl₂'],
      3,
      'Being the most electronegative element, fluorine cannot exhibit any positive oxidation state, so it cannot disproportionate.'
    ),
    mcq(
      ID,
      8,
      'Group-15 element can show highest oxidation state',
      ['+3', '+7', '+5', '+4'],
      3,
      'Group-15 elements have 5 valence electrons and show a maximum oxidation state of +5 (e.g., P in P₄O₁₀).'
    ),
    mcq(
      ID,
      9,
      'The correct oxidation state of oxygen in O₂F₂ and OF₂ respectively are',
      ['+1 and +2 respectively', '–1 and +2 respectively', '+2 and –2 respectively', '–1 and –2 respectively'],
      1,
      'Since fluorine is always –1 in compounds, oxygen has oxidation state +1 in O₂F₂ and +2 in OF₂.'
    ),
    mcq(
      ID,
      10,
      'What is the oxidation state of central \'carbon\' atom in carbon suboxide (C₃O₂)?',
      ['+4/3', 'Zero', '+2', '+2/3'],
      2,
      'In C₃O₂ (O=C=C=C=O), the two terminal carbons have +2 oxidation state and the central carbon bonded to two carbons has 0 oxidation state.'
    ),

    // SECTION-IV: NEET PYQs (1988–2026)
    ...chem08Pyqs,
    // SECTION-V: Sahil Suggested Module (Ex-I, II & III)
    ...sc08Module,
  ],
};
