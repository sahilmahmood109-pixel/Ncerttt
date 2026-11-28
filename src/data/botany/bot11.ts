import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';

const ID = 'bot-ch11';

export const bot11: ChapterMeta = {
  id: ID,
  code: '11',
  title: 'Respiration in Plants',
  shortTitle: 'Respiration in Plants',
  classLevel: 'Class XI',
  subject: 'botany',
  maxMarks: 200,
  questions: [
    // SECTION-I : NCERT Liners (20)
    tf(ID, 1, 'The breaking of C–H bonds of complex compounds through oxidation within the cells, leading to release of considerable amount of energy is called respiration.', false, 'NCERT-XI, Pg. 227'),
    tf(ID, 2, 'During oxidation within a cell, all of the energy contained in respiratory substrates is released free into the cell.', false, 'NCERT-XI, Pg. 227'),
    tf(ID, 3, 'There is very little transport of gases from one plant part to another.', true, 'NCERT-XI, Pg. 227'),
    tf(ID, 4, 'Roots, stems and leaves respire at rates far higher than animals do.', false, 'NCERT-XI, Pg. 227'),
    tf(ID, 5, 'The distance that gases must diffuse even in large, bulky plants is not great.', true, 'NCERT-XI, Pg. 228'),
    tf(ID, 6, 'During the process of respiration, oxygen is utilized, and carbon dioxide, water and energy are released as products.', true, 'NCERT-XI, Pg. 228'),
    tf(ID, 7, 'The scheme of glycolysis was given by Gustav Embden, Otto Meyerhof and J Parnas, and is often referred to as the EMP pathway.', true, 'NCERT-XI, Pg. 228'),
    tf(ID, 8, 'In plants, glucose is derived from sucrose, which is the end product of photosynthesis, or from storage carbohydrates.', true, 'NCERT-XI, Pg. 228-229'),
    tf(ID, 9, 'Phosphoenolpyruvate is the key product of glycolysis.', false, 'NCERT-XI, Pg. 229'),
    tf(ID, 10, 'One of the crucial event of aerobic respiration is the complete oxidation of pyruvate by the stepwise removal of all oxygen atoms leaving three molecules of CH₄.', false, 'NCERT-XI, Pg. 231'),
    tf(ID, 11, 'After pyruvate enters mitochondrial matrix, it undergoes oxidative decarboxylation by a complex set of reactions catalysed by pyruvic dehydrogenase.', true, 'NCERT-XI, Pg. 231'),
    tf(ID, 12, 'Isocitrate undergoes one step of decarboxylation to form succinyl CoA.', false, 'NCERT-XI, Pg. 231-232'),
    tf(ID, 13, 'Conversion of succinyl CoA to succinic acid a molecule of GTP is synthesized. This is oxidative phosphorylation.', false, 'NCERT-XI, Pg. 232'),
    tf(ID, 14, 'Ubiquinol is the oxidized ubiquinone.', false, 'NCERT-XI, Pg. 233'),
    tf(ID, 15, 'Oxidation of one molecule of NADH gives rise to 3 molecules of ATP, while that of FADH₂ produces 1 molecule of ATP.', false, 'NCERT-XI, Pg. 233'),
    tf(ID, 16, 'The presence of oxygen in aerobic respiration is vital, since it drives the whole process by removing hydrogen from the system.', true, 'NCERT-XI, Pg. 233'),
    tf(ID, 17, 'The passage of protons through the F₀ channel is coupled to the catalytic site of the F₁ component for the production of ATP.', true, 'NCERT-XI, Pg. 234'),
    tf(ID, 18, 'Fructose is the favoured substrate for respiration.', false, 'NCERT-XI, Pg. 235'),
    tf(ID, 19, 'If fatty acids were to be respired, they would first be degraded to acetyl CoA to enter the pathway.', true, 'NCERT-XI, Pg. 235'),
    tf(ID, 20, 'In living organisms, respiratory substrate is only one.', false, 'NCERT-XI, Pg. 237'),

    // SECTION-II : Assertion-Reason (10)
    ar(
      ID,
      1,
      'ATP acts as the energy currency of the cell.',
      'Energy trapped in ATP is utilised in various energy requiring processes of the organisms.',
      1
    ),
    ar(
      ID,
      2,
      'Plants have stomata and lenticels that ensure the availability of O₂.',
      'Plants require CO₂ for respiration and they give out O₂.',
      3
    ),
    ar(
      ID,
      3,
      'When plant cell is photosynthesising, there is no shortage of O₂.',
      'O₂ is released within the cell, during photosynthesis.',
      1
    ),
    ar(
      ID,
      4,
      'Although the aerobic process of respiration takes place only in the presence of O₂, the role of O₂ is limited to the terminal stage of the process.',
      'Oxygen acts as the final hydrogen acceptor in ETS.',
      1
    ),
    ar(
      ID,
      5,
      'There can be a net gain of 38 ATP molecules during aerobic respiration of one molecule of glucose.',
      'Fermentation accounts for complete breakdown of glucose.',
      3
    ),
    ar(
      ID,
      6,
      'Respiratory pathway has traditionally been considered as a catabolic process.',
      'Respiration involves breakdown of substrates.',
      1
    ),
    ar(
      ID,
      7,
      'RQ of carbohydrates on its complete oxidation is equal to 1.',
      'During complete oxidation of carbohydrates, equal amounts of CO₂ and O₂ are evolved and consumed, respectively.',
      1
    ),
    ar(
      ID,
      8,
      'Oxidation of one molecule of FADH₂ gives rise to three molecules of ATP.',
      'The continued oxidation of acetyl CoA via the TCA cycle does not require the continued replenishment of oxaloacetic acid.',
      4
    ),
    ar(
      ID,
      9,
      'Fermentation takes place under anaerobic conditions in prokaryotes only.',
      'In oxidative phosphorylation, water is the ultimate acceptor of electrons.',
      4
    ),
    ar(
      ID,
      10,
      'Cytochrome c is a small protein attached to inner surface of inner membrane of mitochondria.',
      'Electrons from NADH produced in the mitochondrial matrix during citric acid cycle are oxidised by cytochrome c oxidase.',
      4
    ),

    // SECTION-III : Check Your Understanding (20)
    mcq(
      ID,
      1,
      'How many NADH molecules will be synthesized during glycolysis, if 25 molecules of sucrose are utilized?',
      ['50', '100', '25', '200'],
      2,
      '1 sucrose = 1 glucose + 1 fructose. Glucose and fructose both enter into the respiratory cycle. For every hexose sugar i.e., glucose and fructose, two molecules of NADH will be synthesized. Therefore, 25 sucrose = 50 glucose/fructose = 100 NADH molecules.'
    ),
    mcq(
      ID,
      2,
      'How many ATP molecules are utilized to form 10 molecules of fructose-6-phosphate in glycolysis? (Glucose is considered to be the respiratory substrate.)',
      ['10', '5', '20', '50'],
      3,
      'To form 1 molecule of fructose-6-phosphate from a glucose molecule, 2 ATP molecules are utilized (as per answer key: for 10 molecules, 20 molecules of ATP are used).'
    ),
    mcq(
      ID,
      3,
      'During fermentation, how much energy present in glucose is released?',
      ['Less than 7%', '15-18%', '10%', '74%'],
      1,
      'In both lactic acid and alcohol fermentation, < 7% of the energy in glucose is released.'
    ),
    mcq(
      ID,
      4,
      'All of the following reactions release CO₂ except',
      [
        'Oxidative decarboxylation of pyruvate',
        'Cellular respiration in muscles in inadequate amount of O₂',
        'Incomplete oxidation of pyruvate in yeast',
        'Tricarboxylic acid cycle',
      ],
      2,
      'During lactic acid fermentation in muscle cells, no CO₂ is released.'
    ),
    mcq(
      ID,
      5,
      'At which of the following alcohol concentration yeasts poison themselves to death during fermentation?',
      ['5-7% of ethanol', '2-5% of methanol', 'Over 15% of methanol', 'About 13% of ethanol'],
      4,
      'Yeast poison themselves to death when the concentration of alcohol reaches about 13%.'
    ),
    mcq(
      ID,
      6,
      'How many times oxidative decarboxylation takes place during complete oxidation of one molecule of pyruvate in aerobic respiration?',
      ['1', '2', '3', '4'],
      3,
      'Oxidative decarboxylation occurs in the following conversions: Pyruvate → Acetyl CoA, Citric acid → α-ketoglutaric acid, and α-ketoglutaric acid → Succinyl CoA (3 times).'
    ),
    mcq(
      ID,
      7,
      'How many ATPs are produced by substrate level phosphorylation in aerobic and anaerobic respiration, respectively, if one molecule of glucose is used?',
      ['6, 4', '4, 6', '4, 4', '6, 6'],
      1,
      'Substrate level phosphorylation (SLP) produces 4 ATP in glycolysis and 2 GTP/ATP in Krebs cycle (total 6 in aerobic respiration) and 4 ATP in anaerobic respiration.'
    ),
    mcq(
      ID,
      8,
      'How many different enzymes in aerobic respiration of glucose utilize NAD⁺ as coenzyme?',
      ['8', '4', '5', '7'],
      3,
      'G3P dehydrogenase, pyruvate dehydrogenase, isocitrate dehydrogenase, α-ketoglutarate dehydrogenase and malate dehydrogenase use NAD⁺ as coenzyme (5 enzymes).'
    ),
    mcq(
      ID,
      9,
      "How many 5C compounds are formed during Kreb's cycle, if three pyruvate molecules enter into mitochondria?",
      ['5', '10', '6', '3'],
      4,
      'One pyruvate molecule gives rise to only one molecule of α-ketoglutaric acid (5C) thus, three pyruvate molecules will form three α-ketoglutaric acid molecules.'
    ),
    mcq(
      ID,
      10,
      'If inner mitochondrial membrane is denatured by a poison, which of the following processes will not be affected?',
      [
        'Lactic acid fermentation',
        'Electron transport system',
        "Kreb's cycle",
        'Oxidative decarboxylation of pyruvate',
      ],
      1,
      'As lactic acid fermentation takes place in cytoplasm, it is not going to be affected by the damaged inner mitochondrial membrane.'
    ),
    mcq(
      ID,
      11,
      'In case of severe copper deficiency in plants, which of the following complexes of ETS will not be formed?',
      ['Complex I', 'Complex II', 'Complex III', 'Complex IV'],
      4,
      'Complex IV refers to cytochrome c oxidase complex containing cytochromes a and a₃, and two copper centres.'
    ),
    mcq(
      ID,
      12,
      'The proton gradient across the mitochondrial membrane is a result of',
      [
        'Energy of oxidation - reduction',
        'Chemiosmosis',
        'Flow of H⁺ via F₀ particle',
        'Production of GTP in mitochondrial matrix',
      ],
      1,
      'In ETS, the energy of oxidation-reduction is utilized to create the proton gradient in mitochondria.'
    ),
    mcq(
      ID,
      13,
      'All of the following are components in inner mitochondrial membrane associated with passes of protons across the membrane, except',
      [
        'NADH dehydrogenase',
        'Succinate dehydrogenase',
        'Cytochrome bc₁ complex',
        'F₀ protein complex',
      ],
      2,
      'Succinate dehydrogenase (Complex II) does not pass protons across the membrane.'
    ),
    mcq(
      ID,
      14,
      'If haemoglobin and palmitic acid are catabolized for aerobic respiration they can enter the respiratory pathway at which of the following stages?',
      ['Glycolysis', 'Krebs cycle', 'Oxidative phosphorylation', 'ETS'],
      2,
      'Proteins (haemoglobin) → Amino acid → Pyruvic acid → Krebs cycle. Fatty acid (Palmitic acid) → Acetyl CoA → Krebs cycle.'
    ),
    mcq(
      ID,
      15,
      'In which of the following cases, RQ will be infinite?',
      [
        'Proteins undergoing aerobic respiration',
        'Carbohydrates undergoing anaerobic respiration',
        'Fats undergoing cellular respiration through oxidative decarboxylation',
        'Organic acids undergoing cellular respiration by complete oxidation',
      ],
      2,
      'RQ = Volume of CO₂ evolved / Volume of O₂ consumed. As anaerobic respiration does not consume O₂, thus RQ = ∞.'
    ),
    mcq(
      ID,
      16,
      'Which of the following is mobile electron carrier between complex III and IV in ETS of mitochondria?',
      ['Ubiquinone', 'Cytochrome c', 'Cytochrome a', 'Cytochrome a₃'],
      2,
      'Cytochrome c is mobile electron carrier between complex III and complex IV.'
    ),
    mcq(
      ID,
      17,
      'Mark the incorrect statement about aerobic respiration.',
      [
        'Most common in higher organisms',
        'It involves complete oxidation of organic substances',
        'Does not take place in prokaryotes',
        'Glycolysis is the first step of aerobic respiration and it does not involve release of CO₂.',
      ],
      3,
      'Aerobic respiration takes place in aerobic prokaryotes too.'
    ),
    mcq(
      ID,
      18,
      'Select incorrect option about pyruvate dehydrogenase enzyme',
      [
        'Requires Mg⁺² as cofactor',
        'Requires NAD⁺ as coenzyme',
        'Converts pyruvic acid to acetyl CoA',
        'Converts pyruvic acid to acetaldehyde',
      ],
      4,
      'Pyruvate dehydrogenase catalyzes the oxidative decarboxylation of pyruvic acid to acetyl CoA using Mg²⁺ and NAD⁺; conversion to acetaldehyde is catalyzed by pyruvic acid decarboxylase during alcoholic fermentation (NCERT-XI, Pg. 231).'
    ),
    mcq(
      ID,
      19,
      'One of the component of complex I in ETS is',
      ['FAD', 'FMN', 'Cytochrome b', 'Cytochrome c'],
      2,
      'Complex I (NADH dehydrogenase) consists of FMN and Fe-S centres, which oxidise NADH produced in the mitochondrial matrix (NCERT-XI, Pg. 233).'
    ),
    mcq(
      ID,
      20,
      'The end product of glycolysis',
      [
        'Enters mitochondrial matrix and undergoes oxidative decarboxylation',
        'Is a 2C compound',
        'Forms 3C acetyl CoA',
        "Enters directly in Kreb's cycle",
      ],
      1,
      'Pyruvic acid (a 3C compound) is the key end product of glycolysis; in aerobic respiration it enters the mitochondrial matrix and undergoes oxidative decarboxylation to form 2C acetyl CoA (NCERT-XI, Pg. 231).'
    ),
  ],
};
