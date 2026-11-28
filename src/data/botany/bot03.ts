import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';

const ID = 'bot-ch3';

export const bot03: ChapterMeta = {
  id: ID,
  code: '3',
  title: 'Plant Kingdom',
  shortTitle: 'Plant Kingdom',
  classLevel: 'Class XI',
  subject: 'botany',
  maxMarks: 260,
  questions: [
    // SECTION-I : NCERT Liners (30)
    tf(ID, 1, 'Phylogenetic classification system assumes that organisms belonging to the same taxa have a common ancestor.', true, 'NCERT-XI, Pg. 30'),
    tf(ID, 2, 'Algae are largely aquatic, both fresh water and marine.', true, 'NCERT-XI, Pg. 30'),
    tf(ID, 3, 'Volvox is unicellular whereas Ulothrix and Spirogyra are filamentous.', false, 'NCERT-XI, Pg. 30'),
    tf(ID, 4, 'In algae, sexual reproduction takes place by fragmentation.', false, 'NCERT-XI, Pg. 30'),
    tf(ID, 5, 'Fusion between one large static female gamete and a smaller motile male gamete is termed as oogamous reproduction.', true, 'NCERT-XI, Pg. 30'),
    tf(ID, 6, 'Algae are of paramount importance as primary producers of energy rich compounds which form the basis of the food cycles of all aquatic animals.', true, 'NCERT-XI, Pg. 32'),
    tf(ID, 7, 'Chlorella and Spirulina are unicellular algae.', true, 'NCERT-XI, Pg. 32'),
    tf(ID, 8, 'Green algae may be unicellular, colonial or filamentous.', true, 'NCERT-XI, Pg. 32'),
    tf(ID, 9, 'The members of Phaeophyceae are found primarily in the marine habitats.', true, 'NCERT-XI, Pg. 32'),
    tf(ID, 10, 'Majority of red algae are marine with greater concentrations found in the warmer areas.', true, 'NCERT-XI, Pg. 33'),
    tf(ID, 11, 'Red algae occur in both well-lighted regions close to the surface of water and also at great depths in oceans where relatively little light penetrates.', true, 'NCERT-XI, Pg. 33'),
    tf(ID, 12, 'Red algae reproduce asexually by motile spores and sexually by non motile gametes.', false, 'NCERT-XI, Pg. 33'),
    tf(ID, 13, 'Bryophytes play an important role in plant succession on bare rocks/soil.', true, 'NCERT-XI, Pg. 35'),
    tf(ID, 14, 'The main plant body of the bryophyte is haploid, it produces gametes.', true, 'NCERT-XI, Pg. 35'),
    tf(ID, 15, 'Since mosses form dense mats on the soil, they reduce the impact of falling rain and prevent soil erosion.', true, 'NCERT-XI, Pg. 35'),
    tf(ID, 16, 'The liverworts grow usually in moist, shady habitats such as bark of trees and deep in the woods.', true, 'NCERT-XI, Pg. 35'),
    tf(ID, 17, 'Protonema is directly developed from spore in mosses.', true, 'NCERT-XI, Pg. 36'),
    tf(ID, 18, 'In mosses, the second stage is leafy stage which develops from the primary protonema as a lateral bud.', false, 'NCERT-XI, Pg. 36'),
    tf(ID, 19, 'The leaves in pteridophyta are small (microphylls) as in Selaginella or large (macrophylls) as in ferns.', true, 'NCERT-XI, Pg. 36'),
    tf(ID, 20, 'Prothallus is small, unicellular, free living gametophyte.', false, 'NCERT-XI, Pg. 38'),
    tf(ID, 21, 'Equisetum does not bear cones as it is homosporous.', false, 'NCERT-XI, Pg. 37'),
    tf(ID, 22, 'The gametophytes in heterosporous pteridophytes are retained on the parent sporophyte for variable periods.', true, 'NCERT-XI, Pg. 38'),
    tf(ID, 23, 'In gymnosperms ovules are exposed both before and after fertilisation.', true, 'NCERT-XI, Pg. 38'),
    tf(ID, 24, 'In gymnosperms, the male gametophyte is highly reduced and confined to only a limited number of cells.', true, 'NCERT-XI, Pg. 39'),
    tf(ID, 25, 'In gymnosperms, the megaspore develops into multicellular female gametophyte that bears two or more archegonia.', true, 'NCERT-XI, Pg. 39'),
    tf(ID, 26, 'In gymnosperms, the pollen tube carrying the male gametes grows towards the archegonia and discharge their contents near the mouth of the ovule.', false, 'NCERT-XI, Pg. 39'),
    tf(ID, 27, 'In angiosperms, the embryo sac formation is preceded by meiosis.', true, 'NCERT-XI, Pg. 40'),
    tf(ID, 28, 'Double fertilisation is unique to angiosperms.', true, 'NCERT-XI, Pg. 41'),
    tf(ID, 29, 'In haplontic life cycle, sporophytic generation is represented only by one celled zygote.', true, 'NCERT-XI, Pg. 42'),
    tf(ID, 30, 'Most algal genera are haplontic, some of them are haplo-diplontic.', true, 'NCERT-XI, Pg. 43'),

    // SECTION-II : Assertion-Reason (15)
    ar(
      ID,
      1,
      'Porphyra is a member of Rhodophyceae and called red alga.',
      'Predominant pigment in Porphyra is a red pigment, r-phycoerythrin.',
      1
    ),
    ar(
      ID,
      2,
      'Main plant body of bryophyte is called gametophyte.',
      'Bryophyte possess root like, leaf like and stem like structures.',
      2
    ),
    ar(
      ID,
      3,
      'During the life cycle of sexually reproducing plant, there is an alternation of generation.',
      'Alternation of generation occurs between diploid gametophyte and haploid sporophyte.',
      3
    ),
    ar(
      ID,
      4,
      'The spread of living pteridophytes is limited and restricted to narrow geographical regions.',
      'Multicellular, free-living, mostly photosynthetic thalloid gametophyte of pteridophyte is called prothallus.',
      2
    ),
    ar(
      ID,
      5,
      'Bryophytes are called amphibians of plant kingdom.',
      'Bryophytes can live in soil but are dependent on water for sexual reproduction.',
      1
    ),
    ar(
      ID,
      6,
      'In pteridophytes, both the gametophytic and sporophytic phases are multicellular and vascular.',
      'Pteridophytes exhibit diplontic life cycle pattern.',
      4
    ),
    ar(
      ID,
      7,
      'Sexual reproduction may be isogamous, anisogamous or oogamous in brown algae.',
      'In brown algae, sexual reproduction is accompanied by complex post fertilization developments.',
      3
    ),
    ar(
      ID,
      8,
      'In pteridophytes, the root, stem and leaves possess well-developed vascular tissues.',
      'In pteridophytes, the main plant body is a sporophyte.',
      2
    ),
    ar(
      ID,
      9,
      'Water is required for transfer of male gametes to archegonium in ferns.',
      'Ferns bear sporangia on gametophytes which in turn bear diploid sex organs.',
      3
    ),
    ar(
      ID,
      10,
      'The female sex organ in a flower is the pistil or the carpel.',
      'Female gametophyte is also known as embryo sac in flowering plants.',
      2
    ),
    ar(
      ID,
      11,
      'In gymnosperms, the male and female gametophytes do not have an independent free-living existence.',
      'Gametophytes of gymnosperm remain within the sporangia retained on the sporophytes.',
      1
    ),
    ar(
      ID,
      12,
      'Vascular plants are well adapted to the environment and dominate the land.',
      'Vascular plants have xylem and phloem for long distance transport.',
      1
    ),
    ar(
      ID,
      13,
      'Gymnosperms do not produce fruit.',
      'Ovules of gymnosperms are enclosed within the ovaries.',
      3
    ),
    ar(
      ID,
      14,
      'True stem and leaves are absent in bryophytes.',
      'In bryophytes, sporophyte is parasitic over gametophyte.',
      2
    ),
    ar(
      ID,
      15,
      'The leaves in gymnosperms are well-adapted to withstand extremes of temperature, humidity and wind.',
      'Unlike bryophytes and pteridophytes, in gymnosperms the male and female gametophytes do not have an independent free-living existence.',
      2
    ),

    // SECTION-III : Check Your Understanding (20)
    mcq(
      ID,
      1,
      'Select the incorrect statement about artificial system of classification of Linnaeus.',
      [
        'It is called artificial system because it is based on only one or two characters.',
        'It was based on androecium structure',
        'It is also called sexual system as he chiefly used characters of stamens.',
        'It divides flowering and non flowering plants into two categories.',
      ],
      4,
      'Linnaeus did not divide flowering and non flowering plants into two categories in his artificial system.'
    ),
    mcq(
      ID,
      2,
      'Natural classification system considered natural affinities among organisms which means',
      [
        'Natural similarity or resemblance among organisms',
        'Natural dissimilarities among organisms.',
        'Phylogenetic similarities among organisms.',
        'Phylogenetic dissimilarities among organisms.',
      ],
      1,
      'Natural classification system is based on natural affinities (natural similarities/resemblances) among organisms.'
    ),
    mcq(
      ID,
      3,
      'Algae are not',
      ['Fresh water forms', 'Marine water forms', 'Terrestrial', 'Heterotrophic'],
      4,
      'Algae are autotrophic, chlorophyll containing organisms.'
    ),
    mcq(
      ID,
      4,
      'Select the wrong option about organism shown in the figure.',
      [
        'It is green filamentous alga',
        'It produces flagellated isogametes',
        'It has chlorophyll a and b',
        'It has cell wall covered by algin',
      ],
      4,
      'Given figure shows Ulothrix. As Ulothrix is green alga it has cellulosic cell wall.',
      'bot3_s3_4'
    ),
    mcq(
      ID,
      5,
      'All of the algae mentioned in the options are used as food. Select the pair of brown algae which are used as food.',
      ['Porphyra — Laminaria', 'Laminaria — Sargassum', 'Chlorella — Porphyra', 'Sargassum — Porphyra'],
      2,
      'Porphyra is red alga and Chlorella is green alga. Laminaria and Sargassum are brown algae used as food.'
    ),
    mcq(
      ID,
      6,
      'Select the incorrect match.',
      [
        'Ectocarpus — Filamentous',
        'Kelps — Possess carotenoids',
        'Chlamydomonas — Cup shaped chloroplast',
        'Chara — Colonial green alga',
      ],
      4,
      'Chara is a multicellular green alga. Volvox is a colonial green alga.'
    ),
    mcq(
      ID,
      7,
      'The protoplast of brown alga contains all, except',
      ['Plastids', 'Centrally located vacuole', 'Nucleus', 'Pyrenoids'],
      4,
      'Pyrenoids are present in green algae. They store starch.'
    ),
    mcq(
      ID,
      8,
      'A similarity between brown and red algae is',
      [
        'Presence of motile gametes',
        'Their occurrence primarily in marine habitat',
        'Presence of polysulphate esters in outer cell wall',
        'Presence of chlorophyll d',
      ],
      2,
      'Both brown and red algae occur in marine habitat. Motile gametes are absent in red algae. They possess chlorophyll d.'
    ),
    mcq(
      ID,
      9,
      'Match the following columns and select the correct option regarding bryophytes:\n(a) Gametophyte — (i) Haploid, antherozoid producing structure\n(b) Sporophyte — (ii) Flask shaped haploid structure\n(c) Antheridium — (iii) Produces gametes\n(d) Archegonium — (iv) Non photosynthetic diploid body',
      [
        'a-(iii), b-(iv), c-(ii), d-(i)',
        'a-(ii), b-(i), c-(iii), d-(iv)',
        'a-(iii), b-(iv), c-(i), d-(ii)',
        'a-(iv), b-(iii), c-(i), d-(ii)',
      ],
      3,
      'Antheridium and archegonium are male and female sex organs respectively.'
    ),
    mcq(
      ID,
      10,
      'All of the following statements hold true for both protonema and prothallus, except',
      [
        'Free living gametophyte structures',
        'Formed from spore',
        'Photosynthetic in nature',
        'Branched and filamentous',
      ],
      4,
      'Prothallus is multicellular and protonema is branched and filamentous.'
    ),
    mcq(
      ID,
      11,
      'In mosses, the sex organs bearing stage is',
      ['Protonema', 'Leafy stage', 'Diploid plant', 'Prothallus'],
      2,
      'In mosses, leafy stage bears sex organs.'
    ),
    mcq(
      ID,
      12,
      'State true (T) or false (F) for the given statements and select the correct option.\nA. Pteridophytes may flourish well in sandy soil conditions.\nB. Pteridophytes grow in very limited and restricted geographical regions.',
      ['A-T, B-F', 'A-F, B-T', 'A-T, B-T', 'A-F, B-F'],
      3,
      'Pteridophytes may flourish well in sandy soil conditions and grow in restricted geographical regions.'
    ),
    mcq(
      ID,
      13,
      'Water is required for the transfer of male gametes to the mouth of archegonium in all, except.',
      ['Mosses', 'Liverworts', 'Pteridophytes', 'Algae'],
      4,
      'Algae do not possess archegonium.'
    ),
    mcq(
      ID,
      14,
      'Select the option not related to gymnosperms.',
      [
        'Roots : Tap/Coralloid',
        'Leaves : Simple/Compound',
        'Stem : Branched/Unbranched',
        'Spores: Homo/Heterospores',
      ],
      4,
      'All gymnosperms are heterosporous.'
    ),
    mcq(
      ID,
      15,
      'Male gametophyte in gymnosperms is called',
      ['Antherozoid', 'Antheridium', 'Pollen grain', 'Generative cell'],
      3,
      'Pollen grain is seen in both gymnosperms and angiosperms. It is male gametophyte.'
    ),
    mcq(
      ID,
      16,
      'In Cycas which of the following structures is not seen?',
      ['Megasporophyll', 'Male cone', 'Female cone', 'Pinnate leaves'],
      3,
      'Female cone is not formed in Cycas. Megasporophylls do not form compact structure called female cone.'
    ),
    mcq(
      ID,
      17,
      'Gametophytes are dependent on sporophyte in all',
      ['Seed plants', 'Vascular plants', 'Embryophytes', 'Heterosporous plants'],
      1,
      'In seed plants, gymnosperms and angiosperms, dominant plant body is sporophyte.'
    ),
    mcq(
      ID,
      18,
      'Each embryo sac consists of',
      [
        'Synergids and an egg cell',
        'Polar nuclei, secondary nucleus and an egg cell',
        'Egg apparatus, three antipodals and two polar nuclei',
        'Egg apparatus and antipodals',
      ],
      3,
      'Each embryo sac has three celled egg apparatus, three antipodals and two polar nuclei.'
    ),
    mcq(
      ID,
      19,
      'The gametophytic phase can be represented by the single to few celled gametophyte or few to multicelled gametophyte as in',
      [
        'Fucus and seed plants respectively',
        'Seed plants and Fucus respectively',
        'Ectocarpus and Fucus respectively',
        'Spirogyra and Fucus respectively',
      ],
      1,
      'Fucus and seed plants show diplontic life cycle pattern.'
    ),
    mcq(
      ID,
      20,
      'In which of the following the gametophyte is photosynthetic but not dominant body?',
      ['Pteridophytes', 'Mosses', 'Liverworts', 'Green algae'],
      1,
      'In pteridophytes, both gametophyte and sporophytes are independent.'
    ),
  ],
};
