export type BioVisualKind = 'diagram' | 'table' | 'chart';
export type BioClassLevel = 11 | 12;

export interface BioVisualCrop {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface BioLabVisual {
  id: string;
  order: number;
  classLevel: BioClassLevel;
  chapterId: string;
  chapterNum: number;
  chapterTitle: string;
  pdfPage: number;
  code: string;
  kind: BioVisualKind;
  sourcePage: string;
  caption: string;
  crop: BioVisualCrop;
}

export interface BioLabChapterMeta {
  id: string;
  classLevel: BioClassLevel;
  chapterNum: number;
  title: string;
  count: number;
}

export const BIO_LAB_PDF_URLS: Record<BioClassLevel, string> = {
  11: '/assets/aistudio/ncert_class11_diagrams_charts_tables__1__e6fc90b5.pdf',
  12: '/assets/aistudio/ncert_class12_diagrams_charts_tables_1b04d1f4.pdf',
};

export const BIO_LAB_CHAPTERS: BioLabChapterMeta[] = [
  {
    "id": "c11-ch1",
    "classLevel": 11,
    "chapterNum": 1,
    "title": "The Living World",
    "count": 2
  },
  {
    "id": "c11-ch2",
    "classLevel": 11,
    "chapterNum": 2,
    "title": "Biological Classification",
    "count": 7
  },
  {
    "id": "c11-ch3",
    "classLevel": 11,
    "chapterNum": 3,
    "title": "Plant Kingdom",
    "count": 6
  },
  {
    "id": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "title": "Animal Kingdom",
    "count": 27
  },
  {
    "id": "c11-ch5",
    "classLevel": 11,
    "chapterNum": 5,
    "title": "Morphology of Flowering Plants",
    "count": 17
  },
  {
    "id": "c11-ch6",
    "classLevel": 11,
    "chapterNum": 6,
    "title": "Anatomy of Flowering Plants",
    "count": 5
  },
  {
    "id": "c11-ch7",
    "classLevel": 11,
    "chapterNum": 7,
    "title": "Structural Organisation in Animals",
    "count": 4
  },
  {
    "id": "c11-ch8",
    "classLevel": 11,
    "chapterNum": 8,
    "title": "Cell: The Unit of Life",
    "count": 13
  },
  {
    "id": "c11-ch9",
    "classLevel": 11,
    "chapterNum": 9,
    "title": "Biomolecules",
    "count": 11
  },
  {
    "id": "c11-ch10",
    "classLevel": 11,
    "chapterNum": 10,
    "title": "Cell Cycle and Cell Division",
    "count": 6
  },
  {
    "id": "c11-ch11",
    "classLevel": 11,
    "chapterNum": 11,
    "title": "Photosynthesis in Higher Plants",
    "count": 12
  },
  {
    "id": "c11-ch12",
    "classLevel": 11,
    "chapterNum": 12,
    "title": "Respiration in Plants",
    "count": 6
  },
  {
    "id": "c11-ch13",
    "classLevel": 11,
    "chapterNum": 13,
    "title": "Plant Growth and Development",
    "count": 11
  },
  {
    "id": "c11-ch14",
    "classLevel": 11,
    "chapterNum": 14,
    "title": "Breathing and Exchange of Gases",
    "count": 6
  },
  {
    "id": "c11-ch15",
    "classLevel": 11,
    "chapterNum": 15,
    "title": "Body Fluids and Circulation",
    "count": 5
  },
  {
    "id": "c11-ch16",
    "classLevel": 11,
    "chapterNum": 16,
    "title": "Excretory Products and their Elimination",
    "count": 6
  },
  {
    "id": "c11-ch17",
    "classLevel": 11,
    "chapterNum": 17,
    "title": "Locomotion and Movement",
    "count": 10
  },
  {
    "id": "c11-ch18",
    "classLevel": 11,
    "chapterNum": 18,
    "title": "Neural Control and Coordination",
    "count": 4
  },
  {
    "id": "c11-ch19",
    "classLevel": 11,
    "chapterNum": 19,
    "title": "Chemical Coordination and Integration",
    "count": 6
  },
  {
    "id": "c12-ch1",
    "classLevel": 12,
    "chapterNum": 1,
    "title": "Sexual Reproduction in Flowering Plants",
    "count": 15
  },
  {
    "id": "c12-ch3",
    "classLevel": 12,
    "chapterNum": 3,
    "title": "Reproductive Health",
    "count": 6
  },
  {
    "id": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "title": "Molecular Basis of Inheritance",
    "count": 20
  },
  {
    "id": "c12-ch7",
    "classLevel": 12,
    "chapterNum": 7,
    "title": "Human Health and Disease",
    "count": 11
  },
  {
    "id": "c12-ch8",
    "classLevel": 12,
    "chapterNum": 8,
    "title": "Microbes in Human Welfare",
    "count": 8
  },
  {
    "id": "c12-ch9",
    "classLevel": 12,
    "chapterNum": 9,
    "title": "Biotechnology: Principles and Processes",
    "count": 7
  },
  {
    "id": "c12-ch10",
    "classLevel": 12,
    "chapterNum": 10,
    "title": "Biotechnology and its Applications",
    "count": 3
  },
  {
    "id": "c12-ch11",
    "classLevel": 12,
    "chapterNum": 11,
    "title": "Organisms and Populations",
    "count": 6
  },
  {
    "id": "c12-ch12",
    "classLevel": 12,
    "chapterNum": 12,
    "title": "Ecosystem",
    "count": 8
  },
  {
    "id": "c12-ch13",
    "classLevel": 12,
    "chapterNum": 13,
    "title": "Biodiversity and Conservation",
    "count": 2
  }
];

export const BIO_LAB_VISUALS: BioLabVisual[] = [
  {
    "id": "bio-11-1",
    "order": 1,
    "chapterId": "c11-ch1",
    "classLevel": 11,
    "chapterNum": 1,
    "chapterTitle": "The Living World",
    "pdfPage": 3,
    "code": "Figure 1.1",
    "kind": "diagram",
    "sourcePage": "Source p. 8",
    "caption": "Taxonomic categories showing hierarchial arrangement in ascending order",
    "crop": {
      "x": 0.1097,
      "y": 0.1488,
      "w": 0.3366,
      "h": 0.4214
    }
  },
  {
    "id": "bio-11-2",
    "order": 2,
    "chapterId": "c11-ch1",
    "classLevel": 11,
    "chapterNum": 1,
    "chapterTitle": "The Living World",
    "pdfPage": 4,
    "code": "Table 1.1",
    "kind": "table",
    "sourcePage": "Source p. 8",
    "caption": "Organisms with their Taxonomic Categories",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.2512
    }
  },
  {
    "id": "bio-11-3",
    "order": 3,
    "chapterId": "c11-ch2",
    "classLevel": 11,
    "chapterNum": 2,
    "chapterTitle": "Biological Classification",
    "pdfPage": 4,
    "code": "Table 2.1",
    "kind": "table",
    "sourcePage": "Source p. 11",
    "caption": "Characteristics of the Five Kingdoms",
    "crop": {
      "x": 0.0756,
      "y": 0.4757,
      "w": 0.8496,
      "h": 0.3563
    }
  },
  {
    "id": "bio-11-4",
    "order": 4,
    "chapterId": "c11-ch2",
    "classLevel": 11,
    "chapterNum": 2,
    "chapterTitle": "Biological Classification",
    "pdfPage": 5,
    "code": "Figure 2.1",
    "kind": "diagram",
    "sourcePage": "Source p. 12",
    "caption": "Bacteria of different shapes",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.1292
    }
  },
  {
    "id": "bio-11-5",
    "order": 5,
    "chapterId": "c11-ch2",
    "classLevel": 11,
    "chapterNum": 2,
    "chapterTitle": "Biological Classification",
    "pdfPage": 5,
    "code": "Figure 2.2",
    "kind": "diagram",
    "sourcePage": "Source p. 13",
    "caption": "A filamentous blue-green algae – Nostoc",
    "crop": {
      "x": 0.0756,
      "y": 0.2993,
      "w": 0.4046,
      "h": 0.343
    }
  },
  {
    "id": "bio-11-6",
    "order": 6,
    "chapterId": "c11-ch2",
    "classLevel": 11,
    "chapterNum": 2,
    "chapterTitle": "Biological Classification",
    "pdfPage": 6,
    "code": "Figure 2.3",
    "kind": "diagram",
    "sourcePage": "Source p. 14",
    "caption": "A dividing bacterium",
    "crop": {
      "x": 0.203,
      "y": 0.0891,
      "w": 0.5963,
      "h": 0.3082
    }
  },
  {
    "id": "bio-11-7",
    "order": 7,
    "chapterId": "c11-ch2",
    "classLevel": 11,
    "chapterNum": 2,
    "chapterTitle": "Biological Classification",
    "pdfPage": 7,
    "code": "Figure 2.4",
    "kind": "diagram",
    "sourcePage": "Source p. 15",
    "caption": "(a) Dinoflagellates (b) Euglena (c) Slime mould (d) Paramoecium",
    "crop": {
      "x": 0.179,
      "y": 0.0891,
      "w": 0.1979,
      "h": 0.4214
    }
  },
  {
    "id": "bio-11-8",
    "order": 8,
    "chapterId": "c11-ch2",
    "classLevel": 11,
    "chapterNum": 2,
    "chapterTitle": "Biological Classification",
    "pdfPage": 7,
    "code": "Figure 2.5",
    "kind": "diagram",
    "sourcePage": "Source p. 17",
    "caption": "Fungi: (a) Mucor (b) Aspergillus (c) Agaricus",
    "crop": {
      "x": 0.6126,
      "y": 0.0891,
      "w": 0.2206,
      "h": 0.4214
    }
  },
  {
    "id": "bio-11-9",
    "order": 9,
    "chapterId": "c11-ch2",
    "classLevel": 11,
    "chapterNum": 2,
    "chapterTitle": "Biological Classification",
    "pdfPage": 8,
    "code": "Figure 2.6",
    "kind": "diagram",
    "sourcePage": "Source p. 20",
    "caption": "(a) Tobacco Mosaic Virus (TMV) (b) Bacteriophage",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.3127
    }
  },
  {
    "id": "bio-11-10",
    "order": 10,
    "chapterId": "c11-ch3",
    "classLevel": 11,
    "chapterNum": 3,
    "chapterTitle": "Plant Kingdom",
    "pdfPage": 9,
    "code": "Figure 3.1",
    "kind": "diagram",
    "sourcePage": "Source p. 25",
    "caption": "Algae: (a) Green algae (i) Volvox (ii) Ulothrix (b) Brown algae (i) Laminaria (ii) Fucus (iii) Dictyota (c) Red algae (i) Porphyra (ii) Polysiphonia",
    "crop": {
      "x": 0.1614,
      "y": 0.1363,
      "w": 0.6782,
      "h": 0.6565
    }
  },
  {
    "id": "bio-11-11",
    "order": 11,
    "chapterId": "c11-ch3",
    "classLevel": 11,
    "chapterNum": 3,
    "chapterTitle": "Plant Kingdom",
    "pdfPage": 10,
    "code": "Table 3.1",
    "kind": "table",
    "sourcePage": "Source p. 27",
    "caption": "Divisions of Algae and their Main Characteristics",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.2699
    }
  },
  {
    "id": "bio-11-12",
    "order": 12,
    "chapterId": "c11-ch3",
    "classLevel": 11,
    "chapterNum": 3,
    "chapterTitle": "Plant Kingdom",
    "pdfPage": 11,
    "code": "Figure 3.2",
    "kind": "diagram",
    "sourcePage": "Source p. 28",
    "caption": "Bryophytes: Marchantia (a) Female thallus (b) Male thallus; Mosses – (c) Funaria (d) Sphagnum",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.5755
    }
  },
  {
    "id": "bio-11-13",
    "order": 13,
    "chapterId": "c11-ch3",
    "classLevel": 11,
    "chapterNum": 3,
    "chapterTitle": "Plant Kingdom",
    "pdfPage": 12,
    "code": "Figure 3.3",
    "kind": "diagram",
    "sourcePage": "Source p. 31",
    "caption": "Pteridophytes: (a) Selaginella (b) Equisetum (c) Fern (d) Salvinia",
    "crop": {
      "x": 0.1361,
      "y": 0.0891,
      "w": 0.7286,
      "h": 0.6565
    }
  },
  {
    "id": "bio-11-14",
    "order": 14,
    "chapterId": "c11-ch3",
    "classLevel": 11,
    "chapterNum": 3,
    "chapterTitle": "Plant Kingdom",
    "pdfPage": 13,
    "code": "Figure 3.4",
    "kind": "diagram",
    "sourcePage": "Source p. 33",
    "caption": "Gymnosperms: (a) Cycas (b) Pinus (c) Ginkgo",
    "crop": {
      "x": 0.1727,
      "y": 0.0891,
      "w": 0.2105,
      "h": 0.4214
    }
  },
  {
    "id": "bio-11-15",
    "order": 15,
    "chapterId": "c11-ch3",
    "classLevel": 11,
    "chapterNum": 3,
    "chapterTitle": "Plant Kingdom",
    "pdfPage": 14,
    "code": "Figure 3.5",
    "kind": "diagram",
    "sourcePage": "Source p. 34",
    "caption": "Angiosperms: (a) A dicotyledon (b) A monocotyledon",
    "crop": {
      "x": 0.1021,
      "y": 0.0891,
      "w": 0.7967,
      "h": 0.392
    }
  },
  {
    "id": "bio-11-16",
    "order": 16,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 15,
    "code": "Figure 4.1",
    "kind": "diagram",
    "sourcePage": "Source p. 38",
    "caption": "(a) Radial symmetry, (b) Bilateral symmetry",
    "crop": {
      "x": 0.1046,
      "y": 0.1363,
      "w": 0.3467,
      "h": 0.4214
    }
  },
  {
    "id": "bio-11-17",
    "order": 17,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 16,
    "code": "Figure 4.2",
    "kind": "diagram",
    "sourcePage": "Source p. 38",
    "caption": "Showing germinal layers: (a) Diploblastic (b) Triploblastic",
    "crop": {
      "x": 0.1689,
      "y": 0.0891,
      "w": 0.6631,
      "h": 0.2797
    }
  },
  {
    "id": "bio-11-18",
    "order": 18,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 16,
    "code": "Figure 4.3",
    "kind": "diagram",
    "sourcePage": "Source p. 39",
    "caption": "Diagrammatic sectional view of: (a) Coelomate (b) Pseudocoelomate (c) Acoelomate",
    "crop": {
      "x": 0.0756,
      "y": 0.4508,
      "w": 0.4046,
      "h": 0.3029
    }
  },
  {
    "id": "bio-11-19",
    "order": 19,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 17,
    "code": "Figure 4.4",
    "kind": "diagram",
    "sourcePage": "Source p. 40",
    "caption": "Broad classification of Kingdom Animalia based on common fundamental features",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.3581
    }
  },
  {
    "id": "bio-11-20",
    "order": 20,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 17,
    "code": "Figure 4.5",
    "kind": "diagram",
    "sourcePage": "Source p. 40",
    "caption": "Examples of Porifera: (a) Sycon (b) Euspongia (c) Spongilla",
    "crop": {
      "x": 0.0756,
      "y": 0.5291,
      "w": 0.4046,
      "h": 0.3474
    }
  },
  {
    "id": "bio-11-21",
    "order": 21,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 18,
    "code": "Figure 4.6",
    "kind": "diagram",
    "sourcePage": "Source p. 41",
    "caption": "Examples of Coelenterata: (a) Aurelia (Medusa) (b) Adamsia (Polyp)",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.2788
    }
  },
  {
    "id": "bio-11-22",
    "order": 22,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 18,
    "code": "Figure 4.7",
    "kind": "diagram",
    "sourcePage": "Source p. 41",
    "caption": "Diagrammatic view of Cnidoblast",
    "crop": {
      "x": 0.1109,
      "y": 0.4499,
      "w": 0.3353,
      "h": 0.3385
    }
  },
  {
    "id": "bio-11-23",
    "order": 23,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 18,
    "code": "Figure 4.8",
    "kind": "diagram",
    "sourcePage": "Source p. 42",
    "caption": "Example of Ctenophora (Pleurobrachia)",
    "crop": {
      "x": 0.5547,
      "y": 0.4499,
      "w": 0.3366,
      "h": 0.4205
    }
  },
  {
    "id": "bio-11-24",
    "order": 24,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 19,
    "code": "Figure 4.9",
    "kind": "diagram",
    "sourcePage": "Source p. 42",
    "caption": "Examples of Platyhelminthes: (a) Tape worm (b) Liver fluke",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.4
    }
  },
  {
    "id": "bio-11-25",
    "order": 25,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 20,
    "code": "Figure 4.10",
    "kind": "diagram",
    "sourcePage": "Source p. 43",
    "caption": "Example of Aschelminthes: Roundworm (Male, Female)",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2797
    }
  },
  {
    "id": "bio-11-26",
    "order": 26,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 20,
    "code": "Figure 4.11",
    "kind": "diagram",
    "sourcePage": "Source p. 43",
    "caption": "Examples of Annelida: (a) Nereis (b) Hirudinaria",
    "crop": {
      "x": 0.5206,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.4
    }
  },
  {
    "id": "bio-11-27",
    "order": 27,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 20,
    "code": "Figure 4.12",
    "kind": "diagram",
    "sourcePage": "Source p. 44",
    "caption": "Examples of Arthropoda: (a) Locust (b) Butterfly (c) Scorpion (d) Prawn",
    "crop": {
      "x": 0.0756,
      "y": 0.571,
      "w": 0.4046,
      "h": 0.2619
    }
  },
  {
    "id": "bio-11-28",
    "order": 28,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 20,
    "code": "Figure 4.13",
    "kind": "diagram",
    "sourcePage": "Source p. 44",
    "caption": "Examples of Mollusca: (a) Pila (b) Octopus",
    "crop": {
      "x": 0.5206,
      "y": 0.571,
      "w": 0.4046,
      "h": 0.2779
    }
  },
  {
    "id": "bio-11-29",
    "order": 29,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 21,
    "code": "Figure 4.14",
    "kind": "diagram",
    "sourcePage": "Source p. 45",
    "caption": "Examples of Echinodermata: (a) Asterias (b) Ophiura",
    "crop": {
      "x": 0.1172,
      "y": 0.0891,
      "w": 0.3215,
      "h": 0.4214
    }
  },
  {
    "id": "bio-11-30",
    "order": 30,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 21,
    "code": "Figure 4.15",
    "kind": "diagram",
    "sourcePage": "Source p. 45",
    "caption": "Balanoglossus",
    "crop": {
      "x": 0.5206,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.4018
    }
  },
  {
    "id": "bio-11-31",
    "order": 31,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 21,
    "code": "Figure 4.16",
    "kind": "diagram",
    "sourcePage": "Source p. 46",
    "caption": "Chordata characteristics",
    "crop": {
      "x": 0.1727,
      "y": 0.5915,
      "w": 0.6568,
      "h": 0.2423
    }
  },
  {
    "id": "bio-11-32",
    "order": 32,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 22,
    "code": "Table 4.1",
    "kind": "table",
    "sourcePage": "Source p. 46",
    "caption": "Comparison of Chordates and Non-chordates",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.1835
    }
  },
  {
    "id": "bio-11-33",
    "order": 33,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 22,
    "code": "Figure 4.17",
    "kind": "diagram",
    "sourcePage": "Source p. 46",
    "caption": "Ascidia",
    "crop": {
      "x": 0.1626,
      "y": 0.3545,
      "w": 0.2307,
      "h": 0.4205
    }
  },
  {
    "id": "bio-11-34",
    "order": 34,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 23,
    "code": "Chart (Unnumbered)",
    "kind": "chart",
    "sourcePage": "Source p. 47",
    "caption": "Division of Subphylum Vertebrata",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.2877
    }
  },
  {
    "id": "bio-11-35",
    "order": 35,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 23,
    "code": "Figure 4.18",
    "kind": "diagram",
    "sourcePage": "Source p. 47",
    "caption": "A jawless vertebrate – Petromyzon",
    "crop": {
      "x": 0.1626,
      "y": 0.4579,
      "w": 0.6757,
      "h": 0.1363
    }
  },
  {
    "id": "bio-11-36",
    "order": 36,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 24,
    "code": "Figure 4.19",
    "kind": "diagram",
    "sourcePage": "Source p. 47",
    "caption": "Example of Cartilaginous fishes: (a) Scoliodon (b) Pristis",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2574
    }
  },
  {
    "id": "bio-11-37",
    "order": 37,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 24,
    "code": "Figure 4.20",
    "kind": "diagram",
    "sourcePage": "Source p. 48",
    "caption": "Examples of Bony fishes: (a) Hippocampus (b) Catla",
    "crop": {
      "x": 0.5206,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.343
    }
  },
  {
    "id": "bio-11-38",
    "order": 38,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 24,
    "code": "Figure 4.21",
    "kind": "diagram",
    "sourcePage": "Source p. 48",
    "caption": "Examples of Amphibia: (a) Salamandra (b) Rana",
    "crop": {
      "x": 0.087,
      "y": 0.5131,
      "w": 0.3832,
      "h": 0.3759
    }
  },
  {
    "id": "bio-11-39",
    "order": 39,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 25,
    "code": "Figure 4.22",
    "kind": "diagram",
    "sourcePage": "Source p. 49",
    "caption": "Reptiles: (a) Chameleon (b) Crocodilus (c) Chelone (d) Naja",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.2165
    }
  },
  {
    "id": "bio-11-40",
    "order": 40,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 25,
    "code": "Figure 4.23",
    "kind": "diagram",
    "sourcePage": "Source p. 50",
    "caption": "Some birds: (a) Neophron (b) Struthio (c) Psittacula (d) Pavo",
    "crop": {
      "x": 0.0756,
      "y": 0.3866,
      "w": 0.8496,
      "h": 0.2031
    }
  },
  {
    "id": "bio-11-41",
    "order": 41,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 26,
    "code": "Figure 4.24",
    "kind": "diagram",
    "sourcePage": "Source p. 50",
    "caption": "Some mammals: (a) Ornithorhynchus (b) Macropus (c) Pteropus (d) Balaenoptera",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.2557
    }
  },
  {
    "id": "bio-11-42",
    "order": 42,
    "chapterId": "c11-ch4",
    "classLevel": 11,
    "chapterNum": 4,
    "chapterTitle": "Animal Kingdom",
    "pdfPage": 27,
    "code": "Table 4.2",
    "kind": "table",
    "sourcePage": "Source p. 51",
    "caption": "Salient Features of Different Phyla in the Animal Kingdom",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.5416
    }
  },
  {
    "id": "bio-11-43",
    "order": 43,
    "chapterId": "c11-ch5",
    "classLevel": 11,
    "chapterNum": 5,
    "chapterTitle": "Morphology of Flowering Plants",
    "pdfPage": 28,
    "code": "Figure 5.1",
    "kind": "diagram",
    "sourcePage": "Source p. 58",
    "caption": "Parts of a flowering plant",
    "crop": {
      "x": 0.092,
      "y": 0.1363,
      "w": 0.3719,
      "h": 0.4214
    }
  },
  {
    "id": "bio-11-44",
    "order": 44,
    "chapterId": "c11-ch5",
    "classLevel": 11,
    "chapterNum": 5,
    "chapterTitle": "Morphology of Flowering Plants",
    "pdfPage": 28,
    "code": "Figure 5.2",
    "kind": "diagram",
    "sourcePage": "Source p. 58",
    "caption": "Different types of roots: (a) Tap (b) Fibrous (c) Adventitious",
    "crop": {
      "x": 0.0756,
      "y": 0.6387,
      "w": 0.8496,
      "h": 0.2254
    }
  },
  {
    "id": "bio-11-45",
    "order": 45,
    "chapterId": "c11-ch5",
    "classLevel": 11,
    "chapterNum": 5,
    "chapterTitle": "Morphology of Flowering Plants",
    "pdfPage": 29,
    "code": "Figure 5.3",
    "kind": "diagram",
    "sourcePage": "Source p. 59",
    "caption": "The regions of the root-tip",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2503
    }
  },
  {
    "id": "bio-11-46",
    "order": 46,
    "chapterId": "c11-ch5",
    "classLevel": 11,
    "chapterNum": 5,
    "chapterTitle": "Morphology of Flowering Plants",
    "pdfPage": 29,
    "code": "Figure 5.4",
    "kind": "diagram",
    "sourcePage": "Source p. 60",
    "caption": "Structure of a leaf",
    "crop": {
      "x": 0.5597,
      "y": 0.0891,
      "w": 0.3265,
      "h": 0.4214
    }
  },
  {
    "id": "bio-11-47",
    "order": 47,
    "chapterId": "c11-ch5",
    "classLevel": 11,
    "chapterNum": 5,
    "chapterTitle": "Morphology of Flowering Plants",
    "pdfPage": 30,
    "code": "Figure 5.5",
    "kind": "diagram",
    "sourcePage": "Source p. 60",
    "caption": "Compound leaves: (a) pinnately compound (b) palmately compound",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2601
    }
  },
  {
    "id": "bio-11-48",
    "order": 48,
    "chapterId": "c11-ch5",
    "classLevel": 11,
    "chapterNum": 5,
    "chapterTitle": "Morphology of Flowering Plants",
    "pdfPage": 30,
    "code": "Figure 5.6",
    "kind": "diagram",
    "sourcePage": "Source p. 61",
    "caption": "Different types of phyllotaxy: (a) Alternate (b) Opposite (c) Whorled",
    "crop": {
      "x": 0.5206,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.3822
    }
  },
  {
    "id": "bio-11-49",
    "order": 49,
    "chapterId": "c11-ch5",
    "classLevel": 11,
    "chapterNum": 5,
    "chapterTitle": "Morphology of Flowering Plants",
    "pdfPage": 31,
    "code": "Figure 5.7",
    "kind": "diagram",
    "sourcePage": "Source p. 61",
    "caption": "Racemose inflorescence",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.3483
    }
  },
  {
    "id": "bio-11-50",
    "order": 50,
    "chapterId": "c11-ch5",
    "classLevel": 11,
    "chapterNum": 5,
    "chapterTitle": "Morphology of Flowering Plants",
    "pdfPage": 31,
    "code": "Figure 5.8",
    "kind": "diagram",
    "sourcePage": "Source p. 62",
    "caption": "Cymose inflorescence",
    "crop": {
      "x": 0.1929,
      "y": 0.5193,
      "w": 0.6164,
      "h": 0.2762
    }
  },
  {
    "id": "bio-11-51",
    "order": 51,
    "chapterId": "c11-ch5",
    "classLevel": 11,
    "chapterNum": 5,
    "chapterTitle": "Morphology of Flowering Plants",
    "pdfPage": 32,
    "code": "Figure 5.9",
    "kind": "diagram",
    "sourcePage": "Source p. 62",
    "caption": "Position of floral parts on thalamus",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.2298
    }
  },
  {
    "id": "bio-11-52",
    "order": 52,
    "chapterId": "c11-ch5",
    "classLevel": 11,
    "chapterNum": 5,
    "chapterTitle": "Morphology of Flowering Plants",
    "pdfPage": 32,
    "code": "Figure 5.10",
    "kind": "diagram",
    "sourcePage": "Source p. 63",
    "caption": "Parts of a flower",
    "crop": {
      "x": 0.0756,
      "y": 0.4,
      "w": 0.8496,
      "h": 0.1577
    }
  },
  {
    "id": "bio-11-53",
    "order": 53,
    "chapterId": "c11-ch5",
    "classLevel": 11,
    "chapterNum": 5,
    "chapterTitle": "Morphology of Flowering Plants",
    "pdfPage": 33,
    "code": "Figure 5.11",
    "kind": "diagram",
    "sourcePage": "Source p. 64",
    "caption": "Types of aestivation in corolla",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.3038
    }
  },
  {
    "id": "bio-11-54",
    "order": 54,
    "chapterId": "c11-ch5",
    "classLevel": 11,
    "chapterNum": 5,
    "chapterTitle": "Morphology of Flowering Plants",
    "pdfPage": 33,
    "code": "Figure 5.12",
    "kind": "diagram",
    "sourcePage": "Source p. 65",
    "caption": "Types of placentation",
    "crop": {
      "x": 0.2118,
      "y": 0.4748,
      "w": 0.1324,
      "h": 0.4205
    }
  },
  {
    "id": "bio-11-55",
    "order": 55,
    "chapterId": "c11-ch5",
    "classLevel": 11,
    "chapterNum": 5,
    "chapterTitle": "Morphology of Flowering Plants",
    "pdfPage": 34,
    "code": "Figure 5.13",
    "kind": "diagram",
    "sourcePage": "Source p. 66",
    "caption": "Parts of a fruit: (a) Mango (b) Coconut",
    "crop": {
      "x": 0.1072,
      "y": 0.0891,
      "w": 0.7866,
      "h": 0.2637
    }
  },
  {
    "id": "bio-11-56",
    "order": 56,
    "chapterId": "c11-ch5",
    "classLevel": 11,
    "chapterNum": 5,
    "chapterTitle": "Morphology of Flowering Plants",
    "pdfPage": 34,
    "code": "Figure 5.14",
    "kind": "diagram",
    "sourcePage": "Source p. 66",
    "caption": "Structure of dicotyledonous seed",
    "crop": {
      "x": 0.184,
      "y": 0.4347,
      "w": 0.6328,
      "h": 0.2396
    }
  },
  {
    "id": "bio-11-57",
    "order": 57,
    "chapterId": "c11-ch5",
    "classLevel": 11,
    "chapterNum": 5,
    "chapterTitle": "Morphology of Flowering Plants",
    "pdfPage": 35,
    "code": "Figure 5.15",
    "kind": "diagram",
    "sourcePage": "Source p. 67",
    "caption": "Structure of a monocotyledonous seed",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.2842
    }
  },
  {
    "id": "bio-11-58",
    "order": 58,
    "chapterId": "c11-ch5",
    "classLevel": 11,
    "chapterNum": 5,
    "chapterTitle": "Morphology of Flowering Plants",
    "pdfPage": 35,
    "code": "Figure 5.16",
    "kind": "diagram",
    "sourcePage": "Source p. 67",
    "caption": "Floral diagram with floral formula",
    "crop": {
      "x": 0.0756,
      "y": 0.4552,
      "w": 0.4046,
      "h": 0.3118
    }
  },
  {
    "id": "bio-11-59",
    "order": 59,
    "chapterId": "c11-ch5",
    "classLevel": 11,
    "chapterNum": 5,
    "chapterTitle": "Morphology of Flowering Plants",
    "pdfPage": 36,
    "code": "Figure 5.17",
    "kind": "diagram",
    "sourcePage": "Source p. 68",
    "caption": "Solanum nigrum (makoi) plant",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.3652
    }
  },
  {
    "id": "bio-11-60",
    "order": 60,
    "chapterId": "c11-ch6",
    "classLevel": 11,
    "chapterNum": 6,
    "chapterTitle": "Anatomy of Flowering Plants",
    "pdfPage": 36,
    "code": "Figure 6.1",
    "kind": "diagram",
    "sourcePage": "Source p. 72",
    "caption": "Stomata: (a) bean-shaped guard cells (b) dumb-bell shaped guard cells",
    "crop": {
      "x": 0.0756,
      "y": 0.5897,
      "w": 0.8496,
      "h": 0.1514
    }
  },
  {
    "id": "bio-11-61",
    "order": 61,
    "chapterId": "c11-ch6",
    "classLevel": 11,
    "chapterNum": 6,
    "chapterTitle": "Anatomy of Flowering Plants",
    "pdfPage": 37,
    "code": "Figure 6.2",
    "kind": "diagram",
    "sourcePage": "Source p. 73",
    "caption": "Various types of vascular bundles",
    "crop": {
      "x": 0.1588,
      "y": 0.0891,
      "w": 0.2383,
      "h": 0.4214
    }
  },
  {
    "id": "bio-11-62",
    "order": 62,
    "chapterId": "c11-ch6",
    "classLevel": 11,
    "chapterNum": 6,
    "chapterTitle": "Anatomy of Flowering Plants",
    "pdfPage": 37,
    "code": "Figure 6.3",
    "kind": "diagram",
    "sourcePage": "Source p. 74",
    "caption": "T.S.: (a) Dicot root (Primary) (b) Monocot root",
    "crop": {
      "x": 0.5698,
      "y": 0.0891,
      "w": 0.3063,
      "h": 0.4214
    }
  },
  {
    "id": "bio-11-63",
    "order": 63,
    "chapterId": "c11-ch6",
    "classLevel": 11,
    "chapterNum": 6,
    "chapterTitle": "Anatomy of Flowering Plants",
    "pdfPage": 38,
    "code": "Figure 6.4",
    "kind": "diagram",
    "sourcePage": "Source p. 75",
    "caption": "T.S. of stem: (a) Dicot (b) Monocot",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.6218
    }
  },
  {
    "id": "bio-11-64",
    "order": 64,
    "chapterId": "c11-ch6",
    "classLevel": 11,
    "chapterNum": 6,
    "chapterTitle": "Anatomy of Flowering Plants",
    "pdfPage": 39,
    "code": "Figure 6.5",
    "kind": "diagram",
    "sourcePage": "Source p. 76",
    "caption": "T.S. of leaf: (a) Dicot (b) Monocot",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.4053
    }
  },
  {
    "id": "bio-11-65",
    "order": 65,
    "chapterId": "c11-ch7",
    "classLevel": 11,
    "chapterNum": 7,
    "chapterTitle": "Structural Organisation in Animals",
    "pdfPage": 40,
    "code": "Figure 7.1",
    "kind": "diagram",
    "sourcePage": "Source p. 80",
    "caption": "External features of frog",
    "crop": {
      "x": 0.2017,
      "y": 0.1363,
      "w": 0.5975,
      "h": 0.3056
    }
  },
  {
    "id": "bio-11-66",
    "order": 66,
    "chapterId": "c11-ch7",
    "classLevel": 11,
    "chapterNum": 7,
    "chapterTitle": "Structural Organisation in Animals",
    "pdfPage": 41,
    "code": "Figure 7.2",
    "kind": "diagram",
    "sourcePage": "Source p. 81",
    "caption": "Internal organs of frog showing complete digestive system",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.457
    }
  },
  {
    "id": "bio-11-67",
    "order": 67,
    "chapterId": "c11-ch7",
    "classLevel": 11,
    "chapterNum": 7,
    "chapterTitle": "Structural Organisation in Animals",
    "pdfPage": 42,
    "code": "Figure 7.3",
    "kind": "diagram",
    "sourcePage": "Source p. 83",
    "caption": "Male reproductive system (Frog)",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2387
    }
  },
  {
    "id": "bio-11-68",
    "order": 68,
    "chapterId": "c11-ch7",
    "classLevel": 11,
    "chapterNum": 7,
    "chapterTitle": "Structural Organisation in Animals",
    "pdfPage": 42,
    "code": "Figure 7.4",
    "kind": "diagram",
    "sourcePage": "Source p. 83",
    "caption": "Female reproductive system (Frog)",
    "crop": {
      "x": 0.5206,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.31
    }
  },
  {
    "id": "bio-11-69",
    "order": 69,
    "chapterId": "c11-ch8",
    "classLevel": 11,
    "chapterNum": 8,
    "chapterTitle": "Cell: The Unit of Life",
    "pdfPage": 43,
    "code": "Figure 8.1",
    "kind": "diagram",
    "sourcePage": "Source p. 89",
    "caption": "Diagram showing different shapes of the cells",
    "crop": {
      "x": 0.0756,
      "y": 0.1363,
      "w": 0.8496,
      "h": 0.4427
    }
  },
  {
    "id": "bio-11-70",
    "order": 70,
    "chapterId": "c11-ch8",
    "classLevel": 11,
    "chapterNum": 8,
    "chapterTitle": "Cell: The Unit of Life",
    "pdfPage": 44,
    "code": "Figure 8.2",
    "kind": "diagram",
    "sourcePage": "Source p. 90",
    "caption": "Diagram showing comparison of eukaryotic cell with other organisms",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2788
    }
  },
  {
    "id": "bio-11-71",
    "order": 71,
    "chapterId": "c11-ch8",
    "classLevel": 11,
    "chapterNum": 8,
    "chapterTitle": "Cell: The Unit of Life",
    "pdfPage": 45,
    "code": "Figure 8.3",
    "kind": "diagram",
    "sourcePage": "Source p. 92",
    "caption": "(a) Plant cell (b) Animal cell",
    "crop": {
      "x": 0.2093,
      "y": 0.0891,
      "w": 0.5824,
      "h": 0.6565
    }
  },
  {
    "id": "bio-11-72",
    "order": 72,
    "chapterId": "c11-ch8",
    "classLevel": 11,
    "chapterNum": 8,
    "chapterTitle": "Cell: The Unit of Life",
    "pdfPage": 46,
    "code": "Figure 8.4",
    "kind": "diagram",
    "sourcePage": "Source p. 93",
    "caption": "Fluid mosaic model of plasma membrane",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.3866
    }
  },
  {
    "id": "bio-11-73",
    "order": 73,
    "chapterId": "c11-ch8",
    "classLevel": 11,
    "chapterNum": 8,
    "chapterTitle": "Cell: The Unit of Life",
    "pdfPage": 47,
    "code": "Figure 8.5",
    "kind": "diagram",
    "sourcePage": "Source p. 95",
    "caption": "Endoplasmic reticulum",
    "crop": {
      "x": 0.0807,
      "y": 0.0891,
      "w": 0.3946,
      "h": 0.4214
    }
  },
  {
    "id": "bio-11-74",
    "order": 74,
    "chapterId": "c11-ch8",
    "classLevel": 11,
    "chapterNum": 8,
    "chapterTitle": "Cell: The Unit of Life",
    "pdfPage": 47,
    "code": "Figure 8.6",
    "kind": "diagram",
    "sourcePage": "Source p. 95",
    "caption": "Golgi apparatus",
    "crop": {
      "x": 0.5206,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2672
    }
  },
  {
    "id": "bio-11-75",
    "order": 75,
    "chapterId": "c11-ch8",
    "classLevel": 11,
    "chapterNum": 8,
    "chapterTitle": "Cell: The Unit of Life",
    "pdfPage": 48,
    "code": "Figure 8.7",
    "kind": "diagram",
    "sourcePage": "Source p. 97",
    "caption": "Structure of mitochondrion (Longitudinal section)",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.3563
    }
  },
  {
    "id": "bio-11-76",
    "order": 76,
    "chapterId": "c11-ch8",
    "classLevel": 11,
    "chapterNum": 8,
    "chapterTitle": "Cell: The Unit of Life",
    "pdfPage": 48,
    "code": "Figure 8.8",
    "kind": "diagram",
    "sourcePage": "Source p. 98",
    "caption": "Sectional view of chloroplast",
    "crop": {
      "x": 0.1198,
      "y": 0.5274,
      "w": 0.7614,
      "h": 0.2868
    }
  },
  {
    "id": "bio-11-77",
    "order": 77,
    "chapterId": "c11-ch8",
    "classLevel": 11,
    "chapterNum": 8,
    "chapterTitle": "Cell: The Unit of Life",
    "pdfPage": 49,
    "code": "Figure 8.9",
    "kind": "diagram",
    "sourcePage": "Source p. 98",
    "caption": "Ribosome",
    "crop": {
      "x": 0.1891,
      "y": 0.0891,
      "w": 0.6227,
      "h": 0.2619
    }
  },
  {
    "id": "bio-11-78",
    "order": 78,
    "chapterId": "c11-ch8",
    "classLevel": 11,
    "chapterNum": 8,
    "chapterTitle": "Cell: The Unit of Life",
    "pdfPage": 49,
    "code": "Figure 8.10",
    "kind": "diagram",
    "sourcePage": "Source p. 99",
    "caption": "Section of cilia/flagella showing different parts",
    "crop": {
      "x": 0.0756,
      "y": 0.4329,
      "w": 0.8496,
      "h": 0.3171
    }
  },
  {
    "id": "bio-11-79",
    "order": 79,
    "chapterId": "c11-ch8",
    "classLevel": 11,
    "chapterNum": 8,
    "chapterTitle": "Cell: The Unit of Life",
    "pdfPage": 50,
    "code": "Figure 8.11",
    "kind": "diagram",
    "sourcePage": "Source p. 100",
    "caption": "Structure of nucleus",
    "crop": {
      "x": 0.0857,
      "y": 0.0891,
      "w": 0.8307,
      "h": 0.277
    }
  },
  {
    "id": "bio-11-80",
    "order": 80,
    "chapterId": "c11-ch8",
    "classLevel": 11,
    "chapterNum": 8,
    "chapterTitle": "Cell: The Unit of Life",
    "pdfPage": 50,
    "code": "Figure 8.12",
    "kind": "diagram",
    "sourcePage": "Source p. 101",
    "caption": "Chromosome with kinetochore",
    "crop": {
      "x": 0.0756,
      "y": 0.4481,
      "w": 0.4046,
      "h": 0.2735
    }
  },
  {
    "id": "bio-11-81",
    "order": 81,
    "chapterId": "c11-ch8",
    "classLevel": 11,
    "chapterNum": 8,
    "chapterTitle": "Cell: The Unit of Life",
    "pdfPage": 51,
    "code": "Figure 8.13",
    "kind": "diagram",
    "sourcePage": "Source p. 101",
    "caption": "Types of chromosomes based on the position of centromere",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.3127
    }
  },
  {
    "id": "bio-11-82",
    "order": 82,
    "chapterId": "c11-ch9",
    "classLevel": 11,
    "chapterNum": 9,
    "chapterTitle": "Biomolecules",
    "pdfPage": 51,
    "code": "Table 9.1",
    "kind": "table",
    "sourcePage": "Source p. 105",
    "caption": "Comparison of Elements Present in Non-living and Living Matter",
    "crop": {
      "x": 0.1286,
      "y": 0.5372,
      "w": 0.745,
      "h": 0.367
    }
  },
  {
    "id": "bio-11-83",
    "order": 83,
    "chapterId": "c11-ch9",
    "classLevel": 11,
    "chapterNum": 9,
    "chapterTitle": "Biomolecules",
    "pdfPage": 52,
    "code": "Table 9.2",
    "kind": "table",
    "sourcePage": "Source p. 105",
    "caption": "Representative Inorganic Constituents of Living Tissues Diagram (Unnumbered)",
    "crop": {
      "x": 0.1286,
      "y": 0.0891,
      "w": 0.745,
      "h": 0.3367
    }
  },
  {
    "id": "bio-11-84",
    "order": 84,
    "chapterId": "c11-ch9",
    "classLevel": 11,
    "chapterNum": 9,
    "chapterTitle": "Biomolecules",
    "pdfPage": 52,
    "code": "Diagram (Unnumbered)",
    "kind": "diagram",
    "sourcePage": "Source p. 106",
    "caption": "Zwitterionic equilibrium forms (A, B, C) of amino acids",
    "crop": {
      "x": 0.0756,
      "y": 0.5078,
      "w": 0.8496,
      "h": 0.1853
    }
  },
  {
    "id": "bio-11-85",
    "order": 85,
    "chapterId": "c11-ch9",
    "classLevel": 11,
    "chapterNum": 9,
    "chapterTitle": "Biomolecules",
    "pdfPage": 53,
    "code": "Figure 9.1",
    "kind": "diagram",
    "sourcePage": "Source p. 107",
    "caption": "Diagrammatic representation of small molecular weight organic compounds in living tissues",
    "crop": {
      "x": 0.1727,
      "y": 0.0891,
      "w": 0.6555,
      "h": 0.6565
    }
  },
  {
    "id": "bio-11-86",
    "order": 86,
    "chapterId": "c11-ch9",
    "classLevel": 11,
    "chapterNum": 9,
    "chapterTitle": "Biomolecules",
    "pdfPage": 54,
    "code": "Table 9.3",
    "kind": "table",
    "sourcePage": "Source p. 108",
    "caption": "Some Secondary Metabolites",
    "crop": {
      "x": 0.1651,
      "y": 0.0891,
      "w": 0.6719,
      "h": 0.3323
    }
  },
  {
    "id": "bio-11-87",
    "order": 87,
    "chapterId": "c11-ch9",
    "classLevel": 11,
    "chapterNum": 9,
    "chapterTitle": "Biomolecules",
    "pdfPage": 54,
    "code": "Table 9.4",
    "kind": "table",
    "sourcePage": "Source p. 109",
    "caption": "Average Composition of Cells",
    "crop": {
      "x": 0.2055,
      "y": 0.5033,
      "w": 0.5912,
      "h": 0.2779
    }
  },
  {
    "id": "bio-11-88",
    "order": 88,
    "chapterId": "c11-ch9",
    "classLevel": 11,
    "chapterNum": 9,
    "chapterTitle": "Biomolecules",
    "pdfPage": 55,
    "code": "Table 9.5",
    "kind": "table",
    "sourcePage": "Source p. 109",
    "caption": "Some Proteins and their Functions",
    "crop": {
      "x": 0.2067,
      "y": 0.0891,
      "w": 0.5874,
      "h": 0.4009
    }
  },
  {
    "id": "bio-11-89",
    "order": 89,
    "chapterId": "c11-ch9",
    "classLevel": 11,
    "chapterNum": 9,
    "chapterTitle": "Biomolecules",
    "pdfPage": 56,
    "code": "Figure 9.2",
    "kind": "diagram",
    "sourcePage": "Source p. 110",
    "caption": "Diagrammatic representation of a portion of glycogen",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.3349
    }
  },
  {
    "id": "bio-11-90",
    "order": 90,
    "chapterId": "c11-ch9",
    "classLevel": 11,
    "chapterNum": 9,
    "chapterTitle": "Biomolecules",
    "pdfPage": 56,
    "code": "Figure 9.3",
    "kind": "diagram",
    "sourcePage": "Source p. 112",
    "caption": "Various levels of Protein Structure",
    "crop": {
      "x": 0.0756,
      "y": 0.5051,
      "w": 0.4046,
      "h": 0.3813
    }
  },
  {
    "id": "bio-11-91",
    "order": 91,
    "chapterId": "c11-ch9",
    "classLevel": 11,
    "chapterNum": 9,
    "chapterTitle": "Biomolecules",
    "pdfPage": 56,
    "code": "Figure 9.4",
    "kind": "diagram",
    "sourcePage": "Source p. 115",
    "caption": "Concept of activation energy",
    "crop": {
      "x": 0.5206,
      "y": 0.5051,
      "w": 0.4046,
      "h": 0.2699
    }
  },
  {
    "id": "bio-11-92",
    "order": 92,
    "chapterId": "c11-ch9",
    "classLevel": 11,
    "chapterNum": 9,
    "chapterTitle": "Biomolecules",
    "pdfPage": 57,
    "code": "Figure 9.5",
    "kind": "diagram",
    "sourcePage": "Source p. 116",
    "caption": "Effect of change in: (a) pH (b) Temperature and (c) Concentration of substrate on enzyme activity",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.2423
    }
  },
  {
    "id": "bio-11-93",
    "order": 93,
    "chapterId": "c11-ch10",
    "classLevel": 11,
    "chapterNum": 10,
    "chapterTitle": "Cell Cycle and Cell Division",
    "pdfPage": 57,
    "code": "Figure 10.1",
    "kind": "diagram",
    "sourcePage": "Source p. 121",
    "caption": "A diagrammatic view of cell cycle",
    "crop": {
      "x": 0.0756,
      "y": 0.4677,
      "w": 0.4046,
      "h": 0.2797
    }
  },
  {
    "id": "bio-11-94",
    "order": 94,
    "chapterId": "c11-ch10",
    "classLevel": 11,
    "chapterNum": 10,
    "chapterTitle": "Cell Cycle and Cell Division",
    "pdfPage": 57,
    "code": "Figure 10.2 (a–b)",
    "kind": "diagram",
    "sourcePage": "Source p. 123",
    "caption": "Stages in mitosis (Early Prophase, Late Prophase, Transition to Metaphase, Metaphase)",
    "crop": {
      "x": 0.6328,
      "y": 0.4677,
      "w": 0.1803,
      "h": 0.4205
    }
  },
  {
    "id": "bio-11-95",
    "order": 95,
    "chapterId": "c11-ch10",
    "classLevel": 11,
    "chapterNum": 10,
    "chapterTitle": "Cell Cycle and Cell Division",
    "pdfPage": 58,
    "code": "Figure 10.2 (c–e)",
    "kind": "diagram",
    "sourcePage": "Source p. 124",
    "caption": "Stages in mitosis (Anaphase, Telophase, Interphase)",
    "crop": {
      "x": 0.1866,
      "y": 0.0891,
      "w": 0.1828,
      "h": 0.4214
    }
  },
  {
    "id": "bio-11-96",
    "order": 96,
    "chapterId": "c11-ch10",
    "classLevel": 11,
    "chapterNum": 10,
    "chapterTitle": "Cell Cycle and Cell Division",
    "pdfPage": 58,
    "code": "Table (Unnumbered)",
    "kind": "table",
    "sourcePage": "Source p. 125",
    "caption": "Phases of Meiosis I and Meiosis II",
    "crop": {
      "x": 0.2395,
      "y": 0.5915,
      "w": 0.5219,
      "h": 0.1978
    }
  },
  {
    "id": "bio-11-97",
    "order": 97,
    "chapterId": "c11-ch10",
    "classLevel": 11,
    "chapterNum": 10,
    "chapterTitle": "Cell Cycle and Cell Division",
    "pdfPage": 59,
    "code": "Figure 10.3",
    "kind": "diagram",
    "sourcePage": "Source p. 127",
    "caption": "Stages of Meiosis I",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.2868
    }
  },
  {
    "id": "bio-11-98",
    "order": 98,
    "chapterId": "c11-ch10",
    "classLevel": 11,
    "chapterNum": 10,
    "chapterTitle": "Cell Cycle and Cell Division",
    "pdfPage": 59,
    "code": "Figure 10.4",
    "kind": "diagram",
    "sourcePage": "Source p. 128",
    "caption": "Stages of Meiosis II",
    "crop": {
      "x": 0.0756,
      "y": 0.4579,
      "w": 0.8496,
      "h": 0.3341
    }
  },
  {
    "id": "bio-11-99",
    "order": 99,
    "chapterId": "c11-ch11",
    "classLevel": 11,
    "chapterNum": 11,
    "chapterTitle": "Photosynthesis in Higher Plants",
    "pdfPage": 60,
    "code": "Figure 11.1",
    "kind": "diagram",
    "sourcePage": "Source p. 134",
    "caption": "Priestley's experiment",
    "crop": {
      "x": 0.1109,
      "y": 0.1363,
      "w": 0.3341,
      "h": 0.4214
    }
  },
  {
    "id": "bio-11-100",
    "order": 100,
    "chapterId": "c11-ch11",
    "classLevel": 11,
    "chapterNum": 11,
    "chapterTitle": "Photosynthesis in Higher Plants",
    "pdfPage": 61,
    "code": "Figure 11.2",
    "kind": "diagram",
    "sourcePage": "Source p. 136",
    "caption": "Section of chloroplast",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.286
    }
  },
  {
    "id": "bio-11-101",
    "order": 101,
    "chapterId": "c11-ch11",
    "classLevel": 11,
    "chapterNum": 11,
    "chapterTitle": "Photosynthesis in Higher Plants",
    "pdfPage": 62,
    "code": "Figure 11.3 (a–c)",
    "kind": "diagram",
    "sourcePage": "Source p. 137",
    "caption": "Absorption spectrum of chlorophyll a, b & carotenoids; Action spectrum of photosynthesis; Superimposed action & absorption spectra",
    "crop": {
      "x": 0.1273,
      "y": 0.0891,
      "w": 0.3013,
      "h": 0.4214
    }
  },
  {
    "id": "bio-11-102",
    "order": 102,
    "chapterId": "c11-ch11",
    "classLevel": 11,
    "chapterNum": 11,
    "chapterTitle": "Photosynthesis in Higher Plants",
    "pdfPage": 62,
    "code": "Figure 11.4",
    "kind": "diagram",
    "sourcePage": "Source p. 138",
    "caption": "The light harvesting complex",
    "crop": {
      "x": 0.5206,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2423
    }
  },
  {
    "id": "bio-11-103",
    "order": 103,
    "chapterId": "c11-ch11",
    "classLevel": 11,
    "chapterNum": 11,
    "chapterTitle": "Photosynthesis in Higher Plants",
    "pdfPage": 63,
    "code": "Figure 11.5",
    "kind": "diagram",
    "sourcePage": "Source p. 139",
    "caption": "Z scheme of light reaction",
    "crop": {
      "x": 0.0933,
      "y": 0.0891,
      "w": 0.8156,
      "h": 0.4303
    }
  },
  {
    "id": "bio-11-104",
    "order": 104,
    "chapterId": "c11-ch11",
    "classLevel": 11,
    "chapterNum": 11,
    "chapterTitle": "Photosynthesis in Higher Plants",
    "pdfPage": 64,
    "code": "Figure 11.6",
    "kind": "diagram",
    "sourcePage": "Source p. 140",
    "caption": "Cyclic photophosphorylation",
    "crop": {
      "x": 0.2244,
      "y": 0.0891,
      "w": 0.5521,
      "h": 0.3073
    }
  },
  {
    "id": "bio-11-105",
    "order": 105,
    "chapterId": "c11-ch11",
    "classLevel": 11,
    "chapterNum": 11,
    "chapterTitle": "Photosynthesis in Higher Plants",
    "pdfPage": 65,
    "code": "Figure 11.7",
    "kind": "diagram",
    "sourcePage": "Source p. 141",
    "caption": "ATP synthesis through chemiosmosis",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.4989
    }
  },
  {
    "id": "bio-11-106",
    "order": 106,
    "chapterId": "c11-ch11",
    "classLevel": 11,
    "chapterNum": 11,
    "chapterTitle": "Photosynthesis in Higher Plants",
    "pdfPage": 66,
    "code": "Figure 11.8",
    "kind": "diagram",
    "sourcePage": "Source p. 144",
    "caption": "The Calvin cycle",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.3376
    }
  },
  {
    "id": "bio-11-107",
    "order": 107,
    "chapterId": "c11-ch11",
    "classLevel": 11,
    "chapterNum": 11,
    "chapterTitle": "Photosynthesis in Higher Plants",
    "pdfPage": 66,
    "code": "Table (Unnumbered)",
    "kind": "table",
    "sourcePage": "Source p. 145",
    "caption": "In / Out stoichiometry of the Calvin cycle",
    "crop": {
      "x": 0.2319,
      "y": 0.5087,
      "w": 0.5383,
      "h": 0.1853
    }
  },
  {
    "id": "bio-11-108",
    "order": 108,
    "chapterId": "c11-ch11",
    "classLevel": 11,
    "chapterNum": 11,
    "chapterTitle": "Photosynthesis in Higher Plants",
    "pdfPage": 67,
    "code": "Figure 11.9",
    "kind": "diagram",
    "sourcePage": "Source p. 146",
    "caption": "Hatch and Slack Pathway",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.6298
    }
  },
  {
    "id": "bio-11-109",
    "order": 109,
    "chapterId": "c11-ch11",
    "classLevel": 11,
    "chapterNum": 11,
    "chapterTitle": "Photosynthesis in Higher Plants",
    "pdfPage": 68,
    "code": "Table 11.1",
    "kind": "table",
    "sourcePage": "Source p. 148",
    "caption": "Differences between C3 and C4 Plants",
    "crop": {
      "x": 0.1034,
      "y": 0.0891,
      "w": 0.7942,
      "h": 0.6565
    }
  },
  {
    "id": "bio-11-110",
    "order": 110,
    "chapterId": "c11-ch11",
    "classLevel": 11,
    "chapterNum": 11,
    "chapterTitle": "Photosynthesis in Higher Plants",
    "pdfPage": 69,
    "code": "Figure 11.10",
    "kind": "diagram",
    "sourcePage": "Source p. 149",
    "caption": "Graph of light intensity on the rate of photosynthesis",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2512
    }
  },
  {
    "id": "bio-11-111",
    "order": 111,
    "chapterId": "c11-ch12",
    "classLevel": 11,
    "chapterNum": 12,
    "chapterTitle": "Respiration in Plants",
    "pdfPage": 69,
    "code": "Figure 12.1",
    "kind": "diagram",
    "sourcePage": "Source p. 156",
    "caption": "Steps of glycolysis",
    "crop": {
      "x": 0.1185,
      "y": 0.4757,
      "w": 0.3189,
      "h": 0.4214
    }
  },
  {
    "id": "bio-11-112",
    "order": 112,
    "chapterId": "c11-ch12",
    "classLevel": 11,
    "chapterNum": 12,
    "chapterTitle": "Respiration in Plants",
    "pdfPage": 69,
    "code": "Figure 12.2",
    "kind": "diagram",
    "sourcePage": "Source p. 157",
    "caption": "Major pathways of anaerobic respiration",
    "crop": {
      "x": 0.5206,
      "y": 0.4757,
      "w": 0.4046,
      "h": 0.3447
    }
  },
  {
    "id": "bio-11-113",
    "order": 113,
    "chapterId": "c11-ch12",
    "classLevel": 11,
    "chapterNum": 12,
    "chapterTitle": "Respiration in Plants",
    "pdfPage": 70,
    "code": "Figure 12.3",
    "kind": "diagram",
    "sourcePage": "Source p. 159",
    "caption": "The Citric acid cycle",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2842
    }
  },
  {
    "id": "bio-11-114",
    "order": 114,
    "chapterId": "c11-ch12",
    "classLevel": 11,
    "chapterNum": 12,
    "chapterTitle": "Respiration in Plants",
    "pdfPage": 70,
    "code": "Figure 12.4",
    "kind": "diagram",
    "sourcePage": "Source p. 160",
    "caption": "Electron Transport System (ETS)",
    "crop": {
      "x": 0.5433,
      "y": 0.0891,
      "w": 0.3593,
      "h": 0.4214
    }
  },
  {
    "id": "bio-11-115",
    "order": 115,
    "chapterId": "c11-ch12",
    "classLevel": 11,
    "chapterNum": 12,
    "chapterTitle": "Respiration in Plants",
    "pdfPage": 70,
    "code": "Figure 12.5",
    "kind": "diagram",
    "sourcePage": "Source p. 161",
    "caption": "Diagrammatic presentation of ATP synthesis in mitochondria",
    "crop": {
      "x": 0.0756,
      "y": 0.5915,
      "w": 0.4046,
      "h": 0.2387
    }
  },
  {
    "id": "bio-11-116",
    "order": 116,
    "chapterId": "c11-ch12",
    "classLevel": 11,
    "chapterNum": 12,
    "chapterTitle": "Respiration in Plants",
    "pdfPage": 71,
    "code": "Figure 12.6",
    "kind": "diagram",
    "sourcePage": "Source p. 163",
    "caption": "Interrelationship among metabolic pathways",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.3866
    }
  },
  {
    "id": "bio-11-117",
    "order": 117,
    "chapterId": "c11-ch13",
    "classLevel": 11,
    "chapterNum": 13,
    "chapterTitle": "Plant Growth and Development",
    "pdfPage": 72,
    "code": "Figure 13.1",
    "kind": "diagram",
    "sourcePage": "Source p. 167",
    "caption": "Germination and seedling development in bean",
    "crop": {
      "x": 0.0756,
      "y": 0.1363,
      "w": 0.8496,
      "h": 0.3893
    }
  },
  {
    "id": "bio-11-118",
    "order": 118,
    "chapterId": "c11-ch13",
    "classLevel": 11,
    "chapterNum": 13,
    "chapterTitle": "Plant Growth and Development",
    "pdfPage": 73,
    "code": "Figure 13.2",
    "kind": "diagram",
    "sourcePage": "Source p. 168",
    "caption": "Locations of root apical meristem, shoot apical meristem and vascular cambium",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.3323
    }
  },
  {
    "id": "bio-11-119",
    "order": 119,
    "chapterId": "c11-ch13",
    "classLevel": 11,
    "chapterNum": 13,
    "chapterTitle": "Plant Growth and Development",
    "pdfPage": 73,
    "code": "Figure 13.3",
    "kind": "diagram",
    "sourcePage": "Source p. 168",
    "caption": "Detection of zones of elongation by the parallel line technique",
    "crop": {
      "x": 0.5206,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2717
    }
  },
  {
    "id": "bio-11-120",
    "order": 120,
    "chapterId": "c11-ch13",
    "classLevel": 11,
    "chapterNum": 13,
    "chapterTitle": "Plant Growth and Development",
    "pdfPage": 74,
    "code": "Figure 13.4",
    "kind": "diagram",
    "sourcePage": "Source p. 169",
    "caption": "(a) Arithmetic (b) Geometric growth and (c) Stages during embryo development",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.5701
    }
  },
  {
    "id": "bio-11-121",
    "order": 121,
    "chapterId": "c11-ch13",
    "classLevel": 11,
    "chapterNum": 13,
    "chapterTitle": "Plant Growth and Development",
    "pdfPage": 75,
    "code": "Figure 13.5",
    "kind": "diagram",
    "sourcePage": "Source p. 170",
    "caption": "Constant linear growth, a plot of length L against time t",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.3545
    }
  },
  {
    "id": "bio-11-122",
    "order": 122,
    "chapterId": "c11-ch13",
    "classLevel": 11,
    "chapterNum": 13,
    "chapterTitle": "Plant Growth and Development",
    "pdfPage": 75,
    "code": "Figure 13.6",
    "kind": "diagram",
    "sourcePage": "Source p. 170",
    "caption": "An idealised sigmoid growth curve",
    "crop": {
      "x": 0.5206,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2833
    }
  },
  {
    "id": "bio-11-123",
    "order": 123,
    "chapterId": "c11-ch13",
    "classLevel": 11,
    "chapterNum": 13,
    "chapterTitle": "Plant Growth and Development",
    "pdfPage": 76,
    "code": "Figure 13.7",
    "kind": "diagram",
    "sourcePage": "Source p. 171",
    "caption": "Comparison of absolute and relative growth rates",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.3955
    }
  },
  {
    "id": "bio-11-124",
    "order": 124,
    "chapterId": "c11-ch13",
    "classLevel": 11,
    "chapterNum": 13,
    "chapterTitle": "Plant Growth and Development",
    "pdfPage": 76,
    "code": "Figure 13.8",
    "kind": "diagram",
    "sourcePage": "Source p. 173",
    "caption": "Sequence of the developmental process in a plant cell",
    "crop": {
      "x": 0.0756,
      "y": 0.5657,
      "w": 0.8496,
      "h": 0.2592
    }
  },
  {
    "id": "bio-11-125",
    "order": 125,
    "chapterId": "c11-ch13",
    "classLevel": 11,
    "chapterNum": 13,
    "chapterTitle": "Plant Growth and Development",
    "pdfPage": 77,
    "code": "Figure 13.9",
    "kind": "diagram",
    "sourcePage": "Source p. 173",
    "caption": "Heterophylly in (a) larkspur and (b) buttercup",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.4418
    }
  },
  {
    "id": "bio-11-126",
    "order": 126,
    "chapterId": "c11-ch13",
    "classLevel": 11,
    "chapterNum": 13,
    "chapterTitle": "Plant Growth and Development",
    "pdfPage": 77,
    "code": "Figure 13.10",
    "kind": "diagram",
    "sourcePage": "Source p. 174",
    "caption": "Experiment used to demonstrate that tip of the coleoptile is the source of auxin",
    "crop": {
      "x": 0.2685,
      "y": 0.612,
      "w": 0.4639,
      "h": 0.2307
    }
  },
  {
    "id": "bio-11-127",
    "order": 127,
    "chapterId": "c11-ch13",
    "classLevel": 11,
    "chapterNum": 13,
    "chapterTitle": "Plant Growth and Development",
    "pdfPage": 78,
    "code": "Figure 13.11",
    "kind": "diagram",
    "sourcePage": "Source p. 176",
    "caption": "Apical dominance in plants",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.245
    }
  },
  {
    "id": "bio-11-128",
    "order": 128,
    "chapterId": "c11-ch14",
    "classLevel": 11,
    "chapterNum": 14,
    "chapterTitle": "Breathing and Exchange of Gases",
    "pdfPage": 78,
    "code": "Figure 14.1",
    "kind": "diagram",
    "sourcePage": "Source p. 184",
    "caption": "Diagrammatic view of human respiratory system",
    "crop": {
      "x": 0.0756,
      "y": 0.4704,
      "w": 0.8496,
      "h": 0.367
    }
  },
  {
    "id": "bio-11-129",
    "order": 129,
    "chapterId": "c11-ch14",
    "classLevel": 11,
    "chapterNum": 14,
    "chapterTitle": "Breathing and Exchange of Gases",
    "pdfPage": 79,
    "code": "Figure 14.2",
    "kind": "diagram",
    "sourcePage": "Source p. 186",
    "caption": "Mechanism of breathing showing: (a) inspiration (b) expiration",
    "crop": {
      "x": 0.1172,
      "y": 0.0891,
      "w": 0.3215,
      "h": 0.4214
    }
  },
  {
    "id": "bio-11-130",
    "order": 130,
    "chapterId": "c11-ch14",
    "classLevel": 11,
    "chapterNum": 14,
    "chapterTitle": "Breathing and Exchange of Gases",
    "pdfPage": 79,
    "code": "Table 14.1",
    "kind": "table",
    "sourcePage": "Source p. 187",
    "caption": "Partial Pressures (in mm Hg) of Oxygen and Carbon dioxide at Different Parts",
    "crop": {
      "x": 0.0756,
      "y": 0.6075,
      "w": 0.8496,
      "h": 0.1176
    }
  },
  {
    "id": "bio-11-131",
    "order": 131,
    "chapterId": "c11-ch14",
    "classLevel": 11,
    "chapterNum": 14,
    "chapterTitle": "Breathing and Exchange of Gases",
    "pdfPage": 80,
    "code": "Figure 14.3",
    "kind": "diagram",
    "sourcePage": "Source p. 188",
    "caption": "Exchange of gases at the alveolus and the body tissues",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.49
    }
  },
  {
    "id": "bio-11-132",
    "order": 132,
    "chapterId": "c11-ch14",
    "classLevel": 11,
    "chapterNum": 14,
    "chapterTitle": "Breathing and Exchange of Gases",
    "pdfPage": 81,
    "code": "Figure 14.4",
    "kind": "diagram",
    "sourcePage": "Source p. 188",
    "caption": "Section of an alveolus with a pulmonary capillary",
    "crop": {
      "x": 0.1311,
      "y": 0.0891,
      "w": 0.7387,
      "h": 0.2993
    }
  },
  {
    "id": "bio-11-133",
    "order": 133,
    "chapterId": "c11-ch14",
    "classLevel": 11,
    "chapterNum": 14,
    "chapterTitle": "Breathing and Exchange of Gases",
    "pdfPage": 81,
    "code": "Figure 14.5",
    "kind": "diagram",
    "sourcePage": "Source p. 189",
    "caption": "Oxygen dissociation curve",
    "crop": {
      "x": 0.0756,
      "y": 0.4704,
      "w": 0.4046,
      "h": 0.2637
    }
  },
  {
    "id": "bio-11-134",
    "order": 134,
    "chapterId": "c11-ch15",
    "classLevel": 11,
    "chapterNum": 15,
    "chapterTitle": "Body Fluids and Circulation",
    "pdfPage": 82,
    "code": "Figure 15.1",
    "kind": "diagram",
    "sourcePage": "Source p. 194",
    "caption": "Formed elements in blood",
    "crop": {
      "x": 0.0756,
      "y": 0.1363,
      "w": 0.8496,
      "h": 0.1443
    }
  },
  {
    "id": "bio-11-135",
    "order": 135,
    "chapterId": "c11-ch15",
    "classLevel": 11,
    "chapterNum": 15,
    "chapterTitle": "Body Fluids and Circulation",
    "pdfPage": 82,
    "code": "Table 15.1",
    "kind": "table",
    "sourcePage": "Source p. 195",
    "caption": "Blood Groups and Donor Compatibility",
    "crop": {
      "x": 0.0756,
      "y": 0.3617,
      "w": 0.8496,
      "h": 0.2334
    }
  },
  {
    "id": "bio-11-136",
    "order": 136,
    "chapterId": "c11-ch15",
    "classLevel": 11,
    "chapterNum": 15,
    "chapterTitle": "Body Fluids and Circulation",
    "pdfPage": 83,
    "code": "Figure 15.2",
    "kind": "diagram",
    "sourcePage": "Source p. 198",
    "caption": "Section of a human heart",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.4534
    }
  },
  {
    "id": "bio-11-137",
    "order": 137,
    "chapterId": "c11-ch15",
    "classLevel": 11,
    "chapterNum": 15,
    "chapterTitle": "Body Fluids and Circulation",
    "pdfPage": 83,
    "code": "Figure 15.3",
    "kind": "diagram",
    "sourcePage": "Source p. 201",
    "caption": "Diagrammatic presentation of a standard ECG",
    "crop": {
      "x": 0.1588,
      "y": 0.6245,
      "w": 0.6845,
      "h": 0.2343
    }
  },
  {
    "id": "bio-11-138",
    "order": 138,
    "chapterId": "c11-ch15",
    "classLevel": 11,
    "chapterNum": 15,
    "chapterTitle": "Body Fluids and Circulation",
    "pdfPage": 84,
    "code": "Figure 15.4",
    "kind": "diagram",
    "sourcePage": "Source p. 202",
    "caption": "Schematic plan of blood circulation in human",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.4588
    }
  },
  {
    "id": "bio-11-139",
    "order": 139,
    "chapterId": "c11-ch16",
    "classLevel": 11,
    "chapterNum": 16,
    "chapterTitle": "Excretory Products and their Elimination",
    "pdfPage": 85,
    "code": "Figure 16.1",
    "kind": "diagram",
    "sourcePage": "Source p. 206",
    "caption": "Human Urinary system",
    "crop": {
      "x": 0.0756,
      "y": 0.1363,
      "w": 0.4046,
      "h": 0.2708
    }
  },
  {
    "id": "bio-11-140",
    "order": 140,
    "chapterId": "c11-ch16",
    "classLevel": 11,
    "chapterNum": 16,
    "chapterTitle": "Excretory Products and their Elimination",
    "pdfPage": 85,
    "code": "Figure 16.2",
    "kind": "diagram",
    "sourcePage": "Source p. 207",
    "caption": "Longitudinal section (Diagrammatic) of Kidney",
    "crop": {
      "x": 0.5206,
      "y": 0.1363,
      "w": 0.4046,
      "h": 0.2512
    }
  },
  {
    "id": "bio-11-141",
    "order": 141,
    "chapterId": "c11-ch16",
    "classLevel": 11,
    "chapterNum": 16,
    "chapterTitle": "Excretory Products and their Elimination",
    "pdfPage": 86,
    "code": "Figure 16.3",
    "kind": "diagram",
    "sourcePage": "Source p. 207",
    "caption": "A diagrammatic representation of a nephron",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.4686
    }
  },
  {
    "id": "bio-11-142",
    "order": 142,
    "chapterId": "c11-ch16",
    "classLevel": 11,
    "chapterNum": 16,
    "chapterTitle": "Excretory Products and their Elimination",
    "pdfPage": 87,
    "code": "Figure 16.4",
    "kind": "diagram",
    "sourcePage": "Source p. 208",
    "caption": "Malpighian body (renal corpuscle)",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2815
    }
  },
  {
    "id": "bio-11-143",
    "order": 143,
    "chapterId": "c11-ch16",
    "classLevel": 11,
    "chapterNum": 16,
    "chapterTitle": "Excretory Products and their Elimination",
    "pdfPage": 88,
    "code": "Figure 16.5",
    "kind": "diagram",
    "sourcePage": "Source p. 210",
    "caption": "Reabsorption and secretion of major substances at different parts of the nephron",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.5835
    }
  },
  {
    "id": "bio-11-144",
    "order": 144,
    "chapterId": "c11-ch16",
    "classLevel": 11,
    "chapterNum": 16,
    "chapterTitle": "Excretory Products and their Elimination",
    "pdfPage": 89,
    "code": "Figure 16.6",
    "kind": "diagram",
    "sourcePage": "Source p. 211",
    "caption": "Nephron and vasa recta showing counter current mechanisms",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.5639
    }
  },
  {
    "id": "bio-11-145",
    "order": 145,
    "chapterId": "c11-ch17",
    "classLevel": 11,
    "chapterNum": 17,
    "chapterTitle": "Locomotion and Movement",
    "pdfPage": 90,
    "code": "Figure 17.1",
    "kind": "diagram",
    "sourcePage": "Source p. 219",
    "caption": "Cross sectional view of a muscle showing muscle bundles and muscle fibres",
    "crop": {
      "x": 0.0756,
      "y": 0.1363,
      "w": 0.8496,
      "h": 0.4142
    }
  },
  {
    "id": "bio-11-146",
    "order": 146,
    "chapterId": "c11-ch17",
    "classLevel": 11,
    "chapterNum": 17,
    "chapterTitle": "Locomotion and Movement",
    "pdfPage": 91,
    "code": "Figure 17.2",
    "kind": "diagram",
    "sourcePage": "Source p. 220",
    "caption": "Anatomy of a muscle fibre and sarcomere",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.5434
    }
  },
  {
    "id": "bio-11-147",
    "order": 147,
    "chapterId": "c11-ch17",
    "classLevel": 11,
    "chapterNum": 17,
    "chapterTitle": "Locomotion and Movement",
    "pdfPage": 92,
    "code": "Figure 17.3",
    "kind": "diagram",
    "sourcePage": "Source p. 221",
    "caption": "(a) An actin (thin) filament (b) Myosin monomer (Meromyosin)",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.3501
    }
  },
  {
    "id": "bio-11-148",
    "order": 148,
    "chapterId": "c11-ch17",
    "classLevel": 11,
    "chapterNum": 17,
    "chapterTitle": "Locomotion and Movement",
    "pdfPage": 92,
    "code": "Figure 17.4",
    "kind": "diagram",
    "sourcePage": "Source p. 222",
    "caption": "Stages in cross bridge formation, rotation of head and breaking of cross bridge",
    "crop": {
      "x": 0.0756,
      "y": 0.5202,
      "w": 0.8496,
      "h": 0.3091
    }
  },
  {
    "id": "bio-11-149",
    "order": 149,
    "chapterId": "c11-ch17",
    "classLevel": 11,
    "chapterNum": 17,
    "chapterTitle": "Locomotion and Movement",
    "pdfPage": 93,
    "code": "Figure 17.5",
    "kind": "diagram",
    "sourcePage": "Source p. 223",
    "caption": "Sliding-filament theory of muscle contraction",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.481
    }
  },
  {
    "id": "bio-11-150",
    "order": 150,
    "chapterId": "c11-ch17",
    "classLevel": 11,
    "chapterNum": 17,
    "chapterTitle": "Locomotion and Movement",
    "pdfPage": 94,
    "code": "Figure 17.6",
    "kind": "diagram",
    "sourcePage": "Source p. 224",
    "caption": "Diagrammatic view of human skull",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.4303
    }
  },
  {
    "id": "bio-11-151",
    "order": 151,
    "chapterId": "c11-ch17",
    "classLevel": 11,
    "chapterNum": 17,
    "chapterTitle": "Locomotion and Movement",
    "pdfPage": 95,
    "code": "Figure 17.7",
    "kind": "diagram",
    "sourcePage": "Source p. 225",
    "caption": "Vertebral column (right lateral view)",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.3038
    }
  },
  {
    "id": "bio-11-152",
    "order": 152,
    "chapterId": "c11-ch17",
    "classLevel": 11,
    "chapterNum": 17,
    "chapterTitle": "Locomotion and Movement",
    "pdfPage": 95,
    "code": "Figure 17.8",
    "kind": "diagram",
    "sourcePage": "Source p. 225",
    "caption": "Ribs and rib cage",
    "crop": {
      "x": 0.5206,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.3492
    }
  },
  {
    "id": "bio-11-153",
    "order": 153,
    "chapterId": "c11-ch17",
    "classLevel": 11,
    "chapterNum": 17,
    "chapterTitle": "Locomotion and Movement",
    "pdfPage": 96,
    "code": "Figure 17.9",
    "kind": "diagram",
    "sourcePage": "Source p. 226",
    "caption": "Right pectoral girdle and upper arm (frontal view)",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.3786
    }
  },
  {
    "id": "bio-11-154",
    "order": 154,
    "chapterId": "c11-ch17",
    "classLevel": 11,
    "chapterNum": 17,
    "chapterTitle": "Locomotion and Movement",
    "pdfPage": 96,
    "code": "Figure 17.10",
    "kind": "diagram",
    "sourcePage": "Source p. 226",
    "caption": "Right pelvic girdle and lower limb bones (frontal view)",
    "crop": {
      "x": 0.5206,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.3893
    }
  },
  {
    "id": "bio-11-155",
    "order": 155,
    "chapterId": "c11-ch18",
    "classLevel": 11,
    "chapterNum": 18,
    "chapterTitle": "Neural Control and Coordination",
    "pdfPage": 97,
    "code": "Figure 18.1",
    "kind": "diagram",
    "sourcePage": "Source p. 232",
    "caption": "Structure of a neuron",
    "crop": {
      "x": 0.0996,
      "y": 0.1363,
      "w": 0.3567,
      "h": 0.4214
    }
  },
  {
    "id": "bio-11-156",
    "order": 156,
    "chapterId": "c11-ch18",
    "classLevel": 11,
    "chapterNum": 18,
    "chapterTitle": "Neural Control and Coordination",
    "pdfPage": 98,
    "code": "Figure 18.2",
    "kind": "diagram",
    "sourcePage": "Source p. 233",
    "caption": "Impulse conduction through an axon",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.2824
    }
  },
  {
    "id": "bio-11-157",
    "order": 157,
    "chapterId": "c11-ch18",
    "classLevel": 11,
    "chapterNum": 18,
    "chapterTitle": "Neural Control and Coordination",
    "pdfPage": 99,
    "code": "Figure 18.3",
    "kind": "diagram",
    "sourcePage": "Source p. 234",
    "caption": "Axon terminal and synapse",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.4552
    }
  },
  {
    "id": "bio-11-158",
    "order": 158,
    "chapterId": "c11-ch18",
    "classLevel": 11,
    "chapterNum": 18,
    "chapterTitle": "Neural Control and Coordination",
    "pdfPage": 100,
    "code": "Figure 18.4",
    "kind": "diagram",
    "sourcePage": "Source p. 235",
    "caption": "Sagittal section of the human brain",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.3902
    }
  },
  {
    "id": "bio-11-159",
    "order": 159,
    "chapterId": "c11-ch19",
    "classLevel": 11,
    "chapterNum": 19,
    "chapterTitle": "Chemical Coordination and Integration",
    "pdfPage": 101,
    "code": "Figure 19.1",
    "kind": "diagram",
    "sourcePage": "Source p. 240",
    "caption": "Location of endocrine glands",
    "crop": {
      "x": 0.0756,
      "y": 0.1363,
      "w": 0.4046,
      "h": 0.3822
    }
  },
  {
    "id": "bio-11-160",
    "order": 160,
    "chapterId": "c11-ch19",
    "classLevel": 11,
    "chapterNum": 19,
    "chapterTitle": "Chemical Coordination and Integration",
    "pdfPage": 101,
    "code": "Figure 19.2",
    "kind": "diagram",
    "sourcePage": "Source p. 241",
    "caption": "Pituitary and its relationship with hypothalamus",
    "crop": {
      "x": 0.5206,
      "y": 0.1363,
      "w": 0.4046,
      "h": 0.3323
    }
  },
  {
    "id": "bio-11-161",
    "order": 161,
    "chapterId": "c11-ch19",
    "classLevel": 11,
    "chapterNum": 19,
    "chapterTitle": "Chemical Coordination and Integration",
    "pdfPage": 102,
    "code": "Figure 19.3",
    "kind": "diagram",
    "sourcePage": "Source p. 242",
    "caption": "Position of Thyroid and Parathyroid",
    "crop": {
      "x": 0.1399,
      "y": 0.0891,
      "w": 0.2761,
      "h": 0.4214
    }
  },
  {
    "id": "bio-11-162",
    "order": 162,
    "chapterId": "c11-ch19",
    "classLevel": 11,
    "chapterNum": 19,
    "chapterTitle": "Chemical Coordination and Integration",
    "pdfPage": 103,
    "code": "Figure 19.4",
    "kind": "diagram",
    "sourcePage": "Source p. 244",
    "caption": "(a) Adrenal gland above kidney (b) Section showing two parts of adrenal gland",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.4062
    }
  },
  {
    "id": "bio-11-163",
    "order": 163,
    "chapterId": "c11-ch19",
    "classLevel": 11,
    "chapterNum": 19,
    "chapterTitle": "Chemical Coordination and Integration",
    "pdfPage": 104,
    "code": "Figure 19.5 (a)",
    "kind": "diagram",
    "sourcePage": "Source p. 248",
    "caption": "Mechanism of hormone action: Protein hormone",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.3483
    }
  },
  {
    "id": "bio-11-164",
    "order": 164,
    "chapterId": "c11-ch19",
    "classLevel": 11,
    "chapterNum": 19,
    "chapterTitle": "Chemical Coordination and Integration",
    "pdfPage": 105,
    "code": "Figure 19.5 (b)",
    "kind": "diagram",
    "sourcePage": "Source p. 249",
    "caption": "Mechanism of hormone action: Steroid hormone",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.4819
    }
  },
  {
    "id": "bio-12-165",
    "order": 165,
    "chapterId": "c12-ch1",
    "classLevel": 12,
    "chapterNum": 1,
    "chapterTitle": "Sexual Reproduction in Flowering Plants",
    "pdfPage": 3,
    "code": "Figure 1.1",
    "kind": "diagram",
    "sourcePage": "Source p. 147",
    "caption": "A diagrammatic representation of L.S. of a flower",
    "crop": {
      "x": 0.0756,
      "y": 0.1488,
      "w": 0.8496,
      "h": 0.5737
    }
  },
  {
    "id": "bio-12-166",
    "order": 166,
    "chapterId": "c12-ch1",
    "classLevel": 12,
    "chapterNum": 1,
    "chapterTitle": "Sexual Reproduction in Flowering Plants",
    "pdfPage": 4,
    "code": "Figure 1.2",
    "kind": "diagram",
    "sourcePage": "Source p. 148",
    "caption": "(a) A typical stamen; (b) three-dimensional cut section of an anther",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.343
    }
  },
  {
    "id": "bio-12-167",
    "order": 167,
    "chapterId": "c12-ch1",
    "classLevel": 12,
    "chapterNum": 1,
    "chapterTitle": "Sexual Reproduction in Flowering Plants",
    "pdfPage": 5,
    "code": "Figure 1.3",
    "kind": "diagram",
    "sourcePage": "Source p. 149",
    "caption": "(a) Transverse section of a young anther; (b) Enlarged view of one microsporangium showing wall layers; (c) A mature dehisced anther",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.4926
    }
  },
  {
    "id": "bio-12-168",
    "order": 168,
    "chapterId": "c12-ch1",
    "classLevel": 12,
    "chapterNum": 1,
    "chapterTitle": "Sexual Reproduction in Flowering Plants",
    "pdfPage": 5,
    "code": "Figure 1.4",
    "kind": "diagram",
    "sourcePage": "Source p. 150",
    "caption": "Scanning electron micrographs of a few pollen grains",
    "crop": {
      "x": 0.0756,
      "y": 0.6797,
      "w": 0.8496,
      "h": 0.2174
    }
  },
  {
    "id": "bio-12-169",
    "order": 169,
    "chapterId": "c12-ch1",
    "classLevel": 12,
    "chapterNum": 1,
    "chapterTitle": "Sexual Reproduction in Flowering Plants",
    "pdfPage": 6,
    "code": "Figure 1.5",
    "kind": "diagram",
    "sourcePage": "Source p. 150",
    "caption": "(a) Enlarged view of a pollen grain tetrad; (b) stages of a microspore maturing into a pollen grain",
    "crop": {
      "x": 0.1903,
      "y": 0.0891,
      "w": 0.1752,
      "h": 0.4214
    }
  },
  {
    "id": "bio-12-170",
    "order": 170,
    "chapterId": "c12-ch1",
    "classLevel": 12,
    "chapterNum": 1,
    "chapterTitle": "Sexual Reproduction in Flowering Plants",
    "pdfPage": 6,
    "code": "Figure 1.6",
    "kind": "diagram",
    "sourcePage": "Source p. 151",
    "caption": "Pollen products",
    "crop": {
      "x": 0.0756,
      "y": 0.6075,
      "w": 0.8496,
      "h": 0.2218
    }
  },
  {
    "id": "bio-12-171",
    "order": 171,
    "chapterId": "c12-ch1",
    "classLevel": 12,
    "chapterNum": 1,
    "chapterTitle": "Sexual Reproduction in Flowering Plants",
    "pdfPage": 7,
    "code": "Figure 1.7",
    "kind": "diagram",
    "sourcePage": "Source p. 152",
    "caption": "(a) Dissected flower of Hibiscus showing pistil; (b) Syncarpous pistil of Papaver; (c) Apocarpous gynoecium of Michelia; (d) Typical anatropous ovule",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.3358
    }
  },
  {
    "id": "bio-12-172",
    "order": 172,
    "chapterId": "c12-ch1",
    "classLevel": 12,
    "chapterNum": 1,
    "chapterTitle": "Sexual Reproduction in Flowering Plants",
    "pdfPage": 8,
    "code": "Figure 1.8",
    "kind": "diagram",
    "sourcePage": "Source p. 153",
    "caption": "(a) Ovule with megaspore mother cell, dyad and tetrad; (b) 2, 4, and 8-nucleate stages of embryo sac; (c) Mature embryo sac",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.4802
    }
  },
  {
    "id": "bio-12-173",
    "order": 173,
    "chapterId": "c12-ch1",
    "classLevel": 12,
    "chapterNum": 1,
    "chapterTitle": "Sexual Reproduction in Flowering Plants",
    "pdfPage": 9,
    "code": "Figure 1.9",
    "kind": "diagram",
    "sourcePage": "Source p. 155",
    "caption": "(a) Self-pollinated flowers; (b) Cross pollinated flowers; (c) Cleistogamous flowers",
    "crop": {
      "x": 0.1941,
      "y": 0.0891,
      "w": 0.1677,
      "h": 0.4214
    }
  },
  {
    "id": "bio-12-174",
    "order": 174,
    "chapterId": "c12-ch1",
    "classLevel": 12,
    "chapterNum": 1,
    "chapterTitle": "Sexual Reproduction in Flowering Plants",
    "pdfPage": 9,
    "code": "Figure 1.10",
    "kind": "diagram",
    "sourcePage": "Source p. 156",
    "caption": "A wind-pollinated plant showing compact inflorescence and well-exposed stamens",
    "crop": {
      "x": 0.5206,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.375
    }
  },
  {
    "id": "bio-12-175",
    "order": 175,
    "chapterId": "c12-ch1",
    "classLevel": 12,
    "chapterNum": 1,
    "chapterTitle": "Sexual Reproduction in Flowering Plants",
    "pdfPage": 10,
    "code": "Figure 1.11",
    "kind": "diagram",
    "sourcePage": "Source p. 157",
    "caption": "(a) Pollination by water in Vallisneria; (b) Insect pollination",
    "crop": {
      "x": 0.1034,
      "y": 0.0891,
      "w": 0.3492,
      "h": 0.4214
    }
  },
  {
    "id": "bio-12-176",
    "order": 176,
    "chapterId": "c12-ch1",
    "classLevel": 12,
    "chapterNum": 1,
    "chapterTitle": "Sexual Reproduction in Flowering Plants",
    "pdfPage": 11,
    "code": "Figure 1.12",
    "kind": "diagram",
    "sourcePage": "Source p. 159",
    "caption": "(a–b) Pollen germination & tube growth; (c) L.S. of pistil; (d) Egg apparatus with pollen tube entry; (e) Discharge of male gametes",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.5158
    }
  },
  {
    "id": "bio-12-177",
    "order": 177,
    "chapterId": "c12-ch1",
    "classLevel": 12,
    "chapterNum": 1,
    "chapterTitle": "Sexual Reproduction in Flowering Plants",
    "pdfPage": 12,
    "code": "Figure 1.13",
    "kind": "diagram",
    "sourcePage": "Source p. 161",
    "caption": "(a) Fertilised embryo sac showing zygote and PEN; (b) Stages in embryo development in a dicot",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.3563
    }
  },
  {
    "id": "bio-12-178",
    "order": 178,
    "chapterId": "c12-ch1",
    "classLevel": 12,
    "chapterNum": 1,
    "chapterTitle": "Sexual Reproduction in Flowering Plants",
    "pdfPage": 13,
    "code": "Figure 1.14",
    "kind": "diagram",
    "sourcePage": "Source p. 162",
    "caption": "(a) A typical dicot embryo; (b) L.S. of an embryo of grass",
    "crop": {
      "x": 0.1727,
      "y": 0.0891,
      "w": 0.2105,
      "h": 0.4214
    }
  },
  {
    "id": "bio-12-179",
    "order": 179,
    "chapterId": "c12-ch1",
    "classLevel": 12,
    "chapterNum": 1,
    "chapterTitle": "Sexual Reproduction in Flowering Plants",
    "pdfPage": 14,
    "code": "Figure 1.15",
    "kind": "diagram",
    "sourcePage": "Source p. 164",
    "caption": "(a) Structure of some seeds; (b) False fruits of apple and strawberry",
    "crop": {
      "x": 0.0769,
      "y": 0.0891,
      "w": 0.8471,
      "h": 0.6565
    }
  },
  {
    "id": "bio-12-180",
    "order": 180,
    "chapterId": "c12-ch3",
    "classLevel": 12,
    "chapterNum": 3,
    "chapterTitle": "Reproductive Health",
    "pdfPage": 15,
    "code": "Figure 3.1(a)",
    "kind": "diagram",
    "sourcePage": "Source p. 137",
    "caption": "Condom for male",
    "crop": {
      "x": 0.2584,
      "y": 0.1363,
      "w": 0.4841,
      "h": 0.1488
    }
  },
  {
    "id": "bio-12-181",
    "order": 181,
    "chapterId": "c12-ch3",
    "classLevel": 12,
    "chapterNum": 3,
    "chapterTitle": "Reproductive Health",
    "pdfPage": 15,
    "code": "Figure 3.1(b)",
    "kind": "diagram",
    "sourcePage": "Source p. 137",
    "caption": "Condom for female",
    "crop": {
      "x": 0.2458,
      "y": 0.367,
      "w": 0.5105,
      "h": 0.2583
    }
  },
  {
    "id": "bio-12-182",
    "order": 182,
    "chapterId": "c12-ch3",
    "classLevel": 12,
    "chapterNum": 3,
    "chapterTitle": "Reproductive Health",
    "pdfPage": 16,
    "code": "Figure 3.2",
    "kind": "diagram",
    "sourcePage": "Source p. 137",
    "caption": "Copper T (CuT)",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.326
    }
  },
  {
    "id": "bio-12-183",
    "order": 183,
    "chapterId": "c12-ch3",
    "classLevel": 12,
    "chapterNum": 3,
    "chapterTitle": "Reproductive Health",
    "pdfPage": 16,
    "code": "Figure 3.3",
    "kind": "diagram",
    "sourcePage": "Source p. 138",
    "caption": "Implants",
    "crop": {
      "x": 0.5206,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2289
    }
  },
  {
    "id": "bio-12-184",
    "order": 184,
    "chapterId": "c12-ch3",
    "classLevel": 12,
    "chapterNum": 3,
    "chapterTitle": "Reproductive Health",
    "pdfPage": 16,
    "code": "Figure 3.4 (a)",
    "kind": "diagram",
    "sourcePage": "Source p. 138",
    "caption": "Vasectomy",
    "crop": {
      "x": 0.0756,
      "y": 0.4962,
      "w": 0.4046,
      "h": 0.2735
    }
  },
  {
    "id": "bio-12-185",
    "order": 185,
    "chapterId": "c12-ch3",
    "classLevel": 12,
    "chapterNum": 3,
    "chapterTitle": "Reproductive Health",
    "pdfPage": 16,
    "code": "Figure 3.4 (b)",
    "kind": "diagram",
    "sourcePage": "Source p. 138",
    "caption": "Tubectomy",
    "crop": {
      "x": 0.5206,
      "y": 0.4962,
      "w": 0.4046,
      "h": 0.2548
    }
  },
  {
    "id": "bio-12-186",
    "order": 186,
    "chapterId": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "chapterTitle": "Molecular Basis of Inheritance",
    "pdfPage": 17,
    "code": "Figure 5.1",
    "kind": "diagram",
    "sourcePage": "Source p. 104",
    "caption": "A Polynucleotide chain",
    "crop": {
      "x": 0.0756,
      "y": 0.1363,
      "w": 0.8496,
      "h": 0.2067
    }
  },
  {
    "id": "bio-12-187",
    "order": 187,
    "chapterId": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "chapterTitle": "Molecular Basis of Inheritance",
    "pdfPage": 17,
    "code": "Figure 5.2",
    "kind": "diagram",
    "sourcePage": "Source p. 106",
    "caption": "Double stranded polynucleotide chain",
    "crop": {
      "x": 0.0756,
      "y": 0.424,
      "w": 0.8496,
      "h": 0.3269
    }
  },
  {
    "id": "bio-12-188",
    "order": 188,
    "chapterId": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "chapterTitle": "Molecular Basis of Inheritance",
    "pdfPage": 18,
    "code": "Figure 5.3",
    "kind": "diagram",
    "sourcePage": "Source p. 106",
    "caption": "DNA double helix",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.3314
    }
  },
  {
    "id": "bio-12-189",
    "order": 189,
    "chapterId": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "chapterTitle": "Molecular Basis of Inheritance",
    "pdfPage": 18,
    "code": "Chart (Unnumbered)",
    "kind": "chart",
    "sourcePage": "Source p. 106",
    "caption": "Central dogma (DNA → mRNA → protein)",
    "crop": {
      "x": 0.1059,
      "y": 0.5015,
      "w": 0.7891,
      "h": 0.1906
    }
  },
  {
    "id": "bio-12-190",
    "order": 190,
    "chapterId": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "chapterTitle": "Molecular Basis of Inheritance",
    "pdfPage": 19,
    "code": "Figure 5.4a",
    "kind": "diagram",
    "sourcePage": "Source p. 107",
    "caption": "Nucleosome",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2708
    }
  },
  {
    "id": "bio-12-191",
    "order": 191,
    "chapterId": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "chapterTitle": "Molecular Basis of Inheritance",
    "pdfPage": 19,
    "code": "Figure 5.4b",
    "kind": "diagram",
    "sourcePage": "Source p. 107",
    "caption": "EM picture – 'Beads-on-String'",
    "crop": {
      "x": 0.1777,
      "y": 0.4418,
      "w": 0.6467,
      "h": 0.3047
    }
  },
  {
    "id": "bio-12-192",
    "order": 192,
    "chapterId": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "chapterTitle": "Molecular Basis of Inheritance",
    "pdfPage": 20,
    "code": "Chart (Unnumbered)",
    "kind": "chart",
    "sourcePage": "Source p. 108",
    "caption": "Griffith's Transforming Principle experiment (S strain / R strain in mice)",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.4035
    }
  },
  {
    "id": "bio-12-193",
    "order": 193,
    "chapterId": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "chapterTitle": "Molecular Basis of Inheritance",
    "pdfPage": 21,
    "code": "Figure 5.5",
    "kind": "diagram",
    "sourcePage": "Source p. 110",
    "caption": "The Hershey-Chase experiment",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2851
    }
  },
  {
    "id": "bio-12-194",
    "order": 194,
    "chapterId": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "chapterTitle": "Molecular Basis of Inheritance",
    "pdfPage": 21,
    "code": "Figure 5.6",
    "kind": "diagram",
    "sourcePage": "Source p. 112",
    "caption": "Watson-Crick model for semiconservative DNA replication",
    "crop": {
      "x": 0.5307,
      "y": 0.0891,
      "w": 0.3845,
      "h": 0.4214
    }
  },
  {
    "id": "bio-12-195",
    "order": 195,
    "chapterId": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "chapterTitle": "Molecular Basis of Inheritance",
    "pdfPage": 21,
    "code": "Figure 5.7",
    "kind": "diagram",
    "sourcePage": "Source p. 113",
    "caption": "Meselson and Stahl's Experiment",
    "crop": {
      "x": 0.0756,
      "y": 0.6075,
      "w": 0.8496,
      "h": 0.2868
    }
  },
  {
    "id": "bio-12-196",
    "order": 196,
    "chapterId": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "chapterTitle": "Molecular Basis of Inheritance",
    "pdfPage": 22,
    "code": "Figure 5.8",
    "kind": "diagram",
    "sourcePage": "Source p. 115",
    "caption": "Replicating Fork",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.3456
    }
  },
  {
    "id": "bio-12-197",
    "order": 197,
    "chapterId": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "chapterTitle": "Molecular Basis of Inheritance",
    "pdfPage": 22,
    "code": "Figure 5.9",
    "kind": "diagram",
    "sourcePage": "Source p. 116",
    "caption": "Schematic structure of a transcription unit",
    "crop": {
      "x": 0.0756,
      "y": 0.5158,
      "w": 0.8496,
      "h": 0.22
    }
  },
  {
    "id": "bio-12-198",
    "order": 198,
    "chapterId": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "chapterTitle": "Molecular Basis of Inheritance",
    "pdfPage": 23,
    "code": "Figure 5.10",
    "kind": "diagram",
    "sourcePage": "Source p. 117",
    "caption": "Process of Transcription in Bacteria",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.4793
    }
  },
  {
    "id": "bio-12-199",
    "order": 199,
    "chapterId": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "chapterTitle": "Molecular Basis of Inheritance",
    "pdfPage": 24,
    "code": "Figure 5.11",
    "kind": "diagram",
    "sourcePage": "Source p. 118",
    "caption": "Process of Transcription in Eukaryotes",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.3029
    }
  },
  {
    "id": "bio-12-200",
    "order": 200,
    "chapterId": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "chapterTitle": "Molecular Basis of Inheritance",
    "pdfPage": 25,
    "code": "Table 5.1",
    "kind": "table",
    "sourcePage": "Source p. 120",
    "caption": "The Codons for the Various Amino Acids",
    "crop": {
      "x": 0.1563,
      "y": 0.0891,
      "w": 0.6895,
      "h": 0.4695
    }
  },
  {
    "id": "bio-12-201",
    "order": 201,
    "chapterId": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "chapterTitle": "Molecular Basis of Inheritance",
    "pdfPage": 26,
    "code": "Figure 5.12",
    "kind": "diagram",
    "sourcePage": "Source p. 122",
    "caption": "tRNA – the adapter molecule",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.2744
    }
  },
  {
    "id": "bio-12-202",
    "order": 202,
    "chapterId": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "chapterTitle": "Molecular Basis of Inheritance",
    "pdfPage": 26,
    "code": "Figure 5.13",
    "kind": "diagram",
    "sourcePage": "Source p. 123",
    "caption": "Translation",
    "crop": {
      "x": 0.1034,
      "y": 0.4445,
      "w": 0.7954,
      "h": 0.3848
    }
  },
  {
    "id": "bio-12-203",
    "order": 203,
    "chapterId": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "chapterTitle": "Molecular Basis of Inheritance",
    "pdfPage": 27,
    "code": "Figure 5.14",
    "kind": "diagram",
    "sourcePage": "Source p. 125",
    "caption": "The lac Operon",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2361
    }
  },
  {
    "id": "bio-12-204",
    "order": 204,
    "chapterId": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "chapterTitle": "Molecular Basis of Inheritance",
    "pdfPage": 27,
    "code": "Figure 5.15",
    "kind": "diagram",
    "sourcePage": "Source p. 127",
    "caption": "A representative diagram of human genome project",
    "crop": {
      "x": 0.0756,
      "y": 0.4071,
      "w": 0.8496,
      "h": 0.4597
    }
  },
  {
    "id": "bio-12-205",
    "order": 205,
    "chapterId": "c12-ch5",
    "classLevel": 12,
    "chapterNum": 5,
    "chapterTitle": "Molecular Basis of Inheritance",
    "pdfPage": 28,
    "code": "Figure 5.16",
    "kind": "diagram",
    "sourcePage": "Source p. 131",
    "caption": "Schematic representation of DNA fingerprinting",
    "crop": {
      "x": 0.087,
      "y": 0.0891,
      "w": 0.8269,
      "h": 0.6565
    }
  },
  {
    "id": "bio-12-206",
    "order": 206,
    "chapterId": "c12-ch7",
    "classLevel": 12,
    "chapterNum": 7,
    "chapterTitle": "Human Health and Disease",
    "pdfPage": 29,
    "code": "Figure 7.1",
    "kind": "diagram",
    "sourcePage": "Source p. 86",
    "caption": "Stages in the life cycle of Plasmodium",
    "crop": {
      "x": 0.0819,
      "y": 0.1363,
      "w": 0.837,
      "h": 0.6565
    }
  },
  {
    "id": "bio-12-207",
    "order": 207,
    "chapterId": "c12-ch7",
    "classLevel": 12,
    "chapterNum": 7,
    "chapterTitle": "Human Health and Disease",
    "pdfPage": 30,
    "code": "Figure 7.2",
    "kind": "diagram",
    "sourcePage": "Source p. 87",
    "caption": "Diagram showing inflammation in one of the lower limbs due to elephantiasis",
    "crop": {
      "x": 0.0895,
      "y": 0.0891,
      "w": 0.3769,
      "h": 0.4214
    }
  },
  {
    "id": "bio-12-208",
    "order": 208,
    "chapterId": "c12-ch7",
    "classLevel": 12,
    "chapterNum": 7,
    "chapterTitle": "Human Health and Disease",
    "pdfPage": 31,
    "code": "Figure 7.3",
    "kind": "diagram",
    "sourcePage": "Source p. 87",
    "caption": "Diagram showing ringworm affected area of the skin",
    "crop": {
      "x": 0.1462,
      "y": 0.0891,
      "w": 0.7085,
      "h": 0.3127
    }
  },
  {
    "id": "bio-12-209",
    "order": 209,
    "chapterId": "c12-ch7",
    "classLevel": 12,
    "chapterNum": 7,
    "chapterTitle": "Human Health and Disease",
    "pdfPage": 31,
    "code": "Figure 7.4",
    "kind": "diagram",
    "sourcePage": "Source p. 89",
    "caption": "Structure of an antibody molecule",
    "crop": {
      "x": 0.0756,
      "y": 0.4837,
      "w": 0.4046,
      "h": 0.2476
    }
  },
  {
    "id": "bio-12-210",
    "order": 210,
    "chapterId": "c12-ch7",
    "classLevel": 12,
    "chapterNum": 7,
    "chapterTitle": "Human Health and Disease",
    "pdfPage": 31,
    "code": "Figure 7.5",
    "kind": "diagram",
    "sourcePage": "Source p. 92",
    "caption": "Diagrammatic representation of Lymph nodes",
    "crop": {
      "x": 0.5206,
      "y": 0.4837,
      "w": 0.4046,
      "h": 0.4018
    }
  },
  {
    "id": "bio-12-211",
    "order": 211,
    "chapterId": "c12-ch7",
    "classLevel": 12,
    "chapterNum": 7,
    "chapterTitle": "Human Health and Disease",
    "pdfPage": 32,
    "code": "Figure 7.6",
    "kind": "diagram",
    "sourcePage": "Source p. 93",
    "caption": "Replication of retrovirus",
    "crop": {
      "x": 0.1235,
      "y": 0.0891,
      "w": 0.7538,
      "h": 0.6565
    }
  },
  {
    "id": "bio-12-212",
    "order": 212,
    "chapterId": "c12-ch7",
    "classLevel": 12,
    "chapterNum": 7,
    "chapterTitle": "Human Health and Disease",
    "pdfPage": 33,
    "code": "Figure 7.7",
    "kind": "diagram",
    "sourcePage": "Source p. 96",
    "caption": "Chemical structure of Morphine",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2485
    }
  },
  {
    "id": "bio-12-213",
    "order": 213,
    "chapterId": "c12-ch7",
    "classLevel": 12,
    "chapterNum": 7,
    "chapterTitle": "Human Health and Disease",
    "pdfPage": 33,
    "code": "Figure 7.8",
    "kind": "diagram",
    "sourcePage": "Source p. 96",
    "caption": "Opium poppy",
    "crop": {
      "x": 0.5332,
      "y": 0.0891,
      "w": 0.3794,
      "h": 0.3198
    }
  },
  {
    "id": "bio-12-214",
    "order": 214,
    "chapterId": "c12-ch7",
    "classLevel": 12,
    "chapterNum": 7,
    "chapterTitle": "Human Health and Disease",
    "pdfPage": 33,
    "code": "Figure 7.9",
    "kind": "diagram",
    "sourcePage": "Source p. 97",
    "caption": "Skeletal structure of cannabinoid molecule",
    "crop": {
      "x": 0.2004,
      "y": 0.4908,
      "w": 0.6,
      "h": 0.3056
    }
  },
  {
    "id": "bio-12-215",
    "order": 215,
    "chapterId": "c12-ch7",
    "classLevel": 12,
    "chapterNum": 7,
    "chapterTitle": "Human Health and Disease",
    "pdfPage": 34,
    "code": "Figure 7.10",
    "kind": "diagram",
    "sourcePage": "Source p. 97",
    "caption": "Leaves of Cannabis sativa",
    "crop": {
      "x": 0.1046,
      "y": 0.0891,
      "w": 0.3467,
      "h": 0.3056
    }
  },
  {
    "id": "bio-12-216",
    "order": 216,
    "chapterId": "c12-ch7",
    "classLevel": 12,
    "chapterNum": 7,
    "chapterTitle": "Human Health and Disease",
    "pdfPage": 34,
    "code": "Figure 7.11",
    "kind": "diagram",
    "sourcePage": "Source p. 97",
    "caption": "Flowering branch of Datura",
    "crop": {
      "x": 0.5206,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2468
    }
  },
  {
    "id": "bio-12-217",
    "order": 217,
    "chapterId": "c12-ch8",
    "classLevel": 12,
    "chapterNum": 8,
    "chapterTitle": "Microbes in Human Welfare",
    "pdfPage": 35,
    "code": "Figure 8.1",
    "kind": "diagram",
    "sourcePage": "Source p. 70",
    "caption": "Bacteria: (a) Rod-shaped (b) Spherical shaped (c) A rod-shaped bacterium showing flagella",
    "crop": {
      "x": 0.1147,
      "y": 0.1363,
      "w": 0.3265,
      "h": 0.4214
    }
  },
  {
    "id": "bio-12-218",
    "order": 218,
    "chapterId": "c12-ch8",
    "classLevel": 12,
    "chapterNum": 8,
    "chapterTitle": "Microbes in Human Welfare",
    "pdfPage": 35,
    "code": "Figure 8.2",
    "kind": "diagram",
    "sourcePage": "Source p. 70",
    "caption": "Viruses: (a) Bacteriophage (b) Adenovirus (c) Rod- shaped Tobacco Mosaic Virus (TMV)",
    "crop": {
      "x": 0.5206,
      "y": 0.1363,
      "w": 0.4046,
      "h": 0.3421
    }
  },
  {
    "id": "bio-12-219",
    "order": 219,
    "chapterId": "c12-ch8",
    "classLevel": 12,
    "chapterNum": 8,
    "chapterTitle": "Microbes in Human Welfare",
    "pdfPage": 36,
    "code": "Figure 8.3",
    "kind": "diagram",
    "sourcePage": "Source p. 70",
    "caption": "(a) Colonies of bacteria growing in a petri dish; (b) Fungal colony growing in a petri dish",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.2842
    }
  },
  {
    "id": "bio-12-220",
    "order": 220,
    "chapterId": "c12-ch8",
    "classLevel": 12,
    "chapterNum": 8,
    "chapterTitle": "Microbes in Human Welfare",
    "pdfPage": 36,
    "code": "Figure 8.4",
    "kind": "diagram",
    "sourcePage": "Source p. 72",
    "caption": "Fermentors",
    "crop": {
      "x": 0.1853,
      "y": 0.4552,
      "w": 0.6316,
      "h": 0.351
    }
  },
  {
    "id": "bio-12-221",
    "order": 221,
    "chapterId": "c12-ch8",
    "classLevel": 12,
    "chapterNum": 8,
    "chapterTitle": "Microbes in Human Welfare",
    "pdfPage": 37,
    "code": "Figure 8.5",
    "kind": "diagram",
    "sourcePage": "Source p. 72",
    "caption": "Fermentation Plant",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.245
    }
  },
  {
    "id": "bio-12-222",
    "order": 222,
    "chapterId": "c12-ch8",
    "classLevel": 12,
    "chapterNum": 8,
    "chapterTitle": "Microbes in Human Welfare",
    "pdfPage": 37,
    "code": "Figure 8.6",
    "kind": "diagram",
    "sourcePage": "Source p. 74",
    "caption": "Secondary treatment",
    "crop": {
      "x": 0.1034,
      "y": 0.4151,
      "w": 0.7942,
      "h": 0.4427
    }
  },
  {
    "id": "bio-12-223",
    "order": 223,
    "chapterId": "c12-ch8",
    "classLevel": 12,
    "chapterNum": 8,
    "chapterTitle": "Microbes in Human Welfare",
    "pdfPage": 38,
    "code": "Figure 8.7",
    "kind": "diagram",
    "sourcePage": "Source p. 75",
    "caption": "An aerial view of a sewage plant",
    "crop": {
      "x": 0.1374,
      "y": 0.0891,
      "w": 0.7274,
      "h": 0.3537
    }
  },
  {
    "id": "bio-12-224",
    "order": 224,
    "chapterId": "c12-ch8",
    "classLevel": 12,
    "chapterNum": 8,
    "chapterTitle": "Microbes in Human Welfare",
    "pdfPage": 38,
    "code": "Figure 8.8",
    "kind": "diagram",
    "sourcePage": "Source p. 76",
    "caption": "A typical biogas plant",
    "crop": {
      "x": 0.0756,
      "y": 0.5247,
      "w": 0.4046,
      "h": 0.2468
    }
  },
  {
    "id": "bio-12-225",
    "order": 225,
    "chapterId": "c12-ch9",
    "classLevel": 12,
    "chapterNum": 9,
    "chapterTitle": "Biotechnology: Principles and Processes",
    "pdfPage": 39,
    "code": "Figure 9.1",
    "kind": "diagram",
    "sourcePage": "Source p. 58",
    "caption": "Steps in formation of recombinant DNA by action of restriction endonuclease enzyme – EcoRI",
    "crop": {
      "x": 0.0756,
      "y": 0.1363,
      "w": 0.8496,
      "h": 0.4356
    }
  },
  {
    "id": "bio-12-226",
    "order": 226,
    "chapterId": "c12-ch9",
    "classLevel": 12,
    "chapterNum": 9,
    "chapterTitle": "Biotechnology: Principles and Processes",
    "pdfPage": 40,
    "code": "Figure 9.2",
    "kind": "diagram",
    "sourcePage": "Source p. 59",
    "caption": "Diagrammatic representation of recombinant DNA technology",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.6245
    }
  },
  {
    "id": "bio-12-227",
    "order": 227,
    "chapterId": "c12-ch9",
    "classLevel": 12,
    "chapterNum": 9,
    "chapterTitle": "Biotechnology: Principles and Processes",
    "pdfPage": 41,
    "code": "Figure 9.3",
    "kind": "diagram",
    "sourcePage": "Source p. 60",
    "caption": "Typical agarose gel electrophoresis showing migration of undigested and digested DNA fragments",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2405
    }
  },
  {
    "id": "bio-12-228",
    "order": 228,
    "chapterId": "c12-ch9",
    "classLevel": 12,
    "chapterNum": 9,
    "chapterTitle": "Biotechnology: Principles and Processes",
    "pdfPage": 41,
    "code": "Figure 9.4",
    "kind": "diagram",
    "sourcePage": "Source p. 61",
    "caption": "E. coli cloning vector pBR322 showing restriction sites, ori, rop and antibiotic resistance genes",
    "crop": {
      "x": 0.5206,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.3011
    }
  },
  {
    "id": "bio-12-229",
    "order": 229,
    "chapterId": "c12-ch9",
    "classLevel": 12,
    "chapterNum": 9,
    "chapterTitle": "Biotechnology: Principles and Processes",
    "pdfPage": 42,
    "code": "Figure 9.5",
    "kind": "diagram",
    "sourcePage": "Source p. 63",
    "caption": "DNA that separates out can be removed by spooling",
    "crop": {
      "x": 0.1147,
      "y": 0.0891,
      "w": 0.3265,
      "h": 0.4214
    }
  },
  {
    "id": "bio-12-230",
    "order": 230,
    "chapterId": "c12-ch9",
    "classLevel": 12,
    "chapterNum": 9,
    "chapterTitle": "Biotechnology: Principles and Processes",
    "pdfPage": 43,
    "code": "Figure 9.6",
    "kind": "diagram",
    "sourcePage": "Source p. 64",
    "caption": "Polymerase chain reaction (PCR): Denaturation, Primer annealing, Extension",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.4971
    }
  },
  {
    "id": "bio-12-231",
    "order": 231,
    "chapterId": "c12-ch9",
    "classLevel": 12,
    "chapterNum": 9,
    "chapterTitle": "Biotechnology: Principles and Processes",
    "pdfPage": 44,
    "code": "Figure 9.7",
    "kind": "diagram",
    "sourcePage": "Source p. 66",
    "caption": "(a) Simple stirred-tank bioreactor; (b) Sparged stirred-tank bioreactor",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.3189
    }
  },
  {
    "id": "bio-12-232",
    "order": 232,
    "chapterId": "c12-ch10",
    "classLevel": 12,
    "chapterNum": 10,
    "chapterTitle": "Biotechnology and its Applications",
    "pdfPage": 45,
    "code": "Figure 10.1",
    "kind": "diagram",
    "sourcePage": "Source p. 45",
    "caption": "Cotton boll: (a) destroyed by bollworms; (b) a fully mature cotton boll",
    "crop": {
      "x": 0.0756,
      "y": 0.1363,
      "w": 0.8496,
      "h": 0.416
    }
  },
  {
    "id": "bio-12-233",
    "order": 233,
    "chapterId": "c12-ch10",
    "classLevel": 12,
    "chapterNum": 10,
    "chapterTitle": "Biotechnology and its Applications",
    "pdfPage": 46,
    "code": "Figure 10.2",
    "kind": "diagram",
    "sourcePage": "Source p. 46",
    "caption": "Host plant-generated dsRNA triggers protection against nematode infestation",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.3002
    }
  },
  {
    "id": "bio-12-234",
    "order": 234,
    "chapterId": "c12-ch10",
    "classLevel": 12,
    "chapterNum": 10,
    "chapterTitle": "Biotechnology and its Applications",
    "pdfPage": 46,
    "code": "Figure 10.3",
    "kind": "diagram",
    "sourcePage": "Source p. 47",
    "caption": "Maturation of pro-insulin into insulin (simplified)",
    "crop": {
      "x": 0.0756,
      "y": 0.4704,
      "w": 0.4046,
      "h": 0.3029
    }
  },
  {
    "id": "bio-12-235",
    "order": 235,
    "chapterId": "c12-ch11",
    "classLevel": 12,
    "chapterNum": 11,
    "chapterTitle": "Organisms and Populations",
    "pdfPage": 47,
    "code": "Figure 11.1",
    "kind": "diagram",
    "sourcePage": "Source p. 29",
    "caption": "Representation of age pyramids for human population",
    "crop": {
      "x": 0.0756,
      "y": 0.1363,
      "w": 0.8496,
      "h": 0.1407
    }
  },
  {
    "id": "bio-12-236",
    "order": 236,
    "chapterId": "c12-ch11",
    "classLevel": 12,
    "chapterNum": 11,
    "chapterTitle": "Organisms and Populations",
    "pdfPage": 47,
    "code": "Figure 11.2",
    "kind": "diagram",
    "sourcePage": "Source p. 30",
    "caption": "Population density dynamics (Natality, Mortality, Immigration, Emigration)",
    "crop": {
      "x": 0.0756,
      "y": 0.3581,
      "w": 0.8496,
      "h": 0.3875
    }
  },
  {
    "id": "bio-12-237",
    "order": 237,
    "chapterId": "c12-ch11",
    "classLevel": 12,
    "chapterNum": 11,
    "chapterTitle": "Organisms and Populations",
    "pdfPage": 48,
    "code": "Figure 11.3",
    "kind": "diagram",
    "sourcePage": "Source p. 31",
    "caption": "Population growth curve (exponential and logistic)",
    "crop": {
      "x": 0.213,
      "y": 0.0891,
      "w": 0.5761,
      "h": 0.2592
    }
  },
  {
    "id": "bio-12-238",
    "order": 238,
    "chapterId": "c12-ch11",
    "classLevel": 12,
    "chapterNum": 11,
    "chapterTitle": "Organisms and Populations",
    "pdfPage": 48,
    "code": "Table 11.1",
    "kind": "table",
    "sourcePage": "Source p. 34",
    "caption": "Population Interactions",
    "crop": {
      "x": 0.0756,
      "y": 0.4303,
      "w": 0.8496,
      "h": 0.286
    }
  },
  {
    "id": "bio-12-239",
    "order": 239,
    "chapterId": "c12-ch11",
    "classLevel": 12,
    "chapterNum": 11,
    "chapterTitle": "Organisms and Populations",
    "pdfPage": 49,
    "code": "Figure 11.4",
    "kind": "diagram",
    "sourcePage": "Source p. 38",
    "caption": "Mutual relationship between fig tree and wasp",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.3064
    }
  },
  {
    "id": "bio-12-240",
    "order": 240,
    "chapterId": "c12-ch11",
    "classLevel": 12,
    "chapterNum": 11,
    "chapterTitle": "Organisms and Populations",
    "pdfPage": 49,
    "code": "Figure 11.5",
    "kind": "diagram",
    "sourcePage": "Source p. 39",
    "caption": "Showing bee – a pollinator on orchid flower",
    "crop": {
      "x": 0.0756,
      "y": 0.4766,
      "w": 0.4046,
      "h": 0.359
    }
  },
  {
    "id": "bio-12-241",
    "order": 241,
    "chapterId": "c12-ch12",
    "classLevel": 12,
    "chapterNum": 12,
    "chapterTitle": "Ecosystem",
    "pdfPage": 50,
    "code": "Figure 12.1",
    "kind": "diagram",
    "sourcePage": "Source p. 17",
    "caption": "Diagrammatic representation of decomposition cycle in a terrestrial ecosystem",
    "crop": {
      "x": 0.0756,
      "y": 0.1363,
      "w": 0.8496,
      "h": 0.5015
    }
  },
  {
    "id": "bio-12-242",
    "order": 242,
    "chapterId": "c12-ch12",
    "classLevel": 12,
    "chapterNum": 12,
    "chapterTitle": "Ecosystem",
    "pdfPage": 50,
    "code": "Chart (Unnumbered)",
    "kind": "chart",
    "sourcePage": "Source p. 18",
    "caption": "Simple grazing food chain (GFC): Grass → Goat → Man",
    "crop": {
      "x": 0.0756,
      "y": 0.7189,
      "w": 0.8496,
      "h": 0.0926
    }
  },
  {
    "id": "bio-12-243",
    "order": 243,
    "chapterId": "c12-ch12",
    "classLevel": 12,
    "chapterNum": 12,
    "chapterTitle": "Ecosystem",
    "pdfPage": 51,
    "code": "Figure 12.2",
    "kind": "diagram",
    "sourcePage": "Source p. 19",
    "caption": "Diagrammatic representation of trophic levels in an ecosystem",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.457
    }
  },
  {
    "id": "bio-12-244",
    "order": 244,
    "chapterId": "c12-ch12",
    "classLevel": 12,
    "chapterNum": 12,
    "chapterTitle": "Ecosystem",
    "pdfPage": 52,
    "code": "Figure 12.3",
    "kind": "diagram",
    "sourcePage": "Source p. 20",
    "caption": "Energy flow through different trophic levels",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.3991
    }
  },
  {
    "id": "bio-12-245",
    "order": 245,
    "chapterId": "c12-ch12",
    "classLevel": 12,
    "chapterNum": 12,
    "chapterTitle": "Ecosystem",
    "pdfPage": 52,
    "code": "Figure 12.4 (a)",
    "kind": "diagram",
    "sourcePage": "Source p. 21",
    "caption": "Pyramid of numbers in a grassland ecosystem",
    "crop": {
      "x": 0.0756,
      "y": 0.5692,
      "w": 0.8496,
      "h": 0.2325
    }
  },
  {
    "id": "bio-12-246",
    "order": 246,
    "chapterId": "c12-ch12",
    "classLevel": 12,
    "chapterNum": 12,
    "chapterTitle": "Ecosystem",
    "pdfPage": 53,
    "code": "Figure 12.4 (b)",
    "kind": "diagram",
    "sourcePage": "Source p. 21",
    "caption": "Pyramid of biomass showing sharp decrease at higher trophic levels",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.286
    }
  },
  {
    "id": "bio-12-247",
    "order": 247,
    "chapterId": "c12-ch12",
    "classLevel": 12,
    "chapterNum": 12,
    "chapterTitle": "Ecosystem",
    "pdfPage": 53,
    "code": "Figure 12.4 (c)",
    "kind": "diagram",
    "sourcePage": "Source p. 21",
    "caption": "Inverted pyramid of biomass (phytoplankton vs zooplankton)",
    "crop": {
      "x": 0.2244,
      "y": 0.4561,
      "w": 0.5521,
      "h": 0.1523
    }
  },
  {
    "id": "bio-12-248",
    "order": 248,
    "chapterId": "c12-ch12",
    "classLevel": 12,
    "chapterNum": 12,
    "chapterTitle": "Ecosystem",
    "pdfPage": 54,
    "code": "Figure 12.4 (d)",
    "kind": "diagram",
    "sourcePage": "Source p. 22",
    "caption": "An ideal pyramid of energy",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.8496,
      "h": 0.2735
    }
  },
  {
    "id": "bio-12-249",
    "order": 249,
    "chapterId": "c12-ch13",
    "classLevel": 12,
    "chapterNum": 13,
    "chapterTitle": "Biodiversity and Conservation",
    "pdfPage": 55,
    "code": "Figure 13.1",
    "kind": "diagram",
    "sourcePage": "Source p. 3",
    "caption": "Representing global biodiversity: proportionate number of species of major taxa",
    "crop": {
      "x": 0.0756,
      "y": 0.1363,
      "w": 0.8496,
      "h": 0.6004
    }
  },
  {
    "id": "bio-12-250",
    "order": 250,
    "chapterId": "c12-ch13",
    "classLevel": 12,
    "chapterNum": 13,
    "chapterTitle": "Biodiversity and Conservation",
    "pdfPage": 56,
    "code": "Figure 13.2",
    "kind": "diagram",
    "sourcePage": "Source p. 5",
    "caption": "Showing species area relationship (log-log scale becomes linear)",
    "crop": {
      "x": 0.0756,
      "y": 0.0891,
      "w": 0.4046,
      "h": 0.2931
    }
  }
];
