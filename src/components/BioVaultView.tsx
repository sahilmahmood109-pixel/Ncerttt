import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  BookOpenCheck,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  EyeOff,
  Grid,
  HelpCircle,
  Layers,
  RefreshCw,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Target,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  BIO_VAULT_ENTRIES,
  BIO_VAULT_PART_COUNTS,
  BIO_VAULT_PDF_URL,
  BioVaultEntry,
  BioVaultPart,
  BioVaultSubpart,
} from '../data/bioVaultData';
import {
  buildCardHints,
  buildQuestionFrame,
  buildSubFactHint,
} from '../utils/bioVaultHints';
import { playCorrectSfx, playTapSfx } from '../utils/organicGameSounds';
import { MOTION_EASE } from './MotionPrimitives';
import { ReadingFocusBar } from './ReadingFocusBar';

type SlotStatus = 'mastered' | 'revise';
type FilterStatus = 'all' | 'unmastered' | 'revise' | 'mastered';
type ClassFilter = 'all' | 11 | 12;
type ViewMode = 'focus' | 'ledger';

interface PersistedBioVaultState {
  slotStatus: Record<string, SlotStatus>;
  lastEntryId?: string;
  soundMuted?: boolean;
}

const STORAGE_KEY = 'ncert_bio_vault_progress_v1';
const PAGE_SIZE = 12;

interface PartTheme {
  id: BioVaultPart;
  shortLabel: string;
  title: string;
  subtitle: string;
  count: number;
  icon: React.ReactNode;
  accentBar: string;
  accentText: string;
  accentSoft: string;
  accentBorder: string;
  activeRing: string;
  promptLabel: string;
  answerLabel: string;
  reversePromptLabel: string;
  reverseAnswerLabel: string;
}

const PART_THEMES: Record<BioVaultPart, PartTheme> = {
  examples: {
    id: 'examples',
    shortLabel: 'Examples',
    title: 'Examples',
    subtitle: '',
    count: BIO_VAULT_PART_COUNTS.examples,
    icon: <BookOpen className="w-4 h-4" />,
    accentBar: 'bg-emerald-700 dark:bg-emerald-500',
    accentText: 'text-emerald-800 dark:text-emerald-300',
    accentSoft: 'bg-emerald-900/[0.06] dark:bg-emerald-500/[0.12]',
    accentBorder: 'border-emerald-700/25 dark:border-emerald-500/30',
    activeRing: 'ring-2 ring-emerald-700/70 dark:ring-emerald-400/70',
    promptLabel: 'Topic / Category',
    answerLabel: 'NCERT Examples',
    reversePromptLabel: 'NCERT Examples Clue',
    reverseAnswerLabel: 'Topic / Category',
  },
  years: {
    id: 'years',
    shortLabel: 'Years',
    title: 'Years',
    subtitle: '',
    count: BIO_VAULT_PART_COUNTS.years,
    icon: <Calendar className="w-4 h-4" />,
    accentBar: 'bg-amber-600 dark:bg-amber-400',
    accentText: 'text-amber-800 dark:text-amber-300',
    accentSoft: 'bg-amber-700/[0.07] dark:bg-amber-500/[0.12]',
    accentBorder: 'border-amber-600/30 dark:border-amber-400/30',
    activeRing: 'ring-2 ring-amber-600/70 dark:ring-amber-400/70',
    promptLabel: 'Year / Era',
    answerLabel: 'Historical Significance',
    reversePromptLabel: 'Milestone / Discovery',
    reverseAnswerLabel: 'Exact Year / Era',
  },
  scientists: {
    id: 'scientists',
    shortLabel: 'Scientists',
    title: 'Scientists & Discoveries',
    subtitle: '',
    count: BIO_VAULT_PART_COUNTS.scientists,
    icon: <Award className="w-4 h-4" />,
    accentBar: 'bg-indigo-700 dark:bg-indigo-400',
    accentText: 'text-indigo-800 dark:text-indigo-300',
    accentSoft: 'bg-indigo-900/[0.06] dark:bg-indigo-500/[0.12]',
    accentBorder: 'border-indigo-700/25 dark:border-indigo-400/30',
    activeRing: 'ring-2 ring-indigo-600/70 dark:ring-indigo-400/70',
    promptLabel: 'Scientist(s)',
    answerLabel: 'Key Contribution & Discovery',
    reversePromptLabel: 'Discovery / Contribution',
    reverseAnswerLabel: 'Scientist(s)',
  },
  'shapes-sizes': {
    id: 'shapes-sizes',
    shortLabel: 'Shapes & Sizes',
    title: 'Shapes & Sizes',
    subtitle: '',
    count: BIO_VAULT_PART_COUNTS['shapes-sizes'],
    icon: <Target className="w-4 h-4" />,
    accentBar: 'bg-teal-700 dark:bg-teal-400',
    accentText: 'text-teal-800 dark:text-teal-300',
    accentSoft: 'bg-teal-900/[0.06] dark:bg-teal-500/[0.12]',
    accentBorder: 'border-teal-700/25 dark:border-teal-400/30',
    activeRing: 'ring-2 ring-teal-600/70 dark:ring-teal-400/70',
    promptLabel: 'Structure / Organism',
    answerLabel: 'NCERT Size / Shape',
    reversePromptLabel: 'Size / Shape Clue',
    reverseAnswerLabel: 'Structure / Organism',
  },
};

const PART_ORDER: BioVaultPart[] = ['examples', 'years', 'scientists', 'shapes-sizes'];

function loadProgress(): PersistedBioVaultState {
  if (typeof window === 'undefined') return { slotStatus: {} };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { slotStatus: {} };
    const parsed = JSON.parse(raw) as Partial<PersistedBioVaultState>;
    return {
      slotStatus:
        parsed.slotStatus && typeof parsed.slotStatus === 'object' ? parsed.slotStatus : {},
      lastEntryId: typeof parsed.lastEntryId === 'string' ? parsed.lastEntryId : undefined,
      soundMuted: Boolean(parsed.soundMuted),
    };
  } catch {
    return { slotStatus: {} };
  }
}

function saveProgress(state: PersistedBioVaultState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Highlights quantitative values, units, and years inside revealed text for instant visual scanning.
 */
function renderHighlightedBioText(text: string): React.ReactNode {
  const tokenRegex =
    /(~?\d[\d.,–\-]*(?:\s*[x×]\s*10\^[-+]?\d+)?\s*(?:µm|nm|mm|cm|m\b|metres?|feet|ft|g\/L|g\b|kg|Da|Daltons|kb|bp|million|billion|BYA|hrs?|hours?|min|yrs?|years?|%|litres?|times|nucleotides|bases|°C)?)/g;
  const parts = text.split(tokenRegex);
  if (parts.length <= 1) return text;
  return parts.map((segment, idx) => {
    if (idx % 2 === 1 && /\d/.test(segment)) {
      return (
        <span
          key={idx}
          className="font-mono font-semibold text-emerald-900 dark:text-emerald-200 bg-emerald-900/[0.06] dark:bg-emerald-400/[0.11] px-1 rounded-[3px] tabular-nums"
        >
          {segment}
        </span>
      );
    }
    return <React.Fragment key={idx}>{segment}</React.Fragment>;
  });
}

interface SpecimenCardProps {
  entry: BioVaultEntry;
  reverseMode: boolean;
  compact?: boolean;
  revealed: boolean;
  revealedSubFacts: Record<number, boolean>;
  hintLevel: 0 | 1 | 2;
  subFactHints: Record<number, boolean>;
  status?: SlotStatus;
  onCycleHint: (id: string) => void;
  onToggleSubFactHint: (id: string, factIdx: number) => void;
  onToggleRevealAll: (id: string, factCount: number) => void;
  onToggleSubFact: (id: string, factIdx: number, totalFacts: number) => void;
  onSetStatus: (id: string, next?: SlotStatus) => void;
}

const SpecimenCard: React.FC<SpecimenCardProps> = React.memo(
  ({
    entry,
    reverseMode,
    compact = false,
    revealed,
    revealedSubFacts,
    hintLevel,
    subFactHints,
    status,
    onCycleHint,
    onToggleSubFactHint,
    onToggleRevealAll,
    onToggleSubFact,
    onSetStatus,
  }) => {
    const theme = PART_THEMES[entry.part];
    const useGranularFacts = !reverseMode && Boolean(entry.facts && entry.facts.length >= 2);
    const totalFacts = useGranularFacts ? entry.facts!.length : 0;

    const revealedSubCount = useMemo(() => {
      if (!useGranularFacts) return 0;
      if (revealed) return totalFacts;
      let c = 0;
      for (let i = 0; i < totalFacts; i++) {
        if (revealedSubFacts[i]) c++;
      }
      return c;
    }, [useGranularFacts, revealed, totalFacts, revealedSubFacts]);

    const anyRevealed = revealed || revealedSubCount > 0;
    const allRevealed = useGranularFacts ? revealed || revealedSubCount === totalFacts : revealed;

    const questionFrame = useMemo(
      () => buildQuestionFrame(entry, reverseMode),
      [entry, reverseMode]
    );
    const cardHints = useMemo(() => buildCardHints(entry, reverseMode), [entry, reverseMode]);

    const backText = reverseMode ? entry.prompt : entry.answer;
    const backHeading = reverseMode ? theme.reverseAnswerLabel : theme.answerLabel;

    const isMonumentalYear = entry.part === 'years' && !reverseMode;
    const isMonumentalAnswerYear = entry.part === 'years' && reverseMode;

    return (
      <article
        className={`relative rounded-3xl border-2 border-b-[5px] overflow-hidden transition-colors duration-150 bg-white dark:bg-[#14151D] ${
          status === 'mastered'
            ? 'border-emerald-400/90 dark:border-emerald-600/80 border-b-emerald-600 dark:border-b-emerald-800'
            : status === 'revise'
            ? 'border-amber-400/90 dark:border-amber-600/80 border-b-amber-600 dark:border-b-amber-800'
            : 'border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950'
        }`}
      >
        {/* Top Colored Accent Strip */}
        <div className={`h-1.5 w-full ${theme.accentBar}`} />

        {/* Card Header Bar */}
        <div className="px-4 sm:px-5 pt-3.5 pb-2.5 border-b border-[#EAE7DC] dark:border-[#1D2824] flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 text-[11px] text-[#5B635E] dark:text-[#94A69E] flex-wrap">
            <span className="font-mono font-bold text-[#1A2420] dark:text-[#EAF1EE] tabular-nums">
              #{entry.order}
            </span>
            <span aria-hidden="true">·</span>
            <span className={`font-semibold inline-flex items-center gap-1 ${theme.accentText}`}>
              {theme.shortLabel}
              {entry.subpart ? (entry.subpart === 'sizes' ? ' · Size' : ' · Shape') : ''}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#3B4640] dark:text-[#B9C8C1]">
              {entry.chapterRef}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {status === 'mastered' && (
              <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                Mastered
              </span>
            )}
            {status === 'revise' && (
              <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-400 inline-flex items-center gap-1">
                <RotateCcw className="w-3 h-3" />
                Revise
              </span>
            )}
          </div>
        </div>

        {/* Question-Style Prompt Plate + Progressive Hint Box */}
        <div className={compact ? 'p-4 space-y-3.5' : 'p-4 sm:p-6 space-y-4'}>
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <p
                className={`text-[10px] font-mono font-bold uppercase tracking-[0.14em] ${theme.accentText}`}
              >
                {questionFrame.badge}
              </p>

              {/* Progressive 2-Step Hint Trigger (Hidden once full answer is unveiled) */}
              {!allRevealed && (
                <button
                  type="button"
                  onClick={() => onCycleHint(entry.id)}
                  className={`h-7 px-2.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
                    hintLevel > 0
                      ? 'border-amber-500/60 bg-amber-500/12 text-amber-800 dark:text-amber-300'
                      : 'border-[#DDD8CA] dark:border-[#273630] bg-white dark:bg-[#141E1B] text-[#515D57] dark:text-[#A4B6AE] hover:border-amber-500/60 hover:text-amber-800 dark:hover:text-amber-300'
                  }`}
                  title="Step through progressive clues before revealing the answer (Shortcut: H)"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>
                    {hintLevel === 0
                      ? 'Need a Hint?'
                      : hintLevel === 1
                      ? 'Hint 2: Blanks'
                      : 'Hide Hints'}
                  </span>
                </button>
              )}
            </div>

            <p className="text-xs sm:text-[13.5px] font-medium text-[#4D5A54] dark:text-[#9DB0A8]">
              {questionFrame.questionLead}
            </p>

            <h2
              className={
                isMonumentalYear
                  ? 'font-mono text-2xl sm:text-3xl font-extrabold tracking-tight text-amber-800 dark:text-amber-300 tabular-nums'
                  : reverseMode
                  ? 'rounded-xl border border-[#E5E1D6] dark:border-[#22302B] bg-white dark:bg-[#131C19] px-3.5 py-3 text-sm sm:text-[15px] leading-relaxed font-medium text-[#1A2420] dark:text-[#EEF3F0]'
                  : compact
                  ? 'text-base sm:text-lg font-bold tracking-tight text-[#14201B] dark:text-[#F2F6F4] leading-snug'
                  : 'text-xl sm:text-2xl font-bold tracking-tight text-[#14201B] dark:text-[#F2F6F4] leading-snug'
              }
            >
              {reverseMode ? (
                renderHighlightedBioText(questionFrame.focusText)
              ) : (
                <>
                  {questionFrame.focusText}
                  {questionFrame.questionTail ? (
                    <span className="text-[#8A948E] dark:text-[#63786F] font-semibold">
                      {questionFrame.questionTail}
                    </span>
                  ) : null}
                </>
              )}
            </h2>
          </div>

          {/* Progressive Hint Drawer (Level 1 Clue + Level 2 Blank-Fill) */}
          {hintLevel > 0 && !allRevealed && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16, ease: MOTION_EASE }}
              className="rounded-xl border border-amber-500/35 bg-amber-50/80 dark:bg-amber-500/[0.08] px-3.5 py-3 space-y-2"
            >
              <div className="flex items-start gap-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="min-w-0 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mr-1.5">
                    Hint 1 · Clue
                  </span>
                  <span>{cardHints.clueHint}</span>
                </div>
              </div>

              {hintLevel >= 2 && (
                <div className="pt-2 border-t border-amber-500/20 flex items-start gap-2">
                  <HelpCircle className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div className="min-w-0 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mr-1.5">
                      Hint 2 · Blanks
                    </span>
                    <span className="font-mono text-[11.5px] tracking-wide break-words">
                      {cardHints.blankHint}
                    </span>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* TAP-TO-REVEAL SPECIMEN AREA */}
          {useGranularFacts && entry.facts ? (
            /* GRANULAR SUB-FACT TAP-TO-REVEAL LEDGER (with per-row inline Hint!) */
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <p className="text-[11px] font-medium text-[#5B635E] dark:text-[#8FA29A] tabular-nums">
                  Answer each sub-question · {revealedSubCount}/{totalFacts} revealed
                </p>
                <button
                  type="button"
                  onClick={() => onToggleRevealAll(entry.id, totalFacts)}
                  className={`h-8 px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
                    allRevealed
                      ? 'border-[#DCD8CB] dark:border-[#26342F] bg-white dark:bg-[#151F1C] text-[#3B4640] dark:text-[#C8D6D0] hover:bg-[#F3F1E8] dark:hover:bg-[#1B2824]'
                      : `${theme.accentBorder} ${theme.accentSoft} ${theme.accentText} hover:brightness-95`
                  }`}
                >
                  {allRevealed ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Hide All</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>Reveal All ({totalFacts})</span>
                    </>
                  )}
                </button>
              </div>

              <div className="divide-y divide-[#EAE7DC] dark:divide-[#1D2824] rounded-xl border border-[#E4E0D4] dark:border-[#22302B] bg-white dark:bg-[#131C19] overflow-hidden">
                {entry.facts.map((fact, idx) => {
                  const isFactOpen = revealed || Boolean(revealedSubFacts[idx]);
                  const isRowHintOpen = Boolean(subFactHints[idx]);
                  return (
                    <div
                      key={idx}
                      className="p-2.5 sm:p-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3"
                    >
                      {fact.label && (
                        <div className="sm:w-[34%] shrink-0 flex items-center gap-2">
                          <span className="font-mono text-[10px] font-bold text-[#7A837E] dark:text-[#6E8279] tabular-nums w-4">
                            {idx + 1}.
                          </span>
                          <span className="text-xs sm:text-[13px] font-semibold text-[#1A2621] dark:text-[#E6EFEA]">
                            {fact.label}
                          </span>
                        </div>
                      )}

                      <div className="flex-1 min-w-0">
                        {!isFactOpen ? (
                          <div className="flex items-stretch gap-1.5">
                            <button
                              type="button"
                              onClick={() => onToggleSubFact(entry.id, idx, totalFacts)}
                              className="flex-1 min-h-[38px] px-3 py-1.5 rounded-lg border border-dashed border-[#CFCAB8] dark:border-[#2E4039] bg-[#F6F4EC] dark:bg-[#17221E] hover:border-emerald-600/60 dark:hover:border-emerald-400/60 hover:bg-emerald-900/[0.04] dark:hover:bg-emerald-400/[0.08] flex items-center justify-between gap-2 text-left group transition-all active:scale-[0.995] cursor-pointer"
                              aria-expanded={false}
                            >
                              {isRowHintOpen ? (
                                <span className="font-mono text-[11px] leading-snug text-amber-800 dark:text-amber-300">
                                  {buildSubFactHint(fact.value)}
                                </span>
                              ) : (
                                <span className="text-xs font-medium text-[#66706A] dark:text-[#8CA098] group-hover:text-emerald-800 dark:group-hover:text-emerald-300 transition-colors">
                                  {fact.label
                                    ? `What are the examples for ${fact.label}?`
                                    : `Tap to reveal answer #${idx + 1}`}
                                </span>
                              )}
                              <Eye className="w-3.5 h-3.5 text-[#7A847E] group-hover:text-emerald-700 dark:group-hover:text-emerald-300 shrink-0 transition-colors" />
                            </button>

                            <button
                              type="button"
                              onClick={() => onToggleSubFactHint(entry.id, idx)}
                              className={`px-2.5 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 shrink-0 transition-colors cursor-pointer ${
                                isRowHintOpen
                                  ? 'border-amber-500/60 bg-amber-500/15 text-amber-800 dark:text-amber-300'
                                  : 'border-[#DDD8CA] dark:border-[#293832] bg-white dark:bg-[#141E1B] text-[#66706A] dark:text-[#8CA098] hover:border-amber-500/60 hover:text-amber-800 dark:hover:text-amber-300'
                              }`}
                              title={isRowHintOpen ? 'Hide clue' : 'Show first-letter hint'}
                              aria-label={isRowHintOpen ? 'Hide row hint' : 'Show row hint'}
                            >
                              <HelpCircle className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">Hint</span>
                            </button>
                          </div>
                        ) : (
                          <motion.button
                            type="button"
                            initial={{ opacity: 0, y: 3 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.16, ease: MOTION_EASE }}
                            onClick={() => onToggleSubFact(entry.id, idx, totalFacts)}
                            className="w-full px-3 py-1.5 rounded-lg bg-emerald-900/[0.045] dark:bg-emerald-400/[0.08] border border-emerald-700/20 dark:border-emerald-400/25 text-left flex items-start justify-between gap-2 cursor-pointer hover:bg-emerald-900/[0.07] dark:hover:bg-emerald-400/[0.12] transition-colors"
                            aria-expanded={true}
                            title="Tap to hide again"
                          >
                            <span className="text-xs sm:text-[13.5px] leading-relaxed text-[#14201B] dark:text-[#EEF4F1]">
                              {renderHighlightedBioText(fact.value)}
                            </span>
                            <EyeOff className="w-3.5 h-3.5 text-[#7E8A84] shrink-0 mt-0.5 opacity-70" />
                          </motion.button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* SINGLE ARCHIVAL VEIL TAP-TO-REVEAL PANEL */
            <div>
              {!revealed ? (
                <button
                  type="button"
                  onClick={() => onToggleRevealAll(entry.id, 0)}
                  className="w-full min-h-[76px] px-4 py-4 rounded-xl border border-dashed border-[#CBC5B2] dark:border-[#2C3E37] bg-[#F5F2E8] dark:bg-[#151F1C] hover:border-emerald-700/60 dark:hover:border-emerald-400/60 hover:bg-[#EFECE0] dark:hover:bg-[#192622] flex items-center justify-between gap-3 text-left group transition-all active:scale-[0.995] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                  aria-expanded={false}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${theme.accentSoft} ${theme.accentBorder} ${theme.accentText}`}
                    >
                      {theme.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#16221D] dark:text-[#EDF3F0]">
                        Tap to Reveal Answer ({backHeading})
                      </p>
                      <p className="mt-0.5 text-xs text-[#646E68] dark:text-[#899C94]">
                        Think of the answer or use Hint above, then tap to check NCERT exact text
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 text-[#59645E] dark:text-[#9DB0A8] group-hover:text-emerald-800 dark:group-hover:text-emerald-300 transition-colors">
                    <Eye className="w-4 h-4" />
                    <span className="text-xs font-semibold hidden sm:inline">Reveal</span>
                  </div>
                </button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18, ease: MOTION_EASE }}
                  className="rounded-xl border border-[#DFDBD0] dark:border-[#25352F] bg-white dark:bg-[#141E1B] p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-mono uppercase tracking-[0.14em] font-semibold ${theme.accentText}`}
                    >
                      {backHeading}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleRevealAll(entry.id, 0)}
                      className="h-7 px-2 rounded-md text-[11px] font-medium text-[#646E68] dark:text-[#92A69E] hover:bg-[#F2EFE6] dark:hover:bg-[#1E2B27] inline-flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <EyeOff className="w-3 h-3" />
                      <span>Veil</span>
                    </button>
                  </div>

                  <div
                    className={
                      isMonumentalAnswerYear
                        ? 'font-mono text-2xl sm:text-3xl font-extrabold text-amber-800 dark:text-amber-300 tabular-nums'
                        : 'text-sm sm:text-[15.5px] leading-relaxed text-[#14201B] dark:text-[#EFF4F1] font-medium'
                    }
                  >
                    {isMonumentalAnswerYear ? backText : renderHighlightedBioText(backText)}
                  </div>
                </motion.div>
              )}
            </div>
          )}

          {/* Mastery Footer (visible once revealed or any sub-fact peeked) */}
          {anyRevealed && (
            <div className="pt-1 flex items-center justify-end gap-2 flex-wrap">
              <button
                type="button"
                onClick={() =>
                  onSetStatus(entry.id, status === 'revise' ? undefined : 'revise')
                }
                className={`h-9 px-3.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 border border-b-4 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer ${
                  status === 'revise'
                    ? 'border-amber-600 border-b-amber-700 bg-amber-400 text-zinc-950'
                    : 'border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:border-amber-400'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Revise Again</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onSetStatus(entry.id, status === 'mastered' ? undefined : 'mastered')
                }
                className={`h-9 px-4 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 border border-b-4 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer ${
                  status === 'mastered'
                    ? 'border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white'
                    : 'border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:border-emerald-500'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                <span>Got It</span>
              </button>
            </div>
          )}
        </div>
      </article>
    );
  }
);

interface BioVaultViewProps {
  onNotify?: (message: string) => void;
}

export const BioVaultView: React.FC<BioVaultViewProps> = ({ onNotify }) => {
  const [persisted, setPersisted] = useState<PersistedBioVaultState>(() => loadProgress());
  const [partFilter, setPartFilter] = useState<'all' | BioVaultPart>('all');
  const [subpartFilter, setSubpartFilter] = useState<'all' | BioVaultSubpart>('all');
  const [classFilter, setClassFilter] = useState<ClassFilter>('all');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [reverseMode, setReverseMode] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('focus');
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);

  const [focusIndex, setFocusIndex] = useState(0);
  const [listPage, setListPage] = useState(0);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [subFactReveals, setSubFactReveals] = useState<Record<string, Record<number, boolean>>>(
    {}
  );
  const [hintLevelByCard, setHintLevelByCard] = useState<Record<string, 0 | 1 | 2>>({});
  const [subFactHints, setSubFactHints] = useState<Record<string, Record<number, boolean>>>({});
  const [jumpInput, setJumpInput] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const didMountSaveRef = useRef(false);
  useEffect(() => {
    if (!didMountSaveRef.current) {
      didMountSaveRef.current = true;
      return;
    }
    const timer = window.setTimeout(() => {
      saveProgress(persisted);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [persisted]);

  // Clear subpart filter when leaving Shapes & Sizes
  useEffect(() => {
    if (partFilter !== 'shapes-sizes') {
      setSubpartFilter('all');
    }
  }, [partFilter]);

  const stats = useMemo(() => {
    let mastered = 0;
    let revise = 0;
    const perPartMastered: Record<BioVaultPart, number> = {
      examples: 0,
      years: 0,
      scientists: 0,
      'shapes-sizes': 0,
    };

    for (const entry of BIO_VAULT_ENTRIES) {
      const st = persisted.slotStatus[entry.id];
      if (st === 'mastered') {
        mastered++;
        perPartMastered[entry.part]++;
      } else if (st === 'revise') {
        revise++;
      }
    }

    const total = BIO_VAULT_ENTRIES.length;
    const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;
    return { total, mastered, revise, remaining: total - mastered, pct, perPartMastered };
  }, [persisted.slotStatus]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = BIO_VAULT_ENTRIES.filter((entry) => {
      if (partFilter !== 'all' && entry.part !== partFilter) return false;
      if (partFilter === 'shapes-sizes' && subpartFilter !== 'all' && entry.subpart !== subpartFilter) {
        return false;
      }
      if (classFilter !== 'all' && entry.classLevel !== 'both' && entry.classLevel !== classFilter) {
        return false;
      }

      const st = persisted.slotStatus[entry.id];
      if (statusFilter === 'mastered' && st !== 'mastered') return false;
      if (statusFilter === 'revise' && st !== 'revise') return false;
      if (statusFilter === 'unmastered' && st === 'mastered') return false;

      if (q) {
        const hay = `${entry.order} #${entry.order} ${entry.prompt} ${entry.answer} ${entry.chapterRef} ${entry.part}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (shuffledOrder) {
      const rank = new Map<string, number>();
      shuffledOrder.forEach((id, idx) => rank.set(id, idx));
      list = [...list].sort((a, b) => (rank.get(a.id) ?? 0) - (rank.get(b.id) ?? 0));
    }

    return list;
  }, [
    partFilter,
    subpartFilter,
    classFilter,
    statusFilter,
    searchQuery,
    persisted.slotStatus,
    shuffledOrder,
  ]);

  // Restore last viewed entry once on initial mount
  const initializedRef = useRef(false);
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    if (persisted.lastEntryId) {
      const idx = filteredEntries.findIndex((e) => e.id === persisted.lastEntryId);
      if (idx >= 0) setFocusIndex(idx);
    }
  }, [filteredEntries, persisted.lastEntryId]);

  const skipNextPageResetRef = useRef(false);
  useEffect(() => {
    setFocusIndex((prev) =>
      filteredEntries.length === 0 ? 0 : Math.min(prev, filteredEntries.length - 1)
    );
    if (skipNextPageResetRef.current) {
      skipNextPageResetRef.current = false;
      return;
    }
    setListPage(0);
  }, [filteredEntries.length, partFilter, subpartFilter, classFilter, statusFilter, searchQuery]);

  const currentFocusEntry = filteredEntries[focusIndex] ?? null;

  useEffect(() => {
    if (!currentFocusEntry) return;
    setPersisted((prev) =>
      prev.lastEntryId === currentFocusEntry.id
        ? prev
        : { ...prev, lastEntryId: currentFocusEntry.id }
    );
  }, [currentFocusEntry?.id]);

  const totalListPages = Math.max(1, Math.ceil(filteredEntries.length / PAGE_SIZE));
  const pagedEntries = useMemo(() => {
    const start = listPage * PAGE_SIZE;
    return filteredEntries.slice(start, start + PAGE_SIZE);
  }, [filteredEntries, listPage]);

  const soundMuted = Boolean(persisted.soundMuted);

  const handleToggleRevealAll = useCallback(
    (id: string, factCount: number) => {
      playTapSfx(soundMuted);
      setRevealedIds((prev) => {
        const nextOpen = !prev[id];
        if (factCount > 0) {
          setSubFactReveals((subPrev) => {
            const nextSub = { ...subPrev };
            if (!nextOpen) {
              delete nextSub[id];
            } else {
              const map: Record<number, boolean> = {};
              for (let i = 0; i < factCount; i++) map[i] = true;
              nextSub[id] = map;
            }
            return nextSub;
          });
        }
        return { ...prev, [id]: nextOpen };
      });
    },
    [soundMuted]
  );

  const handleToggleSubFact = useCallback(
    (id: string, factIdx: number, totalFacts: number) => {
      playTapSfx(soundMuted);
      setRevealedIds((prevFull) => {
        const wasFull = Boolean(prevFull[id]);
        setSubFactReveals((prevSub) => {
          const cur: Record<number, boolean> = wasFull
            ? Object.fromEntries(Array.from({ length: totalFacts }, (_, i) => [i, true]))
            : { ...(prevSub[id] ?? {}) };
          cur[factIdx] = !cur[factIdx];
          return { ...prevSub, [id]: cur };
        });

        if (wasFull) {
          return { ...prevFull, [id]: false };
        }
        return prevFull;
      });
    },
    [soundMuted]
  );

  const handleSetStatus = useCallback(
    (id: string, next?: SlotStatus) => {
      const prevStatus = persisted.slotStatus[id];
      if (next === 'mastered' && prevStatus !== 'mastered') {
        playCorrectSfx(soundMuted, 1);
      } else {
        playTapSfx(soundMuted);
      }
      setPersisted((prev) => {
        const nextMap = { ...prev.slotStatus };
        if (!next) delete nextMap[id];
        else nextMap[id] = next;
        return { ...prev, slotStatus: nextMap };
      });
    },
    [persisted.slotStatus, soundMuted]
  );

  const handleShuffle = useCallback(() => {
    if (shuffledOrder) {
      setShuffledOrder(null);
      setFocusIndex(0);
      setListPage(0);
      onNotify?.('Restored original compendium order.');
      return;
    }
    const ids = BIO_VAULT_ENTRIES.map((e) => e.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
    setFocusIndex(0);
    setListPage(0);
    onNotify?.('Shuffled all 243 NCERT Bio Vault entries.');
  }, [shuffledOrder, onNotify]);

  const handleCycleHint = useCallback((id: string) => {
    setHintLevelByCard((prev) => {
      const cur = prev[id] ?? 0;
      const next = cur === 0 ? 1 : cur === 1 ? 2 : 0;
      return { ...prev, [id]: next };
    });
  }, []);

  const handleToggleSubFactHint = useCallback((id: string, factIdx: number) => {
    setSubFactHints((prev) => {
      const cur = prev[id] ?? {};
      return {
        ...prev,
        [id]: { ...cur, [factIdx]: !cur[factIdx] },
      };
    });
  }, []);

  const handleFlipDirection = useCallback(() => {
    setReverseMode((prev) => {
      const next = !prev;
      onNotify?.(
        next
          ? 'Reverse Quiz ON — Guess the Year, Scientist, or Topic from clues.'
          : 'Standard Recall ON — Question to NCERT answer.'
      );
      return next;
    });
    setRevealedIds({});
    setSubFactReveals({});
    setHintLevelByCard({});
    setSubFactHints({});
  }, [onNotify]);

  const handleJump = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const num = parseInt(jumpInput.trim(), 10);
      if (!Number.isFinite(num) || num < 1 || num > BIO_VAULT_ENTRIES.length) {
        onNotify?.(`Enter an entry number between 1 and ${BIO_VAULT_ENTRIES.length}.`);
        return;
      }

      let idx = filteredEntries.findIndex((entry) => entry.order === num);
      if (idx === -1) {
        skipNextPageResetRef.current = true;
        setPartFilter('all');
        setSubpartFilter('all');
        setClassFilter('all');
        setStatusFilter('all');
        setSearchQuery('');
        setShuffledOrder(null);
        idx = BIO_VAULT_ENTRIES.findIndex((entry) => entry.order === num);
      }

      if (idx >= 0) {
        if (viewMode === 'focus') setFocusIndex(idx);
        else setListPage(Math.floor(idx / PAGE_SIZE));
        setJumpInput('');
      }
    },
    [jumpInput, filteredEntries, viewMode, onNotify]
  );

  const handleResetProgress = useCallback(() => {
    setPersisted({ slotStatus: {} });
    setRevealedIds({});
    setSubFactReveals({});
    setHintLevelByCard({});
    setSubFactHints({});
    setConfirmReset(false);
    onNotify?.('Bio Vault mastery progress cleared.');
  }, [onNotify]);

  const pageTargets =
    viewMode === 'focus'
      ? currentFocusEntry
        ? [currentFocusEntry]
        : []
      : pagedEntries;
  const isPageAllRevealed =
    pageTargets.length > 0 && pageTargets.every((e) => Boolean(revealedIds[e.id]));

  const handleToggleRevealPage = useCallback(() => {
    const nextOpen = !isPageAllRevealed;
    setRevealedIds((prev) => {
      const next = { ...prev };
      for (const e of pageTargets) next[e.id] = nextOpen;
      return next;
    });
    if (!nextOpen) {
      setSubFactReveals((prev) => {
        const next = { ...prev };
        for (const e of pageTargets) delete next[e.id];
        return next;
      });
    }
  }, [isPageAllRevealed, pageTargets]);

  // Keyboard shortcuts in Focus Folio mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== 'focus' || !currentFocusEntry) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setFocusIndex((i) => Math.min(filteredEntries.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setFocusIndex((i) => Math.max(0, i - 1));
      } else if (e.key === ' ') {
        e.preventDefault();
        const factCount =
          !reverseMode && currentFocusEntry.facts ? currentFocusEntry.facts.length : 0;
        handleToggleRevealAll(currentFocusEntry.id, factCount);
      } else if (e.key.toLowerCase() === 'h' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        handleCycleHint(currentFocusEntry.id);
      } else if (e.key.toLowerCase() === 'r' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        handleFlipDirection();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    viewMode,
    currentFocusEntry,
    filteredEntries.length,
    reverseMode,
    handleToggleRevealAll,
    handleCycleHint,
    handleFlipDirection,
  ]);

  return (
    <>
    <div className="kyn-reading-surface kyn-reading-scale-content max-w-5xl mx-auto pb-20 space-y-5">
      {/* Duolingo-Style Header */}
      <section className="rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] overflow-hidden">
        <div className="p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 border-2 border-emerald-400 border-b-4 border-b-emerald-700 flex items-center justify-center text-white shrink-0">
                <BookOpenCheck className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-zinc-950 dark:text-zinc-50 leading-none truncate">
                  Bio Vault
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 self-start shrink-0 flex-wrap">
              <button
                type="button"
                onClick={() =>
                  setPersisted((prev) => ({ ...prev, soundMuted: !prev.soundMuted }))
                }
                aria-label={soundMuted ? 'Unmute sounds' : 'Mute sounds'}
                className="w-9 h-9 rounded-xl border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-300 transition-colors cursor-pointer shrink-0"
              >
                {soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <a
                href={BIO_VAULT_PDF_URL}
                download="NCERT_Biology_Master_Revision_Compendium.pdf"
                className="h-9 px-3 rounded-xl border border-b-4 border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 bg-white dark:bg-zinc-900 text-xs font-extrabold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 inline-flex items-center gap-1.5 active:translate-y-0.5 active:border-b-2 transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </a>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="h-9 px-3 rounded-xl border border-b-4 border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 bg-white dark:bg-zinc-900 text-xs font-extrabold text-zinc-600 dark:text-zinc-300 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-300 dark:hover:border-rose-800 inline-flex items-center gap-1.5 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              ) : (
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleResetProgress}
                    className="h-9 px-3 rounded-xl bg-rose-500 hover:bg-rose-400 border-b-4 border-rose-700 text-white text-xs font-extrabold cursor-pointer"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="h-9 px-2.5 rounded-xl border-2 border-zinc-200 dark:border-zinc-700 text-xs font-bold text-zinc-600 dark:text-zinc-300 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* 4-Part Chunky Tactile Index Tiles */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {PART_ORDER.map((partId) => {
              const t = PART_THEMES[partId];
              const isSelected = partFilter === partId;
              const masteredInPart = stats.perPartMastered[partId];
              const partPct = t.count > 0 ? Math.round((masteredInPart / t.count) * 100) : 0;

              return (
                <button
                  key={partId}
                  type="button"
                  onClick={() => {
                    playTapSfx(soundMuted);
                    setPartFilter(isSelected ? 'all' : partId);
                  }}
                  className={`text-left rounded-2xl p-3 border-2 border-b-4 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer bg-white dark:bg-[#191B25] ${
                    isSelected
                      ? `${t.accentBorder} ${t.activeRing} border-b-emerald-600 dark:border-b-emerald-500`
                      : 'border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center ${t.accentSoft} ${t.accentText}`}
                    >
                      {t.icon}
                    </span>
                    <span className="font-mono text-lg font-extrabold text-zinc-950 dark:text-zinc-50 tabular-nums">
                      {t.count}
                    </span>
                  </div>
                  <p className="mt-2 text-xs sm:text-[13px] font-extrabold text-zinc-900 dark:text-zinc-100 truncate">
                    {t.title}
                  </p>
                  <div className="mt-2.5 flex items-center gap-2">
                    <div className="flex-1 h-2 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${t.accentBar}`}
                        style={{ width: `${partPct}%` }}
                      />
                    </div>
                    <span className="font-mono text-[10.5px] font-extrabold text-zinc-500 dark:text-zinc-400 tabular-nums">
                      {masteredInPart}/{t.count}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Overall Mastery Progress Strip */}
          <div className="pt-3 border-t-2 border-zinc-100 dark:border-zinc-800/80">
            <div className="flex items-center justify-between text-xs mb-1.5 gap-2 flex-wrap">
              <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400 font-semibold tabular-nums flex-wrap">
                <span>
                  <strong className="font-mono text-emerald-600 dark:text-emerald-400">
                    {stats.mastered}
                  </strong>{' '}
                  Mastered
                </span>
                <span className="text-zinc-300 dark:text-zinc-700">|</span>
                <span>
                  <strong className="font-mono text-amber-600 dark:text-amber-400">
                    {stats.revise}
                  </strong>{' '}
                  Revise
                </span>
                <span className="text-zinc-300 dark:text-zinc-700">|</span>
                <span>
                  <strong className="font-mono">{stats.remaining}</strong> Remaining
                </span>
              </div>
              <span className="font-mono font-extrabold text-zinc-900 dark:text-zinc-100 tabular-nums">
                {stats.pct}% Complete
              </span>
            </div>
            <div className="h-3.5 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden p-0.5">
              <div
                className="relative h-full rounded-full bg-emerald-500 transition-all duration-300 overflow-hidden"
                style={{ width: `${stats.pct}%` }}
              >
                <div className="h-1 w-full rounded-full bg-white/30 mt-0.5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Study Mode Controls */}
      <section className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Class Filter */}
          <div className="inline-flex rounded-xl border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 p-0.5">
            {(
              [
                { id: 'all', label: 'All Classes' },
                { id: 11, label: 'Class XI' },
                { id: 12, label: 'Class XII' },
              ] as const
            ).map((opt) => (
              <button
                key={String(opt.id)}
                type="button"
                onClick={() => setClassFilter(opt.id)}
                className={`h-8 px-3 rounded-lg text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                  classFilter === opt.id
                    ? 'bg-emerald-500 text-white shadow-2xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Subpart Toggle when Shapes & Sizes is selected */}
          {partFilter === 'shapes-sizes' && (
            <div className="inline-flex rounded-xl border-2 border-teal-300 dark:border-teal-700/70 bg-teal-50 dark:bg-teal-950/35 p-0.5">
              {(
                [
                  { id: 'all', label: 'All (45)' },
                  { id: 'sizes', label: 'Sizes (29)' },
                  { id: 'shapes', label: 'Shapes (16)' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSubpartFilter(opt.id)}
                  className={`h-8 px-2.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                    subpartFilter === opt.id
                      ? 'bg-teal-500 text-white'
                      : 'text-teal-800 dark:text-teal-300 hover:bg-teal-500/10'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          {/* Bidirectional Reverse Quiz Toggle */}
          <button
            type="button"
            onClick={handleFlipDirection}
            className={`h-9 px-3 rounded-xl border border-b-4 active:translate-y-0.5 active:border-b-2 text-xs font-extrabold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
              reverseMode
                ? 'border-amber-600 border-b-amber-700 bg-amber-400 text-zinc-950'
                : 'border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:border-amber-400'
            }`}
            title="Swap front prompt and hidden answer (Shortcut: R)"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{reverseMode ? 'Reverse Quiz: ON' : 'Reverse Quiz'}</span>
          </button>

          {/* Focus Card vs Ledger List Mode */}
          <div className="inline-flex rounded-xl border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 p-0.5 ml-auto">
            <button
              type="button"
              onClick={() => setViewMode('focus')}
              className={`h-8 px-3 rounded-lg text-xs font-extrabold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'focus'
                  ? 'bg-emerald-500 text-white shadow-2xs'
                  : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Focus Card</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('ledger')}
              className={`h-8 px-3 rounded-lg text-xs font-extrabold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'ledger'
                  ? 'bg-emerald-500 text-white shadow-2xs'
                  : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>Ledger List</span>
            </button>
          </div>
        </div>

        {/* Row 2: Search, Status Filter, Shuffle, Quick Jump */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[190px]">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search year (1953), scientist (Mendel, Calvin), shape, example..."
              className="w-full h-9 pl-8 pr-8 rounded-xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-semibold text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-800 dark:hover:text-white cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="inline-flex rounded-xl border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 p-0.5">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'unmastered', label: 'Pending' },
                { id: 'revise', label: 'Revise' },
                { id: 'mastered', label: 'Mastered' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStatusFilter(opt.id)}
                className={`h-8 px-2.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                  statusFilter === opt.id
                    ? 'bg-emerald-500 text-white shadow-2xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleShuffle}
            className={`h-9 px-3 rounded-xl border border-b-4 active:translate-y-0.5 active:border-b-2 text-xs font-extrabold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
              shuffledOrder
                ? 'border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white'
                : 'border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800'
            }`}
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>{shuffledOrder ? 'Shuffled' : 'Shuffle'}</span>
          </button>

          <form onSubmit={handleJump} className="inline-flex items-center gap-1.5">
            <input
              type="number"
              min={1}
              max={BIO_VAULT_ENTRIES.length}
              value={jumpInput}
              onChange={(e) => setJumpInput(e.target.value)}
              placeholder="#1–243"
              className="w-20 h-9 px-2.5 rounded-xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-mono font-bold tabular-nums text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
            <button
              type="submit"
              className="h-9 px-3 rounded-xl border border-b-4 border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-xs font-extrabold text-zinc-700 dark:text-zinc-200 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer"
            >
              Go
            </button>
          </form>

          {viewMode === 'ledger' && filteredEntries.length > 0 && (
            <button
              type="button"
              onClick={handleToggleRevealPage}
              className="h-9 px-3 rounded-xl border border-b-4 border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-xs font-extrabold text-zinc-700 dark:text-zinc-200 inline-flex items-center gap-1.5 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer"
            >
              {isPageAllRevealed ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Veil Page</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>Reveal Page</span>
                </>
              )}
            </button>
          )}
        </div>
      </section>

      {/* Main Content Area */}
      {filteredEntries.length === 0 ? (
        <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-10 text-center space-y-4">
          <p className="text-sm font-black text-zinc-800 dark:text-zinc-100">
            No entries match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              playTapSfx(soundMuted);
              setPartFilter('all');
              setSubpartFilter('all');
              setClassFilter('all');
              setStatusFilter('all');
              setSearchQuery('');
            }}
            className="h-10 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-400 border border-emerald-600 border-b-4 border-b-emerald-700 active:translate-y-0.5 active:border-b-2 text-white text-xs font-extrabold transition-all cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      ) : viewMode === 'focus' && currentFocusEntry ? (
        /* FOCUS FOLIO MODE */
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap px-1">
            <div className="flex items-center gap-2 text-xs text-[#59645E] dark:text-[#94A69E] tabular-nums">
              <span className="font-mono font-bold text-[#14201B] dark:text-[#EFF4F1]">
                {focusIndex + 1} / {filteredEntries.length}
              </span>
              <span aria-hidden="true">·</span>
              <span className="hidden sm:inline">
                <kbd className="px-1.5 py-0.5 rounded bg-[#EAE6DA] dark:bg-[#1C2824] font-mono text-[10px]">
                  Space
                </kbd>{' '}
                reveal ·{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-[#EAE6DA] dark:bg-[#1C2824] font-mono text-[10px]">
                  H
                </kbd>{' '}
                hint ·{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-[#EAE6DA] dark:bg-[#1C2824] font-mono text-[10px]">
                  R
                </kbd>{' '}
                reverse ·{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-[#EAE6DA] dark:bg-[#1C2824] font-mono text-[10px]">
                  ←
                </kbd>{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-[#EAE6DA] dark:bg-[#1C2824] font-mono text-[10px]">
                  →
                </kbd>{' '}
                switch
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={focusIndex <= 0}
                onClick={() => setFocusIndex((i) => Math.max(0, i - 1))}
                className="h-9 px-3.5 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 bg-white dark:bg-zinc-900 text-xs font-extrabold text-zinc-700 dark:text-zinc-200 disabled:opacity-40 inline-flex items-center gap-1.5 active:translate-y-[1px] transition-all cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                disabled={focusIndex >= filteredEntries.length - 1}
                onClick={() => setFocusIndex((i) => Math.min(filteredEntries.length - 1, i + 1))}
                className="h-9 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 border-2 border-emerald-600 border-b-[3px] border-b-emerald-700 text-white text-xs font-extrabold disabled:opacity-40 inline-flex items-center gap-1.5 active:translate-y-[1px] transition-all cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <SpecimenCard
            entry={currentFocusEntry}
            reverseMode={reverseMode}
            revealed={Boolean(revealedIds[currentFocusEntry.id])}
            revealedSubFacts={subFactReveals[currentFocusEntry.id] ?? {}}
            hintLevel={hintLevelByCard[currentFocusEntry.id] ?? 0}
            subFactHints={subFactHints[currentFocusEntry.id] ?? {}}
            status={persisted.slotStatus[currentFocusEntry.id]}
            onCycleHint={handleCycleHint}
            onToggleSubFactHint={handleToggleSubFactHint}
            onToggleRevealAll={handleToggleRevealAll}
            onToggleSubFact={handleToggleSubFact}
            onSetStatus={handleSetStatus}
          />

          {/* Easy thumb-zone sticky Prev / Next bar */}
          <div className="sticky bottom-3 z-20 flex items-center justify-between gap-2.5 p-2 rounded-2xl border-2 border-zinc-200 dark:border-zinc-700/90 bg-white/95 dark:bg-[#14151D]/95 backdrop-blur-sm shadow-lg">
            <button
              type="button"
              disabled={focusIndex <= 0}
              onClick={() => {
                playTapSfx(soundMuted);
                setFocusIndex((i) => Math.max(0, i - 1));
              }}
              className="flex-1 sm:flex-none sm:min-w-[136px] h-10 px-4 rounded-xl border border-b-4 border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs sm:text-sm font-extrabold text-zinc-800 dark:text-zinc-100 disabled:opacity-40 inline-flex items-center justify-center gap-1.5 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev</span>
            </button>

            <span className="font-mono text-xs font-extrabold text-zinc-500 dark:text-zinc-400 tabular-nums shrink-0 px-2">
              {focusIndex + 1} / {filteredEntries.length}
            </span>

            <button
              type="button"
              disabled={focusIndex >= filteredEntries.length - 1}
              onClick={() => {
                playTapSfx(soundMuted);
                setFocusIndex((i) => Math.min(filteredEntries.length - 1, i + 1));
              }}
              className="flex-1 sm:flex-none sm:min-w-[136px] h-10 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 border border-emerald-600 border-b-4 border-b-emerald-700 text-white text-xs sm:text-sm font-extrabold disabled:opacity-40 inline-flex items-center justify-center gap-1.5 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* COMPENDIUM LEDGER LIST MODE */
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-[#59645E] dark:text-[#94A69E] px-1 tabular-nums">
            <span>
              Showing {listPage * PAGE_SIZE + 1}–
              {Math.min((listPage + 1) * PAGE_SIZE, filteredEntries.length)} of{' '}
              {filteredEntries.length} entries
            </span>
            <span>
              Page {listPage + 1} of {totalListPages}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3.5">
            {pagedEntries.map((entry) => (
              <SpecimenCard
                key={entry.id}
                entry={entry}
                reverseMode={reverseMode}
                compact
                revealed={Boolean(revealedIds[entry.id])}
                revealedSubFacts={subFactReveals[entry.id] ?? {}}
                hintLevel={hintLevelByCard[entry.id] ?? 0}
                subFactHints={subFactHints[entry.id] ?? {}}
                status={persisted.slotStatus[entry.id]}
                onCycleHint={handleCycleHint}
                onToggleSubFactHint={handleToggleSubFactHint}
                onToggleRevealAll={handleToggleRevealAll}
                onToggleSubFact={handleToggleSubFact}
                onSetStatus={handleSetStatus}
              />
            ))}
          </div>

          {totalListPages > 1 && (
            <div className="flex items-center justify-between gap-2 pt-2">
              <button
                type="button"
                disabled={listPage <= 0}
                onClick={() => {
                  setListPage((p) => Math.max(0, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="h-10 px-4 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-900 bg-white dark:bg-[#14151D] text-xs font-extrabold text-zinc-700 dark:text-zinc-200 disabled:opacity-40 inline-flex items-center gap-1.5 active:translate-y-[1px] transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev Page</span>
              </button>
              <span className="font-mono text-xs font-extrabold text-zinc-500 dark:text-zinc-400 tabular-nums">
                {listPage + 1} / {totalListPages}
              </span>
              <button
                type="button"
                disabled={listPage >= totalListPages - 1}
                onClick={() => {
                  setListPage((p) => Math.min(totalListPages - 1, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="h-10 px-4 rounded-xl border-2 border-b-[3px] border-emerald-600 border-b-emerald-700 bg-emerald-500 text-xs font-extrabold text-white disabled:opacity-40 inline-flex items-center gap-1.5 active:translate-y-[1px] transition-all cursor-pointer"
              >
                <span>Next Page</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
    <ReadingFocusBar accent="emerald" />
    </>
  );
};

export default BioVaultView;
