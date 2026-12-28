import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bookmark,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Flag,
  NotebookPen,
  PenTool,
  Pencil,
  Play,
  Search,
  StickyNote,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  BOTANY_CHAPTERS,
  CHAPTER_BY_ID,
  CHEMISTRY_CHAPTERS,
  PHYSICS_CHAPTERS,
  QUESTION_BY_ID,
  ZOOLOGY_CHAPTERS,
} from '../data';
import { useStudyMedium } from '../context/MediumContext';
import { getLocalizedQuestion } from '../utils/hindiContent';
import {
  MistakeStatus,
  Question,
  QuestionWhiteboard,
  SECTION_SHORT_LABELS,
  SUBJECT_ACCENTS,
  SUBJECT_LABELS,
  SectionType,
  SubjectId,
  UserProgressState,
} from '../types/ncert';
import { formatShortDate } from '../utils/storage';
import {
  getDueMistakes,
  getMistakeReviewMeta,
} from '../utils/spacedRepetition';
import { QuestionDiagram } from './QuestionDiagram';
import {
  NEON_NOTE_BUTTON_ACTIVE_CLASS,
  NEON_NOTE_DOT_CLASS,
  QuestionNoteStudio,
} from './QuestionNoteStudio';
import { WhiteboardPreview } from './QuestionWhiteboardCanvas';
import { hasWhiteboardContent } from '../utils/whiteboardPages';
import { AnimatedNumber, MOTION_EASE } from './MotionPrimitives';
import { TextbookText, stripTextbookMarkup } from './TextbookText';

interface MistakeNotebookViewProps {
  progress: UserProgressState;
  overrideVersion?: number;
  onStartMistakeDrill: (
    chapterId?: string,
    scope?: 'active' | 'all',
    customQuestions?: Question[]
  ) => void;
  onUpdateMistakeStatus: (questionId: string, status: MistakeStatus) => void;
  onRemoveMistake: (questionId: string) => void;
  onToggleBookmark: (questionId: string) => void;
  onUpdateNote: (questionId: string, note: string) => void;
  onUpdateWhiteboard: (questionId: string, whiteboard: QuestionWhiteboard | null) => void;
  onBrowseChapters: () => void;
  onReportQuestion?: (question: Question) => void;
  onAdminEditQuestion?: (question: Question) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function renderFormattedOption(q: Question, idx: number): React.ReactNode {
  const raw = q.options[idx] ?? '';
  if (q.section === 'liners') return <TextbookText text={raw} inline />;
  return (
    <span>
      ({OPTION_LETTERS[idx] ?? idx + 1}) <TextbookText text={raw} inline />
    </span>
  );
}

export const MistakeNotebookView: React.FC<MistakeNotebookViewProps> = ({
  progress,
  overrideVersion = 0,
  onStartMistakeDrill,
  onUpdateMistakeStatus,
  onRemoveMistake,
  onToggleBookmark,
  onUpdateNote,
  onUpdateWhiteboard,
  onBrowseChapters,
  onReportQuestion,
  onAdminEditQuestion,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | 'due-today' | MistakeStatus>('all');
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [sectionFilter, setSectionFilter] = useState<'all' | SectionType>('all');
  const [query, setQuery] = useState('');
  const [masteringIds, setMasteringIds] = useState<Record<string, boolean>>({});
  const [openBoardIds, setOpenBoardIds] = useState<Record<string, boolean>>({});
  const masterTimersRef = useRef<Record<string, number>>({});

  useEffect(() => {
    return () => {
      Object.values(masterTimersRef.current).forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const handleStatusChange = (questionId: string, nextStatus: MistakeStatus, currentStatus: MistakeStatus) => {
    if (nextStatus === 'mastered' && currentStatus !== 'mastered') {
      if (masteringIds[questionId]) return;
      setMasteringIds((prev) => ({ ...prev, [questionId]: true }));
      const timer = window.setTimeout(() => {
        onUpdateMistakeStatus(questionId, 'mastered');
        setMasteringIds((prev) => {
          const copy = { ...prev };
          delete copy[questionId];
          return copy;
        });
        delete masterTimersRef.current[questionId];
      }, 320);
      masterTimersRef.current[questionId] = timer;
      return;
    }
    onUpdateMistakeStatus(questionId, nextStatus);
  };

  const { medium, hindiPackVersion } = useStudyMedium();

  const allEntries = useMemo(() => {
    void overrideVersion;
    void hindiPackVersion;
    return Object.values(progress.mistakes)
      .map((entry) => {
        const rawQ = QUESTION_BY_ID[entry.questionId];
        const localized = rawQ ? getLocalizedQuestion(rawQ, medium) : undefined;
        return {
          entry,
          question: localized ? { ...localized, options: [...localized.options] } : undefined,
          chapter: CHAPTER_BY_ID[entry.chapterId],
          attempt: progress.attempts[entry.questionId],
        };
      })
      .filter((item): item is {
        entry: typeof item.entry;
        question: Question;
        chapter: NonNullable<typeof item.chapter>;
        attempt: typeof item.attempt;
      } => Boolean(item.question && item.chapter))
      .sort((a, b) => b.entry.addedAt.localeCompare(a.entry.addedAt));
  }, [progress.mistakes, progress.attempts, overrideVersion, medium, hindiPackVersion]);

  const dueMistakes = useMemo(() => getDueMistakes(progress), [progress]);
  const dueMistakeIdSet = useMemo(
    () => new Set(dueMistakes.map((d) => d.entry.questionId)),
    [dueMistakes]
  );

  const counts = useMemo(() => {
    const needsReview = allEntries.filter((e) => e.entry.status === 'needs-review').length;
    const practicing = allEntries.filter((e) => e.entry.status === 'practicing').length;
    const mastered = allEntries.filter((e) => e.entry.status === 'mastered').length;
    return {
      total: allEntries.length,
      needsReview,
      practicing,
      mastered,
      active: needsReview + practicing,
      dueToday: dueMistakes.length,
    };
  }, [allEntries, dueMistakes.length]);

  const filteredEntries = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return allEntries.filter(({ entry, question, chapter }) => {
      const subj: SubjectId = chapter.subject ?? 'zoology';
      if (statusFilter === 'due-today') {
        if (!dueMistakeIdSet.has(entry.questionId)) return false;
      } else if (statusFilter !== 'all' && entry.status !== statusFilter) {
        return false;
      }
      if (subjectFilter !== 'all' && subj !== subjectFilter) return false;
      if (chapterFilter !== 'all' && entry.chapterId !== chapterFilter) return false;
      if (sectionFilter !== 'all' && question.section !== sectionFilter) return false;
      if (!qLower) return true;
      const noteText = (progress.notes[question.id] ?? entry.note ?? '').toLowerCase();
      return (
        stripTextbookMarkup(question.plainPrompt || question.prompt).toLowerCase().includes(qLower) ||
        (question.assertion?.toLowerCase().includes(qLower) ?? false) ||
        (question.reason?.toLowerCase().includes(qLower) ?? false) ||
        chapter.title.toLowerCase().includes(qLower) ||
        SUBJECT_LABELS[subj].toLowerCase().includes(qLower) ||
        noteText.includes(qLower)
      );
    });
  }, [
    allEntries,
    statusFilter,
    dueMistakeIdSet,
    subjectFilter,
    chapterFilter,
    sectionFilter,
    query,
    progress.notes,
  ]);

  const filteredActiveQuestions = useMemo(
    () =>
      filteredEntries
        .filter((item) => item.entry.status !== 'mastered')
        .map((item) => item.question),
    [filteredEntries]
  );

  const hasExtraFilter =
    subjectFilter !== 'all' ||
    sectionFilter !== 'all' ||
    statusFilter !== 'all' ||
    query.trim().length > 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
            Mistake Notebook
          </h1>
        </div>

        {counts.active > 0 && (
          <button
            type="button"
            disabled={hasExtraFilter && filteredActiveQuestions.length === 0}
            onClick={() => {
              if (hasExtraFilter) {
                if (filteredActiveQuestions.length === 0) return;
                onStartMistakeDrill(
                  chapterFilter === 'all' ? undefined : chapterFilter,
                  'active',
                  filteredActiveQuestions
                );
                return;
              }
              onStartMistakeDrill(
                chapterFilter === 'all' ? undefined : chapterFilter,
                'active'
              );
            }}
            className="px-4 py-2.5 text-sm font-extrabold rounded-xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white hover:bg-emerald-400 active:translate-y-[2px] active:border-b-2 transition-all whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Play className="w-4 h-4" />
            <span>
              Drill Active Mistakes (
              {hasExtraFilter ? filteredActiveQuestions.length : counts.active})
            </span>
          </button>
        )}
      </div>

      {/* Spaced Repetition Scheduler Banner */}
      {counts.active > 0 && (
        <div className="p-4 sm:p-5 rounded-3xl border-2 border-b-[5px] border-amber-300 dark:border-amber-500/40 border-b-amber-400 dark:border-b-amber-900/70 bg-amber-50/75 dark:bg-amber-950/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl border-2 border-b-[3px] border-amber-400/60 bg-amber-500/20 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
              <CalendarCheck className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-black text-zinc-900 dark:text-zinc-50">
                  Spaced Repetition Queue · {counts.dueToday} Due Today
                </p>
                <span className="text-[11px] font-mono font-bold text-amber-700 dark:text-amber-300">
                  1d → 3d → 7d → 21d
                </span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                {counts.dueToday > 0
                  ? 'Review due mistakes before memory decays. Each consecutive right answer pushes the next review farther out.'
                  : 'You are all caught up on scheduled spaced-repetition reviews for today!'}
              </p>
            </div>
          </div>

          {counts.dueToday > 0 && (
            <button
              type="button"
              onClick={() =>
                onStartMistakeDrill(
                  undefined,
                  'active',
                  dueMistakes.map((d) => d.question)
                )
              }
              className="px-4 py-2.5 text-xs font-extrabold rounded-xl border-2 border-b-[4px] border-amber-600 border-b-amber-700 bg-amber-500 text-white hover:bg-amber-400 active:translate-y-[2px] active:border-b-2 transition-all whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Drill {counts.dueToday} Due Today</span>
            </button>
          )}
        </div>
      )}

      {/* Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-3xl border-2 border-b-[5px] border-amber-300/80 dark:border-amber-500/35 border-b-amber-400/90 dark:border-b-amber-900/60 bg-white dark:bg-[#14151D]">
          <p className="text-xs font-extrabold text-zinc-500 dark:text-zinc-400">Due Today (SRS)</p>
          <p className="mt-1.5 text-2xl font-black font-mono tabular-nums text-amber-600 dark:text-amber-400">
            <AnimatedNumber value={counts.dueToday} />
          </p>
        </div>
        <div className="p-4 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D]">
          <p className="text-xs font-extrabold text-zinc-500 dark:text-zinc-400">Needs Review</p>
          <p className="mt-1.5 text-2xl font-black font-mono tabular-nums text-red-600 dark:text-red-400">
            <AnimatedNumber value={counts.needsReview} />
          </p>
        </div>
        <div className="p-4 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D]">
          <p className="text-xs font-extrabold text-zinc-500 dark:text-zinc-400">Practicing</p>
          <p className="mt-1.5 text-2xl font-black font-mono tabular-nums text-sky-600 dark:text-sky-400">
            <AnimatedNumber value={counts.practicing} />
          </p>
        </div>
        <div className="p-4 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D]">
          <p className="text-xs font-extrabold text-zinc-500 dark:text-zinc-400">Mastered</p>
          <p className="mt-1.5 text-2xl font-black font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
            <AnimatedNumber value={counts.mastered} />
          </p>
        </div>
      </div>

      {/* Filters */}
      {allEntries.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border-2 border-b-[3px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950">
            {(
              [
                ['all', `All (${counts.total})`],
                ['due-today', `Due Today (${counts.dueToday})`],
                ['needs-review', `Needs Review (${counts.needsReview})`],
                ['practicing', `Practicing (${counts.practicing})`],
                ['mastered', `Mastered (${counts.mastered})`],
              ] as const
            ).map(([status, label]) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-zinc-900 dark:text-zinc-100'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="mistake-status-pill"
                      transition={{ duration: 0.22, ease: MOTION_EASE }}
                      className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={subjectFilter}
              onChange={(e) => {
                const next = e.target.value as 'all' | SubjectId;
                setSubjectFilter(next);
                setChapterFilter('all');
              }}
              className="px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300 focus:outline-none"
            >
              <option value="all">All Subjects</option>
              <option value="zoology">Zoology</option>
              <option value="botany">Botany</option>
              <option value="chemistry">Chemistry</option>
              <option value="physics">Physics</option>
            </select>

            <select
              value={chapterFilter}
              onChange={(e) => setChapterFilter(e.target.value)}
              className="px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300 focus:outline-none"
            >
              <option value="all">All Chapters</option>
              {(subjectFilter === 'all' || subjectFilter === 'zoology') && (
                <optgroup label="Zoology">
                  {ZOOLOGY_CHAPTERS.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      Zoo Ch. {ch.code} · {ch.shortTitle}
                    </option>
                  ))}
                </optgroup>
              )}
              {(subjectFilter === 'all' || subjectFilter === 'botany') && (
                <optgroup label="Botany">
                  {BOTANY_CHAPTERS.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      Bot Ch. {ch.code} · {ch.shortTitle}
                    </option>
                  ))}
                </optgroup>
              )}
              {(subjectFilter === 'all' || subjectFilter === 'chemistry') && (
                <optgroup label="Chemistry">
                  {CHEMISTRY_CHAPTERS.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      Chem Ch. {ch.code} · {ch.shortTitle}
                    </option>
                  ))}
                </optgroup>
              )}
              {(subjectFilter === 'all' || subjectFilter === 'physics') &&
                PHYSICS_CHAPTERS.length > 0 && (
                  <optgroup label="Physics">
                    {PHYSICS_CHAPTERS.map((ch) => (
                      <option key={ch.id} value={ch.id}>
                        Phy Ch. {ch.code} · {ch.shortTitle}
                      </option>
                    ))}
                  </optgroup>
                )}
            </select>

            <select
              value={sectionFilter}
              onChange={(e) => setSectionFilter(e.target.value as 'all' | SectionType)}
              className="px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300 focus:outline-none"
            >
              <option value="all">All Sections</option>
              <option value="liners">NCERT Liners</option>
              <option value="ar">Assertion-Reason</option>
              <option value="mcq">MCQs</option>
              <option value="pyq">NEET PYQs</option>
              <option value="module">Sahil Suggested Module</option>
            </select>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search mistakes or notes..."
                className="w-48 sm:w-56 pl-8 pr-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600"
              />
            </div>
          </div>
        </div>
      )}

      {/* Empty State or Mistake Cards */}
      {allEntries.length === 0 ? (
        <div className="p-12 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border-2 border-b-[3px] border-zinc-200 dark:border-zinc-800 flex items-center justify-center mx-auto">
            <NotebookPen className="w-5 h-5 text-zinc-500 dark:text-zinc-400" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5">
            <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100">
              Your Mistake Notebook is empty
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Any question you miss during Study or Timed Tests is automatically stored here—or you can manually flag tricky NCERT lines while practicing.
            </p>
          </div>
          <button
            onClick={onBrowseChapters}
            className="px-4 py-2.5 text-xs font-extrabold rounded-xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white hover:bg-emerald-400 active:translate-y-[2px] active:border-b-2 transition-all cursor-pointer"
          >
            Start Practicing Chapters
          </button>
        </div>
      ) : filteredEntries.length === 0 ? (
        <div className="p-10 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] text-center text-sm font-semibold text-zinc-500 dark:text-zinc-400">
          No mistake entries match your current filters.
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence initial={false}>
            {filteredEntries.map(({ entry, question, chapter, attempt }, idx) => {
              const isBookmarked = progress.bookmarks.includes(question.id);
              const noteVal = progress.notes[question.id] ?? entry.note ?? '';
              const wbVal = progress.whiteboards?.[question.id] ?? null;
              const hasNoteOrBoard =
                noteVal.trim().length > 0 || hasWhiteboardContent(wbVal);
              const isBoardOpen = Boolean(openBoardIds[question.id]);
              const lastWrong =
                attempt && !attempt.isCorrect ? attempt.selectedIndex : undefined;
              const isMastering = Boolean(masteringIds[question.id]);

              const reviewMeta = getMistakeReviewMeta(entry);
              const subjId: SubjectId = chapter.subject ?? 'zoology';
              const subjAccent = SUBJECT_ACCENTS[subjId];

              return (
                <motion.div
                  key={question.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={
                    isMastering
                      ? { opacity: 0.72, x: 10, scale: 0.99 }
                      : { opacity: 1, x: 0, y: 0, scale: 1 }
                  }
                  exit={{ opacity: 0, x: 48, scale: 0.95 }}
                  transition={{
                    duration: 0.22,
                    delay: isMastering ? 0 : Math.min(0.18, idx * 0.025),
                    ease: MOTION_EASE,
                  }}
                  className={`p-6 rounded-3xl border-2 border-b-[5px] bg-white dark:bg-[#14151D] space-y-4 transition-colors ${
                    isMastering
                      ? 'border-emerald-500/70 border-b-emerald-600 bg-emerald-500/[0.04]'
                      : reviewMeta.isDue
                      ? 'border-amber-300 dark:border-amber-500/40 border-b-amber-400 dark:border-b-amber-900/60'
                      : 'border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950'
                  }`}
                >
                {/* Top Metadata Row */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className={`inline-flex items-center gap-1.5 font-sans font-medium ${subjAccent.text}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${subjAccent.dot}`} />
                      {SUBJECT_LABELS[subjId]}
                    </span>
                    <span className="font-medium text-zinc-800 dark:text-zinc-200">
                      Ch. {chapter.code} · {chapter.shortTitle}
                    </span>
                    <span>·</span>
                    <span>
                      {SECTION_SHORT_LABELS[question.section]} Q.{question.number}
                    </span>
                    <span>·</span>
                    <span
                      className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border text-[11px] ${
                        reviewMeta.isDue
                          ? 'border-amber-500/40 bg-amber-500/12 text-amber-700 dark:text-amber-300 font-medium'
                          : entry.status === 'mastered'
                          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                          : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400'
                      }`}
                    >
                      <Clock className="w-3 h-3" />
                      <span>{reviewMeta.dueLabel}</span>
                    </span>
                    <span>·</span>
                    <span>Added {formatShortDate(entry.addedAt)}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenBoardIds((prev) => ({
                          ...prev,
                          [question.id]: !prev[question.id],
                        }))
                      }
                      className={`px-2 py-1 rounded-md border text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                        hasNoteOrBoard
                          ? NEON_NOTE_BUTTON_ACTIVE_CLASS
                          : isBoardOpen
                          ? 'border-zinc-400 dark:border-zinc-600 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'
                          : 'border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'
                      }`}
                    >
                      <StickyNote className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">
                        {hasWhiteboardContent(wbVal) ? 'Note + Board' : 'Note / Board'}
                      </span>
                      {hasNoteOrBoard && <span className={NEON_NOTE_DOT_CLASS} />}
                    </button>
                    <button
                      onClick={() => onToggleBookmark(question.id)}
                      title="Bookmark"
                      className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
                        isBookmarked
                          ? 'border-amber-500/40 bg-amber-500/10 text-amber-500'
                          : 'border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'
                      }`}
                    >
                      <Bookmark
                        className="w-3.5 h-3.5"
                        fill={isBookmarked ? 'currentColor' : 'none'}
                      />
                    </button>
                    {onReportQuestion && (
                      <button
                        type="button"
                        onClick={() => onReportQuestion(question)}
                        title="Report Misprint / Suggest Correction"
                        className="p-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-amber-600 dark:hover:text-amber-400 hover:border-amber-500/40 transition-colors cursor-pointer"
                      >
                        <Flag className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {onAdminEditQuestion && (
                      <button
                        type="button"
                        onClick={() => onAdminEditQuestion(question)}
                        title="Admin: Fix Question Live for All Students"
                        className="px-2.5 py-1 rounded-md border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/20 text-xs font-medium transition-colors inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" />
                        <span>Fix Live</span>
                      </button>
                    )}
                    <button
                      onClick={() => onRemoveMistake(question.id)}
                      title="Remove from Mistake Notebook"
                      className="p-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-red-500 hover:border-red-500/40 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Question Content */}
                <div className="relative">
                  {isMastering && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.18, ease: MOTION_EASE }}
                      className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Mastered · Cleared from active mistakes</span>
                    </motion.div>
                  )}
                  {question.section === 'ar' && question.assertion && question.reason ? (
                    <div
                      className={`space-y-2 text-sm sm:text-[15px] leading-relaxed transition-all duration-200 ${
                        isMastering
                          ? 'line-through decoration-emerald-500/80 decoration-2 text-zinc-400 dark:text-zinc-500'
                          : 'text-zinc-900 dark:text-zinc-100'
                      }`}
                    >
                      <p>
                        <span className="font-semibold text-zinc-500 dark:text-zinc-400 mr-1.5">
                          Assertion (A):
                        </span>
                        <TextbookText text={question.assertion} />
                      </p>
                      <p>
                        <span className="font-semibold text-zinc-500 dark:text-zinc-400 mr-1.5">
                          Reason (R):
                        </span>
                        <TextbookText text={question.reason} />
                      </p>
                    </div>
                  ) : (
                    <div
                      className={`text-sm sm:text-[15px] leading-relaxed whitespace-pre-line transition-all duration-200 ${
                        isMastering
                          ? 'line-through decoration-emerald-500/80 decoration-2 text-zinc-400 dark:text-zinc-500'
                          : 'text-zinc-900 dark:text-zinc-100'
                      }`}
                    >
                      <TextbookText text={question.prompt} />
                    </div>
                  )}
                </div>

                {question.diagramKey && (
                  <QuestionDiagram diagramKey={question.diagramKey} />
                )}

                {/* Answer Comparison */}
                <div className="p-4 rounded-lg bg-zinc-50 dark:bg-[#18181C] border border-zinc-200/70 dark:border-zinc-800/80 space-y-2 text-sm">
                  {lastWrong !== undefined && (
                    <div className="flex items-start gap-2 text-red-600 dark:text-red-400">
                      <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        <strong className="font-medium">Your Last Choice:</strong>{' '}
                        {renderFormattedOption(question, lastWrong)}
                      </span>
                    </div>
                  )}
                  <div className="flex items-start gap-2 text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      <strong className="font-medium">Correct Answer:</strong>{' '}
                      {renderFormattedOption(question, question.correctIndex)}
                    </span>
                  </div>
                  {question.ncertRef && (
                    <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 dark:text-zinc-400 pt-1">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{question.ncertRef}</span>
                    </div>
                  )}
                  {question.explanation && (
                    <div className="text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 pt-1">
                      <strong className="font-medium text-zinc-800 dark:text-zinc-200">
                        NCERT Explanation:
                      </strong>{' '}
                      <TextbookText text={question.explanation} />
                    </div>
                  )}
                </div>

                {/* Personal Note & Whiteboard Studio + Mastery Status Switcher */}
                <div className="space-y-3 pt-1">
                  {isBoardOpen ? (
                    <QuestionNoteStudio
                      questionId={question.id}
                      noteValue={noteVal}
                      whiteboard={wbVal}
                      initialTab="whiteboard"
                      questionSummary={stripTextbookMarkup(question.plainPrompt || question.prompt || question.assertion || '')}
                      onUpdateNote={onUpdateNote}
                      onUpdateWhiteboard={onUpdateWhiteboard}
                      onDone={() =>
                        setOpenBoardIds((prev) => ({ ...prev, [question.id]: false }))
                      }
                    />
                  ) : (
                    <div className="space-y-2.5">
                      <textarea
                        value={noteVal}
                        onChange={(e) => onUpdateNote(question.id, e.target.value)}
                        rows={2}
                        placeholder="Add a personal takeaway or NCERT line reminder for future revision..."
                        className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 resize-y"
                      />
                      {wbVal && hasWhiteboardContent(wbVal) && (
                        <div
                          onClick={() =>
                            setOpenBoardIds((prev) => ({ ...prev, [question.id]: true }))
                          }
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setOpenBoardIds((prev) => ({ ...prev, [question.id]: true }));
                            }
                          }}
                          className="group relative cursor-pointer"
                        >
                          <WhiteboardPreview whiteboard={wbVal} height={140} />
                          <span className="absolute top-2 right-2 px-2 py-1 rounded-md bg-zinc-900/80 text-white text-[11px] font-medium flex items-center gap-1 opacity-90 group-hover:opacity-100">
                            <PenTool className="w-3 h-3" />
                            <span>Edit Whiteboard</span>
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                      Mastery status:
                    </span>
                    <div className="flex items-center gap-1 p-1.5 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border-2 border-b-[3px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950">
                      {(
                        [
                          ['needs-review', 'Needs Review'],
                          ['practicing', 'Practicing'],
                          ['mastered', 'Mastered'],
                        ] as const
                      ).map(([st, label]) => (
                        <button
                          key={st}
                          onClick={() => handleStatusChange(question.id, st, entry.status)}
                          className={`px-3 py-1 text-xs font-extrabold rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                            (isMastering ? st === 'mastered' : entry.status === st)
                              ? st === 'mastered'
                                ? 'bg-emerald-500 text-white border-b-2 border-emerald-700'
                                : st === 'practicing'
                                ? 'bg-amber-500 text-white border-b-2 border-amber-700'
                                : 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 border-b-2 border-zinc-700 dark:border-zinc-400'
                              : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
