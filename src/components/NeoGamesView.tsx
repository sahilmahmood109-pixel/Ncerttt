import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FlaskConical,
  Microscope,
  RotateCcw,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  LOGIC_GATE_LEVELS,
  MATCH_SETS,
  PHASE_SORTER_ROUNDS,
  REAGENT_ROUNDS,
  TREND_BATTLES,
  evalLogicGate,
  type CellPhase,
  type GateType,
} from '../data/neoGamesData';
import {
  SCALED_BALLOON_QUESTIONS,
  SCALED_BOAT_QUESTIONS,
  SCALED_MATCH_SETS,
  SCALED_REAGENT_ROUNDS,
} from '../data/neoGamesScaledData';
import { triggerHaptic } from '../utils/haptics';
import { BalloonBlastGame } from './games/BalloonBlastGame';
import { BoatDashGame } from './games/BoatDashGame';

const FULL_REAGENT_POOL = [...REAGENT_ROUNDS, ...SCALED_REAGENT_ROUNDS];
const FULL_MATCH_POOL = [...MATCH_SETS, ...SCALED_MATCH_SETS];

type GameId = 'balloon' | 'boat' | 'reagent' | 'trend' | 'phase' | 'match' | 'logic';

interface NeoGamesProgress {
  xp: number;
  played: number;
  best: Partial<Record<GameId, number>>;
}

const STORAGE_KEY = 'kyn-neo-games-v1';

function loadProgress(): NeoGamesProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { xp: 0, played: 0, best: {} };
    const parsed = JSON.parse(raw) as Partial<NeoGamesProgress>;
    return {
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      played: typeof parsed.played === 'number' ? parsed.played : 0,
      best: parsed.best && typeof parsed.best === 'object' ? parsed.best : {},
    };
  } catch {
    return { xp: 0, played: 0, best: {} };
  }
}

function saveProgress(p: NeoGamesProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    // ignore storage errors
  }
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface GameMeta {
  id: GameId;
  title: string;
  subtitle: string;
  subject: string;
  roundsLabel: string;
  cardClass: string;
  badgeClass: string;
  iconBg: string;
  icon: React.ReactNode;
}

const GAMES: GameMeta[] = [
  {
    id: 'balloon',
    title: 'Balloon Shooter 🎯',
    subtitle: 'Shoot the right floating balloon! Bio 30s · Chem 45s · Phy 60s · NCERT Crux & PYQs.',
    subject: 'PCB · Motion',
    roundsLabel: `${18 + SCALED_BALLOON_QUESTIONS.length} Facts · 15/run`,
    cardClass: 'border-sky-300 dark:border-sky-700/80 hover:border-sky-500 from-sky-100/80 via-white to-white dark:from-sky-950/35 dark:via-[#15161F] dark:to-[#15161F]',
    badgeClass: 'bg-sky-500 text-white',
    iconBg: 'bg-sky-100 text-sky-700 border-sky-300 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-700',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M12 2a6 6 0 0 0-6 6c0 4 4 8 6 9 2-1 6-5 6-9a6 6 0 0 0-6-6Z" />
        <path d="M12 17c-1 2 1 3 0 5" />
      </svg>
    ),
  },
  {
    id: 'boat',
    title: 'River Boat Dash ⛵',
    subtitle: 'Steer your moving boat toward the safe NCERT/PYQ channel before the wave hits!',
    subject: 'PCB · Motion',
    roundsLabel: `${16 + SCALED_BOAT_QUESTIONS.length} Waves · 15/run`,
    cardClass: 'border-cyan-300 dark:border-cyan-700/80 hover:border-cyan-500 from-cyan-100/80 via-white to-white dark:from-cyan-950/35 dark:via-[#15161F] dark:to-[#15161F]',
    badgeClass: 'bg-cyan-600 text-white',
    iconBg: 'bg-cyan-100 text-cyan-700 border-cyan-300 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-700',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M2 19c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 6 0" />
        <path d="M4 15l2 3h12l2-3H4Z" />
        <path d="M12 4v11M12 4l6 7h-6" />
      </svg>
    ),
  },
  {
    id: 'reagent',
    title: 'Reagent Builder',
    subtitle: 'Snap the right reagent into NCERT Crux named reactions.',
    subject: 'Organic Chem',
    roundsLabel: `${FULL_REAGENT_POOL.length} Reactions · 12/run`,
    cardClass: 'border-teal-200 dark:border-teal-800/80 hover:border-teal-400 from-teal-50/70 via-white to-white dark:from-teal-950/25 dark:via-[#15161F] dark:to-[#15161F]',
    badgeClass: 'bg-teal-600 text-white',
    iconBg: 'bg-teal-100 text-teal-700 border-teal-300 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-700',
    icon: <FlaskConical className="w-5 h-5 stroke-[2.5]" />,
  },
  {
    id: 'trend',
    title: 'Trend & Exception Battle',
    subtitle: 'Pick the higher element or molecule — watch out for traps!',
    subject: 'Inorganic Chem',
    roundsLabel: `${TREND_BATTLES.length} Battles`,
    cardClass: 'border-amber-200 dark:border-amber-800/80 hover:border-amber-400 from-amber-50/80 via-white to-white dark:from-amber-950/25 dark:via-[#15161F] dark:to-[#15161F]',
    badgeClass: 'bg-amber-500 text-amber-950',
    iconBg: 'bg-amber-100 text-amber-700 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-700',
    icon: <Zap className="w-5 h-5 stroke-[2.5]" />,
  },
  {
    id: 'phase',
    title: 'Phase Sorter',
    subtitle: 'Sort mitosis & meiosis events into the right cell phase.',
    subject: 'Biology',
    roundsLabel: `${PHASE_SORTER_ROUNDS.length} Events`,
    cardClass: 'border-emerald-200 dark:border-emerald-800/80 hover:border-emerald-400 from-emerald-50/70 via-white to-white dark:from-emerald-950/25 dark:via-[#15161F] dark:to-[#15161F]',
    badgeClass: 'bg-emerald-600 text-white',
    iconBg: 'bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700',
    icon: <Microscope className="w-5 h-5 stroke-[2.5]" />,
  },
  {
    id: 'match',
    title: 'Match-Pair Speed Grid',
    subtitle: 'Match NCERT years, sizes & named reaction reagents fast.',
    subject: 'Bio + Chem',
    roundsLabel: `${FULL_MATCH_POOL.length} Sets · ${FULL_MATCH_POOL.length * 4} Pairs`,
    cardClass: 'border-rose-200 dark:border-rose-800/80 hover:border-rose-400 from-rose-50/70 via-white to-white dark:from-rose-950/25 dark:via-[#15161F] dark:to-[#15161F]',
    badgeClass: 'bg-rose-500 text-white',
    iconBg: 'bg-rose-100 text-rose-700 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-700',
    icon: <Sparkles className="w-5 h-5 stroke-[2.5]" />,
  },
  {
    id: 'logic',
    title: 'Logic Gate Bulb',
    subtitle: 'Toggle switches A & B to match the target output.',
    subject: 'Physics',
    roundsLabel: '6 Circuits',
    cardClass: 'border-violet-200 dark:border-violet-800/80 hover:border-violet-400 from-violet-50/70 via-white to-white dark:from-violet-950/25 dark:via-[#15161F] dark:to-[#15161F]',
    badgeClass: 'bg-violet-600 text-white',
    iconBg: 'bg-violet-100 text-violet-700 border-violet-300 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-700',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2h6c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z" />
      </svg>
    ),
  },
];

const GameHud: React.FC<{
  title: string;
  current: number;
  total: number;
  streak?: number;
  hearts?: number;
  onBack: () => void;
}> = ({ title, current, total, streak, hearts, onBack }) => {
  const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#191B26] text-xs font-black text-zinc-700 dark:text-zinc-200 hover:border-violet-400 cursor-pointer active:translate-y-[1px] active:border-b-2"
        >
          <ArrowLeft className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Neo Games</span>
        </button>
        <span className="text-xs sm:text-sm font-black text-zinc-800 dark:text-zinc-100 truncate">
          {title}
        </span>
        <div className="flex items-center gap-2 shrink-0 text-xs font-black tabular-nums">
          {typeof streak === 'number' && <span title="Streak">🔥 {streak}</span>}
          {typeof hearts === 'number' && (
            <span aria-label={`${hearts} hearts`}>
              {'❤️'.repeat(hearts)}
              {'🤍'.repeat(Math.max(0, 3 - hearts))}
            </span>
          )}
        </div>
      </div>
      <div className="h-3 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800 p-0.5 overflow-hidden">
        <div
          className="h-full rounded-full bg-emerald-500 transition-all duration-300 ease-out"
          style={{ width: `${pct > 0 ? Math.max(5, pct) : 0}%` }}
        >
          <span className="block h-1 w-full bg-white/35 rounded-full" />
        </div>
      </div>
    </div>
  );
};

const RoundSummary: React.FC<{
  title: string;
  score: number;
  total: number;
  xpEarned: number;
  onReplay: () => void;
  onHub: () => void;
}> = ({ title, score, total, xpEarned, onReplay, onHub }) => {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="rounded-3xl border-2 border-b-[6px] border-emerald-300 dark:border-emerald-700/80 bg-white dark:bg-[#15161F] p-6 text-center space-y-4 max-w-md mx-auto"
    >
      <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-100 dark:bg-amber-950/50 border-2 border-b-[4px] border-amber-300 dark:border-amber-700 flex items-center justify-center">
        <Trophy className="w-7 h-7 text-amber-600 dark:text-amber-300 stroke-[2.4]" />
      </div>
      <div>
        <p className="text-[11px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          {title} · Complete
        </p>
        <h2 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 mt-0.5 tabular-nums">
          {score} / {total} ({pct}%)
        </h2>
        <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400 mt-1">
          +{xpEarned} XP added to your Neo Games score
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={onReplay}
          className="px-4 py-2.5 rounded-2xl border-2 border-b-[4px] border-emerald-600 bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-black inline-flex items-center gap-1.5 cursor-pointer active:translate-y-[2px] active:border-b-2"
        >
          <RotateCcw className="w-4 h-4 stroke-[2.5]" />
          <span>Play Again</span>
        </button>
        <button
          type="button"
          onClick={onHub}
          className="px-4 py-2.5 rounded-2xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 hover:border-violet-400 text-sm font-black cursor-pointer active:translate-y-[2px] active:border-b-2"
        >
          All Games
        </button>
      </div>
    </motion.div>
  );
};

/* ============================================================================
 * GAME 1: REAGENT BUILDER (Organic Named Reactions)
 * ============================================================================ */
const ReagentBuilderGame: React.FC<{
  onBack: () => void;
  onFinish: (score: number, total: number, xp: number) => void;
}> = ({ onBack, onFinish }) => {
  const [seed, setSeed] = useState(0);
  const deck = useMemo(() => shuffle(FULL_REAGENT_POOL).slice(0, 12), [seed]);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [selected, setSelected] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const q = deck[idx] ?? deck[0];
  const answered = selected !== null;
  const isCorrect = selected === q.answer;

  const pick = (opt: string) => {
    if (answered) return;
    setSelected(opt);
    if (opt === q.answer) {
      setScore((s) => s + 1);
      setStreak((s) => s + 1);
      triggerHaptic(18);
    } else {
      setHearts((h) => Math.max(0, h - 1));
      setStreak(0);
      triggerHaptic([30, 40, 30]);
    }
  };

  const next = () => {
    if (idx >= deck.length - 1 || hearts === 0) {
      setDone(true);
      onFinish(score, deck.length, score * 20);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
    }
  };

  const restart = () => {
    setSeed((s) => s + 1);
    setIdx(0);
    setScore(0);
    setStreak(0);
    setHearts(3);
    setSelected(null);
    setDone(false);
  };

  if (done) {
    return (
      <RoundSummary
        title="Reagent Builder"
        score={score}
        total={deck.length}
        xpEarned={score * 20}
        onReplay={restart}
        onHub={onBack}
      />
    );
  }

  return (
    <div className="space-y-4 max-w-xl mx-auto">
      <GameHud
        title="Reagent Builder"
        current={idx + (answered ? 1 : 0)}
        total={deck.length}
        streak={streak}
        hearts={hearts}
        onBack={onBack}
      />

      <div className="rounded-3xl border-2 border-b-[5px] border-teal-200 dark:border-teal-800/80 bg-white dark:bg-[#15161F] p-5 space-y-3 text-center">
        <p className="text-[11px] font-black uppercase tracking-wider text-teal-600 dark:text-teal-400">
          Complete the Reaction ({idx + 1}/{deck.length})
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 text-sm sm:text-base font-black">
          <span className="px-3.5 py-2 rounded-2xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900">
            {q.reactant}
          </span>
          <span className="text-zinc-400">—</span>
          <span
            className={`px-3 py-1.5 rounded-2xl border-2 border-dashed text-xs sm:text-sm font-black ${
              answered
                ? isCorrect
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                  : 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300'
                : 'border-teal-400 text-teal-700 dark:text-teal-300 bg-teal-50/60 dark:bg-teal-950/30'
            }`}
          >
            {answered ? q.answer : '[ ? ]'}
          </span>
          <span className="text-zinc-400">→</span>
          <span className="px-3.5 py-2 rounded-2xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900">
            {q.product}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {q.options.map((opt) => {
          let cls =
            'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#191B26] text-zinc-800 dark:text-zinc-100 hover:border-teal-400';
          if (answered) {
            if (opt === q.answer) {
              cls = 'border-emerald-600 bg-emerald-500 text-white';
            } else if (opt === selected) {
              cls = 'border-rose-600 bg-rose-500 text-white';
            } else {
              cls = 'border-zinc-200/70 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 text-zinc-400 opacity-60';
            }
          }
          return (
            <button
              key={opt}
              type="button"
              disabled={answered}
              onClick={() => pick(opt)}
              className={`rounded-2xl border-2 border-b-[4px] px-4 py-3 text-sm font-black transition-transform active:translate-y-[2px] active:border-b-2 cursor-pointer disabled:cursor-default ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {answered && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-2xl border-2 border-b-[4px] p-3.5 flex items-center justify-between gap-3 ${
            isCorrect
              ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40'
              : 'border-rose-400 bg-rose-50 dark:bg-rose-950/40'
          }`}
        >
          <div className="min-w-0">
            <p className={`text-xs sm:text-sm font-black ${isCorrect ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`}>
              {isCorrect ? '✓ ' : `✗ ${q.answer} — `}
              {q.name}
            </p>
            <p className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 leading-snug mt-0.5">
              {q.tip}
            </p>
          </div>
          <button
            type="button"
            onClick={next}
            className="shrink-0 px-4 py-2 rounded-xl border-2 border-b-[3px] border-emerald-700 bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-black cursor-pointer active:translate-y-[1px]"
          >
            {idx === deck.length - 1 || hearts === 0 ? 'Finish' : 'Next →'}
          </button>
        </motion.div>
      )}
    </div>
  );
};

/* ============================================================================
 * GAME 2: TREND & EXCEPTION BATTLE (Inorganic Chemistry)
 * ============================================================================ */
const TrendBattleGame: React.FC<{
  onBack: () => void;
  onFinish: (score: number, total: number, xp: number) => void;
}> = ({ onBack, onFinish }) => {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [selected, setSelected] = useState<'left' | 'right' | null>(null);
  const [done, setDone] = useState(false);

  const q = TREND_BATTLES[idx];
  const answered = selected !== null;
  const isCorrect = selected === q.winner;

  const pick = (side: 'left' | 'right') => {
    if (answered) return;
    setSelected(side);
    if (side === q.winner) {
      setScore((s) => s + 1);
      setStreak((s) => s + 1);
      triggerHaptic(18);
    } else {
      setHearts((h) => Math.max(0, h - 1));
      setStreak(0);
      triggerHaptic([30, 40, 30]);
    }
  };

  const next = () => {
    if (idx >= TREND_BATTLES.length - 1 || hearts === 0) {
      setDone(true);
      onFinish(score, TREND_BATTLES.length, score * 20);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
    }
  };

  const restart = () => {
    setIdx(0);
    setScore(0);
    setStreak(0);
    setHearts(3);
    setSelected(null);
    setDone(false);
  };

  if (done) {
    return (
      <RoundSummary
        title="Trend & Exception Battle"
        score={score}
        total={TREND_BATTLES.length}
        xpEarned={score * 20}
        onReplay={restart}
        onHub={onBack}
      />
    );
  }

  const sideStyle = (side: 'left' | 'right') => {
    if (!answered) {
      return 'border-amber-200 dark:border-amber-800 bg-white dark:bg-[#191B26] hover:border-amber-500 text-zinc-900 dark:text-zinc-50';
    }
    if (side === q.winner) return 'border-emerald-600 bg-emerald-500 text-white';
    if (side === selected) return 'border-rose-600 bg-rose-500 text-white';
    return 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 text-zinc-400 opacity-60';
  };

  return (
    <div className="space-y-4 max-w-xl mx-auto">
      <GameHud
        title="Trend & Exception Battle"
        current={idx + (answered ? 1 : 0)}
        total={TREND_BATTLES.length}
        streak={streak}
        hearts={hearts}
        onBack={onBack}
      />

      <div className="rounded-3xl border-2 border-b-[5px] border-amber-200 dark:border-amber-800/80 bg-white dark:bg-[#15161F] p-5 text-center space-y-2">
        <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-[10.5px] font-black uppercase tracking-wider">
          Tap the Winner ({idx + 1}/{TREND_BATTLES.length})
        </span>
        <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-50">
          {q.metric}
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3 items-stretch">
        {(['left', 'right'] as const).map((side) => (
          <motion.button
            key={side}
            type="button"
            disabled={answered}
            whileTap={{ scale: 0.96, y: 2 }}
            onClick={() => pick(side)}
            className={`rounded-3xl border-2 border-b-[6px] py-8 px-4 text-xl sm:text-2xl font-black transition-colors cursor-pointer disabled:cursor-default ${sideStyle(side)}`}
          >
            {side === 'left' ? q.left : q.right}
          </motion.button>
        ))}
      </div>

      {answered && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-2xl border-2 border-b-[4px] p-3.5 flex items-center justify-between gap-3 ${
            isCorrect
              ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40'
              : 'border-rose-400 bg-rose-50 dark:bg-rose-950/40'
          }`}
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <p className={`text-xs sm:text-sm font-black ${isCorrect ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`}>
                {isCorrect ? '✓ Spot on!' : `✗ Winner: ${q.winner === 'left' ? q.left : q.right}`}
              </p>
              {q.isTrap && (
                <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[9.5px] font-black uppercase tracking-wider">
                  TRAP!
                </span>
              )}
            </div>
            <p className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 leading-snug mt-0.5">
              {q.reason}
            </p>
          </div>
          <button
            type="button"
            onClick={next}
            className="shrink-0 px-4 py-2 rounded-xl border-2 border-b-[3px] border-emerald-700 bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-black cursor-pointer"
          >
            {idx === TREND_BATTLES.length - 1 || hearts === 0 ? 'Finish' : 'Next →'}
          </button>
        </motion.div>
      )}
    </div>
  );
};

/* ============================================================================
 * GAME 3: PHASE SORTER (Biology · Cell Cycle with Mini SVG Cell)
 * ============================================================================ */
const MiniCellDiagram: React.FC<{ phase: CellPhase | null }> = ({ phase }) => {
  return (
    <svg viewBox="0 0 120 72" className="w-28 h-16 mx-auto" aria-hidden="true">
      <ellipse cx="60" cy="36" rx="52" ry="30" fill="none" stroke="#10b981" strokeWidth="2.5" strokeDasharray={phase === 'Telophase' ? '5 3' : undefined} />
      {phase === 'Prophase' && (
        <>
          <circle cx="60" cy="36" r="18" fill="none" stroke="#6ee7b7" strokeWidth="1.8" strokeDasharray="4 3" />
          <path d="M52 29l8 12M60 29l-8 12M63 32l7 11M70 32l-7 11" stroke="#059669" strokeWidth="2.8" strokeLinecap="round" />
        </>
      )}
      {phase === 'Metaphase' && (
        <>
          <line x1="60" y1="10" x2="60" y2="62" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M54 20h12M54 36h12M54 52h12" stroke="#059669" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="14" cy="36" r="2.5" fill="#f59e0b" />
          <circle cx="106" cy="36" r="2.5" fill="#f59e0b" />
          <path d="M16 36L54 20M16 36L54 36M16 36L54 52M104 36L66 20M104 36L66 36M104 36L66 52" stroke="#cbd5e1" strokeWidth="1.2" />
        </>
      )}
      {phase === 'Anaphase' && (
        <>
          <path d="M36 22l-6 5 6 5M36 40l-6 5 6 5" fill="none" stroke="#059669" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M84 22l6 5-6 5M84 40l6 5-6 5" fill="none" stroke="#059669" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {phase === 'Telophase' && (
        <>
          <circle cx="36" cy="36" r="14" fill="none" stroke="#059669" strokeWidth="2" />
          <circle cx="84" cy="36" r="14" fill="none" stroke="#059669" strokeWidth="2" />
          <circle cx="36" cy="36" r="4" fill="#10b981" />
          <circle cx="84" cy="36" r="4" fill="#10b981" />
        </>
      )}
      {!phase && (
        <text x="60" y="40" textAnchor="middle" fill="#64748b" fontSize="14" fontWeight="800">
          ?
        </text>
      )}
    </svg>
  );
};

const PHASES: CellPhase[] = ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'];

const PhaseSorterGame: React.FC<{
  onBack: () => void;
  onFinish: (score: number, total: number, xp: number) => void;
}> = ({ onBack, onFinish }) => {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [selected, setSelected] = useState<CellPhase | null>(null);
  const [done, setDone] = useState(false);

  const q = PHASE_SORTER_ROUNDS[idx];
  const answered = selected !== null;
  const isCorrect = selected === q.phase;

  const pick = (p: CellPhase) => {
    if (answered) return;
    setSelected(p);
    if (p === q.phase) {
      setScore((s) => s + 1);
      setStreak((s) => s + 1);
      triggerHaptic(18);
    } else {
      setHearts((h) => Math.max(0, h - 1));
      setStreak(0);
      triggerHaptic([30, 40, 30]);
    }
  };

  const next = () => {
    if (idx >= PHASE_SORTER_ROUNDS.length - 1 || hearts === 0) {
      setDone(true);
      onFinish(score, PHASE_SORTER_ROUNDS.length, score * 20);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
    }
  };

  const restart = () => {
    setIdx(0);
    setScore(0);
    setStreak(0);
    setHearts(3);
    setSelected(null);
    setDone(false);
  };

  if (done) {
    return (
      <RoundSummary
        title="Phase Sorter"
        score={score}
        total={PHASE_SORTER_ROUNDS.length}
        xpEarned={score * 20}
        onReplay={restart}
        onHub={onBack}
      />
    );
  }

  return (
    <div className="space-y-4 max-w-xl mx-auto">
      <GameHud
        title="Phase Sorter"
        current={idx + (answered ? 1 : 0)}
        total={PHASE_SORTER_ROUNDS.length}
        streak={streak}
        hearts={hearts}
        onBack={onBack}
      />

      <div className="rounded-3xl border-2 border-b-[5px] border-emerald-200 dark:border-emerald-800/80 bg-white dark:bg-[#15161F] p-5 text-center space-y-2.5">
        <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[10.5px] font-black uppercase tracking-wider">
          {q.division} · Event {idx + 1}/{PHASE_SORTER_ROUNDS.length}
        </span>
        <MiniCellDiagram phase={answered ? q.phase : null} />
        <p className="text-sm sm:text-base font-black text-zinc-900 dark:text-zinc-50 leading-snug">
          “{q.event}”
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {PHASES.map((ph) => {
          let cls =
            'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#191B26] text-zinc-800 dark:text-zinc-100 hover:border-emerald-400';
          if (answered) {
            if (ph === q.phase) cls = 'border-emerald-600 bg-emerald-500 text-white';
            else if (ph === selected) cls = 'border-rose-600 bg-rose-500 text-white';
            else cls = 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 text-zinc-400 opacity-60';
          }
          return (
            <button
              key={ph}
              type="button"
              disabled={answered}
              onClick={() => pick(ph)}
              className={`rounded-2xl border-2 border-b-[4px] py-3.5 px-3 text-sm font-black cursor-pointer active:translate-y-[2px] active:border-b-2 disabled:cursor-default ${cls}`}
            >
              {ph}
            </button>
          );
        })}
      </div>

      {answered && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-2xl border-2 border-b-[4px] p-3.5 flex items-center justify-between gap-3 ${
            isCorrect
              ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40'
              : 'border-rose-400 bg-rose-50 dark:bg-rose-950/40'
          }`}
        >
          <div className="min-w-0">
            <p className={`text-xs sm:text-sm font-black ${isCorrect ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`}>
              {isCorrect ? `✓ ${q.phase}!` : `✗ Correct: ${q.phase}`}
            </p>
            <p className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 mt-0.5">
              {q.hint}
            </p>
          </div>
          <button
            type="button"
            onClick={next}
            className="shrink-0 px-4 py-2 rounded-xl border-2 border-b-[3px] border-emerald-700 bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-black cursor-pointer"
          >
            {idx === PHASE_SORTER_ROUNDS.length - 1 || hearts === 0 ? 'Finish' : 'Next →'}
          </button>
        </motion.div>
      )}
    </div>
  );
};

/* ============================================================================
 * GAME 4: MATCH-PAIR SPEED GRID (Biology & Chemistry Examples)
 * ============================================================================ */
const MatchPairGame: React.FC<{
  onBack: () => void;
  onFinish: (score: number, total: number, xp: number) => void;
}> = ({ onBack, onFinish }) => {
  const [seed, setSeed] = useState(0);
  const sets = useMemo(() => shuffle(FULL_MATCH_POOL).slice(0, 3), [seed]);
  const [setIdx, setSetIdx] = useState(0);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [selLeft, setSelLeft] = useState<string | null>(null);
  const [selRight, setSelRight] = useState<string | null>(null);
  const [wrongFlash, setWrongFlash] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [done, setDone] = useState(false);
  const mistakesRef = React.useRef(0);
  const timerRef = React.useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const activeSet = sets[setIdx] ?? sets[0];
  const leftItems = useMemo(() => shuffle(activeSet.pairs), [activeSet]);
  const rightItems = useMemo(() => shuffle(activeSet.pairs), [activeSet]);

  const tryMatch = useCallback(
    (lId: string | null, rId: string | null) => {
      if (!lId || !rId) return;
      if (lId === rId) {
        if (matchedIds.includes(lId)) return;
        triggerHaptic(18);
        const next = [...matchedIds, lId];
        setMatchedIds(next);
        setSelLeft(null);
        setSelRight(null);
        if (next.length === activeSet.pairs.length) {
          if (timerRef.current !== null) window.clearTimeout(timerRef.current);
          timerRef.current = window.setTimeout(() => {
            timerRef.current = null;
            if (setIdx < sets.length - 1) {
              setSetIdx((i) => i + 1);
              setMatchedIds([]);
            } else {
              setDone(true);
              const totalPairsCount = sets.reduce((s, x) => s + x.pairs.length, 0);
              onFinish(
                Math.max(1, totalPairsCount - mistakesRef.current),
                totalPairsCount,
                totalPairsCount * 15
              );
            }
          }, 420);
        }
      } else {
        triggerHaptic([30, 35, 30]);
        mistakesRef.current += 1;
        setMistakes(mistakesRef.current);
        setWrongFlash(true);
        if (timerRef.current !== null) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => {
          timerRef.current = null;
          setWrongFlash(false);
          setSelLeft(null);
          setSelRight(null);
        }, 380);
      }
    },
    [activeSet.pairs.length, matchedIds, onFinish, setIdx, sets]
  );

  const totalPairs = sets.reduce((s, x) => s + x.pairs.length, 0);
  const donePairs = setIdx * 4 + matchedIds.length;

  const restart = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    mistakesRef.current = 0;
    setSeed((s) => s + 1);
    setSetIdx(0);
    setMatchedIds([]);
    setSelLeft(null);
    setSelRight(null);
    setWrongFlash(false);
    setMistakes(0);
    setDone(false);
  };

  if (done) {
    return (
      <RoundSummary
        title="Match-Pair Speed Grid"
        score={Math.max(1, totalPairs - mistakes)}
        total={totalPairs}
        xpEarned={totalPairs * 15}
        onReplay={restart}
        onHub={onBack}
      />
    );
  }

  return (
    <div className="space-y-4 max-w-xl mx-auto">
      <GameHud
        title="Match-Pair Speed Grid"
        current={donePairs}
        total={totalPairs}
        onBack={onBack}
      />

      <div className="rounded-3xl border-2 border-b-[5px] border-rose-200 dark:border-rose-800/80 bg-white dark:bg-[#15161F] p-4 flex items-center justify-between gap-2">
        <div>
          <p className="text-[10.5px] font-black uppercase tracking-wider text-rose-600 dark:text-rose-400">
            Set {setIdx + 1}/{sets.length} · {activeSet.subject}
          </p>
          <h2 className="text-base font-black text-zinc-900 dark:text-zinc-50">
            {activeSet.title}
          </h2>
        </div>
        <span className="px-2.5 py-1 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs font-black text-rose-700 dark:text-rose-300 tabular-nums">
          {matchedIds.length}/4 matched
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          {leftItems.map((pair) => {
            const matched = matchedIds.includes(pair.id);
            const selected = selLeft === pair.id;
            return (
              <button
                key={pair.id}
                type="button"
                disabled={matched || wrongFlash}
                onClick={() => {
                  setSelLeft(pair.id);
                  tryMatch(pair.id, selRight);
                }}
                className={`w-full rounded-2xl border-2 border-b-[4px] px-3 py-3 text-xs sm:text-sm font-black transition-all cursor-pointer disabled:cursor-default ${
                  matched
                    ? 'border-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600/60 line-through opacity-55'
                    : selected && wrongFlash
                    ? 'border-rose-500 bg-rose-500 text-white'
                    : selected
                    ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                    : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#191B26] text-zinc-800 dark:text-zinc-100 hover:border-sky-400'
                }`}
              >
                {matched && <Check className="w-3.5 h-3.5 inline mr-1" />}
                {pair.left}
              </button>
            );
          })}
        </div>

        <div className="space-y-2">
          {rightItems.map((pair) => {
            const matched = matchedIds.includes(pair.id);
            const selected = selRight === pair.id;
            return (
              <button
                key={pair.id}
                type="button"
                disabled={matched || wrongFlash}
                onClick={() => {
                  setSelRight(pair.id);
                  tryMatch(selLeft, pair.id);
                }}
                className={`w-full rounded-2xl border-2 border-b-[4px] px-3 py-3 text-xs sm:text-sm font-bold transition-all cursor-pointer disabled:cursor-default ${
                  matched
                    ? 'border-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600/60 line-through opacity-55'
                    : selected && wrongFlash
                    ? 'border-rose-500 bg-rose-500 text-white'
                    : selected
                    ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                    : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#191B26] text-zinc-800 dark:text-zinc-100 hover:border-sky-400'
                }`}
              >
                {pair.right}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * GAME 5: LOGIC GATE BULB CHALLENGE (Physics · Semiconductors)
 * ============================================================================ */
const GateSymbol: React.FC<{ gate: GateType }> = ({ gate }) => (
  <svg viewBox="0 0 110 70" className="w-28 h-16" aria-hidden="true">
    <rect
      x="14"
      y="12"
      width="74"
      height="46"
      rx="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      className="text-violet-600 dark:text-violet-400"
    />
    {(gate === 'NAND' || gate === 'NOR' || gate === 'NOT') && (
      <circle
        cx="94"
        cy="35"
        r="5.5"
        fill="var(--background, #fff)"
        stroke="currentColor"
        strokeWidth="2.8"
        className="text-violet-600 dark:text-violet-400"
      />
    )}
    <text
      x="51"
      y="40"
      textAnchor="middle"
      fontSize="14"
      fontWeight="900"
      className="fill-zinc-900 dark:fill-zinc-100"
    >
      {gate}
    </text>
  </svg>
);

const LogicGateGame: React.FC<{
  onBack: () => void;
  onFinish: (score: number, total: number, xp: number) => void;
}> = ({ onBack, onFinish }) => {
  const [idx, setIdx] = useState(0);
  const [a, setA] = useState<0 | 1>(LOGIC_GATE_LEVELS[0].initialA);
  const [b, setB] = useState<0 | 1>(LOGIC_GATE_LEVELS[0].initialB);
  const [solvedCount, setSolvedCount] = useState(0);
  const [done, setDone] = useState(false);

  const lvl = LOGIC_GATE_LEVELS[idx];
  const out = evalLogicGate(lvl.gate, a, b);
  const matched = out === lvl.target;

  useEffect(() => {
    setA(LOGIC_GATE_LEVELS[idx].initialA);
    setB(LOGIC_GATE_LEVELS[idx].initialB);
  }, [idx]);

  useEffect(() => {
    if (matched) triggerHaptic(20);
  }, [matched]);

  const next = () => {
    const newSolved = solvedCount + 1;
    setSolvedCount(newSolved);
    if (idx >= LOGIC_GATE_LEVELS.length - 1) {
      setDone(true);
      onFinish(newSolved, LOGIC_GATE_LEVELS.length, newSolved * 25);
    } else {
      setIdx((i) => i + 1);
    }
  };

  const restart = () => {
    setIdx(0);
    setSolvedCount(0);
    setDone(false);
  };

  if (done) {
    return (
      <RoundSummary
        title="Logic Gate Bulb"
        score={solvedCount}
        total={LOGIC_GATE_LEVELS.length}
        xpEarned={solvedCount * 25}
        onReplay={restart}
        onHub={onBack}
      />
    );
  }

  return (
    <div className="space-y-4 max-w-xl mx-auto">
      <GameHud
        title="Logic Gate Bulb"
        current={idx + (matched ? 1 : 0)}
        total={LOGIC_GATE_LEVELS.length}
        onBack={onBack}
      />

      <div className="rounded-3xl border-2 border-b-[5px] border-violet-200 dark:border-violet-800/80 bg-white dark:bg-[#15161F] p-5 space-y-4">
        <div className="text-center">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-violet-100 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 text-[10.5px] font-black uppercase tracking-wider">
            Circuit {idx + 1}/{LOGIC_GATE_LEVELS.length} · {lvl.gate} Gate
          </span>
          <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-50 mt-1">
            {lvl.prompt}
          </h2>
        </div>

        {/* Interactive Circuit Row */}
        <div className="flex items-center justify-between gap-2 sm:gap-4 py-2">
          {/* Input Switches */}
          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => setA((v) => (v === 1 ? 0 : 1))}
              className={`px-3.5 py-2 rounded-2xl border-2 border-b-[4px] text-xs sm:text-sm font-black tabular-nums cursor-pointer active:translate-y-[1px] transition-all ${
                a === 1
                  ? 'border-emerald-600 bg-emerald-500 text-white'
                  : 'border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              A = {a}
            </button>
            {lvl.gate !== 'NOT' && (
              <button
                type="button"
                onClick={() => setB((v) => (v === 1 ? 0 : 1))}
                className={`px-3.5 py-2 rounded-2xl border-2 border-b-[4px] text-xs sm:text-sm font-black tabular-nums cursor-pointer active:translate-y-[1px] transition-all ${
                  b === 1
                    ? 'border-emerald-600 bg-emerald-500 text-white'
                    : 'border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300'
                }`}
              >
                B = {b}
              </button>
            )}
          </div>

          <GateSymbol gate={lvl.gate} />

          {/* Glowing Bulb Output */}
          <div className="flex flex-col items-center gap-1 shrink-0">
            <div
              className={`w-14 h-14 rounded-full border-2 flex items-center justify-center font-black text-base transition-all ${
                out === 1
                  ? 'bg-amber-300 border-amber-500 text-amber-950 shadow-[0_0_24px_rgba(251,191,36,0.75)]'
                  : 'bg-zinc-200 dark:bg-zinc-800 border-zinc-300 dark:border-zinc-700 text-zinc-500'
              }`}
            >
              {out}
            </div>
            <span className="text-[10.5px] font-black uppercase text-zinc-500 dark:text-zinc-400">
              {out === 1 ? 'ON' : 'OFF'}
            </span>
          </div>
        </div>

        <p className="text-center text-xs font-semibold text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-900/60 rounded-xl px-3 py-2 border border-zinc-200/80 dark:border-zinc-800">
          {lvl.rule}
        </p>
      </div>

      {matched && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border-2 border-b-[4px] border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 p-3.5 flex items-center justify-between gap-3"
        >
          <p className="text-xs sm:text-sm font-black text-emerald-700 dark:text-emerald-300">
            ✓ Target achieved! Output = {out}
          </p>
          <button
            type="button"
            onClick={next}
            className="px-4 py-2 rounded-xl border-2 border-b-[3px] border-emerald-700 bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-black inline-flex items-center gap-1 cursor-pointer"
          >
            <span>{idx === LOGIC_GATE_LEVELS.length - 1 ? 'Finish' : 'Next'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}
    </div>
  );
};

/* ============================================================================
 * MAIN NEO GAMES HUB
 * ============================================================================ */
interface NeoGamesViewProps {
  onNotify?: (msg: string) => void;
}

export const NeoGamesView: React.FC<NeoGamesViewProps> = ({ onNotify }) => {
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const [prog, setProg] = useState<NeoGamesProgress>(() => loadProgress());

  const handleFinish = useCallback(
    (gameId: GameId, score: number, total: number, xpEarned: number) => {
      setProg((prev) => {
        const pct = total > 0 ? Math.round((score / total) * 100) : 0;
        const next: NeoGamesProgress = {
          xp: prev.xp + xpEarned,
          played: prev.played + 1,
          best: {
            ...prev.best,
            [gameId]: Math.max(prev.best[gameId] ?? 0, pct),
          },
        };
        saveProgress(next);
        return next;
      });
      onNotify?.(`+${xpEarned} XP earned in Neo Games!`);
    },
    [onNotify]
  );

  if (activeGame === 'balloon') {
    return <BalloonBlastGame onBack={() => setActiveGame(null)} onFinish={(s, t, xp) => handleFinish('balloon', s, t, xp)} />;
  }
  if (activeGame === 'boat') {
    return <BoatDashGame onBack={() => setActiveGame(null)} onFinish={(s, t, xp) => handleFinish('boat', s, t, xp)} />;
  }
  if (activeGame === 'reagent') {
    return <ReagentBuilderGame onBack={() => setActiveGame(null)} onFinish={(s, t, xp) => handleFinish('reagent', s, t, xp)} />;
  }
  if (activeGame === 'trend') {
    return <TrendBattleGame onBack={() => setActiveGame(null)} onFinish={(s, t, xp) => handleFinish('trend', s, t, xp)} />;
  }
  if (activeGame === 'phase') {
    return <PhaseSorterGame onBack={() => setActiveGame(null)} onFinish={(s, t, xp) => handleFinish('phase', s, t, xp)} />;
  }
  if (activeGame === 'match') {
    return <MatchPairGame onBack={() => setActiveGame(null)} onFinish={(s, t, xp) => handleFinish('match', s, t, xp)} />;
  }
  if (activeGame === 'logic') {
    return <LogicGateGame onBack={() => setActiveGame(null)} onFinish={(s, t, xp) => handleFinish('logic', s, t, xp)} />;
  }

  return (
    <div className="space-y-5">
      {/* Playful Duolingo-style Hero */}
      <div className="relative overflow-hidden rounded-3xl border-2 border-b-[6px] border-amber-300 dark:border-amber-700/80 bg-gradient-to-br from-amber-100/80 via-white to-violet-50 dark:from-amber-950/35 dark:via-[#15161F] dark:to-violet-950/30 p-5 sm:p-6">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 -top-6 w-24 h-24 rounded-full border-4 border-dashed border-amber-300/60 dark:border-amber-700/40"
        />
        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500 border-b-[3px] border-amber-700 text-amber-950 text-[11px] font-black uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Neo Games · Topic Arcade</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
              Play &amp; Master NCERT
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-300 max-w-xl leading-snug">
              7 ultra-fast, motion-animated topic mini-games built for NEET — Balloon Shooter, River Boat Dash, Organic reactions, Inorganic exceptions, Cell Cycle, NCERT matches &amp; Logic Gates.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="px-3.5 py-2 rounded-2xl border-2 border-b-[4px] border-amber-300 dark:border-amber-700 bg-white dark:bg-[#191B26] text-center min-w-[74px]">
              <div className="text-lg font-black tabular-nums text-amber-600 dark:text-amber-300">
                {prog.xp}
              </div>
              <div className="text-[10px] font-black uppercase tracking-wider text-zinc-500">
                Total XP
              </div>
            </div>
            <div className="px-3.5 py-2 rounded-2xl border-2 border-b-[4px] border-violet-300 dark:border-violet-700 bg-white dark:bg-[#191B26] text-center min-w-[70px]">
              <div className="text-lg font-black tabular-nums text-violet-600 dark:text-violet-300">
                {prog.played}
              </div>
              <div className="text-[10px] font-black uppercase tracking-wider text-zinc-500">
                Rounds
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5 Game Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {GAMES.map((g) => {
          const bestPct = prog.best[g.id];
          return (
            <motion.button
              key={g.id}
              type="button"
              whileTap={{ scale: 0.98, y: 2 }}
              transition={{ duration: 0.12 }}
              onClick={() => {
                triggerHaptic(12);
                setActiveGame(g.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`group text-left rounded-3xl border-2 border-b-[6px] bg-gradient-to-br p-4 transition-colors active:border-b-[3px] cursor-pointer flex flex-col justify-between gap-3 ${g.cardClass}`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className={`w-10 h-10 rounded-2xl border-2 border-b-[3px] flex items-center justify-center shrink-0 ${g.iconBg}`}>
                      {g.icon}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${g.badgeClass}`}>
                      {g.subject}
                    </span>
                  </div>
                  {bestPct !== undefined && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 text-[10px] font-black text-emerald-700 dark:text-emerald-300 tabular-nums">
                      Best {bestPct}%
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="text-base font-black text-zinc-900 dark:text-zinc-50 leading-snug">
                    {g.title}
                  </h2>
                  <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mt-0.5 leading-snug">
                    {g.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1 text-xs font-black">
                <span className="text-zinc-400 dark:text-zinc-500">{g.roundsLabel}</span>
                <span className="inline-flex items-center gap-1 text-violet-600 dark:text-violet-400 group-hover:translate-x-0.5 transition-transform">
                  <span>Play</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
