import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  Clock,
  FlaskConical,
  Layers,
  NotebookPen,
  Play,
  Search,
  TrendingUp,
  Trophy,
  X,
} from 'lucide-react';
import {
  ALL_QUESTIONS,
  BOTANY_CHAPTERS,
  CHAPTERS,
  CHEMISTRY_CHAPTERS,
  PHYSICS_CHAPTERS,
  ZOOLOGY_CHAPTERS,
} from '../data';
import {
  ChapterMeta,
  ClassLevel,
  SECTION_SHORT_LABELS,
  SUBJECT_ACCENTS,
  SUBJECT_LABELS,
  SectionType,
  SubjectId,
  UserProgressState,
} from '../types/ncert';
import {
  ResumeCursorEntry,
  formatShortDate,
  getChapterResumePreview,
} from '../utils/storage';
import {
  NEET_TARGET_SEC_PER_QUESTION,
  loadSpeedAnalytics,
  predictNeetRankBand,
} from '../utils/speedAnalytics';
import { MasteryBadges } from './MasteryBadges';
import { MOTION_EASE } from './MotionPrimitives';
import { PerformanceTrendChart, TrendPoint } from './PerformanceTrendChart';
import { StudyGoalAndHeatmap } from './StudyGoalAndHeatmap';

const SubjectTabDnaIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4.5 2c0 3 7 3 7 6s-7 3-7 6" />
    <path d="M11.5 2c0 3-7 3-7 6s7 3 7 6" />
    <path d="M5.5 4.5h5M5.5 11.5h5" />
  </svg>
);

const SubjectTabLeafIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M13 3C7.5 3 3.5 6.2 3.5 11.5c0 .7.1 1.1.1 1.1s.5.1 1.1.1C10 12.7 13 8.8 13 3Z" />
    <path d="M3 13l5.5-5.5" />
  </svg>
);

const SubjectTabAtomIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="8" cy="8" r="1.2" fill="currentColor" stroke="none" />
    <ellipse cx="8" cy="8" rx="6" ry="2.6" transform="rotate(35 8 8)" />
    <ellipse cx="8" cy="8" rx="6" ry="2.6" transform="rotate(-35 8 8)" />
  </svg>
);

interface AnalysisViewProps {
  progress: UserProgressState;
  resumeCursors: Record<string, ResumeCursorEntry>;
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
    resumeCursors,
    onStartChapter,
    onStartMistakeDrill,
    onUpdateDailyGoal,
  }) => {
    const [trendMode, setTrendMode] = useState<'daily' | 'sessions'>('daily');
    const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
    const [classFilter, setClassFilter] = useState<'all' | ClassLevel>('all');
    const [chapterQuery, setChapterQuery] = useState('');

    const sectionStats = useMemo(() => {
      const sections: SectionType[] = ['liners', 'ar', 'mcq', 'pyq', 'module'];
      return sections.map((sec) => {
        const secQs = ALL_QUESTIONS.filter((q) => q.section === sec);
        const secAttempts = secQs
          .map((q) => progress.attempts[q.id])
          .filter(Boolean);
        const correct = secAttempts.filter((a) => a.isCorrect).length;
        const attempted = secAttempts.length;
        const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
        return {
          section: sec,
          label: SECTION_SHORT_LABELS[sec],
          total: secQs.length,
          attempted,
          correct,
          accuracy,
        };
      });
    }, [progress.attempts]);

    const chapterRows = useMemo(() => {
      return CHAPTERS.map((ch: ChapterMeta) => {
        const attemptedQs = ch.questions.filter((q) => Boolean(progress.attempts[q.id]));
        const correctQs = attemptedQs.filter((q) => progress.attempts[q.id]?.isCorrect);
        const attempted = attemptedQs.length;
        const correct = correctQs.length;
        const incorrect = attempted - correct;
        const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
        const score = correct * 4 - incorrect;
        const mistakeCount = ch.questions.filter(
          (q) => progress.mistakes[q.id] && progress.mistakes[q.id].status !== 'mastered'
        ).length;
        const completion =
          ch.questions.length > 0 ? Math.round((attempted / ch.questions.length) * 100) : 0;
        const resumePreview = getChapterResumePreview(ch, progress, resumeCursors, 'all');
        return {
          chapter: ch,
          attempted,
          total: ch.questions.length,
          correct,
          incorrect,
          accuracy,
          score,
          mistakeCount,
          completion,
          resumePreview,
        };
      });
    }, [progress, resumeCursors]);

    const filteredChapterRows = useMemo(() => {
      const q = chapterQuery.trim().toLowerCase();
      return chapterRows.filter((r) => {
        const subj: SubjectId = r.chapter.subject ?? 'zoology';
        if (subjectFilter !== 'all' && subj !== subjectFilter) return false;
        if (classFilter !== 'all' && r.chapter.classLevel !== classFilter) return false;
        if (
          q &&
          !r.chapter.title.toLowerCase().includes(q) &&
          !r.chapter.code.toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      });
    }, [chapterRows, subjectFilter, classFilter, chapterQuery]);

    const weakestChapter = useMemo(() => {
      const attemptedChapters = chapterRows.filter((r) => r.attempted >= 3);
      if (attemptedChapters.length === 0) return null;
      return [...attemptedChapters].sort((a, b) => a.accuracy - b.accuracy)[0];
    }, [chapterRows]);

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
      const masteredMistakes = Object.values(progress.mistakes).filter(
        (m) => m.status === 'mastered'
      ).length;
      let maxDailyAttempted = 0;
      for (const day of Object.values(progress.dailyActivity)) {
        if (day.attempted > maxDailyAttempted) {
          maxDailyAttempted = day.attempted;
        }
      }
      return {
        totalCorrect,
        totalAttempted,
        accuracy,
        activeDays: activeDates.length,
        streak,
        masteredMistakes,
        maxDailyAttempted,
      };
    }, [progress.attempts, progress.dailyActivity, progress.mistakes]);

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

    const speedRows = useMemo(() => {
      const raw = loadSpeedAnalytics();
      const subjects: SubjectId[] = ['zoology', 'botany', 'chemistry', 'physics'];
      return subjects.map((subj) => {
        const entry = raw[subj];
        const avgSec = entry.count > 0 ? Math.round(entry.totalSec / entry.count) : null;
        const targetSec = NEET_TARGET_SEC_PER_QUESTION[subj];
        return {
          subject: subj,
          label: SUBJECT_LABELS[subj],
          accent: SUBJECT_ACCENTS[subj],
          count: entry.count,
          avgSec,
          targetSec,
          withinPace: avgSec !== null ? avgSec <= targetSec : null,
        };
      });
    }, [progress.attempts]);

    const rankProjection = useMemo(() => {
      // Blend recent timed mock sessions (when available) with overall PCB accuracy
      const recentTests = progress.sessions.filter((s) => s.mode === 'test' && s.attempted >= 10);
      let estimatedAccuracy = badgeStats.accuracy;
      let basis = 'overall NCERT accuracy';
      if (recentTests.length > 0) {
        const lastThree = recentTests.slice(-3);
        const avgTestAcc = Math.round(
          lastThree.reduce((acc, s) => acc + s.accuracy, 0) / lastThree.length
        );
        estimatedAccuracy = Math.round(avgTestAcc * 0.65 + badgeStats.accuracy * 0.35);
        basis = `${lastThree.length} recent timed mock${lastThree.length > 1 ? 's' : ''} + overall accuracy`;
      }
      const projectedScore =
        badgeStats.totalAttempted >= 5
          ? Math.max(0, Math.min(720, Math.round((estimatedAccuracy / 100) * 900 - 180)))
          : 0;
      return {
        hasData: badgeStats.totalAttempted >= 5,
        basis,
        prediction: predictNeetRankBand(projectedScore),
      };
    }, [badgeStats.accuracy, badgeStats.totalAttempted, progress.sessions]);

    return (
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 flex items-center gap-2.5">
              <BarChart3 className="w-6 h-6 text-emerald-500" />
              <span>Performance Analysis</span>
            </h1>
          </div>

          {activeMistakesCount > 0 && (
            <button
              type="button"
              onClick={onStartMistakeDrill}
              className="px-4 py-2.5 text-xs sm:text-sm font-extrabold rounded-xl border-2 border-b-[4px] border-amber-500/70 border-b-amber-600 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-500/25 active:translate-y-[2px] active:border-b-2 transition-all whitespace-nowrap shrink-0 inline-flex items-center gap-2 cursor-pointer"
            >
              <NotebookPen className="w-4 h-4 text-amber-500" />
              <span>Drill {activeMistakesCount} Active {activeMistakesCount === 1 ? 'Mistake' : 'Mistakes'}</span>
            </button>
          )}
        </div>

        {/* 0. NEET Score-to-Rank Predictor & Subject Speed Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* NEET Score-to-Rank Predictor */}
          <div className="p-6 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] flex flex-col justify-between gap-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>NEET SCORE-TO-RANK PREDICTOR</span>
                </div>
                <h2 className="mt-1 text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-50">
                  Projected All-India Standing
                </h2>
              </div>
              {rankProjection.hasData && (
                <span className="px-2.5 py-1 rounded-xl border-2 border-b-[3px] border-emerald-500/40 bg-emerald-500/10 text-xs font-mono font-extrabold text-emerald-700 dark:text-emerald-300">
                  {rankProjection.prediction.percentileBand}
                </span>
              )}
            </div>

            {rankProjection.hasData ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <p className="text-3xl sm:text-4xl font-black font-mono tabular-nums tracking-tight text-zinc-900 dark:text-zinc-50">
                      {rankProjection.prediction.projectedScore}
                      <span className="text-base font-bold text-zinc-400 dark:text-zinc-500">
                        {' '}
                        / 720
                      </span>
                    </p>
                    <p className="mt-1 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                      Est. {rankProjection.prediction.rankBand}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
                      {rankProjection.prediction.collegeTier}
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                      Based on {rankProjection.basis}
                    </p>
                  </div>
                </div>
                <div className="h-3.5 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden p-[2px]">
                  <div
                    className="relative h-full rounded-full bg-gradient-to-r from-amber-500 via-emerald-500 to-emerald-400 transition-all duration-500 overflow-hidden"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.round((rankProjection.prediction.projectedScore / 720) * 100)
                      )}%`,
                    }}
                  >
                    <div className="absolute inset-x-1.5 top-0.5 h-1 rounded-full bg-white/30" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl border-2 border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#17171B] text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Attempt at least <strong className="text-zinc-800 dark:text-zinc-200">5 NCERT questions</strong> to unlock your live NEET /720 projected score, percentile, and All-India Rank band.
              </div>
            )}
          </div>

          {/* Per-Question Subject Speed Analytics */}
          <div className="p-6 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] space-y-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-600 dark:text-sky-400">
                <Clock className="w-3.5 h-3.5" />
                <span>EXAM SPEED ANALYTICS</span>
              </div>
              <h2 className="mt-1 text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-50">
                Avg Seconds / Question vs NEET Pace
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Target pace: Bio ≤ 30s · Chem ≤ 50s · Physics ≤ 75s
              </p>
            </div>

            <div className="space-y-3">
              {speedRows.map((row) => {
                const ratio =
                  row.avgSec !== null
                    ? Math.min(100, Math.round((row.avgSec / (row.targetSec * 1.5)) * 100))
                    : 0;
                return (
                  <div key={row.subject} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800 dark:text-zinc-200">
                        <span className={`w-2 h-2 rounded-full ${row.accent.dot}`} />
                        <span>{row.label}</span>
                      </span>
                      <span className="font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                        {row.avgSec !== null ? (
                          <>
                            <strong
                              className={
                                row.withinPace
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-amber-600 dark:text-amber-400'
                              }
                            >
                              {row.avgSec}s/Q
                            </strong>{' '}
                            <span>(target ≤ {row.targetSec}s · {row.count} {row.count === 1 ? 'Q' : 'Qs'})</span>
                          </>
                        ) : (
                          <span>No timing data yet · target ≤ {row.targetSec}s</span>
                        )}
                      </span>
                    </div>
                    <div className="h-3 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden p-[2px]">
                      <div
                        className={`relative h-full rounded-full transition-all duration-500 overflow-hidden ${row.accent.bar}`}
                        style={{ width: `${row.avgSec !== null ? Math.max(8, ratio) : 0}%` }}
                      >
                        <div className="absolute inset-x-1 top-0.5 h-1 rounded-full bg-white/30" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 1. Weak-Topic Priority Radar */}
        <div className="p-6 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-600 dark:text-amber-400">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>WEAK-TOPIC PRIORITY RADAR</span>
              </div>
              <h2 className="mt-1 text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-50">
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
                className="px-4 py-2 text-xs font-extrabold rounded-xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white hover:bg-emerald-400 active:translate-y-[2px] active:border-b-2 transition-all whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer shrink-0"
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

                    <div className="max-w-md h-3 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden p-[2px]">
                      <div
                        className={`relative h-full rounded-full overflow-hidden ${
                          item.accuracy >= 75
                            ? 'bg-emerald-500'
                            : item.accuracy >= 50
                            ? 'bg-amber-500'
                            : 'bg-red-500'
                        }`}
                        style={{ width: `${Math.max(4, item.accuracy)}%` }}
                      >
                        <div className="absolute inset-x-1 top-0.5 h-1 rounded-full bg-white/30" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        onStartChapter(item.chapterId, 'study', 'all')
                      }
                      className="px-3.5 py-2 text-xs font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-950 bg-zinc-50 dark:bg-[#181922] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-[#1E202C] active:translate-y-[1px] active:border-b-2 transition-all whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer"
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

        {/* 1B. Section Accuracy Breakdown */}
        <div className="p-6 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100">
                Section Accuracy
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Mastery across NCERT Liners, A&amp;R, MCQs &amp; 37 Years PYQs
              </p>
            </div>
            {weakestChapter ? (
              <div className="flex items-center gap-3 text-xs">
                <span className="text-zinc-500 dark:text-zinc-400">
                  Needs focus:{' '}
                  <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">
                    {weakestChapter.chapter.shortTitle}
                  </strong>{' '}
                  <span className="font-mono tabular-nums">
                    ({weakestChapter.accuracy}% · {weakestChapter.attempted} {weakestChapter.attempted === 1 ? 'Q' : 'Qs'})
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => onStartChapter(weakestChapter.chapter.id, 'study')}
                  className="h-9 px-3.5 rounded-xl border-2 border-b-[3px] border-indigo-700 border-b-indigo-800 text-xs font-extrabold bg-indigo-500 text-white hover:bg-indigo-400 active:translate-y-[1px] active:border-b-2 whitespace-nowrap shrink-0 cursor-pointer transition-all"
                >
                  Revise
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onStartChapter('ch1', 'study')}
                className="h-9 px-3.5 rounded-xl border-2 border-b-[3px] border-indigo-700 border-b-indigo-800 text-xs font-extrabold bg-indigo-500 text-white hover:bg-indigo-400 active:translate-y-[1px] active:border-b-2 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto transition-all"
              >
                Start Ch. 1
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            {sectionStats.map((sec) => (
              <div key={sec.section}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-zinc-800 dark:text-zinc-200">
                    {sec.label}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                    {sec.attempted > 0 ? `${sec.accuracy}%` : '—'} · {sec.attempted}/{sec.total}
                  </span>
                </div>
                <div className="mt-2 h-3 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden p-[2px]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${sec.attempted > 0 ? sec.accuracy : 0}%` }}
                    transition={{ duration: 0.45, delay: 0.06, ease: MOTION_EASE }}
                    className={`relative h-full rounded-full overflow-hidden ${
                      sec.accuracy >= 75
                        ? 'bg-emerald-500'
                        : sec.accuracy >= 50
                        ? 'bg-amber-500'
                        : sec.attempted > 0
                        ? 'bg-red-500'
                        : 'bg-zinc-300 dark:bg-zinc-700'
                    }`}
                  >
                    <div className="absolute inset-x-1 top-0.5 h-1 rounded-full bg-white/30" />
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Chapterwise Mastery Matrix */}
        <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-zinc-100 dark:border-zinc-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100">
                  Chapterwise Mastery Matrix
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  <span className="font-mono tabular-nums">{ZOOLOGY_CHAPTERS.length}</span> Zoology ·{' '}
                  <span className="font-mono tabular-nums">{BOTANY_CHAPTERS.length}</span> Botany ·{' '}
                  <span className="font-mono tabular-nums">{CHEMISTRY_CHAPTERS.length}</span> Chemistry ·{' '}
                  <span className="font-mono tabular-nums">{PHYSICS_CHAPTERS.length}</span> Physics active chapters
                </p>
              </div>

              {/* Live chapter search */}
              <div className="relative w-full sm:w-60 shrink-0">
                <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={chapterQuery}
                  onChange={(e) => setChapterQuery(e.target.value)}
                  placeholder="Filter chapters..."
                  aria-label="Filter chapters in mastery matrix"
                  className="w-full h-9 pl-8 pr-8 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#181922] text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400"
                />
                {chapterQuery && (
                  <button
                    type="button"
                    onClick={() => setChapterQuery('')}
                    aria-label="Clear chapter filter"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 min-w-0 max-w-full">
              <div
                role="tablist"
                aria-label="Filter chapters by subject"
                className="flex flex-nowrap items-center gap-1 p-1 rounded-xl bg-zinc-100/90 dark:bg-[#191B26] border border-zinc-200/90 dark:border-zinc-800/90 shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {(
                  [
                    {
                      id: 'all' as const,
                      label: 'All',
                      count: CHAPTERS.length,
                      Icon: Layers,
                      activeBg: 'bg-[#1E1B5E] dark:bg-indigo-500',
                      iconColor: 'text-zinc-500 dark:text-zinc-400',
                    },
                    {
                      id: 'zoology' as const,
                      label: 'Zoology',
                      count: ZOOLOGY_CHAPTERS.length,
                      Icon: SubjectTabDnaIcon,
                      activeBg: 'bg-rose-500 dark:bg-rose-500',
                      iconColor: 'text-rose-500 dark:text-rose-400',
                    },
                    {
                      id: 'botany' as const,
                      label: 'Botany',
                      count: BOTANY_CHAPTERS.length,
                      Icon: SubjectTabLeafIcon,
                      activeBg: 'bg-emerald-600 dark:bg-emerald-500',
                      iconColor: 'text-emerald-500 dark:text-emerald-400',
                    },
                    {
                      id: 'chemistry' as const,
                      label: 'Chemistry',
                      count: CHEMISTRY_CHAPTERS.length,
                      Icon: FlaskConical,
                      activeBg: 'bg-sky-500 dark:bg-sky-500',
                      iconColor: 'text-sky-500 dark:text-sky-400',
                    },
                    {
                      id: 'physics' as const,
                      label: 'Physics',
                      count: PHYSICS_CHAPTERS.length,
                      Icon: SubjectTabAtomIcon,
                      activeBg: 'bg-indigo-600 dark:bg-indigo-500',
                      iconColor: 'text-indigo-500 dark:text-indigo-400',
                    },
                  ] as const
                ).map(({ id: subj, label, count, Icon, activeBg, iconColor }) => {
                  const active = subjectFilter === subj;
                  return (
                    <button
                      key={subj}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSubjectFilter(subj)}
                      className={`relative h-8 px-3 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60 ${
                        active
                          ? 'text-white'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-white/60 dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="analysis-subject-pill"
                          transition={{ duration: 0.2, ease: MOTION_EASE }}
                          className={`absolute inset-0 rounded-lg shadow-xs ${activeBg}`}
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        <Icon
                          className={`w-3.5 h-3.5 shrink-0 ${
                            active ? 'text-white/95' : iconColor
                          }`}
                        />
                        <span>{label}</span>
                        <span
                          className={`font-mono text-[10px] tabular-nums ${
                            active
                              ? 'text-white/80'
                              : 'text-zinc-400 dark:text-zinc-500'
                          }`}
                        >
                          {count}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
                {(['all', 'Class XI', 'Class XII'] as const).map((lvl) => {
                  const active = classFilter === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setClassFilter(lvl)}
                      className={`relative px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'text-white'
                          : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="analysis-class-pill"
                          transition={{ duration: 0.22, ease: MOTION_EASE }}
                          className="absolute inset-0 rounded-md bg-[#1E1B5E] dark:bg-indigo-500 shadow-xs"
                        />
                      )}
                      <span className="relative z-10">
                        {lvl === 'all' ? 'All Classes' : lvl}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            {filteredChapterRows.length === 0 ? (
              <div className="py-10 px-6 text-center space-y-2">
                <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                  No chapters match your filter
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubjectFilter('all');
                    setClassFilter('all');
                    setChapterQuery('');
                  }}
                  className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    <th className="py-3 px-6">Chapter</th>
                    <th className="py-3 px-4 text-right">Attempted</th>
                    <th className="py-3 px-4 text-right">Accuracy</th>
                    <th className="py-3 px-4 text-right">Net Score</th>
                    <th className="py-3 px-4 text-right">Mistakes</th>
                    <th className="py-3 px-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/70 text-sm">
                  {filteredChapterRows.map((row) => (
                    <tr
                      key={row.chapter.id}
                      className="hover:bg-[#F8F9FD] dark:hover:bg-[#191B24] transition-colors"
                    >
                      <td className="py-3.5 px-6">
                        <div className="font-medium text-zinc-900 dark:text-zinc-100">
                          <span className="font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500 mr-2.5">
                            {row.chapter.code.padStart(2, '0')}
                          </span>
                          {row.chapter.title}
                        </div>
                        <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 pl-6 flex items-center gap-1.5">
                          <span
                            className={`font-medium ${
                              SUBJECT_ACCENTS[row.chapter.subject ?? 'zoology'].text
                            }`}
                          >
                            {SUBJECT_LABELS[row.chapter.subject ?? 'zoology']}
                          </span>
                          <span>
                            · {row.chapter.classLevel} ·{' '}
                            <span className="font-mono tabular-nums">{row.completion}%</span> completed
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs tabular-nums text-zinc-700 dark:text-zinc-300">
                        {row.attempted} / {row.total}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs tabular-nums">
                        {row.attempted > 0 ? (
                          <span
                            className={
                              row.accuracy >= 75
                                ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                                : row.accuracy >= 50
                                ? 'text-amber-600 dark:text-amber-400 font-medium'
                                : 'text-red-600 dark:text-red-400 font-medium'
                            }
                          >
                            {row.accuracy}%
                          </span>
                        ) : (
                          <span className="text-zinc-400 dark:text-zinc-600">—</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs tabular-nums text-zinc-700 dark:text-zinc-300">
                        {row.attempted > 0 ? (row.score >= 0 ? `+${row.score}` : row.score) : '—'}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs tabular-nums">
                        {row.mistakeCount > 0 ? (
                          <span className="text-amber-600 dark:text-amber-400">{row.mistakeCount}</span>
                        ) : (
                          <span className="text-zinc-400 dark:text-zinc-600">0</span>
                        )}
                      </td>
                      <td className="py-3.5 px-6 text-right">
                        <button
                          type="button"
                          onClick={() => onStartChapter(row.chapter.id, 'study')}
                          className="text-xs font-semibold text-[#1E1B5E] dark:text-indigo-300 hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
                        >
                          {row.resumePreview.canResume ? (
                            <>
                              Resume{' '}
                              <span className="font-mono tabular-nums">
                                Q.{row.resumePreview.questionNumber}
                              </span>
                            </>
                          ) : (
                            'Practice'
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* 3. 16-Week Study Activity Heatmap */}
        <StudyGoalAndHeatmap
          mode="heatmap-only"
          dailyActivity={progress.dailyActivity}
          dailyGoal={progress.dailyGoal}
          onUpdateDailyGoal={onUpdateDailyGoal}
        />

        {/* 3. Performance Trends Over Time */}
        <div className="p-6 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-500" />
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
          masteredMistakes={badgeStats.masteredMistakes}
          maxDailyAttempted={badgeStats.maxDailyAttempted}
        />
      </div>
    );
  }
);
