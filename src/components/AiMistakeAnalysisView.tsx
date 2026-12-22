import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  FileText,
  History,
  Loader2,
  RefreshCw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { CHAPTER_BY_ID, QUESTION_BY_ID } from '../data';
import { auth } from '../firebase';
import { CuteCatSignInPrompt } from './CuteCatSignInPrompt';
import {
  AiMistakeChapterSection,
  AiMistakeNote,
  AiMistakeSubjectScope,
  MistakeEntry,
  Question,
  SUBJECT_LABELS,
  UserProgressState,
} from '../types/ncert';
import {
  NATIVE_AUTH_PROXY_HINT,
  isNativeApp,
  postApiJson,
} from '../utils/apiUrl';
import { RecordAiUsageLogInput } from '../utils/cloudSync';
import {
  generateMistakeNotePdf,
  splitKeyValuePoint,
  splitMistakeFactForTable,
} from '../utils/mistakeNotePdfGenerator';
import { getMistakeFingerprint } from '../utils/storage';
import { useBackButtonLayer } from '../utils/backNavigation';
import {
  MOTION_EASE,
  MistakeFreeSparkles,
  NcertPageScanBar,
} from './MotionPrimitives';
import { AiMarkdownText } from './TextbookText';

interface AiMistakeAnalysisViewProps {
  progress: UserProgressState;
  overrideVersion?: number;
  onSaveGeneratedNote: (note: AiMistakeNote) => void;
  onMarkNoteAction: (noteId: string, action: 'viewed' | 'downloaded') => void;
  onDeleteNote: (noteId: string) => void;
  onRecordApiUsage?: (usage: RecordAiUsageLogInput) => void;
  onBrowseChapters: () => void;
  onNotify: (msg: string) => void;
}

interface UnanalyzedMistakeItem {
  questionId: string;
  question: Question;
  entry: MistakeEntry;
  fingerprint: string;
  subjectKey: 'zoology' | 'botany' | 'chemistry' | 'physics';
  subjectLabel: 'Zoology' | 'Botany' | 'Chemistry' | 'Physics';
  chapterTitle: string;
  chapterCode: string;
  classLevel: string;
  wrongCount: number;
  selectedOption: string;
  correctOption: string;
  sortTime: string;
}

const MAX_MISTAKES_PER_BATCH = 45;

const SCOPE_OPTIONS: { id: AiMistakeSubjectScope; label: string }[] = [
  { id: 'all', label: 'All Subjects' },
  { id: 'zoology', label: 'Zoology' },
  { id: 'botany', label: 'Botany' },
  { id: 'chemistry', label: 'Chemistry' },
  { id: 'physics', label: 'Physics' },
];

function formatNoteDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return 'Recent';
  }
}

function formatScopeLabel(scope: AiMistakeSubjectScope): string {
  if (scope === 'zoology') return 'Zoology';
  if (scope === 'botany') return 'Botany';
  if (scope === 'chemistry') return 'Chemistry';
  if (scope === 'physics') return 'Physics';
  return 'All Subjects';
}

function buildPlainTextNote(note: AiMistakeNote): string {
  const lines: string[] = [
    note.title,
    `Know Your NCERT · ${formatScopeLabel(note.subjectScope)} · ${note.mistakeCount} Mistakes Analyzed · ${formatNoteDate(note.generatedAtIso)}`,
    '',
    'REVISION FOCUS BRIEF',
    note.executiveSummary,
    '',
  ];

  note.chapterSections.forEach((sec, idx) => {
    lines.push(`${idx + 1}. ${sec.chapter} (${sec.subject})`);
    lines.push('Corrected NCERT Facts Table:');
    sec.correctedFacts.forEach((fact, fIdx) => {
      const row = splitMistakeFactForTable(fact);
      const ref = row.ncertRef ? ` [${row.ncertRef}]` : '';
      lines.push(`  ${fIdx + 1}. ${row.concept} — ${row.statement}${ref}`);
    });
    if (sec.extraNcertPoints.length > 0) {
      lines.push('High-Yield Rapid-Fire NCERT Pointers:');
      sec.extraNcertPoints.forEach((pt) => {
        lines.push(`  - ${pt}`);
      });
    }
    if (sec.trapAlert) {
      lines.push(`NEET Trap Alert: ${sec.trapAlert}`);
    }
    lines.push('');
  });

  return lines.join('\n').trim();
}

const READER_SUBJECT_STYLES: Record<
  'Zoology' | 'Botany' | 'Chemistry' | 'Physics',
  {
    headerBg: string;
    numBadge: string;
    subjectPill: string;
    tableHead: string;
    conceptText: string;
    zebraRow: string;
    borderTone: string;
  }
> = {
  Zoology: {
    headerBg: 'bg-rose-600 dark:bg-rose-900/80 text-white',
    numBadge: 'bg-white/95 text-rose-700',
    subjectPill: 'bg-rose-100 text-rose-800 dark:bg-rose-500/25 dark:text-rose-200',
    tableHead: 'bg-rose-600/95 dark:bg-rose-950/90 text-white',
    conceptText: 'text-rose-900 dark:text-rose-300',
    zebraRow: 'bg-rose-50/45 dark:bg-rose-950/20',
    borderTone: 'border-rose-200/80 dark:border-rose-500/25',
  },
  Botany: {
    headerBg: 'bg-emerald-700 dark:bg-emerald-900/80 text-white',
    numBadge: 'bg-white/95 text-emerald-700',
    subjectPill: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-200',
    tableHead: 'bg-emerald-600/95 dark:bg-emerald-950/90 text-white',
    conceptText: 'text-emerald-900 dark:text-emerald-300',
    zebraRow: 'bg-emerald-50/45 dark:bg-emerald-950/20',
    borderTone: 'border-emerald-200/80 dark:border-emerald-500/25',
  },
  Chemistry: {
    headerBg: 'bg-sky-600 dark:bg-sky-900/80 text-white',
    numBadge: 'bg-white/95 text-sky-700',
    subjectPill: 'bg-sky-100 text-sky-800 dark:bg-sky-500/25 dark:text-sky-200',
    tableHead: 'bg-sky-600/95 dark:bg-sky-950/90 text-white',
    conceptText: 'text-sky-900 dark:text-sky-300',
    zebraRow: 'bg-sky-50/45 dark:bg-sky-950/20',
    borderTone: 'border-sky-200/80 dark:border-sky-500/25',
  },
  Physics: {
    headerBg: 'bg-indigo-700 dark:bg-indigo-900/80 text-white',
    numBadge: 'bg-white/95 text-indigo-700',
    subjectPill: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-500/25 dark:text-indigo-200',
    tableHead: 'bg-indigo-600/95 dark:bg-indigo-950/90 text-white',
    conceptText: 'text-indigo-900 dark:text-indigo-300',
    zebraRow: 'bg-indigo-50/45 dark:bg-indigo-950/20',
    borderTone: 'border-indigo-200/80 dark:border-indigo-500/25',
  },
};

export const AiMistakeAnalysisView: React.FC<AiMistakeAnalysisViewProps> = ({
  progress,
  overrideVersion = 0,
  onSaveGeneratedNote,
  onMarkNoteAction,
  onDeleteNote,
  onRecordApiUsage,
  onBrowseChapters,
  onNotify,
}) => {
  const [subjectScope, setSubjectScope] = useState<AiMistakeSubjectScope>('all');
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [justGeneratedNote, setJustGeneratedNote] = useState<AiMistakeNote | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [needsSignIn, setNeedsSignIn] = useState(false);
  const [generationSessionExpired, setGenerationSessionExpired] = useState(false);
  const [showPreviewList, setShowPreviewList] = useState(false);
  const [pdfBusyNoteId, setPdfBusyNoteId] = useState<string | null>(null);
  const [copiedNoteId, setCopiedNoteId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useBackButtonLayer(Boolean(activeNoteId || justGeneratedNote), () => {
    setActiveNoteId(null);
    setJustGeneratedNote(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const pastNotes = useMemo(
    () =>
      [...(progress.aiMistakeNotes ?? [])].sort((a, b) =>
        b.generatedAtIso.localeCompare(a.generatedAtIso)
      ),
    [progress.aiMistakeNotes]
  );

  // Build live list of unanalyzed mistakes across all subjects
  const allUnanalyzedMistakes = useMemo<UnanalyzedMistakeItem[]>(() => {
    void overrideVersion;
    const analyzedMap = progress.aiAnalyzedMistakes ?? {};
    const items: UnanalyzedMistakeItem[] = [];

    for (const entry of Object.values(progress.mistakes)) {
      if (entry.status === 'mastered') continue;
      const question = QUESTION_BY_ID[entry.questionId];
      if (!question) continue;

      const attempt = progress.attempts[entry.questionId];
      const fingerprint = getMistakeFingerprint(entry, attempt);
      if (analyzedMap[entry.questionId] === fingerprint) {
        continue;
      }

      const chapter = CHAPTER_BY_ID[question.chapterId];
      const rawSubject = chapter?.subject;
      const subjectKey: 'zoology' | 'botany' | 'chemistry' | 'physics' =
        rawSubject === 'botany' ||
        rawSubject === 'chemistry' ||
        rawSubject === 'physics'
          ? rawSubject
          : 'zoology';
      const subjectLabel = SUBJECT_LABELS[subjectKey] as
        | 'Zoology'
        | 'Botany'
        | 'Chemistry'
        | 'Physics';

      const wrongCount = Math.max(attempt?.wrongCount ?? 0, entry.wrongStreak ?? 0, 1);
      const selectedIdx = attempt?.selectedIndex;
      const selectedOption =
        typeof selectedIdx === 'number' &&
        selectedIdx >= 0 &&
        selectedIdx < question.options.length &&
        selectedIdx !== question.correctIndex
          ? question.options[selectedIdx]
          : 'Incorrect option selected';
      const correctOption =
        question.options[question.correctIndex] ?? 'Refer to NCERT textbook statement';

      items.push({
        questionId: entry.questionId,
        question,
        entry,
        fingerprint,
        subjectKey,
        subjectLabel,
        chapterTitle: chapter?.title ?? 'NCERT Chapter',
        chapterCode: chapter?.code ?? '',
        classLevel: chapter?.classLevel ?? 'Class XI/XII',
        wrongCount,
        selectedOption,
        correctOption,
        sortTime: entry.lastReviewedAt || entry.addedAt || '',
      });
    }

    return items.sort((a, b) => {
      if (b.wrongCount !== a.wrongCount) return b.wrongCount - a.wrongCount;
      return b.sortTime.localeCompare(a.sortTime);
    });
  }, [progress.mistakes, progress.attempts, progress.aiAnalyzedMistakes, overrideVersion]);

  const countsByScope = useMemo(() => {
    const counts: Record<AiMistakeSubjectScope, number> = {
      all: allUnanalyzedMistakes.length,
      zoology: 0,
      botany: 0,
      chemistry: 0,
      physics: 0,
    };
    for (const item of allUnanalyzedMistakes) {
      counts[item.subjectKey] += 1;
    }
    return counts;
  }, [allUnanalyzedMistakes]);

  const scopedMistakes = useMemo(() => {
    if (subjectScope === 'all') return allUnanalyzedMistakes;
    return allUnanalyzedMistakes.filter((item) => item.subjectKey === subjectScope);
  }, [allUnanalyzedMistakes, subjectScope]);

  const batchMistakes = useMemo(
    () => scopedMistakes.slice(0, MAX_MISTAKES_PER_BATCH),
    [scopedMistakes]
  );

  const chapterPreviewGroups = useMemo(() => {
    const map = new Map<
      string,
      { chapterTitle: string; subjectLabel: string; count: number }
    >();
    for (const item of batchMistakes) {
      const key = `${item.subjectLabel}::${item.chapterTitle}`;
      const existing = map.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(key, {
          chapterTitle: item.chapterTitle,
          subjectLabel: item.subjectLabel,
          count: 1,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [batchMistakes]);

  const activeNote = useMemo<AiMistakeNote | null>(() => {
    if (!activeNoteId) return null;
    const fromArchive = pastNotes.find((n) => n.id === activeNoteId);
    if (fromArchive) return fromArchive;
    if (justGeneratedNote && justGeneratedNote.id === activeNoteId) {
      return justGeneratedNote;
    }
    return null;
  }, [activeNoteId, pastNotes, justGeneratedNote]);

  const handleGenerateNote = async () => {
    if (isGenerating || batchMistakes.length === 0) return;
    if (!auth.currentUser) {
      setGenerationError(null);
      setNeedsSignIn(true);
      return;
    }
    setIsGenerating(true);
    setGenerationError(null);
    setNeedsSignIn(false);
    setGenerationSessionExpired(false);

    try {
      const payload = {
        subjectScope,
        mistakes: batchMistakes.map((item) => ({
          questionId: item.questionId,
          subject: item.subjectLabel,
          chapterTitle: item.chapterTitle,
          chapterCode: item.chapterCode,
          classLevel: item.classLevel,
          section: item.question.section,
          prompt: item.question.plainPrompt || item.question.prompt,
          assertion: item.question.assertion,
          reason: item.question.reason,
          selectedOption: item.selectedOption,
          correctOption: item.correctOption,
          ncertRef: item.question.ncertRef,
          explanation: item.question.explanation,
          wrongCount: item.wrongCount,
        })),
      };

      const apiRes = await postApiJson<{
        note?: {
          title: string;
          executiveSummary: string;
          chapterSections: AiMistakeChapterSection[];
        };
        usage?: {
          requestId?: string;
          model?: string;
          promptTokens?: number;
          outputTokens?: number;
          totalTokens?: number;
          latencyMs?: number;
          pacificDateKey?: string;
          status?: 'success' | 'rate_limited' | 'error';
          httpStatus?: number;
        };
        error?: string;
      }>('/api/mistake-notes/generate', payload, { timeoutMs: 55000 });

      const data = apiRes.data;

      if (!apiRes.ok || !data.note) {
        if (apiRes.status === 401) {
          setNeedsSignIn(true);
          setGenerationError(null);
          return;
        }
        if (apiRes.sessionExpired) {
          setGenerationSessionExpired(true);
        }
        if (onRecordApiUsage) {
          const errStatus =
            apiRes.status === 429 || data.usage?.status === 'rate_limited'
              ? 'rate_limited'
              : 'error';
          onRecordApiUsage({
            id: data.usage?.requestId,
            model: data.usage?.model || 'gemini-4-hydrogen',
            subjectScope,
            mistakesCount: batchMistakes.length,
            promptTokens: 0,
            outputTokens: 0,
            totalTokens: 0,
            latencyMs: data.usage?.latencyMs ?? 0,
            status: errStatus,
            httpStatus: apiRes.status || 502,
            pacificDateKey: data.usage?.pacificDateKey,
          });
        }
        const safeErr =
          typeof data.error === 'string' && data.error.trim()
            ? data.error.trim()
            : 'Could not generate your NCERT revision notes right now. Please try again.';
        throw new Error(safeErr);
      }

      if (onRecordApiUsage) {
        onRecordApiUsage({
          id: data.usage?.requestId,
          model: data.usage?.model || 'gemini-4-hydrogen',
          subjectScope,
          mistakesCount: batchMistakes.length,
          promptTokens: data.usage?.promptTokens ?? 0,
          outputTokens: data.usage?.outputTokens ?? 0,
          totalTokens: data.usage?.totalTokens ?? 0,
          latencyMs: data.usage?.latencyMs ?? 0,
          status: 'success',
          httpStatus: 200,
          pacificDateKey: data.usage?.pacificDateKey,
        });
      }

      const nowIso = new Date().toISOString();
      const coveredMistakeVersions: Record<string, string> = {};
      const chaptersSet = new Set<string>();
      for (const item of batchMistakes) {
        coveredMistakeVersions[item.questionId] = item.fingerprint;
        chaptersSet.add(item.chapterTitle);
      }

      const noteId = `ainote_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const newNote: AiMistakeNote = {
        id: noteId,
        title: data.note.title,
        subjectScope,
        mistakeCount: batchMistakes.length,
        chaptersCovered: Array.from(chaptersSet),
        executiveSummary: data.note.executiveSummary,
        chapterSections: data.note.chapterSections,
        coveredMistakeVersions,
        generatedAtIso: nowIso,
        // Viewed immediately upon opening in the interactive reader
        viewedAtIso: nowIso,
        downloadedAtIso: '',
      };

      setJustGeneratedNote(newNote);
      setActiveNoteId(newNote.id);
      onSaveGeneratedNote(newNote);
      onNotify('Personalized NCERT revision note generated and archived.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      const rawMsg = err instanceof Error ? err.message : '';
      const msg =
        /failed to fetch|networkerror|load failed/i.test(rawMsg) && isNativeApp()
          ? NATIVE_AUTH_PROXY_HINT
          : rawMsg ||
            'Could not reach the AI note service. Please check your connection and retry.';
      setGenerationError(msg);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleOpenArchivedNote = (note: AiMistakeNote) => {
    setActiveNoteId(note.id);
    if (!note.viewedAtIso) {
      onMarkNoteAction(note.id, 'viewed');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadPdf = async (note: AiMistakeNote) => {
    if (pdfBusyNoteId) return;
    setPdfBusyNoteId(note.id);
    try {
      await generateMistakeNotePdf(note);
      onMarkNoteAction(note.id, 'downloaded');
      onNotify('NCERT revision PDF downloaded.');
    } catch {
      onNotify('Could not export PDF right now. Please try again.');
    } finally {
      setPdfBusyNoteId(null);
    }
  };

  const handleCopyText = async (note: AiMistakeNote) => {
    try {
      await navigator.clipboard.writeText(buildPlainTextNote(note));
      setCopiedNoteId(note.id);
      onNotify('Revision notes copied to clipboard.');
      window.setTimeout(() => {
        setCopiedNoteId((prev) => (prev === note.id ? null : prev));
      }, 2200);
    } catch {
      onNotify('Could not copy notes to clipboard.');
    }
  };

  const handleBackToOverview = () => {
    setActiveNoteId(null);
    setJustGeneratedNote(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalEverMistakes = Object.keys(progress.mistakes).length;

  // =========================================================================
  // INTERACTIVE NOTE READER VIEW
  // =========================================================================
  if (activeNote) {
    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800/90">
          <button
            type="button"
            onClick={handleBackToOverview}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] text-xs font-extrabold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1E202C] active:translate-y-[1px] active:border-b-2 transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Analysis</span>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void handleCopyText(activeNote)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] text-xs font-extrabold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1E202C] active:translate-y-[1px] active:border-b-2 transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedNoteId === activeNote.id ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Text</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => void handleDownloadPdf(activeNote)}
              disabled={pdfBusyNoteId === activeNote.id}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white hover:bg-emerald-400 active:translate-y-[2px] active:border-b-2 text-xs font-extrabold transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              {pdfBusyNoteId === activeNote.id ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        {/* Document Header */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
              {formatNoteDate(activeNote.generatedAtIso)} ·{' '}
              {formatScopeLabel(activeNote.subjectScope)} · {activeNote.mistakeCount}{' '}
              {activeNote.mistakeCount === 1 ? 'mistake' : 'mistakes'} ·{' '}
              {activeNote.chapterSections.length}{' '}
              {activeNote.chapterSections.length === 1 ? 'chapter' : 'chapters'}
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-950 dark:text-zinc-50">
              {activeNote.title}
            </h1>
          </div>

          {activeNote.executiveSummary && (
            <div className="p-4 sm:p-5 rounded-xl border border-indigo-200/90 dark:border-indigo-500/25 bg-indigo-50/70 dark:bg-indigo-950/25 border-l-4 border-l-indigo-600 space-y-1.5">
              <div className="inline-flex items-center px-2 py-0.5 rounded bg-indigo-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                Focus Summary
              </div>
              <p className="text-sm text-indigo-950 dark:text-indigo-100 leading-relaxed">
                <AiMarkdownText inline text={activeNote.executiveSummary} />
              </p>
            </div>
          )}
        </motion.div>

        {/* Chapter-Grouped Colourful NCERT Fact Table Modules */}
        <div className="space-y-5">
          {activeNote.chapterSections.map((section, idx) => {
            const tone = READER_SUBJECT_STYLES[section.subject] ?? READER_SUBJECT_STYLES.Zoology;
            return (
              <motion.section
                key={`${section.subject}-${section.chapter}-${idx}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16, delay: Math.min(idx * 0.03, 0.15) }}
                className={`rounded-3xl border-2 border-b-[5px] ${tone.borderTone} bg-white dark:bg-[#14151D] overflow-hidden`}
              >
                {/* Colourful Subject-Themed Chapter Header */}
                <div className={`px-4 sm:px-5 py-3 flex items-center justify-between gap-3 ${tone.headerBg}`}>
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-mono font-bold tabular-nums shrink-0 ${tone.numBadge}`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h2 className="text-sm sm:text-base font-semibold tracking-tight truncate">
                      {section.chapter}
                    </h2>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider shrink-0 ${tone.subjectPill}`}
                  >
                    {section.subject}
                  </span>
                </div>

                <div className="p-4 sm:p-5 space-y-4">
                  {/* 1. Crisp Corrected NCERT Facts Table */}
                  {section.correctedFacts.length > 0 && (
                    <div className={`rounded-lg border ${tone.borderTone} overflow-x-auto`}>
                      <table className="w-full text-left border-collapse text-xs sm:text-[13.5px]">
                        <thead>
                          <tr className={tone.tableHead}>
                            <th className="py-2 px-2.5 w-8 text-center font-mono text-[11px] font-bold">
                              #
                            </th>
                            <th className="py-2 px-3 w-[26%] min-w-[110px] font-mono text-[11px] font-bold uppercase tracking-wider">
                              Key Concept
                            </th>
                            <th className="py-2 px-3 font-mono text-[11px] font-bold uppercase tracking-wider">
                              Crisp NCERT Fact
                            </th>
                            <th className="py-2 px-2.5 w-[15%] min-w-[72px] font-mono text-[11px] font-bold uppercase tracking-wider text-right">
                              Ref
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-200/80 dark:divide-zinc-800">
                          {section.correctedFacts.map((fact, fIdx) => {
                            const row = splitMistakeFactForTable(fact);
                            return (
                              <tr
                                key={fIdx}
                                className={
                                  fIdx % 2 === 1
                                    ? tone.zebraRow
                                    : 'bg-white dark:bg-[#131316]'
                                }
                              >
                                <td className="py-2.5 px-2.5 text-center font-mono text-[11px] font-bold text-zinc-400 dark:text-zinc-500 align-top">
                                  {fIdx + 1}
                                </td>
                                <td
                                  className={`py-2.5 px-3 font-semibold align-top leading-snug ${tone.conceptText}`}
                                >
                                  <AiMarkdownText inline text={row.concept} />
                                </td>
                                <td className="py-2.5 px-3 text-zinc-800 dark:text-zinc-200 align-top leading-snug">
                                  <AiMarkdownText inline text={row.statement} />
                                </td>
                                <td className="py-2.5 px-2.5 text-right font-mono text-[11px] text-zinc-500 dark:text-zinc-400 align-top whitespace-nowrap">
                                  {row.ncertRef || 'NCERT'}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* 2. High-Yield Rapid-Fire NCERT Pointers Table */}
                  {section.extraNcertPoints.length > 0 && (
                    <div className="rounded-lg border border-teal-200/90 dark:border-teal-500/25 overflow-hidden">
                      <div className="px-3.5 py-2 bg-teal-700 dark:bg-teal-900/80 text-white text-[11px] font-mono font-bold uppercase tracking-wider">
                        High-Yield Rapid-Fire NCERT Pointers
                      </div>
                      <div className="divide-y divide-teal-100 dark:divide-teal-500/15">
                        {section.extraNcertPoints.map((point, pIdx) => {
                          const { label, detail } = splitKeyValuePoint(point);
                          return (
                            <div
                              key={pIdx}
                              className={`px-3.5 py-2 text-xs sm:text-[13px] leading-snug flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 ${
                                pIdx % 2 === 1
                                  ? 'bg-teal-50/60 dark:bg-teal-950/25'
                                  : 'bg-white dark:bg-[#131316]'
                              }`}
                            >
                              {label ? (
                                <>
                                  <span className="font-semibold text-teal-900 dark:text-teal-300 sm:w-[28%] sm:shrink-0">
                                    <AiMarkdownText inline text={label} />
                                  </span>
                                  <span className="text-zinc-700 dark:text-zinc-300 flex-1">
                                    <AiMarkdownText inline text={detail} />
                                  </span>
                                </>
                              ) : (
                                <span className="text-zinc-700 dark:text-zinc-300 flex items-start gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0" />
                                  <span>
                                    <AiMarkdownText inline text={detail} />
                                  </span>
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* 3. Vibrant Amber NEET Trap Alert */}
                  {section.trapAlert && (
                    <div className="p-3.5 rounded-lg border border-amber-300/90 dark:border-amber-500/30 border-l-4 border-l-amber-500 bg-amber-50/90 dark:bg-amber-500/[0.08] flex items-start gap-2.5">
                      <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-[13px] text-amber-950 dark:text-amber-200/95 leading-snug">
                        <span className="inline-block mr-1.5 px-1.5 py-0.5 rounded bg-amber-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider align-middle">
                          Trap Alert
                        </span>
                        <AiMarkdownText inline text={section.trapAlert} />
                      </p>
                    </div>
                  )}
                </div>
              </motion.section>
            );
          })}
        </div>

        {/* Bottom Download Reminder */}
        <div className="pt-2 pb-4 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
          <span>
            Saved automatically to your Past Notes archive · Covered mistakes marked reviewed
          </span>
          <button
            type="button"
            onClick={() => void handleDownloadPdf(activeNote)}
            disabled={pdfBusyNoteId === activeNote.id}
            className="inline-flex items-center gap-1.5 text-zinc-900 dark:text-zinc-100 font-medium hover:underline cursor-pointer disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Save A4 PDF Copy</span>
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // MAIN WORKSPACE: GENERATOR OR "U are mistake free cutie" + PAST NOTES
  // =========================================================================
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-950 dark:text-zinc-50">
          AI Mistake Analysis
        </h1>
      </div>

      {/* Primary Workspace Card */}
      {allUnanalyzedMistakes.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.28, ease: MOTION_EASE }}
          className="relative overflow-hidden rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] px-6 py-12 sm:px-10 sm:py-14 text-center space-y-4"
        >
          <MistakeFreeSparkles />
          <motion.div
            initial={{ scale: 0.72, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            className="relative z-10 w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center"
          >
            <CheckCircle2 className="w-6 h-6" />
          </motion.div>

          <div className="relative z-10 space-y-2 max-w-md mx-auto">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              U are mistake free cutie
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              {pastNotes.length > 0
                ? 'All of your recent mistakes have already been analyzed and turned into revision notes. Next time you make new mistakes in practice or mocks, fresh NCERT notes will unlock here automatically.'
                : totalEverMistakes > 0
                ? 'Every active mistake in your notebook has been cleared or mastered. Keep practicing — any new mistake will unlock fresh personalized NCERT notes here.'
                : 'You have zero mistakes logged right now. Solve chapter drills or mock tests, and any mistakes you make will appear here for personalized NCERT note generation.'}
            </p>
          </div>

          <div className="relative z-10 pt-2 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={onBrowseChapters}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white hover:bg-emerald-400 active:translate-y-[2px] active:border-b-2 text-xs font-extrabold transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Practice Chapters</span>
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-5 sm:p-6 space-y-5"
        >
          {/* Subject Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Filter mistakes by subject"
              className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-zinc-100 dark:bg-[#0D0D10] border-2 border-b-[3px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950"
            >
              {SCOPE_OPTIONS.map((opt) => {
                const count = countsByScope[opt.id];
                const active = subjectScope === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSubjectScope(opt.id);
                      setGenerationError(null);
                      setGenerationSessionExpired(false);
                    }}
                    className={`relative px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                      active
                        ? 'text-zinc-950 dark:text-zinc-50'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="ai-notes-scope-pill"
                        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        className="absolute inset-0 rounded-md bg-white dark:bg-[#1B1B20] shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                    <span className="relative z-10 font-mono text-[11px] tabular-nums text-zinc-400 dark:text-zinc-500">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
              {batchMistakes.length} ready · {chapterPreviewGroups.length}{' '}
              {chapterPreviewGroups.length === 1 ? 'chapter' : 'chapters'}
            </div>
          </div>

          {scopedMistakes.length === 0 ? (
            <div className="py-8 text-center space-y-3 border-t border-zinc-200/80 dark:border-zinc-800/80">
              <p className="text-sm text-zinc-600 dark:text-zinc-300">
                No unanalyzed mistakes in {formatScopeLabel(subjectScope)} right now.
              </p>
              <button
                type="button"
                onClick={() => setSubjectScope('all')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#19191E] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>View All Subjects ({countsByScope.all})</span>
              </button>
            </div>
          ) : (
            <>
              {/* Overview & Action Row */}
              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-zinc-200/80 dark:border-zinc-800/80">
                <div className="space-y-1 pt-3 sm:pt-4">
                  <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {scopedMistakes.length} new{' '}
                    {scopedMistakes.length === 1 ? 'mistake' : 'mistakes'} queued for NCERT
                    analysis
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {scopedMistakes.length > MAX_MISTAKES_PER_BATCH
                      ? `Generating a crisp sheet from your top ${MAX_MISTAKES_PER_BATCH} highest-priority mistakes first; the remaining ${scopedMistakes.length - MAX_MISTAKES_PER_BATCH} stay queued.`
                      : 'Includes exact NCERT corrections, closely related high-yield NCERT lines, and chapter-wise NEET trap alerts.'}
                  </p>
                </div>

                <div className="pt-1 sm:pt-4 shrink-0">
                  <button
                    type="button"
                    onClick={() => void handleGenerateNote()}
                    disabled={isGenerating}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white hover:bg-emerald-400 active:translate-y-[2px] active:border-b-2 text-xs font-extrabold transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Generating NCERT Notes...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
                        <span>Generate NCERT Revision Note</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Generating Progress Feedback with NCERT Page-Scanning Bar */}
              {isGenerating && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: MOTION_EASE }}
                  className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] space-y-2.5"
                >
                  <NcertPageScanBar
                    label={`Scanning NCERT lines across ${batchMistakes.length} mistakes in ${chapterPreviewGroups.length} ${
                      chapterPreviewGroups.length === 1 ? 'chapter' : 'chapters'
                    }...`}
                  />
                  <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    Compiling pure NCERT English corrections, high-yield lines, and NEET trap alerts.
                  </div>
                </motion.div>
              )}

              {/* Cute Cat Sign-In Prompt for Guests */}
              {needsSignIn && !isGenerating && (
                <CuteCatSignInPrompt subtitle="AI Mistake Analysis generate karne ke liye sign in karein." />
              )}

              {/* Error Banner with Retry & Session Reload */}
              {generationError && !isGenerating && (
                <div className="p-4 rounded-xl border border-red-500/25 bg-red-500/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5 text-xs text-red-700 dark:text-red-300 leading-relaxed">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{generationError}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {generationSessionExpired && (
                      <button
                        type="button"
                        onClick={() => window.location.reload()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Reload App</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => void handleGenerateNote()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-500/30 text-xs font-medium text-red-700 dark:text-red-200 hover:bg-red-500/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Retry</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Collapsible Included Chapters Preview */}
              <div className="border-t border-zinc-200/80 dark:border-zinc-800/80 pt-3">
                <button
                  type="button"
                  onClick={() => setShowPreviewList((v) => !v)}
                  className="w-full flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
                >
                  <span>
                    Preview included chapters ({chapterPreviewGroups.length})
                  </span>
                  {showPreviewList ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>

                {showPreviewList && (
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {chapterPreviewGroups.map((grp) => (
                      <div
                        key={`${grp.subjectLabel}-${grp.chapterTitle}`}
                        className="px-3 py-2 rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/60 dark:bg-[#0E0E11] flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <div className="font-medium text-zinc-800 dark:text-zinc-200 truncate">
                            {grp.chapterTitle}
                          </div>
                          <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                            {grp.subjectLabel}
                          </div>
                        </div>
                        <span className="font-mono tabular-nums text-zinc-600 dark:text-zinc-300 shrink-0">
                          {grp.count} {grp.count === 1 ? 'Q' : 'Qs'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </motion.div>
      )}

      {/* Past Notes Archive */}
      <section className="space-y-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-zinc-400" />
            <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              Past Notes Archive
            </h2>
          </div>
          <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
            {pastNotes.length} saved
          </span>
        </div>

        {pastNotes.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-zinc-300 dark:border-zinc-700 p-6 text-center text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            Your generated NCERT revision sheets will stay archived here for re-reading and PDF
            download anytime.
          </div>
        ) : (
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800/90 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] overflow-hidden">
            {pastNotes.map((note) => (
              <div
                key={note.id}
                className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-zinc-50/70 dark:hover:bg-[#17171B] transition-colors"
              >
                <div className="min-w-0 space-y-1">
                  <button
                    type="button"
                    onClick={() => handleOpenArchivedNote(note)}
                    className="text-left text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors line-clamp-1 cursor-pointer"
                  >
                    {note.title}
                  </button>
                  <div className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                    {formatNoteDate(note.generatedAtIso)} · {formatScopeLabel(note.subjectScope)}{' '}
                    · {note.mistakeCount}{' '}
                    {note.mistakeCount === 1 ? 'mistake' : 'mistakes'} ·{' '}
                    {note.chapterSections.length}{' '}
                    {note.chapterSections.length === 1 ? 'ch.' : 'chs.'}
                    {note.downloadedAtIso ? ' · PDF saved' : ''}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleOpenArchivedNote(note)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181C] text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#202026] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>View</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleDownloadPdf(note)}
                    disabled={pdfBusyNoteId === note.id}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181C] text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#202026] transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
                  >
                    {pdfBusyNoteId === note.id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Download className="w-3.5 h-3.5" />
                    )}
                    <span>PDF</span>
                  </button>

                  {confirmDeleteId === note.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteNote(note.id);
                          setConfirmDeleteId(null);
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white text-xs font-medium hover:bg-red-700 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(note.id)}
                      title="Delete archived note"
                      aria-label="Delete archived note"
                      className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-red-500 hover:border-red-500/40 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
