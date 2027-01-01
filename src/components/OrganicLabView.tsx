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
  Flame,
  FlaskConical,
  Gem,
  Layers,
  List,
  RotateCcw,
  Search,
  ShieldCheck,
  Shuffle,
  Volume2,
  VolumeX,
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
import { OrganicLessonPlayer, type LessonResult } from './OrganicLessonPlayer';
import { MOTION_EASE } from './MotionPrimitives';
import {
  playCorrectSfx,
  playTapSfx,
} from '../utils/organicGameSounds';
import {
  applyXpAndStreak,
  defaultGameState,
  loadOrganicGameState,
  saveOrganicGameState,
  type OrganicGameState,
  type OrganicPathNode,
  type SlotStatus,
} from '../utils/organicLabGame';

type FilterStatus = 'all' | 'unmastered' | 'revise' | 'mastered';
type BrowseViewMode = 'focus' | 'sequence';

const PAGE_SIZE = 15;
const TOTAL_BLANKS = 328;

const TOPIC_LABEL_MAP: Record<OrganicConversionTopicId, string> = {
  haloalkanes: 'Haloalkanes & Haloarenes',
  alcohols: 'Alcohols, Phenols & Ethers',
  aldehydes: 'Aldehydes, Ketones & Carboxylic Acids',
  amines: 'Amines & Diazonium Salts',
  hydrocarbons: 'Hydrocarbons',
};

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
        className={`rounded-2xl border-2 transition-colors duration-150 ${
          revealed
            ? status === 'mastered'
              ? 'border-emerald-400/70 dark:border-emerald-600/70 bg-emerald-500/[0.04] dark:bg-emerald-500/[0.07]'
              : status === 'revise'
              ? 'border-amber-400/70 dark:border-amber-600/70 bg-amber-500/[0.04] dark:bg-amber-500/[0.07]'
              : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#16171E]'
            : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-[#16171E]'
        }`}
      >
        {!revealed ? (
          <button
            type="button"
            onClick={() => onToggleReveal(num)}
            className="w-full min-h-[68px] px-4 py-3.5 rounded-2xl flex items-center justify-between gap-3 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 hover:bg-zinc-100/90 dark:hover:bg-zinc-800/70 transition-colors"
            aria-expanded={false}
            aria-label={`Tap to reveal answer (${num})`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-xl bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 font-mono text-xs font-bold tabular-nums flex items-center justify-center shrink-0">
                ({num})
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  Tap to Reveal Product
                </p>
                <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-2 flex-wrap">
                  <span>Hidden</span>
                  {status === 'mastered' && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                        Mastered
                      </span>
                    </>
                  )}
                  {status === 'revise' && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-amber-600 dark:text-amber-400 font-semibold">
                        Revise
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0 text-zinc-600 dark:text-zinc-300 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
              <Eye className="w-4 h-4" />
              <span className="text-xs font-semibold hidden sm:inline whitespace-nowrap">
                Reveal
              </span>
            </div>
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: MOTION_EASE }}
            className="p-3.5 sm:p-4 space-y-3"
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="font-mono font-bold text-zinc-900 dark:text-zinc-100 tabular-nums">
                  Answer ({num})
                </span>
                {status === 'mastered' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      Mastered
                    </span>
                  </>
                )}
                {status === 'revise' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-amber-600 dark:text-amber-400 font-semibold">
                      Revise Again
                    </span>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => onToggleReveal(num)}
                className="h-8 px-2.5 rounded-lg text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <EyeOff className="w-3.5 h-3.5" />
                <span>Hide</span>
              </button>
            </div>

            <div className="rounded-xl bg-white dark:bg-[#101218] border border-zinc-200/90 dark:border-zinc-800 px-4 py-3.5 flex items-center justify-start overflow-x-auto">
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
                className={`h-9 px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border border-b-4 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  status === 'revise'
                    ? 'border-amber-600 bg-amber-500 text-white'
                    : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:border-amber-400 hover:text-amber-600 dark:hover:text-amber-400'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Revise</span>
              </button>

              <button
                type="button"
                onClick={() => onSetStatus(num, status === 'mastered' ? undefined : 'mastered')}
                className={`h-9 px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border border-b-4 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  status === 'mastered'
                    ? 'border-emerald-700 bg-emerald-500 text-white'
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

export interface OrganicLabViewProps {
  introTriggerNonce?: number;
  onNotify?: (message: string) => void;
}

export const OrganicLabView: React.FC<OrganicLabViewProps> = ({
  onNotify,
}) => {
  const [game, setGame] = useState<OrganicGameState>(() => loadOrganicGameState());
  const [activeLesson, setActiveLesson] = useState<{
    node: OrganicPathNode;
    isPractice: boolean;
  } | null>(null);

  // Browse / All Reactions tab states
  const [topicFilter, setTopicFilter] = useState<'all' | OrganicConversionTopicId>('all');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [shuffled, setShuffled] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [browseMode, setBrowseMode] = useState<BrowseViewMode>('focus');
  const [focusIndex, setFocusIndex] = useState(0);
  const [listPage, setListPage] = useState(1);
  const [revealedSlots, setRevealedSlots] = useState<Record<number, boolean>>({});
  const [jumpInput, setJumpInput] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const initializedFromStorageRef = useRef(false);

  // Persist game state without blocking initial mount or click paints
  const didMountSaveRef = useRef(false);
  useEffect(() => {
    if (!didMountSaveRef.current) {
      didMountSaveRef.current = true;
      return;
    }
    const timer = window.setTimeout(() => {
      saveOrganicGameState(game);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [game]);

  const masteredCount = useMemo(() => {
    let mastered = 0;
    for (const val of Object.values(game.slotStatus)) {
      if (val === 'mastered') mastered++;
    }
    return mastered;
  }, [game.slotStatus]);

  const handleLessonComplete = useCallback(
    (result: LessonResult) => {
      setGame((prev) => {
        const withXp = applyXpAndStreak(prev, result.xpEarned);
        const nextStatus = { ...withXp.slotStatus };
        let newlyMastered = 0;

        for (const num of result.masteredNums) {
          if (nextStatus[num] !== 'mastered') {
            newlyMastered += 1;
          }
          nextStatus[num] = 'mastered';
        }
        for (const num of result.missedNums) {
          if (nextStatus[num] !== 'mastered') {
            nextStatus[num] = 'revise';
          }
        }

        const nextLessonStars = { ...withXp.lessonStars };
        if (!result.isPractice) {
          const prevStars = nextLessonStars[result.lessonId] ?? 0;
          nextLessonStars[result.lessonId] = Math.max(prevStars, result.stars);
        }

        return {
          ...withXp,
          gems: withXp.gems + result.gemsEarned,
          todayLessons: result.isPractice ? withXp.todayLessons : withXp.todayLessons + 1,
          todayMastered: withXp.todayMastered + newlyMastered,
          lessonStars: nextLessonStars,
          perfectLessons:
            result.perfect && !result.isPractice
              ? withXp.perfectLessons + 1
              : withXp.perfectLessons,
          slotStatus: nextStatus,
        };
      });

      setActiveLesson(null);
      onNotify?.(`+${result.gemsEarned} Gems earned!`);
    },
    [onNotify]
  );

  // Classic Browse Filtering
  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const numericMatch = q.match(/^#?\(?(\d{1,3})\)?$/);
    const targetNum = numericMatch ? Number(numericMatch[1]) : null;

    let cards = ORGANIC_CONVERSION_CARDS.filter((card) => {
      if (topicFilter !== 'all' && card.topicId !== topicFilter) return false;

      if (statusFilter !== 'all') {
        const statuses = card.answers.map((a) => game.slotStatus[a.num]);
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
  }, [topicFilter, statusFilter, searchQuery, shuffled, shuffleSeed, game.slotStatus]);

  useEffect(() => {
    if (initializedFromStorageRef.current) return;
    initializedFromStorageRef.current = true;
    if (game.lastCardId) {
      const idx = filteredCards.findIndex((c) => c.id === game.lastCardId);
      if (idx >= 0) setFocusIndex(idx);
    }
  }, [filteredCards, game.lastCardId]);

  useEffect(() => {
    setFocusIndex((prev) => {
      if (filteredCards.length === 0) return 0;
      return Math.min(prev, filteredCards.length - 1);
    });
    setListPage(1);
  }, [topicFilter, statusFilter, searchQuery, shuffled, shuffleSeed, filteredCards.length]);

  const activeCard = filteredCards[focusIndex] ?? null;

  useEffect(() => {
    if (!activeCard) return;
    setGame((prev) =>
      prev.lastCardId === activeCard.id ? prev : { ...prev, lastCardId: activeCard.id }
    );
  }, [activeCard]);

  const handleToggleReveal = useCallback(
    (num: number) => {
      playTapSfx(game.soundMuted);
      setRevealedSlots((prev) => ({ ...prev, [num]: !prev[num] }));
    },
    [game.soundMuted]
  );

  const handleSetStatus = useCallback(
    (num: number, next?: SlotStatus) => {
      const wasMastered = game.slotStatus[num] === 'mastered';
      if (next === 'mastered' && !wasMastered) {
        playCorrectSfx(game.soundMuted, 1);
      } else {
        playTapSfx(game.soundMuted);
      }
      setGame((prev) => {
        const prevWasMastered = prev.slotStatus[num] === 'mastered';
        const updated = { ...prev.slotStatus };
        if (!next) {
          delete updated[num];
        } else {
          updated[num] = next;
        }
        if (next === 'mastered' && !prevWasMastered) {
          const withXp = applyXpAndStreak(prev, 5);
          return {
            ...withXp,
            slotStatus: updated,
            todayMastered: withXp.todayMastered + 1,
          };
        }
        return { ...prev, slotStatus: updated };
      });
    },
    [game.slotStatus, game.soundMuted]
  );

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
    if (!Number.isInteger(num) || num < 1 || num > TOTAL_BLANKS) {
      onNotify?.('Enter a reaction number between 1 and 328.');
      return;
    }
    const idxInFiltered = filteredCards.findIndex((c) => c.answers.some((a) => a.num === num));
    if (idxInFiltered >= 0) {
      setFocusIndex(idxInFiltered);
      setBrowseMode('focus');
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
      setBrowseMode('focus');
      setJumpInput('');
    }
  };

  // Keyboard shortcuts only in Browse Focus mode
  useEffect(() => {
    if (activeLesson || browseMode !== 'focus' || !activeCard) {
      return;
    }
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
    activeLesson,
    browseMode,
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

  // Full-focus Duolingo Lesson Runner
  if (activeLesson) {
    return (
      <OrganicLessonPlayer
        lesson={activeLesson.node}
        isPractice={activeLesson.isPractice}
        hearts={game.hearts}
        gems={game.gems}
        soundMuted={game.soundMuted}
        dailyGoalXp={game.dailyGoalXp}
        dailyXpAfter={game.todayXp}
        onToggleMute={() =>
          setGame((prev) => ({ ...prev, soundMuted: !prev.soundMuted }))
        }
        onRefillHearts={() => true}
        onExit={() => setActiveLesson(null)}
        onComplete={handleLessonComplete}
      />
    );
  }

  return (
    <div className="space-y-5 pb-24">

      {/* Compact Duolingo HUD Header */}
      <section className="rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
          {/* Brand + Level */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-teal-500 border-2 border-teal-400 border-b-4 border-b-teal-700 flex items-center justify-center text-white shrink-0">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-zinc-950 dark:text-zinc-50 leading-none">
                Organic Lab
              </h1>
              <div className="mt-1.5 flex items-center gap-2">
                <div className="w-28 sm:w-36 h-3 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-full bg-teal-500 transition-[width] duration-300 relative overflow-hidden"
                    style={{ width: `${Math.round((masteredCount / TOTAL_BLANKS) * 100)}%` }}
                  >
                    <div className="h-0.5 w-full rounded-full bg-white/35 mt-0.5" />
                  </div>
                </div>
                <span className="text-[11px] font-mono font-extrabold tabular-nums text-zinc-500 dark:text-zinc-400">
                  {masteredCount}/{TOTAL_BLANKS}
                </span>
              </div>
            </div>
          </div>

          {/* Live Counters & Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            <div
              className="h-9 px-2.5 sm:px-3 rounded-xl border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-extrabold tabular-nums text-orange-600 dark:text-orange-400"
              title={`Streak: ${game.streak} days (Best: ${game.bestStreak})`}
            >
              <Flame className="w-4 h-4 fill-orange-500 text-orange-500 shrink-0" />
              <span>{game.streak}</span>
              {game.streakFreezes > 0 && (
                <ShieldCheck className="w-3.5 h-3.5 text-sky-500 shrink-0" />
              )}
            </div>

            <div
              className="h-9 px-2.5 sm:px-3 rounded-xl border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-extrabold tabular-nums text-sky-600 dark:text-sky-400"
              title={`Gems: ${game.gems}`}
            >
              <Gem className="w-4 h-4 text-sky-500 shrink-0" />
              <span>{game.gems}</span>
            </div>

            <button
              type="button"
              onClick={() =>
                setGame((prev) => ({ ...prev, soundMuted: !prev.soundMuted }))
              }
              aria-label={game.soundMuted ? 'Unmute sounds' : 'Mute sounds'}
              className="w-9 h-9 rounded-xl border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-300 transition-colors cursor-pointer shrink-0"
            >
              {game.soundMuted ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Compact Progress Reset Row */}
        <div className="pt-3 border-t-2 border-zinc-100 dark:border-zinc-800/80 flex flex-wrap items-center justify-end gap-3">

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="h-8 px-3 rounded-xl border border-b-2 border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-rose-300 hover:text-rose-600 text-xs font-extrabold text-zinc-500 dark:text-zinc-400 inline-flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl border-2 border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30">
              <span className="text-xs font-bold text-rose-700 dark:text-rose-300">Reset all?</span>
              <button
                type="button"
                onClick={() => {
                  setGame(defaultGameState());
                  setRevealedSlots({});
                  setConfirmReset(false);
                  onNotify?.('Organic Lab progress reset.');
                }}
                className="px-2.5 py-0.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold cursor-pointer"
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-xs font-bold text-zinc-600 dark:text-zinc-300 cursor-pointer"
              >
                No
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ==================== ALL REACTIONS (TAP-TO-REVEAL) ==================== */}
      <section className="space-y-4">
          {/* Chapter Filter Strip + Search + Status + Jump */}
          <div className="space-y-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 px-0.5 scroll-px-1 no-scrollbar">
              <button
                type="button"
                onClick={() => setTopicFilter('all')}
                className={`h-9 px-3.5 rounded-xl text-xs font-extrabold border-2 border-b-4 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  topicFilter === 'all'
                    ? 'border-teal-600 border-b-teal-700 bg-teal-500 text-white'
                    : 'border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-900 bg-white dark:bg-[#14151D] text-zinc-700 dark:text-zinc-300'
                }`}
              >
                All ({TOTAL_BLANKS})
              </button>
              {ORGANIC_CONVERSION_TOPICS.map((topic) => {
                const active = topicFilter === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setTopicFilter(topic.id)}
                    className={`h-9 px-3.5 rounded-xl text-xs font-extrabold border-2 border-b-4 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-teal-600 border-b-teal-700 bg-teal-500 text-white'
                        : 'border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-900 bg-white dark:bg-[#14151D] text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    {topic.shortLabel}{' '}
                    <span className="font-mono opacity-80">{topic.rangeLabel}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search reaction or blank # (e.g. Aldol, 142)..."
                  className="w-full h-10 pl-10 pr-9 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-sm font-semibold text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-teal-500"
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
                <div className="flex items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
                  {(
                    [
                      ['all', 'All'],
                      ['unmastered', 'Pending'],
                      ['revise', 'Revise'],
                      ['mastered', 'Done'],
                    ] as const
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setStatusFilter(val)}
                      className={`h-8 px-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        statusFilter === val
                          ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-2xs'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setBrowseMode('focus')}
                    className={`h-8 px-2.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                      browseMode === 'focus'
                        ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-2xs'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Card</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setBrowseMode('sequence')}
                    className={`h-8 px-2.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                      browseMode === 'sequence'
                        ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-2xs'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    <List className="w-3.5 h-3.5" />
                    <span>List</span>
                  </button>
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
                  className={`h-10 px-3 rounded-xl border-2 border-b-[3px] active:translate-y-[1px] text-xs font-extrabold inline-flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    shuffled
                      ? 'border-teal-600 border-b-teal-700 bg-teal-500 text-white'
                      : 'border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-900 bg-white dark:bg-[#14151D] text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>{shuffled ? 'Shuffled' : 'Shuffle'}</span>
                </button>

                <form onSubmit={handleJumpSubmit} className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min={1}
                    max={TOTAL_BLANKS}
                    value={jumpInput}
                    onChange={(e) => setJumpInput(e.target.value)}
                    placeholder="#1–328"
                    aria-label="Jump to reaction blank number"
                    className="w-24 min-w-[6rem] h-10 px-2.5 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-xs font-mono font-bold tabular-nums text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-teal-500"
                  />
                  <button
                    type="submit"
                    className="h-10 px-3 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-900 bg-white dark:bg-[#14151D] hover:bg-zinc-50 dark:hover:bg-zinc-800 text-xs font-extrabold text-zinc-800 dark:text-zinc-100 active:translate-y-[1px] transition-all cursor-pointer"
                  >
                    Go
                  </button>
                </form>
              </div>
            </div>
          </div>

          {filteredCards.length === 0 ? (
            <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-10 text-center space-y-3">
              <FlaskConical className="w-8 h-8 mx-auto text-teal-500" />
              <p className="text-sm font-black text-zinc-900 dark:text-zinc-100">
                No matching reactions
              </p>
              <button
                type="button"
                onClick={() => {
                  setTopicFilter('all');
                  setStatusFilter('all');
                  setSearchQuery('');
                  setShuffled(false);
                }}
                className="h-10 px-5 rounded-xl bg-teal-500 hover:bg-teal-400 border-2 border-teal-600 border-b-4 border-b-teal-700 active:translate-y-0.5 active:border-b-2 text-white text-xs font-extrabold transition-all cursor-pointer"
              >
                Show All 328
              </button>
            </div>
          ) : browseMode === 'focus' && activeCard ? (
            <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] overflow-hidden">
              <div className="px-5 py-4 border-b-2 border-zinc-100 dark:border-zinc-800/80 flex items-start justify-between gap-3 flex-wrap">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 flex-wrap">
                    <span className="font-mono font-extrabold text-teal-600 dark:text-teal-400 tabular-nums">
                      {focusIndex + 1} / {filteredCards.length}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{TOPIC_LABEL_MAP[activeCard.topicId]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {formatBlankRange(activeCard)}
                    </span>
                  </div>
                  <h2 className="text-base sm:text-lg font-extrabold text-zinc-950 dark:text-zinc-50 leading-snug">
                    {activeCard.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleCardAll(activeCard)}
                  className="h-9 px-3.5 rounded-xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-bold text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {activeCard.answers.every((a) => revealedSlots[a.num]) ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Hide All</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                      <span>Reveal All</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-4 sm:p-6 space-y-5">
                <div className="rounded-2xl bg-zinc-50/75 dark:bg-[#101218] border-2 border-zinc-200/90 dark:border-zinc-800 px-4 py-6 sm:px-6 sm:py-7 flex items-center justify-center overflow-x-auto min-h-[128px]">
                  {ORGANIC_LAB_QUESTIONS[activeCard.order] ? (
                    <OrganicChemRenderer
                      nodes={ORGANIC_LAB_QUESTIONS[activeCard.order]}
                      revealedNums={revealedSlots}
                      onBlankClick={handleToggleReveal}
                    />
                  ) : (
                    <span className="text-xs text-zinc-400">Diagram unavailable.</span>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {activeCard.answers.map((slot) => (
                    <OrganicAnswerSlot
                      key={slot.num}
                      num={slot.num}
                      revealed={Boolean(revealedSlots[slot.num])}
                      status={game.slotStatus[slot.num]}
                      onToggleReveal={handleToggleReveal}
                      onSetStatus={handleSetStatus}
                    />
                  ))}
                </div>
              </div>

              <div className="px-5 py-4 border-t-2 border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/70 dark:bg-[#111218] flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={focusIndex <= 0}
                  onClick={() => setFocusIndex((i) => Math.max(0, i - 1))}
                  className="h-10 px-4 rounded-xl border-2 border-b-4 border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 bg-white dark:bg-zinc-900 text-xs sm:text-sm font-extrabold text-zinc-800 dark:text-zinc-100 inline-flex items-center gap-1.5 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>

                <span className="text-xs font-mono font-extrabold tabular-nums text-zinc-500 dark:text-zinc-400">
                  {focusIndex + 1} / {filteredCards.length}
                </span>

                <button
                  type="button"
                  disabled={focusIndex >= filteredCards.length - 1}
                  onClick={() => setFocusIndex((i) => Math.min(filteredCards.length - 1, i + 1))}
                  className="h-10 px-4 rounded-xl bg-teal-500 hover:bg-teal-400 border-2 border-teal-600 border-b-4 border-b-teal-700 text-xs sm:text-sm font-extrabold text-white inline-flex items-center gap-1.5 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {pagedListCards.map((card) => {
                const allRevealed = card.answers.every((a) => revealedSlots[a.num]);
                return (
                  <article
                    key={card.id}
                    className="rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] overflow-hidden"
                  >
                    <div className="px-4 sm:px-5 py-3.5 border-b-2 border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-3 flex-wrap">
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                          <span className="font-mono font-extrabold text-teal-600 dark:text-teal-400 tabular-nums">
                            {formatBlankRange(card)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{TOPIC_LABEL_MAP[card.topicId]}</span>
                        </div>
                        <h3 className="text-sm sm:text-base font-extrabold text-zinc-950 dark:text-zinc-50">
                          {card.title}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleToggleCardAll(card)}
                        className="h-8 px-3 rounded-xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-bold text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {allRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        <span>{allRevealed ? 'Hide' : 'Reveal All'}</span>
                      </button>
                    </div>

                    <div className="p-4 sm:p-5 space-y-3.5">
                      <div className="rounded-2xl bg-zinc-50/75 dark:bg-[#101218] border border-zinc-200/90 dark:border-zinc-800 px-4 py-5 flex items-center justify-center overflow-x-auto">
                        {ORGANIC_LAB_QUESTIONS[card.order] ? (
                          <OrganicChemRenderer
                            nodes={ORGANIC_LAB_QUESTIONS[card.order]}
                            revealedNums={revealedSlots}
                            onBlankClick={handleToggleReveal}
                            size="question"
                          />
                        ) : (
                          <span className="text-xs text-zinc-400">Diagram unavailable.</span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-2">
                        {card.answers.map((slot) => (
                          <OrganicAnswerSlot
                            key={slot.num}
                            num={slot.num}
                            revealed={Boolean(revealedSlots[slot.num])}
                            status={game.slotStatus[slot.num]}
                            onToggleReveal={handleToggleReveal}
                            onSetStatus={handleSetStatus}
                          />
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}

              {totalListPages > 1 && (
                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    disabled={listPage <= 1}
                    onClick={() => {
                      setListPage((p) => Math.max(1, p - 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="h-10 px-4 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-900 bg-white dark:bg-[#14151D] text-xs font-extrabold text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1.5 active:translate-y-[1px] transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev</span>
                  </button>

                  <span className="text-xs font-mono font-extrabold tabular-nums text-zinc-500 dark:text-zinc-400">
                    Page {listPage} / {totalListPages}
                  </span>

                  <button
                    type="button"
                    disabled={listPage >= totalListPages}
                    onClick={() => {
                      setListPage((p) => Math.min(totalListPages, p + 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="h-10 px-4 rounded-xl border-2 border-b-[3px] border-teal-600 border-b-teal-700 bg-teal-500 text-xs font-extrabold text-white inline-flex items-center gap-1.5 active:translate-y-[1px] transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}
      </section>
    </div>
  );
};
