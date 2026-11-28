import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';

const ID = 'bot-ch4';

export const bot04: ChapterMeta = {
  id: ID,
  code: '4',
  title: 'Morphology of Flowering Plants',
  shortTitle: 'Morphology of Plants',
  classLevel: 'Class XI',
  subject: 'botany',
  maxMarks: 220,
  questions: [
    // SECTION-I : NCERT Liners (20)
    tf(ID, 1, 'The root is covered at the apex by a thimble-like structure called the root hair.', false, 'NCERT-XI, Pg. 67'),
    tf(ID, 2, 'Fibrous roots of carrot, turnip and tap roots of sweet potato, get swollen and store food.', false, 'NCERT-XI, Pg. 67'),
    tf(ID, 3, 'In Rhizophora, many roots come out of the ground grow vertically upwards for the absorption of minerals.', false, 'NCERT-XI, Pg. 67'),
    tf(ID, 4, 'Stem can act as organs of perennation in Euphorbia, to tide over conditions unfavourable for growth.', false, 'NCERT-XI, Pg. 68'),
    tf(ID, 5, 'Axillary buds of stem may also get modified into woody, straight and pointed thorns in Citrus and Bougainvillea.', true, 'NCERT-XI, Pg. 68'),
    tf(ID, 6, 'Leaf bears a bud in its axil.', true, 'NCERT-XI, Pg. 69'),
    tf(ID, 7, 'Leaves originate from shoot apical meristems and are arranged in a basipetal order.', false, 'NCERT-XI, Pg. 69'),
    tf(ID, 8, 'In dicotyledons, the leaf base expands into a sheath covering the stem partially.', false, 'NCERT-XI, Pg. 70'),
    tf(ID, 9, 'In non-leguminous plants, the leaf base becomes swollen, which is called the pulvinus.', false, 'NCERT-XI, Pg. 70'),
    tf(ID, 10, 'Veins act only as channels of transport for water, minerals and food materials.', false, 'NCERT-XI, Pg. 70'),
    tf(ID, 11, 'The shape, margin, apex, surface and extent of incision of lamina varies in different leaves.', true, 'NCERT-XI, Pg. 70'),
    tf(ID, 12, 'A bud is present in the axil of petiole in both simple and compound leaves, but not in the axil of leaflets of the compound leaf.', true, 'NCERT-XI, Pg. 70'),
    tf(ID, 13, 'A flower is a modified shoot where internodes elongate and the axis gets condensed.', false, 'NCERT-XI, Pg. 71'),
    tf(ID, 14, 'A sterile stamen is called staminode.', true, 'NCERT-XI, Pg. 75'),
    tf(ID, 15, 'In parietal placentation, ovary is only two-chambered due to the absence of false septum.', false, 'NCERT-XI, Pg. 75'),
    tf(ID, 16, 'If pericarp is thin and dry, it is differentiated into the outer epicarp, the middle mesocarp and the inner endocarp.', false, 'NCERT-XI, Pg. 76'),
    tf(ID, 17, 'Drupes develop from multicarpellary ovary.', false, 'NCERT-XI, Pg. 76'),
    tf(ID, 18, 'In coconut, the mesocarp is fleshy.', false, 'NCERT-XI, Pg. 76'),
    tf(ID, 19, 'Generally, monocotyledonous seeds are non-endospermic but some, as in orchids, are endospermic.', false, 'NCERT-XI, Pg. 77'),
    tf(ID, 20, 'The position of the mother axis with respect to the flower is represented by a dot on top of the floral diagram.', true, 'NCERT-XI, Pg. 78'),

    // SECTION-II : Assertion-Reason (15)
    ar(
      ID,
      1,
      'The zone proximal to region of elongation is the region of maturation.',
      'The cells of the elongation zone in root, gradually differentiate and mature.',
      1
    ),
    ar(
      ID,
      2,
      'In cymose inflorescence, the growth of the main axis is limited.',
      'In cymose inflorescence, the main axis terminates in a flower.',
      1
    ),
    ar(
      ID,
      3,
      'In guava and cucumber the ovary is said to be inferior.',
      'In guava and cucumber, the margin of thalamus grows upward enclosing the ovary completely and getting fused with it, the other parts of flower arise above the ovary.',
      1
    ),
    ar(
      ID,
      4,
      'Sunflower has basal placentation.',
      'Sunflower has many ovules in each ovary.',
      3
    ),
    ar(
      ID,
      5,
      'Ovary is said to be superior in potato.',
      'Swollen placenta is characteristic feature of family Solanaceae.',
      2
    ),
    ar(
      ID,
      6,
      'Aleurone layer is proteinaceous in nature.',
      'Aleurone layer is triploid as it is a part of endosperm.',
      2
    ),
    ar(
      ID,
      7,
      'In mango, the ovules after fertilisation, develop into fruits.',
      'In mango, the pericarp is not further differentiated into layers.',
      4
    ),
    ar(
      ID,
      8,
      'Presence of pneumatophores are morphological adaptive strategies of marshy plants.',
      'Pneumatophores are modified adventitious roots for gaseous exchange.',
      3
    ),
    ar(
      ID,
      9,
      'In hypogynous condition, ovary is superior.',
      'In hypogynous conditions, all other floral whorls are borne below the level of ovary.',
      1
    ),
    ar(
      ID,
      10,
      'The rhizome of ginger have nodes and internodes.',
      'Rhizome of ginger is an underground modified stem.',
      1
    ),
    ar(
      ID,
      11,
      'The large shield-shaped cotyledon in maize is called scutellum.',
      'The outermost layer of scutellum is secretory and absorptive in function.',
      2
    ),
    ar(
      ID,
      12,
      'In Bougainvillea, axillary buds of stems get modified to form thorns.',
      'Thorns in Bougainvillea protect plants from browsing animals.',
      2
    ),
    ar(
      ID,
      13,
      'Leaves showing parallel venation are found in monocotyledonous plants.',
      'In leaves showing parallel venation, the veins run parallel to one another, veinlets are inconspicuous and reticulations are absent.',
      2
    ),
    ar(
      ID,
      14,
      'Maize is an albuminous seed.',
      'Endosperm in maize is completely absorbed by its growing embryo.',
      3
    ),
    ar(
      ID,
      15,
      'Presence of respiratory roots is a special adaptation of hydrophytes.',
      'Respiratory roots are always positively geotropic and have lenticels that help in gaseous exchange.',
      4
    ),

    // SECTION-III : Check Your Understanding (20)
    mcq(
      ID,
      1,
      'Two medicinal plants muliathi and ashwagandha are studied by a researcher. He observed that these plants belong to two different families. Identify the correct floral formula for the families (Muliathi | Ashwagandha).',
      [
        '% ⚥ K(5) C1+2+(2) A(9)+1 G̲1  |  ⊕ ⚥ K(5) C͡(5) A5 G̲(2)',
        '⊕ ⚥ K2+2 C4 A2+4 G̲(2)  |  Br ⊕ ⚥ P͡(3+3) A3+3 G̲(3)',
        'Br ⊕ ⚥ P(3+3) A2+4 G̲(3)  |  ⊕ ⚥ K5 C5 A(9)+1 G̲1',
        '% ⚥ K(5) C1+2+2 A(9)+1 G̅1  |  Br ⊕ ⚥ P͡(3+3) A3+1 G̲(5)',
      ],
      1,
      'Mulaithi belongs to family Fabaceae, whose floral formula is % ⚥ K(5) C1+2+(2) A(9)+1 G̲1. Ashwagandha belongs to family Solanaceae, whose floral formula is ⊕ ⚥ K(5) C͡(5) A5 G̲(2).'
    ),
    mcq(
      ID,
      2,
      'Commonly, the plant product used to arrest cell division can be isolated from the family',
      ['Solanaceae', 'Fabaceae', 'Brassicaceae', 'Liliaceae'],
      4,
      'Colchicine is derived from Colchicum autumnale. It is used to arrest cell division. Colchicum autumnale belongs to family Liliaceae.'
    ),
    mcq(
      ID,
      3,
      'A researcher studied a plant and observed the following features: Tap root system, alternate phyllotaxy, actinomorphic flower, superior ovary, variation in the length of filaments of stamens, syncarpous ovary, parietal placentation. Which of the following plants is studied by the researcher?',
      ['Lupin', 'Aloe', 'Mustard', 'Gloriosa'],
      3,
      'The plant under study is Mustard as it exhibits all the given characteristics. Gloriosa and Aloe belongs to family Liliaceae, while lupin belongs to family Fabaceae.'
    ),
    mcq(
      ID,
      4,
      'Tulip and Petunia are different from each other on which of the following basis?',
      [
        'Adhesion of stamens',
        'Symmetry of flower',
        'Occurrence of endosperm in seed',
        'Type of placentation',
      ],
      1,
      'Tulip belongs to family Liliaceae and Petunia belongs to family Solanaceae. In tulip, androecium is epitepalous, while in Petunia it is epipetalous.'
    ),
    mcq(
      ID,
      5,
      'Organ of perennation in potato is modified __A__ and organ for food storage in sweet potato is modified __B__. Select the correct option to fill (A) and (B).',
      ['A-Stem, B-Stem', 'A-Root, B-Root', 'A-Stem, B-Root', 'A-Root, B-Stem'],
      3,
      'The parts in some plant that modify themselves to store food can serve as organs of perennation to tide over conditions unfavourable for growth. In potato, stem modifies as the organ that stores food and also functions as organ of perennation. In sweet potato, root modifies as the organ that stores food.'
    ),
    mcq(
      ID,
      6,
      'Leaves of guava can be differentiated from leaves of neem as the former is an example of',
      [
        'Pinnately compound leaf',
        'Simple leaf',
        'Palmately compound leaf',
        'Leaflets present on rachis',
      ],
      2,
      'Guava have simple leaves that shows opposite phyllotaxy. Neem have pinnately compound leaves.'
    ),
    mcq(
      ID,
      7,
      'In a comparative study of Acacia and Euphorbia, it is found that different structures perform photosynthesis. Which of the following structures helps in performing photosynthesis in Acacia and Euphorbia, respectively?',
      [
        'Stem modification and petiole modification',
        'Root modification and stem modification',
        'Root modification and petiole modification',
        'Petiole modification and stem modification',
      ],
      4,
      'In Australian Acacia, the petioles expand, become green and synthesize food. In Euphorbia, the stem is modified into fleshy cylindrical structures and carry out photosynthesis.'
    ),
    mcq(
      ID,
      8,
      'The root of a particular plant is unable to perform its prime function of absorption of minerals and water. Which of the following regions is impaired in the root system?',
      [
        'Region of maturation',
        'Region of elongation',
        'Region of meristematic activity',
        'Root cap',
      ],
      1,
      'Region of maturation bears root hairs that absorb water and minerals from the soil.'
    ),
    mcq(
      ID,
      9,
      'Which of the following plants shows zygomorphic flowers arranged in racemose inflorescence?',
      ['Tomato', 'Tobacco', 'Indigofera', 'Petunia'],
      3,
      'Indigofera belongs to family Fabaceae that has zygomorphic flowers arranged in racemose inflorescence. Tomato, tobacco and Petunia belong to family Solanaceae and have actinomorphic flowers.'
    ),
    mcq(
      ID,
      10,
      'Tendril of watermelon and tendril of pea are the modifications of A and B, respectively. Choose the correct option to fill (A) and (B).',
      ['A-Stem, B-Leaf', 'A-Leaf, B-Axillary bud', 'A-Apical bud, B-Stem', 'A-Leaf, B-Stem'],
      1,
      'Tendril of watermelon and tendril of pea are the modifications of stem and leaf, respectively. These tendrils aids in climbing of plants.'
    ),
    mcq(
      ID,
      11,
      'Which of the following pairs shows the stem modifications in the form of stolon and offset respectively?',
      [
        'Eichhornia and Pineapple',
        'Jasmine and Pistia',
        'Grasses and banana',
        'Chrysanthemum and mint',
      ],
      2,
      'In plants like jasmine, a slender lateral branch arises from the base of the main axis and after growing aerially for some time arch downwards to touch the ground and is called stolon. Pistia shows offset as a stem modification where a lateral branch with short internodes and each node bearing a rosette of leaves and a tuft of roots is found.'
    ),
    mcq(
      ID,
      12,
      'Which of the following plants shows zygomorphic flower with imbricate aestivation of petals?',
      ['Calotropis', 'Cotton', 'Datura', 'Gulmohar'],
      4,
      'Gulmohar exhibits zygomorphic flowers with imbricate aestivation. Datura shows actinomorphic flower. Cotton shows twisted aestivation and Calotropis shows valvate aestivation.'
    ),
    mcq(
      ID,
      13,
      'Select the plant that is characterized with the presence of:\nA. Monadelphous stamen\nB. Axile placentation\nC. Alternate phyllotaxy\nD. Superior ovary\nE. Twisted aestivation',
      ['Pea', 'Argemone', 'China rose', 'Mustard'],
      3,
      'China rose can be characterized with the presence of monoadelphous stamen, axile placentation, alternate phyllotaxy, superior ovary and twisted aestivation.'
    ),
    mcq(
      ID,
      14,
      'Select the plant that has half-inferior ovary with apocarpous condition.',
      ['Sunflower', 'Mustard', 'Rose', 'Guava'],
      3,
      'Rose has half-inferior ovary with apocarpous condition. Mustard has superior ovary in syncarpous condition. Guava and sunflower have inferior ovary.'
    ),
    mcq(
      ID,
      15,
      'Which of the following plants has syncarpous ovary with axile placentation?',
      ['Pea', 'Argemone', 'Dianthus', 'Tomato'],
      4,
      'Tomato exhibits syncarpous ovary with axile placentation. Pea shows marginal, Argemone shows parietal and Dianthus shows free central placentation.'
    ),
    mcq(
      ID,
      16,
      'What will happen if the main axis of the shoot terminates into a flower?',
      [
        'Solitary flower will be produced',
        'Flowers will be arranged in acropetal succession',
        'Flowers arrangement would be racemose',
        'The older flowers would be at the base',
      ],
      1,
      'When a shoot tip transforms into a flower, it is always solitary.'
    ),
    mcq(
      ID,
      17,
      'How many of the following plants show the presence of perianth, endospermic seed and trimerous flowers?\n[Tulip, Asparagus, Gloriosa, Tomato, Brinjal, Potato]',
      ['Three', 'Six', 'Four', 'Five'],
      1,
      'The given characteristic belongs to family Liliaceae. Tulip, Gloriosa and Asparagus belong to family Liliaceae. Tomato, brinjal and potato belong to family Solanaceae.'
    ),
    mcq(
      ID,
      18,
      'Which of the following groups of plants generally shows all the given characteristics (A–E)?\nA. Exstipulate leaves with reticulate venation\nB. Bisexual and actinomorphic flower\nC. Epipetalous androecium\nD. Endospermic seed\nE. Valvate aestivation',
      [
        'Pea, sweet pea and mulaithi',
        'Allium cepa and Pisum sativum',
        'Chilli, belladonna and tobacco',
        'Aloe, Colchicum and onion',
      ],
      3,
      'The given characteristics belongs to family Solanaceae. Chilli, belladonna and tobacco belong to family Solanaceae. Pea (Pisum sativum), sweet pea and mulaithi belong to family Fabaceae. Allium cepa (onion), Aloe and Colchicum belong to family Liliaceae.'
    ),
    mcq(
      ID,
      19,
      'Which of the following characteristics is exhibited by Sesbania?',
      [
        'Cymose inflorescence, exstipulate leaf, reticulate venation',
        'Racemose inflorescence, stipulate leaf, reticulate venation',
        'Racemose inflorescence, exstipulate leaf, parallel venation',
        'Cymose inflorescence, stipulate leaf, parallel venation',
      ],
      2,
      'Sesbania belongs to family Fabaceae and shows racemose inflorescence, stipulate leaf and reticulate venation.'
    ),
    mcq(
      ID,
      20,
      'How many of the given plants produce actinomorphic flowers?\n[Asparagus, Aloe, Trifolium, moong, sunhemp, Ashwagandha, Petunia]',
      ['Three', 'Six', 'Five', 'Four'],
      4,
      'Asparagus, Aloe, Ashwagandha and Petunia show actinomorphic flowers.'
    ),
  ],
};
