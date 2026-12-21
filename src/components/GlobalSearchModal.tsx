import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  FileCheck2,
  FileText,
  Layers,
  Search,
  X,
} from 'lucide-react';
import { ALL_QUESTIONS, CHAPTERS, CHAPTER_BY_ID } from '../data';
import {
  CURATED_NCERT_FLASHCARDS,
  buildPersonalFlashcards,
} from '../data/flashcards';
import { PCB_SUBJECT_LABELS } from '../data/shortNotes';
import {
  SECTION_SHORT_LABELS,
  SUBJECT_LABELS,
  SectionType,
  UserProgressState,
} from '../types/ncert';
import {
  loadCachedShortNotePdfsMeta,
  mergeWithBuiltInShortNotePdfs,
} from '../utils/shortNotePdfs';
import { MOTION_EASE } from './MotionPrimitives';
import { TextbookText, stripTextbookMarkup, truncateTextbookText } from './TextbookText';

type SearchCategory = 'all' | 'chapters' | 'questions' | 'flashcards' | 'notes';

interface SearchResultItem {
  id: string;
  category: Exclude<SearchCategory, 'all'>;
  title: string;
  subtitle: string;
  meta: string;
  score: number;
  onSelect: () => void;
}

interface GlobalSearchModalProps {
  isOpen: boolean;
  progress: UserProgressState;
  overrideVersion?: number;
  onClose: () => void;
  onSelectChapter: (
    chapterId: string,
    mode: 'study' | 'test',
    section?: SectionType | 'all',
    options?: {
      startFromBeginning?: boolean;
      resumeQuestionId?: string;
      exactQuestionJump?: boolean;
    }
  ) => void;
  onSelectFlashcard: (cardId: string) => void;
  onSelectShortNote: (noteTitle: string) => void;
}

const QUICK_SEARCH_SUGGESTIONS = [
  'NEET 2026',
  'Rotational Motion',
  'Molality',
  'Animal Kingdom',
  'Thermodynamics',
  'Cell Cycle',
];

function scoreMatch(haystack: string, tokens: string[], weight = 1): number {
  const lower = haystack.toLowerCase();
  for (const token of tokens) {
    if (!lower.includes(token)) return 0;
  }
  let score = weight;
  if (lower.startsWith(tokens[0])) score += 3;
  return score;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  progress,
  overrideVersion = 0,
  onClose,
  onSelectChapter,
  onSelectFlashcard,
  onSelectShortNote,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<SearchCategory>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const availableShortNotes = useMemo(() => {
    void isOpen;
    return mergeWithBuiltInShortNotePdfs(loadCachedShortNotePdfsMeta());
  }, [isOpen]);

  const personalFlashcards = useMemo(() => {
    const { mistakeCards, bookmarkCards } = buildPersonalFlashcards(progress);
    return [...CURATED_NCERT_FLASHCARDS, ...mistakeCards, ...bookmarkCards];
  }, [progress.mistakes, progress.bookmarks, progress.notes]);

  useEffect(() => {
    if (!isOpen) return;
    setActiveIndex(0);
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isOpen]);

  const results = useMemo<SearchResultItem[]>(() => {
    const trimmed = query.trim();
    if (!trimmed) return [];
    const tokens = trimmed
      .toLowerCase()
      .split(/\s+/)
      .filter((t) => t.length > 0);
    if (tokens.length === 0) return [];

    const items: SearchResultItem[] = [];

    // 1. Chapters
    if (category === 'all' || category === 'chapters') {
      let chapterMatches = 0;
      const limit = category === 'chapters' ? 25 : 6;
      for (const ch of CHAPTERS) {
        const subjectLabel = SUBJECT_LABELS[ch.subject ?? 'zoology'];
        const titleBlob = `${ch.title} ${ch.shortTitle} ch ${ch.code} chapter ${ch.code} ${subjectLabel} ${ch.classLevel}`;
        const sc = scoreMatch(titleBlob, tokens, 12);
        if (sc > 0) {
          items.push({
            id: `ch:${ch.id}`,
            category: 'chapters',
            title: `${ch.code.padStart(2, '0')} · ${ch.title}`,
            subtitle: `${ch.questions.length} NCERT questions available for Study & Timed Test`,
            meta: `${subjectLabel} · ${ch.classLevel} · Chapter`,
            score: sc + (ch.title.toLowerCase().includes(trimmed.toLowerCase()) ? 8 : 0),
            onSelect: () => {
              onClose();
              onSelectChapter(ch.id, 'study', 'all');
            },
          });
          chapterMatches++;
          if (chapterMatches >= limit) break;
        }
      }
    }

    // 2. Flashcards (Curated + Personal Mistakes/Bookmarks)
    if (category === 'all' || category === 'flashcards') {
      const cardMatches: SearchResultItem[] = [];
      for (const card of personalFlashcards) {
        const subjectLabel = SUBJECT_LABELS[card.subject];
        const primaryBlob = `${card.frontPrompt} ${card.formulaOrEquation ?? ''} ${card.chapterTitle} ${card.category} ${subjectLabel}`;
        const fullBlob = `${primaryBlob} ${card.backAnswer} ${card.memoryTip ?? ''} ${card.ncertRef}`;
        const primaryScore = scoreMatch(primaryBlob, tokens, 10);
        const fullScore = primaryScore > 0 ? primaryScore : scoreMatch(fullBlob, tokens, 6);
        if (fullScore > 0) {
          cardMatches.push({
            id: `fc:${card.id}`,
            category: 'flashcards',
            title: truncateTextbookText(card.frontPrompt, 120),
            subtitle: card.formulaOrEquation
              ? `Formula: ${truncateTextbookText(card.formulaOrEquation, 110)}`
              : truncateTextbookText(card.backAnswer, 120),
            meta: `${subjectLabel} · ${card.category} · ${card.ncertRef}`,
            score: fullScore,
            onSelect: () => {
              onClose();
              onSelectFlashcard(card.id);
            },
          });
        }
      }
      cardMatches.sort((a, b) => b.score - a.score);
      items.push(...cardMatches.slice(0, category === 'flashcards' ? 25 : 6));
    }

    // 3. Available Short Note PDFs (Built-in + Admin Uploads)
    if (category === 'all' || category === 'notes') {
      let noteMatches = 0;
      const limit = category === 'notes' ? 25 : 5;
      for (const note of availableShortNotes) {
        const subjLabel = PCB_SUBJECT_LABELS[note.subject];
        const blob = `${note.title} ${note.neetUnit} ${note.branch} ${note.fileName} ${subjLabel} ${note.classLevel} ch ${note.code}`;
        const sc = scoreMatch(blob, tokens, 9);
        if (sc > 0) {
          items.push({
            id: `note:${note.noteId}`,
            category: 'notes',
            title: `${note.code} · ${note.title}`,
            subtitle: `${note.fileName}${note.isBuiltIn ? ' · Built-in NCERT PDF' : ' · Uploaded Short Notes PDF'}`,
            meta: `${subjLabel} · ${note.classLevel} · Short Notes PDF`,
            score: sc,
            onSelect: () => {
              onClose();
              onSelectShortNote(note.title);
            },
          });
          noteMatches++;
          if (noteMatches >= limit) break;
        }
      }
    }

    // 4. NCERT Questions & 37-Year PYQs
    if (category === 'all' || category === 'questions') {
      void overrideVersion;
      const qMatches: SearchResultItem[] = [];
      const maxScanCollect = category === 'questions' ? 40 : 14;
      for (let i = 0; i < ALL_QUESTIONS.length; i++) {
        const q = ALL_QUESTIONS[i];
        const ch = CHAPTER_BY_ID[q.chapterId];
        const subjectLabel = SUBJECT_LABELS[ch?.subject ?? 'zoology'];
        const cleanPrompt = stripTextbookMarkup(q.plainPrompt ?? q.prompt);
        const primaryText = `${cleanPrompt} ${q.assertion ?? ''} ${q.reason ?? ''} ${q.ncertRef ?? ''}`;
        let sc = scoreMatch(primaryText, tokens, 8);
        if (sc === 0) {
          const secondaryText = `${primaryText} ${stripTextbookMarkup(q.options.join(' '))} ${stripTextbookMarkup(q.explanation ?? '')} ${ch?.title ?? ''} ${subjectLabel}`;
          sc = scoreMatch(secondaryText, tokens, 4);
        }
        if (sc > 0) {
          if (q.section === 'pyq') sc += 2;
          const rawDisplayPrompt =
            q.section === 'ar' && (q.assertion || q.reason)
              ? `Assertion: ${q.assertion ?? ''}`
              : q.plainPrompt ?? q.prompt;
          const rawCorrectOpt = q.options[q.correctIndex] ?? '';
          qMatches.push({
            id: `q:${q.id}`,
            category: 'questions',
            title: truncateTextbookText(rawDisplayPrompt, 140),
            subtitle: `Ans: ${truncateTextbookText(rawCorrectOpt, 95)}${q.ncertRef ? ` · ${q.ncertRef}` : ''}`,
            meta: `${subjectLabel} · ${ch?.shortTitle ?? 'NCERT'} · ${SECTION_SHORT_LABELS[q.section]} · Q.${q.number}`,
            score: sc,
            onSelect: () => {
              onClose();
              onSelectChapter(q.chapterId, 'study', 'all', {
                resumeQuestionId: q.id,
                exactQuestionJump: true,
              });
            },
          });
          if (qMatches.length >= maxScanCollect * 2) break;
        }
      }
      qMatches.sort((a, b) => b.score - a.score);
      items.push(...qMatches.slice(0, maxScanCollect));
    }

    items.sort((a, b) => b.score - a.score);
    return items.slice(0, 32);
  }, [
    query,
    category,
    availableShortNotes,
    personalFlashcards,
    overrideVersion,
    onClose,
    onSelectChapter,
    onSelectFlashcard,
    onSelectShortNote,
  ]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, category]);

  // Keep keyboard-highlighted item scrolled into view
  useEffect(() => {
    if (!listRef.current) return;
    const activeEl = listRef.current.querySelector<HTMLElement>(
      `[data-search-index="${activeIndex}"]`
    );
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (results.length > 0) {
        setActiveIndex((idx) => (idx + 1) % results.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (results.length > 0) {
        setActiveIndex((idx) => (idx - 1 + results.length) % results.length);
      }
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      results[activeIndex].onSelect();
    }
  };

  const renderCategoryIcon = (cat: Exclude<SearchCategory, 'all'>) => {
    switch (cat) {
      case 'chapters':
        return <BookOpen className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />;
      case 'flashcards':
        return <Layers className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />;
      case 'notes':
        return <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />;
      case 'questions':
        return <FileCheck2 className="w-4 h-4 text-zinc-600 dark:text-zinc-300 shrink-0" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[8vh] sm:pt-[11vh] px-3 sm:px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Global NCERT Search"
          onKeyDown={handleKeyDown}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] shadow-2xl overflow-hidden flex flex-col max-h-[78vh]"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-zinc-200 dark:border-zinc-800">
              <Search className="w-4 h-4 text-zinc-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search NCERT lines, formulas, PYQ years, chapters, or notes..."
                className="flex-1 bg-transparent text-sm sm:text-base text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 outline-none min-w-0"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-2.5 py-1 text-[11px] font-mono font-bold rounded-lg border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-900 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer shrink-0"
              >
                ESC
              </button>
            </div>

            {/* Category Filter Tabs */}
            <div className="px-4 sm:px-5 py-2.5 border-b border-zinc-100 dark:border-zinc-800/80 flex items-center gap-1 overflow-x-auto">
              {(
                [
                  ['all', 'All'],
                  ['chapters', 'Chapters'],
                  ['questions', 'Questions & PYQs'],
                  ['flashcards', 'Flashcards'],
                  ['notes', 'Short Notes'],
                ] as const
              ).map(([cat, label]) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`relative px-3 py-1.5 text-xs font-extrabold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'text-white'
                        : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800/70'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="search-category-pill"
                        transition={{ duration: 0.2, ease: MOTION_EASE }}
                        className="absolute inset-0 rounded-xl bg-emerald-500 border-2 border-b-[3px] border-emerald-600 border-b-emerald-700"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Results / Suggestions Body */}
            <div ref={listRef} className="flex-1 overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-800/70">
              {!query.trim() ? (
                <div className="p-5 sm:p-6 space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      Quick Searches
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Search across {CHAPTERS.length} chapters, {ALL_QUESTIONS.length.toLocaleString()} questions &amp; PYQs, {personalFlashcards.length} flashcards, and {availableShortNotes.length} short note PDF{availableShortNotes.length === 1 ? '' : 's'}.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {QUICK_SEARCH_SUGGESTIONS.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => {
                          setQuery(term);
                          inputRef.current?.focus();
                        }}
                        className="px-3.5 py-2 text-xs font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-900 bg-zinc-50/80 dark:bg-[#1A1C26] text-zinc-700 dark:text-zinc-200 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 hover:border-emerald-300 dark:hover:border-emerald-700 active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              ) : results.length === 0 ? (
                <div className="p-10 text-center space-y-2">
                  <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                    No NCERT matches for &ldquo;{query.trim()}&rdquo;
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Try a shorter keyword, chapter name, formula symbol, or PYQ year like 2023.
                  </p>
                </div>
              ) : (
                results.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-search-index={idx}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.onSelect}
                      className="relative w-full text-left px-4 sm:px-5 py-3.5 min-h-[56px] flex items-start justify-between gap-3 transition-colors cursor-pointer"
                    >
                      {isActive && (
                        <motion.span
                          layoutId="search-active-row"
                          transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                          className="absolute inset-0 bg-zinc-100/95 dark:bg-[#1C1C22] border-l-2 border-emerald-500 pointer-events-none"
                        />
                      )}
                      <div className="relative z-10 flex items-start gap-3 min-w-0 flex-1">
                        <div className="mt-0.5">{renderCategoryIcon(item.category)}</div>
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 truncate">
                            {item.meta}
                          </div>
                          <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 line-clamp-2">
                            <TextbookText text={item.title} inline />
                          </div>
                          <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                            <TextbookText text={item.subtitle} inline />
                          </div>
                        </div>
                      </div>
                      <ArrowRight
                        className={`relative z-10 w-4 h-4 mt-1 shrink-0 transition-all duration-150 ${
                          isActive
                            ? 'text-zinc-800 dark:text-zinc-200 opacity-100 translate-x-0.5'
                            : 'text-zinc-400 opacity-40'
                        }`}
                      />
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 sm:px-5 py-2.5 border-t border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/70 dark:bg-[#101013] flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
              <span>
                {query.trim()
                  ? `${results.length} result${results.length === 1 ? '' : 's'}`
                  : 'Type to search NCERT'}
              </span>
              <span className="hidden sm:inline">
                ↑↓ Navigate · Enter Open · Esc Close
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
