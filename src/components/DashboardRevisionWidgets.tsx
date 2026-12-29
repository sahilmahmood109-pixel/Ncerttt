import React, { useEffect, useMemo, useState } from 'react';
import { Layers, Sparkles, Zap } from 'lucide-react';
import {
  buildPersonalFlashcards,
  getCachedFlashcardsManifest,
  loadFlashcardsManifest,
} from '../data/flashcards';
import { UserProgressState } from '../types/ncert';

interface DashboardRevisionWidgetsProps {
  progress: UserProgressState;
  onOpenRevisionHub: (tab: 'flashcards' | 'blitz') => void;
}

export const DashboardRevisionWidgets: React.FC<DashboardRevisionWidgetsProps> =
  React.memo(({ progress, onOpenRevisionHub }) => {
    const [totalCards, setTotalCards] = useState<number>(
      () => getCachedFlashcardsManifest()?.totalCards ?? 0
    );

    useEffect(() => {
      let active = true;
      void loadFlashcardsManifest().then((m) => {
        if (active && m?.totalCards) setTotalCards(m.totalCards);
      });
      return () => {
        active = false;
      };
    }, []);

    const { mistakeCards } = useMemo(
      () => buildPersonalFlashcards(progress),
      [progress.mistakes, progress.bookmarks, progress.notes]
    );

    return (
      <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 dark:text-zinc-400">
            <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
            <span>ACTIVE RECALL &amp; SPEED DRILL</span>
          </div>
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            NCERT Flashcards &amp; 60s Blitz
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            {totalCards > 0
              ? `${totalCards.toLocaleString()} chapter-wise NCERT PCB flashcards`
              : 'Chapter-wise NCERT PCB flashcards'}
            {mistakeCards.length > 0
              ? ` + ${mistakeCards.length} personal mistake cards ready for review.`
              : ' + 60-second NCERT True/False speed challenge.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenRevisionHub('flashcards')}
            className="px-4 py-2 text-xs font-medium rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Open Flashcards</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenRevisionHub('blitz')}
            className="px-4 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181D] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span>Start 60s Blitz</span>
          </button>
        </div>
      </div>
    );
  });
