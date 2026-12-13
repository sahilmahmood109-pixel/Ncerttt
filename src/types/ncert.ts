export type SectionType = 'liners' | 'ar' | 'mcq' | 'pyq' | 'module';

export type ClassLevel = 'Class XI' | 'Class XII';

export type SubjectId = 'zoology' | 'botany' | 'chemistry' | 'physics';

export const SUBJECT_LABELS: Record<SubjectId, string> = {
  zoology: 'Zoology',
  botany: 'Botany',
  chemistry: 'Chemistry',
  physics: 'Physics',
};

export interface SubjectAccentTokens {
  dot: string;
  text: string;
  softBg: string;
  border: string;
  bar: string;
  topAccent: string;
  hex: string;
}

export const SUBJECT_ACCENTS: Record<SubjectId, SubjectAccentTokens> = {
  botany: {
    dot: 'bg-emerald-500',
    text: 'text-emerald-600 dark:text-emerald-400',
    softBg: 'bg-emerald-500/10 dark:bg-emerald-500/12',
    border: 'border-emerald-500/25',
    bar: 'bg-emerald-500 dark:bg-emerald-400',
    topAccent: 'border-t-emerald-500/70 dark:border-t-emerald-400/60',
    hex: '#10B981',
  },
  zoology: {
    dot: 'bg-emerald-600 dark:bg-emerald-400',
    text: 'text-emerald-700 dark:text-emerald-400',
    softBg: 'bg-emerald-500/10 dark:bg-emerald-500/12',
    border: 'border-emerald-500/25',
    bar: 'bg-emerald-600 dark:bg-emerald-400',
    topAccent: 'border-t-emerald-600/70 dark:border-t-emerald-400/60',
    hex: '#059669',
  },
  chemistry: {
    dot: 'bg-amber-500',
    text: 'text-amber-600 dark:text-amber-400',
    softBg: 'bg-amber-500/10 dark:bg-amber-500/12',
    border: 'border-amber-500/25',
    bar: 'bg-amber-500 dark:bg-amber-400',
    topAccent: 'border-t-amber-500/70 dark:border-t-amber-400/60',
    hex: '#F59E0B',
  },
  physics: {
    dot: 'bg-blue-500',
    text: 'text-blue-600 dark:text-blue-400',
    softBg: 'bg-blue-500/10 dark:bg-blue-500/12',
    border: 'border-blue-500/25',
    bar: 'bg-blue-500 dark:bg-blue-400',
    topAccent: 'border-t-blue-500/70 dark:border-t-blue-400/60',
    hex: '#3B82F6',
  },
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
  /** Optional plain-text version for search & AI doubt solver when prompt is an image card */
  plainPrompt?: string;
  isCustom?: boolean;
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

export type FlashcardStatus = 'mastered' | 'review';

export type AiMistakeSubjectScope = 'all' | 'zoology' | 'botany' | 'chemistry' | 'physics';

export interface AiMistakeFact {
  concept?: string;
  statement: string;
  ncertRef?: string;
}

export interface AiMistakeChapterSection {
  subject: 'Zoology' | 'Botany' | 'Chemistry' | 'Physics';
  chapter: string;
  correctedFacts: AiMistakeFact[];
  extraNcertPoints: string[];
  trapAlert: string;
}

export interface AiMistakeNote {
  id: string;
  title: string;
  subjectScope: AiMistakeSubjectScope;
  mistakeCount: number;
  chaptersCovered: string[];
  executiveSummary: string;
  chapterSections: AiMistakeChapterSection[];
  coveredMistakeVersions: Record<string, string>;
  generatedAtIso: string;
  viewedAtIso: string;
  downloadedAtIso: string;
}

export type WhiteboardBackground = 'plain' | 'ruled' | 'grid' | 'dots' | 'dark';

export type WhiteboardTool =
  | 'pen'
  | 'highlighter'
  | 'eraser'
  | 'line'
  | 'arrow'
  | 'rect'
  | 'circle';

export interface WhiteboardStroke {
  tool: WhiteboardTool;
  color: string;
  size: number;
  opacity?: number;
  /** Quantized normalized coordinate pairs [x0, y0, x1, y1, ...] in 0..1000 canvas space */
  pts: number[];
}

export interface WhiteboardPage {
  id: string;
  bg: WhiteboardBackground;
  strokes: WhiteboardStroke[];
}

export interface QuestionWhiteboard {
  bg: WhiteboardBackground;
  strokes: WhiteboardStroke[];
  /** Unlimited ordered pages for multi-page whiteboard notes */
  pages?: WhiteboardPage[];
  /** Last active 0-based page index */
  activePageIndex?: number;
  updatedAt: string;
}

export interface UserProgressState {
  attempts: Record<string, QuestionAttempt>;
  bookmarks: string[];
  mistakes: Record<string, MistakeEntry>;
  notes: Record<string, string>;
  whiteboards?: Record<string, QuestionWhiteboard>;
  sessions: StudySession[];
  dailyActivity: Record<string, DailyActivity>;
  flashcardStatuses?: Record<string, FlashcardStatus>;
  aiMistakeNotes?: AiMistakeNote[];
  aiAnalyzedMistakes?: Record<string, string>;
  blitzHighScore?: number;
  blitzBestStreak?: number;
  blitzGamesPlayed?: number;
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
  module: 'Section V · Sahil Suggested Module',
};

export const SECTION_SHORT_LABELS: Record<SectionType, string> = {
  liners: 'NCERT Liners',
  ar: 'Assertion-Reason',
  mcq: 'MCQs',
  pyq: 'NEET PYQs',
  module: 'Sahil Suggested Module',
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

export interface CustomQuestionRecord {
  questionId: string;
  chapterId: string;
  section: SectionType;
  number: number;
  prompt: string;
  assertion: string;
  reason: string;
  options: string[];
  correctIndex: number;
  ncertRef: string;
  explanation: string;
  status: 'published';
  updatedByUid: string;
  createdAtIso: string;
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

export type AiUsageStatus = 'success' | 'rate_limited' | 'error';

export interface AiUsageLogRecord {
  id: string;
  adminEmail: string;
  userUid: string;
  userName: string;
  userEmail: string;
  model: string;
  subjectScope: AiMistakeSubjectScope;
  mistakesCount: number;
  promptTokens: number;
  outputTokens: number;
  totalTokens: number;
  latencyMs: number;
  status: AiUsageStatus;
  httpStatus: number;
  pacificDateKey: string;
  occurredAtIso: string;
}

export interface ServerRecentApiCall {
  id: string;
  timestampIso: string;
  pacificDateKey: string;
  model: string;
  subjectScope: string;
  mistakesCount: number;
  status: AiUsageStatus;
  httpStatus: number;
  promptTokens: number;
  outputTokens: number;
  totalTokens: number;
  latencyMs: number;
  errorMessage: string;
}

export interface AdminServerApiUsageSnapshot {
  apiKeyConfigured: boolean;
  activeModel: string;
  serverStartedAtIso: string;
  pacificDateKey: string;
  nextDailyResetIso: string;
  secondsUntilReset: number;
  liveMinute: {
    requests: number;
    tokens: number;
    errors: number;
    rateLimited: number;
  };
  today: {
    requests: number;
    successCount: number;
    errorCount: number;
    rateLimitHits: number;
    promptTokens: number;
    outputTokens: number;
    totalTokens: number;
    avgLatencyMs: number;
  };
  sinceBoot: {
    requests: number;
    successCount: number;
    errorCount: number;
    rateLimitHits: number;
    totalTokens: number;
  };
  lastRateLimit: {
    timestampIso: string;
    message: string;
  } | null;
  recentCalls: ServerRecentApiCall[];
  referenceLimits: {
    freeTierRpm: number;
    freeTierRpd: number;
    freeTierTpm: number;
  };
}

