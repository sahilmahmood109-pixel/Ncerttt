import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';

const ID = 'bot-ch16';

export const bot16: ChapterMeta = {
  id: ID,
  code: '16',
  title: 'Molecular Basis of Inheritance',
  shortTitle: 'Molecular Basis',
  classLevel: 'Class XII',
  subject: 'botany',
  maxMarks: 456,
  questions: [
    // SECTION-I : NCERT Liners (75)
    tf(ID, 1, 'RNA does not act as a genetic material. It mostly functions as a messenger.', false, 'NCERT-XII, Pg. 95'),
    tf(ID, 2, 'The length of DNA is usually defined as number of nucleotides present in it.', true, 'NCERT-XII, Pg. 96'),
    tf(ID, 3, 'Number of base pairs present in DNA is a characteristic of an organism.', true, 'NCERT-XII, Pg. 96'),
    tf(ID, 4, "A nitrogenous base is linked to the OH of 5' C pentose sugar through a N-glycosidic linkage to form a nucleoside.", false, 'NCERT-XII, Pg. 96'),
    tf(ID, 5, "Two nucleotides are linked through 1'-5' phosphodiester linkage to form a dinucleotide.", false, 'NCERT-XII, Pg. 96'),
    tf(ID, 6, 'The backbone of a polynucleotide chain is formed due to bases and phosphates.', false, 'NCERT-XII, Pg. 97'),
    tf(ID, 7, "In RNA, every nucleotide residue has an additional –OH group present at 3'-position in the ribose.", false, 'NCERT-XII, Pg. 97'),
    tf(ID, 8, 'Friedrich Meischer named the acidic substance present in nucleus as DNA and elucidated its structure.', false, 'NCERT-XII, Pg. 97'),
    tf(ID, 9, 'James Watson and Francis Crick, based on the X-ray diffraction data produced by Maurice Wilkins and Rosalind Franklin, proposed Double Helix model for the structure of DNA.', true, 'NCERT-XII, Pg. 97'),
    tf(ID, 10, 'The hallmarks of the proposition of Double Helix model for the structure of DNA was base pairing between the two strands of polynucleotide chains and the ratios between Adenine and Thymine and Guanine and Cytosine, i.e., equal to one.', true, 'NCERT-XII, Pg. 97'),
    tf(ID, 11, 'The two chains of DNA have parallel polarity.', false, 'NCERT-XII, Pg. 97'),
    tf(ID, 12, 'As a result that, a purine always comes opposite to a pyrimidine, generates approximately uniform distance between the two strands of the helix.', true, 'NCERT-XII, Pg. 97'),
    tf(ID, 13, 'Central dogma in molecular biology states that the genetic information flows from DNA to RNA and then to protein.', true, 'NCERT-XII, Pg. 98'),
    tf(ID, 14, 'In most viruses the flow of information is in reverse direction, that is, from RNA to DNA.', false, 'NCERT-XII, Pg. 99'),
    tf(ID, 15, 'In prokaryotes, such as E. coli, they do not have a defined nucleus and the DNA is scattered throughout the cell.', false, 'NCERT-XII, Pg. 99'),
    tf(ID, 16, 'The DNA in nucleoid is organised in large loops held by proteins.', true, 'NCERT-XII, Pg. 99'),
    tf(ID, 17, 'A protein acquires charge depending upon the abundance of amino acids residues with charged side chains.', true, 'NCERT-XII, Pg. 99'),
    tf(ID, 18, 'Both the amino acid residues, lysine and arginine, carry negative charges in their side chains.', false, 'NCERT-XII, Pg. 99'),
    tf(ID, 19, 'The negatively charged DNA is wrapped around the positively charged histone octamer to form a structure called nucleosome.', true, 'NCERT-XII, Pg. 99'),
    tf(ID, 20, 'A typical nucleosome contains 220 bp of DNA helix.', false, 'NCERT-XII, Pg. 99'),
    tf(ID, 21, 'The beads-on-string structure in chromatin is packaged to form chromatin fibers that are further coiled and condensed at metaphase stage of cell division to form chromosomes.', true, 'NCERT-XII, Pg. 99'),
    tf(ID, 22, 'Non-histone Chromosomal (NHC) proteins is not the component of chromosome in eukaryotes.', false, 'NCERT-XII, Pg. 99, 100'),
    tf(ID, 23, 'During the course of his experiment, Frederick Griffith found that the bacterium Streptococcus pneumonia had changed in physical form.', true, 'NCERT-XII, Pg. 100'),
    tf(ID, 24, 'In Frederick Griffith experiment, R strain, had enabled the S strain to synthesise a smooth polysaccharide coat.', false, 'NCERT-XII, Pg. 100'),
    tf(ID, 25, 'Oswald Avery, Colin MacLeod and Maclyn McCarty discovered that protein-digesting enzymes (proteases) and RNA-digesting enzymes (RNases) affect transformation.', false, 'NCERT-XII, Pg. 100'),
    tf(ID, 26, 'From Hershey-Chase experiment it became an established fact that DNA is the only genetic material without any exception.', false, 'NCERT-XII, Pg. 102'),
    tf(ID, 27, 'A genetic material must not provide the scope of any change.', false, 'NCERT-XII, Pg. 102'),
    tf(ID, 28, 'Both the nucleic acids (DNA and RNA) have the ability to direct their duplications.', true, 'NCERT-XII, Pg. 103'),
    tf(ID, 29, 'The two strands of DNA being complementary if separated by heating come together, when appropriate conditions are provided.', true, 'NCERT-XII, Pg. 103'),
    tf(ID, 30, 'Viruses having DNA genome and having longer life span mutate and evolve faster.', false, 'NCERT-XII, Pg. 103'),
    tf(ID, 31, 'For the transmission of genetic information, DNA is better material.', false, 'NCERT-XII, Pg. 104'),
    tf(ID, 32, 'RNA was the first genetic material.', true, 'NCERT-XII, Pg. 104'),
    tf(ID, 33, 'Essential life processes such as metabolism, translation, splicing, etc., evolved around DNA.', false, 'NCERT-XII, Pg. 104'),
    tf(ID, 34, 'That the DNA replicates semiconservatively was shown first in Escherichia coli.', true, 'NCERT-XII, Pg. 104'),
    tf(ID, 35, 'Experiments involving use of radioactive thymidine to detect distribution of newly synthesised DNA in the chromosomes was performed on Escherichia coli by Taylor and colleagues in 1958.', false, 'NCERT-XII, Pg. 105'),
    tf(ID, 36, 'The main enzyme for DNA replication is DNA-independent DNA polymerase, since it does not use DNA template to catalyse the polymerization.', false, 'NCERT-XII, Pg. 105'),
    tf(ID, 37, 'E. coli that has only 4.6 × 10⁶ bp, completes the process of replication within 18 minutes, that means the average rate of polymerisation has to be approximately 2000 bp per second.', true, 'NCERT-XII, Pg. 105'),
    tf(ID, 38, 'Deoxyribonucleoside triphosphates in addition to acting as substrates provide energy for polymerisation reaction during DNA replication.', true, 'NCERT-XII, Pg. 106'),
    tf(ID, 39, 'The DNA polymerases along with polymerization also initiate the process of replication.', false, 'NCERT-XII, Pg. 106'),
    tf(ID, 40, 'In transcription, only a segment of DNA and only one of the strands is copied into RNA.', true, 'NCERT-XII, Pg. 107'),
    tf(ID, 41, "The strand of DNA which has the polarity (3'→5') and the sequence same as RNA (except thymine at the place of uracil), is displaced during transcription.", false, 'NCERT-XII, Pg. 108'),
    tf(ID, 42, 'The strand of DNA which does not code for anything is referred to as coding strand.', true, 'NCERT-XII, Pg. 108'),
    tf(ID, 43, 'All the reference point while defining a transcription unit is made with template strand.', false, 'NCERT-XII, Pg. 108'),
    tf(ID, 44, "The promoter is said to be located towards 3'-end (upstream) of the coding strand of the structural gene.", false, 'NCERT-XII, Pg. 108'),
    tf(ID, 45, 'Presence of a promoter in a transcription unit does not define the template and coding strands.', false, 'NCERT-XII, Pg. 108'),
    tf(ID, 46, 'Even by switching the position of promoter with terminator, the definition of coding and template strands cannot be reversed.', false, 'NCERT-XII, Pg. 108'),
    tf(ID, 47, 'The DNA sequence coding for tRNA or rRNA molecule do not define a gene.', false, 'NCERT-XII, Pg. 109'),
    tf(ID, 48, 'A cistron as a segment of DNA codes for a polypeptide.', true, 'NCERT-XII, Pg. 109'),
    tf(ID, 49, 'The split-gene arrangement complicates the definition of a gene in terms of a DNA segment.', true, 'NCERT-XII, Pg. 109'),
    tf(ID, 50, 'Inheritance of a character is also affected by promoter and regulatory sequences of a structural gene.', true, 'NCERT-XII, Pg. 109'),
    tf(ID, 51, 'Even though regulatory sequences which do not code for any RNA or protein are loosely defined as regulatory genes.', true, 'NCERT-XII, Pg. 109'),
    tf(ID, 52, 'The only function of tRNA is to bind with amino acids during translation.', false, 'NCERT-XII, Pg. 109'),
    tf(ID, 53, 'RNA polymerase binds to promoter but cannot initiate transcription.', false, 'NCERT-XII, Pg. 109'),
    tf(ID, 54, 'RNA polymerase also facilitates opening of the helix and continues elongation.', true, 'NCERT-XII, Pg. 110'),
    tf(ID, 55, 'The RNA polymerase is only capable of catalysing the process of elongation.', true, 'NCERT-XII, Pg. 110'),
    tf(ID, 56, 'The transcription and translation processes are always coupled in bacteria.', false, 'NCERT-XII, Pg. 110'),
    tf(ID, 57, 'The split-gene arrangements represent an advanced feature of the genome.', false, 'NCERT-XII, Pg. 111'),
    tf(ID, 58, 'The presence of exons is reminiscent of antiquity, and the process of splicing represents the dominance of DNA-world.', false, 'NCERT-XII, Pg. 111'),
    tf(ID, 59, 'The chemical method developed by Har Gobind Khorana was instrumental in synthesising RNA molecules with defined combinations of bases.', true, 'NCERT-XII, Pg. 111'),
    tf(ID, 60, 'Severo Ochoa enzyme (polynucleotide phosphorylase) is helpful in polymerising RNA with defined sequences in a template independent manner.', true, 'NCERT-XII, Pg. 112'),
    tf(ID, 61, 'Without any exception, the genetic codes are universal.', false, 'NCERT-XII, Pg. 112'),
    tf(ID, 62, 'The secondary structure of tRNA looks like an inverted L.', false, 'NCERT-XII, Pg. 114'),
    tf(ID, 63, 'In the first phase of translation, amino acids are activated in the presence of ATP and linked to their cognate tRNA – a process commonly called as charging of tRNA or aminoacylation of tRNA.', true, 'NCERT-XII, Pg. 114'),
    tf(ID, 64, 'For initiation of translation, the ribosome binds to the mRNA at the start codon (AUG) that is recognised only by the initiator tRNA.', true, 'NCERT-XII, Pg. 115'),
    tf(ID, 65, 'In prokaryotes, control of the rate of transcriptional initiation is the predominant site for control of gene expression.', true, 'NCERT-XII, Pg. 116'),
    tf(ID, 66, 'The operator region is adjacent to the promoter elements in all operons and the sequences of the operator bind a repressor protein.', false, 'NCERT-XII, Pg. 116'),
    tf(ID, 67, 'There is no expression of lac operon in the cell if it is provided with carbon sources such as glucose and lactose.', false, 'NCERT-XII, Pg. 117'),
    tf(ID, 68, 'Regulation of lac operon by repressor is under control of positive regulation as well.', false, 'NCERT-XII, Pg. 117'),
    tf(ID, 69, 'One of the methods involved in sequencing the whole set of genome contains the coding sequence only, and later assigning different regions in the sequence with functions.', false, 'NCERT-XII, Pg. 119'),
    tf(ID, 70, 'During gene sequencing, the DNA fragments are sequenced using automated DNA sequencers and then these sequences are arranged based on non-overlapping regions present in them.', false, 'NCERT-XII, Pg. 119'),
    tf(ID, 71, 'The project for sequencing the human genome was completed in 2003. The sequence of chromosome 1 was completed only in May 2006.', true, 'NCERT-XII, Pg. 119'),
    tf(ID, 72, 'In the process of DNA fingerprinting, repetitive DNA are separated from bulk genomic DNA as different peaks during density gradient centrifugation. The bulk DNA forms a major peak and the other small peaks are referred to as satellite DNA.', true, 'NCERT-XII, Pg. 121'),
    tf(ID, 73, 'The sequences of satellite DNA show high degree of polymorphism and form the basis of genetic mapping of human genome as well as of DNA fingerprinting.', true, 'NCERT-XII, Pg. 121'),
    tf(ID, 74, 'If an inheritable mutation is observed in a population at high frequency, i.e., greater than 0.01, it is referred to as DNA polymorphism.', true, 'NCERT-XII, Pg. 121'),
    tf(ID, 75, 'After hybridisation with VNTR probe, the bands obtained by autoradiogram give a characteristic pattern for an individual DNA which differs from individual to individual even in the case of monozygotic twins.', false, 'NCERT-XII, Pg. 122'),

    // SECTION-II : Assertion-Reason (11)
    ar(
      ID,
      1,
      'Each strand from a DNA acts as a template for synthesis of a new strand.',
      'Two daughter DNA produced by replication are identical to the parental DNA molecule.',
      2
    ),
    ar(
      ID,
      2,
      'Beta-galactosidase synthesised by E. coli catalyses lactose.',
      'E. coli does not synthesise the enzyme permease if lactose is present in the medium.',
      3
    ),
    ar(
      ID,
      3,
      'Lactose is the substrate for the enzyme beta-galactosidase.',
      'Lactose regulates switching on and off of the operon and acts as inducer.',
      2
    ),
    ar(
      ID,
      4,
      'RNA is a reactive molecule and can also work as catalyst.',
      "2'OH group present at every nucleotide in RNA makes it labile and easily degradable.",
      1
    ),
    ar(
      ID,
      5,
      'DNA can directly code for the synthesis of protein.',
      'DNA needs no intermediates to express the characters.',
      4
    ),
    ar(
      ID,
      6,
      'If both strands of DNA act as a template, they would code for RNA molecule with different sequences.',
      'The sequence of amino acid coded by them in the proteins would be different.',
      2
    ),
    ar(
      ID,
      7,
      'If two RNA molecules are produced simultaneously, they would be complementary to each-other and form a double stranded RNA.',
      'The double stranded RNA would never prevent it from being translated into protein.',
      3
    ),
    ar(
      ID,
      8,
      'Structural gene in lac operon is polycistronic.',
      'Structural gene in lac operon is responsible for lactose metabolism.',
      2
    ),
    ar(
      ID,
      9,
      'Primary transcripts in eukaryotes are non-functional.',
      'Primary transcripts in eukaryotes have interrupted exons.',
      1
    ),
    ar(
      ID,
      10,
      'UAA functions as stop codon.',
      'UAA does not code for any amino acid.',
      1
    ),
    ar(
      ID,
      11,
      'Genetic codons are called degenerate.',
      'Some amino acids are coded by more than one codon.',
      1
    ),

    // SECTION-III : Check Your Understanding (28)
    mcq(
      ID,
      1,
      'In the experiments conducted by Griffith on Streptococcus pneumoniae, it is observed that',
      [
        'Mice infected with non-pathogenic strain become resistant to pathogenic stain',
        'Heat-killed pathogenic strain is responsible for making non-pathogenic to pathogenic ones',
        'Non-pathogenic strain when mixed with pathogenic strain, the latter is also converted into non-pathogenic',
        'Mutant strain of bacterium makes the mice mutant also',
      ],
      2,
      'In Griffith experiment, heat killed strain of pathogenic Streptococcus pneumoniae makes the non-pathogenic strain into pathogenic ones.'
    ),
    mcq(
      ID,
      2,
      'To determine DNA as genetic material, Hershey and Chase labelled',
      [
        'DNA with radioactive phosphorus',
        'Protein with P³²',
        'DNA with radioactive sulphur',
        'Protein with S³²',
      ],
      1,
      'To determine whether DNA or protein is genetic material, Hershey and Chase labelled DNA with radioactive phosphorus (³²P) and protein with radioactive sulphur (³⁵S).'
    ),
    mcq(
      ID,
      3,
      'How many nucleosomes are present in the nucleus of diploid eukaryotic cell which possess 6.6 × 10⁹ bp?',
      ['3.3 × 10⁷', '6.6 × 10⁶', '6.6 × 10⁸', '3.3 × 10⁹'],
      1,
      'One nucleosome has 200 bp. Therefore, (6.6 × 10⁹) / 200 = 3.3 × 10⁷ nucleosomes.'
    ),
    mcq(
      ID,
      4,
      'When the Escherichia coli growing in a medium containing ³⁵SO₄ are infected with T₂ bacteriophage, which of the following results would be observed?',
      [
        'Radioactivity will be observed in the supernatant',
        'The bacteriophage formed in the bacteria will not show radioactivity',
        'Radioactivity will be seen in the genetic material of the bacteria',
        'Radioactivity will be seen in the capsid of the newly formed bacteriophage',
      ],
      4,
      'Sulphur is the component of proteins. The capsid of the bacteriophage is formed within the bacteria by its translation machinery.'
    ),
    mcq(
      ID,
      5,
      'During DNA replication, Okazaki fragments are',
      [
        'Continuous strands',
        "Produced on template with polarity 3' → 5'",
        "Produced on template with polarity 5' → 3'",
        'Also called leading strand',
      ],
      3,
      "Okazaki fragments are discontinuously synthesized on template with polarity 5' → 3'. These form lagging strand."
    ),
    mcq(
      ID,
      6,
      'A primary transcript formed from a DNA segment has 13% of the bases as uracil. What percent of the bases in coding strand of DNA is 5-methyl uracil?',
      ['26%', '37%', '13%', '12%'],
      3,
      '5-methyl uracil is thymine. The primary transcript has the same base sequence as that of coding strand except at the place of uracil, there is thymine (13%).'
    ),
    mcq(
      ID,
      7,
      'Which of the following fragments of DNA (for reference only template strand is given) requires more energy for replication?',
      [
        "5' C G A T T A C G 3'",
        "5' A T A C C G A G 3'",
        "5' C C G G A C A G 3'",
        "5' A A T A A A G C 3'",
      ],
      3,
      'There are three hydrogen bonds between C and G of a dsDNA. More the number of C and G in the DNA, more amount of energy is required to separate the strands.'
    ),
    mcq(
      ID,
      8,
      'DNA replication is different in bacteria as compared to that of human cells because in the former',
      [
        'DNA has a single origin of replication',
        'Four types of deoxyribonucleotides are activated into triphosphate state',
        'Does not require unwinding of helix',
        'A single replication fork is formed',
      ],
      1,
      'Prokaryotes have single origin of replication whereas eukaryotes have several thousands origins of replication.'
    ),
    mcq(
      ID,
      9,
      'A bacterium that completes its duplication in 20 minutes and has light DNA is now growing in medium containing ¹⁵NH₄Cl as the only source of nitrogen. After 60 minutes, what percent of the progeny would produce next generation having hybrid DNA when transferred to normal medium?',
      ['25%', '100%', '50%', '75%'],
      2,
      'After 60 minutes, all the progeny of the bacteria will have strands containing ¹⁵N (either one or both). Therefore, 100% of the progeny will form hybrid DNA when transferred to normal medium.'
    ),
    mcq(
      ID,
      10,
      'Phosphodiester linkage in DNA',
      [
        'Joins adenine with ribose sugar',
        "Connects a phosphate group to OH of 5'C of a nucleoside",
        'Forms a nucleoside',
        'Forms a dinucleotide',
      ],
      4,
      'Phosphodiester linkage forms dinucleotide by joining two nucleotides.'
    ),
    mcq(
      ID,
      11,
      'In prokaryotes, the sigma subunit of RNA polymerase',
      [
        'Allows the polymerase to identify the different promoters',
        'Alter the rate of translation',
        'Allows the ribosomal subunits to attach the mRNA',
        'Can change the process of translation in different types of cells',
      ],
      1,
      'Sigma sub-unit of the RNA polymerase in prokaryotes allows the polymerase to recognize different promoters under certain environmental conditions.'
    ),
    mcq(
      ID,
      12,
      'How many phosphodiester bonds are present in genetic material of φ × 174 bacteriophage?',
      ['48501', '5385', '5384', '5386'],
      4,
      'φ × 174 bacteriophage has single stranded circular DNA with 5386 bases, hence 5386 phosphodiester bonds.'
    ),
    mcq(
      ID,
      13,
      'The synthesis of RNA that has the sequence of codes for polypeptide (i.e., a component of haemoglobin), is catalysed by',
      ['Primase', 'RNA polymerase III', 'RNA polymerase I', 'RNA polymerase II'],
      4,
      'mRNA has the sequence of codes for the polypeptide synthesis. The primary transcript of mRNA is transcribed by RNA polymerase II.'
    ),
    mcq(
      ID,
      14,
      'Which of the following statements is true regarding ribozyme?',
      [
        'It is a molecule that catalyses the association of two units of a ribosome',
        'It is an enzyme that synthesizes RNA',
        'It is a polymer of ribonucleotides',
        'It is an enzyme using RNA as substrate',
      ],
      3,
      'Ribozyme is an RNA (polymer of ribonucleotides) with enzymatic activity.'
    ),
    mcq(
      ID,
      15,
      'In eukaryotes, the RNA that has both unwanted base sequence alternated with useful base sequence is synthesized by',
      ['Sigma (σ) factor', 'RNA polymerase II', 'Rho (ρ) factor', 'RNA primase'],
      2,
      'RNA polymerase II synthesizes hnRNA or primary transcript in eukaryotes. It contains both unwanted base sequence (introns) alternated with useful base sequence (exons).'
    ),
    mcq(
      ID,
      16,
      'A transcription unit is 7000 nucleotides long. This unit may use __A__ nucleotides to make a polypeptide that can have __B__ amino acids. Select the correct option to fill in the blanks A and B.',
      ['A-3500, B-1750', 'A-7000, B-2330', 'A-2100, B-650', 'A-1400, B-500'],
      3,
      'An mRNA has many non-coding stretches of nucleotides and the codons are always triplet. Therefore, if there are n nucleotides used in coding, the maximum amino acids is approximately n/3 (2100 nucleotides can code for 650 amino acids).'
    ),
    mcq(
      ID,
      17,
      "How many different amino acids would be there in the polypeptide translated from the translation unit of given stretch of mRNA?\n3' - A U G A U U A C G G C G U A G U - 5'",
      ['Three', 'Two', 'Five', 'Four'],
      1,
      "The process of translation starts from 5' end of mRNA. Reading 5'→3': U G A U G C G G C A U U A G U A -> start codon AUG (Methionine), CGG (Arginine), CAU (Histidine), UAG (Stop codon). Hence 3 amino acids."
    ),
    mcq(
      ID,
      18,
      'Mutation in which of the following parts of a gene will impact most to the activity of a cell?',
      ['UTR before start codon', 'UTR after stop codon', 'Exon', 'Intron'],
      3,
      'Exons are the expressed sequence of a gene. Mutation in this part will impact most to the activity of a cell.'
    ),
    mcq(
      ID,
      19,
      'In reverse central dogma of molecular biology, the enzyme reverse transcriptase facilitates',
      [
        'Replication of DNA',
        'Synthesis of DNA over RNA template',
        'Translation of mRNA into proteins',
        'Synthesis of RNA from DNA',
      ],
      2,
      'Reverse central dogma is also called Teminism. During the process, reverse transcriptase facilitates synthesis of DNA over RNA template.'
    ),
    mcq(
      ID,
      20,
      'During post transcriptional modification of hnRNA the introns are removed by a complex substance. This complex has',
      ['RNA and protein', 'DNA and RNA', 'Ribozyme and protein', 'RNA polymerase and DNA polymerase'],
      1,
      'From hnRNA, introns are removed by small nuclear RNA and protein complex called small nuclear ribonucleoproteins or SnRNPs.'
    ),
    mcq(
      ID,
      21,
      "A particular triplet of bases in the coding strand of DNA is 3' A C T 5'. The anticodon on the tRNA that will bind to the mRNA correspond to this codon will be",
      ["5' U G A 3'", "5' U C A 3'", "5' A G U 3'", "5' A C U 3'"],
      1,
      "Coding strand: 3' A C T 5' → Template strand: 5' T G A 3' → mRNA: 3' A C U 5' (5' U C A 3') → tRNA anticodon: 5' U G A 3'."
    ),
    mcq(
      ID,
      22,
      'The structural genes in lac operon is responsible for all, except',
      [
        'Synthesis of repressor protein',
        'Formation of product that increases the permeability of the cell to β-galactosides',
        'Synthesis of enzyme that transfers acetyl group to β-galactosides',
        'Synthesis of enzyme that hydrolyses lactose',
      ],
      1,
      'Regulator gene (i gene) in lac operon codes for repressor protein.'
    ),
    mcq(
      ID,
      23,
      'Hydrogen bonds between two base pairs can be seen in\n(a) dsDNA   (b) mRNA   (c) tRNA   (d) ssDNA\nThe correct one(s) is/are',
      ['All (a), (b), (c) and (d)', '(a) only', '(a) and (c) only', '(a) and (d) only'],
      3,
      'Pairing between base pairs is seen in both tRNA and dsDNA.'
    ),
    mcq(
      ID,
      24,
      'The process of translation in a bacterium starts',
      [
        'Just after the recognition of promoter site',
        'Soon after the transcription begin',
        'After the adenylation is completed',
        'Soon after the removal of introns',
      ],
      2,
      'In bacteria, translation can begin much before the mRNA is fully transcribed.'
    ),
    mcq(
      ID,
      25,
      'How many genes are present in that chromosome of human being, the sequencing for which was completed in May 2006?',
      ['231', '2968', '4698', '112'],
      2,
      'Chromosome 1 in human being has most genes (2968). The sequence of this chromosome was completed in May 2006.'
    ),
    mcq(
      ID,
      26,
      'Polymerisation of amino acids to form a polypeptide requires all of the following, except',
      ['ATP', 'Polymerase', 'tRNA', 'GTP'],
      2,
      'Peptide bond formation during translation is catalysed by enzyme peptidyl transferase (23S rRNA ribozyme), not polymerase.'
    ),
    mcq(
      ID,
      27,
      'The sensitivity of the DNA fingerprinting technique has been increased by the use of',
      ['PCR', 'Electrophoresis', 'Blotting', 'SNPs'],
      1,
      'The sensitivity of the DNA fingerprinting technique has been increased by the use of PCR.'
    ),
    mcq(
      ID,
      28,
      'If there is mutation in the regulatory gene of lac operon as a result the codon UGA in repressor mRNA is converted to UAG, it would result',
      [
        'No synthesis of repressor protein',
        'No change in the normal function of lac operon',
        'The synthesis of abnormal repressor protein',
        'Irreversible binding of repressor to the promoter',
      ],
      2,
      'Both UGA and UAG are stop codons. Therefore, there would be no change in the normal function of lac operon as there will be the synthesis of normal repressor protein.'
    ),
  ],
};
