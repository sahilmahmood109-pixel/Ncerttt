import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';

const ID = 'bot-ch19';

export const bot19: ChapterMeta = {
  id: ID,
  code: '19',
  title: 'Organisms and Populations',
  shortTitle: 'Organisms & Populations',
  classLevel: 'Class XII',
  subject: 'botany',
  maxMarks: 240,
  questions: [
    // SECTION-I : NCERT Liners (27)
    tf(ID, 1, 'Niche of an organism has an invariably defined range of conditions that it can tolerate, diversity in the resources it utilises and a distinct functional role in the ecological system.', true, 'NCERT-XII, Pg. 221'),
    tf(ID, 2, 'An overwhelming majority (99 percent) of animals and nearly all plants cannot maintain a constant internal environment. They are called conformers.', true, 'NCERT-XII, Pg. 224'),
    tf(ID, 3, 'Every winter the famous Keoladeo National Park (Bharatpur) in Rajasthan host thousands of migratory birds coming from Siberia and other extremely cold northern regions.', true, 'NCERT-XII, Pg. 225'),
    tf(ID, 4, 'Majority of the individuals live in groups in a well defined geographical area, share or compete for similar resources, potentially interbreed and thus constitute a population.', true, 'NCERT-XII, Pg. 226'),
    tf(ID, 5, 'Birth and death are population attributes.', false, 'NCERT-XII, Pg. 227'),
    tf(ID, 6, 'Natality refers to the number of births during a given period in the population that are added to the initial density.', true, 'NCERT-XII, Pg. 228'),
    tf(ID, 7, 'When resources in a habitat are limited, then the population grows in an exponential or geometric fashion.', false, 'NCERT-XII, Pg. 228-229'),
    tf(ID, 8, 'When the population density of a habitat reaches the carrying capacity the population growth achieves asymptote.', true, 'NCERT-XII, Pg. 231'),
    tf(ID, 9, "A '+' sign is assigned to a beneficial interaction, '-' sign for detrimental and '0' for neutral interaction, then '-' and '0' represents commensalism.", false, 'NCERT-XII, Pg. 232'),
    tf(ID, 10, 'Both the species are benefitted in mutualism and both lose in competition in their interactions with each other.', true, 'NCERT-XII, Pg. 232'),
    tf(ID, 11, 'In both parasitism and predation, only one species benefits (parasite and predator, respectively) and the interaction is detrimental to the other species (host and prey, respectively).', true, 'NCERT-XII, Pg. 232-233'),
    tf(ID, 12, 'Animals eating plants are categorised as herbivores and not predators.', false, 'NCERT-XII, Pg. 233'),
    tf(ID, 13, "Predators act only as 'conduits' for energy transfer across trophic levels.", false, 'NCERT-XII, Pg. 233'),
    tf(ID, 14, 'Biological control of prickly pear cactus in Australia by introducing a cactus-feeding moth exemplifies predation.', true, 'NCERT-XII, Pg. 233'),
    tf(ID, 15, "Predator star fish 'Pisaster' when removed from an enclosed intertidal area, all its prey species survived and flourished.", false, 'NCERT-XII, Pg. 233'),
    tf(ID, 16, 'The monarch butterfly when attacked by predator produces a chemical which makes its body distasteful to its predator.', false, 'NCERT-XII, Pg. 234'),
    tf(ID, 17, 'Morphological and chemical defences have evolved in plants against herbivores.', true, 'NCERT-XII, Pg. 234'),
    tf(ID, 18, 'It is always true that competition occurs only when closely related species compete for the same resources that are limiting.', false, 'NCERT-XII, Pg. 234'),
    tf(ID, 19, "Gause's 'Competitive Exclusion Principle' states that two closely related species competing for the same resources cannot exist indefinitely and the competitively inferior one will be eliminated eventually.", true, 'NCERT-XII, Pg. 235'),
    tf(ID, 20, 'In competitive release, a species whose distribution is restricted to a small geographical area because of the presence of a competitively superior species, is found to expand its distributional range dramatically when the competing species is experimentally removed.', true, 'NCERT-XII, Pg. 235'),
    tf(ID, 21, 'The species facing competition always migrates away from its natural habitat to prevent competition.', false, 'NCERT-XII, Pg. 235'),
    tf(ID, 22, 'Many parasites have evolved to be host-specific in such a way that both the host and the parasite tend to co-evolve.', true, 'NCERT-XII, Pg. 235'),
    tf(ID, 23, 'Liver fluke, malarial parasite, lice and Cuscuta all are ectoparasites.', false, 'NCERT-XII, Pg. 236'),
    tf(ID, 24, "Cuckoo laying its eggs in crow's nest is commensalism.", false, 'NCERT-XII, Pg. 236'),
    tf(ID, 25, 'Orchid growing on mango branch and barnacles growing on the back of a whale demonstrate parasitism.', false, 'NCERT-XII, Pg. 236'),
    tf(ID, 26, 'Sea anemone and clown fish show proto-cooperation amongst them.', false, 'NCERT-XII, Pg. 237'),
    tf(ID, 27, "Ophrys employs 'sexual deceit' to get pollination done by female wasp.", false, 'NCERT-XII, Pg. 238'),

    // SECTION-II : Assertion-Reason (13)
    ar(
      ID,
      1,
      'Many species of small plants (herbs and shrubs) growing in forest are adapted to photosynthesize optimally under very low light conditions.',
      'Small plants are constantly over-shadowed by tall canopied trees.',
      1
    ),
    ar(
      ID,
      2,
      'The availability of light on land is closely linked with that of temperature.',
      'Sun is the source of both available light and temperature on land.',
      1
    ),
    ar(
      ID,
      3,
      "Constant internal environment enhances overall 'fitness' of the species.",
      'Homeostasis permits all biochemical reactions and physiological functions to proceed with maximal efficiency.',
      1
    ),
    ar(
      ID,
      4,
      'Small animals tend to lose body heat very fast when it is cold outside.',
      'Heat loss is a function of body volume.',
      3
    ),
    ar(
      ID,
      5,
      'A population has certain attributes like birth rates and death rates while an individual organism does not.',
      'The birth and death rates are expressed as change in numbers w.r.t. members of a population.',
      2
    ),
    ar(
      ID,
      6,
      'Logistic growth model is considered a more realistic model.',
      'It considers the natural resources for most animal populations are finite.',
      1
    ),
    ar(
      ID,
      7,
      'Certain exotic species become invasive and start spreading very fast in a geographical area.',
      'The invaded land does not have natural predators of exotic species.',
      1
    ),
    ar(
      ID,
      8,
      'Ten species of invertebrates became extinct within a year when all the starfish were removed from an enclosed intertidal zone.',
      'Starfish is an important predator which reduces intensity of competition among invertebrates.',
      1
    ),
    ar(
      ID,
      9,
      'Some species of insects and frogs are cryptically coloured to avoid being detected easily by the predator.',
      'Monarch butterfly develops a special chemical in its body by feeding on a poisonous weed at caterpillar stage.',
      2
    ),
    ar(
      ID,
      10,
      'Plants can avoid their predators like phytophagous insects.',
      'Plants have evolved an astonishing variety of morphological and chemical defence against herbivores.',
      1
    ),
    ar(
      ID,
      11,
      'Competition leads to decrease in the fitness of one species in the presence of another species.',
      'Competing species either compete for same resources or one species reduces feeding efficiency of another species.',
      1
    ),
    ar(
      ID,
      12,
      'In the presence of competitively superior species, distribution of another species is restricted to a small geographical area.',
      'Competitively superior species reduces the intrinsic rate of increase of another species.',
      1
    ),
    ar(
      ID,
      13,
      'The cattle egrets and grazing cattles show commensalism.',
      'Egrets catch those insects which are found due to cattle grazing.',
      1
    ),

    // SECTION-III : Check Your Understanding (20)
    mcq(
      ID,
      1,
      'Read the following statements and select the correct option.\nStatement A: Desert lizards lack the physiological ability to deal with the high temperatures of their habitat.\nStatement B: Some species are capable of burrowing into the soil to hide and escape from the above ground heat.',
      [
        'Only statement A is correct',
        'Only statement B is correct',
        'Both statements are correct',
        'Both statements are incorrect',
      ],
      3,
      'Desert lizard show behavioral adaptations; both statements are correct.'
    ),
    mcq(
      ID,
      2,
      'You never see any cattle or goats browsing on Calotropis because',
      [
        'They produce highly poisonous cardiac glycosides',
        'They have spines instead of leaves',
        'They are distasteful to their herbivores',
        'They are too long in heights to reach by herbivores',
      ],
      1,
      'Calotropis produces highly poisonous cardiac glycosides.'
    ),
    mcq(
      ID,
      3,
      'Many desert plants have different adaptations to grow in arid regions. Which of the following is not an adaptation w.r.t. such plants?',
      [
        'Thick cuticle on leaf surface',
        'Stomata arranged in deep pits',
        'Special photosynthetic pathway called CAM',
        'Broad leaves to increase photosynthetic efficiency',
      ],
      4,
      'Broad leaves are not seen in plants of arid regions because they have to reduce the rate of transpiration.'
    ),
    mcq(
      ID,
      4,
      'Select the organism which shows the below graph for its homeostasis.',
      ['Humans', 'Nearly all plants', 'Mammals', 'All birds'],
      2,
      'Given graph shows conformers. Conformers change their body temperature with external environment, such as nearly all plants.',
      'bot19_s3_4'
    ),
    mcq(
      ID,
      5,
      'Select the correct option for the given age pyramid.',
      [
        'This is stable population',
        'Pre reproductive individuals are equal to post-reproductive individuals',
        'This pyramid is shown by developing or growing countries',
        'In this pyramid number of females will be more than males always',
      ],
      3,
      'Given pyramid shows expanding population or growing population, typical of developing countries.',
      'bot19_s3_5'
    ),
    mcq(
      ID,
      6,
      'Read the following statements and state true (T) or false (F) for them.\nA. The level of thermal tolerance of different species determine to a large extent their geographical distribution.\nB. A vast majority of organisms are stenothermal.',
      ['A-T, B-F', 'A-F, B-T', 'A-T, B-T', 'A-F, B-F'],
      3,
      'Thermal tolerance determines geographical distribution and vast majority of organisms are stenothermal (restricted to narrow range of temperature).'
    ),
    mcq(
      ID,
      7,
      'State true (T) or false (F) for the following statements and select the correct option.\nA. Soil composition, grain size and aggregation determine the percolation and water holding capacity of the soil.\nB. Not all the colour components of the visible spectrum are available for marine plants living at different depths of the ocean.',
      ['A-T, B-F', 'A-F, B-T', 'A-T, B-T', 'A-F, B-F'],
      3,
      'Both statements are true. At different depths of the ocean, light of all wavelengths does not reach.'
    ),
    mcq(
      ID,
      8,
      'The clownfish gets protection from predators with the help of sea anemone but sea anemone does not appear to derive any benefit by hosting the clownfish. This type of interaction is',
      ['Proto-cooperation', 'Mutualism', 'Parasitism', 'Commensalism'],
      4,
      'Commensalism is (+, 0) type of interaction where one species is benefited and the other is unaffected.'
    ),
    mcq(
      ID,
      9,
      "Read the following statements and select the correct option.\nStatement A: Allen's rule states that mammals from colder climates generally have shorter ears and limbs to minimise heat loss.\nStatement B: Antarctic fishes can survive below 0°C.",
      [
        'Only statement A is correct',
        'Only statement B is correct',
        'Both statements A and B are correct',
        'Both statements A and B are incorrect',
      ],
      3,
      "Both statements are correct. Antarctic fishes have biochemical adaptations to survive below 0°C, and mammals follow Allen's rule."
    ),
    mcq(
      ID,
      10,
      'Population size of a given area or space can be determined by many ways. One of the methods called total number count is not useful for',
      [
        'Siberian cranes at Bharatpur wetlands',
        'Humans living in city Delhi',
        'Dense culture of bacteria in a petri dish',
        'Total number of trees in a particular small area',
      ],
      3,
      'Total number count is not possible to calculate bacterial population density in a dense culture.'
    ),
    mcq(
      ID,
      11,
      "The prickly pear cactus when introduced into Australia in the early 1920's caused havoc by spreading rapidly into millions of hectares of rangeland because",
      [
        'The soil of invaded land was fertile for cactus.',
        'It was cultivated for its economic importance',
        'The invaded land did not have its natural predators',
        'It was not eaten by humans but by animals only',
      ],
      3,
      'When natural predators are absent in an ecosystem then the prey species increases rapidly in number.'
    ),
    mcq(
      ID,
      12,
      'Which of the following algae are found most abundantly at shallowest and greatest depth of sea water respectively?',
      [
        'Red algae and green algae',
        'Red algae and brown algae',
        'Green algae and red algae',
        'Brown algae and red algae',
      ],
      3,
      'Red algae can be seen at greatest depth and green algae at shallowest. Brown algae can be seen at intermediate depth.'
    ),
    mcq(
      ID,
      13,
      'In a population interaction, any of the species is not benefited in any way. This interaction may be',
      ['Mutualism', 'Commensalism', 'Amensalism', 'Parasitism'],
      3,
      'Mutualism (+, +), Commensalism (+, 0), Amensalism (–, 0), Parasitism (+, –). Thus in amensalism neither species is benefited.'
    ),
    mcq(
      ID,
      14,
      'When the competing superior species is experimentally removed then the other species expands its distributional range. This is proved by',
      [
        'Removal of fish from sea led to dominate sea anemone',
        'Removal of cattle egrets led barnacles to grow enormously',
        'Removal of warblers from trees led to increase in frugivorous birds.',
        'Removal of Balanus led Chathamalus to expand',
      ],
      4,
      'Balanus is superior competitor. It eliminates Chathamalus in its presence; removing Balanus allows Chathamalus to expand.'
    ),
    mcq(
      ID,
      15,
      'A variety of chemical substances that we extract from plants on a commercial scale such as nicotine, caffeine, opium etc. are produced by them actually',
      [
        'To increase the economic value',
        'To make themselves poisonous',
        'As defense against grazers and browsers',
        'As metabolic regulators',
      ],
      3,
      'Secondary metabolites are used by plants as defensive tools against grazers and browsers.'
    ),
    mcq(
      ID,
      16,
      'Read the following statements and select the correct option.\nStatement A: Temperature plays an important role in both latitudinal and altitudinal distribution of organisms.\nStatement B: Mango is tropical and sub-tropical tree plant.',
      [
        'Only statement A is correct',
        'Only statement B is correct',
        'Both statements are correct',
        'Both statements are incorrect',
      ],
      3,
      'Both statements are correct. Mango is a tropical and subtropical tree plant.'
    ),
    mcq(
      ID,
      17,
      'All of the following show predator-prey relationship, except',
      ['Tiger and Deer', 'Sparrow and Seeds', 'Herbivores and plants', 'Algae and fungi in lichens'],
      4,
      'Algae and fungi show symbiotic (mutualistic) association in lichens.'
    ),
    mcq(
      ID,
      18,
      'State true (T) or false (F) for the following statements and select the correct option.\nA. Logistic growth curve shows asymptote when the population density reaches the carrying capacity.\nB. Logistic growth model is more realistic one.',
      ['A-T, B-T', 'A-T, B-F', 'A-F, B-T', 'A-F, B-F'],
      1,
      'Asymptote is reached when N = K, and logistic growth model is more realistic.'
    ),
    mcq(
      ID,
      19,
      'In nature, a given habitat has enough resources to support a maximum possible number, beyond which no growth is possible. This natural limit for that species in that habitat is called',
      ['Biotic potential', 'Environmental resistance', 'Natality', 'Carrying capacity'],
      4,
      'Carrying capacity is defined as maximum potential or resources of environment upto which growth of organisms can be supported.'
    ),
    mcq(
      ID,
      20,
      'Select the incorrect one about logistic growth',
      [
        'Resources are limiting in the environment.',
        'Species cannot grow beyond carrying capacity',
        'Organisms always show exponential growth.',
        'Population growth is represented by a sigmoid curve.',
      ],
      3,
      'In logistic growth organisms grow in limited resource environment and show sigmoid growth curve, not always exponential.'
    ),
  ],
};
