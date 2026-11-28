import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';

const ID = 'bot-ch12';

export const bot12: ChapterMeta = {
  id: ID,
  code: '12',
  title: 'Plant Growth and Development',
  shortTitle: 'Plant Growth',
  classLevel: 'Class XI',
  subject: 'botany',
  maxMarks: 320,
  questions: [
    // SECTION-I : NCERT Liners (25)
    tf(ID, 1, 'All cells of the plants are descendants of zygote.', true, 'NCERT-XI, Pg. 239'),
    tf(ID, 2, 'Development is a process that only comprised of growth.', false, 'NCERT-XI, Pg. 239'),
    tf(ID, 3, 'The first step in the process of plant growth is leaf formation.', false, 'NCERT-XI, Pg. 239'),
    tf(ID, 4, 'Growth is regarded as one of the most fundamental and conspicuous characteristics of a living being.', true, 'NCERT-XI, Pg. 240'),
    tf(ID, 5, 'Cells of meristems have the capacity to divide only.', false, 'NCERT-XI, Pg. 240'),
    tf(ID, 6, 'Form of growth wherein new cells are not added to the plant body by the activity of the meristem is called the open form of growth.', false, 'NCERT-XI, Pg. 240'),
    tf(ID, 7, 'Growth, at a cellular level, is principally a consequence of increase in number of cells.', false, 'NCERT-XI, Pg. 241'),
    tf(ID, 8, 'The simplest expression of arithmetic growth is exemplified by a root elongating at a constant rate.', true, 'NCERT-XI, Pg. 243'),
    tf(ID, 9, 'A linear graph is characteristic of living organism growing in a natural environment.', false, 'NCERT-XI, Pg. 243'),
    tf(ID, 10, "'r' in geometrical growth expression is the measure of inability of the plant to produce new plant material, referred to as efficiency index.", false, 'NCERT-XI, Pg. 243'),
    tf(ID, 11, 'During dedifferentiation, cells undergo few to major structural changes both in their cell walls and protoplasm.', false, 'NCERT-XI, Pg. 245'),
    tf(ID, 12, 'Plant growth is always determinate.', false, 'NCERT-XI, Pg. 245'),
    tf(ID, 13, 'Differentiation in plants is of open type.', true, 'NCERT-XI, Pg. 245'),
    tf(ID, 14, 'The gaseous PGR, ethylene, could fit only the growth-inhibiting group as it is largely an inhibitor of growth activities.', false, 'NCERT-XI, Pg. 247'),
    tf(ID, 15, 'Darwin and his son concluded that the tip of canary grass coleoptile was the site of transmittable influence that caused the bending of the entire coleoptile.', true, 'NCERT-XI, Pg. 247'),
    tf(ID, 16, 'Auxin was isolated by Darwin and his son from tips of coleoptile of canary grass.', false, 'NCERT-XI, Pg. 247'),
    tf(ID, 17, 'Inhibitor-B, abscission II and dormin are chemically identical and named as abscisic acid.', true, 'NCERT-XI, Pg. 248'),
    tf(ID, 18, 'Auxin promotes fruit and leaf drop at early stages but prevent the abscission of older mature leaves and fruits.', false, 'NCERT-XI, Pg. 248'),
    tf(ID, 19, 'Kinetin is used to speed up the malting process in brewing industry.', false, 'NCERT-XI, Pg. 249'),
    tf(ID, 20, 'Sugarcane stores carbohydrates as sugar in their stems.', true, 'NCERT-XI, Pg. 249'),
    tf(ID, 21, 'Artificial cytokinins are synthesized in regions where rapid cell division occurs.', false, 'NCERT-XI, Pg. 249'),
    tf(ID, 22, 'Influences of ethylene on plants include horizontal growth of seedlings, swelling of the axis and apical hook formation in dicot seedlings.', true, 'NCERT-XI, Pg. 250'),
    tf(ID, 23, 'ABA acts as agonist to GAs.', false, 'NCERT-XI, Pg. 250'),
    tf(ID, 24, 'Flowering in certain plants depends not only on a combination of light and dark exposures but also on their relative duration.', true, 'NCERT-XI, Pg. 252'),
    tf(ID, 25, 'A discovered hormonal substance migrates from leaves to shoot apices for inducing flowering only when the plants are exposed to the necessary inductive photoperiod.', false, 'NCERT-XI, Pg. 252'),

    // SECTION-II : Assertion-Reason (15)
    ar(
      ID,
      1,
      'Plant growth is unique and indeterminate.',
      'Plants retain the capacity for unlimited growth throughout their life.',
      1
    ),
    ar(
      ID,
      2,
      'We generally measure some quantity which is more or less proportional to protoplasm of a cell.',
      'Increase in protoplasm is difficult to measure directly.',
      1
    ),
    ar(
      ID,
      3,
      'The increased growth per unit time is termed as growth rate.',
      'Rate of growth cannot be expressed mathematically.',
      3
    ),
    ar(
      ID,
      4,
      'Growth and differentiation in plants are closed.',
      'In plants, cells/tissues arising out of the same meristem have same structures at maturity.',
      4
    ),
    ar(
      ID,
      5,
      'Gibberellins extend the market period of fruits.',
      'Gibberellins delay senescence.',
      1
    ),
    ar(
      ID,
      6,
      'Spraying sugarcane crop with gibberellins increases the length of the stem.',
      'Sugarcane yield decreases as much as 20 tonnes per acre by spraying gibberellins.',
      3
    ),
    ar(
      ID,
      7,
      'Spraying juvenile conifers with GAs hastens the maturity period.',
      'GAs lead to early seed production in conifers.',
      1
    ),
    ar(
      ID,
      8,
      'Ethylene helps the plants to increase their absorption surface.',
      'Ethylene promotes root growth and root hair formation.',
      1
    ),
    ar(
      ID,
      9,
      'Ethylene is one of the most widely used PGR in agriculture.',
      'Ethylene regulates many physiological processes of the plants.',
      1
    ),
    ar(
      ID,
      10,
      'Winter varieties are planted in autumn.',
      'Winter varieties, if planted in spring, they normally fail to flower or to produce mature grain within a span of a flowering season.',
      1
    ),
    ar(
      ID,
      11,
      'Auxins are widely used for plant propagation.',
      'Auxins help to inhibit rooting in stem cutting.',
      3
    ),
    ar(
      ID,
      12,
      'Development in plants is considered as the sum of growth and differentiation.',
      'Development in plant is under the control of intrinsic factors only.',
      3
    ),
    ar(
      ID,
      13,
      'Auxins have been used extensively in agricultural and horticultural practices.',
      'GA₃ increases the yield of malt from barley grains.',
      2
    ),
    ar(
      ID,
      14,
      'Plant exhibits plasticity in development.',
      'Plants follow different pathways in response to environment or phases of life to form different kinds of structures.',
      1
    ),
    ar(
      ID,
      15,
      'Ethylene helps to increase the number of fruits in cucumber.',
      'Ethylene promotes production of both male and female flowers on the same tree.',
      3
    ),

    // SECTION-III : Check Your Understanding (40)
    mcq(
      ID,
      1,
      'There are certain seeds which fail to germinate even when external conditions are favourable. Dormancy in seed is a biological mechanism that provides protection against.',
      ['Seed spoilage', 'Pre-mature germination', 'Embryo abortion', 'Dehydration'],
      2,
      'Seed is exposed in favourable environment, but in this case dormancy is the result of endogenous control or conditions within the seed itself, protecting against pre-mature germination.'
    ),
    mcq(
      ID,
      2,
      'Statement A: Vernalization can be employed to overcome seed dormancy.\nStatement B: Microbial action is an artificial method to create mechanical abrasions in seed coat.',
      [
        'Only statement A is correct',
        'Only statement B is correct',
        'Both statements A and B are correct',
        'Both statements A and B are incorrect',
      ],
      4,
      'Vernalisation refers to the promotion of flowering by a period of low temperature. Microbial action is a natural process.'
    ),
    mcq(
      ID,
      3,
      '"Cabbages are subjected to chilling treatment". Which of the following effects will be imparted on the cabbages?',
      ['Induce seed dormancy', 'Break seed dormancy', 'Induce photoperiodic flowering', 'Induce growth'],
      3,
      'Subjecting the growing of a biennial plant (cabbage) to a cold treatment stimulates a subsequent photoperiodic flowering response.'
    ),
    mcq(
      ID,
      4,
      'What is the reason of sowing winter varieties of rye in autumn?',
      [
        'It will provide ambient temperature for growth and development of plant.',
        'It will induce flowering in one season and death in the second season.',
        'It will induce seed dormancy due to endogenous control.',
        'It will increase the photoperiod requirement of rye flower.',
      ],
      1,
      'Plant requires a specific temperature for growth. Thus, spring varieties are sown in spring and winter varieties in autumn.'
    ),
    mcq(
      ID,
      5,
      'Statement A: Different plants have different critical duration of light.\nStatement B: Day-neutral plants require light exposure equal to critical duration, to induce flowering in them.',
      [
        'Only statement A is correct',
        'Only statement B is correct',
        'Both statements are correct',
        'Both statements are incorrect',
      ],
      1,
      'Critical duration is a well-defined period of exposure of plant to light and dark conditions for initiation of flowering in plants. It is different for different plants. Day neutral plants are independent of critical duration.'
    ),
    mcq(
      ID,
      6,
      'In which of the following plants, the hypothetical hormone responsible for flowering due to light exposure translocates from leaves to shoot apices to induce flowering?',
      ['Sugarbeet', 'Tomato', 'Pepper', 'Cucumber'],
      1,
      'Tomato, pepper and cucumber are day-neutral plants. Sugarbeet is a long day plant. Thus, in this plant the hypothetical hormone migrates from leaves to shoot apices for inducing flowering only when the plants are exposed to the necessary inductive photoperiod.'
    ),
    mcq(
      ID,
      7,
      'Juvenile conifers are sprayed with GAs by the farmers to hasten the maturity period. This effect can be reversed by the application of:',
      ['Auxin', 'Cytokinin', 'Ethylene', 'ABA'],
      4,
      'ABA acts as an antagonist to GAs.'
    ),
    mcq(
      ID,
      8,
      'Plant growth is a cumulative effect of:',
      ['Only genomic control', 'Only intrinsic controls', 'Only extrinsic controls', 'Both extrinsic and intrinsic control'],
      4,
      'Both extrinsic factors (temperature and light, etc.) and intrinsic factors (genetic and PGRs, etc.) controls plant growth, cumulatively.'
    ),
    mcq(
      ID,
      9,
      'Among the following substances, select the substance/(s) that can be employed to delay leaf senescence.\na. Autoclaved herring sperm DNA\nb. Corn-kernel suspension\nc. Coconut milk',
      ['Only a', 'Only a and c', 'Only b and c', 'All a, b and c'],
      4,
      'Autoclaved herring sperm DNA, corn kernel suspension and coconut milk are the sources for the cytokinin. Cytokinin promotes nutrient mobilization which helps in the delay of leaf senescence.'
    ),
    mcq(
      ID,
      10,
      'Which of the following methods can be used for hedge making in garden?',
      [
        'Vernalization',
        'Exposure of plant to high intensity light',
        'Application of cytokinin',
        'Irrigation',
      ],
      3,
      'Cytokinins helps in overcoming the apical dominance.'
    ),
    mcq(
      ID,
      11,
      'Which of the following fruits cannot be artificially ripened by gaseous plant hormone?',
      ['Tomato', 'Cherry', 'Mango', 'Banana'],
      2,
      'Cherry is a non-climacteric fruit, while tomato, mango and banana are climacteric. Climacteric fruits ripen due to enhancement in the respiration rate, which is induced by ethylene (ethephon).'
    ),
    mcq(
      ID,
      12,
      'Internode elongation in deep water rice plants can be achieved by:',
      ['GA', 'Ethylene', 'Cytokinin', 'Auxin'],
      2,
      'Ethylene promotes rapid internode/petiole elongation in deep water rice plants.'
    ),
    mcq(
      ID,
      13,
      'How many of the following PGRs does/do not show acidic nature?\nA. Auxin   B. Gibberellins   C. Cytokinin   D. Ethylene   E. ABA',
      ['One', 'Two', 'Three', 'Four'],
      1,
      'Cytokinin is basic in nature, as it is a derivative of nitrogenous base.'
    ),
    mcq(
      ID,
      14,
      'Shelf-life of fruits can be increased by the applications of:',
      ['Auxin', 'GA', 'Ethylene', 'ABA'],
      2,
      'GA delay senescence. Thus, the fruit can be left on the tree longer so as to extend the market period.'
    ),
    mcq(
      ID,
      15,
      'The carbohydrate content of sugarcane can be increased with the help of:',
      ['ABA', 'Ethylene', 'GA', 'Auxin'],
      3,
      'Sugarcane stores carbohydrates as sugar in their stems. Spraying sugarcane crop with GA increases the length of stem, thereby increasing the sugar content.'
    ),
    mcq(
      ID,
      16,
      'Which of the following types of movement/(s) is/are exhibited by Auxin?',
      ['Only centripetal', 'Only basipetal', 'Only acropetal', 'Both acropetal and basipetal'],
      4,
      'Auxins are generally produced by the growing apices of the stems and roots, from where they migrate to the region of their action.'
    ),
    mcq(
      ID,
      17,
      'Which of the following hormones is associated with phototropic and geotropic movement of plants?',
      ['Ethylene', 'GA', 'ABA', 'Auxin'],
      4,
      'Auxin is present in the root and shoot apices and is associated with both phototropic and geotropic movement.'
    ),
    mcq(
      ID,
      18,
      'Which of the following locations in plants will have the highest concentration of auxin?',
      ['Young fruits', 'Shoot apices', 'Vascular cambium', 'Leaves'],
      2,
      'The concentration of auxin is found to be highest in growing tips as they are the sources of the hormone. It further spreads to other parts.'
    ),
    mcq(
      ID,
      19,
      'How many of the following PGRs can behave as growth inhibitors?\na. Ethylene   b. GA   c. ABA   d. Cytokinin',
      ['One', 'Two', 'Three', 'Four'],
      2,
      'ABA is a stress hormone. Ethylene also accelerates abscission in flowers and fruits and fits largely as growth inhibitor.'
    ),
    mcq(
      ID,
      20,
      'Which of the following PGRs is not found naturally?',
      ['GA', 'Ethylene', 'ABA', 'Kinetin'],
      4,
      'Kinetin is not naturally found.'
    ),
    mcq(
      ID,
      21,
      'Which of the following carotenoid-derived PGRs is an antagonist to terpene-derived PGR?',
      ['ABA', 'Ethylene', 'Cytokinin', 'GA'],
      1,
      'ABA is derived from carotenoids. In most situations, ABA acts as an antagonist to GAs (terpene-derived PGRs).'
    ),
    mcq(
      ID,
      22,
      'Developmental and environmental heterophylly are exhibited by __A__ and __B__, respectively.',
      ['A – Coriander, B – Cotton', 'A – Cotton, B – Buttercup', 'A – Buttercup, B – Coriander', 'A – Cotton, B – Larkspur'],
      2,
      'Developmental heterophylly is exhibited by cotton, coriander and larkspur. Difference in shapes of leaves produced in air and those produced in water, in buttercup, represents environmental heterophylly.'
    ),
    mcq(
      ID,
      23,
      'Which of the following adenine derivatives may behave as an antagonist to indole compounds?',
      ['Kinetin', '2, 4–D', 'IAA', 'NAA'],
      1,
      'Kinetin (adenine derivative), a type of cytokinin, help overcome the apical dominance and thus, may behave as an antagonist to auxin.'
    ),
    mcq(
      ID,
      24,
      '"Certain region of plant shows tumourous growth". This is a result of',
      ['Differentiation', 'Dedifferentiation', 'Redifferentiation', 'Both differentiation and redifferentiation'],
      2,
      'Tumourous growth is a result of dedifferentiation, in which the living differentiated cell regain the capacity of division under certain conditions.'
    ),
    mcq(
      ID,
      25,
      '"Cells positioned away from root apical meristem differentiate as root cap cells, while those pushed to the periphery mature as epidermis". This is an evidence for',
      [
        'Open form of differentiation in plants',
        'Closed form of differentiation in plants',
        'Closed form of dedifferentiation in plants',
        'Open form of dedifferentiation in plants',
      ],
      1,
      'Differentiation in plants is open, because cells/tissues arising out of the same meristem have different structures at maturity.'
    ),
    mcq(
      ID,
      26,
      'Which of the following is an example of redifferentiated tissue?',
      ['Interfascicular cambium', 'Intra-fascicular cambium', 'Phellogen', 'Phellem'],
      4,
      'Phellem is a redifferentiated tissue derived from phellogen.'
    ),
    mcq(
      ID,
      27,
      'Which of the following elements for growth directly aids in increasing the plant size?',
      ['Temperature', 'Gravity', 'Water', 'Light'],
      3,
      "Plant's size can be increased by increasing the cell size. This can be achieved by cell enlargement which in turn requires water. Turgidity of cells helps in growth by extension."
    ),
    mcq(
      ID,
      28,
      'Which of the following elements for growth does not affect all phases of growth?',
      ['Light', 'Water', 'Oxygen', 'Temperature'],
      1,
      'Environmental signals such as, light and gravity affect certain phases of growth.'
    ),
    mcq(
      ID,
      29,
      'In arithmetic growth, which of the following features is not found?',
      [
        'One cell per generation is added',
        'r represents elongation per unit time',
        'Exhibit J-shape curve on graph',
        'Elongation of root is an example of this type of growth',
      ],
      3,
      'Arithmetic growth exhibits a straight-line graph. As only one daughter cell continues to divide while the other differentiates and mature, thus, one cell per generation is added.'
    ),
    mcq(
      ID,
      30,
      'Efficiency index can be calculated by which of the following equations?',
      ['Lₜ = L₀ + rt', 'W₁ = W₀ eʳᵗ', 'W₁ = W₀ + eʳᵗ', 'Lₜ = L₀ / eʳᵗ'],
      2,
      "The exponential growth can be expressed as W₁ = W₀eʳᵗ. Here, 'r' is the relative growth rate and also referred to as efficiency index."
    ),
    mcq(
      ID,
      31,
      'Which of the following shapes will be acquired by the growth curve of a tree showing seasonal activity?',
      ['S-shape', 'Ladder shape', 'J-shape', 'Parabolic shape'],
      2,
      'A tree showing seasonal activities does not show a typical S-shaped curve. Here, the curve will show small steps (ladder shape) indicating stoppage and resumption of growth every year.'
    ),
    mcq(
      ID,
      32,
      'At first day of observation, leaf A shows 40 cm² area and leaf B shows 50 cm² area. On following day, area of leaf A becomes 44 cm² and area of leaf B becomes 55 cm². Which of the following conclusions can be drawn about the growth rate of leaf A and B?',
      [
        'The absolute growth rate is same but relative growth rate is different for A and B',
        'The absolute growth rate is different but relative growth rate is same for A and B',
        'Both absolute and relative growth rate are same for A and B',
        'Both absolute and relative growth rate are different for A and B',
      ],
      2,
      'Leaf A: AGR = 44 - 40 = 4 cm², RGR = (4/40)×100 = 10%. Leaf B: AGR = 55 - 50 = 5 cm², RGR = (5/50)×100 = 10%. Thus AGR is different while RGR is same.'
    ),
    mcq(
      ID,
      33,
      'Cells proximal to shoot tip shows:',
      [
        'Large conspicuous nucleus',
        'Maximum cell wall thickening',
        'Increased vacuolation',
        'Abundant plasmodesmatal connections',
      ],
      3,
      'Shoot tip represents the meristematic phase of growth. The cells proximal to the meristematic zone represent the phase of elongation. Increased vacuolation, cell enlargement and new cell wall deposition are the characteristics of the cell in this phase.'
    ),
    mcq(
      ID,
      34,
      'The region at distal end of highly vacuolated cell in root represents:',
      [
        'Zone of meristematic activity',
        'Zone of elongation',
        'Zone of maturation',
        'Zone of differentiation',
      ],
      1,
      'Zone of meristematic activity is found at the distal end of zone of elongation. Cells in zone of elongation shows increased vacuolation.'
    ),
    mcq(
      ID,
      35,
      'Which of the following growth parameter will be used to measure growth in an isobilateral leaf?',
      ['Increase in length', 'Increase in surface area', 'Increase in volume', 'Increase in cell number'],
      2,
      'Increase in surface area is used for measuring growth in flat organs like, leaves.'
    ),
    mcq(
      ID,
      36,
      'Which of the following growth parameters cannot be used to measure growth in watermelon?',
      ['Surface area', 'Fresh weight', 'Cell number', 'Amount of protoplasm'],
      4,
      'In plants, increase in protoplasm is difficult to measure directly, one generally measures some quantity which is more or less proportional to it.'
    ),
    mcq(
      ID,
      37,
      'Which of the following structures indicate towards the open form of growth in plants?',
      ['Root', 'Leaf', 'Flower', 'Cork cambium'],
      4,
      'Form of growth wherein new cells are always being added to the plant body by the activity of the meristem (like cork cambium) is called open form of growth.'
    ),
    mcq(
      ID,
      38,
      'Which of the following pairs is chemically identical?',
      [
        'Inhibitor-II and dormin',
        'Dormin and terpenes',
        'Carotenoids and kinetin',
        'N⁶-furfuryl amino purine and IAA',
      ],
      1,
      'Inhibitor-B, abscission II and dormin are chemically identical.'
    ),
    mcq(
      ID,
      39,
      'Select the incorrect match.',
      [
        'Auxin – Indole compound',
        'Ethylene – Adenine derivative',
        'ABA – Derivative of carotenoids',
        'Gibberellic acid – Composed of terpenes',
      ],
      2,
      'Ethylene is a gaseous PGR while kinetin is an adenine derivative.'
    ),
    mcq(
      ID,
      40,
      'Select the incorrect statement',
      [
        '2, 4–D is a synthetic auxin.',
        'Gibberellins can elongate internode enormously in rosette habit plants.',
        'Cytokinin was discovered by E. Kurosawa.',
        'Ethylene promotes abscission of leaves and flower.',
      ],
      3,
      'F. Skoog and Miller discovered cytokinin. Gibberellins were discovered by E. Kurosawa.'
    ),
  ],
};
