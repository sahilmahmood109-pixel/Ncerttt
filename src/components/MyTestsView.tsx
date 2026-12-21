import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ListChecks,
  Clock,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Target,
  Trophy,
  XCircle,
} from 'lucide-react';
import { CATALOG_CHAPTER_BY_ID } from '../data/catalogMeta';
import {
  SUBJECT_ACCENTS,
  SUBJECT_LABELS,
  SectionType,
  StudySession,
  SubjectId,
  UserProgressState,
} from '../types/ncert';
import { triggerHaptic } from '../utils/haptics';

interface MyTestsViewProps {
  progress: UserProgressState;
  onStartChapter: (
    chapterId: string,
    mode: 'study' | 'test',
    section?: SectionType | 'all'
  ) => void;
  onOpenMockBuilder: () => void;
  onOpenChapters: () => void;
}

type ModeFilter = 'all' | 'test' | 'study';
type SubjectFilter = 'all' | SubjectId;

function formatDuration(totalSec: number): string {
  const sec = Math.max(0, Math.round(totalSec));
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  if (mins >= 60) {
    const hrs = Math.floor(mins / 60);
    const leftMins = mins % 60;
    return `${hrs}h ${leftMins}m`;
  }
  return `${mins}m ${String(rem).padStart(2, '0')}s`;
}

function formatSessionDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Recent';
  return d.toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function formatSessionTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function inferSubject(session: StudySession): SubjectId | null {
  const ch = CATALOG_CHAPTER_BY_ID[session.chapterId];
  if (ch?.subject) return ch.subject;
  const label = session.chapterLabel.toLowerCase();
  if (label.includes('zoology')) return 'zoology';
  if (label.includes('botany')) return 'botany';
  if (label.includes('chemistry') || label.includes('organic') || label.includes('inorganic')) {
    return 'chemistry';
  }
  if (label.includes('physics')) return 'physics';
  return null;
}

export const MyTestsView: React.FC<MyTestsViewProps> = React.memo(
  ({ progress, onStartChapter, onOpenMockBuilder, onOpenChapters }) => {
    const [modeFilter, setModeFilter] = useState<ModeFilter>('all');
    const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>('all');
    const [query, setQuery] = useState('');

    const sortedSessions = useMemo(() => {
      return [...progress.sessions].sort((a, b) =>
        b.timestamp.localeCompare(a.timestamp)
      );
    }, [progress.sessions]);

    const summary = useMemo(() => {
      const totalTests = sortedSessions.length;
      const timedCount = sortedSessions.filter((s) => s.mode === 'test').length;
      let totalQuestionsSolved = 0;
      let totalAccuracySum = 0;
      let bestScorePct = 0;
      let bestScoreLabel = '—';

      for (const s of sortedSessions) {
        totalQuestionsSolved += s.attempted;
        totalAccuracySum += s.accuracy;
        const pct = s.maxScore > 0 ? Math.max(0, Math.round((s.score / s.maxScore) * 100)) : s.accuracy;
        if (totalTests > 0 && pct >= bestScorePct) {
          bestScorePct = pct;
          bestScoreLabel = `${s.score}/${s.maxScore}`;
        }
      }

      const avgAccuracy =
        totalTests > 0 ? Math.round(totalAccuracySum / totalTests) : 0;

      return {
        totalTests,
        timedCount,
        totalQuestionsSolved,
        avgAccuracy,
        bestScoreLabel,
      };
    }, [sortedSessions]);

    const filteredSessions = useMemo(() => {
      const qLower = query.trim().toLowerCase();
      return sortedSessions.filter((session) => {
        if (modeFilter !== 'all' && session.mode !== modeFilter) return false;
        const subj = inferSubject(session);
        if (subjectFilter !== 'all' && subj !== subjectFilter) return false;
        if (!qLower) return true;
        return (
          session.chapterLabel.toLowerCase().includes(qLower) ||
          (subj ? SUBJECT_LABELS[subj].toLowerCase().includes(qLower) : false)
        );
      });
    }, [sortedSessions, modeFilter, subjectFilter, query]);

    return (
      <div className="space-y-5 pb-4">
        {/* Top Header Card */}
        <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] overflow-hidden">
          <div className="px-5 py-4 border-b-2 border-zinc-100 dark:border-zinc-800/90 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-11 h-11 rounded-2xl bg-sky-500 border-2 border-sky-600 border-b-[4px] border-b-sky-700 text-white flex items-center justify-center shrink-0">
                <ListChecks className="w-5 h-5 stroke-[2.4]" />
              </span>
              <div className="min-w-0">
                <h1 className="text-[20px] sm:text-[22px] font-black tracking-tight text-zinc-800 dark:text-zinc-50 leading-tight">
                  My Tests
                </h1>
                <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
                  Every completed timed test and study session saved here
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                triggerHaptic(10);
                onOpenMockBuilder();
              }}
              className="h-10 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 border-2 border-emerald-600 border-b-[4px] border-b-emerald-700 text-white text-xs font-black uppercase tracking-wide active:translate-y-[2px] active:border-b-2 transition-all inline-flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>New Test</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x-2 divide-y-2 sm:divide-y-0 divide-zinc-100 dark:divide-zinc-800/90">
            <div className="py-3.5 px-3 text-center">
              <p className="text-xl sm:text-2xl font-black font-mono tabular-nums text-sky-600 dark:text-sky-400">
                {summary.totalTests}
              </p>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-400 mt-0.5">
                Tests Saved
              </p>
            </div>
            <div className="py-3.5 px-3 text-center">
              <p className="text-xl sm:text-2xl font-black font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
                {summary.totalTests > 0 ? `${summary.avgAccuracy}%` : '—'}
              </p>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-400 mt-0.5">
                Avg Accuracy
              </p>
            </div>
            <div className="py-3.5 px-3 text-center">
              <p className="text-xl sm:text-2xl font-black font-mono tabular-nums text-amber-600 dark:text-amber-400">
                {summary.bestScoreLabel}
              </p>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-400 mt-0.5">
                Best Score
              </p>
            </div>
            <div className="py-3.5 px-3 text-center">
              <p className="text-xl sm:text-2xl font-black font-mono tabular-nums text-indigo-600 dark:text-indigo-400">
                {summary.totalQuestionsSolved}
              </p>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-400 mt-0.5">
                Qs Solved
              </p>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        {sortedSessions.length > 0 && (
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    ['all', `All (${sortedSessions.length})`],
                    ['test', `Timed Tests (${summary.timedCount})`],
                    ['study', `Study (${sortedSessions.length - summary.timedCount})`],
                  ] as const
                ).map(([key, label]) => {
                  const active = modeFilter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        triggerHaptic(10);
                        setModeFilter(key);
                      }}
                      className={`h-9 px-3.5 rounded-2xl border-2 border-b-[3px] text-xs font-extrabold transition-all active:translate-y-[1px] active:border-b-2 cursor-pointer ${
                        active
                          ? 'bg-zinc-800 dark:bg-zinc-100 border-zinc-900 dark:border-zinc-200 border-b-black dark:border-b-zinc-300 text-white dark:text-zinc-900'
                          : 'bg-white dark:bg-[#14151D] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-zinc-300'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full sm:w-56">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search test name..."
                  className="w-full h-9 pl-9 pr-3 text-xs font-bold rounded-2xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  ['all', 'All Subjects', 'bg-emerald-500 border-emerald-600 border-b-emerald-700 text-white'],
                  ['botany', 'Botany', 'bg-emerald-500 border-emerald-600 border-b-emerald-700 text-white'],
                  ['zoology', 'Zoology', 'bg-rose-500 border-rose-600 border-b-rose-700 text-white'],
                  ['chemistry', 'Chemistry', 'bg-sky-500 border-sky-600 border-b-sky-700 text-white'],
                  ['physics', 'Physics', 'bg-indigo-500 border-indigo-600 border-b-indigo-700 text-white'],
                ] as const
              ).map(([subj, label, activeCls]) => {
                const active = subjectFilter === subj;
                return (
                  <button
                    key={subj}
                    type="button"
                    onClick={() => {
                      triggerHaptic(10);
                      setSubjectFilter(subj);
                    }}
                    className={`h-8 px-3 rounded-xl border-2 border-b-[3px] text-[11.5px] font-extrabold transition-all active:translate-y-[1px] active:border-b-2 cursor-pointer ${
                      active
                        ? activeCls
                        : 'bg-white dark:bg-[#14151D] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-zinc-300'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Sessions List or Empty State */}
        {sortedSessions.length === 0 ? (
          <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] px-6 py-12 text-center space-y-4">
            <span className="mx-auto w-14 h-14 rounded-3xl bg-sky-50 dark:bg-sky-950/40 border-2 border-sky-200 dark:border-sky-800/70 text-sky-500 flex items-center justify-center">
              <Trophy className="w-7 h-7 stroke-[2.2]" />
            </span>
            <div className="space-y-1 max-w-md mx-auto">
              <h2 className="text-lg font-black tracking-tight text-zinc-800 dark:text-zinc-50">
                No tests saved yet
              </h2>
              <p className="text-xs sm:text-sm font-bold text-zinc-500 dark:text-zinc-400">
                Complete a chapter test or custom mock and it will automatically appear here with your score, accuracy, and time taken.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  triggerHaptic(10);
                  onOpenMockBuilder();
                }}
                className="h-10 px-5 rounded-2xl bg-sky-500 hover:bg-sky-400 border-2 border-sky-600 border-b-[4px] border-b-sky-700 text-white text-xs font-black uppercase tracking-wide active:translate-y-[2px] active:border-b-2 transition-all cursor-pointer"
              >
                Build Mock Test
              </button>
              <button
                type="button"
                onClick={() => {
                  triggerHaptic(10);
                  onOpenChapters();
                }}
                className="h-10 px-5 rounded-2xl bg-white dark:bg-[#191B24] border-2 border-b-[4px] border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:border-emerald-400 text-xs font-black uppercase tracking-wide active:translate-y-[2px] active:border-b-2 transition-all cursor-pointer"
              >
                Browse Chapters
              </button>
            </div>
          </div>
        ) : filteredSessions.length === 0 ? (
          <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] p-8 text-center">
            <p className="text-sm font-bold text-zinc-600 dark:text-zinc-400">
              No saved tests match the selected filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredSessions.map((session) => {
              const subj = inferSubject(session);
              const accent = subj ? SUBJECT_ACCENTS[subj] : null;
              const skipped = Math.max(0, session.totalQuestions - session.attempted);
              const canRetakeChapter = Boolean(CATALOG_CHAPTER_BY_ID[session.chapterId]);
              const accTone =
                session.accuracy >= 75
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300'
                  : session.accuracy >= 50
                  ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300'
                  : 'bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-700 text-rose-700 dark:text-rose-300';
              const barColor =
                session.accuracy >= 75
                  ? 'bg-emerald-500 dark:bg-emerald-400'
                  : session.accuracy >= 50
                  ? 'bg-amber-500 dark:bg-amber-400'
                  : 'bg-rose-500 dark:bg-rose-400';

              return (
                <div
                  key={session.id}
                  className="p-4 sm:p-5 rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-900 bg-white dark:bg-[#14151D] flex flex-col justify-between gap-3.5"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 space-y-1">
                        <h3 className="text-[15.5px] font-black text-zinc-800 dark:text-zinc-50 leading-snug tracking-tight">
                          {session.chapterLabel}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] font-bold text-zinc-500 dark:text-zinc-400">
                          <span
                            className={`px-2 py-0.5 rounded-lg border text-[10px] font-extrabold uppercase tracking-wide ${
                              session.mode === 'test'
                                ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-700/70 text-indigo-700 dark:text-indigo-300'
                                : 'bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300'
                            }`}
                          >
                            {session.mode === 'test' ? 'Timed Test' : 'Study'}
                          </span>
                          {accent && subj && (
                            <span className={`inline-flex items-center gap-1 font-extrabold ${accent.text}`}>
                              <span className={`w-2 h-2 rounded-full ${accent.dot}`} />
                              {SUBJECT_LABELS[subj]}
                            </span>
                          )}
                          <span>
                            {formatSessionDate(session.timestamp)}
                            {formatSessionTime(session.timestamp)
                              ? ` · ${formatSessionTime(session.timestamp)}`
                              : ''}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`px-2.5 py-0.5 rounded-xl border-2 text-[11px] font-mono font-extrabold tabular-nums whitespace-nowrap shrink-0 ${accTone}`}
                      >
                        {session.accuracy}% right
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2.5 rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-[width] duration-300 ${barColor}`}
                          style={{ width: `${Math.max(0, Math.min(100, session.accuracy))}%` }}
                        />
                      </div>
                      <span className="text-xs font-mono font-black tabular-nums text-zinc-800 dark:text-zinc-100 shrink-0">
                        {session.score} / {session.maxScore}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11.5px] font-extrabold text-zinc-600 dark:text-zinc-300 tabular-nums">
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {session.correct} right
                      </span>
                      <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400">
                        <XCircle className="w-3.5 h-3.5" />
                        {session.incorrect} wrong
                      </span>
                      <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                        <Target className="w-3.5 h-3.5" />
                        {skipped} skipped
                      </span>
                      <span className="inline-flex items-center gap-1 text-sky-600 dark:text-sky-400">
                        <Clock className="w-3.5 h-3.5" />
                        {formatDuration(session.durationSec)}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t-2 border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold text-zinc-400 tabular-nums">
                      {session.attempted}/{session.totalQuestions} attempted
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic(10);
                        if (canRetakeChapter) {
                          onStartChapter(session.chapterId, session.mode, 'all');
                        } else {
                          onOpenMockBuilder();
                        }
                      }}
                      className="h-8 px-3 rounded-xl border-2 border-b-[3px] border-sky-300 dark:border-sky-700 bg-sky-50 dark:bg-sky-950/35 hover:bg-sky-100 dark:hover:bg-sky-950/60 text-sky-700 dark:text-sky-300 text-[11px] font-black uppercase tracking-wide active:translate-y-[1px] active:border-b-2 transition-all inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3 stroke-[2.5]" />
                      <span>{canRetakeChapter ? 'Retake' : 'New Mock'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }
);
