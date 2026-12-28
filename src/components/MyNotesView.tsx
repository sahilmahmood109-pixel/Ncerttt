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
  Trash2,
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
  SubjectId,
  UserProgressState,
} from '../types/ncert';
import { QuestionDiagram } from './QuestionDiagram';
import {
  NEON_NOTE_BUTTON_ACTIVE_CLASS,
  NEON_NOTE_DOT_CLASS,
  NoteStudioTab,
  QuestionNoteStudio,
} from './QuestionNoteStudio';
import { WhiteboardPreview } from './QuestionWhiteboardCanvas';
import {
  countWhiteboardPages,
  countWhiteboardStrokes,
  hasWhiteboardContent,
} from '../utils/whiteboardPages';
import { TextbookText, stripTextbookMarkup } from './TextbookText';

interface MyNotesViewProps {
  progress: UserProgressState;
  overrideVersion?: number;
  onStartNotesDrill: (customQuestions: Question[]) => void;
  onToggleBookmark: (questionId: string) => void;
  onToggleMistake: (questionId: string) => void;
  onUpdateNote: (questionId: string, note: string) => void;
  onUpdateWhiteboard: (questionId: string, whiteboard: QuestionWhiteboard | null) => void;
  onBrowseChapters: () => void;
  onReportQuestion?: (question: Question) => void;
  onAdminEditQuestion?: (question: Question) => void;
}

type NoteKindFilter = 'all' | 'text' | 'whiteboard' | 'both';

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

export const MyNotesView: React.FC<MyNotesViewProps> = ({
  progress,
  overrideVersion = 0,
  onStartNotesDrill,
  onToggleBookmark,
  onToggleMistake,
  onUpdateNote,
  onUpdateWhiteboard,
  onBrowseChapters,
  onReportQuestion,
  onAdminEditQuestion,
}) => {
  const [kindFilter, setKindFilter] = useState<NoteKindFilter>('all');
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [revealAll, setRevealAll] = useState(false);
  const [openStudios, setOpenStudios] = useState<Record<string, NoteStudioTab | null>>({});
  const [confirmClearBoardId, setConfirmClearBoardId] = useState<string | null>(null);
  const { medium, hindiPackVersion } = useStudyMedium();

  const notedItems = useMemo(() => {
    void overrideVersion;
    void hindiPackVersion;
    const idSet = new Set<string>();

    for (const [id, text] of Object.entries(progress.notes)) {
      if (typeof text === 'string' && text.trim().length > 0) {
        idSet.add(id);
      }
    }
    for (const [id, entry] of Object.entries(progress.mistakes)) {
      if (entry && typeof entry.note === 'string' && entry.note.trim().length > 0) {
        idSet.add(id);
      }
    }
    if (progress.whiteboards) {
      for (const [id, wb] of Object.entries(progress.whiteboards)) {
        if (hasWhiteboardContent(wb)) {
          idSet.add(id);
        }
      }
    }

    const list: Array<{
      question: Question;
      chapter: NonNullable<(typeof CHAPTER_BY_ID)[string]>;
      noteText: string;
      whiteboard: QuestionWhiteboard | null;
      hasText: boolean;
      hasBoard: boolean;
      sortTime: number;
    }> = [];

    for (const id of idSet) {
      const rawQ = QUESTION_BY_ID[id];
      if (!rawQ) continue;
      const localized = getLocalizedQuestion(rawQ, medium);
      const chapter = CHAPTER_BY_ID[localized.chapterId];
      if (!chapter) continue;

      const noteText = progress.notes[id] || progress.mistakes[id]?.note || '';
      const wb = progress.whiteboards?.[id] ?? null;
      const hasText = noteText.trim().length > 0;
      const hasBoard = hasWhiteboardContent(wb);
      if (!hasText && !hasBoard) continue;

      const wbTime = wb?.updatedAt ? Date.parse(wb.updatedAt) : 0;
      const attemptTime = progress.attempts[id]?.lastAttemptedAt
        ? Date.parse(progress.attempts[id].lastAttemptedAt)
        : 0;

      list.push({
        question: { ...localized, options: [...localized.options] },
        chapter,
        noteText,
        whiteboard: hasBoard ? wb : null,
        hasText,
        hasBoard,
        sortTime: Math.max(Number.isFinite(wbTime) ? wbTime : 0, Number.isFinite(attemptTime) ? attemptTime : 0),
      });
    }

    list.sort((a, b) => {
      if (b.sortTime !== a.sortTime) return b.sortTime - a.sortTime;
      if (a.chapter.code !== b.chapter.code) return a.chapter.code.localeCompare(b.chapter.code);
      return a.question.number - b.question.number;
    });

    return list;
  }, [progress.notes, progress.mistakes, progress.whiteboards, progress.attempts, overrideVersion, medium, hindiPackVersion]);

  const counts = useMemo(() => {
    let textCount = 0;
    let boardCount = 0;
    let bothCount = 0;
    for (const item of notedItems) {
      if (item.hasText) textCount += 1;
      if (item.hasBoard) boardCount += 1;
      if (item.hasText && item.hasBoard) bothCount += 1;
    }
    return { textCount, boardCount, bothCount };
  }, [notedItems]);

  const filteredItems = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return notedItems.filter(({ question, chapter, noteText, hasText, hasBoard }) => {
      if (kindFilter === 'text' && !hasText) return false;
      if (kindFilter === 'whiteboard' && !hasBoard) return false;
      if (kindFilter === 'both' && !(hasText && hasBoard)) return false;

      const subj: SubjectId = chapter.subject ?? 'zoology';
      if (subjectFilter !== 'all' && subj !== subjectFilter) return false;
      if (chapterFilter !== 'all' && question.chapterId !== chapterFilter) return false;
      if (!qLower) return true;

      return (
        stripTextbookMarkup(question.plainPrompt || question.prompt).toLowerCase().includes(qLower) ||
        (question.assertion?.toLowerCase().includes(qLower) ?? false) ||
        (question.reason?.toLowerCase().includes(qLower) ?? false) ||
        chapter.title.toLowerCase().includes(qLower) ||
        SUBJECT_LABELS[subj].toLowerCase().includes(qLower) ||
        noteText.toLowerCase().includes(qLower)
      );
    });
  }, [notedItems, kindFilter, subjectFilter, chapterFilter, query]);

  const toggleRevealAll = () => {
    const next = !revealAll;
    setRevealAll(next);
    const map: Record<string, boolean> = {};
    if (next) {
      for (const item of notedItems) {
        map[item.question.id] = true;
      }
    }
    setRevealedIds(map);
  };

  const openStudioTab = (questionId: string, tab: NoteStudioTab) => {
    setOpenStudios((prev) => ({
      ...prev,
      [questionId]: tab,
    }));
  };

  const toggleStudio = (questionId: string, preferredTab: NoteStudioTab) => {
    setOpenStudios((prev) => ({
      ...prev,
      [questionId]: prev[questionId] ? null : preferredTab,
    }));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
            My Notes
          </h1>
          {notedItems.length > 0 && (
            <p className="mt-1.5 text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
              {notedItems.length} noted {notedItems.length === 1 ? 'question' : 'questions'} ·{' '}
              {counts.textCount} text · {counts.boardCount} whiteboard
              {counts.boardCount === 1 ? '' : 's'}
            </p>
          )}
        </div>

        {notedItems.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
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
                onStartNotesDrill(filteredItems.map((item) => item.question));
              }}
              className="px-4 py-2 text-sm font-extrabold rounded-xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white hover:bg-emerald-400 active:translate-y-[2px] active:border-b-2 transition-all whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Play className="w-4 h-4" />
              <span>Practice Noted ({filteredItems.length})</span>
            </button>
          </div>
        )}
      </div>

      {/* Filters */}
      {notedItems.length > 0 && (
        <div className="space-y-3">
          {/* Note-Type Segmented Tabs */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl border-2 border-b-[3px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-zinc-100/80 dark:bg-[#14151D]">
            {(
              [
                { id: 'all', label: `All (${notedItems.length})` },
                { id: 'text', label: `Text Notes (${counts.textCount})` },
                { id: 'whiteboard', label: `Whiteboards (${counts.boardCount})` },
                { id: 'both', label: `Text + Board (${counts.bothCount})` },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setKindFilter(opt.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                  kindFilter === opt.id
                    ? 'bg-emerald-500 text-white border-b-2 border-emerald-700'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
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
              <option value="all">All Chapters ({notedItems.length})</option>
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

            <div className="relative flex-1 sm:flex-none">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions or your notes..."
                className="w-full sm:w-64 pl-8 pr-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600"
              />
            </div>
          </div>
        </div>
      )}

      {/* Empty State or List */}
      {notedItems.length === 0 ? (
        <div className="p-12 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#39FF14]/15 border-2 border-b-[3px] border-[#22c55e]/50 flex items-center justify-center mx-auto shadow-[0_0_16px_rgba(34,197,94,0.22)]">
            <StickyNote className="w-5 h-5 text-emerald-700 dark:text-[#39FF14]" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5">
            <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100">
              No question notes or whiteboards yet
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Tap the <strong>Note</strong> button while solving any question to write a text note
              or draw step-by-step on the Whiteboard. Its button lights up neon green and the
              question automatically appears here for quick revision.
            </p>
          </div>
          <button
            type="button"
            onClick={onBrowseChapters}
            className="px-4 py-2.5 text-xs font-extrabold rounded-xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white hover:bg-emerald-400 active:translate-y-[2px] active:border-b-2 transition-all cursor-pointer"
          >
            Browse Chapters
          </button>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="p-10 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] text-center text-sm font-semibold text-zinc-500 dark:text-zinc-400">
          No noted questions match your current filters.
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence initial={false}>
            {filteredItems.map(
              ({ question, chapter, noteText, whiteboard, hasText, hasBoard }, idx) => {
                const isRevealed = Boolean(revealedIds[question.id]);
                const isBookmarked = progress.bookmarks.includes(question.id);
                const inMistakes = Boolean(
                  progress.mistakes[question.id] &&
                    progress.mistakes[question.id].status !== 'mastered'
                );
                const activeStudioTab = openStudios[question.id] ?? null;
                const badgeLabel =
                  hasText && hasBoard
                    ? 'Text + Board'
                    : hasBoard
                    ? 'Whiteboard'
                    : 'Text Note';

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
                    className="p-5 sm:p-6 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] space-y-4"
                  >
                    {/* Top Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                          <strong className="font-medium text-zinc-800 dark:text-zinc-200">
                            {SUBJECT_LABELS[chapter.subject ?? 'zoology']} · Ch. {chapter.code} ·{' '}
                            {chapter.shortTitle}
                          </strong>{' '}
                          · {SECTION_SHORT_LABELS[question.section]} Q.{question.number}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border border-[#22c55e]/50 bg-[#39FF14]/12 text-[11px] font-medium text-emerald-800 dark:text-[#39FF14]">
                          <span className={NEON_NOTE_DOT_CLASS} />
                          <span>{badgeLabel}</span>
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            toggleStudio(question.id, hasBoard ? 'whiteboard' : 'text')
                          }
                          className={`px-2.5 py-1 rounded-md border text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${NEON_NOTE_BUTTON_ACTIVE_CLASS}`}
                        >
                          <PenTool className="w-3.5 h-3.5" />
                          <span>{activeStudioTab ? 'Close Studio' : 'Edit Note / Board'}</span>
                          <span className={NEON_NOTE_DOT_CLASS} />
                        </button>

                        <button
                          type="button"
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
                          type="button"
                          onClick={() => onToggleBookmark(question.id)}
                          title={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
                          className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
                            isBookmarked
                              ? 'border-amber-500/40 bg-amber-500/10 text-amber-500 hover:bg-amber-500/20'
                              : 'border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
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

                    {/* Answer & NCERT Explanation Toggle */}
                    <div>
                      <button
                        type="button"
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

                    {/* Note & Whiteboard Studio OR Saved Preview */}
                    {activeStudioTab ? (
                      <QuestionNoteStudio
                        questionId={question.id}
                        noteValue={noteText}
                        whiteboard={whiteboard}
                        initialTab={activeStudioTab}
                        questionSummary={stripTextbookMarkup(
                          question.plainPrompt || question.prompt || question.assertion || ''
                        )}
                        onUpdateNote={onUpdateNote}
                        onUpdateWhiteboard={onUpdateWhiteboard}
                        onDone={() =>
                          setOpenStudios((prev) => ({ ...prev, [question.id]: null }))
                        }
                      />
                    ) : (
                      <div className="space-y-3 pt-1 border-t border-zinc-100 dark:border-zinc-800/80">
                        {/* Saved Text Note */}
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                              <StickyNote className="w-3 h-3 text-emerald-600 dark:text-[#39FF14]" />
                              <span>Your Text Note</span>
                            </span>
                            {hasText && (
                              <button
                                type="button"
                                onClick={() => onUpdateNote(question.id, '')}
                                className="text-[11px] text-zinc-400 hover:text-rose-500 transition-colors inline-flex items-center gap-1 cursor-pointer"
                                title="Clear text note"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>Clear text</span>
                              </button>
                            )}
                          </div>
                          <textarea
                            value={noteText}
                            onChange={(e) => onUpdateNote(question.id, e.target.value)}
                            rows={hasText ? 2 : 1}
                            placeholder="Add a personal text note, formula, or NCERT line reference..."
                            className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-[#17171B] px-3 py-2 text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-emerald-500/60 resize-y"
                          />
                        </div>

                        {/* Saved Whiteboard Preview or Quick Launch */}
                        {whiteboard && hasWhiteboardContent(whiteboard) ? (
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5 tabular-nums">
                                <PenTool className="w-3 h-3 text-emerald-600 dark:text-[#39FF14]" />
                                <span>
                                  {(() => {
                                    const pCount = countWhiteboardPages(whiteboard);
                                    const sCount = countWhiteboardStrokes(whiteboard);
                                    const strokePart = `${sCount} ${sCount === 1 ? 'stroke' : 'strokes'}`;
                                    return pCount > 1
                                      ? `Saved Whiteboard · ${pCount} pages · ${strokePart}`
                                      : `Saved Whiteboard · ${strokePart}`;
                                  })()}
                                </span>
                              </span>

                              {confirmClearBoardId === question.id ? (
                                <div className="flex items-center gap-2 text-[11px]">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onUpdateWhiteboard(question.id, null);
                                      setConfirmClearBoardId(null);
                                    }}
                                    className="px-2 py-0.5 rounded bg-rose-600 text-white font-medium hover:bg-rose-500 cursor-pointer"
                                  >
                                    Confirm Clear
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmClearBoardId(null)}
                                    className="text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmClearBoardId(question.id)}
                                  className="text-[11px] text-zinc-400 hover:text-rose-500 transition-colors inline-flex items-center gap-1 cursor-pointer"
                                  title="Delete whiteboard drawing"
                                >
                                  <Trash2 className="w-3 h-3" />
                                  <span>Delete board</span>
                                </button>
                              )}
                            </div>

                            <div
                              onClick={() => openStudioTab(question.id, 'whiteboard')}
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  openStudioTab(question.id, 'whiteboard');
                                }
                              }}
                              className="group relative cursor-pointer"
                            >
                              <WhiteboardPreview whiteboard={whiteboard} height={180} />
                              <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-md bg-zinc-900/85 text-white text-[11px] font-medium flex items-center gap-1.5 opacity-90 group-hover:opacity-100 shadow-sm">
                                <PenTool className="w-3 h-3" />
                                <span>Open &amp; Edit Whiteboard</span>
                              </span>
                            </div>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openStudioTab(question.id, 'whiteboard')}
                            className="px-3 py-1.5 rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:border-emerald-500/60 hover:text-emerald-700 dark:hover:text-[#39FF14] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <PenTool className="w-3.5 h-3.5" />
                            <span>Add Whiteboard Drawing</span>
                          </button>
                        )}
                      </div>
                    )}
                  </motion.div>
                );
              }
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
