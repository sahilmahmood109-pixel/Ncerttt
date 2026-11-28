import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';

const ID = 'bot-ch10';

export const bot10: ChapterMeta = {
  id: ID,
  code: '10',
  title: 'Photosynthesis in Higher Plants',
  shortTitle: 'Photosynthesis',
  classLevel: 'Class XI',
  subject: 'botany',
  maxMarks: 380,
  questions: [
    // SECTION-I : NCERT Liners (45)
    tf(ID, 1, 'Photosynthesis is a chemical process only.', false, 'NCERT-XI, Pg. 206'),
    tf(ID, 2, 'Ingenhousez showed that the green parts of the plant release oxygen.', true, 'NCERT-XI, Pg. 207'),
    tf(ID, 3, 'The first action spectrum described by T.W. Engelmann represents the absorption spectra of chlorophyll a & b.', false, 'NCERT-XI, Pg. 208'),
    tf(ID, 4, 'The proposition given by Cornelius van Neil is later proved by radio-isotopic techniques.', true, 'NCERT-XI, Pg. 208'),
    tf(ID, 5, 'Chloroplasts align themselves perpendicular to the walls of mesophyll cells, such that they get the optimum quantity of incident light.', false, 'NCERT-XI, Pg. 209'),
    tf(ID, 6, 'Membrane system of chloroplast is responsible for the synthesis of sugars whereas the matrix part is responsible for trapping of light energy.', false, 'NCERT-XI, Pg. 209'),
    tf(ID, 7, 'Wavelengths at which there is maximum absorption by chlorophyll b, also shows higher rate of photosynthesis. Thus, it can be concluded that chlorophyll b is the chief pigment associated with photosynthesis.', false, 'NCERT-XI, Pg. 210'),
    tf(ID, 8, 'Chlorophyll a protects chlorophyll b from photo-oxidation.', false, 'NCERT-XI, Pg. 211'),
    tf(ID, 9, 'PS I & PS II are named in the sequence in which they function during light reaction and not in the sequence of their discovery.', false, 'NCERT-XI, Pg. 211'),
    tf(ID, 10, 'All types of chlorophyll molecules along with carotenoids form the reaction centre.', false, 'NCERT-XI, Pg. 211'),
    tf(ID, 11, 'Reaction centre of PS I is termed as P₇₀₀ and of PS II is termed as P₆₈₀.', true, 'NCERT-XI, Pg. 211'),
    tf(ID, 12, 'Electrons released from PS II gets used up in Electron Transport System (ETS).', false, 'NCERT-XI, Pg. 212'),
    tf(ID, 13, 'Electron acceptor of PS I has greater redox potential than its LHC.', true, 'NCERT-XI, Pg. 212'),
    tf(ID, 14, 'An uphill transport of electrons in light reaction produces NADPH + H⁺.', false, 'NCERT-XI, Pg. 212'),
    tf(ID, 15, 'Z-scheme is based on arrangement of all carriers used in light reaction based on their redox potential scale.', true, 'NCERT-XI, Pg. 212'),
    tf(ID, 16, 'One water molecule is splitted to produce one molecule of oxygen.', false, 'NCERT-XI, Pg. 212'),
    tf(ID, 17, 'Living organisms have the capability of extracting energy from oxidisable substances and store this in the form of bond energy.', true, 'NCERT-XI, Pg. 212'),
    tf(ID, 18, 'Stroma lamellae membrane lacks PS II as well as NADP reductase enzyme.', true, 'NCERT-XI, Pg. 213'),
    tf(ID, 19, 'Cyclic photophosphorylation occurs when light of wavelengths below 680 nm are available for excitation.', false, 'NCERT-XI, Pg. 213'),
    tf(ID, 20, 'In mitochondria, proton accumulation takes place inside the inner membrane while in chloroplast, proton accumulation takes place outside the inner membrane.', false, 'NCERT-XI, Pg. 213'),
    tf(ID, 21, 'Protons that are produced by the splitting of water accumulate within the intermembrane space of the thylakoid.', false, 'NCERT-XI, Pg. 213'),
    tf(ID, 22, 'Primary acceptor of electron which is located towards the outer side of the membrane, transfer its electrons to a proton carrier.', true, 'NCERT-XI, Pg. 214'),
    tf(ID, 23, 'When primary acceptor of electrons passes on its electron to the electron carrier on the inner side of the membrane the proton is released into the inner side or the lumen of the membrane.', true, 'NCERT-XI, Pg. 214'),
    tf(ID, 24, 'NADP reductase is located on the lumen side of the thylakoid membrane.', false, 'NCERT-XI, Pg. 214'),
    tf(ID, 25, 'Protons required for the reduction of NADP⁺ is added to the stroma.', false, 'NCERT-XI, Pg. 214'),
    tf(ID, 26, 'The proton gradient is broken down due to the movement of protons across the membrane to the stroma through the extrinsic channel CF₀ of the ATP synthase.', false, 'NCERT-XI, Pg. 214-215'),
    tf(ID, 27, 'Chemiosmosis requires a membrane, a proton pump, a proton gradient and ATP synthase.', true, 'NCERT-XI, Pg. 215'),
    tf(ID, 28, 'Pumping of protons across the membrane to create a gradient is a passive process.', false, 'NCERT-XI, Pg. 215'),
    tf(ID, 29, 'Diffusion of protons back to stroma activates ATP synthase enzyme in chloroplasts for the formation of ATP.', true, 'NCERT-XI, Pg. 215'),
    tf(ID, 30, 'Out of three, two products of light reactions are utilized in biosynthetic phase, while one diffuses out.', true, 'NCERT-XI, Pg. 215'),
    tf(ID, 31, 'Immediately after light becomes unavailable, the biosynthetic process stops.', false, 'NCERT-XI, Pg. 215'),
    tf(ID, 32, 'After World war I, Melvin Calvin used radioisotope techniques to prove that first CO₂ fixation product was a five-carbon organic acid.', false, 'NCERT-XI, Pg. 215'),
    tf(ID, 33, 'Calvin pathway occurs only in C₃ plants.', false, 'NCERT-XI, Pg. 216'),
    tf(ID, 34, 'Reduction step of C₃ cycle involves utilization of three molecules of ATP for reduction and two of NADPH for phosphorylation per CO₂ molecule fixed.', false, 'NCERT-XI, Pg. 217'),
    tf(ID, 35, 'Reduction step is crucial if the cycle is to continue uninterrupted.', false, 'NCERT-XI, Pg. 217'),
    tf(ID, 36, 'To meet the difference in number of ATP and NADPH used in dark reaction, the cyclic phosphorylation takes place.', true, 'NCERT-XI, Pg. 218'),
    tf(ID, 37, "'Kranz' is a reflection of arrangement of cells.", true, 'NCERT-XI, Pg. 218'),
    tf(ID, 38, 'Bundle sheath cells are characterized by having low number of chloroplasts, no intercellular spaces and thin walls impervious to gaseous exchange.', false, 'NCERT-XI, Pg. 218'),
    tf(ID, 39, 'PEPCase is the most abundant enzyme in the world.', false, 'NCERT-XI, Pg. 220'),
    tf(ID, 40, 'Binding of O₂ and CO₂ to RuBisCO is non-competitive in nature.', false, 'NCERT-XI, Pg. 220'),
    tf(ID, 41, 'In the photorespiratory pathway, ATP is not synthesized but synthesis of sugars takes place.', false, 'NCERT-XI, Pg. 220'),
    tf(ID, 42, 'C₄ acid from the mesophyll is broken down in the bundle sheath cells to release CO₂ to increase the intracellular concentration of CO₂.', true, 'NCERT-XI, Pg. 220'),
    tf(ID, 43, 'Light quality, light intensity and the duration of exposure to light are all the qualities associated with light in order to understand the impact of light on photosynthesis.', true, 'NCERT-XI, Pg. 222'),
    tf(ID, 44, 'Increase in concentration of CO₂ upto 0.05% can cause an increase in CO₂ fixation rates.', true, 'NCERT-XI, Pg. 223'),
    tf(ID, 45, 'Current availability of CO₂ for plants is not limiting to C₃ plants.', false, 'NCERT-XI, Pg. 223'),

    // SECTION-II : Assertion-Reason (15)
    ar(
      ID,
      1,
      'It was inferred from the experiments performed on green & purple sulphur bacteria that the O₂ evolved by green plants comes from H₂O.',
      'Purple and green sulphur bacteria release sulphur or sulphate as oxidation product during photosynthesis.',
      1
    ),
    ar(
      ID,
      2,
      'Synthesis of ATP and NADPH during photophosphorylation is referred as light reaction.',
      'In plants, ATP and NADPH synthesis is directly driven by light.',
      1
    ),
    ar(
      ID,
      3,
      "In PS I, the reaction centre chlorophyll 'a' has an absorption peak at 700 nm.",
      'PS II reaction centre is called P 680.',
      2
    ),
    ar(
      ID,
      4,
      'The protons produced by splitting of H₂O get accumulated within the lumen of the thylakoids.',
      'Splitting of water takes place on the inner side of the thylakoid membrane.',
      1
    ),
    ar(
      ID,
      5,
      'Protons are transported across the thylakoid membrane when electrons move through the photosystems.',
      'The primary acceptor of electron, located towards the outer side of thylakoid membrane & transfers its electron to an H carrier.',
      1
    ),
    ar(
      ID,
      6,
      'Proton gradient is important during photosynthesis.',
      'Breakdown of proton gradient leads to release of energy.',
      1
    ),
    ar(
      ID,
      7,
      'Biosynthetic pathway is also called as Calvin cycle.',
      'Melvin Calvin contributed to working out the complete biosynthetic pathway.',
      1
    ),
    ar(
      ID,
      8,
      'Enzyme RuBisCO is called as RuBP Carboxylase oxygenase.',
      'RuBisCO has both oxygenation and carboxylation activity.',
      1
    ),
    ar(
      ID,
      9,
      'CO₂ fixation is decreased in C₃ plants.',
      'In C₃ plants, some O₂ binds to RuBisCO.',
      1
    ),
    ar(
      ID,
      10,
      'At any point, the rate of photosynthesis will be determined by the factor available at sub-optimal levels.',
      'During photosynthesis, usually one factor affecting CO₂ fixation is the major cause that limits its rate.',
      1
    ),
    ar(
      ID,
      11,
      'Light is rarely a limiting factor for plants except for plants in shade.',
      'For photosynthesis, light saturation occurs at 10 percent of the full sunlight.',
      1
    ),
    ar(
      ID,
      12,
      'Water stress can reduce the CO₂ availability.',
      'Water stress causes the stomata to close.',
      1
    ),
    ar(
      ID,
      13,
      'Bacterial photosynthesis is mostly oxygenic.',
      'NADPH₂, ATP and water are used during photosynthesis.',
      4
    ),
    ar(
      ID,
      14,
      'In green plants, H₂O is hydrogen donor and oxidised to O₂.',
      'Splitting of water molecules take place on the outer side of the thylakoid membrane.',
      3
    ),
    ar(
      ID,
      15,
      'Carboxylation is the most crucial step of Calvin cycle.',
      'This reaction is catalysed by the enzyme RuBP carboxylase which results in the formation of two molecules of 3-PGA.',
      2
    ),

    // SECTION-III : Check Your Understanding (35)
    mcq(
      ID,
      1,
      'Which reagent can be used to determine the essentiality of CO₂ for the process of photosynthesis.',
      ['KOH', 'K₂Cr₂O₇', 'Starch', 'Iodine tincture'],
      1,
      "KOH absorbs CO₂, thus, the area of leaf exposed to KOH will not acquire any CO₂. As a result of this, starch formation won't take place, thereby confirming the essentiality of CO₂ for the process of photosynthesis."
    ),
    mcq(
      ID,
      2,
      'Identify the incorrectly matched pair w.r.t. the experimental material used by the scientist.',
      [
        'Joseph Priestley — Neem plant',
        'Jan Ingenhousz — Aquatic plant',
        'T.W. Engelmann — Cladophora',
        'Cornelius van Niel — Purple & green bacteria',
      ],
      1,
      'Joseph Priestley used mint plant for his bell jar experiment.'
    ),
    mcq(
      ID,
      3,
      'Which of the following scientists discovered oxygen?',
      ['Joseph Priestley', 'Jan Ingenhousez', 'Cornelius van Niel', 'T.W. Engelmann'],
      1,
      'Priestley discovered oxygen in 1774.'
    ),
    mcq(
      ID,
      4,
      'In the experiment conducted by T.W. Engelmann aerobic bacteria were used.',
      [
        'To determine the action spectrum.',
        'To determine the absorption spectrum of chlorophyll.',
        'To detect the sites of oxygen (O₂) evolution.',
        'To detect the oxidizing species in the photosynthetic reactants.',
      ],
      3,
      'T.W. Engelmann using a prism, split light into its spectral components and then illuminated a green alga, Cladophora, placed in a suspension of aerobic bacteria. The bacteria were used to detect the sites of oxygen (O₂) evolution.'
    ),
    mcq(
      ID,
      5,
      'Which alignment of chloroplasts in mesophyll cell will allow to get optimum quantity of the incident light?',
      ['Away from the wall', 'Across the wall', 'Along the wall', 'Perpendicular to the wall'],
      3,
      'The chloroplasts align themselves along the walls of the mesophyll cells, such that they get the optimum quantity of the incident light.'
    ),
    mcq(
      ID,
      6,
      'The fluid component of chloroplast is associated with',
      [
        'Photochemical reactions',
        'Light-dependent reactions',
        'ATP-synthesizing reactions',
        'Biosynthetic reactions',
      ],
      4,
      'In stroma (fluidic component of chloroplast), enzymatic reactions synthesize sugar, which in turn forms starch. These reactions are called dark reaction or carbon reactions or biosynthetic reactions.'
    ),
    mcq(
      ID,
      7,
      'Which of the following effects will be observed if the plant is exposed only to red light which was earlier given only blue light?',
      [
        'Increase in rate of photosynthesis',
        'Decrease in rate of photosynthesis',
        'Firstly, decrease in rate of photosynthesis then increase',
        'No photosynthesis takes place.',
      ],
      1,
      'Chlorophyll a absorbs maximum light in red & blue regions of visible spectrum. Hence, the photosynthesis can occur in plants that too at increased rate.'
    ),
    mcq(
      ID,
      8,
      'Which of the following is true about chlorophyll b?',
      [
        'Serves as major primary pigment in the photosynthetic machinery',
        'Forms the reaction center only',
        'Prevent reaction center from photo-oxidation',
        'Show blue color in chromatogram',
      ],
      3,
      'Chlorophyll b is an accessory pigment. It not only enables a wide range of wavelength of incoming light to be utilized for photosynthesis but also protects chlorophyll a (reaction centre) from photo-oxidation.'
    ),
    mcq(
      ID,
      9,
      'Which of the following biomolecules serve as the binding site of pigments in light harvesting (LHC)?',
      ['Nucleic acids', 'Proteins', 'Carbohydrates', 'Vitamins'],
      2,
      'The LHC are made up of hundreds of pigment molecules bound to proteins.'
    ),
    mcq(
      ID,
      10,
      'Absorption peak of carotenoids in PS II falls in:',
      ['Red region', 'Green region', 'Yellow region', 'Blue region'],
      4,
      'Carotenoids absorbs maximum light in the blue region of visible spectrum.'
    ),
    mcq(
      ID,
      11,
      'In terms of redox potential, flow of electrons from LHC to electron acceptor is __A__ and within electron transport systems is __B__. Select correct option to fill (A) & (B).',
      ['A-Uphill, B-Downhill', 'A-Downhill, B-Uphill', 'A-Downhill, B-Downhill', 'A-Uphill, B-Uphill'],
      1,
      'Flow of electrons from LHC to electrons acceptor is towards higher redox potential thus it is uphill, while within electron transport system it is downhill.'
    ),
    mcq(
      ID,
      12,
      'Electron transport system is composed of:',
      ['Reduced coenzymes', 'Redox enzymes', 'Cytochromes', 'Fatty acids'],
      3,
      'Electron transport system is composed of cytochromes.'
    ),
    mcq(
      ID,
      13,
      'In which of the following locations, water splitting complex can be localized?',
      [
        'Outer side of thylakoid membrane',
        'Embedded in the thylakoid membrane',
        'Lumen of thylakoid',
        'Inner side of thylakoid membrane',
      ],
      4,
      'The water splitting complex is associated with the PS II, which itself is physically located on the inner side of the membrane of the thylakoid.'
    ),
    mcq(
      ID,
      14,
      'How many oxygen (O₂) molecules will be evolved from stroma lamellae if 20 water molecules are available?',
      ['20', 'Zero', '10', '40'],
      2,
      'Stroma lamellae membranes lack PS II as well as NADP reductase enzyme. The water-splitting complex which releases oxygen by splitting of water, is associated with the PS II. As PSII is not present in stroma lamellae, no oxygen will be released.'
    ),
    mcq(
      ID,
      15,
      'A plant is irradiated with light having wavelengths greater than 680 nm. How many electrons will be generated by water splitting complex in thylakoid, if 20 molecules of water are available?',
      ['Zero', '20', '10', '40'],
      1,
      "Cyclic phosphorylation occurs when only light of wavelengths beyond 680nm are available for excitation. Water splitting won't take place in this condition as PS II remains inactive."
    ),
    mcq(
      ID,
      16,
      'Which mode of transport is exhibited by proton movement across ATP synthase?',
      ['Simple diffusion', 'Facilitated diffusion', 'Active transport', 'Osmosis'],
      2,
      'ATP synthase enzyme consists of CF₀ & CF₁. CF₀ is embedded in the thylakoid membrane and forms a transmembrane channel that carries out facilitated diffusion of protons across the membrane.'
    ),
    mcq(
      ID,
      17,
      'Conformational change in the CF₁ particle of ATP synthase is',
      [
        'Brought about by development of proton gradient',
        'Brought about by maintenance of proton gradient',
        'Brought about by breakdown of proton gradient',
        'Not dependent on proton gradient',
      ],
      3,
      'The breakdown of the proton gradient provides enough energy to cause a conformational change in the CF₁ particle of the ATP synthase, which makes the enzyme synthesize several molecules of energy-packed ATP.'
    ),
    mcq(
      ID,
      18,
      'Which of the following organisms is employed to confirm that the first CO₂ fixation product in C₃ cycle is three-carbon organic acid?',
      ['Algae', 'Cyanobacteria', 'Dinoflagellate', 'Bryophyte'],
      1,
      'The use of radioactive ¹⁴C by Calvin in algal photosynthesis led to the discovery that the first CO₂ fixation product in C₃ cycle was a three-carbon organic acid.'
    ),
    mcq(
      ID,
      19,
      'Which of the following types of sugars includes RuBP?',
      ['Acidic sugar', 'Alcoholic sugar', 'Aldehydic sugar', 'Ketonic sugar'],
      4,
      'The acceptor molecule RuBP is a five-carbon ketose sugar.'
    ),
    mcq(
      ID,
      20,
      'How many ATP and NADPH will be required to form a heptose sugar through C₃ cycle?',
      ['18 ATP & 12 NADPH', '21 ATP & 14 NADPH', '12 ATP & 18 NADPH', '24 ATP & 16 NADPH'],
      2,
      'For every CO₂ molecule entering the Calvin cycle, three molecules of ATP and two molecules of NADPH are required. Thus, for heptose sugar, seven CO₂ molecules are required: ATP = 3×7 = 21, NADPH = 2×7 = 14.'
    ),
    mcq(
      ID,
      21,
      'Which of the following processes is most crucial for Calvin cycle?',
      ['Regeneration', 'Reduction', 'Carboxylation', 'Elimination'],
      3,
      'Carboxylation is the most crucial step of the Calvin cycle where CO₂ is utilized for the carboxylation of RuBP.'
    ),
    mcq(
      ID,
      22,
      'All of the following properties are exhibited by Sorghum, except',
      [
        'Adaptability to dry tropical regions',
        'Greater productivity of biomass',
        'Presence of photorespiration',
        'Response towards high light intensities',
      ],
      3,
      'Sorghum is a C₄ plant. C₄ plants lack photorespiration.'
    ),
    mcq(
      ID,
      23,
      'Mesophyll cells of rice differs from that of maize, as the latter exhibits the presence of:',
      ['Glucose', 'RuBisCO', 'PEPcase', 'RuBP'],
      3,
      'Maize is a C₄ plant, while rice is a C₃ plant. Mesophyll cells of C₄ plants lack RuBisCO but carry PEPcase to fix atmospheric CO₂.'
    ),
    mcq(
      ID,
      24,
      'If CO₂ : O₂ concentration is equal, then the RuBisCO binds:',
      ['Randomly to either CO₂ or O₂', 'To CO₂', 'To O₂', 'Neither to CO₂ nor O₂'],
      2,
      'RuBisCO has a much greater affinity for CO₂ when the CO₂ : O₂ is nearly equal than for O₂.'
    ),
    mcq(
      ID,
      25,
      'How many 3PGA molecules will be formed from 20 RuBP molecules, if CO₂ : O₂ is 1 : 10 ?',
      ['40', '20', '10', '15'],
      2,
      'If O₂ concentration is higher than CO₂ then photorespiration takes place because RuBisCO binds to O₂. In photorespiration, RuBP converts into one molecule of phosphoglycerate (PGA) and phosphoglycolate.'
    ),
    mcq(
      ID,
      26,
      'Which of the following will become a limiting factor for photosynthesis under cold conditions?',
      ['Water', 'CO₂ concentration', 'Chlorophyll', 'Temperature'],
      4,
      'According to law of limiting factors, if a chemical process is affected by more than one factor, then its rate will be determined by the factor which is nearest to its minimal value. As in this case, temperature is low, thus it becomes the limiting factor.'
    ),
    mcq(
      ID,
      27,
      'In which of the following cases, light will become a limiting factor?',
      [
        'In case of high light intensity',
        'In case of low temperature',
        'In case of plants in dense forests',
        'In case of water scarcity',
      ],
      3,
      'Except for plants in shade or in dense forests, light is rarely a limiting factor in nature.'
    ),
    mcq(
      ID,
      28,
      'What effect will be observed on rate of photosynthesis, if the light intensity given to the plant is 10 percent of the full sunlight?',
      ['It will increase', 'It will decrease', 'It will saturate', 'The process will be stopped'],
      3,
      'Light saturation occurs at 10% of the full sunlight.'
    ),
    mcq(
      ID,
      29,
      'Which among the following is the major limiting factor for photosynthesis?',
      ['Light', 'CO₂ concentration', 'Temperature', 'Water'],
      2,
      'Carbon dioxide is the major limiting factor for photosynthesis.'
    ),
    mcq(
      ID,
      30,
      'In order to achieve higher yield of bell pepper, how CO₂ concentration should be modified?',
      [
        'Higher CO₂ concentration should be given',
        'Lower CO₂ concentration should be given',
        'No CO₂ concentration should be given',
        'CO₂ concentration needs no modification',
      ],
      1,
      'C₃ plants respond to higher CO₂ concentration by showing increased rates of photosynthesis leading to higher productivity has been used for some greenhouse crops such as tomatoes and bell pepper.'
    ),
    mcq(
      ID,
      31,
      'All of the following plants have higher value of optimum temperature, except',
      ['C₄ plants', 'Tropical plants', 'Xerophytic plants', 'Temperate plants'],
      4,
      'Tropical plants have a higher temperature optimum than the plants adapted to temperate climates.'
    ),
    mcq(
      ID,
      32,
      'Select the odd one out w.r.t. water stress',
      [
        'Reduces CO₂ availability',
        'Reduces metabolic activity',
        'Reduces temperature',
        'Reduces transpiration',
      ],
      3,
      'Water stress does not affect temperature status for a plant.'
    ),
    mcq(
      ID,
      33,
      'In a hypothetical condition, if the thylakoid membrane tears off causing the lumen of thylakoid continuous with the stroma, which of the following processes is likely to be most affected?',
      [
        'Reduction of NADP⁺ to NADPH',
        'Absorption of sunlight by chloroplast',
        'Movement of electrons from PS II to PS I',
        'ATP synthesis',
      ],
      4,
      'The leaking membrane would let protons diffuse into stroma, destroying the proton gradient. Because ATP synthesis is powered by protons gradient, the damage prevents ATP synthesis. The absorption of sunlight, the reduction of NADP⁺ and the movement of electrons from PS II to PS I do not require a proton gradient between stroma and the thylakoid lumen.'
    ),
    mcq(
      ID,
      34,
      'In C₄ plants, bundle sheath cells',
      [
        'Are rich in RuBisCO enzyme',
        'Are rich in PEPcase enzyme',
        'Are not the site of Calvin cycle',
        'Are not the sites of release of CO₂',
      ],
      1,
      'In C₄ plants, the bundle sheath cells are rich in an enzyme RuBisCO, but lack PEPcase. Calvin cycle occurs in bundle sheath cells.'
    ),
    mcq(
      ID,
      35,
      'Mark the incorrect statement w.r.t. C₄ plants',
      [
        'They have a special type of leaf anatomy.',
        'They can tolerate higher temperature.',
        'They lack a wasteful process called photorespiration.',
        'They show lower productivity and minimum yield as compared to the C₃ plants.',
      ],
      4,
      'C₄ plants show higher productivity and higher yield as compared to the C₃ plants.'
    ),
  ],
};
