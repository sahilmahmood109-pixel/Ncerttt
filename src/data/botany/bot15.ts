import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';

const ID = 'bot-ch15';

export const bot15: ChapterMeta = {
  id: ID,
  code: '15',
  title: 'Principles of Inheritance and Variation',
  shortTitle: 'Inheritance & Variation',
  classLevel: 'Class XII',
  subject: 'botany',
  maxMarks: 400,
  questions: [
    // SECTION-I : NCERT Liners (60)
    tf(ID, 1, 'Inheritance is the process by which characters are passed on from parent to progeny; it is the basis of variation.', false, 'NCERT-XII, Pg. 69'),
    tf(ID, 2, 'Gregor Mendel, conducted hybridisation experiments on sweet peas for seven years (1856-1863) and proposed the laws of inheritance in living organisms.', false, 'NCERT-XII, Pg. 70'),
    tf(ID, 3, "During Mendel's investigations into inheritance patterns, it was for the first time that statistical analysis and mathematical logic were applied to problems in biology.", true, 'NCERT-XII, Pg. 70'),
    tf(ID, 4, 'Experiments conducted by Mendel had a small sampling size, which gave greater credibility to the data that he collected.', false, 'NCERT-XII, Pg. 70'),
    tf(ID, 5, 'A true-breeding line is one that, having undergone continuous cross-pollination, shows the stable trait inheritance and expression for several generations.', false, 'NCERT-XII, Pg. 70'),
    tf(ID, 6, 'Mendel selected 7 pairs of true-breeding pea plant varieties for the experiments.', true, 'NCERT-XII, Pg. 70'),
    tf(ID, 7, 'Terminal violet flowers in pea plants are due to dominant traits.', false, 'NCERT-XII, Pg. 71'),
    tf(ID, 8, 'In Mendelian monohybrid cross, the tall and dwarf traits in pea plants were identical to their parental type and did not show any blending.', true, 'NCERT-XII, Pg. 71'),
    tf(ID, 9, "Mendel called the thing as 'factors' that was being stably passed down, unchanged, from parent to offspring through the gametes, over successive generations.", true, 'NCERT-XII, Pg. 72'),
    tf(ID, 10, 'Genes which code only for a pair of contrasting traits are known as alleles.', false, 'NCERT-XII, Pg. 72'),
    tf(ID, 11, 'The alleles of the parental pair segregate from each other and only one allele is transmitted to a gamete.', true, 'NCERT-XII, Pg. 73'),
    tf(ID, 12, 'The segregation of alleles is a random process and so there is a 50 per cent chance of a gamete containing either allele, due to the process of crossing over.', false, 'NCERT-XII, Pg. 73'),
    tf(ID, 13, 'Punnett Square is an arithmetic representation to calculate the probability of all possible phenotypes of offspring in a genetic cross.', false, 'NCERT-XII, Pg. 73'),
    tf(ID, 14, 'It is not possible to know the genotypic composition regarding the trait showing dominant phenotype.', false, 'NCERT-XII, Pg. 74'),
    tf(ID, 15, 'In a typical test cross an organism showing a dominant phenotype is crossed with the recessive parent instead of self-crossing.', true, 'NCERT-XII, Pg. 74'),
    tf(ID, 16, 'Principles or Laws of Inheritance given by Mendel that are Law of Dominance, Law of Segregation and Law of Independent Assortment are based on his observations on monohybrid crosses.', false, 'NCERT-XII, Pg. 75'),
    tf(ID, 17, 'The inheritance of flower colour in snapdragon or Antirrhinum sp. is a good example to understand codominance.', false, 'NCERT-XII, Pg. 76'),
    tf(ID, 18, 'Theoretically, the modified allele can be responsible for production of the normal or no enzyme at all.', true, 'NCERT-XII, Pg. 76'),
    tf(ID, 19, 'The modified allele can never be equivalent to the unmodified allele.', false, 'NCERT-XII, Pg. 77'),
    tf(ID, 20, 'If an allele of a gene produces a non-functional enzyme or no enzyme, the phenotype/trait will only be dependent on the functioning of the modified allele.', false, 'NCERT-XII, Pg. 77'),
    tf(ID, 21, 'The modified allele is generally the recessive allele.', true, 'NCERT-XII, Pg. 77'),
    tf(ID, 22, 'In co-dominance the F1 resembles either of the two parents or is in-between.', false, 'NCERT-XII, Pg. 77'),
    tf(ID, 23, 'The gene (I) regarding blood group in human has three alleles Iᴬ, Iᴮ and i. The alleles Iᴬ and Iᴮ produce a slightly different form of the sugar while allele i does not produce any sugar.', true, 'NCERT-XII, Pg. 77'),
    tf(ID, 24, 'Multiple alleles can be found only when population studies are made.', true, 'NCERT-XII, Pg. 78'),
    tf(ID, 25, 'Incomplete dominance can also be seen in pea plant.', true, 'NCERT-XII, Pg. 78'),
    tf(ID, 26, 'Dominance is an autonomous feature of a gene or the product that it has information for.', false, 'NCERT-XII, Pg. 78'),
    tf(ID, 27, "According to the Mendel's Law of Independent Assortment 'when two pairs of traits are combined in a hybrid, segregation of one pair of characters is independent of the other pair of characters' even the responsible genes are on the same chromosome.", false, 'NCERT-XII, Pg. 80'),
    tf(ID, 28, "Mendel's approach of using mathematics to explain biological phenomena was unacceptable to many of the biologists of his time.", true, 'NCERT-XII, Pg. 81'),
    tf(ID, 29, 'Mendel had provided physical proof for the existence of factors or say what they were made of.', false, 'NCERT-XII, Pg. 81'),
    tf(ID, 30, "Walter Sutton and Theodore Boveri used chromosome movement to explain Mendel's laws.", true, 'NCERT-XII, Pg. 81'),
    tf(ID, 31, 'Sutton and Boveri argued that the pairing and separation of a pair of chromosomes would lead to the segregation of a pair of factors they carried.', true, 'NCERT-XII, Pg. 83'),
    tf(ID, 32, 'Drosophila melanogaster has a very few types of hereditary variations that can be seen with low power microscopes.', false, 'NCERT-XII, Pg. 83'),
    tf(ID, 33, 'Morgan carried out several monohybrid crosses in Drosophila to study genes that were sex-linked.', false, 'NCERT-XII, Pg. 83'),
    tf(ID, 34, 'Morgan coined the term linkage to describe the physical association of genes on a chromosome and the term recombination to describe the generation of parental gene combinations.', false, 'NCERT-XII, Pg. 83'),
    tf(ID, 35, 'Morgan found that in Drosophila, the genes w and y were very tightly linked and showed only 1.3 per cent recombination while genes w and m showed 37.2 per cent recombination.', true, 'NCERT-XII, Pg. 83'),
    tf(ID, 36, 'Today genetic maps are extensively used as a starting point in the sequencing of whole genomes.', true, 'NCERT-XII, Pg. 84'),
    tf(ID, 37, 'Traits such as heights and skin colour in human are generally controlled by three or more genes and are thus called as polygenic traits.', true, 'NCERT-XII, Pg. 85'),
    tf(ID, 38, 'The number of each type of alleles in the genotype related to the skin colour in human determines the darkness or lightness of the skin in an individual.', true, 'NCERT-XII, Pg. 85'),
    tf(ID, 39, 'The underlying mechanism of pleiotropy in most cases is the effect of different genes on metabolic pathways which contribute towards a particular phenotype.', false, 'NCERT-XII, Pg. 85'),
    tf(ID, 40, 'Phenotypic expression of phenylketonuria is characterised by mental retardation and a reduction in hair and skin pigmentation.', true, 'NCERT-XII, Pg. 85'),
    tf(ID, 41, 'Henking discovered the X chromosome in the somatic cells of many insects.', false, 'NCERT-XII, Pg. 85'),
    tf(ID, 42, 'XY or ZW type of sex determination is seen where male and female have different number of chromosomes.', false, 'NCERT-XII, Pg. 86'),
    tf(ID, 43, 'In both the cases, i.e., XO type and XY type of sex determination, males produce two different types of gametes.', true, 'NCERT-XII, Pg. 86'),
    tf(ID, 44, 'In honey bees, unfertilised egg develops as a worker bee by means of parthenogenesis.', false, 'NCERT-XII, Pg. 87'),
    tf(ID, 45, 'Male honey bees do not have father and thus cannot have sons, but have a grandfather and can have grandsons.', true, 'NCERT-XII, Pg. 87'),
    tf(ID, 46, 'Deletions and insertions of base pairs of DNA do not cause any frame-shift mutations.', false, 'NCERT-XII, Pg. 88'),
    tf(ID, 47, 'Both chemical and physical factors can induce mutations.', true, 'NCERT-XII, Pg. 88'),
    tf(ID, 48, 'Pedigree study provides a strong tool, which is utilised to trace the inheritance of a specific trait, abnormality or chromosomal disorders.', false, 'NCERT-XII, Pg. 88'),
    tf(ID, 49, 'By pedigree analysis one can easily understand whether the trait is linked to the sex chromosome or not.', true, 'NCERT-XII, Pg. 89'),
    tf(ID, 50, 'Myotonic dystrophy is an autosomal dominant trait.', true, 'NCERT-XII, Pg. 89'),
    tf(ID, 51, 'Red-green colour blindness occurs in about 0.4 per cent of males and about 8 per cent of females.', false, 'NCERT-XII, Pg. 89'),
    tf(ID, 52, 'A daughter will not normally be colour blind, unless her mother is a carrier and her father is colour blind.', true, 'NCERT-XII, Pg. 90'),
    tf(ID, 53, 'In haemophilia, a single protein that is a part of the cascade of proteins involved in the clotting of blood is affected.', true, 'NCERT-XII, Pg. 90'),
    tf(ID, 54, 'Sickle-cell anaemia is caused by the substitution of Valine by Glutamic acid at the sixth position of the beta globin chain of the haemoglobin molecule.', false, 'NCERT-XII, Pg. 90, 91'),
    tf(ID, 55, 'The mutant haemoglobin molecule in sickle-cell anaemia undergoes depolymerisation under low oxygen tension.', false, 'NCERT-XII, Pg. 91'),
    tf(ID, 56, 'Thalassemia is a blood disease transmitted from parents to the offspring when both the partners are unaffected carrier for the gene.', true, 'NCERT-XII, Pg. 91'),
    tf(ID, 57, 'The defect thalassemia can be due to either mutation or deletion which results in reduced rate of synthesis of one of the globin chains that make up haemoglobin.', true, 'NCERT-XII, Pg. 91'),
    tf(ID, 58, 'α Thalassemia is controlled by two closely linked genes present on chromosome 11, while β Thalassemia is controlled by a single gene HBB on chromosome 16.', false, 'NCERT-XII, Pg. 91'),
    tf(ID, 59, "Some of the features of Down's syndrome are congenital heart disease and retarded physical, psychomotor and mental development.", true, 'NCERT-XII, Pg. 92'),
    tf(ID, 60, "Individuals with Klinefelter's Syndrome are sterile as ovaries are rudimentary besides other features including lack of other secondary sexual characters.", false, 'NCERT-XII, Pg. 92'),

    // SECTION-II : Assertion-Reason (10)
    ar(
      ID,
      1,
      'In Mendelian experiments, phenotype of F₁ heterozygote is exactly like the dominant parent in appearance.',
      'In a pair of dissimilar factors, one dominates the other while other factor is recessive.',
      1
    ),
    ar(
      ID,
      2,
      'The original phenotype is due to dominant allele and the recessive phenotype is due to modified allele.',
      'The dominant allele produces functional enzyme and the modified alleles generally produce non-functional or no enzyme at all.',
      1
    ),
    ar(
      ID,
      3,
      'When Iᴬ and Iᴮ are present together, they both express their own types of sugars.',
      'Alleles Iᴬ and Iᴮ show incomplete dominance.',
      3
    ),
    ar(
      ID,
      4,
      'DNA is the carrier of genetic information.',
      'It is transmitted from one generation to the other without any change or alternation.',
      1
    ),
    ar(
      ID,
      5,
      'A recessive character that is not expressed in heterozygous condition can express when it becomes homozygous.',
      'Characters segregate during the formation of gametes.',
      2
    ),
    ar(
      ID,
      6,
      'Mendel when crossed pea plant with yellow coloured and round shaped seeds with green coloured and wrinkled shaped, he found that resulting progeny had yellow coloured and round shaped seeds.',
      'Yellow colour is dominant over green and round shape is dominant over wrinkled.',
      1
    ),
    ar(
      ID,
      7,
      'Externally it is not possible to distinguish between the pea plants with the genotypes TT or Tt regarding their heights.',
      'Due to the dominance of one trait over the other, 3/4th of the F₂ plants in Mendelian monohybrid cross were tall.',
      2
    ),
    ar(
      ID,
      8,
      'In each pregnancy there is always 50 percent probability of either a male or a female child.',
      'Genetic makeup of the sperm determines the sex of a child.',
      2
    ),
    ar(
      ID,
      9,
      "In Mendel's dihybrid cross, the F₁ hybrid produces gametes of four different genotypes, each with a frequency of 25% of the total gametes produced.",
      'Genes for the characters considered in Mendelian dihybrid cross are not linked and thus their segregation is independent of each other.',
      1
    ),
    ar(
      ID,
      10,
      'Regarding sickle-cell anaemia, heterozygous (HbᴬHbˢ) individuals appear unaffected but are carrier of the disorder.',
      'HbᴬHbˢ individual has sickle cell trait as there is 50% probability of transmission of the mutant gene to the progeny.',
      1
    ),

    // SECTION-III : Check Your Understanding (30)
    mcq(
      ID,
      1,
      'Statistical analysis and mathematical logic were applied to the problems in biology by\n(a) Thomas Hunt Morgan   (b) Gregor Mendel   (c) Alfred Sturtevant\nThe correct one(s) is/are',
      ['(b) and (c) only', 'All (a), (b) and (c)', '(b) only', '(a) and (b) only'],
      2,
      'For the first time Mendel applied statistical analysis and mathematical logic in biology. After him these were used by other scientists too.'
    ),
    mcq(
      ID,
      2,
      "In Mendel's dihybrid cross, by taking the characters seed shape and seed colour in pea plant, the phenotypic ratio in F₂ generation 9 : 3 : 3 : 1 is obtained. This is because",
      [
        'Genes for both the characters are located on the same chromosome and follow the law of dominance',
        'Alleles of seed shape and seed colour are present on the same locus of a pair of homologous chromosomes',
        'Genes for both the characters are present on different chromosomes and follow law of dominance',
        'Genes for seed shape and seed colour are present on the different loci of the same chromosome and follow the law of codominance',
      ],
      3,
      'The F₂ ratio 9 : 3 : 3 : 1 in a dihybrid cross would only be obtained if the genes for the two characters are located on different chromosomes and follow the law of dominance.'
    ),
    mcq(
      ID,
      3,
      'Which of the given is not related to aneuploidy?',
      [
        'Arise due to failure of segregation of chromatids during cell cycle',
        'There is increase in whole set of chromosomes',
        "Exemplified by Down's syndrome",
        'Involves gain or loss of one or a few chromosomes',
      ],
      2,
      'There is increase in whole set of chromosomes in polyploidy, not aneuploidy.'
    ),
    mcq(
      ID,
      4,
      'The traits related to pea plants considered by Mendel in his experiments, how many were related to pod?',
      ['Four', 'Six', 'Eight', 'Two'],
      1,
      'The traits related to pod shape are inflated and constricted and the traits related to pod colour are green and yellow (4 traits).'
    ),
    mcq(
      ID,
      5,
      'A pleiotropic gene',
      [
        'Express many traits that spread across a gradient',
        'Has more than two alleles',
        'Controls different characters',
        "Always follows Mendel's law of dominance",
      ],
      3,
      'Polygenes express many traits that spread across a gradient. The pleiotropic gene controls more than one character.'
    ),
    mcq(
      ID,
      6,
      'If a hybrid tall pea plant is selfed, what percent of F₁ individuals would be of true breeding line regarding the plant height?',
      ['50%', '12.5%', '100%', '25%'],
      1,
      'A true-breeding line is one that shows stable trait inheritance and expression for several generations. In pea plants, pure tall (TT) and dwarf (tt) traits are of pure line (50%).'
    ),
    mcq(
      ID,
      7,
      'The recombination frequency between genes A and B present on X chromosome is 17% while that of C and D is 13%. Select the correct option concluded from above given information.',
      [
        'Genes A and B are closely situated than genes C and D',
        'Genes A and B are completely linked',
        'Genes A and B must be present on one chromatid and C and D on its sister chromatid',
        'Genes A and B are distantly situated than genes C and D',
      ],
      4,
      'Recombination frequency is directly proportional to the distance between genes. Genes A and B have high recombination frequency so they will be distantly situated.'
    ),
    mcq(
      ID,
      8,
      'A colourblind male marries to a normal female and they have their first child as colourblind female. What will be the genotype of the father and mother respectively?',
      ['XᶜY, XX', 'XᶜY, XᶜX', 'XY, XᶜXᶜ', 'XY, XᶜX'],
      2,
      'To have colourblind daughter, the father should be colourblind (XᶜY) and mother should be either carrier (XᶜX) or colourblind.'
    ),
    mcq(
      ID,
      9,
      'Only half of the individuals obtained in Filial₁ progeny of pea plants produce violet flowers. Which of the following cannot be the correct conclusion regarding this character about parents?',
      [
        'One of the parents is homozygous and other is heterozygous',
        'One of the parents must had white flowers',
        'Cross between these parents will never produce pure violet flowered progeny',
        'Both the parents are heterozygous',
      ],
      4,
      'If both the parents are heterozygous for flower colour, 3/4th of the plants in F₁ generation would be violet flowered. It is a cross between violet coloured (Vv) and white coloured (vv) flower bearing plants (test cross).'
    ),
    mcq(
      ID,
      10,
      'In a test cross AaBb × aabb, all the progenies were like parents only. It means',
      [
        'Genes are distantly situated',
        'Genes A and B are completely linked',
        'Crossing over occurred during gamete formation',
        'Genes A and B are incompletely linked',
      ],
      2,
      'In completely linked genes condition test cross will produce only parental combination.'
    ),
    mcq(
      ID,
      11,
      'A haemophilic male',
      [
        'Can pass the disorder to daughters only',
        'Produces all the sperms with gene of haemophilia',
        'Can be a carrier for the disorder',
        'Inherit the haemophilia gene from his father only',
      ],
      1,
      'Haemophilia is an X-linked recessive disorder. So male cannot be a carrier. 50% sperms have genes for haemophilia and pass to daughters only.'
    ),
    mcq(
      ID,
      12,
      "There is a slight change in gene A and it becomes A', but this A' is still coding for the same trait as that of A. On the basis of this information select the correct statement.",
      [
        "A and A' are said to be identical genes",
        "A and A' both cannot be present in the same individual",
        "A and A' are said to be alleles",
        "A and A' cannot be present on the same locus of the chromosome",
      ],
      3,
      'Genes which code for a pair of contrasting traits are known as alleles. Modified allele can also produce trait as that of unmodified allele.'
    ),
    mcq(
      ID,
      13,
      'In a flowering plant species, there are only two characters for which contrasting traits are present in the population and these genes are on different chromosomes. If we randomly select a seed from a heap of seeds produced by dihybrid individuals of this population, what would be the probability that the plant produced by this seed would have one dominant and one recessive trait?',
      ['9/16', '3/8', '1/2', '1/4'],
      2,
      'In Mendelian dihybrid cross, out of 16 individuals, 6 show non-parental phenotypic combination (one dominant and one recessive). Therefore, the probability would be 6/16 = 3/8.'
    ),
    mcq(
      ID,
      14,
      'Test cross is required to know the actual genotype of all of the following phenotypic conditions, except',
      [
        'Axial flower position in Pisum',
        'Yellow pea seed colour',
        'Red flower colour in Antirrhinum',
        'Round pea seed shape',
      ],
      3,
      'Flower colour in Antirrhinum sp. does not follow the Mendelian law of dominance. In them the red colour of flower is due to only homozygous condition of alleles.'
    ),
    mcq(
      ID,
      15,
      'A father and his son, both have blood group O. Which blood group(s) is/are not possible in the siblings of that son?',
      ['AB', 'A and B', 'A only', 'B only'],
      1,
      'For the occurrence of blood group AB in children one of the parents should have allele Iᴬ and other should have Iᴮ.'
    ),
    mcq(
      ID,
      16,
      'If all the three alleles of the gene that controls the blood group in human follow the pattern of codominance, what would be the total number of phenotypes in the population?',
      ['Twelve', 'Six', 'Eight', 'Four'],
      2,
      'There would be six different genotypes for the three alleles in human population. In case of codominance, each genotype develops a specific phenotype.'
    ),
    mcq(
      ID,
      17,
      'A single gene exhibits multiple phenotypic expression. This statement is true for the genes responsible for\n(a) Seed shape in pea\n(b) Phenylketonuria in humans\n(c) Starch grain size in pea\nThe correct one(s) is/are',
      ['Only (a)', 'All (a), (b) and (c)', 'Only (b) and (c)', 'Only (b)'],
      2,
      'The gene that controls the starch grain size in pea, also controls the shape of seeds. Thus, this gene in pea plant and gene responsible for phenylketonuria, both show pleiotropy.'
    ),
    mcq(
      ID,
      18,
      'What percent of plants developed from wrinkled seeds obtained in F₂ generation of Mendelian dihybrid cross will produce only wrinkled-yellow seeds by selfing?',
      ['12.5 %', '33.33%', '6.25%', '25%'],
      4,
      'Out of four wrinkled seeds obtained in F₂ generation, only one (rrYY) which is pure wrinkled-yellow will produce only wrinkled-yellow seeds by selfing (1/4 = 25%).'
    ),
    mcq(
      ID,
      19,
      'Many of the genes, although they are linked get separated in the coming generations. This is due to',
      [
        'Independent assortment of chromosomes',
        'Occurrence of two or more alleles of a gene',
        'Crossing over during reduction division',
        'Their presence on the same locus of the sister chromatids',
      ],
      3,
      'Linked genes get separated in meiosis during pachytene stage due to crossing over.'
    ),
    mcq(
      ID,
      20,
      'If we want to choose a species for experimental verification of chromosomal theory of inheritance, then to which of the following features would we focus that must be present in this species?\n(a) It can be grown in laboratory.\n(b) It should have large number of chromosomes.\n(c) It should produce large number of progenies in a single mating.\n(d) Male and female individuals can be easily distinguishable.\n(e) It should also be reproduce through asexual means.\nThe correct ones are',
      ['(b), (d) and (e)', '(b), (c) and (d)', '(a), (c) and (d)', '(a), (b), (c) and (d)'],
      3,
      'Less number of chromosomes helps to identify the specific ones w.r.t. characters. Sexual reproduction is required to study the inheritance of characters.'
    ),
    mcq(
      ID,
      21,
      'On the basis of the results obtained in the experiments conducted by Morgan on Drosophila, all of the following conclusions are said to be correct, except',
      [
        'Genes for eye colour and body colour are present on the same chromosome but gene for wing size on different chromosome',
        'Genes for eye colour and body colour, both are present on the same chromosome',
        'There is no gene that controls the wing size is present on Y chromosome',
        '50% sperms in Drosophila do not have the genes for eye colour, body colour and wing size',
      ],
      1,
      'Genes for eye colour, body colour and wing size, all are present on the X-chromosome.'
    ),
    mcq(
      ID,
      22,
      'Assuming that three genes A, B and C control the skin colour in human being, which of the following couples may have the children with darkest skin colour?',
      ['AabbCC × aaBbCc', 'AaBBCC × aabbcc', 'AaBbcc × AabbCc', 'aaBbCc × AaBbCc'],
      4,
      'Skin colour in human controlled by three genes would be quantitative. More the number of dominant alleles, darker will be the skin colour. The couple aaBbCc × AaBbCc can have a child with genotype AaBBCC (five dominant alleles).'
    ),
    mcq(
      ID,
      23,
      'Male and female individuals in which of the following organisms do not have the same number of chromosomes?\n(a) Human   (b) Grasshopper   (c) Honey bee   (d) Drosophila',
      ['(a) and (d)', '(b) and (c)', '(b) and (d)', '(c) only'],
      2,
      'In grasshoppers, male has only one sex chromosome and in honey bees male is haploid and female is diploid.'
    ),
    mcq(
      ID,
      24,
      "A segment of DNA is as follows: 5' – TAACGTGGATCT – 3'. Which of the following is the result of frame shift mutation?",
      [
        "5' – TAACGTCCATCT – 3'",
        "5' – TAACCATCT – 3'",
        "5' – TAAGTGGATCTC – 3'",
        "5' – TAAGGTGGATCT – 3'",
      ],
      3,
      'Deletion or insertion of one or more (but not in the multiple of three) bases from or in a nucleotide chain results frame-shift mutation.'
    ),
    mcq(
      ID,
      25,
      'Which amongst the following pedigree charts best represents the inheritance of traits such as Myotonic dystrophy? [Here, shaded symbols represent the affected ones.]',
      ['Pedigree (1)', 'Pedigree (2)', 'Pedigree (3)', 'Pedigree (4)'],
      3,
      'Myotonic dystrophy is a dominant autosomal trait. This trait is inherited in the children only if both or any one of the parents shows the trait.',
      'bot15_s3_25'
    ),
    mcq(
      ID,
      26,
      'α Thalassemia is controlled by two closely linked genes HBA1 and HBA2. In a man suffering from this disorder both the genes are mutated, but during the process of spermatogenesis normal condition in one of the genes HBA2 is restored. If this sperm fertilises an egg having mutated HBA1 gene then which of the following statements regarding the resulting child would be true?',
      [
        'This child either male or female will not show any symptom of the trait',
        'The child will show the trait only if he is a male',
        'This child will show mild symptom of the trait regardless of the gender',
        'The child will show the trait only if she is a female',
      ],
      3,
      'Thalassemia is related to autosomal genes and it is a quantitative problem of synthesising globin molecule. Since, the child in the given case will have two mutated alleles out of the four, he/she will show mild symptom of the disorder.'
    ),
    mcq(
      ID,
      27,
      'A son to be colourblind',
      [
        'Must have colourblind father',
        'Must have normal mother and carrier father',
        'Must have unaffected parents',
        'Can have a carrier mother and normal father',
      ],
      4,
      'Female transfers genes for colour blindness to her son. Thus to be a colourblind son, the mother should be at least carrier.'
    ),
    mcq(
      ID,
      28,
      'A heterozygous female for sickle cell anaemia (Hbᴬ Hbˢ)',
      [
        'Transmits the trait to her sons only',
        'Has 50% probability of transmission of the mutant gene to the progeny',
        'Is considered diseased and dies before maturity',
        'Is normal and does not pass the trait for sickle cell anaemia to her progeny',
      ],
      2,
      'Sickle cell anaemia being autosomal recessive trait, can be transmitted from any of the parents to both their daughters and sons with 50% probability.'
    ),
    mcq(
      ID,
      29,
      'Recombination frequency',
      [
        'Is directly proportional to the distance between the genes',
        'Is not useful to prepare the genetic maps',
        'Of closely situated genes is very high',
        'Is directly proportional to linkage',
      ],
      1,
      'Recombination frequency is used to prepare genetic maps and is directly proportional to distance between genes. Recombination frequency of closely situated genes is low.'
    ),
    mcq(
      ID,
      30,
      "In the given pedigree, find out the genotype which is not possible for individual 'F'?",
      ['Aa', 'XᶜX', 'AA', 'XʰX'],
      3,
      "Given pedigree is applicable for both X-linked recessive disorder and autosomal recessive disorder. The individual 'F' can be carrier for X linked recessive disorder (XᶜX or XʰX) as well as autosomal recessive disorder (Aa), so AA is not possible.",
      'bot15_s3_30'
    ),
  ],
};
