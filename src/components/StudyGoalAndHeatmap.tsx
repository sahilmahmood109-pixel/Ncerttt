import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CalendarDays, CheckCircle2, Minus, Plus, Target } from 'lucide-react';
import { DailyActivity } from '../types/ncert';
import { DEFAULT_DAILY_GOAL, getTodayKey } from '../utils/storage';
import { AnimatedNumber, MOTION_EASE } from './MotionPrimitives';

interface StudyGoalAndHeatmapProps {
  dailyActivity: Record<string, DailyActivity>;
  dailyGoal?: number;
  onUpdateDailyGoal: (goal: number) => void;
  mode?: 'both' | 'goal-only' | 'heatmap-only';
}

const GOAL_PRESETS = [20, 30, 50, 75, 100] as const;
const WEEKS_TO_SHOW = 16;

interface HeatmapDay {
  dateKey: string;
  dateObj: Date;
  label: string;
  attempted: number;
  correct: number;
  incorrect: number;
  scoreDelta: number;
  accuracy: number;
  isFuture: boolean;
  isToday: boolean;
  level: 0 | 1 | 2 | 3 | 4;
}

function toDateKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

function formatFullDate(d: Date): string {
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export const StudyGoalAndHeatmap: React.FC<StudyGoalAndHeatmapProps> = ({
  dailyActivity,
  dailyGoal,
  onUpdateDailyGoal,
  mode = 'both',
}) => {
  const goal = dailyGoal ?? DEFAULT_DAILY_GOAL;
  const todayKey = getTodayKey();
  const [selectedDateKey, setSelectedDateKey] = useState<string>(todayKey);
  const [hoveredCell, setHoveredCell] = useState<{
    day: HeatmapDay;
    wIdx: number;
    dIdx: number;
  } | null>(null);

  const todayStats = useMemo(() => {
    const entry = dailyActivity[todayKey];
    const attempted = entry?.attempted ?? 0;
    const correct = entry?.correct ?? 0;
    const incorrect = entry?.incorrect ?? 0;
    const scoreDelta = entry?.scoreDelta ?? 0;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    const pct = Math.min(100, Math.round((attempted / Math.max(1, goal)) * 100));
    const remaining = Math.max(0, goal - attempted);
    const goalMet = attempted >= goal;
    return {
      attempted,
      correct,
      incorrect,
      scoreDelta,
      accuracy,
      pct,
      remaining,
      goalMet,
    };
  }, [dailyActivity, todayKey, goal]);

  // Build 16-week Monday-aligned calendar heatmap ending on current week's Sunday
  const heatmapData = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Monday = 0 ... Sunday = 6
    const todayDow = (today.getDay() + 6) % 7;
    const endOfWeek = new Date(today);
    endOfWeek.setDate(today.getDate() + (6 - todayDow));

    const totalDays = WEEKS_TO_SHOW * 7;
    const startDate = new Date(endOfWeek);
    startDate.setDate(endOfWeek.getDate() - (totalDays - 1));

    const weeks: HeatmapDay[][] = [];
    const monthLabels: { weekIndex: number; label: string }[] = [];
    let lastMonth = -1;

    let windowQuestions = 0;
    let windowActiveDays = 0;
    let windowGoalDays = 0;
    let bestDayCount = 0;
    const dayByKey: Record<string, HeatmapDay> = {};

    for (let w = 0; w < WEEKS_TO_SHOW; w++) {
      const col: HeatmapDay[] = [];
      for (let d = 0; d < 7; d++) {
        const current = new Date(startDate);
        current.setDate(startDate.getDate() + w * 7 + d);
        const key = toDateKey(current);
        const isFuture = current.getTime() > today.getTime();
        const isToday = key === todayKey;

        const record = dailyActivity[key];
        const attempted = isFuture ? 0 : record?.attempted ?? 0;
        const correct = isFuture ? 0 : record?.correct ?? 0;
        const incorrect = isFuture ? 0 : record?.incorrect ?? 0;
        const scoreDelta = isFuture ? 0 : record?.scoreDelta ?? 0;
        const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

        let level: 0 | 1 | 2 | 3 | 4 = 0;
        if (!isFuture && attempted > 0) {
          const ratio = attempted / Math.max(1, goal);
          if (ratio >= 1) level = 4;
          else if (ratio >= 0.65) level = 3;
          else if (ratio >= 0.3) level = 2;
          else level = 1;

          windowQuestions += attempted;
          windowActiveDays += 1;
          if (attempted >= goal) windowGoalDays += 1;
          if (attempted > bestDayCount) bestDayCount = attempted;
        }

        const item: HeatmapDay = {
          dateKey: key,
          dateObj: current,
          label: formatFullDate(current),
          attempted,
          correct,
          incorrect,
          scoreDelta,
          accuracy,
          isFuture,
          isToday,
          level,
        };
        col.push(item);
        dayByKey[key] = item;

        // Track month change on first row of each week
        if (d === 0 && current.getMonth() !== lastMonth) {
          monthLabels.push({
            weekIndex: w,
            label: current.toLocaleDateString('en-US', { month: 'short' }),
          });
          lastMonth = current.getMonth();
        }
      }
      weeks.push(col);
    }

    // Calculate consecutive Goal Streak (days meeting or exceeding dailyGoal)
    let goalStreak = 0;
    for (let i = 0; i < 365; i++) {
      const check = new Date(today);
      check.setDate(today.getDate() - i);
      const key = toDateKey(check);
      const count = dailyActivity[key]?.attempted ?? 0;
      if (count >= goal) {
        goalStreak++;
      } else if (i > 0) {
        break;
      }
    }

    return {
      weeks,
      monthLabels,
      dayByKey,
      windowQuestions,
      windowActiveDays,
      windowGoalDays,
      bestDayCount,
      goalStreak,
    };
  }, [dailyActivity, goal, todayKey]);

  const inspectedDay =
    heatmapData.dayByKey[selectedDateKey] ?? heatmapData.dayByKey[todayKey];

  const handleStepGoal = (delta: number) => {
    const next = Math.max(5, Math.min(500, goal + delta));
    if (next !== goal) onUpdateDailyGoal(next);
  };

  // Ring geometry
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (todayStats.pct / 100) * circumference;

  const cellTone = (day: HeatmapDay) => {
    if (day.isFuture) {
      return 'bg-transparent border border-dashed border-zinc-200/70 dark:border-zinc-800/60';
    }
    switch (day.level) {
      case 0:
        return 'bg-zinc-100 dark:bg-zinc-800/75 border border-zinc-200/50 dark:border-zinc-800';
      case 1:
        return 'bg-emerald-500/20 dark:bg-emerald-500/20 border border-emerald-500/25';
      case 2:
        return 'bg-emerald-500/45 dark:bg-emerald-500/40 border border-emerald-500/40';
      case 3:
        return 'bg-emerald-500/75 dark:bg-emerald-500/70 border border-emerald-500/60';
      case 4:
        return 'bg-emerald-600 dark:bg-emerald-400 border border-emerald-600 dark:border-emerald-300';
    }
  };

  const showGoal = mode === 'both' || mode === 'goal-only';
  const showHeatmap = mode === 'both' || mode === 'heatmap-only';

  return (
    <div
      className={
        mode === 'both' ? 'grid grid-cols-1 lg:grid-cols-3 gap-6' : 'w-full'
      }
    >
      {/* Daily Study Goal Panel */}
      {showGoal && (
      <div className="p-6 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] flex flex-col justify-between gap-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[19px] font-black leading-[1.25] tracking-normal text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Target className="w-4 h-4 text-emerald-500" />
              <span>Daily Study Goal</span>
            </h2>
            <p className="text-[13px] font-normal leading-[1.4] tracking-normal text-zinc-600 dark:text-zinc-400 mt-0.5">
              Set your daily NCERT question target
            </p>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => handleStepGoal(-5)}
              disabled={goal <= 5}
              aria-label="Decrease daily goal by 5"
              className="p-1.5 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#181922] text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 active:translate-y-[1px] active:border-b-2 disabled:opacity-40 transition-all cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => handleStepGoal(5)}
              disabled={goal >= 500}
              aria-label="Increase daily goal by 5"
              className="p-1.5 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#181922] text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 active:translate-y-[1px] active:border-b-2 disabled:opacity-40 transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Circular Goal Progress Dial */}
        <div className="flex items-center gap-5 py-1">
          <div className="relative w-24 h-24 shrink-0">
            <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                strokeWidth="7"
                className="stroke-zinc-100 dark:stroke-zinc-800/90"
              />
              <motion.circle
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: dashOffset }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className={
                  todayStats.goalMet
                    ? 'stroke-emerald-500 dark:stroke-emerald-400'
                    : 'stroke-zinc-900 dark:stroke-zinc-100'
                }
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[20px] font-semibold leading-[1.1] tracking-normal tabular-nums text-zinc-900 dark:text-zinc-50">
                <AnimatedNumber value={todayStats.attempted} />
              </span>
              <span className="font-mono text-[12px] font-normal leading-[1.4] tracking-normal tabular-nums text-zinc-600 dark:text-zinc-400 mt-1">
                / {goal}
              </span>
            </div>
          </div>

          <div className="min-w-0 flex-1 space-y-1.5">
            {todayStats.goalMet ? (
              <p className="text-[15px] font-semibold leading-[1.3] tracking-normal text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Daily goal achieved</span>
              </p>
            ) : (
              <p className="text-[15px] font-semibold leading-[1.3] tracking-normal tabular-nums text-zinc-900 dark:text-zinc-100">
                <span className="tabular-nums">{todayStats.remaining}</span>{' '}
                more to reach today&apos;s goal
              </p>
            )}
            <p className="font-mono text-[12px] font-normal leading-[1.4] tracking-normal tabular-nums text-zinc-600 dark:text-zinc-400">
              {todayStats.attempted > 0
                ? `${todayStats.accuracy}% today · ${
                    todayStats.scoreDelta >= 0 ? '+' : ''
                  }${todayStats.scoreDelta} pts`
                : 'No questions answered yet today'}
            </p>
            <p className="font-mono text-[12px] font-normal leading-[1.4] tracking-normal tabular-nums text-zinc-600 dark:text-zinc-400">
              Goal streak: <span className="font-semibold text-zinc-800 dark:text-zinc-200">{heatmapData.goalStreak}d</span> · Best:{' '}
              <span className="font-semibold text-zinc-800 dark:text-zinc-200">{heatmapData.bestDayCount}</span>/day
            </p>
          </div>
        </div>

        {/* Quick Preset Selector */}
        <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 space-y-2">
          <div className="flex items-center justify-between text-[13px] font-normal leading-[1.4] tracking-normal text-zinc-600 dark:text-zinc-400">
            <span>Daily target preset</span>
            <span className="font-mono text-[12px] font-normal leading-[1.4] tracking-normal tabular-nums text-zinc-700 dark:text-zinc-300">
              {goal} Qs/day
            </span>
          </div>
          <div className="grid grid-cols-5 gap-1 p-1.5 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border-2 border-b-[3px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950">
            {GOAL_PRESETS.map((preset) => {
              const active = goal === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onUpdateDailyGoal(preset)}
                  className={`relative py-1.5 text-[13px] font-semibold leading-[1.3] tracking-normal tabular-nums rounded-md transition-colors cursor-pointer ${
                    active
                      ? 'text-zinc-900 dark:text-zinc-100'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="goal-preset-pill"
                      transition={{ duration: 0.2, ease: MOTION_EASE }}
                      className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{preset}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      )}

      {/* 16-Week Activity Heatmap Panel */}
      {showHeatmap && (
      <div className={`${mode === 'both' ? 'lg:col-span-2 ' : ''}p-6 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] flex flex-col justify-between gap-5`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-emerald-500" />
              <span>Study Activity Heatmap</span>
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 font-mono tabular-nums">
              {heatmapData.windowQuestions.toLocaleString()} questions · {heatmapData.windowActiveDays} active days · {heatmapData.windowGoalDays} goal days (last 16 weeks)
            </p>
          </div>

          {/* Intensity Legend */}
          <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
            <span>Less</span>
            <span className="w-3 h-3 rounded-[3px] bg-zinc-100 dark:bg-zinc-800/75 border border-zinc-200/50 dark:border-zinc-800" />
            <span className="w-3 h-3 rounded-[3px] bg-emerald-500/20 border border-emerald-500/25" />
            <span className="w-3 h-3 rounded-[3px] bg-emerald-500/45 border border-emerald-500/40" />
            <span className="w-3 h-3 rounded-[3px] bg-emerald-500/75 border border-emerald-500/60" />
            <span className="w-3 h-3 rounded-[3px] bg-emerald-600 dark:bg-emerald-400 border border-emerald-600 dark:border-emerald-300" />
            <span>Goal</span>
          </div>
        </div>

        {/* Scrollable Calendar Grid */}
        <div className="overflow-x-auto pb-1">
          <div className="inline-flex flex-col gap-1.5 min-w-max">
            {/* Month Header Row */}
            <div className="flex items-center pl-8 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
              {heatmapData.weeks.map((_, wIdx) => {
                const match = heatmapData.monthLabels.find((m) => m.weekIndex === wIdx);
                return (
                  <div key={wIdx} className="w-[18px] mr-[4px] shrink-0 overflow-visible whitespace-nowrap">
                    {match ? match.label : ''}
                  </div>
                );
              })}
            </div>

            {/* Day Labels + Week Columns */}
            <div className="flex items-start gap-2">
              <div className="grid grid-rows-7 gap-[4px] text-[10px] font-mono text-zinc-400 dark:text-zinc-500 w-6 pt-[1px] shrink-0">
                <span className="h-[18px] leading-[18px]">Mon</span>
                <span className="h-[18px] leading-[18px]" />
                <span className="h-[18px] leading-[18px]">Wed</span>
                <span className="h-[18px] leading-[18px]" />
                <span className="h-[18px] leading-[18px]">Fri</span>
                <span className="h-[18px] leading-[18px]" />
                <span className="h-[18px] leading-[18px]">Sun</span>
              </div>

              <div
                className="relative flex gap-[4px]"
                onMouseLeave={() => setHoveredCell(null)}
              >
                {heatmapData.weeks.map((week, wIdx) => (
                  <div key={wIdx} className="grid grid-rows-7 gap-[4px]">
                    {week.map((day, dIdx) => {
                      const isSelected = inspectedDay?.dateKey === day.dateKey;
                      const isHovered = hoveredCell?.day.dateKey === day.dateKey;
                      return (
                        <button
                          key={day.dateKey}
                          type="button"
                          disabled={day.isFuture}
                          onMouseEnter={() => {
                            if (!day.isFuture) {
                              setSelectedDateKey(day.dateKey);
                              setHoveredCell({ day, wIdx, dIdx });
                            }
                          }}
                          onFocus={() => {
                            if (!day.isFuture) {
                              setSelectedDateKey(day.dateKey);
                              setHoveredCell({ day, wIdx, dIdx });
                            }
                          }}
                          onBlur={() => setHoveredCell(null)}
                          onClick={() => {
                            if (!day.isFuture) setSelectedDateKey(day.dateKey);
                          }}
                          aria-label={`${day.label}: ${day.attempted} questions attempted`}
                          className={`relative w-[18px] h-[18px] rounded-[4px] transition-all duration-150 ${cellTone(
                            day
                          )} ${
                            day.isFuture
                              ? 'cursor-default opacity-50'
                              : 'cursor-pointer hover:scale-125 hover:z-20 hover:shadow-sm'
                          } ${
                            isHovered && !day.isFuture ? 'scale-125 z-20 shadow-sm' : ''
                          } ${
                            isSelected && !day.isFuture
                              ? 'ring-2 ring-zinc-900 dark:ring-zinc-100 ring-offset-1 dark:ring-offset-[#131316]'
                              : ''
                          }`}
                        />
                      );
                    })}
                  </div>
                ))}

                {/* Floating Heatmap Ripple Tooltip */}
                <AnimatePresence>
                  {hoveredCell && (
                    <motion.div
                      key={hoveredCell.day.dateKey}
                      initial={{ opacity: 0, y: 4, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 2, scale: 0.96 }}
                      transition={{ duration: 0.14, ease: MOTION_EASE }}
                      style={{
                        left: `${Math.min(
                          Math.max(hoveredCell.wIdx * 22 + 9, 64),
                          WEEKS_TO_SHOW * 22 - 74
                        )}px`,
                        top:
                          hoveredCell.dIdx <= 1
                            ? `${(hoveredCell.dIdx + 1) * 22 + 6}px`
                            : `${hoveredCell.dIdx * 22 - 44}px`,
                      }}
                      className="pointer-events-none hidden sm:block absolute -translate-x-1/2 z-30 px-2.5 py-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-950 shadow-lg border border-zinc-800 dark:border-zinc-200 whitespace-nowrap"
                    >
                      <div className="text-[10px] font-medium leading-tight">
                        {hoveredCell.day.label}
                        {hoveredCell.day.isToday ? ' · Today' : ''}
                      </div>
                      <div className="text-[10px] font-mono tabular-nums opacity-85 mt-0.5">
                        {hoveredCell.day.attempted > 0
                          ? `${hoveredCell.day.attempted} Qs · ${hoveredCell.day.accuracy}% acc`
                          : 'No questions solved'}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Day Detail Bar (clean inline metadata — never clips on mobile) */}
        <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
          {inspectedDay ? (
            <>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">
                {inspectedDay.label}
                {inspectedDay.isToday ? ' · Today' : ''}
              </span>
              {inspectedDay.attempted > 0 ? (
                <span className="font-mono tabular-nums text-zinc-600 dark:text-zinc-300">
                  {inspectedDay.attempted} Qs · {inspectedDay.correct} right ·{' '}
                  {inspectedDay.accuracy}% ·{' '}
                  <span
                    className={
                      inspectedDay.scoreDelta >= 0
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-red-500'
                    }
                  >
                    {inspectedDay.scoreDelta >= 0 ? '+' : ''}
                    {inspectedDay.scoreDelta} pts
                  </span>
                  {inspectedDay.attempted >= goal ? ' · Goal met' : ''}
                </span>
              ) : (
                <span className="text-zinc-500 dark:text-zinc-400">
                  No questions recorded on this day
                </span>
              )}
            </>
          ) : (
            <span className="text-zinc-500 dark:text-zinc-400">
              Hover or tap any square to inspect daily activity
            </span>
          )}
        </div>
      </div>
      )}
    </div>
  );
};
