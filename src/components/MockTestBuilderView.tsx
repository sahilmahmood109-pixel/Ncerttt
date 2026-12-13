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
    for (const q of matchingPool) {
      counts[q.section]++;
    }
    return counts;
  }, [matchingPool]);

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
      }, 3500);
    } catch {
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
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Assemble multi-chapter Zoology, Botany, Chemistry &amp; Physics papers · Printable PDF or live timed test
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Custom Mock Test Builder
          </h1>
        </div>
      </div>

      {/* 1-Click Quick Templates */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-zinc-500 dark:text-zinc-400 inline-flex items-center gap-1.5 mr-1">
          <Sparkles className="w-3.5 h-3.5" />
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
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => applyQuickPreset(key)}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors whitespace-nowrap cursor-pointer"
          >
            {label}
          </button>
        ))}
      </div>

      {/* Main Two-Column Builder Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left 2 Columns: Chapters + Rules */}
        <div className="lg:col-span-2 space-y-6">
          {/* Step 1: Chapters */}
          <div className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  1. Select Chapters
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 font-mono tabular-nums">
                  {selectedChapterIds.length} of {CHAPTERS.length} selected
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedChapterIds(CHAPTERS.map((c) => c.id))}
                  className="px-2.5 py-1 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  All {CHAPTERS.length}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedChapterIds(ZOOLOGY_CHAPTERS.map((c) => c.id))}
                  className="px-2.5 py-1 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  Zoology ({ZOOLOGY_CHAPTERS.length})
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedChapterIds(BOTANY_CHAPTERS.map((c) => c.id))}
                  className="px-2.5 py-1 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  Botany ({BOTANY_CHAPTERS.length})
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedChapterIds(CHEMISTRY_CHAPTERS.map((c) => c.id))}
                  className="px-2.5 py-1 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  Chemistry ({CHEMISTRY_CHAPTERS.length})
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedChapterIds(PHYSICS_CHAPTERS.map((c) => c.id))}
                  className="px-2.5 py-1 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  Physics ({PHYSICS_CHAPTERS.length})
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedChapterIds(
                      CHAPTERS.filter((c) => c.classLevel === 'Class XI').map((c) => c.id)
                    )
                  }
                  className="px-2.5 py-1 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  Class XI
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedChapterIds(
                      CHAPTERS.filter((c) => c.classLevel === 'Class XII').map((c) => c.id)
                    )
                  }
                  className="px-2.5 py-1 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  Class XII
                </button>
                <button
                  type="button"
                  onClick={selectWeakChapters}
                  className="px-2.5 py-1 rounded-md border border-zinc-200 dark:border-zinc-800 text-amber-600 dark:text-amber-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  Weak Only
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedChapterIds([])}
                  className="px-2.5 py-1 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>

            {/* View filter by subject */}
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 w-fit">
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
                return (
                  <button
                    key={subj}
                    type="button"
                    onClick={() => setChapterListSubject(subj)}
                    className={`relative px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'text-zinc-900 dark:text-zinc-100'
                        : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="mock-subject-pill"
                        transition={{ duration: 0.2, ease: MOTION_EASE }}
                        className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-96 overflow-y-auto pr-1">
              {visibleChapters.map((ch) => {
                const isSelected = selectedChapterIds.includes(ch.id);
                const availCount = chapterMatchCounts[ch.id] ?? 0;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => toggleChapter(ch.id)}
                    className={`text-left px-3.5 py-2.5 rounded-lg border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'border-zinc-900 dark:border-zinc-300 bg-zinc-900/[0.04] dark:bg-zinc-100/[0.06]'
                        : 'border-zinc-200 dark:border-zinc-800/90 hover:border-zinc-300 dark:hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-4 h-4 rounded-[4px] border flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                            : 'border-zinc-300 dark:border-zinc-700'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 stroke-[2.5]" />}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate">
                          <span className="font-mono text-zinc-500 dark:text-zinc-400 mr-1.5">
                            {ch.code.padStart(2, '0')}
                          </span>
                          {ch.shortTitle}
                        </p>
                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                          {SUBJECT_LABELS[ch.subject ?? 'zoology']} · {ch.classLevel}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400 shrink-0">
                      {availCount} Q
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Question Format, Pool & Test Parameters */}
          <div className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] space-y-6">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-zinc-500" />
              <span>2. Configure Paper &amp; Timer</span>
            </h2>

            {/* Sections */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400 block">
                Question Formats
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {(['liners', 'ar', 'mcq', 'pyq', 'module'] as const).map((sec) => {
                  const active = selectedSections.includes(sec);
                  return (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => toggleSection(sec)}
                      className={`px-3.5 py-2.5 rounded-lg border text-xs font-medium transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                        active
                          ? 'border-zinc-900 dark:border-zinc-200 bg-zinc-900/[0.04] dark:bg-zinc-100/[0.07] text-zinc-900 dark:text-zinc-100'
                          : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
                      }`}
                    >
                      <span>{SECTION_SHORT_LABELS[sec]}</span>
                      <span className="font-mono tabular-nums text-[11px] opacity-75">
                        {poolSectionBreakdown[sec]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Source Pool Filter */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400 block">
                Question Pool
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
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
                      onClick={() => setPoolFilter(val)}
                      className={`relative py-2 px-2.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'text-zinc-900 dark:text-zinc-100'
                          : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="mock-pool-pill"
                          transition={{ duration: 0.2, ease: MOTION_EASE }}
                          className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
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
                <label className="font-medium text-zinc-600 dark:text-zinc-400">
                  Number of Questions
                </label>
                <span className="font-mono tabular-nums text-zinc-900 dark:text-zinc-100 font-medium">
                  <AnimatedNumber value={effectiveCount} duration={0.28} /> selected (of{' '}
                  <AnimatedNumber value={matchingPool.length} duration={0.28} /> available)
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {COUNT_PRESETS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setQuestionCount(n)}
                    className={`px-3 py-1.5 text-xs font-mono font-medium rounded-lg border transition-colors cursor-pointer ${
                      questionCount === n
                        ? 'border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {n}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setQuestionCount(Math.max(1, matchingPool.length))}
                  disabled={matchingPool.length === 0}
                  className={`px-3 py-1.5 text-xs font-mono font-medium rounded-lg border transition-colors cursor-pointer disabled:opacity-40 ${
                    matchingPool.length > 0 && questionCount >= matchingPool.length
                      ? 'border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800'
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
                  step={5}
                  value={Math.min(Math.max(5, questionCount), Math.min(200, matchingPool.length))}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                  aria-label="Custom question count slider"
                  className="w-full accent-zinc-900 dark:accent-zinc-100 cursor-pointer"
                />
              )}
            </div>

            {/* Mode & Countdown Timer */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-zinc-100 dark:border-zinc-800/80">
              <div className="space-y-2">
                <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400 block">
                  Session Mode
                </label>
                <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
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
                        onClick={() => setMode(m)}
                        className={`relative py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                          active
                            ? 'text-zinc-900 dark:text-zinc-100'
                            : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="mock-mode-pill"
                            transition={{ duration: 0.2, ease: MOTION_EASE }}
                            className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                          />
                        )}
                        <span className="relative z-10">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400 block">
                  Countdown Timer {mode === 'study' ? '(Test mode only)' : ''}
                </label>
                <select
                  value={mode === 'study' ? 'none' : timerOption}
                  disabled={mode === 'study'}
                  onChange={(e) => setTimerOption(e.target.value as TimerOption)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#16161A] text-zinc-900 dark:text-zinc-100 focus:outline-none disabled:opacity-50"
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
                <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400 block">
                  Custom Title (optional)
                </label>
                <input
                  type="text"
                  maxLength={80}
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="e.g. Human Physiology Revision Mock"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#16161A] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600"
                />
              </div>

              <button
                type="button"
                onClick={() => setShuffleOrder((v) => !v)}
                className={`px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors flex items-center justify-between cursor-pointer ${
                  shuffleOrder
                    ? 'border-zinc-900 dark:border-zinc-300 text-zinc-900 dark:text-zinc-100 bg-zinc-900/[0.04] dark:bg-zinc-100/[0.06]'
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Shuffle Question Order</span>
                </span>
                <span className="font-mono text-[11px]">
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
          className="lg:sticky lg:top-20 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] space-y-5"
        >
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Mock Test Summary</p>
            <h2 className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50 truncate">
              {customName.trim() ||
                `Custom ${mode === 'test' ? 'Mock Test' : 'Study Drill'}`}
            </h2>
          </div>

          <div className="divide-y divide-zinc-100 dark:divide-zinc-800/80 text-xs">
            <div className="py-2.5 flex items-center justify-between">
              <span className="text-zinc-500 dark:text-zinc-400">Questions</span>
              <span className="font-mono tabular-nums font-semibold text-zinc-900 dark:text-zinc-100">
                <AnimatedNumber value={effectiveCount} duration={0.28} />
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <span className="text-zinc-500 dark:text-zinc-400">Max NEET Score</span>
              <span className="font-mono tabular-nums font-semibold text-zinc-900 dark:text-zinc-100">
                <AnimatedNumber value={effectiveCount * 4} duration={0.28} suffix=" marks" />
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <span className="text-zinc-500 dark:text-zinc-400">Chapters Included</span>
              <span className="font-mono tabular-nums text-zinc-800 dark:text-zinc-200">
                <AnimatedNumber value={selectedChapterIds.length} duration={0.25} /> / {CHAPTERS.length}
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <span className="text-zinc-500 dark:text-zinc-400">Scoring Scheme</span>
              <span className="font-mono tabular-nums text-zinc-800 dark:text-zinc-200">
                +4 right / -1 wrong
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <span className="text-zinc-500 dark:text-zinc-400 inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Timer</span>
              </span>
              <span className="font-mono tabular-nums text-zinc-800 dark:text-zinc-200">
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
            <div className="p-3 rounded-lg border border-amber-500/30 bg-amber-500/5 text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
              No questions match your current selection. Select at least one chapter or broaden the Question Pool filter.
            </div>
          ) : (
            <div className="space-y-4">
              {/* Two-option Delivery Selector: Attempt Online vs Create PDF */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Choose Test Option
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryOption('online')}
                    className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                      deliveryOption === 'online'
                        ? 'border-zinc-900 dark:border-zinc-200 bg-zinc-900/[0.05] dark:bg-zinc-100/[0.08]'
                        : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                    }`}
                  >
                    <Monitor
                      className={`w-4 h-4 ${
                        deliveryOption === 'online'
                          ? 'text-zinc-900 dark:text-zinc-100'
                          : 'text-zinc-400 dark:text-zinc-500'
                      }`}
                    />
                    <p className="mt-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      Attempt Online
                    </p>
                    <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400 leading-tight">
                      Live timer &amp; analytics
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryOption('pdf')}
                    className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                      deliveryOption === 'pdf'
                        ? 'border-zinc-900 dark:border-zinc-200 bg-zinc-900/[0.05] dark:bg-zinc-100/[0.08]'
                        : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                    }`}
                  >
                    <FileDown
                      className={`w-4 h-4 ${
                        deliveryOption === 'pdf'
                          ? 'text-zinc-900 dark:text-zinc-100'
                          : 'text-zinc-400 dark:text-zinc-500'
                      }`}
                    />
                    <p className="mt-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      Create PDF
                    </p>
                    <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400 leading-tight">
                      Printable A4 test paper
                    </p>
                  </button>
                </div>
              </div>

              {deliveryOption === 'online' ? (
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {mode === 'test'
                    ? computedTimeLimitSec
                      ? 'Test auto-submits when time expires. Incorrect answers are saved to your Mistake Notebook and results are logged to Performance Trends.'
                      : 'Answers are evaluated on submit (+4 / -1). Incorrect answers are saved to your Mistake Notebook.'
                    : 'Study Mode reveals the correct NCERT answer and explanation immediately after each question.'}
                </p>
              ) : (
                <div className="space-y-2 p-3 rounded-lg border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/70 dark:bg-[#16161A]">
                  <p className="text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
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
                      onClick={() => setter((v) => !v)}
                      className="w-full flex items-center justify-between gap-2 py-1 text-xs text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-100 cursor-pointer"
                    >
                      <span>{label}</span>
                      <span
                        className={`w-4 h-4 rounded-[4px] border flex items-center justify-center shrink-0 transition-colors ${
                          checked
                            ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                            : 'border-zinc-300 dark:border-zinc-700'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3 stroke-[2.5]" />}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {pdfStatus === 'done' && (
                <div className="p-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span className="truncate">Downloaded {lastPdfName}</span>
                </div>
              )}

              {pdfStatus === 'error' && (
                <div className="p-2.5 rounded-lg border border-red-500/30 bg-red-500/10 text-xs text-red-700 dark:text-red-300">
                  Could not generate PDF. Please try again.
                </div>
              )}
            </div>
          )}

          {deliveryOption === 'online' ? (
            <motion.button
              type="button"
              whileHover={effectiveCount > 0 ? { y: -1 } : undefined}
              whileTap={effectiveCount > 0 ? { scale: 0.99 } : undefined}
              onClick={handleLaunch}
              disabled={effectiveCount === 0}
              className="w-full py-2.5 px-4 rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>
                {mode === 'test' ? 'Attempt Online (Start Mock)' : 'Attempt Online (Study Drill)'}
              </span>
            </motion.button>
          ) : (
            <motion.button
              type="button"
              whileHover={effectiveCount > 0 ? { y: -1 } : undefined}
              whileTap={effectiveCount > 0 ? { scale: 0.99 } : undefined}
              onClick={handleCreatePdf}
              disabled={effectiveCount === 0 || pdfStatus === 'generating'}
              className="w-full py-2.5 px-4 rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              <span>
                {pdfStatus === 'generating'
                  ? 'Creating Test PDF...'
                  : 'Create & Download Test PDF'}
              </span>
            </motion.button>
          )}
        </motion.div>
      </div>
    </div>
  );
};
