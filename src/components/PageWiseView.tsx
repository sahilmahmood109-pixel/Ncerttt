import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenText,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Highlighter,
  Loader2,
  RotateCcw,
  Search,
  Sparkles,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { PAGEWISE_CHAPTERS_META } from '../data/pagewiseChaptersMeta';
import { PAGEWISE_CHEM_CHAPTERS_META } from '../data/pagewiseChemChaptersMeta';
import type {
  PageWiseChapter,
  PageWiseChapterMeta,
  PageWisePageSummary,
  PageWiseProgress,
  PageWisePyqTag,
} from '../types/pagewise';
import { useStudyMedium } from '../context/MediumContext';
import { getCachedHindiPageWisePack } from '../utils/hindiContent';
import { TextbookText } from './TextbookText';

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

interface FormattedLine {
  text: string;
  indent?: boolean;
}

/**
 * Splits run-on inline NCERT pointers like "• A • B", "(i) ... (ii) ...",
 * or "(a) ... (b) ..." onto separate readable lines without modifying source data.
 */
function splitInlinePointers(raw: string): FormattedLine[] {
  if (!raw || raw.length < 28) return [{ text: raw }];

  // 1. Bullet markers (•)
  if (raw.includes('•')) {
    const parts = raw.split(/\s*(?=•\s*)/).map((s) => s.trim()).filter(Boolean);
    if (parts.length >= 2) {
      return parts.map((text) => ({ text, indent: text.startsWith('•') }));
    }
  }

  // 2. Roman numeral list: (i) ... (ii) ...
  const hasRoman = /\(i\)/.test(raw) && /\(ii\)/.test(raw);
  if (hasRoman) {
    const parts = raw
      .split(/\s+(?=\((?:i|ii|iii|iv|v|vi|vii|viii|ix|x)\)\s+)/i)
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length >= 2) {
      return parts.map((text) => ({
        text,
        indent: /^\((?:i|ii|iii|iv|v|vi|vii|viii|ix|x)\)\s+/i.test(text),
      }));
    }
  }

  // 3. Lettered list: (a) ... (b) ...
  const hasAlpha = /\(a\)\s+\S/.test(raw) && /\(b\)\s+\S/.test(raw);
  if (hasAlpha) {
    const parts = raw
      .split(/\s+(?=\([a-f]\)\s+)/i)
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length >= 2) {
      return parts.map((text) => ({
        text,
        indent: /^\([a-f]\)\s+/i.test(text),
      }));
    }
  }

  // 4. Numbered items: 1. ... 2. ... (avoid matching decimals like 1.5 or Problem 2.1)
  const hasNum = /(?:^|[\s:])1\.\s+[A-Z]/.test(raw) && /\s2\.\s+[A-Z]/.test(raw);
  if (hasNum) {
    const parts = raw
      .split(/\s+(?=\d{1,2}\.\s+[A-Z])/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length >= 2) {
      return parts.map((text) => ({
        text,
        indent: /^\d{1,2}\.\s+[A-Z]/.test(text),
      }));
    }
  }

  return [{ text: raw }];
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

let cachedChemChaptersPromise: Promise<PageWiseChapter[]> | null = null;
function loadAllPageWiseChemChapters(): Promise<PageWiseChapter[]> {
  if (!cachedChemChaptersPromise) {
    cachedChemChaptersPromise = fetch('/data/pagewise-chem.json').then(async (res) => {
      if (!res.ok) {
        cachedChemChaptersPromise = null;
        throw new Error(`Failed to load Chemistry PageWise data (${res.status})`);
      }
      return (await res.json()) as PageWiseChapter[];
    });
  }
  return cachedChemChaptersPromise;
}

type SummaryMap = Record<string, PageWisePageSummary>;
let cachedSummariesEnPromise: Promise<SummaryMap> | null = null;
let cachedSummariesHiPromise: Promise<SummaryMap> | null = null;
let cachedChemSummariesPromise: Promise<SummaryMap> | null = null;

function loadPageWiseChemSummaries(): Promise<SummaryMap> {
  if (!cachedChemSummariesPromise) {
    cachedChemSummariesPromise = fetch('/data/pagewise-chem-summaries.json')
      .then(async (res) => {
        if (!res.ok) {
          cachedChemSummariesPromise = null;
          return {};
        }
        return (await res.json()) as SummaryMap;
      })
      .catch(() => {
        cachedChemSummariesPromise = null;
        return {};
      });
  }
  return cachedChemSummariesPromise;
}

function loadPageWiseSummaries(lang: 'en' | 'hi'): Promise<SummaryMap> {
  if (lang === 'en') {
    if (!cachedSummariesEnPromise) {
      cachedSummariesEnPromise = fetch('/data/pagewise-summaries.json')
        .then(async (res) => {
          if (!res.ok) {
            cachedSummariesEnPromise = null;
            return {};
          }
          return (await res.json()) as SummaryMap;
        })
        .catch(() => {
          cachedSummariesEnPromise = null;
          return {};
        });
    }
    return cachedSummariesEnPromise;
  }
  if (!cachedSummariesHiPromise) {
    cachedSummariesHiPromise = fetch('/data/hi/pagewise-summaries.json')
      .then(async (res) => {
        if (!res.ok) {
          cachedSummariesHiPromise = null;
          return {};
        }
        return (await res.json()) as SummaryMap;
      })
      .catch(() => {
        cachedSummariesHiPromise = null;
        return {};
      });
  }
  return cachedSummariesHiPromise;
}

export const PageWiseView: React.FC<PageWiseViewProps> = ({ userUid, onNotify }) => {
  const [subjectFilter, setSubjectFilter] = useState<'biology' | 'chemistry'>('biology');
  const [classFilter, setClassFilter] = useState<'all' | 11 | 12>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [chaptersData, setChaptersData] = useState<PageWiseChapter[] | null>(null);
  const [chemChaptersData, setChemChaptersData] = useState<PageWiseChapter[] | null>(null);
  const [summariesEn, setSummariesEn] = useState<SummaryMap | null>(null);
  const [summariesHi, setSummariesHi] = useState<SummaryMap | null>(null);
  const [summariesChem, setSummariesChem] = useState<SummaryMap | null>(null);
  const [showSummaryModal, setShowSummaryModal] = useState(false);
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

  // Preload static page summaries in the background so clicking "Summary" is instant (0ms)
  useEffect(() => {
    let cancelled = false;
    void loadPageWiseSummaries('en').then((data) => {
      if (!cancelled) setSummariesEn(data);
    });
    void loadPageWiseSummaries('hi').then((data) => {
      if (!cancelled) setSummariesHi(data);
    });
    void loadPageWiseChemSummaries().then((data) => {
      if (!cancelled) setSummariesChem(data);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!showSummaryModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowSummaryModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showSummaryModal]);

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

  const ensureChaptersLoaded = useCallback(
    async (subject: 'biology' | 'chemistry' = subjectFilter) => {
      if (subject === 'chemistry') {
        if (chemChaptersData) return chemChaptersData;
        setLoadingChapters(true);
        setLoadError(null);
        try {
          const loaded = await loadAllPageWiseChemChapters();
          setChemChaptersData(loaded);
          return loaded;
        } catch (err) {
          const msg =
            err instanceof Error ? err.message : 'Could not load NCERT Chemistry PageWise chapters.';
          setLoadError(msg);
          return null;
        } finally {
          setLoadingChapters(false);
        }
      }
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
    },
    [chaptersData, chemChaptersData, subjectFilter]
  );

  const openChapter = useCallback(
    async (meta: PageWiseChapterMeta) => {
      const subj: 'biology' | 'chemistry' = meta.id.startsWith('pw-chem-')
        ? 'chemistry'
        : 'biology';
      const loaded = await ensureChaptersLoaded(subj);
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
    if (!selectedChapterId) return null;
    if (selectedChapterId.startsWith('pw-chem-')) {
      return chemChaptersData?.find((c) => c.id === selectedChapterId) ?? null;
    }
    if (!chaptersData) return null;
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
  }, [chaptersData, chemChaptersData, selectedChapterId, isHindi, hindiPackVersion]);

  const activePage = activeChapter?.pages[activePageIndex] ?? null;

  const activePageSummary = useMemo<PageWisePageSummary | null>(() => {
    if (!activeChapter || !activePage) return null;
    const keyP = `${activeChapter.id}::p${activePage.pageNumber}`;
    const keyColon = `${activeChapter.id}:${activePage.pageNumber}`;
    if (activeChapter.id.startsWith('pw-chem-')) {
      return summariesChem?.[keyColon] ?? summariesChem?.[keyP] ?? null;
    }
    if (isHindi) {
      return summariesHi?.[keyP] ?? summariesEn?.[keyP] ?? null;
    }
    return summariesEn?.[keyP] ?? null;
  }, [activeChapter, activePage, isHindi, summariesEn, summariesHi, summariesChem]);

  const activeSummaryLoaded = useMemo(() => {
    if (!activeChapter || !activePage) return false;
    if (activeChapter.id.startsWith('pw-chem-')) {
      return summariesChem !== null;
    }
    if (isHindi) {
      return summariesHi !== null && summariesEn !== null;
    }
    return summariesEn !== null;
  }, [activeChapter, activePage, isHindi, summariesEn, summariesHi, summariesChem]);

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

  const activeMetaList =
    subjectFilter === 'chemistry' ? PAGEWISE_CHEM_CHAPTERS_META : PAGEWISE_CHAPTERS_META;

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeMetaList.filter((ch) => {
      if (classFilter !== 'all' && ch.classLevel !== classFilter) return false;
      if (!q) return true;
      return (
        ch.title.toLowerCase().includes(q) ||
        ch.unit.toLowerCase().includes(q) ||
        `ch ${ch.chapterNumber}`.includes(q)
      );
    });
  }, [activeMetaList, classFilter, searchQuery]);

  const totalOverview = useMemo(() => {
    const totalPages = activeMetaList.reduce((s, c) => s + c.pageCount, 0);
    const totalMcqs = activeMetaList.reduce((s, c) => s + c.totalMcqs, 0);
    const answerIds = Object.keys(progress.answers);
    let solvedTotal = 0;
    const loadedChapters = subjectFilter === 'chemistry' ? chemChaptersData : chaptersData;
    if (loadedChapters) {
      const validIds = new Set<string>();
      for (const ch of loadedChapters) {
        for (const p of ch.pages) {
          for (const q of p.mcqs) {
            validIds.add(q.id);
          }
        }
      }
      for (const id of answerIds) {
        if (validIds.has(id)) solvedTotal++;
      }
    } else {
      for (const id of answerIds) {
        const isChemId = id.startsWith('pw-chem-');
        if (subjectFilter === 'chemistry' ? isChemId : !isChemId) {
          solvedTotal++;
        }
      }
    }
    return { totalPages, totalMcqs, solvedTotal };
  }, [activeMetaList, chaptersData, chemChaptersData, progress.answers, subjectFilter]);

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

  const summaryBodyRef = useRef<HTMLDivElement | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number; time: number } | null>(null);

  const goToPageIndex = useCallback(
    (idx: number, scrollWindow: boolean = true) => {
      if (!activeChapter) return;
      const clamped = Math.max(0, Math.min(activeChapter.pages.length - 1, idx));
      setActivePageIndex(clamped);
      if (scrollWindow) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        // Keep Quick Crux modal rock-solid in place; reset only its inner scroll body
        summaryBodyRef.current?.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [activeChapter]
  );

  // Lock background scroll & support keyboard navigation while Quick Crux is open
  useEffect(() => {
    if (!showSummaryModal || !activeChapter) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowSummaryModal(false);
      else if (e.key === 'ArrowLeft') goToPageIndex(activePageIndex - 1, false);
      else if (e.key === 'ArrowRight') goToPageIndex(activePageIndex + 1, false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [showSummaryModal, activeChapter, activePageIndex, goToPageIndex]);

  const handleSwipeTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a, input, textarea, select, [data-no-swipe="true"], .overflow-x-auto')) {
      swipeStartRef.current = null;
      return;
    }
    const t = e.touches[0];
    swipeStartRef.current = { x: t.clientX, y: t.clientY, time: Date.now() };
  }, []);

  const handleSwipeTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const start = swipeStartRef.current;
      swipeStartRef.current = null;
      if (!start || !activeChapter || e.changedTouches.length !== 1) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      const dt = Date.now() - start.time;
      // Only trigger on deliberate horizontal swipes
      if (dt > 700 || Math.abs(dx) < 65 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      if (dx < 0 && activePageIndex < activeChapter.pages.length - 1) {
        goToPageIndex(activePageIndex + 1, true);
      } else if (dx > 0 && activePageIndex > 0) {
        goToPageIndex(activePageIndex - 1, true);
      }
    },
    [activeChapter, activePageIndex, goToPageIndex]
  );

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
    const overallPct =
      totalOverview.totalMcqs > 0
        ? Math.min(100, Math.round((totalOverview.solvedTotal / totalOverview.totalMcqs) * 100))
        : 0;

    return (
      <div className="space-y-6">
        {/* Duolingo-style Hero Card */}
        <div className="rounded-3xl border-2 border-b-[5px] border-emerald-300 dark:border-emerald-700/80 bg-gradient-to-br from-emerald-50 via-white to-violet-50/80 dark:from-emerald-950/40 dark:via-[#15161F] dark:to-violet-950/35 p-5 sm:p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="space-y-2.5 flex-1 min-w-0">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500 border-b-[3px] border-emerald-600 text-white text-[11px] font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {subjectFilter === 'chemistry'
                    ? 'NCERT Chemistry · Class 11 & 12'
                    : 'NCERT Biology · Class 11 & 12'}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 flex items-center gap-2.5">
                <BookOpenText className="w-7 h-7 text-emerald-500 shrink-0" />
                <span>NCERT PageWise</span>
              </h1>
              <p className="text-sm font-semibold text-zinc-600 dark:text-zinc-300 max-w-2xl leading-relaxed">
                A clean digital copy of every NCERT page paired with page-specific NEET MCQs — read line by line in one tab, and practice immediately in the other.
              </p>

              {/* Overall Mastery Progress Bar */}
              <div className="pt-1.5 max-w-md space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-wider tabular-nums">
                  <span className="text-zinc-500 dark:text-zinc-400">Overall Mastery</span>
                  <span className="text-emerald-600 dark:text-emerald-400">{overallPct}%</span>
                </div>
                <div className="h-3.5 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800 border border-zinc-300/60 dark:border-zinc-700 overflow-hidden p-0.5">
                  <div
                    className="h-full w-full rounded-full bg-emerald-500 origin-left transition-transform duration-300 relative overflow-hidden"
                    style={{ transform: `scaleX(${overallPct > 0 ? Math.max(0.03, overallPct / 100) : 0})` }}
                  >
                    <div className="h-1 w-full bg-white/30 rounded-full mt-0.5" />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 sm:flex sm:flex-nowrap items-center gap-2.5 shrink-0">
              <div className="px-3.5 py-2.5 rounded-2xl border-2 border-b-[4px] border-violet-200 dark:border-violet-800 bg-white dark:bg-[#191B26] text-center">
                <div className="text-lg font-black tabular-nums text-violet-600 dark:text-violet-400">
                  {activeMetaList.length}
                </div>
                <div className="text-[10px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Chapters
                </div>
              </div>
              <div className="px-3.5 py-2.5 rounded-2xl border-2 border-b-[4px] border-sky-200 dark:border-sky-800 bg-white dark:bg-[#191B26] text-center">
                <div className="text-lg font-black tabular-nums text-sky-600 dark:text-sky-400">
                  {totalOverview.totalPages}
                </div>
                <div className="text-[10px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Pages
                </div>
              </div>
              <div className="px-3.5 py-2.5 rounded-2xl border-2 border-b-[4px] border-amber-200 dark:border-amber-800 bg-white dark:bg-[#191B26] text-center">
                <div className="text-lg font-black tabular-nums text-amber-600 dark:text-amber-400">
                  {totalOverview.solvedTotal}/{totalOverview.totalMcqs}
                </div>
                <div className="text-[10px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  MCQs Done
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subject Switcher: Biology | Chemistry */}
        <div className="inline-flex p-1.5 rounded-2xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] gap-1.5 self-start">
          {(
            [
              {
                id: 'biology' as const,
                label: `Biology (${PAGEWISE_CHAPTERS_META.length})`,
                activeClass: 'bg-emerald-500 border-emerald-600 text-white',
              },
              {
                id: 'chemistry' as const,
                label: `Chemistry (${PAGEWISE_CHEM_CHAPTERS_META.length})`,
                activeClass: 'bg-sky-500 border-sky-600 text-white',
              },
            ] as const
          ).map((sub) => {
            const active = subjectFilter === sub.id;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => {
                  setSubjectFilter(sub.id);
                  setClassFilter('all');
                  setSearchQuery('');
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black border-2 transition-all cursor-pointer active:translate-y-[1px] ${
                  active
                    ? `${sub.activeClass} border-b-[3px]`
                    : 'border-transparent text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/70 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                {sub.label}
              </button>
            );
          })}
        </div>

        {/* Filter & Search Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="inline-flex p-1.5 rounded-2xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] self-start gap-1">
            {(
              [
                {
                  id: 'all',
                  label: `All (${activeMetaList.length})`,
                  activeClass: 'bg-emerald-500 border-emerald-600 text-white',
                },
                {
                  id: 11,
                  label: `Class 11 (${activeMetaList.filter((c) => c.classLevel === 11).length})`,
                  activeClass: 'bg-sky-500 border-sky-600 text-white',
                },
                {
                  id: 12,
                  label: `Class 12 (${activeMetaList.filter((c) => c.classLevel === 12).length})`,
                  activeClass: 'bg-violet-500 border-violet-600 text-white',
                },
              ] as const
            ).map((tab) => {
              const active = classFilter === tab.id;
              return (
                <button
                  key={String(tab.id)}
                  type="button"
                  onClick={() => setClassFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-black border-2 transition-transform duration-100 cursor-pointer active:translate-y-[1px] ${
                    active
                      ? `${tab.activeClass} border-b-[3px]`
                      : 'border-transparent text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/70 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${subjectFilter === 'chemistry' ? 'Chemistry' : 'Biology'} chapter or unit...`}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] text-sm font-bold text-zinc-800 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-500 transition-colors"
            />
          </div>
        </div>

        {loadError && (
          <div
            role="alert"
            className="p-4 rounded-2xl border-2 border-b-[4px] border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 text-sm font-bold flex items-center gap-2.5"
          >
            <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
            <span>{loadError}</span>
          </div>
        )}

        {loadingChapters && (
          <div className="flex items-center justify-center py-12 gap-2.5 text-sm font-black text-emerald-600 dark:text-emerald-400">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>
              Loading NCERT {subjectFilter === 'chemistry' ? 'Chemistry' : 'Biology'} digital pages...
            </span>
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
            const isComplete = ch.totalMcqs > 0 && pct === 100;

            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => void openChapter(ch)}
                className={`group text-left rounded-3xl border-2 border-b-[5px] bg-white dark:bg-[#15161F] p-4 sm:p-5 transition-transform duration-100 active:translate-y-[2px] active:border-b-[3px] cursor-pointer flex flex-col justify-between gap-3.5 ${
                  isComplete
                    ? 'border-amber-300 dark:border-amber-600/80 hover:border-amber-400'
                    : isClass12
                    ? 'border-zinc-200 dark:border-zinc-800 hover:border-violet-400 dark:hover:border-violet-500'
                    : 'border-zinc-200 dark:border-zinc-800 hover:border-emerald-400 dark:hover:border-emerald-500'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10.5px] font-black uppercase tracking-wider border ${
                        isClass12
                          ? 'bg-violet-100 border-violet-200 text-violet-700 dark:bg-violet-950/60 dark:border-violet-800/70 dark:text-violet-300'
                          : 'bg-emerald-100 border-emerald-200 text-emerald-700 dark:bg-emerald-950/60 dark:border-emerald-800/70 dark:text-emerald-300'
                      }`}
                    >
                      Class {ch.classLevel} · Ch. {ch.chapterNumber}
                    </span>

                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800/80 text-[11px] font-extrabold text-zinc-500 dark:text-zinc-400 tabular-nums">
                      p.{ch.startPage}–{ch.endPage} · {ch.pageCount}p
                    </span>
                  </div>

                  <div>
                    <h3
                      className={`text-base font-black text-zinc-900 dark:text-zinc-50 transition-colors leading-snug ${
                        isClass12
                          ? 'group-hover:text-violet-600 dark:group-hover:text-violet-400'
                          : 'group-hover:text-emerald-600 dark:group-hover:text-emerald-400'
                      }`}
                    >
                      {ch.title}
                    </h3>
                    <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {ch.unit}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between text-[11px] font-black tabular-nums">
                    <span className="text-zinc-500 dark:text-zinc-400">
                      {solvedCount}/{ch.totalMcqs} MCQs
                    </span>
                    {isComplete ? (
                      <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                        <Trophy className="w-3.5 h-3.5" />
                        <span>Done!</span>
                      </span>
                    ) : (
                      <span
                        className={
                          isClass12
                            ? 'text-violet-600 dark:text-violet-400'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }
                      >
                        {pct}%
                      </span>
                    )}
                  </div>
                  <div className="h-3 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/70 dark:border-zinc-700/70 overflow-hidden p-0.5">
                    <div
                      className={`h-full w-full rounded-full origin-left transition-transform duration-300 relative overflow-hidden ${
                        isComplete
                          ? 'bg-amber-400'
                          : isClass12
                          ? 'bg-violet-500'
                          : 'bg-emerald-500'
                      }`}
                      style={{ transform: `scaleX(${pct > 0 ? Math.max(0.05, pct / 100) : 0})` }}
                    >
                      <div className="h-0.5 w-full bg-white/35 rounded-full mt-0.5" />
                    </div>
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
  const pageProgressPct =
    activeChapter.pages.length > 0
      ? Math.round(((activePageIndex + 1) / activeChapter.pages.length) * 100)
      : 0;
  const chapterProgressPct =
    activeChapter.totalMcqs > 0
      ? Math.min(100, Math.round((chapterSolvedCount / activeChapter.totalMcqs) * 100))
      : 0;

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      {/* Chapter Header Card */}
      <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1.5 min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedChapterId(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-black text-zinc-700 dark:text-zinc-200 hover:border-emerald-400 dark:hover:border-emerald-500 active:translate-y-[1px] active:border-b-2 cursor-pointer transition-transform duration-100"
              >
                <ArrowLeft className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Chapters</span>
              </button>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-violet-100 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800/70 text-[10.5px] font-black uppercase tracking-wider text-violet-700 dark:text-violet-300">
                Class {activeChapter.classLevel} · Ch. {activeChapter.chapterNumber} · p.{activePage.pageNumber}
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-50 truncate">
              {activeChapter.title}
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border-2 border-b-[3px] border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-xs font-black tabular-nums text-amber-700 dark:text-amber-300">
              <Trophy className="w-3.5 h-3.5" />
              <span>
                {chapterSolvedCount} / {activeChapter.totalMcqs} solved
              </span>
            </span>
          </div>
        </div>

        {/* Compact Chapter MCQ Progress Bar */}
        <div className="flex items-center gap-2.5">
          <div className="h-2.5 flex-1 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/70 dark:border-zinc-700/70 overflow-hidden p-0.5">
            <div
              className="h-full w-full rounded-full bg-emerald-500 origin-left transition-transform duration-300 relative overflow-hidden"
              style={{
                transform: `scaleX(${chapterProgressPct > 0 ? Math.max(0.03, chapterProgressPct / 100) : 0})`,
              }}
            >
              <div className="h-0.5 w-full bg-white/30 rounded-full mt-px" />
            </div>
          </div>
          <span className="text-[11px] font-black tabular-nums text-emerald-600 dark:text-emerald-400 shrink-0">
            {chapterProgressPct}%
          </span>
        </div>
      </div>

      {/* Primary Two-Tab Switcher: [ Page | MCQ ] */}
      <div className="grid grid-cols-2 gap-2 p-1.5 rounded-3xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F]">
        <button
          type="button"
          onClick={() => setActiveTab('page')}
          className={`relative py-2.5 px-4 rounded-2xl text-sm font-black flex items-center justify-center gap-2 transition-transform duration-100 cursor-pointer border-2 active:translate-y-[2px] active:border-b-2 ${
            activeTab === 'page'
              ? 'border-sky-600 border-b-[4px] bg-sky-500 text-white'
              : 'border-transparent text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/70 hover:text-zinc-800 dark:hover:text-zinc-200'
          }`}
        >
          <BookOpen className="w-4 h-4 stroke-[2.5]" />
          <span>Page</span>
          {progress.readPages[`${activeChapter.id}:${activePage.pageNumber}`] && (
            <Check
              className={`w-3.5 h-3.5 stroke-[3] ${
                activeTab === 'page' ? 'text-sky-100' : 'text-emerald-500'
              }`}
            />
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('mcq')}
          className={`relative py-2.5 px-4 rounded-2xl text-sm font-black flex items-center justify-center gap-2 transition-transform duration-100 cursor-pointer border-2 active:translate-y-[2px] active:border-b-2 ${
            activeTab === 'mcq'
              ? 'border-emerald-600 border-b-[4px] bg-emerald-500 text-white'
              : 'border-transparent text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/70 hover:text-zinc-800 dark:hover:text-zinc-200'
          }`}
        >
          <HelpCircle className="w-4 h-4 stroke-[2.5]" />
          <span>MCQ</span>
          <span
            className={`px-2 py-0.5 rounded-full text-[11px] font-black tabular-nums ${
              activeTab === 'mcq'
                ? 'bg-white/25 text-white'
                : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            {activePage.mcqs.length}
          </span>
          {pageStats.allDone && (
            <Check
              className={`w-3.5 h-3.5 stroke-[3] ${
                activeTab === 'mcq' ? 'text-emerald-100' : 'text-emerald-500'
              }`}
            />
          )}
        </button>
      </div>

      {/* Page Navigation & Page Number Strip */}
      <div className="rounded-3xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] p-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => goToPageIndex(activePageIndex - 1)}
              disabled={activePageIndex === 0}
              className="px-3 py-1.5 rounded-2xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-black text-zinc-700 dark:text-zinc-200 hover:border-sky-400 active:translate-y-[1px] active:border-b-2 disabled:opacity-40 cursor-pointer inline-flex items-center gap-1 shrink-0 transition-transform duration-100"
            >
              <ChevronLeft className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Prev</span>
            </button>

            <select
              value={activePageIndex}
              onChange={(e) => goToPageIndex(Number(e.target.value))}
              aria-label="Select NCERT Page"
              className="flex-1 min-w-0 px-3 py-1.5 rounded-2xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-bold text-zinc-800 dark:text-zinc-100 truncate focus:outline-none focus:border-sky-500"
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
              className="px-3 py-1.5 rounded-2xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-black text-zinc-700 dark:text-zinc-200 hover:border-sky-400 active:translate-y-[1px] active:border-b-2 disabled:opacity-40 cursor-pointer inline-flex items-center gap-1 shrink-0 transition-transform duration-100"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>

          {activeTab === 'page' ? (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setFontSizePx((s) => Math.max(13, s - 1))}
                className="px-2.5 py-1.5 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-black text-zinc-700 dark:text-zinc-200 hover:border-sky-400 active:translate-y-[1px] active:border-b-2 cursor-pointer transition-transform duration-100"
                title="Decrease text size"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => setFontSizePx((s) => Math.min(22, s + 1))}
                className="px-2.5 py-1.5 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-black text-zinc-700 dark:text-zinc-200 hover:border-sky-400 active:translate-y-[1px] active:border-b-2 cursor-pointer transition-transform duration-100"
                title="Increase text size"
              >
                A+
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 shrink-0 text-xs font-black">
              <span className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 tabular-nums">
                {pageStats.correct}/{pageStats.total} correct
              </span>
              {pageStats.solved > 0 && (
                <button
                  type="button"
                  onClick={handleResetPageMcqs}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:text-rose-600 hover:border-rose-300 dark:hover:text-rose-400 active:translate-y-[1px] active:border-b-2 cursor-pointer transition-transform duration-100"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Reading Page Progress Pill/Bar */}
        <div className="flex items-center gap-2.5">
          <span className="px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 text-[10.5px] font-black tabular-nums shrink-0">
            Page {activePageIndex + 1} / {activeChapter.pages.length}
          </span>
          <div className="h-2.5 flex-1 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/70 dark:border-zinc-700/70 overflow-hidden p-0.5">
            <div
              className="h-full w-full rounded-full bg-sky-500 origin-left transition-transform duration-300 relative overflow-hidden"
              style={{
                transform: `scaleX(${pageProgressPct > 0 ? Math.max(0.04, pageProgressPct / 100) : 0})`,
              }}
            >
              <div className="h-0.5 w-full bg-white/30 rounded-full mt-px" />
            </div>
          </div>
        </div>

        {/* Scrollable Page Number Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {activeChapter.pages.map((p, idx) => {
            const isCurrent = idx === activePageIndex;
            const pageDone =
              p.mcqs.length > 0 &&
              p.mcqs.every((q) => progress.answers[q.id] !== undefined);
            const pageRead = Boolean(progress.readPages[`${activeChapter.id}:${p.pageNumber}`]);
            return (
              <button
                key={p.pdfPage}
                type="button"
                onClick={() => goToPageIndex(idx)}
                className={`h-8 min-w-[2.2rem] px-2.5 rounded-full text-xs font-black tabular-nums transition-transform duration-100 active:translate-y-[1px] cursor-pointer shrink-0 flex items-center justify-center gap-1 border-2 ${
                  isCurrent
                    ? 'bg-sky-500 border-sky-600 border-b-[3px] text-white'
                    : pageDone
                    ? 'bg-emerald-100 dark:bg-emerald-950/50 border-emerald-400 dark:border-emerald-700 border-b-[3px] text-emerald-800 dark:text-emerald-300'
                    : pageRead
                    ? 'bg-sky-50 dark:bg-sky-950/30 border-sky-200 dark:border-sky-800 border-b-[3px] text-sky-700 dark:text-sky-300 hover:border-sky-400'
                    : 'bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 border-b-[3px] text-zinc-600 dark:text-zinc-400 hover:border-sky-300'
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
          onTouchStart={handleSwipeTouchStart}
          onTouchEnd={handleSwipeTouchEnd}
          className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] p-3 sm:p-4 space-y-2.5 touch-pan-y"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-zinc-100 dark:border-zinc-800">
            <div>
              <p className="text-[11px] font-black uppercase tracking-wider text-sky-600 dark:text-sky-400">
                NCERT Page {activePage.pageNumber} · {activePage.pdfPage} / {activeChapter.pageCount}
              </p>
              <h2 className="text-[15px] sm:text-base font-black text-zinc-900 dark:text-zinc-50 leading-tight mt-0.5">
                {activePage.topicTitle}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/70 text-[10.5px] font-black text-sky-700 dark:text-sky-300 sm:hidden">
                <span>⇄ Swipe</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-100/90 dark:bg-amber-900/35 border border-amber-300 dark:border-amber-700/70 text-[10.5px] font-black text-amber-900 dark:text-amber-200">
                <Highlighter className="w-3 h-3 text-amber-600 dark:text-amber-300 shrink-0" />
                <span>Tap to highlight</span>
              </span>
            </div>
          </div>

          <div className="space-y-1">
            {activePage.blocks.map((block, bIdx) => {
              if (block.type === 'chapter-heading') {
                return (
                  <div
                    key={bIdx}
                    className="text-xs sm:text-sm font-black tracking-wide text-violet-600 dark:text-violet-400 uppercase pt-0.5"
                  >
                    <TextbookText text={block.text} inline />
                  </div>
                );
              }
              if (block.type === 'section-heading') {
                return (
                  <h3
                    key={bIdx}
                    className="text-[13.5px] sm:text-[15px] font-black text-zinc-900 dark:text-zinc-50 pt-2 mt-1 border-t border-zinc-100 dark:border-zinc-800/80 leading-snug"
                  >
                    <TextbookText text={block.text} inline />
                  </h3>
                );
              }
              if (block.type === 'figure-badge' || block.type === 'table-badge') {
                return (
                  <div key={bIdx} className="py-0.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border border-emerald-400 dark:border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-[11px] font-black">
                      <BookOpen className="w-3 h-3 stroke-[2.5]" />
                      <TextbookText text={block.text} inline />
                    </span>
                  </div>
                );
              }

              const renderFormattedLines = (rawText: string) => {
                const lines = splitInlinePointers(rawText);
                if (lines.length === 1) {
                  return <TextbookText text={lines[0].text} inline />;
                }
                return (
                  <span className="block space-y-1">
                    {lines.map((ln, lIdx) => (
                      <span
                        key={lIdx}
                        className={`block ${
                          ln.indent
                            ? 'pl-3 border-l-2 border-zinc-200 dark:border-zinc-700/80'
                            : ''
                        }`}
                      >
                        <TextbookText text={ln.text} inline />
                      </span>
                    ))}
                  </span>
                );
              };

              const pyqTags: PageWisePyqTag[] = block.pyqTags ?? [];
              let renderedContent: React.ReactNode = renderFormattedLines(block.text);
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
                        <mark className="bg-emerald-200/95 dark:bg-emerald-700/60 text-emerald-950 dark:text-emerald-50 rounded-md px-1 py-0.5 font-semibold ring-1 ring-emerald-400/60 dark:ring-emerald-500/50">
                          <TextbookText text={seg.text} inline />
                        </mark>
                      ) : (
                        renderFormattedLines(seg.text)
                      )}
                      {seg.years && seg.years.length > 0 && (
                        <span className="inline-flex items-center ml-1 px-1.5 py-0.5 rounded-full bg-emerald-600 dark:bg-emerald-700 border border-emerald-700 dark:border-emerald-500 text-white text-[9.5px] font-black tracking-wide align-baseline whitespace-nowrap">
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
                <div
                  key={bIdx}
                  onClick={() => toggleParagraphHighlight(bIdx)}
                  style={{ fontSize: `${fontSizePx}px` }}
                  className={`leading-[1.42] rounded-xl px-2.5 py-1 -mx-1 transition-colors cursor-pointer ${
                    isUserHighlighted
                      ? 'bg-yellow-200/90 dark:bg-yellow-500/25 border-l-4 border-amber-400 text-zinc-950 dark:text-yellow-50 font-medium'
                      : 'text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-900/60'
                  }`}
                >
                  {renderedContent}
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t-2 border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => goToPageIndex(activePageIndex - 1)}
              disabled={activePageIndex === 0}
              className="px-3 sm:px-4 py-2.5 rounded-2xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs sm:text-sm font-black text-zinc-700 dark:text-zinc-200 hover:border-sky-400 active:translate-y-[2px] active:border-b-2 disabled:opacity-40 inline-flex items-center gap-1 sm:gap-1.5 cursor-pointer transition-transform duration-100 shrink-0"
            >
              <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
              <span>Previous<span className="hidden sm:inline"> Page</span></span>
            </button>

            <button
              type="button"
              onClick={() => setShowSummaryModal(true)}
              aria-label="Open page summary and crux"
              className="px-3.5 sm:px-5 py-2.5 rounded-2xl border-2 border-b-[4px] border-amber-500 border-b-amber-600 bg-amber-400 hover:bg-amber-300 dark:border-amber-600 dark:border-b-amber-700 dark:bg-amber-500 dark:hover:bg-amber-400 active:translate-y-[2px] active:border-b-2 text-xs sm:text-sm font-black text-amber-950 inline-flex items-center gap-1.5 cursor-pointer transition-transform duration-100 shadow-sm shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
              <span>Summary</span>
              <span className="hidden md:inline-flex items-center px-1.5 py-0.5 rounded-md bg-amber-950/15 text-[10.5px] font-black tabular-nums">
                p.{activePage.pageNumber}
              </span>
            </button>

            <button
              type="button"
              onClick={() => goToPageIndex(activePageIndex + 1)}
              disabled={activePageIndex >= activeChapter.pages.length - 1}
              className="px-3 sm:px-4 py-2.5 rounded-2xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 hover:bg-emerald-400 active:translate-y-[2px] active:border-b-2 disabled:opacity-40 text-xs sm:text-sm font-black text-white inline-flex items-center gap-1 sm:gap-1.5 cursor-pointer transition-transform duration-100 shrink-0"
            >
              <span>Next<span className="hidden sm:inline"> Page</span></span>
              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key={`mcq-${activeChapter.id}-${activePage.pageNumber}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16 }}
          onTouchStart={handleSwipeTouchStart}
          onTouchEnd={handleSwipeTouchEnd}
          className="space-y-4 touch-pan-y"
        >
          {/* MCQ Header Card */}
          <div className="rounded-3xl border-2 border-b-[5px] border-emerald-200 dark:border-emerald-900/70 bg-gradient-to-br from-emerald-50/80 via-white to-sky-50/60 dark:from-emerald-950/30 dark:via-[#15161F] dark:to-sky-950/20 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                NCERT Line-by-Line MCQs · Page {activePage.pageNumber}
              </p>
              <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-50 mt-0.5">
                {activePage.topicTitle} ({activePage.mcqs.length} Questions)
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveTab('page');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-3.5 py-2 rounded-2xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-black text-zinc-700 dark:text-zinc-200 hover:border-sky-400 active:translate-y-[2px] active:border-b-2 inline-flex items-center gap-1.5 cursor-pointer transition-transform duration-100"
            >
              <ArrowLeft className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Read Page Text</span>
            </button>
          </div>

          {activePage.mcqs.length === 0 ? (
            <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] p-8 text-center space-y-3">
              <p className="text-sm font-bold text-zinc-600 dark:text-zinc-300">
                No MCQ-worthy statements found on this page (e.g. Exercises / blank page).
              </p>
              {activePageIndex < activeChapter.pages.length - 1 && (
                <button
                  type="button"
                  onClick={() => {
                    goToPageIndex(activePageIndex + 1);
                    setActiveTab('page');
                  }}
                  className="px-5 py-2.5 rounded-2xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 hover:bg-emerald-400 active:translate-y-[2px] active:border-b-2 text-white text-xs sm:text-sm font-black cursor-pointer inline-flex items-center gap-1.5 transition-transform duration-100"
                >
                  <span>Next Page</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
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
                  className={`rounded-3xl border-2 border-b-[5px] bg-white dark:bg-[#15161F] p-4 sm:p-6 space-y-4 ${
                    isAnswered
                      ? isCorrect
                        ? 'border-emerald-300 dark:border-emerald-800/80'
                        : 'border-rose-300 dark:border-rose-800/80'
                      : 'border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <span className="px-2.5 py-1 rounded-xl bg-violet-100 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800/70 text-violet-700 dark:text-violet-300 text-xs font-black tabular-nums shrink-0 mt-0.5">
                      Q.{qIdx + 1}
                    </span>
                    <div className="text-[15px] sm:text-base font-bold text-zinc-900 dark:text-zinc-50 leading-snug">
                      <TextbookText text={mcq.question} />
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {mcq.options.map((opt, oIdx) => {
                      const isThisSelected = selected === oIdx;
                      const isThisCorrect = oIdx === mcq.correctIndex;

                      let btnStyle =
                        'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#191B26] text-zinc-800 dark:text-zinc-100 hover:border-sky-400 hover:bg-sky-50/60 dark:hover:bg-sky-950/25';
                      let letterStyle =
                        'border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300';

                      if (isAnswered) {
                        if (isThisCorrect) {
                          btnStyle =
                            'border-emerald-500 border-b-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-50';
                          letterStyle =
                            'border-emerald-600 bg-emerald-500 text-white';
                        } else if (isThisSelected) {
                          btnStyle =
                            'border-rose-500 border-b-rose-600 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-50';
                          letterStyle =
                            'border-rose-600 bg-rose-500 text-white';
                        } else {
                          btnStyle =
                            'border-zinc-200/70 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 text-zinc-400 dark:text-zinc-500';
                          letterStyle =
                            'border-zinc-200/70 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900 text-zinc-400 dark:text-zinc-600';
                        }
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleSelectOption(mcq.id, oIdx)}
                          className={`w-full text-left px-3.5 py-3 rounded-2xl border-2 border-b-[4px] text-sm font-bold transition-transform duration-100 flex items-center justify-between gap-3 ${btnStyle} ${
                            isAnswered
                              ? 'cursor-default'
                              : 'cursor-pointer active:translate-y-[2px] active:border-b-2'
                          }`}
                        >
                          <span className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-7 h-7 rounded-xl border-2 text-xs font-black uppercase flex items-center justify-center shrink-0 transition-colors ${letterStyle}`}
                            >
                              {OPTION_LETTERS[oIdx]}
                            </span>
                            <span className="leading-snug">
                              <TextbookText text={opt} inline />
                            </span>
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
                      className={`p-3.5 rounded-2xl border-2 border-b-[4px] text-xs sm:text-sm font-semibold leading-relaxed flex items-start gap-2.5 ${
                        isCorrect
                          ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/35 text-emerald-900 dark:text-emerald-200'
                          : 'border-amber-300 dark:border-amber-800 bg-amber-50/80 dark:bg-amber-950/35 text-amber-900 dark:text-amber-200'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <span className="font-black uppercase tracking-wider mr-1.5">
                          {isCorrect ? 'Correct!' : 'NCERT Reference:'}
                        </span>
                        <TextbookText text={mcq.explanation} inline />
                      </div>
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
                className="px-5 py-3 rounded-2xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 hover:bg-emerald-400 active:translate-y-[2px] active:border-b-2 text-sm font-black text-white inline-flex items-center gap-2 cursor-pointer transition-transform duration-100"
              >
                <span>
                  Next Page (p.{activeChapter.pages[activePageIndex + 1].pageNumber})
                </span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          )}
        </motion.div>
      )}

      {/* Instant Preloaded Page Summary / Crux Modal — portaled & fixed-height so Next/Prev never shift */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {showSummaryModal && activeChapter && activePage && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                onClick={() => setShowSummaryModal(false)}
                className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs"
                role="dialog"
                aria-modal="true"
                aria-label={`Page ${activePage.pageNumber} Summary and Crux`}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full sm:max-w-xl h-[82dvh] sm:h-[620px] max-h-[88dvh] flex flex-col rounded-3xl border-2 border-b-[5px] border-amber-300/90 dark:border-amber-700/70 bg-white dark:bg-[#14151D] shadow-2xl overflow-hidden"
                >
                  {/* Modal Header */}
                  <div className="px-5 py-4 border-b-2 border-zinc-100 dark:border-zinc-800 bg-gradient-to-r from-amber-50 via-white to-emerald-50 dark:from-amber-950/30 dark:via-[#14151D] dark:to-emerald-950/20 flex items-start justify-between gap-3 shrink-0">
                    <div className="space-y-1 min-w-0">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/25 text-amber-800 dark:text-amber-300 text-[11px] font-black uppercase tracking-wider">
                        <Sparkles className="w-3 h-3" />
                        <span>Page {activePage.pageNumber} · Quick Crux</span>
                      </div>
                      <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-50 leading-snug line-clamp-2">
                        <TextbookText text={activePageSummary?.headline || activePage.topicTitle} inline />
                      </h3>
                      <p className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 truncate">
                        Class {activeChapter.classLevel} · Ch {activeChapter.chapterNumber} · {activeChapter.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowSummaryModal(false)}
                      aria-label="Close summary"
                      className="p-2 rounded-xl border-2 border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer shrink-0 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Modal Body (flex-1 keeps header & Prev/Next footer rock-solid in place) */}
                  <div
                    ref={summaryBodyRef}
                    className="flex-1 min-h-0 p-5 overflow-y-auto overscroll-contain space-y-4"
                  >
                    {activePageSummary ? (
                      <>
                        {/* Key Data / Numbers / Examples */}
                        {activePageSummary.keyData.length > 0 && (
                          <div className="space-y-2">
                            <p className="text-[11px] font-black uppercase tracking-wider text-sky-600 dark:text-sky-400">
                              Key Data · Facts · Examples
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {activePageSummary.keyData.map((chip, idx) => (
                                <span
                                  key={idx}
                                  className="px-2.5 py-1 rounded-xl border border-sky-300/80 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/40 text-sky-900 dark:text-sky-200 text-xs font-extrabold"
                                >
                                  <TextbookText text={chip} inline />
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Main Points */}
                        <div className="space-y-2">
                          <p className="text-[11px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                            Main Points (Crux)
                          </p>
                          <ul className="space-y-2">
                            {activePageSummary.points.map((pt, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 p-2.5 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#191B26] text-[13.5px] font-semibold text-zinc-800 dark:text-zinc-100 leading-snug"
                              >
                                <span className="mt-0.5 w-5 h-5 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-black flex items-center justify-center shrink-0">
                                  {idx + 1}
                                </span>
                                <span>
                                  <TextbookText text={pt} inline />
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* NEET Trap / Exam Alert */}
                        {activePageSummary.neetTrap && (
                          <div className="p-3.5 rounded-2xl border-2 border-amber-300 dark:border-amber-700/80 bg-amber-50/80 dark:bg-amber-950/35 flex items-start gap-2.5">
                            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                            <div className="space-y-0.5">
                              <p className="text-[10.5px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
                                NEET Exam Alert
                              </p>
                              <p className="text-xs sm:text-[13px] font-bold text-amber-950 dark:text-amber-100 leading-snug">
                                <TextbookText text={activePageSummary.neetTrap} inline />
                              </p>
                            </div>
                          </div>
                        )}
                      </>
                    ) : activeSummaryLoaded ? (
                      <div className="h-full flex flex-col items-center justify-center text-center space-y-2">
                        <BookOpen className="w-6 h-6 text-zinc-400 dark:text-zinc-500" />
                        <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
                          Summary is not available for this page yet.
                        </p>
                      </div>
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-center space-y-2">
                        <Loader2 className="w-5 h-5 animate-spin text-amber-500" />
                        <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
                          Loading summary...
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Modal Footer for Rapid Summary Revision — pinned in place */}
                  <div className="px-5 py-3.5 border-t-2 border-zinc-100 dark:border-zinc-800 bg-zinc-50/80 dark:bg-[#111218] flex items-center justify-between gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => goToPageIndex(activePageIndex - 1, false)}
                      disabled={activePageIndex === 0}
                      className="px-3 py-2 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#191B26] text-xs font-black text-zinc-700 dark:text-zinc-200 disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer active:translate-y-[1px] active:border-b-2 transition-all"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>Prev</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowSummaryModal(false)}
                      className="px-4 py-2 rounded-xl border-2 border-b-[3px] border-zinc-300 dark:border-zinc-700 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-black cursor-pointer active:translate-y-[1px] active:border-b-2 transition-all"
                    >
                      Close
                    </button>

                    <button
                      type="button"
                      onClick={() => goToPageIndex(activePageIndex + 1, false)}
                      disabled={activePageIndex >= activeChapter.pages.length - 1}
                      className="px-3 py-2 rounded-xl border-2 border-b-[3px] border-emerald-600 border-b-emerald-700 bg-emerald-500 hover:bg-emerald-400 text-xs font-black text-white disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer active:translate-y-[1px] active:border-b-2 transition-all"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};
