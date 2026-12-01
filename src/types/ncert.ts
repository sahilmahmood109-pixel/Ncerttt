export type SectionType = 'liners' | 'ar' | 'mcq' | 'pyq';

export type ClassLevel = 'Class XI' | 'Class XII';

export type SubjectId = 'zoology' | 'botany' | 'chemistry' | 'physics';

export const SUBJECT_LABELS: Record<SubjectId, string> = {
  zoology: 'Zoology',
  botany: 'Botany',
  chemistry: 'Chemistry',
  physics: 'Physics',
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
  pyq: 'Section IV · NEET PYQs (37 Years)',
};

export const SECTION_SHORT_LABELS: Record<SectionType, string> = {
  liners: 'NCERT Liners',
  ar: 'Assertion-Reason',
  mcq: 'MCQs',
  pyq: 'NEET PYQs',
};

export const ADMIN_EMAIL = 'sahilmahmood109@gmail.com';

export type QuestionIssueType =
  | 'wrong-answer'
  | 'typo-prompt'
  | 'typo-options'
  | 'wrong-explanation'
  | 'other';

export type QuestionReportStatus =
  | 'pending'
  | 'reviewed'
  | 'resolved'
  | 'dismissed';

export const QUESTION_ISSUE_LABELS: Record<QuestionIssueType, string> = {
  'wrong-answer': 'Wrong Answer Key / Option',
  'typo-prompt': 'Misprint in Question / Statement',
  'typo-options': 'Misprint in Options (A/B/C/D)',
  'wrong-explanation': 'Error in NCERT Explanation / Ref',
  other: 'Other Printing Issue',
};

export interface QuestionReport {
  id: string;
  adminEmail: string;
  questionId: string;
  chapterId: string;
  chapterTitle: string;
  section: SectionType;
  questionNumber: number;
  questionPrompt: string;
  currentAnswerText: string;
  issueType: QuestionIssueType;
  /** -1 when no option change is suggested; 0..3 when a specific option is suggested */
  suggestedOptionIndex: number;
  suggestion: string;
  reporterUid: string;
  reporterName: string;
  reporterEmail: string;
  status: QuestionReportStatus;
  adminNote: string;
  reportedAt: string;
}

export interface QuestionOverride {
  questionId: string;
  chapterId: string;
  section: SectionType;
  prompt: string;
  assertion: string;
  reason: string;
  options: string[];
  correctIndex: number;
  ncertRef: string;
  explanation: string;
  status: 'published';
  updatedByUid: string;
  updatedAtIso: string;
}

export type AuthProviderType = 'google' | 'password' | 'other';

export interface UserSignupRecord {
  uid: string;
  adminEmail: string;
  email: string;
  displayName: string;
  photoURL: string;
  authProvider: AuthProviderType;
  emailVerified: boolean;
  signedUpAt: string;
  lastSeenAt: string;
}

export interface AppAnnouncement {
  id: string;
  title: string;
  message: string;
  questionId: string;
  status: 'published';
  updatedByUid: string;
  updatedAtIso: string;
}
