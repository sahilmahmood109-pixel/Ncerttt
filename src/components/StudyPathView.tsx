import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Crown,
  FlaskConical,
  List,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import {
  Question,
  SECTION_SHORT_LABELS,
  SUBJECT_LABELS,
  StudySession,
  SubjectId,
  UserProgressState,
} from '../types/ncert';
import { DEFAULT_DAILY_GOAL, getTodayKey } from '../utils/storage';
import {
  StudyPathLesson,
  StudyPathLessonStatus,
  StudyPathStore,
  StudyPathUnit,
  buildUnitsForSubject,
  computeEffectiveTotalXp,
  computeStudyStreakDays,
  getLessonStatus,
  getRankTierForXp,
  loadStudyPathStore,
  recordStudyPathLessonCompletion,
  saveStudyPathStore,
} from '../utils/studyPath';
import { MOTION_EASE } from './MotionPrimitives';
import {
  StudyPathLessonComplete,
  StudyPathLessonResult,
  StudyPathLessonRunner,
} from './StudyPathLessonFlow';
import { useBackButtonLayer } from '../utils/backNavigation';

interface StudyPathViewProps {
  progress: UserProgressState;
  onRecordAttempt: (question: Question, selectedIndex: number) => void;
  onToggleBookmark: (questionId: string) => void;
  onSaveSession: (session: StudySession) => void;
  onNotify?: (msg: string) => void;
}

const NODE_ROW_HEIGHT = 104;
const NODE_CENTER_X = 160;
const INITIAL_VISIBLE_LESSONS = 10;

function getNodeOffsetX(index: number): number {
  // Gentle Duolingo-style winding S-curve across left, center, right
  const pattern = [0, -48, -68, -42, 16, 62, 54, 8];
  return pattern[index % pattern.length];
}

interface UnitPalette {
  bannerBg: string;
  bannerBorder: string;
  nodeActiveBg: string;
  nodeActiveBorder: string;
  nodeRing: string;
  badgeText: string;
  startBtnBg: string;
  startBtnBorder: string;
}

const SUBJECT_UNIT_PALETTES: Record<SubjectId, UnitPalette[]> = {
  chemistry: [
    {
      bannerBg: 'bg-[#0D9488] dark:bg-[#0F766E]',
      bannerBorder: 'border-[#115E59] dark:border-[#134E4A]',
      nodeActiveBg: 'bg-[#0D9488]',
      nodeActiveBorder: 'border-[#0F766E]',
      nodeRing: 'ring-teal-500/25',
      badgeText: 'text-teal-600 dark:text-teal-300',
      startBtnBg: 'bg-teal-600 hover:bg-teal-500',
      startBtnBorder: 'border-teal-800',
    },
    {
      bannerBg: 'bg-[#2563EB] dark:bg-[#1D4ED8]',
      bannerBorder: 'border-[#1E40AF] dark:border-[#1E3A8A]',
      nodeActiveBg: 'bg-[#2563EB]',
      nodeActiveBorder: 'border-[#1D4ED8]',
      nodeRing: 'ring-blue-500/25',
      badgeText: 'text-blue-600 dark:text-blue-300',
      startBtnBg: 'bg-blue-600 hover:bg-blue-500',
      startBtnBorder: 'border-blue-800',
    },
    {
      bannerBg: 'bg-[#6C4CD6] dark:bg-[#5B3EC4]',
      bannerBorder: 'border-[#5134B3] dark:border-[#3F2896]',
      nodeActiveBg: 'bg-[#6C4CD6]',
      nodeActiveBorder: 'border-[#4D30AD]',
      nodeRing: 'ring-[#6C4CD6]/25',
      badgeText: 'text-[#6C4CD6] dark:text-violet-300',
      startBtnBg: 'bg-[#6C4CD6] hover:bg-[#5D3EC8]',
      startBtnBorder: 'border-[#4A2DA6]',
    },
  ],
  physics: [
    {
      bannerBg: 'bg-[#E11D48] dark:bg-[#BE123C]',
      bannerBorder: 'border-[#9F1239] dark:border-[#881337]',
      nodeActiveBg: 'bg-[#E11D48]',
      nodeActiveBorder: 'border-[#9F1239]',
      nodeRing: 'ring-rose-500/25',
      badgeText: 'text-rose-600 dark:text-rose-300',
      startBtnBg: 'bg-rose-600 hover:bg-rose-500',
      startBtnBorder: 'border-rose-800',
    },
    {
      bannerBg: 'bg-[#D97706] dark:bg-[#B45309]',
      bannerBorder: 'border-[#92400E] dark:border-[#78350F]',
      nodeActiveBg: 'bg-[#D97706]',
      nodeActiveBorder: 'border-[#92400E]',
      nodeRing: 'ring-amber-500/25',
      badgeText: 'text-amber-700 dark:text-amber-300',
      startBtnBg: 'bg-amber-600 hover:bg-amber-500',
      startBtnBorder: 'border-amber-800',
    },
    {
      bannerBg: 'bg-[#4F46E5] dark:bg-[#4338CA]',
      bannerBorder: 'border-[#3730A3] dark:border-[#312E81]',
      nodeActiveBg: 'bg-[#4F46E5]',
      nodeActiveBorder: 'border-[#3730A3]',
      nodeRing: 'ring-indigo-500/25',
      badgeText: 'text-indigo-600 dark:text-indigo-300',
      startBtnBg: 'bg-indigo-600 hover:bg-indigo-500',
      startBtnBorder: 'border-indigo-800',
    },
  ],
  botany: [
    {
      bannerBg: 'bg-[#168448] dark:bg-[#15713E]',
      bannerBorder: 'border-[#0E5B30] dark:border-[#0B4A27]',
      nodeActiveBg: 'bg-[#168448]',
      nodeActiveBorder: 'border-[#0E5B30]',
      nodeRing: 'ring-emerald-500/25',
      badgeText: 'text-emerald-700 dark:text-emerald-300',
      startBtnBg: 'bg-emerald-600 hover:bg-emerald-500',
      startBtnBorder: 'border-emerald-800',
    },
    {
      bannerBg: 'bg-[#0D9488] dark:bg-[#0F766E]',
      bannerBorder: 'border-[#115E59] dark:border-[#134E4A]',
      nodeActiveBg: 'bg-[#0D9488]',
      nodeActiveBorder: 'border-[#0F766E]',
      nodeRing: 'ring-teal-500/25',
      badgeText: 'text-teal-700 dark:text-teal-300',
      startBtnBg: 'bg-teal-600 hover:bg-teal-500',
      startBtnBorder: 'border-teal-800',
    },
  ],
  zoology: [
    {
      bannerBg: 'bg-[#4F46E5] dark:bg-[#4338CA]',
      bannerBorder: 'border-[#3730A3] dark:border-[#312E81]',
      nodeActiveBg: 'bg-[#4F46E5]',
      nodeActiveBorder: 'border-[#3730A3]',
      nodeRing: 'ring-indigo-500/25',
      badgeText: 'text-indigo-600 dark:text-indigo-300',
      startBtnBg: 'bg-indigo-600 hover:bg-indigo-500',
      startBtnBorder: 'border-indigo-800',
    },
    {
      bannerBg: 'bg-[#7C3AED] dark:bg-[#6D28D9]',
      bannerBorder: 'border-[#5B21B6] dark:border-[#4C1D95]',
      nodeActiveBg: 'bg-[#7C3AED]',
      nodeActiveBorder: 'border-[#5B21B6]',
      nodeRing: 'ring-violet-500/25',
      badgeText: 'text-violet-600 dark:text-violet-300',
      startBtnBg: 'bg-violet-600 hover:bg-violet-500',
      startBtnBorder: 'border-violet-800',
    },
  ],
};

// Custom crisp inline subject icons
const SubjectIconSvg: React.FC<{ subject: SubjectId; className?: string }> = ({
  subject,
  className = 'w-4 h-4',
}) => {
  if (subject === 'chemistry') {
    return <FlaskConical className={`${className} text-[#6C4CD6] dark:text-violet-400`} />;
  }
  if (subject === 'physics') {
    return (
      <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" className={`${className} text-rose-600 dark:text-rose-400`} aria-hidden="true">
        <circle cx="9" cy="9" r="1.4" fill="currentColor" stroke="none" />
        <ellipse cx="9" cy="9" rx="6.8" ry="2.8" transform="rotate(35 9 9)" />
        <ellipse cx="9" cy="9" rx="6.8" ry="2.8" transform="rotate(-35 9 9)" />
      </svg>
    );
  }
  if (subject === 'botany') {
    return (
      <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={`${className} text-emerald-600 dark:text-emerald-400`} aria-hidden="true">
        <path d="M14.5 3.5C8.5 3.5 4 7 4 13c0 .7.1 1.2.1 1.2s.6.1 1.3.1c6 0 9.1-4.3 9.1-10.8Z" />
        <path d="M3.5 14.5L9.5 8.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className={`${className} text-indigo-600 dark:text-indigo-400`} aria-hidden="true">
      <path d="M5 2.5c0 3.2 8 3.2 8 6.5s-8 3.3-8 6.5" />
      <path d="M13 2.5c0 3.2-8 3.2-8 6.5s8 3.3 8 6.5" />
      <path d="M6.2 5.2h5.6M6.2 12.8h5.6" />
    </svg>
  );
};

// Terracotta Milestone Sprout Pot (matching the unit finish pot icon)
const UnitMilestonePot: React.FC<{ completed: boolean }> = ({ completed }) => (
  <svg viewBox="0 0 44 44" fill="none" className="w-10 h-10" aria-hidden="true">
    {completed && (
      <g>
        <path
          d="M22 20V11"
          stroke="#15803D"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M22 14C17 14 14 10.5 14.5 7.5C18 7.5 21 9.5 22 14Z"
          fill="#22C55E"
          stroke="#15803D"
          strokeWidth="1.4"
        />
        <path
          d="M22 12.5C27 12.5 30 9 29.5 6C26 6 23 8 22 12.5Z"
          fill="#4ADE80"
          stroke="#15803D"
          strokeWidth="1.4"
        />
      </g>
    )}
    <path
      d="M12.5 22H31.5L29 35.5C28.8 36.7 27.8 37.5 26.6 37.5H17.4C16.2 37.5 15.2 36.7 15 35.5L12.5 22Z"
      fill={completed ? '#D97706' : '#C86D3B'}
      stroke={completed ? '#92400E' : '#8F451E'}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <rect
      x="10.5"
      y="18.5"
      width="23"
      height="4.6"
      rx="2"
      fill={completed ? '#F59E0B' : '#DC7D48'}
      stroke={completed ? '#92400E' : '#8F451E'}
      strokeWidth="1.5"
    />
    {!completed && (
      <path d="M18.5 18.5C19.5 15.5 24.5 15.5 25.5 18.5" fill="#9A4E24" />
    )}
  </svg>
);

const StarGlyph: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2.4l2.75 5.57 6.15.9-4.45 4.34 1.05 6.13L12 16.45l-5.5 2.89 1.05-6.13L3.1 8.87l6.15-.9L12 2.4z" />
  </svg>
);

// Subtle hexagonal honeycomb SVG pattern background
const HEX_PATTERN_LIGHT =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='55.425' viewBox='0 0 48 55.425'%3E%3Cpath d='M24 0l24 13.856v27.713L24 55.425 0 41.569V13.856L24 0z' fill='none' stroke='%2394A3B8' stroke-opacity='0.18' stroke-width='1'/%3E%3C/svg%3E\")";

const HEX_PATTERN_DARK =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='55.425' viewBox='0 0 48 55.425'%3E%3Cpath d='M24 0l24 13.856v27.713L24 55.425 0 41.569V13.856L24 0z' fill='none' stroke='%236366F1' stroke-opacity='0.14' stroke-width='1'/%3E%3C/svg%3E\")";

export const StudyPathView: React.FC<StudyPathViewProps> = ({
  progress,
  onRecordAttempt,
  onToggleBookmark,
  onSaveSession,
  onNotify,
}) => {
  const prefersReduced = useReducedMotion();
  const [store, setStore] = useState<StudyPathStore>(() => loadStudyPathStore());
  const [subject, setSubject] = useState<SubjectId>(() => store.lastSubject ?? 'chemistry');
  const [classFilter, setClassFilter] = useState<'all' | 'Class XI' | 'Class XII'>('all');
  const [subjectMenuOpen, setSubjectMenuOpen] = useState(false);

  // Selected node popover on the path
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  // Expanded units (for units with > 10 lessons)
  const [expandedUnitIds, setExpandedUnitIds] = useState<Record<string, boolean>>({});
  // Collapsed units
  const [collapsedUnitIds, setCollapsedUnitIds] = useState<Record<string, boolean>>({});
  // Unit overview modal (the list icon on the right of each unit banner)
  const [overviewUnit, setOverviewUnit] = useState<StudyPathUnit | null>(null);

  // Active lesson runner & completion state
  const [activeRun, setActiveRun] = useState<{
    lesson: StudyPathLesson;
    questionsOverride?: Question[];
    isMistakeReview?: boolean;
  } | null>(null);
  const [completedResult, setCompletedResult] = useState<StudyPathLessonResult | null>(null);

  useBackButtonLayer(subjectMenuOpen, () => setSubjectMenuOpen(false));
  useBackButtonLayer(Boolean(selectedLessonId), () => setSelectedLessonId(null));
  useBackButtonLayer(Boolean(overviewUnit), () => setOverviewUnit(null));
  useBackButtonLayer(Boolean(activeRun), () => setActiveRun(null));
  useBackButtonLayer(Boolean(completedResult), () => setCompletedResult(null));

  // Close unit overview modal on Escape key
  useEffect(() => {
    if (!overviewUnit) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOverviewUnit(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [overviewUnit]);

  const activeNodeRef = useRef<HTMLDivElement | null>(null);
  const subjectMenuRef = useRef<HTMLDivElement | null>(null);

  // Close subject dropdown on outside click
  useEffect(() => {
    if (!subjectMenuOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (subjectMenuRef.current && !subjectMenuRef.current.contains(e.target as Node)) {
        setSubjectMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [subjectMenuOpen]);

  const units = useMemo(
    () => buildUnitsForSubject(subject, classFilter),
    [subject, classFilter]
  );

  // Precompute status for every lesson in the active subject
  const lessonStatusMap = useMemo(() => {
    const map: Record<string, StudyPathLessonStatus> = {};
    for (const unit of units) {
      for (const lesson of unit.lessons) {
        map[lesson.id] = getLessonStatus(lesson, progress, store);
      }
    }
    return map;
  }, [units, progress, store]);

  // Flat ordered lessons for next-lesson lookup & finding current active node
  const allLessonsFlat = useMemo(
    () => units.flatMap((u) => u.lessons),
    [units]
  );

  const activeLesson = useMemo<StudyPathLesson | null>(() => {
    const firstIncomplete = allLessonsFlat.find((l) => !lessonStatusMap[l.id]?.completed);
    return firstIncomplete ?? allLessonsFlat[0] ?? null;
  }, [allLessonsFlat, lessonStatusMap]);

  const streakDays = useMemo(() => computeStudyStreakDays(progress), [progress]);
  const todayAttempted = progress.dailyActivity[getTodayKey()]?.attempted ?? 0;
  const dailyGoal = progress.dailyGoal ?? DEFAULT_DAILY_GOAL;
  const totalXp = useMemo(() => computeEffectiveTotalXp(progress, store), [progress, store]);
  const rankInfo = useMemo(() => getRankTierForXp(totalXp), [totalXp]);
  const bookmarkedIds = useMemo(() => new Set(progress.bookmarks), [progress.bookmarks]);

  const subjectCompletedCount = useMemo(
    () => allLessonsFlat.filter((l) => lessonStatusMap[l.id]?.completed).length,
    [allLessonsFlat, lessonStatusMap]
  );

  const handleSelectSubject = (nextSubj: SubjectId) => {
    setSubject(nextSubj);
    setSubjectMenuOpen(false);
    setSelectedLessonId(null);
    const nextStore: StudyPathStore = { ...store, lastSubject: nextSubj };
    setStore(nextStore);
    saveStudyPathStore(nextStore);
  };

  const handleLaunchLesson = (
    lesson: StudyPathLesson,
    options?: { questionsOverride?: Question[]; isMistakeReview?: boolean }
  ) => {
    setOverviewUnit(null);
    setSelectedLessonId(null);
    setCompletedResult(null);
    setActiveRun({
      lesson,
      questionsOverride: options?.questionsOverride,
      isMistakeReview: options?.isMistakeReview ?? false,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLessonFinished = (result: StudyPathLessonResult) => {
    const updatedStore = recordStudyPathLessonCompletion(store, result.lesson, {
      marks: result.marks,
      accuracy: result.accuracy,
      timeSec: result.timeSec,
      xpEarned: result.xpEarned,
    });
    setStore(updatedStore);
    setActiveRun(null);
    setCompletedResult(result);

    // Also record a standard StudySession so Performance Analysis & Firestore reflect it
    const session: StudySession = {
      id: `sp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toISOString(),
      chapterId: result.lesson.chapterId,
      mode: 'study',
      chapterLabel: `${result.lesson.chapterShortTitle} · ${result.lesson.title}`,
      totalQuestions: result.totalQuestions,
      attempted: result.totalQuestions,
      correct: result.correctCount,
      incorrect: result.totalQuestions - result.correctCount,
      score: result.marks,
      maxScore: result.totalQuestions * 4,
      accuracy: result.accuracy,
      durationSec: result.timeSec,
    };
    onSaveSession(session);
    onNotify?.(`+${result.xpEarned} XP earned in Study Path!`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToActiveLesson = () => {
    if (!activeLesson) return;
    // Make sure the active lesson's unit isn't collapsed
    setCollapsedUnitIds((prev) => ({ ...prev, [activeLesson.unitId]: false }));
    if (activeLesson.indexInUnit > INITIAL_VISIBLE_LESSONS) {
      setExpandedUnitIds((prev) => ({ ...prev, [activeLesson.unitId]: true }));
    }
    setSelectedLessonId(activeLesson.id);
    window.setTimeout(() => {
      activeNodeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };

  // Find next lesson after a completed result
  const nextLessonAfterComplete = useMemo(() => {
    if (!completedResult) return null;
    const idx = allLessonsFlat.findIndex((l) => l.id === completedResult.lesson.id);
    if (idx >= 0 && idx + 1 < allLessonsFlat.length) {
      return allLessonsFlat[idx + 1];
    }
    return null;
  }, [completedResult, allLessonsFlat]);

  // 1) Active Mini-Lesson Runner Screen
  if (activeRun) {
    const firstCompletion = !lessonStatusMap[activeRun.lesson.id]?.completed;
    return (
      <StudyPathLessonRunner
        lesson={activeRun.lesson}
        questionsOverride={activeRun.questionsOverride}
        isMistakeReview={activeRun.isMistakeReview}
        isFirstCompletion={firstCompletion}
        bookmarkedIds={bookmarkedIds}
        onToggleBookmark={onToggleBookmark}
        onRecordAttempt={onRecordAttempt}
        onExit={() => setActiveRun(null)}
        onComplete={handleLessonFinished}
      />
    );
  }

  // 2) Lesson Complete Celebration Screen
  if (completedResult) {
    return (
      <StudyPathLessonComplete
        result={completedResult}
        todayAttempted={todayAttempted}
        dailyGoal={dailyGoal}
        hasNextLesson={Boolean(nextLessonAfterComplete)}
        onContinueToPath={() => {
          setCompletedResult(null);
          window.setTimeout(() => {
            activeNodeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 120);
        }}
        onStartNextLesson={
          nextLessonAfterComplete
            ? () => handleLaunchLesson(nextLessonAfterComplete)
            : undefined
        }
        onReviewMistakes={() =>
          handleLaunchLesson(completedResult.lesson, {
            questionsOverride: completedResult.wrongQuestions,
            isMistakeReview: true,
          })
        }
      />
    );
  }

  // 3) Main Winding S-Curve Learning Path View
  return (
    <div className="relative -mx-4 sm:-mx-8 -mt-7 pb-24 min-h-[calc(100vh-4rem)] overflow-x-clip">
      {/* Subtle Hexagonal Honeycomb Backdrop (Light + Dark) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 dark:hidden"
        style={{ backgroundImage: HEX_PATTERN_LIGHT, backgroundSize: '48px 55.425px' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden dark:block"
        style={{ backgroundImage: HEX_PATTERN_DARK, backgroundSize: '48px 55.425px' }}
      />

      {/* Sticky Top Path Header Bar (Subject Switcher + Streak + Daily Goal + XP) */}
      <div className="sticky top-[calc(3.5rem+env(safe-area-inset-top,0px))] z-20 bg-white/95 dark:bg-[#111219]/95 backdrop-blur-md border-b border-zinc-200/90 dark:border-zinc-800/90 px-4 sm:px-8 py-2.5">
        <div className="max-w-3xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
          {/* Left: Subject Switcher Dropdown + Class Toggle */}
          <div className="flex items-center gap-2">
            <div ref={subjectMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setSubjectMenuOpen((v) => !v)}
                className="h-9 px-2.5 pr-3 rounded-xl border border-zinc-200 dark:border-zinc-700/90 bg-zinc-50/90 dark:bg-[#181A24] hover:border-indigo-400/60 transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span className="w-6 h-6 rounded-lg bg-white dark:bg-[#111219] border border-zinc-200/80 dark:border-zinc-800 flex items-center justify-center shrink-0">
                  <SubjectIconSvg subject={subject} className="w-3.5 h-3.5" />
                </span>
                <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 whitespace-nowrap">
                  {SUBJECT_LABELS[subject]}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-zinc-500 transition-transform ${
                    subjectMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {subjectMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.97 }}
                    transition={{ duration: 0.14, ease: MOTION_EASE }}
                    className="absolute left-0 mt-2 w-56 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] shadow-xl p-1.5 z-30"
                  >
                    {(['chemistry', 'physics', 'botany', 'zoology'] as SubjectId[]).map((subj) => {
                      const active = subject === subj;
                      return (
                        <button
                          key={subj}
                          type="button"
                          onClick={() => handleSelectSubject(subj)}
                          className={`w-full px-3 py-2.5 rounded-xl flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-indigo-50 dark:bg-indigo-500/15 text-[#1E1B5E] dark:text-indigo-200 font-bold'
                              : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/70 font-medium'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 text-sm">
                            <SubjectIconSvg subject={subj} className="w-4 h-4" />
                            <span>{SUBJECT_LABELS[subj]}</span>
                          </span>
                          {active && <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Compact Class Filter */}
            <div className="hidden xs:flex sm:flex items-center gap-0.5 p-0.5 rounded-xl bg-zinc-100 dark:bg-[#181A24] border border-zinc-200/80 dark:border-zinc-800">
              {(['all', 'Class XI', 'Class XII'] as const).map((lvl) => {
                const active = classFilter === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setClassFilter(lvl)}
                    className={`h-7 px-2.5 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-2xs'
                        : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    {lvl === 'all' ? 'All' : lvl === 'Class XI' ? 'XI' : 'XII'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Streak Sun + Daily Goal Drop + XP Counter */}
          <div className="flex items-center gap-2">
            {/* Sun Streak Pill */}
            <div
              title="Study Streak"
              className="h-8 px-2.5 rounded-full bg-[#FFF7DC] dark:bg-amber-500/15 border border-amber-200/90 dark:border-amber-500/30 inline-flex items-center gap-1.5 text-xs font-extrabold font-mono tabular-nums text-[#B06C00] dark:text-amber-300"
            >
              <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
                <circle cx="10" cy="10" r="4" fill="#F59E0B" />
                <path
                  d="M10 2V4.2M10 15.8V18M2 10H4.2M15.8 10H18M4.3 4.3L5.9 5.9M14.1 14.1L15.7 15.7M15.7 4.3L14.1 5.9M5.9 14.1L4.3 15.7"
                  stroke="#F59E0B"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
              <span>{streakDays}</span>
            </div>

            {/* Water-drop Daily Goal Pill */}
            <div
              title="Today's Daily Question Goal"
              className="h-8 px-2.5 rounded-full bg-[#EAF6FF] dark:bg-sky-500/15 border border-sky-200/90 dark:border-sky-500/30 inline-flex items-center gap-1.5 text-xs font-extrabold font-mono tabular-nums text-[#1971B8] dark:text-sky-300"
            >
              <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 shrink-0" fill="none" aria-hidden="true">
                <path
                  d="M10 2C10 2 4.5 8.5 4.5 12.6C4.5 15.7 7 18.2 10 18.2C13 18.2 15.5 15.7 15.5 12.6C15.5 8.5 10 2 10 2Z"
                  fill="#2196F3"
                />
              </svg>
              <span>
                {todayAttempted}/{dailyGoal}
              </span>
            </div>

            {/* XP Pill */}
            <div
              title={`Rank: ${rankInfo.current.name}${rankInfo.xpToNext > 0 ? ` (${rankInfo.xpToNext} XP to next rank)` : ''}`}
              className="hidden sm:inline-flex h-8 px-2.5 rounded-full bg-violet-50 dark:bg-violet-500/15 border border-violet-200/90 dark:border-violet-500/30 items-center gap-1 text-xs font-extrabold font-mono tabular-nums text-violet-700 dark:text-violet-300"
            >
              <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 shrink-0" fill="none" aria-hidden="true">
                <path d="M11 1.5L3.8 11.2H9.6L8.8 18.5L16.2 8.8H10.4L11 1.5Z" fill="#7C3AED" />
              </svg>
              <span>{totalXp} XP</span>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Rank & Path Summary Ribbon */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 pt-5 pb-2">
        <div className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800/90 bg-white/90 dark:bg-[#14151D]/90 backdrop-blur-xs px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-amber-100/90 dark:bg-amber-500/15 text-amber-600 dark:text-amber-300 flex items-center justify-center shrink-0">
              <Crown className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`text-xs font-extrabold ${rankInfo.current.accent}`}>
                  {rankInfo.current.name}
                </span>
                <span className="text-[11px] font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                  · {subjectCompletedCount}/{allLessonsFlat.length} {SUBJECT_LABELS[subject]} lessons
                </span>
              </div>
              <div className="mt-1 flex items-center gap-2">
                <div className="w-28 sm:w-40 h-1.5 rounded-full bg-zinc-200/90 dark:bg-zinc-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-300"
                    style={{ width: `${Math.max(4, rankInfo.progressPct)}%` }}
                  />
                </div>
                <span className="text-[10px] font-mono tabular-nums text-zinc-400 dark:text-zinc-500">
                  {rankInfo.xpToNext > 0 ? `${rankInfo.xpToNext} XP to next rank` : 'Max rank!'}
                </span>
              </div>
            </div>
          </div>

          {/* Mobile Class Switcher */}
          <div className="flex sm:hidden items-center gap-0.5 p-0.5 rounded-lg bg-zinc-100 dark:bg-[#181A24] border border-zinc-200/80 dark:border-zinc-800">
            {(['all', 'Class XI', 'Class XII'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setClassFilter(lvl)}
                className={`h-6 px-2 rounded-md text-[10px] font-bold cursor-pointer ${
                  classFilter === lvl
                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'
                    : 'text-zinc-500'
                }`}
              >
                {lvl === 'all' ? 'All' : lvl === 'Class XI' ? 'XI' : 'XII'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Winding S-Curve Units List */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 pt-3 space-y-6">
        {units.map((unit, unitIdx) => {
          const palettes = SUBJECT_UNIT_PALETTES[unit.subject];
          const palette = palettes[unitIdx % palettes.length];
          const completedInUnit = unit.lessons.filter(
            (l) => lessonStatusMap[l.id]?.completed
          ).length;
          const unitDone = unit.totalLessons > 0 && completedInUnit >= unit.totalLessons;
          const isCollapsed = Boolean(collapsedUnitIds[unit.id]);
          const isExpanded = Boolean(expandedUnitIds[unit.id]);

          const activeInThisUnit = activeLesson && activeLesson.unitId === unit.id;
          const visibleLimit =
            isExpanded || unit.lessons.length <= INITIAL_VISIBLE_LESSONS
              ? unit.lessons.length
              : activeInThisUnit && activeLesson.indexInUnit > INITIAL_VISIBLE_LESSONS
              ? Math.min(unit.lessons.length, activeLesson.indexInUnit + 3)
              : INITIAL_VISIBLE_LESSONS;

          const visibleLessons = unit.lessons.slice(0, visibleLimit);
          const hiddenCount = unit.lessons.length - visibleLessons.length;

          // Build SVG S-curve connector points (lessons + milestone pot at the end)
          const totalTrackItems = visibleLessons.length + 1;
          const trackHeight = totalTrackItems * NODE_ROW_HEIGHT;
          const points = visibleLessons.map((_, i) => ({
            x: NODE_CENTER_X + getNodeOffsetX(i),
            y: i * NODE_ROW_HEIGHT + NODE_ROW_HEIGHT / 2,
          }));
          const potPoint = {
            x: NODE_CENTER_X + getNodeOffsetX(visibleLessons.length) * 0.45,
            y: visibleLessons.length * NODE_ROW_HEIGHT + NODE_ROW_HEIGHT / 2 - 4,
          };
          const allTrackPoints = [...points, potPoint];

          return (
            <section key={unit.id} className="space-y-2">
              {/* Bold Color-Coded Unit Banner Header (exact Screenshot 2 architecture) */}
              <div
                className={`rounded-2xl border-b-4 px-5 py-4 text-white shadow-sm flex items-center justify-between gap-3 ${palette.bannerBg} ${palette.bannerBorder}`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setCollapsedUnitIds((prev) => ({ ...prev, [unit.id]: !prev[unit.id] }))
                  }
                  className="text-left min-w-0 flex-1 cursor-pointer group"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold tracking-wider uppercase text-white/80">
                      {SUBJECT_LABELS[unit.subject]} · {unit.chapter.classLevel.toUpperCase()} · UNIT{' '}
                      {unit.unitNumber}
                    </p>
                    <h2 className="mt-0.5 text-base sm:text-lg font-extrabold tracking-tight leading-snug flex items-center gap-1.5">
                      <span className="truncate">{unit.chapter.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-white/80 shrink-0 transition-transform ${
                          isCollapsed ? '-rotate-90' : ''
                        }`}
                      />
                    </h2>
                    <p className="mt-0.5 text-[11px] font-mono tabular-nums text-white/80">
                      {completedInUnit} of {unit.totalLessons} lessons · {unit.chapter.questions.length} Qs
                    </p>
                  </div>
                </button>

                {/* Unit Overview List Button (matches right square button in Screenshot 2) */}
                <button
                  type="button"
                  onClick={() => setOverviewUnit(unit)}
                  title="Browse all lessons in this chapter"
                  aria-label={`Browse all lessons in ${unit.chapter.title}`}
                  className="w-11 h-11 rounded-xl border-2 border-white/35 bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <List className="w-5 h-5 text-white" />
                </button>
              </div>

              {/* Winding S-Curve Path Canvas */}
              {!isCollapsed && (
                <div className="relative flex flex-col items-center pt-2 pb-3">
                  <div
                    className="relative w-[320px] max-w-full mx-auto"
                      style={{ height: `${trackHeight}px` }}
                    >
                    {/* Winding Ribbon Connector SVG */}
                    <svg
                      viewBox={`0 0 320 ${trackHeight}`}
                      fill="none"
                      className="absolute inset-0 w-full h-full pointer-events-none"
                      aria-hidden="true"
                    >
                      {allTrackPoints.slice(0, -1).map((pt, i) => {
                        const next = allTrackPoints[i + 1];
                        const midY = (pt.y + next.y) / 2;
                        const d = `M ${pt.x} ${pt.y} C ${pt.x} ${midY}, ${next.x} ${midY}, ${next.x} ${next.y}`;
                        const segDone =
                          i < visibleLessons.length &&
                          Boolean(lessonStatusMap[visibleLessons[i].id]?.completed);
                        return (
                          <path
                            key={i}
                            d={d}
                            stroke={segDone ? '#86EFAC' : '#EAE1CB'}
                            className={segDone ? 'dark:stroke-emerald-500/45' : 'dark:stroke-zinc-800'}
                            strokeWidth="22"
                            strokeLinecap="round"
                          />
                        );
                      })}
                    </svg>

                    {/* Circular 3D Lesson Nodes */}
                    {visibleLessons.map((lesson, idx) => {
                      const status = lessonStatusMap[lesson.id];
                      const isCompleted = Boolean(status?.completed);
                      const isCurrentActive = activeLesson?.id === lesson.id;
                      const isSelected = selectedLessonId === lesson.id;
                      const pt = points[idx];
                      const isGold = isCompleted && (status?.stars ?? 0) === 3;

                      let nodeClasses =
                        'bg-[#D8DFD4] dark:bg-[#272B3A] border-[#B9C2B4] dark:border-[#141722] text-[#5B6656] dark:text-zinc-400';
                      if (isGold) {
                        nodeClasses =
                          'bg-amber-400 border-amber-600 text-amber-950 shadow-[0_6px_18px_rgba(245,158,11,0.32)]';
                      } else if (isCompleted) {
                        nodeClasses =
                          'bg-emerald-500 border-emerald-700 text-white shadow-[0_6px_18px_rgba(16,185,129,0.28)]';
                      } else if (isCurrentActive) {
                        nodeClasses = `${palette.nodeActiveBg} ${palette.nodeActiveBorder} text-white ring-8 ${palette.nodeRing} shadow-md`;
                      }

                      return (
                        <div
                          key={lesson.id}
                          ref={isCurrentActive ? activeNodeRef : undefined}
                          className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                          style={{
                            left: `${pt.x}px`,
                            top: `${pt.y}px`,
                            zIndex: isSelected ? 35 : isCurrentActive ? 20 : 10,
                          }}
                        >
                          {/* Floating START Callout above Active Lesson */}
                          {isCurrentActive && !isSelected && (
                            <motion.div
                              animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
                              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                              className="mb-1.5 px-3 py-1 rounded-xl bg-white dark:bg-[#191B26] border-2 border-zinc-200 dark:border-zinc-700 shadow-sm text-[11px] font-extrabold tracking-wider uppercase whitespace-nowrap"
                            >
                              <span className={palette.badgeText}>START</span>
                            </motion.div>
                          )}

                          {/* 3D Tactile Star Node Button */}
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedLessonId((prev) =>
                                prev === lesson.id ? null : lesson.id
                              )
                            }
                            aria-label={`${lesson.title} (${lesson.subtitle})`}
                            className={`relative w-[68px] h-[64px] rounded-full border-b-[6px] active:translate-y-1 active:border-b-2 transition-all flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-400/60 ${nodeClasses}`}
                          >
                            {/* Top glossy highlight arc */}
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute top-1.5 inset-x-4 h-2 rounded-full bg-white/25"
                            />
                            <StarGlyph className="w-7 h-7" />

                            {/* Mini Completed Badge */}
                            {isCompleted && (
                              <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-white dark:bg-[#14151D] border-2 border-emerald-500 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shadow-2xs">
                                {isGold ? (
                                  <Crown className="w-3.5 h-3.5 text-amber-500" />
                                ) : (
                                  <Check className="w-3.5 h-3.5" />
                                )}
                              </span>
                            )}
                          </button>

                          {/* Subtle Lesson Pill Caption */}
                          <span className="mt-1 text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 bg-white/85 dark:bg-[#111219]/85 px-2 py-0.5 rounded-full whitespace-nowrap border border-zinc-200/70 dark:border-zinc-800/80">
                            {SECTION_SHORT_LABELS[lesson.section]} #{lesson.indexInUnit}
                          </span>

                          {/* Inline Tactile Launch Popover Card */}
                          <AnimatePresence>
                            {isSelected && (
                              <motion.div
                                initial={{ opacity: 0, y: 6, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 4, scale: 0.95 }}
                                transition={{ duration: 0.16, ease: MOTION_EASE }}
                                className={`absolute top-[78px] w-64 max-w-[calc(100vw-2rem)] rounded-2xl border-2 border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#161822] shadow-xl p-4 text-left space-y-3 z-40 ${
                                  getNodeOffsetX(idx) <= -35
                                    ? '-left-3'
                                    : getNodeOffsetX(idx) >= 35
                                    ? '-right-3'
                                    : 'left-1/2 -translate-x-1/2'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <div className="min-w-0">
                                    <p className={`text-[11px] font-bold uppercase tracking-wider ${palette.badgeText}`}>
                                      Lesson {lesson.indexInUnit} of {lesson.totalInUnit}
                                    </p>
                                    <h3 className="text-sm font-extrabold text-zinc-900 dark:text-zinc-100 leading-snug">
                                      {lesson.title}
                                    </h3>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                                      {lesson.subtitle}
                                    </p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedLessonId(null);
                                    }}
                                    aria-label="Close lesson preview"
                                    className="p-1 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
                                  >
                                    <X className="w-4 h-4" />
                                  </button>
                                </div>

                                {isCompleted && status && (
                                  <div className="flex items-center justify-between text-xs font-mono tabular-nums px-2.5 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                                    <span>Best: {status.accuracy}%</span>
                                    <span>
                                      {status.bestMarks !== null
                                        ? `${status.bestMarks >= 0 ? '+' : ''}${status.bestMarks} marks`
                                        : 'Completed'}
                                    </span>
                                  </div>
                                )}

                                <button
                                  type="button"
                                  onClick={() => handleLaunchLesson(lesson)}
                                  className={`w-full h-10 rounded-xl text-white font-extrabold text-xs tracking-wider uppercase border-b-4 active:translate-y-0.5 active:border-b-2 transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer ${palette.startBtnBg} ${palette.startBtnBorder}`}
                                >
                                  <Play className="w-3.5 h-3.5" />
                                  <span>{isCompleted ? 'PRACTICE AGAIN' : 'START +XP'}</span>
                                </button>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}

                    {/* Unit Milestone Pot at the End of Track */}
                    <div
                      className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                      style={{ left: `${potPoint.x}px`, top: `${potPoint.y}px` }}
                    >
                      <button
                        type="button"
                        onClick={() => setOverviewUnit(unit)}
                        title="View chapter lesson checklist"
                        className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-transform hover:scale-105 cursor-pointer ${
                          unitDone
                            ? 'bg-amber-50 dark:bg-amber-500/20 border-amber-400 shadow-sm'
                            : 'bg-[#F5EFE1] dark:bg-[#1E2130] border-[#DFD3B9] dark:border-zinc-700'
                        }`}
                      >
                        <UnitMilestonePot completed={unitDone} />
                      </button>
                      <span className="mt-1.5 text-xs font-bold text-zinc-700 dark:text-zinc-300 whitespace-nowrap bg-white/90 dark:bg-[#111219]/90 px-2.5 py-0.5 rounded-full border border-zinc-200/70 dark:border-zinc-800">
                        {completedInUnit} of {unit.totalLessons} lessons
                      </span>
                    </div>
                  </div>

                  {/* Expand Button if Unit has More Lessons */}
                  {hiddenCount > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedUnitIds((prev) => ({ ...prev, [unit.id]: true }))
                      }
                      className="mt-1 h-9 px-4 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#14151D] hover:border-indigo-400 text-xs font-bold text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1.5 shadow-2xs cursor-pointer transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                      <span>Show {hiddenCount} more lessons in this unit</span>
                    </button>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Floating "^ My lesson" Quick-Jump Button (matches Screenshot 2 bottom-right pill) */}
      {activeLesson && (
        <button
          type="button"
          onClick={scrollToActiveLesson}
          className="fixed right-4 sm:right-8 bottom-[calc(5rem+env(safe-area-inset-bottom,0px))] lg:bottom-7 z-30 h-11 px-4 rounded-2xl bg-white dark:bg-[#161822] hover:bg-zinc-50 dark:hover:bg-[#1E2130] text-emerald-700 dark:text-emerald-300 font-bold text-xs sm:text-sm border-2 border-zinc-200/90 dark:border-zinc-700 border-b-4 border-b-zinc-300 dark:border-b-zinc-900 shadow-lg active:translate-y-0.5 active:border-b-2 transition-all inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ChevronUp className="w-4 h-4" />
          <span>My lesson</span>
        </button>
      )}

      {/* Unit Lessons Overview Modal (triggered by right list button on each Unit Banner) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {overviewUnit && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                onClick={() => setOverviewUnit(null)}
                className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[1px] flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 6 }}
                  transition={{ duration: 0.18, ease: MOTION_EASE }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-lg max-h-[82vh] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] shadow-2xl flex flex-col overflow-hidden"
                >
                  <div className="px-5 py-4 border-b border-zinc-100 dark:border-zinc-800 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        {SUBJECT_LABELS[overviewUnit.subject]} · Unit {overviewUnit.unitNumber} ·{' '}
                        {overviewUnit.chapter.classLevel}
                      </p>
                      <h3 className="text-base font-extrabold text-zinc-900 dark:text-zinc-100 truncate">
                        {overviewUnit.chapter.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOverviewUnit(null)}
                      aria-label="Close unit overview"
                      className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-3 overflow-y-auto space-y-2">
                    {overviewUnit.lessons.map((lesson) => {
                      const status = lessonStatusMap[lesson.id];
                      const isCompleted = Boolean(status?.completed);
                      const isActive = activeLesson?.id === lesson.id;
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => handleLaunchLesson(lesson)}
                          className={`w-full px-3.5 py-3 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                            isActive
                              ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-500/15'
                              : isCompleted
                              ? 'border-emerald-200/90 dark:border-emerald-500/25 bg-emerald-50/40 dark:bg-emerald-500/5 hover:border-emerald-400'
                              : 'border-zinc-200/80 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold shrink-0 ${
                                isCompleted
                                  ? 'bg-emerald-500 text-white'
                                  : isActive
                                  ? 'bg-indigo-600 text-white'
                                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400'
                              }`}
                            >
                              {isCompleted ? <Check className="w-4 h-4" /> : lesson.indexInUnit}
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100 truncate">
                                {lesson.title}
                              </p>
                              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                {lesson.subtitle}
                                {isCompleted && status ? ` · Best ${status.accuracy}%` : ''}
                              </p>
                            </div>
                          </div>

                          <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
                            {isCompleted ? 'Replay' : 'Start'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};
