import React, { useDeferredValue, useMemo, useState } from 'react';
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
import { AnimatedNumber } from './MotionPrimitives';
import { triggerHaptic } from '../utils/haptics';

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

function isImagePyq(q: Question): boolean {
  return (
    q.prompt.includes('[[IMG:') ||
    q.options.some((opt) => opt.includes('[[IMG:'))
  );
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
    const [imageOnly, setImageOnly] = useState(false);
    const [sortMode, setSortMode] = useState<PyqSortMode>('most-asked');
    const [query, setQuery] = useState('');

    const allPyqQuestions = STATIC_ALL_PYQ_QUESTIONS;
    const subjectPyqCounts = STATIC_SUBJECT_PYQ_COUNTS;
    const imagePyqTotalCount = useMemo(
      () => allPyqQuestions.filter((q) => isImagePyq(q)).length,
      [allPyqQuestions]
    );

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

    const filteredByYearPool = useMemo(() => {
      return allPyqQuestions.filter((q) => {
        if (imageOnly && !isImagePyq(q)) return false;
        return matchesPyqYear(q.ncertRef, yearFilter);
      });
    }, [allPyqQuestions, yearFilter, imageOnly]);

    const yearAwareSubjectCounts = useMemo(() => {
      if (yearFilter === 'all' && !imageOnly) return subjectPyqCounts;
      const counts: Record<SubjectId, number> = {
        chemistry: 0,
        zoology: 0,
        botany: 0,
        physics: 0,
      };
      for (const item of STATIC_PYQ_BY_CHAPTER) {
        const subj: SubjectId = item.chapter.subject ?? 'zoology';
        counts[subj] += item.pyqQs.filter(
          (q) =>
            (!imageOnly || isImagePyq(q)) &&
            matchesPyqYear(q.ncertRef, yearFilter)
        ).length;
      }
      return counts;
    }, [yearFilter, imageOnly, subjectPyqCounts]);

    const allChapterPyqStats = useMemo(() => {
      const bookmarkSet = new Set(progress.bookmarks);
      return STATIC_PYQ_BY_CHAPTER.map(
        ({ chapter, pyqQs, latestYear, avgPerYear, yearTags }) => {
          const scopedPyqQs = pyqQs.filter(
            (q) =>
              (!imageOnly || isImagePyq(q)) &&
              matchesPyqYear(q.ncertRef, yearFilter)
          );
          const pyqCount = scopedPyqQs.length;
          let attempted = 0;
          let correct = 0;
          let activeMistakes = 0;
          let bookmarksCount = 0;

          for (const q of scopedPyqQs) {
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
            pyqQs: scopedPyqQs,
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
    }, [progress, resumeCursors, yearFilter, imageOnly]);

    const deferredQuery = useDeferredValue(query);
    const chapterItems = useMemo(() => {
      const qLower = deferredQuery.trim().toLowerCase();
      const filtered = allChapterPyqStats.filter((item) => {
        if (item.pyqCount === 0) return false;
        const subj: SubjectId = item.chapter.subject ?? 'zoology';
        if (subjectFilter !== 'all' && subj !== subjectFilter) return false;
        if (classFilter !== 'all' && item.chapter.classLevel !== classFilter) {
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
    }, [allChapterPyqStats, subjectFilter, classFilter, deferredQuery, sortMode]);

    const handleLaunchPyqSprint = (
      mode: 'study' | 'test',
      count: number,
      recentOnly = false
    ) => {
      const isRecentPaper = (ref?: string) =>
        Boolean(ref && /(2026|2025|2024)/.test(ref));
      const activeSubjPool = allPyqQuestions.filter((q) => {
        if (imageOnly && !isImagePyq(q)) return false;
        const ch = CHAPTERS.find((c) => c.id === q.chapterId);
        const subj = ch?.subject ?? 'zoology';
        if (subjectFilter !== 'all' && subj !== subjectFilter) return false;
        if (recentOnly && !isRecentPaper(q.ncertRef)) return false;
        return true;
      });
      const fallbackPool = allPyqQuestions.filter((q) => {
        if (imageOnly && !isImagePyq(q)) return false;
        if (recentOnly && !isRecentPaper(q.ncertRef)) return false;
        return true;
      });
      const pool = activeSubjPool.length > 0 ? activeSubjPool : fallbackPool;
      if (pool.length === 0) return;

      const chosen = shuffleQuestions(pool).slice(
        0,
        Math.min(count, pool.length)
      );
      onStartCustomMock({
        title: recentOnly
          ? `NEET 2024–2026${imageOnly ? ' Image-Based' : ''} Solved Paper PYQs (${chosen.length} Qs)`
          : `NEET 39 Years${imageOnly ? ' Image-Based' : ''} PYQ ${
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

      const isPhysics = subj === 'physics';
      const isChemistry = subj === 'chemistry';
      const isZoology = subj === 'zoology';
      const progressBarColor = isPhysics
        ? 'bg-gradient-to-r from-indigo-500 to-amber-500'
        : isChemistry
        ? 'bg-sky-500 dark:bg-sky-400'
        : isZoology
        ? 'bg-rose-500 dark:bg-rose-400'
        : 'bg-emerald-500 dark:bg-emerald-400';
      const countTextColor = isPhysics
        ? 'text-indigo-700 dark:text-indigo-300'
        : isChemistry
        ? 'text-sky-700 dark:text-sky-300'
        : isZoology
        ? 'text-rose-700 dark:text-rose-300'
        : 'text-emerald-700 dark:text-emerald-300';
      const activeBorder = isPhysics
        ? 'border-indigo-400 dark:border-indigo-500 border-b-indigo-500 dark:border-b-indigo-700'
        : isChemistry
        ? 'border-sky-400 dark:border-sky-500 border-b-sky-500 dark:border-b-sky-700'
        : isZoology
        ? 'border-rose-400 dark:border-rose-500 border-b-rose-500 dark:border-b-rose-700'
        : 'border-emerald-400 dark:border-emerald-500 border-b-emerald-500 dark:border-b-emerald-700';
      const ctaButtonCls = isPhysics
        ? 'bg-indigo-500 hover:bg-indigo-400 border-indigo-600 border-b-indigo-700 text-white'
        : isChemistry
        ? 'bg-sky-500 hover:bg-sky-400 border-sky-600 border-b-sky-700 text-white'
        : isZoology
        ? 'bg-rose-500 hover:bg-rose-400 border-rose-600 border-b-rose-700 text-white'
        : 'bg-emerald-500 hover:bg-emerald-400 border-emerald-600 border-b-emerald-700 text-white';

      const statusBadge =
        attempted === 0
          ? {
              label: 'Not started',
              cls: 'bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400',
            }
          : {
              label: `${accuracy}% right`,
              cls:
                accuracy >= 75
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300'
                  : accuracy >= 50
                  ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300'
                  : 'bg-red-50 dark:bg-red-950/50 border-red-300 dark:border-red-700 text-red-700 dark:text-red-300',
            };

      return (
        <div
          key={`${subjectFilter}-${classFilter}-${yearFilter}-${sortMode}-${chapter.id}`}
          className={`group p-4 sm:p-5 rounded-3xl border-2 border-b-[5px] bg-white dark:bg-[#14151D] transition-colors duration-150 flex flex-col justify-between gap-3.5 ${
            isActiveCard
              ? activeBorder
              : 'border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-700'
          }`}
        >
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-[15.5px] sm:text-base font-black text-zinc-800 dark:text-zinc-50 leading-snug tracking-tight">
                  {chapter.title}
                </h3>
                <p className="mt-0.5 text-xs font-bold text-zinc-500 dark:text-zinc-400 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                  <span className={`inline-flex items-center gap-1 font-extrabold ${accent.text}`}>
                    <span className={`w-2 h-2 rounded-full ${accent.dot}`} />
                    {SUBJECT_LABELS[subj]}
                  </span>
                  <span>·</span>
                  <span className="tabular-nums">
                    {pyqCount} {pyqCount === 1 ? 'PYQ' : 'PYQs'}
                    {yearFilter !== 'all' ? ` (${yearFilter})` : ''}
                  </span>
                </p>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-xl border-2 text-[11px] font-extrabold font-mono tabular-nums whitespace-nowrap shrink-0 ${statusBadge.cls}`}
              >
                {statusBadge.label}
              </span>
            </div>

            {/* Chunky Duolingo Progress Bar + Right Count */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2.5 rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-[width] duration-300 ${progressBarColor}`}
                  style={{ width: `${Math.max(0, Math.min(100, completion))}%` }}
                />
              </div>
              <span className={`text-xs font-mono font-black tabular-nums shrink-0 ${countTextColor}`}>
                {attempted} / {pyqCount}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t-2 border-zinc-100 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {yearTags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-[10px] font-mono font-extrabold rounded-lg border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-[#191B24] text-zinc-600 dark:text-zinc-300"
                >
                  {tag}
                </span>
              ))}
              {activeMistakes > 0 && (
                <span className="inline-flex items-center gap-0.5 text-[11px] text-amber-600 dark:text-amber-400 font-mono font-extrabold tabular-nums">
                  <NotebookPen className="w-3 h-3" />
                  {activeMistakes}
                </span>
              )}
              {bookmarksCount > 0 && (
                <span className="inline-flex items-center gap-0.5 text-[11px] text-zinc-500 dark:text-zinc-400 font-mono font-extrabold tabular-nums">
                  <Bookmark className="w-3 h-3" />
                  {bookmarksCount}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  triggerHaptic(10);
                  if (imageOnly || yearFilter !== 'all') {
                    onStartCustomMock({
                      title: `${chapter.title} · ${imageOnly ? 'Image-Based ' : ''}PYQs${
                        yearFilter !== 'all' ? ` (${yearFilter})` : ''
                      } (${item.pyqQs.length} Qs)`,
                      questions: item.pyqQs,
                      mode: 'test',
                      timeLimitSec: item.pyqQs.length * 60,
                    });
                  } else {
                    onStartChapter(chapter.id, 'test', 'pyq');
                  }
                }}
                className="h-9 px-3 text-[11.5px] font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#191B24] text-zinc-700 dark:text-zinc-200 hover:border-zinc-300 active:translate-y-[1px] active:border-b-2 transition-all whitespace-nowrap inline-flex items-center gap-1 cursor-pointer"
              >
                <Clock className="w-3 h-3 stroke-[2.5]" />
                <span>Timed</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  triggerHaptic(10);
                  if (imageOnly || yearFilter !== 'all') {
                    onStartCustomMock({
                      title: `${chapter.title} · ${imageOnly ? 'Image-Based ' : ''}PYQs${
                        yearFilter !== 'all' ? ` (${yearFilter})` : ''
                      } (${item.pyqQs.length} Qs)`,
                      questions: item.pyqQs,
                      mode: 'study',
                    });
                  } else {
                    onStartChapter(chapter.id, 'study', 'pyq');
                  }
                }}
                className={`h-9 px-3.5 text-[11.5px] font-black uppercase tracking-wide rounded-xl border-2 border-b-[3px] active:translate-y-[1px] active:border-b-2 transition-all whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer ${ctaButtonCls}`}
              >
                <VectorPlaySolid className="w-2.5 h-2.5" />
                <span>
                  {!imageOnly && yearFilter === 'all' && resumePreview.canResume
                    ? `Resume #${resumePreview.questionNumber}`
                    : attempted > 0
                    ? 'Continue'
                    : 'Practice'}
                </span>
              </button>
            </div>
          </div>
        </div>
      );
    };

    return (
      <div className="space-y-5">
        {/* Top 3-Column Duolingo Summary Card + Quick Sprints */}
        <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] overflow-hidden">
          <div className="grid grid-cols-3 divide-x-2 divide-zinc-100 dark:divide-zinc-800/90 border-b-2 border-zinc-100 dark:border-zinc-800/90">
            <div className="py-4 px-3 text-center">
              <p className="text-xl sm:text-2xl font-black font-mono tabular-nums text-zinc-800 dark:text-zinc-50">
                <AnimatedNumber value={pyqSummary.attempted} />
              </p>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-400 mt-0.5">Solved</p>
            </div>
            <div className="py-4 px-3 text-center">
              <p
                className={`text-xl sm:text-2xl font-black font-mono tabular-nums ${
                  pyqSummary.attempted === 0
                    ? 'text-zinc-300 dark:text-zinc-600'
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
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-400 mt-0.5">Right</p>
            </div>
            <div className="py-4 px-3 text-center">
              <p className="text-xl sm:text-2xl font-black font-mono tabular-nums text-indigo-600 dark:text-indigo-400">
                <AnimatedNumber value={pyqSummary.total} />
              </p>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-400 mt-0.5">Total PYQs</p>
            </div>
          </div>

          <div className="px-4 py-3.5 bg-zinc-50/90 dark:bg-[#191B26] flex flex-wrap items-center justify-between gap-2.5">
            <p className="text-xs font-extrabold text-zinc-500 dark:text-zinc-400">
              Quick PYQ sprints · <span className="font-mono tabular-nums">1988–2026</span>
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={pyqSummary.total === 0}
                onClick={() => {
                  triggerHaptic(10);
                  handleLaunchPyqSprint('study', 50, true);
                }}
                className="h-9 px-3 text-xs font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#14151D] text-zinc-700 dark:text-zinc-200 hover:border-emerald-400 active:translate-y-[1px] active:border-b-2 transition-all inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
              >
                <FileCheck2 className="w-3.5 h-3.5 text-emerald-500 stroke-[2.5]" />
                <span>2024–26 Papers</span>
              </button>
              <button
                type="button"
                disabled={pyqSummary.total === 0}
                onClick={() => {
                  triggerHaptic(10);
                  handleLaunchPyqSprint('study', 25, false);
                }}
                className="h-9 px-3 text-xs font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#14151D] text-zinc-700 dark:text-zinc-200 hover:border-indigo-400 active:translate-y-[1px] active:border-b-2 transition-all inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
              >
                <VectorBoltSpark className="w-3.5 h-3.5 text-indigo-500" />
                <span>25-Q Sprint</span>
              </button>
              <button
                type="button"
                disabled={pyqSummary.total === 0}
                onClick={() => {
                  triggerHaptic(10);
                  handleLaunchPyqSprint('test', 45, false);
                }}
                className="h-9 px-3.5 text-xs font-black uppercase tracking-wide rounded-xl border-2 border-indigo-600 border-b-[3px] border-b-indigo-800 bg-indigo-500 text-white hover:bg-indigo-400 active:translate-y-[1px] active:border-b-2 transition-all inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
              >
                <VectorPlaySolid className="w-3 h-3" />
                <span>45-Q Timed Mock</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tactile Duolingo Filters & Year Strip */}
        <div className="space-y-3">
          {/* Primary PYQ Mode Tabs: All PYQs vs Image-Based PYQs */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                triggerHaptic(10);
                setImageOnly(false);
              }}
              className={`h-10 px-4 rounded-2xl border-2 border-b-[3px] text-xs font-black tracking-wide transition-all active:translate-y-[1px] active:border-b-2 inline-flex items-center gap-2 cursor-pointer ${
                !imageOnly
                  ? 'bg-zinc-900 dark:bg-zinc-100 border-zinc-950 dark:border-zinc-200 border-b-black dark:border-b-zinc-300 text-white dark:text-zinc-900'
                  : 'bg-white dark:bg-[#14151D] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-zinc-300'
              }`}
            >
              <span>All PYQs ({allPyqQuestions.length})</span>
            </button>
            <button
              type="button"
              onClick={() => {
                triggerHaptic(10);
                setImageOnly(true);
              }}
              className={`h-10 px-4 rounded-2xl border-2 border-b-[3px] text-xs font-black tracking-wide transition-all active:translate-y-[1px] active:border-b-2 inline-flex items-center gap-2 cursor-pointer ${
                imageOnly
                  ? 'bg-amber-500 border-amber-600 border-b-amber-700 text-white'
                  : 'bg-white dark:bg-[#14151D] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-900 text-zinc-700 dark:text-zinc-200 hover:border-amber-400'
              }`}
            >
              <svg
                className="w-4 h-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="3" ry="3" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              <span>Image-Based ({imagePyqTotalCount})</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  ['all', `All (${filteredByYearPool.length})`, filteredByYearPool.length, 'bg-emerald-500 border-emerald-600 border-b-emerald-700 text-white'],
                  ['chemistry', `Chemistry (${yearAwareSubjectCounts.chemistry})`, yearAwareSubjectCounts.chemistry, 'bg-sky-500 border-sky-600 border-b-sky-700 text-white'],
                  ['zoology', `Zoology (${yearAwareSubjectCounts.zoology})`, yearAwareSubjectCounts.zoology, 'bg-rose-500 border-rose-600 border-b-rose-700 text-white'],
                  ['botany', `Botany (${yearAwareSubjectCounts.botany})`, yearAwareSubjectCounts.botany, 'bg-emerald-500 border-emerald-600 border-b-emerald-700 text-white'],
                  ['physics', `Physics (${yearAwareSubjectCounts.physics})`, yearAwareSubjectCounts.physics, 'bg-indigo-500 border-indigo-600 border-b-indigo-700 text-white'],
                ] as const
              )
                .filter(([subj, , count]) => subj === 'all' || count > 0)
                .map(([subj, label, , activeCls]) => {
                  const active = subjectFilter === subj;
                  return (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => {
                        triggerHaptic(10);
                        setSubjectFilter(subj);
                      }}
                      className={`h-9 px-3.5 rounded-2xl border-2 border-b-[3px] text-xs font-extrabold transition-all active:translate-y-[1px] active:border-b-2 cursor-pointer ${
                        active
                          ? activeCls
                          : 'bg-white dark:bg-[#14151D] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-zinc-300'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
            </div>

            <div className="relative w-full sm:w-56">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search chapter or year..."
                className="w-full h-9 pl-9 pr-3 text-xs font-bold rounded-2xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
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
                    onClick={() => {
                      triggerHaptic(10);
                      setClassFilter(lvl);
                    }}
                    className={`h-9 px-3.5 rounded-2xl border-2 border-b-[3px] text-xs font-extrabold transition-all active:translate-y-[1px] active:border-b-2 cursor-pointer ${
                      active
                        ? 'bg-zinc-800 dark:bg-zinc-100 border-zinc-900 dark:border-zinc-200 border-b-black dark:border-b-zinc-300 text-white dark:text-zinc-900'
                        : 'bg-white dark:bg-[#14151D] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-zinc-300'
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
              className="h-9 px-3 text-xs font-extrabold rounded-2xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-zinc-700 dark:text-zinc-200 focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              <option value="most-asked">Most asked</option>
              <option value="ncert">NCERT Order</option>
              <option value="in-progress">In progress first</option>
            </select>
          </div>

          {/* Year Timeline Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {PYQ_YEAR_TABS.map((tab) => {
              const active = yearFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    triggerHaptic(10);
                    setYearFilter(tab.id);
                  }}
                  className={`px-3 py-1.5 rounded-xl border-2 text-[11px] font-mono font-extrabold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-indigo-400 border-b-[3px] border-b-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:border-indigo-500 dark:text-indigo-200'
                      : 'border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/70'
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
          <div className="p-10 rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-center space-y-2">
            {query.trim() ? (
              <p className="text-sm font-bold text-zinc-600 dark:text-zinc-400">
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
            {(subjectFilter !== 'all' ||
              classFilter !== 'all' ||
              yearFilter !== 'all' ||
              imageOnly ||
              query.trim().length > 0) && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(10);
                    setSubjectFilter('all');
                    setClassFilter('all');
                    setYearFilter('all');
                    setImageOnly(false);
                    setQuery('');
                  }}
                  className="h-9 px-4 rounded-xl border-2 border-b-[3px] border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-[#191B24] text-xs font-extrabold text-zinc-700 dark:text-zinc-200 hover:border-indigo-400 cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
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
