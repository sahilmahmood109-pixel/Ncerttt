import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';

const ID = 'bot-ch7';

export const bot07: ChapterMeta = {
  id: ID,
  code: '7',
  title: 'Cell Cycle and Cell Division',
  shortTitle: 'Cell Cycle & Division',
  classLevel: 'Class XI',
  subject: 'botany',
  maxMarks: 380,
  questions: [
    // SECTION-I : NCERT Liners (60)
    tf(ID, 1, 'Growth and reproduction are characteristics of all living organisms but it is not true for cells.', false, 'NCERT-XI, Pg. 162'),
    tf(ID, 2, 'When the different processes of cell division occur in a coordinated way, the progeny cells receives intact genomes.', true, 'NCERT-XI, Pg. 162'),
    tf(ID, 3, 'In an organism, growth is considered in terms of number of cells but not in terms of cytoplasmic content.', false, 'NCERT-XI, Pg. 162'),
    tf(ID, 4, 'During cell division, replicated chromosomes are distributed to daughter nuclei by a series of events that are genetically controlled.', true, 'NCERT-XI, Pg. 162'),
    tf(ID, 5, 'The duration of interphase for all type of cells in an organism such as human is the same.', false, 'NCERT-XI, Pg. 163'),
    tf(ID, 6, 'M phase of a cell cycle involves nuclear division but not the cytoplasmic division.', false, 'NCERT-XI, Pg. 163'),
    tf(ID, 7, 'DNA replication does not occur when the cell is in its resting phase.', false, 'NCERT-XI, Pg. 163'),
    tf(ID, 8, 'Some cells in the adult animals divide only occasionally.', true, 'NCERT-XI, Pg. 164'),
    tf(ID, 9, 'The cells that do not appear to exhibit division exit the cell cycle.', false, 'NCERT-XI, Pg. 164'),
    tf(ID, 10, 'The cells in quiescent stage do not divide.', true, 'NCERT-XI, Pg. 164'),
    tf(ID, 11, 'Without any exception, mitotic division in animals occur only in diploid somatic cells.', false, 'NCERT-XI, Pg. 164'),
    tf(ID, 12, 'Plants can show mitotic divisions in both haploid and diploid cells.', true, 'NCERT-XI, Pg. 164'),
    tf(ID, 13, 'M phase involves a major reorganisation of virtually all components of the cell.', true, 'NCERT-XI, Pg. 164'),
    tf(ID, 14, 'Cell division is a regressive process and there is very clear-cut lines of distinction between various stages.', false, 'NCERT-XI, Pg. 164'),
    tf(ID, 15, 'Prophase follows the S and G₂ phases of interphase.', true, 'NCERT-XI, Pg. 164'),
    tf(ID, 16, 'The new DNA molecules formed in S and G₂ phases are not distinct but intertwined.', false, 'NCERT-XI, Pg. 164'),
    tf(ID, 17, 'The chromosomal material becomes untangled during the process of chromatin condensation.', true, 'NCERT-XI, Pg. 164'),
    tf(ID, 18, 'Duplicated centrosome begins to move towards opposite poles during S phase.', false, 'NCERT-XI, Pg. 164'),
    tf(ID, 19, 'The completion of prophase can be marked by the formation of compact mitotic chromosomes.', true, 'NCERT-XI, Pg. 164'),
    tf(ID, 20, 'Two centrosomes alongwith asters and spindle fibres form mitotic apparatus.', false, 'NCERT-XI, Pg. 164'),
    tf(ID, 21, 'Nuclear envelope disintegrates at the beginning of metaphase.', false, 'NCERT-XI, Pg. 165'),
    tf(ID, 22, 'Condensation of chromosomes completed during metaphase.', true, 'NCERT-XI, Pg. 165'),
    tf(ID, 23, 'In metaphase, one chromatid of each chromosome is connected by its kinetochore to spindle fibres from one pole and its sister chromatid is connected by its kinetochore to spindle fibres from the opposite pole.', true, 'NCERT-XI, Pg. 165'),
    tf(ID, 24, 'Spindle fibres attach to the kinetochores of chromosomes during anaphase.', false, 'NCERT-XI, Pg. 165'),
    tf(ID, 25, 'Chromosomes get aligned along metaphasic plate through microtubule of asters.', false, 'NCERT-XI, Pg. 165'),
    tf(ID, 26, 'The separated daughter chromatids in the anaphase are referred to as daughter chromosomes of the daughter nuclei.', true, 'NCERT-XI, Pg. 165'),
    tf(ID, 27, 'Identity of chromosome is lost as discrete elements during interphase.', false, 'NCERT-XI, Pg. 166'),
    tf(ID, 28, 'In mitotic cell division, two daughter nuclei are formed after telophase.', false, 'NCERT-XI, Pg. 166'),
    tf(ID, 29, 'Cell division gets completed at the end of M phase.', true, 'NCERT-XI, Pg. 166'),
    tf(ID, 30, 'The cell plate that is formed during cytokinesis in plant cells, represents the primary cell wall.', false, 'NCERT-XI, Pg. 166'),
    tf(ID, 31, 'Animals never show equational division in haploid cells.', false, 'NCERT-XI, Pg. 167'),
    tf(ID, 32, 'Meiosis involves one cycle of nuclear division and one cycle of cell division.', false, 'NCERT-XI, Pg. 167'),
    tf(ID, 33, 'Meiosis involves recombination between sister chromatids of homologous chromosomes.', false, 'NCERT-XI, Pg. 167'),
    tf(ID, 34, 'Prophase I is typically longer and more complex when compared to prophase of mitosis.', true, 'NCERT-XI, Pg. 168'),
    tf(ID, 35, 'Based on chromosomal behaviour, prophase I of meiosis has five phases.', true, 'NCERT-XI, Pg. 168'),
    tf(ID, 36, 'Chromosomes become visible during leptotene stage.', true, 'NCERT-XI, Pg. 168'),
    tf(ID, 37, 'The complex formed by a pair of synapsed homologous chromosomes is called a bivalent or a tetrad.', true, 'NCERT-XI, Pg. 168'),
    tf(ID, 38, 'Tetrads of chromosomes are more clearly visible in zygotene stage.', false, 'NCERT-XI, Pg. 168'),
    tf(ID, 39, 'Second stage of prophase I is long-lived as compared to third stage.', false, 'NCERT-XI, Pg. 168'),
    tf(ID, 40, 'Recombination nodules appear in pachytene stage.', true, 'NCERT-XI, Pg. 168'),
    tf(ID, 41, 'Crossing over that occurs during pachytene stage is the exchange of genetic material between homologous chromosomes.', true, 'NCERT-XI, Pg. 168'),
    tf(ID, 42, 'Homologous chromosomes remain linked at the site of crossing over by the end of pachytene.', true, 'NCERT-XI, Pg. 168'),
    tf(ID, 43, 'The X-shaped structure formed at the site of crossover between homologous chromosomes is called chiasmata.', true, 'NCERT-XI, Pg. 168'),
    tf(ID, 44, 'During diakinesis, chromosomes are fully condensed.', true, 'NCERT-XI, Pg. 168'),
    tf(ID, 45, 'Meiotic spindle is assembled to prepare the homologous chromosomes for separation during the last phase of prophase I.', true, 'NCERT-XI, Pg. 168'),
    tf(ID, 46, 'Dyad of cells are formed during telophase I of meiosis.', false, 'NCERT-XI, Pg. 169'),
    tf(ID, 47, 'Chromosomes reach the extremely extended stage during interkinesis.', false, 'NCERT-XI, Pg. 169'),
    tf(ID, 48, 'Prophase II is followed by interkinesis.', false, 'NCERT-XI, Pg. 169'),
    tf(ID, 49, 'Meiosis II does not initiate immediately after cytokinesis.', false, 'NCERT-XI, Pg. 169'),
    tf(ID, 50, 'During metaphase II, microtubules of the spindle get attached to the kinetochores of sister chromatids.', true, 'NCERT-XI, Pg. 169'),
    tf(ID, 51, 'Anaphase II begins with simultaneous splitting of the centromere of each chromosome.', true, 'NCERT-XI, Pg. 169'),
    tf(ID, 52, 'Sister chromatids move to opposite poles of the cell by contraction of microtubules attached to kinetochores.', false, 'NCERT-XI, Pg. 169'),
    tf(ID, 53, 'Cytokinesis that follows telophase II resulting in the formation of tetrad of cells.', true, 'NCERT-XI, Pg. 170'),
    tf(ID, 54, 'The process of meiosis, per se, paradoxically, results in the reduction of chromosome number by half.', true, 'NCERT-XI, Pg. 170'),
    tf(ID, 55, 'Most of the organelle duplication occurs during G₁ phase of cell cycle.', true, 'NCERT-XI, Pg. 171'),
    tf(ID, 56, 'S phase marks the phase of DNA replication and chromosome duplication.', true, 'NCERT-XI, Pg. 171'),
    tf(ID, 57, 'Chromosome number of the parent is conserved in the daughter cell because of meiosis.', false, 'NCERT-XI, Pg. 171'),
    tf(ID, 58, 'When two gametes fuse, the chromosome number is restored to the value in the offspring.', false, 'NCERT-XI, Pg. 171'),
    tf(ID, 59, 'Meiosis II has long prophase as compared to meiosis I.', false, 'NCERT-XI, Pg. 171'),
    tf(ID, 60, 'Meiosis II is identical to mitosis.', false, 'NCERT-XI, Pg. 171'),

    // SECTION-II : Assertion-Reason (10)
    ar(
      ID,
      1,
      'M phase is also known as equational division.',
      'In mitosis, number of chromosomes in the parent and the progeny cells is the same.',
      1
    ),
    ar(
      ID,
      2,
      'The chromosomes are spread through the cytoplasm of the cell in the metaphase.',
      'Complete disintegration of the nuclear envelope takes place in the metaphase.',
      1
    ),
    ar(
      ID,
      3,
      'It is essential for a cell to divide to restore the nucleo-cytoplasmic ratio.',
      'Cell growth disturbs the nucleo-cytoplasmic ratio.',
      1
    ),
    ar(
      ID,
      4,
      'Meiosis does not occur in haploid cells.',
      'Haploid cells do not form gametes.',
      3
    ),
    ar(
      ID,
      5,
      'During anaphase-I of meiosis, non-homologous chromosomes separate.',
      'There is splitting of centromere during anaphase-I.',
      4
    ),
    ar(
      ID,
      6,
      'In anaphase stage chromatids move to opposite poles.',
      'Anaphase is the shortest phase.',
      2
    ),
    ar(
      ID,
      7,
      'Detailed study of chromosome morphology is done at metaphase.',
      'At metaphase, chromosomes arrange at equatorial plate.',
      2
    ),
    ar(
      ID,
      8,
      'Meiosis introduces new combination of traits in the progeny.',
      'Meiosis involves crossing over.',
      1
    ),
    ar(
      ID,
      9,
      'Cell division does not occur in asexually reproducing cells.',
      'Cell division is always equational.',
      4
    ),
    ar(
      ID,
      10,
      'Meiosis induces new combination of traits in organisms.',
      'Crossing over occurs between sister chromatids of chromosome.',
      3
    ),

    // SECTION-III : Check Your Understanding (25)
    mcq(
      ID,
      1,
      'During vegetative growth in multicellular organisms, the number of daughter cells produced by each cell division is',
      ['Six', 'Two', 'Four', 'Eight'],
      2,
      'Mitotic cell division is required for the vegetative growth in organisms. Each mitotic division results two daughter cells.'
    ),
    mcq(
      ID,
      2,
      'At the onset of anaphase',
      [
        'Chromosomal material condenses',
        'Nucleolus, Golgi complex and ER reform',
        'Chromosomes move to spindle equator and get aligned',
        'Chromosomes arranged at metaphase plate split simultaneously',
      ],
      4,
      'During anaphase, chromatids begin their migration towards the two opposite poles as centromeres of chromosomes arranged at metaphase plate split simultaneously.'
    ),
    mcq(
      ID,
      3,
      'Which of the following stages of cell are considered to be a part of cell cycle?\n(a) G₀ stage\n(b) Post mitotic gap phase\n(c) Resting phase\n(d) Separation of cytoplasm\nThe correct ones are',
      ['Only (a), (b) and (d)', 'Only (b) and (d)', 'Only (b), (c) and (d)', 'All (a), (b), (c) and (d)'],
      4,
      'Interphase and M phase are the components of cell cycle. When the cell does not divide, it exits the G₁ phase and enter the G₀ stage of cell cycle.'
    ),
    mcq(
      ID,
      4,
      'The most dramatic period of the cell cycle does not involve',
      [
        'Duplication of centrioles',
        'Disintegration of nuclear envelope',
        'Decondensation of chromosomes',
        'Development of nuclear envelope',
      ],
      1,
      'Duplication of centrioles occurs during S phase of the interphase. The most dramatic phase of cell cycle is M phase.'
    ),
    mcq(
      ID,
      5,
      'In which of the following phases of cell cycle, both, the amount of DNA as well as number of chromosomes in a cell is said to be double as compared to G₁ phase of that cell?',
      ['Metaphase', 'G₂ phase', 'Anaphase', 'Prophase'],
      3,
      'The amount of DNA becomes double in S phase and number of chromosomes becomes double during anaphase.'
    ),
    mcq(
      ID,
      6,
      'The components of mitotic apparatus are\n(a) Kinetochores   (b) Centromeres   (c) Asters   (d) Spindle fibres\nChoose the correct ones.',
      ['(b) and (d)', '(c) and (d)', '(a) and (c)', '(b) and (c)'],
      2,
      'Two asters together with spindle fibres forms mitotic apparatus.'
    ),
    mcq(
      ID,
      7,
      'Read the following statements and select the correct option.\nStatement A: Mitosis is seen in both diploid and haploid cells.\nStatement B: Meiosis involves two sequential cycles of nuclear and cell division but only a single cycle of DNA replication.',
      [
        'Only statement A is correct',
        'Only statement B is correct',
        'Both statements are incorrect',
        'Both statements are correct',
      ],
      4,
      'Mitosis is an equational division and it is seen in diploid cells as well as in haploid cells of lower plants and in some social insects. Meiosis involves two sequential divisions with a single DNA replication.'
    ),
    mcq(
      ID,
      8,
      'During karyokinesis of mitosis phase, nuclear envelope is completely absent in',
      ['Anaphase and telophase', 'Prophase and telophase', 'Metaphase and anaphase', 'Metaphase only'],
      3,
      'Complete disintegration of nuclear envelope marks the start of metaphase and nuclear envelope reforms during telophase.'
    ),
    mcq(
      ID,
      9,
      'The structure that serves as site of attachment of spindle fibres is',
      [
        'Made up of histone proteins wrapped around by DNA',
        'A small disc shaped structure at the surface of centromere',
        'Terminal end of chromosome',
        'Present between two sister chromatids in centromere',
      ],
      2,
      'The kinetochore which is a small disk-shaped structure at the surface of centromere serves as the site of attachment of spindle fibres.'
    ),
    mcq(
      ID,
      10,
      'Unidentical chromatids of a chromosome move to opposite poles during',
      ['Anaphase II', 'Telophase', 'Mitotic anaphase', 'Anaphase I'],
      1,
      'During anaphase II centromere splits and unidentical chromatids that is due to crossing over separate.'
    ),
    mcq(
      ID,
      11,
      'Each centrosome radiates out microtubules called',
      ['Desmotubules', 'Asters', 'Centromeres', 'Spindle fibres'],
      2,
      'Each centrosome radiates out microtubules called asters.'
    ),
    mcq(
      ID,
      12,
      'If 22 chromosomes are present at G₁ phase of the cell cycle then, the number of chromosomes after G₂ phase will be',
      ['44', '22', '66', '11'],
      2,
      'The number of chromosomes remains the same during G₁, S and G₂ phase of cell cycle.'
    ),
    mcq(
      ID,
      13,
      'Spindle fibres begin to form during __(i)__ and attach to specific site of chromosomes during __(ii)__. Select the correct option to fill in the blanks (i) and (ii).',
      [
        '(i) Prophase, (ii) Metaphase',
        '(i) Anaphase, (ii) Telophase',
        '(i) Metaphase, (ii) Anaphase',
        '(i) Prophase, (ii) Anaphase',
      ],
      1,
      'Spindle fibres begin to form during prophase and they attach to the kinetochore of the chromosomes during metaphase.'
    ),
    mcq(
      ID,
      14,
      'What will be the DNA content at the end of S-phase of cell if its meiotic products have 8 pg of DNA in each cell?',
      ['8 pg', '16 pg', '4 pg', '32 pg'],
      4,
      'Meiotic II product = 8 pg → Meiotic I product = 16 pg → G₁ phase = 16 pg → S phase = 32 pg → G₂ phase = 32 pg.'
    ),
    mcq(
      ID,
      15,
      'Chromosomes of the future nuclei move away from the equatorial plate during anaphase of\n(a) Mitosis   (b) Meiosis I   (c) Meiosis II\nThe correct one(s) is/are',
      ['(b) only', '(a) and (b) only', 'All (a), (b) and (c)', '(a) and (c) only'],
      3,
      'Chromosomes of the future nuclei move away from the equatorial plate during the anaphase of both mitosis and meiosis.'
    ),
    mcq(
      ID,
      16,
      'The structure that functions as a simple precursor for the formation of new cell wall during cell division is',
      ['Lamella', 'Microtubule', 'Vesicles', 'Cell-plate'],
      4,
      'During cytokinesis in plant cells, the formation of new cell wall begins with the formation of a simple precursor, called the cell plate.'
    ),
    mcq(
      ID,
      17,
      'Find the odd one for G₁ phase.',
      [
        'Most of the cell organelles duplicate here',
        'Involves protein synthesis',
        'Centriole duplicates in cytoplasm',
        'RNA formation occurs',
      ],
      3,
      'Centriole duplicates in S-phase.'
    ),
    mcq(
      ID,
      18,
      'Mitosis or equational division in haploid cells is seen',
      [
        'Only in some lower plants',
        'Both in plants and animals',
        'In most of the animals',
        'Only in some higher plants',
      ],
      2,
      'Haploid cells in some lower plants and some social insects also divide mitotically.'
    ),
    mcq(
      ID,
      19,
      'Bivalents',
      [
        'Are formed in pachytene stage',
        'Are made up of two non-homologous chromosomes',
        'Are stabilized by synaptonemal complex',
        'Consists of two chromatids only',
      ],
      3,
      'Bivalents are formed in zygotene stage and consists of two homologous chromosomes and four chromatids, stabilized by synaptonemal complex.'
    ),
    mcq(
      ID,
      20,
      'Which process restores the diploid phase in life cycle of sexually reproducing organisms?',
      ['Fertilisation', 'Mitosis', 'Plasmogamy', 'Meiosis'],
      1,
      'In the life-cycle of sexually reproducing organisms, fertilisation restores the diploid phase.'
    ),
    mcq(
      ID,
      21,
      'The phase of cell division which is typically longer and more complex as compared to others is',
      ['Telophase of mitosis', 'Prophase of meiosis I', 'Prophase of mitosis', 'Prophase of meiosis II'],
      2,
      'Prophase of the first meiotic division is typically longer and more complex when compared to prophase of mitosis or meiosis II.'
    ),
    mcq(
      ID,
      22,
      'Under light microscope, we cannot see chromosomes in which of the following phases of cell division?',
      ['Leptotene', 'Anaphase', 'Diakinesis', 'Late telophase'],
      4,
      'The individual chromosomes can no longer be seen in late telophase.'
    ),
    mcq(
      ID,
      23,
      'Select the incorrect match from the following.',
      [
        'Recombinase — Do not function in nucleoplasm',
        'Crossing over — Enzyme-mediated process',
        'Diakinesis — Represents transition to metaphase',
        'Chiasmata — X-shaped structure',
      ],
      1,
      'Crossing over between non-sister chromatids of homologous chromosomes is mediated by enzyme recombinase. This process occurs in nucleus.'
    ),
    mcq(
      ID,
      24,
      'A process that is common to metaphases of mitosis, meiosis I as well as meiosis II is',
      [
        'Alignment of chromosome at equatorial plate',
        'Attachment of spindle fibres from centrioles to both of the kinetochores of each chromosome',
        'Separation of sister chromatids',
        'Exchange of genetic material between non-sister chromatids',
      ],
      1,
      'Chromosomes align at the equator during metaphase in both mitosis and meiosis.'
    ),
    mcq(
      ID,
      25,
      'The process that increases the genetic variability in the population of organisms from one generation to the next is',
      [
        'Synthesis of extra DNA during S phase of cell cycle',
        'Pairing of homologous chromosomes',
        'Recombination of genetic material during meiosis',
        'Changes in chromosomes after disintegration of nuclear membrane',
      ],
      3,
      'Meiosis provides a chance for the formation of new combinations of genetic material that brings genetic variability in the population of organisms from one generation to the next.'
    ),
  ],
};
