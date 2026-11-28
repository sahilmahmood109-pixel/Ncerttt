import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Bookmark,
  Clock,
  History,
  NotebookPen,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  BOTANY_CHAPTERS,
  CHAPTERS,
  CHEMISTRY_CHAPTERS,
  SKIPPED_CHEMISTRY_CHAPTERS,
  SKIPPED_ZOOLOGY_CHAPTERS,
  ZOOLOGY_CHAPTERS,
} from '../data';
import {
  ClassLevel,
  SUBJECT_LABELS,
  SectionType,
  SubjectId,
  UserProgressState,
} from '../types/ncert';
import { ResumeCursorEntry, getChapterResumePreview } from '../utils/storage';

interface ChaptersViewProps {
  progress: UserProgressState;
  resumeCursors: Record<string, ResumeCursorEntry>;
  onStartChapter: (
    chapterId: string,
    mode: 'study' | 'test',
    section?: SectionType | 'all',
    options?: { startFromBeginning?: boolean; resumeQuestionId?: string }
  ) => void;
}

export const ChaptersView: React.FC<ChaptersViewProps> = ({
  progress,
  resumeCursors,
  onStartChapter,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
  const [classFilter, setClassFilter] = useState<'all' | ClassLevel>('all');
  const [query, setQuery] = useState('');

  const chapterData = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return CHAPTERS.map((ch) => {
      const linersCount = ch.questions.filter((q) => q.section === 'liners').length;
      const arCount = ch.questions.filter((q) => q.section === 'ar').length;
      const mcqCount = ch.questions.filter((q) => q.section === 'mcq').length;

      const attemptedQs = ch.questions.filter((q) => Boolean(progress.attempts[q.id]));
      const correctQs = attemptedQs.filter((q) => progress.attempts[q.id]?.isCorrect);
      const attempted = attemptedQs.length;
      const correct = correctQs.length;
      const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
      const completion = Math.round((attempted / ch.questions.length) * 100);
      const activeMistakes = ch.questions.filter(
        (q) => progress.mistakes[q.id] && progress.mistakes[q.id].status !== 'mastered'
      ).length;
      const bookmarksCount = ch.questions.filter((q) =>
        progress.bookmarks.includes(q.id)
      ).length;
      const resumePreview = getChapterResumePreview(
        ch,
        progress,
        resumeCursors,
        'all'
      );
      const isLastVisited = progress.lastVisitedChapterId === ch.id;

      return {
        chapter: ch,
        linersCount,
        arCount,
        mcqCount,
        attempted,
        correct,
        accuracy,
        completion,
        activeMistakes,
        bookmarksCount,
        resumePreview,
        isLastVisited,
      };
    }).filter((item) => {
      const subject: SubjectId = item.chapter.subject ?? 'zoology';
      if (subjectFilter !== 'all' && subject !== subjectFilter) {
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
        SUBJECT_LABELS[subject].toLowerCase().includes(qLower)
      );
    });
  }, [
    progress,
    resumeCursors,
    subjectFilter,
    classFilter,
    query,
  ]);

  const zooXI = chapterData.filter(
    (d) => (d.chapter.subject ?? 'zoology') === 'zoology' && d.chapter.classLevel === 'Class XI'
  );
  const zooXII = chapterData.filter(
    (d) => (d.chapter.subject ?? 'zoology') === 'zoology' && d.chapter.classLevel === 'Class XII'
  );
  const botXI = chapterData.filter(
    (d) => d.chapter.subject === 'botany' && d.chapter.classLevel === 'Class XI'
  );
  const botXII = chapterData.filter(
    (d) => d.chapter.subject === 'botany' && d.chapter.classLevel === 'Class XII'
  );
  const chemXI = chapterData.filter(
    (d) => d.chapter.subject === 'chemistry' && d.chapter.classLevel === 'Class XI'
  );
  const chemXII = chapterData.filter(
    (d) => d.chapter.subject === 'chemistry' && d.chapter.classLevel === 'Class XII'
  );

  const renderChapterCard = (item: (typeof chapterData)[number], idx: number) => {
    const {
      chapter,
      linersCount,
      arCount,
      mcqCount,
      attempted,
      accuracy,
      completion,
      activeMistakes,
      bookmarksCount,
      resumePreview,
      isLastVisited,
    } = item;

    return (
      <motion.div
        key={chapter.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.22,
          delay: Math.min(0.28, idx * 0.03),
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={{ y: -2 }}
        className={`group p-5 rounded-xl border bg-white dark:bg-[#131316] transition-colors flex flex-col justify-between gap-4 ${
          isLastVisited && resumePreview.canResume
            ? 'border-emerald-500/40 dark:border-emerald-500/35 hover:border-emerald-500/60'
            : 'border-zinc-200 dark:border-zinc-800/90 hover:border-zinc-300 dark:hover:border-zinc-700'
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                {SUBJECT_LABELS[chapter.subject ?? 'zoology']} · Ch. {chapter.code.padStart(2, '0')} · {chapter.questions.length} Qs · Max {chapter.maxMarks} marks
                {isLastVisited && resumePreview.canResume && (
                  <span className="text-emerald-600 dark:text-emerald-400">
                    {' '}
                    · Last visited Q.{resumePreview.questionNumber}
                  </span>
                )}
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

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 font-mono tabular-nums mb-1.5">
              <span>
                {attempted} / {chapter.questions.length} attempted
              </span>
              <span>{completion}%</span>
            </div>
            <div className="h-1 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completion}%` }}
                transition={{ duration: 0.55, delay: 0.08 + Math.min(0.24, idx * 0.025), ease: [0.22, 1, 0.36, 1] }}
                className="h-full bg-zinc-900 dark:bg-zinc-100"
              />
            </div>
          </div>

          {/* Quick section launch links */}
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
            <button
              onClick={() => onStartChapter(chapter.id, 'study', 'liners')}
              className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
            >
              Liners ({linersCount})
            </button>
            <span className="text-zinc-300 dark:text-zinc-700">·</span>
            <button
              onClick={() => onStartChapter(chapter.id, 'study', 'ar')}
              className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
            >
              A/R ({arCount})
            </button>
            <span className="text-zinc-300 dark:text-zinc-700">·</span>
            <button
              onClick={() => onStartChapter(chapter.id, 'study', 'mcq')}
              className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
            >
              MCQs ({mcqCount})
            </button>

            {(activeMistakes > 0 || bookmarksCount > 0) && (
              <>
                <span className="text-zinc-300 dark:text-zinc-700">·</span>
                {activeMistakes > 0 && (
                  <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-mono tabular-nums">
                    <NotebookPen className="w-3 h-3" />
                    {activeMistakes}
                  </span>
                )}
                {bookmarksCount > 0 && (
                  <span className="inline-flex items-center gap-1 text-zinc-600 dark:text-zinc-300 font-mono tabular-nums">
                    <Bookmark className="w-3 h-3" />
                    {bookmarksCount}
                  </span>
                )}
              </>
            )}
          </div>
        </div>

        {/* Action Row */}
        <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-2">
          <motion.button
            whileTap={{ scale: 0.985 }}
            onClick={() => onStartChapter(chapter.id, 'study', 'all')}
            className="group/cta flex-1 px-3.5 py-2 text-xs font-medium rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {resumePreview.canResume ? (
              <History className="w-3.5 h-3.5" />
            ) : (
              <Sparkles className="w-3.5 h-3.5" />
            )}
            <span>
              {resumePreview.canResume
                ? `Resume Q.${resumePreview.questionNumber}`
                : attempted > 0
                ? 'Continue Study'
                : 'Study Mode'}
            </span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover/cta:translate-x-0.5" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.985 }}
            onClick={() => onStartChapter(chapter.id, 'test', 'all')}
            className="px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer"
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Timed Test</span>
          </motion.button>
        </div>
      </motion.div>
    );
  };

  const renderSectionGroup = (
    heading: string,
    subtitle: string,
    items: (typeof chapterData)[number][]
  ) => {
    if (items.length === 0) return null;
    return (
      <section className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2.5">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {heading}
          </h2>
          <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
            {subtitle}
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item, idx) => renderChapterCard(item, idx))}
        </div>
      </section>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header & Controls */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              NCERT Zoology ({ZOOLOGY_CHAPTERS.length}), Botany ({BOTANY_CHAPTERS.length}) &amp; Chemistry ({CHEMISTRY_CHAPTERS.length}) · {CHAPTERS.length} Active Chapters
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Chapterwise Practice
            </h1>
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search chapter or subject..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
            {(
              [
                ['all', `All (${CHAPTERS.length})`],
                ['zoology', `Zoology (${ZOOLOGY_CHAPTERS.length})`],
                ['botany', `Botany (${BOTANY_CHAPTERS.length})`],
                ['chemistry', `Chemistry (${CHEMISTRY_CHAPTERS.length})`],
              ] as const
            ).map(([subj, label]) => (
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
                    layoutId="chapters-subject-indicator"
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
                    layoutId="chapters-class-indicator"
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
      </div>

      {/* Chapter Groups */}
      {chapterData.length === 0 ? (
        <div className="p-10 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-center">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            No chapters match &ldquo;{query}&rdquo;.
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {renderSectionGroup(
            'Class XI Zoology',
            `${zooXI.length} chapters · ${zooXI.reduce(
              (acc, c) => acc + c.chapter.questions.length,
              0
            )} questions`,
            zooXI
          )}
          {renderSectionGroup(
            'Class XII Zoology',
            `${zooXII.length} chapters · ${zooXII.reduce(
              (acc, c) => acc + c.chapter.questions.length,
              0
            )} questions`,
            zooXII
          )}
          {renderSectionGroup(
            'Class XI Botany',
            `${botXI.length} chapters · ${botXI.reduce(
              (acc, c) => acc + c.chapter.questions.length,
              0
            )} questions`,
            botXI
          )}
          {renderSectionGroup(
            'Class XII Botany',
            `${botXII.length} chapters · ${botXII.reduce(
              (acc, c) => acc + c.chapter.questions.length,
              0
            )} questions`,
            botXII
          )}
          {renderSectionGroup(
            'Class XI Chemistry',
            `${chemXI.length} chapters · ${chemXI.reduce(
              (acc, c) => acc + c.chapter.questions.length,
              0
            )} questions`,
            chemXI
          )}
          {renderSectionGroup(
            'Class XII Chemistry',
            `${chemXII.length} chapters · ${chemXII.reduce(
              (acc, c) => acc + c.chapter.questions.length,
              0
            )} questions`,
            chemXII
          )}
        </div>
      )}

      {/* Subtle note for excluded chapters */}
      {subjectFilter !== 'botany' && (
        <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800/80 text-xs text-zinc-500 dark:text-zinc-400 space-y-1.5">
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
};
