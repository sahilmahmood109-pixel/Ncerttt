import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { User } from 'firebase/auth';
import {
  ArrowRight,
  Search,
} from 'lucide-react';
import {
  VectorPlaySolid,
  VectorResetLoop,
  VectorStreakFlame,
} from './DashboardIcons';
import {
  BiologyCellIllustration,
  ChemistryIllustration,
  PhysicsIllustration,
  ZoologyDnaIllustration,
} from './EdTechIllustrations';
import {
  CATALOG_CHAPTERS,
  CATALOG_CHAPTER_BY_ID,
  CATALOG_COUNTS,
  CATALOG_SUBJECT_TOTALS,
  CATALOG_TOTAL_CHAPTERS,
  CATALOG_TOTAL_QUESTIONS,
  type ChapterCatalogEntry,
} from '../data/catalogMeta';
import { getLoadedQuestionBank } from '../data/questionBankLoader';
import {
  Question,
  SUBJECT_LABELS,
  SectionType,
  SubjectId,
  UserProgressState,
} from '../types/ncert';
import {
  ResumeCursorEntry,
  getChapterResumePreview,
  getTodayKey,
  makeResumeCursorKey,
} from '../utils/storage';
import { getDueMistakeEntries } from '../utils/spacedRepetitionCore';
import { loadTodayDailyChallengeResult } from '../utils/dailyChallengeStorage';
import { NeetGoalProfile } from '../utils/onboardingStorage';
import { AnimatedNumber, MOTION_EASE } from './MotionPrimitives';
import { triggerHaptic } from '../utils/haptics';

const NEET_YEARS: (2026 | 2027 | 2028)[] = [2026, 2027, 2028];

function getNeetCountdownForYear(year: number) {
  const now = new Date();
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  // NEET UG is traditionally the first Sunday of May
  const mayFirst = new Date(year, 4, 1);
  const firstSundayOffset = (7 - mayFirst.getDay()) % 7;
  const targetDate = new Date(year, 4, 1 + firstSundayOffset);
  const diffDays = Math.max(
    0,
    Math.round((targetDate.getTime() - todayMidnight.getTime()) / (24 * 60 * 60 * 1000))
  );
  const dateLabel = targetDate.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  return { daysLeft: diffDays, dateLabel };
}

interface DashboardViewProps {
  progress: UserProgressState;
  resumeCursors: Record<string, ResumeCursorEntry>;
  isAdmin?: boolean;
  authUser?: User | null;
  neetProfile?: NeetGoalProfile;
  onStartChapter: (
    chapterId: string,
    mode: 'study' | 'test',
    section?: SectionType | 'all',
    options?: { startFromBeginning?: boolean; resumeQuestionId?: string }
  ) => void;
  onStartMistakeDrill: (customQuestions?: Question[]) => void;
  onStartDueMistakes?: (questionIds: string[]) => void;
  onStartDailyChallenge?: () => void;
  questionBankReady?: boolean;
  onOpenGoalSetup?: () => void;
  onSelectTargetYear?: (year: 2026 | 2027 | 2028) => void;
  onOpenGlobalSearch?: () => void;
  onOpenChaptersWithSubject?: (subject: SubjectId) => void;
  onOpenShareCard?: () => void;
  onOpenView: (
    view:
      | 'chapters'
      | 'study-path'
      | 'linewise'
      | 'organic-lab'
      | 'bio-lab'
      | 'bio-vault'
      | 'inorganic-vault'
      | 'notes'
      | 'revision'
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
    neetProfile,
    onStartChapter,
    onStartMistakeDrill,
    onStartDueMistakes,
    onStartDailyChallenge,
    questionBankReady,
    onSelectTargetYear,
    onOpenGlobalSearch,
    onOpenChaptersWithSubject,
    onOpenView,
    onOpenRevisionHub,
  }) => {
    const [streakIgnited, setStreakIgnited] = useState(false);
    const shouldReduceMotion = useReducedMotion();

    const defaultUpcomingYear = useMemo<2026 | 2027 | 2028>(() => {
      const now = new Date();
      const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const thisMay = new Date(now.getFullYear(), 4, 3);
      const yr = todayMidnight.getTime() > thisMay.getTime() ? now.getFullYear() + 1 : now.getFullYear();
      if (yr === 2026 || yr === 2027 || yr === 2028) return yr;
      return 2027;
    }, []);

    const [selectedYear, setSelectedYear] = useState<2026 | 2027 | 2028>(() => {
      if (
        neetProfile?.completed &&
        (neetProfile.targetYear === 2026 ||
          neetProfile.targetYear === 2027 ||
          neetProfile.targetYear === 2028)
      ) {
        return neetProfile.targetYear;
      }
      return defaultUpcomingYear;
    });

    useEffect(() => {
      if (
        neetProfile?.completed &&
        (neetProfile.targetYear === 2026 ||
          neetProfile.targetYear === 2027 ||
          neetProfile.targetYear === 2028)
      ) {
        setSelectedYear(neetProfile.targetYear);
      }
    }, [neetProfile?.completed, neetProfile?.targetYear]);

    const countdown = useMemo(() => getNeetCountdownForYear(selectedYear), [selectedYear]);

    const todayKey = getTodayKey();
    const todayAttempted = progress.dailyActivity[todayKey]?.attempted ?? 0;
    const dailyGoal = progress.dailyGoal ?? 50;
    const dueMistakes = useMemo(() => getDueMistakeEntries(progress), [progress]);
    const todayChallengeResult = useMemo(
      () => loadTodayDailyChallengeResult(todayKey),
      [todayKey, progress.sessions.length]
    );

    const flashcardCounts = {
      bio: CATALOG_COUNTS.flashcardsBio,
      chem: CATALOG_COUNTS.flashcardsChem,
      phy: CATALOG_COUNTS.flashcardsPhy,
    };

    const stats = useMemo(() => {
      const attemptList = Object.values(progress.attempts);
      const totalAttempted = attemptList.length;
      const totalCorrect = attemptList.filter((a) => a.isCorrect).length;
      const totalIncorrect = totalAttempted - totalCorrect;
      const accuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;
      const netScore = totalCorrect * 4 - totalIncorrect;
      const predictedScore =
        totalAttempted >= 5
          ? Math.max(0, Math.min(720, Math.round((accuracy / 100) * 900 - 180)))
          : null;
      const activeMistakes = Object.values(progress.mistakes).filter(
        (m) => m.status !== 'mastered'
      ).length;
      const masteredMistakes = Object.values(progress.mistakes).filter(
        (m) => m.status === 'mastered'
      ).length;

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
        totalQuestions: CATALOG_TOTAL_QUESTIONS,
        totalAttempted,
        totalCorrect,
        totalIncorrect,
        accuracy,
        netScore,
        predictedScore,
        activeMistakes,
        masteredMistakes,
        bookmarksCount: progress.bookmarks.length,
        activeDays: activeDates.length,
        streak,
      };
    }, [progress]);

    // Streak ignition ember pulse when streak increments (e.g., 0 -> 1)
    const prevStreakRef = useRef<number>(stats.streak);
    useEffect(() => {
      if (stats.streak > prevStreakRef.current) {
        setStreakIgnited(true);
        const timer = window.setTimeout(() => setStreakIgnited(false), 620);
        prevStreakRef.current = stats.streak;
        return () => window.clearTimeout(timer);
      }
      prevStreakRef.current = stats.streak;
      return undefined;
    }, [stats.streak]);

    const subjectProgress = useMemo(() => {
      const attemptedBySubject: Record<SubjectId, number> = {
        physics: 0,
        chemistry: 0,
        botany: 0,
        zoology: 0,
      };
      for (const att of Object.values(progress.attempts)) {
        const ch = CATALOG_CHAPTER_BY_ID[att.chapterId];
        if (ch) {
          attemptedBySubject[ch.subject] += 1;
        }
      }
      return {
        physics: {
          chapters: CATALOG_SUBJECT_TOTALS.physics.chapters,
          total: CATALOG_SUBJECT_TOTALS.physics.total,
          attempted: Math.min(CATALOG_SUBJECT_TOTALS.physics.total, attemptedBySubject.physics),
        },
        chemistry: {
          chapters: CATALOG_SUBJECT_TOTALS.chemistry.chapters,
          total: CATALOG_SUBJECT_TOTALS.chemistry.total,
          attempted: Math.min(CATALOG_SUBJECT_TOTALS.chemistry.total, attemptedBySubject.chemistry),
        },
        botany: {
          chapters: CATALOG_SUBJECT_TOTALS.botany.chapters,
          total: CATALOG_SUBJECT_TOTALS.botany.total,
          attempted: Math.min(CATALOG_SUBJECT_TOTALS.botany.total, attemptedBySubject.botany),
        },
        zoology: {
          chapters: CATALOG_SUBJECT_TOTALS.zoology.chapters,
          total: CATALOG_SUBJECT_TOTALS.zoology.total,
          attempted: Math.min(CATALOG_SUBJECT_TOTALS.zoology.total, attemptedBySubject.zoology),
        },
      };
    }, [progress.attempts]);

    const resumeTarget = useMemo(() => {
      let targetChapter: ChapterCatalogEntry | undefined =
        progress.lastVisitedChapterId && CATALOG_CHAPTER_BY_ID[progress.lastVisitedChapterId]
          ? CATALOG_CHAPTER_BY_ID[progress.lastVisitedChapterId]
          : undefined;

      if (!targetChapter) {
        let latestTs = '';
        let latestChapterId = '';
        for (const att of Object.values(progress.attempts)) {
          if (att.lastAttemptedAt >= latestTs && CATALOG_CHAPTER_BY_ID[att.chapterId]) {
            latestTs = att.lastAttemptedAt;
            latestChapterId = att.chapterId;
          }
        }
        if (latestChapterId) {
          targetChapter = CATALOG_CHAPTER_BY_ID[latestChapterId];
        }
      }

      if (!targetChapter) return null;

      let attemptedInChapter = 0;
      for (const att of Object.values(progress.attempts)) {
        if (att.chapterId === targetChapter.id) {
          attemptedInChapter += 1;
        }
      }

      const loadedBank = getLoadedQuestionBank();
      const loadedChapter = loadedBank?.CHAPTER_BY_ID[targetChapter.id];
      let preview: {
        questionNumber: number;
        questionId?: string;
        total: number;
        canResume: boolean;
      };

      if (loadedChapter) {
        const fullPreview = getChapterResumePreview(
          loadedChapter,
          progress,
          resumeCursors,
          'all'
        );
        preview = {
          questionNumber: fullPreview.questionNumber,
          questionId: fullPreview.questionId,
          total: fullPreview.total,
          canResume: fullPreview.canResume,
        };
      } else {
        const cursorKey = makeResumeCursorKey('chapter', targetChapter.id, 'all');
        const savedCursorId =
          resumeCursors[cursorKey]?.questionId ??
          (progress.lastVisitedChapterId === targetChapter.id
            ? progress.lastVisitedQuestionId
            : undefined);
        const total = targetChapter.questionCount;
        const estimatedNumber = Math.min(total, Math.max(1, attemptedInChapter + 1));
        preview = {
          questionNumber: estimatedNumber,
          questionId: savedCursorId,
          total,
          canResume: Boolean(savedCursorId) || attemptedInChapter > 0,
        };
      }

      if (!preview.canResume && attemptedInChapter === 0 && !progress.lastVisitedChapterId) {
        return null;
      }

      return {
        chapter: targetChapter,
        preview,
        attemptedInChapter,
        completion: Math.round(
          (attemptedInChapter / Math.max(1, preview.total)) * 100
        ),
      };
    }, [progress, resumeCursors, questionBankReady]);

    const last7Days = useMemo(() => {
      const letters = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const items: {
        key: string;
        letter: string;
        attempted: number;
        isToday: boolean;
        completed: boolean;
      }[] = [];
      for (let offset = 6; offset >= 0; offset--) {
        const d = new Date(today);
        d.setDate(today.getDate() - offset);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
          d.getDate()
        ).padStart(2, '0')}`;
        const attempted = progress.dailyActivity[key]?.attempted ?? 0;
        const isToday = offset === 0;
        items.push({
          key,
          letter: letters[d.getDay()],
          attempted,
          isToday,
          completed: isToday ? attempted >= dailyGoal : attempted > 0,
        });
      }
      return items;
    }, [progress.dailyActivity, dailyGoal]);

    const handleCycleYear = () => {
      const idx = NEET_YEARS.indexOf(selectedYear);
      const next = NEET_YEARS[(idx + 1) % NEET_YEARS.length];
      setSelectedYear(next);
      onSelectTargetYear?.(next);
    };

    const handleOpenSubject = (subj: SubjectId) => {
      if (onOpenChaptersWithSubject) {
        onOpenChaptersWithSubject(subj);
      } else {
        onOpenView('chapters');
      }
    };

    const quickPracticeCards = useMemo(
      () => [
        {
          id: 'physics' as const,
          label: 'Physics',
          bg: 'bg-indigo-50/90 hover:bg-indigo-100/80 dark:bg-indigo-950/30 dark:hover:bg-indigo-950/45 border-indigo-200 dark:border-indigo-700/60 border-b-indigo-300 dark:border-b-indigo-800',
          bar: 'bg-gradient-to-r from-indigo-500 to-amber-500',
          track: 'bg-indigo-200/70 dark:bg-indigo-900/50',
          labelColor: 'text-indigo-950 dark:text-indigo-100',
          countColor: 'text-indigo-700/85 dark:text-indigo-300',
          illustration: <PhysicsIllustration className="w-12 h-12 sm:w-14 sm:h-14" />,
          stat: subjectProgress.physics,
        },
        {
          id: 'chemistry' as const,
          label: 'Chemistry',
          bg: 'bg-sky-50/90 hover:bg-sky-100/80 dark:bg-sky-950/30 dark:hover:bg-sky-950/45 border-sky-200 dark:border-sky-700/60 border-b-sky-300 dark:border-b-sky-800',
          bar: 'bg-sky-500 dark:bg-sky-400',
          track: 'bg-sky-200/70 dark:bg-sky-900/50',
          labelColor: 'text-sky-950 dark:text-sky-100',
          countColor: 'text-sky-700/85 dark:text-sky-300',
          illustration: <ChemistryIllustration className="w-12 h-12 sm:w-14 sm:h-14" />,
          stat: subjectProgress.chemistry,
        },
        {
          id: 'botany' as const,
          label: 'Botany',
          bg: 'bg-emerald-50/90 hover:bg-emerald-100/80 dark:bg-emerald-950/30 dark:hover:bg-emerald-950/45 border-emerald-200 dark:border-emerald-700/60 border-b-emerald-300 dark:border-b-emerald-800',
          bar: 'bg-emerald-500 dark:bg-emerald-400',
          track: 'bg-emerald-200/70 dark:bg-emerald-900/50',
          labelColor: 'text-emerald-950 dark:text-emerald-100',
          countColor: 'text-emerald-700/85 dark:text-emerald-300',
          illustration: <BiologyCellIllustration className="w-12 h-12 sm:w-14 sm:h-14" />,
          stat: subjectProgress.botany,
        },
        {
          id: 'zoology' as const,
          label: 'Zoology',
          bg: 'bg-rose-50/90 hover:bg-rose-100/80 dark:bg-rose-950/30 dark:hover:bg-rose-950/45 border-rose-200 dark:border-rose-700/60 border-b-rose-300 dark:border-b-rose-800',
          bar: 'bg-rose-500 dark:bg-rose-400',
          track: 'bg-rose-200/75 dark:bg-rose-900/50',
          labelColor: 'text-rose-950 dark:text-rose-100',
          countColor: 'text-rose-700/85 dark:text-rose-300',
          illustration: <ZoologyDnaIllustration className="w-12 h-12 sm:w-14 sm:h-14" />,
          stat: subjectProgress.zoology,
        },
      ],
      [subjectProgress]
    );

    return (
      <div className="space-y-4 sm:space-y-5 pb-2">
        {/* 1. Duolingo Tactile Header + Today's Goal + Continue Hero + Revise/Practice Pair */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: MOTION_EASE }}
          className="space-y-3 sm:space-y-4"
        >
          {/* Compact Top Header */}
          <div className="flex items-center justify-between gap-3 px-0.5">
            <div className="min-w-0 flex items-center gap-2.5 flex-wrap">
              <h1 className="text-[22px] sm:text-[25px] font-black leading-[1.15] tracking-tight text-zinc-800 dark:text-zinc-50">
                Dashboard
              </h1>
              <button
                type="button"
                onClick={() => {
                  triggerHaptic(10);
                  handleCycleYear();
                }}
                title={`Target: ${countdown.dateLabel} (expected) — tap to switch year`}
                className="px-2.5 py-0.5 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#181A24] hover:border-emerald-400 dark:hover:border-emerald-500 text-[11px] font-extrabold uppercase tracking-[0.06em] text-zinc-600 dark:text-zinc-300 hover:text-emerald-700 dark:hover:text-emerald-300 transition-all active:translate-y-[1px] active:border-b-2 cursor-pointer tabular-nums whitespace-nowrap"
              >
                NEET <span className="tabular-nums">{selectedYear}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                triggerHaptic(10);
                handleCycleYear();
              }}
              title={`NEET ${selectedYear}: ${countdown.dateLabel} (expected) — tap to switch year`}
              className="shrink-0 px-3.5 py-1.5 rounded-2xl bg-indigo-500 hover:bg-indigo-400 dark:bg-indigo-600 dark:hover:bg-indigo-500 border-2 border-indigo-600 dark:border-indigo-500 border-b-[4px] border-b-indigo-800 dark:border-b-indigo-900 text-white transition-all active:translate-y-[2px] active:border-b-2 cursor-pointer inline-flex items-baseline gap-1.5"
            >
              <span className="text-[16px] font-black leading-[1.1] tracking-tight tabular-nums">
                <AnimatedNumber value={countdown.daysLeft} />
              </span>
              <span className="text-[11px] font-extrabold uppercase tracking-wide leading-[1.2] text-indigo-100 whitespace-nowrap">
                days left
              </span>
            </button>
          </div>

          {/* Primary Row: Today's Goal + Streak (left) & Duolingo Emerald Continue Card (right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-stretch">
            {/* Today's Goal + 7-Day Streak Card */}
            {(() => {
              const goalRadius = 30;
              const goalCirc = 2 * Math.PI * goalRadius;
              const goalPct = Math.min(1, todayAttempted / Math.max(1, dailyGoal));
              const goalOffset = goalCirc * (1 - goalPct);
              const remainingQs = Math.max(0, dailyGoal - todayAttempted);

              return (
                <div className="lg:col-span-5 rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] p-4 sm:p-5 flex flex-col justify-between gap-3.5">
                  <div className="flex items-center gap-3.5">
                    {/* Chunky Duolingo Emerald Progress Ring */}
                    <div className="relative w-[74px] h-[74px] sm:w-[80px] sm:h-[80px] shrink-0">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 76 76" aria-hidden="true">
                        <circle
                          cx="38"
                          cy="38"
                          r={goalRadius}
                          fill="none"
                          strokeWidth="8.5"
                          className="stroke-zinc-200/90 dark:stroke-zinc-800"
                        />
                        <motion.circle
                          cx="38"
                          cy="38"
                          r={goalRadius}
                          fill="none"
                          strokeWidth="8.5"
                          strokeLinecap="round"
                          strokeDasharray={goalCirc}
                          initial={{ strokeDashoffset: goalCirc }}
                          animate={{ strokeDashoffset: goalOffset }}
                          transition={{ duration: 0.65, ease: MOTION_EASE }}
                          className="stroke-emerald-500 dark:stroke-emerald-400"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="text-[19px] font-black leading-none tracking-tight tabular-nums text-zinc-800 dark:text-zinc-50">
                          <AnimatedNumber value={todayAttempted} />
                        </span>
                        <span className="text-[10.5px] font-extrabold leading-[1.2] tracking-normal tabular-nums text-zinc-400 dark:text-zinc-500 mt-0.5">
                          of {dailyGoal}
                        </span>
                      </div>
                    </div>

                    {/* Goal Copy & Tactile Streak Pill */}
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.08em] leading-[1.3] text-zinc-400 dark:text-zinc-400">
                        Today&apos;s Goal
                      </p>
                      <p className="text-[17px] sm:text-[18px] font-black leading-[1.2] tracking-tight tabular-nums text-zinc-800 dark:text-zinc-50">
                        {remainingQs === 0 ? (
                          'Daily goal complete!'
                        ) : (
                          <>
                            <span className="tabular-nums">{remainingQs}</span>{' '}
                            {remainingQs === 1 ? 'question' : 'questions'} to go
                          </>
                        )}
                      </p>
                      <div
                        className={`mt-1 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border-2 border-b-[3px] text-[11.5px] font-extrabold leading-[1.2] tabular-nums ${
                          stats.streak > 0
                            ? 'bg-amber-50 dark:bg-amber-950/35 border-amber-200 dark:border-amber-700/70 border-b-amber-300 dark:border-b-amber-800 text-amber-700 dark:text-amber-300'
                            : 'bg-zinc-50 dark:bg-zinc-800/70 border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-900 text-zinc-500 dark:text-zinc-400'
                        }`}
                      >
                        <VectorStreakFlame
                          className={`w-3.5 h-3.5 shrink-0 ${
                            stats.streak > 0
                              ? 'text-amber-500 dark:text-amber-400'
                              : 'text-zinc-400 dark:text-zinc-500'
                          } ${streakIgnited ? 'animate-ember-pulse' : ''}`}
                        />
                        <span>
                          {stats.streak > 0 ? (
                            <>
                              <span className="tabular-nums">{stats.streak}</span>-day
                              streak. Keep it alive!
                            </>
                          ) : (
                            'Solve 1 question to ignite streak'
                          )}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Tactile 7-Day Activity Discs */}
                  <div className="grid grid-cols-7 gap-1.5 pt-3 border-t-2 border-zinc-100 dark:border-zinc-800/90">
                    {last7Days.map((day) => (
                      <div key={day.key} className="flex flex-col items-center gap-1.5">
                        <div
                          title={`${day.key}: ${day.attempted} Qs`}
                          className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border-2 border-b-[3px] transition-all ${
                            day.completed
                              ? 'bg-emerald-500 border-emerald-600 border-b-emerald-700 text-white'
                              : day.isToday
                              ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-500 dark:border-emerald-400 border-b-emerald-600 text-emerald-600 dark:text-emerald-300'
                              : 'bg-zinc-100 dark:bg-zinc-800/80 border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-900 text-zinc-400'
                          }`}
                        >
                          {day.completed ? (
                            <svg
                              viewBox="0 0 16 16"
                              fill="none"
                              className="w-4 h-4"
                              aria-hidden="true"
                            >
                              <path
                                d="M3.4 8.5L6.5 11.6L12.8 5.1"
                                stroke="currentColor"
                                strokeWidth="2.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          ) : day.isToday ? (
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                          ) : null}
                        </div>
                        <span
                          className={`text-[11px] font-extrabold leading-[1.2] ${
                            day.isToday
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-zinc-400 dark:text-zinc-500'
                          }`}
                        >
                          {day.letter}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}

            {/* Vibrant Duolingo Emerald "Continue Where You Left" Hero Card */}
            {(() => {
              const fallbackCh = CATALOG_CHAPTER_BY_ID['ch1'] ?? CATALOG_CHAPTERS[0];
              const activeChapter = resumeTarget?.chapter ?? fallbackCh;
              const activeSubj = activeChapter?.subject ?? 'zoology';
              const qCurrent = resumeTarget?.preview.questionNumber ?? 1;
              const qTotal = resumeTarget?.preview.total ?? activeChapter?.questionCount ?? 0;
              const completionPct = resumeTarget?.completion ?? 0;
              const progressRatio = resumeTarget
                ? Math.min(
                    1,
                    resumeTarget.attemptedInChapter /
                      Math.max(1, resumeTarget.preview.total)
                  )
                : 0;

              return (
                <div className="relative overflow-hidden lg:col-span-7 rounded-3xl bg-emerald-500 dark:bg-emerald-600 border-2 border-emerald-600 dark:border-emerald-500 border-b-[6px] border-b-emerald-700 dark:border-b-emerald-800 text-white p-4 sm:p-5 flex flex-col justify-between gap-4">
                  {/* Playful Duolingo flat geometric circles (zero blur, pure GPU vector) */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 -right-8 w-36 h-36 rounded-full bg-white/10"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-6 right-10 w-16 h-16 rounded-full bg-white/10"
                  />

                  <div className="relative z-10 space-y-3">
                    {/* Top Metadata & Restart Trigger */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-700/45 border border-white/25 text-[11px] font-extrabold uppercase tracking-wider leading-[1.2] text-white whitespace-nowrap">
                        {SUBJECT_LABELS[activeSubj]} · Ch.{' '}
                        <span className="tabular-nums ml-1">
                          {(activeChapter?.code ?? '01').padStart(2, '0')}
                        </span>
                      </span>

                      {resumeTarget?.preview.canResume && (
                        <button
                          type="button"
                          onClick={() => {
                            triggerHaptic(10);
                            onStartChapter(resumeTarget.chapter.id, 'study', 'all', {
                              startFromBeginning: true,
                            });
                          }}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-[12px] font-extrabold leading-[1.2] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer active:scale-95"
                        >
                          <VectorResetLoop className="w-3.5 h-3.5 shrink-0" />
                          <span>Restart</span>
                        </button>
                      )}
                    </div>

                    {/* Chapter Title */}
                    <div className="min-w-0">
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.08em] leading-[1.3] text-emerald-100">
                        {resumeTarget ? 'Continue Where You Left' : 'Start Your First Sprint'}
                      </p>
                      <h2 className="mt-0.5 text-[20px] sm:text-[22px] font-black leading-[1.2] tracking-tight text-white truncate">
                        {activeChapter?.title ?? 'Animal Kingdom'}
                      </h2>
                    </div>

                    {/* Chunky Glossy Duolingo Progress Bar */}
                    <div>
                      <div className="h-3.5 w-full rounded-full bg-emerald-800/45 p-0.5 overflow-hidden">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{
                            scaleX: progressRatio > 0 ? Math.max(0.06, progressRatio) : 0,
                          }}
                          transition={{ duration: 0.45, ease: MOTION_EASE }}
                          className="relative h-full w-full origin-left rounded-full bg-white overflow-hidden"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute top-[2px] left-1.5 right-1.5 h-[3px] rounded-full bg-emerald-100/70"
                          />
                        </motion.div>
                      </div>
                      <div className="mt-1.5 flex items-center justify-between text-[12px] font-extrabold leading-[1.3] tabular-nums text-emerald-50">
                        <span>
                          {resumeTarget
                            ? `Q.${qCurrent} of ${qTotal}`
                            : `${qTotal} NCERT questions`}
                        </span>
                        <span>{completionPct}% done</span>
                      </div>
                    </div>
                  </div>

                  {/* Chunky White Tactile 3D Primary CTA */}
                  <button
                    type="button"
                    onClick={() => {
                      triggerHaptic(12);
                      if (resumeTarget) {
                        onStartChapter(resumeTarget.chapter.id, 'study', 'all', {
                          resumeQuestionId: resumeTarget.preview.questionId,
                        });
                      } else {
                        onStartChapter(activeChapter?.id ?? 'ch1', 'study', 'all');
                      }
                    }}
                    className="relative z-10 w-full h-12 rounded-2xl bg-white hover:bg-emerald-50 text-emerald-700 border-2 border-emerald-100 border-b-[4px] border-b-emerald-200 text-[14.5px] font-black uppercase tracking-wide leading-[1.2] tabular-nums active:translate-y-[2px] active:border-b-2 transition-all duration-100 inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <VectorPlaySolid className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {resumeTarget
                        ? resumeTarget.preview.canResume
                          ? `Resume Q.${resumeTarget.preview.questionNumber}`
                          : `Continue Ch. ${resumeTarget.chapter.code}`
                        : 'Start Chapter 1'}
                    </span>
                  </button>
                </div>
              );
            })()}
          </div>

          {/* Tactile Secondary Action Pair: REVISE (Amber) & PRACTICE (Sky) */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {/* Left: REVISE Card */}
            <div className="rounded-3xl bg-amber-50 dark:bg-amber-950/30 border-2 border-b-[5px] border-amber-200 dark:border-amber-700/60 border-b-amber-300 dark:border-b-amber-800 p-3.5 sm:p-4 flex flex-col justify-between gap-3">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.08em] leading-[1.3] text-amber-700 dark:text-amber-300">
                  Revise
                </p>
                <div className="mt-1 flex items-baseline gap-1.5 flex-wrap">
                  <span className="text-[28px] font-black leading-none tracking-tight tabular-nums text-amber-800 dark:text-amber-100">
                    <AnimatedNumber
                      value={
                        dueMistakes.length > 0
                          ? dueMistakes.length
                          : stats.activeMistakes > 0
                          ? stats.activeMistakes
                          : CATALOG_COUNTS.flashcardsTotal
                      }
                    />
                  </span>
                  <span className="text-[12px] font-bold leading-[1.3] text-amber-700/90 dark:text-amber-200">
                    {dueMistakes.length > 0
                      ? dueMistakes.length === 1
                        ? 'card due today'
                        : 'cards due today'
                      : stats.activeMistakes > 0
                      ? 'mistakes due'
                      : 'cards ready'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  triggerHaptic(10);
                  if (dueMistakes.length > 0) {
                    if (onStartDueMistakes) {
                      onStartDueMistakes(dueMistakes.map((d) => d.entry.questionId));
                    } else {
                      onStartMistakeDrill();
                    }
                  } else if (stats.activeMistakes > 0) {
                    onOpenView('mistakes');
                  } else if (onOpenRevisionHub) {
                    onOpenRevisionHub('flashcards');
                  } else {
                    onOpenView('revision');
                  }
                }}
                className="w-full h-11 rounded-2xl bg-amber-500 hover:bg-amber-400 dark:bg-amber-500 dark:hover:bg-amber-400 border-2 border-amber-600 border-b-[4px] border-b-amber-700 text-white text-[13px] font-black uppercase tracking-wide leading-[1.2] transition-all active:translate-y-[2px] active:border-b-2 cursor-pointer whitespace-nowrap"
              >
                Review now
              </button>
            </div>

            {/* Right: PRACTICE Card */}
            <div className="rounded-3xl bg-sky-50/85 dark:bg-sky-950/30 border-2 border-b-[5px] border-sky-200 dark:border-sky-700/60 border-b-sky-300 dark:border-b-sky-800 p-3.5 sm:p-4 flex flex-col justify-between gap-3">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.08em] leading-[1.3] text-sky-700 dark:text-sky-300">
                  Practice
                </p>
                <div className="mt-1 flex items-baseline gap-1.5 flex-wrap">
                  <span className="text-[28px] font-black leading-none tracking-tight tabular-nums text-sky-900 dark:text-sky-100">
                    {todayChallengeResult ? (
                      <>
                        {todayChallengeResult.correct}
                        <span className="text-[17px] font-extrabold text-sky-600 dark:text-sky-400">
                          /10
                        </span>
                      </>
                    ) : (
                      '10'
                    )}
                  </span>
                  <span className="text-[12px] font-bold leading-[1.3] text-sky-700/90 dark:text-sky-200">
                    {todayChallengeResult ? 'Daily traps done' : 'Daily traps'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  triggerHaptic(10);
                  if (onStartDailyChallenge) {
                    onStartDailyChallenge();
                  } else {
                    onStartChapter('ch1', 'study', 'all');
                  }
                }}
                className="w-full h-11 rounded-2xl bg-sky-500 hover:bg-sky-400 dark:bg-sky-500 dark:hover:bg-sky-400 border-2 border-sky-600 border-b-[4px] border-b-sky-700 text-white text-[13px] font-black uppercase tracking-wide leading-[1.2] transition-all active:translate-y-[2px] active:border-b-2 cursor-pointer whitespace-nowrap"
              >
                {todayChallengeResult ? 'Retry' : 'Start'}
              </button>
            </div>
          </div>
        </motion.section>

        {/* 2. Quick Practice — Unified Color-Coded Duolingo 3D Subject Tiles */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, delay: 0.04, ease: MOTION_EASE }}
          className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] p-4 sm:p-5 space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-[20px] font-black leading-[1.2] tracking-tight text-zinc-800 dark:text-zinc-50">
                Quick practice
              </h2>
              <p className="text-[12.5px] font-bold leading-[1.4] tabular-nums text-zinc-500 dark:text-zinc-400">
                {CATALOG_TOTAL_CHAPTERS} NCERT chapters · {stats.totalQuestions.toLocaleString()} questions
              </p>
            </div>
            <span className="shrink-0 px-3 py-1 rounded-xl border-2 border-b-[3px] border-emerald-200 dark:border-emerald-700/60 bg-emerald-50 dark:bg-emerald-950/40 text-[11px] font-extrabold uppercase tracking-wide text-emerald-700 dark:text-emerald-300 whitespace-nowrap">
              NCERT + PYQs
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {quickPracticeCards.map((subj) => {
              const pct =
                subj.stat.total > 0
                  ? Math.round((subj.stat.attempted / subj.stat.total) * 100)
                  : 0;
              return (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => {
                    triggerHaptic(10);
                    handleOpenSubject(subj.id);
                  }}
                  className={`group rounded-3xl border-2 border-b-[5px] p-4 text-center transition-all duration-100 active:translate-y-[3px] active:border-b-2 cursor-pointer flex flex-col items-center justify-between gap-2.5 ${subj.bg}`}
                >
                  <div className="transition-transform duration-200 ease-out group-hover:scale-[1.08] group-hover:-translate-y-0.5">
                    {subj.illustration}
                  </div>
                  <div className="w-full space-y-1.5">
                    <p className={`text-[15.5px] font-black leading-[1.2] tracking-tight ${subj.labelColor}`}>
                      {subj.label}
                    </p>
                    <p className={`text-[12px] font-extrabold leading-[1.3] tabular-nums ${subj.countColor}`}>
                      {subj.stat.chapters} ch · {subj.stat.attempted}/{subj.stat.total}
                    </p>
                    <div className={`mx-auto max-w-[104px] h-2.5 rounded-full ${subj.track} overflow-hidden p-[1px]`}>
                      <div
                        className={`h-full rounded-full ${subj.bar} transition-all duration-300`}
                        style={{ width: `${Math.max(pct > 0 ? 8 : 0, pct)}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.section>

        {/* 3. Instant NCERT Search & Smart Jump Card */}
        {onOpenGlobalSearch && (
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: 0.08, ease: MOTION_EASE }}
            className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] p-4 sm:p-5 space-y-3.5"
          >
            <div className="flex items-center justify-between">
              <p className="text-[11.5px] font-extrabold uppercase tracking-[0.08em] leading-[1.4] text-zinc-500 dark:text-zinc-400">
                Instant NCERT Navigator
              </p>
              <span className="px-2 py-0.5 rounded-lg border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 font-mono text-[11px] font-extrabold leading-[1.2] tabular-nums text-zinc-500 dark:text-zinc-400">
                ⌘K
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                triggerHaptic(10);
                onOpenGlobalSearch();
              }}
              className="w-full h-13 pl-4 pr-2 rounded-2xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-[#191B24] hover:border-emerald-400 dark:hover:border-emerald-500 transition-all active:translate-y-[2px] active:border-b-2 flex items-center justify-between gap-3 text-left cursor-pointer group"
            >
              <span className="flex items-center gap-2.5 text-[13.5px] font-bold leading-[1.4] text-zinc-500 dark:text-zinc-400 truncate">
                <Search className="w-4.5 h-4.5 shrink-0 text-zinc-400 dark:text-zinc-500" />
                <span className="truncate">
                  Jump to any chapter, NEET PYQ year, flashcard, or short note...
                </span>
              </span>
              <span className="w-9 h-9 rounded-xl bg-emerald-500 border-b-[3px] border-emerald-700 text-white flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:translate-x-0.5">
                <ArrowRight className="w-4 h-4 stroke-[2.6]" />
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { label: 'NCERT LineWise', onClick: () => onOpenView('linewise') },
                { label: 'Animal Kingdom', onClick: () => onStartChapter('ch1', 'study', 'all') },
                { label: '37-Year NEET PYQs', onClick: () => onOpenView('pyq') },
                { label: 'Short Notes', onClick: () => onOpenView('notes') },
                { label: 'NCERT Flashcards', onClick: () => onOpenView('revision') },
              ].map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => {
                    triggerHaptic(10);
                    chip.onClick();
                  }}
                  className="px-3 py-1.5 rounded-xl text-[12px] font-extrabold leading-[1.2] border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#191B24] text-zinc-600 dark:text-zinc-300 hover:border-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 hover:bg-emerald-50/70 dark:hover:bg-emerald-950/30 transition-all active:translate-y-[1px] active:border-b-2 cursor-pointer"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </motion.section>
        )}

        {/* 4. Hanging Clothesline Flashcards Widget (Duolingo Tactile Polaroids) */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, delay: 0.12, ease: MOTION_EASE }}
          className="relative overflow-hidden rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] px-5 py-5 sm:px-6 sm:py-6"
        >
          {/* Curved Clothesline String SVG */}
          <svg
            viewBox="0 0 800 72"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-0 left-0 w-full h-14 text-zinc-300 dark:text-zinc-700"
            aria-hidden="true"
          >
            <path
              d="M -10 12 Q 400 54 810 10"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeDasharray="6 6"
            />
          </svg>

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-3 md:max-w-[220px] shrink-0">
              <div>
                <p className="text-[11.5px] font-extrabold uppercase tracking-[0.08em] leading-[1.4] text-zinc-400 dark:text-zinc-400">
                  Revise with
                </p>
                <h2 className="text-[21px] font-black leading-[1.2] tracking-tight text-zinc-800 dark:text-zinc-50">
                  Flash Cards
                </h2>
              </div>
              <p className="text-[13.5px] font-bold leading-[1.4] text-zinc-500 dark:text-zinc-400">
                Flip high-yield NCERT tables, exceptions &amp; reactions in 2 minutes.
              </p>
              <button
                type="button"
                onClick={() => {
                  triggerHaptic(10);
                  if (onOpenRevisionHub) {
                    onOpenRevisionHub('flashcards');
                  } else {
                    onOpenView('revision');
                  }
                }}
                className="h-10 px-4 rounded-2xl text-[12.5px] font-black uppercase tracking-wide leading-[1.2] bg-indigo-500 hover:bg-indigo-400 dark:bg-indigo-600 dark:hover:bg-indigo-500 border-2 border-indigo-600 border-b-[4px] border-b-indigo-800 text-white inline-flex items-center gap-1.5 transition-all active:translate-y-[2px] active:border-b-2 cursor-pointer"
              >
                <span>Open Flashcards</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.8] shrink-0" />
              </button>
            </div>

            {/* 3 Pinned Duolingo Polaroid Cards (Unified Subject Colors) */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 flex-1 max-w-lg mx-auto md:mx-0">
              {[
                {
                  title: 'Biology',
                  count: flashcardCounts.bio,
                  baseTilt: -2.8,
                  swaySpan: 2.0,
                  swayDuration: 4.6,
                  swayDelay: 0.1,
                  cardTheme:
                    'border-emerald-200 border-b-emerald-300 dark:border-emerald-700/70 dark:border-b-emerald-900 bg-emerald-50/40 dark:bg-[#1B1D28] hover:border-emerald-400',
                  clipColor: 'bg-emerald-500 border-b-2 border-emerald-700',
                  countColor: 'text-emerald-700 dark:text-emerald-400',
                  illustration: (
                    <BiologyCellIllustration
                      className="w-10 h-10 sm:w-12 sm:h-12"
                      animated
                    />
                  ),
                },
                {
                  title: 'Chemistry',
                  count: flashcardCounts.chem,
                  baseTilt: 1.0,
                  swaySpan: 1.8,
                  swayDuration: 5.3,
                  swayDelay: 0.55,
                  cardTheme:
                    'border-sky-200 border-b-sky-300 dark:border-sky-700/70 dark:border-b-sky-900 bg-sky-50/40 dark:bg-[#1B1D28] hover:border-sky-400',
                  clipColor: 'bg-sky-500 border-b-2 border-sky-700',
                  countColor: 'text-sky-700 dark:text-sky-400',
                  illustration: (
                    <ChemistryIllustration
                      className="w-10 h-10 sm:w-12 sm:h-12"
                      animated
                    />
                  ),
                },
                {
                  title: 'Physics',
                  count: flashcardCounts.phy,
                  baseTilt: 2.8,
                  swaySpan: 2.1,
                  swayDuration: 4.9,
                  swayDelay: 0.95,
                  cardTheme:
                    'border-indigo-200 border-b-indigo-300 dark:border-indigo-700/70 dark:border-b-indigo-900 bg-indigo-50/40 dark:bg-[#1B1D28] hover:border-indigo-400',
                  clipColor: 'bg-indigo-500 border-b-2 border-indigo-700',
                  countColor: 'text-indigo-700 dark:text-indigo-400',
                  illustration: (
                    <PhysicsIllustration
                      className="w-10 h-10 sm:w-12 sm:h-12"
                      animated
                    />
                  ),
                },
              ].map((deck, idx) => (
                <motion.button
                  key={deck.title}
                  type="button"
                  onClick={() => {
                    triggerHaptic(10);
                    if (onOpenRevisionHub) {
                      onOpenRevisionHub('flashcards');
                    } else {
                      onOpenView('revision');
                    }
                  }}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, y: 0, rotate: deck.baseTilt }
                      : { opacity: 0, y: -12, scale: 0.92, rotate: deck.baseTilt * 2.4 }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1, y: 0, rotate: deck.baseTilt }
                      : {
                          opacity: 1,
                          y: [0, -2, 0],
                          scale: 1,
                          rotate: [
                            deck.baseTilt - deck.swaySpan,
                            deck.baseTilt + deck.swaySpan,
                            deck.baseTilt - deck.swaySpan,
                          ],
                        }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          opacity: { duration: 0.32, delay: 0.12 + idx * 0.09, ease: MOTION_EASE },
                          scale: {
                            type: 'spring',
                            stiffness: 320,
                            damping: 22,
                            delay: 0.12 + idx * 0.09,
                          },
                          y: {
                            duration: deck.swayDuration * 0.85,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: deck.swayDelay,
                          },
                          rotate: {
                            duration: deck.swayDuration,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: deck.swayDelay,
                          },
                        }
                  }
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          rotate: 0,
                          y: -7,
                          scale: 1.05,
                          transition: { type: 'spring', stiffness: 380, damping: 18 },
                        }
                  }
                  whileTap={
                    shouldReduceMotion
                      ? undefined
                      : {
                          scale: 0.95,
                          y: -2,
                          transition: { type: 'spring', stiffness: 520, damping: 24 },
                        }
                  }
                  className={`group relative origin-top pt-4 pb-3 px-2.5 rounded-2xl border-2 border-b-[5px] ${deck.cardTheme} transition-[border-color] duration-150 flex flex-col items-center text-center cursor-pointer will-change-transform`}
                >
                  {/* Tactile colorful Duolingo clothespin clip */}
                  <span
                    aria-hidden="true"
                    className={`absolute -top-3 left-1/2 -translate-x-1/2 w-3 h-4.5 rounded-md ${deck.clipColor}`}
                  />
                  <div className="transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-translate-y-0.5">
                    {deck.illustration}
                  </div>
                  <p className="mt-2 text-[14.5px] font-black leading-[1.2] tracking-tight text-zinc-800 dark:text-zinc-100">
                    {deck.title}
                  </p>
                  <p className={`text-[11.5px] font-extrabold leading-[1.3] tabular-nums ${deck.countColor}`}>
                    {deck.count} cards
                  </p>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.section>
      </div>
    );
  }
);
