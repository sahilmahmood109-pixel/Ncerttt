import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';

const ID = 'bot-ch20';

export const bot20: ChapterMeta = {
  id: ID,
  code: '20',
  title: 'Ecosystem',
  shortTitle: 'Ecosystem',
  classLevel: 'Class XII',
  subject: 'botany',
  maxMarks: 220,
  questions: [
    // SECTION-I : NCERT Liners (26)
    tf(ID, 1, 'Ecosystem varies in size from a small pond to a large forest or a sea.', true, 'NCERT-XII, Pg. 241'),
    tf(ID, 2, 'Interaction of biotic and abiotic components result in a physical structure that is characteristic for each type of ecosystem.', true, 'NCERT-XII, Pg. 242'),
    tf(ID, 3, 'In an ecosystem there is unidirectional movement of energy towards the lower trophic levels and its dissipation as heat to the environment.', false, 'NCERT-XII, Pg. 242'),
    tf(ID, 4, 'A constant input of solar energy is the basic requirement for any ecosystem to function and sustain.', true, 'NCERT-XII, Pg. 242'),
    tf(ID, 5, 'Primary productivity is expressed in terms of weight or energy.', true, 'NCERT-XII, Pg. 243'),
    tf(ID, 6, 'Net primary productivity is available to herbivores only for their consumption.', false, 'NCERT-XII, Pg. 243'),
    tf(ID, 7, 'Primary productivity is same for all types of ecosystems.', false, 'NCERT-XII, Pg. 243'),
    tf(ID, 8, 'Despite occupying about 70 percent of the surface, the productivity of the oceans are only 55 billion tons.', true, 'NCERT-XII, Pg. 243'),
    tf(ID, 9, 'Humification and mineralisation occur during decomposition in the soil.', true, 'NCERT-XII, Pg. 243'),
    tf(ID, 10, 'Decomposition rate is slower if detritus is rich in lignin, chitin, nitrogen and water soluble substances.', false, 'NCERT-XII, Pg. 244'),
    tf(ID, 11, 'Sun is the only source of energy for all ecosystems on earth including deep sea hydrothermal ecosystem.', false, 'NCERT-XII, Pg. 245'),
    tf(ID, 12, 'Photosynthetically active radiation (PAR) is less than 50 percent of total incident solar radiation.', true, 'NCERT-XII, Pg. 245'),
    tf(ID, 13, 'Ecosystems are not exempted from the second law of thermodynamics. They need a constant supply of energy to synthesize molecules they require, to counteract the universal tendency towards increasing disorderliness.', true, 'NCERT-XII, Pg. 245'),
    tf(ID, 14, 'Some common herbivores are insects, birds and mammals in terrestrial ecosystem and molluscs in aquatic ecosystem.', true, 'NCERT-XII, Pg. 245'),
    tf(ID, 15, 'The detritus food chain is made up of decomposers mainly fungi and bacteria.', true, 'NCERT-XII, Pg. 246'),
    tf(ID, 16, 'Decomposers secrete digestive enzymes that breakdown dead and waste materials into simple, inorganic materials, which are subsequently absorbed by them.', true, 'NCERT-XII, Pg. 246'),
    tf(ID, 17, 'Detritus food chain may be connected to Grazing food chain at some levels.', true, 'NCERT-XII, Pg. 246'),
    tf(ID, 18, 'One must remember that the trophic level represents a functional level not a species as such.', true, 'NCERT-XII, Pg. 249'),
    tf(ID, 19, 'In most ecosystems, all the pyramids of number, energy and biomass are upright.', true, 'NCERT-XII, Pg. 249'),
    tf(ID, 20, 'The pyramid of biomass in sea is generally inverted because the biomass of fishes far exceeds that of phytoplankton.', true, 'NCERT-XII, Pg. 249'),
    tf(ID, 21, 'During succession, in the successive seral stages there is a change in the diversity of species of organisms, increase in the number of species and organisms as well as an increase in the total biomass.', true, 'NCERT-XII, Pg. 250'),
    tf(ID, 22, 'It takes only a few days to produce fertile soil on bare rock.', false, 'NCERT-XII, Pg. 250'),
    tf(ID, 23, 'Environmental factors e.g. soil, moisture, pH, temperature etc. regulate the rate of release of nutrients into the atmosphere.', true, 'NCERT-XII, Pg. 253'),
    tf(ID, 24, 'About 4 × 10¹³ kg of carbon is fixed in the biosphere through photosynthesis annually.', true, 'NCERT-XII, Pg. 253'),
    tf(ID, 25, 'Products of ecosystem processes are named as ecosystem services.', true, 'NCERT-XII, Pg. 255'),
    tf(ID, 26, 'The cost of climate regulation and habitat for wildlife are about 6 per cent each.', true, 'NCERT-XII, Pg. 255'),

    // SECTION-II : Assertion-Reason (9)
    ar(
      ID,
      1,
      'No energy that is trapped into an organism remains in it for ever.',
      'The energy trapped by producers is either passed on to a consumer or the organism dies.',
      1
    ),
    ar(
      ID,
      2,
      'Animals are called consumers or heterotrophs.',
      'All animals depend on plants directly or indirectly for their food needs.',
      1
    ),
    ar(
      ID,
      3,
      'The base of a pyramid is broad and it narrows down at the apex.',
      'Shape of pyramid may vary with the food or energy relationship between organisms at different trophic level.',
      2
    ),
    ar(
      ID,
      4,
      'The pyramid of biomass in sea is generally inverted.',
      'The biomass of fishes far exceeds than that of phytoplankton.',
      1
    ),
    ar(
      ID,
      5,
      'Pyramid of energy is always upright, can never be inverted.',
      'When energy flows from a particular trophic level to the next trophic level, some energy is always lost as heat at each step.',
      1
    ),
    ar(
      ID,
      6,
      'Succession and evolution would have been parallel process.',
      'The present day communities in the world have come to be because of succession that has occurred over millions of years since life started on the earth.',
      1
    ),
    ar(
      ID,
      7,
      'The vegetational changes during succession affect food and shelter for various types of animals.',
      'As succession proceeds, the number and types of animals and decomposers also change.',
      1
    ),
    ar(
      ID,
      8,
      'Hydrarch and xerarch successions take place in wetter areas and dry areas respectively.',
      'Both hydrarch and xerarch succession lead to mesic condition.',
      2
    ),
    ar(
      ID,
      9,
      'In secondary succession, climax is reached more quickly.',
      'The rate of succession is much faster than primary succession.',
      1
    ),

    // SECTION-III : Check Your Understanding (20)
    mcq(
      ID,
      1,
      'Select the odd one w.r.t. type of ecosystem',
      ['Forest', 'Grassland', 'Desert', 'Estuary'],
      4,
      'Forest, grassland and desert are terrestrial ecosystems. Estuary is aquatic ecosystem as it is transition zone of fresh and marine water.'
    ),
    mcq(
      ID,
      2,
      'The biomass of an ecosystem is generally upright. It means the biomass will be greatest at the bottom. Exception to this is',
      ['Tree ecosystem', 'Grassland ecosystem', 'Pond ecosystem', 'Forest ecosystem'],
      3,
      'In pond ecosystem the biomass of producers is less than biomass of consumers.'
    ),
    mcq(
      ID,
      3,
      'Match the following columns and select the correct option:\nA. Primary productivity — (i) Mass of living matter at a particular time\nB. Standing crop — (ii) Organic matter formed by consumers\nC. Secondary productivity — (iii) Is occupied by trees\nD. Top level in stratification — (iv) Due to producers',
      [
        'A-(i), B-(iv), C-(ii), D-(iii)',
        'A-(iv), B-(i), C-(ii), D-(iii)',
        'A-(iv), B-(i), C-(iii), D-(i)',
        'A-(i), B-(ii), C-(iii), D-(iv)',
      ],
      2,
      'Primary productivity is due to producers; Standing crop is mass of living matter at a particular time; Secondary productivity is organic matter formed by consumers; Top level in stratification is occupied by trees.'
    ),
    mcq(
      ID,
      4,
      'Primary productivity of a terrestrial ecosystem depends on all, except',
      [
        'A variety of environmental factors',
        'Availability of nutrients',
        'Photosynthetic capacity of plants',
        'Types of heterotrophs at second and third trophic level',
      ],
      4,
      'Primary productivity is related to producers. So heterotrophs are not related to primary productivity.'
    ),
    mcq(
      ID,
      5,
      'Primary production is expressed in terms of weight as',
      ['Gram/m²', 'K cal/m²', 'Gram/m²/year', 'Kcal/m²/year'],
      1,
      'Primary production is expressed in terms of weight as gram/m² or energy (Kcal/m²) and rate of biomass production is productivity which is expressed in terms of gram/m²/year or Kcal/m²/y.'
    ),
    mcq(
      ID,
      6,
      'Select the incorrect statement',
      [
        'All the steps in decomposition operate simultaneously on the humus.',
        'Humus is dark colored amorphous substance',
        'Humus undergoes decomposition at very slow rate',
        'Humus serves as reservoir of nutrients.',
      ],
      1,
      'Fragmentation, leaching and catabolism operate simultaneously on detritus (not humus). Humification and mineralisation occur during decomposition in soil.'
    ),
    mcq(
      ID,
      7,
      'Mineralisation differs from leaching as in former',
      [
        'Humus is degraded by microbes to release inorganic nutrients whereas in later water soluble inorganic nutrients go down into the soil horizon.',
        'Detritus is broken down whereas in later humus is degraded',
        'Water soluble inorganic nutrients go down in soil and in later detritus is degraded by detrivores',
        'Humus becomes colloidal and in later humus becomes detritus.',
      ],
      1,
      'In mineralisation humus is degraded by microbes to release inorganic nutrients, whereas in leaching water-soluble inorganic nutrients go down into the soil horizon.'
    ),
    mcq(
      ID,
      8,
      'Which one is incorrectly matched?',
      [
        'Carnivores — Secondary or tertiary consumer',
        'Herbivores — Primary consumer',
        'Decomposers — Microbial heterotrophs',
        'Detrivores — Secondary consumers',
      ],
      4,
      'Detrivores are not placed anywhere in food chain as secondary consumers; they feed on detritus.'
    ),
    mcq(
      ID,
      9,
      'Read the following statements and select the correct option:\nI: The annual net primary productivity of the whole biosphere is approx 170 billion tons of organic matter.\nII: Majority of this is contributed by the oceans as they occupy about 70 percent of the surface.',
      [
        'Only statement I is correct',
        'Only statement II is correct',
        'Both statement I and II are correct',
        'Both statement I and II are incorrect',
      ],
      1,
      "Statement II is incorrect as oceans' productivity is only 55 billion tons."
    ),
    mcq(
      ID,
      10,
      'Decomposers meet their energy and nutrient requirements by',
      [
        'Converting atmospheric CO₂ into sugar',
        'Oxidising inorganic substances',
        'Capturing solar energy',
        'Degrading dead organic matter',
      ],
      4,
      'Decomposers feed on dead and decaying organic material.'
    ),
    mcq(
      ID,
      11,
      'Select the odd one w.r.t primary consumers.',
      ['Insects', 'Birds', 'Molluscs', 'Lion'],
      4,
      'Lion cannot be primary consumer, as primary consumers are herbivores.'
    ),
    mcq(
      ID,
      12,
      'Read the following statements and select the correct option.\nA. It is said that Detritus food chain may be connected to grazing food chain at some levels.\nB. Some of the organisms of DFC are prey to the GFC animals.',
      [
        'Both A and B are correct and B is correct explanation of A',
        'Both A and B are correct but B is not correct explanation of A',
        'Only B is correct, A is incorrect',
        'Only A is correct, B is incorrect',
      ],
      1,
      'Earthworm is seen in DFC. It can be prey to sparrow in GFC.'
    ),
    mcq(
      ID,
      13,
      'The standing crop is measured as',
      [
        'The amount of nutrients in a particular area',
        'Mass or number of living organisms in a unit area',
        'Amount of photosynthates produced by plants',
        'Available net primary productivity to decomposers',
      ],
      2,
      'Standing crop is measured as mass or number of living organisms in a unit area.'
    ),
    mcq(
      ID,
      14,
      'Identify the type of Pyramid shown in the figure.',
      [
        'Upright pyramid of biomass in grassland ecosystem',
        'Upright pyramid of biomass in pond ecosystem',
        'Inverted pyramid of biomass in pond ecosystem',
        'Inverted pyramid of biomass in grassland ecosystem',
      ],
      1,
      'Given pyramid is upright. This is pyramid of biomass in grassland ecosystem.',
      'bot20_s3_14'
    ),
    mcq(
      ID,
      15,
      'Select true (T) or false (F) for the given statements and choose the correct option.\nA. Any calculations of energy content, biomass or numbers has to include all organisms at the trophic level.\nB. A given species occupies only one trophic level in the same ecosystem at the same time.',
      ['A-T, B-T', 'A-T, B-F', 'A-F, B-T', 'A-F, B-F'],
      2,
      'A given species may occupy more than one trophic level in the same ecosystem at the same time (e.g., sparrow).'
    ),
    mcq(
      ID,
      16,
      'A forest has completely wiped out by the fire, after a long time grasses appeared and then large trees. This may be due to',
      ['Reforestation', 'Leaching of nutrients', 'Secondary succession', 'Primary succession'],
      3,
      'Secondary succession takes place where once organisms existed.'
    ),
    mcq(
      ID,
      17,
      'Secondary succession is faster than primary succession because',
      [
        'Some lower plants are already present',
        'Soil formation is faster',
        'Some higher plants are left',
        'Some soil or sediment is already present',
      ],
      4,
      'Primary succession starts on bare rock. Secondary succession is faster because some soil or sediment is already present.'
    ),
    mcq(
      ID,
      18,
      'Standing state does not vary in',
      [
        'Same kind of ecosystem',
        'Different kinds of ecosystem',
        'Different kinds of soil',
        'Different kinds of environmental factors',
      ],
      1,
      'In same kind of soil or ecosystem standing state is same as it is amount of nutrients present in the soil at any given time.'
    ),
    mcq(
      ID,
      19,
      'The rate of release of nutrients into the atmosphere is regulated by\n(a) pH   (b) Moisture   (c) Temperature   (d) Soil',
      ['Only c and d', 'Only d', 'Only b and c', 'All a, b, c and d'],
      4,
      'pH, moisture, temperature, soil regulate the rate of release of nutrients into the atmosphere.'
    ),
    mcq(
      ID,
      20,
      'Plants obtain phosphorus from soil and herbivores obtain the same from',
      ['Plants', 'Atmosphere', 'Soil only', 'Rocks'],
      1,
      'Herbivores and other animals obtain phosphorus from plants.'
    ),
  ],
};
