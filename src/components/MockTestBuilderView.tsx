import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  CheckCircle2,
  Clock,
  FileDown,
  Monitor,
  Play,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import {
  BOTANY_CHAPTERS,
  CHAPTERS,
  CHEMISTRY_CHAPTERS,
  PHYSICS_CHAPTERS,
  ZOOLOGY_CHAPTERS,
} from '../data';
import {
  Question,
  SECTION_SHORT_LABELS,
  SUBJECT_LABELS,
  SectionType,
  SubjectId,
  UserProgressState,
} from '../types/ncert';
import { AnimatedNumber, MOTION_EASE } from './MotionPrimitives';
import { triggerHaptic } from '../utils/haptics';

export interface CustomMockLaunchPayload {
  title: string;
  questions: Question[];
  mode: 'study' | 'test';
  timeLimitSec?: number;
}

interface MockTestBuilderViewProps {
  progress: UserProgressState;
  onStartCustomMock: (payload: CustomMockLaunchPayload) => void;
}

type PoolFilter = 'all' | 'unattempted' | 'mistakes' | 'bookmarked';
type TimerOption = 'none' | 'auto' | '15' | '30' | '45' | '60';

const COUNT_PRESETS = [15, 30, 45, 60, 90] as const;

function shuffleQuestions(list: Question[]): Question[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const MockTestBuilderView: React.FC<MockTestBuilderViewProps> = ({
  progress,
  onStartCustomMock,
}) => {
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>(() =>
    CHAPTERS.map((c) => c.id)
  );
  const [selectedSections, setSelectedSections] = useState<SectionType[]>([
    'liners',
    'ar',
    'mcq',
    'pyq',
    'module',
  ]);
  const [poolFilter, setPoolFilter] = useState<PoolFilter>('all');
  const [questionCount, setQuestionCount] = useState<number>(45);
  const [mode, setMode] = useState<'test' | 'study'>('test');
  const [timerOption, setTimerOption] = useState<TimerOption>('auto');
  const [chapterListSubject, setChapterListSubject] = useState<'all' | SubjectId>('all');
  const [shuffleOrder, setShuffleOrder] = useState<boolean>(true);
  const [customName, setCustomName] = useState<string>('');
  const [deliveryOption, setDeliveryOption] = useState<'online' | 'pdf'>('online');
  const [pdfIncludeOmr, setPdfIncludeOmr] = useState<boolean>(true);
  const [pdfIncludeAnswerKey, setPdfIncludeAnswerKey] = useState<boolean>(true);
  const [pdfIncludeExplanations, setPdfIncludeExplanations] = useState<boolean>(false);
  const [pdfStatus, setPdfStatus] = useState<'idle' | 'generating' | 'done' | 'error'>('idle');
  const [lastPdfName, setLastPdfName] = useState<string>('');
  const [pdfError, setPdfError] = useState<string>('');

  const visibleChapters = useMemo(() => {
    if (chapterListSubject === 'all') return CHAPTERS;
    return CHAPTERS.filter((c) => (c.subject ?? 'zoology') === chapterListSubject);
  }, [chapterListSubject]);

  const chapterMatchCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const ch of CHAPTERS) {
      map[ch.id] = ch.questions.filter((q) => {
        if (!selectedSections.includes(q.section)) return false;
        if (poolFilter === 'unattempted') return !progress.attempts[q.id];
        if (poolFilter === 'mistakes') {
          const m = progress.mistakes[q.id];
          const a = progress.attempts[q.id];
          return Boolean((m && m.status !== 'mastered') || (a && !a.isCorrect));
        }
        if (poolFilter === 'bookmarked') return progress.bookmarks.includes(q.id);
        return true;
      }).length;
    }
    return map;
  }, [selectedSections, poolFilter, progress.attempts, progress.mistakes, progress.bookmarks]);

  const matchingPool = useMemo(() => {
    const selectedSet = new Set(selectedChapterIds);
    const sectionSet = new Set(selectedSections);
    const results: Question[] = [];

    for (const ch of CHAPTERS) {
      if (!selectedSet.has(ch.id)) continue;
      for (const q of ch.questions) {
        if (!sectionSet.has(q.section)) continue;
        if (poolFilter === 'unattempted' && progress.attempts[q.id]) continue;
        if (poolFilter === 'mistakes') {
          const m = progress.mistakes[q.id];
          const a = progress.attempts[q.id];
          if (!((m && m.status !== 'mastered') || (a && !a.isCorrect))) continue;
        }
        if (poolFilter === 'bookmarked' && !progress.bookmarks.includes(q.id)) {
          continue;
        }
        results.push(q);
      }
    }
    return results;
  }, [
    selectedChapterIds,
    selectedSections,
    poolFilter,
    progress.attempts,
    progress.mistakes,
    progress.bookmarks,
  ]);

  const effectiveCount = Math.min(questionCount, matchingPool.length);

  const poolSectionBreakdown = useMemo(() => {
    const counts: Record<SectionType, number> = {
      liners: 0,
      ar: 0,
      mcq: 0,
      pyq: 0,
      module: 0,
    };
    const selectedSet = new Set(selectedChapterIds);
    for (const ch of CHAPTERS) {
      if (!selectedSet.has(ch.id)) continue;
      for (const q of ch.questions) {
        if (poolFilter === 'unattempted' && progress.attempts[q.id]) continue;
        if (poolFilter === 'mistakes') {
          const m = progress.mistakes[q.id];
          const a = progress.attempts[q.id];
          if (!((m && m.status !== 'mastered') || (a && !a.isCorrect))) continue;
        }
        if (poolFilter === 'bookmarked' && !progress.bookmarks.includes(q.id)) {
          continue;
        }
        counts[q.section]++;
      }
    }
    return counts;
  }, [
    selectedChapterIds,
    poolFilter,
    progress.attempts,
    progress.mistakes,
    progress.bookmarks,
  ]);

  const computedTimeLimitSec = useMemo(() => {
    if (mode !== 'test' || timerOption === 'none' || effectiveCount === 0) {
      return undefined;
    }
    if (timerOption === 'auto') {
      return effectiveCount * 60; // 1 min per question (NEET pace)
    }
    return Number(timerOption) * 60;
  }, [mode, timerOption, effectiveCount]);

  const toggleChapter = (id: string) => {
    setSelectedChapterIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSection = (sec: SectionType) => {
    setSelectedSections((prev) => {
      if (prev.includes(sec)) {
        if (prev.length === 1) return prev; // keep at least one section active
        return prev.filter((s) => s !== sec);
      }
      return [...prev, sec];
    });
  };

  const selectWeakChapters = () => {
    const weak = CHAPTERS.filter((ch) => {
      const attemptedQs = ch.questions.filter((q) => Boolean(progress.attempts[q.id]));
      const mistakesInCh = ch.questions.filter(
        (q) => progress.mistakes[q.id] && progress.mistakes[q.id].status !== 'mastered'
      ).length;
      if (mistakesInCh > 0) return true;
      if (attemptedQs.length === 0) return false;
      const correct = attemptedQs.filter((q) => progress.attempts[q.id]?.isCorrect).length;
      return correct / attemptedQs.length < 0.75;
    }).map((c) => c.id);

    setSelectedChapterIds(weak.length > 0 ? weak : CHAPTERS.map((c) => c.id));
  };

  const applyQuickPreset = (
    preset:
      | 'neet45Zoo'
      | 'neet45Bot'
      | 'neet45Chem'
      | 'neet45Phy'
      | 'sprint20'
      | 'mistakes'
      | 'class11'
      | 'class12'
  ) => {
    if (preset === 'neet45Zoo') {
      setSelectedChapterIds(ZOOLOGY_CHAPTERS.map((c) => c.id));
      setChapterListSubject('zoology');
      setSelectedSections(['liners', 'ar', 'mcq', 'pyq', 'module']);
      setPoolFilter('all');
      setQuestionCount(45);
      setMode('test');
      setTimerOption('45');
      setShuffleOrder(true);
      setCustomName('NEET Zoology Mock (45 Qs)');
    } else if (preset === 'neet45Bot') {
      setSelectedChapterIds(BOTANY_CHAPTERS.map((c) => c.id));
      setChapterListSubject('botany');
      setSelectedSections(['liners', 'ar', 'mcq', 'pyq', 'module']);
      setPoolFilter('all');
      setQuestionCount(45);
      setMode('test');
      setTimerOption('45');
      setShuffleOrder(true);
      setCustomName('NEET Botany Mock (45 Qs)');
    } else if (preset === 'neet45Chem') {
      setSelectedChapterIds(CHEMISTRY_CHAPTERS.map((c) => c.id));
      setChapterListSubject('chemistry');
      setSelectedSections(['liners', 'ar', 'mcq', 'pyq', 'module']);
      setPoolFilter('all');
      setQuestionCount(45);
      setMode('test');
      setTimerOption('45');
      setShuffleOrder(true);
      setCustomName('NEET Chemistry Mock (45 Qs)');
    } else if (preset === 'neet45Phy') {
      setSelectedChapterIds(PHYSICS_CHAPTERS.map((c) => c.id));
      setChapterListSubject('physics');
      setSelectedSections(['liners', 'ar', 'mcq', 'pyq', 'module']);
      setPoolFilter('all');
      setQuestionCount(45);
      setMode('test');
      setTimerOption('45');
      setShuffleOrder(true);
      setCustomName('NEET Physics Mock (45 Qs)');
    } else if (preset === 'sprint20') {
      setSelectedChapterIds(CHAPTERS.map((c) => c.id));
      setChapterListSubject('all');
      setSelectedSections(['liners', 'ar', 'mcq', 'pyq', 'module']);
      setPoolFilter('unattempted');
      setQuestionCount(20);
      setMode('test');
      setTimerOption('15');
      setShuffleOrder(true);
      setCustomName('Rapid 20-Q Sprint');
    } else if (preset === 'mistakes') {
      setSelectedChapterIds(CHAPTERS.map((c) => c.id));
      setChapterListSubject('all');
      setSelectedSections(['liners', 'ar', 'mcq', 'pyq', 'module']);
      setPoolFilter('mistakes');
      setQuestionCount(30);
      setMode('study');
      setTimerOption('none');
      setShuffleOrder(true);
      setCustomName('Mistake Recovery Drill');
    } else if (preset === 'class11') {
      setSelectedChapterIds(
        CHAPTERS.filter((c) => c.classLevel === 'Class XI').map((c) => c.id)
      );
      setChapterListSubject('all');
      setSelectedSections(['liners', 'ar', 'mcq', 'pyq', 'module']);
      setPoolFilter('all');
      setQuestionCount(45);
      setMode('test');
      setTimerOption('45');
      setShuffleOrder(true);
      setCustomName('Class XI Combined Mock');
    } else {
      setSelectedChapterIds(
        CHAPTERS.filter((c) => c.classLevel === 'Class XII').map((c) => c.id)
      );
      setChapterListSubject('all');
      setSelectedSections(['liners', 'ar', 'mcq', 'pyq', 'module']);
      setPoolFilter('all');
      setQuestionCount(45);
      setMode('test');
      setTimerOption('45');
      setShuffleOrder(true);
      setCustomName('Class XII Combined Mock');
    }
  };

  const assembleSelectedPaper = () => {
    const ordered = shuffleOrder ? shuffleQuestions(matchingPool) : matchingPool;
    const chosen = ordered.slice(0, effectiveCount);
    const defaultTitle = `Custom ${mode === 'test' ? 'Mock' : 'Drill'} · ${
      chosen.length
    } Qs · ${selectedChapterIds.length} Ch.`;
    return {
      title: customName.trim() || defaultTitle,
      questions: chosen,
    };
  };

  const handleLaunch = () => {
    if (effectiveCount === 0) return;
    const { title, questions } = assembleSelectedPaper();
    onStartCustomMock({
      title,
      questions,
      mode,
      timeLimitSec: computedTimeLimitSec,
    });
  };

  const handleCreatePdf = async () => {
    if (effectiveCount === 0 || pdfStatus === 'generating') return;
    setPdfStatus('generating');
    setPdfError('');
    try {
      const { generateCustomMockPdf } = await import('../utils/mockPdfGenerator');
      const { title, questions } = assembleSelectedPaper();
      const filename = await generateCustomMockPdf({
        title,
        questions,
        timeLimitSec: computedTimeLimitSec,
        selectedChapterIds,
        includeOmrSheet: pdfIncludeOmr,
        includeAnswerKey: pdfIncludeAnswerKey,
        includeExplanations: pdfIncludeExplanations,
      });
      setLastPdfName(filename);
      setPdfStatus('done');
      window.setTimeout(() => {
        setPdfStatus((curr) => (curr === 'done' ? 'idle' : curr));
      }, 6000);
    } catch (err) {
      setPdfError(err instanceof Error ? err.message : 'Could not generate PDF. Please try again.');
      setPdfStatus('error');
    }
  };

  const formatMinutes = (sec?: number) => {
    if (!sec) return 'No time limit';
    const mins = Math.round(sec / 60);
    return `${mins} min countdown`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
            Mock Test Builder
          </h1>
        </div>
      </div>

      {/* 1-Click Quick Templates */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-extrabold text-zinc-500 dark:text-zinc-400 inline-flex items-center gap-1.5 mr-1 uppercase tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Quick presets:</span>
        </span>
        {(
          [
            ['neet45Zoo', 'NEET 45-Q Zoology'],
            ['neet45Bot', 'NEET 45-Q Botany'],
            ['neet45Chem', 'NEET 45-Q Chemistry'],
            ['neet45Phy', 'NEET 45-Q Physics'],
            ['sprint20', '20-Q Unattempted Sprint'],
            ['mistakes', 'Mistake Recovery'],
            ['class11', 'Class XI Mock'],
            ['class12', 'Class XII Mock'],
          ] as const
        ).map(([key, label]) => {
          const presetTone =
            key === 'neet45Zoo' || key === 'neet45Bot'
              ? 'border-emerald-300 border-b-emerald-400 dark:border-emerald-700/80 dark:border-b-emerald-600 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/35'
              : key === 'neet45Chem'
              ? 'border-teal-300 border-b-teal-400 dark:border-teal-700/80 dark:border-b-teal-600 text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/35'
              : key === 'neet45Phy'
              ? 'border-indigo-300 border-b-indigo-400 dark:border-indigo-700/80 dark:border-b-indigo-600 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/35'
              : key === 'mistakes'
              ? 'border-amber-300 border-b-amber-400 dark:border-amber-700/80 dark:border-b-amber-600 text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/35'
              : 'border-zinc-200 border-b-zinc-300 dark:border-zinc-700 dark:border-b-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1E2028]';
          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                triggerHaptic(10);
                applyQuickPreset(key);
              }}
              className={`px-3.5 py-2 text-xs font-extrabold rounded-2xl border-2 border-b-[3px] active:translate-y-[1px] active:border-b-2 bg-white dark:bg-[#161820] transition-all whitespace-nowrap cursor-pointer ${presetTone}`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Main Two-Column Builder Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left 2 Columns: Chapters + Rules */}
        <div className="lg:col-span-2 space-y-6">
          {/* Step 1: Chapters */}
          <div className="p-5 sm:p-6 rounded-3xl border-2 border-b-[5px] border-zinc-200 border-b-zinc-300 dark:border-zinc-800 dark:border-b-zinc-950 bg-white dark:bg-[#14161D] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-black text-zinc-900 dark:text-zinc-50">
                  1. Select Chapters
                </h2>
                <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400 mt-0.5 tabular-nums">
                  {selectedChapterIds.length} of {CHAPTERS.length} selected
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(10);
                    setSelectedChapterIds(CHAPTERS.map((c) => c.id));
                  }}
                  className="px-3 py-1.5 font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 border-b-zinc-300 dark:border-zinc-700 dark:border-b-zinc-900 bg-white dark:bg-[#1B1D26] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#232632] active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer"
                >
                  All {CHAPTERS.length}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(10);
                    setSelectedChapterIds(ZOOLOGY_CHAPTERS.map((c) => c.id));
                  }}
                  className="px-3 py-1.5 font-extrabold rounded-xl border-2 border-b-[3px] border-rose-300 border-b-rose-400 dark:border-rose-700 dark:border-b-rose-900 bg-rose-50/70 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/50 active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer"
                >
                  Zoology ({ZOOLOGY_CHAPTERS.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(10);
                    setSelectedChapterIds(BOTANY_CHAPTERS.map((c) => c.id));
                  }}
                  className="px-3 py-1.5 font-extrabold rounded-xl border-2 border-b-[3px] border-emerald-300 border-b-emerald-400 dark:border-emerald-700 dark:border-b-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer"
                >
                  Botany ({BOTANY_CHAPTERS.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(10);
                    setSelectedChapterIds(CHEMISTRY_CHAPTERS.map((c) => c.id));
                  }}
                  className="px-3 py-1.5 font-extrabold rounded-xl border-2 border-b-[3px] border-sky-300 border-b-sky-400 dark:border-sky-700 dark:border-b-sky-900 bg-sky-50/70 dark:bg-sky-950/30 text-sky-700 dark:text-sky-300 hover:bg-sky-50 dark:hover:bg-sky-950/50 active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer"
                >
                  Chemistry ({CHEMISTRY_CHAPTERS.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(10);
                    setSelectedChapterIds(PHYSICS_CHAPTERS.map((c) => c.id));
                  }}
                  className="px-3 py-1.5 font-extrabold rounded-xl border-2 border-b-[3px] border-indigo-300 border-b-indigo-400 dark:border-indigo-700 dark:border-b-indigo-900 bg-indigo-50/70 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer"
                >
                  Physics ({PHYSICS_CHAPTERS.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(10);
                    setSelectedChapterIds(
                      CHAPTERS.filter((c) => c.classLevel === 'Class XI').map((c) => c.id)
                    );
                  }}
                  className="px-3 py-1.5 font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 border-b-zinc-300 dark:border-zinc-700 dark:border-b-zinc-900 bg-white dark:bg-[#1B1D26] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#232632] active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer"
                >
                  Class XI
                </button>
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(10);
                    setSelectedChapterIds(
                      CHAPTERS.filter((c) => c.classLevel === 'Class XII').map((c) => c.id)
                    );
                  }}
                  className="px-3 py-1.5 font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 border-b-zinc-300 dark:border-zinc-700 dark:border-b-zinc-900 bg-white dark:bg-[#1B1D26] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#232632] active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer"
                >
                  Class XII
                </button>
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(10);
                    selectWeakChapters();
                  }}
                  className="px-3 py-1.5 font-extrabold rounded-xl border-2 border-b-[3px] border-amber-300 border-b-amber-400 dark:border-amber-700 dark:border-b-amber-900 bg-amber-50/70 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 hover:bg-amber-50 active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer"
                >
                  Weak Only
                </button>
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(10);
                    setSelectedChapterIds([]);
                  }}
                  className="px-2.5 py-1.5 font-extrabold rounded-xl text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>

            {/* View filter by subject */}
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-zinc-100 dark:bg-[#0F1117] border-2 border-zinc-200/80 dark:border-zinc-800 w-fit">
              {(
                [
                  ['all', `All (${CHAPTERS.length})`],
                  ['zoology', `Zoology (${ZOOLOGY_CHAPTERS.length})`],
                  ['botany', `Botany (${BOTANY_CHAPTERS.length})`],
                  ['chemistry', `Chemistry (${CHEMISTRY_CHAPTERS.length})`],
                  ['physics', `Physics (${PHYSICS_CHAPTERS.length})`],
                ] as const
              ).map(([subj, label]) => {
                const active = chapterListSubject === subj;
                const activeBg =
                  subj === 'zoology'
                    ? 'bg-rose-500 border-2 border-b-[3px] border-rose-500 border-b-rose-600'
                    : subj === 'botany'
                    ? 'bg-emerald-500 border-2 border-b-[3px] border-emerald-500 border-b-emerald-600'
                    : subj === 'chemistry'
                    ? 'bg-sky-500 border-2 border-b-[3px] border-sky-500 border-b-sky-600'
                    : subj === 'physics'
                    ? 'bg-indigo-500 border-2 border-b-[3px] border-indigo-500 border-b-indigo-600'
                    : 'bg-zinc-900 dark:bg-zinc-100 border-2 border-b-[3px] border-zinc-900 border-b-zinc-950 dark:border-zinc-100 dark:border-b-zinc-300';
                return (
                  <button
                    key={subj}
                    type="button"
                    onClick={() => {
                      triggerHaptic(10);
                      setChapterListSubject(subj);
                    }}
                    className={`relative px-3 py-1.5 text-xs font-extrabold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? subj === 'all'
                          ? 'text-white dark:text-zinc-950'
                          : 'text-white'
                        : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="mock-subject-pill"
                        transition={{ duration: 0.2, ease: MOTION_EASE }}
                        className={`absolute inset-0 rounded-xl ${activeBg}`}
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-96 overflow-y-auto pr-1">
              {visibleChapters.map((ch) => {
                const isSelected = selectedChapterIds.includes(ch.id);
                const availCount = chapterMatchCounts[ch.id] ?? 0;
                const subj = ch.subject ?? 'zoology';
                const selectedBox =
                  subj === 'chemistry'
                    ? 'border-sky-400 border-b-sky-500 bg-sky-50/70 dark:border-sky-500/70 dark:border-b-sky-600 dark:bg-sky-950/30'
                    : subj === 'physics'
                    ? 'border-indigo-400 border-b-indigo-500 bg-indigo-50/70 dark:border-indigo-500/70 dark:border-b-indigo-600 dark:bg-indigo-950/30'
                    : subj === 'zoology'
                    ? 'border-rose-400 border-b-rose-500 bg-rose-50/70 dark:border-rose-500/70 dark:border-b-rose-600 dark:bg-rose-950/30'
                    : 'border-emerald-400 border-b-emerald-500 bg-emerald-50/70 dark:border-emerald-500/70 dark:border-b-emerald-600 dark:bg-emerald-950/30';
                const checkBox =
                  subj === 'chemistry'
                    ? 'border-sky-500 bg-sky-500 text-white'
                    : subj === 'physics'
                    ? 'border-indigo-500 bg-indigo-500 text-white'
                    : subj === 'zoology'
                    ? 'border-rose-500 bg-rose-500 text-white'
                    : 'border-emerald-500 bg-emerald-500 text-white';
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      triggerHaptic(10);
                      toggleChapter(ch.id);
                    }}
                    className={`text-left px-3.5 py-3 rounded-2xl border-2 border-b-[3px] active:translate-y-[1px] active:border-b-2 transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? selectedBox
                        : 'border-zinc-200 border-b-zinc-300 dark:border-zinc-800 dark:border-b-zinc-950 bg-white dark:bg-[#191C25] hover:border-zinc-300 dark:hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? checkBox
                            : 'border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-zinc-900 dark:text-zinc-100 truncate">
                          <span className="font-mono text-zinc-500 dark:text-zinc-400 mr-1.5">
                            {ch.code.padStart(2, '0')}
                          </span>
                          {ch.shortTitle}
                        </p>
                        <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                          {SUBJECT_LABELS[subj]} · {ch.classLevel}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-black font-mono tabular-nums text-zinc-600 dark:text-zinc-300 shrink-0">
                      {availCount} Q
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Question Format, Pool & Test Parameters */}
          <div className="p-5 sm:p-6 rounded-3xl border-2 border-b-[5px] border-zinc-200 border-b-zinc-300 dark:border-zinc-800 dark:border-b-zinc-950 bg-white dark:bg-[#14161D] space-y-6">
            <h2 className="text-base font-black text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-emerald-500" />
              <span>2. Configure Paper &amp; Timer</span>
            </h2>

            {/* Sections */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold text-zinc-600 dark:text-zinc-400 uppercase tracking-wide block">
                Question Formats
              </label>
              <div className="flex flex-wrap gap-2">
                {(['liners', 'ar', 'mcq', 'pyq', 'module'] as const).map((sec) => {
                  const active = selectedSections.includes(sec);
                  return (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => {
                        triggerHaptic(10);
                        toggleSection(sec);
                      }}
                      className={`px-3.5 py-2.5 rounded-2xl border-2 border-b-[3px] active:translate-y-[1px] active:border-b-2 text-xs font-extrabold transition-all flex items-center justify-between gap-2 whitespace-nowrap cursor-pointer ${
                        active
                          ? 'border-emerald-400 border-b-emerald-500 dark:border-emerald-500/80 dark:border-b-emerald-600 bg-emerald-50 dark:bg-emerald-950/35 text-emerald-800 dark:text-emerald-200'
                          : 'border-zinc-200 border-b-zinc-300 dark:border-zinc-800 dark:border-b-zinc-950 bg-white dark:bg-[#191C25] text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
                      }`}
                    >
                      <span className="whitespace-nowrap">{SECTION_SHORT_LABELS[sec]}</span>
                      <span className="font-mono tabular-nums text-[11px] opacity-80">
                        {poolSectionBreakdown[sec]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Source Pool Filter */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold text-zinc-600 dark:text-zinc-400 uppercase tracking-wide block">
                Question Pool
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-2xl bg-zinc-100 dark:bg-[#0F1117] border-2 border-zinc-200/80 dark:border-zinc-800">
                {(
                  [
                    ['all', 'All Matching'],
                    ['unattempted', 'Unattempted'],
                    ['mistakes', 'Mistakes & Weak'],
                    ['bookmarked', 'Bookmarked'],
                  ] as const
                ).map(([val, label]) => {
                  const active = poolFilter === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        triggerHaptic(10);
                        setPoolFilter(val);
                      }}
                      className={`relative py-2 px-2.5 text-xs font-extrabold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'text-white'
                          : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="mock-pool-pill"
                          transition={{ duration: 0.2, ease: MOTION_EASE }}
                          className="absolute inset-0 rounded-xl bg-emerald-500 border-2 border-b-[3px] border-emerald-500 border-b-emerald-600"
                        />
                      )}
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Question Count */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <label className="font-extrabold text-zinc-600 dark:text-zinc-400 uppercase tracking-wide">
                  Number of Questions
                </label>
                <span className="font-mono tabular-nums text-zinc-900 dark:text-zinc-100 font-black">
                  <AnimatedNumber value={effectiveCount} duration={0.28} /> selected (of{' '}
                  <AnimatedNumber value={matchingPool.length} duration={0.28} /> available)
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {COUNT_PRESETS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => {
                      triggerHaptic(10);
                      setQuestionCount(n);
                    }}
                    className={`px-3.5 py-2 text-xs font-mono font-black rounded-2xl border-2 border-b-[3px] active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer ${
                      questionCount === n
                        ? 'border-emerald-500 border-b-emerald-600 bg-emerald-500 text-white'
                        : 'border-zinc-200 border-b-zinc-300 dark:border-zinc-700 dark:border-b-zinc-900 bg-white dark:bg-[#191C25] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#232632]'
                    }`}
                  >
                    {n}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(10);
                    setQuestionCount(Math.max(1, matchingPool.length));
                  }}
                  disabled={matchingPool.length === 0}
                  className={`px-3.5 py-2 text-xs font-mono font-black rounded-2xl border-2 border-b-[3px] active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer disabled:opacity-40 ${
                    matchingPool.length > 0 && questionCount >= matchingPool.length
                      ? 'border-emerald-500 border-b-emerald-600 bg-emerald-500 text-white'
                      : 'border-zinc-200 border-b-zinc-300 dark:border-zinc-700 dark:border-b-zinc-900 bg-white dark:bg-[#191C25] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#232632]'
                  }`}
                >
                  All ({matchingPool.length})
                </button>
              </div>
              {matchingPool.length > 5 && (
                <input
                  type="range"
                  min={5}
                  max={Math.min(200, matchingPool.length)}
                  step={1}
                  value={Math.min(Math.max(5, questionCount), Math.min(200, matchingPool.length))}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                  aria-label="Custom question count slider"
                  className="w-full h-2.5 accent-emerald-500 cursor-pointer"
                />
              )}
            </div>

            {/* Mode & Countdown Timer */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t-2 border-zinc-100 dark:border-zinc-800/80">
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-zinc-600 dark:text-zinc-400 uppercase tracking-wide block">
                  Session Mode
                </label>
                <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-zinc-100 dark:bg-[#0F1117] border-2 border-zinc-200/80 dark:border-zinc-800">
                  {(
                    [
                      ['test', 'Timed Test'],
                      ['study', 'Study Mode'],
                    ] as const
                  ).map(([m, label]) => {
                    const active = mode === m;
                    return (
                      <button
                        key={m}
                        type="button"
                        onClick={() => {
                          triggerHaptic(10);
                          setMode(m);
                        }}
                        className={`relative py-2 text-xs font-extrabold rounded-xl transition-colors cursor-pointer ${
                          active
                            ? 'text-white'
                            : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="mock-mode-pill"
                            transition={{ duration: 0.2, ease: MOTION_EASE }}
                            className={`absolute inset-0 rounded-xl border-2 border-b-[3px] ${
                              m === 'test'
                                ? 'bg-sky-500 border-sky-500 border-b-sky-600'
                                : 'bg-emerald-500 border-emerald-500 border-b-emerald-600'
                            }`}
                          />
                        )}
                        <span className="relative z-10">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-extrabold text-zinc-600 dark:text-zinc-400 uppercase tracking-wide block">
                  Countdown Timer {mode === 'study' ? '(Test mode only)' : ''}
                </label>
                <select
                  value={mode === 'study' ? 'none' : timerOption}
                  disabled={mode === 'study'}
                  onChange={(e) => setTimerOption(e.target.value as TimerOption)}
                  className="w-full px-3.5 py-2.5 text-xs font-bold rounded-2xl border-2 border-b-[3px] border-zinc-200 border-b-zinc-300 dark:border-zinc-700 dark:border-b-zinc-900 bg-white dark:bg-[#191C25] text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-sky-400 disabled:opacity-50"
                >
                  <option value="auto">Auto (1 min / question)</option>
                  <option value="15">15 minutes</option>
                  <option value="30">30 minutes</option>
                  <option value="45">45 minutes</option>
                  <option value="60">60 minutes</option>
                  <option value="none">No time limit (stopwatch)</option>
                </select>
              </div>
            </div>

            {/* Name & Shuffle */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
              <div className="space-y-1.5">
                <label className="text-xs font-extrabold text-zinc-600 dark:text-zinc-400 uppercase tracking-wide block">
                  Custom Title (optional)
                </label>
                <input
                  type="text"
                  maxLength={80}
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="e.g. Human Physiology Revision Mock"
                  className="w-full px-3.5 py-2.5 text-xs font-bold rounded-2xl border-2 border-b-[3px] border-zinc-200 border-b-zinc-300 dark:border-zinc-700 dark:border-b-zinc-900 bg-zinc-50 dark:bg-[#191C25] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-emerald-400"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  triggerHaptic(10);
                  setShuffleOrder((v) => !v);
                }}
                className={`px-4 py-2.5 rounded-2xl border-2 border-b-[3px] active:translate-y-[1px] active:border-b-2 text-xs font-extrabold transition-all flex items-center justify-between cursor-pointer ${
                  shuffleOrder
                    ? 'border-emerald-400 border-b-emerald-500 dark:border-emerald-500/80 dark:border-b-emerald-600 text-emerald-800 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/35'
                    : 'border-zinc-200 border-b-zinc-300 dark:border-zinc-700 dark:border-b-zinc-900 bg-white dark:bg-[#191C25] text-zinc-500 dark:text-zinc-400'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Shuffle Question Order</span>
                </span>
                <span className="font-mono text-[11px] font-black">
                  {shuffleOrder ? 'ON' : 'OFF'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Sticky Summary & Launch Card */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="lg:sticky lg:top-20 p-5 sm:p-6 rounded-3xl border-2 border-b-[5px] border-zinc-200 border-b-zinc-300 dark:border-zinc-800 dark:border-b-zinc-950 bg-white dark:bg-[#14161D] space-y-5"
        >
          <div>
            <p className="text-[11px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Mock Test Summary
            </p>
            <h2 className="mt-1 text-lg font-black text-zinc-900 dark:text-zinc-50 truncate">
              {customName.trim() ||
                `Custom ${mode === 'test' ? 'Mock Test' : 'Study Drill'}`}
            </h2>
          </div>

          <div className="divide-y-2 divide-zinc-100 dark:divide-zinc-800/80 text-xs">
            <div className="py-2.5 flex items-center justify-between">
              <span className="font-bold text-zinc-500 dark:text-zinc-400">Questions</span>
              <span className="font-mono tabular-nums font-black text-zinc-900 dark:text-zinc-100">
                <AnimatedNumber value={effectiveCount} duration={0.28} />
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <span className="font-bold text-zinc-500 dark:text-zinc-400">Max NEET Score</span>
              <span className="font-mono tabular-nums font-black text-emerald-600 dark:text-emerald-400">
                <AnimatedNumber value={effectiveCount * 4} duration={0.28} suffix=" marks" />
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <span className="font-bold text-zinc-500 dark:text-zinc-400">Chapters Included</span>
              <span className="font-mono tabular-nums font-black text-zinc-800 dark:text-zinc-200">
                <AnimatedNumber value={selectedChapterIds.length} duration={0.25} /> / {CHAPTERS.length}
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <span className="font-bold text-zinc-500 dark:text-zinc-400">Scoring Scheme</span>
              <span className="font-mono tabular-nums font-black text-zinc-800 dark:text-zinc-200">
                +4 right / -1 wrong
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <span className="font-bold text-zinc-500 dark:text-zinc-400 inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-sky-500" />
                <span>Timer</span>
              </span>
              <span className="font-mono tabular-nums font-black text-zinc-800 dark:text-zinc-200">
                {computedTimeLimitSec ? (
                  <AnimatedNumber
                    value={Math.round(computedTimeLimitSec / 60)}
                    duration={0.28}
                    suffix=" min countdown"
                  />
                ) : (
                  formatMinutes(computedTimeLimitSec)
                )}
              </span>
            </div>
          </div>

          {effectiveCount === 0 ? (
            <div className="p-3.5 rounded-2xl border-2 border-b-[3px] border-amber-300 border-b-amber-400 dark:border-amber-700/60 bg-amber-50 dark:bg-amber-950/30 text-xs font-bold text-amber-800 dark:text-amber-300 leading-relaxed">
              No questions match your current selection. Select at least one chapter or broaden the Question Pool filter.
            </div>
          ) : (
            <div className="space-y-4">
              {/* Two-option Delivery Selector: Attempt Online vs Create PDF */}
              <div className="space-y-2">
                <p className="text-xs font-extrabold text-zinc-600 dark:text-zinc-400 uppercase tracking-wide">
                  Choose Test Option
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      triggerHaptic(10);
                      setDeliveryOption('online');
                    }}
                    className={`p-3 rounded-2xl border-2 border-b-[4px] active:translate-y-[1px] active:border-b-2 text-left transition-all cursor-pointer ${
                      deliveryOption === 'online'
                        ? 'border-sky-400 border-b-sky-500 dark:border-sky-500/80 dark:border-b-sky-600 bg-sky-50 dark:bg-sky-950/35'
                        : 'border-zinc-200 border-b-zinc-300 dark:border-zinc-800 dark:border-b-zinc-950 bg-white dark:bg-[#191C25] hover:border-zinc-300 dark:hover:border-zinc-700'
                    }`}
                  >
                    <Monitor
                      className={`w-4 h-4 ${
                        deliveryOption === 'online'
                          ? 'text-sky-600 dark:text-sky-300'
                          : 'text-zinc-400 dark:text-zinc-500'
                      }`}
                    />
                    <p className="mt-1.5 text-xs font-black text-zinc-900 dark:text-zinc-100">
                      Attempt Online
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 leading-tight">
                      Live timer &amp; analytics
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      triggerHaptic(10);
                      setDeliveryOption('pdf');
                    }}
                    className={`p-3 rounded-2xl border-2 border-b-[4px] active:translate-y-[1px] active:border-b-2 text-left transition-all cursor-pointer ${
                      deliveryOption === 'pdf'
                        ? 'border-indigo-400 border-b-indigo-500 dark:border-indigo-500/80 dark:border-b-indigo-600 bg-indigo-50 dark:bg-indigo-950/35'
                        : 'border-zinc-200 border-b-zinc-300 dark:border-zinc-800 dark:border-b-zinc-950 bg-white dark:bg-[#191C25] hover:border-zinc-300 dark:hover:border-zinc-700'
                    }`}
                  >
                    <FileDown
                      className={`w-4 h-4 ${
                        deliveryOption === 'pdf'
                          ? 'text-indigo-600 dark:text-indigo-300'
                          : 'text-zinc-400 dark:text-zinc-500'
                      }`}
                    />
                    <p className="mt-1.5 text-xs font-black text-zinc-900 dark:text-zinc-100">
                      Create PDF
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 leading-tight">
                      Printable A4 test paper
                    </p>
                  </button>
                </div>
              </div>

              {deliveryOption === 'online' ? (
                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {mode === 'test'
                    ? computedTimeLimitSec
                      ? 'Test auto-submits when time expires. Incorrect answers are saved to your Mistake Notebook and results are logged to Performance Trends.'
                      : 'Answers are evaluated on submit (+4 / -1). Incorrect answers are saved to your Mistake Notebook.'
                    : 'Study Mode reveals the correct NCERT answer and explanation immediately after each question.'}
                </p>
              ) : (
                <div className="space-y-2 p-3.5 rounded-2xl border-2 border-zinc-200/90 dark:border-zinc-800 bg-zinc-50 dark:bg-[#191C25]">
                  <p className="text-[11px] font-black uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
                    PDF Paper Includes
                  </p>
                  {(
                    [
                      ['omr', 'Printable OMR Bubble Sheet', pdfIncludeOmr, setPdfIncludeOmr],
                      ['key', 'Official Answer Key Grid', pdfIncludeAnswerKey, setPdfIncludeAnswerKey],
                      [
                        'exp',
                        'Detailed NCERT Explanations',
                        pdfIncludeExplanations,
                        setPdfIncludeExplanations,
                      ],
                    ] as const
                  ).map(([id, label, checked, setter]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        triggerHaptic(10);
                        setter((v) => !v);
                      }}
                      className="w-full flex items-center justify-between gap-2 py-1 text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-100 cursor-pointer"
                    >
                      <span>{label}</span>
                      <span
                        className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${
                          checked
                            ? 'border-indigo-500 bg-indigo-500 text-white'
                            : 'border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {pdfStatus === 'done' && (
                <div className="p-3 rounded-2xl border-2 border-b-[3px] border-emerald-300 border-b-emerald-400 dark:border-emerald-600/60 bg-emerald-50 dark:bg-emerald-950/35 text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span className="truncate" title={lastPdfName}>Saved: {lastPdfName}</span>
                </div>
              )}

              {pdfStatus === 'error' && (
                <div className="p-3 rounded-2xl border-2 border-b-[3px] border-red-300 border-b-red-400 dark:border-red-600/60 bg-red-50 dark:bg-red-950/35 text-xs font-bold text-red-700 dark:text-red-300">
                  {pdfError || 'Could not generate PDF. Please try again.'}
                </div>
              )}
            </div>
          )}

          {deliveryOption === 'online' ? (
            <button
              type="button"
              onClick={() => {
                triggerHaptic(12);
                handleLaunch();
              }}
              disabled={effectiveCount === 0}
              className="w-full py-3.5 px-5 rounded-2xl border-2 border-b-[4px] border-emerald-500 border-b-emerald-700 bg-emerald-500 hover:bg-emerald-400 text-white active:translate-y-[2px] active:border-b-2 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-black uppercase tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>
                {mode === 'test' ? 'Attempt Online (Start Mock)' : 'Attempt Online (Study Drill)'}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                triggerHaptic(12);
                handleCreatePdf();
              }}
              disabled={effectiveCount === 0 || pdfStatus === 'generating'}
              className="w-full py-3.5 px-5 rounded-2xl border-2 border-b-[4px] border-indigo-500 border-b-indigo-700 bg-indigo-500 hover:bg-indigo-400 text-white active:translate-y-[2px] active:border-b-2 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-black uppercase tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              <span>
                {pdfStatus === 'generating'
                  ? 'Creating Test PDF...'
                  : 'Create & Download Test PDF'}
              </span>
            </button>
          )}
        </motion.div>
      </div>
    </div>
  );
};
