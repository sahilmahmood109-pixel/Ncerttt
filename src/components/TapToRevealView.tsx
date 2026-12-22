import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { User } from 'firebase/auth';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FlaskConical,
  Layers,
  List,
  RotateCcw,
  Search,
  Shuffle,
  X,
} from 'lucide-react';
import {
  ORGANIC_CONVERSION_CARDS,
  ORGANIC_CONVERSION_TOPICS,
  OrganicConversionTopicId,
  TAP_REVEAL_DECKS,
  TAP_REVEAL_SUBJECTS,
  TOTAL_TAP_REVEAL_ITEMS,
  TapRevealCard,
  TapRevealSubjectId,
} from '../data/tapReveal';
import { BIOLOGY_PDF_CHAPTERS } from '../data/biologyPdfChapters';
import { RecordAiUsageLogInput } from '../utils/cloudSync';
import { BiologyPdfTapReveal } from './BiologyPdfTapReveal';
import { TapRevealNcertAiPanel } from './TapRevealNcertAiPanel';
import { ReadingFocusBar } from './ReadingFocusBar';

type SlotStatus = 'mastered' | 'revise';
type FilterStatus = 'all' | 'unmastered' | 'revise' | 'mastered';
type ViewMode = 'sequence' | 'focus';

interface PersistedTapRevealState {
  slotStatus: Record<number, SlotStatus>;
  lastCardId?: string;
}

const STORAGE_KEY = 'ncert_tap_reveal_progress_v1';
const PAGE_SIZE = 20;

function loadTapRevealProgress(): PersistedTapRevealState {
  if (typeof window === 'undefined') return { slotStatus: {} };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { slotStatus: {} };
    const parsed = JSON.parse(raw) as Partial<PersistedTapRevealState>;
    return {
      slotStatus:
        parsed.slotStatus && typeof parsed.slotStatus === 'object' ? parsed.slotStatus : {},
      lastCardId: typeof parsed.lastCardId === 'string' ? parsed.lastCardId : undefined,
    };
  } catch {
    return { slotStatus: {} };
  }
}

function saveTapRevealProgress(state: PersistedTapRevealState) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

const TOPIC_LABEL_MAP: Record<OrganicConversionTopicId, string> = {
  haloalkanes: 'Haloalkanes & Haloarenes',
  alcohols: 'Alcohols, Phenols & Ethers',
  aldehydes: 'Aldehydes, Ketones & Carboxylic Acids',
  amines: 'Amines & Diazonium Salts',
  hydrocarbons: 'Hydrocarbons',
};

function formatRangeBadge(card: TapRevealCard): string {
  if (card.answers.length === 1) {
    return `(${card.answers[0].num})`;
  }
  const first = card.answers[0].num;
  const last = card.answers[card.answers.length - 1].num;
  return `(${first})–(${last})`;
}

interface ChemistryPlateImageProps {
  src: string;
  alt: string;
  compact?: boolean;
}

const ChemistryPlateImage: React.FC<ChemistryPlateImageProps> = React.memo(({ src, alt, compact }) => {
  const [failed, setFailed] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    setFailed(false);
    setRetryCount(0);
  }, [src]);

  const effectiveSrc = retryCount > 0 ? `${src}${src.includes('?') ? '&' : '?'}r=${retryCount}` : src;

  if (failed) {
    return (
      <div className="w-full py-5 px-4 rounded-lg bg-zinc-50 border border-dashed border-zinc-300 text-center space-y-2">
        <p className="text-xs text-zinc-500">Could not load diagram ({alt})</p>
        <button
          type="button"
          onClick={() => {
            setFailed(false);
            setRetryCount((c) => c + 1);
          }}
          className="px-3 py-1 text-xs font-medium rounded-md border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100 transition-colors cursor-pointer"
        >
          Tap to Retry
        </button>
      </div>
    );
  }

  return (
    <img
      src={effectiveSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`block max-w-full h-auto object-contain select-none ${
        compact ? 'max-h-40 sm:max-h-48' : 'max-h-80 sm:max-h-96'
      }`}
    />
  );
});

interface AnswerSlotMaskProps {
  cardId: string;
  num: number;
  answerImg: string;
  revealed: boolean;
  status?: SlotStatus;
  onToggleReveal: (num: number) => void;
  onSetStatus: (num: number, next?: SlotStatus) => void;
  onAskNcertLine?: (cardId: string, num: number) => void;
}

const AnswerSlotMask: React.FC<AnswerSlotMaskProps> = React.memo(({
  cardId,
  num,
  answerImg,
  revealed,
  status,
  onToggleReveal,
  onSetStatus,
  onAskNcertLine,
}) => {
  return (
    <div
      className={`rounded-xl border transition-colors ${
        revealed
          ? status === 'mastered'
            ? 'border-emerald-500/40 bg-emerald-500/[0.04] dark:bg-emerald-500/[0.06]'
            : status === 'revise'
            ? 'border-amber-500/40 bg-amber-500/[0.04] dark:bg-amber-500/[0.06]'
            : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50'
          : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#17171B]'
      }`}
    >
      {!revealed ? (
        <button
          type="button"
          onClick={() => onToggleReveal(num)}
          className="w-full min-h-[72px] px-4 py-3.5 rounded-xl flex items-center justify-between gap-3 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 hover:bg-zinc-100/90 dark:hover:bg-zinc-800/70 transition-colors"
          aria-expanded={false}
          aria-label={`Tap to reveal answer (${num})`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-lg bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 font-mono text-xs font-semibold tabular-nums flex items-center justify-center shrink-0">
              ({num})
            </span>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <span>Tap to Reveal Answer</span>
              </div>
              <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-2">
                <span>Answer masked</span>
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

          <div className="flex items-center gap-2 shrink-0 text-zinc-600 dark:text-zinc-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
            <Eye className="w-4 h-4" />
            <span className="text-xs font-medium hidden sm:inline whitespace-nowrap">Reveal</span>
          </div>
        </button>
      ) : (
        <div className="p-3 sm:p-3.5 space-y-3">
          <div className="flex items-center justify-between gap-2">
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
                    Revise again
                  </span>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={() => onToggleReveal(num)}
              className="px-2.5 py-1.5 text-xs font-medium rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              aria-expanded={true}
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>Mask</span>
            </button>
          </div>

          {/* Crisp textbook answer plate (always pure white so NCERT colour formulas stay sharp in dark mode) */}
          <motion.div
            initial={{ opacity: 0.35, filter: 'blur(8px)', scale: 0.98 }}
            animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-lg bg-white border border-zinc-200/90 dark:border-zinc-700/80 px-3.5 py-3 flex items-center justify-start overflow-x-auto origin-center"
          >
            <ChemistryPlateImage
              src={answerImg}
              alt={`NCERT Organic Conversion Solution (${num})`}
              compact
            />
          </motion.div>

          {/* Self-check Mastery Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            {onAskNcertLine ? (
              <button
                type="button"
                onClick={() => onAskNcertLine(cardId, num)}
                className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-emerald-500/35 bg-emerald-500/[0.07] hover:bg-emerald-500/[0.14] text-emerald-800 dark:text-emerald-300 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>NCERT Line</span>
              </button>
            ) : (
              <span />
            )}

            <div className="flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => onSetStatus(num, status === 'revise' ? undefined : 'revise')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  status === 'revise'
                    ? 'border-amber-500/50 bg-amber-500/15 text-amber-800 dark:text-amber-300'
                    : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{status === 'revise' ? 'Marked Revise' : 'Revise Again'}</span>
              </button>
              <button
                type="button"
                onClick={() => onSetStatus(num, status === 'mastered' ? undefined : 'mastered')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  status === 'mastered'
                    ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                    : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                <span>{status === 'mastered' ? 'Mastered' : 'Got It'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

interface TapToRevealViewProps {
  authUser?: User | null;
  authUserId?: string | null;
  onRecordApiUsage?: (usage: RecordAiUsageLogInput) => void;
}

export const TapToRevealView: React.FC<TapToRevealViewProps> = ({
  authUser,
  authUserId,
  onRecordApiUsage,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<TapRevealSubjectId>('biology');
  const [selectedTopic, setSelectedTopic] = useState<'all' | OrganicConversionTopicId>('all');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('sequence');
  const [searchQuery, setSearchQuery] = useState('');
  const [jumpInput, setJumpInput] = useState('');
  const [page, setPage] = useState(1);
  const [focusIndex, setFocusIndex] = useState(0);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [revealedSlots, setRevealedSlots] = useState<Record<number, boolean>>({});
  const [aiSlotFocusByCard, setAiSlotFocusByCard] = useState<
    Record<string, { num: number | null; nonce: number }>
  >({});
  const [persisted, setPersisted] = useState<PersistedTapRevealState>(() =>
    loadTapRevealProgress(),
  );
  const topRef = useRef<HTMLDivElement>(null);
  const jumpTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (jumpTimerRef.current) {
        window.clearTimeout(jumpTimerRef.current);
      }
    };
  }, []);

  const handleAskSlotNcertLine = useCallback((cardId: string, num: number) => {
    setAiSlotFocusByCard((prev) => ({
      ...prev,
      [cardId]: { num, nonce: (prev[cardId]?.nonce ?? 0) + 1 },
    }));
  }, []);

  const handleClearSlotNcertFocus = useCallback((cardId: string) => {
    setAiSlotFocusByCard((prev) => ({
      ...prev,
      [cardId]: { num: null, nonce: prev[cardId]?.nonce ?? 0 },
    }));
  }, []);

  useEffect(() => {
    saveTapRevealProgress(persisted);
  }, [persisted]);

  const toggleRevealSlot = useCallback((num: number) => {
    setRevealedSlots((prev) => ({ ...prev, [num]: !prev[num] }));
  }, []);

  const setCardRevealAll = useCallback((card: TapRevealCard, reveal: boolean) => {
    setRevealedSlots((prev) => {
      const next = { ...prev };
      for (const a of card.answers) {
        next[a.num] = reveal;
      }
      return next;
    });
    setPersisted((prev) =>
      prev.lastCardId === card.id ? prev : { ...prev, lastCardId: card.id },
    );
  }, []);

  const handleSetSlotStatus = useCallback((num: number, next?: SlotStatus) => {
    setPersisted((prev) => {
      const slotStatus = { ...prev.slotStatus };
      if (!next) {
        delete slotStatus[num];
      } else {
        slotStatus[num] = next;
      }
      return { ...prev, slotStatus };
    });
  }, []);

  const stats = useMemo(() => {
    let mastered = 0;
    let revise = 0;
    for (let n = 1; n <= TOTAL_TAP_REVEAL_ITEMS; n++) {
      const st = persisted.slotStatus[n];
      if (st === 'mastered') mastered++;
      else if (st === 'revise') revise++;
    }
    return {
      mastered,
      revise,
      remaining: TOTAL_TAP_REVEAL_ITEMS - mastered,
      pct: Math.round((mastered / TOTAL_TAP_REVEAL_ITEMS) * 100),
    };
  }, [persisted.slotStatus]);

  const topicCounts = useMemo(() => {
    const map: Record<OrganicConversionTopicId, number> = {
      haloalkanes: 0,
      alcohols: 0,
      aldehydes: 0,
      amines: 0,
      hydrocarbons: 0,
    };
    for (const c of ORGANIC_CONVERSION_CARDS) {
      map[c.topicId] += c.answers.length;
    }
    return map;
  }, []);

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const numMatch = q.match(/^#?\(?(\d+)\)?$/);
    const exactNum = numMatch ? Number(numMatch[1]) : null;

    const list = ORGANIC_CONVERSION_CARDS.filter((card) => {
      if (selectedTopic !== 'all' && card.topicId !== selectedTopic) return false;

      if (statusFilter === 'mastered') {
        if (!card.answers.every((a) => persisted.slotStatus[a.num] === 'mastered')) return false;
      } else if (statusFilter === 'revise') {
        if (!card.answers.some((a) => persisted.slotStatus[a.num] === 'revise')) return false;
      } else if (statusFilter === 'unmastered') {
        if (card.answers.every((a) => persisted.slotStatus[a.num] === 'mastered')) return false;
      }

      if (q) {
        if (exactNum !== null) {
          return card.answers.some((a) => a.num === exactNum);
        }
        const hay = `${card.title} ${TOPIC_LABEL_MAP[card.topicId]} ${card.answers
          .map((a) => `(${a.num})`)
          .join(' ')}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });

    if (shuffledOrder && viewMode === 'focus') {
      const idxMap = new Map(shuffledOrder.map((id, i) => [id, i]));
      return [...list].sort(
        (a, b) => (idxMap.get(a.id) ?? 9999) - (idxMap.get(b.id) ?? 9999),
      );
    }

    return list;
  }, [selectedTopic, statusFilter, searchQuery, persisted.slotStatus, shuffledOrder, viewMode]);

  const totalPages = Math.max(1, Math.ceil(filteredCards.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const skipNextPageResetRef = useRef(false);
  useEffect(() => {
    if (skipNextPageResetRef.current) {
      skipNextPageResetRef.current = false;
      return;
    }
    setPage(1);
    setFocusIndex(0);
  }, [selectedTopic, statusFilter, searchQuery]);

  const visiblePageCards = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredCards.slice(start, start + PAGE_SIZE);
  }, [filteredCards, safePage]);

  const safeFocusIdx = Math.min(focusIndex, Math.max(0, filteredCards.length - 1));
  const activeFocusCard = filteredCards[safeFocusIdx] ?? null;

  const pageHasAnyRevealed = useMemo(
    () =>
      visiblePageCards.some((card) => card.answers.some((a) => Boolean(revealedSlots[a.num]))),
    [visiblePageCards, revealedSlots],
  );

  const handleToggleRevealPage = () => {
    const nextReveal = !pageHasAnyRevealed;
    setRevealedSlots((prev) => {
      const next = { ...prev };
      for (const card of visiblePageCards) {
        for (const a of card.answers) {
          next[a.num] = nextReveal;
        }
      }
      return next;
    });
  };

  const handleMaskAllGlobal = () => {
    setRevealedSlots({});
  };

  const handleJumpToNumber = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(jumpInput.replace(/[^\d]/g, ''));
    if (!num || num < 1 || num > TOTAL_TAP_REVEAL_ITEMS) return;
    if (selectedTopic !== 'all' || statusFilter !== 'all' || searchQuery !== '') {
      skipNextPageResetRef.current = true;
    }
    setSelectedTopic('all');
    setStatusFilter('all');
    setSearchQuery('');
    setShuffledOrder(null);
    const cardIndex = ORGANIC_CONVERSION_CARDS.findIndex((c) =>
      c.answers.some((a) => a.num === num),
    );
    if (cardIndex < 0) return;
    if (viewMode === 'focus') {
      setFocusIndex(cardIndex);
    } else {
      const targetPage = Math.floor(cardIndex / PAGE_SIZE) + 1;
      setPage(targetPage);
      if (jumpTimerRef.current) window.clearTimeout(jumpTimerRef.current);
      jumpTimerRef.current = window.setTimeout(() => {
        jumpTimerRef.current = null;
        const el = document.getElementById(`tap-card-${ORGANIC_CONVERSION_CARDS[cardIndex].id}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    }
    setJumpInput('');
  };

  const handleToggleShuffle = () => {
    if (shuffledOrder) {
      setShuffledOrder(null);
      setFocusIndex(0);
    } else {
      const ids = ORGANIC_CONVERSION_CARDS.map((c) => c.id);
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
      setShuffledOrder(ids);
      setFocusIndex(0);
    }
  };

  const handleResetProgress = () => {
    setPersisted({ slotStatus: {} });
    setRevealedSlots({});
  };

  // Keyboard shortcuts in Focus Mode
  useEffect(() => {
    if (selectedSubject !== 'chemistry' || viewMode !== 'focus' || !activeFocusCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setFocusIndex((i) => Math.min(filteredCards.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setFocusIndex((i) => Math.max(0, i - 1));
      } else if (e.key === ' ') {
        e.preventDefault();
        const firstHidden = activeFocusCard.answers.find((a) => !revealedSlots[a.num]);
        if (firstHidden) {
          toggleRevealSlot(firstHidden.num);
        } else {
          setCardRevealAll(activeFocusCard, false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    selectedSubject,
    viewMode,
    activeFocusCard,
    filteredCards.length,
    revealedSlots,
    toggleRevealSlot,
    setCardRevealAll,
  ]);

  const subjectDecks = useMemo(
    () => TAP_REVEAL_DECKS.filter((d) => d.subject === selectedSubject),
    [selectedSubject],
  );

  const goToPage = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    setPage(clamped);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
    <div ref={topRef} className="kyn-reading-surface kyn-reading-scale-content space-y-6">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
            Tap to Reveal
          </h1>
        </div>

        {/* Subject Selector */}
        <div
          role="tablist"
          aria-label="Subjects"
          className="inline-flex items-center gap-1 p-1 rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-100/90 dark:bg-[#131316] self-start lg:self-auto overflow-x-auto max-w-full"
        >
          {TAP_REVEAL_SUBJECTS.map((subj) => {
            const active = selectedSubject === subj.id;
            const badgeText =
              subj.id === 'biology'
                ? `${BIOLOGY_PDF_CHAPTERS.length} Ch.`
                : subj.id === 'chemistry'
                ? '328'
                : null;
            return (
              <button
                key={subj.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedSubject(subj.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-extrabold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? subj.id === 'chemistry'
                      ? 'bg-teal-500 text-white border-b-2 border-teal-700'
                      : 'bg-emerald-500 text-white border-b-2 border-emerald-700'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                <span>{subj.label}</span>
                {badgeText && (
                  <span
                    className={`text-[11px] font-mono tabular-nums ${
                      active
                        ? 'text-white/90'
                        : subj.id === 'chemistry'
                        ? 'text-teal-600 dark:text-teal-400'
                        : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {badgeText}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Biology PDF Tap-to-Reveal Studio */}
      {selectedSubject === 'biology' ? (
        <BiologyPdfTapReveal
          authUser={authUser}
          authUserId={authUserId}
          onRecordApiUsage={onRecordApiUsage}
        />
      ) : selectedSubject !== 'chemistry' ? (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-xl">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {TAP_REVEAL_SUBJECTS.find((s) => s.id === selectedSubject)?.label} · Tap to Reveal Deck
              </p>
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                {subjectDecks[0]?.title ?? 'Deck Ready for Your PDFs'}
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {TAP_REVEAL_SUBJECTS.find((s) => s.id === selectedSubject)?.description}. Upload a
                Question PDF and Answer PDF anytime and we will add them here with the same
                sequential Tap-to-Reveal masking.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setSelectedSubject('biology')}
                className="px-4 py-2.5 text-sm font-medium rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-500/15 transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Open Biology PDF</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedSubject('chemistry')}
                className="px-4 py-2.5 text-sm font-medium rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer"
              >
                <FlaskConical className="w-4 h-4" />
                <span>Open Organic Chemistry (328)</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Chemistry Active Deck + Progress Strip */}
          <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs text-zinc-500 dark:text-zinc-400 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span className="font-extrabold text-teal-600 dark:text-teal-400">
                    Organic Chemistry
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Class XI &amp; XII NCERT Conversions</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">220 Reaction Sets · 328 Masked Blanks</span>
                </div>
                <h2 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-50">
                  Sequential NCERT Organic Conversions (1)–(328)
                </h2>
              </div>

              {/* Clean Metric Summary */}
              <div className="flex flex-wrap items-center gap-5 text-sm">
                <div>
                  <div className="text-xs font-bold text-zinc-500 dark:text-zinc-400">Mastered</div>
                  <div className="font-black font-mono tabular-nums text-teal-600 dark:text-teal-400">
                    {stats.mastered} / {TOTAL_TAP_REVEAL_ITEMS}
                  </div>
                </div>
                <div className="h-7 w-px bg-zinc-200 dark:bg-zinc-800" aria-hidden="true" />
                <div>
                  <div className="text-xs font-bold text-zinc-500 dark:text-zinc-400">Revise List</div>
                  <div className="font-black font-mono tabular-nums text-amber-600 dark:text-amber-400">
                    {stats.revise}
                  </div>
                </div>
                <div className="h-7 w-px bg-zinc-200 dark:bg-zinc-800" aria-hidden="true" />
                <div>
                  <div className="text-xs font-bold text-zinc-500 dark:text-zinc-400">Completion</div>
                  <div className="font-black font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                    {stats.pct}%
                  </div>
                </div>
              </div>
            </div>

            {/* Linear Mastery Progress Bar */}
            <div className="space-y-1.5">
              <div className="h-3.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden p-0.5">
                <div
                  className="relative h-full rounded-full bg-teal-500 transition-all duration-300 overflow-hidden"
                  style={{ width: `${stats.pct}%` }}
                >
                  <div className="h-1 w-full rounded-full bg-white/30 mt-0.5" />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span>
                  Other Chemistry decks (Inorganic Reactions · Physical Formulas) will appear here
                  as you upload PDFs.
                </span>
                {stats.mastered + stats.revise > 0 && (
                  <button
                    type="button"
                    onClick={handleResetProgress}
                    className="text-zinc-500 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Reset mastery progress
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Chapter Filter Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSelectedTopic('all')}
              className={`px-3.5 py-2 text-xs font-extrabold rounded-xl border-2 border-b-[3px] active:translate-y-[1px] transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                selectedTopic === 'all'
                  ? 'border-teal-600 border-b-teal-700 bg-teal-500 text-white'
                  : 'border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-900 bg-white dark:bg-[#14151D] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900'
              }`}
            >
              All Chapters ({TOTAL_TAP_REVEAL_ITEMS})
            </button>
            {ORGANIC_CONVERSION_TOPICS.map((topic) => {
              const active = selectedTopic === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedTopic(topic.id)}
                  className={`px-3.5 py-2 text-xs font-extrabold rounded-xl border-2 border-b-[3px] active:translate-y-[1px] transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-teal-600 border-b-teal-700 bg-teal-500 text-white'
                      : 'border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-900 bg-white dark:bg-[#14151D] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900'
                  }`}
                >
                  {topic.shortLabel} ({topicCounts[topic.id]})
                </button>
              );
            })}
          </div>

          {/* Search, Filter & Mode Toolbar */}
          <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-3.5 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 flex-1">
              {/* Search by name or number */}
              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search reaction name or number (e.g. Aldol, Sandmeyer, 80)..."
                  className="w-full pl-9 pr-8 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Jump directly to reaction number */}
              <form onSubmit={handleJumpToNumber} className="flex items-center gap-1.5 shrink-0">
                <input
                  type="text"
                  inputMode="numeric"
                  value={jumpInput}
                  onChange={(e) => setJumpInput(e.target.value)}
                  placeholder="Go to #1–328"
                  className="w-28 px-3 py-2 text-xs font-mono tabular-nums rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                />
                <button
                  type="submit"
                  className="px-3 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Jump
                </button>
              </form>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Status filter */}
              <div className="inline-flex items-center gap-0.5 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800">
                {(
                  [
                    ['all', 'All'],
                    ['unmastered', 'Unmastered'],
                    ['revise', 'Revise'],
                    ['mastered', 'Mastered'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setStatusFilter(id)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      statusFilter === id
                        ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-sm'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* View Mode Switcher */}
              <div className="inline-flex items-center gap-0.5 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setViewMode('sequence')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                    viewMode === 'sequence'
                      ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  <span>Sequence</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('focus')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                    viewMode === 'focus'
                      ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Focus Card</span>
                </button>
              </div>

              {/* Global Mask / Reveal Page */}
              {viewMode === 'sequence' && visiblePageCards.length > 0 && (
                <button
                  type="button"
                  onClick={handleToggleRevealPage}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181C] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer"
                >
                  {pageHasAnyRevealed ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Mask Page</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>Reveal Page</span>
                    </>
                  )}
                </button>
              )}

              {Object.values(revealedSlots).some(Boolean) && (
                <button
                  type="button"
                  onClick={handleMaskAllGlobal}
                  className="px-2.5 py-1.5 text-xs font-medium rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Mask All
                </button>
              )}
            </div>
          </div>

          {/* Empty Filter State */}
          {filteredCards.length === 0 ? (
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] p-10 text-center space-y-3">
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                No conversion reactions match this filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedTopic('all');
                  setStatusFilter('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 text-xs font-medium rounded-lg bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 cursor-pointer"
              >
                Show All 328 Conversions
              </button>
            </div>
          ) : viewMode === 'focus' && activeFocusCard ? (
            /* ==================== FOCUS CARD MODE ==================== */
            <div className="space-y-4">
              {/* Focus Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                <div className="flex items-center gap-2 font-mono tabular-nums">
                  <span>
                    Card {safeFocusIdx + 1} of {filteredCards.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Blank {formatRangeBadge(activeFocusCard)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleToggleShuffle}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                      shuffledOrder
                        ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>{shuffledOrder ? 'Shuffled' : 'Sequential'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const allOpen = activeFocusCard.answers.every(
                        (a) => revealedSlots[a.num],
                      );
                      setCardRevealAll(activeFocusCard, !allOpen);
                    }}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    {activeFocusCard.answers.every((a) => revealedSlots[a.num]) ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Mask Answers</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>Reveal All</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Focus Stage Card */}
              <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-5 sm:p-6 space-y-5">
                <div className="space-y-1">
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">
                      {formatRangeBadge(activeFocusCard)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{TOPIC_LABEL_MAP[activeFocusCard.topicId]}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                    {activeFocusCard.title}
                  </h3>
                </div>

                {/* Question Diagram Stage */}
                <div className="rounded-xl bg-white border border-zinc-200/90 dark:border-zinc-700/80 p-4 sm:p-5 flex items-center justify-center overflow-x-auto">
                  <ChemistryPlateImage
                    src={activeFocusCard.questionImg}
                    alt={`Organic conversion question ${formatRangeBadge(activeFocusCard)}: ${activeFocusCard.title}`}
                  />
                </div>

                {/* Masked / Revealed Answer Slots */}
                <div
                  className={`grid gap-3 ${
                    activeFocusCard.answers.length >= 2
                      ? 'grid-cols-1 md:grid-cols-2'
                      : 'grid-cols-1'
                  }`}
                >
                  {activeFocusCard.answers.map((slot) => (
                    <AnswerSlotMask
                      key={slot.num}
                      cardId={activeFocusCard.id}
                      num={slot.num}
                      answerImg={slot.answerImg}
                      revealed={Boolean(revealedSlots[slot.num])}
                      status={persisted.slotStatus[slot.num]}
                      onToggleReveal={toggleRevealSlot}
                      onSetStatus={handleSetSlotStatus}
                      onAskNcertLine={handleAskSlotNcertLine}
                    />
                  ))}
                </div>

                {/* Exact NCERT Lines AI Panel */}
                <TapRevealNcertAiPanel
                  card={activeFocusCard}
                  topicLabel={TOPIC_LABEL_MAP[activeFocusCard.topicId]}
                  focusNum={aiSlotFocusByCard[activeFocusCard.id]?.num ?? null}
                  triggerNonce={aiSlotFocusByCard[activeFocusCard.id]?.nonce ?? 0}
                  onClearFocusNum={() => handleClearSlotNcertFocus(activeFocusCard.id)}
                  onRecordApiUsage={onRecordApiUsage}
                />
              </div>

              {/* Focus Prev / Next Bar */}
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={safeFocusIdx === 0}
                  onClick={() => setFocusIndex((i) => Math.max(0, i - 1))}
                  className="px-4 py-2.5 text-sm font-medium rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-900 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <span className="text-xs text-zinc-500 dark:text-zinc-400 hidden sm:inline">
                  Space: reveal next · ← / →: navigate
                </span>
                <button
                  type="button"
                  disabled={safeFocusIdx >= filteredCards.length - 1}
                  onClick={() =>
                    setFocusIndex((i) => Math.min(filteredCards.length - 1, i + 1))
                  }
                  className="px-4 py-2.5 text-sm font-medium rounded-xl bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* ==================== SEQUENCE LIST MODE ==================== */
            <div className="space-y-4">
              {/* Top Pagination Summary */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="tabular-nums">
                  Showing {visiblePageCards.length} reaction sets (
                  {visiblePageCards.reduce((sum, c) => sum + c.answers.length, 0)} masked answers)
                  · Page {safePage} of {totalPages}
                </span>
                {totalPages > 1 && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => goToPage(safePage - 1)}
                      className="px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300 disabled:opacity-40 cursor-pointer flex items-center gap-1"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => goToPage(safePage + 1)}
                      className="px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300 disabled:opacity-40 cursor-pointer flex items-center gap-1"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Sequential Reaction Cards */}
              <div className="space-y-4">
                {visiblePageCards.map((card) => {
                  const allRevealed = card.answers.every((a) => Boolean(revealedSlots[a.num]));
                  const masteredCount = card.answers.filter(
                    (a) => persisted.slotStatus[a.num] === 'mastered',
                  ).length;

                  return (
                    <article
                      key={card.id}
                      id={`tap-card-${card.id}`}
                      className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-4 sm:p-5 space-y-4 [content-visibility:auto] [contain-intrinsic-size:320px]"
                    >
                      {/* Card Editorial Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-xs text-zinc-500 dark:text-zinc-400 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">
                              {formatRangeBadge(card)}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{TOPIC_LABEL_MAP[card.topicId]}</span>
                            {masteredCount > 0 && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-emerald-600 dark:text-emerald-400 font-medium tabular-nums">
                                  {masteredCount}/{card.answers.length} mastered
                                </span>
                              </>
                            )}
                          </div>
                          <h3 className="mt-0.5 text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-50">
                            {card.title}
                          </h3>
                        </div>

                        {card.answers.length > 1 && (
                          <button
                            type="button"
                            onClick={() => setCardRevealAll(card, !allRevealed)}
                            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
                          >
                            {allRevealed ? (
                              <>
                                <EyeOff className="w-3.5 h-3.5" />
                                <span>Mask All ({card.answers.length})</span>
                              </>
                            ) : (
                              <>
                                <Eye className="w-3.5 h-3.5" />
                                <span>Reveal All ({card.answers.length})</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>

                      {/* Two-Zone Layout: Question Diagram + Masked Answer Slots */}
                      <div
                        className={`grid gap-4 ${
                          card.answers.length === 1
                            ? 'grid-cols-1 lg:grid-cols-12 items-start'
                            : 'grid-cols-1'
                        }`}
                      >
                        {/* Question Diagram */}
                        <div
                          className={`rounded-xl bg-white border border-zinc-200/90 dark:border-zinc-700/80 px-3.5 py-3 flex items-center justify-start overflow-x-auto ${
                            card.answers.length === 1 ? 'lg:col-span-7' : ''
                          }`}
                        >
                          <ChemistryPlateImage
                            src={card.questionImg}
                            alt={`NCERT Organic Conversion ${formatRangeBadge(card)}: ${card.title}`}
                          />
                        </div>

                        {/* Masked Answer Slot(s) */}
                        <div
                          className={`grid gap-2.5 ${
                            card.answers.length === 1
                              ? 'lg:col-span-5 grid-cols-1'
                              : card.answers.length === 2
                              ? 'grid-cols-1 md:grid-cols-2'
                              : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
                          }`}
                        >
                          {card.answers.map((slot) => (
                            <AnswerSlotMask
                              key={slot.num}
                              cardId={card.id}
                              num={slot.num}
                              answerImg={slot.answerImg}
                              revealed={Boolean(revealedSlots[slot.num])}
                              status={persisted.slotStatus[slot.num]}
                              onToggleReveal={toggleRevealSlot}
                              onSetStatus={handleSetSlotStatus}
                              onAskNcertLine={handleAskSlotNcertLine}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Exact NCERT Lines AI Panel */}
                      <TapRevealNcertAiPanel
                        card={card}
                        topicLabel={TOPIC_LABEL_MAP[card.topicId]}
                        focusNum={aiSlotFocusByCard[card.id]?.num ?? null}
                        triggerNonce={aiSlotFocusByCard[card.id]?.nonce ?? 0}
                        onClearFocusNum={() => handleClearSlotNcertFocus(card.id)}
                        onRecordApiUsage={onRecordApiUsage}
                      />
                    </article>
                  );
                })}
              </div>

              {/* Bottom Pagination Bar */}
              {totalPages > 1 && (
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => goToPage(safePage - 1)}
                    className="px-4 py-2 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-900 disabled:opacity-40 cursor-pointer flex items-center gap-1.5"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous Page</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => goToPage(p)}
                        className={`w-8 h-8 text-xs font-mono tabular-nums rounded-lg border transition-colors cursor-pointer ${
                          p === safePage
                            ? 'border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950 font-semibold'
                            : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => goToPage(safePage + 1)}
                    className="px-4 py-2 text-sm font-medium rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 disabled:opacity-40 cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Next Page</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
    <ReadingFocusBar accent={selectedSubject === 'chemistry' ? 'teal' : 'emerald'} />
    </>
  );
};
