import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Flag,
  Grid,
  History,
  NotebookPen,
  Pencil,
  RotateCcw,
  Save,
  StickyNote,
  Volume2,
  VolumeX,
  X,
  XCircle,
} from 'lucide-react';
import { ALL_QUESTIONS, CHAPTER_BY_ID, QUESTION_BY_ID } from '../data';
import {
  Question,
  QuestionWhiteboard,
  SECTION_LABELS,
  SECTION_SHORT_LABELS,
  SUBJECT_LABELS,
  SectionType,
  StudySession,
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

export const PracticeSessionView: React.FC<PracticeSessionViewProps> = ({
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
}) => {
  // Snapshot initial question list for mistake/bookmark drills so items don't vanish mid-session
  const baseQuestions = useMemo(() => {
    void overrideVersion;
    const resolveFresh = (q: Question): Question => {
      const live = QUESTION_BY_ID[q.id] ?? q;
      return { ...live, options: [...live.options] };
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
    // Intentionally scoped to config.id and overrideVersion so active drills stay stable while immediately reflecting live question fixes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.id, overrideVersion]);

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
  const [elapsedSec, setElapsedSec] = useState(0);
  const lastReportedVisitRef = useRef<string | null>(null);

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
  const [reviewFilter, setReviewFilter] = useState<
    'all' | 'incorrect' | 'correct' | 'unattempted'
  >('all');
  const submitTimerRef = useRef<number | null>(null);
  const streakRef = useRef(createInitialStreakState());
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(() => loadSfxEnabled());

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
    setElapsedSec(0);
    setStudyAnswers({});
    setStudySessionSaved(false);
    setFloatingDelta(null);
    setFloatingKey(0);
    setTestAnswers({});
    setTestSubmitted(false);
    setCalculatingScore(false);
    setAutoSubmitted(false);
    setReviewFilter('all');
    setShowNoteEditor(false);
    lastReportedVisitRef.current = null;
    streakRef.current = createInitialStreakState();
    stopStreakSound();
  }, [config.id, initialSectionValue, initialResume.index, initialResume.resumed, initialResume.total]);

  // Timer tick (paused once test is submitted)
  useEffect(() => {
    if (config.mode === 'test' && testSubmitted) return;
    const timer = window.setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [config.mode, testSubmitted]);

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
        return progress.bookmarks.includes(q.id);
      }
      return true;
    });
  }, [
    baseQuestions,
    config.mode,
    sectionFilter,
    statusFilter,
    progress.attempts,
    progress.bookmarks,
    studyAnswers,
  ]);

  const safeIndex =
    filteredQuestions.length > 0
      ? Math.min(currentIndex, filteredQuestions.length - 1)
      : 0;
  const currentQuestion: Question | undefined = filteredQuestions[safeIndex];

  const navigateToIndex = (targetIdx: number, keepResumeBanner = false) => {
    if (filteredQuestions.length === 0) return;
    const clamped = Math.max(0, Math.min(filteredQuestions.length - 1, targetIdx));
    if (clamped === safeIndex) return;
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

  // Persist current study position locally and sync checkpoint across devices
  useEffect(() => {
    if (config.mode !== 'study' || config.source === 'custom') return;
    if (statusFilter !== 'all' || !currentQuestion) return;

    const cursorKey = makeResumeCursorKey(
      config.source,
      config.chapterId,
      sectionFilter
    );
    saveResumeCursor(resumeScopeKey, cursorKey, currentQuestion.id);

    if (config.source === 'chapter' && sectionFilter === 'all') {
      const visitSig = `${currentQuestion.chapterId}:${currentQuestion.id}`;
      if (lastReportedVisitRef.current !== visitSig) {
        lastReportedVisitRef.current = visitSig;
        onVisitQuestion?.(currentQuestion.chapterId, currentQuestion.id);
      }
    } else if (config.source === 'chapter') {
      // Keep the chapter-wide cursor synced too so reopening the chapter resumes cleanly
      const allKey = makeResumeCursorKey('chapter', config.chapterId, 'all');
      saveResumeCursor(resumeScopeKey, allKey, currentQuestion.id);
      const visitSig = `${currentQuestion.chapterId}:${currentQuestion.id}`;
      if (lastReportedVisitRef.current !== visitSig) {
        lastReportedVisitRef.current = visitSig;
        onVisitQuestion?.(currentQuestion.chapterId, currentQuestion.id);
      }
    }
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
    ? progress.bookmarks.includes(currentQuestion.id)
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
  const hasSavedWhiteboard = Boolean(
    currentWhiteboard && currentWhiteboard.strokes.length > 0
  );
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

    if (config.mode === 'study') {
      if (studySelectedIndex !== undefined) return; // lock until "Try Again" is clicked
      setStudyAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
      setStudySessionSaved(false);
      const isRight = optionIndex === currentQuestion.correctIndex;
      setFloatingDelta(isRight ? 4 : -1);
      setFloatingKey((k) => k + 1);
      if (sfxEnabled) {
        unlockStreakAudio();
      }
      const { next: nextStreak, sound } = evaluateStreakAnswer(
        streakRef.current,
        isRight
      );
      streakRef.current = nextStreak;
      if (sound && sfxEnabled) {
        playStreakSound(sound);
      }
      onRecordAttempt(currentQuestion, optionIndex);
    } else if (!testSubmitted && !calculatingScore) {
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
  };

  const handleClearTestAnswer = () => {
    if (!currentQuestion || testSubmitted) return;
    setTestAnswers((prev) => {
      const next = { ...prev };
      delete next[currentQuestion.id];
      return next;
    });
  };

  // Compute live Study session stats
  const studyStats = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    let incorrect = 0;
    for (const q of filteredQuestions) {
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
  }, [filteredQuestions, studyAnswers]);

  const handleSaveStudySession = () => {
    if (studyStats.attempted === 0 || studySessionSaved) return;
    const session: StudySession = {
      id: `study-${Date.now()}`,
      timestamp: new Date().toISOString(),
      chapterId: config.chapterId ?? config.source,
      chapterLabel: sessionTitle,
      mode: 'study',
      totalQuestions: filteredQuestions.length,
      attempted: studyStats.attempted,
      correct: studyStats.correct,
      incorrect: studyStats.incorrect,
      score: studyStats.score,
      maxScore: studyStats.attempted * 4,
      accuracy: studyStats.accuracy,
      durationSec: elapsedSec,
    };
    onSaveSession(session);
    setStudySessionSaved(true);
  };

  const handleSubmitTest = () => {
    if (testSubmitted || calculatingScore) return;
    let attempted = 0;
    let correct = 0;
    let incorrect = 0;
    const batchEntries: { question: Question; selectedIndex: number }[] = [];

    for (const q of filteredQuestions) {
      const ans = testAnswers[q.id];
      if (ans !== undefined) {
        attempted++;
        if (ans === q.correctIndex) correct++;
        else incorrect++;
        batchEntries.push({ question: q, selectedIndex: ans });
      }
    }

    if (batchEntries.length > 0) {
      if (onRecordBatchAttempts) {
        onRecordBatchAttempts(batchEntries);
      } else {
        for (const entry of batchEntries) {
          onRecordAttempt(entry.question, entry.selectedIndex);
        }
      }
    }

    const score = correct * 4 - incorrect;
    const maxScore = filteredQuestions.length * 4;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    const session: StudySession = {
      id: `test-${Date.now()}`,
      timestamp: new Date().toISOString(),
      chapterId: config.chapterId ?? config.source,
      chapterLabel: sessionTitle,
      mode: 'test',
      totalQuestions: filteredQuestions.length,
      attempted,
      correct,
      incorrect,
      score,
      maxScore,
      accuracy,
      durationSec: elapsedSec,
    };
    onSaveSession(session);
    setCalculatingScore(true);
    submitTimerRef.current = window.setTimeout(() => {
      setCalculatingScore(false);
      setTestSubmitted(true);
    }, 1050);
  };

  const hasTimeLimit =
    config.mode === 'test' &&
    typeof config.timeLimitSec === 'number' &&
    config.timeLimitSec > 0;
  const remainingSec = hasTimeLimit
    ? Math.max(0, (config.timeLimitSec as number) - elapsedSec)
    : null;

  // Auto-submit when a timed mock countdown reaches zero
  useEffect(() => {
    if (hasTimeLimit && !testSubmitted && remainingSec === 0) {
      setAutoSubmitted(true);
      handleSubmitTest();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasTimeLimit, testSubmitted, remainingSec]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (config.mode === 'test' && testSubmitted) return;
      if (!currentQuestion) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        navigateToIndex(safeIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        navigateToIndex(safeIndex - 1);
      } else if (e.key.toLowerCase() === 'b') {
        e.preventDefault();
        onToggleBookmark(currentQuestion.id);
      } else if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        onToggleMistake(currentQuestion.id);
      } else if (currentQuestion.section === 'liners') {
        if (e.key.toLowerCase() === 't' || e.key === '1') {
          e.preventDefault();
          handleSelectOption(0);
        } else if (e.key.toLowerCase() === 'f' || e.key === '2') {
          e.preventDefault();
          handleSelectOption(1);
        }
      } else {
        const idxMap: Record<string, number> = {
          '1': 0,
          '2': 1,
          '3': 2,
          '4': 3,
          a: 0,
          b: 1,
          c: 2,
          d: 3,
        };
        const keyLower = e.key.toLowerCase();
        // Avoid colliding 'b' with bookmark; use 1-4 for MCQs/AR
        if (['1', '2', '3', '4'].includes(keyLower)) {
          const idx = idxMap[keyLower];
          if (idx < currentQuestion.options.length) {
            e.preventDefault();
            handleSelectOption(idx);
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQuestion, safeIndex, filteredQuestions.length, config.mode, testSubmitted, studySelectedIndex]);

  // Brief "Calculating NEET Score..." transition screen before scorecard reveal
  if (config.mode === 'test' && calculatingScore) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.22, ease: MOTION_EASE }}
          className="p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-center space-y-5"
        >
          <div className="space-y-1.5">
            <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
              {sessionTitle}
            </p>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              Calculating NEET Score (+4 / -1)...
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Checking your responses against verified NCERT keys
            </p>
          </div>
          <div className="h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.98, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full origin-left bg-emerald-500 dark:bg-emerald-400 rounded-full"
            />
          </div>
        </motion.div>
      </div>
    );
  }

  // Test Results Summary Screen
  if (config.mode === 'test' && testSubmitted) {
    const total = filteredQuestions.length;
    const attempted = Object.keys(testAnswers).filter((id) =>
      filteredQuestions.some((q) => q.id === id)
    ).length;
    const correct = filteredQuestions.filter(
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

    const reviewQuestions = filteredQuestions.filter((q) => {
      const ans = testAnswers[q.id];
      if (reviewFilter === 'incorrect') return ans !== undefined && ans !== q.correctIndex;
      if (reviewFilter === 'correct') return ans === q.correctIndex;
      if (reviewFilter === 'unattempted') return ans === undefined;
      return true;
    });

    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={onExit}
            className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Overview</span>
          </button>

          <button
            onClick={() => {
              setTestAnswers({});
              setTestSubmitted(false);
              setCalculatingScore(false);
              setAutoSubmitted(false);
              setElapsedSec(0);
              setCurrentIndex(0);
            }}
            className="px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retake Test</span>
          </button>
        </div>

        {/* Summary Card with Animated NEET Score Gauge & 85%+ Confetti */}
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.28, ease: MOTION_EASE }}
          className="relative overflow-hidden p-6 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316]"
        >
          <ConfettiBurst active={highAccuracyMilestone} count={26} />
          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {autoSubmitted ? "Time's Up · Auto-Submitted" : 'Timed Test Completed'} ·{' '}
                {sessionTitle} · {formatDuration(elapsedSec)}
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                NEET Score:{' '}
                <AnimatedNumber
                  value={score}
                  duration={680}
                  format={(v) => (v >= 0 ? `+${v}` : String(v))}
                  className="font-mono"
                />{' '}
                <span className="text-base font-normal text-zinc-500 dark:text-zinc-400 font-mono tabular-nums">
                  / {maxScore}
                </span>
              </h1>
              {highAccuracyMilestone && (
                <p className="mt-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  Outstanding NCERT mastery — {accuracy}% accuracy achieved!
                </p>
              )}
            </div>

            {/* Circular Score Gauge */}
            <div className="relative w-24 h-24 shrink-0 self-start sm:self-center">
              <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r={gaugeRadius}
                  fill="none"
                  strokeWidth="7"
                  className="stroke-zinc-100 dark:stroke-zinc-800/90"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r={gaugeRadius}
                  fill="none"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={gaugeCircumference}
                  initial={{ strokeDashoffset: gaugeCircumference }}
                  animate={{ strokeDashoffset: gaugeDashOffset }}
                  transition={{ duration: 0.78, ease: MOTION_EASE }}
                  className={
                    accuracy >= 85
                      ? 'stroke-emerald-500 dark:stroke-emerald-400'
                      : accuracy >= 60
                      ? 'stroke-amber-500 dark:stroke-amber-400'
                      : 'stroke-red-500 dark:stroke-red-400'
                  }
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <AnimatedNumber
                  value={accuracy}
                  duration={620}
                  suffix="%"
                  className="text-base font-semibold font-mono text-zinc-900 dark:text-zinc-50 leading-none"
                />
                <span className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Accuracy
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-zinc-100 dark:border-zinc-800">
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Accuracy</p>
              <p className="mt-1 text-xl font-semibold font-mono tabular-nums text-zinc-900 dark:text-zinc-50">
                <AnimatedNumber value={accuracy} duration={560} suffix="%" />
              </p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Correct (+4)</p>
              <p className="mt-1 text-xl font-semibold font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
                <AnimatedNumber value={correct} duration={560} />
              </p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Incorrect (-1)</p>
              <p className="mt-1 text-xl font-semibold font-mono tabular-nums text-red-600 dark:text-red-400">
                <AnimatedNumber value={incorrect} duration={560} />
              </p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Skipped (0)</p>
              <p className="mt-1 text-xl font-semibold font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                <AnimatedNumber value={unattempted} duration={560} />
              </p>
            </div>
          </div>

          {incorrect > 0 && (
            <p className="mt-4 text-xs text-amber-600 dark:text-amber-400">
              All {incorrect} incorrect question{incorrect > 1 ? 's have' : ' has'} been saved to your Mistake Notebook for future revision.
            </p>
          )}
        </motion.div>

        {/* Review Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            Answer Key &amp; Review
          </h2>
          <div className="flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
            {(
              [
                ['all', `All (${total})`],
                ['incorrect', `Wrong (${incorrect})`],
                ['correct', `Right (${correct})`],
                ['unattempted', `Skipped (${unattempted})`],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                onClick={() => setReviewFilter(val)}
                className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  reviewFilter === val
                    ? 'text-zinc-900 dark:text-zinc-100'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {reviewFilter === val && (
                  <motion.span
                    layoutId="review-filter-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Question-by-question review list */}
        <div className="space-y-4">
          {reviewQuestions.map((q) => {
            const userAns = testAnswers[q.id];
            const isCorrect = userAns === q.correctIndex;
            const isSkipped = userAns === undefined;
            const bookmarked = progress.bookmarks.includes(q.id);
            const inMistakes = Boolean(
              progress.mistakes[q.id] && progress.mistakes[q.id].status !== 'mastered'
            );

            const reviewChapter = CHAPTER_BY_ID[q.chapterId];
            return (
              <div
                key={q.id}
                className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                    Q.{q.number} · {SECTION_SHORT_LABELS[q.section]}
                    {reviewChapter && config.source !== 'chapter'
                      ? ` · ${SUBJECT_LABELS[reviewChapter.subject ?? 'zoology']} Ch. ${reviewChapter.code}`
                      : ''}
                    {q.ncertRef ? ` · ${q.ncertRef}` : ''}
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-mono font-medium flex items-center gap-1 ${
                        isSkipped
                          ? 'text-zinc-500 dark:text-zinc-400'
                          : isCorrect
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {isSkipped ? (
                        'Skipped · 0'
                      ) : isCorrect ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Correct · +4
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" />
                          Incorrect · -1
                        </>
                      )}
                    </span>
                    <button
                      onClick={() => onToggleBookmark(q.id)}
                      title="Bookmark question"
                      className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
                        bookmarked
                          ? 'border-amber-500/40 text-amber-500 bg-amber-500/10'
                          : 'border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" fill={bookmarked ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      onClick={() => onToggleMistake(q.id)}
                      title="Save to Mistake Notebook"
                      className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
                        inMistakes
                          ? 'border-amber-500/40 text-amber-500 bg-amber-500/10'
                          : 'border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'
                      }`}
                    >
                      <NotebookPen className="w-3.5 h-3.5" />
                    </button>
                    {onReportQuestion && (
                      <button
                        type="button"
                        onClick={() => onReportQuestion(q)}
                        title="Report Misprint / Suggest Correction"
                        className="p-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-amber-600 dark:hover:text-amber-400 hover:border-amber-500/40 transition-colors cursor-pointer"
                      >
                        <Flag className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {onAdminEditQuestion && (
                      <button
                        type="button"
                        onClick={() => onAdminEditQuestion(q)}
                        title="Admin: Edit & Fix Question Live"
                        className="p-1.5 rounded-md border border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 transition-colors cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {q.section === 'ar' && q.assertion && q.reason ? (
                  <div className="space-y-1.5 text-sm leading-relaxed text-zinc-900 dark:text-zinc-100">
                    <p>
                      <span className="font-semibold text-zinc-500 dark:text-zinc-400 mr-1.5">
                        Assertion (A):
                      </span>
                      <TextbookText text={q.assertion} />
                    </p>
                    <p>
                      <span className="font-semibold text-zinc-500 dark:text-zinc-400 mr-1.5">
                        Reason (R):
                      </span>
                      <TextbookText text={q.reason} />
                    </p>
                  </div>
                ) : (
                  <div className="text-sm leading-relaxed text-zinc-900 dark:text-zinc-100 whitespace-pre-line">
                    <TextbookText text={q.prompt} />
                  </div>
                )}

                {q.diagramKey && <QuestionDiagram diagramKey={q.diagramKey} />}

                <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800/80 space-y-1.5 text-xs">
                  {!isSkipped && !isCorrect && (
                    <div className="text-red-600 dark:text-red-400">
                      <span className="font-medium">Your Answer:</span>{' '}
                      {renderOptionLabelNode(q, userAns)}
                    </div>
                  )}
                  <div className="text-emerald-600 dark:text-emerald-400">
                    <span className="font-medium">Correct Answer:</span>{' '}
                    {renderOptionLabelNode(q, q.correctIndex)}
                  </div>
                  {q.explanation && (
                    <div className="text-zinc-600 dark:text-zinc-400 leading-relaxed pt-1">
                      <span className="font-medium text-zinc-700 dark:text-zinc-300">
                        NCERT Explanation:
                      </span>{' '}
                      <TextbookText text={q.explanation} />
                    </div>
                  )}
                  <div className="pt-2">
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
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Practice Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onExit}
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] transition-colors shrink-0 cursor-pointer"
            title="Exit practice"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
              {config.mode === 'test'
                ? hasTimeLimit && config.timeLimitSec
                  ? `Timed Mock (+4 / -1) · ${Math.max(1, Math.round(config.timeLimitSec / 60))}m limit`
                  : 'Timed Test Mode (+4 / -1)'
                : 'Study Mode · Real-time Feedback'}
            </p>
            <h1 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-zinc-50 truncate">
              {sessionTitle}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Timer */}
          <div
            className={`px-3 py-1.5 rounded-lg border font-mono text-xs tabular-nums flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
              hasTimeLimit && remainingSec !== null && remainingSec <= 30
                ? 'border-red-500/50 bg-red-500/10 text-red-600 dark:text-red-400'
                : hasTimeLimit && remainingSec !== null && remainingSec <= 120
                ? 'border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400'
                : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300'
            }`}
          >
            <Clock
              className={`w-3.5 h-3.5 ${
                hasTimeLimit && remainingSec !== null && remainingSec <= 30
                  ? 'text-red-500'
                  : hasTimeLimit && remainingSec !== null && remainingSec <= 120
                  ? 'text-amber-500'
                  : 'text-zinc-400'
              }`}
            />
            <span>
              {hasTimeLimit && remainingSec !== null
                ? `${formatDuration(remainingSec)} left`
                : formatDuration(elapsedSec)}
            </span>
          </div>

          {/* Mode switch */}
          <div className="hidden sm:flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
            {(
              [
                ['study', 'Study'],
                ['test', 'Test'],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                onClick={() => onSwitchMode(m)}
                className={`relative px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  config.mode === m
                    ? 'text-zinc-900 dark:text-zinc-100'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {config.mode === m && (
                  <motion.span
                    layoutId="practice-mode-indicator"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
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
              className={`p-1.5 rounded-lg border transition-colors shrink-0 cursor-pointer ${
                sfxEnabled
                  ? 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F]'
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

          {/* Palette Toggle */}
          <button
            onClick={() => setShowPalette((v) => !v)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
              showPalette
                ? 'border-zinc-400 dark:border-zinc-600 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'
                : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F]'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>Palette</span>
          </button>

          {config.mode === 'test' ? (
            <button
              onClick={handleSubmitTest}
              className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Submit Test (
              {filteredQuestions.filter((q) => testAnswers[q.id] !== undefined).length}/
              {filteredQuestions.length})
            </button>
          ) : (
            studyStats.attempted > 0 && (
              <button
                onClick={handleSaveStudySession}
                disabled={studySessionSaved}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                  studySessionSaved
                    ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 cursor-default'
                    : 'bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200'
                }`}
              >
                <Save className="w-3.5 h-3.5" />
                <span>{studySessionSaved ? 'Session Logged' : 'Log Session'}</span>
              </button>
            )
          )}
        </div>
      </div>

      {/* Filter Row & Live Session Stats */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Section tabs */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
            {(
              [
                ['all', 'All'],
                ['liners', 'Liners'],
                ['ar', 'A/R'],
                ['mcq', 'MCQs'],
                ['pyq', 'PYQs'],
              ] as const
            ).map(([sec, label]) => (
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
                className={`relative px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  sectionFilter === sec
                    ? 'text-zinc-900 dark:text-zinc-100'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {sectionFilter === sec && (
                  <motion.span
                    layoutId="practice-section-indicator"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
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
              className="px-2.5 py-1.5 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300 focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="unattempted">Unattempted Only</option>
              <option value="wrong">Previously Wrong</option>
              <option value="bookmarked">Bookmarked</option>
            </select>
          )}
        </div>

        {/* Live Session Telemetry Strip (unboxed tabular text) */}
        <div className="relative flex items-center gap-4 text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
          {config.mode === 'study' ? (
            <>
              <span>
                Session: <strong className="text-zinc-800 dark:text-zinc-200">{studyStats.correct}</strong> right ·{' '}
                <strong className="text-zinc-800 dark:text-zinc-200">{studyStats.incorrect}</strong> wrong
              </span>
              <span className="relative inline-flex items-center gap-1">
                <span>Score:</span>
                <strong
                  className={
                    studyStats.score >= 0
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-red-500'
                  }
                >
                  {studyStats.score >= 0 ? `+${studyStats.score}` : studyStats.score}
                </strong>
                <FloatingScoreChip
                  delta={floatingDelta}
                  triggerKey={floatingKey}
                  className="absolute -top-5 right-0"
                />
              </span>
            </>
          ) : (
            <span>
              Answered:{' '}
              <strong className="text-zinc-800 dark:text-zinc-200">
                {filteredQuestions.filter((q) => testAnswers[q.id] !== undefined).length} /{' '}
                {filteredQuestions.length}
              </strong>
            </span>
          )}
        </div>
      </div>

      {/* Live Deck Position Progress Bar (compositor-only scaleX) */}
      {filteredQuestions.length > 0 && (
        <div className="h-1 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800/90 overflow-hidden">
          <motion.div
            initial={false}
            animate={{
              scaleX: Math.min(1, (safeIndex + 1) / filteredQuestions.length),
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="h-full w-full origin-left bg-zinc-900 dark:bg-zinc-100"
          />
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
            className="px-4 py-2.5 rounded-xl border border-emerald-500/25 dark:border-emerald-500/25 bg-emerald-50/70 dark:bg-emerald-950/25 flex flex-wrap items-center justify-between gap-2.5"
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
                className="px-2.5 py-1 text-xs font-medium rounded-md border border-emerald-500/30 bg-white/80 dark:bg-zinc-900/70 text-emerald-800 dark:text-emerald-200 hover:bg-white dark:hover:bg-zinc-800 transition-colors cursor-pointer inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Start from Q1</span>
              </button>
              <button
                type="button"
                onClick={() => setResumedNotice(null)}
                aria-label="Dismiss resume notice"
                className="p-1 rounded-md text-emerald-700/70 dark:text-emerald-300/70 hover:text-emerald-900 dark:hover:text-emerald-100 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Collapsible Question Palette */}
      <AnimatePresence initial={false}>
        {showPalette && filteredQuestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="font-medium text-zinc-700 dark:text-zinc-300">
                  Question Navigator ({filteredQuestions.length} questions)
                </span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    Correct
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500" />
                    Wrong
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-zinc-400" />
                    Unattempted
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-8 sm:grid-cols-12 md:grid-cols-15 gap-1.5 max-h-48 overflow-y-auto pr-1">
                {filteredQuestions.map((q, idx) => {
                  const isCurrent = idx === safeIndex;
                  const isSaved = progress.bookmarks.includes(q.id);
                  let toneClass =
                    'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-900';

                  if (config.mode === 'test') {
                    if (testAnswers[q.id] !== undefined) {
                      toneClass =
                        'border-zinc-500 dark:border-zinc-500 bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950';
                    }
                  } else {
                    const sessAns = studyAnswers[q.id];
                    const prior = progress.attempts[q.id];
                    if (sessAns !== undefined) {
                      toneClass =
                        sessAns === q.correctIndex
                          ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'border-red-500/40 bg-red-500/15 text-red-700 dark:text-red-300';
                    } else if (prior) {
                      toneClass = prior.isCorrect
                        ? 'border-emerald-500/25 bg-emerald-500/5 text-emerald-600/80 dark:text-emerald-400/80'
                        : 'border-red-500/25 bg-red-500/5 text-red-600/80 dark:text-red-400/80';
                    }
                  }

                  return (
                    <motion.button
                      key={q.id}
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => navigateToIndex(idx)}
                      className={`relative h-8 rounded-md border text-xs font-mono tabular-nums transition-colors duration-200 cursor-pointer ${toneClass} ${
                        recentFlaggedId === q.id ? 'animate-flag-pulse' : ''
                      }`}
                    >
                      {isCurrent && (
                        <motion.span
                          layoutId="palette-active-ring"
                          transition={{ type: 'spring', stiffness: 480, damping: 32 }}
                          className="pointer-events-none absolute -inset-[2px] rounded-[7px] ring-2 ring-zinc-900 dark:ring-zinc-100"
                        />
                      )}
                      <span className="relative z-10">{idx + 1}</span>
                      {isSaved && (
                        <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-amber-500 z-10" />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Question Card */}
      {!currentQuestion ? (
        <div className="p-12 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-center space-y-3">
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
            className="px-4 py-2 text-xs font-medium rounded-lg bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] p-6 sm:p-8 space-y-6 overflow-hidden">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: navDirection * 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
          {/* Question Metadata & Utility Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                Question {safeIndex + 1} of {filteredQuestions.length}
              </span>
              <span>·</span>
              <span>{SECTION_LABELS[currentQuestion.section]}</span>
              <span>·</span>
              <span>
                {currentQuestion.section === 'pyq'
                  ? `PYQ #${currentQuestion.number}`
                  : `Book Q.${currentQuestion.number}`}
              </span>
              {currentQuestion.section === 'pyq' && currentQuestion.ncertRef && (
                <>
                  <span>·</span>
                  <span className="px-2 py-0.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-medium">
                    {currentQuestion.ncertRef}
                  </span>
                </>
              )}
              {currentChapter && config.source !== 'chapter' && (
                <>
                  <span>·</span>
                  <span>
                    {SUBJECT_LABELS[currentChapter.subject ?? 'zoology']} · Ch. {currentChapter.code} {currentChapter.shortTitle}
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-2">
              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={() => {
                  onToggleBookmark(currentQuestion.id);
                  setRecentFlaggedId(currentQuestion.id);
                  window.setTimeout(() => setRecentFlaggedId(null), 420);
                }}
                title="Bookmark (B)"
                className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
                  isBookmarked
                    ? 'border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400'
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                <motion.span
                  key={isBookmarked ? 'bm-on' : 'bm-off'}
                  initial={{ scale: 0.72, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 520, damping: 20 }}
                  className="inline-flex"
                >
                  <Bookmark
                    className="w-3.5 h-3.5"
                    fill={isBookmarked ? 'currentColor' : 'none'}
                  />
                </motion.span>
                <span className="hidden sm:inline">
                  {isBookmarked ? 'Bookmarked' : 'Bookmark'}
                </span>
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={() => {
                  onToggleMistake(currentQuestion.id);
                  setRecentFlaggedId(currentQuestion.id);
                  window.setTimeout(() => setRecentFlaggedId(null), 420);
                }}
                title="Mistake Notebook (M)"
                className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
                  isInMistakes
                    ? 'border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400'
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                <motion.span
                  key={isInMistakes ? 'ms-on' : 'ms-off'}
                  initial={{ scale: 0.72 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 520, damping: 20 }}
                  className="inline-flex"
                >
                  <NotebookPen className="w-3.5 h-3.5" />
                </motion.span>
                <span className="hidden sm:inline">
                  {isInMistakes ? 'In Mistakes' : 'Flag Difficult'}
                </span>
              </motion.button>

              <button
                type="button"
                onClick={() => setShowNoteEditor((v) => !v)}
                title={
                  hasSavedNoteOrBoard
                    ? 'Personal Note & Whiteboard (Saved)'
                    : 'Add Personal Note or Whiteboard Drawing'
                }
                className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  hasSavedNoteOrBoard
                    ? NEON_NOTE_BUTTON_ACTIVE_CLASS
                    : showNoteEditor
                    ? 'border-zinc-400 dark:border-zinc-600 text-zinc-900 dark:text-zinc-100 bg-zinc-50 dark:bg-zinc-800/70'
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                <StickyNote className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {hasSavedWhiteboard && hasSavedTextNote
                    ? 'Note + Board'
                    : hasSavedWhiteboard
                    ? 'Whiteboard'
                    : 'Note'}
                </span>
                {hasSavedNoteOrBoard && <span className={NEON_NOTE_DOT_CLASS} />}
              </button>

              {onReportQuestion && (
                <button
                  type="button"
                  onClick={() => onReportQuestion(currentQuestion)}
                  title="Report Misprint / Suggest Correction"
                  className="px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-amber-600 dark:hover:text-amber-400 hover:border-amber-500/40 text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Report</span>
                </button>
              )}

              {onAdminEditQuestion && (
                <button
                  type="button"
                  onClick={() => onAdminEditQuestion(currentQuestion)}
                  title="Admin: Edit & Fix Question Live"
                  className="px-2.5 py-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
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
              <div className="space-y-3.5 text-base sm:text-[17px] leading-relaxed text-zinc-900 dark:text-zinc-100">
                <div className="p-4 rounded-lg bg-zinc-50 dark:bg-[#19191D] border border-zinc-200/70 dark:border-zinc-800/80">
                  <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1">
                    Assertion (A)
                  </p>
                  <div>
                    <TextbookText text={currentQuestion.assertion} />
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-zinc-50 dark:bg-[#19191D] border border-zinc-200/70 dark:border-zinc-800/80">
                  <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1">
                    Reason (R)
                  </p>
                  <div>
                    <TextbookText text={currentQuestion.reason} />
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-base sm:text-[18px] leading-relaxed font-normal text-zinc-900 dark:text-zinc-100 whitespace-pre-line">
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
              currentQuestion.options.every((o) => o.includes('[[IMG:'))
                ? 'grid grid-cols-1 sm:grid-cols-2 gap-3'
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

              let optionStyle =
                'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#16161A] hover:border-zinc-400 dark:hover:border-zinc-600 text-zinc-800 dark:text-zinc-200';

              if (hasStudyAnswered) {
                if (isCorrectOption) {
                  optionStyle =
                    'border-emerald-500/60 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200';
                } else if (isSelected && !isCorrectOption) {
                  optionStyle =
                    'border-red-500/60 bg-red-500/10 text-red-900 dark:text-red-200';
                } else {
                  optionStyle =
                    'border-zinc-200/60 dark:border-zinc-800/50 bg-transparent text-zinc-400 dark:text-zinc-500 opacity-75';
                }
              } else if (isSelected) {
                optionStyle =
                  'border-zinc-900 dark:border-zinc-100 bg-zinc-900/5 dark:bg-zinc-100/10 text-zinc-950 dark:text-zinc-50';
              }

              return (
                <motion.button
                  key={idx}
                  whileHover={hasStudyAnswered ? undefined : { x: 2 }}
                  whileTap={hasStudyAnswered ? undefined : { scale: 0.992 }}
                  animate={
                    hasStudyAnswered && isSelected && !isCorrectOption
                      ? { x: [0, -5, 5, -3, 3, 0], scale: 1 }
                      : hasStudyAnswered && isSelected && isCorrectOption
                      ? { x: 0, scale: [1, 1.015, 1] }
                      : { x: 0, scale: 1 }
                  }
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => handleSelectOption(idx)}
                  disabled={hasStudyAnswered}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border transition-colors flex items-start gap-3.5 ${optionStyle} ${
                    hasStudyAnswered && isSelected && isCorrectOption
                      ? 'animate-correct-glow'
                      : hasStudyAnswered && isSelected && !isCorrectOption
                      ? 'animate-wrong-shake'
                      : ''
                  } ${
                    hasStudyAnswered ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <span
                    className={`mt-0.5 w-6 h-6 rounded-md border text-xs font-mono font-medium flex items-center justify-center shrink-0 ${
                      hasStudyAnswered && isCorrectOption
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : hasStudyAnswered && isSelected && !isCorrectOption
                        ? 'border-red-500 bg-red-500 text-white'
                        : isSelected
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                        : 'border-zinc-300 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    {currentQuestion.section === 'liners'
                      ? idx === 0
                        ? 'T'
                        : 'F'
                      : OPTION_LETTERS[idx]}
                  </span>

                  <span className="flex-1 text-sm sm:text-[15px] leading-relaxed whitespace-pre-line">
                    <TextbookText text={optText} />
                  </span>

                  {hasStudyAnswered && isCorrectOption && (
                    <motion.span
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    </motion.span>
                  )}
                  {hasStudyAnswered && isSelected && !isCorrectOption && (
                    <motion.span
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                    >
                      <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    </motion.span>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Clear choice in Test mode */}
          {config.mode === 'test' && testSelectedIndex !== undefined && (
            <div className="flex justify-end">
              <button
                onClick={handleClearTestAnswer}
                className="text-xs text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 cursor-pointer"
              >
                Clear selected response
              </button>
            </div>
          )}

          {/* Real-Time Feedback Panel (Study Mode) */}
          <AnimatePresence initial={false}>
            {config.mode === 'study' && studySelectedIndex !== undefined && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: 6 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: 4 }}
                transition={{ duration: 0.24, ease: MOTION_EASE }}
                className="overflow-hidden"
              >
              <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-[#18181C] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {studySelectedIndex === currentQuestion.correctIndex ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                          Correct · +4 marks
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-red-500" />
                        <span className="text-sm font-semibold text-red-700 dark:text-red-400">
                          Incorrect · -1 mark
                        </span>
                      </>
                    )}
                  </div>

                  <button
                    onClick={handleRetryCurrent}
                    className="text-xs text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Try again</span>
                  </button>
                </div>

                {/* Explicit Correct Answer readout */}
                <div className="text-sm text-zinc-900 dark:text-zinc-100">
                  <span className="font-medium text-emerald-700 dark:text-emerald-400">
                    Correct Answer:{' '}
                  </span>
                  <span>{renderOptionLabelNode(currentQuestion, currentQuestion.correctIndex)}</span>
                </div>

                {currentQuestion.ncertRef && (
                  <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-600 dark:text-zinc-400">
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>Reference: {currentQuestion.ncertRef}</span>
                  </div>
                )}

                {currentQuestion.explanation && (
                  <div className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 pt-1 whitespace-pre-line">
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">
                      NCERT Explanation:{' '}
                    </span>
                    <TextbookText text={currentQuestion.explanation} />
                  </div>
                )}

                {studySelectedIndex !== currentQuestion.correctIndex && (
                  <p className="text-xs text-amber-600 dark:text-amber-400 pt-1">
                    Added to your Mistake Notebook for spaced review.
                  </p>
                )}
                {studySelectedIndex === currentQuestion.correctIndex &&
                  mistakeEntry &&
                  mistakeEntry.status === 'mastered' && (
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 pt-1">
                      Marked as Mastered in your Mistake Notebook after consecutive correct recalls.
                    </p>
                  )}
                <div className="pt-2">
                  <SahilAiDoubtBox
                    question={currentQuestion}
                    selectedIndex={studySelectedIndex}
                    onRecordApiUsage={onRecordApiUsage}
                  />
                </div>
              </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Collapsible Personal Note & Whiteboard Studio */}
          <AnimatePresence initial={false}>
            {showNoteEditor && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <QuestionNoteStudio
                  questionId={currentQuestion.id}
                  noteValue={currentNote}
                  whiteboard={currentWhiteboard}
                  questionSummary={stripTextbookMarkup(
                    currentQuestion.section === 'ar' && currentQuestion.assertion
                      ? `A: ${currentQuestion.assertion} | R: ${currentQuestion.reason ?? ''}`
                      : currentQuestion.prompt
                  )}
                  onUpdateNote={onUpdateNote}
                  onUpdateWhiteboard={onUpdateWhiteboard}
                  onDone={() => setShowNoteEditor(false)}
                />
              </motion.div>
            )}
          </AnimatePresence>

          </motion.div>

          {/* Bottom Navigation Bar — always mounted outside animated card so rapid Previous/Next taps never stall */}
          <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-3">
            <motion.button
              type="button"
              whileTap={safeIndex === 0 ? undefined : { scale: 0.97 }}
              onClick={() => navigateToIndex(safeIndex - 1)}
              disabled={safeIndex === 0}
              className="group px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-0.5" />
              <span>Previous</span>
            </motion.button>

            <span className="hidden md:inline text-[11px] font-mono text-zinc-400 dark:text-zinc-500">
              Keys: {currentQuestion.section === 'liners' ? 'T / F' : '1–4'} answer · ← / → move · B bookmark · M mistake
            </span>

            <motion.button
              type="button"
              whileTap={
                safeIndex >= filteredQuestions.length - 1
                  ? undefined
                  : { scale: 0.97 }
              }
              onClick={() => navigateToIndex(safeIndex + 1)}
              disabled={safeIndex >= filteredQuestions.length - 1}
              className="group px-4 py-2 text-xs sm:text-sm font-medium rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </motion.button>
          </div>
        </div>
      )}
    </div>
  );
};
