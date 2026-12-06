import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { User } from 'firebase/auth';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  Eye,
  FileCheck2,
  FileText,
  Flame,
  History,
  NotebookPen,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Target,
  Zap,
} from 'lucide-react';
import {
  ALL_QUESTIONS,
  BOTANY_CHAPTERS,
  CHAPTERS,
  CHAPTER_BY_ID,
  CHEMISTRY_CHAPTERS,
  PHYSICS_CHAPTERS,
  ZOOLOGY_CHAPTERS,
} from '../data';
import {
  ChapterMeta,
  ClassLevel,
  Question,
  SECTION_SHORT_LABELS,
  SUBJECT_LABELS,
  SectionType,
  SubjectId,
  UserProgressState,
} from '../types/ncert';
import {
  ResumeCursorEntry,
  formatDuration,
  formatShortDate,
  getChapterResumePreview,
} from '../utils/storage';
import { DashboardRevisionWidgets } from './DashboardRevisionWidgets';
import { StudyGoalAndHeatmap } from './StudyGoalAndHeatmap';
import { AnimatedNumber, MOTION_EASE } from './MotionPrimitives';

interface DashboardViewProps {
  progress: UserProgressState;
  resumeCursors: Record<string, ResumeCursorEntry>;
  isAdmin?: boolean;
  authUser?: User | null;
  onStartChapter: (
    chapterId: string,
    mode: 'study' | 'test',
    section?: SectionType | 'all',
    options?: { startFromBeginning?: boolean; resumeQuestionId?: string }
  ) => void;
  onStartMistakeDrill: () => void;
  onOpenView: (
    view:
      | 'chapters'
      | 'notes'
      | 'revision'
      | 'tap-reveal'
      | 'analysis'
      | 'pyq'
      | 'builder'
      | 'mistakes'
      | 'bookmarks'
  ) => void;
  onOpenRevisionHub?: (tab: 'flashcards' | 'blitz') => void;
  onRecordAttempt?: (question: Question, selectedIndex: number) => void;
  onUpdateDailyGoal: (goal: number) => void;
  onNotify?: (message: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = React.memo<DashboardViewProps>(
  ({
    progress,
    resumeCursors,
    onStartChapter,
    onStartMistakeDrill,
    onOpenView,
    onOpenRevisionHub,
    onUpdateDailyGoal,
  }) => {
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
  const [classFilter, setClassFilter] = useState<'all' | ClassLevel>('all');

  // Exact calendar countdown to NEET UG (2 May)
  const neetCountdown = useMemo(() => {
    const now = new Date();
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let targetYear = now.getFullYear();
    let targetDate = new Date(targetYear, 4, 2); // May = month index 4, day = 2
    if (todayMidnight.getTime() > targetDate.getTime()) {
      targetYear += 1;
      targetDate = new Date(targetYear, 4, 2);
    }
    const msPerDay = 24 * 60 * 60 * 1000;
    const daysLeft = Math.round(
      (targetDate.getTime() - todayMidnight.getTime()) / msPerDay
    );
    const weeksLeft = Math.floor(daysLeft / 7);
    const extraDays = daysLeft % 7;
    return { daysLeft, weeksLeft, extraDays, targetYear };
  }, []);

  const stats = useMemo(() => {
    const attemptList = Object.values(progress.attempts);
    const totalAttempted = attemptList.length;
    const totalCorrect = attemptList.filter((a) => a.isCorrect).length;
    const totalIncorrect = totalAttempted - totalCorrect;
    const accuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;
    const netScore = totalCorrect * 4 - totalIncorrect;
    const activeMistakes = Object.values(progress.mistakes).filter(
      (m) => m.status !== 'mastered'
    ).length;
    const masteredMistakes = Object.values(progress.mistakes).filter(
      (m) => m.status === 'mastered'
    ).length;

    // Calculate consecutive daily study streak
    const activeDates = Object.keys(progress.dailyActivity)
      .filter((d) => progress.dailyActivity[d].attempted > 0)
      .sort()
      .reverse();
    let streak = 0;
    if (activeDates.length > 0) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      for (let i = 0; i < 365; i++) {
        const check = new Date(today);
        check.setDate(today.getDate() - i);
        const key = `${check.getFullYear()}-${String(check.getMonth() + 1).padStart(2, '0')}-${String(check.getDate()).padStart(2, '0')}`;
        if (progress.dailyActivity[key]?.attempted > 0) {
          streak++;
        } else if (i > 0) {
          break;
        }
      }
    }

    return {
      totalQuestions: ALL_QUESTIONS.length,
      totalAttempted,
      totalCorrect,
      totalIncorrect,
      accuracy,
      netScore,
      activeMistakes,
      masteredMistakes,
      bookmarksCount: progress.bookmarks.length,
      activeDays: activeDates.length,
      streak,
    };
  }, [progress]);

  const sectionStats = useMemo(() => {
    const sections: SectionType[] = ['liners', 'ar', 'mcq', 'pyq'];
    return sections.map((sec) => {
      const secQs = ALL_QUESTIONS.filter((q) => q.section === sec);
      const secAttempts = secQs
        .map((q) => progress.attempts[q.id])
        .filter(Boolean);
      const correct = secAttempts.filter((a) => a.isCorrect).length;
      const attempted = secAttempts.length;
      const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
      return {
        section: sec,
        label: SECTION_SHORT_LABELS[sec],
        total: secQs.length,
        attempted,
        correct,
        accuracy,
      };
    });
  }, [progress.attempts]);

  const chapterRows = useMemo(() => {
    return CHAPTERS.map((ch: ChapterMeta) => {
      const attemptedQs = ch.questions.filter((q) => Boolean(progress.attempts[q.id]));
      const correctQs = attemptedQs.filter((q) => progress.attempts[q.id]?.isCorrect);
      const attempted = attemptedQs.length;
      const correct = correctQs.length;
      const incorrect = attempted - correct;
      const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
      const score = correct * 4 - incorrect;
      const mistakeCount = ch.questions.filter(
        (q) => progress.mistakes[q.id] && progress.mistakes[q.id].status !== 'mastered'
      ).length;
      const completion = Math.round((attempted / ch.questions.length) * 100);
      const resumePreview = getChapterResumePreview(ch, progress, resumeCursors, 'all');
      return {
        chapter: ch,
        attempted,
        total: ch.questions.length,
        correct,
        incorrect,
        accuracy,
        score,
        mistakeCount,
        completion,
        resumePreview,
      };
    });
  }, [progress, resumeCursors]);

  const resumeTarget = useMemo(() => {
    let targetChapter: ChapterMeta | undefined =
      progress.lastVisitedChapterId && CHAPTER_BY_ID[progress.lastVisitedChapterId]
        ? CHAPTER_BY_ID[progress.lastVisitedChapterId]
        : undefined;

    if (!targetChapter) {
      let latestTs = '';
      let latestChapterId = '';
      for (const att of Object.values(progress.attempts)) {
        if (att.lastAttemptedAt >= latestTs && CHAPTER_BY_ID[att.chapterId]) {
          latestTs = att.lastAttemptedAt;
          latestChapterId = att.chapterId;
        }
      }
      if (latestChapterId) {
        targetChapter = CHAPTER_BY_ID[latestChapterId];
      }
    }

    if (!targetChapter) return null;

    const preview = getChapterResumePreview(
      targetChapter,
      progress,
      resumeCursors,
      'all'
    );
    const attemptedInChapter = targetChapter.questions.filter((q) =>
      Boolean(progress.attempts[q.id])
    ).length;

    if (!preview.canResume && attemptedInChapter === 0 && !progress.lastVisitedChapterId) {
      return null;
    }

    return {
      chapter: targetChapter,
      preview,
      attemptedInChapter,
      completion: Math.round(
        (attemptedInChapter / Math.max(1, targetChapter.questions.length)) * 100
      ),
    };
  }, [progress, resumeCursors]);

  const filteredChapterRows = useMemo(() => {
    return chapterRows.filter((r) => {
      const subj: SubjectId = r.chapter.subject ?? 'zoology';
      if (subjectFilter !== 'all' && subj !== subjectFilter) return false;
      if (classFilter !== 'all' && r.chapter.classLevel !== classFilter) return false;
      return true;
    });
  }, [chapterRows, subjectFilter, classFilter]);

  const weakestChapter = useMemo(() => {
    const attemptedChapters = chapterRows.filter((r) => r.attempted >= 3);
    if (attemptedChapters.length === 0) return null;
    return [...attemptedChapters].sort((a, b) => a.accuracy - b.accuracy)[0];
  }, [chapterRows]);

  return (
    <div className="space-y-8">
      {/* Header Intro */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            NCERT Zoology, Botany, Chemistry &amp; Physics · {CHAPTERS.length} Chapters · {stats.totalQuestions.toLocaleString()} Questions
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Performance Overview
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {stats.activeMistakes > 0 && (
            <button
              onClick={onStartMistakeDrill}
              className="px-3.5 py-2 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer"
            >
              <NotebookPen className="w-4 h-4 text-amber-500" />
              <span>Drill {stats.activeMistakes} Mistakes</span>
            </button>
          )}
          <button
            onClick={() =>
              onOpenRevisionHub ? onOpenRevisionHub('flashcards') : onOpenView('revision')
            }
            className="px-3.5 py-2 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer"
          >
            <Zap className="w-4 h-4 text-amber-500" />
            <span>Flashcards &amp; Blitz</span>
          </button>
          <button
            onClick={() => onOpenView('tap-reveal')}
            className="px-3.5 py-2 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer"
          >
            <Eye className="w-4 h-4 text-emerald-500" />
            <span>Tap to Reveal</span>
          </button>
          <button
            onClick={() => onOpenView('notes')}
            className="px-3.5 py-2 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer"
          >
            <FileText className="w-4 h-4 text-sky-500" />
            <span>Short Notes</span>
          </button>
          <button
            onClick={() => onOpenView('pyq')}
            className="px-3.5 py-2 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer"
          >
            <FileCheck2 className="w-4 h-4 text-emerald-500" />
            <span>NEET PYQs</span>
          </button>
          <button
            onClick={() => onOpenView('builder')}
            className="px-3.5 py-2 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 text-zinc-500" />
            <span>Custom Mock</span>
          </button>
          <button
            onClick={() => onOpenView('chapters')}
            className="px-4 py-2 text-sm font-medium rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>Browse Chapters</span>
          </button>
        </div>
      </div>

      {/* NEET UG Countdown (2 May) */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="px-5 py-4 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <CalendarDays className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
              NEET UG Countdown · 2 May {neetCountdown.targetYear}
            </div>
            <div className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-50">
              {neetCountdown.daysLeft === 0
                ? 'Exam Day · Best of Luck for NEET UG!'
                : `${neetCountdown.weeksLeft} weeks · ${neetCountdown.extraDays} ${
                    neetCountdown.extraDays === 1 ? 'day' : 'days'
                  } remaining`}
            </div>
          </div>
        </div>

        <div className="flex items-baseline gap-2 sm:text-right shrink-0 pl-13 sm:pl-0">
          <span className="text-3xl sm:text-4xl font-semibold font-mono tabular-nums tracking-tight text-emerald-600 dark:text-emerald-400">
            <AnimatedNumber value={neetCountdown.daysLeft} />
          </span>
          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
            {neetCountdown.daysLeft === 1 ? 'day left' : 'days left'}
          </span>
        </div>
      </motion.div>

      {/* Continue Where You Left Off Card */}
      {resumeTarget && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] flex flex-col md:flex-row md:items-center justify-between gap-5"
        >
          <div className="min-w-0 flex-1 space-y-2.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
                <History className="w-3.5 h-3.5" />
                <span>Pick up where you left off</span>
              </span>
              <span>·</span>
              <span className="font-mono tabular-nums">
                {SUBJECT_LABELS[resumeTarget.chapter.subject ?? 'zoology']} · Ch.{' '}
                {resumeTarget.chapter.code.padStart(2, '0')}
              </span>
              <span>·</span>
              <span className="font-mono tabular-nums text-zinc-700 dark:text-zinc-300">
                Q.{resumeTarget.preview.questionNumber} of {resumeTarget.preview.total} ·{' '}
                {SECTION_SHORT_LABELS[resumeTarget.preview.section]}
              </span>
            </div>

            <h2 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-zinc-50 truncate">
              {resumeTarget.chapter.title}
            </h2>

            <div className="max-w-md space-y-1.5">
              <div className="h-1 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{
                    scaleX: Math.min(
                      1,
                      Math.max(
                        resumeTarget.attemptedInChapter /
                          Math.max(1, resumeTarget.chapter.questions.length),
                        resumeTarget.preview.questionNumber /
                          Math.max(1, resumeTarget.preview.total)
                      )
                    ),
                  }}
                  transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full origin-left bg-emerald-500"
                />
              </div>
              <p className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                {resumeTarget.attemptedInChapter} / {resumeTarget.chapter.questions.length} attempted ({resumeTarget.completion}%)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {resumeTarget.preview.canResume && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  onStartChapter(resumeTarget.chapter.id, 'study', 'all', {
                    startFromBeginning: true,
                  })
                }
                className="px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Start from Q1</span>
              </motion.button>
            )}
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() =>
                onStartChapter(resumeTarget.chapter.id, 'study', 'all', {
                  resumeQuestionId: resumeTarget.preview.questionId,
                })
              }
              className="group px-4 py-2 text-xs sm:text-sm font-medium rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap flex items-center gap-2 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>
                {resumeTarget.preview.canResume
                  ? `Resume Q.${resumeTarget.preview.questionNumber}`
                  : 'Continue Chapter'}
              </span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Primary KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, delay: 0.02, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -2 }}
          className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316]"
        >
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>Questions Attempted</span>
            <CheckCircle2 className="w-4 h-4 text-zinc-400 dark:text-zinc-500" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-semibold font-mono tabular-nums text-zinc-900 dark:text-zinc-50">
              <AnimatedNumber value={stats.totalAttempted} />
            </span>
            <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
              / {stats.totalQuestions}
            </span>
          </div>
          <div className="mt-3 h-1 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{
                width: `${Math.min(100, (stats.totalAttempted / stats.totalQuestions) * 100)}%`,
              }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="h-full bg-zinc-900 dark:bg-zinc-100"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -2 }}
          className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316]"
        >
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>Overall Accuracy</span>
            <Target className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-semibold font-mono tabular-nums text-zinc-900 dark:text-zinc-50">
              <AnimatedNumber value={stats.accuracy} suffix="%" />
            </span>
            <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
              {stats.totalCorrect} right · {stats.totalIncorrect} wrong
            </span>
          </div>
          <p className="mt-2.5 text-xs text-zinc-500 dark:text-zinc-400 font-mono tabular-nums">
            Net NEET Score: <span className={stats.netScore >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'}>{stats.netScore >= 0 ? `+${stats.netScore}` : stats.netScore}</span>
          </p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => onOpenView('mistakes')}
          className="text-left p-5 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>Mistake Notebook</span>
            <NotebookPen className="w-4 h-4 text-amber-500" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-semibold font-mono tabular-nums text-zinc-900 dark:text-zinc-50">
              <AnimatedNumber value={stats.activeMistakes} />
            </span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">to review</span>
          </div>
          <p className="mt-2.5 text-xs text-zinc-500 dark:text-zinc-400 font-mono tabular-nums">
            {stats.masteredMistakes} mastered
          </p>
        </motion.button>

        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => onOpenView('bookmarks')}
          className="text-left p-5 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>Bookmarks & Streak</span>
            <Flame className="w-4 h-4 text-zinc-400 dark:text-zinc-500" />
          </div>
          <div className="mt-3 flex items-baseline gap-3">
            <span className="text-2xl font-semibold font-mono tabular-nums text-zinc-900 dark:text-zinc-50">
              <AnimatedNumber value={stats.bookmarksCount} />
            </span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">saved</span>
          </div>
          <p className="mt-2.5 text-xs text-zinc-500 dark:text-zinc-400 font-mono tabular-nums flex items-center gap-1.5">
            <Bookmark className="w-3.5 h-3.5 text-amber-500" />
            <span>{stats.streak} day study streak</span>
          </p>
        </motion.button>
      </div>

      {/* Flashcards & 60s Blitz Quick Launch */}
      <DashboardRevisionWidgets
        progress={progress}
        onOpenRevisionHub={(tab) =>
          onOpenRevisionHub ? onOpenRevisionHub(tab) : onOpenView('revision')
        }
      />

      {/* Daily Study Goal & Section-wise Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StudyGoalAndHeatmap
          mode="goal-only"
          dailyActivity={progress.dailyActivity}
          dailyGoal={progress.dailyGoal}
          onUpdateDailyGoal={onUpdateDailyGoal}
        />

        {/* Section-wise Breakdown & Focus Card */}
        <div className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] flex flex-col justify-between gap-6">
          <div>
            <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
              Section Accuracy
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Compare mastery across NCERT Liners, A&amp;R, MCQs &amp; 37 Years PYQs
            </p>

            <div className="mt-5 space-y-5">
              {sectionStats.map((sec) => (
                <div key={sec.section}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-zinc-800 dark:text-zinc-200">
                      {sec.label}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                      {sec.attempted > 0 ? `${sec.accuracy}%` : '—'} · {sec.attempted}/{sec.total}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${sec.attempted > 0 ? sec.accuracy : 0}%` }}
                      transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                      className={`h-full rounded-full ${
                        sec.accuracy >= 75
                          ? 'bg-emerald-500'
                          : sec.accuracy >= 50
                          ? 'bg-amber-500'
                          : sec.attempted > 0
                          ? 'bg-red-500'
                          : 'bg-zinc-400'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-5 border-t border-zinc-200 dark:border-zinc-800">
            {weakestChapter ? (
              <div className="space-y-2.5">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">Recommended Revision</p>
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  {SUBJECT_LABELS[weakestChapter.chapter.subject ?? 'zoology']} · Ch. {weakestChapter.chapter.code} · {weakestChapter.chapter.shortTitle}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono tabular-nums">
                  {weakestChapter.accuracy}% accuracy across {weakestChapter.attempted} attempted questions
                </p>
                <button
                  onClick={() => onStartChapter(weakestChapter.chapter.id, 'study')}
                  className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-900 dark:text-zinc-100 hover:underline cursor-pointer"
                >
                  <span>Revise this chapter</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">Quick Start</p>
                <p className="text-sm text-zinc-700 dark:text-zinc-300">
                  Begin with Chapter 1: Animal Kingdom to build your baseline metrics.
                </p>
                <button
                  onClick={() => onStartChapter('ch1', 'study')}
                  className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-900 dark:text-zinc-100 hover:underline cursor-pointer"
                >
                  <span>Start Chapter 1</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Chapterwise Mastery Table */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] overflow-hidden">
        <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
              Chapterwise Mastery Matrix
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              {ZOOLOGY_CHAPTERS.length} Zoology, {BOTANY_CHAPTERS.length} Botany, {CHEMISTRY_CHAPTERS.length} Chemistry &amp; {PHYSICS_CHAPTERS.length} Physics active chapters
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
              {(
                [
                  ['all', 'All'],
                  ['zoology', 'Zoology'],
                  ['botany', 'Botany'],
                  ['chemistry', 'Chemistry'],
                  ['physics', 'Physics'],
                ] as const
              ).map(([subj, label]) => {
                const active = subjectFilter === subj;
                return (
                  <button
                    key={subj}
                    onClick={() => setSubjectFilter(subj)}
                    className={`relative px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'text-zinc-900 dark:text-zinc-100'
                        : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="dash-subject-pill"
                        transition={{ duration: 0.22, ease: MOTION_EASE }}
                        className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
              {(['all', 'Class XI', 'Class XII'] as const).map((lvl) => {
                const active = classFilter === lvl;
                return (
                  <button
                    key={lvl}
                    onClick={() => setClassFilter(lvl)}
                    className={`relative px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'text-zinc-900 dark:text-zinc-100'
                        : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="dash-class-pill"
                        transition={{ duration: 0.22, ease: MOTION_EASE }}
                        className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                      />
                    )}
                    <span className="relative z-10">
                      {lvl === 'all' ? 'All Classes' : lvl}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                <th className="py-3 px-6">Chapter</th>
                <th className="py-3 px-4 text-right">Attempted</th>
                <th className="py-3 px-4 text-right">Accuracy</th>
                <th className="py-3 px-4 text-right">Net Score</th>
                <th className="py-3 px-4 text-right">Mistakes</th>
                <th className="py-3 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/70 text-sm">
              {filteredChapterRows.map((row) => (
                <tr
                  key={row.chapter.id}
                  className="hover:bg-zinc-50/70 dark:hover:bg-[#19191D] transition-colors"
                >
                  <td className="py-3.5 px-6">
                    <div className="font-medium text-zinc-900 dark:text-zinc-100">
                      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 mr-2.5">
                        {row.chapter.code.padStart(2, '0')}
                      </span>
                      {row.chapter.title}
                    </div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 pl-6">
                      {SUBJECT_LABELS[row.chapter.subject ?? 'zoology']} · {row.chapter.classLevel} · {row.completion}% completed
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-xs tabular-nums text-zinc-700 dark:text-zinc-300">
                    {row.attempted} / {row.total}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-xs tabular-nums">
                    {row.attempted > 0 ? (
                      <span
                        className={
                          row.accuracy >= 75
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : row.accuracy >= 50
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-red-600 dark:text-red-400'
                        }
                      >
                        {row.accuracy}%
                      </span>
                    ) : (
                      <span className="text-zinc-400 dark:text-zinc-600">—</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-xs tabular-nums text-zinc-700 dark:text-zinc-300">
                    {row.attempted > 0 ? (row.score >= 0 ? `+${row.score}` : row.score) : '—'}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-xs tabular-nums">
                    {row.mistakeCount > 0 ? (
                      <span className="text-amber-600 dark:text-amber-400">{row.mistakeCount}</span>
                    ) : (
                      <span className="text-zinc-400 dark:text-zinc-600">0</span>
                    )}
                  </td>
                  <td className="py-3.5 px-6 text-right">
                    <button
                      onClick={() => onStartChapter(row.chapter.id, 'study')}
                      className="text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white underline-offset-4 hover:underline whitespace-nowrap cursor-pointer"
                    >
                      {row.resumePreview.canResume
                        ? `Resume Q.${row.resumePreview.questionNumber}`
                        : 'Practice'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Sessions */}
      {progress.sessions.length > 0 && (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] p-6">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-zinc-500" />
            <span>Recent Sessions</span>
          </h2>
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800/70">
            {[...progress.sessions]
              .reverse()
              .slice(0, 8)
              .map((session) => (
                <div
                  key={session.id}
                  className="py-3 flex flex-wrap items-center justify-between gap-3 text-sm"
                >
                  <div>
                    <div className="font-medium text-zinc-900 dark:text-zinc-100">
                      {session.chapterLabel}
                    </div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {session.mode === 'test' ? 'Timed Test' : 'Study Session'} · {formatShortDate(session.timestamp)} · {formatDuration(session.durationSec)}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 font-mono text-xs tabular-nums">
                    <span className="text-zinc-600 dark:text-zinc-400">
                      {session.correct}/{session.attempted} right
                    </span>
                    <span
                      className={
                        session.accuracy >= 75
                          ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                          : session.accuracy >= 50
                          ? 'text-amber-600 dark:text-amber-400 font-medium'
                          : 'text-red-600 dark:text-red-400 font-medium'
                      }
                    >
                      {session.accuracy}%
                    </span>
                    <span className="text-zinc-900 dark:text-zinc-100 font-medium">
                      {session.score >= 0 ? `+${session.score}` : session.score} / {session.maxScore}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
  }
);
