import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';

const ID = 'bot-ch14';

export const bot14: ChapterMeta = {
  id: ID,
  code: '14',
  title: 'Sexual Reproduction in Flowering Plants',
  shortTitle: 'Sexual Reproduction',
  classLevel: 'Class XII',
  subject: 'botany',
  maxMarks: 432,
  questions: [
    // SECTION-I : NCERT Liners (60)
    tf(ID, 1, 'Development of the floral primordium involves the structural changes but not the hormonal changes in the plants.', false, 'NCERT-XII, Pg. 20'),
    tf(ID, 2, 'The distal end of the filament is attached to the thalamus or the petal of the flower.', false, 'NCERT-XII, Pg. 21'),
    tf(ID, 3, 'A typical angiosperm anther is bilobed with each lobe having two theca, i.e., they are tetrathecous.', false, 'NCERT-XII, Pg. 21'),
    tf(ID, 4, 'The number and length of stamens are variable in flowers of different species.', true, 'NCERT-XII, Pg. 21'),
    tf(ID, 5, 'Each lobe of the anther has two microsporangia.', true, 'NCERT-XII, Pg. 21'),
    tf(ID, 6, 'Each microsporangium develops further into two pollen sacs.', false, 'NCERT-XII, Pg. 21'),
    tf(ID, 7, 'The only two outer wall layers of anther perform the function of protection and help in dehiscence to release the pollen.', false, 'NCERT-XII, Pg. 21'),
    tf(ID, 8, 'Cells of the tapetum possess dense cytoplasm and generally have more than one nucleus.', true, 'NCERT-XII, Pg. 21'),
    tf(ID, 9, 'In young anther, a group of compactly arranged homogenous cells is called the sporogenous tissue.', true, 'NCERT-XII, Pg. 21'),
    tf(ID, 10, 'The microspore tetrads are formed from the cells of the sporogenous tissue by mitotic divisions.', false, 'NCERT-XII, Pg. 22'),
    tf(ID, 11, 'The pollen grains represent the male gametophytes.', true, 'NCERT-XII, Pg. 22'),
    tf(ID, 12, 'Pollen grains are generally spherical measuring about 2-5 micrometers in diameter.', false, 'NCERT-XII, Pg. 23'),
    tf(ID, 13, 'Exine of pollen grain is a thick and continuous layer made up of sporopollenin.', false, 'NCERT-XII, Pg. 23'),
    tf(ID, 14, 'The wall of pollen grain which is made up of cellulose and pectin exhibits a fascinating array of patterns and designs.', false, 'NCERT-XII, Pg. 23'),
    tf(ID, 15, 'When the pollen grain is mature it contains two cells.', true, 'NCERT-XII, Pg. 23'),
    tf(ID, 16, 'The vegetative cell is small and floats in the cytoplasm of the generative cell.', false, 'NCERT-XII, Pg. 23'),
    tf(ID, 17, 'Generative cell of a pollen grain is spindle shaped with dense cytoplasm and a nucleus.', true, 'NCERT-XII, Pg. 23'),
    tf(ID, 18, 'In over 60 per cent of angiosperms, the generative cell of the pollen grain divides mitotically to give rise to the two male gametes before pollen grains are shed (3-celled stage).', false, 'NCERT-XII, Pg. 23'),
    tf(ID, 19, 'In all the members of Rosaceae, Leguminoseae and Solanaceae, pollen grains maintain viability for months.', false, 'NCERT-XII, Pg. 24'),
    tf(ID, 20, 'The gynoecium may consist of a single pistil or may have more than one pistil.', true, 'NCERT-XII, Pg. 24'),
    tf(ID, 21, 'The basal bulged part of the style in a flower is the ovary.', false, 'NCERT-XII, Pg. 24'),
    tf(ID, 22, 'In gynoecium, arising from the placenta are the megasporangia, commonly called ovaries.', false, 'NCERT-XII, Pg. 25'),
    tf(ID, 23, 'The body of the ovule fuses with funicle in the region called hilum.', true, 'NCERT-XII, Pg. 25'),
    tf(ID, 24, 'Occurrence of a single protective envelope, called integument, is the characteristic feature of ovules in angiosperms.', false, 'NCERT-XII, Pg. 25'),
    tf(ID, 25, 'Chalaza represents the basal part of the ovule.', true, 'NCERT-XII, Pg. 25'),
    tf(ID, 26, 'A mass of cells enclosed within the integuments of the ovule is called the nucellus.', true, 'NCERT-XII, Pg. 25'),
    tf(ID, 27, 'An ovule generally has a single embryo sac formed from a megaspore.', true, 'NCERT-XII, Pg. 25'),
    tf(ID, 28, 'Ovules generally differentiate a single megaspore mother cell (MMC) in the chalazal region of the nucellus.', false, 'NCERT-XII, Pg. 25, 26'),
    tf(ID, 29, 'After the 8-nucleate stage, cell walls are laid down leading to the organisation of the typical female gametophyte or embryo sac.', true, 'NCERT-XII, Pg. 27'),
    tf(ID, 30, 'The egg apparatus in an embryo sac, consists of three cells.', true, 'NCERT-XII, Pg. 27'),
    tf(ID, 31, 'Flowering plants make use of external agents to achieve pollination.', true, 'NCERT-XII, Pg. 27'),
    tf(ID, 32, 'Plants such as Viola (common pansy), Oxalis, and Commelina produce only cleistogamous flowers which do not open at all.', false, 'NCERT-XII, Pg. 28'),
    tf(ID, 33, 'Chasmogamous flowers produce assured seed-set even in the absence of pollinators.', false, 'NCERT-XII, Pg. 28'),
    tf(ID, 34, 'Xenogamy is the only type of pollination which during pollination brings genetically different types of pollen grains to the stigma.', true, 'NCERT-XII, Pg. 28'),
    tf(ID, 35, 'Only a small proportion of plants use biotic agents for pollination.', false, 'NCERT-XII, Pg. 28'),
    tf(ID, 36, 'The plants in which pollination occurs by wind or water, the flowers produce enormous amount of pollen when compared to the number of ovules available for pollination.', true, 'NCERT-XII, Pg. 28'),
    tf(ID, 37, 'Wind-pollinated flowers often have a single ovule in each ovary and numerous flowers packed into an inflorescence.', true, 'NCERT-XII, Pg. 29'),
    tf(ID, 38, 'Pollination by water is quite rare in flowering plants and is limited to about 30 genera, mostly dicotyledons.', false, 'NCERT-XII, Pg. 29'),
    tf(ID, 39, 'All aquatic plants use water for pollination.', false, 'NCERT-XII, Pg. 29'),
    tf(ID, 40, 'In all of the water-pollinated species, pollen grains are protected from wetting by a mucilaginous covering.', false, 'NCERT-XII, Pg. 29'),
    tf(ID, 41, 'All the insect-pollinated flowers are large, colourful, fragrant and rich in nectar.', false, 'NCERT-XII, Pg. 30'),
    tf(ID, 42, 'A relationship exists between a species of moth and the plant Yucca where both species cannot complete their life cycles without each other.', true, 'NCERT-XII, Pg. 30, 31'),
    tf(ID, 43, 'Many insects may consume pollen or the nectar without bringing about pollination.', true, 'NCERT-XII, Pg. 31'),
    tf(ID, 44, 'Continued self-pollination results in inbreeding depression.', true, 'NCERT-XII, Pg. 31'),
    tf(ID, 45, 'The device to prevent inbreeding i.e., self-incompatibility is a mechanical process to prevent self-pollen from fertilising the ovules.', false, 'NCERT-XII, Pg. 31'),
    tf(ID, 46, 'Pollination assures the transfer of the right type of pollen.', false, 'NCERT-XII, Pg. 31'),
    tf(ID, 47, 'The continuous dialogue between pollen grain and the pistil is mediated by chemical components of the pollen interacting with those of the pistil.', true, 'NCERT-XII, Pg. 32'),
    tf(ID, 48, 'Pollen tube, after reaching the ovary, enters the ovule through the micropyle and then enters embryo sac through the synergids.', false, 'NCERT-XII, Pg. 33'),
    tf(ID, 49, 'In artificial hybridization, the female flower buds are bagged before emasculation.', false, 'NCERT-XII, Pg. 33'),
    tf(ID, 50, 'In double fertilization, syngamy results in the formation of a triploid cell, the primary endosperm cell.', false, 'NCERT-XII, Pg. 34'),
    tf(ID, 51, 'Embryo development precedes endosperm development.', false, 'NCERT-XII, Pg. 34'),
    tf(ID, 52, 'In the most common type of endosperm development, the PEN undergoes successive nuclear divisions to give rise to free nuclei.', true, 'NCERT-XII, Pg. 35'),
    tf(ID, 53, 'The early stages of embryo development are similar in both monocotyledons and dicotyledons.', true, 'NCERT-XII, Pg. 35'),
    tf(ID, 54, 'In some seeds such as black pepper and beet, remnants of nucellus are also persistent.', true, 'NCERT-XII, Pg. 36'),
    tf(ID, 55, 'The hilum facilitates entry of oxygen and water into the seed during germination.', false, 'NCERT-XII, Pg. 36'),
    tf(ID, 56, 'Since reproductive processes such as pollination and fertilisation in angiosperms are independent of water, seed formation is more independable.', false, 'NCERT-XII, Pg. 37'),
    tf(ID, 57, 'Being products of sexual reproduction, seeds generate new genetic combinations leading to variations.', true, 'NCERT-XII, Pg. 38'),
    tf(ID, 58, 'In most of the flowering plants, the haploid egg cell is developed into the embryo without fertilisation.', false, 'NCERT-XII, Pg. 38'),
    tf(ID, 59, 'In many Citrus and mango varieties some of the nucellar cells surrounding the embryo sac start dividing, protrude into the embryo sac and develop into the embryos.', true, 'NCERT-XII, Pg. 39'),
    tf(ID, 60, 'If the seeds collected from hybrids are sown, the plants in the progeny will segregate and do not maintain hybrid characters.', true, 'NCERT-XII, Pg. 39'),

    // SECTION-II : Assertion-Reason (12)
    ar(
      ID,
      1,
      'Pollen grains of flowering plants can be well preserved as fossils.',
      'Hard outer layer of pollen grains is made up of most resistant, non degradable organic material called as sporopollenin.',
      1
    ),
    ar(
      ID,
      2,
      'At maturity, a typical angiospermic embryo sac is 7 celled 8-nucleated structure.',
      'There is a characteristic distribution of the cells within the embryo sac of the angiosperms.',
      2
    ),
    ar(
      ID,
      3,
      'Cleistogamous flowers are invariably autogamous.',
      'Cleistogamous flowers never expose their sex organs, so there is no chance of cross pollination in these flowers.',
      1
    ),
    ar(
      ID,
      4,
      'Some species of Asteraceae and grasses, have evolved special mechanism to produce seeds without fertilisation called as apomixis.',
      'Apomixis is a form of asexual reproduction that mimics sexual reproduction.',
      2
    ),
    ar(
      ID,
      5,
      'Cultivation of hybrids has tremendously increased the productivity.',
      'If hybrids are made into apomicts, there is segregation of characters in the hybrid progeny.',
      3
    ),
    ar(
      ID,
      6,
      'Pollen grains are not rich in nutrients.',
      'Pollen consumption does not increase the performance of athletes and race horses.',
      4
    ),
    ar(
      ID,
      7,
      'Pollen grains represent the male gametophytes.',
      'The cell wall of pollen grain is called sporoderm.',
      2
    ),
    ar(
      ID,
      8,
      'Wind pollinated flowers have large feathery stigma to trap pollen grains.',
      'Wind pollination is common in plants like Amorphophallus and Pronuba.',
      3
    ),
    ar(
      ID,
      9,
      'Geitonogamy involves a pollinating agent.',
      'Genetically geitonogamy is similar to xenogamy.',
      3
    ),
    ar(
      ID,
      10,
      'Embryo development precedes endosperm development.',
      'Early stages of embryogeny are different in both monocots and dicots though seeds are similar.',
      4
    ),
    ar(
      ID,
      11,
      'Parthenocarpic fruits are seedless.',
      'Fruits developing after fertilisation are called parthenocarpic fruits.',
      3
    ),
    ar(
      ID,
      12,
      'In papaya, both autogamy and geitonogamy are absent.',
      'Papaya is a dioecious plant.',
      1
    ),

    // SECTION-III : Check Your Understanding (36)
    mcq(
      ID,
      1,
      'The distal end of the filament of stamen is attached to the\n(a) Sepal   (b) Thalamus   (c) Petal   (d) Anther\nThe correct one(s) is/are',
      ['(c) only', '(d) only', '(b) and (c)', '(d) and (c)'],
      2,
      'The proximal end of the filament of the stamen is attached to the thalamus or petal and the distal end is attached to the anther.'
    ),
    mcq(
      ID,
      2,
      'In typical angiosperms, the mature embryo sac has __A__ antipodal cells, __B__ polar nuclei and __C__ egg cell. Select the correct option to fill in the blanks.',
      [
        'A - three, B - two, C - one',
        'A - two, B - two, C - one',
        'A - three, B - one, C - one',
        'A - two, B - three, C - one',
      ],
      1,
      'In typical angiosperms, the mature embryo sac has three antipodal cells, two polar nuclei and one egg cell and two synergids.'
    ),
    mcq(
      ID,
      3,
      'For a typical angiospermic anther, which of the following terms is not used?',
      ['Integumented', 'Bilobed', 'Dithecous', 'Tetrasporangiate'],
      1,
      'The term integumented is used for ovule.'
    ),
    mcq(
      ID,
      4,
      'Read the following features of flowers in a plant and select the agent for pollination accordingly.\nA. Sticky pollen grains.\nB. Colorful flowers.\nC. Flower with pleasant odour and nectar.',
      ['Wind', 'Water', 'Insects', 'Earthworm'],
      3,
      'Plant with colorful flower, sticky pollens and with pleasant odour and nectar is most likely to be pollinated by insects.'
    ),
    mcq(
      ID,
      5,
      'Which structure in stamen develops into pollen sac?',
      ['Stalk', 'Endothecium', 'Sporogenous tissue', 'Microsporangium'],
      4,
      'In the stamen, the microsporangia develop further and become pollen sacs.'
    ),
    mcq(
      ID,
      6,
      'Triploid primary endosperm nucleus is formed when',
      [
        'Syngamy occurs during double fertilization.',
        'Male gamete fuses with only one polar nuclei located in central cell',
        'Male gamete fuses with two polar nuclei located in central cell',
        'Male gamete fuses with two polar nuclei located in antipodal cells',
      ],
      3,
      'During double fertilisation, the male gamete moves towards the two polar nuclei located in the central cell and fuses with them to produce a triploid primary endosperm nucleus (PEN).'
    ),
    mcq(
      ID,
      7,
      'Cells of tapetum generally have more than one nucleus. This condition in the cells is developed due to',
      [
        'Plasmogamy not followed by karyogamy',
        'Failure of cytoplasmic division after nuclear division',
        'Failure of the separation of daughter chromosomes during cell division',
        'Migration of nuclei in a cell from neighbouring cells',
      ],
      2,
      'In tapetum cells, failure of cell wall formation between two daughter nuclei results two or more than two nuclei per cell.'
    ),
    mcq(
      ID,
      8,
      'Select the incorrect statement regarding embryo-sacs in angiosperms.',
      [
        'They are highly reduced female gametophytes',
        'Each have three-celled egg apparatus',
        'Each cell of an embryo-sac is diploid',
        'Its formation is preceded by meiosis',
      ],
      3,
      'Embryo-sac formation is preceded by meiosis, so each cell of an embryo-sac is haploid.'
    ),
    mcq(
      ID,
      9,
      'In flowering plants, microspores are',
      ['Male gametes', 'Pollen grains', 'Pollen mother cells', 'Generative grains'],
      2,
      'In flowering plants, microspores are formed inside the microsporangium and are called pollen grains.'
    ),
    mcq(
      ID,
      10,
      'Number of haploid nuclei formed by the smaller cell of the pollen grain is',
      ['Four', 'Three', 'Two', 'Seven'],
      3,
      'The generative cell of the pollen grain divides mitotically to give rise to two male gametes.'
    ),
    mcq(
      ID,
      11,
      'Select the incorrect statement regarding the viability periods of pollen grains.',
      [
        'It depends upon the chromosome number of a species',
        'In some cereals the viability is lost within 30 minutes',
        'Viability of pollen grains can be increased by storing them at very low temperature',
        'In some leguminous plants, pollen grains maintain viability for months',
      ],
      1,
      'There is no correlation between the number of chromosomes and period of pollen viability of the species.'
    ),
    mcq(
      ID,
      12,
      'Read the following statements and select the correct option w.r.t. angiosperms for blanks A, B and C.\nI. The body of ovule fuses with funicle in the region called __A__.\nII. Female gametophyte is also called __B__.\nIII. __C__ plays an important role in guiding the pollen tube into synergids.',
      [
        'A-Hilum, B-Embryo, C-Antipodal cell',
        'A-Nucellus, B-Ovary, C-Polar nuclei',
        'A-Micropyle, B-Ovary, C-Filiform apparatus',
        'A-Hilum, B-Embryo sac, C-Filiform apparatus',
      ],
      4,
      'The body of ovule fuses with funicle in the region called hilum. Female gametophyte is also called embryo sac. Filiform apparatus plays an important role in guiding the pollen tube into synergids.'
    ),
    mcq(
      ID,
      13,
      'In pollen banks, pollen grains are stored in',
      ['Dry ice', 'Normal room temperature', 'Liquid nitrogen', 'Absolute alcohol'],
      3,
      'In pollen banks, pollen grains are stored for years in liquid nitrogen (–196°C).'
    ),
    mcq(
      ID,
      14,
      'Identify the figure and select the correct option for the labellings A, B, C and D.',
      [
        'A-Coleorhiza, B-Shoot apex, C-Epiblast, D-Radicle',
        'A-Scutellum, B-Coleoptile, C-Shoot apex, D-Coleorhiza',
        'A-Coleoptile, B-Cotyledon, C-Epiblast, D-Radicle',
        'A-Scutellum, B-Coleoptile, C-Epiblast, D-Coleorhiza',
      ],
      4,
      'The given figure is of an embryo of grass with labelling: A – Scutellum, B – Coleoptile, C – Epiblast, D – Coleorhiza.',
      'bot14_s3_14'
    ),
    mcq(
      ID,
      15,
      'In Papaver\n(a) Each pistil has many ovaries.\n(b) Gynoecium has many carpels.\n(c) Pistils are fused together.\n(d) Each pistil has its own stigma.\nThe correct one(s) is/are',
      ['(a), (c) and (d)', '(c) only', '(b) and (c) only', '(b), (c) and (d)'],
      4,
      'Each pistil in gynoecium has three parts, the stigma, style and ovary. Papaver is multicarpellary syncarpous.'
    ),
    mcq(
      ID,
      16,
      'In the gynoecium, placenta is located inside the',
      ['Locule', 'Ovule', 'Ovary wall', 'Style'],
      1,
      'The placenta is located inside the ovarian cavity (locule).'
    ),
    mcq(
      ID,
      17,
      'The mass of cells in megasporangium of a flower that have abundant food materials is',
      ['Integument', 'Haploid tissue of female parent', 'Diploid tissue of parent', 'Hilum'],
      3,
      'Cells of nucellus have abundant food material which is diploid.'
    ),
    mcq(
      ID,
      18,
      'Read the following statements and state them true (T) or False (F).\nA. Continued cross pollination of plants results in inbreeding depression.\nB. In members of Poaceae, the single cotyledon is called scutellum.\nC. Apple is a false fruit because it is developed only from the ovary.',
      ['A-T, B-T, C-F', 'A-T, B-F, C-T', 'A-F, B-F, C-T', 'A-F, B-T, C-F'],
      4,
      'Continued self-pollination in the plant results in the inbreeding depression. Apple is a false fruit because in apple, thalamus also contribute in fruit formation.'
    ),
    mcq(
      ID,
      19,
      'In majority of flowering plants, embryo sac formation is monosporic. It means',
      [
        'A single megaspore mother cell is involved in the formation of embryo sac',
        'A single megaspore is involved in the formation of embryo sac',
        'Each embryo sac has only one female gamete',
        'Each megaspore mother cell is modified to form a single megaspore',
      ],
      2,
      'The method of embryo sac formation from a single megaspore is termed monosporic development.'
    ),
    mcq(
      ID,
      20,
      'Central cell of a typical embryo sac',
      [
        'Is not surrounded by cell wall',
        'Is situated above the egg apparatus',
        'Has two polar nuclei',
        'Forms the cotyledon of the embryo',
      ],
      3,
      'Central cell of the embryo sac is also surrounded by cell wall and has two polar nuclei. This cell forms endosperm after triple fusion.'
    ),
    mcq(
      ID,
      21,
      'Pollination is the process',
      [
        'That always requires external agents do occur',
        'By which pollen grain is transferred to the receptacle of the flower',
        'In which male gametophyte is transferred to the landing platform of the pistil',
        'That facilitates the dispersal of pollen grains',
      ],
      3,
      'Transfer of pollen grains from anther to the stigma of a pistil is termed pollination.'
    ),
    mcq(
      ID,
      22,
      'In plants such as Oxalis, the possible type of pollination can be',
      [
        'Only autogamy and geitonogamy',
        'Only xenogamy',
        'Only autogamy',
        'All autogamy, geitonogamy and xenogamy',
      ],
      4,
      'Plants such as Oxalis have both chasmogamous and cleistogamous flowers.'
    ),
    mcq(
      ID,
      23,
      'The process that is functionally cross-pollination but genetically similar to the autogamy is seen in',
      [
        'Monoecious plants',
        'Only those plants that have bisexual flowers',
        'Both monoecious and dioecious plants',
        'Plants that have only cleistogamous flowers',
      ],
      1,
      'Geitonogamy is functionally cross-pollination but genetically similar to the autogamy, seen in monoecious plants.'
    ),
    mcq(
      ID,
      24,
      'Select the odd one out w.r.t. type of pollination.',
      ['Zostera', 'Vallisneria', 'Water lily', 'Hydrilla'],
      3,
      'Water lily is entomophilous/anemophilous plant. Zostera, Vallisneria and Hydrilla are hydrophilous plants.'
    ),
    mcq(
      ID,
      25,
      'Amongst the following, most dominant pollinating agents(s) in angiosperms is/are',
      ['Water', 'Birds', 'Wind', 'Insects'],
      4,
      'In angiosperms, the dominant pollinating agents are the insects.'
    ),
    mcq(
      ID,
      26,
      'Floral rewards for pollinating agents can be all of the following, except',
      ['Nectar', 'Fragrance', 'Place for laying eggs', 'Pollen grains'],
      2,
      'Animals are attracted to the flowers by colour/or fragrance but these are not the rewards for the pollinating animals.'
    ),
    mcq(
      ID,
      27,
      'Self-incompatibility as an outbreeding device should not be true for which of the following plants?',
      ['Papaya', 'Maize', 'Castor', 'Sugarcane'],
      1,
      'Self-incompatibility is the failure of the pollen grains (that are from the same flower or other flowers of the same plant) from fertilising the ovule by inhibiting pollen germination or pollen tube growth. In papaya, fusing gametes can never be from the same plant as this species is dioecious.'
    ),
    mcq(
      ID,
      28,
      'Read the following statements and select the correct option.\nStatement A: Castor and maize plant can prevent both autogamy and geitonogamy.\nStatement B: Orchid fruit contains thousands of tiny seeds.',
      [
        'Only statement A is incorrect',
        'Only statement B is incorrect',
        'Both statements A and B are correct',
        'Both statements A and B are incorrect',
      ],
      1,
      'Castor and maize are monoecious plants so can prevent autogamy but not geitonogamy.'
    ),
    mcq(
      ID,
      29,
      'All the events from ________ are together referred to as pollen-pistil interaction. Select the correct option to fill in the blank.',
      [
        'Entering the pollen tube into the ovule until fertilization',
        'Releasing the pollen from anther until reaching the stigma',
        'Pollen deposition on stigma until pollen tube enters the ovule',
        'Formation of male gametes in the pollen grain until their germination on stigma',
      ],
      3,
      'All the events from pollen deposition on stigma until pollen tube enters the ovule are together referred to as pollen-pistil interaction.'
    ),
    mcq(
      ID,
      30,
      'Which of the following is not required for artificial hybridisation if the plant species involved in the process is sexually similar to maize plant?',
      ['Bagging', 'Emasculation', 'Rebagging', 'Pollination'],
      2,
      'In artificial hybridisation, emasculation is required when the female parent bears bisexual flowers. Maize bears unisexual flowers.'
    ),
    mcq(
      ID,
      31,
      'What is the ratio of maternal (m) and paternal (p) chromosomes in the endosperm cells of an angiospermic species if the male plant is tetraploid and female plant is hexaploid?',
      ['2n(p); 3n(m)', '4n(p); 3n(m)', '6n(m); 4n(p)', '6n(m); 2n(p)'],
      4,
      'Endosperm is formed from primary endosperm cell that is the result of union of one male gamete (2n from 4n male) and two polar nuclei (3n + 3n = 6n from 6n female).'
    ),
    mcq(
      ID,
      32,
      'Which amongst the following structures are commonly found in both monocot and dicot seeds?\n(a) Cotyledon   (b) Epiblast   (c) Coleorhiza   (d) Plumule   (e) Embryonal axis   (f) Epicotyl',
      ['Only (d) and (e)', 'Only (a) and (f)', '(b), (c) and (f)', '(a), (d), (e) and (f)'],
      4,
      'Epiblast and coleorhiza are found in monocot seeds but not in dicot seeds.'
    ),
    mcq(
      ID,
      33,
      'Ex-albuminous seeds',
      [
        'Are formed without fertilization',
        'Are those seeds which are formed without the process of triple fusion',
        'Also have endosperm at initial stage of development',
        'Have only diploid endosperm at maturity',
      ],
      3,
      'In ex-albuminous seeds, endosperm is completely consumed by growing embryo in the seed. Thus, the mature seed lacks endosperm.'
    ),
    mcq(
      ID,
      34,
      'Strawberry fruit is said to be a false fruit because',
      [
        'Thalamus also contributes to the fruit formation',
        'It lacks seed at maturity',
        'It is formed without fertilization',
        'Ovary is not involved in the fruit formation',
      ],
      1,
      'The fruits in which the part other than ovary is also involved in fruit formation are called false fruit.'
    ),
    mcq(
      ID,
      35,
      'Seeds offer several advantages to angiosperms. Which of the following is not amongst them?',
      [
        'These are the means for dispersal to new habitats',
        'They help the species to colonise in other areas',
        'They can be stored for a long period as reserve food for us',
        'They have reserve food to nourish the young seedlings',
      ],
      3,
      'Seeds as food reserve for us is not an advantage to angiosperms.'
    ),
    mcq(
      ID,
      36,
      'It is said that apomixis mimics sexual reproduction because',
      [
        'In this process embryos are formed from egg cell but seeds are not formed',
        'It results the formation of seeds that have embryo',
        'It brings about genetic variations in the offspring',
        'It involves the fusion of gametes',
      ],
      2,
      'Apomixis is the production of seeds without fertilisation.'
    ),
  ],
};
