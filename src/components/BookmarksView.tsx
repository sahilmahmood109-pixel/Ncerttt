import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Flag,
  NotebookPen,
  PenTool,
  Pencil,
  Play,
  Search,
  StickyNote,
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
  Question,
  QuestionWhiteboard,
  SECTION_SHORT_LABELS,
  SUBJECT_LABELS,
  SectionType,
  SubjectId,
  UserProgressState,
} from '../types/ncert';
import { QuestionDiagram } from './QuestionDiagram';
import {
  NEON_NOTE_BUTTON_ACTIVE_CLASS,
  NEON_NOTE_DOT_CLASS,
  QuestionNoteStudio,
} from './QuestionNoteStudio';
import { WhiteboardPreview } from './QuestionWhiteboardCanvas';
import { hasWhiteboardContent } from '../utils/whiteboardPages';
import { TextbookText, stripTextbookMarkup } from './TextbookText';

interface BookmarksViewProps {
  progress: UserProgressState;
  overrideVersion?: number;
  onStartBookmarkDrill: (chapterId?: string, customQuestions?: Question[]) => void;
  onToggleBookmark: (questionId: string) => void;
  onToggleMistake: (questionId: string) => void;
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

export const BookmarksView: React.FC<BookmarksViewProps> = ({
  progress,
  overrideVersion = 0,
  onStartBookmarkDrill,
  onToggleBookmark,
  onToggleMistake,
  onUpdateNote,
  onUpdateWhiteboard,
  onBrowseChapters,
  onReportQuestion,
  onAdminEditQuestion,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [sectionFilter, setSectionFilter] = useState<'all' | SectionType>('all');
  const [query, setQuery] = useState('');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [revealAll, setRevealAll] = useState(false);
  const [openBoardIds, setOpenBoardIds] = useState<Record<string, boolean>>({});

  const { medium, hindiPackVersion } = useStudyMedium();

  const bookmarkedItems = useMemo(() => {
    void overrideVersion;
    void hindiPackVersion;
    return progress.bookmarks
      .map((id) => {
        const rawQ = QUESTION_BY_ID[id];
        if (!rawQ) return null;
        const localized = getLocalizedQuestion(rawQ, medium);
        const chapter = CHAPTER_BY_ID[localized.chapterId];
        if (!chapter) return null;
        return {
          question: { ...localized, options: [...localized.options] },
          chapter,
        };
      })
      .filter((item): item is { question: Question; chapter: NonNullable<typeof CHAPTER_BY_ID[string]> } =>
        Boolean(item)
      );
  }, [progress.bookmarks, overrideVersion, medium, hindiPackVersion]);

  const filteredItems = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return bookmarkedItems.filter(({ question, chapter }) => {
      const subj: SubjectId = chapter.subject ?? 'zoology';
      if (subjectFilter !== 'all' && subj !== subjectFilter) return false;
      if (chapterFilter !== 'all' && question.chapterId !== chapterFilter) return false;
      if (sectionFilter !== 'all' && question.section !== sectionFilter) return false;
      if (!qLower) return true;
      const noteText = (progress.notes[question.id] ?? '').toLowerCase();
      return (
        stripTextbookMarkup(question.plainPrompt || question.prompt).toLowerCase().includes(qLower) ||
        (question.assertion?.toLowerCase().includes(qLower) ?? false) ||
        (question.reason?.toLowerCase().includes(qLower) ?? false) ||
        chapter.title.toLowerCase().includes(qLower) ||
        SUBJECT_LABELS[subj].toLowerCase().includes(qLower) ||
        noteText.includes(qLower)
      );
    });
  }, [bookmarkedItems, subjectFilter, chapterFilter, sectionFilter, query, progress.notes]);

  const toggleRevealAll = () => {
    const next = !revealAll;
    setRevealAll(next);
    const map: Record<string, boolean> = {};
    if (next) {
      for (const item of bookmarkedItems) {
        map[item.question.id] = true;
      }
    }
    setRevealedIds(map);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
            Bookmarks
          </h1>
        </div>

        {bookmarkedItems.length > 0 && (
          <div className="flex items-center gap-2.5">
            <button
              onClick={toggleRevealAll}
              className="px-3.5 py-2 text-xs font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1E202C] active:translate-y-[1px] active:border-b-2 transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer"
            >
              {revealAll ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{revealAll ? 'Hide All Answers' : 'Reveal All Answers'}</span>
            </button>
            <button
              type="button"
              disabled={filteredItems.length === 0}
              onClick={() => {
                if (filteredItems.length === 0) return;
                const hasExtraFilter =
                  subjectFilter !== 'all' ||
                  sectionFilter !== 'all' ||
                  query.trim().length > 0;
                onStartBookmarkDrill(
                  chapterFilter === 'all' ? undefined : chapterFilter,
                  hasExtraFilter
                    ? filteredItems.map((item) => item.question)
                    : undefined
                );
              }}
              className="px-4 py-2 text-sm font-extrabold rounded-xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white hover:bg-emerald-400 active:translate-y-[2px] active:border-b-2 transition-all whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Play className="w-4 h-4" />
              <span>Practice Bookmarked ({filteredItems.length})</span>
            </button>
          </div>
        )}
      </div>

      {/* Filters */}
      {bookmarkedItems.length > 0 && (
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
            <option value="all">All Chapters ({bookmarkedItems.length})</option>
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

          <div className="relative flex-1 sm:flex-none">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search bookmarked questions..."
              className="w-full sm:w-64 pl-8 pr-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600"
            />
          </div>
        </div>
      )}

      {/* Empty State or List */}
      {bookmarkedItems.length === 0 ? (
        <div className="p-12 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border-2 border-b-[3px] border-amber-400/50 flex items-center justify-center mx-auto">
            <Bookmark className="w-5 h-5 text-amber-500" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5">
            <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100">
              No bookmarked questions yet
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Bookmark important NCERT lines, Assertion-Reason pairs, or tricky diagrams while practicing (or press B) to build a focused revision deck.
            </p>
          </div>
          <button
            onClick={onBrowseChapters}
            className="px-4 py-2.5 text-xs font-extrabold rounded-xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white hover:bg-emerald-400 active:translate-y-[2px] active:border-b-2 transition-all cursor-pointer"
          >
            Browse Chapters
          </button>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="p-10 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] text-center text-sm font-semibold text-zinc-500 dark:text-zinc-400">
          No bookmarked questions match your current filters.
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence initial={false}>
            {filteredItems.map(({ question, chapter }, idx) => {
              const isRevealed = Boolean(revealedIds[question.id]);
              const inMistakes = Boolean(
                progress.mistakes[question.id] &&
                  progress.mistakes[question.id].status !== 'mastered'
              );
              const noteVal = progress.notes[question.id] ?? '';
              const wbVal = progress.whiteboards?.[question.id] ?? null;
              const hasNoteOrBoard =
                noteVal.trim().length > 0 || hasWhiteboardContent(wbVal);
              const isBoardOpen = Boolean(openBoardIds[question.id]);

              return (
                <motion.div
                  key={question.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{
                    duration: 0.2,
                    delay: Math.min(0.18, idx * 0.025),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="p-6 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] space-y-4"
                >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                    <strong className="font-medium text-zinc-800 dark:text-zinc-200">
                      {SUBJECT_LABELS[chapter.subject ?? 'zoology']} · Ch. {chapter.code} · {chapter.shortTitle}
                    </strong>{' '}
                    · {SECTION_SHORT_LABELS[question.section]} Q.{question.number}
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenBoardIds((prev) => ({
                          ...prev,
                          [question.id]: !prev[question.id],
                        }))
                      }
                      className={`px-2.5 py-1 rounded-md border text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                        hasNoteOrBoard
                          ? NEON_NOTE_BUTTON_ACTIVE_CLASS
                          : isBoardOpen
                          ? 'border-zinc-400 dark:border-zinc-600 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'
                          : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      <StickyNote className="w-3.5 h-3.5" />
                      <span>{hasWhiteboardContent(wbVal) ? 'Note + Board' : 'Note / Board'}</span>
                      {hasNoteOrBoard && <span className={NEON_NOTE_DOT_CLASS} />}
                    </button>
                    <button
                      onClick={() => onToggleMistake(question.id)}
                      className={`px-2.5 py-1 rounded-md border text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
                        inMistakes
                          ? 'border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400'
                          : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      <NotebookPen className="w-3.5 h-3.5" />
                      <span>{inMistakes ? 'In Mistakes' : 'Add to Mistakes'}</span>
                    </button>
                    <button
                      onClick={() => onToggleBookmark(question.id)}
                      title="Remove bookmark"
                      className="p-1.5 rounded-md border border-amber-500/40 bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 transition-colors cursor-pointer"
                    >
                      <Bookmark className="w-3.5 h-3.5" fill="currentColor" />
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
                  </div>
                </div>

                {/* Question Prompt */}
                {question.section === 'ar' && question.assertion && question.reason ? (
                  <div className="space-y-2 text-sm sm:text-[15px] leading-relaxed text-zinc-900 dark:text-zinc-100">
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
                  <div className="text-sm sm:text-[15px] leading-relaxed text-zinc-900 dark:text-zinc-100 whitespace-pre-line">
                    <TextbookText text={question.prompt} />
                  </div>
                )}

                {question.diagramKey && (
                  <QuestionDiagram diagramKey={question.diagramKey} />
                )}

                {/* Active Recall Answer Toggle */}
                <div>
                  <button
                    onClick={() =>
                      setRevealedIds((prev) => ({
                        ...prev,
                        [question.id]: !prev[question.id],
                      }))
                    }
                    className="text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {isRevealed ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Hide Answer &amp; Explanation</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>Show Answer &amp; Explanation</span>
                      </>
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isRevealed && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 p-4 rounded-lg bg-zinc-50 dark:bg-[#18181C] border border-zinc-200/70 dark:border-zinc-800/80 space-y-2 text-sm">
                          <div className="flex items-start gap-2 text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>
                              <strong className="font-medium">Correct Answer:</strong>{' '}
                              {renderFormattedOption(question, question.correctIndex)}
                            </span>
                          </div>
                          {question.ncertRef && (
                            <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>{question.ncertRef}</span>
                            </div>
                          )}
                          {question.explanation && (
                            <div className="text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                              <strong className="font-medium text-zinc-800 dark:text-zinc-200">
                                NCERT Explanation:
                              </strong>{' '}
                              <TextbookText text={question.explanation} />
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Note & Whiteboard Studio / Inline Summary */}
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
                      rows={1}
                      placeholder="Add a personal revision note..."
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
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
