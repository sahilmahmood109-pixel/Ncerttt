export type LineWiseSubject = 'Biology' | 'Chemistry' | 'Physics';

export type LineWiseBlockType = 'heading' | 'paragraph' | 'caption' | 'list';

export interface LineWiseBlock {
  id: string;
  type: LineWiseBlockType;
  text: string;
  hinglishExplain: string;
}

export interface LineWisePage {
  pageNo: number;
  ncertPage: number;
  topic: string;
  blocks: LineWiseBlock[];
}

export interface LineWiseChapter {
  chapterId: string;
  classLevel?: 11 | 12;
  subject: LineWiseSubject;
  chapterNumber: number;
  title: string;
  pages: LineWisePage[];
  updatedAtIso?: string;
  source?: 'seed' | 'local' | 'cloud';
}

export interface UserLineWiseChapterState {
  chapterId: string;
  lastPageNo: number;
  revealedKeys: string[];
  blockOverrides: Record<string, string>;
  updatedAtIso: string;
}

export type AudioPlayMode = 'en+hinglish' | 'hinglish' | 'en';
export type AudioPhase = 'en' | 'hinglish';
export type LineWiseVoiceId = 'Kore' | 'Puck' | 'Zephyr' | 'Charon';
export type AudioEngineKind =
  | 'sarvam-ai'
  | 'sarvam-cached'
  | 'gemini-tts'
  | 'cached'
  | 'web-speech'
  | 'auto-pace';

export const LINEWISE_SARVAM_VOICES: ReadonlyArray<{
  id: LineWiseVoiceId;
  shortLabel: string;
  fullLabel: string;
}> = [
  { id: 'Kore', shortLabel: 'Sanchita (F)', fullLabel: 'Sanchita · Sarvam Educational (F)' },
  { id: 'Puck', shortLabel: 'Shubh (M)', fullLabel: 'Shubh · Sarvam Teacher (M)' },
  { id: 'Zephyr', shortLabel: 'Ishita (F)', fullLabel: 'Ishita · Sarvam Mentor (F)' },
  { id: 'Charon', shortLabel: 'Aditya (M)', fullLabel: 'Aditya · Sarvam Mentor (M)' },
];

export interface LineWiseStaticAudioManifestItem {
  clipId: string;
  chapterId: string;
  blockId: string;
  phase: AudioPhase;
  voiceName: string;
  textHash: string;
  ttsEngine: string;
  speaker: string;
  mimeType: string;
  audioUrl: string;
  fileSizeBytes: number;
  updatedAtIso: string;
}

export interface ParsedPlainSegment {
  kind: 'plain';
  text: string;
  rawStart: number;
  rawEnd: number;
}

export interface ParsedMaskSegment {
  kind: 'mask';
  maskIndex: number;
  answer: string;
  hint: string;
  rawStart: number;
  rawEnd: number;
}

export type ParsedBlockSegment = ParsedPlainSegment | ParsedMaskSegment;

export interface AttachedNcertPdf {
  chapterId: string;
  classLevel: 11 | 12;
  subject: LineWiseSubject;
  chapterNumber: number;
  title: string;
  fileName: string;
  assetUrl: string;
  approxPages: number;
}

export const ATTACHED_NCERT_PDFS: AttachedNcertPdf[] = [
  {
    chapterId: 'biology-11-ch01',
    classLevel: 11,
    subject: 'Biology',
    chapterNumber: 1,
    title: 'The Living World',
    fileName: 'kebo101-living-world.pdf',
    assetUrl: '/assets/biology-pdfs/kebo101-living-world.pdf',
    approxPages: 9,
  },
  {
    chapterId: 'biology-11-ch02',
    classLevel: 11,
    subject: 'Biology',
    chapterNumber: 2,
    title: 'Biological Classification',
    fileName: 'kebo102-biological-classification.pdf',
    assetUrl: '/assets/biology-pdfs/kebo102-biological-classification.pdf',
    approxPages: 13,
  },
  {
    chapterId: 'biology-11-ch03',
    classLevel: 11,
    subject: 'Biology',
    chapterNumber: 3,
    title: 'Plant Kingdom',
    fileName: 'kebo103-plant-kingdom.pdf',
    assetUrl: '/assets/biology-pdfs/kebo103-plant-kingdom.pdf',
    approxPages: 14,
  },
  {
    chapterId: 'biology-11-ch04',
    classLevel: 11,
    subject: 'Biology',
    chapterNumber: 4,
    title: 'Animal Kingdom',
    fileName: 'kebo104-animal-kingdom.pdf',
    assetUrl: '/assets/biology-pdfs/kebo104-animal-kingdom.pdf',
    approxPages: 18,
  },
  {
    chapterId: 'biology-11-ch05',
    classLevel: 11,
    subject: 'Biology',
    chapterNumber: 5,
    title: 'Morphology of Flowering Plants',
    fileName: 'kebo105-morphology-of-flowering-plants.pdf',
    assetUrl: '/assets/biology-pdfs/kebo105-morphology-of-flowering-plants.pdf',
    approxPages: 16,
  },
  {
    chapterId: 'biology-11-ch06',
    classLevel: 11,
    subject: 'Biology',
    chapterNumber: 6,
    title: 'Anatomy of Flowering Plants',
    fileName: 'kebo106-anatomy-of-flowering-plants.pdf',
    assetUrl: '/assets/biology-pdfs/kebo106-anatomy-of-flowering-plants.pdf',
    approxPages: 8,
  },
  {
    chapterId: 'biology-11-ch07',
    classLevel: 11,
    subject: 'Biology',
    chapterNumber: 7,
    title: 'Structural Organisation in Animals',
    fileName: 'kebo107-structural-organisation-in-animals.pdf',
    assetUrl: '/assets/biology-pdfs/kebo107-structural-organisation-in-animals.pdf',
    approxPages: 6,
  },
  {
    chapterId: 'biology-11-ch08',
    classLevel: 11,
    subject: 'Biology',
    chapterNumber: 8,
    title: 'Cell: The Unit of Life',
    fileName: 'kebo108-cell-the-unit-of-life.pdf',
    assetUrl: '/assets/biology-pdfs/kebo108-cell-the-unit-of-life.pdf',
    approxPages: 19,
  },
  {
    chapterId: 'biology-11-ch09',
    classLevel: 11,
    subject: 'Biology',
    chapterNumber: 9,
    title: 'Biomolecules',
    fileName: 'kebo109-biomolecules.pdf',
    assetUrl: '/assets/biology-pdfs/kebo109-biomolecules.pdf',
    approxPages: 16,
  },
  {
    chapterId: 'biology-11-ch10',
    classLevel: 11,
    subject: 'Biology',
    chapterNumber: 10,
    title: 'Cell Cycle and Cell Division',
    fileName: 'kebo110-cell-cycle-and-cell-division.pdf',
    assetUrl: '/assets/biology-pdfs/kebo110-cell-cycle-and-cell-division.pdf',
    approxPages: 11,
  },
  {
    chapterId: 'biology-11-ch11',
    classLevel: 11,
    subject: 'Biology',
    chapterNumber: 11,
    title: 'Photosynthesis in Higher Plants',
    fileName: 'kebo111-photosynthesis-in-higher-plants.pdf',
    assetUrl: '/assets/biology-pdfs/kebo111-photosynthesis-in-higher-plants.pdf',
    approxPages: 22,
  },
  {
    chapterId: 'biology-11-ch12',
    classLevel: 11,
    subject: 'Biology',
    chapterNumber: 12,
    title: 'Respiration in Plants',
    fileName: 'kebo112-respiration-in-plants.pdf',
    assetUrl: '/assets/biology-pdfs/kebo112-respiration-in-plants.pdf',
    approxPages: 13,
  },
  {
    chapterId: 'biology-11-ch13',
    classLevel: 11,
    subject: 'Biology',
    chapterNumber: 13,
    title: 'Plant Growth and Development',
    fileName: 'kebo113-plant-growth-and-development.pdf',
    assetUrl: '/assets/biology-pdfs/kebo113-plant-growth-and-development.pdf',
    approxPages: 15,
  },
  {
    chapterId: 'biology-11-ch14',
    classLevel: 11,
    subject: 'Biology',
    chapterNumber: 14,
    title: 'Breathing and Exchange of Gases',
    fileName: 'kebo114-breathing-and-exchange-of-gases.pdf',
    assetUrl: '/assets/biology-pdfs/kebo114-breathing-and-exchange-of-gases.pdf',
    approxPages: 12,
  },
  {
    chapterId: 'biology-11-ch15',
    classLevel: 11,
    subject: 'Biology',
    chapterNumber: 15,
    title: 'Body Fluids and Circulation',
    fileName: 'kebo115-body-fluids-and-circulation.pdf',
    assetUrl: '/assets/biology-pdfs/kebo115-body-fluids-and-circulation.pdf',
    approxPages: 12,
  },
  {
    chapterId: 'biology-11-ch16',
    classLevel: 11,
    subject: 'Biology',
    chapterNumber: 16,
    title: 'Excretory Products and their Elimination',
    fileName: 'kebo116-excretory-products-and-their-elimination.pdf',
    assetUrl: '/assets/biology-pdfs/kebo116-excretory-products-and-their-elimination.pdf',
    approxPages: 12,
  },
  {
    chapterId: 'biology-11-ch17',
    classLevel: 11,
    subject: 'Biology',
    chapterNumber: 17,
    title: 'Locomotion and Movement',
    fileName: 'kebo117-locomotion-and-movement.pdf',
    assetUrl: '/assets/biology-pdfs/kebo117-locomotion-and-movement.pdf',
    approxPages: 13,
  },
  {
    chapterId: 'biology-11-ch18',
    classLevel: 11,
    subject: 'Biology',
    chapterNumber: 18,
    title: 'Neural Control and Coordination',
    fileName: 'kebo118-neural-control-and-coordination.pdf',
    assetUrl: '/assets/biology-pdfs/kebo118-neural-control-and-coordination.pdf',
    approxPages: 9,
  },
  {
    chapterId: 'biology-11-ch19',
    classLevel: 11,
    subject: 'Biology',
    chapterNumber: 19,
    title: 'Chemical Coordination and Integration',
    fileName: 'kebo119-chemical-coordination-and-integration.pdf',
    assetUrl: '/assets/biology-pdfs/kebo119-chemical-coordination-and-integration.pdf',
    approxPages: 14,
  },
];

export interface ChunkProgressItem {
  chunkIndex: number;
  startPage: number;
  endPage: number;
  status: 'pending' | 'processing' | 'done' | 'error';
  error?: string;
  pages?: LineWisePage[];
}

export interface ExtractionFileJob {
  id: string;
  chapterId: string;
  fileName: string;
  classLevel: 11 | 12;
  subject: LineWiseSubject;
  chapterNumber: number;
  title: string;
  totalPages: number;
  status: 'queued' | 'splitting' | 'extracting' | 'saving' | 'done' | 'error' | 'cancelled';
  chunks: ChunkProgressItem[];
  error?: string;
  file?: File;
  assetUrl?: string;
  completedChapter?: LineWiseChapter;
}
