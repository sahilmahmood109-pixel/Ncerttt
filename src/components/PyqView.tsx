import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Bookmark,
  Clock,
  FileCheck2,
  NotebookPen,
  Search,
} from 'lucide-react';
import {
  BOTANY_CHAPTERS,
  CHAPTERS,
  CHEMISTRY_CHAPTERS,
  PHYSICS_CHAPTERS,
  ZOOLOGY_CHAPTERS,
} from '../data';
import {
  ClassLevel,
  Question,
  SUBJECT_ACCENTS,
  SUBJECT_LABELS,
  SectionType,
  SubjectId,
  UserProgressState,
} from '../types/ncert';
import { ResumeCursorEntry, getChapterResumePreview } from '../utils/storage';
import { VectorBoltSpark, VectorPlaySolid } from './DashboardIcons';
import { CustomMockLaunchPayload } from './MockTestBuilderView';
import { AnimatedNumber, MOTION_EASE } from './MotionPrimitives';

type PyqYearFilter =
  | 'all'
  | '2026'
  | '2025'
  | '2024'
  | '2023'
  | '2022'
  | '2021'
  | '2020'
  | '2015-2019'
  | 'pre-2015';

type PyqSortMode = 'most-asked' | 'ncert' | 'in-progress';

const PYQ_YEAR_TABS: { id: PyqYearFilter; label: string }[] = [
  { id: 'all', label: 'All Years' },
  { id: '2026', label: '2026' },
  { id: '2025', label: '2025' },
  { id: '2024', label: '2024' },
  { id: '2023', label: '2023' },
  { id: '2022', label: '2022' },
  { id: '2021', label: '2021' },
  { id: '2020', label: '2020' },
  { id: '2015-2019', label: '2015–19' },
  { id: 'pre-2015', label: 'Pre-2015' },
];

function matchesPyqYear(ref: string | undefined, filter: PyqYearFilter): boolean {
  if (filter === 'all') return true;
  const text = ref ?? '';
  const match = text.match(/(19\d{2}|20\d{2})/);
  if (!match) return false;
  const yr = Number(match[1]);
  if (filter === '2015-2019') return yr >= 2015 && yr <= 2019;
  if (filter === 'pre-2015') return yr < 2015;
  return yr === Number(filter);
}

interface PyqViewProps {
  progress: UserProgressState;
  resumeCursors: Record<string, ResumeCursorEntry>;
  onStartChapter: (
    chapterId: string,
    mode: 'study' | 'test',
    section?: SectionType | 'all',
    options?: { startFromBeginning?: boolean; resumeQuestionId?: string }
  ) => void;
  onStartCustomMock: (payload: CustomMockLaunchPayload) => void;
}

function shuffleQuestions(list: Question[]): Question[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const STATIC_ALL_PYQ_QUESTIONS: Question[] = CHAPTERS.flatMap((c) =>
  c.questions.filter((q) => q.section === 'pyq')
);

const STATIC_SUBJECT_PYQ_COUNTS: Record<SubjectId, number> = (() => {
  const counts: Record<SubjectId, number> = {
    chemistry: 0,
    zoology: 0,
    botany: 0,
    physics: 0,
  };
  for (const ch of CHAPTERS) {
    const subj: SubjectId = ch.subject ?? 'zoology';
    counts[subj] += ch.questions.filter((q) => q.section === 'pyq').length;
  }
  return counts;
})();

const STATIC_PYQ_BY_CHAPTER = CHAPTERS.map((ch) => {
  const pyqQs = ch.questions.filter((q) => q.section === 'pyq');
  let latestYear: number | null = null;
  for (const q of pyqQs) {
    const m = (q.ncertRef ?? '').match(/(20\d{2}|19\d{2})/);
    if (m) {
      const yr = Number(m[1]);
      if (latestYear === null || yr > latestYear) latestYear = yr;
    }
  }
  const yearTags = Array.from(
    new Set(
      pyqQs
        .map((q) => q.ncertRef?.split('·')[0]?.trim())
        .filter((tag): tag is string => Boolean(tag))
    )
  ).slice(0, 3);
  return {
    chapter: ch,
    pyqQs,
    pyqCount: pyqQs.length,
    latestYear,
    avgPerYear: Math.max(0.8, Math.round((pyqQs.length / 18) * 10) / 10),
    yearTags,
  };
}).filter((item) => item.pyqCount > 0);

export const PyqView: React.FC<PyqViewProps> = React.memo(
  ({ progress, resumeCursors, onStartChapter, onStartCustomMock }) => {
    const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
    const [classFilter, setClassFilter] = useState<'all' | ClassLevel>('all');
    const [yearFilter, setYearFilter] = useState<PyqYearFilter>('all');
    const [sortMode, setSortMode] = useState<PyqSortMode>('most-asked');
    const [query, setQuery] = useState('');

    const allPyqQuestions = STATIC_ALL_PYQ_QUESTIONS;
    const subjectPyqCounts = STATIC_SUBJECT_PYQ_COUNTS;

    const pyqSummary = useMemo(() => {
      let attempted = 0;
      let correct = 0;
      for (const q of allPyqQuestions) {
        const att = progress.attempts[q.id];
        if (att) {
          attempted++;
          if (att.isCorrect) correct++;
        }
      }
      const accuracy =
        attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
      const completion =
        allPyqQuestions.length > 0
          ? Math.round((attempted / allPyqQuestions.length) * 100)
          : 0;
      return {
        total: allPyqQuestions.length,
        attempted,
        correct,
        accuracy,
        completion,
      };
    }, [allPyqQuestions, progress.attempts]);

    const allChapterPyqStats = useMemo(() => {
      const bookmarkSet = new Set(progress.bookmarks);
      return STATIC_PYQ_BY_CHAPTER.map(
        ({ chapter, pyqQs, pyqCount, latestYear, avgPerYear, yearTags }) => {
          let attempted = 0;
          let correct = 0;
          let activeMistakes = 0;
          let bookmarksCount = 0;

          for (const q of pyqQs) {
            const att = progress.attempts[q.id];
            if (att) {
              attempted++;
              if (att.isCorrect) correct++;
            }
            const m = progress.mistakes[q.id];
            if (m && m.status !== 'mastered') {
              activeMistakes++;
            }
            if (bookmarkSet.has(q.id)) {
              bookmarksCount++;
            }
          }

          const accuracy =
            attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
          const completion =
            pyqCount > 0 ? Math.round((attempted / pyqCount) * 100) : 0;
          const resumePreview = getChapterResumePreview(
            chapter,
            progress,
            resumeCursors,
            'pyq'
          );

          return {
            chapter,
            pyqQs,
            pyqCount,
            latestYear,
            avgPerYear,
            attempted,
            correct,
            accuracy,
            completion,
            activeMistakes,
            bookmarksCount,
            resumePreview,
            yearTags,
          };
        }
      );
    }, [progress, resumeCursors]);

    const chapterItems = useMemo(() => {
      const qLower = query.trim().toLowerCase();
      const filtered = allChapterPyqStats.filter((item) => {
        const subj: SubjectId = item.chapter.subject ?? 'zoology';
        if (subjectFilter !== 'all' && subj !== subjectFilter) return false;
        if (classFilter !== 'all' && item.chapter.classLevel !== classFilter) {
          return false;
        }
        if (
          yearFilter !== 'all' &&
          !item.pyqQs.some((q) => matchesPyqYear(q.ncertRef, yearFilter))
        ) {
          return false;
        }
        if (!qLower) return true;
        return (
          item.chapter.title.toLowerCase().includes(qLower) ||
          item.chapter.code.toLowerCase().includes(qLower) ||
          SUBJECT_LABELS[subj].toLowerCase().includes(qLower) ||
          item.pyqQs.some(
            (q) =>
              (q.plainPrompt || q.prompt).toLowerCase().includes(qLower) ||
              (q.ncertRef ?? '').toLowerCase().includes(qLower)
          )
        );
      });

      if (sortMode === 'most-asked') {
        return [...filtered].sort((a, b) => b.pyqCount - a.pyqCount);
      }
      if (sortMode === 'in-progress') {
        return [...filtered].sort(
          (a, b) => b.attempted - a.attempted || b.pyqCount - a.pyqCount
        );
      }
      return filtered;
    }, [allChapterPyqStats, subjectFilter, classFilter, yearFilter, query, sortMode]);

    const handleLaunchPyqSprint = (
      mode: 'study' | 'test',
      count: number,
      recentOnly = false
    ) => {
      const isRecentPaper = (ref?: string) =>
        Boolean(ref && /(2026|2025|2024)/.test(ref));
      const activeSubjPool = allPyqQuestions.filter((q) => {
        const ch = CHAPTERS.find((c) => c.id === q.chapterId);
        const subj = ch?.subject ?? 'zoology';
        if (subjectFilter !== 'all' && subj !== subjectFilter) return false;
        if (recentOnly && !isRecentPaper(q.ncertRef)) return false;
        return true;
      });
      const fallbackPool = recentOnly
        ? allPyqQuestions.filter((q) => isRecentPaper(q.ncertRef))
        : allPyqQuestions;
      const pool = activeSubjPool.length > 0 ? activeSubjPool : fallbackPool;
      if (pool.length === 0) return;

      const chosen = shuffleQuestions(pool).slice(
        0,
        Math.min(count, pool.length)
      );
      onStartCustomMock({
        title: recentOnly
          ? `NEET 2024–2026 Solved Paper PYQs (${chosen.length} Qs)`
          : `NEET 39 Years PYQ ${
              mode === 'test' ? 'Timed Mock' : 'Sprint'
            } (${chosen.length} Qs)`,
        questions: chosen,
        mode,
        timeLimitSec: mode === 'test' ? chosen.length * 60 : undefined,
      });
    };

    const renderPyqChapterCard = (
      item: (typeof chapterItems)[number],
      cardIdx: number
    ) => {
      const {
        chapter,
        pyqCount,
        latestYear,
        avgPerYear,
        attempted,
        accuracy,
        completion,
        activeMistakes,
        bookmarksCount,
        resumePreview,
        yearTags,
      } = item;

      const subj: SubjectId = chapter.subject ?? 'chemistry';
      const accent = SUBJECT_ACCENTS[subj];
      const isActiveCard = attempted > 0 && completion < 100;

      const statusBadge =
        attempted === 0
          ? {
              label: 'Not started',
              cls: 'bg-zinc-100 dark:bg-zinc-800/90 text-zinc-500 dark:text-zinc-400',
            }
          : {
              label: `${accuracy}% right`,
              cls:
                accuracy >= 75
                  ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                  : accuracy >= 50
                  ? 'bg-amber-500/12 text-amber-700 dark:text-amber-300'
                  : 'bg-red-500/12 text-red-700 dark:text-red-300',
            };

      return (
        <motion.div
          key={`${subjectFilter}-${classFilter}-${yearFilter}-${sortMode}-${chapter.id}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.2,
            delay: Math.min(0.2, cardIdx * 0.02),
            ease: MOTION_EASE,
          }}
          className={`group p-4 sm:p-5 rounded-2xl border bg-white dark:bg-[#14151D] transition-all duration-150 flex flex-col justify-between gap-3.5 ${
            isActiveCard
              ? 'border-[#1E1B5E] dark:border-indigo-400/75 shadow-[0_4px_18px_rgba(30,27,94,0.07)]'
              : 'border-zinc-200/85 dark:border-zinc-800/90 shadow-[0_1px_6px_rgba(30,27,94,0.02)] hover:border-zinc-300 dark:hover:border-zinc-700'
          }`}
        >
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-[15px] sm:text-base font-semibold text-zinc-900 dark:text-zinc-50 leading-snug">
                  {chapter.title}
                </h3>
                <p className="mt-0.5 text-xs italic text-zinc-500 dark:text-zinc-400 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                  <span className={`not-italic inline-flex items-center gap-1 font-medium ${accent.text}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${accent.dot}`} />
                    {SUBJECT_LABELS[subj]}
                  </span>
                  <span>·</span>
                  <span>
                    Asked ~{avgPerYear} times a year
                    {latestYear ? ` · last in NEET ${latestYear}` : ''}
                  </span>
                </p>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold font-mono tabular-nums whitespace-nowrap shrink-0 ${statusBadge.cls}`}
              >
                {statusBadge.label}
              </span>
            </div>

            {/* Clean Progress Bar + Right Count (TrackPrep Signature) */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: completion / 100 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(0.18, cardIdx * 0.015),
                    ease: MOTION_EASE,
                  }}
                  className="h-full w-full origin-left rounded-full bg-[#1E1B5E] dark:bg-indigo-400"
                />
              </div>
              <span className="text-xs font-mono font-semibold tabular-nums text-[#1E1B5E] dark:text-indigo-300 shrink-0">
                {attempted} / {pyqCount}
              </span>
            </div>
          </div>

          <div className="pt-2.5 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {yearTags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-[10px] font-mono rounded-full border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50 dark:bg-[#191B24] text-zinc-600 dark:text-zinc-300"
                >
                  {tag}
                </span>
              ))}
              {activeMistakes > 0 && (
                <span className="inline-flex items-center gap-0.5 text-[11px] text-amber-600 dark:text-amber-400 font-mono tabular-nums">
                  <NotebookPen className="w-3 h-3" />
                  {activeMistakes}
                </span>
              )}
              {bookmarksCount > 0 && (
                <span className="inline-flex items-center gap-0.5 text-[11px] text-zinc-500 dark:text-zinc-400 font-mono tabular-nums">
                  <Bookmark className="w-3 h-3" />
                  {bookmarksCount}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onStartChapter(chapter.id, 'test', 'pyq')}
                className="h-8 px-2.5 text-[11px] font-medium rounded-full border border-zinc-200 dark:border-zinc-700/80 bg-white dark:bg-[#191B24] text-zinc-700 dark:text-zinc-300 hover:border-indigo-400/50 transition-colors whitespace-nowrap inline-flex items-center gap-1 cursor-pointer"
              >
                <Clock className="w-3 h-3" />
                <span>Timed</span>
              </button>
              <button
                type="button"
                onClick={() => onStartChapter(chapter.id, 'study', 'pyq')}
                className="h-8 px-3.5 text-[11px] font-semibold rounded-full bg-[#1E1B5E] text-white hover:bg-[#2A267A] dark:bg-indigo-500 dark:hover:bg-indigo-400 active:scale-[0.98] transition-all whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer"
              >
                <VectorPlaySolid className="w-2.5 h-2.5" />
                <span>
                  {resumePreview.canResume
                    ? `Resume #${resumePreview.questionNumber}`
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
        {/* Top 3-Column Summary Card + Quick Sprints */}
        <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800/90 bg-white dark:bg-[#14151D] shadow-[0_2px_14px_rgba(30,27,94,0.03)] overflow-hidden">
          <div className="grid grid-cols-3 divide-x divide-zinc-100 dark:divide-zinc-800/90 border-b border-zinc-100 dark:border-zinc-800/90">
            <div className="py-3.5 px-3 text-center">
              <p className="text-lg sm:text-xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-50">
                <AnimatedNumber value={pyqSummary.attempted} />
              </p>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">Solved</p>
            </div>
            <div className="py-3.5 px-3 text-center">
              <p
                className={`text-lg sm:text-xl font-bold font-mono tabular-nums ${
                  pyqSummary.attempted === 0
                    ? 'text-zinc-400 dark:text-zinc-600'
                    : pyqSummary.accuracy >= 75
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {pyqSummary.attempted > 0 ? (
                  <AnimatedNumber value={pyqSummary.accuracy} suffix="%" />
                ) : (
                  '—'
                )}
              </p>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">Right</p>
            </div>
            <div className="py-3.5 px-3 text-center">
              <p className="text-lg sm:text-xl font-bold font-mono tabular-nums text-[#1E1B5E] dark:text-indigo-300">
                <AnimatedNumber value={pyqSummary.total} />
              </p>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">Total PYQs</p>
            </div>
          </div>

          <div className="px-4 py-3 bg-[#F6F7FD] dark:bg-[#191B26] flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Quick PYQ sprints · <span className="font-mono tabular-nums">1988–2026</span>
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={pyqSummary.total === 0}
                onClick={() => handleLaunchPyqSprint('study', 50, true)}
                className="h-8 px-3 text-xs font-medium rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#14151D] text-zinc-800 dark:text-zinc-200 hover:border-indigo-400/50 transition-colors inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
              >
                <FileCheck2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>2024–26 Papers</span>
              </button>
              <button
                type="button"
                disabled={pyqSummary.total === 0}
                onClick={() => handleLaunchPyqSprint('study', 25, false)}
                className="h-8 px-3 text-xs font-medium rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#14151D] text-zinc-800 dark:text-zinc-200 hover:border-indigo-400/50 transition-colors inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
              >
                <VectorBoltSpark className="w-3.5 h-3.5 text-indigo-500" />
                <span>25-Q Sprint</span>
              </button>
              <button
                type="button"
                disabled={pyqSummary.total === 0}
                onClick={() => handleLaunchPyqSprint('test', 45, false)}
                className="h-8 px-3.5 text-xs font-semibold rounded-full bg-[#1E1B5E] text-white hover:bg-[#2A267A] dark:bg-indigo-500 dark:hover:bg-indigo-400 transition-colors inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
              >
                <VectorPlaySolid className="w-3 h-3" />
                <span>45-Q Timed Mock</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filters & Year Strip */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ['all', `All (${pyqSummary.total})`, pyqSummary.total],
                  ['chemistry', `Chemistry (${subjectPyqCounts.chemistry})`, subjectPyqCounts.chemistry],
                  ['zoology', `Zoology (${subjectPyqCounts.zoology})`, subjectPyqCounts.zoology],
                  ['botany', `Botany (${subjectPyqCounts.botany})`, subjectPyqCounts.botany],
                  ['physics', `Physics (${subjectPyqCounts.physics})`, subjectPyqCounts.physics],
                ] as const
              )
                .filter(([subj, , count]) => subj === 'all' || count > 0)
                .map(([subj, label]) => {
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
                placeholder="Search chapter or year..."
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
              onChange={(e) => setSortMode(e.target.value as PyqSortMode)}
              aria-label="Sort PYQ chapters"
              className="h-8 px-3 text-xs font-medium rounded-full border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-zinc-700 dark:text-zinc-200 focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              <option value="most-asked">Most asked</option>
              <option value="ncert">NCERT Order</option>
              <option value="in-progress">In progress first</option>
            </select>
          </div>

          {/* Year Timeline Pills */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1">
            {PYQ_YEAR_TABS.map((tab) => {
              const active = yearFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setYearFilter(tab.id)}
                  className={`px-3 py-1 rounded-full text-[11px] font-mono font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1E1B5E]/10 text-[#1E1B5E] dark:bg-indigo-500/20 dark:text-indigo-200 font-semibold'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* PYQ Chapter Cards */}
        {chapterItems.length === 0 ? (
          <div className="p-10 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-center space-y-2">
            {query.trim() ? (
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                No PYQ chapters match &ldquo;{query}&rdquo;.
              </p>
            ) : (
              <>
                <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  {subjectFilter === 'all'
                    ? 'No NEET PYQ Sets Loaded Yet'
                    : `${SUBJECT_LABELS[subjectFilter]} PYQ Slot Ready`}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
                  {subjectFilter === 'physics'
                    ? `Physics PYQ architecture (${PHYSICS_CHAPTERS.length} chapters loaded) is ready.`
                    : `${
                        subjectFilter === 'all'
                          ? 'Selected filter'
                          : SUBJECT_LABELS[subjectFilter]
                      } (${
                        subjectFilter === 'chemistry'
                          ? CHEMISTRY_CHAPTERS.length
                          : subjectFilter === 'zoology'
                          ? ZOOLOGY_CHAPTERS.length
                          : BOTANY_CHAPTERS.length
                      } NCERT chapters) has no matching PYQs for this filter.`}
                </p>
              </>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {chapterItems.map((item, idx) => renderPyqChapterCard(item, idx))}
          </div>
        )}
      </div>
    );
  }
);
