import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FlaskConical,
  Layers,
  List,
  Play,
  RotateCcw,
  Search,
  Shuffle,
  X,
} from 'lucide-react';
import {
  ORGANIC_CONVERSION_CARDS,
  ORGANIC_CONVERSION_TOPICS,
  OrganicConversionTopicId,
  TapRevealCard,
} from '../data/tapReveal';
import {
  ORGANIC_LAB_ANSWERS,
  ORGANIC_LAB_QUESTIONS,
} from '../data/organicLabData';
import { OrganicChemRenderer } from './OrganicChemRenderer';
import { OrganicLabIntro } from './OrganicLabIntro';
import { MOTION_EASE } from './MotionPrimitives';
import { startOrganicLabIntroMusic } from '../utils/organicLabAudio';

type SlotStatus = 'mastered' | 'revise';
type FilterStatus = 'all' | 'unmastered' | 'revise' | 'mastered';
type ViewMode = 'focus' | 'sequence';

interface PersistedOrganicLabState {
  slotStatus: Record<number, SlotStatus>;
  lastCardId?: string;
}

const STORAGE_KEY = 'ncert_organic_lab_progress_v1';
const PAGE_SIZE = 15;

const TOPIC_LABEL_MAP: Record<OrganicConversionTopicId, string> = {
  haloalkanes: 'Haloalkanes & Haloarenes',
  alcohols: 'Alcohols, Phenols & Ethers',
  aldehydes: 'Aldehydes, Ketones & Carboxylic Acids',
  amines: 'Amines & Diazonium Salts',
  hydrocarbons: 'Hydrocarbons',
};

function loadProgress(): PersistedOrganicLabState {
  if (typeof window === 'undefined') return { slotStatus: {} };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { slotStatus: {} };
    const parsed = JSON.parse(raw) as Partial<PersistedOrganicLabState>;
    return {
      slotStatus:
        parsed.slotStatus && typeof parsed.slotStatus === 'object' ? parsed.slotStatus : {},
      lastCardId: typeof parsed.lastCardId === 'string' ? parsed.lastCardId : undefined,
    };
  } catch {
    return { slotStatus: {} };
  }
}

function saveProgress(state: PersistedOrganicLabState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
}

function formatBlankRange(card: TapRevealCard): string {
  if (card.answers.length === 1) return `(${card.answers[0].num})`;
  return `(${card.answers[0].num})–(${card.answers[card.answers.length - 1].num})`;
}

interface OrganicAnswerSlotProps {
  num: number;
  revealed: boolean;
  status?: SlotStatus;
  onToggleReveal: (num: number) => void;
  onSetStatus: (num: number, next?: SlotStatus) => void;
}

const OrganicAnswerSlot: React.FC<OrganicAnswerSlotProps> = React.memo(
  ({ num, revealed, status, onToggleReveal, onSetStatus }) => {
    const answerNodes = ORGANIC_LAB_ANSWERS[num];

    return (
      <div
        className={`rounded-xl border transition-colors duration-150 ${
          revealed
            ? status === 'mastered'
              ? 'border-emerald-500/45 bg-emerald-500/[0.04] dark:bg-emerald-500/[0.06]'
              : status === 'revise'
              ? 'border-amber-500/45 bg-amber-500/[0.04] dark:bg-amber-500/[0.06]'
              : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#16171E]'
            : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-[#16171E]'
        }`}
      >
        {!revealed ? (
          <button
            type="button"
            onClick={() => onToggleReveal(num)}
            className="w-full min-h-[68px] px-4 py-3.5 rounded-xl flex items-center justify-between gap-3 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 hover:bg-zinc-100/90 dark:hover:bg-zinc-800/70 transition-colors"
            aria-expanded={false}
            aria-label={`Tap to reveal answer (${num})`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-lg bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 font-mono text-xs font-semibold tabular-nums flex items-center justify-center shrink-0">
                ({num})
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  Tap to Reveal Product
                </p>
                <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-2 flex-wrap">
                  <span>Answer hidden</span>
                  {status === 'mastered' && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                        Mastered
                      </span>
                    </>
                  )}
                  {status === 'revise' && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-amber-600 dark:text-amber-400 font-medium">
                        Marked for revision
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0 text-zinc-600 dark:text-zinc-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              <Eye className="w-4 h-4" />
              <span className="text-xs font-medium hidden sm:inline whitespace-nowrap">
                Reveal
              </span>
            </div>
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: MOTION_EASE }}
            className="p-3.5 sm:p-4 space-y-3"
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">
                  Answer ({num})
                </span>
                {status === 'mastered' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                      Mastered
                    </span>
                  </>
                )}
                {status === 'revise' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-amber-600 dark:text-amber-400 font-medium">
                      Revise Again
                    </span>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => onToggleReveal(num)}
                className="h-8 px-2.5 rounded-lg text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <EyeOff className="w-3.5 h-3.5" />
                <span>Hide</span>
              </button>
            </div>

            {/* Crisp HD vector reaction solution plate (adapts cleanly to Light & Dark modes) */}
            <div className="rounded-lg bg-white dark:bg-[#101218] border border-zinc-200/90 dark:border-zinc-800 px-4 py-3.5 flex items-center justify-start overflow-x-auto">
              {answerNodes ? (
                <OrganicChemRenderer nodes={answerNodes} size="answer" />
              ) : (
                <span className="text-xs text-zinc-400">Solution unavailable.</span>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => onSetStatus(num, status === 'revise' ? undefined : 'revise')}
                className={`h-9 px-3 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  status === 'revise'
                    ? 'border-amber-500 bg-amber-500 text-white'
                    : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:border-amber-400 hover:text-amber-600 dark:hover:text-amber-400'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Revise</span>
              </button>

              <button
                type="button"
                onClick={() => onSetStatus(num, status === 'mastered' ? undefined : 'mastered')}
                className={`h-9 px-3.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  status === 'mastered'
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                <span>Got It</span>
              </button>
            </div>
          </motion.div>
        )}
      </div>
    );
  }
);

interface OrganicLabViewProps {
  introTriggerNonce: number;
  onNotify?: (message: string) => void;
}

export const OrganicLabView: React.FC<OrganicLabViewProps> = ({
  introTriggerNonce,
  onNotify,
}) => {
  const [showIntro, setShowIntro] = useState(true);
  const [introKey, setIntroKey] = useState(introTriggerNonce);
  const [persisted, setPersisted] = useState<PersistedOrganicLabState>(() => loadProgress());
  const [topicFilter, setTopicFilter] = useState<'all' | OrganicConversionTopicId>('all');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [shuffled, setShuffled] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('focus');
  const [focusIndex, setFocusIndex] = useState(0);
  const [listPage, setListPage] = useState(1);
  const [revealedSlots, setRevealedSlots] = useState<Record<number, boolean>>({});
  const [jumpInput, setJumpInput] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const initializedFromStorageRef = useRef(false);

  // Replay full-screen animated lab intro every time user clicks Organic Lab
  useEffect(() => {
    setIntroKey(introTriggerNonce);
    setShowIntro(true);
  }, [introTriggerNonce]);

  // Persist mastery state cleanly
  useEffect(() => {
    saveProgress(persisted);
  }, [persisted]);

  const totalBlanks = 328;
  const { masteredCount, reviseCount } = useMemo(() => {
    let mastered = 0;
    let revise = 0;
    for (const val of Object.values(persisted.slotStatus)) {
      if (val === 'mastered') mastered++;
      else if (val === 'revise') revise++;
    }
    return { masteredCount: mastered, reviseCount: revise };
  }, [persisted.slotStatus]);

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const numericMatch = q.match(/^#?\(?(\d{1,3})\)?$/);
    const targetNum = numericMatch ? Number(numericMatch[1]) : null;

    let cards = ORGANIC_CONVERSION_CARDS.filter((card) => {
      if (topicFilter !== 'all' && card.topicId !== topicFilter) return false;

      if (statusFilter !== 'all') {
        const statuses = card.answers.map((a) => persisted.slotStatus[a.num]);
        if (statusFilter === 'mastered' && !statuses.every((s) => s === 'mastered')) {
          return false;
        }
        if (statusFilter === 'revise' && !statuses.some((s) => s === 'revise')) {
          return false;
        }
        if (statusFilter === 'unmastered' && statuses.every((s) => s === 'mastered')) {
          return false;
        }
      }

      if (q) {
        if (targetNum !== null) {
          return card.answers.some((a) => a.num === targetNum) || card.order === targetNum;
        }
        const hay = `${card.title} ${TOPIC_LABEL_MAP[card.topicId]} ${formatBlankRange(card)}`.toLowerCase();
        return hay.includes(q);
      }

      return true;
    });

    if (shuffled) {
      // Deterministic Fisher-Yates seeded by shuffleSeed
      const copy = [...cards];
      let seed = (shuffleSeed + 1) * 9301 + 49297;
      for (let i = copy.length - 1; i > 0; i--) {
        seed = (seed * 9301 + 49297) % 233280;
        const j = Math.floor((seed / 233280) * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      cards = copy;
    }

    return cards;
  }, [topicFilter, statusFilter, searchQuery, shuffled, shuffleSeed, persisted.slotStatus]);

  // Restore last viewed card once on initial mount
  useEffect(() => {
    if (initializedFromStorageRef.current) return;
    initializedFromStorageRef.current = true;
    if (persisted.lastCardId) {
      const idx = filteredCards.findIndex((c) => c.id === persisted.lastCardId);
      if (idx >= 0) {
        setFocusIndex(idx);
      }
    }
  }, [filteredCards, persisted.lastCardId]);

  // Keep focusIndex & listPage within bounds whenever filters change
  useEffect(() => {
    setFocusIndex((prev) => {
      if (filteredCards.length === 0) return 0;
      return Math.min(prev, filteredCards.length - 1);
    });
    setListPage(1);
  }, [topicFilter, statusFilter, searchQuery, shuffled, shuffleSeed, filteredCards.length]);

  const activeCard = filteredCards[focusIndex] ?? null;

  // Save last visited card ID
  useEffect(() => {
    if (!activeCard) return;
    setPersisted((prev) =>
      prev.lastCardId === activeCard.id ? prev : { ...prev, lastCardId: activeCard.id }
    );
  }, [activeCard]);

  // HD vector SVG reactions render synchronously with 0ms latency — no PDF prefetch needed.

  const handleToggleReveal = useCallback((num: number) => {
    setRevealedSlots((prev) => ({ ...prev, [num]: !prev[num] }));
  }, []);

  const handleSetStatus = useCallback((num: number, next?: SlotStatus) => {
    setPersisted((prev) => {
      const updated = { ...prev.slotStatus };
      if (!next) {
        delete updated[num];
      } else {
        updated[num] = next;
      }
      return { ...prev, slotStatus: updated };
    });
  }, []);

  const handleToggleCardAll = useCallback((card: TapRevealCard) => {
    setRevealedSlots((prev) => {
      const allOpen = card.answers.every((a) => prev[a.num]);
      const next = { ...prev };
      for (const a of card.answers) {
        next[a.num] = !allOpen;
      }
      return next;
    });
  }, []);

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(jumpInput.trim());
    if (!Number.isInteger(num) || num < 1 || num > 328) {
      onNotify?.('Enter a reaction number between 1 and 328.');
      return;
    }
    // Reset filters if needed so jump always succeeds
    const idxInFiltered = filteredCards.findIndex((c) => c.answers.some((a) => a.num === num));
    if (idxInFiltered >= 0) {
      setFocusIndex(idxInFiltered);
      setViewMode('focus');
      setJumpInput('');
      return;
    }
    setTopicFilter('all');
    setStatusFilter('all');
    setSearchQuery('');
    setShuffled(false);
    const globalIdx = ORGANIC_CONVERSION_CARDS.findIndex((c) =>
      c.answers.some((a) => a.num === num)
    );
    if (globalIdx >= 0) {
      setFocusIndex(globalIdx);
      setViewMode('focus');
      setJumpInput('');
    }
  };

  // Keyboard shortcuts in Focus Mode (Space to reveal next hidden blank, ArrowLeft/Right to navigate)
  useEffect(() => {
    if (showIntro || viewMode !== 'focus' || !activeCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setFocusIndex((i) => Math.min(filteredCards.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setFocusIndex((i) => Math.max(0, i - 1));
      } else if (e.key === ' ') {
        e.preventDefault();
        const firstHidden = activeCard.answers.find((a) => !revealedSlots[a.num]);
        if (firstHidden) {
          handleToggleReveal(firstHidden.num);
        } else {
          handleToggleCardAll(activeCard);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    showIntro,
    viewMode,
    activeCard,
    filteredCards.length,
    revealedSlots,
    handleToggleReveal,
    handleToggleCardAll,
  ]);

  const totalListPages = Math.max(1, Math.ceil(filteredCards.length / PAGE_SIZE));
  const pagedListCards = useMemo(() => {
    const start = (listPage - 1) * PAGE_SIZE;
    return filteredCards.slice(start, start + PAGE_SIZE);
  }, [filteredCards, listPage]);

  const masteryPct = Math.round((masteredCount / totalBlanks) * 100);

  return (
    <div className="space-y-5">
      {/* Full-Screen Animated Chemistry Lab Intro */}
      {showIntro && (
        <OrganicLabIntro
          key={introKey}
          onComplete={() => setShowIntro(false)}
        />
      )}

      {/* Header & Progress Overview */}
      <section className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800/90 bg-white dark:bg-[#14151D] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <span>Organic Chemistry Practical Bench</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">328 NCERT Conversions</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              Organic Lab
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl">
              Recall the organic product first, then tap any numbered slot to reveal the exact NCERT structural solution.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <button
              type="button"
              onClick={() => {
                startOrganicLabIntroMusic();
                setIntroKey((k) => k + 1);
                setShowIntro(true);
              }}
              className="h-9 px-3.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Play className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Replay Intro</span>
            </button>

            {/* Focus vs List Segmented Switch */}
            <div className="flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => setViewMode('focus')}
                className={`h-7 px-3 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  viewMode === 'focus'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-2xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Lab Bench</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('sequence')}
                className={`h-7 px-3 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  viewMode === 'sequence'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-2xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>All List</span>
              </button>
            </div>
          </div>
        </div>

        {/* Clean Unboxed Progress Metrics & Bar */}
        <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 space-y-2.5">
          <div className="flex items-center justify-between gap-3 flex-wrap text-xs text-zinc-600 dark:text-zinc-400">
            <div className="flex items-center gap-2 flex-wrap">
              <span>
                <strong className="font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
                  {masteredCount}
                </strong>{' '}
                / <span className="font-mono tabular-nums">{totalBlanks}</span> mastered
              </span>
              <span aria-hidden="true">·</span>
              <span>
                <strong className="font-mono tabular-nums text-amber-600 dark:text-amber-400">
                  {reviseCount}
                </strong>{' '}
                to revise
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums font-semibold text-zinc-900 dark:text-zinc-100">
                {masteryPct}% complete
              </span>
            </div>

            {masteredCount + reviseCount > 0 && (
              <div className="flex items-center gap-2">
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="text-xs text-zinc-500 hover:text-rose-600 dark:text-zinc-400 dark:hover:text-rose-400 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Reset progress
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-rose-600 dark:text-rose-400 font-medium">
                      Clear all marks?
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setPersisted({ slotStatus: {} });
                        setRevealedSlots({});
                        setConfirmReset(false);
                        onNotify?.('Organic Lab mastery progress cleared.');
                      }}
                      className="px-2.5 py-1 rounded-md bg-rose-600 text-white text-xs font-medium hover:bg-rose-700 cursor-pointer"
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-2 py-1 rounded-md text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-500 transition-[width] duration-300 ease-out"
              style={{ width: `${masteryPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Chapter Filter Strip + Search + Status + Jump */}
      <section className="space-y-3">
        {/* Topic Filter Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          <button
            type="button"
            onClick={() => setTopicFilter('all')}
            className={`h-9 px-3.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              topicFilter === 'all'
                ? 'border-emerald-600 bg-emerald-600 text-white'
                : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700'
            }`}
          >
            All Chapters (328)
          </button>
          {ORGANIC_CONVERSION_TOPICS.map((topic) => {
            const active = topicFilter === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => setTopicFilter(topic.id)}
                className={`h-9 px-3.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700'
                }`}
              >
                {topic.shortLabel}{' '}
                <span className="font-mono opacity-80">{topic.rangeLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Search, Status Filter, Shuffle & Quick Jump */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search reaction name or blank # (e.g. Aldol, Sandmeyer, 142)..."
              className="w-full h-10 pl-10 pr-9 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Status Filter Segmented Buttons */}
            <div className="flex items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
              {(
                [
                  ['all', 'All'],
                  ['unmastered', 'Pending'],
                  ['revise', 'Revise'],
                  ['mastered', 'Mastered'],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setStatusFilter(val)}
                  className={`h-8 px-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    statusFilter === val
                      ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-2xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                if (shuffled) {
                  setShuffled(false);
                } else {
                  setShuffleSeed((s) => s + 1);
                  setShuffled(true);
                }
              }}
              className={`h-10 px-3 rounded-xl border text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                shuffled
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700'
              }`}
              title="Shuffle reaction order"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>{shuffled ? 'Shuffled' : 'Shuffle'}</span>
            </button>

            <form onSubmit={handleJumpSubmit} className="flex items-center gap-1.5">
              <input
                type="number"
                min={1}
                max={328}
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                placeholder="#1–328"
                aria-label="Jump to reaction blank number"
                className="w-20 h-10 px-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-xs font-mono tabular-nums text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500"
              />
              <button
                type="submit"
                className="h-10 px-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] hover:bg-zinc-50 dark:hover:bg-zinc-800 text-xs font-medium text-zinc-800 dark:text-zinc-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Go
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Main Content Stage: Empty State, Lab Bench Focus Mode, or Sequence List Mode */}
      {filteredCards.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] p-10 text-center space-y-3">
          <FlaskConical className="w-8 h-8 mx-auto text-zinc-400" />
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            No organic reactions match this filter
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Clear your search or switch back to All Chapters to continue drilling.
          </p>
          <button
            type="button"
            onClick={() => {
              setTopicFilter('all');
              setStatusFilter('all');
              setSearchQuery('');
              setShuffled(false);
            }}
            className="h-9 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium transition-colors cursor-pointer"
          >
            Show All 328 Reactions
          </button>
        </div>
      ) : viewMode === 'focus' && activeCard ? (
        /* LAB BENCH FOCUS MODE (1-by-1 High Concentration Tap-to-Reveal) */
        <section className="space-y-4">
          <div className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800/90 bg-white dark:bg-[#14151D] overflow-hidden">
            {/* Card Meta Header */}
            <div className="px-5 py-4 border-b border-zinc-100 dark:border-zinc-800/80 flex items-start justify-between gap-3 flex-wrap">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 flex-wrap">
                  <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                    Reaction {focusIndex + 1} / {filteredCards.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{TOPIC_LABEL_MAP[activeCard.topicId]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    Blanks {formatBlankRange(activeCard)}
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-semibold text-zinc-950 dark:text-zinc-50 leading-snug">
                  {activeCard.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => handleToggleCardAll(activeCard)}
                className="h-9 px-3.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {activeCard.answers.every((a) => revealedSlots[a.num]) ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Hide All</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Reveal All</span>
                  </>
                )}
              </button>
            </div>

            {/* HD Vector Redrawn Organic Reaction Diagram */}
            <div className="p-4 sm:p-6 space-y-5">
              <div className="rounded-xl bg-zinc-50/75 dark:bg-[#101218] border border-zinc-200/90 dark:border-zinc-800 px-4 py-6 sm:px-6 sm:py-7 flex items-center justify-center overflow-x-auto min-h-[128px]">
                {ORGANIC_LAB_QUESTIONS[activeCard.order] ? (
                  <OrganicChemRenderer
                    nodes={ORGANIC_LAB_QUESTIONS[activeCard.order]}
                    revealedNums={revealedSlots}
                    onBlankClick={handleToggleReveal}
                  />
                ) : (
                  <span className="text-xs text-zinc-400">Reaction diagram unavailable.</span>
                )}
              </div>

              {/* Tap-to-Reveal Answer Slots */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 px-0.5">
                  <span className="font-medium">
                    Tap {activeCard.answers.length > 1 ? 'each slot' : 'below'} to reveal the NCERT product
                  </span>
                  <span className="hidden sm:inline font-mono">
                    Space: Reveal · ←/→: Navigate
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {activeCard.answers.map((slot) => (
                    <OrganicAnswerSlot
                      key={slot.num}
                      num={slot.num}
                      revealed={Boolean(revealedSlots[slot.num])}
                      status={persisted.slotStatus[slot.num]}
                      onToggleReveal={handleToggleReveal}
                      onSetStatus={handleSetStatus}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Navigation Controls */}
            <div className="px-5 py-4 border-t border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/70 dark:bg-[#111218] flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={focusIndex <= 0}
                onClick={() => setFocusIndex((i) => Math.max(0, i - 1))}
                className="h-10 px-4 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-100 inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                {focusIndex + 1} / {filteredCards.length}
              </span>

              <button
                type="button"
                disabled={focusIndex >= filteredCards.length - 1}
                onClick={() => setFocusIndex((i) => Math.min(filteredCards.length - 1, i + 1))}
                className="h-10 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
              >
                <span>Next Reaction</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      ) : (
        /* SEQUENCE LIST MODE */
        <section className="space-y-4">
          <div className="space-y-4">
            {pagedListCards.map((card) => {
              const allRevealed = card.answers.every((a) => revealedSlots[a.num]);
              return (
                <article
                  key={card.id}
                  className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800/90 bg-white dark:bg-[#14151D] overflow-hidden"
                >
                  <div className="px-4 sm:px-5 py-3.5 border-b border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-3 flex-wrap">
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                        <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                          {formatBlankRange(card)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{TOPIC_LABEL_MAP[card.topicId]}</span>
                      </div>
                      <h3 className="text-sm sm:text-base font-semibold text-zinc-950 dark:text-zinc-50">
                        {card.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleCardAll(card)}
                      className="h-8 px-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {allRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{allRevealed ? 'Hide' : 'Reveal All'}</span>
                    </button>
                  </div>

                  <div className="p-4 sm:p-5 space-y-3.5">
                    <div className="rounded-xl bg-zinc-50/75 dark:bg-[#101218] border border-zinc-200/90 dark:border-zinc-800 px-4 py-5 flex items-center justify-center overflow-x-auto">
                      {ORGANIC_LAB_QUESTIONS[card.order] ? (
                        <OrganicChemRenderer
                          nodes={ORGANIC_LAB_QUESTIONS[card.order]}
                          revealedNums={revealedSlots}
                          onBlankClick={handleToggleReveal}
                          size="question"
                        />
                      ) : (
                        <span className="text-xs text-zinc-400">Reaction diagram unavailable.</span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      {card.answers.map((slot) => (
                        <OrganicAnswerSlot
                          key={slot.num}
                          num={slot.num}
                          revealed={Boolean(revealedSlots[slot.num])}
                          status={persisted.slotStatus[slot.num]}
                          onToggleReveal={handleToggleReveal}
                          onSetStatus={handleSetStatus}
                        />
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Pagination Footer */}
          {totalListPages > 1 && (
            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                disabled={listPage <= 1}
                onClick={() => {
                  setListPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="h-9 px-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-xs font-medium text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev Page</span>
              </button>

              <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                Page {listPage} of {totalListPages}
              </span>

              <button
                type="button"
                disabled={listPage >= totalListPages}
                onClick={() => {
                  setListPage((p) => Math.min(totalListPages, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="h-9 px-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-xs font-medium text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span>Next Page</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
