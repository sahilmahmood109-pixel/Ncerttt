import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Bookmark,
  Clock,
  NotebookPen,
  Search,
} from 'lucide-react';
import {
  BOTANY_CHAPTERS,
  CHAPTERS,
  CHEMISTRY_CHAPTERS,
  PHYSICS_CHAPTERS,
  SKIPPED_CHEMISTRY_CHAPTERS,
  SKIPPED_ZOOLOGY_CHAPTERS,
  ZOOLOGY_CHAPTERS,
} from '../data';
import {
  ClassLevel,
  SUBJECT_ACCENTS,
  SUBJECT_LABELS,
  SectionType,
  SubjectId,
  UserProgressState,
} from '../types/ncert';
import { ResumeCursorEntry, getChapterResumePreview } from '../utils/storage';
import { VectorPlaySolid } from './DashboardIcons';
import { AnimatedNumber, MOTION_EASE } from './MotionPrimitives';

type ChapterSortMode = 'ncert' | 'most-asked' | 'in-progress';

interface ChaptersViewProps {
  progress: UserProgressState;
  resumeCursors: Record<string, ResumeCursorEntry>;
  initialSubject?: 'all' | SubjectId;
  onClearInitialSubject?: () => void;
  onStartChapter: (
    chapterId: string,
    mode: 'study' | 'test',
    section?: SectionType | 'all',
    options?: { startFromBeginning?: boolean; resumeQuestionId?: string }
  ) => void;
}

const STATIC_CHAPTER_SECTION_COUNTS: Record<
  string,
  {
    linersCount: number;
    arCount: number;
    mcqCount: number;
    pyqCount: number;
    moduleCount: number;
    latestPyqYear: number | null;
  }
> = Object.fromEntries(
  CHAPTERS.map((ch) => {
    let linersCount = 0;
    let arCount = 0;
    let mcqCount = 0;
    let pyqCount = 0;
    let moduleCount = 0;
    let latestPyqYear: number | null = null;
    for (const q of ch.questions) {
      if (q.section === 'liners') linersCount++;
      else if (q.section === 'ar') arCount++;
      else if (q.section === 'mcq') mcqCount++;
      else if (q.section === 'module') moduleCount++;
      else if (q.section === 'pyq') {
        pyqCount++;
        const m = (q.ncertRef ?? '').match(/(20\d{2}|19\d{2})/);
        if (m) {
          const yr = Number(m[1]);
          if (latestPyqYear === null || yr > latestPyqYear) latestPyqYear = yr;
        }
      }
    }
    return [
      ch.id,
      { linersCount, arCount, mcqCount, pyqCount, moduleCount, latestPyqYear },
    ];
  })
);

const TOTAL_PHYSICS_ALL_QS = PHYSICS_CHAPTERS.reduce(
  (sum, ch) => sum + ch.questions.length,
  0
);

const TOTAL_PHYSICS_MODULE_QS = PHYSICS_CHAPTERS.reduce(
  (sum, ch) => sum + (STATIC_CHAPTER_SECTION_COUNTS[ch.id]?.moduleCount ?? 0),
  0
);

const TOTAL_PHYSICS_PYQ_QS = PHYSICS_CHAPTERS.reduce(
  (sum, ch) => sum + (STATIC_CHAPTER_SECTION_COUNTS[ch.id]?.pyqCount ?? 0),
  0
);

const TOTAL_CHEMISTRY_ALL_QS = CHEMISTRY_CHAPTERS.reduce(
  (sum, ch) => sum + ch.questions.length,
  0
);

const TOTAL_CHEMISTRY_MODULE_QS = CHEMISTRY_CHAPTERS.reduce(
  (sum, ch) => sum + (STATIC_CHAPTER_SECTION_COUNTS[ch.id]?.moduleCount ?? 0),
  0
);

const TOTAL_CHEMISTRY_PYQ_QS = CHEMISTRY_CHAPTERS.reduce(
  (sum, ch) => sum + (STATIC_CHAPTER_SECTION_COUNTS[ch.id]?.pyqCount ?? 0),
  0
);

export const ChaptersView: React.FC<ChaptersViewProps> = React.memo(
  ({ progress, resumeCursors, initialSubject, onClearInitialSubject, onStartChapter }) => {
    const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>(
      initialSubject ?? 'all'
    );
    const [physicsSectionFilter, setPhysicsSectionFilter] = useState<'all' | 'module' | 'pyq'>('all');
    const [chemistrySectionFilter, setChemistrySectionFilter] = useState<'all' | 'module' | 'pyq'>('all');
    const [classFilter, setClassFilter] = useState<'all' | ClassLevel>('all');
    const [sortMode, setSortMode] = useState<ChapterSortMode>('ncert');
    const [query, setQuery] = useState('');

    useEffect(() => {
      if (initialSubject) {
        setSubjectFilter(initialSubject);
        onClearInitialSubject?.();
      }
    }, [initialSubject, onClearInitialSubject]);

    const allChapterStats = useMemo(() => {
      const bookmarkSet = new Set(progress.bookmarks);
      return CHAPTERS.map((ch) => {
        const counts = STATIC_CHAPTER_SECTION_COUNTS[ch.id] ?? {
          linersCount: 0,
          arCount: 0,
          mcqCount: 0,
          pyqCount: 0,
          moduleCount: 0,
          latestPyqYear: null,
        };

        let attempted = 0;
        let correct = 0;
        let activeMistakes = 0;
        let bookmarksCount = 0;

        const secAttempted: Record<SectionType, number> = {
          liners: 0,
          ar: 0,
          mcq: 0,
          pyq: 0,
          module: 0,
        };
        const secCorrect: Record<SectionType, number> = {
          liners: 0,
          ar: 0,
          mcq: 0,
          pyq: 0,
          module: 0,
        };

        for (const q of ch.questions) {
          const att = progress.attempts[q.id];
          if (att) {
            attempted++;
            if (att.isCorrect) {
              correct++;
              secCorrect[q.section] = (secCorrect[q.section] ?? 0) + 1;
            }
            secAttempted[q.section] = (secAttempted[q.section] ?? 0) + 1;
          }
          const m = progress.mistakes[q.id];
          if (m && m.status !== 'mastered') {
            activeMistakes++;
          }
          if (bookmarkSet.has(q.id)) {
            bookmarksCount++;
          }
        }

        const totalQs = ch.questions.length;
        const accuracy =
          attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
        const completion =
          totalQs > 0 ? Math.round((attempted / totalQs) * 100) : 0;
        const resumePreview = getChapterResumePreview(
          ch,
          progress,
          resumeCursors,
          'all'
        );
        const isLastVisited = progress.lastVisitedChapterId === ch.id;

        // Multi-segment progress ratios across active sections
        const activeSections: { total: number; done: number }[] = [
          { total: counts.linersCount, done: secAttempted.liners },
          { total: counts.arCount, done: secAttempted.ar },
          { total: counts.mcqCount, done: secAttempted.mcq },
          { total: counts.pyqCount, done: secAttempted.pyq },
          { total: counts.moduleCount, done: secAttempted.module },
        ].filter((s) => s.total > 0);

        const segmentRatios =
          activeSections.length >= 2
            ? activeSections.map((s) => Math.min(1, s.done / Math.max(1, s.total)))
            : [0, 1, 2, 3].map((idx) => {
                const start = (idx / 4) * totalQs;
                const sliceSize = totalQs / 4;
                if (sliceSize <= 0) return 0;
                return Math.max(0, Math.min(1, (attempted - start) / sliceSize));
              });

        const avgPerYear =
          counts.pyqCount > 0
            ? Math.max(0.8, Math.round((counts.pyqCount / 18) * 10) / 10)
            : null;

        return {
          chapter: ch,
          ...counts,
          attempted,
          correct,
          secAttempted,
          secCorrect,
          accuracy,
          completion,
          activeMistakes,
          bookmarksCount,
          resumePreview,
          isLastVisited,
          segmentRatios,
          avgPerYear,
        };
      });
    }, [progress, resumeCursors]);

    const activeSectionScope: SectionType | 'all' =
      subjectFilter === 'physics' && physicsSectionFilter !== 'all'
        ? physicsSectionFilter
        : subjectFilter === 'chemistry' && chemistrySectionFilter !== 'all'
        ? chemistrySectionFilter
        : 'all';

    const chapterData = useMemo(() => {
      const qLower = query.trim().toLowerCase();
      const filtered = allChapterStats.filter((item) => {
        const subject: SubjectId = item.chapter.subject ?? 'zoology';
        if (subjectFilter !== 'all' && subject !== subjectFilter) {
          return false;
        }
        if (subjectFilter === 'physics' && physicsSectionFilter === 'module' && item.moduleCount === 0) {
          return false;
        }
        if (subjectFilter === 'physics' && physicsSectionFilter === 'pyq' && item.pyqCount === 0) {
          return false;
        }
        if (subjectFilter === 'chemistry' && chemistrySectionFilter === 'module' && item.moduleCount === 0) {
          return false;
        }
        if (subjectFilter === 'chemistry' && chemistrySectionFilter === 'pyq' && item.pyqCount === 0) {
          return false;
        }
        if (classFilter !== 'all' && item.chapter.classLevel !== classFilter) {
          return false;
        }
        if (!qLower) return true;
        return (
          item.chapter.title.toLowerCase().includes(qLower) ||
          item.chapter.code.toLowerCase().includes(qLower) ||
          item.chapter.classLevel.toLowerCase().includes(qLower) ||
          SUBJECT_LABELS[subject].toLowerCase().includes(qLower) ||
          (item.moduleCount > 0 && 'sahil suggested module'.includes(qLower))
        );
      });

      if (sortMode === 'most-asked') {
        return [...filtered].sort(
          (a, b) =>
            b.pyqCount - a.pyqCount || b.chapter.questions.length - a.chapter.questions.length
        );
      }
      if (sortMode === 'in-progress') {
        return [...filtered].sort(
          (a, b) =>
            Number(b.isLastVisited) - Number(a.isLastVisited) ||
            b.attempted - a.attempted ||
            b.pyqCount - a.pyqCount
        );
      }
      return filtered;
    }, [allChapterStats, subjectFilter, physicsSectionFilter, chemistrySectionFilter, classFilter, query, sortMode]);

    const summaryStats = useMemo(() => {
      let solved = 0;
      let right = 0;
      let startedChapters = 0;
      for (const item of chapterData) {
        const scopedAttempted =
          activeSectionScope === 'all'
            ? item.attempted
            : item.secAttempted[activeSectionScope] ?? 0;
        const scopedCorrect =
          activeSectionScope === 'all'
            ? item.correct
            : item.secCorrect[activeSectionScope] ?? 0;
        solved += scopedAttempted;
        right += scopedCorrect;
        if (scopedAttempted > 0) startedChapters++;
      }
      const accuracy = solved > 0 ? Math.round((right / solved) * 100) : 0;
      return { solved, accuracy, startedChapters };
    }, [chapterData, activeSectionScope]);

    const renderChapterCard = (
      item: (typeof chapterData)[number],
      cardIdx: number
    ) => {
      const {
        chapter,
        linersCount,
        arCount,
        mcqCount,
        pyqCount,
        moduleCount,
        latestPyqYear,
        attempted,
        secAttempted,
        secCorrect,
        accuracy,
        completion,
        activeMistakes,
        bookmarksCount,
        resumePreview,
        isLastVisited,
        segmentRatios,
        avgPerYear,
      } = item;

      const defaultLaunchSection: SectionType | 'all' = activeSectionScope;

      const scopedTotal =
        defaultLaunchSection === 'module'
          ? moduleCount
          : defaultLaunchSection === 'pyq'
          ? pyqCount
          : chapter.questions.length;
      const scopedAttempted =
        defaultLaunchSection === 'all'
          ? attempted
          : secAttempted[defaultLaunchSection] ?? 0;
      const scopedCorrect =
        defaultLaunchSection === 'all'
          ? Math.round((accuracy / 100) * attempted)
          : secCorrect[defaultLaunchSection] ?? 0;
      const displayAccuracy =
        defaultLaunchSection === 'all'
          ? accuracy
          : scopedAttempted > 0
          ? Math.round((scopedCorrect / scopedAttempted) * 100)
          : 0;
      const displayCompletion =
        defaultLaunchSection === 'all'
          ? completion
          : scopedTotal > 0
          ? Math.round((scopedAttempted / scopedTotal) * 100)
          : 0;
      const displaySegmentRatios =
        defaultLaunchSection === 'all'
          ? segmentRatios
          : [0, 1, 2, 3].map((idx) => {
              const start = (idx / 4) * scopedTotal;
              const sliceSize = scopedTotal / 4;
              if (sliceSize <= 0) return 0;
              return Math.max(0, Math.min(1, (scopedAttempted - start) / sliceSize));
            });

      const subjectId: SubjectId = chapter.subject ?? 'zoology';
      const subjectAccent = SUBJECT_ACCENTS[subjectId];
      const isHighlighted =
        (isLastVisited && resumePreview.canResume) ||
        (scopedAttempted > 0 && displayCompletion < 100);

      const statusBadge =
        scopedAttempted === 0
          ? {
              label: 'Not started',
              cls: 'bg-zinc-100 dark:bg-zinc-800/90 text-zinc-500 dark:text-zinc-400',
            }
          : displayCompletion >= 100
          ? {
              label: `${displayAccuracy}% done`,
              cls: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300',
            }
          : {
              label: `${displayAccuracy}% right`,
              cls:
                displayAccuracy >= 75
                  ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                  : displayAccuracy >= 50
                  ? 'bg-amber-500/12 text-amber-700 dark:text-amber-300'
                  : 'bg-red-500/12 text-red-700 dark:text-red-300',
            };

      return (
        <motion.div
          key={`${subjectFilter}-${classFilter}-${sortMode}-${chapter.id}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.2,
            delay: Math.min(0.2, cardIdx * 0.02),
            ease: MOTION_EASE,
          }}
          className={`group p-4 sm:p-5 rounded-2xl border bg-white dark:bg-[#14151D] transition-all duration-150 flex flex-col justify-between gap-3.5 ${
            isLastVisited && resumePreview.canResume
              ? 'border-[#1E1B5E] dark:border-indigo-400/80 shadow-[0_4px_18px_rgba(30,27,94,0.08)]'
              : isHighlighted
              ? 'border-indigo-300/90 dark:border-indigo-500/40 shadow-[0_2px_12px_rgba(30,27,94,0.04)] hover:border-[#1E1B5E]/70'
              : 'border-zinc-200/85 dark:border-zinc-800/90 shadow-[0_1px_6px_rgba(30,27,94,0.02)] hover:border-zinc-300 dark:hover:border-zinc-700'
          }`}
        >
          <div className="space-y-3">
            {/* Title & Status Pill Row */}
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-[15px] sm:text-base font-semibold text-zinc-900 dark:text-zinc-50 leading-snug">
                  <span className="font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500 mr-1.5">
                    {chapter.code}.
                  </span>
                  {chapter.title}
                </h3>
                <p className="mt-0.5 text-xs italic text-zinc-500 dark:text-zinc-400 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                  <span
                    className={`not-italic inline-flex items-center gap-1 font-medium ${subjectAccent.text}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${subjectAccent.dot}`} />
                    {SUBJECT_LABELS[subjectId]}
                  </span>
                  <span>·</span>
                  {avgPerYear !== null ? (
                    <span>
                      Asked ~{avgPerYear} Qs/yr
                      {latestPyqYear ? ` · last in NEET ${latestPyqYear}` : ''}
                    </span>
                  ) : (
                    <span>
                      {chapter.classLevel} NCERT · {chapter.questions.length} Qs
                    </span>
                  )}
                </p>
              </div>

              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold font-mono tabular-nums whitespace-nowrap shrink-0 ${statusBadge.cls}`}
              >
                {statusBadge.label}
              </span>
            </div>

            {/* TrackPrep-Inspired Segmented Progress Bar + Right Count */}
            <div className="flex items-center gap-3">
              <div className="flex-1 flex items-center gap-1.5">
                {displaySegmentRatios.map((ratio, idx) => (
                  <div
                    key={idx}
                    className="flex-1 h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800/90 overflow-hidden"
                  >
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: ratio }}
                      transition={{
                        duration: 0.4,
                        delay: Math.min(0.18, cardIdx * 0.015) + idx * 0.04,
                        ease: MOTION_EASE,
                      }}
                      className="h-full w-full origin-left rounded-full bg-[#1E1B5E] dark:bg-indigo-400"
                    />
                  </div>
                ))}
              </div>
              <span className="text-xs font-mono font-semibold tabular-nums text-[#1E1B5E] dark:text-indigo-300 shrink-0">
                {scopedAttempted} / {scopedTotal}
              </span>
            </div>
          </div>

          {/* Compact Footer: Section Quick-Jump + Action Buttons */}
          <div className="pt-2.5 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-zinc-500 dark:text-zinc-400">
              {(
                [
                  linersCount > 0 ? { sec: 'liners', label: `Liners ${linersCount}`, tone: 'default' } : null,
                  arCount > 0 ? { sec: 'ar', label: `A/R ${arCount}`, tone: 'default' } : null,
                  mcqCount > 0 ? { sec: 'mcq', label: `MCQ ${mcqCount}`, tone: 'default' } : null,
                  pyqCount > 0 ? { sec: 'pyq', label: `PYQ ${pyqCount}`, tone: 'emerald' } : null,
                  moduleCount > 0 ? { sec: 'module', label: `Sahil Suggested Module ${moduleCount}`, tone: 'blue' } : null,
                ] as ({ sec: SectionType; label: string; tone: 'default' | 'emerald' | 'blue' } | null)[]
              )
                .filter(
                  (x): x is { sec: SectionType; label: string; tone: 'default' | 'emerald' | 'blue' } =>
                    x !== null
                )
                .map((secItem, idx) => (
                <React.Fragment key={secItem.sec}>
                  {idx > 0 && <span className="text-zinc-300 dark:text-zinc-700">·</span>}
                  <button
                    type="button"
                    onClick={() => onStartChapter(chapter.id, 'study', secItem.sec)}
                    className={
                      secItem.tone === 'blue'
                        ? 'font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer'
                        : secItem.tone === 'emerald'
                        ? 'font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer'
                        : 'hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer'
                    }
                  >
                    {secItem.label}
                  </button>
                </React.Fragment>
              ))}

              {activeMistakes > 0 && (
                <span className="inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-400 font-mono tabular-nums ml-1">
                  <NotebookPen className="w-3 h-3" />
                  {activeMistakes}
                </span>
              )}
              {bookmarksCount > 0 && (
                <span className="inline-flex items-center gap-0.5 text-zinc-500 dark:text-zinc-400 font-mono tabular-nums">
                  <Bookmark className="w-3 h-3" />
                  {bookmarksCount}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onStartChapter(chapter.id, 'test', defaultLaunchSection)}
                className="h-8 px-2.5 text-[11px] font-medium rounded-full border border-zinc-200 dark:border-zinc-700/80 bg-white dark:bg-[#191B24] text-zinc-700 dark:text-zinc-300 hover:border-indigo-400/50 transition-colors whitespace-nowrap inline-flex items-center gap-1 cursor-pointer"
              >
                <Clock className="w-3 h-3" />
                <span>Test</span>
              </button>
              <button
                type="button"
                onClick={() => onStartChapter(chapter.id, 'study', defaultLaunchSection)}
                className="h-8 px-3.5 text-[11px] font-semibold rounded-full bg-[#1E1B5E] text-white hover:bg-[#2A267A] dark:bg-indigo-500 dark:hover:bg-indigo-400 active:scale-[0.98] transition-all whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer"
              >
                <VectorPlaySolid className="w-2.5 h-2.5" />
                <span>
                  {resumePreview.canResume && defaultLaunchSection === 'all'
                    ? `Resume Q.${resumePreview.questionNumber}`
                    : attempted > 0
                    ? 'Continue'
                    : 'Practice'}
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      );
    };

    return (
      <div className="space-y-5">
        {/* Top 3-Column Summary Card (TrackPrep Signature) */}
        <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800/90 bg-white dark:bg-[#14151D] shadow-[0_2px_14px_rgba(30,27,94,0.03)] grid grid-cols-3 divide-x divide-zinc-100 dark:divide-zinc-800/90">
          <div className="py-3.5 px-3 text-center">
            <p className="text-lg sm:text-xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-50">
              <AnimatedNumber value={summaryStats.solved} />
            </p>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">Solved</p>
          </div>
          <div className="py-3.5 px-3 text-center">
            <p
              className={`text-lg sm:text-xl font-bold font-mono tabular-nums ${
                summaryStats.solved === 0
                  ? 'text-zinc-400 dark:text-zinc-600'
                  : summaryStats.accuracy >= 75
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-amber-600 dark:text-amber-400'
              }`}
            >
              {summaryStats.solved > 0 ? (
                <AnimatedNumber value={summaryStats.accuracy} suffix="%" />
              ) : (
                '—'
              )}
            </p>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">Right</p>
          </div>
          <div className="py-3.5 px-3 text-center">
            <p className="text-lg sm:text-xl font-bold font-mono tabular-nums text-[#1E1B5E] dark:text-indigo-300">
              <AnimatedNumber value={summaryStats.startedChapters} />
              <span className="text-xs font-normal text-zinc-400">/{chapterData.length}</span>
            </p>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">Active chapters</p>
          </div>
        </div>

        {/* Filters Bar: Subject Pills + Class Pills + Sort Dropdown + Search */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ['all', `All (${CHAPTERS.length})`],
                  ['zoology', `Zoology (${ZOOLOGY_CHAPTERS.length})`],
                  ['botany', `Botany (${BOTANY_CHAPTERS.length})`],
                  ['chemistry', `Chemistry (${CHEMISTRY_CHAPTERS.length})`],
                  ['physics', `Physics (${PHYSICS_CHAPTERS.length})`],
                ] as const
              ).map(([subj, label]) => {
                const active = subjectFilter === subj;
                return (
                  <button
                    key={subj}
                    type="button"
                    onClick={() => setSubjectFilter(subj)}
                    className={`h-8 px-3.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-[#4F46E5] text-white shadow-xs'
                        : 'bg-white dark:bg-[#14151D] border border-zinc-200/90 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-indigo-400/50'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-56">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search chapter..."
                className="w-full h-8 pl-8 pr-3 text-xs rounded-full border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-1.5">
              {(
                [
                  ['all', 'All'],
                  ['Class XI', 'Class 11'],
                  ['Class XII', 'Class 12'],
                ] as const
              ).map(([lvl, label]) => {
                const active = classFilter === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setClassFilter(lvl)}
                    className={`h-8 px-3.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-[#1E1B5E] dark:bg-indigo-500 text-white shadow-xs'
                        : 'bg-white dark:bg-[#14151D] border border-zinc-200/90 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-indigo-400/50'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <select
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as ChapterSortMode)}
              aria-label="Sort chapters"
              className="h-8 px-3 text-xs font-medium rounded-full border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-zinc-700 dark:text-zinc-200 focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              <option value="ncert">NCERT Order</option>
              <option value="most-asked">Most asked (High yield)</option>
              <option value="in-progress">In progress first</option>
            </select>
          </div>

          {/* Dedicated Chemistry Section Selector (Sahil Suggested Module + NEET PYQs) */}
          {subjectFilter === 'chemistry' && (
            <div className="p-3 sm:p-3.5 rounded-2xl border border-indigo-200/80 dark:border-indigo-500/25 bg-indigo-50/60 dark:bg-indigo-950/20 flex flex-wrap items-center justify-between gap-2.5">
              <div className="min-w-0">
                <p className="text-xs font-bold text-indigo-900 dark:text-indigo-200">
                  Chemistry Question Sections
                </p>
                <p className="text-[11px] text-indigo-700/80 dark:text-indigo-300/75">
                  Switch between all Chemistry sets, Sahil Suggested Module (Ex-I, II &amp; III), or 37-Year PYQs
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    ['all', `All Chemistry (${TOTAL_CHEMISTRY_ALL_QS})`],
                    ['module', `Sahil Suggested Module (${TOTAL_CHEMISTRY_MODULE_QS})`],
                    ['pyq', `NEET PYQs (${TOTAL_CHEMISTRY_PYQ_QS})`],
                  ] as const
                ).map(([secKey, label]) => {
                  const active = chemistrySectionFilter === secKey;
                  return (
                    <button
                      key={secKey}
                      type="button"
                      onClick={() => setChemistrySectionFilter(secKey)}
                      className={`h-8 px-3 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-indigo-600 dark:bg-indigo-500 text-white shadow-xs'
                          : 'bg-white dark:bg-[#14151D] border border-indigo-200/90 dark:border-indigo-500/30 text-indigo-800 dark:text-indigo-200 hover:border-indigo-400'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Dedicated Physics Section Selector (Sahil Suggested Module + NEET PYQs) */}
          {subjectFilter === 'physics' && (
            <div className="p-3 sm:p-3.5 rounded-2xl border border-blue-200/80 dark:border-blue-500/25 bg-blue-50/60 dark:bg-blue-950/20 flex flex-wrap items-center justify-between gap-2.5">
              <div className="min-w-0">
                <p className="text-xs font-bold text-blue-900 dark:text-blue-200">
                  Physics Question Sections
                </p>
                <p className="text-[11px] text-blue-700/80 dark:text-blue-300/75">
                  Switch between all Physics sets, Sahil Suggested Module (Ex-I, II &amp; III), or 37-Year PYQs
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    ['all', `All Physics (${TOTAL_PHYSICS_ALL_QS})`],
                    ['module', `Sahil Suggested Module (${TOTAL_PHYSICS_MODULE_QS})`],
                    ['pyq', `NEET PYQs (${TOTAL_PHYSICS_PYQ_QS})`],
                  ] as const
                ).map(([secKey, label]) => {
                  const active = physicsSectionFilter === secKey;
                  return (
                    <button
                      key={secKey}
                      type="button"
                      onClick={() => setPhysicsSectionFilter(secKey)}
                      className={`h-8 px-3 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-blue-600 dark:bg-blue-500 text-white shadow-xs'
                          : 'bg-white dark:bg-[#14151D] border border-blue-200/90 dark:border-blue-500/30 text-blue-800 dark:text-blue-200 hover:border-blue-400'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Chapter Cards Grid */}
        {chapterData.length === 0 ? (
          <div className="p-10 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-center">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {query.trim()
                ? `No chapters match \u201c${query.trim()}\u201d.`
                : 'No chapters match the current filter.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {chapterData.map((item, idx) => renderChapterCard(item, idx))}
          </div>
        )}

        {/* Omitted Syllabus Note */}
        {subjectFilter !== 'botany' && subjectFilter !== 'physics' && (
          <div className="pt-4 border-t border-zinc-200/70 dark:border-zinc-800/80 text-xs text-zinc-500 dark:text-zinc-400 space-y-1.5">
            {(subjectFilter === 'all' || subjectFilter === 'zoology') && (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-medium text-zinc-700 dark:text-zinc-300">
                  Omitted Zoology chapters:
                </span>
                {SKIPPED_ZOOLOGY_CHAPTERS.map((sc, i) => (
                  <span key={`zoo-${sc.code}`}>
                    Ch. {sc.code} ({sc.title})
                    {i < SKIPPED_ZOOLOGY_CHAPTERS.length - 1 ? ' · ' : ''}
                  </span>
                ))}
              </div>
            )}
            {(subjectFilter === 'all' || subjectFilter === 'chemistry') && (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-medium text-zinc-700 dark:text-zinc-300">
                  Omitted Chemistry chapters (Deleted NEET Syllabus):
                </span>
                {SKIPPED_CHEMISTRY_CHAPTERS.map((sc, i) => (
                  <span key={`chem-${sc.code}`}>
                    {sc.title} ({sc.classLevel})
                    {i < SKIPPED_CHEMISTRY_CHAPTERS.length - 1 ? ' · ' : ''}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
);
