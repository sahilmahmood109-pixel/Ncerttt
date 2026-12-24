import type { ClassLevel, SubjectId } from '../types/ncert';

export interface ChapterCatalogEntry {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  classLevel: ClassLevel;
  subject: SubjectId;
  questionCount: number;
}

export const CATALOG_TOTAL_CHAPTERS = 82;
export const CATALOG_TOTAL_QUESTIONS = 19960;
export const CATALOG_TOTAL_PYQ_COUNT = 9328;

export const CATALOG_COUNTS = {
  "bioLabVisuals": 250,
  "bioVaultEntries": 256,
  "inorganicVaultEntries": 137,
  "flashcardsTotal": 20,
  "flashcardsBio": 11,
  "flashcardsChem": 5,
  "flashcardsPhy": 4
} as const;

export const CATALOG_SUBJECT_TOTALS: Record<SubjectId, { chapters: number; total: number }> = {
  "zoology": {
    "chapters": 16,
    "total": 3189
  },
  "botany": {
    "chapters": 17,
    "total": 3697
  },
  "chemistry": {
    "chapters": 22,
    "total": 7137
  },
  "physics": {
    "chapters": 27,
    "total": 5937
  }
};

export const CATALOG_CHAPTERS: ChapterCatalogEntry[] = [
  {
    "id": "ch1",
    "code": "1",
    "title": "Animal Kingdom",
    "shortTitle": "Animal Kingdom",
    "classLevel": "Class XI",
    "subject": "zoology",
    "questionCount": 257
  },
  {
    "id": "ch2a",
    "code": "2A",
    "title": "Structural Organization in Animals: Animal Tissues",
    "shortTitle": "Animal Tissues",
    "classLevel": "Class XI",
    "subject": "zoology",
    "questionCount": 140
  },
  {
    "id": "ch2b",
    "code": "2B",
    "title": "Structural Organization in Animals: Animal Morphology",
    "shortTitle": "Animal Morphology",
    "classLevel": "Class XI",
    "subject": "zoology",
    "questionCount": 153
  },
  {
    "id": "ch3",
    "code": "3",
    "title": "Biomolecules",
    "shortTitle": "Biomolecules",
    "classLevel": "Class XI",
    "subject": "zoology",
    "questionCount": 269
  },
  {
    "id": "ch5",
    "code": "5",
    "title": "Breathing and Exchange of Gases",
    "shortTitle": "Breathing & Gases",
    "classLevel": "Class XI",
    "subject": "zoology",
    "questionCount": 148
  },
  {
    "id": "ch6",
    "code": "6",
    "title": "Body Fluids and Circulation",
    "shortTitle": "Body Fluids & Circulation",
    "classLevel": "Class XI",
    "subject": "zoology",
    "questionCount": 209
  },
  {
    "id": "ch7",
    "code": "7",
    "title": "Excretory Products and their Elimination",
    "shortTitle": "Excretory Products",
    "classLevel": "Class XI",
    "subject": "zoology",
    "questionCount": 128
  },
  {
    "id": "ch8",
    "code": "8",
    "title": "Locomotion and Movement",
    "shortTitle": "Locomotion & Movement",
    "classLevel": "Class XI",
    "subject": "zoology",
    "questionCount": 157
  },
  {
    "id": "ch9",
    "code": "9",
    "title": "Neural Control and Coordination",
    "shortTitle": "Neural Control",
    "classLevel": "Class XI",
    "subject": "zoology",
    "questionCount": 216
  },
  {
    "id": "ch10",
    "code": "10",
    "title": "Chemical Coordination and Integration",
    "shortTitle": "Chemical Coordination",
    "classLevel": "Class XI",
    "subject": "zoology",
    "questionCount": 258
  },
  {
    "id": "ch12",
    "code": "12",
    "title": "Human Reproduction",
    "shortTitle": "Human Reproduction",
    "classLevel": "Class XII",
    "subject": "zoology",
    "questionCount": 233
  },
  {
    "id": "ch13",
    "code": "13",
    "title": "Reproductive Health",
    "shortTitle": "Reproductive Health",
    "classLevel": "Class XII",
    "subject": "zoology",
    "questionCount": 161
  },
  {
    "id": "ch14",
    "code": "14",
    "title": "Evolution",
    "shortTitle": "Evolution",
    "classLevel": "Class XII",
    "subject": "zoology",
    "questionCount": 217
  },
  {
    "id": "ch15",
    "code": "15",
    "title": "Human Health and Disease",
    "shortTitle": "Human Health & Disease",
    "classLevel": "Class XII",
    "subject": "zoology",
    "questionCount": 245
  },
  {
    "id": "ch17",
    "code": "17",
    "title": "Biotechnology: Principles and Processes",
    "shortTitle": "Biotech: Principles",
    "classLevel": "Class XII",
    "subject": "zoology",
    "questionCount": 270
  },
  {
    "id": "ch18",
    "code": "18",
    "title": "Biotechnology and Its Applications",
    "shortTitle": "Biotech Applications",
    "classLevel": "Class XII",
    "subject": "zoology",
    "questionCount": 128
  },
  {
    "id": "bot-ch1",
    "code": "1",
    "title": "The Living World",
    "shortTitle": "Living World",
    "classLevel": "Class XI",
    "subject": "botany",
    "questionCount": 172
  },
  {
    "id": "bot-ch2",
    "code": "2",
    "title": "Biological Classification",
    "shortTitle": "Biological Classification",
    "classLevel": "Class XI",
    "subject": "botany",
    "questionCount": 222
  },
  {
    "id": "bot-ch3",
    "code": "3",
    "title": "Plant Kingdom",
    "shortTitle": "Plant Kingdom",
    "classLevel": "Class XI",
    "subject": "botany",
    "questionCount": 225
  },
  {
    "id": "bot-ch4",
    "code": "4",
    "title": "Morphology of Flowering Plants",
    "shortTitle": "Morphology of Plants",
    "classLevel": "Class XI",
    "subject": "botany",
    "questionCount": 205
  },
  {
    "id": "bot-ch5",
    "code": "5",
    "title": "Anatomy of Flowering Plants",
    "shortTitle": "Anatomy of Plants",
    "classLevel": "Class XI",
    "subject": "botany",
    "questionCount": 242
  },
  {
    "id": "bot-ch6",
    "code": "6",
    "title": "Cell : The Unit of Life",
    "shortTitle": "Cell: Unit of Life",
    "classLevel": "Class XI",
    "subject": "botany",
    "questionCount": 261
  },
  {
    "id": "bot-ch7",
    "code": "7",
    "title": "Cell Cycle and Cell Division",
    "shortTitle": "Cell Cycle & Division",
    "classLevel": "Class XI",
    "subject": "botany",
    "questionCount": 208
  },
  {
    "id": "bot-ch10",
    "code": "10",
    "title": "Photosynthesis in Higher Plants",
    "shortTitle": "Photosynthesis",
    "classLevel": "Class XI",
    "subject": "botany",
    "questionCount": 215
  },
  {
    "id": "bot-ch11",
    "code": "11",
    "title": "Respiration in Plants",
    "shortTitle": "Respiration in Plants",
    "classLevel": "Class XI",
    "subject": "botany",
    "questionCount": 131
  },
  {
    "id": "bot-ch12",
    "code": "12",
    "title": "Plant Growth and Development",
    "shortTitle": "Plant Growth",
    "classLevel": "Class XI",
    "subject": "botany",
    "questionCount": 187
  },
  {
    "id": "bot-ch14",
    "code": "14",
    "title": "Sexual Reproduction in Flowering Plants",
    "shortTitle": "Sexual Reproduction",
    "classLevel": "Class XII",
    "subject": "botany",
    "questionCount": 275
  },
  {
    "id": "bot-ch15",
    "code": "15",
    "title": "Principles of Inheritance and Variation",
    "shortTitle": "Inheritance & Variation",
    "classLevel": "Class XII",
    "subject": "botany",
    "questionCount": 327
  },
  {
    "id": "bot-ch16",
    "code": "16",
    "title": "Molecular Basis of Inheritance",
    "shortTitle": "Molecular Basis",
    "classLevel": "Class XII",
    "subject": "botany",
    "questionCount": 406
  },
  {
    "id": "bot-ch18",
    "code": "18",
    "title": "Microbes in Human Welfare",
    "shortTitle": "Microbes in Welfare",
    "classLevel": "Class XII",
    "subject": "botany",
    "questionCount": 161
  },
  {
    "id": "bot-ch19",
    "code": "19",
    "title": "Organisms and Populations",
    "shortTitle": "Organisms & Populations",
    "classLevel": "Class XII",
    "subject": "botany",
    "questionCount": 171
  },
  {
    "id": "bot-ch20",
    "code": "20",
    "title": "Ecosystem",
    "shortTitle": "Ecosystem",
    "classLevel": "Class XII",
    "subject": "botany",
    "questionCount": 159
  },
  {
    "id": "bot-ch21",
    "code": "21",
    "title": "Biodiversity and Conservation",
    "shortTitle": "Biodiversity",
    "classLevel": "Class XII",
    "subject": "botany",
    "questionCount": 130
  },
  {
    "id": "chem-ch1",
    "code": "1",
    "title": "Some Basic Concepts of Chemistry",
    "shortTitle": "Basic Concepts",
    "classLevel": "Class XI",
    "subject": "chemistry",
    "questionCount": 320
  },
  {
    "id": "chem-ch2",
    "code": "2",
    "title": "Structure of Atom",
    "shortTitle": "Structure of Atom",
    "classLevel": "Class XI",
    "subject": "chemistry",
    "questionCount": 362
  },
  {
    "id": "chem-ch3",
    "code": "3",
    "title": "Classification of Elements and Periodicity in Properties",
    "shortTitle": "Periodicity",
    "classLevel": "Class XI",
    "subject": "chemistry",
    "questionCount": 338
  },
  {
    "id": "chem-ch4",
    "code": "4",
    "title": "Chemical Bonding and Molecular Structure",
    "shortTitle": "Chemical Bonding",
    "classLevel": "Class XI",
    "subject": "chemistry",
    "questionCount": 533
  },
  {
    "id": "chem-ch6",
    "code": "6",
    "title": "Thermodynamics",
    "shortTitle": "Thermodynamics",
    "classLevel": "Class XI",
    "subject": "chemistry",
    "questionCount": 410
  },
  {
    "id": "chem-ch7",
    "code": "7",
    "title": "Equilibrium",
    "shortTitle": "Equilibrium",
    "classLevel": "Class XI",
    "subject": "chemistry",
    "questionCount": 560
  },
  {
    "id": "chem-ch8",
    "code": "8",
    "title": "Redox Reactions",
    "shortTitle": "Redox Reactions",
    "classLevel": "Class XI",
    "subject": "chemistry",
    "questionCount": 222
  },
  {
    "id": "chem-ch11",
    "code": "11",
    "title": "The p-Block Elements (Group 13 & 14)",
    "shortTitle": "p-Block (XI)",
    "classLevel": "Class XI",
    "subject": "chemistry",
    "questionCount": 287
  },
  {
    "id": "chem-ch12",
    "code": "12",
    "title": "Organic Chemistry – Some Basic Principles and Techniques",
    "shortTitle": "Basic Organic Chem",
    "classLevel": "Class XI",
    "subject": "chemistry",
    "questionCount": 426
  },
  {
    "id": "chem-ch13",
    "code": "13",
    "title": "Hydrocarbons",
    "shortTitle": "Hydrocarbons",
    "classLevel": "Class XI",
    "subject": "chemistry",
    "questionCount": 290
  },
  {
    "id": "chem-ch16",
    "code": "16",
    "title": "Solutions",
    "shortTitle": "Solutions",
    "classLevel": "Class XII",
    "subject": "chemistry",
    "questionCount": 341
  },
  {
    "id": "chem-ch17",
    "code": "17",
    "title": "Electrochemistry",
    "shortTitle": "Electrochemistry",
    "classLevel": "Class XII",
    "subject": "chemistry",
    "questionCount": 325
  },
  {
    "id": "chem-ch18",
    "code": "18",
    "title": "Chemical Kinetics",
    "shortTitle": "Chemical Kinetics",
    "classLevel": "Class XII",
    "subject": "chemistry",
    "questionCount": 330
  },
  {
    "id": "chem-ch21",
    "code": "21",
    "title": "The p-Block Elements (Group 15 to 18)",
    "shortTitle": "p-Block (XII)",
    "classLevel": "Class XII",
    "subject": "chemistry",
    "questionCount": 361
  },
  {
    "id": "chem-ch22",
    "code": "22",
    "title": "The d- and f-Block Elements",
    "shortTitle": "d- and f-Block",
    "classLevel": "Class XII",
    "subject": "chemistry",
    "questionCount": 283
  },
  {
    "id": "chem-ch23",
    "code": "23",
    "title": "Coordination Compounds",
    "shortTitle": "Coordination Comp.",
    "classLevel": "Class XII",
    "subject": "chemistry",
    "questionCount": 382
  },
  {
    "id": "chem-ch24",
    "code": "24",
    "title": "Haloalkanes and Haloarenes",
    "shortTitle": "Haloalkanes",
    "classLevel": "Class XII",
    "subject": "chemistry",
    "questionCount": 219
  },
  {
    "id": "chem-ch25",
    "code": "25",
    "title": "Alcohols, Phenols and Ethers",
    "shortTitle": "Alcohols & Phenols",
    "classLevel": "Class XII",
    "subject": "chemistry",
    "questionCount": 228
  },
  {
    "id": "chem-ch26",
    "code": "26",
    "title": "Aldehydes, Ketones and Carboxylic Acids",
    "shortTitle": "Aldehydes & Ketones",
    "classLevel": "Class XII",
    "subject": "chemistry",
    "questionCount": 351
  },
  {
    "id": "chem-ch27",
    "code": "27",
    "title": "Amines",
    "shortTitle": "Amines",
    "classLevel": "Class XII",
    "subject": "chemistry",
    "questionCount": 236
  },
  {
    "id": "chem-ch28",
    "code": "28",
    "title": "Biomolecules",
    "shortTitle": "Biomolecules",
    "classLevel": "Class XII",
    "subject": "chemistry",
    "questionCount": 258
  },
  {
    "id": "chem-ch29",
    "code": "29",
    "title": "Principles Related to Practical Chemistry",
    "shortTitle": "Practical Chemistry",
    "classLevel": "Class XII",
    "subject": "chemistry",
    "questionCount": 75
  },
  {
    "id": "phy-ch0",
    "code": "0",
    "title": "Basic Mathematics and Vectors",
    "shortTitle": "Basic Maths & Vectors",
    "classLevel": "Class XI",
    "subject": "physics",
    "questionCount": 128
  },
  {
    "id": "phy-ch1",
    "code": "1",
    "title": "Units and Measurement",
    "shortTitle": "Units & Measurement",
    "classLevel": "Class XI",
    "subject": "physics",
    "questionCount": 384
  },
  {
    "id": "phy-ch2",
    "code": "2",
    "title": "Motion in a Straight Line",
    "shortTitle": "Motion in Straight Line",
    "classLevel": "Class XI",
    "subject": "physics",
    "questionCount": 326
  },
  {
    "id": "phy-ch3",
    "code": "3",
    "title": "Motion in a Plane",
    "shortTitle": "Motion in a Plane",
    "classLevel": "Class XI",
    "subject": "physics",
    "questionCount": 267
  },
  {
    "id": "phy-ch4",
    "code": "4",
    "title": "Laws of Motion",
    "shortTitle": "Laws of Motion",
    "classLevel": "Class XI",
    "subject": "physics",
    "questionCount": 310
  },
  {
    "id": "phy-ch5",
    "code": "5",
    "title": "Work, Energy and Power",
    "shortTitle": "Work, Energy & Power",
    "classLevel": "Class XI",
    "subject": "physics",
    "questionCount": 261
  },
  {
    "id": "phy-ch5b",
    "code": "5B",
    "title": "Circular Motion",
    "shortTitle": "Circular Motion",
    "classLevel": "Class XI",
    "subject": "physics",
    "questionCount": 91
  },
  {
    "id": "phy-ch6",
    "code": "6",
    "title": "Center of Mass and Collision",
    "shortTitle": "COM & Collision",
    "classLevel": "Class XI",
    "subject": "physics",
    "questionCount": 190
  },
  {
    "id": "phy-ch7",
    "code": "7",
    "title": "Rotational Motion",
    "shortTitle": "Rotational Motion",
    "classLevel": "Class XI",
    "subject": "physics",
    "questionCount": 313
  },
  {
    "id": "phy-ch8",
    "code": "8",
    "title": "Gravitation",
    "shortTitle": "Gravitation",
    "classLevel": "Class XI",
    "subject": "physics",
    "questionCount": 271
  },
  {
    "id": "phy-ch9",
    "code": "9",
    "title": "Properties of Matter",
    "shortTitle": "Properties of Matter",
    "classLevel": "Class XI",
    "subject": "physics",
    "questionCount": 374
  },
  {
    "id": "phy-ch10",
    "code": "10",
    "title": "Heat and Thermodynamics",
    "shortTitle": "Heat & Thermodynamics",
    "classLevel": "Class XI",
    "subject": "physics",
    "questionCount": 664
  },
  {
    "id": "phy-ch11",
    "code": "11",
    "title": "Oscillations",
    "shortTitle": "Oscillations",
    "classLevel": "Class XI",
    "subject": "physics",
    "questionCount": 296
  },
  {
    "id": "phy-ch12",
    "code": "12",
    "title": "Waves",
    "shortTitle": "Waves",
    "classLevel": "Class XI",
    "subject": "physics",
    "questionCount": 331
  },
  {
    "id": "phy-ch13",
    "code": "13",
    "title": "Electrostatics",
    "shortTitle": "Electrostatics",
    "classLevel": "Class XII",
    "subject": "physics",
    "questionCount": 174
  },
  {
    "id": "phy-ch14",
    "code": "14",
    "title": "Current Electricity",
    "shortTitle": "Current Electricity",
    "classLevel": "Class XII",
    "subject": "physics",
    "questionCount": 198
  },
  {
    "id": "phy-ch15",
    "code": "15",
    "title": "Capacitor",
    "shortTitle": "Capacitor",
    "classLevel": "Class XII",
    "subject": "physics",
    "questionCount": 139
  },
  {
    "id": "phy-ch16",
    "code": "16",
    "title": "Magnetic Effect of Current and Magnetism",
    "shortTitle": "Magnetism",
    "classLevel": "Class XII",
    "subject": "physics",
    "questionCount": 212
  },
  {
    "id": "phy-ch17",
    "code": "17",
    "title": "Electromagnetic Induction",
    "shortTitle": "EMI",
    "classLevel": "Class XII",
    "subject": "physics",
    "questionCount": 134
  },
  {
    "id": "phy-ch18",
    "code": "18",
    "title": "Alternating Current",
    "shortTitle": "Alternating Current",
    "classLevel": "Class XII",
    "subject": "physics",
    "questionCount": 126
  },
  {
    "id": "phy-ch19",
    "code": "19",
    "title": "Electromagnetic Waves",
    "shortTitle": "EM Waves",
    "classLevel": "Class XII",
    "subject": "physics",
    "questionCount": 52
  },
  {
    "id": "phy-ch20",
    "code": "20",
    "title": "Ray Optics and Optical Instruments",
    "shortTitle": "Ray Optics",
    "classLevel": "Class XII",
    "subject": "physics",
    "questionCount": 142
  },
  {
    "id": "phy-ch21",
    "code": "21",
    "title": "Wave Optics",
    "shortTitle": "Wave Optics",
    "classLevel": "Class XII",
    "subject": "physics",
    "questionCount": 169
  },
  {
    "id": "phy-ch22",
    "code": "22",
    "title": "Photoelectric Effect and Matter Waves",
    "shortTitle": "Dual Nature & Matter Waves",
    "classLevel": "Class XII",
    "subject": "physics",
    "questionCount": 113
  },
  {
    "id": "phy-ch23",
    "code": "23",
    "title": "Nuclear Physics and Radioactivity",
    "shortTitle": "Nuclear Physics",
    "classLevel": "Class XII",
    "subject": "physics",
    "questionCount": 85
  },
  {
    "id": "phy-ch24",
    "code": "24",
    "title": "Atomic Structure",
    "shortTitle": "Atomic Structure",
    "classLevel": "Class XII",
    "subject": "physics",
    "questionCount": 36
  },
  {
    "id": "phy-ch25",
    "code": "25",
    "title": "Semiconductor Electronics",
    "shortTitle": "Semiconductors",
    "classLevel": "Class XII",
    "subject": "physics",
    "questionCount": 151
  }
];

export const CATALOG_CHAPTER_BY_ID: Record<string, ChapterCatalogEntry> = Object.fromEntries(
  CATALOG_CHAPTERS.map((entry) => [entry.id, entry])
);
