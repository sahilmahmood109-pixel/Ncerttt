import React, { useState } from 'react';
import { PenTool, StickyNote } from 'lucide-react';
import { QuestionWhiteboard } from '../types/ncert';
import { countWhiteboardPages, hasWhiteboardContent } from '../utils/whiteboardPages';
import { QuestionWhiteboardCanvas } from './QuestionWhiteboardCanvas';

/**
 * Shared Neon Glow styling for any question that has a saved Text Note or Whiteboard drawing.
 */
export const NEON_NOTE_BUTTON_ACTIVE_CLASS =
  'border-[#22c55e] dark:border-[#39FF14]/85 bg-[#39FF14]/15 dark:bg-[#39FF14]/12 text-emerald-800 dark:text-[#39FF14] shadow-[0_0_12px_rgba(34,197,94,0.45)] dark:shadow-[0_0_14px_rgba(57,255,20,0.42)] hover:bg-[#39FF14]/25';

export const NEON_NOTE_DOT_CLASS =
  'w-2 h-2 rounded-full bg-[#22c55e] dark:bg-[#39FF14] shadow-[0_0_8px_rgba(57,255,20,0.9)] shrink-0';

export type NoteStudioTab = 'text' | 'whiteboard';

interface QuestionNoteStudioProps {
  questionId: string;
  noteValue: string;
  whiteboard?: QuestionWhiteboard | null;
  questionSummary?: string;
  initialTab?: NoteStudioTab;
  onUpdateNote: (questionId: string, note: string) => void;
  onUpdateWhiteboard: (questionId: string, whiteboard: QuestionWhiteboard | null) => void;
  onDone?: () => void;
}

export const QuestionNoteStudio: React.FC<QuestionNoteStudioProps> = ({
  questionId,
  noteValue,
  whiteboard,
  questionSummary,
  initialTab,
  onUpdateNote,
  onUpdateWhiteboard,
  onDone,
}) => {
  const hasText = noteValue.trim().length > 0;
  const hasBoard = hasWhiteboardContent(whiteboard);
  const boardPageCount = countWhiteboardPages(whiteboard);
  const [tab, setTab] = useState<NoteStudioTab>(
    initialTab ?? (!hasText && hasBoard ? 'whiteboard' : 'text'),
  );

  return (
    <div className="p-4 rounded-3xl border-2 border-b-[4px] border-zinc-200 border-b-zinc-300 dark:border-zinc-800 dark:border-b-zinc-950 bg-zinc-50 dark:bg-[#161820] space-y-3">
      {/* Studio Mode Tabs + Done */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1 p-1 rounded-2xl bg-zinc-200/80 dark:bg-[#0F1117] border-2 border-zinc-200 dark:border-zinc-800">
          <button
            type="button"
            onClick={() => setTab('text')}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer ${
              tab === 'text'
                ? 'bg-emerald-500 text-white border-2 border-b-[3px] border-emerald-500 border-b-emerald-600'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            <StickyNote className="w-3.5 h-3.5" />
            <span>Text Note</span>
            {hasText && <span className={NEON_NOTE_DOT_CLASS} aria-label="Has text note" />}
          </button>

          <button
            type="button"
            onClick={() => setTab('whiteboard')}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer ${
              tab === 'whiteboard'
                ? 'bg-emerald-500 text-white border-2 border-b-[3px] border-emerald-500 border-b-emerald-600'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>
              Whiteboard{boardPageCount > 1 ? ` (${boardPageCount}p)` : ''}
            </span>
            {hasBoard && <span className={NEON_NOTE_DOT_CLASS} aria-label="Has drawing" />}
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 hidden sm:inline">
            Saved automatically to My Notes
          </span>
          {onDone && (
            <button
              type="button"
              onClick={onDone}
              className="px-3 py-1.5 rounded-xl border-2 border-b-[3px] border-zinc-200 border-b-zinc-300 dark:border-zinc-700 dark:border-b-zinc-900 bg-white dark:bg-[#191C25] text-xs font-extrabold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#232632] active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer"
            >
              Done
            </button>
          )}
        </div>
      </div>

      {/* Tab Panel */}
      {tab === 'text' ? (
        <div className="space-y-1.5">
          <textarea
            value={noteValue}
            onChange={(e) => onUpdateNote(questionId, e.target.value)}
            rows={3}
            maxLength={2000}
            placeholder="Write an NCERT line reference, formula, mnemonic, or why you missed this question..."
            className="w-full rounded-2xl border-2 border-b-[3px] border-zinc-200 border-b-zinc-300 dark:border-zinc-700 dark:border-b-zinc-900 bg-white dark:bg-[#14161D] p-3 text-sm font-medium text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-emerald-400 resize-y"
          />
          <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-400 dark:text-zinc-500">
            <span>Switch to Whiteboard tab anytime to solve by hand with pen &amp; shapes.</span>
            <span className="font-mono tabular-nums">{noteValue.length}/2000</span>
          </div>
        </div>
      ) : (
        <QuestionWhiteboardCanvas
          questionId={questionId}
          initialWhiteboard={whiteboard}
          questionSummary={questionSummary}
          onSave={onUpdateWhiteboard}
        />
      )}
    </div>
  );
};
