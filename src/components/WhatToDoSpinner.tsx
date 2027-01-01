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
  { id: 'botany', label: 'Bot' },
  { id: 'zoology', label: 'Zoo' },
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
    triggerHaptic(18);
    setPicked(null);
    setSpinning(true);

    const freshSlices = pickWheelSlices(pool, 8);
    setSlices(freshSlices);

    const n = freshSlices.length;
    const winIdx = Math.floor(Math.random() * n);
    const sliceAngle = 360 / n;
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
        triggerHaptic([18, 40, 28]);
      },
      shouldReduceMotion ? 80 : 3250
    );
  };

  const n = slices.length || 1;
  const sliceAngle = 360 / n;

  return (
    <section className="rounded-2xl border-2 border-b-[4px] border-violet-200 dark:border-violet-800/80 bg-gradient-to-r from-violet-50/80 via-white to-amber-50/50 dark:from-violet-950/30 dark:via-[#15161F] dark:to-amber-950/15 px-3.5 py-3 sm:px-4 sm:py-3.5">
      <div className="flex items-center gap-3.5 sm:gap-4">
        {/* Compact Spin Wheel */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 select-none">
          <div
            aria-hidden="true"
            className="absolute -top-1.5 left-1/2 -translate-x-1/2 z-20 w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-t-[11px] border-t-zinc-900 dark:border-t-white"
          />
          <div className="w-full h-full rounded-full border-2 border-zinc-900/15 dark:border-white/20 bg-white dark:bg-zinc-900 p-1 shadow-sm">
            <div
              className="w-full h-full rounded-full will-change-transform"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition:
                  spinning && !shouldReduceMotion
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
                  const label = ch.code || ch.shortTitle.slice(0, 4);
                  return (
                    <g key={`${ch.id}-${idx}`}>
                      <path
                        d={buildSlicePath(100, 100, 98, start, end)}
                        fill={SLICE_COLORS[idx % SLICE_COLORS.length]}
                        stroke="#ffffff"
                        strokeWidth="2.5"
                      />
                      <text
                        x={tx}
                        y={ty}
                        fill="#ffffff"
                        fontSize="13"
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
          <button
            type="button"
            onClick={handleSpin}
            disabled={spinning}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-b-[3px] border-zinc-900 bg-white hover:bg-amber-50 dark:bg-[#191B26] dark:border-white text-zinc-900 dark:text-white text-[9px] font-black uppercase tracking-tight shadow-sm active:scale-95 transition-transform cursor-pointer disabled:cursor-wait flex items-center justify-center"
          >
            {spinning ? '...' : 'SPIN'}
          </button>
        </div>

        {/* Compact Right Controls & Result */}
        <div className="flex-1 min-w-0 space-y-2">
          {/* Header Badge + Single-Line Subject Pills */}
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-violet-600 text-white text-[10px] font-black uppercase tracking-wider shrink-0">
              <Sparkles className="w-2.5 h-2.5" />
              <span>What to do?</span>
            </span>

            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  disabled={spinning}
                  onClick={() => handleFilterChange(opt.id)}
                  className={`px-2 py-0.5 rounded-lg border text-[10.5px] font-black whitespace-nowrap shrink-0 cursor-pointer transition-all disabled:opacity-60 ${
                    filter === opt.id
                      ? 'bg-violet-600 border-violet-700 text-white'
                      : 'bg-white dark:bg-[#191B26] border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:border-violet-400'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Result or Compact Action */}
          {picked ? (
            <motion.div
              key={picked.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className="space-y-1.5"
            >
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`px-2 py-0.5 rounded-full border text-[10px] font-black uppercase ${SUBJECT_BADGE[picked.subject]}`}>
                  {SUBJECT_LABELS[picked.subject]}
                </span>
                <span className="text-[10.5px] font-bold text-zinc-500 dark:text-zinc-400 tabular-nums">
                  Cl {picked.classLevel} · {picked.questionCount} Qs
                </span>
              </div>
              <p className="text-sm sm:text-[15px] font-black text-zinc-900 dark:text-zinc-50 leading-tight truncate">
                {picked.title}
              </p>
              <div className="flex items-center gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => onStartChapter(picked.id, 'study')}
                  className="px-3 py-1.5 rounded-xl border-2 border-b-[3px] border-emerald-600 bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-black inline-flex items-center gap-1 cursor-pointer active:translate-y-[1px] active:border-b-2 transition-transform"
                >
                  <span>Practice</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
                <button
                  type="button"
                  onClick={handleSpin}
                  aria-label="Spin again"
                  className="p-1.5 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-violet-400 cursor-pointer active:translate-y-[1px] active:border-b-2 transition-transform"
                >
                  <RotateCcw className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm sm:text-[15px] font-black text-zinc-900 dark:text-zinc-50 leading-tight truncate">
                {spinning ? 'Picking a chapter...' : 'Spin to pick a chapter'}
              </p>
              <button
                type="button"
                onClick={handleSpin}
                disabled={spinning}
                className="px-3 py-1.5 rounded-xl border-2 border-b-[3px] border-violet-700 bg-violet-600 hover:bg-violet-500 text-white text-xs font-black shrink-0 cursor-pointer active:translate-y-[1px] active:border-b-2 transition-transform disabled:opacity-60"
              >
                {spinning ? '...' : 'Spin'}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
