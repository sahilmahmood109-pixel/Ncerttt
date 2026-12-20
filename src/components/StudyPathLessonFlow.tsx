import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Flame,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
  XCircle,
} from 'lucide-react';
import {
  Question,
  SECTION_SHORT_LABELS,
} from '../types/ncert';
import { loadSfxEnabled, saveSfxEnabled } from '../utils/streakAudio';
import {
  StudyPathLesson,
  calculateLessonXp,
  formatElapsedClock,
} from '../utils/studyPath';
import { MOTION_EASE } from './MotionPrimitives';
import { QuestionDiagram } from './QuestionDiagram';
import { TextbookText } from './TextbookText';

export interface StudyPathLessonResult {
  lesson: StudyPathLesson;
  totalQuestions: number;
  correctCount: number;
  wrongQuestions: Question[];
  marks: number;
  accuracy: number;
  timeSec: number;
  maxCombo: number;
  xpEarned: number;
  isMistakeReview: boolean;
}

// Lightweight synthesized feedback tones (zero external dependencies)
function playPathTone(kind: 'correct' | 'wrong' | 'complete', enabled: boolean): void {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const now = ctx.currentTime;

    const scheduleNote = (
      freq: number,
      startOffset: number,
      duration: number,
      type: OscillatorType,
      peakGain: number
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(peakGain, now + startOffset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    if (kind === 'correct') {
      scheduleNote(587.33, 0, 0.12, 'triangle', 0.14); // D5
      scheduleNote(880, 0.08, 0.2, 'triangle', 0.16); // A5
    } else if (kind === 'wrong') {
      scheduleNote(240, 0, 0.14, 'sawtooth', 0.08);
      scheduleNote(185, 0.1, 0.18, 'sawtooth', 0.08);
    } else {
      scheduleNote(523.25, 0, 0.13, 'triangle', 0.14); // C5
      scheduleNote(659.25, 0.09, 0.13, 'triangle', 0.14); // E5
      scheduleNote(783.99, 0.18, 0.14, 'triangle', 0.15); // G5
      scheduleNote(1046.5, 0.28, 0.32, 'triangle', 0.17); // C6
    }

    window.setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 900);
  } catch {
    // Audio playback blocked or unavailable
  }
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

interface StudyPathLessonRunnerProps {
  lesson: StudyPathLesson;
  questionsOverride?: Question[];
  isMistakeReview?: boolean;
  isFirstCompletion: boolean;
  bookmarkedIds: Set<string>;
  onToggleBookmark: (questionId: string) => void;
  onRecordAttempt: (question: Question, selectedIndex: number) => void;
  onExit: () => void;
  onComplete: (result: StudyPathLessonResult) => void;
}

export const StudyPathLessonRunner: React.FC<StudyPathLessonRunnerProps> = ({
  lesson,
  questionsOverride,
  isMistakeReview = false,
  isFirstCompletion,
  bookmarkedIds,
  onToggleBookmark,
  onRecordAttempt,
  onExit,
  onComplete,
}) => {
  const questions = useMemo(
    () => (questionsOverride && questionsOverride.length > 0 ? questionsOverride : lesson.questions),
    [questionsOverride, lesson.questions]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongList, setWrongList] = useState<Question[]>([]);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [marks, setMarks] = useState(0);
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(() => loadSfxEnabled());

  const startedAtRef = useRef<number>(Date.now());
  const currentQuestion = questions[currentIndex] ?? null;

  useEffect(() => {
    startedAtRef.current = Date.now();
    setCurrentIndex(0);
    setSelectedIdx(null);
    setCorrectCount(0);
    setWrongList([]);
    setCombo(0);
    setMaxCombo(0);
    setMarks(0);
  }, [lesson.id, isMistakeReview, questions.length]);

  const handleSelectOption = useCallback(
    (optIndex: number) => {
      if (!currentQuestion || selectedIdx !== null) return;
      if (optIndex < 0 || optIndex >= currentQuestion.options.length) return;

      setSelectedIdx(optIndex);
      onRecordAttempt(currentQuestion, optIndex);

      const isRight = optIndex === currentQuestion.correctIndex;
      if (isRight) {
        setCorrectCount((c) => c + 1);
        setMarks((m) => m + 4);
        setCombo((prev) => {
          const next = prev + 1;
          setMaxCombo((mc) => Math.max(mc, next));
          return next;
        });
        playPathTone('correct', sfxEnabled);
      } else {
        setMarks((m) => m - 1);
        setCombo(0);
        setWrongList((prev) =>
          prev.some((q) => q.id === currentQuestion.id) ? prev : [...prev, currentQuestion]
        );
        playPathTone('wrong', sfxEnabled);
      }
    },
    [currentQuestion, selectedIdx, onRecordAttempt, sfxEnabled]
  );

  const handleAdvance = useCallback(() => {
    if (selectedIdx === null) return;
    const isLast = currentIndex >= questions.length - 1;
    if (!isLast) {
      setCurrentIndex((idx) => idx + 1);
      setSelectedIdx(null);
      return;
    }

    const timeSec = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
    const totalQuestions = questions.length;
    const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    const xpEarned = calculateLessonXp({
      correct: correctCount,
      total: totalQuestions,
      maxCombo,
      accuracy,
      isFirstCompletion: !isMistakeReview && isFirstCompletion,
    });

    playPathTone('complete', sfxEnabled);
    onComplete({
      lesson,
      totalQuestions,
      correctCount,
      wrongQuestions: wrongList,
      marks,
      accuracy,
      timeSec,
      maxCombo,
      xpEarned,
      isMistakeReview,
    });
  }, [
    selectedIdx,
    currentIndex,
    questions.length,
    correctCount,
    maxCombo,
    isMistakeReview,
    isFirstCompletion,
    sfxEnabled,
    onComplete,
    lesson,
    wrongList,
    marks,
  ]);

  // Keyboard shortcuts: 1-4 (or T/F) to answer, Enter/Space/ArrowRight to continue
  const handlersRef = useRef({ handleSelectOption, handleAdvance });
  handlersRef.current = { handleSelectOption, handleAdvance };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (!currentQuestion) return;

      if (selectedIdx !== null) {
        if (e.key === 'Enter' || e.key === 'ArrowRight') {
          e.preventDefault();
          handlersRef.current.handleAdvance();
        }
        return;
      }

      const lower = e.key.toLowerCase();
      if (currentQuestion.section === 'liners') {
        if (lower === 't' || lower === '1') {
          e.preventDefault();
          handlersRef.current.handleSelectOption(0);
        } else if (lower === 'f' || lower === '2') {
          e.preventDefault();
          handlersRef.current.handleSelectOption(1);
        }
      } else if (['1', '2', '3', '4'].includes(lower)) {
        const idx = Number(lower) - 1;
        if (idx < currentQuestion.options.length) {
          e.preventDefault();
          handlersRef.current.handleSelectOption(idx);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentQuestion, selectedIdx]);

  if (!currentQuestion) {
    return null;
  }

  const answeredProgressCount = currentIndex + (selectedIdx !== null ? 1 : 0);
  const progressPct = Math.round((answeredProgressCount / Math.max(1, questions.length)) * 100);
  const isCorrectSelection =
    selectedIdx !== null && selectedIdx === currentQuestion.correctIndex;
  const isBookmarked = bookmarkedIds.has(currentQuestion.id);

  return (
    <div className="max-w-3xl mx-auto pb-[calc(2rem+env(safe-area-inset-bottom,0px))] space-y-5">
      {/* Top Duolingo-style Progress & Telemetry Header */}
      <div className="sticky top-[calc(3.5rem+env(safe-area-inset-top,0px))] z-10 -mx-2 px-2 py-2.5 bg-[#F6F7FB]/98 dark:bg-[#0B0C11]/98 lg:bg-[#F6F7FB]/95 lg:dark:bg-[#0B0C11]/95 lg:backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            aria-label="Exit lesson"
            className="w-9 h-9 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Glossy Progress Bar */}
          <div className="flex-1 h-3.5 rounded-full bg-zinc-200/90 dark:bg-zinc-800/90 overflow-hidden relative">
            <motion.div
              initial={false}
              animate={{ width: `${Math.max(4, progressPct)}%` }}
              transition={{ duration: 0.28, ease: MOTION_EASE }}
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-green-500 relative"
            >
              <div className="absolute inset-x-2 top-0.5 h-1 rounded-full bg-white/35" />
            </motion.div>
          </div>

          <span className="text-xs font-mono font-semibold tabular-nums text-zinc-600 dark:text-zinc-300 shrink-0">
            {currentIndex + 1}/{questions.length}
          </span>

          {combo >= 2 && (
            <motion.span
              key={combo}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 text-xs font-mono font-bold tabular-nums shrink-0"
            >
              <Flame className="w-3.5 h-3.5" />
              {combo}x
            </motion.span>
          )}

          <span
            className={`hidden sm:inline-flex items-center px-2 py-1 rounded-lg text-xs font-mono font-bold tabular-nums shrink-0 ${
              marks >= 0
                ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                : 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300'
            }`}
          >
            {marks >= 0 ? `+${marks}` : marks}
          </span>

          <button
            type="button"
            onClick={() => {
              const next = !sfxEnabled;
              setSfxEnabled(next);
              saveSfxEnabled(next);
            }}
            aria-label={sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="w-9 h-9 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            {sfxEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -18 }}
          transition={{ duration: 0.18, ease: MOTION_EASE }}
          className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#14151D] shadow-xs overflow-hidden"
        >
          {/* Question Context Strip */}
          <div className="px-5 py-3 border-b border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-3 bg-zinc-50/70 dark:bg-[#181A24]/70">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-zinc-500 dark:text-zinc-400 min-w-0">
              <span className="font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                {isMistakeReview ? 'Mistake Review' : lesson.chapterShortTitle}
              </span>
              <span aria-hidden="true">·</span>
              <span>{SECTION_SHORT_LABELS[currentQuestion.section]}</span>
              {currentQuestion.ncertRef && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-[11px] text-indigo-600 dark:text-indigo-400">
                    {currentQuestion.ncertRef}
                  </span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => onToggleBookmark(currentQuestion.id)}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
                isBookmarked
                  ? 'text-amber-500 bg-amber-50 dark:bg-amber-500/15'
                  : 'text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'
              }`}
            >
              <Bookmark className="w-4 h-4" />
            </button>
          </div>

          {/* Prompt + Optional Diagram */}
          <div className="p-5 sm:p-6 space-y-5">
            {currentQuestion.section === 'ar' && currentQuestion.assertion && currentQuestion.reason ? (
              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-[#191B26] border border-zinc-200/80 dark:border-zinc-800">
                  <p className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 mb-1">
                    Assertion (A)
                  </p>
                  <div className="text-[15px] leading-relaxed text-zinc-900 dark:text-zinc-100">
                    <TextbookText text={currentQuestion.assertion} />
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-[#191B26] border border-zinc-200/80 dark:border-zinc-800">
                  <p className="text-[11px] font-semibold text-violet-600 dark:text-violet-400 mb-1">
                    Reason (R)
                  </p>
                  <div className="text-[15px] leading-relaxed text-zinc-900 dark:text-zinc-100">
                    <TextbookText text={currentQuestion.reason} />
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-[15px] sm:text-base font-medium leading-relaxed text-zinc-900 dark:text-zinc-100">
                <TextbookText text={currentQuestion.prompt} />
              </div>
            )}

            {currentQuestion.diagramKey && (
              <QuestionDiagram diagramKey={currentQuestion.diagramKey} />
            )}

            {/* 3D Tactile Option Buttons */}
            <div className="space-y-2.5 pt-1">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedIdx === idx;
                const isCorrectOpt = idx === currentQuestion.correctIndex;
                const locked = selectedIdx !== null;

                let stateClasses =
                  'bg-white dark:bg-[#181A24] border-zinc-200 dark:border-zinc-700/90 border-b-zinc-300 dark:border-b-zinc-900 text-zinc-800 dark:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-[#1F2230] hover:border-indigo-300 dark:hover:border-indigo-500/50';
                let badgeClasses =
                  'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700';

                if (locked) {
                  if (isCorrectOpt) {
                    stateClasses =
                      'bg-emerald-50/90 dark:bg-emerald-500/15 border-emerald-500 dark:border-emerald-400 border-b-emerald-600 text-emerald-950 dark:text-emerald-100';
                    badgeClasses =
                      'bg-emerald-600 text-white border-emerald-600';
                  } else if (isSelected && !isCorrectOpt) {
                    stateClasses =
                      'bg-rose-50/90 dark:bg-rose-500/15 border-rose-500 dark:border-rose-400 border-b-rose-600 text-rose-950 dark:text-rose-100';
                    badgeClasses =
                      'bg-rose-600 text-white border-rose-600';
                  } else {
                    stateClasses =
                      'bg-zinc-50/60 dark:bg-[#14151D] border-zinc-200/70 dark:border-zinc-800/80 text-zinc-400 dark:text-zinc-500 opacity-75';
                  }
                }

                const letter =
                  currentQuestion.section === 'liners'
                    ? idx === 0
                      ? 'T'
                      : 'F'
                    : OPTION_LETTERS[idx] ?? String(idx + 1);

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={locked}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left px-4 py-3.5 rounded-2xl border-2 border-b-4 transition-all flex items-start gap-3.5 ${
                      locked
                        ? 'cursor-default'
                        : 'cursor-pointer active:translate-y-0.5 active:border-b-2'
                    } ${stateClasses}`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg border text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 ${badgeClasses}`}
                    >
                      {locked && isCorrectOpt ? (
                        <Check className="w-4 h-4" />
                      ) : locked && isSelected && !isCorrectOpt ? (
                        <X className="w-4 h-4" />
                      ) : (
                        letter
                      )}
                    </span>
                    <span className="text-sm sm:text-[15px] leading-snug flex-1 pt-0.5">
                      <TextbookText text={opt} inline />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Instant Feedback Footer Sheet */}
      <AnimatePresence>
        {selectedIdx !== null ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: MOTION_EASE }}
            className={`rounded-2xl border-2 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              isCorrectSelection
                ? 'bg-emerald-50/95 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-500/40'
                : 'bg-rose-50/95 dark:bg-rose-950/40 border-rose-300 dark:border-rose-500/40'
            }`}
          >
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2">
                {isCorrectSelection ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                )}
                <p
                  className={`text-sm font-bold ${
                    isCorrectSelection
                      ? 'text-emerald-800 dark:text-emerald-200'
                      : 'text-rose-800 dark:text-rose-200'
                  }`}
                >
                  {isCorrectSelection
                    ? combo >= 3
                      ? `Brilliant! +4 Marks · ${combo}x Combo Streak`
                      : 'Correct! +4 Marks'
                    : 'Not quite · -1 Mark (Saved to Mistake Notebook)'}
                </p>
              </div>
              {currentQuestion.explanation && (
                <div className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300 pl-7">
                  <TextbookText text={currentQuestion.explanation} />
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleAdvance}
              className={`h-11 px-6 rounded-xl font-bold text-xs tracking-wider uppercase text-white border-b-4 active:translate-y-0.5 active:border-b-2 transition-all inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer ${
                isCorrectSelection
                  ? 'bg-[#17874B] hover:bg-[#137440] border-[#0E5D33]'
                  : 'bg-rose-600 hover:bg-rose-500 border-rose-800'
              }`}
            >
              <span>
                {currentIndex >= questions.length - 1 ? 'FINISH LESSON' : 'CONTINUE'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        ) : (
          <div className="text-center text-xs text-zinc-400 dark:text-zinc-500">
            Tap an option or press{' '}
            <span className="font-mono">
              {currentQuestion.section === 'liners' ? 'T / F' : '1–4'}
            </span>{' '}
            to answer
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ============================================================================
 * LESSON COMPLETE CELEBRATION SCREEN (Modeled on Duolingo-style NCERT Summary)
 * ============================================================================ */

const CelebrationBeeMascot: React.FC = () => {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      className="relative w-28 h-24 mx-auto flex items-center justify-center"
    >
      <svg
        viewBox="0 0 120 100"
        fill="none"
        className="w-28 h-24 drop-shadow-xs"
        aria-hidden="true"
      >
        {/* Celebration golden burst lines */}
        <motion.g
          animate={prefersReduced ? undefined : { opacity: [0.45, 1, 0.45], scale: [0.95, 1.06, 0.95] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '36px 26px' }}
        >
          <path d="M28 16L33 24" stroke="#F4C542" strokeWidth="4" strokeLinecap="round" />
          <path d="M18 28L27 31" stroke="#F4C542" strokeWidth="4" strokeLinecap="round" />
          <path d="M40 12L42 20" stroke="#F4C542" strokeWidth="4" strokeLinecap="round" />
        </motion.g>

        {/* Translucent Fluttering Wings */}
        <motion.g
          animate={prefersReduced ? undefined : { rotate: [-5, 7, -5] }}
          transition={{ duration: 0.45, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '60px 46px' }}
        >
          <ellipse
            cx="50"
            cy="37"
            rx="15"
            ry="11"
            transform="rotate(-24 50 37)"
            fill="#E8F4FD"
            fillOpacity="0.88"
            stroke="#93C5FD"
            strokeWidth="3.2"
          />
          <ellipse
            cx="70"
            cy="36"
            rx="16"
            ry="11"
            transform="rotate(20 70 36)"
            fill="#E8F4FD"
            fillOpacity="0.88"
            stroke="#93C5FD"
            strokeWidth="3.2"
          />
        </motion.g>

        {/* Stinger */}
        <path d="M27 62L18 65L28 70Z" fill="#3A280A" />

        {/* Bee Body */}
        <ellipse
          cx="62"
          cy="64"
          rx="32"
          ry="22"
          fill="#F5BE2E"
          stroke="#3A280A"
          strokeWidth="4.5"
        />

        {/* Stripes (clipped neatly inside body) */}
        <path d="M44 45.5C41 56 41 72 44 82.5" stroke="#3A280A" strokeWidth="7" strokeLinecap="round" />
        <path d="M58 43.5C55 56 55 72 58 84.5" stroke="#3A280A" strokeWidth="7" strokeLinecap="round" />
        <path d="M72 45C69.5 56 69.5 72 72 83" stroke="#3A280A" strokeWidth="6" strokeLinecap="round" />

        {/* Smiling Face */}
        <circle cx="83" cy="60" r="2.8" fill="#3A280A" />
        <path
          d="M78 68C81 72.5 87 72.5 90 67.5"
          stroke="#3A280A"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Cute Antennae */}
        <path
          d="M84 44C86 36 92 33 97 34"
          stroke="#3A280A"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="97" cy="34" r="3" fill="#3A280A" />
      </svg>
    </motion.div>
  );
};

interface StudyPathLessonCompleteProps {
  result: StudyPathLessonResult;
  todayAttempted: number;
  dailyGoal: number;
  hasNextLesson: boolean;
  onContinueToPath: () => void;
  onStartNextLesson?: () => void;
  onReviewMistakes: () => void;
}

export const StudyPathLessonComplete: React.FC<StudyPathLessonCompleteProps> = ({
  result,
  todayAttempted,
  dailyGoal,
  hasNextLesson,
  onContinueToPath,
  onStartNextLesson,
  onReviewMistakes,
}) => {
  const goalMet = todayAttempted >= dailyGoal;
  const wrongCount = result.wrongQuestions.length;
  const formattedMarks = result.marks > 0 ? `+${result.marks}` : String(result.marks);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.25, ease: MOTION_EASE }}
      className="max-w-xl mx-auto py-4 sm:py-8 px-1 flex flex-col justify-between min-h-[calc(100vh-11rem)]"
    >
      {/* Top Skip Action */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onContinueToPath}
          className="text-xs font-bold tracking-wider uppercase text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100 px-2 py-1 cursor-pointer transition-colors"
        >
          SKIP
        </button>
      </div>

      {/* Center Celebration Block */}
      <div className="space-y-6 my-auto py-4">
        <div className="text-center space-y-1.5">
          <CelebrationBeeMascot />
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#855200] dark:text-amber-300">
            {result.isMistakeReview ? 'Mistakes cleared!' : 'Lesson complete!'}
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            ({result.lesson.chapterShortTitle}) {result.lesson.title} · lesson{' '}
            {result.lesson.indexInUnit} of {result.lesson.totalInUnit}
          </p>
        </div>

        {/* 3 Chunky Colored-Header Stat Cards */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
          {/* MARKS */}
          <div className="rounded-2xl bg-[#147A42] p-[2.5px] shadow-xs">
            <div className="text-center py-1.5 text-[11px] font-extrabold tracking-wider uppercase text-white">
              MARKS
            </div>
            <div className="rounded-[13px] bg-white dark:bg-[#14151D] py-4 text-center">
              <span className="text-xl sm:text-2xl font-extrabold font-mono tabular-nums text-[#147A42] dark:text-emerald-400">
                {formattedMarks}
              </span>
            </div>
          </div>

          {/* ACCURACY */}
          <div className="rounded-2xl bg-[#1F75B5] p-[2.5px] shadow-xs">
            <div className="text-center py-1.5 text-[11px] font-extrabold tracking-wider uppercase text-white">
              ACCURACY
            </div>
            <div className="rounded-[13px] bg-white dark:bg-[#14151D] py-4 text-center">
              <span className="text-xl sm:text-2xl font-extrabold font-mono tabular-nums text-[#1F75B5] dark:text-sky-400">
                {result.accuracy}%
              </span>
            </div>
          </div>

          {/* TIME */}
          <div className="rounded-2xl bg-[#EAB020] p-[2.5px] shadow-xs">
            <div className="text-center py-1.5 text-[11px] font-extrabold tracking-wider uppercase text-[#5E3E00]">
              TIME
            </div>
            <div className="rounded-[13px] bg-white dark:bg-[#14151D] py-4 text-center">
              <span className="text-xl sm:text-2xl font-extrabold font-mono tabular-nums text-[#855200] dark:text-amber-300">
                {formatElapsedClock(result.timeSec)}
              </span>
            </div>
          </div>
        </div>

        {/* Reward Summary List Card */}
        <div className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#14151D] divide-y divide-zinc-100 dark:divide-zinc-800/80 shadow-2xs">
          {/* XP Earned */}
          <div className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
                <path
                  d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z"
                  fill="#7C3AED"
                />
              </svg>
              <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                XP earned
              </span>
            </div>
            <span className="text-sm font-extrabold font-mono tabular-nums text-violet-600 dark:text-violet-400">
              +{result.xpEarned}
            </span>
          </div>

          {/* Daily Goal */}
          <div className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
                <path
                  d="M12 2.5C12 2.5 5.5 10 5.5 14.8C5.5 18.5 8.4 21.5 12 21.5C15.6 21.5 18.5 18.5 18.5 14.8C18.5 10 12 2.5 12 2.5Z"
                  fill="#2196F3"
                />
                <path
                  d="M9.5 14.8C9.5 16.4 10.5 17.7 12 18.1"
                  stroke="#BAE6FD"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                Daily goal
              </span>
            </div>
            <span className="text-sm font-extrabold font-mono tabular-nums text-[#1F75B5] dark:text-sky-400">
              {todayAttempted}/{dailyGoal} {goalMet ? 'met' : 'today'}
            </span>
          </div>

          {/* To Revise */}
          <div className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
                <ellipse cx="12" cy="13.5" rx="4.5" ry="5.5" fill="#EA8C1E" />
                <circle cx="12" cy="7" r="2.6" fill="#C26A0A" />
                <path
                  d="M7.5 11.5L4.5 10M16.5 11.5L19.5 10M7.5 15L4.5 16.5M16.5 15L19.5 16.5M10.2 5L8.5 3M13.8 5L15.5 3"
                  stroke="#C26A0A"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                To revise
              </span>
            </div>
            <span
              className={`text-sm font-extrabold font-mono tabular-nums ${
                wrongCount > 0
                  ? 'text-[#B46200] dark:text-amber-400'
                  : 'text-emerald-600 dark:text-emerald-400'
              }`}
            >
              {wrongCount === 0
                ? '0 · Perfect!'
                : `${wrongCount} ${wrongCount === 1 ? 'question' : 'questions'}`}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom 3D Tactile Action Buttons */}
      <div className="space-y-2.5 pt-4">
        <button
          type="button"
          onClick={onContinueToPath}
          className="w-full h-12 rounded-2xl bg-[#168448] hover:bg-[#13743F] text-white font-extrabold text-sm tracking-wider uppercase border-b-4 border-[#0D5B30] active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer shadow-xs"
        >
          CONTINUE
        </button>

        {wrongCount > 0 ? (
          <button
            type="button"
            onClick={onReviewMistakes}
            className="w-full h-12 rounded-2xl bg-white dark:bg-[#14151D] hover:bg-zinc-50 dark:hover:bg-[#1A1C26] text-[#1F75B5] dark:text-sky-400 font-extrabold text-sm tracking-wider uppercase border-2 border-zinc-200 dark:border-zinc-700 border-b-4 border-b-zinc-300 dark:border-b-zinc-900 active:translate-y-0.5 active:border-b-2 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>
              REVIEW {wrongCount} {wrongCount === 1 ? 'MISTAKE' : 'MISTAKES'}
            </span>
          </button>
        ) : (
          hasNextLesson &&
          onStartNextLesson && (
            <button
              type="button"
              onClick={onStartNextLesson}
              className="w-full h-12 rounded-2xl bg-white dark:bg-[#14151D] hover:bg-zinc-50 dark:hover:bg-[#1A1C26] text-[#1F75B5] dark:text-sky-400 font-extrabold text-sm tracking-wider uppercase border-2 border-zinc-200 dark:border-zinc-700 border-b-4 border-b-zinc-300 dark:border-b-zinc-900 active:translate-y-0.5 active:border-b-2 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>NEXT LESSON</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )
        )}
      </div>
    </motion.div>
  );
};
