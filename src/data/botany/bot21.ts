import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';

const ID = 'bot-ch21';

export const bot21: ChapterMeta = {
  id: ID,
  code: '21',
  title: 'Biodiversity and Conservation',
  shortTitle: 'Biodiversity',
  classLevel: 'Class XII',
  subject: 'botany',
  maxMarks: 208,
  questions: [
    // SECTION-I : NCERT Liners (36)
    tf(ID, 1, 'For many taxonomic groups, species inventories are more complete in temperate region than tropical region.', true, 'NCERT-XII, Pg. 259'),
    tf(ID, 2, 'According to rivet popper hypothesis key species of ecosystem is compared with rivets on the wings.', true, 'NCERT-XII, Pg. 263'),
    tf(ID, 3, 'The historic convention on Biological diversity (The Earth Summit) was held in Rio De Janerio in 2002.', false, 'NCERT-XII, Pg. 267'),
    tf(ID, 4, 'Extinctions across taxa are not random. Amphibians appear to be more vulnerable to extinction.', true, 'NCERT-XII, Pg. 264'),
    tf(ID, 5, 'Ex-situ conservation is desirable approach to save plants or animals when we conserve and protect the whole ecosystem.', false, 'NCERT-XII, Pg. 266'),
    tf(ID, 6, 'The genetic variation of medicinal plant Rauwolfia vomitoria growing in different Himalayan ranges might be in terms of the potency and concentration of the active chemical (reserpine) that the plant produces.', true, 'NCERT-XII, Pg. 259'),
    tf(ID, 7, 'At species level, the diversity of amphibians is higher on Eastern Ghats than the Western Ghats.', false, 'NCERT-XII, Pg. 259'),
    tf(ID, 8, 'At the ecosystem level, India, with its deserts, rain forests, mangroves, coral reefs, wetlands, estuaries and alpine meadows has a greater ecosystem diversity than a Scandinavian country like Norway.', true, 'NCERT-XII, Pg. 259'),
    tf(ID, 9, 'According to the International Union for conservation of Nature and Natural resources (IUCN) [2004], the total number of plant and animal species described so far is slightly more than 1.5 million.', true, 'NCERT-XII, Pg. 259'),
    tf(ID, 10, 'A conservative and scientifically sound estimate made by Robert May places the global species diversity at about 7 billion.', false, 'NCERT-XII, Pg. 259'),
    tf(ID, 11, 'More than 70% of all the species recorded are animals while plants comprise not more than 22% of the total.', true, 'NCERT-XII, Pg. 260'),
    tf(ID, 12, 'Among animals, insects are the most species-rich taxonomic group, making up more than 70% of the total.', true, 'NCERT-XII, Pg. 260'),
    tf(ID, 13, 'The number of fungi species in the world is more than the combined total of the species of fishes, amphibians, reptiles and mammals.', true, 'NCERT-XII, Pg. 260'),
    tf(ID, 14, "India has 8.1 per cent of the world's land area and its share of the global species diversity is 2.4 per cent.", false, 'NCERT-XII, Pg. 261'),
    tf(ID, 15, 'In general, species diversity decreases as we move away from the equator towards the poles.', true, 'NCERT-XII, Pg. 261'),
    tf(ID, 16, 'Colombia has 105 species of birds and New York has 1400 species of them.', false, 'NCERT-XII, Pg. 261'),
    tf(ID, 17, 'Alexander von Humboldt observed that within a region species richness increased with increasing explored area, but only up to a limit.', true, 'NCERT-XII, Pg. 262'),
    tf(ID, 18, 'The relationship between species richness and area is represented as log C = log S + Z log A.', false, 'NCERT-XII, Pg. 262'),
    tf(ID, 19, 'Ecologists believed that communities with more species, generally, tend to be more stable than those with less species.', true, 'NCERT-XII, Pg. 262'),
    tf(ID, 20, 'A stable community should show much variation in productivity from year to year.', false, 'NCERT-XII, Pg. 263'),
    tf(ID, 21, 'David Tilman found that plots with more species showed less year to year variation in total biomass.', true, 'NCERT-XII, Pg. 263'),
    tf(ID, 22, "David Tilman proposed the 'rivet popper hypothesis' to explain the effect of loss of a few species on the other species.", false, 'NCERT-XII, Pg. 263'),
    tf(ID, 23, 'The IUCN Red List (2004) documents the extinction of 784 species in the last 500 years.', true, 'NCERT-XII, Pg. 263'),
    tf(ID, 24, "Some examples of recent extinctions include the dodo (Mauritius), quagga (Africa), thylacine (Australia), Steller's sea cow (Russia) and the three sub species (Bali, Javan, Caspian) of tiger.", true, 'NCERT-XII, Pg. 263'),
    tf(ID, 25, 'More than 15,500 species world-wide are facing the threat of extinction.', true, 'NCERT-XII, Pg. 264'),
    tf(ID, 26, 'Loss of biodiversity in a region may lead to increase in plant production, increased resistance to environmental perturbations, such as drought and increased variability in certain ecosystem processes such as plant productivity, water use, and pest and disease cycles.', false, 'NCERT-XII, Pg. 264'),
    tf(ID, 27, 'Habitat loss and fragmentation is the most important cause driving animals and plants to extinction.', true, 'NCERT-XII, Pg. 264'),
    tf(ID, 28, "Extinction of Steller's sea cow and passenger pigeon was due to alien-species invasion.", false, 'NCERT-XII, Pg. 265'),
    tf(ID, 29, 'The Nile perch introduced into lake Victoria in East Africa led to the extinction of 200 species of cichlid fish in the lake.', true, 'NCERT-XII, Pg. 265'),
    tf(ID, 30, 'Carrot grass (Parthenium), Lantana and water hyacinth (Eicchornia) cause environmental damage and posed threat to native species of a region.', true, 'NCERT-XII, Pg. 265'),
    tf(ID, 31, 'More than 25 per cent of the drugs currently sold in the market worldwide are derived from plants.', true, 'NCERT-XII, Pg. 265'),
    tf(ID, 32, 'Biodiversity hotspots are regions with high levels of species richness and high degree of endemism.', true, 'NCERT-XII, Pg. 266'),
    tf(ID, 33, 'Presently the total number of biodiversity hotspots in the world is 25.', false, 'NCERT-XII, Pg. 266'),
    tf(ID, 34, 'India has 14 biosphere reserves, 90 national parks and 448 wildlife sanctuaries.', true, 'NCERT-XII, Pg. 267'),
    tf(ID, 35, 'Sacred groves are found in Khasi and Jaintia Hills in Meghalaya, Aravalli hills of Rajasthan, Western Ghat regions of Karnataka and Maharashtra, and the Sarguja, Chanda and Bastar regions of Madhya Pradesh.', true, 'NCERT-XII, Pg. 267'),
    tf(ID, 36, 'In ex-situ conservation approach, threatened animals and plants are taken out from their natural habitat and placed in special setting where they can be protected and given special care.', true, 'NCERT-XII, Pg. 267'),

    // SECTION-II : Assertion-Reason (6)
    ar(
      ID,
      1,
      'Tropical latitudes had a long evolutionary time for species diversification.',
      'Tropical latitudes have remained relatively undisturbed for millions of years.',
      1
    ),
    ar(
      ID,
      2,
      'A stable community should not show too much variation in productivity from year to year.',
      'The stable community must be resistant to invasions by alien species.',
      2
    ),
    ar(
      ID,
      3,
      'Tilman found that plots with more species showed less year-to-year variation in total biomass.',
      'He showed in his experiment that increased diversity contributed to higher productivity.',
      2
    ),
    ar(
      ID,
      4,
      'Paul Ehrlich explained the essentiality of biodiversity for ecosystem health.',
      'According to Paul Ehrlich, airplane and rivets are analogy to ecosystem and species respectively.',
      2
    ),
    ar(
      ID,
      5,
      'Alexander von Humboldt described the growth of species when the resources are limited.',
      'Within a region, species richness decreases with increasing explored area.',
      4
    ),
    ar(
      ID,
      6,
      'India has a history of religious cultural traditions that emphasised protection of nature.',
      "More than 50% of the world's biosphere reserve are in India.",
      3
    ),

    // SECTION-III : Check Your Understanding (10)
    mcq(
      ID,
      1,
      'The records or estimates regarding biodiversity do not give any figures for prokaryotes because\na. Conventional taxonomic methods are not suitable for identifying microbial species\nb. Many prokaryotic species are simply not culturable under laboratory conditions.\nc. They are not seen with naked eyes.\nd. They do not show sexual reproduction which is essential to increase the biodiversity.\nThe correct ones are',
      ['a and b', 'b and c', 'c and d', 'a and d'],
      1,
      'Conventional taxonomic methods are not suitable for identifying microbial species. Many prokaryotic species are simply not culturable under laboratory conditions.'
    ),
    mcq(
      ID,
      2,
      'A: A forest in a tropical region like Ecuador has upto 10 times as many species of vascular plants as a forest of equal area in a temperate region like the midwest of USA.\nR: Tropical environment unlike temperate ones, are less seasonal, relatively more constant and predictable.\nIn the light of above statements, choose the correct option.',
      [
        'A is true but R is false',
        'A is false but R is true',
        'Both A and R are true and R is correct explanation of A',
        'Both A and R are true but R is not the correct explanation of A',
      ],
      3,
      'Tropical regions are more diverse in species than temperate regions because tropical environments are less seasonal, relatively more constant and predictable.'
    ),
    mcq(
      ID,
      3,
      'Ecologists have discovered that the value of Z lies in the range of 0.1 to 0.2 regardless of the taxonomic group or the region. But the species area relationship among very large areas like entire continents, the slope of line is much steeper. It shows',
      [
        'Species richness increases with explored area',
        'The value of Z decreases from 0.2 to 0.1',
        'The slope is closer to the horizontal axis',
        'The angle with the vertical axis is less as compared to horizontal axis',
      ],
      1,
      'More steeper is slope, more it is closer to vertical axis and far from horizontal axis. The value of Z increases for larger areas, showing species richness increases with explored area.'
    ),
    mcq(
      ID,
      4,
      "David Tilman's long term ecosystem experiments showed all, except",
      [
        'Plots with more species have less year to year variation in total biomass',
        'Increased diversity contributed to higher productivity',
        'Stable community does not show too much variation in productivity from year to year',
        'Rich biodiversity is essential for ecosystem health',
      ],
      4,
      "'Rich biodiversity is essential for ecosystem health' was given by Paul Ehrlich (rivet popper hypothesis)."
    ),
    mcq(
      ID,
      5,
      'All of the given species have become extinct in few past years due to over exploitation by humans except',
      ['Dodo', "Steller's sea cow", 'Passenger pigeon', 'Cichlid fish in the lake'],
      4,
      'Cichlid fish is indigenous species, extinct due to alien species Nile Perch.'
    ),
    mcq(
      ID,
      6,
      'Water hyacinth led to the decline of indigenous species when introduced in India. It grew massively because',
      [
        'It turned invasive and killed its predator',
        'Indigenous species created the favourable environment for it',
        'It requires O₂ for photosynthesis which was provided by aquatic indigenous plants',
        'Its natural predator was not present',
      ],
      4,
      'Predators keep the prey population under control; its natural predator was not present in India.'
    ),
    mcq(
      ID,
      7,
      'We should conserve our biodiversity for some reasons like\na. Economic benefits   b. Ecosystem services   c. Ethical reasons\nThe correct one(s) is/are',
      ['Only a', 'Only a and b', 'Only b', 'All a, b and c'],
      4,
      'Biodiversity provides many benefits to us (narrowly utilitarian, broadly utilitarian and ethical reasons).'
    ),
    mcq(
      ID,
      8,
      'A difference between biodiversity hotspot and sacred grove is',
      [
        'Former is protected but later is not',
        'Later has special religious importance to a particular culture but former has not',
        'Former is conserved area but later is not',
        'Former has endemic species but later do not',
      ],
      2,
      'Sacred groves are given religious importance due to presence of various holy plants.'
    ),
    mcq(
      ID,
      9,
      'Ex-situ conservation methods include protective maintenance of threatened species in\na. Zoological parks and botanical gardens\nb. In vitro fertilization\nc. Tissue culture propagation\nd. Cryopreservation of gametes',
      ['Only a', 'Only a and c', 'Only a, c and d', 'All a, b, c and d'],
      4,
      "In 'ex-situ' conservation, organisms are conserved outside their natural habitat, called 'off-site' conservation."
    ),
    mcq(
      ID,
      10,
      'Some species become co-extinct due to',
      [
        'One species which feeds on many other species',
        'Predator-Prey relationship',
        'Obligatory association of two species',
        'Competition between two interacting species',
      ],
      3,
      'Mutually associated (obligatory) species may show co-extinction and co-evolution as well.'
    ),
  ],
};
