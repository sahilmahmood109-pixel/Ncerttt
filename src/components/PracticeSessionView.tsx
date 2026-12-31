import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  History,
  Minus,
  Pencil,
  RotateCcw,
  Save,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  BiologyCellIllustration,
  ChemistryIllustration,
  PhysicsIllustration,
  PracticeBookmarkIcon,
  PracticeCorrectBadgeIcon,
  PracticeMistakeIcon,
  PracticeNcertBookIcon,
  PracticeNotePadIcon,
  PracticePaletteIcon,
  PracticeReportIcon,
  PracticeStreakIcon,
  PracticeTimerIcon,
  PracticeTrophySummaryIcon,
  PracticeWrongBadgeIcon,
  ZoologyDnaIllustration,
} from './EdTechIllustrations';
import { ALL_QUESTIONS, CHAPTER_BY_ID, QUESTION_BY_ID } from '../data';
import { useStudyMedium } from '../context/MediumContext';
import { getLocalizedQuestion } from '../utils/hindiContent';
import {
  Question,
  QuestionWhiteboard,
  SECTION_LABELS,
  SECTION_SHORT_LABELS,
  SUBJECT_ACCENTS,
  SUBJECT_LABELS,
  SectionType,
  StudySession,
  SubjectId,
  UserProgressState,
} from '../types/ncert';
import {
  formatDuration,
  loadResumeCursors,
  makeResumeCursorKey,
  removeResumeCursor,
  resolveResumeStartIndex,
  saveResumeCursor,
} from '../utils/storage';
import { hasWhiteboardContent } from '../utils/whiteboardPages';
import { useBackButtonLayer } from '../utils/backNavigation';
import { RecordAiUsageLogInput } from '../utils/cloudSync';
import {
  AnimatedNumber,
  ConfettiBurst,
  FloatingScoreChip,
  MOTION_EASE,
} from './MotionPrimitives';
import { QuestionDiagram } from './QuestionDiagram';
import {
  NEON_NOTE_BUTTON_ACTIVE_CLASS,
  NEON_NOTE_DOT_CLASS,
  QuestionNoteStudio,
} from './QuestionNoteStudio';
import { SahilAiDoubtBox } from './SahilAiDoubtBox';
import { TextbookText, stripTextbookMarkup } from './TextbookText';
import {
  createInitialStreakState,
  evaluateStreakAnswer,
  loadSfxEnabled,
  playStreakSound,
  preloadStreakSounds,
  saveSfxEnabled,
  stopStreakSound,
  unlockStreakAudio,
} from '../utils/streakAudio';
import {
  NEET_TARGET_SEC_PER_QUESTION,
  recordQuestionSpeed,
} from '../utils/speedAnalytics';
import {
  ReviewBehaviorFilter,
  TestPostAnalysisPanel,
} from './TestPostAnalysisPanel';

export interface PracticeSessionConfig {
  id: string;
  source: 'chapter' | 'mistakes' | 'bookmarks' | 'custom';
  chapterId?: string;
  customQuestions?: Question[];
  customTitle?: string;
  timeLimitSec?: number;
  mode: 'study' | 'test';
  initialSection?: SectionType | 'all';
  mistakeStatusScope?: 'active' | 'all';
  resumeQuestionId?: string;
  resumeFromLast?: boolean;
  exactQuestionJump?: boolean;
  isDailyChallenge?: boolean;
}

interface PracticeSessionViewProps {
  config: PracticeSessionConfig;
  progress: UserProgressState;
  resumeScopeKey: string;
  overrideVersion?: number;
  onExit: () => void;
  onRecordAttempt: (question: Question, selectedIndex: number) => void;
  onRecordBatchAttempts?: (entries: { question: Question; selectedIndex: number }[]) => void;
  onVisitQuestion?: (chapterId: string, questionId: string) => void;
  onToggleBookmark: (questionId: string) => void;
  onToggleMistake: (questionId: string) => void;
  onUpdateNote: (questionId: string, note: string) => void;
  onUpdateWhiteboard: (questionId: string, whiteboard: QuestionWhiteboard | null) => void;
  onSaveSession: (session: StudySession) => void;
  onSwitchMode: (mode: 'study' | 'test') => void;
  onReportQuestion?: (question: Question) => void;
  onAdminEditQuestion?: (question: Question) => void;
  onRecordApiUsage?: (usage: RecordAiUsageLogInput) => void;
  onStartFocusedDrill?: (
    title: string,
    questions: Question[],
    mode?: 'study' | 'test'
  ) => void;
  onOpenChapterStudy?: (chapterId: string) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function renderOptionLabelNode(q: Question, index: number): React.ReactNode {
  const raw = q.options[index] ?? '';
  if (q.section === 'liners') {
    return <TextbookText text={raw} inline />;
  }
  return (
    <span>
      ({OPTION_LETTERS[index] ?? index + 1}){' '}
      <TextbookText text={raw} inline />
    </span>
  );
}

interface SessionTimerBadgeProps {
  resetKey: number;
  paused: boolean;
  hasTimeLimit: boolean;
  timeLimitSec?: number;
  elapsedSecRef: React.MutableRefObject<number>;
  onTimeUpRef: React.MutableRefObject<() => void>;
}

/**
 * Isolated 1-second timer pill so ticking every second NEVER re-renders PracticeSessionView.
 */
const SessionTimerBadge: React.FC<SessionTimerBadgeProps> = React.memo(
  ({ resetKey, paused, hasTimeLimit, timeLimitSec, elapsedSecRef, onTimeUpRef }) => {
    const [seconds, setSeconds] = useState(0);
    const timeUpFiredRef = useRef(false);

    useEffect(() => {
      setSeconds(0);
      elapsedSecRef.current = 0;
      timeUpFiredRef.current = false;
    }, [resetKey, elapsedSecRef]);

    useEffect(() => {
      if (paused) return;
      const timer = window.setInterval(() => {
        setSeconds((prev) => {
          const next = prev + 1;
          elapsedSecRef.current = next;
          return next;
        });
      }, 1000);
      return () => window.clearInterval(timer);
    }, [paused, elapsedSecRef]);

    const remainingSec =
      hasTimeLimit && typeof timeLimitSec === 'number'
        ? Math.max(0, timeLimitSec - seconds)
        : null;

    useEffect(() => {
      if (
        hasTimeLimit &&
        !paused &&
        remainingSec === 0 &&
        !timeUpFiredRef.current
      ) {
        timeUpFiredRef.current = true;
        onTimeUpRef.current();
      }
    }, [hasTimeLimit, paused, remainingSec, onTimeUpRef]);

    const timerTone: 'normal' | 'warning' | 'urgent' =
      hasTimeLimit && remainingSec !== null && remainingSec <= 30
        ? 'urgent'
        : hasTimeLimit && remainingSec !== null && remainingSec <= 120
        ? 'warning'
        : 'normal';

    return (
      <div
        className={`h-8 px-3 rounded-full border font-mono text-xs font-semibold tabular-nums flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
          timerTone === 'urgent'
            ? 'border-rose-300 dark:border-rose-500/40 bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300'
            : timerTone === 'warning'
            ? 'border-amber-300 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300'
            : 'border-indigo-200/70 dark:border-indigo-500/25 bg-[#F4F5FF] dark:bg-indigo-950/30 text-[#1E1B5E] dark:text-indigo-200'
        }`}
      >
        <PracticeTimerIcon className="w-4 h-4 shrink-0" tone={timerTone} />
        <span>
          {hasTimeLimit && remainingSec !== null
            ? `${formatDuration(remainingSec)} left`
            : formatDuration(seconds)}
        </span>
      </div>
    );
  }
);

SessionTimerBadge.displayName = 'SessionTimerBadge';

const PracticeSessionViewInner: React.FC<PracticeSessionViewProps> = ({
  config,
  progress,
  resumeScopeKey,
  overrideVersion = 0,
  onExit,
  onRecordAttempt,
  onRecordBatchAttempts,
  onVisitQuestion,
  onToggleBookmark,
  onToggleMistake,
  onUpdateNote,
  onUpdateWhiteboard,
  onSaveSession,
  onSwitchMode,
  onReportQuestion,
  onAdminEditQuestion,
  onRecordApiUsage,
  onStartFocusedDrill,
  onOpenChapterStudy,
}) => {
  const { medium, hindiPackVersion, requestOnDemandHindiQuestions } = useStudyMedium();

  // Snapshot initial question list for mistake/bookmark drills so items don't vanish mid-session
  const baseQuestions = useMemo(() => {
    void overrideVersion;
    void hindiPackVersion;
    const resolveFresh = (q: Question): Question => {
      const live = QUESTION_BY_ID[q.id] ?? q;
      const localized = getLocalizedQuestion(live, medium);
      return { ...localized, options: [...localized.options] };
    };
    if (config.source === 'custom') {
      return (config.customQuestions ?? []).map(resolveFresh);
    }
    if (config.source === 'chapter' && config.chapterId) {
      return (CHAPTER_BY_ID[config.chapterId]?.questions ?? []).map(resolveFresh);
    }
    if (config.source === 'mistakes') {
      const entries = Object.values(progress.mistakes).filter((m) => {
        if (config.chapterId && m.chapterId !== config.chapterId) return false;
        if (config.mistakeStatusScope !== 'all' && m.status === 'mastered') {
          return false;
        }
        return true;
      });
      return entries
        .map((m) => QUESTION_BY_ID[m.questionId])
        .filter((q): q is Question => Boolean(q))
        .map(resolveFresh);
    }
    if (config.source === 'bookmarks') {
      return progress.bookmarks
        .map((id) => QUESTION_BY_ID[id])
        .filter((q): q is Question => {
          if (!q) return false;
          if (config.chapterId && q.chapterId !== config.chapterId) return false;
          return true;
        })
        .map(resolveFresh);
    }
    return ALL_QUESTIONS.map(resolveFresh);
    // Intentionally scoped to config.id, overrideVersion, medium, and hindiPackVersion so active drills stay stable while immediately reflecting live question fixes & medium switches
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.id, overrideVersion, medium, hindiPackVersion]);

  const initialSectionValue: SectionType | 'all' = config.initialSection ?? 'all';

  const computeResumeForSection = (
    sec: SectionType | 'all',
    explicitQuestionId?: string
  ) => {
    const canResumeMode =
      config.mode === 'study' &&
      config.source !== 'custom' &&
      config.resumeFromLast !== false;
    const list =
      sec === 'all'
        ? baseQuestions
        : baseQuestions.filter((q) => q.section === sec);
    if (!canResumeMode || list.length === 0) {
      return { index: 0, resumed: false, total: list.length };
    }
    const cursors = loadResumeCursors(resumeScopeKey);
    const cursorKey = makeResumeCursorKey(config.source, config.chapterId, sec);
    const resolution = resolveResumeStartIndex(list, {
      chapterId: config.chapterId,
      progress,
      savedCursorQuestionId: cursors[cursorKey]?.questionId,
      explicitQuestionId,
      exactQuestionJump: Boolean(explicitQuestionId && config.exactQuestionJump),
    });
    return {
      index: resolution.index,
      resumed: resolution.resumed,
      total: list.length,
    };
  };

  const initialResume = useMemo(
    () => computeResumeForSection(initialSectionValue, config.resumeQuestionId),
    // Computed once per session config
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [config.id]
  );

  const [sectionFilter, setSectionFilter] = useState<SectionType | 'all'>(
    initialSectionValue
  );
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'unattempted' | 'wrong' | 'bookmarked'
  >('all');
  const [currentIndex, setCurrentIndex] = useState<number>(initialResume.index);
  const [navDirection, setNavDirection] = useState<1 | -1>(1);
  const [resumedNotice, setResumedNotice] = useState<{
    questionNumber: number;
    total: number;
    sectionLabel: string;
  } | null>(() =>
    initialResume.resumed
      ? {
          questionNumber: initialResume.index + 1,
          total: initialResume.total,
          sectionLabel:
            initialSectionValue === 'all'
              ? 'All Sections'
              : SECTION_SHORT_LABELS[initialSectionValue],
        }
      : null
  );
  const [showPalette, setShowPalette] = useState(false);
  const [showNoteEditor, setShowNoteEditor] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const elapsedSecRef = useRef<number>(0);
  const [timerResetKey, setTimerResetKey] = useState(0);
  const [finalTestDurationSec, setFinalTestDurationSec] = useState(0);
  const lastReportedVisitRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobileViewport(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Study mode local session tracking (allows fresh answers & retry while syncing to global progress)
  const [studyAnswers, setStudyAnswers] = useState<Record<string, number>>({});
  const [studySessionSaved, setStudySessionSaved] = useState(false);
  const [floatingDelta, setFloatingDelta] = useState<number | null>(null);
  const [floatingKey, setFloatingKey] = useState(0);
  const [recentFlaggedId, setRecentFlaggedId] = useState<string | null>(null);

  // Test mode state
  const [testAnswers, setTestAnswers] = useState<Record<string, number>>({});
  const [testSubmitted, setTestSubmitted] = useState(false);
  const [calculatingScore, setCalculatingScore] = useState(false);
  const [autoSubmitted, setAutoSubmitted] = useState(false);
  const [showBlankSubmitPrompt, setShowBlankSubmitPrompt] = useState(false);

  useBackButtonLayer(showPalette && isMobileViewport, () => setShowPalette(false));
  useBackButtonLayer(showNoteEditor, () => setShowNoteEditor(false));
  useBackButtonLayer(showBlankSubmitPrompt, () => setShowBlankSubmitPrompt(false));
  const [reviewFilter, setReviewFilter] = useState<
    'all' | 'incorrect' | 'correct' | 'unattempted'
  >('all');
  const [reviewSubjectFilter, setReviewSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [reviewSectionFilter, setReviewSectionFilter] = useState<SectionType | 'all'>('all');
  const [reviewChapterFilter, setReviewChapterFilter] = useState<string | 'all'>('all');
  const [reviewBehaviorFilter, setReviewBehaviorFilter] =
    useState<ReviewBehaviorFilter>('all');
  const [reviewVisibleLimit, setReviewVisibleLimit] = useState(30);
  const submitTimerRef = useRef<number | null>(null);
  const streakRef = useRef(createInitialStreakState());
  const [liveStreak, setLiveStreak] = useState(0);
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(() => loadSfxEnabled());
  const [eliminatedByQ, setEliminatedByQ] = useState<Record<string, number[]>>({});
  const questionStartMsRef = useRef<number>(Date.now());
  const testQuestionTimeRef = useRef<Record<string, number>>({});
  const [finalTestTimeByQ, setFinalTestTimeByQ] = useState<Record<string, number>>({});
  const touchStartRef = useRef<{ x: number; y: number; ignore: boolean } | null>(null);

  useEffect(() => {
    preloadStreakSounds();
    return () => {
      if (submitTimerRef.current) {
        window.clearTimeout(submitTimerRef.current);
      }
      stopStreakSound();
    };
  }, []);

  const handleToggleSfx = () => {
    setSfxEnabled((prev) => {
      const next = !prev;
      saveSfxEnabled(next);
      if (next) {
        unlockStreakAudio();
      } else {
        stopStreakSound();
      }
      return next;
    });
  };

  // Reset local session state if config changes
  useEffect(() => {
    setSectionFilter(initialSectionValue);
    setStatusFilter('all');
    setCurrentIndex(initialResume.index);
    setNavDirection(1);
    setResumedNotice(
      initialResume.resumed
        ? {
            questionNumber: initialResume.index + 1,
            total: initialResume.total,
            sectionLabel:
              initialSectionValue === 'all'
                ? 'All Sections'
                : SECTION_SHORT_LABELS[initialSectionValue],
          }
        : null
    );
    elapsedSecRef.current = 0;
    setTimerResetKey((k) => k + 1);
    setFinalTestDurationSec(0);
    setStudyAnswers({});
    setStudySessionSaved(false);
    setFloatingDelta(null);
    setFloatingKey(0);
    setTestAnswers({});
    if (submitTimerRef.current) {
      window.clearTimeout(submitTimerRef.current);
      submitTimerRef.current = null;
    }
    setTestSubmitted(false);
    setCalculatingScore(false);
    setAutoSubmitted(false);
    setShowBlankSubmitPrompt(false);
    setReviewFilter('all');
    setReviewSubjectFilter('all');
    setReviewSectionFilter('all');
    setReviewChapterFilter('all');
    setReviewBehaviorFilter('all');
    setReviewVisibleLimit(30);
    testQuestionTimeRef.current = {};
    setFinalTestTimeByQ({});
    setShowNoteEditor(false);
    lastReportedVisitRef.current = null;
    streakRef.current = createInitialStreakState();
    setLiveStreak(0);
    setEliminatedByQ({});
    questionStartMsRef.current = Date.now();
    stopStreakSound();
  }, [config.id, initialSectionValue, initialResume.index, initialResume.resumed, initialResume.total]);

  const bookmarkSet = useMemo(
    () => new Set(progress.bookmarks),
    [progress.bookmarks]
  );

  const filteredQuestions = useMemo(() => {
    if (config.mode === 'test') {
      return sectionFilter === 'all'
        ? baseQuestions
        : baseQuestions.filter((q) => q.section === sectionFilter);
    }

    return baseQuestions.filter((q) => {
      if (sectionFilter !== 'all' && q.section !== sectionFilter) return false;
      if (statusFilter === 'unattempted') {
        return !progress.attempts[q.id] || studyAnswers[q.id] !== undefined;
      }
      if (statusFilter === 'wrong') {
        const a = progress.attempts[q.id];
        return Boolean(a && !a.isCorrect);
      }
      if (statusFilter === 'bookmarked') {
        return bookmarkSet.has(q.id);
      }
      return true;
    });
  }, [
    baseQuestions,
    config.mode,
    sectionFilter,
    statusFilter,
    progress.attempts,
    bookmarkSet,
    studyAnswers,
  ]);

  const testAnsweredCount = useMemo(() => {
    if (config.mode !== 'test') return 0;
    let count = 0;
    for (const q of baseQuestions) {
      if (testAnswers[q.id] !== undefined) count++;
    }
    return count;
  }, [config.mode, baseQuestions, testAnswers]);

  const safeIndex =
    filteredQuestions.length > 0
      ? Math.min(currentIndex, filteredQuestions.length - 1)
      : 0;
  const currentQuestion: Question | undefined = filteredQuestions[safeIndex];

  useEffect(() => {
    questionStartMsRef.current = Date.now();
  }, [currentQuestion?.id]);

  useEffect(() => {
    if (medium !== 'hi' || filteredQuestions.length === 0) return;
    requestOnDemandHindiQuestions(filteredQuestions.slice(safeIndex, safeIndex + 6));
  }, [medium, safeIndex, filteredQuestions, requestOnDemandHindiQuestions]);

  const flushCurrentQuestionElapsed = () => {
    if (config.mode !== 'test' || !currentQuestion) return;
    const deltaSec = Math.max(0, (Date.now() - questionStartMsRef.current) / 1000);
    if (deltaSec > 0) {
      testQuestionTimeRef.current[currentQuestion.id] =
        (testQuestionTimeRef.current[currentQuestion.id] ?? 0) + deltaSec;
    }
    questionStartMsRef.current = Date.now();
  };

  const toggleEliminateOption = (questionId: string, optionIndex: number) => {
    setEliminatedByQ((prev) => {
      const existing = prev[questionId] ?? [];
      const nextList = existing.includes(optionIndex)
        ? existing.filter((i) => i !== optionIndex)
        : [...existing, optionIndex];
      return { ...prev, [questionId]: nextList };
    });
  };

  const triggerHaptic = (pattern: number | number[]) => {
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(pattern);
      }
    } catch {
      // Haptics unsupported
    }
  };

  const navigateToIndex = (targetIdx: number, keepResumeBanner = false) => {
    if (filteredQuestions.length === 0) return;
    const clamped = Math.max(0, Math.min(filteredQuestions.length - 1, targetIdx));
    if (clamped === safeIndex) return;
    flushCurrentQuestionElapsed();
    setNavDirection(clamped > safeIndex ? 1 : -1);
    setCurrentIndex(clamped);
    if (!keepResumeBanner) {
      setResumedNotice(null);
    }
  };

  const handleRestartFromFirst = () => {
    if (config.source !== 'custom') {
      const cursorKey = makeResumeCursorKey(
        config.source,
        config.chapterId,
        sectionFilter
      );
      removeResumeCursor(resumeScopeKey, cursorKey);
    }
    setResumedNotice(null);
    setNavDirection(-1);
    setCurrentIndex(0);
  };

  // Debounced persistence of current study position so rapid Next/Prev taps never stall on localStorage or parent re-renders
  const pendingResumeFlushRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (config.mode !== 'study' || config.source === 'custom') {
      pendingResumeFlushRef.current = null;
      return;
    }
    if (statusFilter !== 'all' || !currentQuestion) return;

    const flushCursor = () => {
      const cursorKey = makeResumeCursorKey(
        config.source,
        config.chapterId,
        sectionFilter
      );
      saveResumeCursor(resumeScopeKey, cursorKey, currentQuestion.id);

      if (config.source === 'chapter') {
        if (sectionFilter !== 'all') {
          const allKey = makeResumeCursorKey('chapter', config.chapterId, 'all');
          saveResumeCursor(resumeScopeKey, allKey, currentQuestion.id);
        }
        const visitSig = `${currentQuestion.chapterId}:${currentQuestion.id}`;
        if (lastReportedVisitRef.current !== visitSig) {
          lastReportedVisitRef.current = visitSig;
          onVisitQuestion?.(currentQuestion.chapterId, currentQuestion.id);
        }
      }
    };

    pendingResumeFlushRef.current = flushCursor;
    const timer = window.setTimeout(() => {
      pendingResumeFlushRef.current = null;
      flushCursor();
    }, 320);

    return () => {
      window.clearTimeout(timer);
    };
  }, [
    config.mode,
    config.source,
    config.chapterId,
    sectionFilter,
    statusFilter,
    currentQuestion,
    resumeScopeKey,
    onVisitQuestion,
  ]);

  useEffect(() => {
    return () => {
      if (pendingResumeFlushRef.current) {
        const flush = pendingResumeFlushRef.current;
        pendingResumeFlushRef.current = null;
        flush();
      }
    };
  }, []);

  const sessionTitle = useMemo(() => {
    if (config.source === 'custom') {
      return config.customTitle?.trim() || 'Custom Mock Test';
    }
    if (config.source === 'chapter' && config.chapterId) {
      const ch = CHAPTER_BY_ID[config.chapterId];
      return ch
        ? `${SUBJECT_LABELS[ch.subject ?? 'zoology']} · Ch. ${ch.code} · ${ch.shortTitle}`
        : 'Chapter Practice';
    }
    if (config.source === 'mistakes') {
      return 'Mistake Notebook Drill';
    }
    return 'Bookmarked Questions Drill';
  }, [config.source, config.chapterId, config.customTitle]);

  const currentChapter = currentQuestion
    ? CHAPTER_BY_ID[currentQuestion.chapterId]
    : undefined;

  const isBookmarked = currentQuestion
    ? bookmarkSet.has(currentQuestion.id)
    : false;
  const mistakeEntry = currentQuestion
    ? progress.mistakes[currentQuestion.id]
    : undefined;
  const isInMistakes = Boolean(mistakeEntry && mistakeEntry.status !== 'mastered');
  const currentNote = currentQuestion
    ? progress.notes[currentQuestion.id] ?? mistakeEntry?.note ?? ''
    : '';
  const currentWhiteboard = currentQuestion
    ? progress.whiteboards?.[currentQuestion.id] ?? null
    : null;
  const hasSavedTextNote = currentNote.trim().length > 0;
  const hasSavedWhiteboard = hasWhiteboardContent(currentWhiteboard);
  const hasSavedNoteOrBoard = hasSavedTextNote || hasSavedWhiteboard;

  // Active answer for current question in Study mode (prefers current-session selection, falls back to prior attempt unless cleared)
  const studySelectedIndex = currentQuestion
    ? studyAnswers[currentQuestion.id]
    : undefined;
  const testSelectedIndex = currentQuestion
    ? testAnswers[currentQuestion.id]
    : undefined;

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion) return;

    const currentEliminated = eliminatedByQ[currentQuestion.id] ?? [];
    if (currentEliminated.includes(optionIndex)) {
      // Tapping an eliminated choice restores it first so students don't misclick crossed-out options
      toggleEliminateOption(currentQuestion.id, optionIndex);
      return;
    }

    const qSubject = CHAPTER_BY_ID[currentQuestion.chapterId]?.subject ?? 'zoology';
    const spentSec = (Date.now() - questionStartMsRef.current) / 1000;

    if (config.mode === 'study') {
      if (studySelectedIndex !== undefined) return; // lock until "Try Again" is clicked
      setStudyAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
      setStudySessionSaved(false);
      const isRight = optionIndex === currentQuestion.correctIndex;
      setFloatingDelta(isRight ? 4 : -1);
      setFloatingKey((k) => k + 1);
      window.setTimeout(() => recordQuestionSpeed(qSubject, spentSec), 0);
      if (sfxEnabled) {
        unlockStreakAudio();
      }
      const { next: nextStreak, sound } = evaluateStreakAnswer(
        streakRef.current,
        isRight
      );
      streakRef.current = nextStreak;
      setLiveStreak(nextStreak.correctStreak);
      if (isRight) {
        triggerHaptic(nextStreak.correctStreak >= 3 ? [14, 30, 22] : 12);
      } else {
        triggerHaptic([20, 40, 20]);
      }
      if (sound && sfxEnabled) {
        playStreakSound(sound);
      }
      onRecordAttempt(currentQuestion, optionIndex);
    } else if (!testSubmitted && !calculatingScore) {
      if (testAnswers[currentQuestion.id] === undefined) {
        window.setTimeout(() => recordQuestionSpeed(qSubject, spentSec), 0);
      }
      setShowBlankSubmitPrompt(false);
      triggerHaptic(8);
      setTestAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
    }
  };

  const handleRetryCurrent = () => {
    if (!currentQuestion) return;
    setStudyAnswers((prev) => {
      const next = { ...prev };
      delete next[currentQuestion.id];
      return next;
    });
    setEliminatedByQ((prev) => {
      const next = { ...prev };
      delete next[currentQuestion.id];
      return next;
    });
    questionStartMsRef.current = Date.now();
  };

  const handleClearTestAnswer = () => {
    if (!currentQuestion || testSubmitted) return;
    setTestAnswers((prev) => {
      const next = { ...prev };
      delete next[currentQuestion.id];
      return next;
    });
  };

  // Compute live Study session stats across the whole session (not just the active filter)
  const studyStats = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    let incorrect = 0;
    for (const q of baseQuestions) {
      const ans = studyAnswers[q.id];
      if (ans !== undefined) {
        attempted++;
        if (ans === q.correctIndex) correct++;
        else incorrect++;
      }
    }
    const score = correct * 4 - incorrect;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    return { attempted, correct, incorrect, score, accuracy };
  }, [baseQuestions, studyAnswers]);

  const handleSaveStudySession = () => {
    if (studyStats.attempted === 0 || studySessionSaved) return;
    const session: StudySession = {
      id: `study-${Date.now()}`,
      timestamp: new Date().toISOString(),
      chapterId: config.chapterId ?? config.source,
      chapterLabel: sessionTitle,
      mode: 'study',
      totalQuestions: baseQuestions.length,
      attempted: studyStats.attempted,
      correct: studyStats.correct,
      incorrect: studyStats.incorrect,
      score: studyStats.score,
      maxScore: studyStats.attempted * 4,
      accuracy: studyStats.accuracy,
      durationSec: elapsedSecRef.current,
    };
    onSaveSession(session);
    setStudySessionSaved(true);
  };

  const handleSubmitTest = (forceBlank = false) => {
    if (testSubmitted || calculatingScore) return;
    flushCurrentQuestionElapsed();

    let attempted = 0;
    let correct = 0;
    let incorrect = 0;
    const batchEntries: { question: Question; selectedIndex: number }[] = [];

    for (const q of baseQuestions) {
      const ans = testAnswers[q.id];
      if (ans !== undefined) {
        attempted++;
        if (ans === q.correctIndex) correct++;
        else incorrect++;
        batchEntries.push({ question: q, selectedIndex: ans });
      }
    }

    if (!forceBlank && attempted === 0 && baseQuestions.length > 0) {
      setShowBlankSubmitPrompt(true);
      return;
    }

    const skippedCount = baseQuestions.length - attempted;
    if (
      !forceBlank &&
      skippedCount > 0 &&
      typeof window !== 'undefined' &&
      !window.confirm(
        `Submit test now?\n\nYou have ${skippedCount} unanswered question${skippedCount === 1 ? '' : 's'} out of ${baseQuestions.length}.`
      )
    ) {
      return;
    }

    setShowBlankSubmitPrompt(false);

    const roundedTimeByQ: Record<string, number> = {};
    for (const q of baseQuestions) {
      const rawSec = testQuestionTimeRef.current[q.id];
      if (typeof rawSec === 'number' && Number.isFinite(rawSec) && rawSec > 0) {
        roundedTimeByQ[q.id] = Math.max(1, Math.round(rawSec));
      }
    }
    setFinalTestTimeByQ(roundedTimeByQ);

    const score = correct * 4 - incorrect;
    const maxScore = baseQuestions.length * 4;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    const durationSec = elapsedSecRef.current;
    setFinalTestDurationSec(durationSec);

    const session: StudySession = {
      id: `test-${Date.now()}`,
      timestamp: new Date().toISOString(),
      chapterId: config.chapterId ?? config.source,
      chapterLabel: sessionTitle,
      mode: 'test',
      totalQuestions: baseQuestions.length,
      attempted,
      correct,
      incorrect,
      score,
      maxScore,
      accuracy,
      durationSec,
    };

    try {
      if (batchEntries.length > 0) {
        if (onRecordBatchAttempts) {
          onRecordBatchAttempts(batchEntries);
        } else {
          for (const entry of batchEntries) {
            onRecordAttempt(entry.question, entry.selectedIndex);
          }
        }
      }
      onSaveSession(session);
    } catch (err) {
      console.error('Failed to persist test session:', err);
    }

    if (submitTimerRef.current) {
      window.clearTimeout(submitTimerRef.current);
      submitTimerRef.current = null;
    }
    setCalculatingScore(true);
    submitTimerRef.current = window.setTimeout(() => {
      submitTimerRef.current = null;
      setCalculatingScore(false);
      setTestSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 360);
  };

  const hasTimeLimit =
    config.mode === 'test' &&
    typeof config.timeLimitSec === 'number' &&
    config.timeLimitSec > 0;

  const onTimeUpRef = useRef<() => void>(() => {});
  onTimeUpRef.current = () => {
    if (hasTimeLimit && !testSubmitted && !calculatingScore) {
      setAutoSubmitted(true);
      handleSubmitTest(true);
    }
  };

  const keyboardHandlersRef = useRef({
    handleSelectOption,
    navigateToIndex,
    onToggleBookmark,
    onToggleMistake,
  });
  keyboardHandlersRef.current = {
    handleSelectOption,
    navigateToIndex,
    onToggleBookmark,
    onToggleMistake,
  };

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return;
      }
      if (document.querySelector('[role="dialog"], [aria-modal="true"]')) return;
      if (config.mode === 'test' && (testSubmitted || calculatingScore)) return;
      if (!currentQuestion) return;

      const handlers = keyboardHandlersRef.current;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handlers.navigateToIndex(safeIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlers.navigateToIndex(safeIndex - 1);
      } else if (e.key.toLowerCase() === 'b') {
        e.preventDefault();
        handlers.onToggleBookmark(currentQuestion.id);
      } else if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        handlers.onToggleMistake(currentQuestion.id);
      } else if (currentQuestion.section === 'liners') {
        if (e.key.toLowerCase() === 't' || e.key === '1') {
          e.preventDefault();
          handlers.handleSelectOption(0);
        } else if (e.key.toLowerCase() === 'f' || e.key === '2') {
          e.preventDefault();
          handlers.handleSelectOption(1);
        }
      } else {
        const idxMap: Record<string, number> = {
          '1': 0,
          '2': 1,
          '3': 2,
          '4': 3,
        };
        const keyLower = e.key.toLowerCase();
        // Avoid colliding 'b' with bookmark; use 1-4 for MCQs/AR
        if (['1', '2', '3', '4'].includes(keyLower)) {
          const idx = idxMap[keyLower];
          if (idx < currentQuestion.options.length) {
            e.preventDefault();
            handlers.handleSelectOption(idx);
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentQuestion, safeIndex, config.mode, testSubmitted, calculatingScore]);

  const availableSectionTabs = useMemo(() => {
    const present = new Set<SectionType>();
    for (const q of baseQuestions) {
      present.add(q.section);
    }
    const allOptions: ReadonlyArray<readonly [SectionType | 'all', string]> = [
      ['all', 'All'],
      ['liners', 'Liners'],
      ['ar', 'A/R'],
      ['mcq', 'MCQs'],
      ['pyq', 'PYQs'],
      ['module', 'Module'],
    ];
    return allOptions.filter(
      ([sec]) => sec === 'all' || present.has(sec) || sectionFilter === sec
    );
  }, [baseQuestions, sectionFilter]);

  // Brief "Calculating NEET Score..." transition screen before scorecard reveal
  if (config.mode === 'test' && calculatingScore) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.22, ease: MOTION_EASE }}
          className="p-8 rounded-3xl border-2 border-b-[5px] border-zinc-200 border-b-zinc-300 dark:border-zinc-800 dark:border-b-zinc-950 bg-white dark:bg-[#14161D] text-center space-y-5"
        >
          <div className="space-y-1.5">
            <p className="text-xs font-extrabold font-mono text-emerald-600 dark:text-emerald-400">
              {sessionTitle}
            </p>
            <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-50">
              Calculating NEET Score (+4 / -1)...
            </h2>
            <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              Checking your responses against verified NCERT keys
            </p>
          </div>
          <div className="h-3.5 w-full rounded-full bg-zinc-200/90 dark:bg-zinc-800 overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-full w-full origin-left bg-emerald-500 dark:bg-emerald-400 rounded-full"
            >
              <span className="absolute inset-x-2 top-0.5 h-1 rounded-full bg-white/35" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Test Results Summary Screen
  if (config.mode === 'test' && testSubmitted) {
    const total = baseQuestions.length;
    const attempted = baseQuestions.filter((q) => testAnswers[q.id] !== undefined).length;
    const correct = baseQuestions.filter(
      (q) => testAnswers[q.id] === q.correctIndex
    ).length;
    const incorrect = attempted - correct;
    const unattempted = total - attempted;
    const score = correct * 4 - incorrect;
    const maxScore = total * 4;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    const scoreRatio = maxScore > 0 ? Math.max(0, Math.min(1, score / maxScore)) : 0;
    const highAccuracyMilestone = attempted > 0 && accuracy >= 85;
    const gaugeRadius = 40;
    const gaugeCircumference = 2 * Math.PI * gaugeRadius;
    const gaugeDashOffset = gaugeCircumference * (1 - scoreRatio);

    const reviewQuestions = baseQuestions.filter((q) => {
      const ans = testAnswers[q.id];
      if (reviewFilter === 'incorrect' && !(ans !== undefined && ans !== q.correctIndex)) {
        return false;
      }
      if (reviewFilter === 'correct' && ans !== q.correctIndex) return false;
      if (reviewFilter === 'unattempted' && ans !== undefined) return false;

      const ch = CHAPTER_BY_ID[q.chapterId];
      const qSubj: SubjectId = ch?.subject ?? 'zoology';
      if (reviewSubjectFilter !== 'all' && qSubj !== reviewSubjectFilter) return false;
      if (reviewSectionFilter !== 'all' && q.section !== reviewSectionFilter) return false;
      if (reviewChapterFilter !== 'all' && q.chapterId !== reviewChapterFilter) return false;

      if (reviewBehaviorFilter === 'rushed-wrong') {
        const spent = finalTestTimeByQ[q.id] ?? 0;
        const isWrong = ans !== undefined && ans !== q.correctIndex;
        if (!(isWrong && spent > 0 && spent <= 8)) return false;
      } else if (reviewBehaviorFilter === 'slow') {
        const spent = finalTestTimeByQ[q.id] ?? 0;
        const targetSec = NEET_TARGET_SEC_PER_QUESTION[qSubj];
        if (!(spent > targetSec)) return false;
      }
      return true;
    });

    const visibleReviewQuestions = reviewQuestions.slice(0, reviewVisibleLimit);

    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl border-2 border-b-[3px] border-zinc-200 border-b-zinc-300 dark:border-zinc-700 dark:border-b-zinc-900 bg-white dark:bg-[#161820] text-xs font-extrabold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1F222D] active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Overview</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setTestAnswers({});
              setEliminatedByQ({});
              setTestSubmitted(false);
              setCalculatingScore(false);
              setAutoSubmitted(false);
              setShowBlankSubmitPrompt(false);
              setReviewFilter('all');
              setReviewSubjectFilter('all');
              setReviewSectionFilter('all');
              setReviewChapterFilter('all');
              setReviewBehaviorFilter('all');
              setReviewVisibleLimit(30);
              testQuestionTimeRef.current = {};
              setFinalTestTimeByQ({});
              elapsedSecRef.current = 0;
              setTimerResetKey((k) => k + 1);
              setFinalTestDurationSec(0);
              setCurrentIndex(0);
              questionStartMsRef.current = Date.now();
            }}
            className="px-4 py-2 text-xs font-black uppercase tracking-wide rounded-2xl border-2 border-b-[4px] border-indigo-500 border-b-indigo-700 bg-indigo-500 hover:bg-indigo-400 text-white active:translate-y-[2px] active:border-b-2 transition-all inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retake Test</span>
          </button>
        </div>

        {/* Summary Card with Colorful Trophy Illustration, Animated NEET Score Gauge & 85%+ Confetti */}
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.22, ease: MOTION_EASE }}
          className="relative overflow-hidden p-5 sm:p-7 rounded-3xl border-2 border-b-[5px] border-zinc-200 border-b-zinc-300 dark:border-zinc-800 dark:border-b-zinc-950 bg-white dark:bg-[#14161D]"
        >
          <ConfettiBurst active={highAccuracyMilestone} count={26} />
          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="shrink-0 hidden sm:block">
                <PracticeTrophySummaryIcon className="w-16 h-16" />
              </div>
              <div>
                <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                  {autoSubmitted ? "Time's Up · Auto-Submitted" : 'Timed Test Completed'} ·{' '}
                  {sessionTitle} · <span className="font-mono tabular-nums">{formatDuration(finalTestDurationSec)}</span>
                </p>
                <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-[#1E1B5E] dark:text-zinc-50">
                  NEET Score:{' '}
                  <AnimatedNumber
                    value={score}
                    duration={680}
                    format={(v) => (v >= 0 ? `+${v}` : String(v))}
                    className="font-mono"
                  />{' '}
                  <span className="text-base font-medium text-zinc-500 dark:text-zinc-400 font-mono tabular-nums">
                    / {maxScore}
                  </span>
                </h1>
                {highAccuracyMilestone && (
                  <p className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    <PracticeCorrectBadgeIcon className="w-3.5 h-3.5" />
                    <span>Outstanding NCERT mastery — {accuracy}% accuracy!</span>
                  </p>
                )}
              </div>
            </div>

            {/* Circular Score Gauge */}
            <div className="relative w-24 h-24 shrink-0 self-start sm:self-center">
              <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r={gaugeRadius}
                  fill="none"
                  strokeWidth="8"
                  className="stroke-indigo-100/80 dark:stroke-zinc-800/90"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r={gaugeRadius}
                  fill="none"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={gaugeCircumference}
                  initial={{ strokeDashoffset: gaugeCircumference }}
                  animate={{ strokeDashoffset: gaugeDashOffset }}
                  transition={{ duration: 0.78, ease: MOTION_EASE }}
                  className={
                    accuracy >= 85
                      ? 'stroke-emerald-500 dark:stroke-emerald-400'
                      : accuracy >= 60
                      ? 'stroke-indigo-500 dark:stroke-indigo-400'
                      : 'stroke-rose-500 dark:stroke-rose-400'
                  }
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <AnimatedNumber
                  value={accuracy}
                  duration={620}
                  suffix="%"
                  className="text-base font-semibold font-mono text-[#1E1B5E] dark:text-zinc-50 leading-none"
                />
                <span className="text-[10px] font-medium text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Accuracy
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t-2 border-zinc-100 dark:border-zinc-800/80">
            <div className="p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border-2 border-b-[4px] border-indigo-200 border-b-indigo-300 dark:border-indigo-500/40 dark:border-b-indigo-700/60">
              <p className="text-xs font-extrabold uppercase tracking-wide text-indigo-700 dark:text-indigo-300">Accuracy</p>
              <p className="mt-1 text-xl font-black font-mono tabular-nums text-indigo-900 dark:text-indigo-100">
                <AnimatedNumber value={accuracy} duration={560} suffix="%" />
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border-2 border-b-[4px] border-emerald-200 border-b-emerald-300 dark:border-emerald-500/40 dark:border-b-emerald-700/60">
              <p className="text-xs font-extrabold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Correct (+4)</p>
              <p className="mt-1 text-xl font-black font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
                <AnimatedNumber value={correct} duration={560} />
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border-2 border-b-[4px] border-rose-200 border-b-rose-300 dark:border-rose-500/40 dark:border-b-rose-700/60">
              <p className="text-xs font-extrabold uppercase tracking-wide text-rose-700 dark:text-rose-300">Incorrect (-1)</p>
              <p className="mt-1 text-xl font-black font-mono tabular-nums text-rose-600 dark:text-rose-400">
                <AnimatedNumber value={incorrect} duration={560} />
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/70 border-2 border-b-[4px] border-zinc-200 border-b-zinc-300 dark:border-zinc-700 dark:border-b-zinc-900">
              <p className="text-xs font-extrabold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Skipped (0)</p>
              <p className="mt-1 text-xl font-black font-mono tabular-nums text-zinc-700 dark:text-zinc-200">
                <AnimatedNumber value={unattempted} duration={560} />
              </p>
            </div>
          </div>

          {incorrect > 0 && (
            <div className="mt-4 px-3.5 py-2.5 rounded-xl bg-amber-50/90 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-500/25 flex items-center gap-2 text-xs font-medium text-amber-800 dark:text-amber-300">
              <PracticeMistakeIcon className="w-4 h-4 shrink-0" active />
              <span>
                {incorrect === 1
                  ? '1 incorrect question has been saved to your Mistake Notebook for future revision.'
                  : `All ${incorrect} incorrect questions have been saved to your Mistake Notebook for future revision.`}
              </span>
            </div>
          )}
        </motion.div>

        {/* Post-Test Diagnostic Analysis */}
        <TestPostAnalysisPanel
          questions={baseQuestions}
          testAnswers={testAnswers}
          timeByQuestionSec={finalTestTimeByQ}
          totalDurationSec={finalTestDurationSec}
          activeSubjectFilter={reviewSubjectFilter}
          activeSectionFilter={reviewSectionFilter}
          activeChapterFilter={reviewChapterFilter}
          activeBehaviorFilter={reviewBehaviorFilter}
          onFilterBySubject={(subj) => {
            setReviewSubjectFilter(subj);
            setReviewVisibleLimit(30);
          }}
          onFilterBySection={(sec) => {
            setReviewSectionFilter(sec);
            setReviewVisibleLimit(30);
          }}
          onFilterByChapter={(chId, status) => {
            setReviewChapterFilter(chId);
            if (status) setReviewFilter(status);
            setReviewVisibleLimit(30);
          }}
          onFilterByBehavior={(bf) => {
            setReviewBehaviorFilter(bf);
            setReviewVisibleLimit(30);
          }}
          onStartFocusedDrill={onStartFocusedDrill}
          onOpenChapterStudy={onOpenChapterStudy}
        />

        {/* Review Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            Answer Key &amp; Review{' '}
            <span className="text-xs font-mono font-normal tabular-nums text-zinc-500 dark:text-zinc-400">
              ({reviewQuestions.length} shown)
            </span>
          </h2>
          <div className="flex items-center gap-1 p-1 rounded-full bg-white dark:bg-[#14151D] border border-zinc-200/85 dark:border-zinc-800 shadow-2xs overflow-x-auto max-w-full">
            {(
              [
                ['all', `All (${total})`],
                ['incorrect', `Wrong (${incorrect})`],
                ['correct', `Right (${correct})`],
                ['unattempted', `Skipped (${unattempted})`],
              ] as const
            ).map(([val, label]) => (
              <button
                type="button"
                key={val}
                onClick={() => {
                  setReviewFilter(val);
                  setReviewVisibleLimit(30);
                }}
                className={`relative px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  reviewFilter === val
                    ? 'text-white'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {reviewFilter === val && (
                  <motion.span
                    layoutId="review-filter-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#1E1B5E] dark:bg-indigo-500 shadow-xs"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Question-by-question review list */}
        <div className="space-y-4">
          {reviewQuestions.length === 0 ? (
            <div className="p-8 rounded-2xl border border-zinc-200/85 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-center space-y-2">
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                No questions match the selected review filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setReviewFilter('all');
                  setReviewSubjectFilter('all');
                  setReviewSectionFilter('all');
                  setReviewChapterFilter('all');
                  setReviewBehaviorFilter('all');
                }}
                className="px-3.5 py-1.5 rounded-full bg-[#1E1B5E] text-white dark:bg-indigo-500 text-xs font-semibold cursor-pointer"
              >
                Show all questions
              </button>
            </div>
          ) : (
            visibleReviewQuestions.map((q) => {
              const userAns = testAnswers[q.id];
              const isCorrect = userAns === q.correctIndex;
              const isSkipped = userAns === undefined;
              const bookmarked = progress.bookmarks.includes(q.id);
              const inMistakes = Boolean(
                progress.mistakes[q.id] && progress.mistakes[q.id].status !== 'mastered'
              );
              const qTimeSec = finalTestTimeByQ[q.id];

              const reviewChapter = CHAPTER_BY_ID[q.chapterId];
              return (
                <div
                  key={q.id}
                  className="p-5 rounded-3xl border-2 border-b-[5px] border-zinc-200 border-b-zinc-300 dark:border-zinc-800 dark:border-b-zinc-950 bg-white dark:bg-[#14161D] space-y-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono tabular-nums">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#EEF0FA] dark:bg-indigo-500/15 text-[#1E1B5E] dark:text-indigo-200 font-semibold">
                        Q.{q.number}
                      </span>
                      {q.section !== 'module' && (
                        <span className="px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 font-sans font-medium">
                          {SECTION_SHORT_LABELS[q.section]}
                        </span>
                      )}
                      {typeof qTimeSec === 'number' && qTimeSec > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                          {qTimeSec}s
                        </span>
                      )}
                    {reviewChapter && config.source !== 'chapter' && (
                      <span className="text-zinc-500 dark:text-zinc-400 font-sans">
                        {reviewChapter.shortTitle}
                      </span>
                    )}
                    {q.ncertRef && q.section !== 'module' && (
                      <span className="text-zinc-500 dark:text-zinc-400">
                        · {q.ncertRef}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-mono font-semibold inline-flex items-center gap-1.5 ${
                        isSkipped
                          ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400'
                          : isCorrect
                          ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {isSkipped ? (
                        'Skipped · 0'
                      ) : isCorrect ? (
                        <>
                          <PracticeCorrectBadgeIcon className="w-3.5 h-3.5" />
                          <span>+4</span>
                        </>
                      ) : (
                        <>
                          <PracticeWrongBadgeIcon className="w-3.5 h-3.5" />
                          <span>-1</span>
                        </>
                      )}
                    </span>
                    <button
                      onClick={() => onToggleBookmark(q.id)}
                      title="Bookmark question"
                      className={`p-1.5 rounded-full border transition-colors cursor-pointer ${
                        bookmarked
                          ? 'border-amber-300/80 bg-amber-50 dark:bg-amber-500/15 dark:border-amber-500/35'
                          : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#191B24] hover:border-amber-300'
                      }`}
                    >
                      <PracticeBookmarkIcon className="w-4 h-4" active={bookmarked} />
                    </button>
                    <button
                      onClick={() => onToggleMistake(q.id)}
                      title="Save to Mistake Notebook"
                      className={`p-1.5 rounded-full border transition-colors cursor-pointer ${
                        inMistakes
                          ? 'border-rose-300/80 bg-rose-50 dark:bg-rose-500/15 dark:border-rose-500/35'
                          : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#191B24] hover:border-rose-300'
                      }`}
                    >
                      <PracticeMistakeIcon className="w-4 h-4" active={inMistakes} />
                    </button>
                    {onReportQuestion && (
                      <button
                        type="button"
                        onClick={() => onReportQuestion(q)}
                        title="Report Misprint / Suggest Correction"
                        className="p-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#191B24] hover:border-amber-300 transition-colors cursor-pointer"
                      >
                        <PracticeReportIcon className="w-4 h-4" />
                      </button>
                    )}
                    {onAdminEditQuestion && (
                      <button
                        type="button"
                        onClick={() => onAdminEditQuestion(q)}
                        title="Admin: Edit & Fix Question Live"
                        className="p-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 transition-colors cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {q.section === 'ar' && q.assertion && q.reason ? (
                  <div className="space-y-2 text-sm leading-relaxed text-zinc-900 dark:text-zinc-100">
                    <div className="p-3 rounded-xl bg-[#F4F5FF] dark:bg-indigo-950/25 border border-indigo-200/60 dark:border-indigo-500/20">
                      <span className="font-semibold text-indigo-700 dark:text-indigo-300 mr-1.5">
                        Assertion (A):
                      </span>
                      <TextbookText text={q.assertion} />
                    </div>
                    <div className="p-3 rounded-xl bg-[#EFF9FF] dark:bg-sky-950/25 border border-sky-200/60 dark:border-sky-500/20">
                      <span className="font-semibold text-sky-700 dark:text-sky-300 mr-1.5">
                        Reason (R):
                      </span>
                      <TextbookText text={q.reason} />
                    </div>
                  </div>
                ) : (
                  <div className="text-sm sm:text-[15px] leading-relaxed text-zinc-900 dark:text-zinc-100 whitespace-pre-line">
                    <TextbookText text={q.prompt} />
                  </div>
                )}

                {q.diagramKey && <QuestionDiagram diagramKey={q.diagramKey} />}

                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 space-y-2 text-xs">
                  {!isSkipped && !isCorrect && (
                    <div className="text-rose-600 dark:text-rose-400">
                      <span className="font-semibold">Your Answer:</span>{' '}
                      {renderOptionLabelNode(q, userAns)}
                    </div>
                  )}
                  <div className="text-emerald-700 dark:text-emerald-400">
                    <span className="font-semibold">Correct Answer:</span>{' '}
                    {renderOptionLabelNode(q, q.correctIndex)}
                  </div>
                  {q.explanation && (
                    <div className="p-3 rounded-xl bg-[#F6F7FB] dark:bg-[#191B24] text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      <span className="font-semibold text-[#1E1B5E] dark:text-indigo-200">
                        {q.section === 'module' ? 'Module Solution: ' : 'NCERT Explanation: '}
                      </span>
                      <TextbookText text={q.explanation} />
                    </div>
                  )}
                  <div className="pt-1">
                    <SahilAiDoubtBox
                      question={q}
                      selectedIndex={isSkipped ? null : userAns}
                      compact
                      onRecordApiUsage={onRecordApiUsage}
                    />
                  </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {reviewQuestions.length > reviewVisibleLimit && (
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setReviewVisibleLimit((n) => n + 30)}
              className="h-9 px-4 rounded-full border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:border-indigo-300 cursor-pointer"
            >
              Show next {Math.min(30, reviewQuestions.length - reviewVisibleLimit)} questions
            </button>
            <button
              type="button"
              onClick={() => setReviewVisibleLimit(reviewQuestions.length)}
              className="h-9 px-4 rounded-full bg-[#1E1B5E] dark:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
            >
              Show all ({reviewQuestions.length})
            </button>
          </div>
        )}
      </div>
    );
  }

  const activeSubject = currentChapter?.subject ?? 'zoology';

  const subjectMiniArtwork =
    activeSubject === 'physics' ? (
      <PhysicsIllustration className="w-8 h-8" />
    ) : activeSubject === 'chemistry' ? (
      <ChemistryIllustration className="w-8 h-8" />
    ) : activeSubject === 'botany' ? (
      <BiologyCellIllustration className="w-8 h-8" />
    ) : (
      <ZoologyDnaIllustration className="w-8 h-8" />
    );

  const subjectIconBg =
    activeSubject === 'physics'
      ? 'bg-[#FFF0EE] dark:bg-rose-950/35 border-rose-200/70 dark:border-rose-500/25'
      : activeSubject === 'chemistry'
      ? 'bg-[#EAF5FF] dark:bg-sky-950/35 border-sky-200/70 dark:border-sky-500/25'
      : activeSubject === 'botany'
      ? 'bg-[#EAFBF2] dark:bg-emerald-950/35 border-emerald-200/70 dark:border-emerald-500/25'
      : 'bg-[#F2F1FF] dark:bg-indigo-950/35 border-indigo-200/70 dark:border-indigo-500/25';

  const sectionBadgeTone: Record<SectionType, string> = {
    liners: 'bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-200/80 dark:border-sky-500/30',
    ar: 'bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-200/80 dark:border-violet-500/30',
    mcq: 'bg-indigo-50 dark:bg-indigo-500/15 text-[#1E1B5E] dark:text-indigo-200 border-indigo-200/80 dark:border-indigo-500/30',
    pyq: 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-500/30',
    module: 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-200/80 dark:border-blue-500/30',
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4 sm:space-y-5">
      {/* Top Floating Practice Control Bar */}
      <div className="rounded-3xl border-2 border-b-[4px] border-zinc-200 border-b-zinc-300 dark:border-zinc-800 dark:border-b-zinc-950 bg-white dark:bg-[#14161D] px-3.5 py-3 sm:px-5 sm:py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onExit}
            className="w-10 h-10 rounded-2xl border-2 border-b-[3px] border-zinc-200 border-b-zinc-300 dark:border-zinc-700 dark:border-b-zinc-900 bg-zinc-50 dark:bg-[#1A1D27] text-zinc-700 dark:text-zinc-200 hover:bg-emerald-50 hover:border-emerald-300 dark:hover:bg-emerald-950/35 hover:text-emerald-700 active:translate-y-[1px] active:border-b-2 transition-all flex items-center justify-center shrink-0 cursor-pointer"
            title="Exit practice"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            className={`hidden xs:flex sm:flex w-10 h-10 rounded-xl border items-center justify-center shrink-0 ${subjectIconBg}`}
          >
            {subjectMiniArtwork}
          </div>

          <div className="min-w-0">
            <p className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 truncate">
              {config.mode === 'test'
                ? hasTimeLimit && config.timeLimitSec
                  ? `Timed Mock (+4 / -1) · ${Math.max(1, Math.round(config.timeLimitSec / 60))}m limit`
                  : 'Timed Test Mode (+4 / -1)'
                : 'Study Mode · Real-time NCERT Feedback'}
            </p>
            <h1 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-50 truncate">
              {sessionTitle}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Isolated Stopwatch Timer Pill (zero parent re-renders per second) */}
          <SessionTimerBadge
            resetKey={timerResetKey}
            paused={config.mode === 'test' && (testSubmitted || calculatingScore)}
            hasTimeLimit={hasTimeLimit}
            timeLimitSec={config.timeLimitSec}
            elapsedSecRef={elapsedSecRef}
            onTimeUpRef={onTimeUpRef}
          />

          {/* Study / Test Pill Switch */}
          <div className="flex items-center gap-0.5 p-0.5 rounded-full bg-[#F3F4FA] dark:bg-[#1A1C26] border border-zinc-200/80 dark:border-zinc-800">
            {(
              [
                ['study', 'Study'],
                ['test', 'Test'],
              ] as const
            ).map(([m, label]) => (
              <button
                type="button"
                key={m}
                onClick={() => {
                  if (m === config.mode) return;
                  if (
                    config.mode === 'test' &&
                    !testSubmitted &&
                    Object.keys(testAnswers).length > 0 &&
                    typeof window !== 'undefined' &&
                    !window.confirm(
                      'Switch to Study Mode?\n\nYour active timed test answers and countdown timer will be reset.'
                    )
                  ) {
                    return;
                  }
                  onSwitchMode(m);
                }}
                className={`relative px-2.5 sm:px-3 py-1 text-xs font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                  config.mode === m
                    ? 'text-white'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {config.mode === m && (
                  <motion.span
                    layoutId="practice-mode-indicator"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#1E1B5E] dark:bg-indigo-500 shadow-xs"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            ))}
          </div>

          {/* Sound Effects Toggle */}
          {config.mode === 'study' && (
            <button
              type="button"
              onClick={handleToggleSfx}
              title={sfxEnabled ? 'Mute streak sound effects' : 'Enable streak sound effects'}
              aria-label={sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              className={`w-8 h-8 rounded-full border transition-colors flex items-center justify-center shrink-0 cursor-pointer ${
                sfxEnabled
                  ? 'border-indigo-200/80 dark:border-indigo-500/30 bg-[#F4F5FF] dark:bg-indigo-950/30 text-[#4F46E5] dark:text-indigo-300 hover:bg-indigo-100/70'
                  : 'border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
              }`}
            >
              {sfxEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
            </button>
          )}

          {/* Colorful Palette Toggle */}
          <button
            type="button"
            onClick={() => setShowPalette((v) => !v)}
            className={`h-9 px-3.5 text-xs font-extrabold rounded-2xl border-2 border-b-[3px] active:translate-y-[1px] active:border-b-2 transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
              showPalette
                ? 'border-indigo-400 border-b-indigo-500 dark:border-indigo-500/70 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-200'
                : 'border-zinc-200 border-b-zinc-300 dark:border-zinc-700 dark:border-b-zinc-900 bg-white dark:bg-[#1A1D27] text-zinc-700 dark:text-zinc-200 hover:border-indigo-300 dark:hover:border-indigo-500/40'
            }`}
          >
            <PracticePaletteIcon className="w-3.5 h-3.5 shrink-0" />
            <span>Palette</span>
          </button>

          {config.mode === 'test' ? (
            <button
              type="button"
              onClick={() => handleSubmitTest(false)}
              className="h-9 px-4 text-xs font-black rounded-2xl border-2 border-b-[3px] border-emerald-500 border-b-emerald-700 bg-emerald-500 hover:bg-emerald-400 text-white active:translate-y-[1px] active:border-b-2 transition-all whitespace-nowrap shrink-0 cursor-pointer font-mono tabular-nums"
            >
              Submit ({testAnsweredCount}/{baseQuestions.length})
            </button>
          ) : (
            studyStats.attempted > 0 && (
              <button
                type="button"
                onClick={handleSaveStudySession}
                disabled={studySessionSaved}
                className={`h-9 px-4 text-xs font-black rounded-2xl border-2 border-b-[3px] transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                  studySessionSaved
                    ? 'border-emerald-300 border-b-emerald-400 dark:border-emerald-500/40 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 cursor-default'
                    : 'border-emerald-500 border-b-emerald-700 bg-emerald-500 hover:bg-emerald-400 text-white active:translate-y-[1px] active:border-b-2'
                }`}
              >
                <Save className="w-3.5 h-3.5" />
                <span>{studySessionSaved ? 'Logged' : 'Log Session'}</span>
              </button>
            )
          )}
        </div>
      </div>

      {/* Zero-Answer Confirmation Banner in Test Mode */}
      {config.mode === 'test' && showBlankSubmitPrompt && (
        <div className="px-4 py-3 rounded-2xl border border-amber-300/80 dark:border-amber-500/35 bg-amber-50 dark:bg-amber-950/30 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-amber-900 dark:text-amber-200">
            <span className="font-semibold">No questions answered yet.</span>{' '}
            <span>Submit a blank test or continue solving questions?</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowBlankSubmitPrompt(false)}
              className="h-8 px-3 rounded-full border border-amber-300/80 dark:border-amber-500/40 bg-white dark:bg-[#191B24] text-xs font-semibold text-amber-900 dark:text-amber-200 cursor-pointer"
            >
              Keep Solving
            </button>
            <button
              type="button"
              onClick={() => handleSubmitTest(true)}
              className="h-8 px-3.5 rounded-full bg-amber-700 hover:bg-amber-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white text-xs font-semibold cursor-pointer"
            >
              Submit Anyway
            </button>
          </div>
        </div>
      )}

      {/* Section Filter Pills & Live Telemetry Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {/* Section pill tabs */}
          <div className="flex items-center gap-0.5 p-1 rounded-full bg-white dark:bg-[#14151D] border border-zinc-200/85 dark:border-zinc-800 shadow-2xs">
            {availableSectionTabs.map(([sec, label]) => (
              <button
                key={sec}
                onClick={() => {
                  setSectionFilter(sec);
                  setNavDirection(1);
                  if (config.mode === 'study' && config.source !== 'custom' && statusFilter === 'all') {
                    const secRes = computeResumeForSection(sec);
                    setCurrentIndex(secRes.index);
                    setResumedNotice(
                      secRes.resumed
                        ? {
                            questionNumber: secRes.index + 1,
                            total: secRes.total,
                            sectionLabel:
                              sec === 'all' ? 'All Sections' : SECTION_SHORT_LABELS[sec],
                          }
                        : null
                    );
                  } else {
                    setCurrentIndex(0);
                    setResumedNotice(null);
                  }
                }}
                className={`relative px-3 py-1 text-xs font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                  sectionFilter === sec
                    ? 'text-white'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {sectionFilter === sec && (
                  <motion.span
                    layoutId="practice-section-indicator"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#4F46E5] dark:bg-indigo-500 shadow-2xs"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            ))}
          </div>

          {/* Study Mode status filter */}
          {config.mode === 'study' && (
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(
                  e.target.value as 'all' | 'unattempted' | 'wrong' | 'bookmarked'
                );
                setNavDirection(1);
                setCurrentIndex(0);
                setResumedNotice(null);
              }}
              className="h-8 px-3 text-xs font-medium rounded-full border border-zinc-200/85 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-zinc-700 dark:text-zinc-200 shadow-2xs focus:outline-none focus:border-indigo-400 cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="unattempted">Unattempted Only</option>
              <option value="wrong">Previously Wrong</option>
              <option value="bookmarked">Bookmarked</option>
            </select>
          )}
        </div>

        {/* Live Session Score & Streak Pills */}
        <div className="relative flex flex-wrap items-center gap-2 text-xs font-mono tabular-nums">
          {config.mode === 'study' ? (
            <>
              <AnimatePresence>
                {liveStreak >= 2 && (
                  <motion.span
                    key={`streak-${liveStreak}`}
                    initial={{ opacity: 0, scale: 0.78, y: 4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: 'spring', stiffness: 460, damping: 24 }}
                    className={`inline-flex items-center gap-1 h-7 px-2.5 rounded-full border text-[11px] font-bold shadow-2xs ${
                      liveStreak >= 10
                        ? 'border-rose-300 dark:border-rose-500/40 bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300'
                        : liveStreak >= 5
                        ? 'border-amber-300 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300'
                        : 'border-orange-300/80 dark:border-orange-500/35 bg-orange-50 dark:bg-orange-500/15 text-orange-700 dark:text-orange-300'
                    }`}
                  >
                    <PracticeStreakIcon className="w-3.5 h-3.5" />
                    <span>{liveStreak}x Streak</span>
                  </motion.span>
                )}
              </AnimatePresence>

              <div className="inline-flex items-center gap-2 h-7 px-3 rounded-full bg-white dark:bg-[#14151D] border border-zinc-200/85 dark:border-zinc-800 shadow-2xs text-zinc-600 dark:text-zinc-300">
                <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {studyStats.correct}
                </span>
                <span className="text-zinc-300 dark:text-zinc-700">·</span>
                <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                  {studyStats.incorrect}
                </span>
                <span className="text-zinc-300 dark:text-zinc-700">|</span>
                <span className="relative inline-flex items-center gap-1">
                  <span className="font-sans text-[11px] text-zinc-500 dark:text-zinc-400">Score</span>
                  <strong
                    className={
                      studyStats.score >= 0
                        ? 'text-[#1E1B5E] dark:text-indigo-300'
                        : 'text-rose-600 dark:text-rose-400'
                    }
                  >
                    {studyStats.score >= 0 ? `+${studyStats.score}` : studyStats.score}
                  </strong>
                  <FloatingScoreChip
                    delta={floatingDelta}
                    triggerKey={floatingKey}
                    className="absolute -top-6 right-0"
                  />
                </span>
              </div>
            </>
          ) : (
            <span className="h-7 px-3 rounded-full bg-white dark:bg-[#14151D] border border-zinc-200/85 dark:border-zinc-800 inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-300 shadow-2xs">
              <span className="font-sans text-[11px] text-zinc-500">Answered</span>
              <strong className="text-[#1E1B5E] dark:text-indigo-200">
                {testAnsweredCount} / {baseQuestions.length}
              </strong>
            </span>
          )}
        </div>
      </div>

      {/* Live Deck Position Progress Bar (chunky Duolingo glossy bar) */}
      {filteredQuestions.length > 0 && (
        <div className="h-3.5 w-full rounded-full bg-zinc-200/90 dark:bg-zinc-800/90 overflow-hidden">
          <motion.div
            initial={false}
            animate={{
              scaleX: Math.min(1, (safeIndex + 1) / filteredQuestions.length),
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className={`relative h-full w-full origin-left rounded-full ${
              SUBJECT_ACCENTS[activeSubject].bar
            }`}
          >
            <span className="absolute inset-x-2 top-0.5 h-1 rounded-full bg-white/35" />
          </motion.div>
        </div>
      )}

      {/* Resumed Where You Left Off Banner */}
      <AnimatePresence initial={true}>
        {resumedNotice && currentQuestion && (
          <motion.div
            key={`resume-${resumedNotice.sectionLabel}-${resumedNotice.questionNumber}`}
            initial={{ opacity: 0, y: -8, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.985 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="px-4 py-2.5 rounded-2xl border border-emerald-200/80 dark:border-emerald-500/25 bg-[#ECFDF5] dark:bg-emerald-950/25 flex flex-wrap items-center justify-between gap-2.5"
          >
            <div className="flex items-center gap-2 text-xs text-emerald-900 dark:text-emerald-200">
              <History className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>
                Resumed from where you left off ·{' '}
                <strong className="font-mono tabular-nums font-semibold">
                  Q.{resumedNotice.questionNumber} of {resumedNotice.total}
                </strong>
                {sectionFilter !== 'all' ? ` · ${resumedNotice.sectionLabel}` : ''}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRestartFromFirst}
                className="px-3 py-1 text-xs font-semibold rounded-full border border-emerald-300/80 dark:border-emerald-500/35 bg-white dark:bg-zinc-900/70 text-emerald-800 dark:text-emerald-200 hover:bg-emerald-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Start from Q1</span>
              </button>
              <button
                type="button"
                onClick={() => setResumedNotice(null)}
                aria-label="Dismiss resume notice"
                className="p-1 rounded-full text-emerald-700/70 dark:text-emerald-300/70 hover:text-emerald-900 dark:hover:text-emerald-100 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Question Palette (Desktop inline collapsible + Mobile slide-up bottom sheet) */}
      <AnimatePresence initial={false}>
        {showPalette && filteredQuestions.length > 0 && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              onClick={() => setShowPalette(false)}
              className="fixed inset-0 z-40 bg-black/50 sm:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-0 bottom-0 z-50 sm:static sm:z-auto"
            >
              <div className="p-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] sm:p-5 rounded-t-2xl sm:rounded-2xl border-t sm:border border-zinc-200/85 dark:border-zinc-800 bg-white dark:bg-[#14151D] shadow-2xl sm:shadow-[0_4px_20px_rgba(30,27,94,0.04)] space-y-3.5">
                <div className="sm:hidden w-10 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700 mx-auto -mt-1 mb-1" />
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="font-bold text-[#1E1B5E] dark:text-indigo-200 inline-flex items-center gap-2">
                    <PracticePaletteIcon className="w-4 h-4" />
                    <span>Question Navigator ({filteredQuestions.length})</span>
                  </span>
                  <div className="flex items-center gap-3">
                    {config.mode === 'test' && !testSubmitted ? (
                      <>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                          Answered
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full ring-2 ring-[#1E1B5E] dark:ring-indigo-400 bg-transparent" />
                          Current
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                          Unattempted
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                          Correct
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                          Wrong
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                          Unattempted
                        </span>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowPalette(false)}
                      className="sm:hidden p-1 rounded-full text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                      aria-label="Close navigator"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="kyn-palette-grid grid grid-cols-8 sm:grid-cols-12 md:grid-cols-15 gap-1.5 max-h-48 overflow-y-auto pr-1">
                  {filteredQuestions.map((q, idx) => {
                    const isCurrent = idx === safeIndex;
                    const isSaved = bookmarkSet.has(q.id);
                    let toneClass =
                      'border-zinc-200/80 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 bg-[#F6F7FB] dark:bg-[#1B1D27]';

                    if (config.mode === 'test') {
                      if (testAnswers[q.id] !== undefined) {
                        toneClass =
                          'border-[#1E1B5E] dark:border-indigo-500 bg-[#1E1B5E] text-white dark:bg-indigo-500';
                      }
                    } else {
                      const sessAns = studyAnswers[q.id];
                      const prior = progress.attempts[q.id];
                      if (sessAns !== undefined) {
                        toneClass =
                          sessAns === q.correctIndex
                            ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'border-rose-400/60 bg-rose-500/15 text-rose-700 dark:text-rose-300';
                      } else if (prior) {
                        toneClass = prior.isCorrect
                          ? 'border-emerald-400/35 bg-emerald-500/8 text-emerald-600/90 dark:text-emerald-400/80'
                          : 'border-rose-400/35 bg-rose-500/8 text-rose-600/90 dark:text-rose-400/80';
                      }
                    }

                    return (
                      <button
                        type="button"
                        key={q.id}
                        onClick={() => navigateToIndex(idx)}
                        className={`relative h-8 rounded-lg border text-xs font-mono font-semibold tabular-nums transition-[transform,background-color,border-color] duration-100 active:scale-95 hover:scale-[1.04] cursor-pointer ${toneClass} ${
                          isCurrent
                            ? 'ring-2 ring-[#4F46E5] dark:ring-indigo-400 ring-offset-1 ring-offset-white dark:ring-offset-[#14151D]'
                            : ''
                        } ${recentFlaggedId === q.id ? 'animate-flag-pulse' : ''}`}
                      >
                        <span className="relative z-10">{idx + 1}</span>
                        {isSaved && (
                          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-400 ring-1 ring-white dark:ring-[#14151D] z-10" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Question Card */}
      {!currentQuestion ? (
        <div className="p-12 rounded-2xl border border-zinc-200/85 dark:border-zinc-800 bg-white dark:bg-[#14151D] shadow-[0_4px_20px_rgba(30,27,94,0.04)] text-center space-y-3">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            No questions match the current filter.
          </p>
          <button
            onClick={() => {
              setSectionFilter('all');
              setStatusFilter('all');
              setCurrentIndex(0);
              setResumedNotice(null);
            }}
            className="px-4 py-2 text-xs font-semibold rounded-full bg-[#1E1B5E] text-white dark:bg-indigo-500 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          onTouchStart={(e) => {
            const target = e.target as HTMLElement | null;
            const ignore = Boolean(
              target?.closest('canvas, textarea, input, .katex-display, [data-no-swipe="true"]')
            );
            const t = e.touches[0];
            if (!t) return;
            touchStartRef.current = { x: t.clientX, y: t.clientY, ignore };
          }}
          onTouchEnd={(e) => {
            const start = touchStartRef.current;
            touchStartRef.current = null;
            if (!start || start.ignore) return;
            const t = e.changedTouches[0];
            if (!t) return;
            const dx = t.clientX - start.x;
            const dy = t.clientY - start.y;
            if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.6) {
              if (dx < 0 && safeIndex < filteredQuestions.length - 1) {
                navigateToIndex(safeIndex + 1);
              } else if (dx > 0 && safeIndex > 0) {
                navigateToIndex(safeIndex - 1);
              }
            }
          }}
          className="rounded-3xl border-2 border-b-[5px] border-zinc-200 border-b-zinc-300 dark:border-zinc-800 dark:border-b-zinc-950 bg-white dark:bg-[#14161D] p-5 sm:p-7 space-y-6 overflow-hidden"
        >
          <div
            key={currentQuestion.id}
            className={
              navDirection >= 0
                ? 'space-y-6 kyn-q-enter-next'
                : 'space-y-6 kyn-q-enter-prev'
            }
          >
              {/* Question Metadata & Colorful Vector Utility Pills */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-100 dark:border-zinc-800/80">
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="px-2.5 py-1 rounded-full bg-[#1E1B5E] dark:bg-indigo-500 text-white font-mono font-semibold tabular-nums">
                    Q.{safeIndex + 1} / {filteredQuestions.length}
                  </span>
                  {currentQuestion.section === 'module' ? (
                    currentChapter && (
                      <span className="px-2.5 py-1 rounded-full border border-zinc-200/90 dark:border-zinc-700 bg-[#F6F7FB] dark:bg-[#1B1D27] text-zinc-800 dark:text-zinc-200 font-semibold">
                        {currentChapter.shortTitle}
                      </span>
                    )
                  ) : (
                    <>
                      <span
                        className={`px-2.5 py-1 rounded-full border font-semibold ${sectionBadgeTone[currentQuestion.section]}`}
                      >
                        {SECTION_LABELS[currentQuestion.section]}
                      </span>
                      <span className="px-2 py-1 rounded-full bg-[#F6F7FB] dark:bg-[#1B1D27] text-zinc-500 dark:text-zinc-400 font-mono tabular-nums text-[11px]">
                        {currentQuestion.section === 'pyq'
                          ? `PYQ #${currentQuestion.number}`
                          : `Book Q.${currentQuestion.number}`}
                      </span>
                      {currentQuestion.section === 'pyq' && currentQuestion.ncertRef && (
                        <span className="px-2.5 py-1 rounded-full border font-mono font-semibold text-[11px] border-emerald-300/70 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                          {currentQuestion.ncertRef}
                        </span>
                      )}
                      {currentChapter && config.source !== 'chapter' && (
                        <span className="text-zinc-500 dark:text-zinc-400 font-medium pl-0.5">
                          · {SUBJECT_LABELS[currentChapter.subject ?? 'zoology']} Ch. {currentChapter.code}{' '}
                          {currentChapter.shortTitle}
                        </span>
                      )}
                    </>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onToggleBookmark(currentQuestion.id);
                      setRecentFlaggedId(currentQuestion.id);
                      window.setTimeout(() => setRecentFlaggedId(null), 420);
                    }}
                    title="Bookmark (B)"
                    className={`h-8 px-2.5 rounded-full border text-xs font-semibold transition-[transform,background-color,border-color,color] duration-150 active:scale-95 flex items-center gap-1.5 cursor-pointer ${
                      isBookmarked
                        ? 'border-amber-300/90 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300'
                        : 'border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#191B24] text-zinc-600 dark:text-zinc-300 hover:border-amber-300/80 hover:bg-amber-50/40'
                    }`}
                  >
                    <span
                      key={isBookmarked ? 'bm-on' : 'bm-off'}
                      className="inline-flex kyn-badge-pop"
                    >
                      <PracticeBookmarkIcon className="w-4 h-4" active={isBookmarked} />
                    </span>
                    <span className="hidden sm:inline">
                      {isBookmarked ? 'Saved' : 'Save'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onToggleMistake(currentQuestion.id);
                      setRecentFlaggedId(currentQuestion.id);
                      window.setTimeout(() => setRecentFlaggedId(null), 420);
                    }}
                    title="Mistake Notebook (M)"
                    className={`h-8 px-2.5 rounded-full border text-xs font-semibold transition-[transform,background-color,border-color,color] duration-150 active:scale-95 flex items-center gap-1.5 cursor-pointer ${
                      isInMistakes
                        ? 'border-rose-300/90 dark:border-rose-500/40 bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300'
                        : 'border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#191B24] text-zinc-600 dark:text-zinc-300 hover:border-rose-300/80 hover:bg-rose-50/40'
                    }`}
                  >
                    <span
                      key={isInMistakes ? 'ms-on' : 'ms-off'}
                      className="inline-flex kyn-badge-pop"
                    >
                      <PracticeMistakeIcon className="w-4 h-4" active={isInMistakes} />
                    </span>
                    <span className="hidden sm:inline">
                      {isInMistakes ? 'In Mistakes' : 'Mistake'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowNoteEditor((v) => !v)}
                    title={
                      hasSavedNoteOrBoard
                        ? 'Personal Note & Whiteboard (Saved)'
                        : 'Add Personal Note or Whiteboard Drawing'
                    }
                    className={`h-8 px-2.5 rounded-full border text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                      hasSavedNoteOrBoard
                        ? NEON_NOTE_BUTTON_ACTIVE_CLASS
                        : showNoteEditor
                        ? 'border-sky-300 dark:border-sky-500/40 bg-sky-50 dark:bg-sky-500/15 text-sky-800 dark:text-sky-200'
                        : 'border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#191B24] text-zinc-600 dark:text-zinc-300 hover:border-sky-300/80 hover:bg-sky-50/40'
                    }`}
                  >
                    <PracticeNotePadIcon
                      className="w-4 h-4"
                      active={hasSavedNoteOrBoard || showNoteEditor}
                    />
                    <span className="hidden sm:inline">
                      {hasSavedWhiteboard && hasSavedTextNote
                        ? 'Note + Board'
                        : hasSavedWhiteboard
                        ? 'Board'
                        : 'Note'}
                    </span>
                    {hasSavedNoteOrBoard && <span className={NEON_NOTE_DOT_CLASS} />}
                  </button>

                  {onReportQuestion && (
                    <button
                      type="button"
                      onClick={() => onReportQuestion(currentQuestion)}
                      title="Report Misprint / Suggest Correction"
                      className="h-8 px-2.5 rounded-full border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#191B24] text-zinc-600 dark:text-zinc-300 hover:border-amber-300 hover:bg-amber-50/40 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <PracticeReportIcon className="w-4 h-4" />
                      <span className="hidden md:inline">Report</span>
                    </button>
                  )}

                  {onAdminEditQuestion && (
                    <button
                      type="button"
                      onClick={() => onAdminEditQuestion(currentQuestion)}
                      title="Admin: Edit & Fix Question Live"
                      className="h-8 px-2.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Fix Live</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Question Prompt Body */}
              <div className="space-y-4">
                {currentQuestion.section === 'ar' &&
                currentQuestion.assertion &&
                currentQuestion.reason ? (
                  <div className="space-y-3 text-[15px] sm:text-[17px] leading-relaxed text-zinc-900 dark:text-zinc-100">
                    <div className="p-4 rounded-2xl bg-[#F4F5FF] dark:bg-indigo-950/25 border border-indigo-200/75 dark:border-indigo-500/25">
                      <div className="inline-flex items-center gap-1.5 mb-1.5">
                        <span className="w-5 h-5 rounded-full bg-[#4F46E5] text-white font-mono text-[11px] font-bold flex items-center justify-center">
                          A
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                          Assertion
                        </span>
                      </div>
                      <div>
                        <TextbookText text={currentQuestion.assertion} />
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#EFF9FF] dark:bg-sky-950/25 border border-sky-200/75 dark:border-sky-500/25">
                      <div className="inline-flex items-center gap-1.5 mb-1.5">
                        <span className="w-5 h-5 rounded-full bg-sky-600 text-white font-mono text-[11px] font-bold flex items-center justify-center">
                          R
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                          Reason
                        </span>
                      </div>
                      <div>
                        <TextbookText text={currentQuestion.reason} />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-[16px] sm:text-[18px] leading-relaxed font-medium text-zinc-900 dark:text-zinc-50 whitespace-pre-line">
                    <TextbookText text={currentQuestion.prompt} />
                  </div>
                )}

                {currentQuestion.diagramKey && (
                  <QuestionDiagram diagramKey={currentQuestion.diagramKey} />
                )}
              </div>

              {/* Answer Options */}
              <div
                className={
                  currentQuestion.section === 'liners' ||
                  currentQuestion.options.every((o) => o.includes('[[IMG:')) ||
                  (currentQuestion.section === 'module' &&
                    currentQuestion.options.every((o) => /^Option \(\d\)$/.test(o)))
                    ? 'grid grid-cols-2 gap-2.5 sm:gap-3'
                    : 'space-y-2.5'
                }
              >
                {currentQuestion.options.map((optText, idx) => {
                  const isStudy = config.mode === 'study';
                  const hasStudyAnswered = isStudy && studySelectedIndex !== undefined;
                  const isSelected = isStudy
                    ? studySelectedIndex === idx
                    : testSelectedIndex === idx;
                  const isCorrectOption = idx === currentQuestion.correctIndex;
                  const isEliminated =
                    !hasStudyAnswered &&
                    (eliminatedByQ[currentQuestion.id] ?? []).includes(idx);

                  let optionStyle =
                    'border-zinc-200 border-b-zinc-300 dark:border-zinc-700/90 dark:border-b-zinc-900 bg-white dark:bg-[#191C25] hover:border-sky-300 hover:bg-sky-50/50 dark:hover:border-sky-500/50 dark:hover:bg-sky-950/20 text-zinc-800 dark:text-zinc-100';

                  if (hasStudyAnswered) {
                    if (isCorrectOption) {
                      optionStyle =
                        'border-emerald-500 border-b-emerald-600 dark:border-emerald-400 dark:border-b-emerald-600 bg-emerald-50 dark:bg-emerald-950/35 text-emerald-950 dark:text-emerald-100';
                    } else if (isSelected && !isCorrectOption) {
                      optionStyle =
                        'border-rose-500 border-b-rose-600 dark:border-rose-400 dark:border-b-rose-600 bg-rose-50 dark:bg-rose-950/35 text-rose-950 dark:text-rose-100';
                    } else {
                      optionStyle =
                        'border-zinc-200/60 border-b-zinc-200/60 dark:border-zinc-800/50 dark:border-b-zinc-800/50 bg-zinc-50/40 dark:bg-transparent text-zinc-400 dark:text-zinc-500 opacity-75';
                    }
                  } else if (isSelected) {
                    optionStyle =
                      'border-sky-500 border-b-sky-600 dark:border-sky-400 dark:border-b-sky-600 bg-sky-50 dark:bg-sky-950/35 text-sky-950 dark:text-sky-100';
                  } else if (isEliminated) {
                    optionStyle =
                      'border-zinc-200/70 border-b-zinc-200/70 dark:border-zinc-800/60 bg-zinc-50/60 dark:bg-[#121215] text-zinc-400 dark:text-zinc-500 opacity-45';
                  }

                  return (
                    <div key={idx} className="relative group/opt">
                      <button
                        type="button"
                        onClick={() => handleSelectOption(idx)}
                        onContextMenu={(e) => {
                          if (hasStudyAnswered) return;
                          e.preventDefault();
                          toggleEliminateOption(currentQuestion.id, idx);
                        }}
                        disabled={hasStudyAnswered}
                        className={`w-full text-left px-4 py-3.5 pr-11 rounded-2xl border-2 border-b-[4px] transition-[transform,background-color,border-color,opacity] duration-150 ease-out flex items-start gap-3.5 ${optionStyle} ${
                          hasStudyAnswered && isSelected && isCorrectOption
                            ? 'kyn-opt-pop animate-correct-glow'
                            : hasStudyAnswered && isSelected && !isCorrectOption
                            ? 'kyn-opt-shake'
                            : ''
                        } ${
                          hasStudyAnswered
                            ? 'cursor-default'
                            : 'cursor-pointer active:translate-y-[2px] active:border-b-2'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-7 h-7 rounded-full border text-xs font-mono font-bold flex items-center justify-center shrink-0 transition-colors duration-150 ${
                            hasStudyAnswered && isCorrectOption
                              ? 'border-emerald-500 bg-emerald-500 text-white'
                              : hasStudyAnswered && isSelected && !isCorrectOption
                              ? 'border-rose-500 bg-rose-500 text-white'
                              : isSelected
                              ? 'border-[#1E1B5E] bg-[#1E1B5E] text-white dark:border-indigo-400 dark:bg-indigo-500'
                              : 'border-indigo-200/80 dark:border-zinc-700 bg-[#F4F5FF] dark:bg-[#222431] text-[#1E1B5E] dark:text-indigo-200'
                          }`}
                        >
                          {currentQuestion.section === 'liners'
                            ? idx === 0
                              ? 'T'
                              : 'F'
                            : OPTION_LETTERS[idx]}
                        </span>

                        <span
                          className={`flex-1 pt-0.5 text-sm sm:text-[15px] leading-relaxed whitespace-pre-line ${
                            isEliminated ? 'line-through decoration-zinc-500/80' : ''
                          }`}
                        >
                          <TextbookText text={optText} />
                        </span>

                        {hasStudyAnswered && isCorrectOption && (
                          <span className="shrink-0 mt-0.5 kyn-badge-pop">
                            <PracticeCorrectBadgeIcon className="w-5 h-5" />
                          </span>
                        )}
                        {hasStudyAnswered && isSelected && !isCorrectOption && (
                          <span className="shrink-0 mt-0.5 kyn-badge-pop">
                            <PracticeWrongBadgeIcon className="w-5 h-5" />
                          </span>
                        )}
                      </button>

                      {!hasStudyAnswered && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleEliminateOption(currentQuestion.id, idx);
                          }}
                          title={
                            isEliminated
                              ? 'Restore option'
                              : 'Eliminate option (or right-click)'
                          }
                          aria-label={isEliminated ? 'Restore option' : 'Eliminate option'}
                          className={`absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full border transition-all cursor-pointer ${
                            isEliminated
                              ? 'border-indigo-300 dark:border-indigo-500/40 bg-[#EEF0FA] dark:bg-indigo-500/20 text-[#1E1B5E] dark:text-indigo-200 opacity-100'
                              : 'border-transparent text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 opacity-60 sm:opacity-0 sm:group-hover/opt:opacity-100 focus:opacity-100'
                          }`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {config.mode === 'study' && studySelectedIndex === undefined && (
                <p className="text-[11px] text-zinc-400 dark:text-zinc-500 flex items-center justify-between gap-2">
                  <span>Tip: Right-click or tap − on an option to eliminate distractors.</span>
                  <span className="sm:hidden">Swipe left/right for next Q</span>
                </p>
              )}

              {/* Clear choice in Test mode */}
              {config.mode === 'test' && testSelectedIndex !== undefined && (
                <div className="flex justify-end">
                  <button
                    onClick={handleClearTestAnswer}
                    className="text-xs font-medium text-indigo-600 hover:text-[#1E1B5E] dark:text-indigo-400 dark:hover:text-indigo-200 cursor-pointer"
                  >
                    Clear selected response
                  </button>
                </div>
              )}

              {/* Real-Time Feedback & NCERT Explanation Panel (Study Mode — GPU-only reveal, zero layout thrash) */}
              {config.mode === 'study' && studySelectedIndex !== undefined && (
                <div className="kyn-panel-reveal">
                  <div
                    className={`p-5 rounded-3xl border-2 border-b-[4px] space-y-3.5 ${
                      studySelectedIndex === currentQuestion.correctIndex
                        ? 'border-emerald-300 border-b-emerald-400 dark:border-emerald-500/50 dark:border-b-emerald-600 bg-emerald-50 dark:bg-emerald-950/25'
                        : 'border-rose-300 border-b-rose-400 dark:border-rose-500/50 dark:border-b-rose-600 bg-rose-50 dark:bg-rose-950/25'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {studySelectedIndex === currentQuestion.correctIndex ? (
                          <>
                            <PracticeCorrectBadgeIcon className="w-5 h-5 shrink-0" />
                            <span className="text-sm font-bold text-emerald-800 dark:text-emerald-300">
                              Spot On!
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-mono text-xs font-bold">
                              +4 marks
                            </span>
                          </>
                        ) : (
                          <>
                            <PracticeWrongBadgeIcon className="w-5 h-5 shrink-0" />
                            <span className="text-sm font-bold text-rose-800 dark:text-rose-300">
                              Not Quite
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-300 font-mono text-xs font-bold">
                              -1 mark
                            </span>
                          </>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={handleRetryCurrent}
                        className="px-3 py-1 rounded-full bg-white/90 dark:bg-[#191B24] border border-zinc-200/80 dark:border-zinc-700 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-indigo-300 inline-flex items-center gap-1 transition-colors active:scale-95 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Try again</span>
                      </button>
                    </div>

                    {/* Explicit Correct Answer readout */}
                    <div className="px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-[#14151D]/90 border border-emerald-200/70 dark:border-emerald-500/25 text-sm text-zinc-900 dark:text-zinc-100">
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        Correct Answer:{' '}
                      </span>
                      <span>
                        {renderOptionLabelNode(currentQuestion, currentQuestion.correctIndex)}
                      </span>
                    </div>

                    {currentQuestion.ncertRef && currentQuestion.section !== 'module' && (
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 dark:bg-[#14151D] border border-indigo-200/70 dark:border-indigo-500/25 text-xs font-mono text-[#1E1B5E] dark:text-indigo-200">
                        <PracticeNcertBookIcon className="w-4 h-4 shrink-0" />
                        <span>NCERT Ref: {currentQuestion.ncertRef}</span>
                      </div>
                    )}

                    {currentQuestion.explanation ? (
                      <div className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 pt-0.5 whitespace-pre-line">
                        <span className="font-semibold text-[#1E1B5E] dark:text-indigo-200">
                          {currentQuestion.section === 'module' ? 'Solution: ' : 'NCERT Explanation: '}
                        </span>
                        <TextbookText
                          text={
                            currentQuestion.section === 'module'
                              ? currentQuestion.explanation.replace(
                                  /\s*·\s*Sahil Suggested Module\s*\([^)]*\)/gi,
                                  ''
                                )
                              : currentQuestion.explanation
                          }
                        />
                      </div>
                    ) : (
                      <div className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 pt-0.5">
                        <span className="font-semibold text-[#1E1B5E] dark:text-indigo-200">
                          Verified Answer Key:{' '}
                        </span>
                        <span>
                          Option ({String.fromCharCode(65 + currentQuestion.correctIndex)}) is correct.
                          Tap &ldquo;Ask Sahil AI&rdquo; below for a full step-by-step NCERT explanation.
                        </span>
                      </div>
                    )}

                    {studySelectedIndex !== currentQuestion.correctIndex && (
                      <div className="flex items-center gap-2 text-xs font-medium text-amber-800 dark:text-amber-300 pt-0.5">
                        <PracticeMistakeIcon className="w-4 h-4 shrink-0" active />
                        <span>Added to your Mistake Notebook for spaced review.</span>
                      </div>
                    )}
                    {studySelectedIndex === currentQuestion.correctIndex &&
                      mistakeEntry &&
                      mistakeEntry.status === 'mastered' && (
                        <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 pt-0.5">
                          Marked as Mastered in your Mistake Notebook after consecutive correct recalls.
                        </p>
                      )}
                    <div className="pt-1.5">
                      <SahilAiDoubtBox
                        question={currentQuestion}
                        selectedIndex={studySelectedIndex}
                        onRecordApiUsage={onRecordApiUsage}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Collapsible Personal Note & Whiteboard Studio (GPU reveal) */}
              {showNoteEditor && (
                <div className="kyn-panel-reveal">
                  <QuestionNoteStudio
                    questionId={currentQuestion.id}
                    noteValue={currentNote}
                    whiteboard={currentWhiteboard}
                    questionSummary={stripTextbookMarkup(
                      currentQuestion.section === 'ar' && currentQuestion.assertion
                        ? `A: ${currentQuestion.assertion} | R: ${currentQuestion.reason ?? ''}`
                        : currentQuestion.plainPrompt ?? currentQuestion.prompt
                    )}
                    onUpdateNote={onUpdateNote}
                    onUpdateWhiteboard={onUpdateWhiteboard}
                    onDone={() => setShowNoteEditor(false)}
                  />
                </div>
              )}
          </div>

          {/* Bottom Navigation Bar — always mounted outside animated card so rapid Previous/Next taps never stall */}
          <div className="pt-4 border-t-2 border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => navigateToIndex(safeIndex - 1)}
              disabled={safeIndex === 0}
              className="group h-11 px-4 text-xs sm:text-sm font-extrabold rounded-2xl border-2 border-b-[4px] border-zinc-200 border-b-zinc-300 dark:border-zinc-700 dark:border-b-zinc-900 bg-white dark:bg-[#1A1D27] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#232632] disabled:opacity-40 disabled:cursor-not-allowed transition-all active:translate-y-[2px] active:border-b-2 flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-0.5" />
              <span>Previous</span>
            </button>

            <span className="hidden md:inline text-[11px] font-bold font-mono text-zinc-400 dark:text-zinc-500">
              Keys: {currentQuestion.section === 'liners' ? 'T / F' : '1–4'} · ← / → move · B save · M mistake
            </span>

            <div className="flex items-center gap-2">
              {config.mode === 'test' && safeIndex < filteredQuestions.length - 1 && (
                <button
                  type="button"
                  onClick={() => handleSubmitTest(false)}
                  className="sm:hidden h-11 px-3.5 text-xs font-extrabold rounded-2xl border-2 border-b-[3px] border-sky-300 border-b-sky-400 dark:border-sky-500/40 bg-sky-50 dark:bg-sky-950/30 text-sky-800 dark:text-sky-200 active:translate-y-[1px] active:border-b-2 cursor-pointer"
                >
                  Submit ({testAnsweredCount}/{baseQuestions.length})
                </button>
              )}

              {config.mode === 'test' && safeIndex >= filteredQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => handleSubmitTest(false)}
                  className="h-11 px-5 text-xs sm:text-sm font-black uppercase tracking-wide rounded-2xl border-2 border-b-[4px] border-emerald-500 border-b-emerald-700 bg-emerald-500 hover:bg-emerald-400 text-white transition-all active:translate-y-[2px] active:border-b-2 flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Finish &amp; Submit Test</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => navigateToIndex(safeIndex + 1)}
                  disabled={safeIndex >= filteredQuestions.length - 1}
                  className="group h-11 px-6 text-xs sm:text-sm font-black uppercase tracking-wide rounded-2xl border-2 border-b-[4px] border-emerald-500 border-b-emerald-700 bg-emerald-500 hover:bg-emerald-400 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all active:translate-y-[2px] active:border-b-2 flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const PracticeSessionView = React.memo(PracticeSessionViewInner);
PracticeSessionView.displayName = 'PracticeSessionView';
