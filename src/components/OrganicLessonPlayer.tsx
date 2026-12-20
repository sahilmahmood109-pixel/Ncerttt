import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Crown,
  Flame,
  Gem,
  Heart,
  Star,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import {
  ORGANIC_CONVERSION_CARDS,
  type OrganicConversionTopicId,
  type TapRevealCard,
} from '../data/tapReveal';
import { ORGANIC_LAB_ANSWERS, ORGANIC_LAB_QUESTIONS } from '../data/organicLabData';
import { OrganicChemRenderer } from './OrganicChemRenderer';
import {
  HEART_REFILL_COST,
  MAX_HEARTS,
  UNIT_THEME_MAP,
  type OrganicPathNode,
} from '../utils/organicLabGame';
import {
  playCorrectSfx,
  playLessonCompleteSfx,
  playTapSfx,
  playWrongSfx,
} from '../utils/organicGameSounds';
import { MOTION_EASE } from './MotionPrimitives';

export interface LessonResult {
  lessonId: string;
  isPractice: boolean;
  xpEarned: number;
  gemsEarned: number;
  stars: number;
  accuracy: number;
  perfect: boolean;
  bestCombo: number;
  masteredNums: number[];
  missedNums: number[];
  heartsRemaining: number;
  heartsRestored: number;
}

interface QuizItem {
  id: string;
  card: TapRevealCard;
  targetBlankNum: number;
  options: number[]; // Blank numbers pointing into ORGANIC_LAB_ANSWERS
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function answerSignature(num: number): string {
  const nodes = ORGANIC_LAB_ANSWERS[num];
  if (!nodes) return `missing-${num}`;
  try {
    return JSON.stringify(nodes);
  } catch {
    return `num-${num}`;
  }
}

function buildLessonItems(cards: TapRevealCard[], maxItems = 7): QuizItem[] {
  // Collect all valid (card, blankNum) pairs from this lesson
  const primaryPairs: Array<{ card: TapRevealCard; num: number }> = [];
  for (const card of cards) {
    if (!ORGANIC_LAB_QUESTIONS[card.order]) continue;
    for (const a of card.answers) {
      if (ORGANIC_LAB_ANSWERS[a.num]) {
        primaryPairs.push({ card, num: a.num });
      }
    }
  }

  // Keep lessons crisp & Duolingo-short (up to 7 questions per lesson)
  const selectedPairs =
    primaryPairs.length > maxItems ? shuffle(primaryPairs).slice(0, maxItems) : primaryPairs;

  // Build candidate pool by topic for smart chemistry distractors
  const byTopic = new Map<OrganicConversionTopicId, number[]>();
  const allValidNums: number[] = [];
  for (const c of ORGANIC_CONVERSION_CARDS) {
    for (const a of c.answers) {
      if (!ORGANIC_LAB_ANSWERS[a.num]) continue;
      allValidNums.push(a.num);
      const list = byTopic.get(c.topicId) ?? [];
      list.push(a.num);
      byTopic.set(c.topicId, list);
    }
  }

  return selectedPairs.map(({ card, num }, idx) => {
    const correctSig = answerSignature(num);
    const seenSigs = new Set<string>([correctSig]);
    const distractors: number[] = [];

    const sameTopicPool = shuffle(byTopic.get(card.topicId) ?? []);
    const globalPool = shuffle(allValidNums);

    for (const cand of [...sameTopicPool, ...globalPool]) {
      if (cand === num) continue;
      const sig = answerSignature(cand);
      if (seenSigs.has(sig)) continue;
      seenSigs.add(sig);
      distractors.push(cand);
      if (distractors.length === 3) break;
    }

    return {
      id: `${card.id}-${num}-${idx}`,
      card,
      targetBlankNum: num,
      options: shuffle([num, ...distractors]),
    };
  });
}

export interface OrganicLessonPlayerProps {
  lesson: OrganicPathNode;
  isPractice?: boolean;
  hearts: number;
  gems: number;
  soundMuted: boolean;
  dailyXpAfter?: number;
  dailyGoalXp: number;
  onToggleMute: () => void;
  onRefillHearts: () => boolean;
  onExit: () => void;
  onComplete: (result: LessonResult) => void;
}

export const OrganicLessonPlayer: React.FC<OrganicLessonPlayerProps> = ({
  lesson,
  isPractice = false,
  hearts: initialHearts,
  gems,
  soundMuted,
  dailyGoalXp,
  dailyXpAfter = 0,
  onToggleMute,
  onRefillHearts,
  onExit,
  onComplete,
}) => {
  const unitTheme = UNIT_THEME_MAP[lesson.unitId];
  const initialQueue = useMemo(() => buildLessonItems(lesson.cards, isPractice ? 5 : 7), [
    lesson.cards,
    isPractice,
  ]);

  const [queue, setQueue] = useState<QuizItem[]>(initialQueue);
  const [totalUnique] = useState<number>(initialQueue.length);
  const [cursor, setCursor] = useState(0);
  const [selectedNum, setSelectedNum] = useState<number | null>(null);
  const [checkedState, setCheckedState] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [practiceNoHearts, setPracticeNoHearts] = useState(isPractice);
  const [hearts, setHearts] = useState(initialHearts);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [attemptedIds, setAttemptedIds] = useState<Record<string, boolean>>({});
  const [masteredSet, setMasteredSet] = useState<Record<number, boolean>>({});
  const [missedSet, setMissedSet] = useState<Record<number, boolean>>({});
  const [xpSoFar, setXpSoFar] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [outOfHearts, setOutOfHearts] = useState(false);
  const [finalResult, setFinalResult] = useState<LessonResult | null>(null);

  const currentItem = queue[cursor] ?? null;

  // Reveal all other blanks inside the question diagram ONLY when answered
  const revealedForDiagram = useMemo(() => {
    if (!currentItem) return undefined;
    if (checkedState === 'idle') return undefined;
    return { [currentItem.targetBlankNum]: true };
  }, [currentItem, checkedState]);

  const progressPct = useMemo(() => {
    if (completed) return 100;
    if (queue.length === 0) return 0;
    const base = (cursor / queue.length) * 100;
    return Math.min(98, Math.round(base));
  }, [completed, cursor, queue.length]);

  const handleSelectOption = useCallback(
    (num: number) => {
      if (checkedState !== 'idle') return;
      playTapSfx(soundMuted);
      setSelectedNum(num);
    },
    [checkedState, soundMuted]
  );

  const finishLesson = useCallback(
    (finalXp: number, finalBestCombo: number, finalHearts: number) => {
      const uniqueCount = Math.max(1, totalUnique);
      const accuracy = Math.round((firstTryCorrect / uniqueCount) * 100);
      const perfect = accuracy === 100;
      const stars = accuracy >= 95 ? 3 : accuracy >= 70 ? 2 : 1;
      const bonusXp = perfect ? 10 : 0;
      const xpEarned = Math.max(isPractice ? 15 : 20, finalXp + bonusXp);
      const gemsEarned = isPractice ? 5 : perfect ? lesson.rewardGems + 10 : lesson.rewardGems;
      const heartsRestored = isPractice ? (perfect ? MAX_HEARTS - initialHearts : 1) : 0;

      const result: LessonResult = {
        lessonId: lesson.id,
        isPractice,
        xpEarned,
        gemsEarned,
        stars,
        accuracy,
        perfect,
        bestCombo: finalBestCombo,
        masteredNums: Object.keys(masteredSet).map(Number),
        missedNums: Object.keys(missedSet).map(Number),
        heartsRemaining: finalHearts,
        heartsRestored: Math.max(0, heartsRestored),
      };

      setFinalResult(result);
      setCompleted(true);
      playLessonCompleteSfx(soundMuted);
    },
    [
      totalUnique,
      firstTryCorrect,
      isPractice,
      lesson.id,
      lesson.rewardGems,
      initialHearts,
      masteredSet,
      missedSet,
      soundMuted,
    ]
  );

  const handleCheck = useCallback(() => {
    if (!currentItem || selectedNum === null || checkedState !== 'idle') return;
    const isCorrect = selectedNum === currentItem.targetBlankNum;
    const isFirstTry = !attemptedIds[currentItem.id];

    setAttemptedIds((prev) => ({ ...prev, [currentItem.id]: true }));

    if (isCorrect) {
      const nextCombo = combo + 1;
      const nextBestCombo = Math.max(bestCombo, nextCombo);
      const gain = isFirstTry ? (nextCombo >= 3 ? 6 : 4) : 2;

      setCombo(nextCombo);
      setBestCombo(nextBestCombo);
      setXpSoFar((x) => x + gain);
      setMasteredSet((prev) => ({ ...prev, [currentItem.targetBlankNum]: true }));
      if (isFirstTry) {
        setFirstTryCorrect((c) => c + 1);
      }
      setCheckedState('correct');
      playCorrectSfx(soundMuted, nextCombo);
    } else {
      setCombo(0);
      setMissedSet((prev) => ({ ...prev, [currentItem.targetBlankNum]: true }));
      setCheckedState('wrong');
      playWrongSfx(soundMuted);

      // Re-queue missed card at the end so the student masters it before finishing
      setQueue((prev) => {
        if (prev.length >= totalUnique + 4) return prev;
        return [...prev, { ...currentItem, id: `${currentItem.id}-retry-${prev.length}` }];
      });

      if (!practiceNoHearts) {
        setHearts((h) => Math.max(0, h - 1));
      }
    }
  }, [
    currentItem,
    selectedNum,
    checkedState,
    attemptedIds,
    combo,
    bestCombo,
    soundMuted,
    practiceNoHearts,
    totalUnique,
  ]);

  const handleContinue = useCallback(() => {
    if (!currentItem || checkedState === 'idle') return;

    if (checkedState === 'wrong' && !practiceNoHearts && hearts === 0) {
      setOutOfHearts(true);
      return;
    }

    if (cursor >= queue.length - 1) {
      finishLesson(xpSoFar, bestCombo, hearts);
      return;
    }

    setCursor((c) => c + 1);
    setSelectedNum(null);
    setCheckedState('idle');
  }, [
    currentItem,
    checkedState,
    practiceNoHearts,
    hearts,
    cursor,
    queue.length,
    finishLesson,
    xpSoFar,
    bestCombo,
  ]);

  // Keyboard shortcuts: 1-4 pick option, Enter checks / continues
  useEffect(() => {
    if (completed || outOfHearts || !currentItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (checkedState === 'idle') {
        if (e.key >= '1' && e.key <= '4') {
          const idx = Number(e.key) - 1;
          if (currentItem.options[idx] !== undefined) {
            handleSelectOption(currentItem.options[idx]);
          }
        } else if (e.key === 'Enter' && selectedNum !== null) {
          e.preventDefault();
          handleCheck();
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleContinue();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    completed,
    outOfHearts,
    currentItem,
    checkedState,
    selectedNum,
    handleSelectOption,
    handleCheck,
    handleContinue,
  ]);

  // LESSON COMPLETE CELEBRATION SCREEN
  if (completed && finalResult) {
    const projectedDaily = dailyXpAfter + finalResult.xpEarned;
    const dailyPct = Math.min(100, Math.round((projectedDaily / dailyGoalXp) * 100));

    return (
      <div className="max-w-xl mx-auto px-4 py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.3, ease: MOTION_EASE }}
          className="rounded-3xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] p-6 sm:p-8 text-center space-y-6"
        >
          <div className="mx-auto w-20 h-20 rounded-3xl bg-amber-400 border-b-4 border-amber-600 flex items-center justify-center shadow-md">
            <Crown className="w-10 h-10 text-amber-950" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight">
              {finalResult.perfect
                ? 'Perfect Lesson!'
                : isPractice
                ? 'Heart Refilled!'
                : 'Lesson Complete!'}
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {isPractice
                ? `You earned back +${finalResult.heartsRestored} heart and sharpened your recall.`
                : `${lesson.title} conquered.`}
            </p>
          </div>

          {/* 3 Earned Stars */}
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3].map((s) => (
              <motion.div
                key={s}
                initial={{ scale: 0, rotate: -15 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: s * 0.08, type: 'spring', stiffness: 320, damping: 18 }}
              >
                <Star
                  className={`w-9 h-9 ${
                    s <= finalResult.stars
                      ? 'text-amber-400 fill-amber-400'
                      : 'text-zinc-300 dark:text-zinc-700'
                  }`}
                />
              </motion.div>
            ))}
          </div>

          {/* Reward Stat Cards */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            <div className="rounded-2xl border-2 border-amber-400/70 bg-amber-50 dark:bg-amber-950/30 p-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                Total XP
              </div>
              <div className="mt-1 inline-flex items-center gap-1 text-xl font-bold text-amber-800 dark:text-amber-200 tabular-nums">
                <Zap className="w-4 h-4" />+{finalResult.xpEarned}
              </div>
            </div>

            <div className="rounded-2xl border-2 border-sky-400/70 bg-sky-50 dark:bg-sky-950/30 p-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                Gems
              </div>
              <div className="mt-1 inline-flex items-center gap-1 text-xl font-bold text-sky-800 dark:text-sky-200 tabular-nums">
                <Gem className="w-4 h-4" />+{finalResult.gemsEarned}
              </div>
            </div>

            <div className="rounded-2xl border-2 border-emerald-400/70 bg-emerald-50 dark:bg-emerald-950/30 p-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Accuracy
              </div>
              <div className="mt-1 text-xl font-bold text-emerald-800 dark:text-emerald-200 tabular-nums">
                {finalResult.accuracy}%
              </div>
            </div>
          </div>

          {/* Daily Goal progress */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-4 space-y-2 text-left">
            <div className="flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-orange-500" />
                Daily Goal Progress
              </span>
              <span>
                {projectedDaily} / {dailyGoalXp} XP
              </span>
            </div>
            <div className="h-3 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${dailyPct}%` }}
                transition={{ duration: 0.45, ease: MOTION_EASE }}
                className="h-full rounded-full bg-emerald-500"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => onComplete(finalResult)}
            className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:translate-y-0.5 text-white font-bold text-sm uppercase tracking-wider border-b-4 border-emerald-700 transition-all cursor-pointer"
          >
            Continue to Path
          </button>
        </motion.div>
      </div>
    );
  }

  // OUT OF HEARTS FRIENDLY RECOVERY SHEET
  if (outOfHearts) {
    const canAfford = gems >= HEART_REFILL_COST;
    return (
      <div className="max-w-md mx-auto px-4 py-10">
        <div className="rounded-3xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] p-6 text-center space-y-5">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-rose-100 dark:bg-rose-950/50 flex items-center justify-center">
            <Heart className="w-9 h-9 text-rose-500" />
          </div>

          <div className="space-y-1">
            <h2 className="text-xl font-bold text-zinc-950 dark:text-zinc-50">
              Out of hearts!
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Refill hearts with gems or keep learning with zero penalty.
            </p>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              disabled={!canAfford}
              onClick={() => {
                if (onRefillHearts()) {
                  setHearts(MAX_HEARTS);
                  setOutOfHearts(false);
                  setCheckedState('idle');
                  setSelectedNum(null);
                  setCursor((c) => Math.min(c + 1, queue.length - 1));
                }
              }}
              className="w-full py-3 rounded-2xl bg-sky-500 hover:bg-sky-400 disabled:opacity-45 text-white font-bold text-sm border-b-4 border-sky-700 inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Gem className="w-4 h-4" />
              <span>Refill 5 Hearts ({HEART_REFILL_COST} Gems)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setPracticeNoHearts(true);
                setOutOfHearts(false);
                setCheckedState('idle');
                setSelectedNum(null);
                setCursor((c) => Math.min(c + 1, queue.length - 1));
              }}
              className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm border-b-4 border-emerald-700 transition-all cursor-pointer"
            >
              Keep Practicing (Free)
            </button>

            <button
              type="button"
              onClick={onExit}
              className="w-full py-2.5 text-sm font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
            >
              Back to Path
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentItem) {
    return (
      <div className="max-w-lg mx-auto p-8 text-center space-y-3">
        <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
          No reactions found for this lesson.
        </p>
        <button
          type="button"
          onClick={onExit}
          className="px-4 py-2 rounded-xl bg-emerald-500 text-white font-bold text-sm"
        >
          Back to Path
        </button>
      </div>
    );
  }

  const questionNodes = ORGANIC_LAB_QUESTIONS[currentItem.card.order];

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-5 pt-2 pb-40 space-y-5">
      {/* Top Lesson HUD Bar */}
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={onExit}
          aria-label="Exit lesson"
          className="w-9 h-9 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Chunky Duolingo Progress Bar */}
        <div className="flex-1 h-4 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden p-0.5">
          <div
            className={`h-full rounded-full transition-all duration-300 ${unitTheme.progressBar}`}
            style={{ width: `${Math.max(5, progressPct)}%` }}
          />
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={soundMuted ? 'Unmute sounds' : 'Mute sounds'}
          className="w-9 h-9 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-zinc-600 dark:text-zinc-300 flex items-center justify-center shrink-0 cursor-pointer"
        >
          {soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        {/* Hearts Counter */}
        <div
          className={`inline-flex items-center gap-1 font-bold text-sm tabular-nums shrink-0 ${
            practiceNoHearts ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'
          }`}
        >
          <Heart className={`w-5 h-5 ${practiceNoHearts ? '' : 'fill-rose-500'}`} />
          <span>{practiceNoHearts ? '∞' : hearts}</span>
        </div>
      </div>

      {/* Question Stage */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="space-y-0.5 min-w-0">
            <p className={`text-xs font-bold uppercase tracking-wider ${unitTheme.accentText}`}>
              {isPractice ? 'Heart Recovery Practice' : `Unit ${lesson.unitNumber} · ${unitTheme.shortTitle}`}
              {combo >= 2 ? ` · ${combo} in a row!` : ''}
            </p>
            <h2 className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-50 leading-snug">
              Pick the exact product for blank ({currentItem.targetBlankNum})
            </h2>
          </div>
          <span className="text-xs font-mono font-semibold text-zinc-500 dark:text-zinc-400 tabular-nums shrink-0">
            {cursor + 1} / {queue.length}
          </span>
        </div>

        {/* HD Vector Reaction Prompt Plate */}
        <div className="rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] p-4 sm:p-6 space-y-2.5">
          <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            {currentItem.card.title}
          </p>
          <div className="rounded-xl bg-zinc-50 dark:bg-[#0E1016] border border-zinc-200/80 dark:border-zinc-800 px-3 py-5 sm:px-5 sm:py-6 flex items-center justify-center overflow-x-auto min-h-[118px]">
            {questionNodes ? (
              <OrganicChemRenderer
                nodes={questionNodes}
                revealedNums={revealedForDiagram}
                size="question"
              />
            ) : (
              <span className="text-xs text-zinc-400">Reaction diagram unavailable.</span>
            )}
          </div>
        </div>

        {/* 4 Tactile 3D MCQ Option Cards (Real HD Vector Structures) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {currentItem.options.map((optNum, idx) => {
            const nodes = ORGANIC_LAB_ANSWERS[optNum];
            const isSelected = selectedNum === optNum;
            const isCorrectOpt = optNum === currentItem.targetBlankNum;
            const answered = checkedState !== 'idle';

            let classes =
              'border-zinc-200 dark:border-zinc-700/90 border-b-zinc-300 dark:border-b-zinc-800 bg-white dark:bg-[#14151D] hover:bg-zinc-50 dark:hover:bg-zinc-800/70';

            if (!answered && isSelected) {
              classes =
                'border-sky-500 border-b-sky-600 bg-sky-50 dark:bg-sky-950/35 ring-2 ring-sky-400/30';
            } else if (answered) {
              if (isCorrectOpt) {
                classes =
                  'border-emerald-500 border-b-emerald-700 bg-emerald-50 dark:bg-emerald-950/40';
              } else if (isSelected) {
                classes = 'border-rose-500 border-b-rose-700 bg-rose-50 dark:bg-rose-950/40';
              } else {
                classes =
                  'border-zinc-200 dark:border-zinc-800 border-b-zinc-200 dark:border-b-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 opacity-55';
              }
            }

            return (
              <button
                key={`${currentItem.id}-opt-${optNum}`}
                type="button"
                disabled={answered}
                onClick={() => handleSelectOption(optNum)}
                className={`relative rounded-2xl border-2 border-b-4 px-3.5 py-4 flex flex-col gap-2 text-left transition-all active:translate-y-0.5 cursor-pointer disabled:cursor-default ${classes}`}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span
                    className={`w-6 h-6 rounded-md border text-[11px] font-mono font-bold flex items-center justify-center shrink-0 ${
                      !answered && isSelected
                        ? 'border-sky-500 bg-sky-500 text-white'
                        : answered && isCorrectOpt
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : answered && isSelected
                        ? 'border-rose-600 bg-rose-600 text-white'
                        : 'border-zinc-300 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  {answered && isCorrectOpt && (
                    <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      Correct
                    </span>
                  )}
                </div>

                <div className="w-full min-h-[54px] flex items-center justify-center overflow-x-auto py-1">
                  {nodes ? (
                    <OrganicChemRenderer nodes={nodes} size="answer" />
                  ) : (
                    <span className="text-xs text-zinc-400">({optNum})</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Classic Duolingo Fixed Bottom Check / Feedback Sheet */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-30 border-t-2 transition-colors duration-200 ${
          checkedState === 'correct'
            ? 'bg-emerald-50 dark:bg-emerald-950/95 border-emerald-300 dark:border-emerald-800'
            : checkedState === 'wrong'
            ? 'bg-rose-50 dark:bg-rose-950/95 border-rose-300 dark:border-rose-800'
            : 'bg-white/95 dark:bg-[#111218]/95 border-zinc-200 dark:border-zinc-800 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-3xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {checkedState === 'idle' ? (
            <>
              <div className="hidden sm:flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span>Tap an option (1–4), then check</span>
              </div>
              <button
                type="button"
                disabled={selectedNum === null}
                onClick={handleCheck}
                className="w-full sm:w-auto sm:min-w-[180px] py-3 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-zinc-200 dark:disabled:bg-zinc-800 disabled:text-zinc-400 disabled:border-b-zinc-300 dark:disabled:border-b-zinc-700 text-white font-bold text-sm uppercase tracking-wider border-b-4 border-emerald-700 transition-all cursor-pointer disabled:cursor-not-allowed"
              >
                Check
              </button>
            </>
          ) : checkedState === 'correct' ? (
            <>
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-full bg-white dark:bg-emerald-900 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0 shadow-xs">
                  <Check className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-base font-bold text-emerald-800 dark:text-emerald-200">
                    {combo >= 3 ? `Streak! ${combo} in a row!` : 'Awesome! Exact product.'}
                  </p>
                  <p className="text-xs font-semibold text-emerald-700/80 dark:text-emerald-300/90 tabular-nums">
                    +{combo >= 3 ? 6 : 4} XP earned
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleContinue}
                className="w-full sm:w-auto sm:min-w-[180px] py-3 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm uppercase tracking-wider border-b-4 border-emerald-700 transition-all cursor-pointer"
              >
                Continue
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-full bg-white dark:bg-rose-900 text-rose-600 dark:text-rose-300 flex items-center justify-center shrink-0 shadow-xs">
                  <X className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-base font-bold text-rose-800 dark:text-rose-200">
                    Not quite — added back for retry!
                  </p>
                  <p className="text-xs font-medium text-rose-700/85 dark:text-rose-300/90">
                    Check the green highlighted structure above.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleContinue}
                className="w-full sm:w-auto sm:min-w-[180px] py-3 px-6 rounded-2xl bg-rose-500 hover:bg-rose-400 text-white font-bold text-sm uppercase tracking-wider border-b-4 border-rose-700 transition-all cursor-pointer"
              >
                Got It
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
