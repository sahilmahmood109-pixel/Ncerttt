import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Bookmark,
  Clock,
  FileCheck2,
  History,
  NotebookPen,
  Play,
  Search,
  Sparkles,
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
  SUBJECT_LABELS,
  SectionType,
  SubjectId,
  UserProgressState,
} from '../types/ncert';
import { ResumeCursorEntry, getChapterResumePreview } from '../utils/storage';
import { CustomMockLaunchPayload } from './MockTestBuilderView';
import { AnimatedNumber, MOTION_EASE } from './MotionPrimitives';

type PyqYearFilter = 'all' | '2026' | '2025' | '2024' | '2023' | '2022' | '2021' | '2020' | '2015-2019' | 'pre-2015';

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
  const yearTags = Array.from(
    new Set(
      pyqQs
        .map((q) => q.ncertRef?.split('·')[0]?.trim())
        .filter((tag): tag is string => Boolean(tag))
    )
  ).slice(0, 4);
  return {
    chapter: ch,
    pyqQs,
    pyqCount: pyqQs.length,
    yearTags,
  };
}).filter((item) => item.pyqCount > 0);

export const PyqView: React.FC<PyqViewProps> = React.memo(
  ({ progress, resumeCursors, onStartChapter, onStartCustomMock }) => {
    const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
    const [classFilter, setClassFilter] = useState<'all' | ClassLevel>('all');
    const [yearFilter, setYearFilter] = useState<PyqYearFilter>('all');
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
        ({ chapter, pyqQs, pyqCount, yearTags }) => {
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
      return allChapterPyqStats.filter((item) => {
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
              q.prompt.toLowerCase().includes(qLower) ||
              (q.ncertRef ?? '').toLowerCase().includes(qLower)
          )
        );
      });
    }, [allChapterPyqStats, subjectFilter, classFilter, yearFilter, query]);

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

    const classXIChapters = chapterItems.filter(
      (d) => d.chapter.classLevel === 'Class XI'
    );
    const classXIIChapters = chapterItems.filter(
      (d) => d.chapter.classLevel === 'Class XII'
    );

    const renderPyqChapterCard = (
      item: (typeof chapterItems)[number],
      cardIdx: number
    ) => {
      const {
        chapter,
        pyqCount,
        attempted,
        accuracy,
        completion,
        activeMistakes,
        bookmarksCount,
        resumePreview,
        yearTags,
      } = item;

      return (
        <motion.div
          key={`${subjectFilter}-${classFilter}-${yearFilter}-${chapter.id}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.22,
            delay: Math.min(0.24, cardIdx * 0.025),
            ease: MOTION_EASE,
          }}
          whileHover={{ y: -2 }}
          className="group p-5 rounded-xl border border-zinc-200 dark:border-zinc-800/90 hover:border-zinc-300 dark:hover:border-zinc-700 bg-white dark:bg-[#131316] transition-colors flex flex-col justify-between gap-4"
        >
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                {SUBJECT_LABELS[chapter.subject ?? 'chemistry']} · Ch.{' '}
                {chapter.code.padStart(2, '0')} · {pyqCount} NEET PYQs ·{' '}
                {pyqCount * 4} marks
              </p>
              <h3 className="mt-1.5 text-base font-semibold text-zinc-900 dark:text-zinc-100 leading-snug">
                {chapter.title}
              </h3>
            </div>
            {attempted > 0 && (
              <span
                className={`text-xs font-mono tabular-nums font-medium shrink-0 ${
                  accuracy >= 75
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : accuracy >= 50
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-red-600 dark:text-red-400'
                }`}
              >
                {accuracy}% acc
              </span>
            )}
          </div>

          {/* Exam Year Tags */}
          {yearTags.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {yearTags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-[11px] font-mono rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-600 dark:text-zinc-300"
                >
                  {tag}
                </span>
              ))}
              {(activeMistakes > 0 || bookmarksCount > 0) && (
                <div className="ml-auto flex items-center gap-2 text-xs font-mono tabular-nums">
                  {activeMistakes > 0 && (
                    <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                      <NotebookPen className="w-3 h-3" />
                      {activeMistakes}
                    </span>
                  )}
                  {bookmarksCount > 0 && (
                    <span className="inline-flex items-center gap-1 text-zinc-600 dark:text-zinc-300">
                      <Bookmark className="w-3 h-3" />
                      {bookmarksCount}
                    </span>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 font-mono tabular-nums mb-1.5">
              <span>
                {attempted} / {pyqCount} PYQs attempted
              </span>
              <span>{completion}%</span>
            </div>
            <div className="h-1 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: completion / 100 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(0.22, cardIdx * 0.02) + 0.06,
                  ease: MOTION_EASE,
                }}
                className="h-full w-full origin-left bg-zinc-900 dark:bg-zinc-100"
              />
            </div>
          </div>
        </div>

        {/* Action Row */}
        <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-2">
          <button
            onClick={() => onStartChapter(chapter.id, 'study', 'pyq')}
            className="group/cta flex-1 px-3.5 py-2 text-xs font-medium rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {resumePreview.canResume ? (
              <History className="w-3.5 h-3.5" />
            ) : (
              <Sparkles className="w-3.5 h-3.5" />
            )}
            <span>
              {resumePreview.canResume
                ? `Resume PYQ #${resumePreview.questionNumber}`
                : attempted > 0
                ? 'Continue PYQs'
                : 'Practice PYQs'}
            </span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover/cta:translate-x-0.5" />
          </button>
          <button
            onClick={() => onStartChapter(chapter.id, 'test', 'pyq')}
            className="px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer"
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Timed PYQ</span>
          </button>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header & Search */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              NEET &amp; AIPMT Solved Papers (1988–2026) · Chapterwise &amp; Topicwise PYQ Bank
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              NEET Previous Year Questions (PYQs)
            </h1>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search chapter, year (2026), or topic..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600"
            />
          </div>
        </div>

        {/* Summary & Quick PYQ Sprints Bar */}
        <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6 text-xs">
            <div>
              <span className="text-zinc-500 dark:text-zinc-400 block">Total PYQs</span>
              <span className="mt-0.5 text-lg font-semibold font-mono tabular-nums text-zinc-900 dark:text-zinc-50">
                <AnimatedNumber value={pyqSummary.total} />
              </span>
            </div>
            <div className="h-8 w-px bg-zinc-200 dark:bg-zinc-800" />
            <div>
              <span className="text-zinc-500 dark:text-zinc-400 block">Attempted</span>
              <span className="mt-0.5 text-lg font-semibold font-mono tabular-nums text-zinc-900 dark:text-zinc-50">
                <AnimatedNumber value={pyqSummary.attempted} />{' '}
                <span className="text-xs font-normal text-zinc-500">
                  ({pyqSummary.completion}%)
                </span>
              </span>
            </div>
            <div className="h-8 w-px bg-zinc-200 dark:bg-zinc-800" />
            <div>
              <span className="text-zinc-500 dark:text-zinc-400 block">PYQ Accuracy</span>
              <span
                className={`mt-0.5 text-lg font-semibold font-mono tabular-nums ${
                  pyqSummary.attempted === 0
                    ? 'text-zinc-500'
                    : pyqSummary.accuracy >= 75
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : pyqSummary.accuracy >= 50
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-red-600 dark:text-red-400'
                }`}
              >
                {pyqSummary.attempted > 0 ? (
                  <AnimatedNumber value={pyqSummary.accuracy} suffix="%" />
                ) : (
                  '—'
                )}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={pyqSummary.total === 0}
              onClick={() => handleLaunchPyqSprint('study', 50, true)}
              className="px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <FileCheck2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>NEET 2024–26 PYQs</span>
            </button>
            <button
              type="button"
              disabled={pyqSummary.total === 0}
              onClick={() => handleLaunchPyqSprint('study', 25, false)}
              className="px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>25-Q PYQ Study Sprint</span>
            </button>
            <button
              type="button"
              disabled={pyqSummary.total === 0}
              onClick={() => handleLaunchPyqSprint('test', 45, false)}
              className="px-3.5 py-2 text-xs font-medium rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Play className="w-3.5 h-3.5" />
              <span>45-Q Timed PYQ Mock</span>
            </button>
          </div>
        </div>

        {/* Subject & Class Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
            {(
              [
                ['all', `All PYQs (${pyqSummary.total})`, pyqSummary.total],
                ['chemistry', `Chemistry (${subjectPyqCounts.chemistry})`, subjectPyqCounts.chemistry],
                ['zoology', `Zoology (${subjectPyqCounts.zoology})`, subjectPyqCounts.zoology],
                ['botany', `Botany (${subjectPyqCounts.botany})`, subjectPyqCounts.botany],
                ['physics', `Physics (${subjectPyqCounts.physics})`, subjectPyqCounts.physics],
              ] as const
            )
              .filter(([subj, , count]) => subj === 'all' || count > 0)
              .map(([subj, label]) => (
              <button
                key={subj}
                onClick={() => setSubjectFilter(subj)}
                className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  subjectFilter === subj
                    ? 'text-zinc-900 dark:text-zinc-100'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {subjectFilter === subj && (
                  <motion.span
                    layoutId="pyq-subject-indicator"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
            {(['all', 'Class XI', 'Class XII'] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setClassFilter(lvl)}
                className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  classFilter === lvl
                    ? 'text-zinc-900 dark:text-zinc-100'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {classFilter === lvl && (
                  <motion.span
                    layoutId="pyq-class-indicator"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                  />
                )}
                <span className="relative z-10">
                  {lvl === 'all' ? 'All Classes' : lvl}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* NEET PYQ Year Timeline Glide */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 border-b border-zinc-200/80 dark:border-zinc-800/80">
          {PYQ_YEAR_TABS.map((tab) => {
            const active = yearFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setYearFilter(tab.id)}
                className={`relative px-3 py-2 text-xs font-mono font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-zinc-900 dark:text-zinc-100'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                <span>{tab.label}</span>
                {active && (
                  <motion.span
                    layoutId="pyq-year-underline"
                    transition={{ type: 'spring', stiffness: 480, damping: 36 }}
                    className="absolute left-1.5 right-1.5 bottom-0 h-0.5 rounded-full bg-emerald-500 dark:bg-emerald-400"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Chapterwise PYQ Cards or Subject Ready State */}
      {chapterItems.length === 0 ? (
        <div className="p-10 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-center space-y-3">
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
                {subjectFilter === 'all'
                  ? 'Upload your chapterwise NEET PYQ dataset for Chemistry, Biology, or Physics to populate this section.'
                  : subjectFilter === 'physics'
                  ? `Physics PYQ architecture (${PHYSICS_CHAPTERS.length} chapters currently loaded) is ready for your Physics PYQ upload.`
                  : `${SUBJECT_LABELS[subjectFilter]} (${
                      subjectFilter === 'chemistry'
                        ? CHEMISTRY_CHAPTERS.length
                        : subjectFilter === 'zoology'
                        ? ZOOLOGY_CHAPTERS.length
                        : BOTANY_CHAPTERS.length
                    } NCERT chapters) currently has no PYQ questions loaded.`}
              </p>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-10">
          {classXIChapters.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-baseline justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2.5">
                <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  Class XI Chapterwise NEET PYQs
                </h2>
                <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                  {classXIChapters.length} chapters ·{' '}
                  {classXIChapters.reduce((acc, c) => acc + c.pyqCount, 0)} PYQs
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {classXIChapters.map((item, idx) =>
                  renderPyqChapterCard(item, idx)
                )}
              </div>
            </section>
          )}

          {classXIIChapters.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-baseline justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2.5">
                <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  Class XII &amp; Practical Chemistry NEET PYQs
                </h2>
                <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                  {classXIIChapters.length} chapters ·{' '}
                  {classXIIChapters.reduce((acc, c) => acc + c.pyqCount, 0)} PYQs
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {classXIIChapters.map((item, idx) =>
                  renderPyqChapterCard(item, idx)
                )}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
  }
);
