import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  BookOpenCheck,
  CalendarCheck,
  CheckCircle2,
  Crown,
  Flame,
  Lock,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';

export interface MasteryBadgesProps {
  totalCorrect: number;
  totalAttempted: number;
  accuracy: number;
  activeDays: number;
  streak: number;
}

interface BadgeDefinition {
  id: string;
  title: string;
  category: 'Answers' | 'Activity' | 'Accuracy';
  description: string;
  current: number;
  target: number;
  unitLabel: string;
  unlocked: boolean;
  accent: 'emerald' | 'amber';
  icon: React.ReactNode;
}

export const MasteryBadges: React.FC<MasteryBadgesProps> = ({
  totalCorrect,
  totalAttempted,
  accuracy,
  activeDays,
  streak,
}) => {
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'in-progress'>('all');

  const badges: BadgeDefinition[] = useMemo(() => {
    const precisionQualified = totalAttempted >= 25 && accuracy >= 80;
    const precisionProgress =
      totalAttempted < 25 ? totalAttempted : Math.min(80, accuracy);
    const precisionTarget = totalAttempted < 25 ? 25 : 80;
    const precisionUnit =
      totalAttempted < 25 ? 'attempted (need 25)' : '% accuracy';

    return [
      {
        id: 'first-steps',
        title: 'First Steps',
        category: 'Answers',
        description: 'Answer 10 NCERT questions correctly',
        current: Math.min(totalCorrect, 10),
        target: 10,
        unitLabel: 'correct',
        unlocked: totalCorrect >= 10,
        accent: 'emerald',
        icon: <Sparkles className="w-4 h-4" />,
      },
      {
        id: 'ncert-scholar',
        title: 'NCERT Scholar',
        category: 'Answers',
        description: 'Answer 100 NCERT questions correctly',
        current: Math.min(totalCorrect, 100),
        target: 100,
        unitLabel: 'correct',
        unlocked: totalCorrect >= 100,
        accent: 'emerald',
        icon: <BookOpenCheck className="w-4 h-4" />,
      },
      {
        id: 'quiz-master',
        title: 'Quiz Master',
        category: 'Answers',
        description: 'Answer 300 NCERT questions correctly',
        current: Math.min(totalCorrect, 300),
        target: 300,
        unitLabel: 'correct',
        unlocked: totalCorrect >= 300,
        accent: 'amber',
        icon: <Crown className="w-4 h-4" />,
      },
      {
        id: 'zoology-authority',
        title: 'Zoology Authority',
        category: 'Answers',
        description: 'Answer 600 NCERT questions correctly',
        current: Math.min(totalCorrect, 600),
        target: 600,
        unitLabel: 'correct',
        unlocked: totalCorrect >= 600,
        accent: 'amber',
        icon: <Award className="w-4 h-4" />,
      },
      {
        id: 'consistent-performer',
        title: 'Consistent Performer',
        category: 'Activity',
        description: 'Practice across 3 active study days',
        current: Math.min(activeDays, 3),
        target: 3,
        unitLabel: 'days',
        unlocked: activeDays >= 3,
        accent: 'amber',
        icon: <Flame className="w-4 h-4" />,
      },
      {
        id: 'dedicated-learner',
        title: 'Dedicated Learner',
        category: 'Activity',
        description: 'Log 7 total active study days',
        current: Math.min(activeDays, 7),
        target: 7,
        unitLabel: 'days',
        unlocked: activeDays >= 7,
        accent: 'emerald',
        icon: <CalendarCheck className="w-4 h-4" />,
      },
      {
        id: 'iron-streak',
        title: 'Iron Streak',
        category: 'Activity',
        description: 'Maintain a 5-day consecutive streak',
        current: Math.min(streak, 5),
        target: 5,
        unitLabel: 'day streak',
        unlocked: streak >= 5,
        accent: 'amber',
        icon: <Zap className="w-4 h-4" />,
      },
      {
        id: 'precision-mind',
        title: 'Precision Mind',
        category: 'Accuracy',
        description: 'Hold 80%+ accuracy over 25+ questions',
        current: precisionQualified ? 80 : precisionProgress,
        target: precisionQualified ? 80 : precisionTarget,
        unitLabel: precisionQualified ? '% accuracy' : precisionUnit,
        unlocked: precisionQualified,
        accent: 'emerald',
        icon: <Target className="w-4 h-4" />,
      },
    ];
  }, [totalCorrect, totalAttempted, accuracy, activeDays, streak]);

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
    <section className="rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div>
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Award className="w-4 h-4 text-zinc-500" />
            <span>Mastery Badges</span>
            <span className="text-xs font-mono font-normal tabular-nums text-zinc-500 dark:text-zinc-400">
              · {unlockedCount} / {badges.length} earned
            </span>
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Awarded automatically from questions answered correctly and active study days
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 self-start sm:self-auto">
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
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === key
                  ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-xs'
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
            ? 'No badges unlocked yet. Answer 10 questions correctly to earn your First Steps badge.'
            : 'Every Mastery Badge is unlocked. Outstanding NCERT discipline.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <AnimatePresence mode="popLayout">
            {visibleBadges.map((badge, idx) => {
              const pct = Math.min(
                100,
                Math.round((badge.current / Math.max(1, badge.target)) * 100)
              );
              const iconBoxClass = badge.unlocked
                ? badge.accent === 'amber'
                  ? 'border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400'
                  : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-400 dark:text-zinc-600';

              const progressBarClass = badge.unlocked
                ? badge.accent === 'amber'
                  ? 'bg-amber-500'
                  : 'bg-emerald-500'
                : 'bg-zinc-400 dark:bg-zinc-600';

              return (
                <motion.div
                  key={badge.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.22,
                    delay: Math.min(0.24, idx * 0.03),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -2 }}
                  className={`p-4 rounded-xl border transition-colors flex flex-col justify-between gap-3.5 ${
                    badge.unlocked
                      ? 'border-zinc-300 dark:border-zinc-700 bg-zinc-50/70 dark:bg-[#17171B]'
                      : 'border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#131316]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${iconBoxClass}`}
                      >
                        {badge.icon}
                      </div>

                      {badge.unlocked ? (
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                            badge.accent === 'amber'
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-emerald-600 dark:text-emerald-400'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Earned</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-400 dark:text-zinc-500">
                          <Lock className="w-3 h-3" />
                          <span>{pct}%</span>
                        </span>
                      )}
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3
                          className={`text-sm font-semibold leading-snug ${
                            badge.unlocked
                              ? 'text-zinc-900 dark:text-zinc-50'
                              : 'text-zinc-700 dark:text-zinc-300'
                          }`}
                        >
                          {badge.title}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                        {badge.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                      <span>{badge.category}</span>
                      <span>
                        {badge.current} / {badge.target} {badge.unitLabel}
                      </span>
                    </div>
                    <div className="h-1 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.55, delay: 0.08 + idx * 0.03, ease: [0.22, 1, 0.36, 1] }}
                        className={`h-full rounded-full ${progressBarClass}`}
                      />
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
