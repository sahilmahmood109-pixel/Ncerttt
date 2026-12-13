import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { User } from 'firebase/auth';
import {
  ArrowRight,
  ChevronRight,
  Clock,
  FlaskConical,
  Layers,
  Search,
} from 'lucide-react';
import {
  VectorBoltSpark,
  VectorPlaySolid,
  VectorResetLoop,
  VectorShareArrow,
  VectorStackDue,
  VectorStreakFlame,
} from './DashboardIcons';
import {
  BiologyCellIllustration,
  ChemistryIllustration,
  PhysicsIllustration,
  QuickAnalysisBookmarkIcon,
  QuickAnalysisMistakeIcon,
  QuickAnalysisTrophyIcon,
  StudyMascotDoodle,
  ToolkitMockIcon,
  ToolkitNotesIcon,
  ToolkitOrganicLabIcon,
  ToolkitPyqIcon,
  ToolkitRevealIcon,
  ZoologyDnaIllustration,
} from './EdTechIllustrations';
import {
  ALL_QUESTIONS,
  BOTANY_CHAPTERS,
  CHAPTERS,
  CHAPTER_BY_ID,
  CHEMISTRY_CHAPTERS,
  PHYSICS_CHAPTERS,
  ZOOLOGY_CHAPTERS,
} from '../data';
import { CURATED_NCERT_FLASHCARDS } from '../data/flashcards';
import { SHORT_NOTE_CHAPTERS } from '../data/shortNotes';
import {
  ChapterMeta,
  ClassLevel,
  Question,
  SECTION_SHORT_LABELS,
  SUBJECT_ACCENTS,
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
} from '../utils/storage';
import { getDueMistakes } from '../utils/spacedRepetition';
import { loadTodayDailyChallengeResult } from '../utils/dailyChallenge';
import { NeetGoalProfile } from '../utils/onboardingStorage';
import { StudyGoalAndHeatmap } from './StudyGoalAndHeatmap';
import { AnimatedGoalRing, AnimatedNumber, MOTION_EASE } from './MotionPrimitives';

const SUBJECT_SHORT_CODES: Record<SubjectId, string> = {
  zoology: 'Zoo',
  botany: 'Bot',
  chemistry: 'Chem',
  physics: 'Phy',
};

const SubjectTabDnaIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4.5 2c0 3 7 3 7 6s-7 3-7 6" />
    <path d="M11.5 2c0 3-7 3-7 6s7 3 7 6" />
    <path d="M5.5 4.5h5M5.5 11.5h5" />
  </svg>
);

const SubjectTabLeafIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M13 3C7.5 3 3.5 6.2 3.5 11.5c0 .7.1 1.1.1 1.1s.5.1 1.1.1C10 12.7 13 8.8 13 3Z" />
    <path d="M3 13l5.5-5.5" />
  </svg>
);

const SubjectTabAtomIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="8" cy="8" r="1.2" fill="currentColor" stroke="none" />
    <ellipse cx="8" cy="8" rx="6" ry="2.6" transform="rotate(35 8 8)" />
    <ellipse cx="8" cy="8" rx="6" ry="2.6" transform="rotate(-35 8 8)" />
  </svg>
);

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
  onStartDailyChallenge?: () => void;
  onOpenGoalSetup?: () => void;
  onSelectTargetYear?: (year: 2026 | 2027 | 2028) => void;
  onOpenGlobalSearch?: () => void;
  onOpenChaptersWithSubject?: (subject: SubjectId) => void;
  onOpenShareCard?: () => void;
  onOpenView: (
    view:
      | 'chapters'
      | 'linewise'
      | 'organic-lab'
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
    onStartDailyChallenge,
    onOpenGoalSetup,
    onSelectTargetYear,
    onOpenGlobalSearch,
    onOpenChaptersWithSubject,
    onOpenShareCard,
    onOpenView,
    onOpenRevisionHub,
    onUpdateDailyGoal,
  }) => {
    const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
    const [classFilter, setClassFilter] = useState<'all' | ClassLevel>('all');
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
    const dueMistakes = useMemo(() => getDueMistakes(progress), [progress]);
    const todayChallengeResult = useMemo(
      () => loadTodayDailyChallengeResult(todayKey),
      [todayKey, progress.sessions.length]
    );

    const flashcardCounts = useMemo(() => {
      let bio = 0;
      let chem = 0;
      let phy = 0;
      for (const c of CURATED_NCERT_FLASHCARDS) {
        if (c.subject === 'botany' || c.subject === 'zoology') bio++;
        else if (c.subject === 'chemistry') chem++;
        else if (c.subject === 'physics') phy++;
      }
      return { bio, chem, phy };
    }, []);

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
        totalQuestions: ALL_QUESTIONS.length,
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
      const calc = (chapters: ChapterMeta[]) => {
        let total = 0;
        let attempted = 0;
        for (const ch of chapters) {
          total += ch.questions.length;
          for (const q of ch.questions) {
            if (progress.attempts[q.id]) attempted++;
          }
        }
        return { chapters: chapters.length, total, attempted };
      };
      return {
        physics: calc(PHYSICS_CHAPTERS),
        chemistry: calc(CHEMISTRY_CHAPTERS),
        botany: calc(BOTANY_CHAPTERS),
        zoology: calc(ZOOLOGY_CHAPTERS),
      };
    }, [progress.attempts]);

    const sectionStats = useMemo(() => {
      const sections: SectionType[] = ['liners', 'ar', 'mcq', 'pyq', 'module'];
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

    const primaryCtaLabel = useMemo(() => {
      if (!resumeTarget) return 'Start Chapter 1';
      const subjShort = SUBJECT_SHORT_CODES[resumeTarget.chapter.subject ?? 'zoology'];
      const qSuffix = resumeTarget.preview.canResume
        ? ` · Q.${resumeTarget.preview.questionNumber}`
        : '';
      return `Resume ${subjShort} Ch. ${resumeTarget.chapter.code}${qSuffix}`;
    }, [resumeTarget]);

    const handleYearClick = (yr: 2026 | 2027 | 2028) => {
      setSelectedYear(yr);
      onSelectTargetYear?.(yr);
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

    const studyToolkitCards = useMemo(
      () => [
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
          id: 'linewise' as const,
          title: 'NCERT LineWise',
          desc: 'Tap-to-reveal + Hinglish Audio Tutor',
          metaNumber: '19',
          metaText: 'PDFs',
          icon: <ToolkitRevealIcon className="w-11 h-11" />,
          hoverBorder: 'hover:border-emerald-400/60 dark:hover:border-emerald-400/45',
        },
        {
          id: 'notes' as const,
          title: 'Short Notes',
          desc: 'High-yield PCB revision sheets',
          metaNumber: `${SHORT_NOTE_CHAPTERS.length}`,
          metaText: 'sheets',
          icon: <ToolkitNotesIcon className="w-11 h-11" />,
          hoverBorder: 'hover:border-blue-400/60 dark:hover:border-blue-400/45',
        },
        {
          id: 'pyq' as const,
          title: '37-Year PYQs',
          desc: 'Chapterwise NEET archive',
          metaNumber: '1988–2025',
          metaText: '',
          icon: <ToolkitPyqIcon className="w-11 h-11" />,
          hoverBorder: 'hover:border-indigo-400/60 dark:hover:border-indigo-400/45',
        },
        {
          id: 'builder' as const,
          title: 'Custom Mock',
          desc: 'Build a timed NEET exam paper',
          metaNumber: '',
          metaText: 'Timed builder',
          icon: <ToolkitMockIcon className="w-11 h-11" />,
          hoverBorder: 'hover:border-amber-400/60 dark:hover:border-amber-400/45',
        },
      ],
      []
    );

    return (
      <div className="space-y-5">
        {/* 1. TrackPrep-Inspired NEET Countdown + Active Mission Hero Card */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: MOTION_EASE }}
          className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800/90 bg-white dark:bg-[#14151D] shadow-[0_2px_14px_rgba(30,27,94,0.04)] overflow-hidden"
        >
          {/* Upper Countdown + Goal Ring Row */}
          <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-3 min-w-0">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl sm:text-4xl font-bold font-mono tabular-nums tracking-tight text-[#1E1B5E] dark:text-indigo-200 leading-none">
                    <AnimatedNumber value={countdown.daysLeft} />
                  </span>
                  <span className="text-sm font-semibold text-[#1E1B5E] dark:text-indigo-300">
                    Days
                  </span>
                </div>
                <div className="leading-tight">
                  <p className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    left for NEET <span className="font-mono tabular-nums">{selectedYear}</span>
                  </p>
                  <p className="text-[11px] italic text-zinc-500 dark:text-zinc-400">
                    {countdown.dateLabel} · expected
                  </p>
                </div>
              </div>

              {/* Year Selector Pills + Streak Badge + Goal Pill */}
              <div className="flex flex-wrap items-center gap-1.5">
                {NEET_YEARS.map((yr) => {
                  const active = selectedYear === yr;
                  return (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => handleYearClick(yr)}
                      className={`h-7 px-3 rounded-full text-[11px] font-semibold transition-all duration-150 cursor-pointer ${
                        active
                          ? 'bg-[#1E1B5E] text-white dark:bg-indigo-500 dark:text-white shadow-xs'
                          : 'bg-zinc-100/90 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/80 dark:hover:bg-zinc-700/80'
                      }`}
                    >
                      NEET <span className="font-mono tabular-nums">{yr}</span>
                    </button>
                  );
                })}

                <span className="inline-flex items-center gap-1 h-7 px-2.5 rounded-full text-[11px] border border-amber-500/25 bg-amber-50/90 dark:bg-amber-500/10 text-zinc-800 dark:text-zinc-200">
                  <VectorStreakFlame
                    className={`w-3.5 h-3.5 shrink-0 ${
                      stats.streak > 0
                        ? 'text-amber-500'
                        : 'text-zinc-400 dark:text-zinc-500'
                    } ${streakIgnited ? 'animate-ember-pulse' : ''}`}
                  />
                  <span className="font-mono font-semibold tabular-nums">
                    {stats.streak}
                  </span>
                  <span className="text-zinc-600 dark:text-zinc-400">day streak</span>
                </span>

                {onOpenGoalSetup && (
                  <button
                    type="button"
                    onClick={onOpenGoalSetup}
                    className="h-7 px-2.5 rounded-full text-[11px] font-medium border border-zinc-200 dark:border-zinc-700/80 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-indigo-400/60 transition-colors cursor-pointer"
                  >
                    Target <span className="font-mono tabular-nums font-semibold text-[#1E1B5E] dark:text-indigo-300">{neetProfile?.targetScore ?? 650}+</span>
                  </button>
                )}

                {onOpenShareCard && (
                  <button
                    type="button"
                    onClick={onOpenShareCard}
                    aria-label="Share progress card"
                    title="Share progress card"
                    className="h-7 px-2.5 rounded-full text-[11px] font-medium border border-zinc-200 dark:border-zinc-700/80 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-indigo-400/60 inline-flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <VectorShareArrow className="w-3 h-3 shrink-0" />
                    <span>Share</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Side: Playful Mascot + Compact Daily Ring */}
            <div className="flex items-center justify-between sm:justify-end gap-3.5 shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-zinc-100 dark:border-zinc-800/80">
              <div className="flex items-center gap-3">
                <AnimatedGoalRing
                  value={todayAttempted}
                  goal={dailyGoal}
                  size={78}
                  strokeWidth={7}
                />
                <div className="leading-tight sm:hidden md:block">
                  <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {todayAttempted >= dailyGoal ? 'Goal hit!' : 'Daily sprint'}
                  </p>
                  <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                    {todayAttempted >= dailyGoal ? (
                      'Streak safe'
                    ) : (
                      <>
                        <span className="font-mono tabular-nums font-medium text-zinc-700 dark:text-zinc-300">
                          {Math.max(0, dailyGoal - todayAttempted)}
                        </span>{' '}
                        Qs left
                      </>
                    )}
                  </p>
                </div>
              </div>
              <StudyMascotDoodle className="w-16 h-16 text-zinc-800 dark:text-zinc-200 shrink-0 hidden xs:block sm:block" />
            </div>
          </div>

          {/* Lower Active Sprint Strip (Soft Indigo/Mint Tint) */}
          <div className="px-4 sm:px-5 py-3.5 bg-[#F6F7FD] dark:bg-[#191B26] border-t border-zinc-200/70 dark:border-zinc-800/80 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="min-w-0 flex-1 space-y-1.5">
              {resumeTarget ? (
                <>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                    <span className="font-semibold text-zinc-900 dark:text-zinc-50 truncate">
                      {resumeTarget.chapter.title}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-medium ${
                        SUBJECT_ACCENTS[resumeTarget.chapter.subject ?? 'zoology'].text
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          SUBJECT_ACCENTS[resumeTarget.chapter.subject ?? 'zoology'].dot
                        }`}
                      />
                      {SUBJECT_LABELS[resumeTarget.chapter.subject ?? 'zoology']}
                    </span>
                    <span className="font-mono tabular-nums text-[11px] text-zinc-500 dark:text-zinc-400">
                      Ch. {resumeTarget.chapter.code.padStart(2, '0')} · Q.
                      {resumeTarget.preview.questionNumber}/{resumeTarget.preview.total}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 max-w-sm">
                    <div className="flex-1 h-1.5 rounded-full bg-zinc-200/90 dark:bg-zinc-800 overflow-hidden">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{
                          scaleX: Math.min(
                            1,
                            resumeTarget.attemptedInChapter /
                              Math.max(1, resumeTarget.chapter.questions.length)
                          ),
                        }}
                        transition={{ duration: 0.45, ease: MOTION_EASE }}
                        className="h-full w-full origin-left rounded-full bg-[#1E1B5E] dark:bg-indigo-400"
                      />
                    </div>
                    <span className="text-[11px] text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
                      <span className="font-mono tabular-nums font-semibold text-zinc-800 dark:text-zinc-200">
                        {resumeTarget.completion}%
                      </span>{' '}
                      done
                    </span>
                  </div>
                </>
              ) : (
                <div>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                    Ready for your first NCERT sprint?
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Start Chapter 1 or solve today&apos;s{' '}
                    <span className="font-mono tabular-nums">10</span> high-yield NCERT traps.
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  resumeTarget
                    ? onStartChapter(resumeTarget.chapter.id, 'study', 'all', {
                        resumeQuestionId: resumeTarget.preview.questionId,
                      })
                    : onStartChapter('ch1', 'study', 'all')
                }
                className="h-9 px-3.5 text-xs font-semibold rounded-full bg-[#1E1B5E] text-white hover:bg-[#2A267A] dark:bg-indigo-500 dark:hover:bg-indigo-400 active:scale-[0.98] transition-all duration-150 whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <VectorPlaySolid className="w-3 h-3 shrink-0" />
                <span>{primaryCtaLabel}</span>
              </button>

              {onStartDailyChallenge && (
                <button
                  type="button"
                  onClick={onStartDailyChallenge}
                  className={`h-9 px-3 text-xs font-medium rounded-full border active:scale-[0.98] transition-all duration-150 whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer ${
                    todayChallengeResult
                      ? 'border-emerald-500/35 bg-emerald-500/12 text-emerald-800 dark:text-emerald-300'
                      : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#14151D] text-zinc-800 dark:text-zinc-100 hover:border-indigo-400/50'
                  }`}
                >
                  <VectorBoltSpark className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>
                    {todayChallengeResult ? (
                      <>
                        Daily 10 ·{' '}
                        <span className="font-mono tabular-nums">
                          {todayChallengeResult.correct}/10
                        </span>
                      </>
                    ) : (
                      'Daily 10 Traps'
                    )}
                  </span>
                </button>
              )}

              {dueMistakes.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    onStartMistakeDrill(dueMistakes.map((d) => d.question))
                  }
                  className="h-9 px-3 text-xs font-medium rounded-full border border-amber-500/35 bg-amber-50 dark:bg-amber-500/12 text-amber-800 dark:text-amber-300 hover:bg-amber-100/80 dark:hover:bg-amber-500/20 active:scale-[0.98] transition-all duration-150 whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <VectorStackDue className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    <span className="font-mono tabular-nums">{dueMistakes.length}</span> due
                  </span>
                </button>
              )}

              {resumeTarget?.preview.canResume && (
                <button
                  type="button"
                  onClick={() =>
                    onStartChapter(resumeTarget.chapter.id, 'study', 'all', {
                      startFromBeginning: true,
                    })
                  }
                  title="Restart from Q.1"
                  className="h-9 px-2 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 inline-flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <VectorResetLoop className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">Q.1</span>
                </button>
              )}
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
              <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Quick practice
              </h2>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                <span className="font-mono tabular-nums">{CHAPTERS.length}</span> NCERT chapters ·{' '}
                <span className="font-mono tabular-nums">{stats.totalQuestions.toLocaleString()}</span> questions
              </p>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300">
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
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {subj.label}
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      <span className="font-mono tabular-nums">{subj.stat.chapters}</span> ch ·{' '}
                      <span className="font-mono tabular-nums">
                        {subj.stat.attempted}/{subj.stat.total}
                      </span>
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
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Instant NCERT Navigator
              </p>
              <span className="text-[11px] font-mono tabular-nums text-zinc-400 dark:text-zinc-500">
                ⌘K
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenGlobalSearch}
              className="w-full h-12 pl-4 pr-2 rounded-full border border-zinc-200 dark:border-zinc-700/80 bg-[#FAFAFD] dark:bg-[#191B24] hover:border-indigo-400/60 dark:hover:border-indigo-400/50 transition-colors flex items-center justify-between gap-3 text-left cursor-pointer group"
            >
              <span className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-400 dark:text-zinc-500 truncate">
                <Search className="w-4 h-4 shrink-0 text-zinc-400" />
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
                  className="px-3 py-1 rounded-full text-[11px] font-medium border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#181922] text-zinc-600 dark:text-zinc-300 hover:border-indigo-400/50 hover:text-[#1E1B5E] dark:hover:text-indigo-300 transition-colors cursor-pointer"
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
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Revise with
                </p>
                <h2 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                  Flash Cards
                </h2>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Flip high-yield NCERT tables, exceptions &amp; reactions in 2 minutes.
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenRevisionHub ? onOpenRevisionHub('flashcards') : onOpenView('revision')
                }
                className="h-8 px-3.5 rounded-full text-xs font-semibold bg-[#1E1B5E] hover:bg-[#2A267A] dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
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
                  <p className="mt-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {deck.title}
                  </p>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
                    <span className="font-mono tabular-nums">{deck.count}</span> cards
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
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500 px-1">
            Study Modes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {studyToolkitCards.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => onOpenView(card.id)}
                className={`group text-left p-4 rounded-2xl border border-zinc-200/85 dark:border-zinc-800/90 bg-white dark:bg-[#14151D] shadow-[0_2px_10px_rgba(30,27,94,0.03)] ${card.hoverBorder} transition-all duration-150 active:scale-[0.98] active:duration-[120ms] cursor-pointer flex items-center justify-between gap-3.5 ${
                  card.id === 'organic-lab' ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="shrink-0 transition-transform duration-200 ease-out group-hover:scale-[1.07]">
                    {card.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                      {card.title}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                      {card.desc}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800/90 text-[11px] text-zinc-600 dark:text-zinc-300 whitespace-nowrap">
                    {card.metaNumber && (
                      <span className="font-mono tabular-nums font-semibold">
                        {card.metaNumber}
                      </span>
                    )}
                    {card.metaNumber && card.metaText ? ' ' : ''}
                    {card.metaText && <span className="font-sans">{card.metaText}</span>}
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
              <p className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-50">
                <AnimatedNumber value={stats.totalAttempted} />
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                Solved
              </p>
            </div>
            <div className="p-4 text-center">
              {stats.totalAttempted === 0 ? (
                <>
                  <p className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-zinc-400 dark:text-zinc-600">
                    —
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    Solve 5 Qs to unlock
                  </p>
                </>
              ) : (
                <>
                  <p
                    className={`text-xl sm:text-2xl font-bold font-mono tabular-nums ${
                      stats.accuracy >= 75
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : stats.accuracy >= 50
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-red-500 dark:text-red-400'
                    }`}
                  >
                    <AnimatedNumber value={stats.accuracy} suffix="%" />
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    Right
                  </p>
                </>
              )}
            </div>
            <div className="p-4 text-center">
              {stats.totalAttempted === 0 ? (
                <>
                  <p className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-zinc-400 dark:text-zinc-600">
                    —
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    Net NEET score
                  </p>
                </>
              ) : (
                <>
                  <p
                    className={`text-xl sm:text-2xl font-bold font-mono tabular-nums ${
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
                  <p className="mt-0.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    Net score (<span className="font-mono">+4/-1</span>)
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Quick Analysis Rows */}
          <div className="px-4 sm:px-5 pt-3.5 pb-1">
            <h2 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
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
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    Mistake Book
                  </p>
                  <p className="text-xs italic text-zinc-500 dark:text-zinc-400 truncate">
                    {dueMistakes.length > 0 ? (
                      <>
                        <span className="not-italic font-mono tabular-nums font-medium text-amber-600 dark:text-amber-400">
                          {dueMistakes.length}
                        </span>{' '}
                        due for review ·{' '}
                        <span className="not-italic font-mono tabular-nums">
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
                <span className="text-sm font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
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
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    Predicted NEET Score
                  </p>
                  <p className="text-xs italic text-zinc-500 dark:text-zinc-400 truncate">
                    Speed analytics · Rank predictor &amp; accuracy trends
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-sm font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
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
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    Bookmarked
                  </p>
                  <p className="text-xs italic text-zinc-500 dark:text-zinc-400 truncate">
                    High-yield NCERT questions you saved
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-sm font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                  <AnimatedNumber value={stats.bookmarksCount} />
                </span>
                <ChevronRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-transform duration-150 group-hover:translate-x-1" />
              </div>
            </button>
          </div>
        </motion.section>

        {/* 7. Daily Study Goal & Section-wise Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <StudyGoalAndHeatmap
            mode="goal-only"
            dailyActivity={progress.dailyActivity}
            dailyGoal={progress.dailyGoal}
            onUpdateDailyGoal={onUpdateDailyGoal}
          />

          <div className="p-5 sm:p-6 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/90 bg-white dark:bg-[#14151D] shadow-[0_2px_14px_rgba(30,27,94,0.03)] flex flex-col justify-between gap-6">
            <div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                Section Accuracy
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Mastery across NCERT Liners, A&amp;R, MCQs &amp; 37 Years PYQs
              </p>

              <div className="mt-5 space-y-4">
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
                        transition={{ duration: 0.45, delay: 0.08, ease: MOTION_EASE }}
                        className={`h-full rounded-full ${
                          sec.accuracy >= 75
                            ? 'bg-emerald-500'
                            : sec.accuracy >= 50
                            ? 'bg-amber-500'
                            : sec.attempted > 0
                            ? 'bg-red-500'
                            : 'bg-zinc-300'
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
              {weakestChapter ? (
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                      Needs focus
                    </p>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                      {weakestChapter.chapter.shortTitle}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="font-mono tabular-nums">{weakestChapter.accuracy}%</span>{' '}
                      across{' '}
                      <span className="font-mono tabular-nums">{weakestChapter.attempted}</span> Qs
                    </p>
                  </div>
                  <button
                    onClick={() => onStartChapter(weakestChapter.chapter.id, 'study')}
                    className="h-8 px-3 rounded-full text-xs font-semibold bg-[#1E1B5E] text-white hover:bg-[#2A267A] dark:bg-indigo-500 dark:hover:bg-indigo-400 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Revise
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    Start Chapter 1: Animal Kingdom to build your accuracy profile.
                  </p>
                  <button
                    onClick={() => onStartChapter('ch1', 'study')}
                    className="h-8 px-3 rounded-full text-xs font-semibold bg-[#1E1B5E] text-white hover:bg-[#2A267A] dark:bg-indigo-500 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Start Ch. 1
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 8. Chapterwise Mastery Table */}
        <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800/90 bg-white dark:bg-[#14151D] shadow-[0_2px_14px_rgba(30,27,94,0.03)] overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                Chapterwise Mastery Matrix
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                <span className="font-mono tabular-nums">{ZOOLOGY_CHAPTERS.length}</span> Zoology,{' '}
                <span className="font-mono tabular-nums">{BOTANY_CHAPTERS.length}</span> Botany,{' '}
                <span className="font-mono tabular-nums">{CHEMISTRY_CHAPTERS.length}</span> Chemistry &amp;{' '}
                <span className="font-mono tabular-nums">{PHYSICS_CHAPTERS.length}</span> Physics active chapters
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto min-w-0 max-w-full">
              <div
                role="tablist"
                aria-label="Filter chapters by subject"
                className="flex flex-nowrap items-center gap-1 p-1 rounded-xl bg-zinc-100/90 dark:bg-[#191B26] border border-zinc-200/90 dark:border-zinc-800/90 shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {(
                  [
                    {
                      id: 'all' as const,
                      label: 'All',
                      count: CHAPTERS.length,
                      Icon: Layers,
                      activeBg: 'bg-[#1E1B5E] dark:bg-indigo-500',
                      iconColor: 'text-zinc-500 dark:text-zinc-400',
                    },
                    {
                      id: 'zoology' as const,
                      label: 'Zoology',
                      count: ZOOLOGY_CHAPTERS.length,
                      Icon: SubjectTabDnaIcon,
                      activeBg: 'bg-indigo-600 dark:bg-indigo-500',
                      iconColor: 'text-indigo-500 dark:text-indigo-400',
                    },
                    {
                      id: 'botany' as const,
                      label: 'Botany',
                      count: BOTANY_CHAPTERS.length,
                      Icon: SubjectTabLeafIcon,
                      activeBg: 'bg-emerald-600 dark:bg-emerald-500',
                      iconColor: 'text-emerald-500 dark:text-emerald-400',
                    },
                    {
                      id: 'chemistry' as const,
                      label: 'Chemistry',
                      count: CHEMISTRY_CHAPTERS.length,
                      Icon: FlaskConical,
                      activeBg: 'bg-sky-600 dark:bg-sky-500',
                      iconColor: 'text-sky-500 dark:text-sky-400',
                    },
                    {
                      id: 'physics' as const,
                      label: 'Physics',
                      count: PHYSICS_CHAPTERS.length,
                      Icon: SubjectTabAtomIcon,
                      activeBg: 'bg-rose-600 dark:bg-rose-500',
                      iconColor: 'text-rose-500 dark:text-rose-400',
                    },
                  ] as const
                ).map(({ id: subj, label, count, Icon, activeBg, iconColor }) => {
                  const active = subjectFilter === subj;
                  return (
                    <button
                      key={subj}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSubjectFilter(subj)}
                      className={`relative h-8 px-3 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60 ${
                        active
                          ? 'text-white'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-white/60 dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="dash-subject-pill"
                          transition={{ duration: 0.2, ease: MOTION_EASE }}
                          className={`absolute inset-0 rounded-lg shadow-xs ${activeBg}`}
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        <Icon
                          className={`w-3.5 h-3.5 shrink-0 ${
                            active ? 'text-white/95' : iconColor
                          }`}
                        />
                        <span>{label}</span>
                        <span
                          className={`font-mono text-[10px] tabular-nums ${
                            active
                              ? 'text-white/80'
                              : 'text-zinc-400 dark:text-zinc-500'
                          }`}
                        >
                          {count}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center gap-1 p-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
                {(['all', 'Class XI', 'Class XII'] as const).map((lvl) => {
                  const active = classFilter === lvl;
                  return (
                    <button
                      key={lvl}
                      onClick={() => setClassFilter(lvl)}
                      className={`relative px-2.5 py-1 text-xs font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'text-white'
                          : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="dash-class-pill"
                          transition={{ duration: 0.22, ease: MOTION_EASE }}
                          className="absolute inset-0 rounded-full bg-[#1E1B5E] dark:bg-indigo-500 shadow-xs"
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
                <tr className="border-b border-zinc-100 dark:border-zinc-800 text-xs font-medium text-zinc-500 dark:text-zinc-400">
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
                    className="hover:bg-[#F8F9FD] dark:hover:bg-[#191B24] transition-colors"
                  >
                    <td className="py-3.5 px-6">
                      <div className="font-medium text-zinc-900 dark:text-zinc-100">
                        <span className="font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500 mr-2.5">
                          {row.chapter.code.padStart(2, '0')}
                        </span>
                        {row.chapter.title}
                      </div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 pl-6 flex items-center gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1 font-medium ${
                            SUBJECT_ACCENTS[row.chapter.subject ?? 'zoology'].text
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              SUBJECT_ACCENTS[row.chapter.subject ?? 'zoology'].dot
                            }`}
                          />
                          {SUBJECT_LABELS[row.chapter.subject ?? 'zoology']}
                        </span>
                        <span>
                          · {row.chapter.classLevel} ·{' '}
                          <span className="font-mono tabular-nums">{row.completion}%</span> completed
                        </span>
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
                              ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                              : row.accuracy >= 50
                              ? 'text-amber-600 dark:text-amber-400 font-medium'
                              : 'text-red-600 dark:text-red-400 font-medium'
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
                        className="text-xs font-semibold text-[#1E1B5E] dark:text-indigo-300 hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
                      >
                        {row.resumePreview.canResume ? (
                          <>
                            Resume{' '}
                            <span className="font-mono tabular-nums">
                              Q.{row.resumePreview.questionNumber}
                            </span>
                          </>
                        ) : (
                          'Practice'
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 9. Recent Sessions */}
        {progress.sessions.length > 0 && (
          <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800/90 bg-white dark:bg-[#14151D] shadow-[0_2px_14px_rgba(30,27,94,0.03)] p-5 sm:p-6">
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
                        {session.mode === 'test' ? 'Timed Test' : 'Study Session'} ·{' '}
                        {formatShortDate(session.timestamp)} ·{' '}
                        <span className="font-mono tabular-nums">
                          {formatDuration(session.durationSec)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="text-zinc-600 dark:text-zinc-400">
                        <span className="font-mono tabular-nums">
                          {session.correct}/{session.attempted}
                        </span>{' '}
                        right
                      </span>
                      <span
                        className={`font-mono tabular-nums ${
                          session.accuracy >= 75
                            ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                            : session.accuracy >= 50
                            ? 'text-amber-600 dark:text-amber-400 font-medium'
                            : 'text-red-600 dark:text-red-400 font-medium'
                        }`}
                      >
                        {session.accuracy}%
                      </span>
                      <span className="font-mono tabular-nums text-zinc-900 dark:text-zinc-100 font-medium">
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
