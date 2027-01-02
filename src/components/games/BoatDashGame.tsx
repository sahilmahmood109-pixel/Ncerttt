import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, RotateCcw, Trophy } from 'lucide-react';
import { BOAT_QUESTIONS, type FactSubject } from '../../data/neoGamesData';
import { SCALED_BOAT_QUESTIONS } from '../../data/neoGamesScaledData';
import { triggerHaptic } from '../../utils/haptics';

const FULL_BOAT_POOL = [...BOAT_QUESTIONS, ...SCALED_BOAT_QUESTIONS];
const BOAT_SESSION_LENGTH = 15;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const SUBJECT_BADGE: Record<FactSubject, string> = {
  Biology: 'bg-emerald-500 text-white',
  Chemistry: 'bg-amber-500 text-amber-950',
  Physics: 'bg-violet-600 text-white',
};

const WAVE_DURATION_MS = 7200; // smooth readable approach time per wave
const HIT_THRESHOLD = 0.80; // where the gates meet the boat

interface BoatDashGameProps {
  onBack: () => void;
  onFinish: (score: number, total: number, xp: number) => void;
}

export const BoatDashGame: React.FC<BoatDashGameProps> = ({ onBack, onFinish }) => {
  const [seed, setSeed] = useState(0);
  const deck = useMemo(() => shuffle(FULL_BOAT_POOL).slice(0, BOAT_SESSION_LENGTH), [seed]);

  const [idx, setIdx] = useState(0);
  const [lane, setLane] = useState<'left' | 'right'>('left');
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [done, setDone] = useState(false);

  // Wave motion state (0 = top of river, 1 = boat line)
  const [progress, setProgress] = useState(0);
  const [outcome, setOutcome] = useState<null | 'safe' | 'crash'>(null);

  const laneRef = useRef<'left' | 'right'>('left');
  const resolvedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number | null>(null);
  const progressRef = useRef(0);
  const nextTimerRef = useRef<number | null>(null);

  const currentQ = deck[idx] ?? deck[0];

  const steer = useCallback((target: 'left' | 'right') => {
    if (resolvedRef.current) return;
    laneRef.current = target;
    setLane(target);
    triggerHaptic(8);
  }, []);

  // Keyboard steering (Left/Right or A/D)
  useEffect(() => {
    if (done) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        steer('left');
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        steer('right');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [done, steer]);

  const clearTimers = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (nextTimerRef.current !== null) {
      window.clearTimeout(nextTimerRef.current);
      nextTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const advanceWave = useCallback(
    (finalScore: number, remainingHearts: number) => {
      if (remainingHearts <= 0 || idx >= deck.length - 1) {
        setDone(true);
        onFinish(finalScore, deck.length, finalScore * 20);
        return;
      }
      setIdx((i) => i + 1);
    },
    [deck.length, idx, onFinish]
  );

  // Continuous 60fps river gate approach loop
  useEffect(() => {
    if (done) return;
    resolvedRef.current = false;
    progressRef.current = 0;
    lastTsRef.current = null;
    setProgress(0);
    setOutcome(null);

    const step = (ts: number) => {
      if (lastTsRef.current === null) lastTsRef.current = ts;
      const dt = Math.min(64, ts - lastTsRef.current);
      lastTsRef.current = ts;

      // Speed up slightly every few rounds for excitement
      const speedBoost = 1 + Math.min(idx, 10) * 0.04;
      progressRef.current = Math.min(1, progressRef.current + (dt / WAVE_DURATION_MS) * speedBoost);
      setProgress(progressRef.current);

      if (!resolvedRef.current && progressRef.current >= HIT_THRESHOLD) {
        resolvedRef.current = true;
        const hitSafe = laneRef.current === currentQ.safeSide;
        let nextScore = score;
        let nextHearts = hearts;
        if (hitSafe) {
          triggerHaptic(22);
          nextScore = score + 1;
          setScore(nextScore);
          setStreak((st) => st + 1);
          setOutcome('safe');
        } else {
          triggerHaptic([40, 40, 40]);
          nextHearts = Math.max(0, hearts - 1);
          setHearts(nextHearts);
          setStreak(0);
          setOutcome('crash');
        }
        nextTimerRef.current = window.setTimeout(() => {
          nextTimerRef.current = null;
          advanceWave(nextScore, nextHearts);
        }, 1450);
        return;
      }

      if (!resolvedRef.current) {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, seed, done]);

  const restart = () => {
    clearTimers();
    setSeed((s) => s + 1);
    setIdx(0);
    setScore(0);
    setStreak(0);
    setHearts(3);
    setLane('left');
    laneRef.current = 'left';
    setDone(false);
    setOutcome(null);
    setProgress(0);
  };

  if (done) {
    const pct = deck.length > 0 ? Math.round((score / deck.length) * 100) : 0;
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="rounded-3xl border-2 border-b-[6px] border-cyan-300 dark:border-cyan-700/80 bg-white dark:bg-[#15161F] p-6 text-center space-y-4 max-w-md mx-auto"
      >
        <div className="w-14 h-14 mx-auto rounded-2xl bg-cyan-100 dark:bg-cyan-950/50 border-2 border-b-[4px] border-cyan-300 dark:border-cyan-700 flex items-center justify-center">
          <Trophy className="w-7 h-7 text-cyan-600 dark:text-cyan-300 stroke-[2.4]" />
        </div>
        <div>
          <p className="text-[11px] font-black uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
            River Boat Dash · Complete
          </p>
          <h2 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 mt-0.5 tabular-nums">
            {score} / {deck.length} ({pct}%)
          </h2>
          <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400 mt-1">
            +{score * 20} XP added to your Neo Games score
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={restart}
            className="px-4 py-2.5 rounded-2xl border-2 border-b-[4px] border-cyan-700 bg-cyan-500 hover:bg-cyan-400 text-white text-sm font-black inline-flex items-center gap-1.5 cursor-pointer active:translate-y-[2px] active:border-b-2"
          >
            <RotateCcw className="w-4 h-4 stroke-[2.5]" />
            <span>Sail Again</span>
          </button>
          <button
            type="button"
            onClick={onBack}
            className="px-4 py-2.5 rounded-2xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 hover:border-cyan-400 text-sm font-black cursor-pointer active:translate-y-[2px] active:border-b-2"
          >
            All Games
          </button>
        </div>
      </motion.div>
    );
  }

  const gateTopPct = 10 + progress * 64; // glides smoothly from 10% to 74%
  const pct = Math.round(((idx + progress) / deck.length) * 100);

  return (
    <div className="space-y-3 max-w-xl mx-auto">
      {/* Top HUD */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#191B26] text-xs font-black text-zinc-700 dark:text-zinc-200 hover:border-cyan-400 cursor-pointer active:translate-y-[1px] active:border-b-2"
        >
          <ArrowLeft className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Games</span>
        </button>
        <span className="text-xs sm:text-sm font-black text-zinc-800 dark:text-zinc-100">
          Wave {idx + 1} / {deck.length}
        </span>
        <div className="flex items-center gap-1.5 shrink-0 text-xs font-black tabular-nums">
          <span title="Streak">🔥{streak}</span>
          <span aria-label={`${hearts} hearts`}>
            {'❤️'.repeat(hearts)}
            {'🤍'.repeat(Math.max(0, 3 - hearts))}
          </span>
        </div>
      </div>

      <div className="h-2.5 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800 p-0.5 overflow-hidden">
        <div
          className="h-full rounded-full bg-cyan-500 transition-[width] duration-150"
          style={{ width: `${Math.max(4, pct)}%` }}
        />
      </div>

      {/* QUESTION HUD ABOVE RIVER */}
      <div className="rounded-2xl border-2 border-b-[4px] border-cyan-300 dark:border-cyan-800 bg-white dark:bg-[#15161F] px-3.5 py-2.5 flex items-center gap-2.5">
        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider shrink-0 ${SUBJECT_BADGE[currentQ.subject]}`}>
          {currentQ.subject}
        </span>
        <p className="text-xs sm:text-sm font-black text-zinc-900 dark:text-zinc-50 leading-snug">
          {currentQ.question}
        </p>
      </div>

      {/* ANIMATED RIVER STAGE */}
      <div className="relative h-[360px] sm:h-[390px] rounded-3xl border-2 border-b-[6px] border-cyan-500 dark:border-cyan-800 overflow-hidden bg-gradient-to-b from-sky-500 via-cyan-500 to-blue-600 dark:from-[#0A304A] dark:via-[#0E4A6B] dark:to-[#0C3557] select-none touch-manipulation">
        {/* Tap halves to steer */}
        <button
          type="button"
          aria-label="Steer boat left"
          onClick={() => steer('left')}
          className="absolute inset-y-0 left-0 w-1/2 z-10 cursor-pointer focus:outline-none"
        />
        <button
          type="button"
          aria-label="Steer boat right"
          onClick={() => steer('right')}
          className="absolute inset-y-0 right-0 w-1/2 z-10 cursor-pointer focus:outline-none"
        />

        {/* Animated scrolling grassy riverbanks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-6 sm:w-8 bg-emerald-500 dark:bg-emerald-900 border-r-4 border-amber-200/80 dark:border-emerald-700 overflow-hidden">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.span
              key={`lt-${i}`}
              aria-hidden="true"
              className="absolute left-1 w-4 h-4 rounded-full bg-emerald-300 dark:bg-emerald-700 border border-emerald-700/40"
              initial={{ y: i * 90 - 40 }}
              animate={{ y: [i * 90 - 40, i * 90 + 360] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
            />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-6 sm:w-8 bg-emerald-500 dark:bg-emerald-900 border-l-4 border-amber-200/80 dark:border-emerald-700 overflow-hidden">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.span
              key={`rt-${i}`}
              aria-hidden="true"
              className="absolute right-1 w-4 h-4 rounded-full bg-emerald-300 dark:bg-emerald-700 border border-emerald-700/40"
              initial={{ y: i * 90 - 20 }}
              animate={{ y: [i * 90 - 20, i * 90 + 380] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
            />
          ))}
        </div>

        {/* Center dashed buoy line */}
        <div className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 overflow-hidden">
          <motion.div
            animate={{ y: [0, 48] }}
            transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}
            className="w-full h-[140%] -mt-12"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to bottom, rgba(255,255,255,0.55) 0 18px, transparent 18px 48px)',
            }}
          />
        </div>

        {/* Animated scrolling water ripples */}
        {[0, 1, 2, 3, 4, 5].map((r) => (
          <motion.div
            key={`rip-${r}`}
            aria-hidden="true"
            className="pointer-events-none absolute h-1.5 rounded-full bg-white/30"
            style={{
              left: r % 2 === 0 ? '18%' : '62%',
              width: r % 3 === 0 ? '54px' : '38px',
            }}
            initial={{ y: -20 }}
            animate={{ y: 420 }}
            transition={{
              duration: 1.9 + (r % 3) * 0.35,
              repeat: Infinity,
              delay: r * 0.32,
              ease: 'linear',
            }}
          />
        ))}

        {/* MOVING OPTION GATES */}
        <div
          className="pointer-events-none absolute left-8 right-8 sm:left-10 sm:right-10 grid grid-cols-2 gap-3 sm:gap-5 z-20 will-change-transform"
          style={{ top: `${gateTopPct}%`, transform: 'translateY(-50%)' }}
        >
          {(['left', 'right'] as const).map((side) => {
            const label = side === 'left' ? currentQ.left : currentQ.right;
            const isTarget = lane === side;
            const isSafe = currentQ.safeSide === side;
            const showSafe = outcome !== null && isSafe;
            const showCrash = outcome === 'crash' && isTarget && !isSafe;

            return (
              <div
                key={side}
                className={`rounded-2xl border-2 border-b-[5px] px-2.5 py-2.5 text-center shadow-lg transition-colors ${
                  showSafe
                    ? 'bg-emerald-500 border-emerald-800 text-white ring-4 ring-emerald-200/80'
                    : showCrash
                    ? 'bg-rose-500 border-rose-800 text-white'
                    : isTarget
                    ? 'bg-white border-amber-500 text-zinc-900 ring-2 ring-amber-300/80'
                    : 'bg-white/90 border-sky-700/30 text-zinc-800'
                }`}
              >
                <span className="block text-[9px] font-black uppercase tracking-wider opacity-60">
                  {side === 'left' ? '◀ Left' : 'Right ▶'}
                </span>
                <span className="block text-xs sm:text-sm font-black leading-tight mt-0.5 break-words">
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        {/* ANIMATED BOAT + WAKE */}
        <motion.div
          animate={{
            left: lane === 'left' ? '29%' : '71%',
            rotate:
              outcome === 'crash'
                ? [0, -16, 16, -8, 0]
                : lane === 'left'
                ? [-4, -1, -4]
                : [4, 1, 4],
            scale: outcome === 'safe' ? [1, 1.12, 1] : 1,
          }}
          transition={
            outcome === 'crash'
              ? { duration: 0.45 }
              : {
                  left: { type: 'spring', stiffness: 320, damping: 24 },
                  rotate: { duration: 1.4, repeat: Infinity, ease: 'easeInOut' },
                }
          }
          className="pointer-events-none absolute bottom-5 -translate-x-1/2 z-20 will-change-transform flex flex-col items-center"
        >
          {/* Boat SVG */}
          <svg viewBox="0 0 60 76" className="w-12 h-16 sm:w-14 sm:h-[72px] drop-shadow-[0_8px_12px_rgba(0,0,0,0.3)]" fill="none">
            {/* Hull */}
            <path
              d="M30 4 C46 18, 52 38, 49 62 Q48 68 42 68 H18 Q12 68 11 62 C8 38, 14 18, 30 4 Z"
              fill={outcome === 'crash' ? '#F43F5E' : '#F59E0B'}
              stroke={outcome === 'crash' ? '#9F1239' : '#92400E'}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Deck */}
            <path
              d="M30 14 C40 25, 43 40, 41 58 H19 C17 40, 20 25, 30 14 Z"
              fill="#FEF3C7"
            />
            {/* Windshield */}
            <path d="M21 31 Q30 22 39 31 L37 37 Q30 31 23 37 Z" fill="#0284C7" stroke="#0C4A6E" strokeWidth="1.5" />
            {/* Captain dot */}
            <circle cx="30" cy="46" r="5" fill="#1E293B" />
            <circle cx="30" cy="46" r="2.2" fill="#38BDF8" />
          </svg>
          {/* Live foam wake */}
          <motion.div
            aria-hidden="true"
            animate={{ scaleY: [0.85, 1.25, 0.85], opacity: [0.75, 0.4, 0.75] }}
            transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }}
            className="flex gap-2 -mt-1.5"
          >
            <span className="w-2 h-6 rounded-full bg-white/75 -rotate-12" />
            <span className="w-1.5 h-4 rounded-full bg-white/55" />
            <span className="w-2 h-6 rounded-full bg-white/75 rotate-12" />
          </motion.div>
        </motion.div>

        {/* Outcome Overlay Banner */}
        <AnimatePresence>
          {outcome !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`pointer-events-none absolute inset-x-4 bottom-24 z-30 rounded-2xl border-2 px-3.5 py-2 text-center shadow-xl ${
                outcome === 'safe'
                  ? 'bg-emerald-500 border-emerald-800 text-white'
                  : 'bg-rose-500 border-rose-800 text-white'
              }`}
            >
              <p className="text-xs font-black">
                {outcome === 'safe' ? '⛵ Safe Passage! +20 XP' : '🌊 Splash! Wrong Channel'}
              </p>
              <p className="text-[11px] font-bold opacity-95 mt-0.5 leading-snug">
                {currentQ.note}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* BIG TACTILE STEERING BUTTONS */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => steer('left')}
          className={`py-3 rounded-2xl border-2 border-b-[5px] text-sm font-black inline-flex items-center justify-center gap-1.5 cursor-pointer active:translate-y-[2px] active:border-b-2 transition-colors ${
            lane === 'left'
              ? 'bg-amber-400 border-amber-600 text-amber-950'
              : 'bg-white dark:bg-[#191B26] border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-100'
          }`}
        >
          <ArrowLeft className="w-4 h-4 stroke-[2.6]" />
          <span>Steer Left</span>
        </button>
        <button
          type="button"
          onClick={() => steer('right')}
          className={`py-3 rounded-2xl border-2 border-b-[5px] text-sm font-black inline-flex items-center justify-center gap-1.5 cursor-pointer active:translate-y-[2px] active:border-b-2 transition-colors ${
            lane === 'right'
              ? 'bg-amber-400 border-amber-600 text-amber-950'
              : 'bg-white dark:bg-[#191B26] border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-100'
          }`}
        >
          <span>Steer Right</span>
          <ArrowRight className="w-4 h-4 stroke-[2.6]" />
        </button>
      </div>
    </div>
  );
};
