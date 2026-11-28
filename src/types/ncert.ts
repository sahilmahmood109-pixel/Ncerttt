export type SectionType = 'liners' | 'ar' | 'mcq';

export type ClassLevel = 'Class XI' | 'Class XII';

export type SubjectId = 'zoology' | 'botany' | 'chemistry';

export const SUBJECT_LABELS: Record<SubjectId, string> = {
  zoology: 'Zoology',
  botany: 'Botany',
  chemistry: 'Chemistry',
};

export interface Question {
  id: string;
  chapterId: string;
  section: SectionType;
  number: number;
  prompt: string;
  assertion?: string;
  reason?: string;
  options: string[];
  /** 0-based index into options */
  correctIndex: number;
  ncertRef?: string;
  explanation?: string;
  diagramKey?: string;
}

export interface ChapterMeta {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  classLevel: ClassLevel;
  subject?: SubjectId;
  maxMarks: number;
  questions: Question[];
}

export type MistakeStatus = 'needs-review' | 'practicing' | 'mastered';

export interface QuestionAttempt {
  questionId: string;
  chapterId: string;
  section: SectionType;
  selectedIndex: number;
  isCorrect: boolean;
  attemptsCount: number;
  wrongCount: number;
  lastAttemptedAt: string;
}

export interface MistakeEntry {
  questionId: string;
  chapterId: string;
  addedAt: string;
  lastReviewedAt?: string;
  status: MistakeStatus;
  note: string;
  source: 'auto' | 'manual';
  wrongStreak: number;
  correctStreak: number;
}

export interface StudySession {
  id: string;
  timestamp: string;
  chapterId: string;
  chapterLabel: string;
  mode: 'study' | 'test';
  totalQuestions: number;
  attempted: number;
  correct: number;
  incorrect: number;
  score: number;
  maxScore: number;
  accuracy: number;
  durationSec: number;
}

export interface DailyActivity {
  date: string;
  attempted: number;
  correct: number;
  incorrect: number;
  scoreDelta: number;
}

export interface UserProgressState {
  attempts: Record<string, QuestionAttempt>;
  bookmarks: string[];
  mistakes: Record<string, MistakeEntry>;
  notes: Record<string, string>;
  sessions: StudySession[];
  dailyActivity: Record<string, DailyActivity>;
  lastVisitedChapterId?: string;
  lastVisitedQuestionId?: string;
  dailyGoal?: number;
}

export const AR_STANDARD_OPTIONS = [
  'Both Assertion and Reason are true, and Reason is the correct explanation of Assertion.',
  'Both Assertion and Reason are true, but Reason is not the correct explanation of Assertion.',
  'Assertion is true, but Reason is false.',
  'Both Assertion and Reason are false.',
];

export const TF_OPTIONS = ['True (T)', 'False (F)'];

export const SECTION_LABELS: Record<SectionType, string> = {
  liners: 'Section I · NCERT Liners',
  ar: 'Section II · Assertion-Reason',
  mcq: 'Section III · Check Your Understanding',
};

export const SECTION_SHORT_LABELS: Record<SectionType, string> = {
  liners: 'NCERT Liners',
  ar: 'Assertion-Reason',
  mcq: 'MCQs',
};
