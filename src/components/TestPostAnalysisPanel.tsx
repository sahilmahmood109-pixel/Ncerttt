import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  Gauge,
  Layers,
  SlidersHorizontal,
  Target,
  TrendingUp,
  XCircle,
  Zap,
} from 'lucide-react';
import { CHAPTER_BY_ID } from '../data';
import {
  Question,
  SECTION_SHORT_LABELS,
  SUBJECT_ACCENTS,
  SUBJECT_LABELS,
  SectionType,
  SubjectId,
} from '../types/ncert';
import { formatDuration } from '../utils/storage';
import {
  NEET_TARGET_SEC_PER_QUESTION,
  predictNeetRankBand,
} from '../utils/speedAnalytics';

export type ReviewBehaviorFilter = 'all' | 'rushed-wrong' | 'slow';

interface TestPostAnalysisPanelProps {
  questions: Question[];
  testAnswers: Record<string, number>;
  timeByQuestionSec: Record<string, number>;
  totalDurationSec: number;
  activeSubjectFilter: SubjectId | 'all';
  activeSectionFilter: SectionType | 'all';
  activeChapterFilter: string | 'all';
  activeBehaviorFilter: ReviewBehaviorFilter;
  onFilterBySubject: (subject: SubjectId | 'all') => void;
  onFilterBySection: (section: SectionType | 'all') => void;
  onFilterByChapter: (
    chapterId: string | 'all',
    status?: 'all' | 'incorrect' | 'correct' | 'unattempted'
  ) => void;
  onFilterByBehavior: (filter: ReviewBehaviorFilter) => void;
  onStartFocusedDrill?: (
    title: string,
    questions: Question[],
    mode?: 'study' | 'test'
  ) => void;
  onOpenChapterStudy?: (chapterId: string) => void;
}

interface SubjectRow {
  subject: SubjectId;
  label: string;
  total: number;
  attempted: number;
  correct: number;
  incorrect: number;
  skipped: number;
  netScore: number;
  maxScore: number;
  negLost: number;
  accuracy: number;
  avgSec: number;
  targetSec: number;
}

interface SectionRow {
  section: SectionType;
  label: string;
  total: number;
  attempted: number;
  correct: number;
  incorrect: number;
  skipped: number;
  netScore: number;
  negLost: number;
  accuracy: number;
}

interface ChapterRow {
  chapterId: string;
  code: string;
  title: string;
  subject: SubjectId;
  total: number;
  attempted: number;
  correct: number;
  incorrect: number;
  skipped: number;
  netScore: number;
  negLost: number;
  accuracy: number;
  avgSec: number;
}

const SUBJECT_ORDER: SubjectId[] = ['zoology', 'botany', 'chemistry', 'physics'];
const SECTION_ORDER: SectionType[] = ['liners', 'ar', 'mcq', 'pyq', 'module'];

function accuracyToneClasses(accuracy: number, attempted: number): string {
  if (attempted === 0) return 'text-zinc-500 dark:text-zinc-400';
  if (accuracy >= 80) return 'text-emerald-700 dark:text-emerald-300';
  if (accuracy >= 55) return 'text-amber-700 dark:text-amber-300';
  return 'text-rose-700 dark:text-rose-300';
}

function barToneClass(accuracy: number, attempted: number): string {
  if (attempted === 0) return 'bg-zinc-300 dark:bg-zinc-700';
  if (accuracy >= 80) return 'bg-emerald-500 dark:bg-emerald-400';
  if (accuracy >= 55) return 'bg-amber-500 dark:bg-amber-400';
  return 'bg-rose-500 dark:bg-rose-400';
}

export const TestPostAnalysisPanel: React.FC<TestPostAnalysisPanelProps> = React.memo(
  ({
    questions,
    testAnswers,
    timeByQuestionSec,
    totalDurationSec,
    activeSubjectFilter,
    activeSectionFilter,
    activeChapterFilter,
    activeBehaviorFilter,
    onFilterBySubject,
    onFilterBySection,
    onFilterByChapter,
    onFilterByBehavior,
    onStartFocusedDrill,
    onOpenChapterStudy,
  }) => {
    const [showAllChapters, setShowAllChapters] = useState(false);

    const analytics = useMemo(() => {
      let attempted = 0;
      let correct = 0;
      let incorrect = 0;
      let skipped = 0;

      let correctTimeSum = 0;
      let correctTimedCount = 0;
      let wrongTimeSum = 0;
      let wrongTimedCount = 0;
      let skippedTimeSum = 0;
      let skippedTimedCount = 0;

      const wrongQuestions: Question[] = [];
      const missedOrSkippedQuestions: Question[] = [];
      const rushedWrongQuestions: Question[] = [];
      const slowQuestions: Question[] = [];

      const bySubject = new Map<
        SubjectId,
        {
          total: number;
          attempted: number;
          correct: number;
          incorrect: number;
          skipped: number;
          timeSum: number;
          timedCount: number;
        }
      >();

      const bySection = new Map<
        SectionType,
        {
          total: number;
          attempted: number;
          correct: number;
          incorrect: number;
          skipped: number;
        }
      >();

      const byChapter = new Map<
        string,
        {
          total: number;
          attempted: number;
          correct: number;
          incorrect: number;
          skipped: number;
          timeSum: number;
          timedCount: number;
        }
      >();

      for (const q of questions) {
        const ch = CHAPTER_BY_ID[q.chapterId];
        const subj: SubjectId = ch?.subject ?? 'zoology';
        const ans = testAnswers[q.id];
        const isSkipped = ans === undefined;
        const isCorrect = !isSkipped && ans === q.correctIndex;
        const isWrong = !isSkipped && !isCorrect;
        const spent = timeByQuestionSec[q.id] ?? 0;
        const targetSec = NEET_TARGET_SEC_PER_QUESTION[subj];

        if (isSkipped) {
          skipped += 1;
          missedOrSkippedQuestions.push(q);
          if (spent > 0) {
            skippedTimeSum += spent;
            skippedTimedCount += 1;
          }
        } else {
          attempted += 1;
          if (isCorrect) {
            correct += 1;
            if (spent > 0) {
              correctTimeSum += spent;
              correctTimedCount += 1;
            }
          } else {
            incorrect += 1;
            wrongQuestions.push(q);
            missedOrSkippedQuestions.push(q);
            if (spent > 0) {
              wrongTimeSum += spent;
              wrongTimedCount += 1;
            }
            if (spent > 0 && spent <= 8) {
              rushedWrongQuestions.push(q);
            }
          }
        }

        if (spent > targetSec) {
          slowQuestions.push(q);
        }

        const sAcc = bySubject.get(subj) ?? {
          total: 0,
          attempted: 0,
          correct: 0,
          incorrect: 0,
          skipped: 0,
          timeSum: 0,
          timedCount: 0,
        };
        sAcc.total += 1;
        if (isSkipped) sAcc.skipped += 1;
        else {
          sAcc.attempted += 1;
          if (isCorrect) sAcc.correct += 1;
          if (isWrong) sAcc.incorrect += 1;
        }
        if (spent > 0) {
          sAcc.timeSum += spent;
          sAcc.timedCount += 1;
        }
        bySubject.set(subj, sAcc);

        const secAcc = bySection.get(q.section) ?? {
          total: 0,
          attempted: 0,
          correct: 0,
          incorrect: 0,
          skipped: 0,
        };
        secAcc.total += 1;
        if (isSkipped) secAcc.skipped += 1;
        else {
          secAcc.attempted += 1;
          if (isCorrect) secAcc.correct += 1;
          if (isWrong) secAcc.incorrect += 1;
        }
        bySection.set(q.section, secAcc);

        const chAcc = byChapter.get(q.chapterId) ?? {
          total: 0,
          attempted: 0,
          correct: 0,
          incorrect: 0,
          skipped: 0,
          timeSum: 0,
          timedCount: 0,
        };
        chAcc.total += 1;
        if (isSkipped) chAcc.skipped += 1;
        else {
          chAcc.attempted += 1;
          if (isCorrect) chAcc.correct += 1;
          if (isWrong) chAcc.incorrect += 1;
        }
        if (spent > 0) {
          chAcc.timeSum += spent;
          chAcc.timedCount += 1;
        }
        byChapter.set(q.chapterId, chAcc);
      }

      const total = questions.length;
      const positiveMarks = correct * 4;
      const negativeMarksLost = incorrect;
      const netScore = positiveMarks - negativeMarksLost;
      const maxScore = total * 4;
      const potentialSkippedMarks = skipped * 4;
      const attemptRate = total > 0 ? Math.round((attempted / total) * 100) : 0;
      const accuracyAttempted =
        attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
      const scorePct =
        maxScore > 0 ? Math.max(0, Math.round((netScore / maxScore) * 100)) : 0;

      const avgSecPerQ =
        total > 0 && totalDurationSec > 0
          ? Math.round(totalDurationSec / total)
          : 0;
      const avgCorrectSec =
        correctTimedCount > 0 ? Math.round(correctTimeSum / correctTimedCount) : 0;
      const avgWrongSec =
        wrongTimedCount > 0 ? Math.round(wrongTimeSum / wrongTimedCount) : 0;
      const avgSkippedSec =
        skippedTimedCount > 0 ? Math.round(skippedTimeSum / skippedTimedCount) : 0;

      const projected720 =
        total >= 5 && maxScore > 0
          ? Math.round((Math.max(0, netScore) / maxScore) * 720)
          : null;
      const neetPrediction =
        projected720 !== null ? predictNeetRankBand(projected720) : null;

      const subjectRows: SubjectRow[] = SUBJECT_ORDER.filter((s) =>
        bySubject.has(s)
      ).map((subj) => {
        const d = bySubject.get(subj)!;
        const net = d.correct * 4 - d.incorrect;
        const acc =
          d.attempted > 0 ? Math.round((d.correct / d.attempted) * 100) : 0;
        const avgS =
          d.timedCount > 0
            ? Math.round(d.timeSum / d.timedCount)
            : avgSecPerQ;
        return {
          subject: subj,
          label: SUBJECT_LABELS[subj],
          total: d.total,
          attempted: d.attempted,
          correct: d.correct,
          incorrect: d.incorrect,
          skipped: d.skipped,
          netScore: net,
          maxScore: d.total * 4,
          negLost: d.incorrect,
          accuracy: acc,
          avgSec: avgS,
          targetSec: NEET_TARGET_SEC_PER_QUESTION[subj],
        };
      });

      const sectionRows: SectionRow[] = SECTION_ORDER.filter((sec) =>
        bySection.has(sec)
      ).map((sec) => {
        const d = bySection.get(sec)!;
        const net = d.correct * 4 - d.incorrect;
        const acc =
          d.attempted > 0 ? Math.round((d.correct / d.attempted) * 100) : 0;
        return {
          section: sec,
          label: SECTION_SHORT_LABELS[sec],
          total: d.total,
          attempted: d.attempted,
          correct: d.correct,
          incorrect: d.incorrect,
          skipped: d.skipped,
          netScore: net,
          negLost: d.incorrect,
          accuracy: acc,
        };
      });

      const chapterRows: ChapterRow[] = Array.from(byChapter.entries())
        .map(([chapterId, d]) => {
          const meta = CHAPTER_BY_ID[chapterId];
          const acc =
            d.attempted > 0 ? Math.round((d.correct / d.attempted) * 100) : 0;
          const net = d.correct * 4 - d.incorrect;
          const avgS =
            d.timedCount > 0 ? Math.round(d.timeSum / d.timedCount) : 0;
          return {
            chapterId,
            code: meta?.code ?? '—',
            title: meta?.shortTitle ?? meta?.title ?? chapterId,
            subject: meta?.subject ?? 'zoology',
            total: d.total,
            attempted: d.attempted,
            correct: d.correct,
            incorrect: d.incorrect,
            skipped: d.skipped,
            netScore: net,
            negLost: d.incorrect,
            accuracy: acc,
            avgSec: avgS,
          };
        })
        .sort((a, b) => {
          // Focus chapters (attempted & low accuracy, or high wrong/skipped loss) first
          if (a.attempted > 0 && b.attempted === 0) return -1;
          if (b.attempted > 0 && a.attempted === 0) return 1;
          if (a.accuracy !== b.accuracy) return a.accuracy - b.accuracy;
          return b.incorrect - a.incorrect;
        });

      // Generate concise diagnostic takeaways
      const insights: {
        id: string;
        tone: 'emerald' | 'amber' | 'rose' | 'indigo';
        title: string;
        detail: string;
      }[] = [];

      if (attempted === 0) {
        insights.push({
          id: 'blank',
          tone: 'amber',
          title: 'Blank test submitted',
          detail:
            'No questions were marked. Use Study Mode or Retake Test to start building a real baseline.',
        });
      } else {
        if (negativeMarksLost > 0) {
          const potentialRecovery = negativeMarksLost * 5; // +4 instead of -1
          insights.push({
            id: 'neg-impact',
            tone: negativeMarksLost >= 5 ? 'rose' : 'amber',
            title: `-${negativeMarksLost} marks lost to negative marking`,
            detail: `You earned +${positiveMarks} from ${correct} right answers, then lost ${negativeMarksLost} on ${incorrect} wrong guesses (net ${netScore}). Avoiding wild guesses protects up to ${potentialRecovery} swing marks.`,
          });
        } else if (correct > 0) {
          insights.push({
            id: 'zero-neg',
            tone: 'emerald',
            title: 'Zero negative-mark leakage',
            detail: `Clean attempt discipline: all ${correct} attempted answers were accurate with 0 negative marks lost.`,
          });
        }

        if (sectionRows.length > 1) {
          const attemptedSections = sectionRows.filter((s) => s.attempted >= 2);
          if (attemptedSections.length >= 2) {
            const weakestSec = [...attemptedSections].sort(
              (a, b) => a.accuracy - b.accuracy || b.negLost - a.negLost
            )[0];
            if (weakestSec.accuracy < 80) {
              insights.push({
                id: 'weak-format',
                tone: 'indigo',
                title: `${weakestSec.label} is your main mark leak`,
                detail: `${weakestSec.correct}/${weakestSec.attempted} right (${weakestSec.accuracy}% accuracy, -${weakestSec.negLost} marks). Tap the ${weakestSec.label} row below to isolate those questions.`,
              });
            }
          }
        }

        if (rushedWrongQuestions.length >= 2) {
          insights.push({
            id: 'rushed',
            tone: 'amber',
            title: `${rushedWrongQuestions.length} rushed mistakes (under 8s)`,
            detail: `Those questions were answered wrong very quickly — likely NCERT "NOT / EXCEPT" or statement traps. Slowing down 5s here recovers +${rushedWrongQuestions.length * 5} swing marks.`,
          });
        } else if (slowQuestions.length >= 2) {
          insights.push({
            id: 'slow',
            tone: 'indigo',
            title: `${slowQuestions.length} questions exceeded NEET pace`,
            detail: `Spending extra time on tough stalls squeezes easy Biology/Chemistry questions later. Practice skipping stalled items within 45s.`,
          });
        } else if (avgSecPerQ > 0) {
          insights.push({
            id: 'pace-good',
            tone: 'emerald',
            title: `Steady pacing at ${avgSecPerQ}s per question`,
            detail: `Balanced speed across ${total} questions with ${attemptRate}% attempt coverage.`,
          });
        }
      }

      return {
        total,
        attempted,
        correct,
        incorrect,
        skipped,
        positiveMarks,
        negativeMarksLost,
        netScore,
        maxScore,
        potentialSkippedMarks,
        attemptRate,
        accuracyAttempted,
        scorePct,
        avgSecPerQ,
        avgCorrectSec,
        avgWrongSec,
        avgSkippedSec,
        projected720,
        neetPrediction,
        subjectRows,
        sectionRows,
        chapterRows,
        wrongQuestions,
        missedOrSkippedQuestions,
        rushedWrongQuestions,
        slowQuestions,
        insights,
      };
    }, [questions, testAnswers, timeByQuestionSec, totalDurationSec]);

    const hasActiveCrossFilter =
      activeSubjectFilter !== 'all' ||
      activeSectionFilter !== 'all' ||
      activeChapterFilter !== 'all' ||
      activeBehaviorFilter !== 'all';

    const visibleChapters = showAllChapters
      ? analytics.chapterRows
      : analytics.chapterRows.slice(0, 6);

    const weakestChapter = useMemo(() => {
      return analytics.chapterRows.find(
        (c) => c.attempted > 0 && (c.incorrect > 0 || c.accuracy < 80)
      );
    }, [analytics.chapterRows]);

    const clearAllCrossFilters = () => {
      onFilterBySubject('all');
      onFilterBySection('all');
      onFilterByChapter('all', 'all');
      onFilterByBehavior('all');
    };

    return (
      <section
        aria-label="Post-Test Diagnostic Analysis"
        className="space-y-4"
      >
        {/* Main Diagnostic Card */}
        <div className="p-5 sm:p-6 rounded-3xl border-2 border-b-[5px] border-zinc-200 border-b-zinc-300 dark:border-zinc-800 dark:border-b-zinc-950 bg-white dark:bg-[#14161D] space-y-5">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.06em] text-indigo-600 dark:text-indigo-400">
                Post-Test Analysis
              </p>
              <h2 className="mt-0.5 text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-50 leading-snug">
                Score Anatomy &amp; Mark-Loss Breakdown
              </h2>
              <p className="mt-0.5 text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                Where you earned marks, where negative marking hurt, and what to revise next.
              </p>
            </div>

            {analytics.neetPrediction && (
              <div className="px-3.5 py-2 rounded-xl border border-zinc-200/85 dark:border-zinc-800 bg-[#F7F8FC] dark:bg-[#191B24] text-right">
                <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-zinc-500 dark:text-zinc-400">
                  Projected / 720 Scale
                </p>
                <p className="mt-0.5 text-sm font-mono font-semibold tabular-nums text-[#1E1B5E] dark:text-indigo-200">
                  {analytics.neetPrediction.projectedScore} / 720 ·{' '}
                  <span
                    className={
                      analytics.neetPrediction.tone === 'emerald'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : analytics.neetPrediction.tone === 'sky'
                        ? 'text-sky-600 dark:text-sky-400'
                        : analytics.neetPrediction.tone === 'amber'
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }
                  >
                    {analytics.neetPrediction.rankBand}
                  </span>
                </p>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                  {analytics.neetPrediction.collegeTier}
                </p>
              </div>
            )}
          </div>

          {/* 4-Column Score Anatomy Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t-2 border-zinc-100 dark:border-zinc-800/80">
            <div className="p-3.5 rounded-2xl border-2 border-b-[4px] border-emerald-200 border-b-emerald-300 dark:border-emerald-700/60 dark:border-b-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/25">
              <div className="flex items-center justify-between text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                <span>Marks Earned</span>
                <TrendingUp className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <p className="mt-1 text-xl font-black font-mono tabular-nums text-emerald-700 dark:text-emerald-300">
                +{analytics.positiveMarks}
              </p>
              <p className="mt-0.5 text-[11px] font-bold font-mono tabular-nums text-emerald-600/80 dark:text-emerald-400/80">
                {analytics.correct} Q{analytics.correct === 1 ? '' : 's'} × +4
              </p>
            </div>

            <div className="p-3.5 rounded-2xl border-2 border-b-[4px] border-rose-200 border-b-rose-300 dark:border-rose-700/60 dark:border-b-rose-800/70 bg-rose-50/70 dark:bg-rose-950/25">
              <div className="flex items-center justify-between text-xs font-extrabold text-rose-700 dark:text-rose-300">
                <span>Negative Lost</span>
                <XCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
              </div>
              <p
                className={`mt-1 text-xl font-black font-mono tabular-nums ${
                  analytics.negativeMarksLost > 0
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-emerald-700 dark:text-emerald-300'
                }`}
              >
                {analytics.negativeMarksLost > 0
                  ? `-${analytics.negativeMarksLost}`
                  : '0'}
              </p>
              <p className="mt-0.5 text-[11px] font-bold font-mono tabular-nums text-rose-600/80 dark:text-rose-400/80">
                {analytics.incorrect} Q{analytics.incorrect === 1 ? '' : 's'} × -1
              </p>
            </div>

            <div className="p-3.5 rounded-2xl border-2 border-b-[4px] border-indigo-200 border-b-indigo-300 dark:border-indigo-700/60 dark:border-b-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/25">
              <div className="flex items-center justify-between text-xs font-extrabold text-indigo-700 dark:text-indigo-300">
                <span>Attempt Rate</span>
                <Target className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              </div>
              <p className="mt-1 text-xl font-black font-mono tabular-nums text-indigo-900 dark:text-indigo-200">
                {analytics.attemptRate}%
              </p>
              <p className="mt-0.5 text-[11px] font-bold font-mono tabular-nums text-indigo-700/75 dark:text-indigo-300/75">
                {analytics.attempted}/{analytics.total} · {analytics.potentialSkippedMarks} marks skipped
              </p>
            </div>

            <div className="p-3.5 rounded-2xl border-2 border-b-[4px] border-amber-200 border-b-amber-300 dark:border-amber-700/60 dark:border-b-amber-800/70 bg-amber-50/70 dark:bg-amber-950/25">
              <div className="flex items-center justify-between text-xs font-extrabold text-amber-700 dark:text-amber-300">
                <span>Avg Pace / Q</span>
                <Gauge className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              </div>
              <p className="mt-1 text-xl font-black font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                {analytics.avgSecPerQ > 0 ? `${analytics.avgSecPerQ}s` : '—'}
              </p>
              <p className="mt-0.5 text-[11px] font-bold font-mono tabular-nums text-amber-700/80 dark:text-amber-300/80">
                Total {formatDuration(totalDurationSec)}
              </p>
            </div>
          </div>

          {/* Outcome Distribution Strip (Correct / Incorrect / Skipped proportions) */}
          {analytics.total > 0 && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
                <span>Paper Outcome Split</span>
                <span className="font-mono tabular-nums">
                  {analytics.scorePct}% of max marks ({analytics.netScore}/{analytics.maxScore})
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden flex">
                {analytics.correct > 0 && (
                  <div
                    style={{ width: `${(analytics.correct / analytics.total) * 100}%` }}
                    className="h-full bg-emerald-500 dark:bg-emerald-400"
                    title={`Correct: ${analytics.correct}`}
                  />
                )}
                {analytics.incorrect > 0 && (
                  <div
                    style={{ width: `${(analytics.incorrect / analytics.total) * 100}%` }}
                    className="h-full bg-rose-500 dark:bg-rose-400"
                    title={`Incorrect: ${analytics.incorrect}`}
                  />
                )}
                {analytics.skipped > 0 && (
                  <div
                    style={{ width: `${(analytics.skipped / analytics.total) * 100}%` }}
                    className="h-full bg-zinc-300 dark:bg-zinc-600"
                    title={`Skipped: ${analytics.skipped}`}
                  />
                )}
              </div>
            </div>
          )}

          {/* Diagnostic Insights */}
          {analytics.insights.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {analytics.insights.map((ins) => {
                const boxTone =
                  ins.tone === 'emerald'
                    ? 'border-emerald-200/80 dark:border-emerald-500/25 bg-emerald-50/70 dark:bg-emerald-950/20'
                    : ins.tone === 'rose'
                    ? 'border-rose-200/80 dark:border-rose-500/25 bg-rose-50/70 dark:bg-rose-950/20'
                    : ins.tone === 'amber'
                    ? 'border-amber-200/80 dark:border-amber-500/25 bg-amber-50/70 dark:bg-amber-950/20'
                    : 'border-indigo-200/80 dark:border-indigo-500/25 bg-indigo-50/60 dark:bg-indigo-950/20';

                const titleTone =
                  ins.tone === 'emerald'
                    ? 'text-emerald-800 dark:text-emerald-300'
                    : ins.tone === 'rose'
                    ? 'text-rose-800 dark:text-rose-300'
                    : ins.tone === 'amber'
                    ? 'text-amber-800 dark:text-amber-300'
                    : 'text-[#1E1B5E] dark:text-indigo-200';

                const Icon =
                  ins.tone === 'emerald'
                    ? CheckCircle2
                    : ins.tone === 'rose'
                    ? AlertTriangle
                    : ins.tone === 'amber'
                    ? Zap
                    : Target;

                return (
                  <div
                    key={ins.id}
                    className={`p-3.5 rounded-xl border ${boxTone} space-y-1`}
                  >
                    <div className={`flex items-center gap-1.5 text-xs font-semibold ${titleTone}`}>
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span>{ins.title}</span>
                    </div>
                    <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {ins.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pacing Breakdown + Quick Recovery Drills */}
          <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-600 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-800 dark:text-zinc-200">
                <Clock className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>Pacing Split:</span>
              </span>
              <span>
                Right:{' '}
                <strong className="font-mono tabular-nums text-emerald-700 dark:text-emerald-300">
                  {analytics.avgCorrectSec > 0 ? `${analytics.avgCorrectSec}s/Q` : '—'}
                </strong>
              </span>
              <span>
                Wrong:{' '}
                <strong className="font-mono tabular-nums text-rose-600 dark:text-rose-400">
                  {analytics.avgWrongSec > 0 ? `${analytics.avgWrongSec}s/Q` : '—'}
                </strong>
              </span>
              <span>
                Skipped:{' '}
                <strong className="font-mono tabular-nums text-zinc-700 dark:text-zinc-300">
                  {analytics.avgSkippedSec > 0 ? `${analytics.avgSkippedSec}s/Q` : '—'}
                </strong>
              </span>
              {analytics.rushedWrongQuestions.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    onFilterByBehavior(
                      activeBehaviorFilter === 'rushed-wrong' ? 'all' : 'rushed-wrong'
                    )
                  }
                  className={`px-2.5 py-1 rounded-full border text-[11px] font-semibold font-mono tabular-nums transition-colors cursor-pointer ${
                    activeBehaviorFilter === 'rushed-wrong'
                      ? 'border-amber-500 bg-amber-500 text-white'
                      : 'border-amber-300/80 dark:border-amber-500/35 bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-300 hover:border-amber-400'
                  }`}
                >
                  {analytics.rushedWrongQuestions.length} rushed wrong (&le;8s)
                </button>
              )}
              {analytics.slowQuestions.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    onFilterByBehavior(activeBehaviorFilter === 'slow' ? 'all' : 'slow')
                  }
                  className={`px-2.5 py-1 rounded-full border text-[11px] font-semibold font-mono tabular-nums transition-colors cursor-pointer ${
                    activeBehaviorFilter === 'slow'
                      ? 'border-indigo-500 bg-indigo-500 text-white'
                      : 'border-indigo-200 dark:border-indigo-500/35 bg-indigo-50/70 dark:bg-indigo-500/10 text-[#1E1B5E] dark:text-indigo-200 hover:border-indigo-400'
                  }`}
                >
                  {analytics.slowQuestions.length} over-pace Qs
                </button>
              )}
            </div>

            {onStartFocusedDrill &&
              (analytics.wrongQuestions.length > 0 ||
                analytics.missedOrSkippedQuestions.length > 0) && (
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {analytics.wrongQuestions.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        onStartFocusedDrill(
                          `Recovery Drill · ${analytics.wrongQuestions.length} Wrong ${analytics.wrongQuestions.length === 1 ? 'Q' : 'Qs'}`,
                          analytics.wrongQuestions,
                          'study'
                        )
                      }
                      className="h-10 px-4 rounded-2xl border-2 border-b-[4px] border-amber-500 border-b-amber-700 bg-amber-500 hover:bg-amber-400 text-white active:translate-y-[2px] active:border-b-2 text-xs font-black uppercase tracking-wide inline-flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Flame className="w-3.5 h-3.5" />
                      <span>Fix {analytics.wrongQuestions.length} Wrong {analytics.wrongQuestions.length === 1 ? 'Q' : 'Qs'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                  {analytics.skipped > 0 &&
                    analytics.missedOrSkippedQuestions.length >
                      analytics.wrongQuestions.length && (
                      <button
                        type="button"
                        onClick={() =>
                          onStartFocusedDrill(
                            `Missed & Skipped Drill (${analytics.missedOrSkippedQuestions.length} Qs)`,
                            analytics.missedOrSkippedQuestions,
                            'study'
                          )
                        }
                        className="h-9 px-3.5 rounded-full border border-zinc-200/90 dark:border-zinc-700 bg-white dark:bg-[#191B24] hover:border-indigo-300 dark:hover:border-indigo-500/40 text-zinc-800 dark:text-zinc-200 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                        <span>
                          Practice {analytics.missedOrSkippedQuestions.length} Wrong + Skipped
                        </span>
                      </button>
                    )}
                </div>
              )}
          </div>
        </div>

        {/* Subject & Question Format Breakdown Grid */}
        <div
          className={`grid grid-cols-1 ${
            analytics.subjectRows.length > 1 || analytics.sectionRows.length > 1
              ? 'lg:grid-cols-2'
              : ''
          } gap-4`}
        >
          {/* Subject Breakdown (show whenever at least 1 subject exists, especially crisp for multi-subject mocks) */}
          {analytics.subjectRows.length > 0 && (
            <div className="p-5 rounded-3xl border-2 border-b-[5px] border-zinc-200 border-b-zinc-300 dark:border-zinc-800 dark:border-b-zinc-950 bg-white dark:bg-[#14161D] space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-zinc-500 dark:text-zinc-400">
                    Subject Performance
                  </p>
                  <h3 className="text-[15px] font-semibold text-zinc-900 dark:text-zinc-100">
                    By Subject
                  </h3>
                </div>
                {analytics.subjectRows.length > 1 && (
                  <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    Tap row to filter review
                  </span>
                )}
              </div>

              <div className="space-y-2.5">
                {analytics.subjectRows.map((row) => {
                  const isActive = activeSubjectFilter === row.subject;
                  const accent = SUBJECT_ACCENTS[row.subject];
                  return (
                    <button
                      key={row.subject}
                      type="button"
                      onClick={() =>
                        onFilterBySubject(isActive ? 'all' : row.subject)
                      }
                      className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#1E1B5E] dark:border-indigo-400 bg-[#F4F5FF] dark:bg-indigo-950/30'
                          : 'border-zinc-200/75 dark:border-zinc-800 hover:border-indigo-300 dark:hover:border-indigo-500/40 bg-[#FAFBFD] dark:bg-[#191B24]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className={`w-2 h-2 rounded-full shrink-0 ${accent.dot}`} />
                          <span className="text-[14px] font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                            {row.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5 text-xs font-mono tabular-nums shrink-0">
                          <span className="text-zinc-600 dark:text-zinc-400">
                            {row.netScore}/{row.maxScore}
                          </span>
                          <span className={`font-semibold ${accuracyToneClasses(row.accuracy, row.attempted)}`}>
                            {row.attempted > 0 ? `${row.accuracy}%` : '—'}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 h-1.5 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden">
                        <div
                          style={{ width: `${row.attempted > 0 ? row.accuracy : 0}%` }}
                          className={`h-full rounded-full transition-all duration-300 ${barToneClass(
                            row.accuracy,
                            row.attempted
                          )}`}
                        />
                      </div>

                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-zinc-600 dark:text-zinc-400">
                        <span>
                          {row.correct} right · {row.incorrect} wrong · {row.skipped} skipped
                        </span>
                        <span>
                          {row.avgSec > 0 ? `${row.avgSec}s/Q` : ''}
                          {row.avgSec > 0 ? ` (target ${row.targetSec}s)` : ''}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Question Format / Section Breakdown */}
          {analytics.sectionRows.length > 0 && (
            <div className="p-5 rounded-3xl border-2 border-b-[5px] border-zinc-200 border-b-zinc-300 dark:border-zinc-800 dark:border-b-zinc-950 bg-white dark:bg-[#14161D] space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-zinc-500 dark:text-zinc-400">
                    Question Types
                  </p>
                  <h3 className="text-[15px] font-semibold text-zinc-900 dark:text-zinc-100">
                    By Format &amp; Section
                  </h3>
                </div>
                {analytics.sectionRows.length > 1 && (
                  <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    Tap row to filter review
                  </span>
                )}
              </div>

              <div className="space-y-2.5">
                {analytics.sectionRows.map((row) => {
                  const isActive = activeSectionFilter === row.section;
                  return (
                    <button
                      key={row.section}
                      type="button"
                      onClick={() =>
                        onFilterBySection(isActive ? 'all' : row.section)
                      }
                      className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#1E1B5E] dark:border-indigo-400 bg-[#F4F5FF] dark:bg-indigo-950/30'
                          : 'border-zinc-200/75 dark:border-zinc-800 hover:border-indigo-300 dark:hover:border-indigo-500/40 bg-[#FAFBFD] dark:bg-[#191B24]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <Layers className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                          <span className="text-[14px] font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                            {row.label}
                          </span>
                          <span className="text-[11px] font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                            ({row.total} Qs)
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5 text-xs font-mono tabular-nums shrink-0">
                          {row.negLost > 0 && (
                            <span className="text-rose-600 dark:text-rose-400">
                              -{row.negLost} lost
                            </span>
                          )}
                          <span className={`font-semibold ${accuracyToneClasses(row.accuracy, row.attempted)}`}>
                            {row.attempted > 0 ? `${row.accuracy}%` : '—'}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 h-1.5 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden">
                        <div
                          style={{ width: `${row.attempted > 0 ? row.accuracy : 0}%` }}
                          className={`h-full rounded-full transition-all duration-300 ${barToneClass(
                            row.accuracy,
                            row.attempted
                          )}`}
                        />
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-zinc-600 dark:text-zinc-400">
                        <span>
                          {row.correct} right · {row.incorrect} wrong · {row.skipped} skipped
                        </span>
                        <span>
                          Net {row.netScore >= 0 ? `+${row.netScore}` : row.netScore}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Chapter-wise Focus Matrix (shown cleanly when multiple chapters or to launch quick study revision) */}
        {analytics.chapterRows.length > 0 && (
          <div className="p-5 rounded-3xl border-2 border-b-[5px] border-zinc-200 border-b-zinc-300 dark:border-zinc-800 dark:border-b-zinc-950 bg-white dark:bg-[#14161D] space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-zinc-500 dark:text-zinc-400">
                  Chapter Priority Matrix
                </p>
                <h3 className="text-[15px] font-semibold text-zinc-900 dark:text-zinc-100">
                  Chapter-wise Accuracy ({analytics.chapterRows.length}{' '}
                  {analytics.chapterRows.length === 1 ? 'chapter' : 'chapters'})
                </h3>
              </div>

              {weakestChapter && onOpenChapterStudy && (
                <button
                  type="button"
                  onClick={() => onOpenChapterStudy(weakestChapter.chapterId)}
                  className="h-8 px-3 rounded-full border border-indigo-200/80 dark:border-indigo-500/35 bg-[#F4F5FF] dark:bg-indigo-950/30 text-[#1E1B5E] dark:text-indigo-200 hover:bg-indigo-100/70 dark:hover:bg-indigo-500/20 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Revise {weakestChapter.title}</span>
                </button>
              )}
            </div>

            <div className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
              {visibleChapters.map((ch) => {
                const isSelected = activeChapterFilter === ch.chapterId;
                const accent = SUBJECT_ACCENTS[ch.subject];
                return (
                  <div
                    key={ch.chapterId}
                    className={`py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                      isSelected
                        ? 'bg-[#F4F5FF]/80 dark:bg-indigo-950/20 -mx-2 px-2 rounded-xl'
                        : ''
                    }`}
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${accent.dot}`} />
                        <span className="text-[11px] font-mono tabular-nums text-zinc-500 dark:text-zinc-400 shrink-0">
                          Ch. {ch.code}
                        </span>
                        <span className="text-xs sm:text-[13px] font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                          {ch.title}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] font-mono tabular-nums text-zinc-600 dark:text-zinc-400">
                        <span>
                          {ch.correct}/{ch.total} right
                        </span>
                        {ch.incorrect > 0 && (
                          <span className="text-rose-600 dark:text-rose-400">
                            {ch.incorrect} wrong (-{ch.negLost})
                          </span>
                        )}
                        {ch.skipped > 0 && <span>{ch.skipped} skipped</span>}
                        {ch.avgSec > 0 && <span>{ch.avgSec}s/Q</span>}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`text-xs font-mono font-semibold tabular-nums min-w-[42px] text-right ${accuracyToneClasses(
                          ch.accuracy,
                          ch.attempted
                        )}`}
                      >
                        {ch.attempted > 0 ? `${ch.accuracy}%` : '—'}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          onFilterByChapter(
                            isSelected ? 'all' : ch.chapterId,
                            'all'
                          )
                        }
                        className={`h-7 px-2.5 rounded-full border text-[11px] font-semibold transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#1E1B5E] bg-[#1E1B5E] text-white dark:border-indigo-400 dark:bg-indigo-500'
                            : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#191B24] text-zinc-700 dark:text-zinc-200 hover:border-indigo-300'
                        }`}
                      >
                        {isSelected ? 'Showing' : 'Review Qs'}
                      </button>

                      {onOpenChapterStudy && (
                        <button
                          type="button"
                          onClick={() => onOpenChapterStudy(ch.chapterId)}
                          className="h-7 px-2.5 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#191B24] text-zinc-700 dark:text-zinc-200 hover:border-indigo-300 text-[11px] font-semibold transition-colors cursor-pointer"
                        >
                          Study
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {analytics.chapterRows.length > 6 && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowAllChapters((v) => !v)}
                  className="text-xs font-semibold text-[#1E1B5E] dark:text-indigo-300 hover:underline cursor-pointer"
                >
                  {showAllChapters
                    ? 'Show top 6 priority chapters'
                    : `Show all ${analytics.chapterRows.length} chapters`}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Active Cross-Filter Banner */}
        {hasActiveCrossFilter && (
          <div className="px-4 py-2.5 rounded-xl border border-indigo-200/80 dark:border-indigo-500/30 bg-[#F4F5FF] dark:bg-indigo-950/25 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-[#1E1B5E] dark:text-indigo-200 font-medium">
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
              <span>Answer Key filtered by Post-Test Analysis:</span>
              {activeSubjectFilter !== 'all' && (
                <span className="font-semibold">
                  {SUBJECT_LABELS[activeSubjectFilter]}
                </span>
              )}
              {activeSectionFilter !== 'all' && (
                <span className="font-semibold">
                  {SECTION_SHORT_LABELS[activeSectionFilter]}
                </span>
              )}
              {activeChapterFilter !== 'all' && (
                <span className="font-semibold">
                  {CHAPTER_BY_ID[activeChapterFilter]?.shortTitle ?? activeChapterFilter}
                </span>
              )}
              {activeBehaviorFilter !== 'all' && (
                <span className="font-semibold">
                  {activeBehaviorFilter === 'rushed-wrong'
                    ? 'Rushed mistakes (<=8s)'
                    : 'Over-pace questions'}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={clearAllCrossFilters}
              className="px-2.5 py-1 rounded-full bg-white dark:bg-[#191B24] border border-indigo-200 dark:border-indigo-500/35 text-xs font-semibold text-[#1E1B5E] dark:text-indigo-200 hover:bg-indigo-50 cursor-pointer"
            >
              Clear analysis filters
            </button>
          </div>
        )}
      </section>
    );
  }
);

TestPostAnalysisPanel.displayName = 'TestPostAnalysisPanel';
