export type PageWiseBlockType =
  | 'chapter-heading'
  | 'section-heading'
  | 'paragraph'
  | 'figure-badge'
  | 'table-badge'
  | 'summary'
  | 'note';

export interface PageWisePyqTag {
  lineText: string;
  years: string[];
}

export interface PageWiseBlock {
  type: PageWiseBlockType;
  text: string;
  pyqTags?: PageWisePyqTag[];
}

export interface PageWiseMcq {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  ncertLineRef: string;
}

export interface PageWisePage {
  pdfPage: number;
  pageNumber: number;
  topicTitle: string;
  blocks: PageWiseBlock[];
  mcqs: PageWiseMcq[];
}

export interface PageWiseChapterMeta {
  id: string;
  classLevel: 11 | 12;
  chapterNumber: number;
  title: string;
  unit: string;
  pageCount: number;
  totalMcqs: number;
  startPage: number;
  endPage: number;
}

export interface PageWiseChapter extends PageWiseChapterMeta {
  pages: PageWisePage[];
}

export interface PageWiseProgress {
  /** Map of mcqId -> selected option index (0-3) */
  answers: Record<string, number>;
  /** Map of chapterId:pageNumber -> true when user has read the page */
  readPages: Record<string, boolean>;
  /** Map of chapterId:pageNumber:blockIndex -> true for user-tapped yellow paragraph highlights */
  highlightedParagraphs?: Record<string, boolean>;
  /** Last visited chapter & page */
  lastChapterId?: string;
  lastPageNumber?: number;
}

export interface PageWisePageSummary {
  headline: string;
  points: string[];
  keyData: string[];
  neetTrap?: string;
}

