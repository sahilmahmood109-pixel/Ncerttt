import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Crown,
  Eye,
  EyeOff,
  Flame,
  FlaskConical,
  Gem,
  Gift,
  Heart,
  Layers,
  List,
  Lock,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  Shuffle,
  Sparkles,
  Star,
  Trophy,
  Volume2,
  VolumeX,
  X,
  Zap,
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
import { OrganicLessonPlayer, type LessonResult } from './OrganicLessonPlayer';
import { MOTION_EASE } from './MotionPrimitives';
import { startOrganicLabIntroMusic } from '../utils/organicLabAudio';
import {
  playChestSfx,
  playCorrectSfx,
  playTapSfx,
} from '../utils/organicGameSounds';
import {
  applyXpAndStreak,
  DAILY_GOAL_OPTIONS,
  defaultGameState,
  getAchievements,
  getDailyQuests,
  getLevelInfo,
  HEART_REFILL_COST,
  loadOrganicGameState,
  MAX_HEARTS,
  ORGANIC_UNIT_PATHS,
  saveOrganicGameState,
  STREAK_FREEZE_COST,
  UNIT_THEME_MAP,
  type OrganicGameState,
  type OrganicPathNode,
  type SlotStatus,
} from '../utils/organicLabGame';

type MainTab = 'path' | 'browse' | 'rewards';
type FilterStatus = 'all' | 'unmastered' | 'revise' | 'mastered';
type BrowseViewMode = 'focus' | 'sequence';

const PAGE_SIZE = 15;
const TOTAL_BLANKS = 328;
const CURVE_OFFSETS = [0, -44, -68, -44, 0, 44, 68, 44];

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
            className="w-full min-h-[68px] px-4 py-3.5 rounded-2xl flex items-center justify-between gap-3 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 hover:bg-zinc-100/90 dark:hover:bg-zinc-800/70 transition-colors"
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

            <div className="flex items-center gap-1.5 shrink-0 text-zinc-600 dark:text-zinc-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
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
                <span>{status === 'mastered' ? 'Got It' : 'Got It +5 XP'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </div>
    );
  }
);

export interface OrganicLabViewProps {
  introTriggerNonce: number;
  onNotify?: (message: string) => void;
}

export const OrganicLabView: React.FC<OrganicLabViewProps> = ({
  introTriggerNonce,
  onNotify,
}) => {
  const [showIntro, setShowIntro] = useState(true);
  const [introKey, setIntroKey] = useState(introTriggerNonce);
  const [game, setGame] = useState<OrganicGameState>(() => loadOrganicGameState());
  const [mainTab, setMainTab] = useState<MainTab>('path');
  const [activeLesson, setActiveLesson] = useState<{
    node: OrganicPathNode;
    isPractice: boolean;
  } | null>(null);
  const [selectedNode, setSelectedNode] = useState<OrganicPathNode | null>(null);
  const [showHeartMenu, setShowHeartMenu] = useState(false);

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

  // Replay full-screen animated lab intro every time user clicks Organic Lab
  useEffect(() => {
    setIntroKey(introTriggerNonce);
    setShowIntro(true);
  }, [introTriggerNonce]);

  // Persist game state
  useEffect(() => {
    saveOrganicGameState(game);
  }, [game]);

  const levelInfo = useMemo(() => getLevelInfo(game.xp), [game.xp]);
  const dailyQuests = useMemo(() => getDailyQuests(game), [game]);
  const achievements = useMemo(() => getAchievements(game), [game]);

  const { masteredCount, reviseCount } = useMemo(() => {
    let mastered = 0;
    let revise = 0;
    for (const val of Object.values(game.slotStatus)) {
      if (val === 'mastered') mastered++;
      else if (val === 'revise') revise++;
    }
    return { masteredCount: mastered, reviseCount: revise };
  }, [game.slotStatus]);

  // Claimable quest badge count
  const claimableQuestCount = useMemo(
    () =>
      dailyQuests.filter(
        (q) => q.current >= q.target && !game.claimedQuests.includes(q.id)
      ).length,
    [dailyQuests, game.claimedQuests]
  );

  // First uncompleted lesson on the winding path gets the floating "START" cue
  const nextRecommendedLessonId = useMemo(() => {
    for (const up of ORGANIC_UNIT_PATHS) {
      for (const ln of up.lessonNodes) {
        if ((game.lessonStars[ln.id] ?? 0) === 0) return ln.id;
      }
    }
    return ORGANIC_UNIT_PATHS[0]?.lessonNodes[0]?.id ?? null;
  }, [game.lessonStars]);

  // Build a crisp 5-card practice lesson from revise/unmastered cards
  const handleStartPractice = useCallback(() => {
    playTapSfx(game.soundMuted);
    setShowHeartMenu(false);
    setSelectedNode(null);

    const reviseCards = ORGANIC_CONVERSION_CARDS.filter((c) =>
      c.answers.some((a) => game.slotStatus[a.num] === 'revise')
    );
    const pendingCards = ORGANIC_CONVERSION_CARDS.filter((c) =>
      c.answers.some((a) => game.slotStatus[a.num] !== 'mastered')
    );

    const sourcePool =
      reviseCards.length >= 3
        ? reviseCards
        : pendingCards.length >= 3
        ? pendingCards
        : ORGANIC_CONVERSION_CARDS;

    const shuffledPool = [...sourcePool].sort(() => Math.random() - 0.5).slice(0, 5);
    const primaryUnit = shuffledPool[0]?.topicId ?? 'haloalkanes';

    const practiceNode: OrganicPathNode = {
      id: `practice-${Date.now()}`,
      kind: 'lesson',
      unitId: primaryUnit,
      unitNumber: UNIT_THEME_MAP[primaryUnit].unitNumber,
      lessonNumber: 0,
      title: reviseCards.length >= 3 ? 'Mistake Review' : 'Heart Practice',
      cards: shuffledPool,
      blankRange: '5 Reactions',
      rewardGems: 5,
    };
    setActiveLesson({ node: practiceNode, isPractice: true });
  }, [game.slotStatus, game.soundMuted]);

  const handleLaunchLesson = useCallback(
    (node: OrganicPathNode) => {
      playTapSfx(game.soundMuted);
      setSelectedNode(null);
      setShowHeartMenu(false);
      setActiveLesson({ node, isPractice: false });
    },
    [game.soundMuted]
  );

  const handleClaimChest = useCallback(
    (node: OrganicPathNode) => {
      if (game.claimedChests[node.id]) return;
      const unlocked =
        !node.requiresLessonId || (game.lessonStars[node.requiresLessonId] ?? 0) > 0;
      if (!unlocked) {
        onNotify?.('Complete the previous lesson to unlock this chest.');
        return;
      }
      playChestSfx(game.soundMuted);
      setGame((prev) => ({
        ...prev,
        gems: prev.gems + node.rewardGems,
        claimedChests: { ...prev.claimedChests, [node.id]: true },
      }));
      onNotify?.(`+${node.rewardGems} Gems from ${node.title}!`);
    },
    [game.claimedChests, game.lessonStars, game.soundMuted, onNotify]
  );

  const handleRefillHearts = useCallback((): boolean => {
    if (game.hearts >= MAX_HEARTS || game.gems < HEART_REFILL_COST) return false;
    setGame((prev) => {
      if (prev.hearts >= MAX_HEARTS || prev.gems < HEART_REFILL_COST) return prev;
      return {
        ...prev,
        hearts: MAX_HEARTS,
        gems: prev.gems - HEART_REFILL_COST,
      };
    });
    playCorrectSfx(game.soundMuted, 2);
    onNotify?.('Hearts refilled to 5!');
    setShowHeartMenu(false);
    return true;
  }, [game.hearts, game.gems, game.soundMuted, onNotify]);

  const handleLessonRefillHearts = useCallback((): boolean => {
    if (game.gems < HEART_REFILL_COST) return false;
    setGame((prev) => {
      if (prev.gems < HEART_REFILL_COST) return prev;
      return {
        ...prev,
        hearts: MAX_HEARTS,
        gems: prev.gems - HEART_REFILL_COST,
      };
    });
    playCorrectSfx(game.soundMuted, 2);
    onNotify?.('Hearts refilled to 5!');
    return true;
  }, [game.gems, game.soundMuted, onNotify]);

  const handleBuyStreakFreeze = useCallback(() => {
    if (game.gems < STREAK_FREEZE_COST) {
      onNotify?.(`Need ${STREAK_FREEZE_COST} Gems for a Streak Freeze.`);
      return;
    }
    if (game.streakFreezes >= 2) {
      onNotify?.('Max 2 Streak Freezes stored.');
      return;
    }
    playChestSfx(game.soundMuted);
    setGame((prev) => ({
      ...prev,
      gems: prev.gems - STREAK_FREEZE_COST,
      streakFreezes: prev.streakFreezes + 1,
    }));
    onNotify?.('Streak Freeze equipped!');
  }, [game.gems, game.soundMuted, game.streakFreezes, onNotify]);

  const handleClaimQuest = useCallback(
    (questId: string, rewardGems: number) => {
      if (game.claimedQuests.includes(questId)) return;
      playChestSfx(game.soundMuted);
      setGame((prev) => ({
        ...prev,
        gems: prev.gems + rewardGems,
        claimedQuests: [...prev.claimedQuests, questId],
      }));
      onNotify?.(`Quest reward: +${rewardGems} Gems!`);
    },
    [game.claimedQuests, game.soundMuted, onNotify]
  );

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

        const nextHearts = result.isPractice
          ? Math.min(MAX_HEARTS, withXp.hearts + result.heartsRestored)
          : result.heartsRemaining;

        return {
          ...withXp,
          gems: withXp.gems + result.gemsEarned,
          hearts: nextHearts,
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
      if (result.isPractice && result.heartsRestored > 0) {
        onNotify?.(`+${result.xpEarned} XP · +${result.heartsRestored} Heart restored!`);
      } else {
        onNotify?.(`+${result.xpEarned} XP · +${result.gemsEarned} Gems earned!`);
      }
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
    if (!activeCard || mainTab !== 'browse') return;
    setGame((prev) =>
      prev.lastCardId === activeCard.id ? prev : { ...prev, lastCardId: activeCard.id }
    );
  }, [activeCard, mainTab]);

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
    if (showIntro || activeLesson || mainTab !== 'browse' || browseMode !== 'focus' || !activeCard) {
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
    showIntro,
    activeLesson,
    mainTab,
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

  const dailyGoalPct = Math.min(
    100,
    Math.round((game.todayXp / Math.max(1, game.dailyGoalXp)) * 100)
  );
  const dailyGoalMet = game.todayXp >= game.dailyGoalXp;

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
        onRefillHearts={handleLessonRefillHearts}
        onExit={() => setActiveLesson(null)}
        onComplete={handleLessonComplete}
      />
    );
  }

  return (
    <div className="space-y-5 pb-24">
      {/* Full-Screen Animated Chemistry Lab Intro */}
      {showIntro && (
        <OrganicLabIntro
          key={introKey}
          onComplete={() => setShowIntro(false)}
        />
      )}

      {/* Compact Duolingo HUD Header */}
      <section className="rounded-3xl border-2 border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#14151D] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
          {/* Brand + Level */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-emerald-500 border-b-4 border-emerald-700 flex items-center justify-center text-white shrink-0">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 leading-none">
                  Organic Lab
                </h1>
                <span className="px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[11px] font-extrabold font-mono tabular-nums whitespace-nowrap">
                  Lvl {levelInfo.level}
                </span>
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                <div className="w-24 sm:w-32 h-2 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-[width] duration-300"
                    style={{ width: `${levelInfo.pct}%` }}
                  />
                </div>
                <span className="text-[11px] font-mono font-semibold tabular-nums text-zinc-500 dark:text-zinc-400">
                  {masteredCount}/{TOTAL_BLANKS}
                </span>
              </div>
            </div>
          </div>

          {/* Live Duolingo Stat Counters */}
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
              className="h-9 px-2.5 sm:px-3 rounded-xl border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-extrabold tabular-nums text-amber-600 dark:text-amber-400"
              title={`Total XP: ${game.xp}`}
            >
              <Zap className="w-4 h-4 fill-amber-400 text-amber-500 shrink-0" />
              <span>{game.xp}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                playTapSfx(game.soundMuted);
                setMainTab('rewards');
              }}
              className="h-9 px-2.5 sm:px-3 rounded-xl border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 hover:border-sky-300 dark:hover:border-sky-700 inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-extrabold tabular-nums text-sky-600 dark:text-sky-400 transition-colors cursor-pointer"
              title="Open Gems & Shop"
            >
              <Gem className="w-4 h-4 text-sky-500 shrink-0" />
              <span>{game.gems}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playTapSfx(game.soundMuted);
                setShowHeartMenu((v) => !v);
              }}
              className={`h-9 px-2.5 sm:px-3 rounded-xl border-2 inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-extrabold tabular-nums transition-colors cursor-pointer ${
                game.hearts <= 1
                  ? 'border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400'
                  : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 hover:border-rose-300 dark:hover:border-rose-700 text-rose-600 dark:text-rose-400'
              }`}
              title="Hearts"
            >
              <Heart className="w-4 h-4 fill-rose-500 text-rose-500 shrink-0" />
              <span>{game.hearts}</span>
            </button>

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

            <button
              type="button"
              onClick={() => {
                startOrganicLabIntroMusic();
                setIntroKey((k) => k + 1);
                setShowIntro(true);
              }}
              aria-label="Replay intro"
              title="Replay Intro"
              className="w-9 h-9 rounded-xl border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400 transition-colors cursor-pointer shrink-0"
            >
              <Play className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Inline Heart Refill / Practice Strip */}
        <AnimatePresence>
          {showHeartMenu && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-3 border-t-2 border-zinc-100 dark:border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: MAX_HEARTS }).map((_, idx) => (
                      <Heart
                        key={idx}
                        className={`w-4 h-4 ${
                          idx < game.hearts
                            ? 'fill-rose-500 text-rose-500'
                            : 'text-zinc-300 dark:text-zinc-700'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                    {game.hearts === MAX_HEARTS
                      ? 'Full Hearts'
                      : `${game.hearts}/${MAX_HEARTS} Hearts`}
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={handleStartPractice}
                    className="h-9 px-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white border border-emerald-600 border-b-4 border-b-emerald-700 active:translate-y-0.5 active:border-b-2 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-all"
                  >
                    <Heart className="w-3.5 h-3.5 fill-white" />
                    <span>Practice for +1 Heart</span>
                  </button>

                  {game.hearts < MAX_HEARTS && (
                    <button
                      type="button"
                      disabled={game.gems < HEART_REFILL_COST}
                      onClick={handleRefillHearts}
                      className="h-9 px-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:bg-zinc-200 dark:disabled:bg-zinc-800 disabled:text-zinc-400 disabled:border-zinc-300 dark:disabled:border-zinc-700 text-white border border-sky-600 border-b-4 border-b-sky-700 active:translate-y-0.5 active:border-b-2 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed transition-all"
                    >
                      <Gem className="w-3.5 h-3.5" />
                      <span>Refill ({HEART_REFILL_COST})</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setShowHeartMenu(false)}
                    aria-label="Close hearts menu"
                    className="w-8 h-8 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center justify-center text-zinc-400 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Primary 3-Tab Tactile Navigation + Daily XP Micro-bar */}
        <div className="pt-3 border-t-2 border-zinc-100 dark:border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            {(
              [
                { id: 'path', label: 'Learn', icon: BookOpen },
                { id: 'browse', label: 'All Reactions', icon: Layers },
                { id: 'rewards', label: 'Rewards', icon: Trophy },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = mainTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playTapSfx(game.soundMuted);
                    setMainTab(tab.id);
                    setSelectedNode(null);
                  }}
                  className={`relative h-10 px-3.5 sm:px-4 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 border border-b-4 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-emerald-500 border-emerald-600 border-b-emerald-700 text-white'
                      : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                  {tab.id === 'rewards' && claimableQuestCount > 0 && (
                    <span className="ml-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-amber-400 text-zinc-950 font-mono text-[10px] font-black flex items-center justify-center">
                      {claimableQuestCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-extrabold uppercase tracking-wide text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
              {dailyGoalMet ? 'Goal Met' : 'Today'}
            </span>
            <div className="w-24 sm:w-28 h-2.5 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-[width] duration-300 ${
                  dailyGoalMet ? 'bg-amber-400' : 'bg-emerald-500'
                }`}
                style={{ width: `${dailyGoalPct}%` }}
              />
            </div>
            <span className="font-mono text-xs font-extrabold tabular-nums text-zinc-700 dark:text-zinc-200 whitespace-nowrap">
              {game.todayXp}/{game.dailyGoalXp} XP
            </span>
          </div>
        </div>
      </section>

      {/* ==================== TAB 1: WINDING DUOLINGO PATH ==================== */}
      {mainTab === 'path' && (
        <section className="space-y-8">
          {/* Quick Practice Callout (only when Hearts low or Mistakes waiting) */}
          {(game.hearts < MAX_HEARTS || reviseCount > 0) && (
            <div className="max-w-xl mx-auto rounded-2xl border-2 border-amber-300/80 dark:border-amber-700/70 bg-amber-50 dark:bg-amber-950/30 p-3.5 sm:p-4 flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-amber-400 border-b-4 border-amber-600 flex items-center justify-center text-zinc-950 shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-zinc-900 dark:text-zinc-50 leading-tight">
                    {reviseCount > 0
                      ? `${reviseCount} reaction${reviseCount === 1 ? '' : 's'} to revise`
                      : 'Refill hearts with quick practice'}
                  </p>
                  <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    5-card sprint · +1 Heart · +XP
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleStartPractice}
                className="h-9 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 border border-amber-500 border-b-4 border-b-amber-600 active:translate-y-0.5 active:border-b-2 text-xs font-extrabold whitespace-nowrap cursor-pointer transition-all"
              >
                Practice
              </button>
            </div>
          )}

          {/* Color-Coded Unit Skill Paths */}
          {ORGANIC_UNIT_PATHS.map((unitPath) => {
            const { unit, nodes, lessonNodes, totalBlanks } = unitPath;
            const completedLessons = lessonNodes.filter(
              (ln) => (game.lessonStars[ln.id] ?? 0) > 0
            ).length;
            const unitPct = Math.round(
              (completedLessons / Math.max(1, lessonNodes.length)) * 100
            );
            const unitMasteredBlanks = ORGANIC_CONVERSION_CARDS.filter(
              (c) => c.topicId === unit.id
            ).reduce(
              (sum, c) =>
                sum + c.answers.filter((a) => game.slotStatus[a.num] === 'mastered').length,
              0
            );

            return (
              <div key={unit.id} className="max-w-xl mx-auto space-y-6">
                {/* Bold Chunky Duolingo Unit Banner */}
                <div
                  className={`rounded-3xl ${unit.bannerBg} border-b-[6px] ${unit.bannerBorder} p-5 text-white shadow-sm`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <p className="text-[11px] font-black uppercase tracking-widest text-white/80">
                        Unit {unit.unitNumber}
                      </p>
                      <h2 className="text-lg sm:text-xl font-extrabold leading-tight">
                        {unit.title}
                      </h2>
                      <p className="text-xs font-medium text-white/85">
                        {unit.subtitle}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-black/15 font-mono text-xs font-extrabold tabular-nums">
                        {completedLessons}/{lessonNodes.length}
                      </span>
                      <p className="mt-1 font-mono text-[11px] font-bold text-white/85 tabular-nums">
                        {unitMasteredBlanks}/{totalBlanks} blanks
                      </p>
                    </div>
                  </div>
                  <div className="mt-3.5 h-2.5 w-full rounded-full bg-black/20 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-white transition-[width] duration-300"
                      style={{ width: `${unitPct}%` }}
                    />
                  </div>
                </div>

                {/* Winding S-Curve Nodes */}
                <div className="relative flex flex-col items-center gap-5 py-2">
                  {nodes.map((node, idx) => {
                    const offsetX = CURVE_OFFSETS[idx % CURVE_OFFSETS.length];

                    if (node.kind === 'chest') {
                      const claimed = Boolean(game.claimedChests[node.id]);
                      const unlocked =
                        !node.requiresLessonId ||
                        (game.lessonStars[node.requiresLessonId] ?? 0) > 0;

                      return (
                        <div
                          key={node.id}
                          style={{ transform: `translateX(${offsetX}px)` }}
                          className="relative flex flex-col items-center"
                        >
                          {unlocked && !claimed && (
                            <motion.div
                              animate={{ y: [0, -4, 0] }}
                              transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                              className="mb-1.5 px-2.5 py-0.5 rounded-lg bg-amber-400 text-zinc-950 font-mono text-[10px] font-black uppercase tracking-wider shadow-xs border border-amber-500"
                            >
                              Claim +{node.rewardGems}
                            </motion.div>
                          )}

                          <button
                            type="button"
                            onClick={() => handleClaimChest(node)}
                            aria-label={node.title}
                            className={`w-[72px] h-[64px] rounded-2xl border-2 border-b-[6px] active:translate-y-1 active:border-b-2 flex items-center justify-center transition-all cursor-pointer ${
                              claimed
                                ? 'bg-emerald-100 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 border-b-emerald-400 dark:border-b-emerald-800 text-emerald-600 dark:text-emerald-400'
                                : unlocked
                                ? 'bg-amber-400 hover:bg-amber-300 border-amber-500 border-b-amber-600 text-zinc-950'
                                : 'bg-zinc-200/90 dark:bg-zinc-800 border-zinc-300 dark:border-zinc-700 border-b-zinc-400 dark:border-b-zinc-900 text-zinc-400 dark:text-zinc-500'
                            }`}
                          >
                            {claimed ? (
                              <Check className="w-7 h-7 stroke-[3]" />
                            ) : unlocked ? (
                              <Gift className="w-7 h-7" />
                            ) : (
                              <Lock className="w-5 h-5" />
                            )}
                          </button>

                          <span className="mt-1.5 text-[11px] font-bold text-zinc-500 dark:text-zinc-400">
                            {claimed ? 'Opened' : node.title}
                          </span>
                        </div>
                      );
                    }

                    // Regular Lesson Node
                    const stars = game.lessonStars[node.id] ?? 0;
                    const completed = stars > 0;
                    const isNext = node.id === nextRecommendedLessonId;
                    const isSelected = selectedNode?.id === node.id;

                    return (
                      <div
                        key={node.id}
                        style={{ transform: `translateX(${offsetX}px)` }}
                        className="relative flex flex-col items-center"
                      >
                        {isNext && (
                          <motion.div
                            animate={{ y: [0, -4, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                            className={`mb-2 px-3 py-1 rounded-xl bg-white dark:bg-zinc-900 border-2 border-b-4 ${unit.softBorder} ${unit.accentText} text-[11px] font-black uppercase tracking-wider shadow-xs`}
                          >
                            Start
                          </motion.div>
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            playTapSfx(game.soundMuted);
                            setSelectedNode((prev) => (prev?.id === node.id ? null : node));
                          }}
                          aria-label={node.title}
                          className={`relative w-[78px] h-[74px] rounded-full border-b-[7px] active:translate-y-1 active:border-b-2 flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400/50 ${
                            completed
                              ? 'bg-amber-400 hover:bg-amber-300 border-b-amber-600 text-zinc-950'
                              : `${unit.nodeBg} ${unit.nodeLip} ${unit.nodeText}`
                          } ${isNext || isSelected ? 'ring-4 ring-offset-4 ring-offset-zinc-50 dark:ring-offset-[#0D0E14] ring-emerald-400/60' : ''}`}
                        >
                          {completed ? (
                            stars === 3 ? (
                              <Crown className="w-8 h-8 fill-zinc-950/15" />
                            ) : (
                              <Star className="w-8 h-8 fill-zinc-950/15" />
                            )
                          ) : (
                            <span className="font-mono text-xl font-black tabular-nums">
                              {node.lessonNumber}
                            </span>
                          )}
                        </button>

                        {/* 3-Star Mastery Dots */}
                        <div className="mt-1.5 flex items-center gap-0.5">
                          {completed ? (
                            [1, 2, 3].map((s) => (
                              <Star
                                key={s}
                                className={`w-3.5 h-3.5 ${
                                  s <= stars
                                    ? 'fill-amber-400 text-amber-500'
                                    : 'text-zinc-300 dark:text-zinc-700'
                                }`}
                              />
                            ))
                          ) : (
                            <span className="text-[11px] font-bold font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                              {node.blankRange}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* ==================== TAB 2: ALL REACTIONS (TAP-TO-REVEAL) ==================== */}
      {mainTab === 'browse' && (
        <section className="space-y-4">
          {/* Chapter Filter Strip + Search + Status + Jump */}
          <div className="space-y-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              <button
                type="button"
                onClick={() => setTopicFilter('all')}
                className={`h-9 px-3.5 rounded-xl text-xs font-bold border border-b-4 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  topicFilter === 'all'
                    ? 'border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white'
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
                    className={`h-9 px-3.5 rounded-xl text-xs font-bold border border-b-4 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white'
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
                  className="w-full h-10 pl-10 pr-9 rounded-xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-emerald-500"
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
                  className={`h-10 px-3 rounded-xl border-2 text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    shuffled
                      ? 'border-emerald-600 bg-emerald-500 text-white'
                      : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-zinc-700 dark:text-zinc-300'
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
                    className="w-20 h-10 px-2.5 rounded-xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-xs font-mono font-bold tabular-nums text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="submit"
                    className="h-10 px-3 rounded-xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] hover:bg-zinc-50 dark:hover:bg-zinc-800 text-xs font-bold text-zinc-800 dark:text-zinc-100 cursor-pointer"
                  >
                    Go
                  </button>
                </form>
              </div>
            </div>
          </div>

          {filteredCards.length === 0 ? (
            <div className="rounded-3xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] p-10 text-center space-y-3">
              <FlaskConical className="w-8 h-8 mx-auto text-zinc-400" />
              <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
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
                className="h-10 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 border border-emerald-600 border-b-4 border-b-emerald-700 text-white text-xs font-extrabold cursor-pointer"
              >
                Show All 328
              </button>
            </div>
          ) : browseMode === 'focus' && activeCard ? (
            <div className="rounded-3xl border-2 border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#14151D] overflow-hidden">
              <div className="px-5 py-4 border-b-2 border-zinc-100 dark:border-zinc-800/80 flex items-start justify-between gap-3 flex-wrap">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 flex-wrap">
                    <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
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
                      <Eye className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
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
                  className="h-10 px-4 rounded-xl border border-b-4 border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 bg-white dark:bg-zinc-900 text-xs sm:text-sm font-bold text-zinc-800 dark:text-zinc-100 inline-flex items-center gap-1.5 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>

                <span className="text-xs font-mono font-bold tabular-nums text-zinc-500 dark:text-zinc-400">
                  {focusIndex + 1} / {filteredCards.length}
                </span>

                <button
                  type="button"
                  disabled={focusIndex >= filteredCards.length - 1}
                  onClick={() => setFocusIndex((i) => Math.min(filteredCards.length - 1, i + 1))}
                  className="h-10 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 border border-emerald-600 border-b-4 border-b-emerald-700 text-xs sm:text-sm font-extrabold text-white inline-flex items-center gap-1.5 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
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
                    className="rounded-3xl border-2 border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#14151D] overflow-hidden"
                  >
                    <div className="px-4 sm:px-5 py-3.5 border-b-2 border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-3 flex-wrap">
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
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
                    className="h-9 px-3.5 rounded-xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-xs font-bold text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev</span>
                  </button>

                  <span className="text-xs font-mono font-bold tabular-nums text-zinc-500 dark:text-zinc-400">
                    Page {listPage} / {totalListPages}
                  </span>

                  <button
                    type="button"
                    disabled={listPage >= totalListPages}
                    onClick={() => {
                      setListPage((p) => Math.min(totalListPages, p + 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="h-9 px-3.5 rounded-xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-xs font-bold text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* ==================== TAB 3: REWARDS, QUESTS, SHOP & BADGES ==================== */}
      {mainTab === 'rewards' && (
        <section className="space-y-6 max-w-3xl mx-auto">
          {/* Daily Quests */}
          <div className="rounded-3xl border-2 border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#14151D] p-5 space-y-4">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <h2 className="text-lg font-extrabold text-zinc-950 dark:text-zinc-50 inline-flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <span>Daily Quests</span>
              </h2>
              <span className="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400">
                Streak {game.streak}d · Best {game.bestStreak}d
              </span>
            </div>

            <div className="space-y-3">
              {dailyQuests.map((q) => {
                const done = q.current >= q.target;
                const claimed = game.claimedQuests.includes(q.id);
                const pct = Math.min(100, Math.round((q.current / q.target) * 100));
                return (
                  <div
                    key={q.id}
                    className={`rounded-2xl border-2 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      claimed
                        ? 'border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/50 dark:bg-emerald-950/20'
                        : done
                        ? 'border-amber-300 dark:border-amber-700 bg-amber-50/60 dark:bg-amber-950/25'
                        : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40'
                    }`}
                  >
                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-extrabold text-zinc-900 dark:text-zinc-100">
                          {q.title}
                        </span>
                        <span className="font-mono text-xs font-extrabold tabular-nums text-zinc-600 dark:text-zinc-300">
                          {q.current}/{q.target}
                        </span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-[width] duration-300 ${
                            done ? 'bg-amber-400' : 'bg-emerald-500'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={!done || claimed}
                      onClick={() => handleClaimQuest(q.id, q.rewardGems)}
                      className={`h-10 px-4 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-all ${
                        claimed
                          ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 cursor-default'
                          : done
                          ? 'bg-amber-400 hover:bg-amber-300 text-zinc-950 border border-amber-500 border-b-4 border-b-amber-600 active:translate-y-0.5 active:border-b-2 cursor-pointer'
                          : 'bg-zinc-200/80 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 cursor-not-allowed'
                      }`}
                    >
                      {claimed ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Claimed</span>
                        </>
                      ) : (
                        <>
                          <Gem className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                          <span>{done ? `Claim +${q.rewardGems}` : `+${q.rewardGems}`}</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Gem Shop */}
          <div className="rounded-3xl border-2 border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#14151D] p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold text-zinc-950 dark:text-zinc-50 inline-flex items-center gap-2">
                <Gem className="w-5 h-5 text-sky-500" />
                <span>Gem Shop</span>
              </h2>
              <span className="font-mono text-sm font-extrabold text-sky-600 dark:text-sky-400 inline-flex items-center gap-1">
                <Gem className="w-4 h-4" />
                {game.gems}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Heart Refill */}
              <div className="rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 p-4 flex flex-col justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-rose-500 border-b-4 border-rose-700 flex items-center justify-center text-white shrink-0">
                    <Heart className="w-5 h-5 fill-white" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-zinc-900 dark:text-zinc-100">
                      Refill Hearts
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Restore to {MAX_HEARTS}/{MAX_HEARTS} hearts instantly
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={game.hearts >= MAX_HEARTS || game.gems < HEART_REFILL_COST}
                  onClick={handleRefillHearts}
                  className="h-10 w-full rounded-xl bg-sky-500 hover:bg-sky-400 disabled:bg-zinc-200 dark:disabled:bg-zinc-800 disabled:text-zinc-400 disabled:border-zinc-300 dark:disabled:border-zinc-700 text-white border border-sky-600 border-b-4 border-b-sky-700 active:translate-y-0.5 active:border-b-2 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:cursor-not-allowed transition-all"
                >
                  <Gem className="w-3.5 h-3.5" />
                  <span>
                    {game.hearts >= MAX_HEARTS ? 'Hearts Full' : `Buy · ${HEART_REFILL_COST}`}
                  </span>
                </button>
              </div>

              {/* Streak Freeze */}
              <div className="rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 p-4 flex flex-col justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-sky-500 border-b-4 border-sky-700 flex items-center justify-center text-white shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-zinc-900 dark:text-zinc-100">
                      Streak Freeze ({game.streakFreezes}/2)
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Protects your streak if you miss a day
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={game.streakFreezes >= 2 || game.gems < STREAK_FREEZE_COST}
                  onClick={handleBuyStreakFreeze}
                  className="h-10 w-full rounded-xl bg-sky-500 hover:bg-sky-400 disabled:bg-zinc-200 dark:disabled:bg-zinc-800 disabled:text-zinc-400 disabled:border-zinc-300 dark:disabled:border-zinc-700 text-white border border-sky-600 border-b-4 border-b-sky-700 active:translate-y-0.5 active:border-b-2 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:cursor-not-allowed transition-all"
                >
                  <Gem className="w-3.5 h-3.5" />
                  <span>
                    {game.streakFreezes >= 2 ? 'Max Equipped' : `Buy · ${STREAK_FREEZE_COST}`}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Daily Goal Picker */}
          <div className="rounded-3xl border-2 border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#14151D] p-5 space-y-3">
            <h2 className="text-base font-extrabold text-zinc-950 dark:text-zinc-50 inline-flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500 fill-amber-400" />
              <span>Daily XP Goal</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {DAILY_GOAL_OPTIONS.map((xpGoal) => {
                const active = game.dailyGoalXp === xpGoal;
                return (
                  <button
                    key={xpGoal}
                    type="button"
                    onClick={() => {
                      playTapSfx(game.soundMuted);
                      setGame((prev) => ({ ...prev, dailyGoalXp: xpGoal }));
                    }}
                    className={`h-12 rounded-2xl font-mono text-sm font-extrabold border-2 border-b-4 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer ${
                      active
                        ? 'bg-emerald-500 border-emerald-600 border-b-emerald-700 text-white'
                        : 'bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:border-emerald-400'
                    }`}
                  >
                    {xpGoal} XP
                  </button>
                );
              })}
            </div>
          </div>

          {/* Achievement Badges */}
          <div className="rounded-3xl border-2 border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#14151D] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-zinc-950 dark:text-zinc-50 inline-flex items-center gap-2">
                <Award className="w-5 h-5 text-violet-500" />
                <span>Achievements</span>
              </h2>
              <span className="font-mono text-xs font-extrabold text-zinc-500 dark:text-zinc-400">
                {achievements.filter((a) => a.unlocked).length}/{achievements.length}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {achievements.map((badge) => {
                const pct = Math.min(100, Math.round((badge.current / badge.target) * 100));
                return (
                  <div
                    key={badge.id}
                    className={`rounded-2xl border-2 p-3.5 flex items-center gap-3 ${
                      badge.unlocked
                        ? 'border-amber-300 dark:border-amber-700/70 bg-amber-50/45 dark:bg-amber-950/20'
                        : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/35'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center text-white shrink-0 border-b-4 ${
                        badge.unlocked
                          ? `${badge.color} border-black/20`
                          : 'bg-zinc-300 dark:bg-zinc-700 border-zinc-400 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400'
                      }`}
                    >
                      {badge.unlocked ? (
                        <Trophy className="w-5 h-5" />
                      ) : (
                        <Lock className="w-4 h-4" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-extrabold text-zinc-900 dark:text-zinc-100 truncate">
                          {badge.title}
                        </p>
                        <span className="font-mono text-[11px] font-bold tabular-nums text-zinc-500 dark:text-zinc-400 shrink-0">
                          {badge.current}/{badge.target}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                        {badge.desc}
                      </p>
                      <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            badge.unlocked ? 'bg-amber-400' : 'bg-zinc-400 dark:bg-zinc-600'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Inline Reset Progress Control */}
          <div className="flex justify-center pt-1">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="text-xs font-bold text-zinc-400 hover:text-rose-500 transition-colors cursor-pointer"
              >
                Reset Organic Lab progress
              </button>
            ) : (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl border-2 border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30">
                <span className="text-xs font-bold text-rose-700 dark:text-rose-300">
                  Reset XP, stars & marks?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setGame(defaultGameState());
                    setRevealedSlots({});
                    setConfirmReset(false);
                    onNotify?.('Organic Lab progress reset.');
                  }}
                  className="px-3 py-1 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-1 text-xs font-bold text-zinc-600 dark:text-zinc-300 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Compact Lesson Launch Sheet (when a Path Node is tapped) */}
      <AnimatePresence>
        {selectedNode && mainTab === 'path' && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.18, ease: MOTION_EASE }}
            className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-md"
          >
            {(() => {
              const theme = UNIT_THEME_MAP[selectedNode.unitId];
              const stars = game.lessonStars[selectedNode.id] ?? 0;
              return (
                <div
                  className={`rounded-3xl border-2 border-b-[6px] ${theme.softBorder} bg-white dark:bg-[#171923] p-5 shadow-2xl space-y-4`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[11px] font-black uppercase tracking-wider ${theme.accentText}`}
                        >
                          Unit {selectedNode.unitNumber} · Blanks {selectedNode.blankRange}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-extrabold text-zinc-950 dark:text-zinc-50 leading-snug">
                        {selectedNode.title}
                      </h3>
                      <div className="flex items-center gap-3 text-xs font-bold text-zinc-500 dark:text-zinc-400">
                        <span className="inline-flex items-center gap-1">
                          <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                          +XP
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Gem className="w-3.5 h-3.5 text-sky-500" />
                          +{selectedNode.rewardGems} Gems
                        </span>
                        {stars > 0 && (
                          <span className="inline-flex items-center gap-0.5">
                            {[1, 2, 3].map((s) => (
                              <Star
                                key={s}
                                className={`w-3.5 h-3.5 ${
                                  s <= stars
                                    ? 'fill-amber-400 text-amber-500'
                                    : 'text-zinc-300 dark:text-zinc-700'
                                }`}
                              />
                            ))}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedNode(null)}
                      aria-label="Close lesson preview"
                      className="w-8 h-8 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center justify-center text-zinc-400 cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleLaunchLesson(selectedNode)}
                    className={`w-full h-12 rounded-2xl ${theme.nodeBg} border-b-4 ${theme.nodeLip} active:translate-y-0.5 active:border-b-2 text-white text-sm font-extrabold uppercase tracking-wide inline-flex items-center justify-center gap-2 cursor-pointer transition-all`}
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>{stars > 0 ? 'Replay Lesson' : 'Start Lesson'}</span>
                  </button>
                </div>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
