import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { User } from 'firebase/auth';
import {
  ArrowRight,
  ChevronRight,
  Clock,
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
  QuickAnalysisBookmarkIcon,
  QuickAnalysisMistakeIcon,
  QuickAnalysisTrophyIcon,
  ToolkitBioLabIcon,
  ToolkitBioVaultIcon,
  ToolkitOrganicLabIcon,
  ToolkitPyqIcon,
  ToolkitRevealIcon,
  ToolkitStudyPathIcon,
  ZoologyDnaIllustration,
} from './EdTechIllustrations';
import {
  CATALOG_CHAPTERS,
  CATALOG_CHAPTER_BY_ID,
  CATALOG_COUNTS,
  CATALOG_SUBJECT_TOTALS,
  CATALOG_TOTAL_CHAPTERS,
  CATALOG_TOTAL_PYQ_COUNT,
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
  formatDuration,
  formatShortDate,
  getChapterResumePreview,
  getTodayKey,
  makeResumeCursorKey,
} from '../utils/storage';
import { getDueMistakeEntries } from '../utils/spacedRepetitionCore';
import { loadTodayDailyChallengeResult } from '../utils/dailyChallengeStorage';
import { NeetGoalProfile } from '../utils/onboardingStorage';
import { computeEffectiveTotalXp, loadStudyPathStore } from '../utils/studyPathStorage';
import { StudyGoalAndHeatmap } from './StudyGoalAndHeatmap';
import { AnimatedNumber, MOTION_EASE } from './MotionPrimitives';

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
    onUpdateDailyGoal,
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
          ? Math.max(0, Math.min(720, Math.round((accuracy / 100) * 720)))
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
          bg: 'bg-[#FFF2F4] hover:bg-[#FFE7EB] dark:bg-rose-950/25 dark:hover:bg-rose-950/35 border-rose-200/60 dark:border-rose-500/20',
          bar: 'bg-blue-500',
          illustration: <PhysicsIllustration className="w-12 h-12 sm:w-14 sm:h-14" />,
          stat: subjectProgress.physics,
        },
        {
          id: 'chemistry' as const,
          label: 'Chemistry',
          bg: 'bg-[#EEF7FF] hover:bg-[#E1F0FF] dark:bg-sky-950/25 dark:hover:bg-sky-950/35 border-sky-200/60 dark:border-sky-500/20',
          bar: 'bg-amber-500',
          illustration: <ChemistryIllustration className="w-12 h-12 sm:w-14 sm:h-14" />,
          stat: subjectProgress.chemistry,
        },
        {
          id: 'botany' as const,
          label: 'Botany',
          bg: 'bg-[#EEFCF3] hover:bg-[#E0F8EA] dark:bg-emerald-950/25 dark:hover:bg-emerald-950/35 border-emerald-200/60 dark:border-emerald-500/20',
          bar: 'bg-emerald-500',
          illustration: <BiologyCellIllustration className="w-12 h-12 sm:w-14 sm:h-14" />,
          stat: subjectProgress.botany,
        },
        {
          id: 'zoology' as const,
          label: 'Zoology',
          bg: 'bg-[#F2F1FF] hover:bg-[#E8E6FF] dark:bg-indigo-950/25 dark:hover:bg-indigo-950/35 border-indigo-200/60 dark:border-indigo-500/20',
          bar: 'bg-indigo-500',
          illustration: <ZoologyDnaIllustration className="w-12 h-12 sm:w-14 sm:h-14" />,
          stat: subjectProgress.zoology,
        },
      ],
      [subjectProgress]
    );

    const studyPathXp = useMemo(
      () => computeEffectiveTotalXp(progress, loadStudyPathStore()),
      [progress]
    );

    const studyToolkitCards = useMemo(
      () => [
        {
          id: 'study-path' as const,
          title: 'Study Path',
          desc: 'Bite-sized 8-Q chapter quests, stars & XP tiers',
          metaNumber: studyPathXp > 0 ? studyPathXp.toLocaleString() : String(CATALOG_TOTAL_CHAPTERS),
          metaText: studyPathXp > 0 ? 'XP' : 'units',
          icon: <ToolkitStudyPathIcon className="w-11 h-11" />,
          hoverBorder: 'hover:border-indigo-400/75 dark:hover:border-indigo-400/55',
        },
        {
          id: 'organic-lab' as const,
          title: 'Organic Lab',
          desc: 'Tap-to-reveal NCERT organic conversions',
          metaNumber: '328',
          metaText: 'reactions',
          icon: <ToolkitOrganicLabIcon className="w-11 h-11" />,
          hoverBorder: 'hover:border-teal-400/70 dark:hover:border-teal-400/50',
        },
        {
          id: 'bio-lab' as const,
          title: 'Bio Lab',
          desc: 'Auto-masked NCERT diagrams with tap-to-reveal',
          metaNumber: String(CATALOG_COUNTS.bioLabVisuals),
          metaText: 'visuals',
          icon: <ToolkitBioLabIcon className="w-11 h-11" />,
          hoverBorder: 'hover:border-emerald-400/70 dark:hover:border-emerald-400/50',
        },
        {
          id: 'bio-vault' as const,
          title: 'Bio Vault',
          desc: 'Examples, Years, Scientists, Shapes & Sizes',
          metaNumber: String(CATALOG_COUNTS.bioVaultEntries),
          metaText: 'cards',
          icon: <ToolkitBioVaultIcon className="w-11 h-11" />,
          hoverBorder: 'hover:border-amber-400/70 dark:hover:border-amber-400/50',
        },
        {
          id: 'linewise' as const,
          title: 'NCERT LineWise',
          desc: 'Tap-to-reveal + Hinglish Audio Tutor',
          metaNumber: '19',
          metaText: 'PDFs',
          icon: <ToolkitRevealIcon className="w-11 h-11" />,
          hoverBorder: 'hover:border-emerald-400/60 dark:hover:border-emerald-400/45',
        },
        {
          id: 'pyq' as const,
          title: 'NEET PYQs',
          desc: '39-year solved archive & paper sprints (1988–2026)',
          metaNumber: CATALOG_TOTAL_PYQ_COUNT.toLocaleString(),
          metaText: 'PYQs',
          icon: <ToolkitPyqIcon className="w-11 h-11" />,
          hoverBorder: 'hover:border-indigo-400/70 dark:hover:border-indigo-400/50',
        },
      ],
      [studyPathXp]
    );

    return (
      <div className="space-y-5">
        {/* 1. Clean Top Header + Today's Goal + Continue Hero + Revise/Practice Split */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: MOTION_EASE }}
          className="space-y-4"
        >
          {/* Top Header: NEET Year + Dashboard Title + Indigo Days Left Badge */}
          <div className="flex items-center justify-between gap-4 px-0.5">
            <div className="min-w-0">
              <button
                type="button"
                onClick={handleCycleYear}
                title={`Target: ${countdown.dateLabel} (expected) — tap to switch year`}
                className="text-[12px] font-semibold uppercase tracking-[0.06em] leading-[1.4] text-zinc-600 dark:text-zinc-400 hover:text-[#1E1A66] dark:hover:text-indigo-300 transition-colors cursor-pointer tabular-nums"
              >
                NEET <span className="tabular-nums">{selectedYear}</span>
              </button>
              <h1 className="text-[22px] font-semibold leading-[1.2] tracking-normal text-[#1A1652] dark:text-zinc-50">
                Dashboard
              </h1>
            </div>

            <button
              type="button"
              onClick={handleCycleYear}
              title={`NEET ${selectedYear}: ${countdown.dateLabel} (expected) — tap to switch year`}
              className="shrink-0 min-w-[82px] px-4 py-2.5 rounded-2xl bg-[#1E1A66] hover:bg-[#27227C] dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white text-center shadow-[0_6px_18px_rgba(30,26,102,0.18)] transition-colors active:scale-[0.98] cursor-pointer"
            >
              <p className="text-[20px] font-semibold leading-[1.1] tracking-normal tabular-nums">
                <AnimatedNumber value={countdown.daysLeft} />
              </p>
              <p className="text-[12px] font-medium leading-[1.3] tracking-normal text-indigo-100 mt-1 whitespace-nowrap">
                days left
              </p>
            </button>
          </div>

          {/* Primary Row: Today's Goal + 7-Day Streak (left) & Deep Indigo Continue Card (right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* Today's Goal + 7-Day Streak Card */}
            {(() => {
              const goalRadius = 38;
              const goalCirc = 2 * Math.PI * goalRadius;
              const goalPct = Math.min(1, todayAttempted / Math.max(1, dailyGoal));
              const goalOffset = goalCirc * (1 - goalPct);
              const remainingQs = Math.max(0, dailyGoal - todayAttempted);

              return (
                <div className="lg:col-span-5 rounded-[22px] border border-zinc-200/80 dark:border-zinc-800/90 bg-white dark:bg-[#14151D] shadow-[0_6px_24px_rgba(26,22,82,0.05)] p-5 sm:p-6 flex flex-col justify-between gap-5">
                  <div className="flex items-center gap-4 sm:gap-5">
                    {/* Emerald Progress Ring */}
                    <div className="relative w-[88px] h-[88px] shrink-0">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 92 92" aria-hidden="true">
                        <circle
                          cx="46"
                          cy="46"
                          r={goalRadius}
                          fill="none"
                          strokeWidth="7.5"
                          className="stroke-zinc-200/85 dark:stroke-zinc-800"
                        />
                        <motion.circle
                          cx="46"
                          cy="46"
                          r={goalRadius}
                          fill="none"
                          strokeWidth="7.5"
                          strokeLinecap="round"
                          strokeDasharray={goalCirc}
                          initial={{ strokeDashoffset: goalCirc }}
                          animate={{ strokeDashoffset: goalOffset }}
                          transition={{ duration: 0.65, ease: MOTION_EASE }}
                          className="stroke-[#0E7A53] dark:stroke-emerald-400"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="text-[20px] font-semibold leading-[1.1] tracking-normal tabular-nums text-[#1A1652] dark:text-zinc-50">
                          <AnimatedNumber value={todayAttempted} />
                        </span>
                        <span className="font-mono text-[12px] font-normal leading-[1.4] tracking-normal tabular-nums text-zinc-600 dark:text-zinc-400 mt-1">
                          of {dailyGoal}
                        </span>
                      </div>
                    </div>

                    {/* Goal Copy & Streak */}
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-[12px] font-semibold uppercase tracking-[0.06em] leading-[1.4] text-zinc-600 dark:text-zinc-400">
                        Today&apos;s Goal
                      </p>
                      <p className="text-[19px] font-semibold leading-[1.25] tracking-normal tabular-nums text-[#1A1652] dark:text-zinc-50">
                        {remainingQs === 0 ? (
                          'Daily goal complete!'
                        ) : (
                          <>
                            <span className="tabular-nums">{remainingQs}</span>{' '}
                            {remainingQs === 1 ? 'question' : 'questions'} to go
                          </>
                        )}
                      </p>
                      <p className="pt-0.5 inline-flex items-center gap-1.5 text-[13px] font-medium leading-[1.4] tracking-normal tabular-nums text-[#8C5319] dark:text-amber-300">
                        <VectorStreakFlame
                          className={`w-3.5 h-3.5 shrink-0 ${
                            stats.streak > 0
                              ? 'text-[#A16207] dark:text-amber-400'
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
                      </p>
                    </div>
                  </div>

                  {/* 7-Day Activity Checkmark Strip */}
                  <div className="grid grid-cols-7 gap-1.5 pt-1">
                    {last7Days.map((day) => (
                      <div key={day.key} className="flex flex-col items-center gap-1.5">
                        <div
                          title={`${day.key}: ${day.attempted} Qs`}
                          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors ${
                            day.completed
                              ? 'bg-[#0E7A53] dark:bg-emerald-500 text-white'
                              : day.isToday
                              ? 'bg-[#E6F6F0] dark:bg-emerald-500/15 border-2 border-[#0E7A53] dark:border-emerald-400 text-[#0E7A53] dark:text-emerald-300'
                              : 'bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200/90 dark:border-zinc-700/80 text-zinc-400'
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
                                d="M3.5 8.4L6.6 11.4L12.7 5.2"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          ) : null}
                        </div>
                        <span
                          className={`text-[12px] font-semibold leading-[1.4] tracking-normal ${
                            day.isToday
                              ? 'text-[#1A1652] dark:text-zinc-100'
                              : 'text-zinc-600 dark:text-zinc-400'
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

            {/* Deep Indigo "Continue Where You Left" Card */}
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
                <div className="lg:col-span-7 rounded-[24px] bg-[#1E1A66] dark:bg-[#1C185B] text-white p-5 sm:p-6 shadow-[0_12px_32px_rgba(30,26,102,0.18)] flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    {/* Top Badge & Restart Trigger */}
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/10 text-[12px] font-medium leading-[1.4] tracking-normal text-[#6EE7B7] whitespace-nowrap">
                        {SUBJECT_LABELS[activeSubj]} · Ch.{' '}
                        <span className="font-mono font-normal tabular-nums ml-0.5">
                          {(activeChapter?.code ?? '01').padStart(2, '0')}
                        </span>
                      </span>

                      {resumeTarget?.preview.canResume && (
                        <button
                          type="button"
                          onClick={() =>
                            onStartChapter(resumeTarget.chapter.id, 'study', 'all', {
                              startFromBeginning: true,
                            })
                          }
                          className="inline-flex items-center gap-1.5 text-[13px] font-medium leading-[1.4] tracking-normal text-indigo-100 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 px-1.5 rounded-lg"
                        >
                          <VectorResetLoop className="w-3.5 h-3.5 shrink-0" />
                          <span>Restart</span>
                        </button>
                      )}
                    </div>

                    {/* Chapter Title */}
                    <div>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.06em] leading-[1.4] text-indigo-200">
                        {resumeTarget ? 'Continue Where You Left' : 'Start Your First Sprint'}
                      </p>
                      <h2 className="mt-1 text-[19px] font-semibold leading-[1.25] tracking-normal text-white">
                        {activeChapter?.title ?? 'Animal Kingdom'}
                      </h2>
                    </div>

                    {/* Emerald-on-Indigo Progress Bar */}
                    <div>
                      <div className="h-2 w-full rounded-full bg-white/15 overflow-hidden">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{
                            scaleX: progressRatio > 0 ? Math.max(0.06, progressRatio) : 0,
                          }}
                          transition={{ duration: 0.45, ease: MOTION_EASE }}
                          className="h-full w-full origin-left rounded-full bg-[#22C58B]"
                        />
                      </div>
                      <div className="mt-2 flex items-center justify-between font-mono text-[12px] font-normal leading-[1.4] tracking-normal tabular-nums text-indigo-100">
                        <span>
                          {resumeTarget
                            ? `Q.${qCurrent} of ${qTotal}`
                            : `${qTotal} NCERT questions`}
                        </span>
                        <span>{completionPct}% done</span>
                      </div>
                    </div>
                  </div>

                  {/* Crisp Full-Width White Primary CTA */}
                  <button
                    type="button"
                    onClick={() =>
                      resumeTarget
                        ? onStartChapter(resumeTarget.chapter.id, 'study', 'all', {
                            resumeQuestionId: resumeTarget.preview.questionId,
                          })
                        : onStartChapter(activeChapter?.id ?? 'ch1', 'study', 'all')
                    }
                    className="w-full h-12 sm:h-[52px] rounded-2xl bg-white hover:bg-indigo-50 text-[#1A1652] text-[15px] font-semibold leading-[1.3] tracking-normal tabular-nums shadow-sm active:scale-[0.985] transition-all duration-150 inline-flex items-center justify-center gap-2 cursor-pointer"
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

          {/* Secondary Action Pair: REVISE (Warm Cream) & PRACTICE (Crisp White + Emerald Outline) */}
          <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
            {/* Left: REVISE Card */}
            <div className="rounded-[22px] bg-[#FDF5DC] dark:bg-amber-950/30 border border-[#F3E2AE] dark:border-amber-500/25 p-4 sm:p-5 flex flex-col justify-between gap-4">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] leading-[1.4] text-[#8A510F] dark:text-amber-300">
                  Revise
                </p>
                <p className="mt-1.5 text-[30px] font-semibold leading-[1.1] tracking-normal tabular-nums text-[#6B3B06] dark:text-amber-100">
                  <AnimatedNumber
                    value={
                      dueMistakes.length > 0
                        ? dueMistakes.length
                        : stats.activeMistakes > 0
                        ? stats.activeMistakes
                        : CATALOG_COUNTS.flashcardsTotal
                    }
                  />
                </p>
                <p className="mt-1.5 text-[13px] font-normal leading-[1.4] tracking-normal text-[#7A4409] dark:text-amber-200">
                  {dueMistakes.length > 0
                    ? dueMistakes.length === 1
                      ? 'card due today'
                      : 'cards due today'
                    : stats.activeMistakes > 0
                    ? 'mistakes to review'
                    : 'cards ready today'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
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
                className="w-full h-11 rounded-2xl bg-[#8A4F0B] hover:bg-[#734007] dark:bg-amber-600 dark:hover:bg-amber-500 text-white text-[14px] font-semibold leading-[1.3] tracking-normal transition-colors active:scale-[0.98] cursor-pointer whitespace-nowrap"
              >
                Review now
              </button>
            </div>

            {/* Right: PRACTICE Card */}
            <div className="rounded-[22px] bg-white dark:bg-[#14151D] border border-zinc-200/80 dark:border-zinc-800/90 shadow-[0_6px_20px_rgba(26,22,82,0.04)] p-4 sm:p-5 flex flex-col justify-between gap-4">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] leading-[1.4] text-[#0E7A53] dark:text-emerald-400">
                  Practice
                </p>
                <p className="mt-1.5 text-[30px] font-semibold leading-[1.1] tracking-normal tabular-nums text-[#1A1652] dark:text-zinc-50">
                  {todayChallengeResult ? (
                    <>
                      {todayChallengeResult.correct}
                      <span className="text-[20px] font-semibold text-zinc-600 dark:text-zinc-400">
                        /10
                      </span>
                    </>
                  ) : (
                    '10'
                  )}
                </p>
                <p className="mt-1.5 text-[13px] font-normal leading-[1.4] tracking-normal text-zinc-600 dark:text-zinc-400">
                  {todayChallengeResult ? 'Daily traps done' : 'Daily traps'}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onStartDailyChallenge
                    ? onStartDailyChallenge()
                    : onStartChapter('ch1', 'study', 'all')
                }
                className="w-full h-11 rounded-2xl border-2 border-[#0E7A53] dark:border-emerald-500/80 bg-white dark:bg-transparent hover:bg-emerald-50 dark:hover:bg-emerald-500/10 text-[#0E7A53] dark:text-emerald-400 text-[14px] font-semibold leading-[1.3] tracking-normal transition-colors active:scale-[0.98] cursor-pointer whitespace-nowrap"
              >
                {todayChallengeResult ? 'Retry' : 'Start'}
              </button>
            </div>
          </div>
        </motion.section>

        {/* 2. Quick Practice — Subject Pastel Illustration Cards (TrackPrep Signature, Upgraded!) */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, delay: 0.04, ease: MOTION_EASE }}
          className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800/90 bg-white dark:bg-[#14151D] shadow-[0_2px_14px_rgba(30,27,94,0.03)] p-4 sm:p-5 space-y-3.5"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-[19px] font-semibold leading-[1.25] tracking-normal text-zinc-900 dark:text-zinc-100">
                Quick practice
              </h2>
              <p className="font-mono text-[12px] font-normal leading-[1.4] tracking-normal tabular-nums text-zinc-600 dark:text-zinc-400">
                {CATALOG_TOTAL_CHAPTERS} NCERT chapters · {stats.totalQuestions.toLocaleString()} questions
              </p>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[12px] font-semibold leading-[1.4] tracking-normal bg-emerald-500/12 text-emerald-700 dark:text-emerald-300">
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
                  onClick={() => handleOpenSubject(subj.id)}
                  className={`group rounded-2xl border p-4 text-center transition-all duration-150 active:scale-[0.97] active:duration-[120ms] cursor-pointer flex flex-col items-center justify-between gap-2.5 ${subj.bg}`}
                >
                  <div className="transition-transform duration-200 ease-out group-hover:scale-[1.08] group-hover:-translate-y-0.5">
                    {subj.illustration}
                  </div>
                  <div className="w-full space-y-1">
                    <p className="text-[15px] font-semibold leading-[1.3] tracking-normal text-zinc-900 dark:text-zinc-100">
                      {subj.label}
                    </p>
                    <p className="font-mono text-[12px] font-normal leading-[1.4] tracking-normal tabular-nums text-zinc-600 dark:text-zinc-400">
                      {subj.stat.chapters} ch · {subj.stat.attempted}/{subj.stat.total}
                    </p>
                    <div className="mx-auto max-w-[92px] h-1 rounded-full bg-black/[0.06] dark:bg-white/10 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${subj.bar} transition-all duration-300`}
                        style={{ width: `${Math.max(pct > 0 ? 6 : 0, pct)}%` }}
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
            className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800/90 bg-white dark:bg-[#14151D] shadow-[0_2px_14px_rgba(30,27,94,0.03)] p-4 sm:p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] leading-[1.4] text-zinc-600 dark:text-zinc-400">
                Instant NCERT Navigator
              </p>
              <span className="font-mono text-[12px] font-normal leading-[1.4] tracking-normal tabular-nums text-zinc-600 dark:text-zinc-400">
                ⌘K
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenGlobalSearch}
              className="w-full h-12 pl-4 pr-2 rounded-full border border-zinc-200 dark:border-zinc-700/80 bg-[#FAFAFD] dark:bg-[#191B24] hover:border-indigo-400/60 dark:hover:border-indigo-400/50 transition-colors flex items-center justify-between gap-3 text-left cursor-pointer group"
            >
              <span className="flex items-center gap-2.5 text-[13px] font-normal leading-[1.4] tracking-normal text-zinc-600 dark:text-zinc-400 truncate">
                <Search className="w-4 h-4 shrink-0 text-zinc-500 dark:text-zinc-400" />
                <span className="truncate">
                  Jump to any chapter, NEET PYQ year, flashcard, or short note...
                </span>
              </span>
              <span className="w-8 h-8 rounded-full bg-[#1E1B5E] dark:bg-indigo-500 text-white flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:translate-x-0.5">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-1.5">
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
                  onClick={chip.onClick}
                  className="px-3 py-1 rounded-full text-[12px] font-medium leading-[1.4] tracking-normal border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#181922] text-zinc-600 dark:text-zinc-300 hover:border-indigo-400/50 hover:text-[#1E1B5E] dark:hover:text-indigo-300 transition-colors cursor-pointer"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </motion.section>
        )}

        {/* 4. Hanging Clothesline Flashcards Widget (TrackPrep Signature + Tactile Motion) */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, delay: 0.12, ease: MOTION_EASE }}
          className="relative overflow-hidden rounded-2xl border border-zinc-200/80 dark:border-zinc-800/90 bg-white dark:bg-[#14151D] shadow-[0_2px_14px_rgba(30,27,94,0.03)] px-5 py-5 sm:px-6 sm:py-6"
        >
          {/* Delicate Curved Clothesline String SVG */}
          <svg
            viewBox="0 0 800 72"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-0 left-0 w-full h-14 text-zinc-300/80 dark:text-zinc-700/80"
            aria-hidden="true"
          >
            <path
              d="M -10 12 Q 400 54 810 10"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </svg>

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-2.5 md:max-w-[210px] shrink-0">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] leading-[1.4] text-zinc-600 dark:text-zinc-400">
                  Revise with
                </p>
                <h2 className="text-[19px] font-semibold leading-[1.25] tracking-normal text-zinc-900 dark:text-zinc-50">
                  Flash Cards
                </h2>
              </div>
              <p className="text-[13px] font-normal leading-[1.4] tracking-normal text-zinc-600 dark:text-zinc-400">
                Flip high-yield NCERT tables, exceptions &amp; reactions in 2 minutes.
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenRevisionHub ? onOpenRevisionHub('flashcards') : onOpenView('revision')
                }
                className="h-8 px-3.5 rounded-full text-[14px] font-semibold leading-[1.3] tracking-normal bg-[#1E1B5E] hover:bg-[#2A267A] dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Open Flashcards</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>

            {/* 3 Pinned Polaroid Cards */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 flex-1 max-w-lg mx-auto md:mx-0">
              {[
                {
                  title: 'Biology',
                  count: flashcardCounts.bio,
                  baseTilt: -2.8,
                  swaySpan: 2.0,
                  swayDuration: 4.6,
                  swayDelay: 0.1,
                  hoverAccent:
                    'hover:border-emerald-300/90 dark:hover:border-emerald-500/50 hover:shadow-[0_14px_28px_-6px_rgba(16,185,129,0.22)]',
                  clipHover: 'group-hover:bg-emerald-400 dark:group-hover:bg-emerald-500',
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
                  hoverAccent:
                    'hover:border-sky-300/90 dark:hover:border-sky-500/50 hover:shadow-[0_14px_28px_-6px_rgba(14,165,233,0.22)]',
                  clipHover: 'group-hover:bg-sky-400 dark:group-hover:bg-sky-500',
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
                  hoverAccent:
                    'hover:border-rose-300/90 dark:hover:border-rose-500/50 hover:shadow-[0_14px_28px_-6px_rgba(244,63,94,0.22)]',
                  clipHover: 'group-hover:bg-rose-400 dark:group-hover:bg-rose-500',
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
                  onClick={() =>
                    onOpenRevisionHub ? onOpenRevisionHub('flashcards') : onOpenView('revision')
                  }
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
                  className={`group relative origin-top pt-4 pb-3 px-2.5 rounded-xl border border-zinc-200/90 dark:border-zinc-700/80 bg-white dark:bg-[#1B1D28] shadow-[0_6px_18px_rgba(30,27,94,0.06)] ${deck.hoverAccent} transition-[border-color,box-shadow] duration-200 flex flex-col items-center text-center cursor-pointer will-change-transform`}
                >
                  {/* Little clothespin clip */}
                  <span
                    aria-hidden="true"
                    className={`absolute -top-2.5 left-1/2 -translate-x-1/2 w-2.5 h-4 rounded-sm bg-zinc-300 dark:bg-zinc-600 shadow-2xs transition-colors duration-200 ${deck.clipHover}`}
                  />
                  <div className="transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-translate-y-0.5">
                    {deck.illustration}
                  </div>
                  <p className="mt-2 text-[15px] font-semibold leading-[1.3] tracking-normal text-zinc-900 dark:text-zinc-100">
                    {deck.title}
                  </p>
                  <p className="font-mono text-[12px] font-normal leading-[1.4] tracking-normal tabular-nums text-zinc-600 dark:text-zinc-400">
                    {deck.count} cards
                  </p>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 5. Study Modes Toolkit (2x2 Tactile Cards) */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, delay: 0.16, ease: MOTION_EASE }}
          className="space-y-2.5"
        >
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.06em] leading-[1.4] text-zinc-600 dark:text-zinc-400 px-1">
            Study Modes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {studyToolkitCards.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => onOpenView(card.id)}
                className={`group text-left p-4 rounded-2xl border border-zinc-200/85 dark:border-zinc-800/90 bg-white dark:bg-[#14151D] shadow-[0_2px_10px_rgba(30,27,94,0.03)] ${card.hoverBorder} transition-all duration-150 active:scale-[0.98] active:duration-[120ms] cursor-pointer flex items-center justify-between gap-3.5 ${
                  studyToolkitCards.length % 2 === 1 && card.id === 'study-path' ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="shrink-0 transition-transform duration-200 ease-out group-hover:scale-[1.07]">
                    {card.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[15px] font-semibold leading-[1.3] tracking-normal text-zinc-900 dark:text-zinc-100 truncate">
                      {card.title}
                    </p>
                    <p className="text-[13px] font-normal leading-[1.4] tracking-normal text-zinc-600 dark:text-zinc-400 mt-0.5 truncate">
                      {card.desc}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800/90 text-[12px] font-medium leading-[1.4] tracking-normal text-zinc-700 dark:text-zinc-300 whitespace-nowrap">
                    {card.metaNumber && (
                      <span className="font-mono font-normal tabular-nums">
                        {card.metaNumber}
                      </span>
                    )}
                    {card.metaNumber && card.metaText ? ' ' : ''}
                    {card.metaText && <span>{card.metaText}</span>}
                  </span>
                  <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-[#1E1B5E] dark:group-hover:text-indigo-300 transition-transform duration-200 ease-out group-hover:translate-x-1 shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </motion.section>

        {/* 6. Quick Analysis & Performance Card (TrackPrep Grouped Card + Compact Bento Stats) */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, delay: 0.2, ease: MOTION_EASE }}
          className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800/90 bg-white dark:bg-[#14151D] shadow-[0_2px_14px_rgba(30,27,94,0.03)] overflow-hidden"
        >
          {/* 3-Column Compact Performance Strip */}
          <div className="grid grid-cols-3 divide-x divide-zinc-100 dark:divide-zinc-800/90 border-b border-zinc-100 dark:border-zinc-800/90">
            <div className="p-4 text-center">
              <p className="text-[30px] font-semibold leading-[1.1] tracking-normal tabular-nums text-zinc-900 dark:text-zinc-50">
                <AnimatedNumber value={stats.totalAttempted} />
              </p>
              <p className="mt-0.5 text-[13px] font-normal leading-[1.4] tracking-normal text-zinc-600 dark:text-zinc-400">
                Solved
              </p>
            </div>
            <div className="p-4 text-center">
              {stats.totalAttempted === 0 ? (
                <>
                  <p className="text-[30px] font-semibold leading-[1.1] tracking-normal tabular-nums text-zinc-400 dark:text-zinc-500">
                    —
                  </p>
                  <p className="mt-0.5 text-[13px] font-normal leading-[1.4] tracking-normal text-zinc-600 dark:text-zinc-400">
                    Solve 5 Qs to unlock
                  </p>
                </>
              ) : (
                <>
                  <p
                    className={`text-[30px] font-semibold leading-[1.1] tracking-normal tabular-nums ${
                      stats.accuracy >= 75
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : stats.accuracy >= 50
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-red-500 dark:text-red-400'
                    }`}
                  >
                    <AnimatedNumber value={stats.accuracy} suffix="%" />
                  </p>
                  <p className="mt-0.5 text-[13px] font-normal leading-[1.4] tracking-normal text-zinc-600 dark:text-zinc-400">
                    Right
                  </p>
                </>
              )}
            </div>
            <div className="p-4 text-center">
              {stats.totalAttempted === 0 ? (
                <>
                  <p className="text-[30px] font-semibold leading-[1.1] tracking-normal tabular-nums text-zinc-400 dark:text-zinc-500">
                    —
                  </p>
                  <p className="mt-0.5 text-[13px] font-normal leading-[1.4] tracking-normal text-zinc-600 dark:text-zinc-400">
                    Net NEET score
                  </p>
                </>
              ) : (
                <>
                  <p
                    className={`text-[30px] font-semibold leading-[1.1] tracking-normal tabular-nums ${
                      stats.netScore >= 0
                        ? 'text-[#1E1B5E] dark:text-indigo-300'
                        : 'text-red-500 dark:text-red-400'
                    }`}
                  >
                    <AnimatedNumber
                      value={stats.netScore}
                      prefix={stats.netScore > 0 ? '+' : ''}
                    />
                  </p>
                  <p className="mt-0.5 text-[13px] font-normal leading-[1.4] tracking-normal text-zinc-600 dark:text-zinc-400">
                    Net score (<span className="font-mono text-[12px] tabular-nums">+4/-1</span>)
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Quick Analysis Rows */}
          <div className="px-4 sm:px-5 pt-3.5 pb-1">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.06em] leading-[1.4] text-zinc-600 dark:text-zinc-400">
              Quick analysis
            </h2>
          </div>

          <div className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
            <button
              type="button"
              onClick={() => onOpenView('mistakes')}
              className="group w-full px-4 sm:px-5 py-3.5 text-left hover:bg-[#F8F9FD] dark:hover:bg-[#191B24] active:scale-[0.995] transition-all duration-150 flex items-center justify-between gap-4 cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <QuickAnalysisMistakeIcon className="w-8 h-8 shrink-0 transition-transform duration-200 group-hover:scale-[1.06]" />
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold leading-[1.3] tracking-normal text-zinc-900 dark:text-zinc-100">
                    Mistake Book
                  </p>
                  <p className="text-[13px] font-normal leading-[1.4] tracking-normal text-zinc-600 dark:text-zinc-400 truncate">
                    {dueMistakes.length > 0 ? (
                      <>
                        <span className="font-mono text-[12px] font-normal tabular-nums text-amber-700 dark:text-amber-400">
                          {dueMistakes.length}
                        </span>{' '}
                        due for review ·{' '}
                        <span className="font-mono text-[12px] font-normal tabular-nums">
                          {stats.masteredMistakes}
                        </span>{' '}
                        mastered
                      </>
                    ) : (
                      'Questions you missed to fix with SRS'
                    )}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono text-[12px] font-normal leading-[1.4] tracking-normal tabular-nums text-zinc-900 dark:text-zinc-100">
                  <AnimatedNumber value={stats.activeMistakes} />
                </span>
                <ChevronRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-transform duration-150 group-hover:translate-x-1" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenView('analysis')}
              className="group w-full px-4 sm:px-5 py-3.5 text-left hover:bg-[#F8F9FD] dark:hover:bg-[#191B24] active:scale-[0.995] transition-all duration-150 flex items-center justify-between gap-4 cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <QuickAnalysisTrophyIcon className="w-8 h-8 shrink-0 transition-transform duration-200 group-hover:scale-[1.06]" />
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold leading-[1.3] tracking-normal text-zinc-900 dark:text-zinc-100">
                    Predicted NEET Score
                  </p>
                  <p className="text-[13px] font-normal leading-[1.4] tracking-normal text-zinc-600 dark:text-zinc-400 truncate">
                    Section accuracy · Mastery matrix · Rank &amp; speed analytics
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono text-[12px] font-normal leading-[1.4] tracking-normal tabular-nums text-zinc-900 dark:text-zinc-100">
                  {stats.predictedScore !== null ? `${stats.predictedScore}/720` : '—'}
                </span>
                <ChevronRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-transform duration-150 group-hover:translate-x-1" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenView('bookmarks')}
              className="group w-full px-4 sm:px-5 py-3.5 text-left hover:bg-[#F8F9FD] dark:hover:bg-[#191B24] active:scale-[0.995] transition-all duration-150 flex items-center justify-between gap-4 cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <QuickAnalysisBookmarkIcon className="w-8 h-8 shrink-0 transition-transform duration-200 group-hover:scale-[1.06]" />
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold leading-[1.3] tracking-normal text-zinc-900 dark:text-zinc-100">
                    Bookmarked
                  </p>
                  <p className="text-[13px] font-normal leading-[1.4] tracking-normal text-zinc-600 dark:text-zinc-400 truncate">
                    High-yield NCERT questions you saved
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono text-[12px] font-normal leading-[1.4] tracking-normal tabular-nums text-zinc-900 dark:text-zinc-100">
                  <AnimatedNumber value={stats.bookmarksCount} />
                </span>
                <ChevronRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-transform duration-150 group-hover:translate-x-1" />
              </div>
            </button>
          </div>
        </motion.section>

        {/* 7. Daily Study Goal */}
        <StudyGoalAndHeatmap
          mode="goal-only"
          dailyActivity={progress.dailyActivity}
          dailyGoal={progress.dailyGoal}
          onUpdateDailyGoal={onUpdateDailyGoal}
        />

        {/* 9. Recent Sessions */}
        {progress.sessions.length > 0 && (
          <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800/90 bg-white dark:bg-[#14151D] shadow-[0_2px_14px_rgba(30,27,94,0.03)] p-5 sm:p-6">
            <h2 className="text-[19px] font-semibold leading-[1.25] tracking-normal text-zinc-900 dark:text-zinc-100 mb-4 flex items-center gap-2">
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
                    className="py-3 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-[15px] font-semibold leading-[1.3] tracking-normal text-zinc-900 dark:text-zinc-100">
                        {session.chapterLabel}
                      </div>
                      <div className="text-[13px] font-normal leading-[1.4] tracking-normal text-zinc-600 dark:text-zinc-400 mt-0.5">
                        {session.mode === 'test' ? 'Timed Test' : 'Study Session'} ·{' '}
                        {formatShortDate(session.timestamp)} ·{' '}
                        <span className="font-mono text-[12px] font-normal tabular-nums">
                          {formatDuration(session.durationSec)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 font-mono text-[12px] font-normal leading-[1.4] tracking-normal tabular-nums">
                      <span className="text-zinc-600 dark:text-zinc-400">
                        {session.correct}/{session.attempted} right
                      </span>
                      <span
                        className={
                          session.accuracy >= 75
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : session.accuracy >= 50
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-red-600 dark:text-red-400'
                        }
                      >
                        {session.accuracy}%
                      </span>
                      <span className="text-zinc-900 dark:text-zinc-100">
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
