import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

interface AnimatedNumberProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  format?: (val: number) => string;
  className?: string;
}

/**
 * Smooth count-up / rolling numeric transition using requestAnimationFrame.
 * Respects prefers-reduced-motion and renders immediately on SSR/first frame.
 */
export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  value,
  duration = 480,
  prefix = '',
  suffix = '',
  format,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState<number>(value);
  const prevRef = useRef<number>(value);

  useEffect(() => {
    if (prefersReduced) {
      prevRef.current = value;
      setDisplay(value);
      return;
    }

    const from = prevRef.current;
    const to = value;
    if (from === to) return;

    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(from + (to - from) * eased);
      setDisplay(current);
      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        prevRef.current = to;
        setDisplay(to);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      prevRef.current = value;
    };
  }, [value, duration, prefersReduced]);

  const formatted = format ? format(display) : display.toLocaleString();
  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

interface FloatingScoreChipProps {
  delta: number | null;
  triggerKey: number;
  className?: string;
}

/**
 * Floating +4 / -1 score delta chip that rises and fades out cleanly.
 */
export const FloatingScoreChip: React.FC<FloatingScoreChipProps> = ({
  delta,
  triggerKey,
  className = '',
}) => {
  return (
    <AnimatePresence>
      {delta !== null && triggerKey > 0 && (
        <motion.span
          key={triggerKey}
          initial={{ opacity: 0, y: 6, scale: 0.88 }}
          animate={{ opacity: [0, 1, 1, 0], y: -22, scale: [0.88, 1.05, 1, 0.96] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: MOTION_EASE }}
          className={`pointer-events-none select-none font-mono tabular-nums font-bold text-xs px-2 py-0.5 rounded-md shadow-sm ${
            delta > 0
              ? 'bg-emerald-500 text-white'
              : 'bg-red-500 text-white'
          } ${className}`}
        >
          {delta > 0 ? `+${delta}` : delta}
        </motion.span>
      )}
    </AnimatePresence>
  );
};

interface ConfettiBurstProps {
  active: boolean;
  count?: number;
  className?: string;
}

const CONFETTI_COLORS = [
  '#10b981', // emerald
  '#34d399',
  '#f59e0b', // amber
  '#38bdf8', // sky
  '#fb7185', // rose
  '#a78bfa', // soft violet
];

/**
 * Minimal, crisp confetti burst for high-score milestones (85%+) and daily goal hits.
 */
export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({
  active,
  count = 22,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  if (!active || prefersReduced) return null;

  const particles = Array.from({ length: count }, (_, idx) => {
    const angle = (idx / count) * Math.PI * 2 + (idx % 3) * 0.14;
    const distance = 42 + ((idx * 19) % 72);
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance - 24;
    const rotate = ((idx * 67) % 360) - 180;
    const color = CONFETTI_COLORS[idx % CONFETTI_COLORS.length];
    const isCircle = idx % 3 === 0;
    return { idx, dx, dy, rotate, color, isCircle };
  });

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-center ${className}`}
    >
      {particles.map((p) => (
        <motion.span
          key={p.idx}
          initial={{ opacity: 1, x: 0, y: 0, scale: 0.4, rotate: 0 }}
          animate={{
            opacity: [1, 1, 0],
            x: p.dx,
            y: p.dy + 34,
            scale: [0.4, 1, 0.7],
            rotate: p.rotate,
          }}
          transition={{
            duration: 0.95 + (p.idx % 4) * 0.12,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ backgroundColor: p.color }}
          className={
            p.isCircle
              ? 'absolute w-1.5 h-1.5 rounded-full'
              : 'absolute w-2 h-1 rounded-[1px]'
          }
        />
      ))}
    </div>
  );
};

/**
 * Gentle floating sparkle & star particles for the "U are mistake free cutie" screen.
 */
export const MistakeFreeSparkles: React.FC = () => {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  const items = [
    { id: 0, left: '12%', top: '24%', delay: 0, char: '✦', tone: 'text-emerald-400/70' },
    { id: 1, left: '84%', top: '20%', delay: 0.4, char: '♥', tone: 'text-rose-400/65' },
    { id: 2, left: '22%', top: '76%', delay: 0.8, char: '★', tone: 'text-amber-400/65' },
    { id: 3, left: '78%', top: '72%', delay: 1.1, char: '✦', tone: 'text-emerald-400/70' },
    { id: 4, left: '48%', top: '12%', delay: 0.25, char: '✧', tone: 'text-sky-400/65' },
    { id: 5, left: '90%', top: '48%', delay: 0.65, char: '✦', tone: 'text-amber-400/65' },
    { id: 6, left: '8%', top: '52%', delay: 0.95, char: '♥', tone: 'text-rose-400/60' },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {items.map((item) => (
        <motion.span
          key={item.id}
          initial={{ opacity: 0, y: 10, scale: 0.7 }}
          animate={{
            opacity: [0, 0.9, 0.45, 0.9, 0],
            y: [-2, -16, -24],
            scale: [0.8, 1.1, 0.85],
          }}
          transition={{
            duration: 3.4,
            delay: item.delay,
            repeat: Infinity,
            repeatDelay: 0.8,
            ease: 'easeInOut',
          }}
          style={{ left: item.left, top: item.top }}
          className={`absolute text-sm select-none ${item.tone}`}
        >
          {item.char}
        </motion.span>
      ))}
    </div>
  );
};

/**
 * Smooth NCERT page-scanning progress bar while AI Mistake Notes compile.
 */
export const NcertPageScanBar: React.FC<{ label?: string }> = ({
  label = 'Scanning NCERT lines & compiling high-yield revision notes...',
}) => {
  return (
    <div className="space-y-2 w-full">
      <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-300">
        <span>{label}</span>
        <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
          NCERT Sync
        </span>
      </div>
      <div className="relative h-1.5 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden">
        <motion.div
          className="absolute inset-y-0 w-1/3 rounded-full bg-gradient-to-r from-transparent via-emerald-500 to-transparent"
          initial={{ x: '-100%' }}
          animate={{ x: '320%' }}
          transition={{ duration: 1.35, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </div>
  );
};

/**
 * Calm 3-dot thinking wave + shimmer for Sahil AI responses.
 */
export const SahilThinkingIndicator: React.FC<{ label?: string }> = ({
  label = 'Sahil AI is explaining this NCERT concept',
}) => {
  return (
    <div className="p-3.5 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/80 dark:bg-[#18181D] space-y-2.5 max-w-md">
      <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300">
        <span className="inline-flex items-center gap-1" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400"
              animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
              transition={{
                duration: 0.75,
                delay: i * 0.14,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </span>
        <span className="font-medium">{label}</span>
      </div>
      <div className="space-y-1.5">
        <div className="h-2 w-11/12 rounded bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden relative">
          <motion.div
            className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/60 dark:via-zinc-600/35 to-transparent"
            animate={{ x: ['-100%', '260%'] }}
            transition={{ duration: 1.25, repeat: Infinity, ease: 'linear' }}
          />
        </div>
        <div className="h-2 w-3/4 rounded bg-zinc-200/70 dark:bg-zinc-800/80 overflow-hidden relative">
          <motion.div
            className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/60 dark:via-zinc-600/35 to-transparent"
            animate={{ x: ['-100%', '260%'] }}
            transition={{ duration: 1.25, delay: 0.2, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      </div>
    </div>
  );
};

/**
 * Clean SVG stroke-draw checkmark for Cloud Sync confirmation.
 */
export const SyncCheckIcon: React.FC<{ className?: string }> = ({
  className = 'w-3.5 h-3.5 text-emerald-500',
}) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <motion.path
      d="M3.2 8.4L6.4 11.6L12.8 4.8"
      initial={{ pathLength: 0, opacity: 0.5 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 0.35, ease: MOTION_EASE }}
    />
  </svg>
);

/**
 * Animated SVG Daily Goal Progress Ring with spring stroke-dashoffset.
 */
export const AnimatedGoalRing: React.FC<{
  value: number;
  goal: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
}> = ({ value, goal, size = 112, strokeWidth = 8, className = '' }) => {
  const safeGoal = Math.max(1, goal);
  const ratio = Math.min(1, Math.max(0, value / safeGoal));
  const pct = Math.round(ratio * 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - ratio);
  const achieved = value >= safeGoal;

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-label={`Daily goal ${value} of ${safeGoal} questions (${pct}%)`}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-zinc-200/90 dark:text-zinc-800/90"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.65, ease: [0.34, 1.56, 0.64, 1] }}
          className={
            achieved
              ? 'text-emerald-500 dark:text-emerald-400'
              : 'text-emerald-600 dark:text-emerald-400'
          }
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span
          className={`${
            size <= 96 ? 'text-lg' : 'text-xl'
          } font-semibold font-mono tabular-nums tracking-tight text-zinc-900 dark:text-zinc-50 leading-none`}
        >
          <AnimatedNumber value={value} duration={300} />
        </span>
        <span
          className={`${
            size <= 96 ? 'mt-0.5 text-[10px]' : 'mt-1 text-[11px]'
          } text-zinc-500 dark:text-zinc-400 leading-none`}
        >
          <span className="font-mono tabular-nums">/ {safeGoal}</span>{' '}
          <span className="font-sans">Qs</span>
        </span>
      </div>
    </div>
  );
};

/**
 * Route-aware shimmer skeleton placeholder while lazy-loaded Vault, Chapter, and Note views mount.
 */
export const ViewLoadingSkeleton: React.FC<{
  variant?: 'default' | 'vault' | 'notes';
}> = ({ variant = 'default' }) => {
  if (variant === 'vault') {
    return (
      <div className="max-w-5xl mx-auto space-y-5 py-1" aria-busy="true" aria-label="Loading vault">
        <div className="rounded-3xl border-2 border-zinc-200/70 dark:border-zinc-800/80 bg-white dark:bg-[#14151D] p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl kyn-skeleton shrink-0" />
              <div className="space-y-2">
                <div className="h-5 w-36 rounded-lg kyn-skeleton" />
                <div className="h-3 w-24 rounded-md kyn-skeleton" />
              </div>
            </div>
            <div className="h-9 w-24 rounded-xl kyn-skeleton" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-11 rounded-2xl kyn-skeleton" />
            ))}
          </div>
        </div>
        <div className="h-64 w-full rounded-3xl border-2 border-zinc-200/70 dark:border-zinc-800/80 kyn-skeleton" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-24 rounded-2xl border border-zinc-200/70 dark:border-zinc-800/80 kyn-skeleton" />
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'notes') {
    return (
      <div className="space-y-5 py-1" aria-busy="true" aria-label="Loading chapters and notes">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="h-8 w-52 rounded-xl kyn-skeleton" />
          <div className="h-10 w-full sm:w-64 rounded-xl kyn-skeleton" />
        </div>
        <div className="flex flex-wrap gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-9 w-24 rounded-xl kyn-skeleton" />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-36 rounded-2xl border border-zinc-200/70 dark:border-zinc-800/80 p-4 space-y-3 bg-white/60 dark:bg-[#131316]/60">
              <div className="h-3 w-32 rounded-md kyn-skeleton" />
              <div className="h-5 w-3/4 rounded-lg kyn-skeleton" />
              <div className="pt-4 flex gap-2">
                <div className="h-9 flex-1 rounded-xl kyn-skeleton" />
                <div className="h-9 w-20 rounded-xl kyn-skeleton" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 py-2" aria-busy="true" aria-label="Loading view">
      <div className="space-y-2.5">
        <div className="h-3 w-40 rounded-md kyn-skeleton" />
        <div className="h-8 w-64 max-w-[75%] rounded-lg kyn-skeleton" />
      </div>
      <div className="h-36 w-full rounded-2xl border border-zinc-200/70 dark:border-zinc-800/80 kyn-skeleton" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-24 rounded-xl border border-zinc-200/70 dark:border-zinc-800/80 kyn-skeleton"
          />
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="h-44 rounded-xl border border-zinc-200/70 dark:border-zinc-800/80 kyn-skeleton" />
        <div className="h-44 rounded-xl border border-zinc-200/70 dark:border-zinc-800/80 kyn-skeleton" />
      </div>
    </div>
  );
};
