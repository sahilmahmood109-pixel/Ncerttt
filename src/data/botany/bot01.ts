import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';

const ID = 'bot-ch1';

export const bot01: ChapterMeta = {
  id: ID,
  code: '1',
  title: 'The Living World',
  shortTitle: 'Living World',
  classLevel: 'Class XI',
  subject: 'botany',
  maxMarks: 288,
  questions: [
    // SECTION-I : NCERT Liners (40)
    tf(ID, 1, 'Increase in mass and increase in number of individuals are twin characteristics of growth.', true, 'NCERT-XI, Pg. 3'),
    tf(ID, 2, 'In animals growth by cell division is seen only upto a certain age.', true, 'NCERT-XI, Pg. 4'),
    tf(ID, 3, 'In non-living objects, growth is from inside.', false, 'NCERT-XI, Pg. 4'),
    tf(ID, 4, 'Reproduction is not a defining feature of living organisms as some organisms do not reproduce.', true, 'NCERT-XI, Pg. 4'),
    tf(ID, 5, 'In single celled organisms, the usage of two terms, growth and reproduction is not clear.', true, 'NCERT-XI, Pg. 5'),
    tf(ID, 6, 'Isolated metabolic reactions in vitro are living things.', false, 'NCERT-XI, Pg. 5'),
    tf(ID, 7, 'Photoperiod affects reproduction in seasonal breeders i.e., animals only.', false, 'NCERT-XI, Pg. 5'),
    tf(ID, 8, 'Patients in coma are neither living nor non-living and they lack self-consciousness.', true, 'NCERT-XI, Pg. 5'),
    tf(ID, 9, 'Properties of tissues are present in the constituent cells.', false, 'NCERT-XI, Pg. 5'),
    tf(ID, 10, 'Living organisms are self replicating, non-evolving and self regulating interactive system incapable of responding to external stimuli.', false, 'NCERT-XI, Pg. 5'),
    tf(ID, 11, 'All organisms from prokaryotes to the most complex eukaryotes can sense and respond to environmental cues.', true, 'NCERT-XI, Pg. 5'),
    tf(ID, 12, 'Biological names are latinised or derived from Latin irrespective of their origin.', true, 'NCERT-XI, Pg. 7'),
    tf(ID, 13, "In a scientific name both words generic name and specific epithet are written in Latin but not the author's name.", true, 'NCERT-XI, Pg. 7'),
    tf(ID, 14, 'Rice, monocots and plants are taxa at different levels.', true, 'NCERT-XI, Pg. 7'),
    tf(ID, 15, 'External and internal structure, structure of cell, development process and ecological information of organisms form the basis of classical taxonomic studies.', false, 'NCERT-XI, Pg. 7'),
    tf(ID, 16, 'Characterisation, identification, classification and nomenclature are the processes that are basic to taxonomy.', true, 'NCERT-XI, Pg. 8'),
    tf(ID, 17, "The word 'systematics' is derived from the Greek word 'systema'.", false, 'NCERT-XI, Pg. 8'),
    tf(ID, 18, 'An organism can be placed in various categories and each category is referred to as a unit of classification.', true, 'NCERT-XI, Pg. 8'),
    tf(ID, 19, 'Taxonomic categories are distinct biological entities and not merely morphological aggregates.', true, 'NCERT-XI, Pg. 8'),
    tf(ID, 20, 'Each genus can have only one specific epithet.', false, 'NCERT-XI, Pg. 9'),
    tf(ID, 21, 'Genus comprises a group of related species which has less characters in common in comparison to species of other genera.', false, 'NCERT-XI, Pg. 9'),
    tf(ID, 22, 'Category, rank or taxon are the terms used interchangeably.', true, 'NCERT-XI, Pg. 8'),
    tf(ID, 23, 'Family has a group of related genera with more number of similarities as compared to genus and species.', false, 'NCERT-XI, Pg. 9'),
    tf(ID, 24, 'Families are characterised on the basis of both vegetative and reproductive features of plant species.', true, 'NCERT-XI, Pg. 9'),
    tf(ID, 25, 'Plant families like Convolvulaceae and Solanaceae are included in order Sapindales mainly based on floral characters.', false, 'NCERT-XI, Pg. 10'),
    tf(ID, 26, 'In case of plants, classes with a few similar characters are assigned to higher category called Phylum.', false, 'NCERT-XI, Pg. 10'),
    tf(ID, 27, 'As we go higher from species to kingdom, the number of common characters goes on increasing.', false, 'NCERT-XI, Pg. 10'),
    tf(ID, 28, 'The highest common taxonomic category among mango and wheat is class.', false, 'NCERT-XI, Pg. 11'),
    tf(ID, 29, 'Herbarium helps in conservation of plants for future use.', false, 'NCERT-XI, Pg. 11'),
    tf(ID, 30, 'Museums have collections of photographs of plants and animals for reference.', false, 'NCERT-XI, Pg. 12'),
    tf(ID, 31, 'Botanical gardens have collections of preserved plant and animal specimens for study and reference.', false, 'NCERT-XI, Pg. 12'),
    tf(ID, 32, 'Zoological park is an in-situ strategy of conservation of animals as it has wild animals.', false, 'NCERT-XI, Pg. 13'),
    tf(ID, 33, 'Flora is useful in providing information for identification of names of species found in an area.', false, 'NCERT-XI, Pg. 14'),
    tf(ID, 34, 'The herbarium sheet provides information about complete classification of specimen.', false, 'NCERT-XI, Pg. 12'),
    tf(ID, 35, 'Manual contains actual account of habitat and distribution of plants of given area.', false, 'NCERT-XI, Pg. 14'),
    tf(ID, 36, 'Catalogue provide the index to the plant species found in particular area.', false, 'NCERT-XI, Pg. 14'),
    tf(ID, 37, 'Taxonomic hierarchy does not include sub categories for scientific placement of taxa.', false, 'NCERT-XI, Pg. 10'),
    tf(ID, 38, 'Higher the category, greater is the difficulty of determining relationship to other taxa at the same level.', true, 'NCERT-XI, Pg. 11'),
    tf(ID, 39, 'Sensitivity to physical, chemical or biological stimuli is technically most complicated feature of all living organisms.', true, 'NCERT-XI, Pg. 5'),
    tf(ID, 40, 'All living organisms are linked to one another by the sharing of the common genetic material, but to varying degrees.', true, 'NCERT-XI, Pg. 5'),

    // SECTION-II : Assertion-Reason (10)
    ar(
      ID,
      1,
      'Reproduction cannot be an all inclusive defining characteristic of all living organisms.',
      'There are many organisms which do not reproduce such as mules, sterile worker bees and infertile human couples.',
      1
    ),
    ar(
      ID,
      2,
      'An isolated metabolic reaction(s) outside the body of an organism, performed in a test tube is neither living nor non-living.',
      'Isolated metabolic reactions in vitro are non-living reactions.',
      3
    ),
    ar(
      ID,
      3,
      'There is a need to standardise the naming of living organisms such that a particular organism is known by the same name all over the world.',
      'Local names vary from place to place which create confusion.',
      1
    ),
    ar(
      ID,
      4,
      "'Animals', 'mammals' and 'dogs' represent taxa at different levels.",
      'Different taxa can never occupy same hierarchy.',
      2
    ),
    ar(
      ID,
      5,
      'The problem of classification becomes more complex at higher category.',
      'Higher the category, greater is the difficulty of determining the relationship to other taxa at the same level.',
      1
    ),
    ar(
      ID,
      6,
      'Members of a family has less similarities than members of a genus.',
      'Number of similar characters decrease as we go higher in taxonomical hierarchy.',
      1
    ),
    ar(
      ID,
      7,
      'Cats and dogs have some similarities.',
      'Cats and dogs belong to the same Family Canidae.',
      3
    ),
    ar(
      ID,
      8,
      'Petunia and Datura show some similarities.',
      'Petunia and Datura are placed in the same Family Brassicaceae.',
      3
    ),
    ar(
      ID,
      9,
      'Consciousness is considered as the defining property of living organisms.',
      'All organisms, from the prokaryotes to the most complex eukaryotes can sense and respond to environmental stimuli.',
      1
    ),
    ar(
      ID,
      10,
      'All living phenomena are due to underlying interactions.',
      'Properties of cellular organelles are present in their molecular constituents they do not arise due to interactions among them.',
      3
    ),

    // SECTION-III : Check Your Understanding (22)
    mcq(
      ID,
      1,
      'All living organisms grow but growth cannot be taken as their defining feature because',
      [
        'In living organisms, growth is only from inside',
        'Some kind of growth can also be seen in non-living objects',
        'In unicellular organisms, reproduction and growth are mutually inclusive events',
        'Growth is considered only by increase in body mass',
      ],
      2,
      'As the non-living objects also show growth such as increase in mass, growth cannot be taken as defining feature of living organisms.'
    ),
    mcq(
      ID,
      2,
      'It is not very clear about the use of two terms that are growth and reproduction. For which of the following organisms, this statement should be true?',
      ['Planaria', 'Filamentous algae', 'Mule', 'Unicellular algae'],
      4,
      'In unicellular organisms, reproduction is synonymous with growth. So, for such organisms, it is not very clear about the use of two terms - growth and reproduction.'
    ),
    mcq(
      ID,
      3,
      'All of the following are unexceptionally true for living organisms, except',
      [
        'They are made of chemicals',
        'Many metabolic reactions occur simultaneously inside their body',
        'They are aware of themselves',
        'They sense and respond to environmental cues',
      ],
      3,
      'Human being is the only organism who is aware of himself.'
    ),
    mcq(
      ID,
      4,
      'Property of a tissue is',
      [
        'Same as that of its constituent cells',
        'A result of interactions among the constituent cells',
        'Similar to the properties of cell organelles of constituent cells',
        'A result of interaction among the molecular component comprising the organelles',
      ],
      2,
      'Properties of tissue arise as a result of interactions among the constituent cells.'
    ),
    mcq(
      ID,
      5,
      'All the organisms, either they are present or lived in the past',
      [
        'Share the common genetic material but to varying degrees',
        'Have chemical component identical to each other',
        'Have all the characteristics of life in common',
        'Are made up of cells having identical functions',
      ],
      1,
      'All living organisms, present, past and future, are linked to one another by the sharing of the common genetic material, but to varying degrees.'
    ),
    mcq(
      ID,
      6,
      'The number and types of organisms present on earth refers to',
      ['Diversity in living word', 'Population of a species', 'Habitat', 'Animal kingdom'],
      1,
      'Diversity in the living world or biodiversity is the number and types of organisms present on earth.'
    ),
    mcq(
      ID,
      7,
      'Scientific naming of an organism is only possible when',
      [
        'It shows evolutionary relation to other organisms',
        'It is already given a common name',
        'It is identified correctly',
        'It exhibits all the characteristics of living beings',
      ],
      3,
      'Nomenclature or naming is only possible when the organism is described correctly and thus completely identified.'
    ),
    mcq(
      ID,
      8,
      'A newly discovered organism is given a name based on criteria provided in ICBN. Which of the following should not be the characteristic of this organism?',
      [
        'Occurrence of photosynthesis',
        'Presence of cell wall',
        'Lacks nucleus but has genetic material',
        'Various cell organelles in the cell',
      ],
      3,
      'Scientific names of plants are based on agreed principles and criteria which are provided in ICBN.'
    ),
    mcq(
      ID,
      9,
      'The biological names are generally in _(i)_ and printed in italics to indicate their _(ii)_ origin. Select the correct option to fill in the blanks (i) and (ii).',
      ['(i) English, (ii) Latin', '(i) Latin, (ii) Latin', '(i) Greek, (ii) Greek', '(i) Latin, (ii) Greek'],
      2,
      'Biological names are generally in Latin and printed in italics to indicate their Latin origin.'
    ),
    mcq(
      ID,
      10,
      'Select the option that does not represent the taxa at different levels',
      ['Chordate, Mammal, Dog', 'Animal, Insect, Butterfly', 'Plant, Monocot, Wheat', 'Mammal, Insect, Dicot'],
      4,
      'Mammal, insect and dicot are classes of organisms. Therefore, these are the taxa at the same level.'
    ),
    mcq(
      ID,
      11,
      'Regarding taxonomy and systematics, which one is exclusive to systematics?',
      [
        'Internal structure',
        'Development process',
        'Evolutionary relationships between organisms',
        'Ecological information of organisms',
      ],
      3,
      'Along with other features, evolutionary relationships between organisms is also considered in systematics.'
    ),
    mcq(
      ID,
      12,
      'Which of the following is/are referred to as unit of classification?\n(a) Category  (b) Organism  (c) Taxon  (d) Rank',
      ['(a) only', 'All (a), (b), (c) and (d)', '(a), (c) and (d)', '(a) and (c) only'],
      3,
      'Each category in a taxonomic hierarchy is referred to as a unit of classification. Category further denotes rank. Each rank or taxon, in fact, represents a unit of classification.'
    ),
    mcq(
      ID,
      13,
      'Different species of a genus',
      [
        'Are very different from each other in their basic properties',
        'Have morphological similarities',
        'Can be placed in different families',
        'Cannot be differentiated on the basis of their morphological features',
      ],
      2,
      'A genus may have one or more specific epithets representing different organisms, but having morphological similarities.'
    ),
    mcq(
      ID,
      14,
      'The lowest category of plants that is characterised on the basis of both vegetative and reproductive features is',
      ['Genus', 'Species', 'Class', 'Family'],
      4,
      'Families are characterised on the basis of both vegetative and reproductive features of plant species.'
    ),
    mcq(
      ID,
      15,
      'At which of the following categories, number of similar characters amongst the organisms will be less?',
      ['Division', 'Family', 'Order', 'Genus'],
      1,
      'At higher categories, the organisms have fewer similar characters.'
    ),
    mcq(
      ID,
      16,
      'Between which of the following taxa, there is greater difficulty of determining relationship?',
      [
        'Mangifera and Triticum',
        'Dicotyledonae and Monocotyledonae',
        'Sapindales and Poales',
        'Convolvulaceae and Solanaceae',
      ],
      2,
      'Higher the category, greater is the difficulty of determining the relationship to other taxa at the same level.'
    ),
    mcq(
      ID,
      17,
      'The prime source of taxonomic studies is',
      [
        'The habitat of the particular organism',
        'Genetic information of the specimens',
        'Collection of actual specimens',
        'Complete information of the ecosystem of the organisms',
      ],
      3,
      'The collection of actual specimens of plant and animal species is the prime source of taxonomic studies.'
    ),
    mcq(
      ID,
      18,
      'Which of the following taxonomic aids has/have preserved specimens?\n(a) Key  (b) Herbarium  (c) Botanical garden  (d) Museum  (e) Zoological park',
      ['All (a), (b), (c), (d) and (e)', '(a), (b) and (d) only', '(d) only', '(b) and (d) only'],
      4,
      'Herbarium has dried, pressed and preserved plant specimens where as museum has collection of preserved plant and animal specimens.'
    ),
    mcq(
      ID,
      19,
      'A herbarium sheet does not give the information about',
      ['Family of plant', 'Generic name of plant', 'Habitat of plant', 'Place of collection'],
      3,
      'Herbarium does not provide the information of habitat of the plant.'
    ),
    mcq(
      ID,
      20,
      'Match the following columns and choose the correct option:\nColumn I: A. Flora, B. Monograph, C. Botanical garden, D. Manual\nColumn II: (i) Contains actual account of habitat and description of plants, (ii) Helps in correct identification of plants, (iii) Contains information of any one taxon, (iv) Provide index to the plant species found in a particular area',
      [
        'A-(ii),(iii); B-(i),(ii); C-(ii),(iii),(iv); D-(iv)',
        'A-(i),(ii),(iv); B-(ii),(iii); C-(ii); D-(ii)',
        'A-(i),(iii); B-(iii); C-(ii),(iv); D-(i),(ii)',
        'A-(iii); B-(i),(ii); C-(iii),(iv); D-(i),(ii),(iii)',
      ],
      2,
      'Botanical garden, flora, manuals and monograph help in correct identification of organisms. Flora contains the actual account of habitat and distribution of plants of a given area and provide the index to the plant species found in a particular area.'
    ),
    mcq(
      ID,
      21,
      'The taxonomic aid that is concerned with plants only is',
      ['Museum', 'Herbarium', 'Key', 'Manual'],
      2,
      'Herbarium is a store house of collected plant specimens.'
    ),
    mcq(
      ID,
      22,
      'Biological museums do not have',
      ['Large preserved animals', 'Skeleton of animals', 'Animals in their natural habitats', 'Preserved insects'],
      3,
      'Animals are kept in the conditions similar to their natural habitats in zoological parks.'
    ),
  ],
};
