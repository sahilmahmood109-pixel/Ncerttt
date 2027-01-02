import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, RotateCcw, Trophy } from 'lucide-react';
import {
  BALLOON_QUESTIONS,
  SUBJECT_TIMER_SECONDS,
  type FactSubject,
} from '../../data/neoGamesData';
import { SCALED_BALLOON_QUESTIONS } from '../../data/neoGamesScaledData';
import { triggerHaptic } from '../../utils/haptics';

const FULL_BALLOON_POOL = [...BALLOON_QUESTIONS, ...SCALED_BALLOON_QUESTIONS];
const SESSION_LENGTH = 15;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const BALLOON_THEMES = [
  { fill: '#FB7185', highlight: '#FFE4E6', border: '#E11D48', string: '#9F1239' }, // rose
  { fill: '#38BDF8', highlight: '#E0F2FE', border: '#0284C7', string: '#075985' }, // sky
  { fill: '#FBBF24', highlight: '#FEF3C7', border: '#D97706', string: '#92400E' }, // amber
  { fill: '#A78BFA', highlight: '#EDE9FE', border: '#7C3AED', string: '#5B21B6' }, // violet
];

const SUBJECT_BADGE: Record<FactSubject, string> = {
  Biology: 'bg-emerald-500 text-white',
  Chemistry: 'bg-amber-500 text-amber-950',
  Physics: 'bg-violet-600 text-white',
};

const COLUMN_X_PCT = [13, 37.5, 62.5, 87];
const FLOAT_OFFSETS = [
  { y: [0, -14, 0, -6, 0], x: [0, 5, 0, -4, 0], dur: 3.8 },
  { y: [-8, 8, -10, 4, -8], x: [0, -5, 0, 5, 0], dur: 4.4 },
  { y: [2, -16, -2, -10, 2], x: [0, 4, 0, -5, 0], dur: 4.1 },
  { y: [-12, 6, -6, 2, -12], x: [0, -4, 0, 4, 0], dur: 3.6 },
];

const BURST_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

interface BalloonBlastGameProps {
  onBack: () => void;
  onFinish: (score: number, total: number, xp: number) => void;
}

export const BalloonBlastGame: React.FC<BalloonBlastGameProps> = ({ onBack, onFinish }) => {
  const [filter, setFilter] = useState<'All' | FactSubject>('All');
  const [seed, setSeed] = useState(0);

  const deck = useMemo(() => {
    const base =
      filter === 'All'
        ? FULL_BALLOON_POOL
        : FULL_BALLOON_POOL.filter((q) => q.subject === filter);
    return shuffle(base).slice(0, SESSION_LENGTH);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, seed]);

  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [done, setDone] = useState(false);

  const currentQ = deck[idx] ?? deck[0];
  const maxTime = SUBJECT_TIMER_SECONDS[currentQ.subject];

  const [timeLeft, setTimeLeft] = useState(maxTime);
  const [picked, setPicked] = useState<string | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [shotIdx, setShotIdx] = useState<number | null>(null);
  const [burstIdx, setBurstIdx] = useState<number | null>(null);
  const [xpPop, setXpPop] = useState(false);

  const burstTimerRef = useRef<number | null>(null);

  const shuffledOptions = useMemo(() => shuffle(currentQ.options), [currentQ]);

  const resetTimers = useCallback(() => {
    if (burstTimerRef.current !== null) {
      window.clearTimeout(burstTimerRef.current);
      burstTimerRef.current = null;
    }
  }, []);

  useEffect(() => resetTimers, [resetTimers]);

  // Reset per-question countdown when index/filter/seed changes
  useEffect(() => {
    setTimeLeft(SUBJECT_TIMER_SECONDS[currentQ.subject]);
    setPicked(null);
    setTimedOut(false);
    setShotIdx(null);
    setBurstIdx(null);
    setXpPop(false);
  }, [currentQ]);

  // Smooth 1s countdown timer
  useEffect(() => {
    if (done || picked !== null || timedOut) return;
    if (timeLeft <= 0) {
      setTimedOut(true);
      setStreak(0);
      setHearts((h) => Math.max(0, h - 1));
      triggerHaptic([40, 40, 40]);
      return;
    }
    const id = window.setInterval(() => {
      setTimeLeft((t) => Math.max(0, t - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [done, picked, timedOut, timeLeft]);

  const handleShoot = (opt: string, colIdx: number) => {
    if (picked !== null || timedOut || done) return;
    setShotIdx(colIdx);
    const isCorrect = opt === currentQ.answer;

    resetTimers();
    burstTimerRef.current = window.setTimeout(() => {
      setBurstIdx(colIdx);
      setPicked(opt);
      if (isCorrect) {
        triggerHaptic(22);
        setScore((s) => s + 1);
        setStreak((st) => st + 1);
        setXpPop(true);
      } else {
        triggerHaptic([35, 35, 35]);
        setStreak(0);
        setHearts((h) => Math.max(0, h - 1));
      }
      burstTimerRef.current = null;
    }, 200);
  };

  const handleNext = () => {
    const outOfHearts = hearts <= 0;
    const isLast = idx >= deck.length - 1;
    if (outOfHearts || isLast) {
      setDone(true);
      onFinish(score, deck.length, score * 20);
      return;
    }
    setIdx((i) => i + 1);
  };

  const restart = (newFilter?: 'All' | FactSubject) => {
    resetTimers();
    if (newFilter) setFilter(newFilter);
    setSeed((s) => s + 1);
    setIdx(0);
    setScore(0);
    setStreak(0);
    setHearts(3);
    setDone(false);
    setPicked(null);
    setTimedOut(false);
    setShotIdx(null);
    setBurstIdx(null);
    setXpPop(false);
  };

  if (done) {
    const pct = deck.length > 0 ? Math.round((score / deck.length) * 100) : 0;
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="rounded-3xl border-2 border-b-[6px] border-sky-300 dark:border-sky-700/80 bg-white dark:bg-[#15161F] p-6 text-center space-y-4 max-w-md mx-auto"
      >
        <div className="w-14 h-14 mx-auto rounded-2xl bg-sky-100 dark:bg-sky-950/50 border-2 border-b-[4px] border-sky-300 dark:border-sky-700 flex items-center justify-center">
          <Trophy className="w-7 h-7 text-sky-600 dark:text-sky-300 stroke-[2.4]" />
        </div>
        <div>
          <p className="text-[11px] font-black uppercase tracking-wider text-sky-600 dark:text-sky-400">
            Balloon Shooter · Complete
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
            onClick={() => restart()}
            className="px-4 py-2.5 rounded-2xl border-2 border-b-[4px] border-sky-700 bg-sky-500 hover:bg-sky-400 text-white text-sm font-black inline-flex items-center gap-1.5 cursor-pointer active:translate-y-[2px] active:border-b-2"
          >
            <RotateCcw className="w-4 h-4 stroke-[2.5]" />
            <span>Play Again</span>
          </button>
          <button
            type="button"
            onClick={onBack}
            className="px-4 py-2.5 rounded-2xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 hover:border-sky-400 text-sm font-black cursor-pointer active:translate-y-[2px] active:border-b-2"
          >
            All Games
          </button>
        </div>
      </motion.div>
    );
  }

  const timePct = Math.max(0, Math.min(100, (timeLeft / maxTime) * 100));
  const timerUrgent = timeLeft <= 5;
  const timerWarn = timeLeft <= 10 && !timerUrgent;
  const answered = picked !== null || timedOut;
  const isRightPick = picked === currentQ.answer;

  return (
    <div className="space-y-3 max-w-2xl mx-auto">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#191B26] text-xs font-black text-zinc-700 dark:text-zinc-200 hover:border-sky-400 cursor-pointer active:translate-y-[1px] active:border-b-2"
        >
          <ArrowLeft className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Games</span>
        </button>

        {/* Subject filter pills */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {(['All', 'Biology', 'Chemistry', 'Physics'] as const).map((tab) => {
            const active = filter === tab;
            const label =
              tab === 'All'
                ? 'Mix'
                : tab === 'Biology'
                ? 'Bio 30s'
                : tab === 'Chemistry'
                ? 'Chem 45s'
                : 'Phy 60s';
            return (
              <button
                key={tab}
                type="button"
                onClick={() => restart(tab)}
                className={`px-2 py-1 rounded-full text-[10px] font-black whitespace-nowrap cursor-pointer transition-colors border ${
                  active
                    ? 'bg-sky-500 text-white border-sky-600'
                    : 'bg-white dark:bg-[#191B26] text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-sky-300'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 shrink-0 text-xs font-black tabular-nums">
          <span title="Streak">🔥{streak}</span>
          <span aria-label={`${hearts} hearts`}>
            {'❤️'.repeat(hearts)}
            {'🤍'.repeat(Math.max(0, 3 - hearts))}
          </span>
        </div>
      </div>

      {/* Timer Bar + Progress */}
      <div className="flex items-center gap-2.5">
        <span
          className={`px-2.5 py-0.5 rounded-full text-[11px] font-black tabular-nums shrink-0 border ${
            timerUrgent
              ? 'bg-rose-500 text-white border-rose-700 animate-pulse'
              : timerWarn
              ? 'bg-amber-400 text-amber-950 border-amber-600'
              : 'bg-sky-500 text-white border-sky-700'
          }`}
        >
          ⏱ {timeLeft}s
        </span>
        <div className="flex-1 h-3 rounded-full bg-zinc-200/80 dark:bg-zinc-800 p-0.5 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ease-linear ${
              timerUrgent
                ? 'bg-rose-500'
                : timerWarn
                ? 'bg-amber-500'
                : 'bg-emerald-500'
            }`}
            style={{ width: `${timePct}%` }}
          >
            <span className="block h-1 w-full bg-white/35 rounded-full" />
          </div>
        </div>
        <span className="text-[11px] font-black text-zinc-500 dark:text-zinc-400 tabular-nums shrink-0">
          {idx + 1}/{deck.length}
        </span>
      </div>

      {/* FLOATING SKY ARENA */}
      <div className="relative h-[300px] sm:h-[330px] rounded-3xl border-2 border-b-[6px] border-sky-300 dark:border-sky-800 overflow-hidden bg-gradient-to-b from-sky-300 via-sky-200 to-emerald-100 dark:from-[#0C1D3A] dark:via-[#122B52] dark:to-[#123338] select-none">
        {/* Sun */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.07, 1] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-5 top-4 w-12 h-12 rounded-full bg-amber-300/90 shadow-[0_0_28px_rgba(251,191,36,0.75)] dark:bg-amber-200/75"
        />

        {/* Drifting clouds */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 100 36"
          className="absolute top-6 left-0 w-24 h-9 opacity-80 dark:opacity-20 pointer-events-none"
          animate={{ x: [-80, 560] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        >
          <path d="M18 30h64a12 12 0 0 0 2-23.8A16 16 0 0 0 53 4a14 14 0 0 0-26 6 10 10 0 0 0-9 20Z" fill="#FFFFFF" />
        </motion.svg>
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 100 36"
          className="absolute top-20 left-0 w-20 h-7 opacity-65 dark:opacity-15 pointer-events-none"
          animate={{ x: [560, -100] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        >
          <path d="M18 30h64a12 12 0 0 0 2-23.8A16 16 0 0 0 53 4a14 14 0 0 0-26 6 10 10 0 0 0-9 20Z" fill="#FFFFFF" />
        </motion.svg>

        {/* Rolling grass hills at bottom */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 60"
          preserveAspectRatio="none"
          className="absolute bottom-0 inset-x-0 w-full h-11 pointer-events-none"
        >
          <path d="M0 32 Q150 2 300 30 T600 22 L600 60 L0 60 Z" fill="#4ADE80" fillOpacity="0.45" />
          <path d="M0 44 Q180 18 360 44 T600 38 L600 60 L0 60 Z" fill="#10B981" fillOpacity="0.55" />
        </svg>

        {/* 4 Floating Balloons */}
        <div className="absolute inset-x-1 sm:inset-x-3 top-6 bottom-14 grid grid-cols-4 gap-1.5 sm:gap-2.5 items-center">
          {shuffledOptions.map((opt, colIdx) => {
            const theme = BALLOON_THEMES[colIdx % BALLOON_THEMES.length];
            const drift = FLOAT_OFFSETS[colIdx % FLOAT_OFFSETS.length];
            const isAnswer = opt === currentQ.answer;
            const isBurst = burstIdx === colIdx;
            const isSelected = picked === opt;
            const revealCorrect = answered && isAnswer;
            const dimmed = answered && !isAnswer && !isSelected;

            const fillColor = revealCorrect
              ? '#10B981'
              : isSelected && !isAnswer
              ? '#94A3B8'
              : theme.fill;
            const borderColor = revealCorrect
              ? '#047857'
              : isSelected && !isAnswer
              ? '#475569'
              : theme.border;

            return (
              <div key={`${currentQ.id}-${colIdx}`} className="relative h-full flex items-center justify-center">
                {/* Pop Burst Particles */}
                <AnimatePresence>
                  {isBurst && (
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-20">
                      {BURST_ANGLES.map((deg) => {
                        const rad = (deg * Math.PI) / 180;
                        return (
                          <motion.span
                            key={deg}
                            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                            animate={{
                              x: Math.cos(rad) * 44,
                              y: Math.sin(rad) * 44,
                              scale: 0,
                              opacity: 0,
                            }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.42, ease: 'easeOut' }}
                            className="absolute w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: isAnswer ? '#10B981' : theme.fill }}
                          />
                        );
                      })}
                    </div>
                  )}
                </AnimatePresence>

                <motion.button
                  type="button"
                  disabled={answered || shotIdx !== null}
                  onClick={() => handleShoot(opt, colIdx)}
                  animate={
                    isBurst && isSelected && !isAnswer
                      ? { scale: [1, 1.15, 0.7], opacity: [1, 1, 0.55] }
                      : isBurst && isAnswer
                      ? { scale: [1, 1.25, 0], opacity: [1, 1, 0] }
                      : answered
                      ? { y: 0, x: 0, opacity: dimmed ? 0.35 : 1 }
                      : { y: drift.y, x: drift.x }
                  }
                  transition={
                    isBurst
                      ? { duration: 0.3 }
                      : answered
                      ? { duration: 0.25 }
                      : {
                          duration: drift.dur,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                  }
                  whileHover={!answered ? { scale: 1.07 } : undefined}
                  whileTap={!answered ? { scale: 0.94 } : undefined}
                  className="group relative flex flex-col items-center cursor-pointer focus:outline-none disabled:cursor-default will-change-transform"
                  aria-label={`Shoot balloon: ${opt}`}
                >
                  {/* Balloon Body */}
                  <div
                    className={`relative w-[78px] h-[94px] sm:w-[116px] sm:h-[126px] rounded-[50%_50%_47%_47%/44%_44%_56%_56%] border-[3px] border-b-[5px] shadow-[0_12px_22px_rgba(15,23,42,0.18)] flex items-center justify-center px-1.5 sm:px-2.5 text-center transition-shadow ${
                      revealCorrect ? 'ring-4 ring-emerald-300/80' : ''
                    }`}
                    style={{ backgroundColor: fillColor, borderColor }}
                  >
                    {/* Specular highlight */}
                    <span
                      aria-hidden="true"
                      className="absolute top-3 left-3 w-3.5 h-6 sm:w-4 sm:h-7 rounded-full -rotate-18 bg-white/45 pointer-events-none"
                    />
                    <span className="relative z-10 text-[10.5px] sm:text-xs font-black leading-tight text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] break-words">
                      {opt}
                    </span>
                  </div>
                  {/* Knot */}
                  <span
                    className="w-2.5 h-2 -mt-0.5 rotate-45 rounded-[1px]"
                    style={{ backgroundColor: borderColor }}
                  />
                  {/* Wavy String */}
                  <svg viewBox="0 0 12 42" className="w-3 h-10 -mt-0.5 pointer-events-none" fill="none">
                    <path
                      d="M6 0 C 1 11, 11 22, 6 33 C 4 38, 7 40, 6 42"
                      stroke={theme.string}
                      strokeOpacity="0.65"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </motion.button>
              </div>
            );
          })}
        </div>

        {/* Shooting Dart Animation */}
        <AnimatePresence>
          {shotIdx !== null && burstIdx === null && (
            <motion.div
              key={`dart-${shotIdx}`}
              initial={{ left: '50%', bottom: 26, opacity: 1, scale: 1 }}
              animate={{
                left: `${COLUMN_X_PCT[shotIdx]}%`,
                bottom: '56%',
                opacity: 1,
                scale: 0.9,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="pointer-events-none absolute -translate-x-1/2 z-30"
            >
              <svg viewBox="0 0 20 36" className="w-4 h-7 drop-shadow" fill="none">
                <path d="M10 0 L17 12 H12.5 V34 H7.5 V12 H3 Z" fill="#F97316" stroke="#9A3412" strokeWidth="1.5" />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating +20 XP popup */}
        <AnimatePresence>
          {xpPop && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.8 }}
              animate={{ opacity: 1, y: -32, scale: 1.05 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55 }}
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-1/2 px-3 py-1 rounded-full bg-emerald-500 border-2 border-emerald-700 text-white text-sm font-black shadow-lg z-30"
            >
              +20 XP 🎯
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Center Launcher */}
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
          <div className="w-10 h-6 rounded-t-full bg-zinc-800 dark:bg-zinc-200 border-2 border-zinc-950 dark:border-zinc-50 flex items-center justify-center shadow">
            <span className="text-[11px]">🎯</span>
          </div>
          <span className="text-[9px] font-black uppercase tracking-wider text-emerald-950 dark:text-emerald-100 bg-white/75 dark:bg-black/45 px-2 rounded-full -mt-0.5">
            Tap balloon to shoot
          </span>
        </div>
      </div>

      {/* QUESTION CARD (Kept at bottom as requested) */}
      <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] p-4 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${SUBJECT_BADGE[currentQ.subject]}`}>
              {currentQ.subject}
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
              {currentQ.category}
            </span>
          </div>
          <span className="text-[11px] font-black text-zinc-400">
            Timer: {maxTime}s
          </span>
        </div>

        <h2 className="text-sm sm:text-base font-black text-zinc-900 dark:text-zinc-50 leading-snug">
          {currentQ.question}
        </h2>

        {/* Instant Feedback & Next */}
        <AnimatePresence>
          {answered && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`rounded-2xl border-2 border-b-[4px] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                isRightPick
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700'
                  : 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 dark:border-rose-700'
              }`}
            >
              <div className="space-y-0.5">
                <p
                  className={`text-xs font-black ${
                    isRightPick
                      ? 'text-emerald-700 dark:text-emerald-300'
                      : 'text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {timedOut
                    ? `⏰ Time's up! Answer: ${currentQ.answer}`
                    : isRightPick
                    ? `🎯 Bullseye! ${currentQ.answer}`
                    : `💥 Oops! Correct: ${currentQ.answer}`}
                </p>
                <p className="text-[11.5px] font-semibold text-zinc-600 dark:text-zinc-300 leading-snug">
                  {currentQ.explanation}
                </p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="shrink-0 px-4 py-2 rounded-xl border-2 border-b-[3px] border-zinc-900/20 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-black inline-flex items-center justify-center gap-1 cursor-pointer active:translate-y-[1px]"
              >
                <span>{hearts <= 0 || idx >= deck.length - 1 ? 'Finish' : 'Next'}</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
