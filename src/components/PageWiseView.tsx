import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenText,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Loader2,
  RotateCcw,
  Search,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PAGEWISE_CHAPTERS_META } from '../data/pagewiseChaptersMeta';
import type {
  PageWiseChapter,
  PageWiseChapterMeta,
  PageWiseProgress,
  PageWisePyqTag,
} from '../types/pagewise';
import { useStudyMedium } from '../context/MediumContext';
import { getCachedHindiPageWisePack } from '../utils/hindiContent';

interface PageWiseViewProps {
  userUid: string | null;
  onNotify?: (msg: string) => void;
}

const OPTION_LETTERS = ['a', 'b', 'c', 'd'] as const;

const EMPTY_PAGEWISE_PROGRESS: PageWiseProgress = {
  answers: {},
  readPages: {},
  highlightedParagraphs: {},
};

function getStorageKey(userUid: string | null): string {
  return `kyn-pagewise-progress-v1:${userUid || 'guest'}`;
}

function loadPageWiseProgress(userUid: string | null): PageWiseProgress {
  try {
    const raw = localStorage.getItem(getStorageKey(userUid));
    if (!raw) return EMPTY_PAGEWISE_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PageWiseProgress>;
    return {
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      readPages:
        parsed.readPages && typeof parsed.readPages === 'object' ? parsed.readPages : {},
      highlightedParagraphs:
        parsed.highlightedParagraphs && typeof parsed.highlightedParagraphs === 'object'
          ? parsed.highlightedParagraphs
          : {},
      lastChapterId:
        typeof parsed.lastChapterId === 'string' ? parsed.lastChapterId : undefined,
      lastPageNumber:
        typeof parsed.lastPageNumber === 'number' ? parsed.lastPageNumber : undefined,
    };
  } catch {
    return EMPTY_PAGEWISE_PROGRESS;
  }
}

function savePageWiseProgress(userUid: string | null, progress: PageWiseProgress): void {
  try {
    localStorage.setItem(getStorageKey(userUid), JSON.stringify(progress));
  } catch {
    // ignore quota errors
  }
}

let cachedChaptersPromise: Promise<PageWiseChapter[]> | null = null;
function loadAllPageWiseChapters(): Promise<PageWiseChapter[]> {
  if (!cachedChaptersPromise) {
    cachedChaptersPromise = fetch('/data/pagewise-bio.json').then(async (res) => {
      if (!res.ok) {
        cachedChaptersPromise = null;
        throw new Error(`Failed to load PageWise data (${res.status})`);
      }
      return (await res.json()) as PageWiseChapter[];
    });
  }
  return cachedChaptersPromise;
}

export const PageWiseView: React.FC<PageWiseViewProps> = ({ userUid, onNotify }) => {
  const [classFilter, setClassFilter] = useState<'all' | 11 | 12>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [chaptersData, setChaptersData] = useState<PageWiseChapter[] | null>(null);
  const [loadingChapters, setLoadingChapters] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [activePageIndex, setActivePageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'page' | 'mcq'>('page');
  const [fontSizePx, setFontSizePx] = useState(16);
  const [progress, setProgress] = useState<PageWiseProgress>(() =>
    loadPageWiseProgress(userUid)
  );

  useEffect(() => {
    setProgress(loadPageWiseProgress(userUid));
  }, [userUid]);

  const updateProgress = useCallback(
    (updater: (prev: PageWiseProgress) => PageWiseProgress) => {
      setProgress((prev) => {
        const next = updater(prev);
        savePageWiseProgress(userUid, next);
        return next;
      });
    },
    [userUid]
  );

  const ensureChaptersLoaded = useCallback(async () => {
    if (chaptersData) return chaptersData;
    setLoadingChapters(true);
    setLoadError(null);
    try {
      const loaded = await loadAllPageWiseChapters();
      setChaptersData(loaded);
      return loaded;
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Could not load NCERT PageWise chapters.';
      setLoadError(msg);
      return null;
    } finally {
      setLoadingChapters(false);
    }
  }, [chaptersData]);

  const openChapter = useCallback(
    async (meta: PageWiseChapterMeta) => {
      const loaded = await ensureChaptersLoaded();
      if (!loaded) return;
      const found = loaded.find((c) => c.id === meta.id);
      if (!found) return;
      setSelectedChapterId(found.id);
      const savedPageIdx =
        progress.lastChapterId === found.id && typeof progress.lastPageNumber === 'number'
          ? Math.max(
              0,
              found.pages.findIndex((p) => p.pageNumber === progress.lastPageNumber)
            )
          : 0;
      setActivePageIndex(savedPageIdx >= 0 ? savedPageIdx : 0);
      setActiveTab('page');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [ensureChaptersLoaded, progress.lastChapterId, progress.lastPageNumber]
  );

  const { isHindi, hindiPackVersion } = useStudyMedium();

  const activeChapter = useMemo(() => {
    void hindiPackVersion;
    if (!selectedChapterId || !chaptersData) return null;
    const ch = chaptersData.find((c) => c.id === selectedChapterId) ?? null;
    if (!ch || !isHindi) return ch;
    const hi = getCachedHindiPageWisePack();
    if (!hi) return ch;
    return {
      ...ch,
      pages: ch.pages.map((p) => {
        const pid = `${ch.id}::p${p.pageNumber}`;
        const pageTr = hi[`page:${pid}`];
        let localizedBlocks = p.blocks;
        if (Array.isArray(pageTr?.blocks) && pageTr.blocks.length > 0) {
          if (
            typeof pageTr.blocks[0] === 'object' &&
            pageTr.blocks[0] !== null &&
            'text' in pageTr.blocks[0]
          ) {
            localizedBlocks = pageTr.blocks;
          } else {
            let textIdx = 0;
            localizedBlocks = p.blocks.map((b) => {
              if (
                b &&
                typeof b.text === 'string' &&
                b.type !== 'figure-badge' &&
                b.type !== 'table-badge'
              ) {
                const trText = pageTr.blocks[textIdx];
                textIdx++;
                if (typeof trText === 'string' && trText.trim()) {
                  return { ...b, text: trText };
                }
              }
              return b;
            });
          }
        }
        const localizedMcqs = p.mcqs.map((m, mi) => {
          const mTr = hi[`mcq:${pid}::${m.id || mi}`];
          if (!mTr) return m;
          return {
            ...m,
            question: mTr.question || m.question,
            options:
              Array.isArray(mTr.options) && mTr.options.length === m.options.length
                ? (mTr.options as [string, string, string, string])
                : m.options,
            explanation: mTr.explanation || m.explanation,
          };
        });
        return {
          ...p,
          topicTitle:
            typeof pageTr?.topicTitle === 'string' && pageTr.topicTitle.trim()
              ? pageTr.topicTitle
              : p.topicTitle,
          blocks: localizedBlocks,
          mcqs: localizedMcqs,
        };
      }),
    };
  }, [chaptersData, selectedChapterId, isHindi, hindiPackVersion]);

  const activePage = activeChapter?.pages[activePageIndex] ?? null;

  // Mark page as visited & save resume pointer
  useEffect(() => {
    if (!activeChapter || !activePage) return;
    const key = `${activeChapter.id}:${activePage.pageNumber}`;
    if (
      progress.lastChapterId === activeChapter.id &&
      progress.lastPageNumber === activePage.pageNumber &&
      progress.readPages[key]
    ) {
      return;
    }
    updateProgress((prev) => ({
      ...prev,
      lastChapterId: activeChapter.id,
      lastPageNumber: activePage.pageNumber,
      readPages: { ...prev.readPages, [key]: true },
    }));
  }, [activeChapter, activePage, progress.lastChapterId, progress.lastPageNumber, progress.readPages, updateProgress]);

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PAGEWISE_CHAPTERS_META.filter((ch) => {
      if (classFilter !== 'all' && ch.classLevel !== classFilter) return false;
      if (!q) return true;
      return (
        ch.title.toLowerCase().includes(q) ||
        ch.unit.toLowerCase().includes(q) ||
        `ch ${ch.chapterNumber}`.includes(q)
      );
    });
  }, [classFilter, searchQuery]);

  const totalOverview = useMemo(() => {
    const totalPages = PAGEWISE_CHAPTERS_META.reduce((s, c) => s + c.pageCount, 0);
    const totalMcqs = PAGEWISE_CHAPTERS_META.reduce((s, c) => s + c.totalMcqs, 0);
    const solvedTotal = Object.keys(progress.answers).length;
    return { totalPages, totalMcqs, solvedTotal };
  }, [progress.answers]);

  // Chapter-level solved count
  const chapterSolvedCount = useMemo(() => {
    if (!activeChapter) return 0;
    let count = 0;
    for (const p of activeChapter.pages) {
      for (const q of p.mcqs) {
        if (progress.answers[q.id] !== undefined) count++;
      }
    }
    return count;
  }, [activeChapter, progress.answers]);

  // Active page MCQ stats
  const pageStats = useMemo(() => {
    if (!activePage) return { solved: 0, correct: 0, total: 0, allDone: false };
    let solved = 0;
    let correct = 0;
    for (const q of activePage.mcqs) {
      const ans = progress.answers[q.id];
      if (ans !== undefined) {
        solved++;
        if (ans === q.correctIndex) correct++;
      }
    }
    return {
      solved,
      correct,
      total: activePage.mcqs.length,
      allDone: activePage.mcqs.length > 0 && solved === activePage.mcqs.length,
    };
  }, [activePage, progress.answers]);

  const handleSelectOption = (mcqId: string, optionIdx: number) => {
    if (progress.answers[mcqId] !== undefined) return;
    updateProgress((prev) => ({
      ...prev,
      answers: { ...prev.answers, [mcqId]: optionIdx },
    }));
  };

  const handleResetPageMcqs = () => {
    if (!activePage) return;
    updateProgress((prev) => {
      const nextAnswers = { ...prev.answers };
      for (const q of activePage.mcqs) {
        delete nextAnswers[q.id];
      }
      return { ...prev, answers: nextAnswers };
    });
    onNotify?.(`Reset MCQs for Page ${activePage.pageNumber}`);
  };

  const goToPageIndex = (idx: number) => {
    if (!activeChapter) return;
    const clamped = Math.max(0, Math.min(activeChapter.pages.length - 1, idx));
    setActivePageIndex(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleParagraphHighlight = (blockIndex: number) => {
    if (!activeChapter || !activePage) return;
    const key = `${activeChapter.id}:${activePage.pageNumber}:${blockIndex}`;
    updateProgress((prev) => {
      const current = prev.highlightedParagraphs ?? {};
      const next = { ...current };
      if (next[key]) {
        delete next[key];
      } else {
        next[key] = true;
      }
      return { ...prev, highlightedParagraphs: next };
    });
  };

  // ============================================================================
  // CHAPTER PICKER VIEW
  // ============================================================================
  if (!activeChapter || !activePage) {
    return (
      <div className="space-y-6">
        {/* Duolingo-style Hero Card */}
        <div className="rounded-3xl border-2 border-b-[5px] border-emerald-300 dark:border-emerald-700/80 bg-gradient-to-br from-emerald-50 via-white to-sky-50 dark:from-emerald-950/40 dark:via-[#15161F] dark:to-sky-950/30 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500 text-white text-[11px] font-black uppercase tracking-wider shadow-sm">
                <BookOpenText className="w-3.5 h-3.5" />
                <span>NCERT Biology · Class 11 & 12</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
                NCERT PageWise
              </h1>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300 max-w-2xl">
                Har NCERT page ki clean digital copy aur usi page ke NEET MCQs — ek tab par line-by-line padho, doosre tab par turant practice karo.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
              <div className="px-3.5 py-2 rounded-2xl border-2 border-b-[4px] border-emerald-200 dark:border-emerald-800 bg-white dark:bg-[#191B26] text-center">
                <div className="text-lg font-black tabular-nums text-emerald-600 dark:text-emerald-400">
                  32
                </div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">
                  Chapters
                </div>
              </div>
              <div className="px-3.5 py-2 rounded-2xl border-2 border-b-[4px] border-sky-200 dark:border-sky-800 bg-white dark:bg-[#191B26] text-center">
                <div className="text-lg font-black tabular-nums text-sky-600 dark:text-sky-400">
                  {totalOverview.totalPages}
                </div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">
                  Pages
                </div>
              </div>
              <div className="px-3.5 py-2 rounded-2xl border-2 border-b-[4px] border-amber-200 dark:border-amber-800 bg-white dark:bg-[#191B26] text-center">
                <div className="text-lg font-black tabular-nums text-amber-600 dark:text-amber-400">
                  {totalOverview.solvedTotal}/{totalOverview.totalMcqs}
                </div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">
                  MCQs Solved
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="inline-flex p-1 rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] self-start">
            {(
              [
                { id: 'all', label: 'All (32)' },
                { id: 11, label: 'Class 11 (19)' },
                { id: 12, label: 'Class 12 (13)' },
              ] as const
            ).map((tab) => {
              const active = classFilter === tab.id;
              return (
                <button
                  key={String(tab.id)}
                  type="button"
                  onClick={() => setClassFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                    active
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Biology chapter or unit..."
              className="w-full pl-9 pr-3.5 py-2 rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] text-sm font-semibold text-zinc-800 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {loadError && (
          <div
            role="alert"
            className="p-4 rounded-2xl border-2 border-rose-300 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 text-sm font-bold"
          >
            {loadError}
          </div>
        )}

        {loadingChapters && (
          <div className="flex items-center justify-center py-12 gap-2.5 text-sm font-bold text-emerald-600 dark:text-emerald-400">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Loading NCERT Biology digital pages...</span>
          </div>
        )}

        {/* Chapter Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredChapters.map((ch) => {
            const chSolvedPrefix = `${ch.id}-`;
            const solvedCount = Object.keys(progress.answers).filter((k) =>
              k.startsWith(chSolvedPrefix)
            ).length;
            const pct =
              ch.totalMcqs > 0 ? Math.min(100, Math.round((solvedCount / ch.totalMcqs) * 100)) : 0;
            const isClass12 = ch.classLevel === 12;

            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => void openChapter(ch)}
                className="group text-left rounded-2xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 hover:border-emerald-400 dark:hover:border-emerald-500 bg-white dark:bg-[#15161F] p-4 transition-all active:translate-y-[2px] active:border-b-[3px] cursor-pointer flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-lg text-[10.5px] font-black uppercase tracking-wider ${
                        isClass12
                          ? 'bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300'
                          : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                      }`}
                    >
                      Class {ch.classLevel} · Ch. {ch.chapterNumber}
                    </span>
                    <span className="text-[11px] font-extrabold text-zinc-400 dark:text-zinc-500 tabular-nums">
                      p.{ch.startPage}–{ch.endPage} ({ch.pageCount}p)
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-black text-zinc-900 dark:text-zinc-50 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug">
                      {ch.title}
                    </h3>
                    <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {ch.unit}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between text-[11px] font-extrabold tabular-nums">
                    <span className="text-zinc-500 dark:text-zinc-400">
                      {solvedCount}/{ch.totalMcqs} MCQs
                    </span>
                    <span className="text-emerald-600 dark:text-emerald-400">{pct}%</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ============================================================================
  // ACTIVE CHAPTER: [ Page | MCQ ] TWO-TAB VIEW
  // ============================================================================
  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      {/* Chapter Header Card */}
      <div className="rounded-2xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedChapterId(null)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-extrabold text-zinc-700 dark:text-zinc-200 hover:border-emerald-400 active:translate-y-[1px] active:border-b-2 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Chapters</span>
              </button>
              <span className="text-[11px] font-black uppercase tracking-wider text-sky-600 dark:text-sky-400">
                CLASS {activeChapter.classLevel} BIOLOGY · NCERT CH. {activeChapter.chapterNumber} · PAGE {activePage.pageNumber}
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-50 truncate">
              {activeChapter.title}
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="px-3 py-1.5 rounded-full border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-extrabold tabular-nums text-zinc-700 dark:text-zinc-200">
              {chapterSolvedCount} / {activeChapter.totalMcqs} solved
            </span>
          </div>
        </div>
      </div>

      {/* Primary Two-Tab Switcher: [ Page | MCQ ] */}
      <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F]">
        <button
          type="button"
          onClick={() => setActiveTab('page')}
          className={`relative py-2.5 px-4 rounded-xl text-sm font-black flex items-center justify-center gap-2 transition-all cursor-pointer border-2 ${
            activeTab === 'page'
              ? 'border-sky-500 border-b-[3px] bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
              : 'border-transparent text-zinc-500 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900'
          }`}
        >
          <BookOpen className="w-4 h-4 stroke-[2.4]" />
          <span>Page</span>
          {progress.readPages[`${activeChapter.id}:${activePage.pageNumber}`] && (
            <Check className="w-3.5 h-3.5 text-emerald-500 stroke-[3]" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('mcq')}
          className={`relative py-2.5 px-4 rounded-xl text-sm font-black flex items-center justify-center gap-2 transition-all cursor-pointer border-2 ${
            activeTab === 'mcq'
              ? 'border-emerald-500 border-b-[3px] bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
              : 'border-transparent text-zinc-500 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900'
          }`}
        >
          <HelpCircle className="w-4 h-4 stroke-[2.4]" />
          <span>MCQ</span>
          <span
            className={`px-2 py-0.5 rounded-full text-[11px] font-black tabular-nums ${
              activeTab === 'mcq'
                ? 'bg-emerald-500 text-white'
                : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            {activePage.mcqs.length}
          </span>
          {pageStats.allDone && (
            <Check className="w-3.5 h-3.5 text-emerald-500 stroke-[3]" />
          )}
        </button>
      </div>

      {/* Page Navigation & Page Number Strip */}
      <div className="rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] p-3 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => goToPageIndex(activePageIndex - 1)}
              disabled={activePageIndex === 0}
              className="px-2.5 py-1.5 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-extrabold text-zinc-700 dark:text-zinc-200 disabled:opacity-40 cursor-pointer inline-flex items-center gap-1 shrink-0"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>

            <select
              value={activePageIndex}
              onChange={(e) => goToPageIndex(Number(e.target.value))}
              aria-label="Select NCERT Page"
              className="flex-1 min-w-0 px-2.5 py-1.5 rounded-xl border-2 border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-bold text-zinc-800 dark:text-zinc-100 truncate"
            >
              {activeChapter.pages.map((p, idx) => (
                <option key={p.pdfPage} value={idx}>
                  p.{p.pageNumber} — {p.topicTitle} ({p.mcqs.length} Q)
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => goToPageIndex(activePageIndex + 1)}
              disabled={activePageIndex >= activeChapter.pages.length - 1}
              className="px-2.5 py-1.5 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-extrabold text-zinc-700 dark:text-zinc-200 disabled:opacity-40 cursor-pointer inline-flex items-center gap-1 shrink-0"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {activeTab === 'page' ? (
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setFontSizePx((s) => Math.max(13, s - 1))}
                className="px-2.5 py-1 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-black text-zinc-600 dark:text-zinc-300 hover:border-sky-400 active:translate-y-[1px] active:border-b-2 cursor-pointer"
                title="Decrease text size"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => setFontSizePx((s) => Math.min(22, s + 1))}
                className="px-2.5 py-1 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-black text-zinc-600 dark:text-zinc-300 hover:border-sky-400 active:translate-y-[1px] active:border-b-2 cursor-pointer"
                title="Increase text size"
              >
                A+
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 shrink-0 text-xs font-extrabold">
              <span className="text-zinc-500 dark:text-zinc-400 tabular-nums">
                {pageStats.correct}/{pageStats.total} correct
              </span>
              {pageStats.solved > 0 && (
                <button
                  type="button"
                  onClick={handleResetPageMcqs}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-zinc-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Scrollable Page Number Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {activeChapter.pages.map((p, idx) => {
            const isCurrent = idx === activePageIndex;
            const pageDone =
              p.mcqs.length > 0 &&
              p.mcqs.every((q) => progress.answers[q.id] !== undefined);
            return (
              <button
                key={p.pdfPage}
                type="button"
                onClick={() => goToPageIndex(idx)}
                className={`h-8 min-w-[2.1rem] px-2 rounded-full text-xs font-black tabular-nums transition-all cursor-pointer shrink-0 flex items-center justify-center gap-1 border-2 ${
                  isCurrent
                    ? 'bg-sky-600 border-sky-700 text-white shadow-sm'
                    : pageDone
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300'
                    : 'bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-sky-300'
                }`}
              >
                <span>{p.pageNumber}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================================
          TAB CONTENT: EITHER DIGITAL PAGE OR PAGE MCQS
      ======================================================================== */}
      {activeTab === 'page' ? (
        <motion.div
          key={`page-${activeChapter.id}-${activePage.pageNumber}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16 }}
          className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] p-4 sm:p-6 space-y-4 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-zinc-100 dark:border-zinc-800">
            <div>
              <p className="text-[11px] font-black uppercase tracking-wider text-sky-600 dark:text-sky-400">
                NCERT Page {activePage.pageNumber} · {activePage.pdfPage} / {activeChapter.pageCount}
              </p>
              <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-50 mt-0.5">
                {activePage.topicTitle}
              </h2>
            </div>

            <span className="px-2.5 py-1 rounded-xl bg-yellow-100/80 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-700/70 text-[11px] font-extrabold text-yellow-900 dark:text-yellow-200">
              Tap paragraph to highlight yellow
            </span>
          </div>

          <div className="space-y-2.5">
            {activePage.blocks.map((block, bIdx) => {
              if (block.type === 'chapter-heading') {
                return (
                  <div
                    key={bIdx}
                    className="text-sm sm:text-base font-black tracking-wide text-sky-600 dark:text-sky-400 uppercase"
                  >
                    {block.text}
                  </div>
                );
              }
              if (block.type === 'section-heading') {
                return (
                  <h3
                    key={bIdx}
                    className="text-sm sm:text-base font-black text-zinc-900 dark:text-zinc-50 pt-2.5 mt-1 border-t border-zinc-100 dark:border-zinc-800/80"
                  >
                    {block.text}
                  </h3>
                );
              }
              if (block.type === 'figure-badge' || block.type === 'table-badge') {
                return (
                  <div key={bIdx} className="py-1">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border-2 border-b-[3px] border-emerald-400 dark:border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-xs font-black">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{block.text}</span>
                    </span>
                  </div>
                );
              }

              const pyqTags: PageWisePyqTag[] = block.pyqTags ?? [];
              let renderedContent: React.ReactNode = block.text;
              if (pyqTags.length > 0) {
                const segments: { text: string; years?: string[] }[] = [];
                let cursor = 0;
                const matched = pyqTags
                  .map((tag) => ({
                    ...tag,
                    idx: block.text.indexOf(tag.lineText),
                  }))
                  .filter((tag) => tag.idx >= 0)
                  .sort((a, b) => a.idx - b.idx);

                for (const m of matched) {
                  if (m.idx < cursor) continue;
                  if (m.idx > cursor) {
                    segments.push({ text: block.text.slice(cursor, m.idx) });
                  }
                  segments.push({ text: m.lineText, years: m.years });
                  cursor = m.idx + m.lineText.length;
                }
                if (cursor < block.text.length) {
                  segments.push({ text: block.text.slice(cursor) });
                }
                if (segments.length > 0) {
                  renderedContent = segments.map((seg, sIdx) => (
                    <React.Fragment key={sIdx}>
                      {seg.years && seg.years.length > 0 ? (
                        <mark className="bg-emerald-200/85 dark:bg-emerald-800/55 text-emerald-950 dark:text-emerald-50 rounded px-1 py-0.5 font-medium">
                          {seg.text}
                        </mark>
                      ) : (
                        seg.text
                      )}
                      {seg.years && seg.years.length > 0 && (
                        <span className="inline-flex items-center ml-1.5 px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-400 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 text-[10.5px] font-black tracking-wide align-baseline whitespace-nowrap">
                          PYQ {seg.years.join(', ')}
                        </span>
                      )}
                    </React.Fragment>
                  ));
                }
              }

              const paraKey = `${activeChapter.id}:${activePage.pageNumber}:${bIdx}`;
              const isUserHighlighted = Boolean(progress.highlightedParagraphs?.[paraKey]);

              return (
                <p
                  key={bIdx}
                  onClick={() => toggleParagraphHighlight(bIdx)}
                  style={{ fontSize: `${fontSizePx}px` }}
                  className={`leading-snug sm:leading-relaxed rounded-2xl px-3 py-1.5 -mx-2 transition-colors cursor-pointer ${
                    isUserHighlighted
                      ? 'bg-yellow-200/85 dark:bg-yellow-500/25 border-l-4 border-yellow-400 text-zinc-950 dark:text-yellow-50'
                      : 'text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-900/60'
                  }`}
                >
                  {renderedContent}
                </p>
              );
            })}
          </div>

          <div className="pt-3 border-t-2 border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => goToPageIndex(activePageIndex - 1)}
              disabled={activePageIndex === 0}
              className="px-4 py-2 rounded-2xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-black text-zinc-700 dark:text-zinc-200 hover:border-sky-400 active:translate-y-[2px] active:border-b-2 disabled:opacity-40 inline-flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Page</span>
            </button>

            <button
              type="button"
              onClick={() => goToPageIndex(activePageIndex + 1)}
              disabled={activePageIndex >= activeChapter.pages.length - 1}
              className="px-4 py-2 rounded-2xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 hover:bg-emerald-400 active:translate-y-[2px] active:border-b-2 disabled:opacity-40 text-xs font-black text-white inline-flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <span>Next Page</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key={`mcq-${activeChapter.id}-${activePage.pageNumber}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16 }}
          className="space-y-4"
        >
          {/* MCQ Header Card */}
          <div className="rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold text-zinc-400 dark:text-zinc-500">
                NCERT Line-by-Line MCQs · Textbook Page {activePage.pageNumber}
              </p>
              <h2 className="text-lg font-black text-zinc-900 dark:text-zinc-50 mt-0.5">
                {activePage.topicTitle} ({activePage.mcqs.length} Questions)
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveTab('page');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-3.5 py-2 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-extrabold text-zinc-700 dark:text-zinc-200 hover:border-sky-400 active:translate-y-[1px] active:border-b-2 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Read Page Text</span>
            </button>
          </div>

          {activePage.mcqs.length === 0 ? (
            <div className="rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] p-6 text-center space-y-2">
              <p className="text-sm font-bold text-zinc-600 dark:text-zinc-300">
                Is page par koi MCQ-worthy statement nahi mila (e.g. Exercises / blank page).
              </p>
              {activePageIndex < activeChapter.pages.length - 1 && (
                <button
                  type="button"
                  onClick={() => {
                    goToPageIndex(activePageIndex + 1);
                    setActiveTab('page');
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-white text-xs font-black cursor-pointer"
                >
                  Next Page →
                </button>
              )}
            </div>
          ) : (
            activePage.mcqs.map((mcq, qIdx) => {
              const selected = progress.answers[mcq.id];
              const isAnswered = selected !== undefined;
              const isCorrect = isAnswered && selected === mcq.correctIndex;

              return (
                <div
                  key={mcq.id}
                  className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] p-4 sm:p-6 space-y-3.5"
                >
                  <p className="text-[15px] sm:text-base font-bold text-zinc-900 dark:text-zinc-50 leading-snug">
                    <span className="text-sky-600 dark:text-sky-400 font-black mr-2">
                      Q.{qIdx + 1}
                    </span>
                    {mcq.question}
                  </p>

                  <div className="space-y-2.5">
                    {mcq.options.map((opt, oIdx) => {
                      const isThisSelected = selected === oIdx;
                      const isThisCorrect = oIdx === mcq.correctIndex;

                      let btnStyle =
                        'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#191B26] text-zinc-800 dark:text-zinc-100 hover:border-sky-400 hover:bg-sky-50/40 dark:hover:bg-sky-950/20';

                      if (isAnswered) {
                        if (isThisCorrect) {
                          btnStyle =
                            'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-100';
                        } else if (isThisSelected) {
                          btnStyle =
                            'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-100';
                        } else {
                          btnStyle =
                            'border-zinc-200/70 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 text-zinc-400 dark:text-zinc-500';
                        }
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleSelectOption(mcq.id, oIdx)}
                          className={`w-full text-left px-4 py-3 rounded-2xl border-2 border-b-[4px] text-sm font-semibold transition-all flex items-center justify-between gap-3 ${btnStyle} ${
                            isAnswered
                              ? 'cursor-default'
                              : 'cursor-pointer active:translate-y-[2px] active:border-b-2'
                          }`}
                        >
                          <span>
                            <span className="font-black mr-2 text-zinc-500 dark:text-zinc-400">
                              ({OPTION_LETTERS[oIdx]})
                            </span>
                            {opt}
                          </span>
                          {isAnswered && isThisCorrect && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                          )}
                          {isAnswered && isThisSelected && !isThisCorrect && (
                            <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`p-3.5 rounded-2xl border-2 text-xs sm:text-sm font-semibold leading-relaxed ${
                        isCorrect
                          ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                          : 'border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200'
                      }`}
                    >
                      <span className="font-black uppercase tracking-wider mr-1.5">
                        {isCorrect ? 'Correct!' : 'NCERT Reference:'}
                      </span>
                      {mcq.explanation}
                    </div>
                  )}
                </div>
              );
            })
          )}

          {activePageIndex < activeChapter.pages.length - 1 && (
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => {
                  goToPageIndex(activePageIndex + 1);
                  setActiveTab('page');
                }}
                className="px-5 py-3 rounded-2xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 hover:bg-emerald-400 active:translate-y-[2px] active:border-b-2 text-sm font-black text-white inline-flex items-center gap-2 cursor-pointer"
              >
                <span>
                  Next Page (p.{activeChapter.pages[activePageIndex + 1].pageNumber})
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};
