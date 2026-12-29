export type BioVaultPart = 'examples' | 'years' | 'scientists' | 'shapes-sizes';
export type BioVaultClass = 11 | 12 | 'both';
export type BioVaultSubpart = 'sizes' | 'shapes';

export interface BioVaultFactPair {
  label?: string;
  value: string;
}

export interface BioVaultEntry {
  id: string;
  order: number;
  part: BioVaultPart;
  subpart?: BioVaultSubpart;
  classLevel: BioVaultClass;
  chapterRef: string;
  /** Primary prompt shown on front (Topic, Year, Scientist, or Structure) */
  prompt: string;
  /** Secondary subtitle/hint shown above or beside prompt */
  promptMeta?: string;
  /** Full NCERT answer text */
  answer: string;
  /** Parsed granular sub-facts (when answer contains multiple semicolon-separated items) */
  facts?: BioVaultFactPair[];
}

export const BIO_VAULT_PDF_URL =
  '/assets/aistudio/NCERT_Biology_Master_Revision_Compendium_1a49f4bb.pdf';

interface RawExample {
  classLevel: 11 | 12;
  chapterRef: string;
  topic: string;
  examples: string;
}

interface RawYear {
  year: string;
  chapterRef: string;
  significance: string;
}

interface RawScientist {
  scientist: string;
  chapterRef: string;
  contribution: string;
}

interface RawShapeSize {
  subpart: BioVaultSubpart;
  structure: string;
  chapterRef: string;
  detail: string;
}

function inferClassLevel(chapterRef: string): BioVaultClass {
  const has11 = /\bXI\b/.test(chapterRef);
  const has12 = /\bXII\b/.test(chapterRef);
  if (has11 && has12) return 'both';
  if (has12) return 12;
  return 11;
}

function parseSemicolonFacts(text: string): BioVaultFactPair[] | undefined {
  // Split on semicolons that are NOT inside parentheses
  const segments: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(') depth++;
    else if (ch === ')' && depth > 0) depth--;
    else if (ch === ';' && depth === 0) {
      const part = text.slice(start, i).trim();
      if (part) segments.push(part);
      start = i + 1;
    }
  }
  const tail = text.slice(start).trim();
  if (tail) segments.push(tail);

  if (segments.length < 2) return undefined;

  return segments.map((seg) => {
    // Match leading "Label: value" where colon is not inside parens
    let pDepth = 0;
    let colonIdx = -1;
    for (let i = 0; i < seg.length; i++) {
      if (seg[i] === '(') pDepth++;
      else if (seg[i] === ')' && pDepth > 0) pDepth--;
      else if (seg[i] === ':' && pDepth === 0) {
        colonIdx = i;
        break;
      }
    }
    if (colonIdx > 1 && colonIdx < 48) {
      const label = seg.slice(0, colonIdx).trim();
      const value = seg.slice(colonIdx + 1).trim();
      if (label && value) {
        return { label, value };
      }
    }
    return { value: seg };
  });
}

// ============================================================================
// PART 1: COMPLETE CHAPTER-WISE BIOLOGICAL EXAMPLES (140 entries)
// ============================================================================
const RAW_EXAMPLES: RawExample[] = [
  // Class XI — Ch 1: The Living World
  {
    classLevel: 11,
    chapterRef: 'XI-Ch1: The Living World',
    topic: 'Taxonomic categories (Man)',
    examples:
      'Homo sapiens (Species: sapiens, Genus: Homo, Family: Hominidae, Order: Primata, Class: Mammalia, Phylum: Chordata)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch1: The Living World',
    topic: 'Taxonomic categories (Housefly)',
    examples:
      'Musca domestica (Family: Muscidae, Order: Diptera, Class: Insecta, Phylum: Arthropoda)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch1: The Living World',
    topic: 'Taxonomic categories (Mango)',
    examples:
      'Mangifera indica (Family: Anacardiaceae, Order: Sapindales, Class: Dicotyledonae, Division: Angiospermae)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch1: The Living World',
    topic: 'Taxonomic categories (Wheat)',
    examples:
      'Triticum aestivum (Family: Poaceae, Order: Poales, Class: Monocotyledonae, Division: Angiospermae)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch1: The Living World',
    topic: 'Same genus examples',
    examples:
      'Panthera: P. leo (lion), P. pardus (leopard), P. tigris (tiger); Solanum: potato, brinjal; Felis: cats',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch1: The Living World',
    topic: 'Family & Order examples',
    examples:
      'Solanaceae (Solanum, Petunia, Datura); Felidae (Panthera, Felis); Canidae (dogs); Polymoniales (Convolvulaceae, Solanaceae); Carnivora (Felidae, Canidae)',
  },

  // Class XI — Ch 2: Biological Classification
  {
    classLevel: 11,
    chapterRef: 'XI-Ch2: Biological Classification',
    topic: 'Archaebacteria',
    examples:
      'Halophiles (extreme salty areas), Thermoacidophiles (hot springs), Methanogens (marshy areas & ruminant gut: cows, buffaloes)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch2: Biological Classification',
    topic: 'Cyanobacteria (N2-fixing heterocysts)',
    examples: 'Nostoc, Anabaena',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch2: Biological Classification',
    topic: 'Bacterial diseases',
    examples: 'Cholera, typhoid, tetanus, citrus canker',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch2: Biological Classification',
    topic: 'Protista — Chrysophytes & Dinoflagellates',
    examples:
      'Diatoms and desmids (golden algae); Red dinoflagellates: Gonyaulax (red tides)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch2: Biological Classification',
    topic: 'Protista — Euglenoids & Protozoans',
    examples:
      'Euglena; Amoeboid: Amoeba, Entamoeba (parasite); Flagellated: Trypanosoma (sleeping sickness); Ciliated: Paramoecium; Sporozoan: Plasmodium (malaria)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch2: Biological Classification',
    topic: 'Fungi — General & Useful',
    examples:
      'Yeast (unicellular; bread, beer), Penicillium (antibiotics), Puccinia (wheat rust), Toadstools, Mushrooms',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch2: Biological Classification',
    topic: 'Fungi — Phycomycetes',
    examples: 'Mucor, Rhizopus (bread mould), Albugo (parasitic on mustard)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch2: Biological Classification',
    topic: 'Fungi — Ascomycetes (Sac-fungi)',
    examples:
      'Penicillium, Saccharomyces (yeast), Aspergillus, Claviceps, Neurospora (biochemical/genetic work), Morels and truffles (edible delicacies)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch2: Biological Classification',
    topic: 'Fungi — Basidiomycetes',
    examples:
      'Agaricus (mushroom), Ustilago (smut), Puccinia (rust fungus), Bracket fungi, Puffballs',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch2: Biological Classification',
    topic: 'Fungi — Deuteromycetes (Imperfect)',
    examples: 'Alternaria, Colletotrichum, Trichoderma',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch2: Biological Classification',
    topic: 'Insectivorous & Parasitic Plants',
    examples: 'Bladderwort, Venus fly trap (insectivorous); Cuscuta (parasite)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch2: Biological Classification',
    topic: 'Viruses, Viroids & Prions',
    examples:
      'Tobacco Mosaic Virus (TMV), Bacteriophage; Viral diseases: mumps, small pox, herpes, influenza, AIDS; Viroids: Potato spindle tuber disease; Prions: BSE (mad cow disease), Cr–Jacob disease (CJD)',
  },

  // Class XI — Ch 3: Plant Kingdom
  {
    classLevel: 11,
    chapterRef: 'XI-Ch3: Plant Kingdom',
    topic: 'Algae — Gamete types',
    examples:
      'Isogamous flagellated: Ulothrix; Isogamous non-flagellated: Spirogyra; Anisogamous: Eudorina; Oogamous: Volvox, Fucus',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch3: Plant Kingdom',
    topic: 'Algae — Commercial products',
    examples:
      'Hydrocolloids: Algin (brown algae), Carrageen (red algae); Agar: Gelidium, Gracilaria; Food: Porphyra, Laminaria, Sargassum; Protein supplement: Chlorella',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch3: Plant Kingdom',
    topic: 'Chlorophyceae (Green algae)',
    examples: 'Chlamydomonas, Volvox, Ulothrix, Spirogyra, Chara',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch3: Plant Kingdom',
    topic: 'Phaeophyceae (Brown algae)',
    examples:
      'Ectocarpus, Dictyota, Laminaria, Sargassum, Fucus; Kelps (massive marine forms)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch3: Plant Kingdom',
    topic: 'Rhodophyceae (Red algae)',
    examples: 'Polysiphonia, Porphyra, Gracilaria, Gelidium',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch3: Plant Kingdom',
    topic: 'Bryophytes — Liverworts & Mosses',
    examples:
      'Liverwort: Marchantia; Mosses: Funaria, Polytrichum, Sphagnum (peat moss, packing material)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch3: Plant Kingdom',
    topic: 'Pteridophytes',
    examples:
      'Psilopsida: Psilotum; Lycopsida: Selaginella, Lycopodium; Sphenopsida: Equisetum; Pteropsida: Dryopteris, Pteris, Adiantum; Heterosporous: Selaginella, Salvinia; Strobili/cones: Selaginella, Equisetum',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch3: Plant Kingdom',
    topic: 'Gymnosperms',
    examples:
      'Sequoia (giant redwood), Pinus (mycorrhiza, monoecious), Cycas (coralloid roots with N2-fixing cyanobacteria, pinnate leaves, dioecious), Cedrus, Ginkgo',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch3: Plant Kingdom',
    topic: 'Angiosperms',
    examples: 'Smallest: Wolffia; Tallest: Eucalyptus (over 100 m)',
  },

  // Class XI — Ch 4: Animal Kingdom
  {
    classLevel: 11,
    chapterRef: 'XI-Ch4: Animal Kingdom',
    topic: 'Porifera (Sponges)',
    examples: 'Sycon (Scypha), Spongilla (Fresh water sponge), Euspongia (Bath sponge)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch4: Animal Kingdom',
    topic: 'Coelenterata (Cnidaria)',
    examples:
      'Physalia (Portuguese man-of-war), Adamsia (Sea anemone), Pennatula (Sea-pen), Gorgonia (Sea-fan), Meandrina (Brain coral), Hydra, Aurelia (Jelly fish), Obelia (metagenesis)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch4: Animal Kingdom',
    topic: 'Ctenophora',
    examples: 'Pleurobrachia, Ctenoplana',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch4: Animal Kingdom',
    topic: 'Platyhelminthes (Flatworms)',
    examples: 'Taenia (Tapeworm), Fasciola (Liver fluke), Planaria (high regeneration)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch4: Animal Kingdom',
    topic: 'Aschelminthes (Roundworms)',
    examples: 'Ascaris (Roundworm), Wuchereria (Filaria worm), Ancylostoma (Hookworm)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch4: Animal Kingdom',
    topic: 'Annelida',
    examples:
      'Nereis (dioecious, parapodia), Pheretima (Earthworm), Hirudinaria (Blood sucking leech)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch4: Animal Kingdom',
    topic: 'Arthropoda',
    examples:
      'Economically important: Apis (Honey bee), Bombyx (Silkworm), Laccifer (Lac insect); Vectors: Anopheles, Culex, Aedes; Gregarious pest: Locusta (Locust); Living fossil: Limulus (King crab); Others: Butterfly, Scorpion, Prawn',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch4: Animal Kingdom',
    topic: 'Mollusca',
    examples:
      'Pila (Apple snail), Pinctada (Pearl oyster), Sepia (Cuttlefish), Loligo (Squid), Octopus (Devil fish), Aplysia (Sea-hare), Dentalium (Tusk shell), Chaetopleura (Chiton)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch4: Animal Kingdom',
    topic: 'Echinodermata',
    examples:
      'Asterias (Star fish), Echinus (Sea urchin), Antedon (Sea lily), Cucumaria (Sea cucumber), Ophiura (Brittle star)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch4: Animal Kingdom',
    topic: 'Hemichordata & Protochordata',
    examples:
      'Hemichordata: Balanoglossus, Saccoglossus; Urochordata: Ascidia, Salpa, Doliolum; Cephalochordata: Branchiostoma (Amphioxus / Lancelet)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch4: Animal Kingdom',
    topic: 'Cyclostomata & Chondrichthyes',
    examples:
      'Cyclostomata: Petromyzon (Lamprey), Myxine (Hagfish); Chondrichthyes: Scoliodon (Dog fish), Pristis (Saw fish), Carcharodon (Great white shark), Trygon (Sting ray — poison sting), Torpedo (electric organs)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch4: Animal Kingdom',
    topic: 'Osteichthyes (Bony fishes)',
    examples:
      'Marine: Exocoetus (Flying fish), Hippocampus (Sea horse); Freshwater: Labeo (Rohu), Catla (Katla), Clarias (Magur); Aquarium: Betta (Fighting fish), Pterophyllum (Angel fish)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch4: Animal Kingdom',
    topic: 'Amphibia & Reptilia',
    examples:
      'Amphibia: Bufo (Toad), Rana (Frog), Hyla (Tree frog), Salamandra (Salamander), Ichthyophis (Limbless amphibia); Reptilia: Chelone (Turtle), Testudo (Tortoise), Chameleon, Calotes, Crocodilus, Alligator, Hemidactylus; Poisonous snakes: Naja (Cobra), Bangarus (Krait), Vipera (Viper)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch4: Animal Kingdom',
    topic: 'Aves (Birds)',
    examples:
      'Corvus (Crow), Columba (Pigeon), Psittacula (Parrot), Struthio (Ostrich — flightless), Pavo (Peacock), Aptenodytes (Penguin), Neophron (Vulture)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch4: Animal Kingdom',
    topic: 'Mammalia',
    examples:
      'Oviparous: Ornithorhynchus (Platypus); Viviparous: Macropus (Kangaroo), Pteropus (Flying fox), Camelus, Macaca, Rattus, Canis, Felis, Elephas, Equus, Delphinus (Common dolphin), Balaenoptera (Blue whale), Panthera tigris, Panthera leo',
  },

  // Class XI — Ch 5: Morphology of Flowering Plants
  {
    classLevel: 11,
    chapterRef: 'XI-Ch5: Morphology of Flowering Plants',
    topic: 'Root Systems',
    examples:
      'Tap root: Mustard; Fibrous root: Wheat (monocots); Adventitious root: Grass, Monstera, Banyan tree',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch5: Morphology of Flowering Plants',
    topic: 'Leaf Types & Phyllotaxy',
    examples:
      'Pinnately compound: Neem; Palmately compound: Silk cotton; Alternate: China rose, mustard, sun flower; Opposite: Calotropis, guava; Whorled: Alstonia',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch5: Morphology of Flowering Plants',
    topic: 'Flower Symmetry & Ovary Position',
    examples:
      'Actinomorphic: Mustard, datura, chilli; Zygomorphic: Pea, gulmohur, bean, Cassia; Asymmetric: Canna; Hypogynous (superior): Mustard, china rose, brinjal; Perigynous (half-inferior): Plum, rose, peach; Epigynous (inferior): Guava, cucumber, ray florets of sunflower',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch5: Morphology of Flowering Plants',
    topic: 'Aestivation',
    examples:
      "Valvate: Calotropis; Twisted: China rose, lady's finger, cotton; Imbricate: Cassia, gulmohur; Vexillary (papilionaceous): Pea, bean",
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch5: Morphology of Flowering Plants',
    topic: 'Androecium & Gynoecium',
    examples:
      'Epipetalous: Brinjal; Epiphyllous: Lily; Monoadelphous: China rose; Diadelphous: Pea; Polyadelphous: Citrus; Variation in filament length: Salvia, mustard; Apocarpous: Lotus, rose; Syncarpous: Mustard, tomato',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch5: Morphology of Flowering Plants',
    topic: 'Placentation',
    examples:
      'Marginal: Pea; Axile: China rose, tomato, lemon; Parietal: Mustard, Argemone (false septum); Free central: Dianthus, Primrose; Basal: Sunflower, marigold',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch5: Morphology of Flowering Plants',
    topic: 'Fruits & Seeds',
    examples:
      'Drupe: Mango, coconut; Endospermous (albuminous) seeds: Castor, maize, orchids (non-endospermous monocot); Non-endospermous dicots: Bean, gram, pea',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch5: Morphology of Flowering Plants',
    topic: 'Family Solanaceae',
    examples:
      'Food: Tomato, brinjal, potato (Solanum tuberosum); Spice: Chilli; Medicine: Belladonna, ashwagandha; Fumigatory: Tobacco; Ornamentals: Petunia; Example plant: Solanum nigrum (makoi)',
  },

  // Class XI — Ch 6–7: Plant Anatomy & Frog
  {
    classLevel: 11,
    chapterRef: 'XI-Ch6: Anatomy of Flowering Plants',
    topic: 'Plant Anatomy (Ch 6)',
    examples:
      'Dumb-bell guard cells: Grasses; Bean-shaped guard cells: Dicots; Conjoint closed vascular bundles: Monocots; Conjoint open: Dicots; Radial: Roots; Isobilateral leaf: Monocot (grasses with bulliform cells); Dorsiventral leaf: Dicot',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch7: Structural Organisation in Animals',
    topic: 'Animal Structural Organisation (Ch 7)',
    examples:
      'Common Indian frog: Rana tigrina (poikilotherm, aestivation in summer, hibernation in winter)',
  },

  // Class XI — Ch 8: Cell: The Unit of Life
  {
    classLevel: 11,
    chapterRef: 'XI-Ch8: Cell: The Unit of Life',
    topic: 'Prokaryotes & Plastids',
    examples:
      'Prokaryotes: Bacteria, blue-green algae, mycoplasma, PPLO; Amyloplasts (starch): Potato; Elaioplasts (oils/fats); Aleuroplasts (proteins); Chloroplast count: 1/cell in Chlamydomonas, 20–40/cell in mesophyll',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch8: Cell: The Unit of Life',
    topic: 'Cell Membrane & Vacuoles',
    examples:
      'Human erythrocyte membrane: ~52% protein, 40% lipids; Contractile vacuole: Amoeba (osmoregulation & excretion); Food vacuoles: Protists',
  },

  // Class XI — Ch 9: Biomolecules
  {
    classLevel: 11,
    chapterRef: 'XI-Ch9: Biomolecules',
    topic: 'Amino Acids & Lipids',
    examples:
      'Simple amino acids: Glycine, Alanine, Serine; Acidic: Glutamic acid; Basic: Lysine; Neutral: Valine; Aromatic: Tyrosine, phenylalanine, tryptophan; Fatty acids: Palmitic acid (16C), Arachidonic acid (20C); Phospholipid: Lecithin',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch9: Biomolecules',
    topic: 'Secondary Metabolites (Table 9.3)',
    examples:
      'Pigments: Carotenoids, Anthocyanins; Alkaloids: Morphine, Codeine; Terpenoides: Monoterpenes, Diterpenes; Essential oils: Lemon grass oil; Toxins: Abrin, Ricin; Lectins: Concanavalin A; Drugs: Vinblastin, curcumin; Polymeric substances: Rubber, gums, cellulose',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch9: Biomolecules',
    topic: 'Proteins & Polysaccharides',
    examples:
      'Collagen (most abundant animal protein), RuBisCO (most abundant protein in biosphere), Trypsin, Insulin, Antibody, GLUT-4; Homopolymers: Cellulose, Starch, Glycogen, Inulin (fructose polymer), Chitin (exoskeleton of arthropods)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch9: Biomolecules',
    topic: 'Enzyme Cofactors & Inhibition',
    examples:
      'Prosthetic group: Haem (peroxidase & catalase); Coenzymes: NAD, NADP (contain niacin); Metal ion: Zinc (carboxypeptidase); Competitive inhibitor: Malonate inhibiting succinic dehydrogenase',
  },

  // Class XI — Ch 10–13: Cell Cycle & Plant Physiology
  {
    classLevel: 11,
    chapterRef: 'XI-Ch10: Cell Cycle & Cell Division',
    topic: 'Cell Cycle (Ch 10)',
    examples:
      'Syncytium: Liquid endosperm in coconut; Yeast cell cycle: ~90 min; Human cell cycle: ~24 hours; Quiescent stage (G0): Heart cells',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch11: Photosynthesis in Higher Plants',
    topic: 'Photosynthesis (Ch 11)',
    examples:
      "C4 plants: Maize, sorghum, sugarcane; Purple & green sulphur bacteria (H2S donor); Cladophora (Engelmann's experiment)",
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch12: Respiration in Plants',
    topic: 'Respiration (Ch 12)',
    examples:
      'RQ values: Carbohydrates = 1.0, Tripalmitin (fat) = 0.7, Proteins = 0.9; Fermentation: Yeast (ethanol + CO2), Muscle cells (lactic acid)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch13: Plant Growth & Development',
    topic: 'Plant Growth & PGRs (Ch 13)',
    examples:
      'Plasticity (heterophylly): Cotton, coriander, larkspur (developmental); Buttercup (environmental); Auxins: IAA, IBA (natural), NAA, 2,4-D (synthetic — dicot weed killer); Gibberellins: GA3 (malting, sugarcane stem, grapes, apple, bolting in beet/cabbages); Cytokinins: Kinetin, Zeatin (corn-kernels, coconut milk); Ethylene: Ethephon (tomatoes, apples, cucumber female flowers, pineapple flowering); ABA: Stress hormone',
  },

  // Class XI — Ch 14–19: Human Physiology
  {
    classLevel: 11,
    chapterRef: 'XI-Ch14: Breathing & Exchange of Gases',
    topic: 'Respiration (Ch 14)',
    examples:
      'Cutaneous: Earthworms, frogs; Tracheal: Insects; Branchial (gills): Aquatic arthropods, molluscs, fishes; Pulmonary: Reptiles, birds, mammals; Disorders: Asthma, Emphysema, Occupational Respiratory Disorders',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch15: Body Fluids & Circulation',
    topic: 'Circulation (Ch 15)',
    examples:
      'Open: Arthropods, molluscs; Closed: Annelids, chordates; 2-chambered heart: Fishes; 3-chambered: Amphibians, reptiles (except crocodiles); 4-chambered: Crocodiles, birds, mammals; Disorders: Hypertension, CAD, Angina, Heart failure',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch16: Excretory Products & Elimination',
    topic: 'Excretion (Ch 16)',
    examples:
      'Ammonotelic: Bony fishes, aquatic amphibians, aquatic insects; Ureotelic: Mammals, terrestrial amphibians, marine fishes; Uricotelic: Reptiles, birds, land snails, insects; Protonephridia (flame cells): Platyhelminthes (Planaria), rotifers, some annelids, Amphioxus; Nephridia: Earthworms; Malpighian tubules: Cockroaches (insects); Antennal/green glands: Prawns (crustaceans)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch17: Locomotion & Movement',
    topic: 'Locomotion & Joints (Ch 17)',
    examples:
      'Amoeboid: Macrophages, leucocytes; Ciliary: Trachea, female reproductive tract; Fibrous joints: Skull sutures; Cartilaginous: Adjacent vertebrae; Synovial: Ball & socket (humerus–pectoral girdle), Hinge (knee), Pivot (atlas–axis), Gliding (carpals), Saddle (carpal & metacarpal of thumb); Disorders: Myasthenia gravis, Muscular dystrophy, Tetany, Arthritis, Osteoporosis, Gout',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch18–19: Neural & Chemical Coordination',
    topic: 'Neural & Endocrine (Ch 18–19)',
    examples:
      "Unipolar neuron: Embryonic stage; Bipolar: Retina of eye; Multipolar: Cerebral cortex; Peptide hormones: Insulin, glucagon, pituitary & hypothalamic hormones; Steroids: Cortisol, testosterone, estradiol, progesterone; Iodothyronines: Thyroid hormones; Amino-acid derivative: Epinephrine; Endocrine disorders: Gigantism, Dwarfism, Acromegaly, Diabetes insipidus, Goitre, Cretinism, Exophthalmic goitre (Graves' disease), Addison's disease, Diabetes mellitus",
  },

  // Class XII — Ch 1: Sexual Reproduction in Flowering Plants
  {
    classLevel: 12,
    chapterRef: 'XII-Ch1: Sexual Reproduction in Flowering Plants',
    topic: 'Gynoecium & Ovule Number',
    examples:
      'Multicarpellary syncarpous: Papaver; Multicarpellary apocarpous: Michelia; Single ovule: Wheat, paddy, mango; Many ovules: Papaya, water melon, orchids',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch1: Sexual Reproduction in Flowering Plants',
    topic: 'Pollen Allergy & Viability',
    examples:
      'Pollen allergy: Parthenium (carrot grass); 30 min viability: Rice, wheat; Months viability: Rosaceae, Leguminosae, Solanaceae',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch1: Sexual Reproduction in Flowering Plants',
    topic: 'Pollination',
    examples:
      'Chasmogamous & cleistogamous flowers: Viola (common pansy), Oxalis, Commelina; Wind: Grasses, corn cob; Water: Vallisneria, Hydrilla (freshwater), Zostera (marine seagrass); Water hyacinth & water lily: Pollinated by insects/wind (not water); Mutualism: Amorphophallus (tallest flower, 6 ft), Yucca & moth',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch1: Sexual Reproduction in Flowering Plants',
    topic: 'Seeds, Fruits & Apomixis',
    examples:
      'Perisperm (persistent nucellus): Black pepper, beet; Non-albuminous: Pea, groundnut; Albuminous: Wheat, maize, barley, castor; False fruits: Apple, strawberry, cashew; Parthenocarpic fruit: Banana; Oldest viable seeds: Lupinus arcticus (10,000 yrs), Phoenix dactylifera (2,000 yrs); Apomixis: Asteraceae, grasses; Polyembryony: Citrus, Mango',
  },

  // Class XII — Ch 3: Reproductive Health
  {
    classLevel: 12,
    chapterRef: 'XII-Ch3: Reproductive Health',
    topic: 'Contraceptive Methods',
    examples:
      'Natural: Periodic abstinence, Coitus interruptus, Lactational amenorrhoea; Barriers: Condoms (Nirodh), Diaphragms, Cervical caps, Vaults; Non-medicated IUD: Lippes loop; Copper-releasing IUDs: CuT, Cu7, Multiload 375; Hormone-releasing IUDs: Progestasert, LNG-20; Oral pills: Saheli (non-steroidal, once-a-week, CDRI Lucknow); Sterilisation: Vasectomy, Tubectomy',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch3: Reproductive Health',
    topic: 'STIs & ART',
    examples:
      'STIs: Gonorrhoea, syphilis, genital herpes, chlamydiasis, genital warts, trichomoniasis, hepatitis-B, HIV/AIDS (curable except Hepatitis-B, genital herpes, HIV); ART: IVF-ET (ZIFT, IUT), GIFT, ICSI, AI / IUI',
  },

  // Class XII — Ch 5: Molecular Basis of Inheritance
  {
    classLevel: 12,
    chapterRef: 'XII-Ch5: Molecular Basis of Inheritance',
    topic: 'Genetic Material & Genome Sizes',
    examples:
      'RNA viruses: TMV, QB bacteriophage; DNA phages/organisms: phi x 174 (5386 nucleotides), Bacteriophage lambda (48502 bp), E. coli (4.6 x 10^6 bp), Haploid human DNA (3.3 x 10^9 bp)',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch5: Molecular Basis of Inheritance',
    topic: 'Key Experimental Organisms',
    examples:
      'Transformation: Streptococcus pneumoniae (R & S strains in mice); Hershey–Chase: T2 bacteriophage & E. coli; Semi-conservative replication: E. coli (Meselson & Stahl), Vicia faba (Taylor); Lac operon: E. coli; HGP non-human models: Bacteria, yeast, Caenorhabditis elegans, Drosophila, rice, Arabidopsis',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch5: Molecular Basis of Inheritance',
    topic: 'Codons & Gene Facts',
    examples:
      'Dual function codon: AUG (Methionine + Initiator); Stop codons: UAA, UAG, UGA; Largest known human gene: Dystrophin (2.4 million bases); Most genes: Chromosome 1 (2968); Fewest genes: Y chromosome (231)',
  },

  // Class XII — Ch 7: Human Health and Disease
  {
    classLevel: 12,
    chapterRef: 'XII-Ch7: Human Health and Disease',
    topic: 'Bacterial & Viral Diseases',
    examples:
      'Typhoid: Salmonella typhi (Widal test); Pneumonia: Streptococcus pneumoniae, Haemophilus influenzae; Common cold: Rhinoviruses; Dengue & Chikungunya: Aedes mosquito; AIDS: HIV (retrovirus)',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch7: Human Health and Disease',
    topic: 'Protozoan, Helminth & Fungal Diseases',
    examples:
      'Malaria: Plasmodium vivax, P. malaria, P. falciparum (malignant); Amoebiasis: Entamoeba histolytica; Ascariasis: Ascaris; Filariasis/Elephantiasis: Wuchereria bancrofti, W. malayi; Ringworms: Microsporum, Trichophyton, Epidermophyton',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch7: Human Health and Disease',
    topic: 'Immunity, Vaccines & Cancer',
    examples:
      "Recombinant vaccine: Hepatitis B (from yeast); Primary lymphoid organs: Bone marrow, thymus; Secondary: Spleen, lymph nodes, tonsils, Peyer's patches, appendix; Biopsies/Imaging: CT, MRI; Biological response modifier: Alpha-interferon",
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch7: Human Health and Disease',
    topic: 'Drugs & Abuse',
    examples:
      'Opioids: Heroin/Smack (Papaver somniferum); Cannabinoids: Marijuana, hashish, charas, ganja (Cannabis sativa); Coca alkaloid: Cocaine/coke/crack (Erythroxylum coca); Hallucinogens: Atropa belladona, Datura; Sedatives/stimulants: Barbiturates, amphetamines, benzodiazepines, LSD',
  },

  // Class XII — Ch 8: Microbes in Human Welfare
  {
    classLevel: 12,
    chapterRef: 'XII-Ch8: Microbes in Human Welfare',
    topic: 'Household & Industrial Products',
    examples:
      'Curd: Lactobacillus (LAB); Bread & Ethanol: Saccharomyces cerevisiae; Swiss cheese (large holes): Propionibacterium sharmanii; Roquefort cheese: Specific fungi; Citric acid: Aspergillus niger; Acetic acid: Acetobacter aceti; Butyric acid: Clostridium butylicum; Lactic acid: Lactobacillus',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch8: Microbes in Human Welfare',
    topic: 'Bioactive Molecules & Enzymes',
    examples:
      'Clot buster (Streptokinase): Streptococcus; Immunosuppressant (Cyclosporin A): Trichoderma polysporum; Blood-cholesterol lowering (Statins): Monascus purpureus; Clarifying bottled juices: Pectinases & proteases; Detergent stains: Lipases; Antibiotic: Penicillin (Penicillium notatum)',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch8: Microbes in Human Welfare',
    topic: 'Biogas, Biocontrol & Biofertilisers',
    examples:
      'Biogas: Methanobacterium; Biocontrol: Ladybird (aphids), Dragonflies (mosquitoes), Bacillus thuringiensis (butterfly caterpillars), Trichoderma (root pathogens), Baculoviruses / Nucleopolyhedrovirus (species-specific insects); Biofertilisers: Rhizobium (symbiotic), Azospirillum & Azotobacter (free-living), Glomus (mycorrhiza), Cyanobacteria (Anabaena, Nostoc, Oscillatoria in paddy fields)',
  },

  // Class XII — Ch 9–10: Biotechnology
  {
    classLevel: 12,
    chapterRef: 'XII-Ch9: Biotechnology: Principles & Processes',
    topic: 'Tools & Vectors (Ch 9)',
    examples:
      "First restriction endonuclease: Hind II; Classic example: EcoRI (Escherichia coli RY 13, recognizes 5'-GAATTC-3'); Cloning vector: pBR322 (ampR, tetR); Plant vector: Agrobacterium tumefaciens (Ti plasmid); Animal vector: Retroviruses; Thermostable DNA polymerase: Taq polymerase (Thermus aquaticus)",
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch10: Biotechnology & its Applications',
    topic: 'Applications (Ch 10)',
    examples:
      'Bt crops: Bt cotton, Bt corn, rice, tomato, potato, soyabean (cryIAc & cryIIAb control cotton bollworms; cryIAb controls corn borer); Pest-resistant tobacco (RNAi): Against nematode Meloidegyne incognitia; Genetically engineered insulin: Humulin (Eli Lilly); Gene therapy: ADA deficiency; Transgenic animals: Cow Rosie (human alpha-lactalbumin, 2.4 g/L), alpha-1-antitrypsin (emphysema); Biopiracy: Basmati rice, turmeric, neem',
  },

  // Class XII — Ch 11–13: Ecology & Biodiversity
  {
    classLevel: 12,
    chapterRef: 'XII-Ch11: Organisms & Populations',
    topic: 'Population Interactions (Ch 11)',
    examples:
      'Predation: Prickly pear cactus & cactus-feeding moth (Australia), Starfish Pisaster (American Pacific coast); Competition: Flamingoes & resident fishes (South American lakes), Abingdon tortoise vs goats (Galapagos), Balanus vs Chathamalus barnacles (Connell); Resource partitioning: 5 warbler species (MacArthur); Parasitism: Cuscuta, human liver fluke, Plasmodium, Brood parasitism (cuckoo/koel & crow); Commensalism: Orchid on mango, barnacles on whale, cattle egret & grazing cattle, sea anemone & clown fish; Mutualism: Lichens, mycorrhizae, fig & wasp, Ophrys orchid & bee (sexual deceit)',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch12: Ecosystem',
    topic: 'Ecosystem (Ch 12)',
    examples:
      'Terrestrial ecosystems: Forest, grassland, desert; Aquatic: Pond, lake, wetland, river, estuary; Man-made: Crop fields, aquarium; Inverted pyramid of biomass: Sea (phytoplankton < fishes)',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch13: Biodiversity & Conservation',
    topic: 'Biodiversity & Conservation (Ch 13)',
    examples:
      "Genetic diversity: Rauwolfia vomitoria (reserpine), >50,000 rice strains, 1,000 mango varieties; Recent extinctions: Dodo (Mauritius), Quagga (Africa), Thylacine (Australia), Steller's Sea Cow (Russia), Bali/Javan/Caspian tigers; Alien invasions: Nile perch (Lake Victoria cichlids), Carrot grass (Parthenium), Lantana, Water hyacinth (Eichhornia), African catfish (Clarias gariepinus); In-situ: 14 biosphere reserves, 90 national parks, 448 wildlife sanctuaries, 34 global hotspots (Western Ghats & Sri Lanka, Indo-Burma, Himalaya), Sacred groves (Khasi & Jaintia Hills, Aravalli, Western Ghats, Sarguja/Chanda/Bastar); Ex-situ: Zoological parks, botanical gardens, wildlife safari parks, cryopreservation",
  },
  // ---- Audited NCERT Additions (Class XI — 27 entries) ----
  {
    classLevel: 11,
    chapterRef: 'XI-Ch1: The Living World',
    topic: 'Class Mammalia Orders',
    examples: 'Primata: monkey, gorilla, gibbon; Carnivora: tiger, cat, dog',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch2: Biological Classification',
    topic: 'Bacteria — Shapes & Roles',
    examples:
      'Shapes: Coccus (spherical), Bacillus (rod), Vibrium (comma), Spirillum (spiral); Chemosynthetic autotrophs: oxidise nitrates, nitrites, ammonia (recycle N, P, Fe, S); Heterotrophic uses: curd from milk, antibiotics, N2 fixation in legume roots',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch2: Biological Classification',
    topic: 'Lichens (Symbiosis)',
    examples:
      'Algal component (phycobiont, autotrophic) + fungal component (mycobiont, heterotrophic); pollution indicators (do not grow in polluted areas)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch3: Plant Kingdom',
    topic: 'Classification Systems',
    examples:
      'Artificial: Linnaeus (vegetative/androecium); Natural: George Bentham & Joseph Dalton Hooker (external + anatomy, embryology, phytochemistry); Modern: Numerical taxonomy, Cytotaxonomy (chromosomes), Chemotaxonomy (chemical constituents)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch3: Plant Kingdom',
    topic: 'Algae — Stored Food & Habitats',
    examples:
      'Chlorophyceae: starch (pyrenoids), oil droplets; Phaeophyceae: laminarin, mannitol; Rhodophyceae: floridean starch (like amylopectin & glycogen); Association with animals: sloth bear',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch4: Animal Kingdom',
    topic: 'Basis — Organisation, Symmetry & Segmentation',
    examples:
      'Cellular: sponges; Tissue: coelenterates, ctenophores; Organ system: annelids, arthropods, molluscs, echinoderms, chordates; Incomplete digestive system: Platyhelminthes; Metamerism: earthworm',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch4: Animal Kingdom',
    topic: 'Basis — Germ Layers & Coelom',
    examples:
      'Diploblastic: coelenterates; Triploblastic: platyhelminthes to chordates; Acoelomates: platyhelminthes; Pseudocoelomates: aschelminthes; Coelomates: annelids, molluscs, arthropods, echinoderms, hemichordates, chordates; Non-chordates: porifera to echinoderms',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch4: Animal Kingdom',
    topic: 'Cnidaria Body Forms & Skeleton',
    examples:
      'Polyp (sessile, cylindrical): Hydra, Adamsia; Medusa (free-swimming, umbrella): Aurelia (jelly fish); CaCO3 skeleton: corals',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch5: Morphology of Flowering Plants',
    topic: 'Leaf Base, Inflorescence & Perianth',
    examples:
      'Pulvinus (swollen leaf base): leguminous plants; Cymose inflorescence: Solanum; Perianth (undifferentiated calyx/corolla): lily',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch5: Morphology of Flowering Plants',
    topic: 'Monocot Seed Anatomy (Maize)',
    examples:
      'Cereals (e.g., maize): aleurone layer (proteinous), scutellum (shield-shaped cotyledon), coleoptile (plumule sheath), coleorhiza (radicle sheath)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch6: Anatomy of Flowering Plants',
    topic: 'Tissues, Stele & Epidermal Hairs',
    examples:
      'Simple tissues: parenchyma, collenchyma, sclerenchyma; Leaf ground tissue: mesophyll; Stele: pericycle, vascular bundles, pith; Stem epidermal hairs: trichomes',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch7: Structural Organisation in Animals',
    topic: 'Tissues in Heart & Frog Sense Organs',
    examples:
      'Human heart (all 4 tissues): epithelial, connective, muscular, neural; Frog sense organs: touch (sensory papillae), taste (taste buds), smell (nasal epithelium), vision (eyes), hearing (tympanum with internal ears)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch8: Cell: The Unit of Life',
    topic: 'Cell Wall & Inclusion Bodies',
    examples:
      'Algae cell wall: cellulose, galactans, mannans, CaCO3; Other plant walls: cellulose, hemicellulose, pectins, proteins; Inclusion bodies: phosphate granules, cyanophycean granules, glycogen granules',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch8: Cell: The Unit of Life',
    topic: 'Endomembrane System, Transport & Anucleate Cells',
    examples:
      'Endomembrane system: ER, Golgi complex, lysosomes, vacuoles; Active transport: Na+/K+ pump; Anucleate mature cells: mammalian erythrocytes, sieve tube cells of vascular plants; Chromoplast pigments: carotene, xanthophylls; Prokaryote chromatophores: cyanobacteria',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch9: Biomolecules',
    topic: 'Oils, Amino-Sugars & Special Enzymes',
    examples:
      'Low melting point oil: gingelly oil; Amino-sugars: glucosamine, N-acetyl galactosamine; Nucleic acid enzyme: ribozymes; Thermophilic enzymes: hot vents & sulphur springs (stable up to 80–90°C)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch9: Biomolecules',
    topic: 'Six Classes of Enzymes',
    examples:
      'Oxidoreductases/dehydrogenases; Transferases; Hydrolases (ester, ether, peptide, glycosidic, C–C, C–halide, P–N bonds); Lyases; Isomerases; Ligases (C–O, C–S, C–N, P–O bonds)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch10: Cell Cycle & Cell Division',
    topic: 'Haploid Mitosis & Recombination',
    examples:
      'Mitosis in haploid cells: male honey bees; Crossing-over enzyme: recombinase; Cytokinesis cell-plate precursor: middle lamella',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch11: Photosynthesis in Higher Plants',
    topic: 'Accessory Pigments, C4 Acids & Greenhouse Crops',
    examples:
      'Accessory pigments: chlorophyll b, xanthophylls, carotenoids; 4C acids in C4 mesophyll: malic acid, aspartic acid; C3 greenhouse crops (higher CO2 yield): tomatoes, bell pepper',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch12: Respiration in Plants',
    topic: 'Substrates, Gas Exchange & Coenzymes',
    examples:
      'Carbohydrate substrates: glucose, sucrose, starch; Plant gaseous exchange: stomata, lenticels; Pyruvate dehydrogenase coenzymes: NAD+, Coenzyme A; Muscle lactic acid enzyme: lactate dehydrogenase',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch13: Plant Growth & Development',
    topic: 'Differentiation & Additional PGR Examples',
    examples:
      'Differentiation: tracheary element (loses protoplasm); Dedifferentiation: interfascicular cambium & cork cambium (from parenchyma); Auxin parthenocarpy: tomatoes; Auxin flowering: pineapples; Ethylene dicot seedlings: horizontal growth, axis swelling, apical hook; respiratory climactic',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch14: Breathing & Exchange of Gases',
    topic: 'Simple Diffusion, Membrane & Brain Centres',
    examples:
      'Simple body-surface diffusion: sponges, coelenterates, flatworms; Diffusion membrane: alveolar squamous epithelium, capillary endothelium, basement substance; Brain regulation: respiratory rhythm centre (medulla), pneumotaxic centre (pons)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch15: Body Fluids & Circulation',
    topic: 'WBC Types, Clotting & Nodal Tissue',
    examples:
      'Granulocytes: neutrophils (60–65%), eosinophils, basophils (0.5–1%); Agranulocytes: lymphocytes, monocytes (6–8%); Phagocytic: neutrophils, monocytes; Clotting: prothrombin → thrombin, fibrinogen → fibrin; Nodal tissue: SAN (pacemaker), AVN, Purkinje fibres; Rh mismatch: erythroblastosis foetalis',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch16: Excretory Products & Elimination',
    topic: 'Accessory Excretion, Urine Markers & Nephron Transport',
    examples:
      'Liver (bile): bilirubin, biliverdin, cholesterol, degraded steroid hormones, vitamins, drugs; Sebaceous glands (sebum): sterols, hydrocarbons, waxes; Diabetes mellitus urine markers: glycosuria, ketonuria; Haemodialysis anticoagulant: heparin; Active reabsorption: glucose, amino acids, Na+; Tubular secretion: H+, K+, ammonia',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch17: Locomotion & Movement',
    topic: 'Movement Types, Muscle Classes & Axial Bones',
    examples:
      'Flagellar movement: spermatozoa, canal system of sponges, Euglena; Muscle classes: skeletal (striated, voluntary), visceral (smooth, nonstriated, involuntary), cardiac; Ear ossicles: malleus, incus, stapes; Hyoid: single U-shaped bone; Ribs: true (1–7), false/vertebrochondral (8–10), floating (11–12); Knee cap: patella; Collar bone: clavicle',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch18–19: Neural & Chemical Coordination',
    topic: 'Brain Meninges, Regions & Synapses',
    examples:
      'Cranial meninges: dura mater (outer), arachnoid (middle), pia mater (inner); Limbic system: amygdala, hippocampus; Midbrain: cerebral aqueduct, corpora quadrigemina; Hindbrain: pons, cerebellum, medulla oblongata; Synapses: electrical, chemical',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch18–19: Neural & Chemical Coordination',
    topic: 'Endocrine Glands & Their Hormones',
    examples:
      'Anterior pituitary (pars distalis): GH, PRL, TSH, ACTH, LH, FSH; Pars intermedia: MSH; Posterior pituitary (pars nervosa): oxytocin, vasopressin (ADH); Pineal: melatonin; Thyroid: T3/T4, thyrocalcitonin (TCT); Parathyroid: PTH; Thymus: thymosins; Pancreas Islets: α-cells (glucagon), β-cells (insulin)',
  },
  {
    classLevel: 11,
    chapterRef: 'XI-Ch18–19: Neural & Chemical Coordination',
    topic: 'Adrenal, Non-Endocrine Hormones & Signalling',
    examples:
      'Adrenal cortex layers: zona reticularis (inner), zona fasciculata (middle), zona glomerulosa (outer), cortisol (main glucocorticoid); Adrenal medulla (catecholamines): adrenaline/epinephrine, noradrenaline/norepinephrine; Heart: ANF; Kidney JG cells: erythropoietin; GI tract: gastrin, secretin, CCK, GIP; Second messengers: cyclic AMP, IP3, Ca++; Intracellular receptor hormones: steroids, iodothyronines',
  },
  // ---- Audited NCERT Additions (Class XII — 25 entries) ----
  {
    classLevel: 12,
    chapterRef: 'XII-Ch1: Sexual Reproduction in Flowering Plants',
    topic: 'Animal Pollinators',
    examples:
      'Common: bees (dominant), butterflies, flies, beetles, wasps, ants, moths, birds (sunbirds, humming birds), bats; Larger animals: primates (lemurs), arboreal rodents, reptiles (gecko lizard, garden lizard); Foul-odour flowers: attract flies & beetles',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch1: Sexual Reproduction in Flowering Plants',
    topic: 'Outbreeding Devices (Monoecy & Dioecy)',
    examples:
      'Monoecious (prevents autogamy, not geitonogamy): castor, maize; Dioecious (prevents both autogamy & geitonogamy): papaya',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch1: Sexual Reproduction in Flowering Plants',
    topic: 'Pollen Germination Study & Parasitic Tiny Seeds',
    examples:
      'Pollen germination slide study: pea, chickpea, Crotalaria, balsam, Vinca; Parasitic plants with tiny seeds in large numbers: Orobanche, Striga',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch2: Human Reproduction',
    topic: 'Male Accessory Ducts & Glands',
    examples:
      'Ducts: rete testis, vasa efferentia, epididymis, vas deferens; Glands: paired seminal vesicles, prostate, paired bulbourethral glands',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch2: Human Reproduction',
    topic: 'Female External Genitalia & Uterine Layers',
    examples:
      'External genitalia: mons pubis, labia majora, labia minora, hymen, clitoris; Uterus layers: perimetrium, myometrium, endometrium',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch2: Human Reproduction',
    topic: 'Placental Hormones & Embryonic Milestones',
    examples:
      'Placenta hormones: hCG, hPL, estrogens, progestogens; Embryo milestones: 1 month (heart formed), 2 months (limbs & digits), 12 weeks/1st trimester (major organ systems, limbs & external genital organs), 5th month (first movements & hair on head), 24 weeks/2nd trimester (fine hair, eyelids separate, eyelashes), 9 months (fully developed)',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch3: Reproductive Health',
    topic: 'Amniocentesis & STI Complications',
    examples:
      'Genetic disorders tested via amniocentesis: Down syndrome, haemophilia, sickle-cell anaemia; STI complications: pelvic inflammatory diseases (PID), abortions, still births, ectopic pregnancies, infertility, cancer of reproductive tract',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch4: Principles of Inheritance & Variation',
    topic: 'Incomplete Dominance, Co-dominance & Multiple Alleles',
    examples:
      'Incomplete dominance: dog flower (snapdragon / Antirrhinum sp., 1 RR red : 2 Rr pink : 1 rr white); Co-dominance & multiple alleles: human ABO blood grouping (gene I with 3 alleles, 6 genotypes)',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch4: Principles of Inheritance & Variation',
    topic: 'Polygenic Inheritance, Pleiotropy & Linkage',
    examples:
      'Polygenic: human height, human skin colour (3 genes A, B, C); Pleiotropy: starch synthesis in pea seeds, phenylketonuria (PKU); Linkage (Drosophila): yellow-bodied/white-eyed (1.3% recombination), white/miniature wing (37.2%)',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch4: Principles of Inheritance & Variation',
    topic: 'Sex Determination Mechanisms',
    examples:
      'XO (male heterogamety): grasshopper; XY (male heterogamety): Drosophila, humans & mammals; ZW (female heterogamety): birds; Haplodiploidy: honey bees',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch4: Principles of Inheritance & Variation',
    topic: 'Mendelian Disorders',
    examples:
      'Haemophilia (X-linked recessive), Colour blindness (X-linked recessive), Cystic fibrosis, Sickle-cell anaemia (autosomal recessive), Phenylketonuria, Thalassemia (autosomal recessive); Autosomal dominant pedigree example: Myotonic dystrophy',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch4: Principles of Inheritance & Variation',
    topic: 'Chromosomal Disorders',
    examples:
      "Down's syndrome (trisomy 21; 47 chromosomes), Klinefelter's syndrome (47, XXY), Turner's syndrome (45, X0; sterile female)",
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch5: Molecular Basis of Inheritance',
    topic: 'Operons, Ribozyme & DNA Fingerprinting',
    examples:
      'Operons: lac, trp, ara, his, val; lac operon inducer: lactose / allolactose; Ribozyme: rRNA catalysing peptide bond formation; Satellite DNA: micro-satellites, mini-satellites; Blotting membranes: nitrocellulose, nylon',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch6: Evolution',
    topic: 'Homologous Organs (Divergent Evolution)',
    examples:
      'Forelimbs of whales, bats, cheetah & human (humerus, radius, ulna, carpals, metacarpals, phalanges); vertebrate hearts & brains; thorn of Bougainvillea & tendril of Cucurbita',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch6: Evolution',
    topic: 'Analogous Organs (Convergent Evolution)',
    examples:
      'Wings of butterfly & birds; eye of octopus & mammals; flippers of penguins & dolphins; sweet potato (root modification) & potato (stem modification)',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch6: Evolution',
    topic: 'Industrial Melanism & Anthropogenic Evolution',
    examples:
      'White-winged vs dark-winged (melanised) moths; lichens as industrial pollution indicators; herbicide/pesticide-resistant varieties & antibiotic-resistant microbes',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch6: Evolution',
    topic: 'Adaptive Radiation & Convergent Evolution',
    examples:
      "Darwin's finches (Galapagos); Australian marsupials; Placental mammals vs marsupials convergent pair: placental wolf & Tasmanian wolf-marsupial",
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch6: Evolution',
    topic: 'Fossil, Lamarckism & Human Evolution Examples',
    examples:
      'Lamarck example: giraffe neck elongation; Fish-like land reptile (200 mya): Ichthyosaurs; Largest dinosaur: Tyrannosaurus rex (20 ft); First mammals: shrew-like; South American mammals resembling horse, hippopotamus, bear, rabbit; Cave art: Bhimbetka rock shelter (Raisen district, MP)',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch7: Human Health & Disease',
    topic: 'Immunity Barriers, Vector Control & Allergens',
    examples:
      'Larvivorous fish (vector control): Gambusia; Eradicated disease: smallpox; Antibody classes: IgA, IgM, IgE, IgG; Cytokine barrier: interferons; Allergens: mites in dust, pollens, animal dander; Mast cell mediators: histamine, serotonin; Carcinogen example: tobacco smoke (lung cancer)',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch8: Microbes in Human Welfare',
    topic: 'Fermented Beverages, Foods & Antibiotic-Treated Diseases',
    examples:
      "Undistilled beverages: wine, beer; Distilled: whisky, brandy, rum (brewer's yeast: Saccharomyces cerevisiae); Fermented dough: dosa, idli; Biogas mixture: methane, H2S, CO2; Deadly diseases treated by antibiotics: plague, whooping cough (kali khansi), diphtheria (gal ghotu), leprosy (kusht rog)",
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch9: Biotechnology: Principles & Processes',
    topic: 'Selectable Markers & Cell-Lysis Enzymes',
    examples:
      'Selectable markers (E. coli): resistance to ampicillin, chloramphenicol, tetracycline, kanamycin; Lysis enzymes: lysozyme (bacteria), cellulase (plant cells), chitinase (fungus)',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch10: Biotechnology & its Applications',
    topic: 'Bt Insect Groups & Transgenic Disease Models',
    examples:
      "Bt toxin insect targets: lepidopterans (tobacco budworm, armyworm), coleopterans (beetles), dipterans (flies, mosquitoes); Transgenic disease models: cancer, cystic fibrosis, rheumatoid arthritis, Alzheimer's",
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch11: Organisms & Populations',
    topic: 'Life History Variation & Ectoparasites',
    examples:
      'Breed once in lifetime: Pacific salmon fish, bamboo; Breed many times: most birds & mammals; Many small offspring: oysters, pelagic fishes; Few large offspring: birds, mammals; Ectoparasites: lice on humans, ticks on dogs; Population examples: cormorants in wetland, rats in abandoned dwelling, teakwood trees, bacteria in culture plate, lotus in pond',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch12: Ecosystem',
    topic: 'Trophic Level Exceptions & Omnivores',
    examples:
      'Same species at >1 trophic level: sparrow (primary consumer eating seeds/fruits/peas, secondary consumer eating insects/worms); Omnivores linking DFC & GFC: cockroaches, crows',
  },
  {
    classLevel: 12,
    chapterRef: 'XII-Ch13: Biodiversity & Conservation',
    topic: 'Species/Ecological Diversity, Over-Exploitation & Co-Extinction',
    examples:
      "Species diversity: Western Ghats > Eastern Ghats amphibian diversity; Ecological diversity (India): deserts, rain forests, mangroves, coral reefs, wetlands, estuaries, alpine meadows; Over-exploitation extinctions: Steller's sea cow, passenger pigeon; Co-extinction: coevolved plant-pollinator mutualism",
  },
];

// ============================================================================
// PART 2: ALL YEARS MENTIONED & WHY THEY ARE IMPORTANT (67 entries)
// ============================================================================
const RAW_YEARS: RawYear[] = [
  {
    year: '~3.8 BYA',
    chapterRef: 'XII-Ch13',
    significance:
      'Origin of life on Earth; followed by >3 billion years of diversification and 5 mass extinction episodes.',
  },
  {
    year: '~10,000 yrs ago',
    chapterRef: 'XII-Ch1',
    significance:
      'Oldest viable seed record: Lupinus arcticus excavated from Arctic Tundra (germinated after 10,000 years dormancy).',
  },
  {
    year: '~2,000 yrs ago',
    chapterRef: 'XII-Ch1',
    significance:
      "Viable seed of date palm (Phoenix dactylifera) excavated at King Herod's palace near the Dead Sea.",
  },
  {
    year: '1770',
    chapterRef: 'XI-Ch11',
    significance:
      'Joseph Priestley performed bell-jar experiments revealing the essential role of air in green plant growth.',
  },
  {
    year: '1774',
    chapterRef: 'XI-Ch11',
    significance: 'Joseph Priestley discovered oxygen.',
  },
  {
    year: '1831',
    chapterRef: 'XI-Ch8',
    significance: 'Robert Brown first described the nucleus as a cell organelle.',
  },
  {
    year: '1838',
    chapterRef: 'XI-Ch8',
    significance:
      'Matthias Schleiden (German botanist) observed that all plants are composed of different kinds of cells.',
  },
  {
    year: '1839',
    chapterRef: 'XI-Ch8',
    significance:
      'Theodore Schwann (German zoologist) reported the plasma membrane in animal cells and formulated Cell Theory with Schleiden.',
  },
  {
    year: '1851',
    chapterRef: 'XI-Unit V',
    significance:
      'Alfonso Corti published his paper describing the organ of Corti on the basilar membrane of the cochlea.',
  },
  {
    year: '1854',
    chapterRef: 'XI-Ch11',
    significance:
      'Julius von Sachs provided evidence for glucose production (stored as starch) in green parts of plants.',
  },
  {
    year: '1855',
    chapterRef: 'XI-Ch8',
    significance:
      'Rudolf Virchow explained that new cells arise from pre-existing cells (Omnis cellula-e cellula), completing Cell Theory.',
  },
  {
    year: '1869',
    chapterRef: 'XII-Ch5',
    significance:
      "Friedrich Meischer first identified DNA as an acidic substance in the nucleus and named it 'Nuclein'.",
  },
  {
    year: '1892',
    chapterRef: 'XI-Ch2',
    significance:
      'Dmitri Ivanowsky recognised microbes smaller than bacteria as the causal organism of tobacco mosaic disease.',
  },
  {
    year: '1898',
    chapterRef: 'XI-Ch2 & Ch8',
    significance:
      "M.W. Beijerinck coined 'Contagium vivum fluidum' (virus) for tobacco mosaic extract; Camillo Golgi first observed the Golgi apparatus.",
  },
  {
    year: '1900',
    chapterRef: 'XII-Ch3 & Ch4',
    significance:
      "World population was approximately 2 billion (2,000 million); de Vries, Correns & von Tschermak independently rediscovered Mendel's results on inheritance of characters.",
  },
  {
    year: '1905',
    chapterRef: 'XI-Ch11',
    significance:
      'Blackman formulated the Law of Limiting Factors for biochemical processes like photosynthesis.',
  },
  {
    year: '1910',
    chapterRef: 'XI-Ch13',
    significance:
      'H.H. Cousins confirmed a volatile substance (ethylene) released from ripened oranges hastened ripening of unripened bananas.',
  },
  {
    year: 'Early 1920s',
    chapterRef: 'XII-Ch11',
    significance:
      'Prickly pear cactus introduced into Australia spread into millions of hectares until controlled by a cactus-feeding moth.',
  },
  {
    year: '1926',
    chapterRef: 'XI-Ch13 & XII-Ch5',
    significance:
      "E. Kurosawa reproduced 'bakanae' (foolish seedling) symptoms in rice using sterile filtrates of Gibberella fujikuroi; genetic inheritance quest reached the molecular level.",
  },
  {
    year: '1928',
    chapterRef: 'XII-Ch5',
    significance:
      "Frederick Griffith discovered the 'Transforming Principle' using Streptococcus pneumoniae (R & S strains) in mice.",
  },
  {
    year: '1933–1944',
    chapterRef: 'XII-Ch5',
    significance:
      'Oswald Avery, Colin MacLeod, and Maclyn McCarty biochemically proved that DNA is the transforming substance.',
  },
  {
    year: '1935',
    chapterRef: 'XI-Ch2',
    significance:
      'W.M. Stanley showed that viruses could be crystallised and crystals consist largely of proteins.',
  },
  {
    year: '1937',
    chapterRef: 'XII-Unit X',
    significance:
      'Ramdeo Misra obtained his Ph.D. in Ecology under Prof. W.H. Pearsall (Leeds University), founding Indian ecology.',
  },
  {
    year: '1945',
    chapterRef: 'XII-Ch8',
    significance:
      'Alexander Fleming, Ernest Chain, and Howard Florey were awarded the Nobel Prize for Penicillin.',
  },
  {
    year: '1950s',
    chapterRef: 'XI-Ch8 & XII-Ch10',
    significance:
      'Advent of electron microscope enabled detailed membrane study; scientists discovered plant tissue culture (totipotency from explants).',
  },
  {
    year: '1951',
    chapterRef: 'XII-Ch3',
    significance:
      "India became among the first countries to initiate nationwide 'Family Planning' programmes.",
  },
  {
    year: '1952',
    chapterRef: 'XII-Ch5',
    significance:
      'Alfred Hershey and Martha Chase gave unequivocal proof that DNA is the genetic material (bacteriophage experiment).',
  },
  {
    year: '1953',
    chapterRef: 'XI-Ch8, XII-Ch5 & Ch6',
    significance:
      'James Watson & Francis Crick proposed the Double Helix model of DNA; George Palade observed ribosomes under the electron microscope; S.L. Miller created similar reducing-atmosphere conditions (CH₄, H₂, NH₃, water vapour at 800°C) in a laboratory spark-discharge experiment and observed amino acid formation.',
  },
  {
    year: '1954',
    chapterRef: 'XI-Unit II & III',
    significance:
      "G.N. Ramachandran published the triple-helical structure of collagen in Nature; Katherine Esau published 'Plant Anatomy'.",
  },
  {
    year: '1955',
    chapterRef: 'XI-Ch13',
    significance:
      "Skoog and Miller identified and crystallised the cytokinesis-promoting substance 'kinetin'.",
  },
  {
    year: '1957',
    chapterRef: 'XI-Unit II',
    significance:
      'Katherine Esau elected to the National Academy of Sciences (6th woman to receive this honour).',
  },
  {
    year: '1958',
    chapterRef: 'XII-Ch5',
    significance:
      'Matthew Meselson & Franklin Stahl proved semi-conservative DNA replication in E. coli; Taylor et al. proved it in Vicia faba.',
  },
  {
    year: '1960',
    chapterRef: 'XI-Unit II',
    significance:
      "Katherine Esau published 'The Anatomy of Seed Plants' (called the 'Webster's of plant biology').",
  },
  {
    year: '1961',
    chapterRef: 'XI-Unit IV',
    significance:
      'Melvin Calvin received the Nobel Prize in Chemistry for mapping the carbon assimilation pathway (Calvin cycle).',
  },
  {
    year: '1963',
    chapterRef: 'XII-Ch9',
    significance:
      'Two enzymes responsible for restricting bacteriophage growth in E. coli were isolated (methylase and restriction endonuclease).',
  },
  {
    year: '1964',
    chapterRef: 'XII-Unit VI',
    significance:
      "NCERT published the very first Biology textbooks for Higher Secondary Schools under Panchanan Maheshwari's leadership.",
  },
  {
    year: 'Mid-1960s',
    chapterRef: 'XI-Ch13',
    significance:
      'Three independent groups purified inhibitor-B, abscission II, and dormin — later proved chemically identical as Abscisic Acid (ABA).',
  },
  {
    year: '1969',
    chapterRef: 'XI-Ch2 & Ch3',
    significance:
      'R.H. Whittaker proposed the Five Kingdom Classification (Monera, Protista, Fungi, Plantae, Animalia); Herbert Boyer studied E. coli restriction enzymes.',
  },
  {
    year: '1971',
    chapterRef: 'XI-Ch2 & XII-Ch3',
    significance:
      'T.O. Diener discovered Viroids (free infectious RNA); Government of India legalised Medical Termination of Pregnancy (MTP).',
  },
  {
    year: '1972',
    chapterRef: 'XI-Ch8, XII-Ch9 & X',
    significance:
      'Singer & Nicolson proposed the Fluid Mosaic Model; Stanley Cohen & Herbert Boyer constructed the first recombinant DNA; India formed National Committee for Environmental Planning & Coordination.',
  },
  {
    year: '1981',
    chapterRef: 'XII-Ch7 & Ch11',
    significance:
      "AIDS was first reported globally; India's human population intrinsic rate of natural increase (r) was 0.0205.",
  },
  {
    year: '1983',
    chapterRef: 'XII-Ch10 & XI-Unit I',
    significance:
      'Eli Lilly (USA) produced recombinant human insulin (A & B chains in E. coli plasmids); Ernst Mayr won the Balzan Prize.',
  },
  {
    year: '1984',
    chapterRef: 'XII-Unit X',
    significance:
      "Ministry of Environment and Forests (India) established, paved by Ramdeo Misra's efforts.",
  },
  {
    year: '1989',
    chapterRef: 'XI-Unit II',
    significance:
      'Katherine Esau received the US National Medal of Science from President George Bush.',
  },
  {
    year: '1990',
    chapterRef: 'XII-Ch5 & Ch10',
    significance:
      'Human Genome Project (HGP) launched; first clinical gene therapy administered to a 4-year-old girl with ADA deficiency.',
  },
  {
    year: '1992',
    chapterRef: 'XII-Ch13',
    significance:
      'The Earth Summit (Convention on Biological Diversity) held in Rio de Janeiro for global biodiversity conservation.',
  },
  {
    year: '1994 / 1999',
    chapterRef: 'XI-Unit I',
    significance:
      "Ernst Mayr won the International Prize for Biology (1994) and Crafoord Prize (1999), completing biology's 'triple crown'.",
  },
  {
    year: '1997',
    chapterRef: 'XII-Ch10',
    significance:
      "First transgenic cow 'Rosie' produced human protein-enriched milk (2.4 g/L); US company got patent on Basmati rice (biopiracy).",
  },
  {
    year: '2000',
    chapterRef: 'XII-Ch3',
    significance:
      "World population reached ~6 billion; India's population approached 1 billion.",
  },
  {
    year: '2002',
    chapterRef: 'XII-Ch13',
    significance:
      'World Summit on Sustainable Development in Johannesburg (190 countries pledged to reduce biodiversity loss by 2010).',
  },
  {
    year: '2003',
    chapterRef: 'XII-Ch5',
    significance: 'Human Genome Project (13-year project) officially completed.',
  },
  {
    year: '2004',
    chapterRef: 'XII-Ch13',
    significance:
      'IUCN Red List documented 784 species extinctions in the last 500 years and >1.5 million described plant & animal species.',
  },
  {
    year: 'May 2006',
    chapterRef: 'XII-Ch5',
    significance:
      'Sequencing of Chromosome 1 (last of the 24 human chromosomes) was completed.',
  },
  {
    year: '2011',
    chapterRef: 'XII-Ch3',
    significance:
      'World population reached 7.2 billion; India crossed 1.2 billion (May 2011) with growth rate <2% (20/1000/year).',
  },
  {
    year: '2017',
    chapterRef: 'XII-Ch3',
    significance:
      'Medical Termination of Pregnancy (Amendment) Act, 2017 enacted by Government of India.',
  },
  // ---- Audited NCERT Additions (12 entries) ----
  {
    year: '8000–1000 B.C.',
    chapterRef: 'XII-Ch4',
    significance:
      'Humans knew that one of the causes of variation was hidden in sexual reproduction.',
  },
  {
    year: '1850s',
    chapterRef: 'XII-Ch6',
    significance:
      'Before industrialisation in England, moth collections showed more white-winged moths than dark-winged (melanised) moths on trees (industrial melanism).',
  },
  {
    year: '1856–1863',
    chapterRef: 'XII-Ch4',
    significance:
      'Gregor Mendel conducted hybridisation experiments on garden peas for seven years and proposed the laws of inheritance.',
  },
  {
    year: '1865',
    chapterRef: 'XII-Ch4',
    significance:
      'Gregor Mendel published his work on inheritance of characters; it remained unrecognised till 1900.',
  },
  {
    year: '1866',
    chapterRef: 'XII-Ch4',
    significance:
      "Langdon Down first described Down's syndrome (trisomy of chromosome 21).",
  },
  {
    year: '1891',
    chapterRef: 'XII-Ch4 & Ch6',
    significance:
      'Henking traced a specific nuclear structure (X body) through spermatogenesis in a few insects (initial clue to sex determination); fossils discovered in Java revealed Homo erectus (~1.5 mya).',
  },
  {
    year: '1902',
    chapterRef: 'XII-Ch4',
    significance:
      'Chromosome movement during meiosis was worked out; Walter Sutton and Theodore Boveri proposed the Chromosomal Theory of Inheritance.',
  },
  {
    year: '1920',
    chapterRef: 'XII-Ch6',
    significance:
      'After industrialisation in England, moth collections from the same area showed more dark-winged moths than white-winged moths (proportion reversed).',
  },
  {
    year: '1938',
    chapterRef: 'XII-Ch6',
    significance:
      'A fish caught in South Africa happened to be a Coelacanth, previously thought to be extinct.',
  },
  {
    year: '1962',
    chapterRef: 'XII-Ch5',
    significance:
      'James Watson and Francis Crick awarded the Nobel Prize for the double-helical structure of DNA.',
  },
  {
    year: '1966',
    chapterRef: 'XII-Ch9',
    significance:
      'Herbert Boyer became assistant professor at the University of California, San Francisco (later studied E. coli restriction enzymes by 1969).',
  },
  {
    year: '2010',
    chapterRef: 'XII-Ch13',
    significance:
      'Target year pledged by 190 countries at the 2002 World Summit on Sustainable Development (Johannesburg) for a significant reduction in the rate of biodiversity loss.',
  },
];

// ============================================================================
// PART 3: ALL SCIENTISTS & THEIR CONTRIBUTIONS (88 entries)
// ============================================================================
const RAW_SCIENTISTS: RawScientist[] = [
  {
    scientist: 'Ernst Mayr (1904–2004)',
    chapterRef: 'XI-Unit I',
    contribution:
      "'Darwin of the 20th century'; pioneered the biological species concept; won the triple crown of biology (Balzan 1983, International Prize 1994, Crafoord 1999).",
  },
  {
    scientist: 'Katherine Esau (1898–1997)',
    chapterRef: 'XI-Unit II',
    contribution:
      "Pioneered plant anatomy; showed curly top virus spreads via phloem; authored 'Plant Anatomy' (1954) and 'The Anatomy of Seed Plants' (1960); National Medal of Science (1989).",
  },
  {
    scientist: 'G.N. Ramachandran (1922–2001)',
    chapterRef: 'XI-Unit III',
    contribution:
      'Founder of Madras school of conformational analysis; discovered triple-helical structure of collagen (1954) and created the Ramachandran plot.',
  },
  {
    scientist: 'Melvin Calvin (1911–1997)',
    chapterRef: 'XI-Unit IV & Ch11',
    contribution:
      'Used radioactive 14C in algal photosynthesis to map the complete carbon fixation pathway (Calvin cycle / C3 pathway); Nobel Prize (1961).',
  },
  {
    scientist: 'Alfonso Corti (1822–1888)',
    chapterRef: 'XI-Unit V',
    contribution:
      'Italian anatomist who described the organ of Corti (1851) on the basilar membrane of the cochlea containing sensory hair cells.',
  },
  {
    scientist: 'Panchanan Maheshwari (1904–1966)',
    chapterRef: 'XII-Unit VI',
    contribution:
      'Distinguished Indian botanist; pioneered test-tube fertilisation and intra-ovarian pollination; led publication of first NCERT Biology textbooks (1964).',
  },
  {
    scientist: 'M.S. Swaminathan (b. 1925)',
    chapterRef: 'XII-Unit VIII',
    contribution:
      "Collaborated with Norman Borlaug to bring the Green Revolution to India (high-yielding wheat); initiated 'Lab-to-Land' and food security programmes.",
  },
  {
    scientist: 'Herbert Boyer (b. 1936)',
    chapterRef: 'XII-Unit IX & Ch9',
    contribution:
      'Studied E. coli restriction enzymes producing sticky ends; co-created the first recombinant DNA with Stanley Cohen (1972).',
  },
  {
    scientist: 'Ramdeo Misra (1908–1998)',
    chapterRef: 'XII-Unit X',
    contribution:
      'Father of Ecology in India; established ecology teaching/research at BHU; efforts led to NCEPC (1972) and Ministry of Environment & Forests (1984).',
  },
  {
    scientist: 'Carolus Linnaeus',
    chapterRef: 'XI-Ch1, Ch2, Ch3',
    contribution:
      "Introduced Binomial Nomenclature, Two Kingdom classification (Plantae & Animalia), and artificial classification system based on androecium structure; wrote 'Systema Naturae'.",
  },
  {
    scientist: 'Aristotle',
    chapterRef: 'XI-Ch2',
    contribution:
      'Earliest scientific basis of classification: divided plants into trees, shrubs, herbs and animals into those with red blood and without.',
  },
  {
    scientist: 'R.H. Whittaker',
    chapterRef: 'XI-Ch2 & Ch3',
    contribution:
      'Proposed the Five Kingdom Classification (1969): Monera, Protista, Fungi, Plantae, and Animalia.',
  },
  {
    scientist: 'Dmitri Ivanowsky',
    chapterRef: 'XI-Ch2',
    contribution:
      'Recognised microbes smaller than bacteria causing mosaic disease of tobacco (1892).',
  },
  {
    scientist: 'M.W. Beijerinck',
    chapterRef: 'XI-Ch2',
    contribution:
      "Demonstrated infectious nature of tobacco mosaic extract (1898), naming it 'Contagium vivum fluidum' (infectious living fluid / virus).",
  },
  {
    scientist: 'W.M. Stanley',
    chapterRef: 'XI-Ch2',
    contribution:
      'Showed viruses could be crystallised and crystals consist largely of proteins (1935).',
  },
  {
    scientist: 'T.O. Diener',
    chapterRef: 'XI-Ch2',
    contribution:
      'Discovered viroids (1971) — free infectious RNA lacking protein coat, causing potato spindle tuber disease.',
  },
  {
    scientist: 'George Bentham & Joseph Dalton Hooker',
    chapterRef: 'XI-Ch3',
    contribution:
      'Proposed the natural classification system for flowering plants based on external and internal affinities.',
  },
  {
    scientist: 'Anton Von Leeuwenhoek',
    chapterRef: 'XI-Ch8',
    contribution: 'First saw and described a live cell.',
  },
  {
    scientist: 'Robert Brown',
    chapterRef: 'XI-Ch8',
    contribution: 'First described the nucleus as a cell organelle (1831).',
  },
  {
    scientist: 'Matthias Schleiden & Theodore Schwann',
    chapterRef: 'XI-Ch8',
    contribution:
      'Formulated the Cell Theory (1838–1839): all plants and animals are composed of cells and products of cells; Schwann reported plasma membrane & plant cell wall.',
  },
  {
    scientist: 'Rudolf Virchow',
    chapterRef: 'XI-Ch8',
    contribution:
      "Modified Cell Theory (1855) with 'Omnis cellula-e cellula' (new cells arise from pre-existing cells).",
  },
  {
    scientist: 'Christian Gram',
    chapterRef: 'XI-Ch8',
    contribution:
      'Developed the Gram staining procedure classifying bacteria into Gram-positive and Gram-negative.',
  },
  {
    scientist: 'Singer & Nicolson',
    chapterRef: 'XI-Ch8',
    contribution:
      'Proposed the widely accepted Fluid Mosaic Model of plasma membrane structure (1972).',
  },
  {
    scientist: 'Camillo Golgi',
    chapterRef: 'XI-Ch8',
    contribution:
      'First observed densely stained reticular structures near the nucleus (Golgi bodies, 1898).',
  },
  {
    scientist: 'George Palade',
    chapterRef: 'XI-Ch8',
    contribution:
      'First observed ribosomes as dense granular particles under the electron microscope (1953).',
  },
  {
    scientist: 'Flemming',
    chapterRef: 'XI-Ch8',
    contribution:
      "Named the nuclear material stained by basic dyes as 'chromatin'.",
  },
  {
    scientist: 'Joseph Priestley',
    chapterRef: 'XI-Ch11',
    contribution:
      'Bell-jar experiment (1770) showing plants restore air fouled by burning candle/mouse; discovered oxygen (1774).',
  },
  {
    scientist: 'Jan Ingenhousz',
    chapterRef: 'XI-Ch11',
    contribution:
      'Showed sunlight is essential for air purification by plants and that only green parts release oxygen bubbles in sunlight.',
  },
  {
    scientist: 'Julius von Sachs',
    chapterRef: 'XI-Ch11',
    contribution:
      'Provided evidence (1854) that glucose is produced when plants grow, stored as starch inside chlorophyll-bearing special bodies.',
  },
  {
    scientist: 'T.W. Engelmann',
    chapterRef: 'XI-Ch11',
    contribution:
      'Used a prism, Cladophora, and aerobic bacteria to describe the first action spectrum of photosynthesis (peaks in blue & red light).',
  },
  {
    scientist: 'Cornelius van Niel',
    chapterRef: 'XI-Ch11',
    contribution:
      'Studied purple and green bacteria; proved O2 evolved by green plants comes from H2O, not CO2.',
  },
  {
    scientist: 'Hatch & Slack',
    chapterRef: 'XI-Ch11',
    contribution:
      'Elucidated the C4 photosynthetic pathway (first stable product: 4-carbon oxaloacetic acid).',
  },
  {
    scientist: 'F.F. Blackman',
    chapterRef: 'XI-Ch11',
    contribution: 'Proposed the Law of Limiting Factors (1905).',
  },
  {
    scientist: 'Gustav Embden, Otto Meyerhof & J. Parnas',
    chapterRef: 'XI-Ch12',
    contribution: 'Gave the scheme of glycolysis (EMP pathway).',
  },
  {
    scientist: 'Hans Krebs',
    chapterRef: 'XI-Ch12',
    contribution:
      'Elucidated the Tricarboxylic Acid (TCA) / Citric acid / Krebs cycle.',
  },
  {
    scientist: 'Charles Darwin & Francis Darwin',
    chapterRef: 'XI-Ch13',
    contribution:
      'Observed phototropism in canary grass coleoptiles, concluding the tip transmits a growth-bending influence.',
  },
  {
    scientist: 'F.W. Went',
    chapterRef: 'XI-Ch13',
    contribution: 'Isolated auxin from tips of coleoptiles of oat seedlings.',
  },
  {
    scientist: 'E. Kurosawa',
    chapterRef: 'XI-Ch13',
    contribution:
      "Reported 'bakanae' (foolish seedling) symptoms in rice from sterile filtrates of Gibberella fujikuroi (1926), leading to gibberellins.",
  },
  {
    scientist: 'F. Skoog & Miller',
    chapterRef: 'XI-Ch13',
    contribution:
      "Observed tobacco callus proliferation with coconut milk/yeast/DNA extract; identified and crystallised 'kinetin' (1955).",
  },
  {
    scientist: 'H.H. Cousins',
    chapterRef: 'XI-Ch13',
    contribution:
      'Confirmed volatile substance (ethylene) from ripened oranges hastened ripening of stored bananas (1910).',
  },
  {
    scientist: 'Friedrich Meischer',
    chapterRef: 'XII-Ch5',
    contribution:
      "First identified DNA in the nucleus (1869) and named it 'Nuclein'.",
  },
  {
    scientist: 'Maurice Wilkins & Rosalind Franklin',
    chapterRef: 'XII-Ch5',
    contribution:
      'Produced the X-ray diffraction data that formed the basis of the DNA Double Helix model.',
  },
  {
    scientist: 'James Watson & Francis Crick',
    chapterRef: 'XII-Ch5',
    contribution:
      'Proposed the Double Helix model of DNA (1953) and the Central Dogma of molecular biology.',
  },
  {
    scientist: 'Erwin Chargaff',
    chapterRef: 'XII-Ch5',
    contribution:
      'Observed that in double-stranded DNA, molar ratios of A/T and G/C are constant and equal to one.',
  },
  {
    scientist: 'Frederick Griffith',
    chapterRef: 'XII-Ch5',
    contribution:
      "Discovered bacterial transformation ('Transforming Principle', 1928) using Streptococcus pneumoniae in mice.",
  },
  {
    scientist: 'Oswald Avery, Colin MacLeod & Maclyn McCarty',
    chapterRef: 'XII-Ch5',
    contribution:
      "Biochemically characterised Griffith's transforming principle (1933–44), proving DNA (not protein/RNA) causes transformation.",
  },
  {
    scientist: 'Alfred Hershey & Martha Chase',
    chapterRef: 'XII-Ch5',
    contribution:
      'Used radioactive 35S (protein) and 32P (DNA) in bacteriophages (1952) for unequivocal proof that DNA is the genetic material.',
  },
  {
    scientist: 'Matthew Meselson & Franklin Stahl',
    chapterRef: 'XII-Ch5',
    contribution:
      'Used heavy 15N and CsCl density gradient centrifugation in E. coli (1958) to prove semi-conservative DNA replication.',
  },
  {
    scientist: 'Taylor & colleagues',
    chapterRef: 'XII-Ch5',
    contribution:
      'Used radioactive thymidine in Vicia faba (1958) to prove semi-conservative replication of DNA in chromosomes.',
  },
  {
    scientist: 'George Gamow',
    chapterRef: 'XII-Ch5',
    contribution:
      'Physicist who argued the genetic code must be a triplet of nucleotides (4^3 = 64 codons) to code for 20 amino acids.',
  },
  {
    scientist: 'Har Gobind Khorana',
    chapterRef: 'XII-Ch5',
    contribution:
      'Developed chemical method to synthesise RNA molecules with defined base combinations (homopolymers & copolymers).',
  },
  {
    scientist: 'Marshall Nirenberg',
    chapterRef: 'XII-Ch5',
    contribution:
      'Developed cell-free system for protein synthesis to decipher the genetic code.',
  },
  {
    scientist: 'Severo Ochoa',
    chapterRef: 'XII-Ch5',
    contribution:
      'Discovered polynucleotide phosphorylase enzyme that polymerises RNA in a template-independent manner.',
  },
  {
    scientist: 'Francois Jacob & Jacque Monod',
    chapterRef: 'XII-Ch5',
    contribution:
      'First elucidated a transcriptionally regulated system — the lac operon in E. coli.',
  },
  {
    scientist: 'Frederick Sanger',
    chapterRef: 'XII-Ch5',
    contribution:
      'Credited for developing automated DNA sequencing method as well as amino acid sequencing in proteins.',
  },
  {
    scientist: 'Alec Jeffreys',
    chapterRef: 'XII-Ch5',
    contribution:
      'Developed DNA fingerprinting using satellite DNA (VNTR) as probe.',
  },
  {
    scientist: 'Hippocrates & William Harvey',
    chapterRef: 'XII-Ch7',
    contribution:
      "Hippocrates proposed 'good humor' hypothesis; William Harvey discovered blood circulation and disproved it using a thermometer.",
  },
  {
    scientist: 'Alexander Fleming, Ernest Chain & Howard Florey',
    chapterRef: 'XII-Ch8',
    contribution:
      'Fleming discovered Penicillin (Penicillium notatum inhibiting Staphylococci); Chain & Florey established its full clinical potential (Nobel Prize 1945).',
  },
  {
    scientist: 'Stanley Cohen & Herbert Boyer',
    chapterRef: 'XII-Ch9',
    contribution:
      'Constructed the first recombinant DNA (1972) by linking an antibiotic resistance gene to a native Salmonella typhimurium plasmid.',
  },
  {
    scientist: 'Rene Descartes',
    chapterRef: 'XII-Unit IX',
    contribution:
      '17th-century French philosopher/mathematician/biologist referenced for reductionist/scientific view of living systems.',
  },
  {
    scientist: 'G.F. Gause',
    chapterRef: 'XII-Ch11',
    contribution:
      'Formulated the Competitive Exclusion Principle: two closely related species competing for the same limiting resources cannot coexist indefinitely.',
  },
  {
    scientist: 'Joseph Connell',
    chapterRef: 'XII-Ch11',
    contribution:
      'Field experiments on rocky Scottish sea coasts showing superior barnacle Balanus excludes smaller Chathamalus from intertidal zone.',
  },
  {
    scientist: 'Robert MacArthur',
    chapterRef: 'XII-Ch11',
    contribution:
      'Showed 5 closely related warbler species coexisted on the same tree via resource partitioning (behavioural foraging differences).',
  },
  {
    scientist: 'Edward Wilson',
    chapterRef: 'XII-Ch13',
    contribution:
      "Sociobiologist who popularised the term 'Biodiversity' to describe combined diversity at all levels of biological organisation.",
  },
  {
    scientist: 'Robert May',
    chapterRef: 'XII-Ch13',
    contribution:
      'Provided a conservative, scientifically sound global species diversity estimate of ~7 million species.',
  },
  {
    scientist: 'Alexander von Humboldt',
    chapterRef: 'XII-Ch13',
    contribution:
      'German naturalist who observed the Species–Area relationship (S = C A^Z) in South American jungles.',
  },
  {
    scientist: 'David Tilman',
    chapterRef: 'XII-Ch13',
    contribution:
      'Long-term outdoor plot experiments showing plots with more species had less year-to-year biomass variation and higher productivity.',
  },
  {
    scientist: 'Paul Ehrlich',
    chapterRef: 'XII-Ch13',
    contribution:
      "Stanford ecologist who proposed the 'Rivet Popper Hypothesis' comparing ecosystem species to airplane rivets.",
  },
  // ---- Audited NCERT Additions (20 core entries) ----
  {
    scientist: 'Gregor Mendel',
    chapterRef: 'XII-Ch4',
    contribution:
      'Conducted hybridisation experiments on garden peas for seven years (1856–1863) and proposed the laws of inheritance; published in 1865 (first application of statistical analysis and mathematical logic to biology).',
  },
  {
    scientist: 'Reginald C. Punnett',
    chapterRef: 'XII-Ch4',
    contribution:
      'British geneticist who developed the Punnett Square, a graphical representation to calculate the probability of all possible genotypes of offspring in a genetic cross.',
  },
  {
    scientist: 'de Vries, Correns & von Tschermak',
    chapterRef: 'XII-Ch4',
    contribution:
      "Three scientists who independently rediscovered Mendel's results on the inheritance of characters in 1900.",
  },
  {
    scientist: 'Walter Sutton & Theodore Boveri',
    chapterRef: 'XII-Ch4',
    contribution:
      'Noted (1902) that chromosome behaviour during meiosis is parallel to gene behaviour; argued pairing and separation of chromosomes leads to segregation of factors they carried.',
  },
  {
    scientist: 'Thomas Hunt Morgan',
    chapterRef: 'XII-Ch4',
    contribution:
      'Provided experimental verification of the chromosomal theory of inheritance using fruit flies (Drosophila melanogaster) to study sex-linked genes, linkage, and recombination.',
  },
  {
    scientist: 'Alfred Sturtevant',
    chapterRef: 'XII-Ch4',
    contribution:
      "Morgan's student who used recombination frequency between gene pairs on the same chromosome as a measure of distance between genes and mapped their positions on the chromosome.",
  },
  {
    scientist: 'Henking',
    chapterRef: 'XII-Ch4',
    contribution:
      'Traced a specific nuclear structure (X body) through spermatogenesis in a few insects (1891), observing that 50% of sperm received it while 50% did not.',
  },
  {
    scientist: 'Langdon Down',
    chapterRef: 'XII-Ch4',
    contribution:
      "First described Down's syndrome (1866), caused by an additional copy of chromosome 21 (trisomy of 21).",
  },
  {
    scientist: 'Louis Pasteur',
    chapterRef: 'XII-Ch6',
    contribution:
      'Demonstrated using pre-sterilised flasks and killed yeast that life comes only from pre-existing life, dismissing the theory of spontaneous generation.',
  },
  {
    scientist: 'Oparin & Haldane',
    chapterRef: 'XII-Ch6',
    contribution:
      'Oparin (Russia) and Haldane (England) proposed that the first form of life came from pre-existing non-living organic molecules (e.g., RNA, protein) and was preceded by chemical evolution.',
  },
  {
    scientist: 'S.L. Miller',
    chapterRef: 'XII-Ch6',
    contribution:
      'American scientist who (1953) created electric discharge in a closed flask containing CH₄, H₂, NH₃ and water vapour at 800°C and observed formation of amino acids.',
  },
  {
    scientist: 'Charles Darwin',
    chapterRef: 'XII-Ch6',
    contribution:
      'From observations on the voyage of H.M.S. Beagle, proposed natural selection as a mechanism of evolution; branching descent and natural selection are the two key concepts of Darwinian Theory.',
  },
  {
    scientist: 'Alfred Wallace',
    chapterRef: 'XII-Ch6',
    contribution:
      'Naturalist who worked in the Malay Archipelago and independently arrived at conclusions similar to Charles Darwin around the same time.',
  },
  {
    scientist: 'Ernst Heckel',
    chapterRef: 'XII-Ch6',
    contribution:
      'Proposed embryological support for evolution based on embryonic features common to all vertebrates that are absent in adults.',
  },
  {
    scientist: 'Karl Ernst von Baer',
    chapterRef: 'XII-Ch6',
    contribution:
      "Disapproved Ernst Heckel's proposal by noting that embryos never pass through the adult stages of other animals.",
  },
  {
    scientist: 'Lamarck',
    chapterRef: 'XII-Ch6',
    contribution:
      'French naturalist who, before Darwin, stated that evolution of life forms occurred driven by use and disuse of organs.',
  },
  {
    scientist: 'Thomas Malthus',
    chapterRef: 'XII-Ch6',
    contribution:
      "Author of work on populations that possibly influenced Darwin's observations on natural selection and limited natural resources.",
  },
  {
    scientist: 'Hugo deVries',
    chapterRef: 'XII-Ch6',
    contribution:
      'From work on evening primrose (early 20th century), brought forth the idea of mutations (random, directionless large differences) causing speciation — saltation (single-step large mutation).',
  },
  {
    scientist: 'Hardy–Weinberg',
    chapterRef: 'XII-Ch6',
    contribution:
      'Hardy–Weinberg principle: allele frequencies in a population are stable and constant from generation to generation (genetic equilibrium; sum of allelic frequencies is 1).',
  },
  {
    scientist: 'Verhulst–Pearl',
    chapterRef: 'XII-Ch11',
    contribution:
      'Named the logistic population growth model (sigmoid curve) described by dN/dt = rN((K − N)/K).',
  },
];

// ============================================================================
// PART 4: ALL SHAPES & SIZES MENTIONED (87 entries: 60 Sizes + 27 Shapes)
// ============================================================================
const RAW_SHAPES_SIZES: RawShapeSize[] = [
  // 4A. Quantitative Sizes & Measurements (29 entries)
  {
    subpart: 'sizes',
    structure: 'Viruses',
    chapterRef: 'XI-Ch8',
    detail:
      '0.02 – 0.2 µm (sub-microscopic; Viroids are smaller than viruses; Prions are similar in size to viruses)',
  },
  {
    subpart: 'sizes',
    structure: 'PPLO (Pleuro Pneumonia Like Organisms)',
    chapterRef: 'XI-Ch8',
    detail: 'About 0.1 µm',
  },
  {
    subpart: 'sizes',
    structure: 'Mycoplasmas (Smallest cells)',
    chapterRef: 'XI-Ch8',
    detail: '0.3 µm in length',
  },
  {
    subpart: 'sizes',
    structure: 'Typical Bacteria',
    chapterRef: 'XI-Ch8',
    detail: '1 – 2 µm (general bacteria range: 3 to 5 µm)',
  },
  {
    subpart: 'sizes',
    structure: 'Human Red Blood Cells (RBCs)',
    chapterRef: 'XI-Ch8',
    detail: 'About 7.0 µm in diameter',
  },
  {
    subpart: 'sizes',
    structure: 'Typical Eukaryotic Cell',
    chapterRef: 'XI-Ch8',
    detail: '10 – 20 µm',
  },
  {
    subpart: 'sizes',
    structure: 'Largest Isolated Single Cell',
    chapterRef: 'XI-Ch8',
    detail: 'Egg of an ostrich',
  },
  {
    subpart: 'sizes',
    structure: 'Longest Cells',
    chapterRef: 'XI-Ch8',
    detail: 'Nerve cells (branched and long)',
  },
  {
    subpart: 'sizes',
    structure: 'Prokaryotic Ribosomes (70S)',
    chapterRef: 'XI-Ch8',
    detail: 'About 15 nm by 20 nm (subunits 50S + 30S; Eukaryotic 80S = 60S + 40S)',
  },
  {
    subpart: 'sizes',
    structure: 'Golgi Cisternae',
    chapterRef: 'XI-Ch8',
    detail: '0.5 µm to 1.0 µm in diameter',
  },
  {
    subpart: 'sizes',
    structure: 'Mitochondria',
    chapterRef: 'XI-Ch8',
    detail: 'Diameter: 0.2 – 1.0 µm (average 0.5 µm); Length: 1.0 – 4.1 µm',
  },
  {
    subpart: 'sizes',
    structure: 'Chloroplasts',
    chapterRef: 'XI-Ch8',
    detail: 'Length: 5 – 10 µm; Width: 2 – 4 µm',
  },
  {
    subpart: 'sizes',
    structure: 'Perinuclear Space',
    chapterRef: 'XI-Ch8',
    detail: '10 to 50 nm (space between inner and outer nuclear membranes)',
  },
  {
    subpart: 'sizes',
    structure: 'Acid-soluble Biomolecules (Micromolecules)',
    chapterRef: 'XI-Ch9',
    detail: 'Molecular weight ~18 to 800 Daltons (Da); Biomacromolecules: >= 10,000 Da',
  },
  {
    subpart: 'sizes',
    structure: 'Photosystems Absorption Peaks',
    chapterRef: 'XI-Ch11',
    detail: 'PS I (P700): 700 nm; PS II (P680): 680 nm',
  },
  {
    subpart: 'sizes',
    structure: 'Watermelon Cell Growth',
    chapterRef: 'XI-Ch13',
    detail: 'Cells may increase in size by up to 3,50,000 times',
  },
  {
    subpart: 'sizes',
    structure: 'Alveolar Diffusion Membrane',
    chapterRef: 'XI-Ch14',
    detail: 'Total thickness is much less than a millimetre (< 1 mm)',
  },
  {
    subpart: 'sizes',
    structure: 'Human Heart',
    chapterRef: 'XI-Ch15',
    detail: 'Size of a clenched fist',
  },
  {
    subpart: 'sizes',
    structure: 'Human Kidney',
    chapterRef: 'XI-Ch16',
    detail: 'Length: 10–12 cm; Width: 5–7 cm; Thickness: 2–3 cm; Average weight: 120–170 g',
  },
  {
    subpart: 'sizes',
    structure: 'Kelps (Brown Algae) & Eucalyptus',
    chapterRef: 'XI-Ch3',
    detail:
      'Kelps: up to 100 metres height; Eucalyptus: over 100 metres; Smallest angiosperm: Wolffia',
  },
  {
    subpart: 'sizes',
    structure: 'Pollen Grains',
    chapterRef: 'XII-Ch1',
    detail: 'About 25 – 50 µm (micrometres) in diameter',
  },
  {
    subpart: 'sizes',
    structure: 'Amorphophallus Flower',
    chapterRef: 'XII-Ch1',
    detail: 'Tallest flower — about 6 feet in height',
  },
  {
    subpart: 'sizes',
    structure: 'DNA Double Helix Dimensions',
    chapterRef: 'XII-Ch5',
    detail: 'Pitch of helix: 3.4 nm (10 bp/turn); Distance between consecutive bp: 0.34 nm',
  },
  {
    subpart: 'sizes',
    structure: 'Mammalian DNA vs Nucleus Size',
    chapterRef: 'XII-Ch5',
    detail: 'Diploid DNA length: ~2.2 metres (6.6 x 10^9 bp); Typical nucleus dimension: ~10^-6 m',
  },
  {
    subpart: 'sizes',
    structure: 'E. coli DNA Length',
    chapterRef: 'XII-Ch5',
    detail: '1.36 mm (4.6 x 10^6 bp)',
  },
  {
    subpart: 'sizes',
    structure: 'VNTR (Satellite DNA) Size',
    chapterRef: 'XII-Ch5',
    detail: 'Varies from 0.1 to 20 kb',
  },
  {
    subpart: 'sizes',
    structure: 'Thymus Gland',
    chapterRef: 'XII-Ch7',
    detail: 'Quite large at birth; keeps reducing in size with age to very small by puberty',
  },
  {
    subpart: 'sizes',
    structure: 'Biogas Plant Concrete Tank',
    chapterRef: 'XII-Ch8',
    detail: '10 – 15 feet deep',
  },
  {
    subpart: 'sizes',
    structure: 'Bioreactor Culture Capacity',
    chapterRef: 'XII-Ch9',
    detail: 'Large volumes of 100 – 1000 litres',
  },

  // 4B. Morphological & Anatomical Shapes (16 entries)
  {
    subpart: 'shapes',
    structure: 'Bacteria (4 basic shapes)',
    chapterRef: 'XI-Ch2 & Ch8',
    detail:
      'Coccus (spherical), Bacillus (rod-shaped), Vibrium (comma-shaped), Spirillum (spiral)',
  },
  {
    subpart: 'shapes',
    structure: 'Viral Capsomeres & TMV',
    chapterRef: 'XI-Ch2 & XII-Ch8',
    detail:
      'Capsomeres arranged in helical or polyhedral geometric forms; Tobacco Mosaic Virus (TMV) is rod-shaped',
  },
  {
    subpart: 'shapes',
    structure: 'Algal Chloroplasts & Zoospores',
    chapterRef: 'XI-Ch3',
    detail:
      'Green algae chloroplasts: discoid, plate-like, reticulate, cup-shaped, spiral, or ribbon-shaped; Brown algae zoospores & gametes: pyriform (pear-shaped)',
  },
  {
    subpart: 'shapes',
    structure: 'Bryophyte Archegonium',
    chapterRef: 'XI-Ch3',
    detail: 'Flask-shaped female sex organ producing a single egg',
  },
  {
    subpart: 'shapes',
    structure: 'Cnidaria Body Forms',
    chapterRef: 'XI-Ch4',
    detail:
      'Polyp: sessile and cylindrical (Hydra, Adamsia); Medusa: umbrella-shaped and free-swimming (Aurelia)',
  },
  {
    subpart: 'shapes',
    structure: 'Aschelminthes & Hemichordata',
    chapterRef: 'XI-Ch4',
    detail:
      'Aschelminthes: circular in cross-section (roundworms), worm-shaped/elongated; Hemichordata: cylindrical body (proboscis, collar, trunk)',
  },
  {
    subpart: 'shapes',
    structure: 'Corolla & Monocot Scutellum',
    chapterRef: 'XI-Ch5',
    detail:
      'Corolla: tubular, bell-shaped, funnel-shaped, or wheel-shaped; Scutellum: one large shield-shaped cotyledon',
  },
  {
    subpart: 'shapes',
    structure: 'Stomatal Guard Cells & Endodermis',
    chapterRef: 'XI-Ch6',
    detail:
      'Dicot guard cells: bean-shaped; Grass (monocot) guard cells: dumb-bell shaped; Root endodermis: single layer of barrel-shaped cells; Spongy parenchyma: oval or round',
  },
  {
    subpart: 'shapes',
    structure: 'Frog Eyes & Larva',
    chapterRef: 'XI-Ch7',
    detail: 'Frog eyes: spherical structures in skull orbit; Larva: tadpole',
  },
  {
    subpart: 'shapes',
    structure: 'Human & Plant Cell Shapes',
    chapterRef: 'XI-Ch8',
    detail:
      'RBCs: round & biconcave; WBCs: amoeboid; Columnar epithelium: long & narrow; Nerve cell: branched & long; Tracheid: elongated; Mesophyll: round & oval; General cells: disc-like, polygonal, columnar, cuboid, thread-like, or irregular',
  },
  {
    subpart: 'shapes',
    structure: 'Cell Organelles & Structures',
    chapterRef: 'XI-Ch8 & Ch10',
    detail:
      'ER: network of tiny tubular structures; Golgi cisternae: flat, disc-shaped sacs; Mitochondria: sausage-shaped or cylindrical; Chloroplasts: lens-shaped, oval, spherical, discoid, or ribbon-like; Centrioles: cylindrical; Nucleoli: spherical; Kinetochores: small disc-shaped structures on centromere; Chiasmata: X-shaped structures',
  },
  {
    subpart: 'shapes',
    structure: 'Starch & Z-Scheme',
    chapterRef: 'XI-Ch9 & Ch11',
    detail:
      'Starch: helical secondary structure (holds I2); Light reaction electron transport: Z-shaped scheme on redox potential scale',
  },
  {
    subpart: 'shapes',
    structure: 'Human Thoracic, Renal & Skeletal Shapes',
    chapterRef: 'XI-Ch14–17',
    detail:
      "Diaphragm: dome-shaped; Kidneys: bean-shaped; Renal pelvis: broad funnel-shaped; Henle's loop: hairpin-shaped; Vasa recta: U-shaped; Hyoid bone: U-shaped; Patella (knee cap): cup-shaped; Myosin head: globular",
  },
  {
    subpart: 'shapes',
    structure: 'Pollen & Embryo Stages',
    chapterRef: 'XII-Ch1',
    detail:
      'Pollen grains: generally spherical; Vegetative cell nucleus: large & irregularly shaped; Generative cell: spindle-shaped; Developing embryo stages: globular → heart-shaped → mature; Hypocotyl: cylindrical',
  },
  {
    subpart: 'shapes',
    structure: 'Spleen & Bioreactor',
    chapterRef: 'XII-Ch7 & Ch9',
    detail:
      'Spleen: large bean-shaped lymphoid organ; Stirred-tank bioreactor: cylindrical or with a curved base',
  },
  {
    subpart: 'shapes',
    structure: 'Population Growth & Age Pyramids',
    chapterRef: 'XII-Ch11 & Ch12',
    detail:
      'Exponential growth curve: J-shaped; Logistic growth curve: Sigmoid (S-shaped); Age pyramids: triangular (expanding), bell-shaped (stable), urn-shaped (declining); Ecological pyramids: upright or inverted pyramid shape',
  },
  // ---- Audited NCERT Additions: Sizes & Measurements (31 entries) ----
  {
    subpart: 'sizes',
    structure: 'Plant Cell Vacuole Volume',
    chapterRef: 'XI-Ch8',
    detail: 'Occupies up to 90% of the volume of a plant cell',
  },
  {
    subpart: 'sizes',
    structure: 'Human Erythrocyte (RBC) Membrane Composition',
    chapterRef: 'XI-Ch8',
    detail: 'Approximately 52% protein and 40% lipids',
  },
  {
    subpart: 'sizes',
    structure: 'Living Tissue Chemical Mass (Water & Proteins)',
    chapterRef: 'XI-Ch9',
    detail:
      'Water: 70–90% of total cellular mass; Proteins: 10–15%; Small biomolecules: < 1000 Da (lipids <= 800 Da)',
  },
  {
    subpart: 'sizes',
    structure: 'Enzyme Temperature Stability & Rule of Thumb',
    chapterRef: 'XI-Ch9',
    detail:
      'Normal enzymes damaged above 40°C; thermophilic enzymes stable up to 80°–90°C; reaction rate doubles or halves per 10°C change',
  },
  {
    subpart: 'sizes',
    structure: 'Carbonic Anhydrase Rate Acceleration',
    chapterRef: 'XI-Ch9',
    detail: 'Accelerates the reaction rate by about 10 million times',
  },
  {
    subpart: 'sizes',
    structure: 'Interphase Duration',
    chapterRef: 'XI-Ch10',
    detail: 'Lasts more than 95% of the duration of the cell cycle',
  },
  {
    subpart: 'sizes',
    structure: 'Photosynthesis Light Saturation & CO₂ Levels',
    chapterRef: 'XI-Ch11',
    detail:
      'Light saturation: 10% of full sunlight; Atmospheric CO₂: 0.03–0.04% (up to 0.05% increases fixation)',
  },
  {
    subpart: 'sizes',
    structure: 'Yeast Alcohol Toxicity Limit',
    chapterRef: 'XI-Ch12',
    detail: 'Yeasts poison themselves to death at about 13% alcohol concentration',
  },
  {
    subpart: 'sizes',
    structure: 'Maize Root Apical Meristem Growth Rate',
    chapterRef: 'XI-Ch13',
    detail: 'Gives rise to more than 17,500 new cells per hour',
  },
  {
    subpart: 'sizes',
    structure: 'Human Breathing Rate & Respiratory Volumes',
    chapterRef: 'XI-Ch14',
    detail:
      'Breathing rate: 12–16/min; Tidal volume (TV): ~500 mL (6000–8000 mL/min); IRV: 2500–3000 mL; ERV: 1000–1100 mL; RV: 1100–1200 mL',
  },
  {
    subpart: 'sizes',
    structure: 'O₂ & CO₂ Transport & Delivery',
    chapterRef: 'XI-Ch14',
    detail:
      'O₂: 97% by RBCs, 3% in plasma (5 mL/100 mL oxygenated blood); CO₂: 70% as bicarbonate, 20–25% by RBCs, 7% in plasma (4 mL/100 mL deoxygenated blood); CO₂ solubility 20–25× higher than O₂',
  },
  {
    subpart: 'sizes',
    structure: 'Human Blood Composition & Cell Counts',
    chapterRef: 'XI-Ch15',
    detail:
      'Plasma: ~55% (90–92% water, 6–8% proteins); Formed elements: ~45%; Hb: 12–16 g/100 mL; RBCs: 5–5.5 million mm⁻³ (lifespan 120 days); WBCs: 6000–8000 mm⁻³; Platelets: 1,50,000–3,50,000 mm⁻³',
  },
  {
    subpart: 'sizes',
    structure: 'Human WBC Differential Counts',
    chapterRef: 'XI-Ch15',
    detail:
      'Neutrophils: 60–65% (most abundant); Lymphocytes: 20–25%; Monocytes: 6–8%; Eosinophils: 2–3%; Basophils: 0.5–1% (least abundant)',
  },
  {
    subpart: 'sizes',
    structure: 'Human Cardiac Parameters & Blood Pressure',
    chapterRef: 'XI-Ch15',
    detail:
      'Heart rate / SAN: 70–75 beats/min (avg 72); Stroke volume: ~70 mL; Cardiac output: ~5000 mL (5 L/min); Normal BP: 120/80 mm Hg (systolic/diastolic)',
  },
  {
    subpart: 'sizes',
    structure: 'Kidney Filtration, GFR & Excretion',
    chapterRef: 'XI-Ch16',
    detail:
      'Nephrons: ~1 million/kidney; Blood filtered: 1100–1200 mL/min (1/5th cardiac output); GFR: ~125 mL/min (180 L/day); Reabsorbed: ~99% (PCT: 70–80% electrolytes & water); Urine: 1–1.5 L/day; Urea: 25–30 g/day; Lungs CO₂ removal: ~200 mL/min',
  },
  {
    subpart: 'sizes',
    structure: 'Human Skeletal & Muscle Counts',
    chapterRef: 'XI-Ch17',
    detail:
      'Total bones: 206 (axial: 80; skull: 22 incl. 8 cranial; vertebral column: 26; ribs: 12 pairs; each limb: 30 bones); Longest bone: Femur; Muscles: 40–50% of adult body weight',
  },
  {
    subpart: 'sizes',
    structure: 'Pancreatic Islets of Langerhans',
    chapterRef: 'XI-Ch19',
    detail: 'About 1 to 2 million islets per human pancreas (1–2% of pancreatic tissue)',
  },
  {
    subpart: 'sizes',
    structure: 'Known & Estimated Global Species',
    chapterRef: 'XI-Ch1 & XII-Ch13',
    detail:
      'Known species: 1.7–1.8 million (XI-Ch1) / slightly >1.5 million (IUCN 2004, XII-Ch13); Robert May estimate: ~7 million',
  },
  {
    subpart: 'sizes',
    structure: 'Mature Seed Moisture Content',
    chapterRef: 'XII-Ch1',
    detail: '10–15% moisture by mass',
  },
  {
    subpart: 'sizes',
    structure: 'Human Testis, Lobules & Scrotum Temp',
    chapterRef: 'XII-Ch2',
    detail:
      'Length: 4–5 cm; Width: 2–3 cm; ~250 testicular lobules/testis (1–3 seminiferous tubules each); Scrotum temp: 2–2.5°C lower than internal body temp',
  },
  {
    subpart: 'sizes',
    structure: 'Human Ovary, Fallopian Tube & Mammary Lobes',
    chapterRef: 'XII-Ch2',
    detail: 'Ovary length: 2–4 cm; Fallopian tube length: 10–12 cm; Mammary lobes: 15–20 per breast',
  },
  {
    subpart: 'sizes',
    structure: 'Human Sperm Ejaculate & Primary Follicles',
    chapterRef: 'XII-Ch2',
    detail:
      'Ejaculate: 200–300 million sperms (≥60% normal shape & size, ≥40% vigorous motility); Primary follicles at puberty: 60,000–80,000 per ovary',
  },
  {
    subpart: 'sizes',
    structure: 'Bacteriophage, Bacterial & Human Genome Sizes',
    chapterRef: 'XII-Ch5',
    detail:
      'φ×174: 5386 nucleotides; Bacteriophage λ: 48,502 bp; E. coli: 4.6 × 10⁶ bp; Human haploid: 3.3 × 10⁹ bp (3164.7 million bp per HGP); Human diploid: 6.6 × 10⁹ bp',
  },
  {
    subpart: 'sizes',
    structure: 'Nucleosome DNA & E. coli Replication Rate',
    chapterRef: 'XII-Ch5',
    detail:
      'Typical nucleosome: 200 bp of DNA helix; E. coli replication: 18 min (~2000 bp/sec; cell divides in 20 min)',
  },
  {
    subpart: 'sizes',
    structure: 'Human Genome Project (HGP) Gene & SNP Stats',
    chapterRef: 'XII-Ch5',
    detail:
      'Avg gene: 3000 bases; Largest human gene (Dystrophin): 2.4 million bases; Total genes: ~30,000 (<2% code for proteins); Chr 1: 2968 genes (most); Chr Y: 231 genes (fewest); SNPs: ~1.4 million; Human identity: 99.9%',
  },
  {
    subpart: 'sizes',
    structure: 'Tyrannosaurus rex & Early Hominid Heights',
    chapterRef: 'XII-Ch6',
    detail:
      'Tyrannosaurus rex (biggest dinosaur): ~20 feet in height; Man-like primates (3–4 mya): not taller than 4 feet',
  },
  {
    subpart: 'sizes',
    structure: 'Human Evolution Brain Capacities',
    chapterRef: 'XII-Ch6',
    detail: 'Homo habilis: 650–800 cc; Homo erectus: ~900 cc; Neanderthal man: 1400 cc',
  },
  {
    subpart: 'sizes',
    structure: 'Miller Flask & Thermal Vent Temperatures',
    chapterRef: 'XII-Ch6 & Ch8',
    detail:
      'Miller’s electric discharge flask: 800°C; Thermal vents/geysers supporting microbes: up to 100°C',
  },
  {
    subpart: 'sizes',
    structure: 'Plasmid Copy Number',
    chapterRef: 'XII-Ch9',
    detail: '1–2 copies per cell (low) to 15–100 copies per cell (high)',
  },
  {
    subpart: 'sizes',
    structure: 'Transgenic Cow Rosie & Mice Share',
    chapterRef: 'XII-Ch10',
    detail: 'Rosie’s human protein-enriched milk: 2.4 g/L; Mice: >95% of all existing transgenic animals',
  },
  {
    subpart: 'sizes',
    structure: 'Global Primary Productivity & PAR',
    chapterRef: 'XII-Ch12',
    detail:
      'Biosphere annual NPP: ~170 billion tons (dry weight); Oceans (~70% surface): only 55 billion tons; PAR: <50% of incident solar radiation (plants capture 2–10% of PAR); 10% law',
  },
  // ---- Audited NCERT Additions: Shapes (11 entries) ----
  {
    subpart: 'shapes',
    structure: 'Conifer Leaves & Gymnosperm Cones',
    chapterRef: 'XI-Ch3',
    detail:
      'Conifer leaves: needle-like (reduce surface area); Sporophylls: spirally arranged into lax or compact cones/strobili',
  },
  {
    subpart: 'shapes',
    structure: 'Platyhelminthes & Notochord',
    chapterRef: 'XI-Ch4',
    detail:
      'Platyhelminthes: dorso-ventrally flattened body (flatworms); Notochord: mesodermally derived rod-like structure on dorsal side',
  },
  {
    subpart: 'shapes',
    structure: 'Frog Internal Organ Shapes',
    chapterRef: 'XI-Ch7',
    detail:
      'Tongue: bilobed; Lungs: elongated sac-like; Sinus venosus: triangular; Kidneys: bean-like; Testes: yellowish ovoid; Intestine: finger-like villi',
  },
  {
    subpart: 'shapes',
    structure: 'Chromosome Types (Centromere Position)',
    chapterRef: 'XI-Ch8',
    detail:
      'Metacentric: middle centromere (2 equal arms); Sub-metacentric: slightly off-centre (1 shorter, 1 longer arm); Acrocentric: close to end (1 extremely short, 1 very long arm); Telocentric: terminal centromere',
  },
  {
    subpart: 'shapes',
    structure: 'Collagen, Pili & Cilia/Flagella',
    chapterRef: 'XI-Ch8',
    detail:
      'Collagen: triple helical structure; Pili: elongated tubular structures; Cilia: small oar-like outgrowths; Flagella: thin filamentous extensions',
  },
  {
    subpart: 'shapes',
    structure: 'Alveoli, Bowman’s Capsule & Medullary Pyramids',
    chapterRef: 'XI-Ch14 & Ch16',
    detail:
      'Alveoli: thin irregular-walled bag-like structures; Bowman’s capsule: double-walled cup-like; Medullary pyramids: conical masses',
  },
  {
    subpart: 'shapes',
    structure: 'Scapula & Actin/Myosin Filaments',
    chapterRef: 'XI-Ch17',
    detail:
      'Scapula: large triangular flat bone; Actin & myosin proteins: rod-like; F-actin: two helically wound strands; G-actin: globular monomer',
  },
  {
    subpart: 'shapes',
    structure: 'Water-Pollinated Pollen Grains',
    chapterRef: 'XII-Ch1',
    detail: 'Long, ribbon-like (carried passively inside water)',
  },
  {
    subpart: 'shapes',
    structure: 'Female Reproductive Tract Shapes',
    chapterRef: 'XII-Ch2',
    detail:
      'Infundibulum: funnel-shaped with finger-like fimbriae; Uterus: inverted pear shape; Clitoris: tiny finger-like structure',
  },
  {
    subpart: 'shapes',
    structure: 'Testis, Sperm Head & Chorionic Villi',
    chapterRef: 'XII-Ch2',
    detail:
      'Testis: oval; Sperm head: elongated haploid nucleus with cap-like acrosome; Chorionic villi: finger-like projections on trophoblast',
  },
  {
    subpart: 'shapes',
    structure: 'Sickle-Cell RBC Shape Change',
    chapterRef: 'XII-Ch4',
    detail:
      'Normal biconcave disc → elongated sickle-like structure under low oxygen tension',
  },
];

let globalOrder = 1;

export const BIO_VAULT_ENTRIES: BioVaultEntry[] = [
  ...RAW_EXAMPLES.map((item, idx): BioVaultEntry => ({
    id: `bv-ex-${idx + 1}`,
    order: globalOrder++,
    part: 'examples',
    classLevel: item.classLevel,
    chapterRef: item.chapterRef,
    prompt: item.topic,
    promptMeta: item.chapterRef,
    answer: item.examples,
    facts: parseSemicolonFacts(item.examples),
  })),
  ...RAW_YEARS.map((item, idx): BioVaultEntry => ({
    id: `bv-yr-${idx + 1}`,
    order: globalOrder++,
    part: 'years',
    classLevel: inferClassLevel(item.chapterRef),
    chapterRef: item.chapterRef,
    prompt: item.year,
    promptMeta: item.chapterRef,
    answer: item.significance,
    facts: parseSemicolonFacts(item.significance),
  })),
  ...RAW_SCIENTISTS.map((item, idx): BioVaultEntry => ({
    id: `bv-sc-${idx + 1}`,
    order: globalOrder++,
    part: 'scientists',
    classLevel: inferClassLevel(item.chapterRef),
    chapterRef: item.chapterRef,
    prompt: item.scientist,
    promptMeta: item.chapterRef,
    answer: item.contribution,
    facts: parseSemicolonFacts(item.contribution),
  })),
  ...RAW_SHAPES_SIZES.map((item, idx): BioVaultEntry => ({
    id: `bv-ss-${idx + 1}`,
    order: globalOrder++,
    part: 'shapes-sizes',
    subpart: item.subpart,
    classLevel: inferClassLevel(item.chapterRef),
    chapterRef: item.chapterRef,
    prompt: item.structure,
    promptMeta: `${item.chapterRef} · ${
      item.subpart === 'sizes' ? 'Size & Measurement' : 'Morphological Shape'
    }`,
    answer: item.detail,
    facts: parseSemicolonFacts(item.detail),
  })),
];

export const BIO_VAULT_PART_COUNTS: Record<BioVaultPart, number> = {
  examples: RAW_EXAMPLES.length,
  years: RAW_YEARS.length,
  scientists: RAW_SCIENTISTS.length,
  'shapes-sizes': RAW_SHAPES_SIZES.length,
};
