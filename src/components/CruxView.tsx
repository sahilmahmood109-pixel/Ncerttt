import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Eye,
  EyeOff,
  FlaskConical,
  Microscope,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  getCruxCategories,
  type CruxCategory,
  type CruxCategoryId,
  type CruxNoteItem,
} from '../utils/cruxBuilder';
import { useStudyMedium } from '../context/MediumContext';
import { getCachedHindiCruxPack } from '../utils/hindiContent';

interface CruxViewProps {
  userUid: string | null;
  onNotify?: (msg: string) => void;
}

interface CruxProgress {
  answers: Record<string, number>;
  revealed: Record<string, boolean>;
}

function getCruxStorageKey(userUid: string | null): string {
  return `kyn-crux-progress-v1:${userUid || 'guest'}`;
}

function loadCruxProgress(userUid: string | null): CruxProgress {
  try {
    const raw = localStorage.getItem(getCruxStorageKey(userUid));
    if (!raw) return { answers: {}, revealed: {} };
    const parsed = JSON.parse(raw) as Partial<CruxProgress>;
    return {
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      revealed: parsed.revealed && typeof parsed.revealed === 'object' ? parsed.revealed : {},
    };
  } catch {
    return { answers: {}, revealed: {} };
  }
}

function saveCruxProgress(userUid: string | null, prog: CruxProgress): void {
  try {
    localStorage.setItem(getCruxStorageKey(userUid), JSON.stringify(prog));
  } catch {
    // ignore storage errors
  }
}

function renderDetailContent(item: CruxNoteItem) {
  const segments = item.detail.includes(';')
    ? item.detail
        .split(/\s*;\s*/)
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  return (
    <>
      {segments.length >= 2 ? (
        <div className="space-y-1.5">
          {segments.map((seg, sIdx) => {
            const colonIdx = seg.indexOf(':');
            const hasLabel = colonIdx > 0 && colonIdx <= 42;
            const label = hasLabel ? seg.slice(0, colonIdx).trim() : null;
            const body = hasLabel ? seg.slice(colonIdx + 1).trim() : seg;

            return (
              <div
                key={sIdx}
                className="rounded-xl border border-zinc-200/80 dark:border-zinc-700/70 bg-zinc-50/80 dark:bg-zinc-900/60 px-2.5 py-1.5 text-xs sm:text-[13px] leading-snug"
              >
                {label ? (
                  <>
                    <span className="font-black text-emerald-700 dark:text-emerald-400 mr-1">
                      {label}:
                    </span>
                    <span className="font-semibold text-zinc-800 dark:text-zinc-100">
                      {body}
                    </span>
                  </>
                ) : (
                  <span className="font-semibold text-zinc-800 dark:text-zinc-100">
                    {seg}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-sm font-semibold text-zinc-800 dark:text-zinc-100 leading-snug">
          {item.detail}
        </div>
      )}
      {item.extra && (
        <div className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mt-1.5 rounded-lg bg-zinc-100/80 dark:bg-zinc-900/60 px-2.5 py-1.5 border border-zinc-200/60 dark:border-zinc-800 leading-snug">
          {item.extra}
        </div>
      )}
    </>
  );
}

const ACCENT_STYLES: Record<
  CruxCategory['accent'],
  { pill: string; border: string; bar: string }
> = {
  emerald: {
    pill: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
    border: 'hover:border-emerald-400 dark:hover:border-emerald-500',
    bar: 'bg-emerald-500',
  },
  sky: {
    pill: 'bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
    border: 'hover:border-sky-400 dark:hover:border-sky-500',
    bar: 'bg-sky-500',
  },
  amber: {
    pill: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
    border: 'hover:border-amber-400 dark:hover:border-amber-500',
    bar: 'bg-amber-500',
  },
  rose: {
    pill: 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300',
    border: 'hover:border-rose-400 dark:hover:border-rose-500',
    bar: 'bg-rose-500',
  },
  violet: {
    pill: 'bg-violet-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300',
    border: 'hover:border-violet-400 dark:hover:border-violet-500',
    bar: 'bg-violet-500',
  },
};

export const CruxView: React.FC<CruxViewProps> = ({ userUid, onNotify }) => {
  const categories = useMemo(() => getCruxCategories(), []);
  const [selectedId, setSelectedId] = useState<CruxCategoryId | null>(null);
  const [activeTab, setActiveTab] = useState<'notes' | 'reveal'>('notes');
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState<'all' | 11 | 12>('all');
  const [progress, setProgress] = useState<CruxProgress>(() => loadCruxProgress(userUid));

  useEffect(() => {
    setProgress(loadCruxProgress(userUid));
  }, [userUid]);

  const updateProgress = useCallback(
    (updater: (prev: CruxProgress) => CruxProgress) => {
      setProgress((prev) => {
        const next = updater(prev);
        saveCruxProgress(userUid, next);
        return next;
      });
    },
    [userUid]
  );

  const activeCategory = useMemo(
    () => categories.find((c) => c.id === selectedId) ?? null,
    [categories, selectedId]
  );

  const filteredNotes = useMemo(() => {
    if (!activeCategory) return [];
    const q = searchQuery.trim().toLowerCase();
    return activeCategory.notes.filter((n) => {
      if (classFilter !== 'all' && n.classLevel && n.classLevel !== 'both' && n.classLevel !== classFilter) {
        return false;
      }
      if (!q) return true;
      return (
        n.title.toLowerCase().includes(q) ||
        n.detail.toLowerCase().includes(q) ||
        (n.subtitle?.toLowerCase().includes(q) ?? false) ||
        (n.extra?.toLowerCase().includes(q) ?? false) ||
        n.chapterRef.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery, classFilter]);

  const revealStats = useMemo(() => {
    if (!activeCategory) return { revealed: 0, total: 0 };
    let revealed = 0;
    for (const n of activeCategory.notes) {
      if (progress.revealed[n.id]) revealed++;
    }
    return { revealed, total: activeCategory.notes.length };
  }, [activeCategory, progress.revealed]);

  const handleToggleReveal = (noteId: string) => {
    updateProgress((prev) => {
      const next = { ...prev.revealed };
      if (next[noteId]) {
        delete next[noteId];
      } else {
        next[noteId] = true;
      }
      return { ...prev, revealed: next };
    });
  };

  const handleRevealAll = () => {
    if (!activeCategory) return;
    updateProgress((prev) => {
      const next = { ...prev.revealed };
      for (const n of filteredNotes) {
        next[n.id] = true;
      }
      return { ...prev, revealed: next };
    });
  };

  const handleHideAll = () => {
    if (!activeCategory) return;
    updateProgress((prev) => {
      const next = { ...prev.revealed };
      for (const n of filteredNotes) {
        delete next[n.id];
      }
      return { ...prev, revealed: next };
    });
  };

  const handleResetRevealed = () => {
    if (!activeCategory) return;
    updateProgress((prev) => {
      const next = { ...prev.revealed };
      for (const n of activeCategory.notes) {
        delete next[n.id];
      }
      return { ...prev, revealed: next };
    });
    onNotify?.(`Reset Tap to Reveal for ${activeCategory.shortTitle}`);
  };

  // ============================================================================
  // CRUX HUB (7 CATEGORIES)
  // ============================================================================
  if (!activeCategory) {
    const bioCats = categories.filter((c) => c.subject === 'biology');
    const chemCats = categories.filter((c) => c.subject === 'chemistry');
    const totalNotes = categories.reduce((s, c) => s + c.notes.length, 0);
    const totalRevealed = categories.reduce(
      (s, c) => s + c.notes.filter((n) => progress.revealed[n.id]).length,
      0
    );

    const renderCard = (cat: CruxCategory) => {
      const st = ACCENT_STYLES[cat.accent];
      const revealed = cat.notes.filter((n) => progress.revealed[n.id]).length;
      const pct = cat.notes.length > 0 ? Math.round((revealed / cat.notes.length) * 100) : 0;

      return (
        <button
          key={cat.id}
          type="button"
          onClick={() => {
            setSelectedId(cat.id);
            setActiveTab('notes');
            setSearchQuery('');
            setClassFilter('all');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`group text-left rounded-2xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 ${st.border} bg-white dark:bg-[#15161F] p-4 transition-all active:translate-y-[2px] active:border-b-[3px] cursor-pointer flex flex-col justify-between gap-3`}
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className={`px-2.5 py-0.5 rounded-lg text-[10.5px] font-black uppercase tracking-wider ${st.pill}`}>
                {cat.subject === 'biology' ? 'Biology NCERT' : 'Chemistry NCERT'}
              </span>
              <span className="text-[11px] font-extrabold text-zinc-400 dark:text-zinc-500 tabular-nums">
                {cat.notes.length} Facts · Tap to Reveal
              </span>
            </div>

            <div>
              <h3 className="text-base font-black text-zinc-900 dark:text-zinc-50 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {cat.title}
              </h3>
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mt-0.5 leading-relaxed">
                {cat.description}
              </p>
            </div>
          </div>

          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-[11px] font-extrabold tabular-nums">
              <span className="text-zinc-500 dark:text-zinc-400">
                Revealed: {revealed}/{cat.notes.length}
              </span>
              <span className="text-emerald-600 dark:text-emerald-400">{pct}%</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
              <div
                className={`h-full rounded-full ${st.bar} transition-all duration-300`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </button>
      );
    };

    return (
      <div className="space-y-6">
        {/* Hero */}
        <div className="rounded-3xl border-2 border-b-[5px] border-violet-300 dark:border-violet-700/80 bg-gradient-to-br from-violet-50 via-white to-emerald-50 dark:from-violet-950/40 dark:via-[#15161F] dark:to-emerald-950/30 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-600 text-white text-[11px] font-black uppercase tracking-wider shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                <span>NCERT Master Compendium + Tap to Reveal</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
                NCERT Crux
              </h1>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300 max-w-2xl">
                Poore NCERT Biology & Chemistry ka nichod — Shapes & Sizes, Scientists, Years, Examples, Inorganic Trends & Exceptions, aur Named Organic Reactions, har ek ke alag Detailed Notes + Tap to Reveal ke saath.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
              <div className="px-3.5 py-2 rounded-2xl border-2 border-b-[4px] border-violet-200 dark:border-violet-800 bg-white dark:bg-[#191B26] text-center">
                <div className="text-lg font-black tabular-nums text-violet-600 dark:text-violet-400">
                  {totalNotes}
                </div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">
                  Facts
                </div>
              </div>
              <div className="px-3.5 py-2 rounded-2xl border-2 border-b-[4px] border-emerald-200 dark:border-emerald-800 bg-white dark:bg-[#191B26] text-center">
                <div className="text-lg font-black tabular-nums text-emerald-600 dark:text-emerald-400">
                  {totalRevealed}/{totalNotes}
                </div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">
                  Revealed
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Biology Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-1">
            <Microscope className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-sm font-black uppercase tracking-wider text-zinc-700 dark:text-zinc-200">
              Biology NCERT Crux (4 Modules)
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bioCats.map(renderCard)}
          </div>
        </div>

        {/* Chemistry Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-1">
            <FlaskConical className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <h2 className="text-sm font-black uppercase tracking-wider text-zinc-700 dark:text-zinc-200">
              Chemistry NCERT Crux (3 Modules)
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {chemCats.map(renderCard)}
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // ACTIVE CATEGORY: [ Detailed Notes | Tap to Reveal ]
  // ============================================================================
  const hasClassLevels = activeCategory.notes.some(
    (n) => n.classLevel === 11 || n.classLevel === 12
  );

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      {/* Category Header */}
      <div className="rounded-2xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-extrabold text-zinc-700 dark:text-zinc-200 hover:border-violet-400 active:translate-y-[1px] active:border-b-2 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Crux</span>
              </button>
              <span className="text-[11px] font-black uppercase tracking-wider text-violet-600 dark:text-violet-400">
                {activeCategory.subject === 'biology' ? 'BIOLOGY NCERT CRUX' : 'CHEMISTRY NCERT CRUX'}
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-50 truncate">
              {activeCategory.title}
            </h1>
          </div>

          <span className="px-3 py-1.5 rounded-full border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-extrabold tabular-nums text-zinc-700 dark:text-zinc-200 shrink-0">
            {revealStats.revealed} / {revealStats.total} revealed
          </span>
        </div>
      </div>

      {/* Two-Tab Switcher: [ Detailed Notes | Tap to Reveal ] */}
      <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F]">
        <button
          type="button"
          onClick={() => setActiveTab('notes')}
          className={`py-2.5 px-4 rounded-xl text-sm font-black flex items-center justify-center gap-2 transition-all cursor-pointer border-2 ${
            activeTab === 'notes'
              ? 'border-sky-500 border-b-[3px] bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
              : 'border-transparent text-zinc-500 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900'
          }`}
        >
          <BookOpen className="w-4 h-4 stroke-[2.4]" />
          <span>Detailed Notes</span>
          <span className="px-2 py-0.5 rounded-full text-[11px] font-black bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 tabular-nums">
            {activeCategory.notes.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('reveal')}
          className={`py-2.5 px-4 rounded-xl text-sm font-black flex items-center justify-center gap-2 transition-all cursor-pointer border-2 ${
            activeTab === 'reveal'
              ? 'border-emerald-500 border-b-[3px] bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
              : 'border-transparent text-zinc-500 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900'
          }`}
        >
          <Eye className="w-4 h-4 stroke-[2.4]" />
          <span>Tap to Reveal</span>
          <span
            className={`px-2 py-0.5 rounded-full text-[11px] font-black tabular-nums ${
              activeTab === 'reveal'
                ? 'bg-emerald-500 text-white'
                : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            {activeCategory.notes.length}
          </span>
          {revealStats.total > 0 && revealStats.revealed === revealStats.total && (
            <Check className="w-3.5 h-3.5 text-emerald-500 stroke-[3]" />
          )}
        </button>
      </div>

      {activeTab === 'notes' ? (
        <motion.div
          key={`notes-${activeCategory.id}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16 }}
          className="space-y-3"
        >
          {/* Search & Class Filter */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            {hasClassLevels && (
              <div className="inline-flex p-1 rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] self-start">
                {(['all', 11, 12] as const).map((lvl) => (
                  <button
                    key={String(lvl)}
                    type="button"
                    onClick={() => setClassFilter(lvl)}
                    className={`px-3 py-1 rounded-xl text-xs font-black cursor-pointer transition-all ${
                      classFilter === lvl
                        ? 'bg-sky-600 text-white'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                    }`}
                  >
                    {lvl === 'all' ? 'All' : `Class ${lvl}`}
                  </button>
                ))}
              </div>
            )}

            <div className="relative flex-1 sm:max-w-xs ml-auto w-full">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search facts, reagents, years..."
                className="w-full pl-9 pr-3 py-2 rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] text-xs font-semibold text-zinc-800 dark:text-zinc-100 focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>

          {activeCategory.displayMode === 'table' ? (
            <div className="rounded-2xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b-2 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70">
                      <th className="px-3 py-2.5 sm:px-4 sm:py-3 text-[11px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 border-r border-zinc-200/70 dark:border-zinc-800/80">
                        {activeCategory.tableHeaders?.[0] ?? 'Item'}
                      </th>
                      <th className="px-3 py-2.5 sm:px-4 sm:py-3 text-[11px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 border-r border-zinc-200/70 dark:border-zinc-800/80">
                        {activeCategory.tableHeaders?.[1] ?? 'Detail'}
                      </th>
                      <th className="px-3 py-2.5 sm:px-4 sm:py-3 text-[11px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
                        {activeCategory.tableHeaders?.[2] ?? 'NCERT Ref'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200/80 dark:divide-zinc-800">
                    {filteredNotes.map((item, idx) => {
                      const showSubtitle =
                        Boolean(item.subtitle) &&
                        item.subtitle!.trim().toLowerCase() !== item.chapterRef.trim().toLowerCase();
                      const segments = item.detail.includes(';')
                        ? item.detail
                            .split(/\s*;\s*/)
                            .map((s) => s.trim())
                            .filter(Boolean)
                        : [];

                      return (
                        <tr
                          key={item.id}
                          className={
                            item.isException
                              ? 'bg-rose-50/40 dark:bg-rose-950/15'
                              : idx % 2 === 1
                              ? 'bg-zinc-50/60 dark:bg-zinc-900/30'
                              : 'bg-white dark:bg-transparent'
                          }
                        >
                          <td className="px-3 py-2.5 sm:px-4 sm:py-3 align-top min-w-[145px] max-w-[220px] border-r border-zinc-200/60 dark:border-zinc-800/70 break-words">
                            <div className="text-sm font-black text-zinc-900 dark:text-zinc-50 leading-snug">
                              {item.title}
                            </div>
                            {showSubtitle && (
                              <div
                                className={`text-xs font-bold mt-1 leading-snug ${
                                  item.isException
                                    ? 'text-rose-600 dark:text-rose-400'
                                    : 'text-sky-600 dark:text-sky-400'
                                }`}
                              >
                                {item.subtitle}
                              </div>
                            )}
                          </td>
                          <td className="px-3 py-2.5 sm:px-4 sm:py-3 align-top min-w-[230px] border-r border-zinc-200/60 dark:border-zinc-800/70 break-words">
                            {segments.length >= 2 ? (
                              <div className="space-y-1.5">
                                {segments.map((seg, sIdx) => {
                                  const colonIdx = seg.indexOf(':');
                                  const hasLabel = colonIdx > 0 && colonIdx <= 42;
                                  const label = hasLabel ? seg.slice(0, colonIdx).trim() : null;
                                  const body = hasLabel ? seg.slice(colonIdx + 1).trim() : seg;

                                  return (
                                    <div
                                      key={sIdx}
                                      className="rounded-xl border border-zinc-200/80 dark:border-zinc-700/70 bg-zinc-50/80 dark:bg-zinc-900/60 px-2.5 py-1.5 text-xs sm:text-[13px] leading-snug"
                                    >
                                      {label ? (
                                        <>
                                          <span className="font-black text-emerald-700 dark:text-emerald-400 mr-1">
                                            {label}:
                                          </span>
                                          <span className="font-semibold text-zinc-800 dark:text-zinc-100">
                                            {body}
                                          </span>
                                        </>
                                      ) : (
                                        <span className="font-semibold text-zinc-800 dark:text-zinc-100">
                                          {seg}
                                        </span>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            ) : (
                              <div className="text-sm font-semibold text-zinc-800 dark:text-zinc-100 leading-snug">
                                {item.detail}
                              </div>
                            )}
                            {item.extra && (
                              <div className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mt-1.5 rounded-lg bg-zinc-100/80 dark:bg-zinc-900/60 px-2.5 py-1.5 border border-zinc-200/60 dark:border-zinc-800 leading-snug">
                                {item.extra}
                              </div>
                            )}
                          </td>
                          <td className="px-3 py-2.5 sm:px-4 sm:py-3 align-top">
                            <span className="inline-block px-2 py-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-[10.5px] font-extrabold text-zinc-500 dark:text-zinc-400 whitespace-normal max-w-[140px] leading-snug">
                              {item.chapterRef}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredNotes.map((item) => (
                <div
                  key={item.id}
                  className={`rounded-2xl border-2 border-b-[4px] p-4 bg-white dark:bg-[#15161F] space-y-1.5 ${
                    item.isException
                      ? 'border-rose-200 dark:border-rose-900/70'
                      : 'border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm sm:text-base font-black text-zinc-900 dark:text-zinc-50">
                        {item.title}
                      </h3>
                      {item.subtitle && (
                        <p className="text-xs font-bold text-sky-600 dark:text-sky-400 mt-0.5">
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                    <span className="px-2.5 py-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-[10.5px] font-extrabold text-zinc-500 dark:text-zinc-400 shrink-0">
                      {item.chapterRef}
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100 leading-relaxed">
                    {item.detail}
                  </p>

                  {item.extra && (
                    <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-900/60 rounded-xl px-3 py-2 border border-zinc-200/70 dark:border-zinc-800">
                      {item.extra}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </motion.div>
      ) : (
        <motion.div
          key={`reveal-${activeCategory.id}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16 }}
          className="space-y-3"
        >
          {/* Tap to Reveal Toolbar */}
          <div className="rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold text-zinc-400 dark:text-zinc-500">
                {activeCategory.title} · Active Recall
              </p>
              <h2 className="text-base font-black text-zinc-900 dark:text-zinc-50 tabular-nums">
                Revealed: {revealStats.revealed} / {revealStats.total}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleRevealAll}
                className="px-3 py-1.5 rounded-xl border-2 border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-xs font-extrabold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Reveal All</span>
              </button>
              <button
                type="button"
                onClick={handleHideAll}
                className="px-3 py-1.5 rounded-xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-extrabold text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <EyeOff className="w-3.5 h-3.5" />
                <span>Hide All</span>
              </button>
              {revealStats.revealed > 0 && (
                <button
                  type="button"
                  onClick={handleResetRevealed}
                  className="px-3 py-1.5 rounded-xl border-2 border-zinc-200 dark:border-zinc-700 text-xs font-extrabold text-zinc-600 dark:text-zinc-300 hover:text-rose-600 hover:border-rose-300 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Search & Class Filter */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            {hasClassLevels && (
              <div className="inline-flex p-1 rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] self-start">
                {(['all', 11, 12] as const).map((lvl) => (
                  <button
                    key={String(lvl)}
                    type="button"
                    onClick={() => setClassFilter(lvl)}
                    className={`px-3 py-1 rounded-xl text-xs font-black cursor-pointer transition-all ${
                      classFilter === lvl
                        ? 'bg-emerald-600 text-white'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                    }`}
                  >
                    {lvl === 'all' ? 'All' : `Class ${lvl}`}
                  </button>
                ))}
              </div>
            )}

            <div className="relative flex-1 sm:max-w-xs ml-auto w-full">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cards to recall..."
                className="w-full pl-9 pr-3 py-2 rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] text-xs font-semibold text-zinc-800 dark:text-zinc-100 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {activeCategory.displayMode === 'table' ? (
            <div className="rounded-2xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b-2 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70">
                      <th className="px-3 py-2.5 sm:px-4 sm:py-3 text-[11px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 border-r border-zinc-200/70 dark:border-zinc-800/80">
                        {activeCategory.tableHeaders?.[0] ?? 'Item'}
                      </th>
                      <th className="px-3 py-2.5 sm:px-4 sm:py-3 text-[11px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 border-r border-zinc-200/70 dark:border-zinc-800/80">
                        {activeCategory.tableHeaders?.[1] ?? 'Detail'} (Tap to Reveal)
                      </th>
                      <th className="px-3 py-2.5 sm:px-4 sm:py-3 text-[11px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
                        {activeCategory.tableHeaders?.[2] ?? 'NCERT Ref'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200/80 dark:divide-zinc-800">
                    {filteredNotes.map((item, idx) => {
                      const isRevealed = Boolean(progress.revealed[item.id]);
                      const showSubtitle =
                        Boolean(item.subtitle) &&
                        item.subtitle!.trim().toLowerCase() !== item.chapterRef.trim().toLowerCase();

                      return (
                        <tr
                          key={item.id}
                          className={
                            item.isException
                              ? 'bg-rose-50/40 dark:bg-rose-950/15'
                              : idx % 2 === 1
                              ? 'bg-zinc-50/60 dark:bg-zinc-900/30'
                              : 'bg-white dark:bg-transparent'
                          }
                        >
                          <td className="px-3 py-2.5 sm:px-4 sm:py-3 align-top min-w-[145px] max-w-[220px] border-r border-zinc-200/60 dark:border-zinc-800/70 break-words">
                            <div className="text-sm font-black text-zinc-900 dark:text-zinc-50 leading-snug">
                              {item.title}
                            </div>
                            {showSubtitle && (
                              <div
                                className={`text-xs font-bold mt-1 leading-snug ${
                                  item.isException
                                    ? 'text-rose-600 dark:text-rose-400'
                                    : 'text-sky-600 dark:text-sky-400'
                                }`}
                              >
                                {item.subtitle}
                              </div>
                            )}
                          </td>
                          <td className="px-3 py-2.5 sm:px-4 sm:py-3 align-top min-w-[230px] border-r border-zinc-200/60 dark:border-zinc-800/70 break-words">
                            {isRevealed ? (
                              <div className="space-y-2">
                                {renderDetailContent(item)}
                                <button
                                  type="button"
                                  onClick={() => handleToggleReveal(item.id)}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10.5px] font-extrabold text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                                >
                                  <EyeOff className="w-3 h-3" />
                                  <span>Hide</span>
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleToggleReveal(item.id)}
                                className="w-full py-3 px-3 rounded-xl border-2 border-dashed border-emerald-300 dark:border-emerald-700/80 bg-emerald-50/60 dark:bg-emerald-950/25 hover:bg-emerald-100/70 dark:hover:bg-emerald-950/45 text-emerald-700 dark:text-emerald-300 text-xs font-black flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>Tap to Reveal Answer</span>
                              </button>
                            )}
                          </td>
                          <td className="px-3 py-2.5 sm:px-4 sm:py-3 align-top">
                            <span className="inline-block px-2 py-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-[10.5px] font-extrabold text-zinc-500 dark:text-zinc-400 whitespace-normal max-w-[140px] leading-snug">
                              {item.chapterRef}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredNotes.map((item) => {
                const isRevealed = Boolean(progress.revealed[item.id]);

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border-2 border-b-[4px] p-4 bg-white dark:bg-[#15161F] space-y-2.5 ${
                      item.isException
                        ? 'border-rose-200 dark:border-rose-900/70'
                        : isRevealed
                        ? 'border-emerald-300 dark:border-emerald-800/80'
                        : 'border-zinc-200 dark:border-zinc-800'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm sm:text-base font-black text-zinc-900 dark:text-zinc-50">
                          {item.title}
                        </h3>
                        {item.subtitle && (
                          <p className="text-xs font-bold text-sky-600 dark:text-sky-400 mt-0.5">
                            {item.subtitle}
                          </p>
                        )}
                      </div>
                      <span className="px-2.5 py-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-[10.5px] font-extrabold text-zinc-500 dark:text-zinc-400 shrink-0">
                        {item.chapterRef}
                      </span>
                    </div>

                    {isRevealed ? (
                      <div className="space-y-2 pt-0.5">
                        {renderDetailContent(item)}
                        <button
                          type="button"
                          onClick={() => handleToggleReveal(item.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-[11px] font-extrabold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 cursor-pointer"
                        >
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Tap to Hide</span>
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleToggleReveal(item.id)}
                        className="w-full py-3.5 px-4 rounded-xl border-2 border-dashed border-emerald-300 dark:border-emerald-700/80 bg-emerald-50/60 dark:bg-emerald-950/25 hover:bg-emerald-100/70 dark:hover:bg-emerald-950/45 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm font-black flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <Eye className="w-4 h-4" />
                        <span>Tap to Reveal Answer</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};
