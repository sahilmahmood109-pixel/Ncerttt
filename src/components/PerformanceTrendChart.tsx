import React, { useState } from 'react';
import { motion } from 'motion/react';

export interface TrendPoint {
  id: string;
  label: string;
  sublabel: string;
  accuracy: number;
  attempted: number;
  scoreLabel: string;
}

interface PerformanceTrendChartProps {
  points: TrendPoint[];
  emptyMessage: string;
}

export const PerformanceTrendChart: React.FC<PerformanceTrendChartProps> = ({
  points,
  emptyMessage,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (points.length === 0) {
    return (
      <div className="h-56 flex flex-col items-center justify-center text-center px-6 border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-2xl">
        <p className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 max-w-md">{emptyMessage}</p>
      </div>
    );
  }

  const width = 680;
  const height = 220;
  const padLeft = 40;
  const padRight = 20;
  const padTop = 18;
  const padBottom = 34;

  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const getX = (idx: number) => {
    if (points.length === 1) return padLeft + innerW / 2;
    return padLeft + (idx / (points.length - 1)) * innerW;
  };

  const getY = (acc: number) => {
    const clamped = Math.max(0, Math.min(100, acc));
    return padTop + innerH - (clamped / 100) * innerH;
  };

  const linePath = points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(pt.accuracy).toFixed(1)}`)
    .join(' ');

  const areaPath =
    points.length > 1
      ? `${linePath} L ${getX(points.length - 1).toFixed(1)} ${(padTop + innerH).toFixed(1)} L ${getX(0).toFixed(1)} ${(padTop + innerH).toFixed(1)} Z`
      : '';

  const activeIndex = hoveredIdx !== null ? hoveredIdx : points.length - 1;
  const activePoint = points[activeIndex];

  return (
    <div className="space-y-3">
      {/* Compact active point readout — clean unboxed metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
        <div className="flex items-center gap-2">
          <span className="font-medium text-zinc-900 dark:text-zinc-100">{activePoint.label}</span>
          <span aria-hidden="true">·</span>
          <span>{activePoint.sublabel}</span>
        </div>
        <div className="flex items-center gap-3 font-mono tabular-nums">
          <span className="text-emerald-600 dark:text-emerald-400 font-medium">
            {activePoint.accuracy}% accuracy
          </span>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">/</span>
          <span>{activePoint.attempted} Qs</span>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">/</span>
          <span>{activePoint.scoreLabel}</span>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-56 min-w-[440px] select-none"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {/* Horizontal gridlines */}
          {[0, 25, 50, 75, 100].map((val) => {
            const y = getY(val);
            return (
              <g key={val}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="currentColor"
                  strokeOpacity={val === 0 ? 0.22 : 0.09}
                  strokeDasharray={val === 0 ? undefined : '3 3'}
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="10"
                  className="fill-zinc-400 dark:fill-zinc-500 font-mono tabular-nums"
                >
                  {val}%
                </text>
              </g>
            );
          })}

          {/* Neutral translucent fill under curve (strictly no blue gradient) */}
          {areaPath && (
            <motion.path
              key={`area-${points.map((p) => p.id).join('-')}`}
              d={areaPath}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="fill-zinc-900/[0.04] dark:fill-zinc-100/[0.04]"
            />
          )}

          {/* Main trend line */}
          {points.length > 1 && (
            <motion.path
              key={`line-${points.map((p) => p.id).join('-')}`}
              d={linePath}
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="stroke-zinc-900 dark:stroke-zinc-100"
            />
          )}

          {/* Active vertical guide */}
          <motion.line
            animate={{ x1: getX(activeIndex), x2: getX(activeIndex) }}
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            y1={padTop}
            y2={padTop + innerH}
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeDasharray="2 2"
          />

          {/* Data nodes + interactive hit targets */}
          {points.map((pt, idx) => {
            const cx = getX(idx);
            const cy = getY(pt.accuracy);
            const isSelected = idx === activeIndex;
            const showLabel =
              points.length <= 8 ||
              idx === 0 ||
              idx === points.length - 1 ||
              idx % Math.ceil(points.length / 6) === 0;

            return (
              <g key={pt.id}>
                {showLabel && (
                  <text
                    x={cx}
                    y={height - 10}
                    textAnchor="middle"
                    fontSize="10"
                    className="fill-zinc-500 dark:fill-zinc-400 font-mono"
                  >
                    {pt.label}
                  </text>
                )}
                <motion.circle
                  cx={cx}
                  cy={cy}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: 1,
                    opacity: 1,
                    r: isSelected ? 5.5 : 3.5,
                  }}
                  transition={{
                    scale: { delay: Math.min(0.45, idx * 0.035), duration: 0.25 },
                    r: { type: 'spring', stiffness: 420, damping: 28 },
                  }}
                  className={
                    isSelected
                      ? 'fill-emerald-500 stroke-white dark:stroke-[#131316]'
                      : 'fill-zinc-900 dark:fill-zinc-100 stroke-white dark:stroke-[#131316]'
                  }
                  strokeWidth="2"
                />
                <rect
                  x={cx - 18}
                  y={padTop}
                  width={36}
                  height={innerH + 20}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onClick={() => setHoveredIdx(idx)}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};
