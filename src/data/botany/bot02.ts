import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';

const ID = 'bot-ch2';

export const bot02: ChapterMeta = {
  id: ID,
  code: '2',
  title: 'Biological Classification',
  shortTitle: 'Biological Classification',
  classLevel: 'Class XI',
  subject: 'botany',
  maxMarks: 332,
  questions: [
    // SECTION-I : NCERT Liners (43)
    tf(ID, 1, 'Two kingdom system did not distinguish between the eukaryotes and prokaryotes, unicellular and multicellular organisms and photosynthetic and non-photosynthetic organisms.', true, 'NCERT-XI, Pg. 16'),
    tf(ID, 2, 'Three-domain system divides the Kingdom Monera into two domains, leaving the remaining eukaryotic kingdoms in the third domain and thereby a six kingdom classification.', true, 'NCERT-XI, Pg. 16'),
    tf(ID, 3, 'R.H. Whittaker (1969) proposed a five-kingdom classification on the basis of criteria including cell wall composition, mode of nutrition, reproduction body organisation and phylogenetic relationship.', true, 'NCERT-XI, Pg. 17'),
    tf(ID, 4, 'Bacterial structure is very complex but they are very simple in behaviour.', false, 'NCERT-XI, Pg. 19'),
    tf(ID, 5, 'Bacteria as a group show the most extensive metabolic diversity.', true, 'NCERT-XI, Pg. 19'),
    tf(ID, 6, 'Archaebacteria differ from other bacteria in having a different cell wall structure and this feature is responsible for their survival in extreme conditions.', true, 'NCERT-XI, Pg. 19'),
    tf(ID, 7, 'Halophiles are present in the gut of the several ruminant animals such as cows and buffaloes.', false, 'NCERT-XI, Pg. 19'),
    tf(ID, 8, 'Cyanobacteria are photosynthetic autotrophs. They often form blooms in fresh water bodies.', false, 'NCERT-XI, Pg. 19'),
    tf(ID, 9, 'Cyanobacteria have chlorophyll a similar to green plants.', true, 'NCERT-XI, Pg. 19'),
    tf(ID, 10, 'Heterotrophic bacteria are helpful in making curd from milk, production of antibiotics, fixing nitrogen in legume roots, etc.', true, 'NCERT-XI, Pg. 20'),
    tf(ID, 11, 'Nostoc and Anabaena play a great role in recycling nutrients as they can oxidise nitrate and ammonia.', false, 'NCERT-XI, Pg. 20'),
    tf(ID, 12, 'Mycoplasma are smallest living cells known and cannot live without oxygen.', false, 'NCERT-XI, Pg. 20'),
    tf(ID, 13, 'Chrysophytes are planktons and float passively in water current.', true, 'NCERT-XI, Pg. 21'),
    tf(ID, 14, "Diatoms are the 'chief producers' in the oceans.", true, 'NCERT-XI, Pg. 20'),
    tf(ID, 15, 'The pigments of Euglenoids are identical to those present in higher plants.', true, 'NCERT-XI, Pg. 21'),
    tf(ID, 16, 'Euglenoids may behave as heterotroph by predating on other smaller organisms.', true, 'NCERT-XI, Pg. 21'),
    tf(ID, 17, 'During unfavourable conditions, slime moulds form an aggregation called plasmodium.', false, 'NCERT-XI, Pg. 21'),
    tf(ID, 18, 'Spores of slime moulds posses true walls, they are extremely resistant and are dispersed by air currents.', true, 'NCERT-XI, Pg. 21'),
    tf(ID, 19, 'Marine forms of amoeboid protozoans have silica shells on their surface.', true, 'NCERT-XI, Pg. 22'),
    tf(ID, 20, 'Ciliated protozoans have a cavity that opens to the outside of cell surface.', true, 'NCERT-XI, Pg. 22'),
    tf(ID, 21, 'Fungi may live as saprophyte, parasite or symbiont.', true, 'NCERT-XI, Pg. 22'),
    tf(ID, 22, 'The morphology and mode of formation of spores and fruiting bodies form the basis for the division of the kingdom into various classes.', true, 'NCERT-XI, Pg. 23'),
    tf(ID, 23, 'Fungi reproduce asexually by spores called conidia, zoospores or sporangiospores produced in distinct structures called fruiting bodies.', false, 'NCERT-XI, Pg. 23'),
    tf(ID, 24, 'In phycomycetes, asexual reproduction takes place by motile zoospores.', true, 'NCERT-XI, Pg. 23'),
    tf(ID, 25, 'Sexual spores, ascospores are exogenously produced and are arranged in fruiting bodies called ascocarps.', false, 'NCERT-XI, Pg. 24'),
    tf(ID, 26, 'Claviceps is used extensively in biochemical and genetic work.', false, 'NCERT-XI, Pg. 24'),
    tf(ID, 27, 'Morels and truffles are edible and are considered delicacies.', true, 'NCERT-XI, Pg. 24'),
    tf(ID, 28, 'In basidiomycetes, asexual spores are generally not found, but vegetative reproduction by fragmentation is common.', true, 'NCERT-XI, Pg. 24'),
    tf(ID, 29, 'In basidiomycetes, sex organs are absent but plasmogamy is brought about by fusion of two vegetative cells or somatic cells of different strains or genotype.', true, 'NCERT-XI, Pg. 24'),
    tf(ID, 30, 'Deuteromycetes are commonly known as imperfect fungi because only the asexual or vegetative phases of these fungi are known.', true, 'NCERT-XI, Pg. 24'),
    tf(ID, 31, 'Some members of deuteromycetes are decomposers while large number of them are parasites.', false, 'NCERT-XI, Pg. 24'),
    tf(ID, 32, 'A few members of Kingdom Plantae are partially heterotrophic, such as venus fly trap and Cuscuta.', false, 'NCERT-XI, Pg. 25'),
    tf(ID, 33, 'Viruses are cellular organisms and are considered as truly living.', false, 'NCERT-XI, Pg. 25'),
    tf(ID, 34, 'A single virus contains proteins and genetic material i.e., both DNA and RNA.', false, 'NCERT-XI, Pg. 26'),
    tf(ID, 35, 'Bacterial viruses or bacteriophages are usually double stranded DNA viruses.', true, 'NCERT-XI, Pg. 26'),
    tf(ID, 36, 'Diseases like mumps, small pox, herpes and influenza are bacterial diseases.', false, 'NCERT-XI, Pg. 26'),
    tf(ID, 37, 'Viroids are smaller than viruses and are infectious proteinaceous agents.', false, 'NCERT-XI, Pg. 27'),
    tf(ID, 38, 'Prions are similar in size to viruses and are abnormally folded proteins.', true, 'NCERT-XI, Pg. 27'),
    tf(ID, 39, 'Lichens are symbiotic associations between algae and fungi. The algal component is known as phycobiont and fungal component as mycobiont.', true, 'NCERT-XI, Pg. 27'),
    tf(ID, 40, 'Algae prepare food for fungi and fungi fix atmospheric nitrogen in lichens.', false, 'NCERT-XI, Pg. 27'),
    tf(ID, 41, 'Lichens are very good pollution indicators; as they flourish very well in polluted areas.', false, 'NCERT-XI, Pg. 27'),
    tf(ID, 42, 'Kingdom Protista has brought together Chlamydomonas, Chlorella (earlier placed in Monera and both are unicellular) with Paramecium and Amoeba (earlier placed in Animalia and both lack cell wall).', false, 'NCERT-XI, Pg. 18'),
    tf(ID, 43, 'Some bacteria are pathogen causing damage to human beings, crops, farm animals and pets.', true, 'NCERT-XI, Pg. 20'),

    // SECTION-II : Assertion-Reason (20)
    ar(
      ID,
      1,
      'The two kingdom classification used for a long time was found inadequate.',
      'A large number of organisms did not fall into either category of plants or animals in two kingdom classification of Linnaeus.',
      1
    ),
    ar(
      ID,
      2,
      'The cell walls of diatoms are indestructible.',
      'In diatoms, cell walls are embedded with silica.',
      1
    ),
    ar(
      ID,
      3,
      'Diatoms leave behind large amount of cell wall deposits in their habitat which gets accumulated over billions of years.',
      'Silicious cell walls in diatoms are indestructible.',
      1
    ),
    ar(
      ID,
      4,
      'Infectious agent discovered by T.O. Diener, lack protein coat that is found in viruses.',
      'Viroids have RNA of low molecular weight.',
      2
    ),
    ar(
      ID,
      5,
      'Deuteromycetes are commonly known as imperfect fungi.',
      'Sexual reproduction is absent in the members of the deuteromycetes.',
      1
    ),
    ar(
      ID,
      6,
      'Viruses can pass through bacteria-proof filters.',
      'Viruses could be crystallized and crystals consist largely of proteins.',
      2
    ),
    ar(
      ID,
      7,
      'Neurospora crassa is a widely used model organism in experimental genetics.',
      'Neurospora crassa produces a large number of antibacterial and antifungal drugs.',
      3
    ),
    ar(
      ID,
      8,
      'Bacteriophages are the viruses that infect the bacteria.',
      'Bacteriophages usually have ds DNA.',
      2
    ),
    ar(
      ID,
      9,
      'Mixotrophic nutrition is seen in Euglena.',
      'Euglena is a photosynthetic as well as chemosynthetic autotroph.',
      3
    ),
    ar(
      ID,
      10,
      'Archaebacteria can survive in extreme conditions.',
      'The cell wall of archaebacteria is identical in structure to that of bacteria.',
      3
    ),
    ar(
      ID,
      11,
      'Lichens are the first organisms to colonise bare rocks hence are ecologically important.',
      'Lichens are symbiotic association between two heterotrophs.',
      3
    ),
    ar(
      ID,
      12,
      'Vegetative reproduction by fragmentation is common in basidiomycetes.',
      'In club fungi, sexual spores are not formed during sexual reproduction.',
      3
    ),
    ar(
      ID,
      13,
      'Fungi show great diversity in habitat and nutrition.',
      'Fungi prefer to grow in cool and humid places.',
      4
    ),
    ar(
      ID,
      14,
      'Sporozoans may have silica shells on their surface.',
      'Shells of sporozoans help in protection from acidic environment of the host.',
      4
    ),
    ar(
      ID,
      15,
      'Euglenoids have flagella.',
      'Euglenoids have cellulosic cell wall called pellicle.',
      3
    ),
    ar(
      ID,
      16,
      'Sporozoans lack locomotory structures.',
      'Sporozoans are parasites.',
      1
    ),
    ar(
      ID,
      17,
      'Ascomycetes are commonly known as sac-fungi.',
      'Sexual spores of ascomycetes are produced endogenously in sac-like asci.',
      1
    ),
    ar(
      ID,
      18,
      'Some dinoflagellates such as Gonyaulax causes red tide.',
      'Dinoflagellates are photosynthetic protists and mostly marine.',
      2
    ),
    ar(
      ID,
      19,
      'Cyanobacteria are photosynthetic, blue-green algae with all the prokaryotic structures.',
      'They are green due to presence of chloroplasts.',
      3
    ),
    ar(
      ID,
      20,
      'In basidiomycetes, basidiospores are produced endogenously in the basidium.',
      'In ascomycetes, ascospores are produced exogenously in ascus.',
      4
    ),

    // SECTION-III : Check Your Understanding (20)
    mcq(
      ID,
      1,
      'Members of kingdom Protista\n(a) Are primarily aquatic\n(b) May have cilia or flagella\n(c) Reproduce sexually by a process involving cell fusion\n(d) Lack asexual reproduction\nChoose the correct one(s).',
      ['a, c, and d', 'b and d', 'a, b and c', 'c and a only'],
      3,
      'Members of Kingdom Protista reproduce by both asexual and sexual means.'
    ),
    mcq(
      ID,
      2,
      'Choose the incorrect one for Gonyaulax',
      ['Multiply rapidly', 'Is red dinoflagellate', 'Found only in fresh water', 'Has cellulosic cell wall'],
      3,
      'Gonyaulax is responsible for red tide formation and it is found in sea.'
    ),
    mcq(
      ID,
      3,
      "In Whittaker's classification system saprophytic organisms are not included in the kingdom",
      ['Monera', 'Fungi', 'Animalia', 'Plantae'],
      4,
      'Plantae includes photosynthetic autotrophic organisms.'
    ),
    mcq(
      ID,
      4,
      'The chemosynthetic autotrophs\n(a) Play great role in mineral and nutrient recycling\n(b) Are members of kingdom Monera\n(c) Fix atmospheric nitrogen into ammonia',
      ['a and c', 'b and c', 'a and b', 'b only'],
      3,
      'Some bacteria oxidise various inorganic substances and help in recycling of nutrients. Atmospheric nitrogen is fixed into NH₃ by heterotrophic bacteria.'
    ),
    mcq(
      ID,
      5,
      'The subviral agent discovered by T.O. Diener',
      [
        'Has low molecular weight RNA',
        'Contains wrongly folded proteins',
        'Is Infectious to animals only',
        'Has ds DNA and proteins',
      ],
      1,
      'Viroids were discovered by T.O. Diener. Viroids lack protein coat. They infects plants.'
    ),
    mcq(
      ID,
      6,
      'All of these are obligate parasites, except',
      ['Viroid', 'Tobacco Mosaic Virus', 'Rhizopus', 'T₄ phage'],
      3,
      'Rhizopus, fungus is a saprophyte. Rest all are obligate parasites.'
    ),
    mcq(
      ID,
      7,
      'A protozoan without locomotory structure is',
      ['Entamoeba', 'Trypanosoma', 'Plasmodium', 'Paramecium'],
      3,
      'Sporozoans lack locomotory structure. Plasmodium a parasitic sporozoan lacks locomotory structure.'
    ),
    mcq(
      ID,
      8,
      'Carl Woese separated archaebacteria from eubacteria on the basis of major differences such as\n(a) Cell wall structure\n(b) Absence of peptidoglycan in the cell wall\n(c) Chemoautotrophic and heterotrophic mode of nutrition\nChoose the correct one(s)',
      ['a and b', 'b and c', 'a and c', 'All a, b and c'],
      1,
      'Both eubacteria and archaebacteria can be autotrophs as well as heterotrophs. Carl Woese did not differentiate archaebacteria and eubacteria on the basis of mode of nutrition.'
    ),
    mcq(
      ID,
      9,
      'Which of the given structures is not a site of meiosis in fungi?',
      ['Zygospore', 'Oospore', 'Ascus', 'Conidiophore'],
      4,
      'Conidiophore is special mycelium on which conidia are produced exogenously.'
    ),
    mcq(
      ID,
      10,
      'All viruses are/have',
      ['Protein coat and DNA', 'Parasites', 'Both DNA and RNA', 'Inert inside living cell'],
      2,
      'All viruses have protein and genetic material, that can be either DNA or RNA. Viruses are inert outside the host.'
    ),
    mcq(
      ID,
      11,
      'In three domain classification system, the domain',
      [
        'Eukarya includes cyanobacteria',
        'Archea includes primitive prokaryotes',
        'Eukarya as well as domain Archea include eukaryotes',
        'Archea includes all prokaryotes',
      ],
      2,
      'Three domains are Bacteria, Archea and Eukarya. Prokaryotes are kept in domains Bacteria as well as Archea.'
    ),
    mcq(
      ID,
      12,
      'Mark the odd one w.r.t. Nostoc.',
      [
        'Its filaments are surrounded by gelatinous sheath',
        'Its filaments are composed of single type of cells only',
        'It can fix atmospheric nitrogen',
        'It has chlorophyll a',
      ],
      2,
      'Nostoc filament has two types of cells, vegetative cells and heterocysts.'
    ),
    mcq(
      ID,
      13,
      'Organisms with soap box like body\n(a) Are very good indicators of water pollution.\n(b) Have silica impregnated cell membrane.\n(c) Are called flagellated golden protists.\n(d) Lack chlorophyll a\nChoose the incorrect one(s)',
      ['(a), (b) and (c)', '(b), (c) and (d)', '(a) only', '(b) and (d) only'],
      2,
      'Diatoms have silica deposited cell wall. They have soap box like body. They have chlorophyll a.'
    ),
    mcq(
      ID,
      14,
      'Agaricus sexually reproduces through',
      [
        'Somatogamy',
        'Endogenously produced non-motile spores',
        'Haploid mitospores',
        'Gametangial copulation',
      ],
      1,
      'Agaricus sexually reproduces by somatogamy and produces haploid meiospores exogenously.'
    ),
    mcq(
      ID,
      15,
      'Prions lack',
      ['Genetic material', 'Pathogenecity', 'Protein', 'Any type of biomolecule'],
      1,
      'Prions lack any genetic material. They are proteinaceous particles.'
    ),
    mcq(
      ID,
      16,
      'Majority of bacteria',
      [
        'Are chemoautotroph',
        'Are pathogenic',
        'Depend on dead organic matter for food',
        'Synthesise their food from inorganic substrates',
      ],
      3,
      'Majority of bacteria are decomposers and depend on dead organic matter for food.'
    ),
    mcq(
      ID,
      17,
      '"Kingdom Protista forms the link with kingdom plantae, animalia and fungi". Select the option which is incorrectly matched w.r.t. slime moulds and their plant, animal or fungi like features.',
      [
        'Naked plasmodium - Animal like feature',
        'Spore with true wall - Plant like feature',
        'Formation of fruiting body - Fungi like feature',
        'Formation of plasmodium - Protozoan like feature',
      ],
      4,
      'Presence of plasmodium (i.e. naked body) is an animal like feature of slime mould.'
    ),
    mcq(
      ID,
      18,
      'All of the following organisms move with help of flagella, except',
      ['Euglena', 'Gonyaulax', 'Paramecium', 'Trypanosoma'],
      3,
      'Paramecium move with help of cilia. In rest all organisms flagella is the locomotory structure.'
    ),
    mcq(
      ID,
      19,
      'Identify the organism which causes white spots seen on mustard leaves and select the statement not true for it',
      [
        'Dikaryophase is the dominant phase of its life',
        'Asexually reproduce by endogenously produced spores',
        'Cell wall is made up of chitin and polysaccharides',
        'It produces sexual spores',
      ],
      1,
      'Albugo causes white spots on mustard leaves. Albugo is a member of phycomycetes and it lacks dikaryophase in its life.'
    ),
    mcq(
      ID,
      20,
      'Mark the feature not similar between Agaricus and morels.',
      [
        'Production of meiospores',
        'Produce edible fruiting bodies',
        'Occurrence of dikaryophase',
        'Lack of sex organs but not sexual reproduction',
      ],
      4,
      'Members of Basidiomycetes lack sex organs but not sexual reproduction eg. Agaricus. Ascomycetes have sex organs.'
    ),
  ],
};
