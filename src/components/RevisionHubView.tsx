import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, PanInfo, motion, useMotionValue, useTransform } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  Layers,
  Play,
  RotateCcw,
  RotateCw,
  Shuffle,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import { ALL_QUESTIONS, CHAPTER_BY_ID } from '../data';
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
import { AnimatedNumber, FloatingScoreChip, MOTION_EASE } from './MotionPrimitives';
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
  accentText: string;
  progressFill: string;
  divider: string;
  formulaBox: string;
}

const FLASHCARD_SUBJECT_THEMES: Record<SubjectId, FlashcardTheme> = {
  physics: {
    frontSurface:
      'bg-gradient-to-br from-[#F0F9FF] via-[#E8F4FE] to-[#E0F2FE] dark:from-[#0C192A] dark:via-[#0F2035] dark:to-[#11243C] border-sky-200 dark:border-sky-500/35 hover:border-sky-300 dark:hover:border-sky-400/50',
    frontBand: 'bg-[#E6F4FE] dark:bg-[#0A1524]',
    backSurface:
      'bg-gradient-to-br from-[#ECFDF5] via-[#E6FAF3] to-[#DFF7EE] dark:from-[#0B211C] dark:via-[#0E2620] dark:to-[#102B24] border-emerald-200 dark:border-emerald-500/35',
    backBand: 'bg-[#E2F8EE] dark:bg-[#091B17]',
    accentText: 'text-sky-700 dark:text-sky-300',
    progressFill: 'bg-sky-500 dark:bg-sky-400',
    divider: 'border-sky-200 dark:border-sky-500/25',
    formulaBox:
      'border-emerald-200 dark:border-emerald-500/30 bg-white dark:bg-[#091815]',
  },
  chemistry: {
    frontSurface:
      'bg-gradient-to-br from-[#FFFBEB] via-[#FEF6D8] to-[#FEF0C3] dark:from-[#21180C] dark:via-[#281C0E] dark:to-[#2D2010] border-amber-200 dark:border-amber-500/35 hover:border-amber-300 dark:hover:border-amber-400/50',
    frontBand: 'bg-[#FEF3C7] dark:bg-[#1B1309]',
    backSurface:
      'bg-gradient-to-br from-[#ECFDF5] via-[#E6FAF3] to-[#DFF7EE] dark:from-[#0B211C] dark:via-[#0E2620] dark:to-[#102B24] border-emerald-200 dark:border-emerald-500/35',
    backBand: 'bg-[#E2F8EE] dark:bg-[#091B17]',
    accentText: 'text-amber-700 dark:text-amber-300',
    progressFill: 'bg-amber-500 dark:bg-amber-400',
    divider: 'border-amber-200 dark:border-amber-500/25',
    formulaBox:
      'border-emerald-200 dark:border-emerald-500/30 bg-white dark:bg-[#091815]',
  },
  botany: {
    frontSurface:
      'bg-gradient-to-br from-[#ECFDF5] via-[#E3FAEF] to-[#D8F6E8] dark:from-[#0A1F18] dark:via-[#0E261E] dark:to-[#112C23] border-emerald-200 dark:border-emerald-500/35 hover:border-emerald-300 dark:hover:border-emerald-400/50',
    frontBand: 'bg-[#DCF7EA] dark:bg-[#081913]',
    backSurface:
      'bg-gradient-to-br from-[#F0FDFA] via-[#E6FAF7] to-[#DAF6F2] dark:from-[#0A2221] dark:via-[#0D2826] dark:to-[#0F2D2B] border-teal-200 dark:border-teal-500/35',
    backBand: 'bg-[#DFF8F4] dark:bg-[#081B1A]',
    accentText: 'text-emerald-700 dark:text-emerald-300',
    progressFill: 'bg-emerald-500 dark:bg-emerald-400',
    divider: 'border-emerald-200 dark:border-emerald-500/25',
    formulaBox:
      'border-teal-200 dark:border-teal-500/30 bg-white dark:bg-[#081A18]',
  },
  zoology: {
    frontSurface:
      'bg-gradient-to-br from-[#FFF1F2] via-[#FFE9EC] to-[#FFE0E5] dark:from-[#241016] dark:via-[#2B131B] dark:to-[#31161F] border-rose-200 dark:border-rose-500/35 hover:border-rose-300 dark:hover:border-rose-400/50',
    frontBand: 'bg-[#FFE4E8] dark:bg-[#1D0C12]',
    backSurface:
      'bg-gradient-to-br from-[#ECFDF5] via-[#E6FAF3] to-[#DFF7EE] dark:from-[#0B211C] dark:via-[#0E2620] dark:to-[#102B24] border-emerald-200 dark:border-emerald-500/35',
    backBand: 'bg-[#E2F8EE] dark:bg-[#091B17]',
    accentText: 'text-rose-700 dark:text-rose-300',
    progressFill: 'bg-rose-500 dark:bg-rose-400',
    divider: 'border-rose-200 dark:border-rose-500/25',
    formulaBox:
      'border-emerald-200 dark:border-emerald-500/30 bg-white dark:bg-[#091815]',
  },
};

interface FlashcardInteractiveStageProps {
  card: FlashcardItem;
  cardTheme: FlashcardTheme;
  isFlipped: boolean;
  onToggleFlip: () => void;
  onSwipeMark: (cardId: string, outcome: FlashcardStatus) => void;
}

const FlashcardInteractiveStage: React.FC<FlashcardInteractiveStageProps> = ({
  card,
  cardTheme,
  isFlipped,
  onToggleFlip,
  onSwipeMark,
}) => {
  // Per-card isolated MotionValue so exiting/previous cards never shift or stick the active card
  const dragX = useMotionValue(0);
  const swipeRotate = useTransform(dragX, [-220, 0, 220], [-5, 0, 5]);
  const rightIndicatorOpacity = useTransform(dragX, [24, 90], [0, 1]);
  const leftIndicatorOpacity = useTransform(dragX, [-90, -24], [1, 0]);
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
    <div className="relative rounded-xl">
      {/* Live Swipe Direction Indicators (only visible during horizontal drag) */}
      <motion.div
        style={{ opacity: rightIndicatorOpacity }}
        aria-hidden="true"
        className="pointer-events-none absolute top-3.5 right-4 z-20 inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm"
      >
        <CheckCircle2 className="w-3.5 h-3.5" />
        <span>Mastered</span>
      </motion.div>

      <motion.div
        style={{ opacity: leftIndicatorOpacity }}
        aria-hidden="true"
        className="pointer-events-none absolute top-3.5 left-4 z-20 inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span>Review Again</span>
      </motion.div>

      <motion.div
        drag="x"
        dragDirectionLock
        dragSnapToOrigin
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.55}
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
        className="touch-pan-y"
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
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{
              duration: 0.44,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flashcard-inner grid cursor-grab active:cursor-grabbing select-none outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:focus-visible:ring-zinc-500 rounded-xl"
          >
            {/* FRONT FACE: QUESTION / PROMPT */}
            <div
              className={`flashcard-face flashcard-front col-start-1 row-start-1 min-h-[340px] sm:min-h-[370px] rounded-xl border overflow-hidden shadow-xs transition-opacity duration-200 flex flex-col justify-between ${cardTheme.frontSurface} ${
                isFlipped
                  ? 'pointer-events-none opacity-0 z-0'
                  : 'opacity-100 z-10'
              }`}
            >
              {/* Aligned Full-Width Header Strip */}
              <div
                className={`px-5 sm:px-7 py-3.5 border-b flex items-center justify-between gap-2 text-xs font-mono ${cardTheme.frontBand} ${cardTheme.divider}`}
              >
                <span className={`font-semibold ${cardTheme.accentText}`}>
                  Question Prompt
                </span>
                <span className="text-zinc-500 dark:text-zinc-400">
                  Tap card or press Space
                </span>
              </div>

              {/* Centered Question Body */}
              <div className="px-5 sm:px-7 py-7 sm:py-9 flex-1 flex flex-col justify-center space-y-3.5">
                <h2 className="text-lg sm:text-2xl font-semibold text-zinc-900 dark:text-zinc-50 leading-relaxed whitespace-pre-line">
                  <TextbookText text={card.frontPrompt} />
                </h2>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                  Chapter: {card.chapterTitle}
                </p>
              </div>

              {/* Aligned Full-Width Footer Strip */}
              <div
                className={`px-5 sm:px-7 py-3.5 border-t flex items-center justify-between gap-2 text-xs ${cardTheme.frontBand} ${cardTheme.divider}`}
              >
                <span className="font-mono text-zinc-600 dark:text-zinc-400 truncate">
                  {card.ncertRef}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 font-medium whitespace-nowrap shrink-0 ${cardTheme.accentText}`}
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Flip for Answer</span>
                </span>
              </div>
            </div>

            {/* BACK FACE: REVEALED ANSWER */}
            <div
              className={`flashcard-face flashcard-back col-start-1 row-start-1 min-h-[340px] sm:min-h-[370px] rounded-xl border overflow-hidden shadow-xs transition-opacity duration-200 flex flex-col justify-between ${cardTheme.backSurface} ${
                !isFlipped
                  ? 'pointer-events-none opacity-0 z-0'
                  : 'opacity-100 z-10'
              }`}
            >
              {/* Aligned Full-Width Header Strip */}
              <div
                className={`px-5 sm:px-7 py-3.5 border-b border-emerald-200 dark:border-emerald-500/25 flex items-center justify-between gap-2 text-xs font-mono ${cardTheme.backBand}`}
              >
                <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                  NCERT Answer &amp; Key Formula
                </span>
                <span className="text-zinc-500 dark:text-zinc-400">
                  Answer Side
                </span>
              </div>

              {/* Centered Answer Body */}
              <div className="px-5 sm:px-7 py-6 sm:py-8 flex-1 flex flex-col justify-center space-y-4">
                <div className="text-sm sm:text-base font-medium text-zinc-900 dark:text-zinc-50 leading-relaxed whitespace-pre-line">
                  <TextbookText text={card.backAnswer} />
                </div>

                {card.formulaOrEquation && (
                  <div
                    className={`p-3.5 rounded-lg border font-mono text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 leading-relaxed ${cardTheme.formulaBox}`}
                  >
                    <TextbookText text={card.formulaOrEquation} />
                  </div>
                )}

                {card.memoryTip && (
                  <div className="pt-3 border-t border-emerald-200/80 dark:border-emerald-500/20 text-xs sm:text-sm text-amber-800 dark:text-amber-200 leading-relaxed">
                    <span className="font-semibold">Memory Tip: </span>
                    <TextbookText text={card.memoryTip} inline />
                  </div>
                )}
              </div>

              {/* Aligned Full-Width Footer Strip */}
              <div
                className={`px-5 sm:px-7 py-3.5 border-t border-emerald-200 dark:border-emerald-500/25 flex items-center justify-between gap-2 text-xs ${cardTheme.backBand}`}
              >
                <span className="font-mono text-zinc-600 dark:text-zinc-400 truncate">
                  {card.ncertRef}
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-300 whitespace-nowrap shrink-0">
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
    initialTab = 'flashcards',
    initialCardId = null,
    onClearInitialCardId,
    onStartChapter,
    onRecordAttempt,
    onUpdateFlashcardStatus,
    onRecordBlitzFinish,
    onNotify,
  }) => {
    const [activeMode, setActiveMode] = useState<'flashcards' | 'blitz'>(
      initialTab
    );

    useEffect(() => {
      setActiveMode(initialTab);
    }, [initialTab]);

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

    const blitzHighScore = progress.blitzHighScore ?? 0;
    const blitzBestStreak = progress.blitzBestStreak ?? 0;
    const blitzGamesPlayed = progress.blitzGamesPlayed ?? 0;

    // =========================================================================
    // MODE 1: FLASHCARDS STATE & DECK ENGINE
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
    const [swipeFeedback, setSwipeFeedback] = useState<'mastered' | 'review' | null>(
      null
    );
    const [cardExitDir, setCardExitDir] = useState<-1 | 0 | 1>(0);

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
        setActiveMode('flashcards');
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
      const t = window.setTimeout(() => setSwipeFeedback(null), 900);
      return () => window.clearTimeout(t);
    }, [swipeFeedback]);

    const currentCard =
      filteredCards.length > 0
        ? filteredCards[Math.min(cardIndex, filteredCards.length - 1)]
        : null;

    const handleMarkCard = useCallback(
      (cardId: string, outcome: FlashcardStatus, viaSwipe = false) => {
        setCardExitDir(outcome === 'mastered' ? 1 : -1);
        onUpdateFlashcardStatus?.(cardId, outcome);
        if (viaSwipe) {
          setSwipeFeedback(outcome);
        }
        setIsFlipped(false);
        const cardLeavesFilteredDeck =
          (statusFilter === 'review' && outcome === 'mastered') ||
          (statusFilter === 'mastered' && outcome === 'review');

        if (cardLeavesFilteredDeck) {
          setCardIndex((prev) => Math.min(prev, Math.max(0, filteredCards.length - 2)));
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
        handleMarkCard(cardId, outcome, true);
      },
      [handleMarkCard]
    );

    // =========================================================================
    // MODE 2: 60-SECOND RAPID FIRE NCERT BLITZ ENGINE
    // =========================================================================
    const [blitzSubject, setBlitzSubject] = useState<'all' | SubjectId>('all');
    const [blitzState, setBlitzState] = useState<'idle' | 'running' | 'finished'>(
      'idle'
    );
    const [timeLeftSec, setTimeLeftSec] = useState(60);
    const [blitzDeck, setBlitzDeck] = useState<Question[]>([]);
    const [blitzIndex, setBlitzIndex] = useState(0);
    const [blitzScore, setBlitzScore] = useState(0);
    const [blitzCorrect, setBlitzCorrect] = useState(0);
    const [blitzWrong, setBlitzWrong] = useState(0);
    const [blitzStreak, setBlitzStreak] = useState(0);
    const [blitzMaxStreak, setBlitzMaxStreak] = useState(0);
    const [lastAnswerFeedback, setLastAnswerFeedback] = useState<{
      isCorrect: boolean;
      correctOption: string;
    } | null>(null);
    const [blitzFloatingDelta, setBlitzFloatingDelta] = useState<number | null>(null);
    const [blitzFloatingKey, setBlitzFloatingKey] = useState(0);
    const [missedBlitzQuestions, setMissedBlitzQuestions] = useState<
      { question: Question; selectedIndex: number }[]
    >([]);

    const isBlitzEligibleQuestion = useCallback((q: Question) => {
      if (q.section === 'liners') return true;
      if (q.section === 'mcq' && q.prompt.length <= 165) return true;
      if (
        q.section === 'pyq' &&
        q.prompt.length <= 165 &&
        !q.prompt.includes('[[IMG:') &&
        !q.prompt.includes('[[TABLE]]') &&
        q.options.every((o) => !o.includes('[[IMG:'))
      ) {
        return true;
      }
      return false;
    }, []);

    const blitzSubjectCounts = useMemo(() => {
      const counts: Record<'all' | SubjectId, number> = {
        all: 0,
        zoology: 0,
        botany: 0,
        chemistry: 0,
        physics: 0,
      };
      for (const q of ALL_QUESTIONS) {
        if (!isBlitzEligibleQuestion(q)) continue;
        const ch = CHAPTER_BY_ID[q.chapterId];
        const subj: SubjectId = ch?.subject ?? 'zoology';
        counts.all += 1;
        counts[subj] += 1;
      }
      return counts;
    }, [isBlitzEligibleQuestion]);

    const blitzPool = useMemo(() => {
      // Prioritize crisp NCERT Liners (True/False & 1-liners), concise MCQs, and concise formula PYQs for 60s Rapid Fire
      return ALL_QUESTIONS.filter((q) => {
        const ch = CHAPTER_BY_ID[q.chapterId];
        if (blitzSubject !== 'all' && ch?.subject !== blitzSubject) return false;
        return isBlitzEligibleQuestion(q);
      });
    }, [blitzSubject, isBlitzEligibleQuestion]);

    const startBlitzGame = useCallback(() => {
      const pool = blitzPool.length > 0 ? [...blitzPool] : [...ALL_QUESTIONS];
      // Fisher-Yates shuffle
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      setBlitzDeck(pool.slice(0, 80));
      setBlitzIndex(0);
      setBlitzScore(0);
      setBlitzCorrect(0);
      setBlitzWrong(0);
      setBlitzStreak(0);
      setBlitzMaxStreak(0);
      setLastAnswerFeedback(null);
      setBlitzFloatingDelta(null);
      setBlitzFloatingKey(0);
      setMissedBlitzQuestions([]);
      setTimeLeftSec(60);
      setBlitzState('running');
    }, [blitzPool]);

    const finishBlitzRef = useRef<() => void>(() => undefined);
    finishBlitzRef.current = () => {
      setBlitzState('finished');
      const isNewHigh = blitzScore > blitzHighScore;
      if (isNewHigh && blitzScore > 0) {
        onNotify?.(`New 60s Rapid Fire Personal Best: +${blitzScore} pts!`);
      }
      onRecordBlitzFinish?.(blitzScore, blitzMaxStreak);
    };

    useEffect(() => {
      if (activeMode !== 'blitz' || blitzState !== 'running') return;
      const timer = window.setInterval(() => {
        setTimeLeftSec((prev) => {
          if (prev <= 1) {
            window.clearInterval(timer);
            window.setTimeout(() => finishBlitzRef.current(), 0);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => window.clearInterval(timer);
    }, [activeMode, blitzState]);

    const currentBlitzQuestion =
      blitzState === 'running' && blitzDeck.length > 0
        ? blitzDeck[blitzIndex % blitzDeck.length]
        : null;

    const handleBlitzAnswer = useCallback(
      (selectedIndex: number) => {
        if (blitzState !== 'running' || !currentBlitzQuestion) return;
        if (selectedIndex < 0 || selectedIndex >= currentBlitzQuestion.options.length) {
          return;
        }

        const isCorrect = selectedIndex === currentBlitzQuestion.correctIndex;
        const delta = isCorrect ? 4 : -1;
        const nextStreak = isCorrect ? blitzStreak + 1 : 0;

        setBlitzScore((s) => s + delta);
        if (isCorrect) {
          setBlitzCorrect((c) => c + 1);
        } else {
          setBlitzWrong((w) => w + 1);
          setMissedBlitzQuestions((prev) => [
            ...prev,
            { question: currentBlitzQuestion, selectedIndex },
          ]);
        }
        setBlitzStreak(nextStreak);
        setBlitzMaxStreak((m) => Math.max(m, nextStreak));
        setBlitzFloatingDelta(delta);
        setBlitzFloatingKey((k) => k + 1);
        setLastAnswerFeedback({
          isCorrect,
          correctOption:
            currentBlitzQuestion.options[currentBlitzQuestion.correctIndex] ?? '',
        });

        onRecordAttempt?.(currentBlitzQuestion, selectedIndex);
        setBlitzIndex((idx) => idx + 1);
      },
      [blitzState, currentBlitzQuestion, blitzStreak, onRecordAttempt]
    );

    // Keyboard Shortcuts for Flashcards & Blitz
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

        if (activeMode === 'flashcards' && currentCard) {
          if (e.code === 'Space') {
            e.preventDefault();
            setIsFlipped((f) => !f);
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            setIsFlipped(false);
            setCardIndex((prev) => (prev + 1) % filteredCards.length);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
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
        } else if (activeMode === 'blitz' && blitzState === 'running' && currentBlitzQuestion) {
          if (['1', '2', '3', '4'].includes(e.key)) {
            const idx = Number(e.key) - 1;
            if (idx < currentBlitzQuestion.options.length) {
              e.preventDefault();
              handleBlitzAnswer(idx);
            }
          }
        }
      };

      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    }, [
      activeMode,
      currentCard,
      filteredCards.length,
      handleMarkCard,
      blitzState,
      currentBlitzQuestion,
      handleBlitzAnswer,
    ]);

    return (
      <div className="space-y-6">
        {/* Top Header & Mode Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Active Recall Decks · Personal Mistake Cards · 60-Second Rapid Fire
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Flashcards &amp; 60s NCERT Blitz
            </h1>
          </div>

          {/* Segmented Mode Control */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveMode('flashcards')}
              className={`relative px-3.5 py-2 text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                activeMode === 'flashcards'
                  ? 'text-zinc-900 dark:text-zinc-100'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              {activeMode === 'flashcards' && (
                <motion.span
                  layoutId="revision-mode-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                />
              )}
              <Layers className="w-3.5 h-3.5 relative z-10" />
              <span className="relative z-10">NCERT Flashcards ({allFlashcards.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveMode('blitz')}
              className={`relative px-3.5 py-2 text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                activeMode === 'blitz'
                  ? 'text-zinc-900 dark:text-zinc-100'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              {activeMode === 'blitz' && (
                <motion.span
                  layoutId="revision-mode-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                />
              )}
              <Zap className="w-3.5 h-3.5 text-amber-500 relative z-10" />
              <span className="relative z-10">60s Rapid Fire Blitz</span>
            </button>
          </div>
        </div>

        {/* =====================================================================
            MODE 1: NCERT FACT & FORMULA FLASHCARDS
            ===================================================================== */}
        {activeMode === 'flashcards' && (
          <div className="space-y-5">
            {/* Deck Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
                {(
                  [
                    ['all', `All Cards (${allFlashcards.length})`],
                    ['chemistry', 'Chemistry'],
                    ['physics', 'Physics'],
                    ['botany', 'Botany'],
                    ['zoology', 'Zoology'],
                    ['mistakes', `My Mistakes (${mistakeCards.length})`],
                    ['bookmarks', `Bookmarks (${bookmarkCards.length})`],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDeckSubject(key)}
                    className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      deckSubject === key
                        ? 'text-zinc-900 dark:text-zinc-100'
                        : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    {deckSubject === key && (
                      <motion.span
                        layoutId="flashcard-subject-pill"
                        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
                  {(['all', 'Class XI', 'Class XII'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setDeckClass(lvl)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        deckClass === lvl
                          ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-xs'
                          : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      {lvl === 'all' ? 'All Classes' : lvl}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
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
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        statusFilter === st
                          ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-xs'
                          : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Two-Zone Sandbox Layout (65% Interactive Flashcard Stage, 35% Control & Mastery Deck) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Zone: Interactive Flashcard Stage */}
              <div className="lg:col-span-8 space-y-4">
                {!currentCard ? (
                  <div className="p-12 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] text-center space-y-3">
                    <Layers className="w-7 h-7 mx-auto text-zinc-400" />
                    <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      No flashcards in this filter
                    </h2>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
                      {deckSubject === 'mistakes'
                        ? 'Your active Mistake Notebook is currently clear! Practice any chapter to auto-build personal mistake flashcards.'
                        : deckSubject === 'bookmarks'
                        ? 'Bookmark any NCERT question during practice to automatically add it to your Bookmarked Flashcards deck.'
                        : 'Try switching the class or mastery status filter above.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setDeckSubject('all');
                        setDeckClass('all');
                        setStatusFilter('all');
                      }}
                      className="px-3.5 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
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
                    const deckPct =
                      filteredCards.length > 0
                        ? Math.round(
                            (clampedCardPosition / filteredCards.length) * 100
                          )
                        : 0;

                    return (
                      <div className="p-4 sm:p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] shadow-xs space-y-5">
                        {/* Framed Deck Box Top Header + Progress Rail */}
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                              <span className={`font-semibold ${cardTheme.accentText}`}>
                                {SUBJECT_LABELS[currentCard.subject]}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{currentCard.classLevel}</span>
                              <span aria-hidden="true">·</span>
                              <span>Ch. {currentCard.chapterCode}</span>
                              <span aria-hidden="true">·</span>
                              <span className="text-zinc-800 dark:text-zinc-200 font-medium">
                                {currentCard.category}
                              </span>
                            </div>

                            <div className="tabular-nums flex items-center gap-2">
                              <span>
                                Card {clampedCardPosition} / {filteredCards.length}
                              </span>
                              {masteredSet.has(currentCard.id) && (
                                <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                                  · Mastered
                                </span>
                              )}
                              {reviewSet.has(currentCard.id) && (
                                <span className="text-amber-600 dark:text-amber-400 font-medium">
                                  · Needs Review
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800/90 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${cardTheme.progressFill}`}
                              style={{ width: `${deckPct}%` }}
                            />
                          </div>
                        </div>

                        {/* Single Crisp 3D Flip Card Stage with Horizontal Touch Swipe */}
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.div
                            key={currentCard.id}
                            initial={{
                              opacity: 0,
                              x: 0,
                              y: 8,
                              scale: 0.985,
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
                              x: cardExitDir !== 0 ? cardExitDir * 48 : 0,
                              scale: 0.975,
                            }}
                            transition={{ duration: 0.16, ease: MOTION_EASE }}
                          >
                            <FlashcardInteractiveStage
                              card={currentCard}
                              cardTheme={cardTheme}
                              isFlipped={isFlipped}
                              onToggleFlip={handleToggleFlip}
                              onSwipeMark={handleSwipeMark}
                            />
                          </motion.div>
                        </AnimatePresence>

                        {/* Subtle Gesture Guidance & Instant Swipe Confirmation */}
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
                          <span>
                            Swipe left for Review Again · Tap to flip · Swipe right for Mastered
                          </span>
                          {swipeFeedback && (
                            <span
                              className={`font-medium ${
                                swipeFeedback === 'mastered'
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-amber-600 dark:text-amber-400'
                              }`}
                            >
                              {swipeFeedback === 'mastered'
                                ? 'Marked Mastered'
                                : 'Marked for Review'}
                            </span>
                          )}
                        </div>

                        {/* Action Controls Bar Inside Framed Deck Box */}
                        <div className="pt-4 border-t border-zinc-200/80 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setCardExitDir(0);
                                setIsFlipped(false);
                                setCardIndex(
                                  (prev) =>
                                    (prev - 1 + filteredCards.length) %
                                    filteredCards.length
                                );
                              }}
                              className="px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181D] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-[#1F1F26] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                            >
                              <ArrowLeft className="w-3.5 h-3.5" />
                              <span>Previous</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setIsFlipped((f) => !f)}
                              className="px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#1C1C22] text-zinc-900 dark:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-[#23232B] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                            >
                              <RotateCw className="w-3.5 h-3.5" />
                              <span>{isFlipped ? 'Show Question' : 'Flip Answer'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setCardExitDir(0);
                                setIsFlipped(false);
                                setCardIndex(
                                  (prev) => (prev + 1) % filteredCards.length
                                );
                              }}
                              className="px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181D] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-[#1F1F26] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                            >
                              <span>Next</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => setShuffleSeed((s) => s + 1)}
                              title="Shuffle deck order"
                              className="px-3 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181D] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-[#1F1F26] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                            >
                              <Shuffle className="w-3.5 h-3.5" />
                              <span>Shuffle</span>
                            </button>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleMarkCard(currentCard.id, 'review')}
                              className="px-4 py-2 text-xs font-medium rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300 hover:bg-amber-500/20 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Review Again (R)</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleMarkCard(currentCard.id, 'mastered')}
                              className="px-4 py-2 text-xs font-medium rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Got It · Mastered (M)</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })()
                )}
              </div>

              {/* Right Zone: Mastery Summary & Chapter Practice Link */}
              <div className="lg:col-span-4 space-y-4">
                <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      Deck Mastery Progress
                    </h3>
                    <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                      {masteredCardIds.length} / {allFlashcards.length} Mastered
                    </span>
                  </div>

                  <div className="h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 transition-all duration-300"
                      style={{
                        width: `${
                          allFlashcards.length > 0
                            ? Math.min(
                                100,
                                Math.round(
                                  (masteredCardIds.length /
                                    allFlashcards.length) *
                                    100
                                )
                              )
                            : 0
                        }%`,
                      }}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="p-3 rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#18181D]">
                      <div className="text-zinc-500 dark:text-zinc-400">
                        Mastered Cards
                      </div>
                      <div className="mt-1 text-lg font-mono font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                        {masteredCardIds.length}
                      </div>
                    </div>

                    <div className="p-3 rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#18181D]">
                      <div className="text-zinc-500 dark:text-zinc-400">
                        Needs Review
                      </div>
                      <div className="mt-1 text-lg font-mono font-semibold tabular-nums text-amber-600 dark:text-amber-400">
                        {reviewCardIds.length}
                      </div>
                    </div>
                  </div>

                  {currentCard?.linkedChapterId && (
                    <button
                      type="button"
                      onClick={() =>
                        onStartChapter(
                          currentCard.linkedChapterId!,
                          'study',
                          'all'
                        )
                      }
                      className="w-full px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>
                        Practice {currentCard.chapterTitle} MCQs
                      </span>
                    </button>
                  )}

                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 space-y-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                    <div className="font-medium text-zinc-700 dark:text-zinc-300">
                      Touch Gestures &amp; Shortcuts
                    </div>
                    <div className="flex justify-between font-mono text-[11px]">
                      <span>Flip Card</span>
                      <span>Tap / Space</span>
                    </div>
                    <div className="flex justify-between font-mono text-[11px]">
                      <span>Mark Mastered</span>
                      <span>Swipe → / M</span>
                    </div>
                    <div className="flex justify-between font-mono text-[11px]">
                      <span>Mark Review Again</span>
                      <span>Swipe ← / R</span>
                    </div>
                    <div className="flex justify-between font-mono text-[11px]">
                      <span>Prev / Next Card</span>
                      <span>← / →</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            MODE 2: 60-SECOND RAPID FIRE NCERT BLITZ
            ===================================================================== */}
        {activeMode === 'blitz' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Stage: 60s Rapid Fire Arena */}
            <div className="lg:col-span-8 space-y-4">
              {blitzState === 'idle' && (
                <div className="p-6 sm:p-8 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] space-y-6">
                  <div className="space-y-2">
                    <div className="text-xs font-mono text-amber-600 dark:text-amber-400">
                      60-SECOND NCERT REFLEX DRILL · +4 / −1 NEET SCORING
                    </div>
                    <h2 className="text-xl sm:text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
                      Test Your NCERT Line-by-Line Speed in 60 Seconds
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      Answer as many rapid NCERT True/False statements and high-yield one-liners as you can before the 60-second clock hits zero. Every wrong answer is automatically synced to your Mistake Notebook.
                    </p>
                  </div>

                  {/* Subject Filter for Blitz */}
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      Choose Blitz Subject Pool
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(
                        [
                          ['all', 'All NCERT Subjects'],
                          ['zoology', 'Zoology'],
                          ['botany', 'Botany'],
                          ['chemistry', 'Chemistry'],
                          ['physics', 'Physics'],
                        ] as const
                      )
                        .filter(([subj]) => subj === 'all' || blitzSubjectCounts[subj] > 0)
                        .map(([subj, label]) => (
                          <button
                            key={subj}
                            type="button"
                            onClick={() => setBlitzSubject(subj)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                              blitzSubject === subj
                                ? 'border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                                : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                            }`}
                          >
                            {label} ({blitzSubjectCounts[subj]})
                          </button>
                        ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={startBlitzGame}
                      className="px-5 py-2.5 text-xs sm:text-sm font-medium rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Play className="w-4 h-4" />
                      <span>Start 60-Second Blitz</span>
                    </button>
                  </div>
                </div>
              )}

              {blitzState === 'running' && currentBlitzQuestion && (() => {
                const ringR = 16;
                const ringCirc = 2 * Math.PI * ringR;
                const ringOffset = ringCirc * (1 - Math.max(0, Math.min(1, timeLeftSec / 60)));
                const ringStroke =
                  timeLeftSec <= 10
                    ? 'stroke-rose-500 dark:stroke-rose-400'
                    : timeLeftSec <= 25
                    ? 'stroke-amber-500 dark:stroke-amber-400'
                    : 'stroke-emerald-500 dark:stroke-emerald-400';
                const streakScale =
                  blitzStreak >= 10 ? 1.2 : blitzStreak >= 5 ? 1.14 : blitzStreak >= 3 ? 1.08 : 1.04;
                const streakTone =
                  blitzStreak >= 10
                    ? 'text-rose-600 dark:text-rose-400'
                    : blitzStreak >= 5
                    ? 'text-orange-600 dark:text-orange-400'
                    : 'text-amber-600 dark:text-amber-400';

                return (
                <div className="p-6 sm:p-8 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] space-y-6">
                  {/* Live Timer Ring, Score & Streak Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-100 dark:border-zinc-800">
                    <div className="flex items-center gap-3">
                      <motion.div
                        animate={timeLeftSec <= 10 ? { scale: [1, 1.06, 1] } : { scale: 1 }}
                        transition={timeLeftSec <= 10 ? { duration: 0.55, repeat: Infinity } : undefined}
                        className="inline-flex items-center gap-2"
                      >
                        <div className="relative w-10 h-10 shrink-0">
                          <svg className="w-10 h-10 -rotate-90" viewBox="0 0 40 40">
                            <circle
                              cx="20"
                              cy="20"
                              r={ringR}
                              fill="none"
                              strokeWidth="3.5"
                              className="stroke-zinc-200 dark:stroke-zinc-800"
                            />
                            <motion.circle
                              cx="20"
                              cy="20"
                              r={ringR}
                              fill="none"
                              strokeWidth="3.5"
                              strokeLinecap="round"
                              strokeDasharray={ringCirc}
                              animate={{ strokeDashoffset: ringOffset }}
                              transition={{ duration: 0.45, ease: 'linear' }}
                              className={`transition-colors duration-300 ${ringStroke}`}
                            />
                          </svg>
                          <Clock className="w-3.5 h-3.5 absolute inset-0 m-auto text-zinc-500 dark:text-zinc-400" />
                        </div>
                        <span
                          className={`font-mono text-lg font-semibold tabular-nums transition-colors duration-300 ${
                            timeLeftSec <= 10
                              ? 'text-rose-600 dark:text-rose-400'
                              : timeLeftSec <= 25
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-zinc-900 dark:text-zinc-50'
                          }`}
                        >
                          00:{String(timeLeftSec).padStart(2, '0')}
                        </span>
                      </motion.div>

                      <span className="text-zinc-300 dark:text-zinc-700">·</span>

                      <div className="relative text-xs font-mono tabular-nums text-zinc-600 dark:text-zinc-300">
                        Score:{' '}
                        <span className="font-semibold text-zinc-900 dark:text-zinc-50">
                          {blitzScore >= 0 ? `+${blitzScore}` : blitzScore}
                        </span>
                        <FloatingScoreChip
                          delta={blitzFloatingDelta}
                          triggerKey={blitzFloatingKey}
                          className="absolute -top-6 right-0"
                        />
                      </div>

                      {blitzStreak >= 2 && (
                        <>
                          <span className="text-zinc-300 dark:text-zinc-700">·</span>
                          <motion.div
                            key={blitzStreak}
                            initial={{ scale: 0.85 }}
                            animate={{ scale: [streakScale, 1] }}
                            transition={{ type: 'spring', stiffness: 520, damping: 18 }}
                            className={`inline-flex items-center gap-1 text-xs font-mono font-semibold ${streakTone}`}
                          >
                            <Flame className="w-3.5 h-3.5" />
                            <span>{blitzStreak}x Streak</span>
                          </motion.div>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => finishBlitzRef.current()}
                      className="text-xs font-mono text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
                    >
                      End Early
                    </button>
                  </div>

                  {/* Last Answer Instant Feedback Line */}
                  {lastAnswerFeedback && (
                    <motion.div
                      key={blitzIndex}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.16, ease: MOTION_EASE }}
                      className={`text-xs font-mono flex items-center gap-1.5 ${
                        lastAnswerFeedback.isCorrect
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {lastAnswerFeedback.isCorrect ? (
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span className="truncate">
                        {lastAnswerFeedback.isCorrect ? (
                          'Correct (+4 pts)'
                        ) : (
                          <>
                            Incorrect (−1 pt) · Ans:{' '}
                            <TextbookText text={lastAnswerFeedback.correctOption} inline />
                          </>
                        )}
                      </span>
                    </motion.div>
                  )}

                  {/* Active Rapid Question */}
                  <motion.div
                    key={currentBlitzQuestion.id + '-' + blitzIndex}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.16, ease: MOTION_EASE }}
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="text-xs font-mono text-zinc-400 dark:text-zinc-500">
                        {CHAPTER_BY_ID[currentBlitzQuestion.chapterId]?.shortTitle ??
                          'NCERT'}{' '}
                        · Q#{blitzIndex + 1}
                      </div>
                      <h3 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-zinc-50 leading-snug">
                        <TextbookText text={currentBlitzQuestion.prompt} />
                      </h3>
                    </div>

                    {/* Options Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {currentBlitzQuestion.options.map((opt, idx) => (
                        <motion.button
                          key={idx}
                          type="button"
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.985 }}
                          onClick={() => handleBlitzAnswer(idx)}
                          className="p-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 bg-zinc-50/70 dark:bg-[#18181D] text-left transition-colors flex items-start gap-2.5 cursor-pointer"
                        >
                          <span className="w-5 h-5 rounded bg-zinc-200/80 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-mono text-xs flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <span className="text-xs sm:text-sm font-medium text-zinc-900 dark:text-zinc-100">
                            <TextbookText text={opt} inline />
                          </span>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                </div>
                );
              })()}

              {blitzState === 'finished' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.24, ease: MOTION_EASE }}
                  className="p-6 sm:p-8 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                        60-SECOND BLITZ COMPLETE
                      </div>
                      <h2 className="mt-1 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
                        Net Score:{' '}
                        <AnimatedNumber
                          value={blitzScore}
                          duration={550}
                          format={(v) => `${v >= 0 ? `+${v}` : v} pts`}
                          className="font-mono"
                        />
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={startBlitzGame}
                      className="px-4 py-2 text-xs font-medium rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Play Another 60s Blitz</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div className="p-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#18181D]">
                      <div className="text-zinc-500 dark:text-zinc-400">
                        Answered (QPM)
                      </div>
                      <div className="mt-1 text-lg font-mono font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                        {blitzCorrect + blitzWrong} Q/min
                      </div>
                    </div>

                    <div className="p-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#18181D]">
                      <div className="text-zinc-500 dark:text-zinc-400">
                        Correct (+4)
                      </div>
                      <div className="mt-1 text-lg font-mono font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                        {blitzCorrect}
                      </div>
                    </div>

                    <div className="p-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#18181D]">
                      <div className="text-zinc-500 dark:text-zinc-400">
                        Incorrect (−1)
                      </div>
                      <div className="mt-1 text-lg font-mono font-semibold tabular-nums text-red-600 dark:text-red-400">
                        {blitzWrong}
                      </div>
                    </div>

                    <div className="p-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#18181D]">
                      <div className="text-zinc-500 dark:text-zinc-400">
                        Best Streak
                      </div>
                      <div className="mt-1 text-lg font-mono font-semibold tabular-nums text-amber-600 dark:text-amber-400">
                        {blitzMaxStreak}x
                      </div>
                    </div>
                  </div>

                  {missedBlitzQuestions.length > 0 && (
                    <div className="space-y-2.5 pt-2">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        Missed Statements in This Sprint ({missedBlitzQuestions.length})
                      </h3>
                      <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                        {missedBlitzQuestions.map(({ question }, i) => (
                          <div
                            key={`${question.id}-${i}`}
                            className="p-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-[#17171C] text-xs space-y-1"
                          >
                            <div className="font-medium text-zinc-900 dark:text-zinc-100">
                              <TextbookText text={question.prompt} />
                            </div>
                            <div className="font-mono text-emerald-600 dark:text-emerald-400">
                              Correct Answer:{' '}
                              <TextbookText
                                text={question.options[question.correctIndex] ?? ''}
                                inline
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </div>

            {/* Right Zone: Blitz Personal Bests */}
            <div className="lg:col-span-4 space-y-4">
              <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    Your 60s Blitz Records
                  </h3>
                  <Trophy className="w-4 h-4 text-amber-500" />
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="p-3 rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#18181D]">
                    <div className="text-zinc-500 dark:text-zinc-400">
                      High Score
                    </div>
                    <div className="mt-1 text-lg font-mono font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                      +{blitzHighScore} pts
                    </div>
                  </div>

                  <div className="p-3 rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#18181D]">
                    <div className="text-zinc-500 dark:text-zinc-400">
                      Longest Streak
                    </div>
                    <div className="mt-1 text-lg font-mono font-semibold tabular-nums text-amber-600 dark:text-amber-400">
                      {blitzBestStreak}x
                    </div>
                  </div>
                </div>

                <div className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                  Sprints Completed: {blitzGamesPlayed}
                </div>

                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 space-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                  <div className="font-medium text-zinc-700 dark:text-zinc-300">
                    Speed Tip
                  </div>
                  <p>
                    On desktop, press number keys <span className="font-mono">1</span>,{' '}
                    <span className="font-mono">2</span>,{' '}
                    <span className="font-mono">3</span>, or{' '}
                    <span className="font-mono">4</span> to answer immediately without moving your mouse.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
);
