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
import { TextbookText } from './TextbookText';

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
                className="rounded-2xl border-2 border-zinc-200/80 dark:border-zinc-700/70 bg-zinc-50/90 dark:bg-zinc-900/70 px-3 py-1.5 text-xs sm:text-[13px] leading-snug"
              >
                {label ? (
                  <>
                    <span className="font-black text-emerald-700 dark:text-emerald-400 mr-1.5">
                      {label}:
                    </span>
                    <span className="font-semibold text-zinc-800 dark:text-zinc-100">
                      <TextbookText text={body} inline />
                    </span>
                  </>
                ) : (
                  <span className="font-semibold text-zinc-800 dark:text-zinc-100">
                    <TextbookText text={seg} inline />
                  </span>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-sm font-semibold text-zinc-800 dark:text-zinc-100 leading-snug">
          <TextbookText text={item.detail} inline />
        </div>
      )}
      {item.extra && (
        <div className="text-xs font-semibold text-amber-900 dark:text-amber-200 mt-2 rounded-xl bg-amber-50/90 dark:bg-amber-950/30 px-2.5 py-1.5 border-2 border-dashed border-amber-300/80 dark:border-amber-700/60 leading-snug">
          <TextbookText text={item.extra} inline />
        </div>
      )}
    </>
  );
}

const ACCENT_STYLES: Record<
  CruxCategory['accent'],
  { pill: string; border: string; bar: string; iconBg: string; cardTint: string }
> = {
  emerald: {
    pill: 'bg-emerald-500 text-white border-b-[2px] border-emerald-700',
    border: 'hover:border-emerald-400 dark:hover:border-emerald-500 hover:border-b-emerald-500',
    bar: 'bg-emerald-500',
    iconBg: 'bg-emerald-100 text-emerald-600 border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700',
    cardTint: 'from-emerald-50/70 via-white to-white dark:from-emerald-950/25 dark:via-[#15161F] dark:to-[#15161F]',
  },
  sky: {
    pill: 'bg-sky-500 text-white border-b-[2px] border-sky-700',
    border: 'hover:border-sky-400 dark:hover:border-sky-500 hover:border-b-sky-500',
    bar: 'bg-sky-500',
    iconBg: 'bg-sky-100 text-sky-600 border-sky-300 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-700',
    cardTint: 'from-sky-50/70 via-white to-white dark:from-sky-950/25 dark:via-[#15161F] dark:to-[#15161F]',
  },
  amber: {
    pill: 'bg-amber-400 text-amber-950 border-b-[2px] border-amber-600',
    border: 'hover:border-amber-400 dark:hover:border-amber-500 hover:border-b-amber-500',
    bar: 'bg-amber-400',
    iconBg: 'bg-amber-100 text-amber-600 border-amber-300 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-700',
    cardTint: 'from-amber-50/80 via-white to-white dark:from-amber-950/25 dark:via-[#15161F] dark:to-[#15161F]',
  },
  rose: {
    pill: 'bg-rose-500 text-white border-b-[2px] border-rose-700',
    border: 'hover:border-rose-400 dark:hover:border-rose-500 hover:border-b-rose-500',
    bar: 'bg-rose-500',
    iconBg: 'bg-rose-100 text-rose-600 border-rose-300 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-700',
    cardTint: 'from-rose-50/70 via-white to-white dark:from-rose-950/25 dark:via-[#15161F] dark:to-[#15161F]',
  },
  violet: {
    pill: 'bg-violet-600 text-white border-b-[2px] border-violet-800',
    border: 'hover:border-violet-400 dark:hover:border-violet-500 hover:border-b-violet-500',
    bar: 'bg-violet-500',
    iconBg: 'bg-violet-100 text-violet-600 border-violet-300 dark:bg-violet-950/70 dark:text-violet-300 dark:border-violet-700',
    cardTint: 'from-violet-50/70 via-white to-white dark:from-violet-950/25 dark:via-[#15161F] dark:to-[#15161F]',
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

    const overallPct = totalNotes > 0 ? Math.round((totalRevealed / totalNotes) * 100) : 0;

    const renderCard = (cat: CruxCategory) => {
      const st = ACCENT_STYLES[cat.accent];
      const revealed = cat.notes.filter((n) => progress.revealed[n.id]).length;
      const pct = cat.notes.length > 0 ? Math.round((revealed / cat.notes.length) * 100) : 0;
      const isDone = cat.notes.length > 0 && revealed === cat.notes.length;

      return (
        <motion.button
          key={cat.id}
          type="button"
          whileTap={{ scale: 0.985, y: 2 }}
          transition={{ duration: 0.12 }}
          onClick={() => {
            setSelectedId(cat.id);
            setActiveTab('notes');
            setSearchQuery('');
            setClassFilter('all');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`group text-left rounded-3xl border-2 border-b-[6px] border-zinc-200 dark:border-zinc-800 ${st.border} bg-gradient-to-br ${st.cardTint} p-4 transition-colors active:border-b-[3px] cursor-pointer flex flex-col justify-between gap-3 relative overflow-hidden`}
        >
          {/* Subtle doodle circle sticker */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-5 -right-5 w-16 h-16 rounded-full border-2 border-dashed border-zinc-300/60 dark:border-zinc-700/50"
          />

          <div className="space-y-2.5 relative">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className={`w-8 h-8 rounded-2xl border-2 border-b-[3px] flex items-center justify-center shrink-0 ${st.iconBg}`}>
                  {cat.subject === 'biology' ? (
                    <Microscope className="w-4 h-4 stroke-[2.5]" />
                  ) : (
                    <FlaskConical className="w-4 h-4 stroke-[2.5]" />
                  )}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${st.pill}`}>
                  {cat.subject === 'biology' ? 'Biology' : 'Chemistry'}
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800/90 border border-zinc-200 dark:border-zinc-700 text-[10.5px] font-black text-zinc-600 dark:text-zinc-300 tabular-nums shrink-0">
                {cat.notes.length} Facts
              </span>
            </div>

            <div>
              <h3 className="text-base font-black text-zinc-900 dark:text-zinc-50 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors leading-snug">
                {cat.title}
              </h3>
              <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mt-0.5 leading-snug">
                {cat.description}
              </p>
            </div>
          </div>

          <div className="space-y-1.5 pt-1 relative">
            <div className="flex items-center justify-between text-[11px] font-black tabular-nums">
              <span className="text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                {isDone && <Check className="w-3.5 h-3.5 text-emerald-500 stroke-[3]" />}
                <span>{isDone ? 'Mastered!' : `Revealed: ${revealed}/${cat.notes.length}`}</span>
              </span>
              <span className="text-emerald-600 dark:text-emerald-400">{pct}%</span>
            </div>
            <div className="h-3 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden p-0.5">
              <div
                className={`h-full rounded-full ${st.bar} transition-all duration-300 relative overflow-hidden`}
                style={{ width: `${pct > 0 ? Math.max(6, pct) : 0}%` }}
              >
                <span className="block h-1 w-full bg-white/35 rounded-full" />
              </div>
            </div>
          </div>
        </motion.button>
      );
    };

    return (
      <div className="space-y-5">
        {/* Duolingo / Doodle Hero */}
        <div className="relative overflow-hidden rounded-3xl border-2 border-b-[6px] border-violet-300 dark:border-violet-700/80 bg-gradient-to-br from-violet-100/80 via-white to-emerald-50 dark:from-violet-950/45 dark:via-[#15161F] dark:to-emerald-950/35 p-5 sm:p-6">
          {/* Playful doodle circles */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 w-28 h-28 rounded-full border-4 border-dashed border-violet-300/60 dark:border-violet-700/40"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-24 -bottom-10 w-24 h-24 rounded-full border-4 border-dashed border-emerald-300/50 dark:border-emerald-700/35"
          />

          <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-600 border-b-[3px] border-violet-800 text-white text-[11px] font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Doodle Revision · Tap to Reveal</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
                NCERT Crux
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-300 max-w-2xl leading-snug">
                Shapes &amp; Sizes, Scientists, Years, Examples, Inorganic Trends &amp; Exceptions, and Named Organic Reactions — crisp notes + instant active-recall flip cards.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
              <div className="px-3.5 py-2 rounded-2xl border-2 border-b-[4px] border-violet-300 dark:border-violet-700 bg-white dark:bg-[#191B26] text-center min-w-[74px]">
                <div className="text-lg font-black tabular-nums text-violet-600 dark:text-violet-400">
                  {totalNotes}
                </div>
                <div className="text-[10px] font-black uppercase tracking-wider text-zinc-500">
                  Facts
                </div>
              </div>
              <div className="px-3.5 py-2 rounded-2xl border-2 border-b-[4px] border-emerald-300 dark:border-emerald-700 bg-white dark:bg-[#191B26] text-center min-w-[82px]">
                <div className="text-lg font-black tabular-nums text-emerald-600 dark:text-emerald-400">
                  {totalRevealed}/{totalNotes}
                </div>
                <div className="text-[10px] font-black uppercase tracking-wider text-zinc-500">
                  Revealed
                </div>
              </div>
              <div className="px-3.5 py-2 rounded-2xl border-2 border-b-[4px] border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 text-center min-w-[66px]">
                <div className="text-lg font-black tabular-nums text-amber-600 dark:text-amber-300">
                  {overallPct}%
                </div>
                <div className="text-[10px] font-black uppercase tracking-wider text-amber-700/80 dark:text-amber-300/80">
                  Done
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Biology Section */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 px-1">
            <span className="w-6 h-6 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 flex items-center justify-center">
              <Microscope className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            </span>
            <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-zinc-700 dark:text-zinc-200">
              Biology NCERT Crux ({bioCats.length} {bioCats.length === 1 ? 'Module' : 'Modules'})
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {bioCats.map(renderCard)}
          </div>
        </div>

        {/* Chemistry Section */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 px-1">
            <span className="w-6 h-6 rounded-lg bg-sky-100 dark:bg-sky-950/60 border border-sky-300 dark:border-sky-700 flex items-center justify-center">
              <FlaskConical className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
            </span>
            <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-zinc-700 dark:text-zinc-200">
              Chemistry NCERT Crux ({chemCats.length} {chemCats.length === 1 ? 'Module' : 'Modules'})
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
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
            <div className="rounded-3xl border-2 border-b-[6px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] overflow-hidden">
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

                      return (
                        <tr
                          key={item.id}
                          className={
                            item.isException
                              ? 'bg-rose-50/45 dark:bg-rose-950/15'
                              : idx % 2 === 1
                              ? 'bg-zinc-50/60 dark:bg-zinc-900/30'
                              : 'bg-white dark:bg-transparent'
                          }
                        >
                          <td className="px-3 py-2.5 sm:px-4 sm:py-3 align-top min-w-[145px] max-w-[220px] border-r border-zinc-200/60 dark:border-zinc-800/70 break-words">
                            <div className="text-sm font-black text-zinc-900 dark:text-zinc-50 leading-snug">
                              <TextbookText text={item.title} inline />
                            </div>
                            {showSubtitle && (
                              <div
                                className={`text-xs font-bold mt-1 leading-snug ${
                                  item.isException
                                    ? 'text-rose-600 dark:text-rose-400'
                                    : 'text-sky-600 dark:text-sky-400'
                                }`}
                              >
                                <TextbookText text={item.subtitle!} inline />
                              </div>
                            )}
                          </td>
                          <td className="px-3 py-2.5 sm:px-4 sm:py-3 align-top min-w-[230px] border-r border-zinc-200/60 dark:border-zinc-800/70 break-words">
                            {renderDetailContent(item)}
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
            <div className="space-y-3">
              {filteredNotes.map((item) => (
                <div
                  key={item.id}
                  className={`rounded-3xl border-2 border-b-[5px] p-4 bg-white dark:bg-[#15161F] space-y-2 ${
                    item.isException
                      ? 'border-rose-300 dark:border-rose-900/70'
                      : 'border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm sm:text-base font-black text-zinc-900 dark:text-zinc-50 leading-snug">
                        <TextbookText text={item.title} inline />
                      </h3>
                      {item.subtitle && (
                        <p className="text-xs font-bold text-sky-600 dark:text-sky-400 mt-0.5">
                          <TextbookText text={item.subtitle} inline />
                        </p>
                      )}
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-[10.5px] font-extrabold text-zinc-500 dark:text-zinc-400 shrink-0">
                      {item.chapterRef}
                    </span>
                  </div>

                  {renderDetailContent(item)}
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
          {/* Duolingo-style Tap to Reveal Toolbar with Progress Bar */}
          {(() => {
            const rPct =
              revealStats.total > 0
                ? Math.round((revealStats.revealed / revealStats.total) * 100)
                : 0;
            const allDone = revealStats.total > 0 && revealStats.revealed === revealStats.total;
            return (
              <div className="rounded-3xl border-2 border-b-[5px] border-emerald-200 dark:border-emerald-800/80 bg-gradient-to-br from-emerald-50/80 via-white to-sky-50/50 dark:from-emerald-950/30 dark:via-[#15161F] dark:to-sky-950/20 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      {activeCategory.shortTitle} · Active Recall
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-50 tabular-nums">
                        {revealStats.revealed} / {revealStats.total} Revealed
                      </h2>
                      {allDone && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400 border-b-[2px] border-amber-600 text-amber-950 text-[10px] font-black uppercase tracking-wider">
                          <Check className="w-3 h-3 stroke-[3]" />
                          <span>All Mastered!</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleRevealAll}
                      className="px-3 py-1.5 rounded-2xl border-2 border-b-[4px] border-emerald-600 bg-emerald-500 hover:bg-emerald-400 text-xs font-black text-white inline-flex items-center gap-1.5 cursor-pointer active:translate-y-[2px] active:border-b-2 transition-transform"
                    >
                      <Eye className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>Reveal All</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleHideAll}
                      className="px-3 py-1.5 rounded-2xl border-2 border-b-[4px] border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-black text-zinc-700 dark:text-zinc-200 hover:border-sky-400 inline-flex items-center gap-1.5 cursor-pointer active:translate-y-[2px] active:border-b-2 transition-transform"
                    >
                      <EyeOff className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>Hide All</span>
                    </button>
                    {revealStats.revealed > 0 && (
                      <button
                        type="button"
                        onClick={handleResetRevealed}
                        className="px-3 py-1.5 rounded-2xl border-2 border-b-[4px] border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-black text-zinc-600 dark:text-zinc-300 hover:text-rose-600 hover:border-rose-400 inline-flex items-center gap-1.5 cursor-pointer active:translate-y-[2px] active:border-b-2 transition-transform"
                      >
                        <RotateCcw className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Glossy Duolingo Progress Bar */}
                <div className="h-3.5 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800 p-0.5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-300 ease-out"
                    style={{ width: `${rPct > 0 ? Math.max(5, rPct) : 0}%` }}
                  >
                    <span className="block h-1 w-full bg-white/35 rounded-full" />
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Search & Class Filter */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            {hasClassLevels && (
              <div className="inline-flex p-1 rounded-2xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] self-start">
                {(['all', 11, 12] as const).map((lvl) => (
                  <button
                    key={String(lvl)}
                    type="button"
                    onClick={() => setClassFilter(lvl)}
                    className={`px-3 py-1 rounded-xl text-xs font-black cursor-pointer transition-all ${
                      classFilter === lvl
                        ? 'bg-emerald-600 text-white shadow-xs'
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
            <div className="rounded-3xl border-2 border-b-[6px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] overflow-hidden">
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
                              ? 'bg-rose-50/45 dark:bg-rose-950/15'
                              : idx % 2 === 1
                              ? 'bg-zinc-50/60 dark:bg-zinc-900/30'
                              : 'bg-white dark:bg-transparent'
                          }
                        >
                          <td className="px-3 py-2.5 sm:px-4 sm:py-3 align-top min-w-[145px] max-w-[220px] border-r border-zinc-200/60 dark:border-zinc-800/70 break-words">
                            <div className="text-sm font-black text-zinc-900 dark:text-zinc-50 leading-snug">
                              <TextbookText text={item.title} inline />
                            </div>
                            {showSubtitle && (
                              <div
                                className={`text-xs font-bold mt-1 leading-snug ${
                                  item.isException
                                    ? 'text-rose-600 dark:text-rose-400'
                                    : 'text-sky-600 dark:text-sky-400'
                                }`}
                              >
                                <TextbookText text={item.subtitle!} inline />
                              </div>
                            )}
                          </td>
                          <td className="px-3 py-2.5 sm:px-4 sm:py-3 align-top min-w-[230px] border-r border-zinc-200/60 dark:border-zinc-800/70 break-words">
                            {isRevealed ? (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.96, y: 3 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                                className="space-y-2 rounded-2xl border-2 border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/40 dark:bg-emerald-950/20 p-2.5"
                              >
                                {renderDetailContent(item)}
                                <div className="flex items-center justify-between pt-0.5">
                                  <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                                    <Check className="w-3 h-3 stroke-[3]" />
                                    <span>Revealed</span>
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleToggleReveal(item.id)}
                                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white/80 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-[10.5px] font-extrabold text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
                                  >
                                    <EyeOff className="w-3 h-3" />
                                    <span>Hide</span>
                                  </button>
                                </div>
                              </motion.div>
                            ) : (
                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.97, y: 2 }}
                                onClick={() => handleToggleReveal(item.id)}
                                className="w-full py-3.5 px-3 rounded-2xl border-2 border-b-[4px] border-dashed border-emerald-400 dark:border-emerald-600 bg-gradient-to-br from-emerald-50 via-white to-sky-50/60 dark:from-emerald-950/35 dark:via-[#171A24] dark:to-sky-950/20 hover:border-emerald-500 text-emerald-700 dark:text-emerald-300 text-xs font-black flex items-center justify-center gap-2 transition-colors cursor-pointer"
                              >
                                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                                <span>Tap to Reveal</span>
                              </motion.button>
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
            <div className="space-y-3">
              {filteredNotes.map((item) => {
                const isRevealed = Boolean(progress.revealed[item.id]);

                return (
                  <div
                    key={item.id}
                    className={`rounded-3xl border-2 border-b-[5px] p-4 bg-white dark:bg-[#15161F] space-y-2.5 transition-colors ${
                      item.isException
                        ? 'border-rose-300 dark:border-rose-900/70'
                        : isRevealed
                        ? 'border-emerald-400 dark:border-emerald-700/80'
                        : 'border-zinc-200 dark:border-zinc-800'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm sm:text-base font-black text-zinc-900 dark:text-zinc-50 leading-snug">
                          <TextbookText text={item.title} inline />
                        </h3>
                        {item.subtitle && (
                          <p className="text-xs font-bold text-sky-600 dark:text-sky-400 mt-0.5">
                            <TextbookText text={item.subtitle} inline />
                          </p>
                        )}
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-[10.5px] font-extrabold text-zinc-500 dark:text-zinc-400 shrink-0">
                        {item.chapterRef}
                      </span>
                    </div>

                    {isRevealed ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.97, y: 4 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-2 rounded-2xl border-2 border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/40 dark:bg-emerald-950/20 p-3"
                      >
                        {renderDetailContent(item)}
                        <div className="flex items-center justify-between pt-0.5">
                          <span className="inline-flex items-center gap-1 text-[10.5px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                            <span>Revealed</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleToggleReveal(item.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-700 text-[11px] font-black text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                          >
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>Hide</span>
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.98, y: 2 }}
                        onClick={() => handleToggleReveal(item.id)}
                        className="w-full py-4 px-4 rounded-2xl border-2 border-b-[5px] border-dashed border-emerald-400 dark:border-emerald-600 bg-gradient-to-br from-emerald-50 via-white to-amber-50/50 dark:from-emerald-950/35 dark:via-[#171A24] dark:to-amber-950/15 hover:border-emerald-500 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm font-black flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4 text-amber-500" />
                        <span>Tap to Reveal Answer</span>
                      </motion.button>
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
