import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  NotebookPen,
  Play,
  TrendingUp,
} from 'lucide-react';
import { CHAPTERS } from '../data';
import {
  SUBJECT_LABELS,
  SectionType,
  UserProgressState,
} from '../types/ncert';
import { formatShortDate } from '../utils/storage';
import { MasteryBadges } from './MasteryBadges';
import { PerformanceTrendChart, TrendPoint } from './PerformanceTrendChart';
import { StudyGoalAndHeatmap } from './StudyGoalAndHeatmap';

interface AnalysisViewProps {
  progress: UserProgressState;
  onStartChapter: (
    chapterId: string,
    mode: 'study' | 'test',
    section?: SectionType | 'all',
    options?: { startFromBeginning?: boolean; resumeQuestionId?: string }
  ) => void;
  onStartMistakeDrill: () => void;
  onUpdateDailyGoal: (goal: number) => void;
}

export const AnalysisView: React.FC<AnalysisViewProps> = React.memo(
  ({
    progress,
    onStartChapter,
    onStartMistakeDrill,
    onUpdateDailyGoal,
  }) => {
    const [trendMode, setTrendMode] = useState<'daily' | 'sessions'>('daily');

    // Weak-Topic Priority Radar calculation (Top weak chapters needing immediate focus)
    const weakChapters = useMemo(() => {
      const chapterScores: {
        chapterId: string;
        title: string;
        code: string;
        subjectLabel: string;
        classLevel: string;
        attempted: number;
        totalQuestions: number;
        accuracy: number;
        activeMistakes: number;
        priorityScore: number;
      }[] = [];

      const attemptsByChapter: Record<
        string,
        { total: number; correct: number }
      > = {};
      for (const att of Object.values(progress.attempts)) {
        const entry = attemptsByChapter[att.chapterId] ?? {
          total: 0,
          correct: 0,
        };
        entry.total += 1;
        if (att.isCorrect) entry.correct += 1;
        attemptsByChapter[att.chapterId] = entry;
      }

      const mistakesByChapter: Record<string, number> = {};
      for (const m of Object.values(progress.mistakes)) {
        if (m.status !== 'mastered') {
          mistakesByChapter[m.chapterId] =
            (mistakesByChapter[m.chapterId] || 0) + 1;
        }
      }

      for (const ch of CHAPTERS) {
        const att = attemptsByChapter[ch.id] ?? { total: 0, correct: 0 };
        const activeMistakes = mistakesByChapter[ch.id] || 0;
        if (att.total === 0 && activeMistakes === 0) continue;

        const accuracy =
          att.total > 0 ? Math.round((att.correct / att.total) * 100) : 0;
        // Higher priorityScore = weaker chapter (more active mistakes + lower accuracy)
        const priorityScore = activeMistakes * 25 + (100 - accuracy);

        if (activeMistakes > 0 || accuracy < 80) {
          chapterScores.push({
            chapterId: ch.id,
            title: ch.title,
            code: ch.code,
            subjectLabel: SUBJECT_LABELS[ch.subject ?? 'zoology'],
            classLevel: ch.classLevel,
            attempted: att.total,
            totalQuestions: ch.questions.length,
            accuracy,
            activeMistakes,
            priorityScore,
          });
        }
      }

      chapterScores.sort((a, b) => b.priorityScore - a.priorityScore);
      return chapterScores.slice(0, 5);
    }, [progress.attempts, progress.mistakes]);

    const activeMistakesCount = useMemo(
      () =>
        Object.values(progress.mistakes).filter((m) => m.status !== 'mastered')
          .length,
      [progress.mistakes]
    );

    const badgeStats = useMemo(() => {
      const attemptList = Object.values(progress.attempts);
      const totalAttempted = attemptList.length;
      const totalCorrect = attemptList.filter((a) => a.isCorrect).length;
      const accuracy =
        totalAttempted > 0
          ? Math.round((totalCorrect / totalAttempted) * 100)
          : 0;
      const activeDates = Object.keys(progress.dailyActivity)
        .filter((d) => progress.dailyActivity[d].attempted > 0)
        .sort()
        .reverse();
      let streak = 0;
      if (activeDates.length > 0) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        for (let i = 0; i < 365; i++) {
          const check = new Date(today);
          check.setDate(today.getDate() - i);
          const key = `${check.getFullYear()}-${String(
            check.getMonth() + 1
          ).padStart(2, '0')}-${String(check.getDate()).padStart(2, '0')}`;
          if (progress.dailyActivity[key]?.attempted > 0) {
            streak++;
          } else if (i > 0) {
            break;
          }
        }
      }
      return {
        totalCorrect,
        totalAttempted,
        accuracy,
        activeDays: activeDates.length,
        streak,
      };
    }, [progress.attempts, progress.dailyActivity]);

    const trendPoints: TrendPoint[] = useMemo(() => {
      if (trendMode === 'sessions') {
        return [...progress.sessions].slice(-14).map((s, idx) => ({
          id: s.id,
          label: `#${idx + 1} · ${formatShortDate(s.timestamp)}`,
          sublabel: `${s.chapterLabel} (${
            s.mode === 'test' ? 'Timed Test' : 'Study'
          })`,
          accuracy: s.accuracy,
          attempted: s.attempted,
          scoreLabel: `${s.score >= 0 ? '+' : ''}${s.score} pts`,
        }));
      }

      return Object.values(progress.dailyActivity)
        .filter((d) => d.attempted > 0)
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(-14)
        .map((d) => {
          const acc = Math.round((d.correct / d.attempted) * 100);
          return {
            id: d.date,
            label: formatShortDate(`${d.date}T12:00:00`),
            sublabel: `${d.correct} correct, ${d.incorrect} wrong`,
            accuracy: acc,
            attempted: d.attempted,
            scoreLabel: `${d.scoreDelta >= 0 ? '+' : ''}${d.scoreDelta} pts`,
          };
        });
    }, [progress.dailyActivity, progress.sessions, trendMode]);

    return (
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
              DEEP DIAGNOSTICS · PRIORITY RADAR · ACTIVITY &amp; ACCURACY TRENDS
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 flex items-center gap-2.5">
              <BarChart3 className="w-6 h-6 text-emerald-500" />
              <span>Performance Analysis</span>
            </h1>
          </div>

          {activeMistakesCount > 0 && (
            <button
              type="button"
              onClick={onStartMistakeDrill}
              className="px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 cursor-pointer"
            >
              <NotebookPen className="w-4 h-4 text-amber-500" />
              <span>Drill {activeMistakesCount} Active Mistakes</span>
            </button>
          )}
        </div>

        {/* 1. Weak-Topic Priority Radar */}
        <div className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-600 dark:text-amber-400">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>WEAK-TOPIC PRIORITY RADAR</span>
              </div>
              <h2 className="mt-1 text-base sm:text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                Chapters Needing Immediate Revision
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Automatically ranked by active mistakes and low chapter accuracy so you know what to fix next
              </p>
            </div>
          </div>

          {weakChapters.length === 0 ? (
            <div className="p-5 rounded-xl border border-zinc-200/70 dark:border-zinc-800/80 bg-zinc-50/60 dark:bg-[#16161A] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  No weak or high-mistake chapters detected yet
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  As you practice chapters or take timed mock tests, this radar automatically prioritizes your weakest chapters here.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartChapter('chem-ch1', 'study', 'all')}
                className="px-3.5 py-2 text-xs font-medium rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Start Chapter Practice</span>
              </button>
            </div>
          ) : (
            <div className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
              {weakChapters.map((item, idx) => (
                <div
                  key={item.chapterId}
                  className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono font-semibold text-amber-600 dark:text-amber-400">
                        #{idx + 1}
                      </span>
                      <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                        {item.title}
                      </span>
                      <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                        ({item.subjectLabel} · Ch. {item.code} · {item.classLevel})
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                      <span>
                        Accuracy:{' '}
                        <strong
                          className={
                            item.accuracy >= 75
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : item.accuracy >= 50
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-red-600 dark:text-red-400'
                          }
                        >
                          {item.accuracy}%
                        </strong>
                      </span>
                      <span>
                        Attempted: {item.attempted}/{item.totalQuestions}
                      </span>
                      {item.activeMistakes > 0 && (
                        <span className="text-amber-600 dark:text-amber-400">
                          {item.activeMistakes} active mistake
                          {item.activeMistakes > 1 ? 's' : ''}
                        </span>
                      )}
                    </div>

                    <div className="max-w-md h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          item.accuracy >= 75
                            ? 'bg-emerald-500'
                            : item.accuracy >= 50
                            ? 'bg-amber-500'
                            : 'bg-red-500'
                        }`}
                        style={{ width: `${Math.max(4, item.accuracy)}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        onStartChapter(item.chapterId, 'study', 'all')
                      }
                      className="px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181D] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Fix Chapter</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 2. 16-Week Study Activity Heatmap */}
        <StudyGoalAndHeatmap
          mode="heatmap-only"
          dailyActivity={progress.dailyActivity}
          dailyGoal={progress.dailyGoal}
          onUpdateDailyGoal={onUpdateDailyGoal}
        />

        {/* 3. Performance Trends Over Time */}
        <div className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-zinc-500" />
                <span>Performance Trends Over Time</span>
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Track accuracy progression across daily study logs and timed test sessions
              </p>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
              {(
                [
                  ['daily', 'Daily Accuracy'],
                  ['sessions', `Sessions (${progress.sessions.length})`],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  onClick={() => setTrendMode(mode)}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    trendMode === mode
                      ? 'text-zinc-900 dark:text-zinc-100'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  {trendMode === mode && (
                    <motion.span
                      layoutId="analysis-trend-indicator"
                      transition={{
                        type: 'spring',
                        stiffness: 450,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              ))}
            </div>
          </div>

          <PerformanceTrendChart
            points={trendPoints}
            emptyMessage={
              trendMode === 'daily'
                ? 'Attempt your first NCERT question to start tracking daily accuracy trends.'
                : 'Finish a Timed Test or log a Study session to plot session-by-session performance trends.'
            }
          />
        </div>

        {/* 4. Mastery Badges */}
        <MasteryBadges
          totalCorrect={badgeStats.totalCorrect}
          totalAttempted={badgeStats.totalAttempted}
          accuracy={badgeStats.accuracy}
          activeDays={badgeStats.activeDays}
          streak={badgeStats.streak}
        />
      </div>
    );
  }
);
