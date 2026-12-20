import React, {
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Atom,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Download,
  Eye,
  EyeOff,
  HelpCircle,
  RefreshCw,
  RotateCcw,
  Search,
  Shuffle,
  SlidersHorizontal,
  Table2,
  X,
} from 'lucide-react';
import {
  FAJANS_RULE_CHAIN,
  INORGANIC_EXCEPTION_COUNT,
  INORGANIC_SECTION_COUNTS,
  INORGANIC_SECTIONS,
  INORGANIC_VAULT_ENTRIES,
  INORGANIC_VAULT_PDF_URL,
  OXOACID_GALLERY_CARDS,
  P_BLOCK_MP_BP_MATRIX,
  type InorganicSectionId,
  type InorganicVaultEntry,
} from '../data/inorganicVaultData';
import { OxoacidDiagram } from './OxoacidStructures';

type SlotStatus = 'mastered' | 'revise';
type FlowStep = 'read' | 'recall' | 'quiz';
type TagFilter = 'all' | 'exceptions' | 'ncert';
type StatusFilter = 'all' | 'unmastered' | 'revise' | 'mastered';
type OxoFamilyFilter = 'all' | 'Nitrogen' | 'Phosphorus' | 'Sulphur' | 'Halogens';

interface PersistedInorganicState {
  slotStatus: Record<string, SlotStatus>;
  lastEntryId?: string;
}

const STORAGE_KEY = 'ncert_inorganic_vault_progress_v1';
const INITIAL_READ_BATCH = 20;
const READ_BATCH_STEP = 24;

const SECTION_MAP = Object.fromEntries(
  INORGANIC_SECTIONS.map((s) => [s.id, s])
) as Record<InorganicSectionId, (typeof INORGANIC_SECTIONS)[number]>;

const ENTRY_SEARCH_INDEX = new Map<string, string>(
  INORGANIC_VAULT_ENTRIES.map((entry) => [
    entry.id,
    [
      entry.property,
      entry.trend,
      entry.reason,
      entry.subsection ?? '',
      entry.formula ?? '',
      entry.swapNote ?? '',
      SECTION_MAP[entry.section].title,
    ]
      .join(' ')
      .toLowerCase(),
  ])
);

function loadProgress(): PersistedInorganicState {
  if (typeof window === 'undefined') return { slotStatus: {} };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { slotStatus: {} };
    const parsed = JSON.parse(raw) as Partial<PersistedInorganicState>;
    return {
      slotStatus:
        parsed.slotStatus && typeof parsed.slotStatus === 'object' ? parsed.slotStatus : {},
      lastEntryId: typeof parsed.lastEntryId === 'string' ? parsed.lastEntryId : undefined,
    };
  } catch {
    return { slotStatus: {} };
  }
}

function saveProgress(state: PersistedInorganicState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

interface ParsedTrendPiece {
  text: string;
  kind: 'highlight' | 'operator' | 'text';
}

interface CachedTrendParse {
  pieces: ParsedTrendPiece[];
  hasExplicitHighlights: boolean;
}

const TREND_PARSE_CACHE = new Map<string, CachedTrendParse>();
const OPERATOR_SPLIT_RE = /(\s+(?:<|>|≪|≈|→|·)\s+)/g;
const OPERATOR_ONLY_RE = /^\s*(?:<|>|≪|≈|→|·)\s*$/;

function isAsciiLetter(ch: string | undefined): boolean {
  if (!ch) return false;
  const code = ch.charCodeAt(0);
  return (code >= 65 && code <= 90) || (code >= 97 && code <= 122);
}

/**
 * Module-level cached tokenizer using longest-first literal matching
 * with ASCII letter boundary protection so short symbols like "N" or "S"
 * never falsely highlight inside "Ne" or "Si".
 */
function parseTrendCached(text: string, tokens?: string[]): CachedTrendParse {
  const cacheKey = tokens && tokens.length > 0 ? `${text}\u0000${tokens.join('\u0001')}` : text;
  const cached = TREND_PARSE_CACHE.get(cacheKey);
  if (cached) return cached;

  const runs: Array<{ text: string; highlighted: boolean }> = [];

  if (!tokens || tokens.length === 0) {
    runs.push({ text, highlighted: false });
  } else {
    const cleanTokens = Array.from(new Set(tokens.map((t) => t.trim()).filter(Boolean))).sort(
      (a, b) => b.length - a.length
    );

    if (cleanTokens.length === 0) {
      runs.push({ text, highlighted: false });
    } else {
      const ranges: Array<{ start: number; end: number }> = [];

      for (const token of cleanTokens) {
        const startsLetter = isAsciiLetter(token[0]);
        const endsLetter = isAsciiLetter(token[token.length - 1]);
        let searchFrom = 0;

        while (searchFrom < text.length) {
          const idx = text.indexOf(token, searchFrom);
          if (idx === -1) break;
          const end = idx + token.length;
          const prevChar = idx > 0 ? text[idx - 1] : undefined;
          const nextChar = end < text.length ? text[end] : undefined;

          const leftOk = !startsLetter || !isAsciiLetter(prevChar);
          const rightOk = !endsLetter || !isAsciiLetter(nextChar);
          const overlaps = ranges.some((r) => idx < r.end && end > r.start);

          if (leftOk && rightOk && !overlaps) {
            ranges.push({ start: idx, end });
          }
          searchFrom = idx + Math.max(1, token.length);
        }
      }

      if (ranges.length === 0) {
        runs.push({ text, highlighted: false });
      } else {
        ranges.sort((a, b) => a.start - b.start);
        let cursor = 0;
        for (const r of ranges) {
          if (r.start > cursor) {
            runs.push({ text: text.slice(cursor, r.start), highlighted: false });
          }
          runs.push({ text: text.slice(r.start, r.end), highlighted: true });
          cursor = r.end;
        }
        if (cursor < text.length) {
          runs.push({ text: text.slice(cursor), highlighted: false });
        }
      }
    }
  }

  const pieces: ParsedTrendPiece[] = [];
  let hasExplicitHighlights = false;

  for (const run of runs) {
    if (run.highlighted) {
      hasExplicitHighlights = true;
      pieces.push({ text: run.text, kind: 'highlight' });
      continue;
    }

    const parts = run.text.split(OPERATOR_SPLIT_RE);
    for (const part of parts) {
      if (!part) continue;
      if (OPERATOR_ONLY_RE.test(part)) {
        pieces.push({ text: part.trim(), kind: 'operator' });
      } else {
        const trimmed = part.trim();
        if (trimmed) pieces.push({ text: trimmed, kind: 'text' });
      }
    }
  }

  const result: CachedTrendParse = { pieces, hasExplicitHighlights };
  TREND_PARSE_CACHE.set(cacheKey, result);
  return result;
}

interface TrendVisualProps {
  trend: string;
  exceptionTokens?: string[];
  swapNote?: string;
  isException?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Memoized visual trend renderer backed by TREND_PARSE_CACHE so re-renders
 * perform zero string parsing or regex work.
 */
const TrendVisual: React.FC<TrendVisualProps> = React.memo(
  ({ trend, exceptionTokens, swapNote, isException, size = 'md' }) => {
    const parsed = parseTrendCached(trend, exceptionTokens);

    const textSizeClass =
      size === 'lg'
        ? 'text-lg sm:text-xl leading-relaxed'
        : size === 'sm'
        ? 'text-[13px] leading-snug'
        : 'text-[15px] sm:text-base leading-relaxed';

    const chipPadding =
      size === 'lg'
        ? 'px-2 py-0.5 rounded-md'
        : size === 'sm'
        ? 'px-1.5 py-0 rounded'
        : 'px-1.5 py-0.5 rounded-md';

    return (
      <div className="space-y-1.5">
        <div
          className={`font-mono font-medium flex flex-wrap items-center gap-x-1 gap-y-1 ${textSizeClass}`}
        >
          {parsed.pieces.map((piece, idx) => {
            if (piece.kind === 'highlight') {
              return (
                <span
                  key={idx}
                  className={`${chipPadding} inline-block border border-rose-300 dark:border-rose-700/80 bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200 font-bold`}
                >
                  {piece.text}
                </span>
              );
            }
            if (piece.kind === 'operator') {
              return (
                <span
                  key={idx}
                  className="px-0.5 text-slate-400 dark:text-slate-500 font-semibold select-none"
                >
                  {piece.text}
                </span>
              );
            }
            return (
              <span
                key={idx}
                className={
                  !parsed.hasExplicitHighlights && isException
                    ? 'text-rose-800 dark:text-rose-300 font-semibold'
                    : 'text-slate-900 dark:text-slate-100'
                }
              >
                {piece.text}
              </span>
            );
          })}
        </div>

        {swapNote && (
          <p className="text-[12px] text-rose-700 dark:text-rose-300 font-medium leading-snug">
            Swap: {swapNote}
          </p>
        )}
      </div>
    );
  }
);
TrendVisual.displayName = 'TrendVisual';

interface VaultReadCardProps {
  entry: InorganicVaultEntry;
  status: SlotStatus | undefined;
  diagramOpen: boolean;
  onMarkStatus: (entryId: string, next: SlotStatus) => void;
  onToggleDiagram: (entryId: string) => void;
}

/**
 * Memoized single-trend card with content-visibility so offscreen cards
 * skip layout/paint and status clicks only re-render the single toggled card.
 */
const VaultReadCard: React.FC<VaultReadCardProps> = React.memo(
  ({ entry, status, diagramOpen, onMarkStatus, onToggleDiagram }) => {
    return (
      <article
        className={`rounded-xl border p-4 flex flex-col justify-between gap-3 [content-visibility:auto] [contain-intrinsic-size:auto_152px] ${
          entry.isException
            ? 'border-rose-200 dark:border-rose-900/70 bg-white dark:bg-[#0E1519]'
            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1519]'
        }`}
      >
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[14px] font-semibold text-slate-900 dark:text-slate-100 leading-snug">
              {entry.property}
            </h3>
            <span className="text-[11px] font-medium whitespace-nowrap shrink-0 flex items-center gap-1.5">
              {entry.isException && (
                <span className="text-rose-700 dark:text-rose-400 font-bold">Exception</span>
              )}
              {entry.isNcertAddition && (
                <span className="text-teal-700 dark:text-teal-400 font-semibold">NCERT</span>
              )}
              {entry.isPeroxy && (
                <span className="text-amber-700 dark:text-amber-400 font-semibold">Peroxy</span>
              )}
            </span>
          </div>

          <TrendVisual
            trend={entry.trend}
            exceptionTokens={entry.exceptionTokens}
            swapNote={entry.swapNote}
            isException={entry.isException}
            size="md"
          />

          <p className="text-[12.5px] text-slate-600 dark:text-slate-400 leading-relaxed">
            {entry.reason}
          </p>

          {entry.structureKey && (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onToggleDiagram(entry.id)}
                className="text-[12px] font-medium text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1"
              >
                <Atom className="w-3.5 h-3.5" />
                <span>{diagramOpen ? 'Hide structure' : 'View structure'}</span>
              </button>
              {diagramOpen && (
                <div className="mt-2 p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40">
                  <OxoacidDiagram structureKey={entry.structureKey} compact />
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-[12px]">
          <span className="text-slate-400 dark:text-slate-500 tabular-nums">#{entry.order}</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onMarkStatus(entry.id, 'revise')}
              className={`font-medium transition-colors ${
                status === 'revise'
                  ? 'text-amber-700 dark:text-amber-400 font-bold'
                  : 'text-slate-500 dark:text-slate-400 hover:text-amber-700 dark:hover:text-amber-300'
              }`}
            >
              {status === 'revise' ? 'Marked revise' : 'Revise'}
            </button>
            <button
              type="button"
              onClick={() => onMarkStatus(entry.id, 'mastered')}
              className={`inline-flex items-center gap-1 font-medium transition-colors ${
                status === 'mastered'
                  ? 'text-teal-700 dark:text-teal-400 font-bold'
                  : 'text-slate-500 dark:text-slate-400 hover:text-teal-700 dark:hover:text-teal-300'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              <span>{status === 'mastered' ? 'Got it' : 'Mark got it'}</span>
            </button>
          </div>
        </div>
      </article>
    );
  }
);
VaultReadCard.displayName = 'VaultReadCard';

interface QuizQuestion {
  entry: InorganicVaultEntry;
  options: string[];
  correctAnswer: string;
}

function buildQuizQuestions(pool: InorganicVaultEntry[], count: number): QuizQuestion[] {
  const usable = pool.filter((e) => e.trend.trim().length > 0);
  if (usable.length < 4) return [];

  const chosen = shuffleArray(usable).slice(0, Math.min(count, usable.length));
  return chosen.map((entry) => {
    const sameSection = usable.filter(
      (o) => o.id !== entry.id && o.section === entry.section && o.trend !== entry.trend
    );
    const otherSection = usable.filter(
      (o) => o.id !== entry.id && o.section !== entry.section && o.trend !== entry.trend
    );
    const distractors: string[] = [];
    for (const candidate of [...shuffleArray(sameSection), ...shuffleArray(otherSection)]) {
      if (!distractors.includes(candidate.trend)) {
        distractors.push(candidate.trend);
      }
      if (distractors.length === 3) break;
    }
    const options = shuffleArray([entry.trend, ...distractors]);
    return {
      entry,
      options,
      correctAnswer: entry.trend,
    };
  });
}

const PBlockMpBpTable: React.FC<{ onClose: () => void }> = React.memo(({ onClose }) => (
  <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1519] overflow-hidden">
    <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
      <div>
        <h2 className="text-[14px] font-bold text-slate-900 dark:text-slate-100">
          p-Block Boiling & Melting Point Matrix
        </h2>
        <p className="text-[12px] text-slate-500 dark:text-slate-400">
          G13–14 decrease down the group · G15–18 increase down the group
        </p>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1"
        aria-label="Hide MP BP table"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[560px]">
        <thead>
          <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 text-[11.5px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <th className="px-4 py-2.5">Group</th>
            <th className="px-4 py-2.5">Boiling Point Order</th>
            <th className="px-4 py-2.5">Melting Point Order</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-[13px]">
          {P_BLOCK_MP_BP_MATRIX.map((row) => (
            <tr key={row.group} className="align-top">
              <td className="px-4 py-3 whitespace-nowrap">
                <div className="font-semibold text-slate-900 dark:text-slate-100">{row.group}</div>
                <div className="text-[11.5px] text-slate-500 dark:text-slate-400">
                  {row.elements}
                </div>
              </td>
              <td className="px-4 py-3">
                <TrendVisual
                  trend={row.bpOrder}
                  exceptionTokens={row.bpHighlightTokens}
                  swapNote={row.bpException ? row.bpNote : undefined}
                  isException={row.bpException}
                  size="sm"
                />
              </td>
              <td className="px-4 py-3">
                <TrendVisual
                  trend={row.mpOrder}
                  exceptionTokens={row.mpHighlightTokens}
                  swapNote={row.mpException ? row.mpNote : undefined}
                  isException={row.mpException}
                  size="sm"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
));
PBlockMpBpTable.displayName = 'PBlockMpBpTable';

export interface InorganicVaultViewProps {
  onNotify?: (msg: string) => void;
}

export const InorganicVaultView: React.FC<InorganicVaultViewProps> = ({ onNotify }) => {
  const [persisted, setPersisted] = useState<PersistedInorganicState>(() => loadProgress());
  const [flowStep, setFlowStep] = useState<FlowStep>('read');
  const [activeSection, setActiveSection] = useState<'all' | InorganicSectionId>('all');

  // Collapsible Filters panel state (closed by default for clean minimal UI)
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [tagFilter, setTagFilter] = useState<TagFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [reverseMode, setReverseMode] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [jumpInput, setJumpInput] = useState('');

  // Inline Read extras (on-demand so switching tabs never stalls painting 14 SVGs)
  const [showStructures, setShowStructures] = useState(false);
  const [showMpBpTable, setShowMpBpTable] = useState(false);
  const [oxoFamily, setOxoFamily] = useState<OxoFamilyFilter>('all');
  const [expandedDiagrams, setExpandedDiagrams] = useState<Record<string, boolean>>({});

  // Progressive Read batch rendering for instant initial mount on mobile
  const [visibleReadCount, setVisibleReadCount] = useState(INITIAL_READ_BATCH);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  // Recall (Step 2) state
  const [currentIdx, setCurrentIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Reset confirmation (no window.confirm)
  const [confirmReset, setConfirmReset] = useState(false);

  // Quiz (Step 3) state
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [quizDone, setQuizDone] = useState(false);

  // Avoid blocking initial mount or click paints with synchronous localStorage writes
  const didMountRef = useRef(false);
  const saveTimerRef = useRef<number | null>(null);
  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    if (saveTimerRef.current !== null) {
      window.clearTimeout(saveTimerRef.current);
    }
    saveTimerRef.current = window.setTimeout(() => {
      saveProgress(persisted);
      saveTimerRef.current = null;
    }, 0);
    return () => {
      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }
    };
  }, [persisted]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (tagFilter !== 'all') count += 1;
    if (statusFilter !== 'all') count += 1;
    if (searchQuery.trim().length > 0) count += 1;
    if (reverseMode) count += 1;
    if (shuffledOrder !== null) count += 1;
    return count;
  }, [tagFilter, statusFilter, searchQuery, reverseMode, shuffledOrder]);

  const { stats, sectionMasteredMap } = useMemo(() => {
    let mastered = 0;
    let revise = 0;
    const perSection: Record<InorganicSectionId, number> = {
      's-block': 0,
      periodicity: 0,
      'p-block': 0,
      'd-f-block': 0,
      oxoacids: 0,
      bonding: 0,
      coordination: 0,
      'high-yield': 0,
    };
    for (const entry of INORGANIC_VAULT_ENTRIES) {
      const s = persisted.slotStatus[entry.id];
      if (s === 'mastered') {
        mastered += 1;
        perSection[entry.section] += 1;
      } else if (s === 'revise') {
        revise += 1;
      }
    }
    return {
      stats: {
        total: INORGANIC_VAULT_ENTRIES.length,
        mastered,
        revise,
        pct: Math.round((mastered / INORGANIC_VAULT_ENTRIES.length) * 100),
      },
      sectionMasteredMap: perSection,
    };
  }, [persisted.slotStatus]);

  // Decouple filteredEntries from slotStatus whenever statusFilter === 'all'
  // so tapping "Got it" / "Revise" never recomputes the list or groups.
  const activeStatusMap = statusFilter === 'all' ? null : persisted.slotStatus;

  const filteredEntries = useMemo(() => {
    const q = deferredSearchQuery.trim().toLowerCase();
    const list = INORGANIC_VAULT_ENTRIES.filter((entry) => {
      if (activeSection !== 'all' && entry.section !== activeSection) return false;
      if (tagFilter === 'exceptions' && !entry.isException) return false;
      if (tagFilter === 'ncert' && !entry.isNcertAddition) return false;

      if (activeStatusMap) {
        const st = activeStatusMap[entry.id];
        if (statusFilter === 'mastered' && st !== 'mastered') return false;
        if (statusFilter === 'revise' && st !== 'revise') return false;
        if (statusFilter === 'unmastered' && st === 'mastered') return false;
      }

      if (q) {
        const hay = ENTRY_SEARCH_INDEX.get(entry.id) ?? '';
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (shuffledOrder) {
      const orderMap = new Map(shuffledOrder.map((id, idx) => [id, idx]));
      return [...list].sort((a, b) => (orderMap.get(a.id) ?? 9999) - (orderMap.get(b.id) ?? 9999));
    }
    return list;
  }, [activeSection, tagFilter, statusFilter, deferredSearchQuery, activeStatusMap, shuffledOrder]);

  // Reset visible batch size when view slice changes
  useEffect(() => {
    setCurrentIdx(0);
    setRevealed(false);
    setShowHint(false);
    setVisibleReadCount(INITIAL_READ_BATCH);
  }, [activeSection, tagFilter, statusFilter, deferredSearchQuery, shuffledOrder]);

  // Only slice what we actually mount in Read view (instant initial paint!)
  const visibleReadEntries = useMemo(() => {
    if (flowStep !== 'read') return [];
    if (filteredEntries.length <= visibleReadCount) return filteredEntries;
    return filteredEntries.slice(0, visibleReadCount);
  }, [flowStep, filteredEntries, visibleReadCount]);

  const remainingReadCount = Math.max(0, filteredEntries.length - visibleReadEntries.length);

  // Seamlessly append next batch as the user scrolls near the bottom
  useEffect(() => {
    if (flowStep !== 'read' || remainingReadCount === 0) return;
    const sentinel = loadMoreRef.current;
    if (!sentinel || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisibleReadCount((prev) => prev + READ_BATCH_STEP);
        }
      },
      { rootMargin: '500px 0px' }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [flowStep, remainingReadCount]);

  // Group ONLY the visible entries so initial render stays ultra-fast
  const groupedReadEntries = useMemo(() => {
    const groups: Array<{
      key: string;
      sectionTitle: string;
      subsectionTitle?: string;
      entries: InorganicVaultEntry[];
    }> = [];
    const indexByKey = new Map<string, number>();

    for (const entry of visibleReadEntries) {
      const secTitle = SECTION_MAP[entry.section].title;
      const subTitle = entry.subsection;
      const key = `${entry.section}::${subTitle ?? ''}`;
      const existing = indexByKey.get(key);
      if (existing !== undefined) {
        groups[existing].entries.push(entry);
      } else {
        indexByKey.set(key, groups.length);
        groups.push({
          key,
          sectionTitle: secTitle,
          subsectionTitle: subTitle,
          entries: [entry],
        });
      }
    }
    return groups;
  }, [visibleReadEntries]);

  const safeIdx = filteredEntries.length > 0 ? Math.min(currentIdx, filteredEntries.length - 1) : 0;
  const currentCard = filteredEntries[safeIdx] ?? null;

  const startQuiz = useCallback(
    (sectionOverride?: 'all' | InorganicSectionId) => {
      const sec = sectionOverride ?? activeSection;
      const scoped =
        sec === 'all'
          ? INORGANIC_VAULT_ENTRIES
          : INORGANIC_VAULT_ENTRIES.filter((e) => e.section === sec);
      const pool = scoped.length >= 4 ? scoped : INORGANIC_VAULT_ENTRIES;
      const qs = buildQuizQuestions(pool, 10);
      setQuizQuestions(qs);
      setQuizIdx(0);
      setSelectedOption(null);
      setQuizAnswers({});
      setQuizDone(false);
      setFlowStep('quiz');
    },
    [activeSection]
  );

  // Stable callbacks so React.memo on VaultReadCard skips unrelated cards
  const handleMarkStatus = useCallback((entryId: string, next: SlotStatus) => {
    setPersisted((prev) => {
      const current = prev.slotStatus[entryId];
      const copy = { ...prev.slotStatus };
      if (current === next) {
        delete copy[entryId];
      } else {
        copy[entryId] = next;
      }
      return { ...prev, slotStatus: copy, lastEntryId: entryId };
    });
  }, []);

  const handleMarkStatusAndAdvance = useCallback(
    (entryId: string, next: SlotStatus) => {
      setPersisted((prev) => {
        const copy = { ...prev.slotStatus, [entryId]: next };
        return { ...prev, slotStatus: copy, lastEntryId: entryId };
      });
      setCurrentIdx((i) => Math.min(i + 1, Math.max(0, filteredEntries.length - 1)));
      setRevealed(false);
      setShowHint(false);
    },
    [filteredEntries.length]
  );

  const handleToggleDiagram = useCallback((entryId: string) => {
    setExpandedDiagrams((prev) => ({ ...prev, [entryId]: !prev[entryId] }));
  }, []);

  const handleCloseMpBpTable = useCallback(() => setShowMpBpTable(false), []);

  const handlePrev = useCallback(() => {
    setCurrentIdx((i) => (i > 0 ? i - 1 : 0));
    setRevealed(false);
    setShowHint(false);
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIdx((i) => (i < filteredEntries.length - 1 ? i + 1 : i));
    setRevealed(false);
    setShowHint(false);
  }, [filteredEntries.length]);

  const handleToggleShuffle = useCallback(() => {
    if (shuffledOrder) {
      setShuffledOrder(null);
      onNotify?.('Sorted back to NCERT order');
    } else {
      const ids = shuffleArray(INORGANIC_VAULT_ENTRIES.map((e) => e.id));
      setShuffledOrder(ids);
      onNotify?.('Trends shuffled for recall');
    }
  }, [shuffledOrder, onNotify]);

  const handleClearFilters = useCallback(() => {
    setTagFilter('all');
    setStatusFilter('all');
    setSearchQuery('');
    setReverseMode(false);
    setShuffledOrder(null);
  }, []);

  const handleJump = useCallback(() => {
    const num = parseInt(jumpInput.trim(), 10);
    if (Number.isNaN(num) || num < 1 || num > filteredEntries.length) return;
    setCurrentIdx(num - 1);
    setRevealed(false);
    setShowHint(false);
    setFlowStep('recall');
    setJumpInput('');
  }, [jumpInput, filteredEntries.length]);

  const handleResetProgress = useCallback(() => {
    setPersisted({ slotStatus: {} });
    setConfirmReset(false);
    onNotify?.('Inorganic Vault progress cleared');
  }, [onNotify]);

  // Keyboard shortcuts for Step 2 (Hide & Recall)
  useEffect(() => {
    if (flowStep !== 'recall' || !currentCard) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setRevealed((r) => !r);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key.toLowerCase() === 'h') {
        setShowHint((h) => !h);
      } else if (e.key.toLowerCase() === 'm' && revealed) {
        handleMarkStatusAndAdvance(currentCard.id, 'mastered');
      } else if (e.key.toLowerCase() === 'r' && revealed) {
        handleMarkStatusAndAdvance(currentCard.id, 'revise');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [flowStep, currentCard, revealed, handleNext, handlePrev, handleMarkStatusAndAdvance]);

  const filteredGallery = useMemo(() => {
    if (!showStructures) return [];
    if (oxoFamily === 'all') return OXOACID_GALLERY_CARDS;
    return OXOACID_GALLERY_CARDS.filter((c) => c.family === oxoFamily);
  }, [showStructures, oxoFamily]);

  const quizScore = useMemo(() => {
    let correct = 0;
    quizQuestions.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correctAnswer) correct += 1;
    });
    return correct;
  }, [quizQuestions, quizAnswers]);

  const activeQuizQ = quizQuestions[quizIdx] ?? null;
  const isLearnMode = flowStep === 'read';
  const isPracticeMode = flowStep === 'recall' || flowStep === 'quiz';
  const sectionLabel = activeSection === 'all' ? 'All Chapters' : SECTION_MAP[activeSection].title;

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-5 py-4 sm:py-6 space-y-4 sm:space-y-5 pb-16">
      {/* 1. CLEAN MINIMAL HEADER */}
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100">
            <Atom className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0" />
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight truncate">
              Inorganic Vault
            </h1>
          </div>
          <p className="text-[13px] text-slate-600 dark:text-slate-400 tabular-nums">
            {stats.total} bite-sized trends · {INORGANIC_EXCEPTION_COUNT} exceptions ·{' '}
            <span className="font-semibold text-teal-700 dark:text-teal-400">
              {stats.mastered}/{stats.total} mastered ({stats.pct}%)
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap shrink-0">
          <a
            href={INORGANIC_VAULT_PDF_URL}
            download
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12.5px] font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0E1519] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>PDF</span>
          </a>

          {confirmReset ? (
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/40 px-2.5 py-1 text-[12px]">
              <span className="text-rose-800 dark:text-rose-200 font-medium whitespace-nowrap">
                Clear all?
              </span>
              <button
                type="button"
                onClick={handleResetProgress}
                className="font-bold text-rose-700 dark:text-rose-300 hover:underline whitespace-nowrap"
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-slate-600 dark:text-slate-400 hover:underline whitespace-nowrap"
              >
                No
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12.5px] font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0E1519] text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </header>

      {/* 2. PRIMARY LEARN + PRACTICE BAR + COLLAPSIBLE FILTERS BUTTON */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="inline-flex items-center p-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/70">
          <button
            type="button"
            onClick={() => setFlowStep('read')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
              isLearnMode
                ? 'bg-white dark:bg-[#0E1519] text-slate-900 dark:text-slate-100 shadow-xs border border-slate-200/80 dark:border-slate-700'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Learn</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (!isPracticeMode) setFlowStep('recall');
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
              isPracticeMode
                ? 'bg-teal-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <EyeOff className="w-4 h-4" />
            <span>Practice</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setFiltersOpen((o) => !o)}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
            filtersOpen || activeFilterCount > 0
              ? 'border-teal-300 dark:border-teal-700 bg-teal-50/70 dark:bg-teal-950/30 text-teal-800 dark:text-teal-200'
              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1519] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Filters{activeFilterCount > 0 ? ` · ${activeFilterCount}` : ''}</span>
          {filtersOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* 3. GUIDED 3-STEP FLOW STRIP */}
      <nav
        aria-label="Study flow steps"
        className="grid grid-cols-3 gap-1.5 sm:gap-2 p-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1519]"
      >
        {(
          [
            { id: 'read' as const, num: '1', label: 'Read', desc: 'Scan trends & swaps' },
            { id: 'recall' as const, num: '2', label: 'Hide & Recall', desc: 'Tap to reveal' },
            { id: 'quiz' as const, num: '3', label: 'Quiz', desc: '10-Q quick check' },
          ] as const
        ).map((step) => {
          const active = flowStep === step.id;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => {
                if (step.id === 'quiz') {
                  if (quizQuestions.length === 0 || quizDone) {
                    startQuiz();
                  } else {
                    setFlowStep('quiz');
                  }
                } else {
                  setFlowStep(step.id);
                }
              }}
              className={`flex flex-col sm:flex-row sm:items-center sm:justify-center gap-0.5 sm:gap-2 px-2 py-2 rounded-lg text-left sm:text-center transition-colors border ${
                active
                  ? 'border-teal-500/70 dark:border-teal-500/60 bg-teal-50/70 dark:bg-teal-950/35 text-teal-900 dark:text-teal-100'
                  : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-600 dark:text-slate-400'
              }`}
            >
              <span
                className={`text-[12px] font-bold tabular-nums ${
                  active ? 'text-teal-700 dark:text-teal-300' : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {step.num}. {step.label}
              </span>
              <span className="hidden md:inline text-[11.5px] text-slate-500 dark:text-slate-400 truncate">
                {step.desc}
              </span>
            </button>
          );
        })}
      </nav>

      {/* 4. SINGLE-ROW HORIZONTAL CHAPTER SELECTOR */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 -mx-1 px-1">
        <button
          type="button"
          onClick={() => setActiveSection('all')}
          className={`px-3 py-1.5 rounded-lg border text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors tabular-nums ${
            activeSection === 'all'
              ? 'border-slate-900 dark:border-slate-100 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1519] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          All · {stats.total}
        </button>

        {INORGANIC_SECTIONS.map((sec) => {
          const total = INORGANIC_SECTION_COUNTS[sec.id];
          const mastered = sectionMasteredMap[sec.id];
          const selected = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => setActiveSection(sec.id)}
              className={`px-3 py-1.5 rounded-lg border text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors tabular-nums inline-flex items-center gap-1.5 ${
                selected
                  ? 'border-teal-600 dark:border-teal-400 bg-teal-600 dark:bg-teal-500 text-white'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1519] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <span>{sec.shortLabel}</span>
              <span
                className={`text-[11px] ${
                  selected ? 'text-teal-100' : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {mastered > 0 ? `${mastered}/${total}` : total}
              </span>
            </button>
          );
        })}
      </div>

      {/* 5. COLLAPSIBLE FILTERS PANEL */}
      {filtersOpen && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1519] p-3.5 sm:p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12.5px] font-semibold text-slate-700 dark:text-slate-300">
              Filter & Study Options
            </span>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="text-[12px] font-medium text-teal-700 dark:text-teal-400 hover:underline"
              >
                Clear all filters
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            <div className="relative sm:col-span-2">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search element, property or trap (e.g. Ga, H₃PO₂)..."
                className="w-full pl-9 pr-8 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 text-[13px] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-teal-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <select
              aria-label="Filter by type"
              value={tagFilter}
              onChange={(e) => setTagFilter(e.target.value as TagFilter)}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 text-[13px] text-slate-800 dark:text-slate-200 focus:outline-none focus:border-teal-500"
            >
              <option value="all">Type: All trends</option>
              <option value="exceptions">Type: Exceptions only</option>
              <option value="ncert">Type: NCERT additions</option>
            </select>

            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 text-[13px] text-slate-800 dark:text-slate-200 focus:outline-none focus:border-teal-500"
            >
              <option value="all">Status: All</option>
              <option value="unmastered">Status: Not mastered</option>
              <option value="revise">Status: Marked to revise</option>
              <option value="mastered">Status: Mastered</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100 dark:border-slate-800/80">
            <button
              type="button"
              onClick={() => setReverseMode((v) => !v)}
              className={`px-3 py-1.5 rounded-lg border text-[12.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                reverseMode
                  ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-200'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              Reverse Recall {reverseMode ? 'ON' : 'OFF'}
            </button>

            <button
              type="button"
              onClick={handleToggleShuffle}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[12.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                shuffledOrder
                  ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-200'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>{shuffledOrder ? 'Shuffled' : 'Shuffle'}</span>
            </button>

            <div className="inline-flex items-center gap-1.5 ml-auto">
              <input
                type="number"
                min={1}
                max={Math.max(1, filteredEntries.length)}
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleJump();
                }}
                placeholder={`Jump #1–${filteredEntries.length}`}
                className="w-28 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 text-[12.5px] text-slate-900 dark:text-slate-100 tabular-nums focus:outline-none focus:border-teal-500"
              />
              <button
                type="button"
                onClick={handleJump}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[12.5px] font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Go
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle legend + quick table/structure toggles */}
      {flowStep === 'read' && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-slate-500 dark:text-slate-400">
          <p>
            Showing{' '}
            <span className="font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
              {filteredEntries.length}
            </span>{' '}
            {filteredEntries.length === 1 ? 'card' : 'cards'} in{' '}
            <span className="font-medium text-slate-700 dark:text-slate-300">{sectionLabel}</span>
            {' · '}
            <span className="px-1.5 py-0 rounded border border-rose-300 dark:border-rose-700/80 bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200 font-semibold font-mono text-[11px]">
              Boxed Red
            </span>{' '}
            marks only the swapped exception.
          </p>

          <div className="flex items-center gap-3 shrink-0">
            {(activeSection === 'all' || activeSection === 'p-block') && (
              <button
                type="button"
                onClick={() => setShowMpBpTable((v) => !v)}
                className="inline-flex items-center gap-1 text-[12px] font-medium text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap"
              >
                <Table2 className="w-3.5 h-3.5" />
                <span>{showMpBpTable ? 'Hide' : 'Show'} p-Block MP/BP</span>
              </button>
            )}
            {(activeSection === 'all' || activeSection === 'oxoacids') && (
              <button
                type="button"
                onClick={() => setShowStructures((v) => !v)}
                className="inline-flex items-center gap-1 text-[12px] font-medium text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap"
              >
                <Atom className="w-3.5 h-3.5" />
                <span>{showStructures ? 'Hide' : 'Show'} 14 Structures</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* STEP 1: READ (Fast progressive rendering + memoized single cards)     */}
      {/* ===================================================================== */}
      {flowStep === 'read' && (
        <div className="space-y-6">
          {(activeSection === 'all' || activeSection === 's-block') && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0E1519] px-4 py-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[12.5px]">
              <span className="font-semibold text-slate-900 dark:text-slate-100 mr-1">
                {FAJANS_RULE_CHAIN.title}:
              </span>
              {FAJANS_RULE_CHAIN.steps.map((s, idx) => (
                <React.Fragment key={s}>
                  <span className="text-slate-700 dark:text-slate-300 font-medium">{s}</span>
                  {idx < FAJANS_RULE_CHAIN.steps.length - 1 && (
                    <span className="text-slate-400 dark:text-slate-500">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          )}

          {showMpBpTable && (activeSection === 'all' || activeSection === 'p-block') && (
            <PBlockMpBpTable onClose={handleCloseMpBpTable} />
          )}

          {showStructures && (activeSection === 'all' || activeSection === 'oxoacids') && (
            <section className="space-y-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1519] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-[14px] font-bold text-slate-900 dark:text-slate-100">
                    NCERT Oxoacid Structures
                  </h2>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400">
                    Bond linkages for N, P, S and Halogens
                  </p>
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {(['all', 'Nitrogen', 'Phosphorus', 'Sulphur', 'Halogens'] as const).map((fam) => (
                    <button
                      key={fam}
                      type="button"
                      onClick={() => setOxoFamily(fam)}
                      className={`px-2.5 py-1 rounded-md text-[12px] font-medium border transition-colors ${
                        oxoFamily === fam
                          ? 'border-teal-600 bg-teal-600 text-white'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {fam === 'all' ? 'All' : fam}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setShowStructures(false)}
                    className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                    aria-label="Hide structures gallery"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredGallery.map((card) => (
                  <div
                    key={card.id}
                    className={`rounded-xl border p-3.5 flex flex-col justify-between gap-2 [content-visibility:auto] [contain-intrinsic-size:auto_220px] ${
                      card.highlightBadge
                        ? 'border-rose-200 dark:border-rose-900/70 bg-rose-50/25 dark:bg-rose-950/15'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/30'
                    }`}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-[13px] font-bold text-slate-900 dark:text-slate-100 leading-snug">
                          {card.title}
                        </h3>
                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 shrink-0">
                          {card.family}
                        </span>
                      </div>
                      <p className="text-[12px] font-mono text-slate-600 dark:text-slate-400 mt-0.5">
                        {card.formulas}
                      </p>
                    </div>

                    <div className="py-2 rounded-lg bg-white dark:bg-[#0E1519] border border-slate-100 dark:border-slate-800/70">
                      <OxoacidDiagram structureKey={card.structureKey} compact />
                    </div>

                    <div className="space-y-1">
                      {card.highlightBadge && (
                        <p className="text-[11.5px] font-bold text-rose-700 dark:text-rose-300">
                          {card.highlightBadge}
                        </p>
                      )}
                      <p className="text-[12px] text-slate-600 dark:text-slate-400 leading-snug">
                        {card.keyFact}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {filteredEntries.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1519] p-10 text-center space-y-2">
              <p className="text-[14px] font-semibold text-slate-800 dark:text-slate-200">
                No cards match your current filters.
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="text-[13px] font-medium text-teal-700 dark:text-teal-400 hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              {groupedReadEntries.map((group) => (
                <section key={group.key} className="space-y-2.5">
                  <div className="flex items-baseline justify-between gap-2 px-0.5">
                    <h2 className="text-[13px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {activeSection === 'all' ? `${group.sectionTitle}` : ''}
                      {activeSection === 'all' && group.subsectionTitle ? ' · ' : ''}
                      {group.subsectionTitle ?? (activeSection !== 'all' ? group.sectionTitle : '')}
                    </h2>
                    <span className="text-[11.5px] text-slate-400 dark:text-slate-500 tabular-nums">
                      {group.entries.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {group.entries.map((entry) => (
                      <VaultReadCard
                        key={entry.id}
                        entry={entry}
                        status={persisted.slotStatus[entry.id]}
                        diagramOpen={Boolean(expandedDiagrams[entry.id])}
                        onMarkStatus={handleMarkStatus}
                        onToggleDiagram={handleToggleDiagram}
                      />
                    ))}
                  </div>
                </section>
              ))}

              {/* Seamless progressive loader sentinel + explicit quick action */}
              {remainingReadCount > 0 && (
                <div
                  ref={loadMoreRef}
                  className="flex flex-wrap items-center justify-center gap-2.5 pt-2"
                >
                  <button
                    type="button"
                    onClick={() => setVisibleReadCount((prev) => prev + READ_BATCH_STEP)}
                    className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0E1519] text-[13px] font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors tabular-nums"
                  >
                    Load more ({remainingReadCount} left)
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleReadCount(filteredEntries.length)}
                    className="px-3 py-2 text-[12.5px] font-medium text-teal-700 dark:text-teal-400 hover:underline"
                  >
                    Show all
                  </button>
                </div>
              )}

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl border border-teal-200 dark:border-teal-900/70 bg-teal-50/60 dark:bg-teal-950/25 px-5 py-4">
                <div>
                  <p className="text-[14px] font-bold text-slate-900 dark:text-slate-100">
                    Finished reading {sectionLabel}?
                  </p>
                  <p className="text-[12.5px] text-slate-600 dark:text-slate-400">
                    Next, test your memory one trend at a time without peeking.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFlowStep('recall');
                    setRevealed(false);
                    setShowHint(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Step 2: Hide & Recall</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* STEP 2: HIDE & RECALL                                                 */}
      {/* ===================================================================== */}
      {flowStep === 'recall' && (
        <div className="max-w-2xl mx-auto space-y-4">
          {!currentCard ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1519] p-10 text-center space-y-2">
              <p className="text-[14px] font-semibold text-slate-800 dark:text-slate-200">
                No cards available for recall with these filters.
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="text-[13px] font-medium text-teal-700 dark:text-teal-400 hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[12.5px] text-slate-600 dark:text-slate-400 tabular-nums">
                  <span>
                    Card{' '}
                    <span className="font-bold text-slate-900 dark:text-slate-100">
                      {safeIdx + 1}
                    </span>{' '}
                    of {filteredEntries.length}
                  </span>
                  <span>
                    {SECTION_MAP[currentCard.section].shortLabel}
                    {currentCard.subsection ? ` · ${currentCard.subsection}` : ''}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-teal-600 dark:bg-teal-400 transition-all duration-200"
                    style={{
                      width: `${Math.round(((safeIdx + 1) / filteredEntries.length) * 100)}%`,
                    }}
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1519] p-5 sm:p-7 space-y-5">
                <div className="flex items-center justify-between gap-2 text-[12px]">
                  <span className="font-medium text-slate-500 dark:text-slate-400">
                    {reverseMode ? 'Guess the property for this trend' : 'Recall the exact order / fact'}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    {currentCard.isException && (
                      <span className="inline-flex items-center gap-1 font-bold text-rose-700 dark:text-rose-400">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Exception
                      </span>
                    )}
                    {currentCard.isNcertAddition && (
                      <span className="font-semibold text-teal-700 dark:text-teal-400">NCERT</span>
                    )}
                  </div>
                </div>

                <div className="py-2">
                  {reverseMode ? (
                    <TrendVisual
                      trend={currentCard.trend}
                      exceptionTokens={currentCard.exceptionTokens}
                      isException={currentCard.isException}
                      size="lg"
                    />
                  ) : (
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 leading-snug">
                      {currentCard.property}
                    </h2>
                  )}
                </div>

                {!revealed && (
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => setShowHint((h) => !h)}
                      className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-slate-500 dark:text-slate-400 hover:text-teal-700 dark:hover:text-teal-300"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>{showHint ? 'Hide hint' : 'Need a hint? (H)'}</span>
                    </button>
                    {showHint && (
                      <p className="text-[13px] text-slate-600 dark:text-slate-300 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 px-3.5 py-2.5">
                        {currentCard.hint}
                      </p>
                    )}
                  </div>
                )}

                {!revealed ? (
                  <button
                    type="button"
                    onClick={() => setRevealed(true)}
                    className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 font-semibold text-[14px] inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Reveal Answer (Space)</span>
                  </button>
                ) : (
                  <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                    {reverseMode ? (
                      <p className="text-lg font-bold text-slate-900 dark:text-slate-100">
                        {currentCard.property}
                      </p>
                    ) : (
                      <TrendVisual
                        trend={currentCard.trend}
                        exceptionTokens={currentCard.exceptionTokens}
                        swapNote={currentCard.swapNote}
                        isException={currentCard.isException}
                        size="lg"
                      />
                    )}

                    <p className="text-[13.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      <span className="font-semibold text-slate-800 dark:text-slate-100">Why: </span>
                      {currentCard.reason}
                    </p>

                    {currentCard.structureKey && (
                      <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40">
                        <OxoacidDiagram structureKey={currentCard.structureKey} />
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => handleMarkStatusAndAdvance(currentCard.id, 'revise')}
                        className="py-2.5 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/35 text-amber-800 dark:text-amber-200 text-[13.5px] font-semibold hover:bg-amber-100 dark:hover:bg-amber-950/60 transition-colors"
                      >
                        Revise Later (R)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMarkStatusAndAdvance(currentCard.id, 'mastered')}
                        className="py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Check className="w-4 h-4" />
                        <span>Got It (M)</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-end px-0.5">
                <button
                  type="button"
                  onClick={() => startQuiz()}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap"
                >
                  <span>Step 3: Take Quiz</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Easy thumb-zone sticky Prev / Next bar */}
              <div className="sticky bottom-3 z-20 flex items-center justify-between gap-2.5 p-2 rounded-2xl border border-slate-200/90 dark:border-slate-700/90 bg-white/95 dark:bg-[#0E1519]/95 backdrop-blur-sm shadow-lg">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={safeIdx === 0}
                  className="flex-1 sm:flex-none sm:min-w-[128px] py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800 text-[13.5px] font-semibold text-slate-800 dark:text-slate-100 inline-flex items-center justify-center gap-1.5 disabled:opacity-40 transition-colors active:scale-[0.98]"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>

                <span className="text-[12.5px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums shrink-0 px-2">
                  {safeIdx + 1} / {filteredEntries.length}
                </span>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={safeIdx >= filteredEntries.length - 1}
                  className="flex-1 sm:flex-none sm:min-w-[128px] py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-1.5 disabled:opacity-40 transition-colors active:scale-[0.98]"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* STEP 3: QUIZ                                                          */}
      {/* ===================================================================== */}
      {flowStep === 'quiz' && (
        <div className="max-w-2xl mx-auto space-y-4">
          {quizQuestions.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1519] p-8 text-center space-y-3">
              <p className="text-[14px] text-slate-700 dark:text-slate-300">
                Start a 10-question quick check for <strong>{sectionLabel}</strong>.
              </p>
              <button
                type="button"
                onClick={() => startQuiz()}
                className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-[13.5px] font-semibold"
              >
                Start Quiz
              </button>
            </div>
          ) : quizDone ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1519] p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                    Score: {quizScore} / {quizQuestions.length}
                  </h2>
                  <p className="text-[13px] text-slate-500 dark:text-slate-400">
                    {sectionLabel} ·{' '}
                    {quizScore >= 8
                      ? 'Solid recall — keep revising exceptions.'
                      : 'Review the swapped elements below and retry.'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setFlowStep('read')}
                    className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-[13px] font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    1. Read
                  </button>
                  <button
                    type="button"
                    onClick={() => startQuiz()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-[13px] font-semibold"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Retake Quiz</span>
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {quizQuestions.map((q, idx) => {
                  const picked = quizAnswers[idx];
                  const isCorrect = picked === q.correctAnswer;
                  return (
                    <div
                      key={`${q.entry.id}-${idx}`}
                      className={`rounded-xl border p-3.5 space-y-2 ${
                        isCorrect
                          ? 'border-teal-200 dark:border-teal-900/60 bg-teal-50/30 dark:bg-teal-950/15'
                          : 'border-rose-200 dark:border-rose-900/70 bg-rose-50/30 dark:bg-rose-950/20'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 text-[13px]">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {idx + 1}. {q.entry.property}
                        </span>
                        <span
                          className={`text-[11.5px] font-bold shrink-0 ${
                            isCorrect
                              ? 'text-teal-700 dark:text-teal-400'
                              : 'text-rose-700 dark:text-rose-400'
                          }`}
                        >
                          {isCorrect ? 'Correct' : 'Missed'}
                        </span>
                      </div>

                      <TrendVisual
                        trend={q.correctAnswer}
                        exceptionTokens={q.entry.exceptionTokens}
                        swapNote={q.entry.swapNote}
                        isException={q.entry.isException}
                        size="sm"
                      />

                      {!isCorrect && picked && (
                        <p className="text-[12px] text-slate-500 dark:text-slate-400">
                          Your pick: <span className="font-mono">{picked}</span>
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            activeQuizQ && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1519] p-5 sm:p-6 space-y-5">
                <div className="flex items-center justify-between gap-2 text-[12.5px] text-slate-500 dark:text-slate-400 tabular-nums">
                  <span>
                    Question{' '}
                    <span className="font-bold text-slate-900 dark:text-slate-100">
                      {quizIdx + 1}
                    </span>{' '}
                    of {quizQuestions.length}
                  </span>
                  <span>{SECTION_MAP[activeQuizQ.entry.section].shortLabel}</span>
                </div>

                <div className="space-y-1">
                  {activeQuizQ.entry.isException && (
                    <p className="text-[11.5px] font-bold text-rose-700 dark:text-rose-400">
                      Exception Trend
                    </p>
                  )}
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 leading-snug">
                    {activeQuizQ.entry.property}
                  </h2>
                </div>

                <div className="space-y-2.5">
                  {activeQuizQ.options.map((opt) => {
                    const answered = selectedOption !== null;
                    const isPicked = selectedOption === opt;
                    const isRight = opt === activeQuizQ.correctAnswer;

                    let style =
                      'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/40 text-slate-900 dark:text-slate-100 hover:border-teal-400';
                    if (answered) {
                      if (isRight) {
                        style =
                          'border-teal-500 bg-teal-50 dark:bg-teal-950/40 text-teal-900 dark:text-teal-100';
                      } else if (isPicked) {
                        style =
                          'border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100';
                      } else {
                        style =
                          'border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 opacity-70';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={answered}
                        onClick={() => {
                          setSelectedOption(opt);
                          setQuizAnswers((prev) => ({ ...prev, [quizIdx]: opt }));
                        }}
                        className={`w-full text-left px-4 py-3 rounded-xl border font-mono text-[13.5px] leading-snug transition-colors ${style}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                    <div className="space-y-1.5">
                      <p
                        className={`text-[12.5px] font-bold ${
                          selectedOption === activeQuizQ.correctAnswer
                            ? 'text-teal-700 dark:text-teal-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {selectedOption === activeQuizQ.correctAnswer
                          ? 'Correct!'
                          : 'Watch the exception:'}
                      </p>
                      <TrendVisual
                        trend={activeQuizQ.correctAnswer}
                        exceptionTokens={activeQuizQ.entry.exceptionTokens}
                        swapNote={activeQuizQ.entry.swapNote}
                        isException={activeQuizQ.entry.isException}
                        size="sm"
                      />
                      <p className="text-[12.5px] text-slate-600 dark:text-slate-400">
                        {activeQuizQ.entry.reason}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (quizIdx < quizQuestions.length - 1) {
                          setQuizIdx((i) => i + 1);
                          setSelectedOption(null);
                        } else {
                          setQuizDone(true);
                        }
                      }}
                      className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-[13.5px] font-semibold transition-colors"
                    >
                      {quizIdx < quizQuestions.length - 1 ? 'Next Question' : 'View Score Summary'}
                    </button>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
};
