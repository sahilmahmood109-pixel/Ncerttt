import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';

const ID = 'bot-ch5';

export const bot05: ChapterMeta = {
  id: ID,
  code: '5',
  title: 'Anatomy of Flowering Plants',
  shortTitle: 'Anatomy of Plants',
  classLevel: 'Class XI',
  subject: 'botany',
  maxMarks: 328,
  questions: [
    // SECTION-I : NCERT Liners (42)
    tf(ID, 1, 'Shoot apical meristem occupies the distant most region of stem axis.', true, 'NCERT-XI, Pg. 85'),
    tf(ID, 2, 'Some cells left behind from shoot apical meristem constitute axillary buds.', true, 'NCERT-XI, Pg. 85'),
    tf(ID, 3, 'Apical meristem in grasses regenerate parts removed by grazing herbivores.', false, 'NCERT-XI, Pg. 85'),
    tf(ID, 4, 'Secondary or lateral meristems appear early in the life of a plant, produce woody axis and occur between mature tissues.', false, 'NCERT-XI, Pg. 85'),
    tf(ID, 5, 'Specific regions of the apical meristem produce dermal tissues, ground tissues and vascular tissues.', true, 'NCERT-XI, Pg. 85'),
    tf(ID, 6, 'Simple tissues are permanent tissues which do not divide further and are similar in structure and function.', true, 'NCERT-XI, Pg. 86'),
    tf(ID, 7, 'Complex tissues form the major components within organs in plants.', false, 'NCERT-XI, Pg. 86'),
    tf(ID, 8, 'The collenchyma occurs in layers below the epidermis in dicotyledonous plants.', true, 'NCERT-XI, Pg. 86'),
    tf(ID, 9, 'Collenchyma provides mechanical support to the growing parts of plants such as young stem and petiole of a leaf.', true, 'NCERT-XI, Pg. 86'),
    tf(ID, 10, 'Sclerenchyma often contain chloroplasts and assimilate food.', false, 'NCERT-XI, Pg. 86'),
    tf(ID, 11, 'Sclereids are commonly found in fruit walls of legumes, seed coat of nuts, leaves of tea and pulp of fruits like guava, pear and sapota.', false, 'NCERT-XI, Pg. 87'),
    tf(ID, 12, 'In gymnosperms, tracheids and vessels are main water transporting elements.', false, 'NCERT-XI, Pg. 87'),
    tf(ID, 13, 'The radial conduction of water in flowering plants takes place by the tracheids.', false, 'NCERT-XI, Pg. 87'),
    tf(ID, 14, 'Xylem fibres have highly thickened walls with obliterated central lumens and are always septate.', false, 'NCERT-XI, Pg. 87'),
    tf(ID, 15, 'In stems, the protoxylem lies towards the centre (pith) and the metaxylem lies towards the periphery of the organ.', true, 'NCERT-XI, Pg. 87'),
    tf(ID, 16, 'Phloem parenchyma is elongated, tapering cylindrical cells.', true, 'NCERT-XI, Pg. 88'),
    tf(ID, 17, 'Phloem in angiosperms is composed of albuminous cells, sieve cells, phloem fibres and phloem parenchyma.', false, 'NCERT-XI, Pg. 88'),
    tf(ID, 18, 'Phloem parenchyma is absent in all monocots.', false, 'NCERT-XI, Pg. 88'),
    tf(ID, 19, 'Phloem fibres of jute, flax and hemp are used commercially.', true, 'NCERT-XI, Pg. 88'),
    tf(ID, 20, 'The companion cells help in maintaining the pressure gradient in sieve tubes.', true, 'NCERT-XI, Pg. 88'),
    tf(ID, 21, 'Phloem fibres are generally present in both primary phloem as well as secondary phloem.', false, 'NCERT-XI, Pg. 88'),
    tf(ID, 22, 'Epidermis is often covered with a waxy thick layer called the cuticle which prevents the loss of water.', true, 'NCERT-XI, Pg. 89'),
    tf(ID, 23, 'In grasses, the guard cells are bean shaped.', false, 'NCERT-XI, Pg. 89'),
    tf(ID, 24, 'The guard cells possess chloroplasts and regulate the opening and closing of stomata.', true, 'NCERT-XI, Pg. 89'),
    tf(ID, 25, 'The trichomes in the shoot system may be branched or unbranched and help in transpiration.', false, 'NCERT-XI, Pg. 89'),
    tf(ID, 26, 'In leaves, the ground tissue consists of thin-walled chloroplast containing cells called mesophyll cells.', true, 'NCERT-XI, Pg. 89'),
    tf(ID, 27, 'In dicot roots, initiation of lateral roots and vascular cambium takes place in pericycle cells, during the secondary growth.', true, 'NCERT-XI, Pg. 91'),
    tf(ID, 28, 'Pith is large and well developed in monocot roots.', true, 'NCERT-XI, Pg. 91'),
    tf(ID, 29, 'In dicot stem, pericycle is present on the inner side of the endodermis and above the phloem in the form of semi-lunar patches of sclerenchyma.', true, 'NCERT-XI, Pg. 93'),
    tf(ID, 30, 'Between the vascular bundles of dicot stem there are a few layers of radially placed parenchymatous cells, constitute conjunctive tissue.', false, 'NCERT-XI, Pg. 93'),
    tf(ID, 31, 'Ring arrangement of vascular bundles is a characteristic of dicot stem.', true, 'NCERT-XI, Pg. 93'),
    tf(ID, 32, 'In leaves of grasses, certain adaxial epidermal cells along the veins modify themselves into bulliform cells.', true, 'NCERT-XI, Pg. 94'),
    tf(ID, 33, 'In dicot stems, the cells of cambium present between primary xylem and primary phloem is the interfascicular cambium.', false, 'NCERT-XI, Pg. 94'),
    tf(ID, 34, 'Vascular cambium is generally more active on the inner side than on the outer.', true, 'NCERT-XI, Pg. 95'),
    tf(ID, 35, 'At some places in dicot stem, the cambium forms a narrow band of parenchyma, which passes through secondary xylem and secondary phloem in the radial directions known as secondary medullary rays.', true, 'NCERT-XI, Pg. 95'),
    tf(ID, 36, 'Heartwood is hard, durable and conducts water but does not give mechanical support to stem.', false, 'NCERT-XI, Pg. 96'),
    tf(ID, 37, 'Phellogen, phellem and phelloderm are collectively known as periderm.', true, 'NCERT-XI, Pg. 96'),
    tf(ID, 38, 'Bark is a non-technical term exterior to the vascular cambium, therefore includes secondary xylem.', false, 'NCERT-XI, Pg. 97'),
    tf(ID, 39, 'Lenticels are lens-shaped openings that permit the exchange of gases between the outer atmosphere and internal tissue of the stem.', true, 'NCERT-XI, Pg. 97'),
    tf(ID, 40, 'In the dicot root, the vascular cambium is partly primary and partly secondary in origin.', false, 'NCERT-XI, Pg. 97'),
    tf(ID, 41, 'Vascular cambium in dicot root originates from the tissue, above the protoxylem, a portion of pericycle tissue and the tissue located just below the phloem bundles, forming a complete and continuous wavy ring.', true, 'NCERT-XI, Pg. 97'),
    tf(ID, 42, 'Secondary growth also occurs in stems and roots of gymnosperms and monocotyledons.', false, 'NCERT-XI, Pg. 98'),

    // SECTION-II : Assertion-Reason (16)
    ar(
      ID,
      1,
      'Both apical and intercalary meristems are primary meristems.',
      'Apical and intercalary meristem appear early in life and contribute to the formation of primary plant body.',
      1
    ),
    ar(
      ID,
      2,
      'Vascular bundles in dicot stem, possess the ability to form secondary xylem and phloem tissues.',
      'In dicotyledonous stems, cambium is present between xylem and phloem.',
      1
    ),
    ar(
      ID,
      3,
      'In the monocotyledons, the vascular bundles lack cambium.',
      'Monocots show secondary growth in their stems and roots.',
      3
    ),
    ar(
      ID,
      4,
      'A continuous cambial ring is formed in dicot stem during secondary growth.',
      'In dicot stem, the cells of medullary rays, adjoining interfascicular cambium become meristematic and forms intrafascicular cambium.',
      3
    ),
    ar(
      ID,
      5,
      'Trichomes are epidermal hairs on the stem.',
      'Trichomes are always unicellular.',
      3
    ),
    ar(
      ID,
      6,
      'A typical dicot stem produces more wood in comparison to bast.',
      'Cambium is generally more active on the inner side than that of the outer side.',
      1
    ),
    ar(
      ID,
      7,
      'Interfascicular cambium is formed as a result of de-differentiation.',
      'Interfascicular cambium is developed from primary meristems due to structural and functional changes.',
      3
    ),
    ar(
      ID,
      8,
      'Companion cells help in maintaining a proper pressure gradient in sieve tubes.',
      'Nuclei of companion cells control the activities of sieve tubes.',
      2
    ),
    ar(
      ID,
      9,
      'Lateral meristem is a secondary meristem.',
      'Primary meristems appear early in plant life and contribute to the formation of the primary plant body.',
      2
    ),
    ar(
      ID,
      10,
      'Phloem fibres or bast fibres are made up of collenchymatous cells.',
      'Phloem fibres are generally found in primary phloem.',
      4
    ),
    ar(
      ID,
      11,
      'Intercalary meristem occurs between mature tissues.',
      'Intercalary meristem helps in the elongation of the organ.',
      2
    ),
    ar(
      ID,
      12,
      'In angiosperms, transport of food and water is more efficient than gymnosperms and pteridophytes.',
      'In angiosperms longitudinally arranged sieve tube elements and vessels with perforated end walls are present.',
      1
    ),
    ar(
      ID,
      13,
      'In woody stems, the amount of heartwood continues to increase year after year.',
      'The tracheary elements of heartwood are plugged by depositions of various organic substances.',
      2
    ),
    ar(
      ID,
      14,
      'Vascular cambium is considered as lateral meristem.',
      'It gives rise to lateral roots and shoots.',
      3
    ),
    ar(
      ID,
      15,
      'Long distance flow of photosynthates in plants occurs through sieve tubes.',
      'A mature sieve tube has peripheral layer of cytoplasm without any nucleus.',
      2
    ),
    ar(
      ID,
      16,
      'Cork prevents the loss of water by evaporation.',
      'Cork cells are dead cells.',
      2
    ),

    // SECTION-III : Check Your Understanding (24)
    mcq(
      ID,
      1,
      'How many of the following are primary meristems and secondary meristems respectively?\na. Apical meristem\nb. Intercalary meristem\nc. Interfascicular cambium\nd. Intrafascicular cambium\ne. Cork cambium',
      ['2 and 3', '1 and 4', '3 and 2', '4 and 1'],
      3,
      'Apical meristem and intercalary meristem are primary meristems involved in primary growth. Intrafascicular cambium is a primary meristem involved in secondary growth.'
    ),
    mcq(
      ID,
      2,
      'Axillary buds are present in the axils of leaves and are capable of forming a branch or a flower. Which of the following statements is not true for them?',
      [
        'They are formed by some cells present in the mature regions of shoots.',
        'They are involved in primary growth.',
        "Some cells 'left behind' from shoot apical meristem, constitute them.",
        'They contribute to formation of primary plant body.',
      ],
      1,
      "Axillary buds are present in the axils of leaves. Some cells 'left behind' from shoot apical meristem constitute them. Meristems found in the mature region constitute secondary meristem."
    ),
    mcq(
      ID,
      3,
      'Collenchyma is also a living simple tissue just like parenchyma. However, it differs from the latter as it',
      [
        'Contains cells that may be oval, spherical or polygonal.',
        'Has small intercellular spaces.',
        'Has pectin rich wall and provides mechanical support to growing parts of plants.',
        'Can perform photosynthesis.',
      ],
      3,
      'Collenchyma provides mechanical support to the growing parts of plants such as young stem and petiole of leaf.'
    ),
    mcq(
      ID,
      4,
      'Gymnosperms\na. Lack vessels\nb. Have sieve tube elements\nc. Have elongated tube like highly lignified main water transporting tissue\nd. Lack lateral meristem.\nThe correct one(s) is/are',
      ['a and b only', 'a and c only', 'd only', 'a, b and d only'],
      2,
      'Gymnosperms have tracheids but they lack vessels and sieve tubes.'
    ),
    mcq(
      ID,
      5,
      'A mature sieve tube element transports food in plants. Which of the following features is/are true for this element?\na. Presence of peripheral cytoplasm\nb. Possesses a large vacuole\nc. Lacks nucleus',
      ['Only c', 'Only a and c', 'Only b and c', 'All a, b and c'],
      4,
      'A mature sieve tube element possesses peripheral cytoplasm and a large vacuole. It lacks nucleus that aids in its function that is conduction of food in plants.'
    ),
    mcq(
      ID,
      6,
      'The companion cells are specialised parenchymatous cells which are closely associated with the sieve tubes elements. The sieve tube elements and companion cells are connected through',
      [
        'Perforations in their common walls.',
        'Perforations in their end walls.',
        'Pit fields between their common longitudinal walls.',
        'Bordered pits in their oblique end plates.',
      ],
      3,
      'The companion cells are specialised parenchymatous cells connected to sieve tube elements through pit fields between their common longitudinal walls.'
    ),
    mcq(
      ID,
      7,
      'Identify the anatomical structure found in flowering plants on the basis of following features and select the correct option regarding this.\n• First formed primary complex tissue\n• Has living elements\n• Narrow sieve tubes',
      [
        'Produces secondary tissues',
        'Gradually obliterated due to secondary growth',
        'Performs photosynthesis',
        'Conducts water and minerals only',
      ],
      2,
      'Protophloem are first formed primary phloem with narrow sieve tubes thus, comparatively less conduction. It is gradually obliterated due to secondary growth.'
    ),
    mcq(
      ID,
      8,
      'Dicot leaves are different from monocot leaves as in the former,',
      [
        'Guard cells are dumb-bell shaped',
        'More stomata are present at abaxial surface as compared to adaxial surface',
        'Trichomes are usually unicellular',
        'Guard cells possess chloroplasts',
      ],
      2,
      'Dicot leaves are usually dorsiventral. In these leaves abaxial epidermis has more number of stomata as compare to adaxial epidermis. Trichomes are usually multicellular.'
    ),
    mcq(
      ID,
      9,
      'Vascular bundles in wheat stems are',
      ['Scattered and open', 'Conjoint and open', 'Radial and closed', 'Conjoint and closed'],
      4,
      'Vascular bundles in monocot stems are conjoint, collateral, closed and are scattered in ground tissue.'
    ),
    mcq(
      ID,
      10,
      'Read the features related to an anatomical structure of a plant exhibiting double fertilization.\n• It comprises a single layer.\n• It has barrel-shaped cells with no intercellular spaces.\n• It has casparian strips.\nThat structure is',
      [
        'Epidermis of monocot leaf',
        'Pericycle of dicot root',
        'Endodermis of monocot root',
        'Endodermis of Pinus root',
      ],
      3,
      'Endodermis in roots of flowering plants is innermost layer of cortex. It comprises a single layer of barrel shaped cells without intercellular spaces. The tangential as well as radial walls of the endodermal cells have a deposition of water impermeable, waxy material suberin in the form of casparian strips.'
    ),
    mcq(
      ID,
      11,
      'In all of the following cases monocot root is similar to dicot root, except',
      [
        'Pericycle gives rise to lateral roots',
        'Parenchymatous cells lie between the xylem and the phloem',
        'Usually more than six (polyarch) xylem bundles.',
        'Exarch xylem',
      ],
      3,
      'In monocot roots, usually more than six (polyarch) xylem bundles are present but in dicot roots there are two to six xylem bundles.'
    ),
    mcq(
      ID,
      12,
      'Water-impermeable layer in dicot roots, is',
      [
        'Sclerenchymatous in nature',
        'Innermost layer of cortex',
        'Occupy the central portion',
        'Present just below pericycle',
      ],
      2,
      'Biological check points for transport are found in endodermis of roots which is innermost layer of cortex.'
    ),
    mcq(
      ID,
      13,
      'The transverse section of a plant shows following anatomical features.\na. Sclerenchymatous hypodermis.\nb. Scattered vascular bundles with peripheral smaller than centrally located ones.\nc. Water-containing cavities present within the vascular bundles.\nIdentify the category of plants and its parts.',
      ['Monocotyledonous stem', 'Dicotyledonous root', 'Monocotyledonous root', 'Dicotyledonous stem'],
      1,
      'All the features given are features of transverse section of monocotyledonous stem.'
    ),
    mcq(
      ID,
      14,
      'The extrastelar cambium in dicot stem forms all of the following cells, except.',
      ['Epidermal cells', 'Cork cells', 'Cortical cells', 'Complementary cells'],
      1,
      'Extrastelar cambium is cork cambium. It is a secondary meristem. Epidermal cells are formed by primary meristem.'
    ),
    mcq(
      ID,
      15,
      'Select correct statements with respect to bulliform cells.\na. Modified abaxial epidermal cells.\nb. Large, empty, colourless cells.\nc. Photosynthetic, contain chloroplast.\nd. Make the leaves curl inwards during water stress conditions.\ne. Help to minimise water loss.',
      ['Only a, b and d', 'Only a, c, and e', 'Only b, d and e', 'All a, b, c, d and e'],
      3,
      'In grasses, certain adaxial epidermal cells along the veins modify themselves into large, empty, colourless cells. These are called bulliform cells. When they are flaccid due to water stress, they make the leaves curl inwards to minimise water loss.'
    ),
    mcq(
      ID,
      16,
      'Which of the following are produced by vascular cambium?',
      [
        'Secondary xylem and secondary cortex',
        'Secondary phloem and cork cells',
        'Secondary medullary rays and secondary cortex',
        'Secondary medullary rays, secondary xylem and secondary phloem',
      ],
      4,
      'Vascular cambium ring cuts off new cells on both the sides that mature into secondary xylem towards inner side and secondary phloem towards outer side and it also form secondary medullary rays.'
    ),
    mcq(
      ID,
      17,
      'Identify wrong one w.r.t. peripherally located younger areas of secondary xylem.',
      [
        'Formed during both spring and autumn seasons',
        'Also known as early wood',
        'Lighter in colour.',
        'Involved in the conduction of water and minerals.',
      ],
      2,
      'Sapwood is newly formed, peripheral region of secondary xylem. It is lighter in colour and is involved in the conduction of water and minerals from root to leaf. Early wood is formed only in spring season.'
    ),
    mcq(
      ID,
      18,
      'Which of the following statements is incorrect?',
      [
        'Spring wood is lighter in colour with large number of xylary elements having vessels with wider cavities.',
        'Autumn wood is darker with lower density and formed due to less activity of cambium.',
        'Alternate concentric rings of autumn wood and spring wood, constitute an annual ring.',
        'Annual rings seen in a cut stem give an estimate of the age of the tree.',
      ],
      2,
      'Autumn wood or late wood is formed in winter, when the cambium is less active and forms fewer xylary elements that have narrow vessels. It is darker in colour and has higher density.'
    ),
    mcq(
      ID,
      19,
      'Secondary growth in cortical region is due to phellogen which is',
      [
        'Partly primary and partly secondary in origin.',
        'Secondary meristematic tissue formed due to dedifferentiation of cells of cortex.',
        'Involved in production of phelloderm, impervious to water.',
        'Primary meristem responsible for formation of cork cells and secondary cortex.',
      ],
      2,
      'Secondary growth in extrastelar region is due to phellogen or cork cambium which is a secondary meristem formed due to dedifferentiation of cortex cells. It produces cork cells (phellem) and secondary cortex (phelloderm).'
    ),
    mcq(
      ID,
      20,
      'Annual rings that are formed due to secondary growth are clearly seen in',
      [
        'Roots of aquatic plants.',
        'Stem of trees in tropical region.',
        'Both roots and stem of trees in tropical region.',
        'Stem of trees in temperate regions.',
      ],
      4,
      'Annual rings are distinct in plants growing in temperate regions. These are not seen in plants growing in area where temperature and rains are uniform throughout the year, i.e., tropical areas.'
    ),
    mcq(
      ID,
      21,
      'Identify the correct statements and choose the option accordingly.\na. In dicot roots, pericycle is completely transformed into vascular cambium.\nb. Lenticels regulate the transpiration rate in woody trees.\nc. Bark in a tree does not include the vascular cambium.\nd. Cork is impervious to water due to suberin deposition in the cell wall.',
      ['a and d only', 'a, b and c', 'c and d only', 'b and c only'],
      3,
      'In dicot roots, vascular cambium originates from tissue located just below the phloem bundle and a portion of pericycle tissue above the protoxylem. Bark does not include vascular cambium, and cork is impervious to water due to suberin.'
    ),
    mcq(
      ID,
      22,
      'The cells of secondary medullary rays in dicot plants are formed by',
      ['Pith cells', 'Hypodermal cells', 'Meristem present in stelar region', 'Endodermal cells'],
      3,
      'At some places, cambium in dicot stem forms a narrow band of parenchyma passes through the secondary xylem and phloem in radial direction. These are secondary medullary rays.'
    ),
    mcq(
      ID,
      23,
      'Pericycle is not present in',
      ['Dicotyledonous stem', 'Dicotyledonous root', 'Monocotyledonous stem', 'Monocotyledonous root'],
      3,
      'In monocot stem, vascular bundles are scattered in the whole ground tissue. These stems lack pericycle.'
    ),
    mcq(
      ID,
      24,
      'In dicot stem, the cambium outer side to the endodermis forms secondary',
      ['Cortex', 'Xylem', 'Meristem', 'Phloem'],
      1,
      'The cambium inner to the endodermis is vascular cambium. It gives rise to the secondary xylem, secondary phloem and secondary medullary rays. Cork cambium present outer side of the endodermis forms secondary cortex and cork cells.'
    ),
  ],
};
