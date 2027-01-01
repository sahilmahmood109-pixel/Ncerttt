import React, { useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { CATALOG_CHAPTERS, type ChapterCatalogEntry } from '../data/catalogMeta';
import { SUBJECT_LABELS, type SubjectId } from '../types/ncert';
import { triggerHaptic } from '../utils/haptics';

interface WhatToDoSpinnerProps {
  onStartChapter: (chapterId: string, mode: 'study' | 'test') => void;
}

type FilterSubject = 'all' | SubjectId;

const FILTER_OPTIONS: { id: FilterSubject; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'botany', label: 'Botany' },
  { id: 'zoology', label: 'Zoology' },
  { id: 'chemistry', label: 'Chem' },
  { id: 'physics', label: 'Phy' },
];

const SLICE_COLORS = [
  '#10b981', // emerald-500
  '#0ea5e9', // sky-500
  '#f59e0b', // amber-500
  '#8b5cf6', // violet-500
  '#f43f5e', // rose-500
  '#14b8a6', // teal-500
  '#f97316', // orange-500
  '#6366f1', // indigo-500
];

const SUBJECT_BADGE: Record<SubjectId, string> = {
  botany: 'bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700',
  zoology: 'bg-rose-100 text-rose-700 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-700',
  chemistry: 'bg-sky-100 text-sky-700 border-sky-300 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-700',
  physics: 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-700',
};

function pickWheelSlices(pool: ChapterCatalogEntry[], count = 8): ChapterCatalogEntry[] {
  if (pool.length <= count) return pool;
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

function buildSlicePath(cx: number, cy: number, r: number, startDeg: number, endDeg: number): string {
  const rad = (d: number) => ((d - 90) * Math.PI) / 180;
  const x1 = cx + r * Math.cos(rad(startDeg));
  const y1 = cy + r * Math.sin(rad(startDeg));
  const x2 = cx + r * Math.cos(rad(endDeg));
  const y2 = cy + r * Math.sin(rad(endDeg));
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
}

export const WhatToDoSpinner: React.FC<WhatToDoSpinnerProps> = ({ onStartChapter }) => {
  const shouldReduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<FilterSubject>('all');
  const pool = useMemo(
    () =>
      filter === 'all'
        ? CATALOG_CHAPTERS.filter((c) => c.questionCount > 0)
        : CATALOG_CHAPTERS.filter((c) => c.subject === filter && c.questionCount > 0),
    [filter]
  );

  const [slices, setSlices] = useState<ChapterCatalogEntry[]>(() =>
    pickWheelSlices(CATALOG_CHAPTERS.filter((c) => c.questionCount > 0), 8)
  );
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [picked, setPicked] = useState<ChapterCatalogEntry | null>(null);
  const timerRef = useRef<number | null>(null);

  const handleFilterChange = (next: FilterSubject) => {
    if (spinning) return;
    setFilter(next);
    setPicked(null);
    const nextPool =
      next === 'all'
        ? CATALOG_CHAPTERS.filter((c) => c.questionCount > 0)
        : CATALOG_CHAPTERS.filter((c) => c.subject === next && c.questionCount > 0);
    setSlices(pickWheelSlices(nextPool, 8));
  };

  const handleSpin = () => {
    if (spinning || pool.length === 0) return;
    triggerHaptic('medium');
    setPicked(null);
    setSpinning(true);

    // Refresh wheel with 8 fresh random chapters from the selected subject
    const freshSlices = pickWheelSlices(pool, 8);
    setSlices(freshSlices);

    const n = freshSlices.length;
    const winIdx = Math.floor(Math.random() * n);
    const sliceAngle = 360 / n;
    // Land top pointer (0 deg) squarely inside winIdx slice
    const targetMod = (360 - (winIdx * sliceAngle + sliceAngle / 2)) % 360;
    const currentMod = ((rotation % 360) + 360) % 360;
    const delta = ((targetMod - currentMod) + 360) % 360;
    const extraTurns = shouldReduceMotion ? 0 : (4 + Math.floor(Math.random() * 2)) * 360;
    const nextRot = rotation + extraTurns + delta;

    setRotation(nextRot);

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(
      () => {
        setSpinning(false);
        setPicked(freshSlices[winIdx]);
        triggerHaptic('success');
      },
      shouldReduceMotion ? 80 : 3250
    );
  };

  const n = slices.length || 1;
  const sliceAngle = 360 / n;

  return (
    <section className="relative overflow-hidden rounded-3xl border-2 border-b-[6px] border-violet-300 dark:border-violet-700/80 bg-gradient-to-br from-violet-50/90 via-white to-amber-50/70 dark:from-violet-950/35 dark:via-[#15161F] dark:to-amber-950/20 p-4 sm:p-6">
      {/* Subtle doodle rings */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full border-4 border-dashed border-violet-300/50 dark:border-violet-700/40"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-8 w-24 h-24 rounded-full border-4 border-dashed border-amber-300/50 dark:border-amber-700/35"
      />

      <div className="relative space-y-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-violet-600 border-b-[2px] border-violet-800 text-white text-[10.5px] font-black uppercase tracking-wider">
              <Sparkles className="w-3 h-3" />
              <span>What to do?</span>
            </span>
            <h2 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-50 mt-1 leading-tight">
              Confused? Spin &amp; Practice a Chapter!
            </h2>
          </div>

          {/* Subject Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                disabled={spinning}
                onClick={() => handleFilterChange(opt.id)}
                className={`px-2.5 py-1 rounded-xl border-2 text-[11px] font-black cursor-pointer transition-all disabled:opacity-60 ${
                  filter === opt.id
                    ? 'bg-violet-600 border-violet-700 border-b-[3px] text-white'
                    : 'bg-white dark:bg-[#191B26] border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:border-violet-400'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Wheel + Result Layout */}
        <div className="flex flex-col md:flex-row items-center gap-5 pt-1">
          {/* Interactive Spin Wheel */}
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 shrink-0 select-none">
            {/* Top Pointer Triangle */}
            <div
              aria-hidden="true"
              className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[20px] border-t-zinc-900 dark:border-t-white drop-shadow-sm"
            />

            {/* Outer Tactile Rim */}
            <div className="w-full h-full rounded-full border-4 border-zinc-900/15 dark:border-white/20 bg-white dark:bg-zinc-900 p-1.5 shadow-lg">
              <div
                className="w-full h-full rounded-full will-change-transform"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transition: spinning && !shouldReduceMotion
                    ? 'transform 3.2s cubic-bezier(0.12, 0.85, 0.16, 1)'
                    : 'none',
                }}
              >
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  {slices.map((ch, idx) => {
                    const start = idx * sliceAngle;
                    const end = start + sliceAngle;
                    const midRad = (((start + end) / 2 - 90) * Math.PI) / 180;
                    const tx = 100 + 62 * Math.cos(midRad);
                    const ty = 100 + 62 * Math.sin(midRad);
                    const label = ch.code || ch.shortTitle.slice(0, 6);
                    return (
                      <g key={`${ch.id}-${idx}`}>
                        <path
                          d={buildSlicePath(100, 100, 98, start, end)}
                          fill={SLICE_COLORS[idx % SLICE_COLORS.length]}
                          stroke="#ffffff"
                          strokeWidth="2"
                        />
                        <text
                          x={tx}
                          y={ty}
                          fill="#ffffff"
                          fontSize="9.5"
                          fontWeight="900"
                          textAnchor="middle"
                          dominantBaseline="middle"
                          transform={`rotate(${(start + end) / 2 - 90} ${tx} ${ty})`}
                        >
                          {label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Center SPIN Button */}
            <button
              type="button"
              onClick={handleSpin}
              disabled={spinning}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-16 h-16 rounded-full border-[3px] border-b-[5px] border-zinc-900 bg-white hover:bg-amber-50 dark:bg-[#191B26] dark:border-white text-zinc-900 dark:text-white text-xs font-black uppercase tracking-wider shadow-md active:scale-95 transition-transform cursor-pointer disabled:cursor-wait flex items-center justify-center"
            >
              {spinning ? '...' : 'SPIN'}
            </button>
          </div>

          {/* Right Panel: Prompt or Picked Chapter Result */}
          <div className="flex-1 w-full min-w-0">
            {picked ? (
              <motion.div
                key={picked.id}
                initial={{ opacity: 0, scale: 0.94, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border-2 border-b-[5px] border-emerald-400 dark:border-emerald-600 bg-white dark:bg-[#191B26] p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full border text-[10.5px] font-black uppercase tracking-wider ${SUBJECT_BADGE[picked.subject]}`}>
                    {SUBJECT_LABELS[picked.subject]}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-[10.5px] font-black text-zinc-600 dark:text-zinc-300">
                    Class {picked.classLevel} · {picked.questionCount} Qs
                  </span>
                </div>

                <div>
                  <p className="text-[11px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Your next chapter is
                  </p>
                  <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-50 leading-snug mt-0.5">
                    {picked.title}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onStartChapter(picked.id, 'study')}
                    className="px-4 py-2.5 rounded-2xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-black inline-flex items-center gap-1.5 cursor-pointer active:translate-y-[2px] active:border-b-2 transition-transform"
                  >
                    <span>Practice Now</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                  <button
                    type="button"
                    onClick={handleSpin}
                    className="px-3.5 py-2.5 rounded-2xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:border-violet-400 text-sm font-black inline-flex items-center gap-1.5 cursor-pointer active:translate-y-[2px] active:border-b-2 transition-transform"
                  >
                    <RotateCcw className="w-4 h-4 stroke-[2.5]" />
                    <span>Spin Again</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="rounded-2xl border-2 border-dashed border-violet-300 dark:border-violet-700/80 bg-white/80 dark:bg-[#191B26]/80 p-4 sm:p-5 space-y-2.5 text-center md:text-left">
                <p className="text-sm sm:text-base font-black text-zinc-800 dark:text-zinc-100">
                  {spinning
                    ? 'Picking your lucky chapter...'
                    : 'Not sure which chapter to study today?'}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-zinc-500 dark:text-zinc-400 leading-snug">
                  Pick a subject above (or keep <span className="font-black text-violet-600 dark:text-violet-400">All</span>), tap <span className="font-black text-zinc-800 dark:text-zinc-200">SPIN</span>, and jump straight into practicing the chapter it lands on!
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={handleSpin}
                    disabled={spinning}
                    className="px-5 py-2.5 rounded-2xl border-2 border-b-[4px] border-violet-700 border-b-violet-800 bg-violet-600 hover:bg-violet-500 text-white text-sm font-black inline-flex items-center gap-2 cursor-pointer active:translate-y-[2px] active:border-b-2 transition-transform disabled:opacity-60"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{spinning ? 'Spinning...' : 'Spin the Wheel'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
