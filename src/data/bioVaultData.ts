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
// PART 1: COMPLETE CHAPTER-WISE BIOLOGICAL EXAMPLES (75 entries, Pages 2–11)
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
];

// ============================================================================
// PART 2: ALL YEARS MENTIONED & WHY THEY ARE IMPORTANT (55 entries, Pages 11–15)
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
    chapterRef: 'XII-Ch3',
    significance: 'World population was approximately 2 billion (2,000 million).',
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
    chapterRef: 'XI-Ch8 & XII-Ch5',
    significance:
      'James Watson & Francis Crick proposed the Double Helix model of DNA; George Palade observed ribosomes under the electron microscope.',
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
];

// ============================================================================
// PART 3: ALL SCIENTISTS & THEIR CONTRIBUTIONS (68 entries, Pages 15–19)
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
];

// ============================================================================
// PART 4: ALL SHAPES & SIZES MENTIONED (45 entries: 29 Sizes + 16 Shapes, Pages 20–22)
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
