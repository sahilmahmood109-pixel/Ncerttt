import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  PanInfo,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Layers,
  RotateCcw,
  RotateCw,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import {
  CURATED_NCERT_FLASHCARDS,
  FlashcardDeckSubject,
  FlashcardItem,
  buildPersonalFlashcards,
} from '../data/flashcards';
import {
  ClassLevel,
  FlashcardStatus,
  Question,
  SUBJECT_LABELS,
  SectionType,
  SubjectId,
  UserProgressState,
} from '../types/ncert';
import {
  BiologyCellIllustration,
  ChemistryIllustration,
  PhysicsIllustration,
  PracticeBookmarkIcon,
  PracticeCorrectBadgeIcon,
  PracticeMistakeIcon,
  PracticeNcertBookIcon,
  PracticeStreakIcon,
  ZoologyDnaIllustration,
} from './EdTechIllustrations';
import { AnimatedNumber, ConfettiBurst, MOTION_EASE } from './MotionPrimitives';
import { TextbookText } from './TextbookText';

interface RevisionHubViewProps {
  progress: UserProgressState;
  initialTab?: 'flashcards' | 'blitz';
  initialCardId?: string | null;
  onClearInitialCardId?: () => void;
  onStartChapter: (
    chapterId: string,
    mode: 'study' | 'test',
    section?: SectionType | 'all',
    options?: { startFromBeginning?: boolean; resumeQuestionId?: string }
  ) => void;
  onRecordAttempt?: (question: Question, selectedIndex: number) => void;
  onUpdateFlashcardStatus?: (cardId: string, status: FlashcardStatus) => void;
  onRecordBlitzFinish?: (score: number, maxStreak: number) => void;
  onNotify?: (message: string) => void;
}

interface FlashcardTheme {
  frontSurface: string;
  frontBand: string;
  backSurface: string;
  backBand: string;
  underCard1: string;
  underCard2: string;
  accentText: string;
  pillBg: string;
  progressFill: string;
  divider: string;
  formulaBox: string;
  glowRing: string;
}

const FLASHCARD_SUBJECT_THEMES: Record<SubjectId, FlashcardTheme> = {
  physics: {
    frontSurface:
      'bg-gradient-to-br from-[#FFF6F5] via-[#FFF0EE] to-[#FFE7E4] dark:from-[#221216] dark:via-[#27151A] dark:to-[#2D181E] border-rose-200/90 dark:border-rose-500/35 hover:border-rose-300 dark:hover:border-rose-400/50',
    frontBand: 'bg-white/75 dark:bg-[#190D11]/85',
    backSurface:
      'bg-gradient-to-br from-[#EEFCF5] via-[#E5FAEF] to-[#DCF7EA] dark:from-[#0B211C] dark:via-[#0E2620] dark:to-[#102B24] border-emerald-200/90 dark:border-emerald-500/35',
    backBand: 'bg-white/75 dark:bg-[#091B17]/85',
    underCard1: 'bg-[#FFEBE8] dark:bg-[#231318] border-rose-200/70 dark:border-rose-500/20',
    underCard2: 'bg-[#FFF3F1] dark:bg-[#1B0F13] border-rose-200/50 dark:border-rose-500/15',
    accentText: 'text-rose-700 dark:text-rose-300',
    pillBg: 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-200/80 dark:border-rose-500/30',
    progressFill: 'bg-gradient-to-r from-rose-500 to-orange-400',
    divider: 'border-rose-200/75 dark:border-rose-500/20',
    formulaBox:
      'border-emerald-200/90 dark:border-emerald-500/30 bg-white/95 dark:bg-[#091815]',
    glowRing: 'shadow-[0_14px_34px_-12px_rgba(244,63,94,0.22)]',
  },
  chemistry: {
    frontSurface:
      'bg-gradient-to-br from-[#F2F9FF] via-[#E8F4FF] to-[#DFEEFF] dark:from-[#0C1B2A] dark:via-[#0F2235] dark:to-[#11263C] border-sky-200/90 dark:border-sky-500/35 hover:border-sky-300 dark:hover:border-sky-400/50',
    frontBand: 'bg-white/75 dark:bg-[#091522]/85',
    backSurface:
      'bg-gradient-to-br from-[#EEFCF5] via-[#E5FAEF] to-[#DCF7EA] dark:from-[#0B211C] dark:via-[#0E2620] dark:to-[#102B24] border-emerald-200/90 dark:border-emerald-500/35',
    backBand: 'bg-white/75 dark:bg-[#091B17]/85',
    underCard1: 'bg-[#E2F2FF] dark:bg-[#0F2031] border-sky-200/70 dark:border-sky-500/20',
    underCard2: 'bg-[#EEF7FF] dark:bg-[#0B1724] border-sky-200/50 dark:border-sky-500/15',
    accentText: 'text-sky-700 dark:text-sky-300',
    pillBg: 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-200/80 dark:border-sky-500/30',
    progressFill: 'bg-gradient-to-r from-sky-500 to-indigo-500',
    divider: 'border-sky-200/75 dark:border-sky-500/20',
    formulaBox:
      'border-emerald-200/90 dark:border-emerald-500/30 bg-white/95 dark:bg-[#091815]',
    glowRing: 'shadow-[0_14px_34px_-12px_rgba(14,165,233,0.22)]',
  },
  botany: {
    frontSurface:
      'bg-gradient-to-br from-[#F0FDF7] via-[#E6FAF0] to-[#DBF7E9] dark:from-[#0A1F18] dark:via-[#0E261E] dark:to-[#112C23] border-emerald-200/90 dark:border-emerald-500/35 hover:border-emerald-300 dark:hover:border-emerald-400/50',
    frontBand: 'bg-white/75 dark:bg-[#081913]/85',
    backSurface:
      'bg-gradient-to-br from-[#F0FDFA] via-[#E5FAF6] to-[#D9F6F0] dark:from-[#0A2221] dark:via-[#0D2826] dark:to-[#0F2D2B] border-teal-200/90 dark:border-teal-500/35',
    backBand: 'bg-white/75 dark:bg-[#081B1A]/85',
    underCard1: 'bg-[#DFF8EC] dark:bg-[#0D241C] border-emerald-200/70 dark:border-emerald-500/20',
    underCard2: 'bg-[#ECFBF3] dark:bg-[#0A1B15] border-emerald-200/50 dark:border-emerald-500/15',
    accentText: 'text-emerald-700 dark:text-emerald-300',
    pillBg: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-500/30',
    progressFill: 'bg-gradient-to-r from-emerald-500 to-teal-400',
    divider: 'border-emerald-200/75 dark:border-emerald-500/20',
    formulaBox:
      'border-teal-200/90 dark:border-teal-500/30 bg-white/95 dark:bg-[#081A18]',
    glowRing: 'shadow-[0_14px_34px_-12px_rgba(16,185,129,0.22)]',
  },
  zoology: {
    frontSurface:
      'bg-gradient-to-br from-[#F5F4FF] via-[#EEECFF] to-[#E5E2FF] dark:from-[#171530] dark:via-[#1C1A3A] dark:to-[#201E44] border-indigo-200/90 dark:border-indigo-500/35 hover:border-indigo-300 dark:hover:border-indigo-400/50',
    frontBand: 'bg-white/75 dark:bg-[#121126]/85',
    backSurface:
      'bg-gradient-to-br from-[#EEFCF5] via-[#E5FAEF] to-[#DCF7EA] dark:from-[#0B211C] dark:via-[#0E2620] dark:to-[#102B24] border-emerald-200/90 dark:border-emerald-500/35',
    backBand: 'bg-white/75 dark:bg-[#091B17]/85',
    underCard1: 'bg-[#E9E7FF] dark:bg-[#1A1835] border-indigo-200/70 dark:border-indigo-500/20',
    underCard2: 'bg-[#F3F2FF] dark:bg-[#141329] border-indigo-200/50 dark:border-indigo-500/15',
    accentText: 'text-[#3730A3] dark:text-indigo-300',
    pillBg: 'bg-indigo-500/12 text-[#1E1B5E] dark:text-indigo-200 border-indigo-200/80 dark:border-indigo-500/30',
    progressFill: 'bg-gradient-to-r from-[#4F46E5] to-violet-500',
    divider: 'border-indigo-200/75 dark:border-indigo-500/20',
    formulaBox:
      'border-emerald-200/90 dark:border-emerald-500/30 bg-white/95 dark:bg-[#091815]',
    glowRing: 'shadow-[0_14px_34px_-12px_rgba(79,70,229,0.22)]',
  },
};

function renderSubjectArtwork(subject: SubjectId, className = 'w-11 h-11') {
  if (subject === 'physics') return <PhysicsIllustration className={className} />;
  if (subject === 'chemistry') return <ChemistryIllustration className={className} />;
  if (subject === 'botany') return <BiologyCellIllustration className={className} />;
  return <ZoologyDnaIllustration className={className} />;
}

interface FlashcardInteractiveStageProps {
  card: FlashcardItem;
  nextCard: FlashcardItem | null;
  cardTheme: FlashcardTheme;
  isFlipped: boolean;
  isMastered: boolean;
  needsReview: boolean;
  shufflePulse: number;
  onToggleFlip: () => void;
  onSwipeMark: (cardId: string, outcome: FlashcardStatus) => void;
}

const FlashcardInteractiveStage: React.FC<FlashcardInteractiveStageProps> = ({
  card,
  nextCard,
  cardTheme,
  isFlipped,
  isMastered,
  needsReview,
  shufflePulse,
  onToggleFlip,
  onSwipeMark,
}) => {
  const prefersReduced = useReducedMotion();

  // Per-card isolated MotionValue so exiting/previous cards never shift or stick the active card
  const dragX = useMotionValue(0);
  const swipeRotate = useTransform(dragX, [-220, 0, 220], [-7.5, 0, 7.5]);
  const rightIndicatorOpacity = useTransform(dragX, [24, 96], [0, 1]);
  const rightIndicatorScale = useTransform(dragX, [24, 96], [0.82, 1.04]);
  const leftIndicatorOpacity = useTransform(dragX, [-96, -24], [1, 0]);
  const leftIndicatorScale = useTransform(dragX, [-96, -24], [1.04, 0.82]);

  // Layered deck cards rise up subtly as the active card is dragged!
  const underScale = useTransform(dragX, [-180, 0, 180], [0.992, 0.96, 0.992]);
  const underY = useTransform(dragX, [-180, 0, 180], [5, 13, 5]);
  const deepScale = useTransform(dragX, [-180, 0, 180], [0.955, 0.92, 0.955]);
  const deepY = useTransform(dragX, [-180, 0, 180], [15, 24, 15]);

  const wasDraggedRef = useRef(false);

  useEffect(() => {
    dragX.set(0);
    wasDraggedRef.current = false;
  }, [card.id, isFlipped, dragX]);

  const handleDragEnd = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const swipedRight = info.offset.x > 88 || info.velocity.x > 460;
      const swipedLeft = info.offset.x < -88 || info.velocity.x < -460;

      if (swipedRight) {
        onSwipeMark(card.id, 'mastered');
      } else if (swipedLeft) {
        onSwipeMark(card.id, 'review');
      } else {
        dragX.set(0);
      }

      window.setTimeout(() => {
        wasDraggedRef.current = false;
      }, 45);
    },
    [card.id, onSwipeMark, dragX]
  );

  return (
    <div className="relative pb-6 pt-1">
      {/* Stacked Physical Deck Depth — 2nd under-card */}
      {nextCard && (
        <motion.div
          aria-hidden="true"
          style={{ scale: deepScale, y: deepY }}
          animate={
            shufflePulse > 0 && !prefersReduced
              ? { rotate: [0, -2.5, 1.5, 0], x: [0, -8, 6, 0] }
              : undefined
          }
          transition={{ duration: 0.36, ease: MOTION_EASE }}
          className={`pointer-events-none absolute inset-x-4 top-1 bottom-6 rounded-2xl border opacity-65 ${cardTheme.underCard2}`}
        />
      )}

      {/* Stacked Physical Deck Depth — 1st under-card (next card preview edge) */}
      {nextCard && (
        <motion.div
          aria-hidden="true"
          style={{ scale: underScale, y: underY }}
          animate={
            shufflePulse > 0 && !prefersReduced
              ? { rotate: [0, 2.2, -1.2, 0], x: [0, 8, -5, 0] }
              : undefined
          }
          transition={{ duration: 0.34, ease: MOTION_EASE }}
          className={`pointer-events-none absolute inset-x-2 top-1 bottom-6 rounded-2xl border shadow-2xs ${cardTheme.underCard1}`}
        />
      )}

      {/* Live Swipe Direction Stamp Badges */}
      <motion.div
        style={{ opacity: rightIndicatorOpacity, scale: rightIndicatorScale }}
        aria-hidden="true"
        className="pointer-events-none absolute top-5 right-5 z-30 inline-flex items-center gap-1.5 rounded-full border-2 border-emerald-400 bg-emerald-600 px-3.5 py-1.5 text-xs font-bold tracking-wide text-white shadow-lg rotate-[6deg]"
      >
        <PracticeCorrectBadgeIcon className="w-4 h-4" />
        <span>MASTERED</span>
      </motion.div>

      <motion.div
        style={{ opacity: leftIndicatorOpacity, scale: leftIndicatorScale }}
        aria-hidden="true"
        className="pointer-events-none absolute top-5 left-5 z-30 inline-flex items-center gap-1.5 rounded-full border-2 border-amber-300 bg-amber-500 px-3.5 py-1.5 text-xs font-bold tracking-wide text-white shadow-lg -rotate-[6deg]"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span>REVIEW AGAIN</span>
      </motion.div>

      {/* Active Draggable + 3D Spring-Flippable Card */}
      <motion.div
        drag="x"
        dragDirectionLock
        dragSnapToOrigin
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.62}
        style={{ x: dragX, rotate: swipeRotate }}
        onPointerDown={() => {
          wasDraggedRef.current = false;
        }}
        onDragStart={() => {
          wasDraggedRef.current = false;
        }}
        onDrag={(_e, info) => {
          if (Math.abs(info.offset.x) > 10) {
            wasDraggedRef.current = true;
          }
        }}
        onDragEnd={handleDragEnd}
        className="relative z-10 touch-pan-y"
      >
        <div className="flashcard-scene">
          <motion.div
            initial={false}
            onClick={() => {
              if (wasDraggedRef.current) return;
              onToggleFlip();
            }}
            role="button"
            tabIndex={0}
            aria-pressed={isFlipped}
            aria-label={
              isFlipped
                ? 'Flashcard answer revealed. Press Space or tap to flip back to question, or swipe right for Mastered and left for Review Again.'
                : 'Flashcard question. Press Space or tap to flip and reveal answer, or swipe right for Mastered and left for Review Again.'
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                onToggleFlip();
              }
            }}
            whileHover={prefersReduced ? undefined : { y: -2 }}
            animate={{
              rotateY: isFlipped ? 180 : 0,
              scale: prefersReduced ? 1 : [1, 1.018, 1],
            }}
            transition={
              prefersReduced
                ? { duration: 0.01 }
                : {
                    rotateY: {
                      type: 'spring',
                      stiffness: 260,
                      damping: 24,
                      mass: 0.85,
                    },
                    scale: { duration: 0.34, ease: MOTION_EASE },
                  }
            }
            className="flashcard-inner grid cursor-grab active:cursor-grabbing select-none outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-2xl"
          >
            {/* FRONT FACE: QUESTION / PROMPT */}
            <div
              className={`flashcard-face flashcard-front col-start-1 row-start-1 min-h-[340px] sm:min-h-[375px] rounded-2xl border overflow-hidden transition-opacity duration-200 flex flex-col justify-between ${cardTheme.frontSurface} ${cardTheme.glowRing} ${
                isFlipped
                  ? 'pointer-events-none opacity-0 z-0'
                  : 'opacity-100 z-10'
              }`}
            >
              {/* Soft Decorative Radial Highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/45 dark:bg-white/[0.03] blur-2xl"
              />

              {/* Aligned Full-Width Header Strip */}
              <div
                className={`relative px-5 sm:px-7 py-3.5 border-b backdrop-blur-[2px] flex items-center justify-between gap-2 text-xs ${cardTheme.frontBand} ${cardTheme.divider}`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`px-2.5 py-0.5 rounded-full border font-semibold text-[11px] shrink-0 ${cardTheme.pillBg}`}
                  >
                    {card.category}
                  </span>
                  {isMastered && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold">
                      <PracticeCorrectBadgeIcon className="w-3.5 h-3.5" />
                      <span>Mastered</span>
                    </span>
                  )}
                  {needsReview && !isMastered && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 text-[11px] font-semibold">
                      <span>Review</span>
                    </span>
                  )}
                </div>

                <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400 shrink-0">
                  Tap / Space
                </span>
              </div>

              {/* Centered Question Body with Floating Custom Subject Vector */}
              <div className="relative px-5 sm:px-7 py-7 sm:py-9 flex-1 flex flex-col justify-center space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-relaxed whitespace-pre-line flex-1">
                    <TextbookText text={card.frontPrompt} />
                  </h2>

                  <motion.div
                    aria-hidden="true"
                    animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
                    transition={{
                      duration: 3.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="hidden sm:flex w-14 h-14 rounded-2xl bg-white/85 dark:bg-[#14151D]/80 border border-white/80 dark:border-zinc-700/60 shadow-xs items-center justify-center shrink-0"
                  >
                    {renderSubjectArtwork(card.subject, 'w-11 h-11')}
                  </motion.div>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/70" />
                  <span>Chapter: {card.chapterTitle}</span>
                </div>
              </div>

              {/* Aligned Full-Width Footer Strip */}
              <div
                className={`relative px-5 sm:px-7 py-3.5 border-t backdrop-blur-[2px] flex items-center justify-between gap-2 text-xs ${cardTheme.frontBand} ${cardTheme.divider}`}
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-600 dark:text-zinc-400 truncate">
                  <PracticeNcertBookIcon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{card.ncertRef}</span>
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 font-semibold whitespace-nowrap shrink-0 ${cardTheme.accentText}`}
                >
                  <motion.span
                    animate={prefersReduced ? undefined : { rotate: [0, 18, 0] }}
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      repeatDelay: 2.5,
                      ease: 'easeInOut',
                    }}
                    className="inline-flex"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                  </motion.span>
                  <span>Flip for Answer</span>
                </span>
              </div>
            </div>

            {/* BACK FACE: REVEALED ANSWER */}
            <div
              className={`flashcard-face flashcard-back col-start-1 row-start-1 min-h-[340px] sm:min-h-[375px] rounded-2xl border overflow-hidden transition-opacity duration-200 flex flex-col justify-between shadow-[0_14px_34px_-12px_rgba(16,185,129,0.22)] ${cardTheme.backSurface} ${
                !isFlipped
                  ? 'pointer-events-none opacity-0 z-0'
                  : 'opacity-100 z-10'
              }`}
            >
              {/* Aligned Full-Width Header Strip */}
              <div
                className={`px-5 sm:px-7 py-3.5 border-b border-emerald-200/80 dark:border-emerald-500/25 backdrop-blur-[2px] flex items-center justify-between gap-2 text-xs ${cardTheme.backBand}`}
              >
                <span className="inline-flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-300">
                  <PracticeCorrectBadgeIcon className="w-4 h-4 shrink-0" />
                  <span>NCERT Answer &amp; Key Formula</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 font-mono text-[11px] font-semibold">
                  Answer Side
                </span>
              </div>

              {/* Centered Answer Body with Smooth Staggered Reveal */}
              <div className="px-5 sm:px-7 py-6 sm:py-8 flex-1 flex flex-col justify-center space-y-4">
                <div className="text-[15px] sm:text-[17px] font-semibold text-zinc-900 dark:text-zinc-50 leading-relaxed whitespace-pre-line">
                  <TextbookText text={card.backAnswer} />
                </div>

                {card.formulaOrEquation && (
                  <div
                    className={`p-3.5 rounded-xl border font-mono text-xs sm:text-sm text-[#1E1B5E] dark:text-emerald-100 leading-relaxed shadow-2xs ${cardTheme.formulaBox}`}
                  >
                    <TextbookText text={card.formulaOrEquation} />
                  </div>
                )}

                {card.memoryTip && (
                  <div className="px-3.5 py-2.5 rounded-xl bg-amber-50/90 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-500/25 text-xs sm:text-sm text-amber-900 dark:text-amber-200 leading-relaxed flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">Memory Tip: </span>
                      <TextbookText text={card.memoryTip} inline />
                    </div>
                  </div>
                )}
              </div>

              {/* Aligned Full-Width Footer Strip */}
              <div
                className={`px-5 sm:px-7 py-3.5 border-t border-emerald-200/80 dark:border-emerald-500/25 backdrop-blur-[2px] flex items-center justify-between gap-2 text-xs ${cardTheme.backBand}`}
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-600 dark:text-zinc-400 truncate">
                  <PracticeNcertBookIcon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{card.ncertRef}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-300 whitespace-nowrap shrink-0">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Flip to Question</span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export const RevisionHubView: React.FC<RevisionHubViewProps> = React.memo(
  ({
    progress,
    initialCardId = null,
    onClearInitialCardId,
    onStartChapter,
    onUpdateFlashcardStatus,
  }) => {
    const prefersReduced = useReducedMotion();

    const { mistakeCards, bookmarkCards } = useMemo(
      () => buildPersonalFlashcards(progress),
      [progress.mistakes, progress.bookmarks, progress.notes]
    );

    const allFlashcards = useMemo(() => {
      return [...CURATED_NCERT_FLASHCARDS, ...mistakeCards, ...bookmarkCards];
    }, [mistakeCards, bookmarkCards]);

    const validFlashcardIdSet = useMemo(
      () => new Set(allFlashcards.map((c) => c.id)),
      [allFlashcards]
    );

    // Cloud-synced & local-persisted revision state derived directly from UserProgressState
    const flashcardStatuses = progress.flashcardStatuses ?? {};
    const { masteredCardIds, reviewCardIds } = useMemo(() => {
      const mastered: string[] = [];
      const review: string[] = [];
      for (const [id, st] of Object.entries(flashcardStatuses)) {
        if (!validFlashcardIdSet.has(id)) continue;
        if (st === 'mastered') mastered.push(id);
        else if (st === 'review') review.push(id);
      }
      return { masteredCardIds: mastered, reviewCardIds: review };
    }, [flashcardStatuses, validFlashcardIdSet]);

    // =========================================================================
    // FLASHCARDS STATE & ANIMATED DECK ENGINE
    // =========================================================================
    const [deckSubject, setDeckSubject] = useState<'all' | FlashcardDeckSubject>(
      'all'
    );
    const [deckClass, setDeckClass] = useState<'all' | ClassLevel>('all');
    const [statusFilter, setStatusFilter] = useState<
      'all' | 'review' | 'mastered'
    >('all');
    const [cardIndex, setCardIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [shuffleSeed, setShuffleSeed] = useState(0);
    const [shufflePulse, setShufflePulse] = useState(0);
    const [swipeFeedback, setSwipeFeedback] = useState<'mastered' | 'review' | null>(
      null
    );
    const [cardExitDir, setCardExitDir] = useState<-1 | 0 | 1>(0);
    const [sessionStreak, setSessionStreak] = useState(0);
    const [celebrateBurstKey, setCelebrateBurstKey] = useState(0);

    const masteredSet = useMemo(() => new Set(masteredCardIds), [masteredCardIds]);
    const reviewSet = useMemo(() => new Set(reviewCardIds), [reviewCardIds]);

    const filteredCards = useMemo(() => {
      let base: FlashcardItem[];
      if (deckSubject === 'mistakes') {
        base = mistakeCards;
      } else if (deckSubject === 'bookmarks') {
        base = bookmarkCards;
      } else if (deckSubject === 'all') {
        base = allFlashcards;
      } else {
        base = CURATED_NCERT_FLASHCARDS.filter((c) => c.subject === deckSubject);
      }

      const byClassAndStatus = base.filter((card) => {
        if (deckClass !== 'all' && card.classLevel !== deckClass) return false;
        if (statusFilter === 'mastered' && !masteredSet.has(card.id))
          return false;
        if (statusFilter === 'review' && masteredSet.has(card.id)) return false;
        return true;
      });

      if (shuffleSeed === 0) return byClassAndStatus;
      const copy = [...byClassAndStatus];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = (i * 17 + shuffleSeed * 31) % (i + 1);
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }, [
      deckSubject,
      deckClass,
      statusFilter,
      mistakeCards,
      bookmarkCards,
      allFlashcards,
      masteredSet,
      shuffleSeed,
    ]);

    const skipNextFilterResetRef = useRef(false);

    // Jump directly to a searched flashcard when opened from Global Search
    useEffect(() => {
      if (!initialCardId) return;
      const targetIdx = allFlashcards.findIndex((c) => c.id === initialCardId);
      if (targetIdx >= 0) {
        skipNextFilterResetRef.current = true;
        setDeckSubject('all');
        setDeckClass('all');
        setStatusFilter('all');
        setShuffleSeed(0);
        setCardExitDir(0);
        setCardIndex(targetIdx);
        setIsFlipped(false);
      }
      onClearInitialCardId?.();
    }, [initialCardId, allFlashcards, onClearInitialCardId]);

    useEffect(() => {
      if (skipNextFilterResetRef.current) {
        skipNextFilterResetRef.current = false;
        return;
      }
      setCardExitDir(0);
      setCardIndex(0);
      setIsFlipped(false);
    }, [deckSubject, deckClass, statusFilter, shuffleSeed]);

    useEffect(() => {
      if (!swipeFeedback) return;
      const t = window.setTimeout(() => setSwipeFeedback(null), 1150);
      return () => window.clearTimeout(t);
    }, [swipeFeedback]);

    const safeIndex =
      filteredCards.length > 0
        ? Math.min(cardIndex, filteredCards.length - 1)
        : 0;

    const currentCard =
      filteredCards.length > 0 ? filteredCards[safeIndex] : null;

    const nextCard =
      filteredCards.length > 1
        ? filteredCards[(safeIndex + 1) % filteredCards.length]
        : null;

    const handleMarkCard = useCallback(
      (cardId: string, outcome: FlashcardStatus) => {
        setCardExitDir(outcome === 'mastered' ? 1 : -1);
        onUpdateFlashcardStatus?.(cardId, outcome);
        setSwipeFeedback(outcome);

        if (outcome === 'mastered') {
          setSessionStreak((s) => s + 1);
          setCelebrateBurstKey((k) => k + 1);
        } else {
          setSessionStreak(0);
        }

        setIsFlipped(false);
        const cardLeavesFilteredDeck =
          (statusFilter === 'review' && outcome === 'mastered') ||
          (statusFilter === 'mastered' && outcome === 'review');

        if (cardLeavesFilteredDeck) {
          setCardIndex((prev) =>
            Math.min(prev, Math.max(0, filteredCards.length - 2))
          );
        } else if (filteredCards.length > 1) {
          setCardIndex((prev) => (prev + 1) % filteredCards.length);
        }
      },
      [filteredCards.length, statusFilter, onUpdateFlashcardStatus]
    );

    const handleToggleFlip = useCallback(() => {
      setIsFlipped((f) => !f);
    }, []);

    const handleSwipeMark = useCallback(
      (cardId: string, outcome: FlashcardStatus) => {
        handleMarkCard(cardId, outcome);
      },
      [handleMarkCard]
    );

    const handleShuffle = useCallback(() => {
      setShuffleSeed((s) => s + 1);
      setShufflePulse((p) => p + 1);
    }, []);

    // Keyboard Shortcuts for Flashcards
    useEffect(() => {
      const onKeyDown = (e: KeyboardEvent) => {
        const target = e.target as HTMLElement | null;
        if (
          target &&
          (target.tagName === 'INPUT' ||
            target.tagName === 'TEXTAREA' ||
            target.tagName === 'SELECT')
        ) {
          return;
        }

        if (currentCard) {
          if (e.code === 'Space') {
            e.preventDefault();
            setIsFlipped((f) => !f);
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            setCardExitDir(1);
            setIsFlipped(false);
            setCardIndex((prev) => (prev + 1) % filteredCards.length);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            setCardExitDir(-1);
            setIsFlipped(false);
            setCardIndex(
              (prev) => (prev - 1 + filteredCards.length) % filteredCards.length
            );
          } else if (e.key.toLowerCase() === 'm') {
            e.preventDefault();
            handleMarkCard(currentCard.id, 'mastered');
          } else if (e.key.toLowerCase() === 'r') {
            e.preventDefault();
            handleMarkCard(currentCard.id, 'review');
          }
        }
      };

      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    }, [currentCard, filteredCards.length, handleMarkCard]);

    const masteryPct =
      allFlashcards.length > 0
        ? Math.min(
            100,
            Math.round((masteredCardIds.length / allFlashcards.length) * 100)
          )
        : 0;
    const ringRadius = 36;
    const ringCircumference = 2 * Math.PI * ringRadius;
    const ringOffset = ringCircumference * (1 - masteryPct / 100);

    return (
      <div className="space-y-5">
        {/* Top Header */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: MOTION_EASE }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-3"
        >
          <div>
            <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              Active Recall Decks · NCERT Formulas, Exceptions &amp; Personal Cards
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#1E1B5E] dark:text-zinc-50">
              NCERT Flashcards
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            <AnimatePresence>
              {sessionStreak >= 2 && (
                <motion.div
                  key={`fc-streak-${sessionStreak}`}
                  initial={{ opacity: 0, scale: 0.78, y: 4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ type: 'spring', stiffness: 480, damping: 22 }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-500/15 border border-amber-300/80 dark:border-amber-500/35 text-xs font-mono font-bold text-amber-800 dark:text-amber-300 shadow-2xs"
                >
                  <PracticeStreakIcon className="w-4 h-4" />
                  <span>{sessionStreak}x Recall Streak</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#14151D] border border-zinc-200/85 dark:border-zinc-800 shadow-2xs text-xs font-mono font-semibold tabular-nums text-[#1E1B5E] dark:text-indigo-200">
              <Layers className="w-3.5 h-3.5 text-indigo-500" />
              <span>{allFlashcards.length} Cards Ready</span>
            </div>
          </div>
        </motion.div>

        {/* Deck Filter Pill Bars */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, delay: 0.04, ease: MOTION_EASE }}
          className="flex flex-wrap items-center justify-between gap-2.5"
        >
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-2xl sm:rounded-full bg-white dark:bg-[#14151D] border border-zinc-200/85 dark:border-zinc-800 shadow-2xs">
            {(
              [
                ['all', `All (${allFlashcards.length})`, 'bg-[#4F46E5]'],
                ['chemistry', 'Chemistry', 'bg-sky-500'],
                ['physics', 'Physics', 'bg-rose-500'],
                ['botany', 'Botany', 'bg-emerald-500'],
                ['zoology', 'Zoology', 'bg-indigo-500'],
                ['mistakes', `Mistakes (${mistakeCards.length})`, 'bg-rose-500'],
                ['bookmarks', `Saved (${bookmarkCards.length})`, 'bg-amber-500'],
              ] as const
            ).map(([key, label, dotClass]) => {
              const active = deckSubject === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDeckSubject(key)}
                  className={`relative px-3 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="flashcard-subject-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#1E1B5E] dark:bg-indigo-500 shadow-xs"
                    />
                  )}
                  <span
                    className={`relative z-10 w-1.5 h-1.5 rounded-full ${
                      active ? 'bg-white/90' : dotClass
                    }`}
                  />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-0.5 p-1 rounded-full bg-white dark:bg-[#14151D] border border-zinc-200/85 dark:border-zinc-800 shadow-2xs">
              {(['all', 'Class XI', 'Class XII'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setDeckClass(lvl)}
                  className={`relative px-3 py-1 text-xs font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                    deckClass === lvl
                      ? 'text-white'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  {deckClass === lvl && (
                    <motion.span
                      layoutId="flashcard-class-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#4F46E5] dark:bg-indigo-500 shadow-2xs"
                    />
                  )}
                  <span className="relative z-10">
                    {lvl === 'all' ? 'All Classes' : lvl}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-0.5 p-1 rounded-full bg-white dark:bg-[#14151D] border border-zinc-200/85 dark:border-zinc-800 shadow-2xs">
              {(
                [
                  ['all', 'All'],
                  ['review', 'Unmastered'],
                  ['mastered', 'Mastered'],
                ] as const
              ).map(([st, label]) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`relative px-3 py-1 text-xs font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                    statusFilter === st
                      ? 'text-white'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  {statusFilter === st && (
                    <motion.span
                      layoutId="flashcard-status-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#4F46E5] dark:bg-indigo-500 shadow-2xs"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Two-Zone Sandbox Layout (Interactive Stacked 3D Stage + Mastery Ring Panel) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Zone: Interactive 3D Stacked Flashcard Stage */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, delay: 0.08, ease: MOTION_EASE }}
            className="lg:col-span-8 space-y-4"
          >
            {!currentCard ? (
              <div className="p-12 rounded-2xl border border-zinc-200/85 dark:border-zinc-800/90 bg-white dark:bg-[#14151D] shadow-[0_4px_24px_rgba(30,27,94,0.04)] text-center space-y-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#EEF0FA] dark:bg-indigo-500/15 mx-auto flex items-center justify-center">
                  {deckSubject === 'mistakes' ? (
                    <PracticeMistakeIcon className="w-6 h-6" active />
                  ) : deckSubject === 'bookmarks' ? (
                    <PracticeBookmarkIcon className="w-6 h-6" active />
                  ) : (
                    <Layers className="w-6 h-6 text-indigo-500" />
                  )}
                </div>
                <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                  No flashcards in this filter
                </h2>
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
                  {deckSubject === 'mistakes'
                    ? 'Your active Mistake Notebook is currently clear! Practice any chapter to auto-build personal mistake flashcards.'
                    : deckSubject === 'bookmarks'
                    ? 'Save any NCERT question during practice to automatically add it to your Saved Flashcards deck.'
                    : 'Try switching the class or mastery status filter above.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDeckSubject('all');
                    setDeckClass('all');
                    setStatusFilter('all');
                  }}
                  className="px-4 py-2 text-xs font-semibold rounded-full bg-[#1E1B5E] text-white dark:bg-indigo-500 hover:bg-[#2A267A] transition-colors cursor-pointer"
                >
                  Reset Deck Filters
                </button>
              </div>
            ) : (
              (() => {
                const cardTheme =
                  FLASHCARD_SUBJECT_THEMES[currentCard.subject] ??
                  FLASHCARD_SUBJECT_THEMES.botany;
                const clampedCardPosition = Math.min(
                  cardIndex + 1,
                  filteredCards.length
                );
                const deckRatio =
                  filteredCards.length > 0
                    ? Math.min(1, clampedCardPosition / filteredCards.length)
                    : 0;

                return (
                  <div className="relative p-4 sm:p-6 rounded-2xl border border-zinc-200/85 dark:border-zinc-800/90 bg-white dark:bg-[#14151D] shadow-[0_4px_24px_rgba(30,27,94,0.05)] space-y-5 overflow-hidden">
                    {/* Micro Celebration Confetti Burst on Mastered */}
                    {celebrateBurstKey > 0 && (
                      <ConfettiBurst
                        key={`fc-confetti-${celebrateBurstKey}`}
                        active
                        count={16}
                        className="z-30"
                      />
                    )}

                    {/* Top Meta Bar + Spring Deck Progress Rail */}
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`px-2.5 py-0.5 rounded-full border font-semibold ${cardTheme.pillBg}`}
                          >
                            {SUBJECT_LABELS[currentCard.subject]}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-[#F6F7FB] dark:bg-[#1B1D27] text-zinc-600 dark:text-zinc-300 font-mono text-[11px]">
                            {currentCard.classLevel} · Ch. {currentCard.chapterCode}
                          </span>
                        </div>

                        <div className="font-mono tabular-nums flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#1E1B5E] dark:bg-indigo-500 text-white font-semibold text-[11px]">
                            Card {clampedCardPosition} / {filteredCards.length}
                          </span>
                        </div>
                      </div>

                      <div className="h-2 w-full rounded-full bg-[#ECEEF7] dark:bg-zinc-800/90 overflow-hidden">
                        <motion.div
                          initial={false}
                          animate={{ scaleX: deckRatio }}
                          transition={{
                            type: 'spring',
                            stiffness: 300,
                            damping: 30,
                          }}
                          className={`h-full w-full origin-left rounded-full ${cardTheme.progressFill}`}
                        />
                      </div>
                    </div>

                    {/* Stacked 3D Flip + Swipe Card Stage */}
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={`${currentCard.id}-${shuffleSeed}`}
                        initial={{
                          opacity: 0,
                          x: cardExitDir !== 0 ? cardExitDir * -28 : 0,
                          y: 12,
                          scale: 0.96,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                          y: 0,
                          scale: 1,
                          rotate: 0,
                        }}
                        exit={{
                          opacity: 0,
                          x: cardExitDir !== 0 ? cardExitDir * 90 : 0,
                          rotate: cardExitDir !== 0 ? cardExitDir * 7 : 0,
                          scale: 0.95,
                        }}
                        transition={{
                          duration: 0.22,
                          ease: MOTION_EASE,
                        }}
                      >
                        <FlashcardInteractiveStage
                          card={currentCard}
                          nextCard={nextCard}
                          cardTheme={cardTheme}
                          isFlipped={isFlipped}
                          isMastered={masteredSet.has(currentCard.id)}
                          needsReview={reviewSet.has(currentCard.id)}
                          shufflePulse={shufflePulse}
                          onToggleFlip={handleToggleFlip}
                          onSwipeMark={handleSwipeMark}
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* Gesture Guidance & Animated Status Toast */}
                    <div className="flex flex-wrap items-center justify-between gap-2 min-h-[20px] text-[11px] text-zinc-500 dark:text-zinc-400">
                      <span>
                        Swipe left to review · Tap to 3D flip · Swipe right when mastered
                      </span>
                      <AnimatePresence mode="wait">
                        {swipeFeedback && (
                          <motion.span
                            key={`fb-${swipeFeedback}-${cardIndex}`}
                            initial={{ opacity: 0, y: 4, scale: 0.92 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.18, ease: MOTION_EASE }}
                            className={`px-2.5 py-0.5 rounded-full font-semibold ${
                              swipeFeedback === 'mastered'
                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                : 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                            }`}
                          >
                            {swipeFeedback === 'mastered'
                              ? '✓ Marked Mastered!'
                              : '↺ Queued for Review'}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Tactile Rounded-Pill Action Controls Bar */}
                    <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.94 }}
                          onClick={() => {
                            setCardExitDir(-1);
                            setIsFlipped(false);
                            setCardIndex(
                              (prev) =>
                                (prev - 1 + filteredCards.length) %
                                filteredCards.length
                            );
                          }}
                          className="h-9 px-3.5 text-xs font-semibold rounded-full border border-zinc-200/90 dark:border-zinc-800 bg-[#F6F7FB] dark:bg-[#1B1D27] text-[#1E1B5E] dark:text-zinc-200 hover:bg-[#EEF0FA] dark:hover:bg-indigo-500/15 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Prev</span>
                        </motion.button>

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.94 }}
                          onClick={() => setIsFlipped((f) => !f)}
                          className="h-9 px-4 text-xs font-semibold rounded-full border border-indigo-200/90 dark:border-indigo-500/35 bg-[#F4F5FF] dark:bg-indigo-500/15 text-[#1E1B5E] dark:text-indigo-200 hover:bg-indigo-100/80 dark:hover:bg-indigo-500/25 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                        >
                          <motion.span
                            animate={{ rotate: isFlipped ? 180 : 0 }}
                            transition={{
                              type: 'spring',
                              stiffness: 360,
                              damping: 22,
                            }}
                            className="inline-flex"
                          >
                            <RotateCw className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-300" />
                          </motion.span>
                          <span>{isFlipped ? 'Question' : 'Flip Card'}</span>
                        </motion.button>

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.94 }}
                          onClick={() => {
                            setCardExitDir(1);
                            setIsFlipped(false);
                            setCardIndex(
                              (prev) => (prev + 1) % filteredCards.length
                            );
                          }}
                          className="h-9 px-3.5 text-xs font-semibold rounded-full border border-zinc-200/90 dark:border-zinc-800 bg-[#F6F7FB] dark:bg-[#1B1D27] text-[#1E1B5E] dark:text-zinc-200 hover:bg-[#EEF0FA] dark:hover:bg-indigo-500/15 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                        >
                          <span>Next</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </motion.button>

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.92 }}
                          onClick={handleShuffle}
                          title="Shuffle deck order"
                          className="h-9 px-3 text-xs font-semibold rounded-full border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#191B24] text-zinc-600 dark:text-zinc-300 hover:border-indigo-300 hover:text-[#1E1B5E] dark:hover:text-indigo-200 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                        >
                          <motion.span
                            key={`shuf-${shufflePulse}`}
                            initial={{ rotate: 0 }}
                            animate={{ rotate: shufflePulse > 0 ? 180 : 0 }}
                            transition={{ duration: 0.32, ease: MOTION_EASE }}
                            className="inline-flex"
                          >
                            <Shuffle className="w-3.5 h-3.5" />
                          </motion.span>
                          <span className="hidden sm:inline">Shuffle</span>
                        </motion.button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <motion.button
                          type="button"
                          whileHover={prefersReduced ? undefined : { y: -1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleMarkCard(currentCard.id, 'review')}
                          className="h-9 px-4 text-xs font-semibold rounded-full border border-amber-300/90 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 hover:bg-amber-100/80 dark:hover:bg-amber-500/25 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Review (R)</span>
                        </motion.button>

                        <motion.button
                          type="button"
                          whileHover={prefersReduced ? undefined : { y: -1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleMarkCard(currentCard.id, 'mastered')}
                          className="h-9 px-4 text-xs font-semibold rounded-full bg-[#1E1B5E] hover:bg-[#2A267A] dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shadow-xs cursor-pointer"
                        >
                          <PracticeCorrectBadgeIcon className="w-4 h-4 shrink-0" />
                          <span>Got It (M)</span>
                        </motion.button>
                      </div>
                    </div>
                  </div>
                );
              })()
            )}
          </motion.div>

          {/* Right Zone: Animated Circular Mastery Ring & Practice Bridge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, delay: 0.12, ease: MOTION_EASE }}
            className="lg:col-span-4 space-y-4"
          >
            <div className="p-5 rounded-2xl border border-zinc-200/85 dark:border-zinc-800/90 bg-white dark:bg-[#14151D] shadow-[0_4px_24px_rgba(30,27,94,0.04)] space-y-5">
              {/* Circular Animated Mastery Ring Header */}
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Deck Mastery
                  </p>
                  <h3 className="text-base font-bold text-[#1E1B5E] dark:text-zinc-100">
                    Recall Progress
                  </h3>
                  <p className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                    <AnimatedNumber value={masteredCardIds.length} /> /{' '}
                    {allFlashcards.length} Mastered
                  </p>
                </div>

                <div className="relative w-20 h-20 shrink-0">
                  <svg className="w-20 h-20 -rotate-90" viewBox="0 0 88 88">
                    <circle
                      cx="44"
                      cy="44"
                      r={ringRadius}
                      fill="none"
                      strokeWidth="7"
                      className="stroke-[#EEF0FA] dark:stroke-zinc-800"
                    />
                    <motion.circle
                      cx="44"
                      cy="44"
                      r={ringRadius}
                      fill="none"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeDasharray={ringCircumference}
                      initial={false}
                      animate={{ strokeDashoffset: ringOffset }}
                      transition={{
                        duration: 0.65,
                        ease: [0.34, 1.56, 0.64, 1],
                      }}
                      className="stroke-emerald-500 dark:stroke-emerald-400"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <AnimatedNumber
                      value={masteryPct}
                      suffix="%"
                      className="text-sm font-bold font-mono text-[#1E1B5E] dark:text-zinc-50"
                    />
                  </div>
                </div>
              </div>

              {/* Pastel Stat Boxes */}
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="p-3.5 rounded-2xl border border-emerald-200/70 dark:border-emerald-500/20 bg-[#ECFDF5] dark:bg-emerald-950/25">
                  <div className="font-medium text-emerald-700/85 dark:text-emerald-300/85">
                    Mastered
                  </div>
                  <div className="mt-1 text-xl font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
                    <AnimatedNumber value={masteredCardIds.length} />
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl border border-amber-200/70 dark:border-amber-500/20 bg-[#FFFBEB] dark:bg-amber-950/25">
                  <div className="font-medium text-amber-800/85 dark:text-amber-300/85">
                    Needs Review
                  </div>
                  <div className="mt-1 text-xl font-mono font-bold tabular-nums text-amber-700 dark:text-amber-300">
                    <AnimatedNumber value={reviewCardIds.length} />
                  </div>
                </div>
              </div>

              {/* Jump straight to Chapter MCQ Practice */}
              {currentCard?.linkedChapterId && (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() =>
                    onStartChapter(
                      currentCard.linkedChapterId!,
                      'study',
                      'all'
                    )
                  }
                  className="group w-full h-10 px-4 text-xs font-semibold rounded-full bg-[#F4F5FF] hover:bg-[#E8EAFF] dark:bg-indigo-500/15 dark:hover:bg-indigo-500/25 border border-indigo-200/80 dark:border-indigo-500/30 text-[#1E1B5E] dark:text-indigo-200 transition-colors inline-flex items-center justify-between gap-2 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <PracticeNcertBookIcon className="w-4 h-4 shrink-0" />
                    <span className="truncate">
                      Practice {currentCard.chapterTitle}
                    </span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
                </motion.button>
              )}

              {/* Compact Gesture & Keyboard Keycap Legend */}
              <div className="pt-3.5 border-t border-zinc-100 dark:border-zinc-800/80 space-y-2 text-xs text-zinc-500 dark:text-zinc-400">
                <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  Gestures &amp; Shortcuts
                </div>
                {[
                  ['Flip 3D Card', 'Tap / Space'],
                  ['Mark Mastered', 'Swipe → / M'],
                  ['Review Again', 'Swipe ← / R'],
                  ['Prev / Next', '← / →'],
                ].map(([action, keyLabel]) => (
                  <div
                    key={action}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="text-zinc-600 dark:text-zinc-300">
                      {action}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-[#F6F7FB] dark:bg-[#1B1D27] border border-zinc-200/80 dark:border-zinc-800 font-mono text-[10px] font-semibold text-[#1E1B5E] dark:text-indigo-200">
                      {keyLabel}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }
);
