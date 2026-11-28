import { ChapterMeta } from '../../types/ncert';
import { ar, mcq, tf } from '../builders';

const ID = 'bot-ch6';

export const bot06: ChapterMeta = {
  id: ID,
  code: '6',
  title: 'Cell : The Unit of Life',
  shortTitle: 'Cell: Unit of Life',
  classLevel: 'Class XI',
  subject: 'botany',
  maxMarks: 360,
  questions: [
    // SECTION-I : NCERT Liners (50)
    tf(ID, 1, 'Anything less than a complete structure of a cell does not ensure independent living.', true, 'NCERT-XI, Pg. 125'),
    tf(ID, 2, 'Schleiden, a German botanist examined a large number of plants and observed that all plants are composed of different kinds of cells which form the tissues of the plant.', true, 'NCERT-XI, Pg. 125'),
    tf(ID, 3, 'Schwann, a british zoologist concluded, based on his studies on plant tissues that the presence of cell wall is a unique character of the plant cells.', true, 'NCERT-XI, Pg. 126'),
    tf(ID, 4, 'The cells of human cheek has a distinct cell wall as its outer boundary and just within it is the cell membrane.', false, 'NCERT-XI, Pg. 126'),
    tf(ID, 5, 'In both prokaryotic and eukaryotic cells, a semi fluid matrix called cytoplasm and nucleus occupies the volume of the cell.', false, 'NCERT-XI, Pg. 126'),
    tf(ID, 6, 'The cytoplasm is the main arena of cellular activities in both the plant and animal cells.', true, 'NCERT-XI, Pg. 126'),
    tf(ID, 7, 'Various chemical reactions occur in the cells to keep it in the living state.', true, 'NCERT-XI, Pg. 126'),
    tf(ID, 8, 'Ribosomes are membrane bound organelles found in both eukaryotic as well as prokaryotic cells.', false, 'NCERT-XI, Pg. 126'),
    tf(ID, 9, 'Within the prokaryotic cell, ribosomes are found not only in the cytoplasm but within some cell organelles.', false, 'NCERT-XI, Pg. 126'),
    tf(ID, 10, 'Mycoplasmas, the smallest cells are only 0.3 μm in length.', true, 'NCERT-XI, Pg. 126'),
    tf(ID, 11, 'Plasmid DNA is genomic DNA as they are small and circular.', false, 'NCERT-XI, Pg. 128'),
    tf(ID, 12, 'A specialised differentiated form of cell membrane called mesosome is the characteristic of prokaryotes.', true, 'NCERT-XI, Pg. 128'),
    tf(ID, 13, "The concept of 'Omnis cellula-e-cellula' regarding cell division was first proposed by Rudolf Virchow.", true, 'NCERT-XI, Pg. 126'),
    tf(ID, 14, 'Glycocalyx provides sticky character to the bacterial cell.', true, 'NCERT-XI, Pg. 128'),
    tf(ID, 15, 'Pili and fimbriae do not help in motility of bacterial cells but help to attach to the rocks.', false, 'NCERT-XI, Pg. 129'),
    tf(ID, 16, 'Gas vacuoles are found in blue green and purple and green photosynthetic bacteria.', true, 'NCERT-XI, Pg. 129'),
    tf(ID, 17, 'Inclusion bodies in prokaryotic cells are not bound by any membrane system and lie free in the cytoplasm.', true, 'NCERT-XI, Pg. 129'),
    tf(ID, 18, 'Plant cells are different from animal cells as they lack non membrane bound organelle called centrioles.', true, 'NCERT-XI, Pg. 129'),
    tf(ID, 19, 'Lipids are arranged in a bilayer with polar heads towards the inner side in the cell membrane.', false, 'NCERT-XI, Pg. 131'),
    tf(ID, 20, 'The plasma membrane consists mainly of phospholipids embedded in a protein bilayer.', false, 'NCERT-XI, Pg. 131'),
    tf(ID, 21, 'Cholesterol is not a constituent of cell membrane.', false, 'NCERT-XI, Pg. 131'),
    tf(ID, 22, 'In human beings, the membrane of the erythrocyte has approximately 52 percent protein and 40 per cent lipids.', true, 'NCERT-XI, Pg. 131'),
    tf(ID, 23, 'The cell wall of a young plant cell, the primary wall is capable of growth, which gradually diminishes as the cell matures and the secondary wall is formed on the inner side of the cell.', true, 'NCERT-XI, Pg. 132'),
    tf(ID, 24, 'The cell wall and middle lamella may be traversed by plasmodesmata which connect the cytoplasm of neighbouring cells.', true, 'NCERT-XI, Pg. 132'),
    tf(ID, 25, 'Endomembrane system includes cell organelles like endoplasmic reticulum, golgi complex, lysosomes and vacuoles because their functions are coordinated.', true, 'NCERT-XI, Pg. 133'),
    tf(ID, 26, 'Golgi apparatus is important site of formation of glycoproteins and glycolipids in prokaryotic cells.', false, 'NCERT-XI, Pg. 134'),
    tf(ID, 27, 'The golgi complex is present in highest number in secretory cells.', true, 'NCERT-XI, Pg. 134'),
    tf(ID, 28, 'In some prokaryotes like cyanobacteria, there are other membranous extensions into the cytoplasm called chromatophores which contain pigments.', true, 'NCERT-XI, Pg. 129'),
    tf(ID, 29, 'Lysosomes are formed by the process of packaging in the endoplasmic reticulum.', false, 'NCERT-XI, Pg. 134'),
    tf(ID, 30, 'Lysosome is involved in digesting biomolecules.', true, 'NCERT-XI, Pg. 134'),
    tf(ID, 31, 'The concentration of ions is significantly higher in the vacuole than in the cytoplasm.', true, 'NCERT-XI, Pg. 134'),
    tf(ID, 32, 'Outer membrane of mitochondria forms the discontinuous boundary of the organelle.', false, 'NCERT-XI, Pg. 135'),
    tf(ID, 33, 'Typically mitochondria is sausage shaped or cylindrical having a diameter of 0.2 to 1 μm and length 1.0 – 4.1 μm.', true, 'NCERT-XI, Pg. 134'),
    tf(ID, 34, 'Mitochondria are semi-autonomous organelles and they divide by fission.', true, 'NCERT-XI, Pg. 135'),
    tf(ID, 35, 'In the chromoplast fat soluble carotenoid pigments like carotene, xanthophylls and others are present.', true, 'NCERT-XI, Pg. 135'),
    tf(ID, 36, 'Amyloplasts store carbohydrates, elaioplasts store oils and fats whereas the aleuroplasts store proteins.', true, 'NCERT-XI, Pg. 136'),
    tf(ID, 37, 'The ribosomes of the chloroplasts are smaller (70S) than the cytoplasmic ribosomes (80S).', true, 'NCERT-XI, Pg. 136'),
    tf(ID, 38, 'Many ribosomes may associate with a single mRNA to form multiple copies of a polypeptide simultaneously. Such strings of ribosomes are termed as polysome.', true, 'NCERT-XI, Pg. 129'),
    tf(ID, 39, 'An elaborate network of filamentous proteinaceous structures consisting of microtubules, microfilaments and intermediate filaments present in the cytoplasm is collectively referred to as the cytoskeleton.', true, 'NCERT-XI, Pg. 136'),
    tf(ID, 40, 'Microtubules are the constituents of centrioles, spindle fibres and chromatin.', false, 'NCERT-XI, Pg. 137'),
    tf(ID, 41, 'The prokaryotic bacteria also possess flagella but these are structurally different from that of the eukaryotic flagella.', true, 'NCERT-XI, Pg. 137'),
    tf(ID, 42, 'The core of the cilium and flagellum is called the axoneme which contains nine doublets of radially arranged peripheral microtubules.', true, 'NCERT-XI, Pg. 137'),
    tf(ID, 43, 'Both cilia and flagella emerge from centriole like structure called basal bodies in prokaryotes.', false, 'NCERT-XI, Pg. 137'),
    tf(ID, 44, 'The centrioles form the basal body of cilia and flagella, and spindle fibres that give rise to spindle apparatus during cell division in animal cells.', true, 'NCERT-XI, Pg. 138'),
    tf(ID, 45, 'Non membranous nucleoplasmic structures in nucleus are the site for active synthesis of rRNA.', true, 'NCERT-XI, Pg. 138'),
    tf(ID, 46, 'Nuclear envelope is a derivative of SER.', false, 'NCERT-XI, Pg. 138'),
    tf(ID, 47, 'Nucleus is double membrane bound structure but nucleolus is single membrane bound.', false, 'NCERT-XI, Pg. 138'),
    tf(ID, 48, 'The shorter and longer arms are present only in metacentric and acrocentric chromosomes.', false, 'NCERT-XI, Pg. 139'),
    tf(ID, 49, 'Ribosomes are structures which can be seen within an organelle.', true, 'NCERT-XI, Pg. 136'),
    tf(ID, 50, 'The perinuclear space is a space in cytoplasm around the nucleus.', false, 'NCERT-XI, Pg. 138'),

    // SECTION-II : Assertion-Reason (20)
    ar(
      ID,
      1,
      'Eukaryotic cells have the ability to adopt a variety of shapes and carry out directed movements.',
      'There are three principal types of protein filaments- microfilaments, microtubules and intermediate filaments, which constitute the cytoskeleton.',
      1
    ),
    ar(
      ID,
      2,
      'Many membranous organelles are considered together as an endomembrane system.',
      'Ribosomes are not bounded by any membrane.',
      2
    ),
    ar(
      ID,
      3,
      'Mitochondria, chloroplasts and peroxisomes are not considered as the part of the endomembrane system.',
      'Functions of mitochondria, chloroplast and peroxisomes are not co-ordinated with ER, golgi complex, lysosomes and vacuoles.',
      1
    ),
    ar(
      ID,
      4,
      'The endoplasmic reticulum bearing ribosomes on their surface is called rough endoplasmic reticulum.',
      'ER divides the intracellular space of the cell into luminal and extra luminal compartments.',
      2
    ),
    ar(
      ID,
      5,
      'Concentration of ions is significantly higher in the vacuole than in the cytoplasm in a plant cell.',
      'In plants, the tonoplast facilitates the transport of a number of ions against concentration gradient into the vacuole.',
      1
    ),
    ar(
      ID,
      6,
      'Plastids impart specific colours to the plants.',
      'Plastids bear some specific pigments.',
      1
    ),
    ar(
      ID,
      7,
      'An eukaryotic cilium or flagellum is covered with plasma membrane.',
      'Both the cilium & flagellum emerge from centriole-like structure called the basal bodies.',
      2
    ),
    ar(
      ID,
      8,
      'Mesosome is a special membranous structure in bacteria.',
      'Mesosome helps in respiration.',
      2
    ),
    ar(
      ID,
      9,
      'Cell wall is generally absent in plant cell.',
      'Animal cells are rigid as covered by a cell wall.',
      4
    ),
    ar(
      ID,
      10,
      'Cell membrane shows fluid behaviour.',
      'Membrane is a mosaic of diverse lipids and proteins.',
      2
    ),
    ar(
      ID,
      11,
      'Mitochondria and chloroplasts are semi autonomous cell organelles.',
      'They both can make some of their own proteins.',
      1
    ),
    ar(
      ID,
      12,
      'Nucleus is the controlling centre of a cell.',
      'Pores in the nuclear envelope regulate the flow of materials in and out of the nucleus.',
      2
    ),
    ar(
      ID,
      13,
      'Mitochondria and chloroplasts have their own genome.',
      'Endoplasmic reticulum and Golgi body are the cell organelles which have their own DNA.',
      3
    ),
    ar(
      ID,
      14,
      'The matrix of mitochondria possess single circular DNA, 70S ribosomes and a few RNA molecules.',
      'Mitochondria are main sites of anaerobic respiration.',
      3
    ),
    ar(
      ID,
      15,
      'Cell wall gives shape to the plant cell, protect the cell and helps in cell to cell interactions.',
      'Cell wall is living rigid structure, an outer covering for the plasma membrane of fungi, animal and plants.',
      3
    ),
    ar(
      ID,
      16,
      'Plasmids are double-stranded extra-chromosomal DNA.',
      'Plasmids are possessed by eukaryotic cells.',
      3
    ),
    ar(
      ID,
      17,
      'Lysosomes help in the process of photorespiration.',
      'Lysosomes have alkaline enzymes.',
      4
    ),
    ar(
      ID,
      18,
      'The number of cells in a multicellular organism is inversely proportional to the size of body.',
      'All the cells in the biological world are of same size.',
      4
    ),
    ar(
      ID,
      19,
      'It is important that the organisms should have cell.',
      'A cell keeps its chemical composition steady within its boundary.',
      1
    ),
    ar(
      ID,
      20,
      'Mitochondria are called power houses of the cell.',
      'They produce cellular energy in the form of ATP.',
      1
    ),

    // SECTION-III : Check Your Understanding (20)
    mcq(
      ID,
      1,
      'Cell is considered as the fundamental structural and functional unit of all living organisms because',
      [
        'Metabolic reactions occur only inside the cell',
        'Anything less than a complete structure of a cell does not ensure independent living',
        'Cytoplasm is main arena of activities, which is present inside the cell',
        'There is no independent existence of unicelled prokaryotes as they have only single cell',
      ],
      2,
      'Anything less than a complete structure of a cell does not ensure independent living. Hence viruses are not considered as living.'
    ),
    mcq(
      ID,
      2,
      'The onion cell when observed under the microscope a distinct cell wall was seen as its outer boundary but not in a human cheek cell because former is a',
      ['Plant cell', 'Animal cell', 'Prokaryotic cell', 'Eukaryotic cell'],
      1,
      'Onion cell is a plant cell so it has cell wall as outermost boundary but human cheek cell is an animal cell it has cell membrane as outermost boundary.'
    ),
    mcq(
      ID,
      3,
      'The non-membrane bound cell organelle of prokaryotes is also found in eukaryotes that too with same sub-units. Its location in eukaryotes can be traced in/on\na. Chloroplast   b. Mitochondria\nc. Cytoplasm     d. Nucleus',
      ['Only a and b', 'Only b and c', 'c and d', 'a, b and c'],
      1,
      'In prokaryotes, 70S ribosomes are found. In eukaryotes both 70S and 80S ribosomes are found. 70S ribosomes in chloroplast and mitochondria and 80S in cytoplasm.'
    ),
    mcq(
      ID,
      4,
      'Chromatophores and mesosomes both are membranous extensions into the cytoplasm but still they differ from each other as former helps in __A__ and later in __B__. Fill the above blanks choosing the correct option.',
      [
        'A-Respiration, B-Photosynthesis',
        'A-Cell wall formation, B-DNA replication',
        'A-Photosynthesis, B-Respiration',
        'A-DNA replication, B-Secretion process',
      ],
      3,
      'In cyanobacteria chromatophores contain photosynthetic pigments. Mesosomes help in respiration, cell wall formation, secretion, DNA replication etc.'
    ),
    mcq(
      ID,
      5,
      'Match the column I with column II and choose the correct option.\na. Prokaryotic ribosome — (i) are inclusion bodies\nb. Fimbriae — (ii) have peptidoglycan cell wall\nc. Gas vacuoles — (iii) help the bacteria to attach to rock in streams\nd. Gram positive bacteria — (iv) found attached to the plasma membrane',
      [
        'a-(iii), b-(iv), c-(i), d-(ii)',
        'a-(i), b-(ii), c-(iv), d-(iii)',
        'a-(iv), b-(iii), c-(i), d-(ii)',
        'a-(iv), b-(iii), c-(ii), d-(i)',
      ],
      3,
      'Prokaryotic ribosomes are found attached to plasma membrane. Gram positive bacteria have thick peptidoglycan cell wall.'
    ),
    mcq(
      ID,
      6,
      'Select the incorrect match.',
      [
        'Algal cell — Cell wall',
        'Animal cell — Centrosome',
        'Higher plant cell — Centrioles',
        'Prokaryotic cell — Polysome',
      ],
      3,
      'Higher plant cells lack centrioles.'
    ),
    mcq(
      ID,
      7,
      'In the structure of plasma membrane, it is seen that hydrophobic tails are arranged towards inner side. This ensures that',
      [
        'Polar heads can be protected from aqueous environment',
        'Polar molecules can be transported through lipid bilayer',
        'Non polar tail of saturated hydrocarbons is protected from the aqueous environment',
        'Lipid soluble molecules can pass through tunnel proteins',
      ],
      3,
      'Polar heads are directed towards the cytoplasm and non polar tails towards the inner side. In this way polar heads face the aqueous environment and non polar tails are protected from aqueous environment.'
    ),
    mcq(
      ID,
      8,
      'Carrier proteins in the membrane facilitate the transport of water molecules because these molecules',
      [
        'Are polar hence cannot pass through the lipid bilayer',
        'Are so large that these cannot cross the lipid bilayer',
        'Are not required in the cytoplasm but only in the membrane',
        'May be lipid soluble but require tunnel proteins',
      ],
      1,
      'Polar molecules cannot diffuse inside the lipid bilayer except through protein transporters.'
    ),
    mcq(
      ID,
      9,
      'Which of the following groups cannot be differentiated on the basis of presence or absence of cell wall but can be differentiated on composition of cell wall?',
      ['Bacteria, Animals, Algae', 'Fungi, Animals, Algae', 'Plants, Animals, Prokaryotes', 'Fungi, Bacteria, Plants'],
      4,
      'Animals lack cell wall. Algal wall has cellulose, galactans, mannans, etc. Plant wall has cellulose, hemicellulose, etc. Fungal wall has chitin.'
    ),
    mcq(
      ID,
      10,
      'Endoplasmic reticulum, golgi complex, lysosomes and vacuoles constitute endomembrane system. Peroxisome is not a part of the system because',
      [
        'It is single membrane bound organelle',
        'Its functions are not coordinated with endomembrane system',
        'It is found very far from ER in the cytoplasm',
        'It receives proteins from ER and pass them to golgi apparatus',
      ],
      2,
      'Peroxisome is not considered as part of endomembrane system as its functions are not coordinated with cell organelles of endomembrane system.'
    ),
    mcq(
      ID,
      11,
      'RER is frequently observed in the cells actively involved in protein synthesis and secretion. The protein synthesized by ribosomes on RER are\na. Lysosomal enzymes\nb. Proteins destined for the ER\nc. Proteins destined for the golgi\nd. Proteins of cell membrane\ne. Protein to be secreted outside the cell',
      ['Only a and b', 'Only b and c', 'Only a, b and d', 'All a, b, c d and e'],
      4,
      'RER synthesizes proteins which are secreted outside the cell and for golgi, lysosomes, plasma membrane and ER itself.'
    ),
    mcq(
      ID,
      12,
      'The membrane bound cell organelles which are either involved in protein synthesis or its modifications are',
      ['ER and golgi', 'ER and ribosome', 'Golgi and lysosome', 'Mitochondria and ribosomes'],
      1,
      'ER and golgi synthesize and modify the proteins respectively.'
    ),
    mcq(
      ID,
      13,
      'Read the following statements about mitochondria and state true (T) or false (F) for them\na. Mitochondria are not easily visible under the microscope as they are about 500nm or 0.5 μm wide which are considered small to clearly see the shape under light microscope.\nb. The number of mitochondria remains same per cell as physiological activity of all the cells is same.',
      ['A-T, B-T', 'A-F, B-F', 'A-T, B-F', 'A-F, B-T'],
      3,
      'The number of mitochondria required per cell varies and depends upon physiology of each cell.'
    ),
    mcq(
      ID,
      14,
      'The inner compartment of mitochondria filled with dense homogeneous substance',
      [
        'Contains RNA and DNA',
        'Does not contain 70S ribosomes',
        'Has complex I to complex IV',
        'Has ATP synthase',
      ],
      1,
      'The inner compartment of mitochondria filled with dense homogenous substance is matrix. It contains RNA, DNA and 70S ribosomes.'
    ),
    mcq(
      ID,
      15,
      'Apart from chromoplasts, carotenoid pigments are also seen in chloroplast. There they',
      [
        'Are responsible for trapping light energy',
        'Impart color to plant parts only',
        'Can initiate photosynthesis',
        'Act as primary photosynthetic pigments',
      ],
      1,
      'Carotenoids are seen in both chloroplast and chromoplast. They trap light energy when present in chloroplast.'
    ),
    mcq(
      ID,
      16,
      'The cell structure/organelle which does not have codes for protein synthesis is',
      ['Chloroplast', 'Nucleus', 'Mitochondria', 'Lysosome'],
      4,
      'Lysosome does not have DNA. So it cannot code for any protein.'
    ),
    mcq(
      ID,
      17,
      'How many of the following structures have microtubules, the cytoskeleton?\na. Centrioles   b. Cilia   c. Basal body   d. Flagella   e. Spindle fibres',
      ['Two', 'Three', 'Four', 'Five'],
      4,
      'All of mentioned cell organelles or structures contain microtubules.'
    ),
    mcq(
      ID,
      18,
      'Select the incorrect match.',
      [
        'Hair like outgrowths of the cell membrane — Cilia and flagella',
        'Membraneless organelle — Centrosome',
        'Works like oars — Flagella',
        'Proteinaceous hub — Centriole',
      ],
      3,
      'Cilia work like oars. Flagella are larger than cilia.'
    ),
    mcq(
      ID,
      19,
      'Mark the incorrect option about chromosomes.',
      [
        'Contain DNA and histones but not RNA',
        'Contain primary constriction',
        'Are 23 pairs in diploid human cell',
        'Are condensed form of chromatin',
      ],
      1,
      'Chromosomes contain DNA, RNA and histone proteins.'
    ),
    mcq(
      ID,
      20,
      'A chromosome for which p and q arms do not exist and it is not found in humans. This chromosome is',
      ['Acrocentric', 'Metacentric', 'Sub-metacentric', 'Telocentric'],
      4,
      'Telocentric chromosome has centromere at terminal end. It is absent in humans.'
    ),
  ],
};
