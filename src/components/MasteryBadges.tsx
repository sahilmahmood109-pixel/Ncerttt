import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, CheckCircle2, Lock } from 'lucide-react';
import { MasteryBadgeIconId, MasteryBadgeSvg } from './MasteryBadgeIcons';

export interface MasteryBadgesProps {
  totalCorrect: number;
  totalAttempted: number;
  accuracy: number;
  activeDays: number;
  streak: number;
  masteredMistakes?: number;
  maxDailyAttempted?: number;
}

type BadgeTier = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond' | 'Mythic';

interface BadgeDefinition {
  id: MasteryBadgeIconId;
  title: string;
  tier: BadgeTier;
  category: 'Answers' | 'Consistency' | 'Streak' | 'Accuracy' | 'Mastery' | 'Endurance';
  description: string;
  current: number;
  target: number;
  unitLabel: string;
  unlocked: boolean;
}

const TIER_STYLES: Record<
  BadgeTier,
  {
    text: string;
    bar: string;
    cardBorder: string;
  }
> = {
  Bronze: {
    text: 'text-emerald-600 dark:text-emerald-400',
    bar: 'bg-emerald-500',
    cardBorder: 'border-emerald-500/35 dark:border-emerald-500/30',
  },
  Silver: {
    text: 'text-sky-600 dark:text-sky-400',
    bar: 'bg-sky-500',
    cardBorder: 'border-sky-500/35 dark:border-sky-500/30',
  },
  Gold: {
    text: 'text-amber-600 dark:text-amber-400',
    bar: 'bg-amber-500',
    cardBorder: 'border-amber-500/40 dark:border-amber-500/35',
  },
  Platinum: {
    text: 'text-rose-600 dark:text-rose-400',
    bar: 'bg-rose-500',
    cardBorder: 'border-rose-500/35 dark:border-rose-500/30',
  },
  Diamond: {
    text: 'text-cyan-600 dark:text-cyan-400',
    bar: 'bg-cyan-500',
    cardBorder: 'border-cyan-500/40 dark:border-cyan-400/35',
  },
  Mythic: {
    text: 'text-violet-600 dark:text-violet-400',
    bar: 'bg-violet-500',
    cardBorder: 'border-violet-500/45 dark:border-violet-400/40',
  },
};

export const MasteryBadges: React.FC<MasteryBadgesProps> = ({
  totalCorrect,
  totalAttempted,
  accuracy,
  activeDays,
  streak,
  masteredMistakes = 0,
  maxDailyAttempted = 0,
}) => {
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'in-progress'>('all');

  const badges: BadgeDefinition[] = useMemo(() => {
    const precisionQualified = totalAttempted >= 200 && accuracy >= 88;
    const precisionProgress =
      totalAttempted < 200 ? totalAttempted : Math.min(88, accuracy);
    const precisionTarget = totalAttempted < 200 ? 200 : 88;
    const precisionUnit =
      totalAttempted < 200 ? 'attempted (need 200)' : '% accuracy';

    const sniperQualified = totalAttempted >= 500 && accuracy >= 92;
    const sniperProgress =
      totalAttempted < 500 ? totalAttempted : Math.min(92, accuracy);
    const sniperTarget = totalAttempted < 500 ? 500 : 92;
    const sniperUnit =
      totalAttempted < 500 ? 'attempted (need 500)' : '% accuracy';

    return [
      {
        id: 'ncert-initiate',
        title: 'NCERT Initiate',
        tier: 'Bronze',
        category: 'Answers',
        description: 'Answer 100 NCERT questions correctly',
        current: Math.min(totalCorrect, 100),
        target: 100,
        unitLabel: 'correct',
        unlocked: totalCorrect >= 100,
      },
      {
        id: 'ncert-scholar',
        title: 'NCERT Scholar',
        tier: 'Silver',
        category: 'Answers',
        description: 'Answer 500 NCERT questions correctly',
        current: Math.min(totalCorrect, 500),
        target: 500,
        unitLabel: 'correct',
        unlocked: totalCorrect >= 500,
      },
      {
        id: 'pcb-titan',
        title: 'PCB Titan',
        tier: 'Gold',
        category: 'Answers',
        description: 'Answer 1,500 NCERT questions correctly',
        current: Math.min(totalCorrect, 1500),
        target: 1500,
        unitLabel: 'correct',
        unlocked: totalCorrect >= 1500,
      },
      {
        id: 'air-legend',
        title: 'AIR-1 Legend',
        tier: 'Mythic',
        category: 'Answers',
        description: 'Answer 3,000 NCERT questions correctly',
        current: Math.min(totalCorrect, 3000),
        target: 3000,
        unitLabel: 'correct',
        unlocked: totalCorrect >= 3000,
      },
      {
        id: 'relentless-habit',
        title: 'Relentless Habit',
        tier: 'Bronze',
        category: 'Consistency',
        description: 'Practice across 15 active study days',
        current: Math.min(activeDays, 15),
        target: 15,
        unitLabel: 'days',
        unlocked: activeDays >= 15,
      },
      {
        id: 'monk-discipline',
        title: 'Monk Discipline',
        tier: 'Silver',
        category: 'Consistency',
        description: 'Log 45 total active study days',
        current: Math.min(activeDays, 45),
        target: 45,
        unitLabel: 'days',
        unlocked: activeDays >= 45,
      },
      {
        id: 'unbroken-chain',
        title: 'Unbroken Chain',
        tier: 'Gold',
        category: 'Streak',
        description: 'Hold a 14-day consecutive streak',
        current: Math.min(streak, 14),
        target: 14,
        unitLabel: 'day streak',
        unlocked: streak >= 14,
      },
      {
        id: 'furnace-streak',
        title: '30-Day Furnace',
        tier: 'Platinum',
        category: 'Streak',
        description: 'Hold a 30-day unbroken daily streak',
        current: Math.min(streak, 30),
        target: 30,
        unitLabel: 'day streak',
        unlocked: streak >= 30,
      },
      {
        id: 'surgical-precision',
        title: 'Surgical Precision',
        tier: 'Gold',
        category: 'Accuracy',
        description: 'Hold 88%+ accuracy over 200+ questions',
        current: precisionQualified ? 88 : precisionProgress,
        target: precisionQualified ? 88 : precisionTarget,
        unitLabel: precisionQualified ? '% accuracy' : precisionUnit,
        unlocked: precisionQualified,
      },
      {
        id: 'neet-sniper',
        title: 'NEET 680+ Sniper',
        tier: 'Diamond',
        category: 'Accuracy',
        description: 'Hold 92%+ accuracy over 500+ questions',
        current: sniperQualified ? 92 : sniperProgress,
        target: sniperQualified ? 92 : sniperTarget,
        unitLabel: sniperQualified ? '% accuracy' : sniperUnit,
        unlocked: sniperQualified,
      },
      {
        id: 'mistake-slayer',
        title: 'Mistake Slayer',
        tier: 'Platinum',
        category: 'Mastery',
        description: 'Re-solve & master 50 logged mistakes',
        current: Math.min(masteredMistakes, 50),
        target: 50,
        unitLabel: 'mastered',
        unlocked: masteredMistakes >= 50,
      },
      {
        id: 'centurion-marathon',
        title: 'Centurion Marathon',
        tier: 'Gold',
        category: 'Endurance',
        description: 'Solve 150+ NCERT questions in a single day',
        current: Math.min(maxDailyAttempted, 150),
        target: 150,
        unitLabel: 'best day',
        unlocked: maxDailyAttempted >= 150,
      },
    ];
  }, [
    totalCorrect,
    totalAttempted,
    accuracy,
    activeDays,
    streak,
    masteredMistakes,
    maxDailyAttempted,
  ]);

  const unlockedCount = useMemo(
    () => badges.filter((b) => b.unlocked).length,
    [badges]
  );

  const visibleBadges = useMemo(() => {
    if (filter === 'unlocked') return badges.filter((b) => b.unlocked);
    if (filter === 'in-progress') return badges.filter((b) => !b.unlocked);
    return badges;
  }, [badges, filter]);

  return (
    <section className="rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div>
          <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500" />
            <span>Mastery Badges</span>
            <span className="text-xs font-mono font-normal tabular-nums text-zinc-500 dark:text-zinc-400">
              · {unlockedCount} / {badges.length} earned
            </span>
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Hardcore NEET-ranker milestones forged from accuracy, streaks, volume &amp; mistake mastery
          </p>
        </div>

        <div className="flex items-center gap-1 p-1.5 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border-2 border-b-[3px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 self-start sm:self-auto">
          {(
            [
              ['all', 'All'],
              ['unlocked', `Earned (${unlockedCount})`],
              ['in-progress', 'In Progress'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-3 py-1.5 text-xs font-extrabold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                filter === key
                  ? 'bg-emerald-500 text-white border-b-2 border-emerald-700'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {visibleBadges.length === 0 ? (
        <div className="py-10 text-center text-sm text-zinc-500 dark:text-zinc-400 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg">
          {filter === 'unlocked'
            ? 'No ranker badges earned yet. Answer 100 NCERT questions correctly to forge NCERT Initiate.'
            : 'Every Hardcore Mastery Badge is unlocked. True AIR-1 discipline.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <AnimatePresence mode="popLayout">
            {visibleBadges.map((badge, idx) => {
              const pct = Math.min(
                100,
                Math.round((badge.current / Math.max(1, badge.target)) * 100)
              );
              const tierStyle = TIER_STYLES[badge.tier];

              return (
                <motion.div
                  key={badge.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.22,
                    delay: Math.min(0.24, idx * 0.025),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -2 }}
                  className={`group p-4 rounded-2xl border-2 border-b-[4px] transition-colors flex flex-col justify-between gap-3.5 ${
                    badge.unlocked
                      ? `${tierStyle.cardBorder} bg-zinc-50/80 dark:bg-[#181922]`
                      : 'border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="shrink-0 transition-transform duration-200 ease-out group-hover:scale-[1.07]">
                        <MasteryBadgeSvg
                          id={badge.id}
                          unlocked={badge.unlocked}
                          className="w-12 h-12"
                        />
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        {badge.unlocked ? (
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] font-semibold ${tierStyle.text}`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Earned</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-mono tabular-nums text-zinc-400 dark:text-zinc-500">
                            <Lock className="w-3 h-3" />
                            <span>{pct}%</span>
                          </span>
                        )}
                        <span
                          className={`text-[10px] font-semibold uppercase tracking-wider ${
                            badge.unlocked
                              ? tierStyle.text
                              : 'text-zinc-400 dark:text-zinc-500'
                          }`}
                        >
                          {badge.tier}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3
                        className={`text-sm font-black leading-snug ${
                          badge.unlocked
                            ? 'text-zinc-900 dark:text-zinc-50'
                            : 'text-zinc-700 dark:text-zinc-300'
                        }`}
                      >
                        {badge.title}
                      </h3>
                      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                        {badge.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                      <span>{badge.category}</span>
                      <span className="text-right">
                        {badge.current.toLocaleString()} / {badge.target.toLocaleString()} {badge.unitLabel}
                      </span>
                    </div>
                    <div className="h-3 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden p-[2px]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{
                          duration: 0.55,
                          delay: 0.06 + idx * 0.025,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`relative h-full rounded-full overflow-hidden ${
                          badge.unlocked ? tierStyle.bar : 'bg-zinc-400 dark:bg-zinc-600'
                        }`}
                      >
                        <div className="absolute inset-x-1 top-0.5 h-1 rounded-full bg-white/30" />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </section>
  );
};
