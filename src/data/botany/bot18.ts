import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';

const ID = 'bot-ch18';

export const bot18: ChapterMeta = {
  id: ID,
  code: '18',
  title: 'Microbes in Human Welfare',
  shortTitle: 'Microbes in Welfare',
  classLevel: 'Class XII',
  subject: 'botany',
  maxMarks: 228,
  questions: [
    // SECTION-I : NCERT Liners (40)
    tf(ID, 1, 'During growth, LAB produce bases that coagulate and partially digest the milk proteins.', false, 'NCERT-XII, Pg. 181'),
    tf(ID, 2, "In human's small intestine, LAB play very beneficial role in checking disease causing microbes.", false, 'NCERT-XII, Pg. 181'),
    tf(ID, 3, "'Toddy', a traditional drink of some parts of southern India is made by fermenting sap from palms.", true, 'NCERT-XII, Pg. 181'),
    tf(ID, 4, 'Cheese is one of the oldest food items in which microbes were used.', true, 'NCERT-XII, Pg. 181'),
    tf(ID, 5, 'Different varieties of cheese are known by their characteristic texture, flavour and taste, the specificity coming from the microbes used.', true, 'NCERT-XII, Pg. 181'),
    tf(ID, 6, "'Roquefort cheese' are ripened by growing a specific bacteria on them, which gives them a particular flavour.", false, 'NCERT-XII, Pg. 181'),
    tf(ID, 7, "Brewer's yeast is used for fermenting malted cereals and fruit juices to produce ethanol.", true, 'NCERT-XII, Pg. 182'),
    tf(ID, 8, 'Wine and beer are produced with distillation whereas whiskey, brandy and rum are produced without distillation of the fermented broth.', false, 'NCERT-XII, Pg. 182'),
    tf(ID, 9, 'Antibiotics are chemical substances, which are produced by some microbes and can only kill but does not retard the growth of other (disease-causing) microbes.', false, 'NCERT-XII, Pg. 182'),
    tf(ID, 10, 'Alexander Fleming discovered penicillin while working on Streptococci.', false, 'NCERT-XII, Pg. 182'),
    tf(ID, 11, 'Full potential of penicillin as an effective antibiotic was established much later by Alexander Fleming.', false, 'NCERT-XII, Pg. 182'),
    tf(ID, 12, 'Fleming, Chain and Florey were awarded the Nobel Prize in 1945, for their discovery.', true, 'NCERT-XII, Pg. 182'),
    tf(ID, 13, 'Bottled juices are clarified by the use of pectinases and proteases.', true, 'NCERT-XII, Pg. 183'),
    tf(ID, 14, "Naturally produced streptokinase produced by the bacterium Streptococcus is used as a 'clot buster' for removing clots from the blood vessels of patients who have undergone myocardial infarction.", false, 'NCERT-XII, Pg. 183'),
    tf(ID, 15, 'Minor component of waste water produced in cities and towns is human excreta.', false, 'NCERT-XII, Pg. 183'),
    tf(ID, 16, 'Treatment of waste water is done by the autotrophic microbes naturally present in the sewage.', false, 'NCERT-XII, Pg. 183'),
    tf(ID, 17, 'Floating debris is removed by sedimentation and grit are removed by sequential filtration in primary treatment of sewage.', false, 'NCERT-XII, Pg. 184'),
    tf(ID, 18, 'Constant agitation and pumping of air in anaerobic sludge digesters, allows vigrous growth of useful aerobic microbes into flocs.', false, 'NCERT-XII, Pg. 184'),
    tf(ID, 19, 'BOD refers to the amount of the oxygen that would be consumed if all the organic matter in one liter of water was oxidized by bacteria.', true, 'NCERT-XII, Pg. 184'),
    tf(ID, 20, 'BOD test measures the rate of release of oxygen by micro-organisms in sample of water.', false, 'NCERT-XII, Pg. 184'),
    tf(ID, 21, 'Lesser the BOD of waste water, less is its polluting potential.', true, 'NCERT-XII, Pg. 184'),
    tf(ID, 22, "Bacterial 'flocs' are allowed to sediment in anaerobic sludge digester to form activated sludge.", false, 'NCERT-XII, Pg. 184'),
    tf(ID, 23, 'Methane, hydrogen sulphide and carbon dioxide are the gaseous products obtained by the microbial action in aeration tanks.', false, 'NCERT-XII, Pg. 184'),
    tf(ID, 24, 'Biogas can be used as source of energy as it is inflammable.', true, 'NCERT-XII, Pg. 184'),
    tf(ID, 25, 'Effluent from the primary treatment plant is generally released into natural water bodies like rivers and streams.', false, 'NCERT-XII, Pg. 184'),
    tf(ID, 26, 'The Ministry of Environment and Forest has initiated Ganga Action Plan and Yamuna Action Plan to reduce the pollution from these rivers by building a large number of sewage treatment plants.', true, 'NCERT-XII, Pg. 185'),
    tf(ID, 27, 'Certain bacteria, which grow aerobically on cellulosic material, produce large amount of methane along with CO₂ and H₂.', false, 'NCERT-XII, Pg. 185'),
    tf(ID, 28, 'Methanogens are only found in the rumen of cattles.', false, 'NCERT-XII, Pg. 185'),
    tf(ID, 29, 'The biogas plant consists of a concrete tank (10-15 feet deep) in which bio-wastes are collected and a slurry of dung is fed.', true, 'NCERT-XII, Pg. 185'),
    tf(ID, 30, 'The technology of biogas production was developed in India mainly due to the efforts of Indian Agricultural Research Institute (IARI) and Khadi and Village Industries Commission (KVIC).', true, 'NCERT-XII, Pg. 186'),
    tf(ID, 31, 'Biocontrol refers to the use of biological methods for controlling plant diseases and pests.', true, 'NCERT-XII, Pg. 186'),
    tf(ID, 32, 'A key belief of the organic farmer is that biodiversity furthers health.', true, 'NCERT-XII, Pg. 186'),
    tf(ID, 33, 'Organic farmer works to create a system where the pests are completely eradicated.', false, 'NCERT-XII, Pg. 186'),
    tf(ID, 34, 'An important part of the biological farming approach is to become familiar with the various life forms that inhabit the field.', true, 'NCERT-XII, Pg. 187'),
    tf(ID, 35, 'Trichoderma are available in sachets as dried spores which are mixed with water and sprayed onto vulnerable plants such as Brassica.', false, 'NCERT-XII, Pg. 187'),
    tf(ID, 36, 'Trichoderma species are free-living fungi that are very common in the shoot ecosystems.', false, 'NCERT-XII, Pg. 187'),
    tf(ID, 37, 'Baculoviruses are excellent candidates for species-specific, broad spectrum insecticidal applications.', false, 'NCERT-XII, Pg. 187'),
    tf(ID, 38, 'Characteristic of biocontrol agent to show no negative impact on non-target insects is undesirable when an ecologically sensitive area is being treated.', false, 'NCERT-XII, Pg. 187'),
    tf(ID, 39, 'Biofertilizers are organisms that enrich the nutrient quality of the soil.', true, 'NCERT-XII, Pg. 188'),
    tf(ID, 40, 'Plants having mycorrhizal associations with Rhizobium show benefits, such as resistance to root-borne pathogens, tolerance to salinity and drought etc.', false, 'NCERT-XII, Pg. 188'),

    // SECTION-II : Assertion-Reason (7)
    ar(
      ID,
      1,
      'Dung can be used for production of biogas.',
      'Dung is rich in cellulose and methanogens.',
      1
    ),
    ar(
      ID,
      2,
      'BOD is indirect measure of water pollution in waste water from large cities.',
      'BOD test measures the rate of uptake of oxygen by microorganisms in a sample of water.',
      1
    ),
    ar(
      ID,
      3,
      'Organic farmers work to create a system where pest are kept at manageable level not completely eradicated.',
      'Key belief of organic farmers is that biodiversity furthers health.',
      1
    ),
    ar(
      ID,
      4,
      'Use of toxic chemicals and pesticides is not a holistic approach.',
      'It will disturb webs of interactions between the myriads of organisms that constitute the field fauna and flora.',
      1
    ),
    ar(
      ID,
      5,
      'The main source of biofertilisers are bacteria, fungi and cyanobacteria.',
      'Biofertilizers enrich the soil with nutrients and organic matter & increase its fertility.',
      1
    ),
    ar(
      ID,
      6,
      'BGA serves as an important biofertiliser in paddy fields.',
      'BGA can fix atmospheric nitrogen as well as adds organic matter to soil.',
      1
    ),
    ar(
      ID,
      7,
      'Ganga action plan and Yamuna action plan is proposed to save rivers from water pollution.',
      'According to these plans, treated sewage cannot be discharged into these rivers.',
      3
    ),

    // SECTION-III : Check Your Understanding (10)
    mcq(
      ID,
      1,
      "A patient suffering with nutritional deficiency of vitamin B12 consulted a doctor. Doctor suggested a microbial product to the patient. Which of the following microbe's product will be most probably suggested?",
      ['Lactobacillus', 'Propionibacterium shermanii', 'Saccharomyces cerevisiae', 'Streptococcus'],
      1,
      'LAB multiplies at suitable temperatures, thus converting milk into curd. It also improves the nutritional quality by increasing vitamin B₁₂.'
    ),
    mcq(
      ID,
      2,
      'A field is chosen for the cultivation of paddy. Which of the following microbe will be used as a primary source to increase the soil fertility?',
      ['Glomus', 'Rhizobium', 'Oscillatoria', 'Azospirillum'],
      3,
      'Oscillatoria is a cyanobacteria. In paddy fields, cyanobacteria serve as an important biofertilizer. They also add organic matter to the soil and increase its fertility.'
    ),
    mcq(
      ID,
      3,
      'Which of the following methods is an ecofriendly way to control the outbreak of malarial disease in an area?',
      [
        'Spraying of chemical insecticides in the area',
        'Release of dragonflies in the area',
        'Mass drug administration',
        'Application of protective chemical insecticide nets',
      ],
      2,
      'Dragonflies have a role in controlling the mosquito population and ultimately malarial disease as they predate on them.'
    ),
    mcq(
      ID,
      4,
      'Ladybirds indicate positive ecological impact as:',
      [
        'It indicates the presence of polluted water.',
        'It controls the population of aphids.',
        'It increases the probability of disease spread to humans.',
        'It causes harm to beneficial species.',
      ],
      2,
      'Ladybirds are beneficial as they are useful to get rid of aphids.'
    ),
    mcq(
      ID,
      5,
      'The excreta of cattle contains very less amount of cellulose as compared to human excreta. This is due to:',
      [
        'Presence of methanogens in rumen of cattle',
        "Presence of methanogens in human's large intestine",
        "Presence of acidic condition in human's stomach",
        "Generation of high amount of saliva in cattle's mouth.",
      ],
      1,
      'The rumen of cattle contains methanogens which help in the digestion of cellulose but these bacteria are not present in humans so cellulose is not digested.'
    ),
    mcq(
      ID,
      6,
      "Water samples are collected from various sections of STPs and following table is created:\nSample A: BOD 20 mg/L | Sample B: BOD 5 mg/L | Sample C: BOD 300 mg/L | Sample D: BOD 400 mg/L.\n(River water is considered to be least polluted) What will be the source of sample 'C'?",
      ['River water', 'Primary effluent', 'Secondary effluent', 'Untreated sewage water'],
      2,
      'A-secondary effluent (20), B-river water (5), C-primary effluent (300) and D-untreated sewage water (400).'
    ),
    mcq(
      ID,
      7,
      'What effect will be observed if sewage in untreated condition is disposed off in freshwater body?',
      [
        'BOD and dissolved oxygen will increase.',
        'BOD and dissolved oxygen will decrease.',
        'BOD will increase but dissolved oxygen will decrease.',
        'BOD will decrease but dissolved oxygen will increase.',
      ],
      3,
      'If untreated water will be released in fresh water body, it increases the BOD. Heterotrophic microbes present in the water will utilize dissolved oxygen for the breakdown of organic matter, thus, causes reduction in the levels of dissolved oxygen.'
    ),
    mcq(
      ID,
      8,
      'Which of the following organisms can act as a source of biological product that can show competitive inhibition during the process of cholesterol synthesis?',
      ['A bacterium', 'A protist', 'An alga', 'A yeast'],
      4,
      'Statins produced by the yeast Monascus purpureus have been commercialized as blood-cholesterol lowering agents. It acts by competitively inhibiting the enzyme responsible for the synthesis of cholesterol.'
    ),
    mcq(
      ID,
      9,
      'Penicillin is most effective against',
      ['Staphylococci', 'E. coli', 'Azotobacter', 'Rhizobium'],
      1,
      'Penicillin is effective against gram +ve bacteria as it interferes with the synthesis of cell wall. Staphylococcus is a gram +ve bacteria. E. coli, Azotobacter and Rhizobium are gram -ve bacteria.'
    ),
    mcq(
      ID,
      10,
      'A plant is affected with multiple root pathogens. Which of the following microbe should be employed for its treatment?',
      ['Ladybird', 'Trichoderma', 'Dragonflies', 'Bacillus thuringiensis'],
      2,
      'Trichoderma species are free-living fungi that are very common in the root ecosystems. They are effective biocontrol agents of several plant pathogens.'
    ),
  ],
};
