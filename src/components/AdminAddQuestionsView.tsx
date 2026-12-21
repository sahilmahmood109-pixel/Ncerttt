import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { User, sendEmailVerification } from 'firebase/auth';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  FileSpreadsheet,
  FileText,
  Layers,
  Loader2,
  Mail,
  Pencil,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  CHAPTERS,
  CHAPTER_BY_ID,
  getNextQuestionNumberForSection,
} from '../data';
import {
  AR_STANDARD_OPTIONS,
  CustomQuestionRecord,
  SECTION_SHORT_LABELS,
  SUBJECT_LABELS,
  SectionType,
  SubjectId,
  TF_OPTIONS,
} from '../types/ncert';
import {
  BulkInputFormat,
  ParsedBulkQuestionItem,
  getBulkSampleTemplate,
  parseBulkQuestionsInput,
  validateParsedQuestionItem,
} from '../utils/bulkQuestionParser';
import { SaveCustomQuestionInput, isAdminUser } from '../utils/cloudSync';
import { AnimatedNumber, MOTION_EASE } from './MotionPrimitives';

interface AdminAddQuestionsViewProps {
  authUser: User | null;
  customQuestions: CustomQuestionRecord[];
  overrideVersion: number;
  onSaveCustomQuestion: (input: SaveCustomQuestionInput) => Promise<CustomQuestionRecord>;
  onDeleteCustomQuestion: (questionId: string) => Promise<void>;
  onOpenQuestionInPractice: (
    chapterId: string,
    section: SectionType,
    questionId: string
  ) => void;
  onRefreshAuthUser: () => Promise<void>;
  onNotify: (msg: string) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
const ACTIVE_SUBJECTS: SubjectId[] = ['zoology', 'botany', 'chemistry', 'physics'];
const SECTION_TABS: { id: SectionType; label: string }[] = [
  { id: 'mcq', label: 'MCQs' },
  { id: 'liners', label: 'NCERT Liners (T/F)' },
  { id: 'ar', label: 'Assertion-Reason' },
  { id: 'pyq', label: 'NEET PYQs' },
  { id: 'module', label: 'Sahil Suggested Module' },
];

export const AdminAddQuestionsView: React.FC<AdminAddQuestionsViewProps> = ({
  authUser,
  customQuestions,
  overrideVersion,
  onSaveCustomQuestion,
  onDeleteCustomQuestion,
  onOpenQuestionInPractice,
  onRefreshAuthUser,
  onNotify,
}) => {
  const isAdmin = isAdminUser(authUser);
  const isVerifiedAdmin = Boolean(isAdmin && authUser?.emailVerified);

  // Mode: 'single' composer vs 'bulk' paste / file import
  const [composerMode, setComposerMode] = useState<'single' | 'bulk'>('single');

  // Composer form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [subject, setSubject] = useState<SubjectId>('zoology');
  const [chapterId, setChapterId] = useState<string>(() => {
    const first = CHAPTERS.find((c) => (c.subject ?? 'zoology') === 'zoology');
    return first?.id ?? CHAPTERS[0]?.id ?? 'ch1';
  });
  const [section, setSection] = useState<SectionType>('mcq');
  const [questionNumber, setQuestionNumber] = useState<number>(() =>
    getNextQuestionNumberForSection(
      CHAPTERS.find((c) => (c.subject ?? 'zoology') === 'zoology')?.id ?? 'ch1',
      'mcq'
    )
  );
  const [prompt, setPrompt] = useState('');
  const [assertion, setAssertion] = useState('');
  const [reason, setReason] = useState('');
  const [options, setOptions] = useState<string[]>(['', '', '', '']);
  const [correctIndex, setCorrectIndex] = useState<number>(0);
  const [ncertRef, setNcertRef] = useState('');
  const [explanation, setExplanation] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [verifyBusy, setVerifyBusy] = useState(false);
  const [verifySentMsg, setVerifySentMsg] = useState<string | null>(null);

  // Bulk Paste & Import state
  const [bulkFormat, setBulkFormat] = useState<BulkInputFormat>('auto');
  const [bulkRawText, setBulkRawText] = useState('');
  const [bulkQueue, setBulkQueue] = useState<ParsedBulkQuestionItem[]>([]);
  const [bulkParseError, setBulkParseError] = useState<string | null>(null);
  const [bulkDetectedFormat, setBulkDetectedFormat] = useState<'text' | 'json' | 'csv'>('text');
  const [bulkPublishing, setBulkPublishing] = useState(false);
  const [bulkProgress, setBulkProgress] = useState<{ done: number; total: number } | null>(null);
  const [expandedBulkItemId, setExpandedBulkItemId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Published custom questions list filters
  const [searchQuery, setSearchQuery] = useState('');
  const [listSubjectFilter, setListSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [recentlyPublishedId, setRecentlyPublishedId] = useState<string | null>(null);
  const recentPublishTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (recentPublishTimerRef.current) {
        window.clearTimeout(recentPublishTimerRef.current);
      }
    };
  }, []);

  // Re-parse bulk text automatically when raw text, chapter, section, or format changes
  useEffect(() => {
    if (!bulkRawText.trim()) {
      setBulkQueue([]);
      setBulkParseError(null);
      return;
    }
    const result = parseBulkQuestionsInput(bulkRawText, chapterId, section, bulkFormat);
    setBulkDetectedFormat(result.detectedFormat);
    setBulkQueue(result.items);
    setBulkParseError(result.parseError);
  }, [bulkRawText, chapterId, section, bulkFormat]);

  const chaptersForSubject = useMemo(() => {
    void overrideVersion;
    return CHAPTERS.filter((c) => (c.subject ?? 'zoology') === subject);
  }, [subject, overrideVersion]);

  // Keep chapterId synced when subject switches (only if not currently loading an edited item)
  const handleSelectSubject = (nextSubject: SubjectId) => {
    setSubject(nextSubject);
    const matching = CHAPTERS.filter((c) => (c.subject ?? 'zoology') === nextSubject);
    if (matching.length > 0) {
      const nextChId = matching[0].id;
      setChapterId(nextChId);
      if (!editingId) {
        setQuestionNumber(getNextQuestionNumberForSection(nextChId, section));
      }
    }
  };

  const handleSelectChapter = (nextChapterId: string) => {
    setChapterId(nextChapterId);
    if (!editingId) {
      setQuestionNumber(getNextQuestionNumberForSection(nextChapterId, section));
    }
  };

  const handleSelectSection = (nextSection: SectionType) => {
    setSection(nextSection);
    if (nextSection === 'liners') {
      setOptions([...TF_OPTIONS]);
      setCorrectIndex((prev) => (prev > 1 ? 0 : prev));
    } else if (nextSection === 'ar') {
      setOptions([...AR_STANDARD_OPTIONS]);
      setCorrectIndex((prev) => (prev > 3 ? 0 : prev));
    } else if (options.length < 4 || (options[0] === TF_OPTIONS[0] && options[1] === TF_OPTIONS[1])) {
      setOptions(['', '', '', '']);
      setCorrectIndex(0);
    } else if (
      options.length === 4 &&
      options.every((opt, idx) => opt === AR_STANDARD_OPTIONS[idx])
    ) {
      setOptions(['', '', '', '']);
      setCorrectIndex(0);
    }
    if (!editingId) {
      setQuestionNumber(getNextQuestionNumberForSection(chapterId, nextSection));
    }
  };

  // Auto-update next question number whenever custom questions count changes while creating new
  useEffect(() => {
    if (!editingId) {
      setQuestionNumber(getNextQuestionNumberForSection(chapterId, section));
    }
  }, [customQuestions.length, chapterId, section, editingId]);

  const handleOptionChange = (idx: number, val: string) => {
    setOptions((prev) => {
      const next = [...prev];
      next[idx] = val;
      return next;
    });
  };

  const resetComposerFields = (keepContext = true) => {
    setEditingId(null);
    setPrompt('');
    setAssertion('');
    setReason('');
    setNcertRef('');
    setExplanation('');
    setFormError(null);
    if (!keepContext) {
      setSection('mcq');
      setOptions(['', '', '', '']);
      setCorrectIndex(0);
      setQuestionNumber(getNextQuestionNumberForSection(chapterId, 'mcq'));
    } else if (section === 'liners') {
      setOptions([...TF_OPTIONS]);
      setCorrectIndex(0);
      setQuestionNumber(getNextQuestionNumberForSection(chapterId, 'liners'));
    } else if (section === 'ar') {
      setOptions([...AR_STANDARD_OPTIONS]);
      setCorrectIndex(0);
      setQuestionNumber(getNextQuestionNumberForSection(chapterId, 'ar'));
    } else {
      setOptions(['', '', '', '']);
      setCorrectIndex(0);
      setQuestionNumber(getNextQuestionNumberForSection(chapterId, section));
    }
  };

  const handleLoadForEdit = (rec: CustomQuestionRecord) => {
    const ch = CHAPTER_BY_ID[rec.chapterId];
    const chSubj: SubjectId = ch?.subject ?? 'zoology';
    setComposerMode('single');
    setEditingId(rec.questionId);
    setSubject(chSubj);
    setChapterId(rec.chapterId);
    setSection(rec.section);
    setQuestionNumber(rec.number);
    setPrompt(rec.prompt || '');
    setAssertion(rec.assertion || '');
    setReason(rec.reason || '');
    setOptions(
      rec.section === 'liners'
        ? [...TF_OPTIONS]
        : rec.options.length >= 2
        ? [...rec.options]
        : ['', '', '', '']
    );
    setCorrectIndex(rec.correctIndex);
    setNcertRef(rec.ncertRef || '');
    setExplanation(rec.explanation || '');
    setFormError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSendVerifyEmail = async () => {
    if (!authUser) return;
    setVerifyBusy(true);
    setFormError(null);
    try {
      await sendEmailVerification(authUser);
      setVerifySentMsg(
        `Verification email sent to ${authUser.email}. Open your inbox, click the link, then click "I Verified — Refresh".`
      );
    } catch {
      setFormError(
        'Could not send verification email right now. You can also sign in with Google for instant verification.'
      );
    } finally {
      setVerifyBusy(false);
    }
  };

  const handleCheckVerified = async () => {
    setVerifyBusy(true);
    setFormError(null);
    try {
      await onRefreshAuthUser();
    } finally {
      setVerifyBusy(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!CHAPTER_BY_ID[chapterId]) {
      setFormError('Please select a valid NCERT chapter.');
      return;
    }

    const trimmedAssertion = assertion.trim();
    const trimmedReason = reason.trim();
    const finalPrompt =
      section === 'ar'
        ? prompt.trim() ||
          (trimmedAssertion || trimmedReason
            ? `Assertion (A): ${trimmedAssertion}\nReason (R): ${trimmedReason}`
            : '')
        : prompt.trim();

    if (section === 'ar' && (!trimmedAssertion || !trimmedReason)) {
      setFormError('Please enter both Assertion (A) and Reason (R).');
      return;
    }
    if (!finalPrompt) {
      setFormError('Please type the question statement.');
      return;
    }

    const activeOpts = section === 'liners' ? [...TF_OPTIONS] : options.map((o) => o.trim());
    if (activeOpts.some((o) => !o)) {
      setFormError('Every answer option must have non-empty text.');
      return;
    }

    setSaving(true);
    try {
      const saved = await onSaveCustomQuestion({
        questionId: editingId ?? undefined,
        chapterId,
        section,
        number: Math.max(1, Math.min(10000, Math.round(Number(questionNumber) || 1))),
        prompt: finalPrompt,
        assertion: section === 'ar' ? trimmedAssertion : '',
        reason: section === 'ar' ? trimmedReason : '',
        options: activeOpts,
        correctIndex: Math.max(0, Math.min(activeOpts.length - 1, correctIndex)),
        ncertRef: ncertRef.trim(),
        explanation: explanation.trim(),
      });

      const wasEdit = Boolean(editingId);
      setRecentlyPublishedId(saved.questionId);
      if (recentPublishTimerRef.current) {
        window.clearTimeout(recentPublishTimerRef.current);
      }
      recentPublishTimerRef.current = window.setTimeout(() => {
        setRecentlyPublishedId(null);
      }, 1900);
      resetComposerFields(true);
      if (!wasEdit) {
        setQuestionNumber(saved.number + 1);
      }
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Could not publish question right now.'
      );
    } finally {
      setSaving(false);
    }
  };

  // Bulk Paste & File Import handlers
  const handleInsertBulkSample = (targetFormat?: 'text' | 'json' | 'csv') => {
    const fmt =
      targetFormat ?? (bulkFormat === 'auto' ? bulkDetectedFormat : bulkFormat);
    setBulkFormat(fmt);
    setBulkRawText(getBulkSampleTemplate(section, fmt));
    setFormError(null);
  };

  const handleDownloadBulkTemplate = (fmt: 'csv' | 'json') => {
    const content = getBulkSampleTemplate(section, fmt);
    const mime = fmt === 'json' ? 'application/json' : 'text/csv;charset=utf-8';
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ncert-${chapterId}-${section}-template.${fmt}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleBulkFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const lower = file.name.toLowerCase();
      if (lower.endsWith('.json')) {
        setBulkFormat('json');
      } else if (lower.endsWith('.csv') || lower.endsWith('.tsv')) {
        setBulkFormat('csv');
      } else {
        setBulkFormat('auto');
      }
      setBulkRawText(text);
      setFormError(null);
    } catch {
      setFormError('Could not read the selected file.');
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleUpdateBulkItem = (
    localId: string,
    updater: (prev: ParsedBulkQuestionItem) => Omit<ParsedBulkQuestionItem, 'errors'>
  ) => {
    setBulkQueue((prev) =>
      prev.map((item) =>
        item.localId === localId ? validateParsedQuestionItem(updater(item)) : item
      )
    );
  };

  const handleRemoveBulkItem = (localId: string) => {
    setBulkQueue((prev) => prev.filter((item) => item.localId !== localId));
  };

  const validBulkItems = useMemo(
    () => bulkQueue.filter((item) => item.errors.length === 0),
    [bulkQueue]
  );

  const handlePublishBulkQuestions = async () => {
    if (!isVerifiedAdmin) {
      setFormError('Verify your admin email or sign in with Google before publishing.');
      return;
    }
    if (validBulkItems.length === 0) {
      setFormError('No valid questions in the preview queue to publish.');
      return;
    }

    setFormError(null);
    setBulkPublishing(true);
    setBulkProgress({ done: 0, total: validBulkItems.length });

    // Track sequential question numbers per chapterId::section pair
    const nextNumberMap = new Map<string, number>();
    let publishedCount = 0;
    let lastSavedId: string | null = null;
    const publishedLocalIds = new Set<string>();

    try {
      for (let i = 0; i < validBulkItems.length; i++) {
        const item = validBulkItems[i];
        const key = `${item.chapterId}::${item.section}`;
        let nextNum = nextNumberMap.get(key);
        if (nextNum === undefined) {
          nextNum = getNextQuestionNumberForSection(item.chapterId, item.section);
        }
        nextNum = Math.max(1, Math.min(10000, nextNum));

        const saved = await onSaveCustomQuestion({
          chapterId: item.chapterId,
          section: item.section,
          number: nextNum,
          prompt: item.prompt,
          assertion: item.section === 'ar' ? item.assertion : '',
          reason: item.section === 'ar' ? item.reason : '',
          options: item.options,
          correctIndex: item.correctIndex,
          ncertRef: item.ncertRef,
          explanation: item.explanation,
        });

        nextNumberMap.set(key, saved.number + 1);
        publishedCount++;
        lastSavedId = saved.questionId;
        publishedLocalIds.add(item.localId);
        setBulkProgress({ done: publishedCount, total: validBulkItems.length });
      }

      if (lastSavedId) {
        setRecentlyPublishedId(lastSavedId);
        if (recentPublishTimerRef.current) {
          window.clearTimeout(recentPublishTimerRef.current);
        }
        recentPublishTimerRef.current = window.setTimeout(() => {
          setRecentlyPublishedId(null);
        }, 2200);
      }

      // If all items were valid and published, clear the raw textarea; otherwise keep only un-published items with errors
      const remaining = bulkQueue.filter((item) => !publishedLocalIds.has(item.localId));
      if (remaining.length === 0) {
        setBulkRawText('');
        setBulkQueue([]);
      } else {
        setBulkQueue(remaining);
      }

      onNotify(
        `Published ${publishedCount} question${publishedCount === 1 ? '' : 's'} live to all students.`
      );
    } catch (err) {
      // Remove any already-published items from queue so admin won't duplicate them on retry
      if (publishedLocalIds.size > 0) {
        setBulkQueue((prev) => prev.filter((item) => !publishedLocalIds.has(item.localId)));
      }
      setFormError(
        err instanceof Error
          ? `Published ${publishedCount}/${validBulkItems.length} before error: ${err.message}`
          : 'Could not complete bulk publish.'
      );
    } finally {
      setBulkPublishing(false);
      setBulkProgress(null);
    }
  };

  const handleConfirmDelete = async (questionId: string) => {
    setDeletingId(questionId);
    try {
      await onDeleteCustomQuestion(questionId);
      if (editingId === questionId) {
        resetComposerFields(true);
      }
      setConfirmDeleteId(null);
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Could not delete custom question.'
      );
    } finally {
      setDeletingId(null);
    }
  };

  const filteredCustomQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return customQuestions.filter((item) => {
      const ch = CHAPTER_BY_ID[item.chapterId];
      const itemSubj = ch?.subject ?? 'zoology';
      if (listSubjectFilter !== 'all' && itemSubj !== listSubjectFilter) return false;
      if (!q) return true;
      return (
        item.prompt.toLowerCase().includes(q) ||
        item.assertion.toLowerCase().includes(q) ||
        item.reason.toLowerCase().includes(q) ||
        item.ncertRef.toLowerCase().includes(q) ||
        (ch?.title.toLowerCase().includes(q) ?? false) ||
        item.options.some((o) => o.toLowerCase().includes(q))
      );
    });
  }, [customQuestions, searchQuery, listSubjectFilter]);

  const selectedChapterMeta = CHAPTER_BY_ID[chapterId];

  if (!isAdmin) {
    return (
      <div className="max-w-xl mx-auto p-8 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] text-center space-y-2">
        <ShieldCheck className="w-8 h-8 text-zinc-400 mx-auto" />
        <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100">
          Administrator Access Required
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Sign in with your verified administrator account to type and publish live NCERT questions.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
            Admin Studio · Live Question Publisher
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
            Add Questions Directly
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Type a single question or bulk-paste 5–20+ MCQs / JSON / CSV sheets and publish them instantly to all students.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
          <span>
            Published Custom:{' '}
            <strong className="text-zinc-900 dark:text-zinc-100">
              <AnimatedNumber value={customQuestions.length} />
            </strong>
          </span>
          <span>·</span>
          <span>
            Active Chapters:{' '}
            <strong className="text-zinc-900 dark:text-zinc-100">{CHAPTERS.length}</strong>
          </span>
        </div>
      </div>

      {/* Unverified Admin Email Notice */}
      {authUser && !isVerifiedAdmin && (
        <div className="p-4 rounded-xl border border-amber-500/40 bg-amber-500/10 space-y-2.5">
          <div className="flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-semibold">
                One-time Admin Email Verification Required to Publish Live Questions
              </p>
              <p className="text-amber-800/90 dark:text-amber-300/90 leading-relaxed">
                Verify <span className="font-mono font-medium">{authUser.email}</span> or sign in with Google before publishing.
              </p>
            </div>
          </div>
          {verifySentMsg && (
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
              {verifySentMsg}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSendVerifyEmail}
              disabled={verifyBusy}
              className="px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {verifyBusy ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Mail className="w-3.5 h-3.5" />
              )}
              <span>Send Verification Link</span>
            </button>
            <button
              type="button"
              onClick={handleCheckVerified}
              disabled={verifyBusy}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#18181C] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1F1F24] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>I Verified — Refresh</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Two-Zone Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Direct Question Composer OR Bulk Paste & Import */}
        <div className="lg:col-span-7 p-5 sm:p-6 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] space-y-5">
          {/* Top Mode Switcher: Single vs Bulk Paste / Import */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-zinc-100 dark:border-zinc-800/80">
            <div>
              <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100">
                {composerMode === 'bulk'
                  ? 'Bulk Paste & JSON / CSV Import'
                  : editingId
                  ? 'Edit Published Custom Question'
                  : 'Compose New Question'}
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {selectedChapterMeta
                  ? `${SUBJECT_LABELS[selectedChapterMeta.subject ?? 'zoology']} · Ch. ${selectedChapterMeta.code} ${selectedChapterMeta.shortTitle} · ${SECTION_SHORT_LABELS[section]} ${
                      composerMode === 'bulk'
                        ? `(starts at #${questionNumber})`
                        : `#${questionNumber}`
                    }`
                  : 'Choose subject, chapter, and question type below.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => {
                    setComposerMode('single');
                    setFormError(null);
                  }}
                  className={`relative px-2.5 py-1 text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                    composerMode === 'single'
                      ? 'text-zinc-900 dark:text-zinc-100'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  {composerMode === 'single' && (
                    <motion.span
                      layoutId="admin-composer-mode-pill"
                      transition={{ duration: 0.2, ease: MOTION_EASE }}
                      className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                    />
                  )}
                  <Pencil className="w-3 h-3 relative z-10" />
                  <span className="relative z-10">Single Question</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setComposerMode('bulk');
                    setFormError(null);
                  }}
                  className={`relative px-2.5 py-1 text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                    composerMode === 'bulk'
                      ? 'text-zinc-900 dark:text-zinc-100'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  {composerMode === 'bulk' && (
                    <motion.span
                      layoutId="admin-composer-mode-pill"
                      transition={{ duration: 0.2, ease: MOTION_EASE }}
                      className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                    />
                  )}
                  <Layers className="w-3 h-3 relative z-10" />
                  <span className="relative z-10">Bulk Paste / Import</span>
                </button>
              </div>

              {composerMode === 'single' && (
                <>
                  <button
                    type="button"
                    onClick={() => setShowPreview((v) => !v)}
                    className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    {showPreview ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showPreview ? 'Hide Preview' : 'Preview'}</span>
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      onClick={() => resetComposerFields(true)}
                      className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] whitespace-nowrap cursor-pointer"
                    >
                      Cancel Edit
                    </button>
                  )}
                </>
              )}
            </div>
          </div>

          {formError && (
            <div className="p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-xs text-red-700 dark:text-red-300">
              {formError}
            </div>
          )}

          {/* Shared Context: Subject, NCERT Chapter, Question Type */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                Subject
              </label>
              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
                {ACTIVE_SUBJECTS.map((subj) => {
                  const active = subject === subj;
                  return (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => handleSelectSubject(subj)}
                      className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'text-zinc-900 dark:text-zinc-100'
                          : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="admin-composer-subject-pill"
                          transition={{ duration: 0.2, ease: MOTION_EASE }}
                          className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{SUBJECT_LABELS[subj]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className={composerMode === 'single' ? 'sm:col-span-9' : 'sm:col-span-12'}>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                  NCERT Chapter {composerMode === 'bulk' ? '(Target Chapter for Batch)' : ''}
                </label>
                <select
                  value={chapterId}
                  onChange={(e) => handleSelectChapter(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600"
                >
                  {chaptersForSubject.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      Ch. {ch.code} — {ch.title} ({ch.classLevel} · {ch.questions.length} Qs)
                    </option>
                  ))}
                </select>
              </div>

              {composerMode === 'single' && (
                <div className="sm:col-span-3">
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Question #
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10000}
                    value={questionNumber}
                    onChange={(e) => setQuestionNumber(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full px-3 py-2 text-xs sm:text-sm font-mono tabular-nums rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600"
                  />
                </div>
              )}
            </div>

            {/* Question Type */}
            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                Question Type
              </label>
              <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 w-fit">
                {SECTION_TABS.map((tab) => {
                  const active = section === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleSelectSection(tab.id)}
                      className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'text-zinc-900 dark:text-zinc-100'
                          : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="admin-composer-section-pill"
                          transition={{ duration: 0.2, ease: MOTION_EASE }}
                          className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {composerMode === 'single' ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Question Statement or Assertion / Reason */}
              {section === 'ar' ? (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                      Assertion (A)
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={assertion}
                      onChange={(e) => setAssertion(e.target.value)}
                      maxLength={1000}
                      placeholder="Type Assertion (A) statement..."
                      className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] p-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 resize-y"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                      Reason (R)
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      maxLength={1000}
                      placeholder="Type Reason (R) statement..."
                      className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] p-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 resize-y"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                    {section === 'liners'
                      ? 'NCERT Statement (True / False)'
                      : 'Question Statement / Prompt'}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    maxLength={2000}
                    placeholder={
                      section === 'liners'
                        ? 'e.g., In earthworm, typhlosole is present between the 26th and 95th segments.'
                        : 'Type the complete NEET question here (supports multi-line statements or Match-the-Following)...'
                    }
                    className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] p-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 resize-y"
                  />
                </div>
              )}

              {/* Options & Correct Answer Key */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Options &amp; Correct Answer Key (tap badge to mark correct)
                  </label>
                  <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                    Correct Key:{' '}
                    {section === 'liners'
                      ? options[correctIndex] ?? 'True (T)'
                      : `Option (${OPTION_LETTERS[correctIndex] ?? correctIndex + 1})`}
                  </span>
                </div>

                <div className="space-y-2">
                  {options.map((opt, idx) => {
                    const isCorrect = idx === correctIndex;
                    const badgeText =
                      section === 'liners'
                        ? idx === 0
                          ? 'T'
                          : 'F'
                        : OPTION_LETTERS[idx] ?? String(idx + 1);
                    return (
                      <div
                        key={idx}
                        className={`p-2 rounded-lg border transition-colors flex items-center gap-2.5 ${
                          isCorrect
                            ? 'border-emerald-500/50 bg-emerald-500/10'
                            : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#18181C]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setCorrectIndex(idx)}
                          title="Mark as Correct Answer"
                          className={`px-2.5 py-1.5 rounded-md text-xs font-mono font-semibold transition-colors inline-flex items-center gap-1 shrink-0 cursor-pointer ${
                            isCorrect
                              ? 'bg-emerald-600 text-white'
                              : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-300 dark:hover:bg-zinc-700'
                          }`}
                        >
                          <span>{badgeText}</span>
                          {isCorrect && <CheckCircle2 className="w-3.5 h-3.5" />}
                        </button>

                        <input
                          type="text"
                          required
                          value={opt}
                          onChange={(e) => handleOptionChange(idx, e.target.value)}
                          maxLength={600}
                          disabled={section === 'liners'}
                          placeholder={`Type Option ${badgeText}...`}
                          className="flex-1 px-2.5 py-1.5 text-xs sm:text-sm rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#131316] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-500 disabled:opacity-75"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* NCERT Reference & Explanation */}
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                    NCERT Page / Exam Year Reference (Optional)
                  </label>
                  <input
                    type="text"
                    value={ncertRef}
                    onChange={(e) => setNcertRef(e.target.value)}
                    maxLength={240}
                    placeholder={
                      section === 'pyq'
                        ? 'e.g., NEET 2024 · NCERT Class XII p.108'
                        : 'e.g., NCERT Class XI p.52'
                    }
                    className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                    NCERT Explanation (Optional, recommended)
                  </label>
                  <textarea
                    rows={3}
                    value={explanation}
                    onChange={(e) => setExplanation(e.target.value)}
                    maxLength={3000}
                    placeholder="Write a crisp NCERT explanation so students understand the logic immediately..."
                    className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] p-3 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 resize-y"
                  />
                </div>
              </div>

              {/* Live Student Preview */}
              {showPreview && (
                <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#18181C] space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    <span>
                      Student View Preview · {SECTION_SHORT_LABELS[section]} Q.{questionNumber}
                    </span>
                    {ncertRef.trim() && <span>{ncertRef.trim()}</span>}
                  </div>
                  {section === 'ar' ? (
                    <div className="space-y-2 text-sm text-zinc-900 dark:text-zinc-100">
                      <p>
                        <strong className="text-zinc-500 dark:text-zinc-400">Assertion (A):</strong>{' '}
                        {assertion.trim() || '—'}
                      </p>
                      <p>
                        <strong className="text-zinc-500 dark:text-zinc-400">Reason (R):</strong>{' '}
                        {reason.trim() || '—'}
                      </p>
                    </div>
                  ) : (
                    <p className="text-sm text-zinc-900 dark:text-zinc-100 whitespace-pre-line">
                      {prompt.trim() || 'Question text preview will appear here...'}
                    </p>
                  )}
                  <div className="space-y-1.5">
                    {options.map((o, idx) => (
                      <div
                        key={idx}
                        className={`px-3 py-2 rounded-lg border text-xs flex items-center justify-between ${
                          idx === correctIndex
                            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                            : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
                        }`}
                      >
                        <span>
                          {section === 'liners'
                            ? o
                            : `(${OPTION_LETTERS[idx] ?? idx + 1}) ${o || '...'}`}
                        </span>
                        {idx === correctIndex && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        )}
                      </div>
                    ))}
                  </div>
                  {explanation.trim() && (
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 pt-1">
                      <strong className="text-zinc-800 dark:text-zinc-200">Explanation:</strong>{' '}
                      {explanation.trim()}
                    </p>
                  )}
                </div>
              )}

              {/* Action Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
                <button
                  type="button"
                  onClick={() => resetComposerFields(true)}
                  disabled={saving}
                  className="px-3.5 py-2 text-xs font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-900 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1E202B] active:translate-y-[1px] active:border-b-2 transition-all inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Clear Form</span>
                </button>

                <button
                  type="submit"
                  disabled={saving || !isVerifiedAdmin}
                  className="px-4 py-2 text-xs sm:text-sm font-extrabold rounded-xl bg-emerald-500 hover:bg-emerald-400 border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 text-white active:translate-y-[2px] active:border-b-2 transition-all inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50"
                >
                  {saving ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : editingId ? (
                    <Save className="w-4 h-4" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                  <span>
                    {saving
                      ? 'Publishing...'
                      : editingId
                      ? 'Update Live Question'
                      : 'Publish Question Live'}
                  </span>
                </button>
              </div>
            </form>
          ) : (
            /* Bulk Paste & File Import Studio */
            <div className="space-y-4">
              {/* Format Bar + Sample + File Upload */}
              <div className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#18181C] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mr-1">
                      Format:
                    </span>
                    {(
                      [
                        ['auto', 'Auto-Detect'],
                        ['text', 'Plain Text Blocks'],
                        ['csv', 'CSV / Sheet'],
                        ['json', 'JSON Array'],
                      ] as const
                    ).map(([fmtId, fmtLabel]) => {
                      const active = bulkFormat === fmtId;
                      return (
                        <button
                          key={fmtId}
                          type="button"
                          onClick={() => setBulkFormat(fmtId)}
                          className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                            active
                              ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                              : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#131316] text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                          }`}
                        >
                          {fmtLabel}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".json,.csv,.tsv,.txt"
                      onChange={handleBulkFileUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Upload .JSON / .CSV / .TXT</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-200/70 dark:border-zinc-800/80 text-xs">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-zinc-500 dark:text-zinc-400">Load Sample:</span>
                    <button
                      type="button"
                      onClick={() => handleInsertBulkSample('text')}
                      className="px-2 py-1 rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <FileText className="w-3 h-3 text-emerald-500" />
                      <span>Text Sample</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleInsertBulkSample('csv')}
                      className="px-2 py-1 rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <FileSpreadsheet className="w-3 h-3 text-emerald-500" />
                      <span>CSV Sample</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleInsertBulkSample('json')}
                      className="px-2 py-1 rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3 text-emerald-500" />
                      <span>JSON Sample</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleDownloadBulkTemplate('csv')}
                      className="px-2 py-1 rounded-md text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 inline-flex items-center gap-1 cursor-pointer"
                      title="Download CSV template for Excel / Google Sheets"
                    >
                      <Download className="w-3 h-3" />
                      <span>CSV Template</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadBulkTemplate('json')}
                      className="px-2 py-1 rounded-md text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 inline-flex items-center gap-1 cursor-pointer"
                      title="Download JSON template"
                    >
                      <Download className="w-3 h-3" />
                      <span>JSON Template</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Raw Bulk Input Textarea */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Paste 5–20+ Questions Below (Plain Text, CSV, or JSON)
                  </label>
                  {bulkRawText.trim() && (
                    <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                      Detected: <strong className="uppercase">{bulkDetectedFormat}</strong>
                    </span>
                  )}
                </div>
                <textarea
                  rows={8}
                  value={bulkRawText}
                  onChange={(e) => setBulkRawText(e.target.value)}
                  placeholder={
                    section === 'liners'
                      ? 'Q1. In earthworm, typhlosole increases the effective area of absorption in the intestine.\nAns: True\nRef: NCERT Class XI p.108\nExp: Typhlosole runs between 26th and 35th segments.\n\nQ2. Next statement...'
                      : section === 'ar'
                      ? 'Q1.\nAssertion (A): All vertebrates are chordates but all chordates are not vertebrates.\nReason (R): Notochord is replaced by a vertebral column in adult vertebrates.\nAns: A\nRef: NCERT Class XI p.55'
                      : 'Q1. Which cells in the gastric glands secrete intrinsic factor essential for absorption of vitamin B12?\n(A) Peptic cells\n(B) Mucus neck cells\n(C) Parietal (oxyntic) cells\n(D) Goblet cells\nAns: C\nRef: NCERT Class XI p.262\nExp: Parietal cells secrete HCl and intrinsic factor.'
                  }
                  className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] p-3 text-xs sm:text-sm font-mono text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 resize-y leading-relaxed"
                />
              </div>

              {bulkParseError && (
                <div className="p-3 rounded-lg border border-amber-500/40 bg-amber-500/10 text-xs text-amber-800 dark:text-amber-300">
                  {bulkParseError}
                </div>
              )}

              {/* Parsed Questions Preview Queue */}
              {bulkQueue.length > 0 && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C]">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                        Parsed Preview Queue ({bulkQueue.length})
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-mono text-[11px]">
                        {validBulkItems.length} Ready
                      </span>
                      {bulkQueue.length - validBulkItems.length > 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-300 font-mono text-[11px]">
                          {bulkQueue.length - validBulkItems.length} Needs Fix
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      Tap any option badge to change answer key or click Edit to refine text
                    </span>
                  </div>

                  <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
                    {bulkQueue.map((item, idx) => {
                      const hasErrors = item.errors.length > 0;
                      const isExpanded = expandedBulkItemId === item.localId;
                      const ch = CHAPTER_BY_ID[item.chapterId];
                      const previewNumber = questionNumber + idx;

                      return (
                        <div
                          key={item.localId}
                          className={`p-3.5 rounded-xl border transition-colors space-y-2.5 ${
                            hasErrors
                              ? 'border-amber-500/50 bg-amber-500/[0.06]'
                              : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-[#17171B]'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                              <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                                #{idx + 1} (Q.{previewNumber})
                              </span>
                              <span>·</span>
                              <span>
                                {ch ? `Ch. ${ch.code}` : item.chapterId} ·{' '}
                                {SECTION_SHORT_LABELS[item.section]}
                              </span>
                              {item.ncertRef && (
                                <>
                                  <span>·</span>
                                  <span className="text-zinc-400 truncate max-w-[160px]">
                                    {item.ncertRef}
                                  </span>
                                </>
                              )}
                              {hasErrors ? (
                                <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300 font-sans font-medium">
                                  {item.errors.join(' · ')}
                                </span>
                              ) : (
                                <span className="text-emerald-600 dark:text-emerald-400 font-sans font-medium inline-flex items-center gap-1">
                                  <CheckCircle2 className="w-3 h-3" />
                                  Ready
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedBulkItemId((prev) =>
                                    prev === item.localId ? null : item.localId
                                  )
                                }
                                className="px-2 py-1 text-xs font-medium rounded-md border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Pencil className="w-3 h-3" />
                                <span>{isExpanded ? 'Done' : 'Edit'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRemoveBulkItem(item.localId)}
                                className="p-1 rounded-md border border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-red-500 hover:border-red-500/40 cursor-pointer"
                                title="Remove from batch"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {isExpanded ? (
                            <div className="space-y-2.5 pt-1">
                              {item.section === 'ar' ? (
                                <div className="space-y-2">
                                  <input
                                    type="text"
                                    value={item.assertion}
                                    onChange={(e) =>
                                      handleUpdateBulkItem(item.localId, (prev) => ({
                                        ...prev,
                                        assertion: e.target.value,
                                        prompt: `Assertion (A): ${e.target.value}\nReason (R): ${prev.reason}`,
                                      }))
                                    }
                                    placeholder="Assertion (A)..."
                                    className="w-full px-2.5 py-1.5 text-xs rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#131316] text-zinc-900 dark:text-zinc-100"
                                  />
                                  <input
                                    type="text"
                                    value={item.reason}
                                    onChange={(e) =>
                                      handleUpdateBulkItem(item.localId, (prev) => ({
                                        ...prev,
                                        reason: e.target.value,
                                        prompt: `Assertion (A): ${prev.assertion}\nReason (R): ${e.target.value}`,
                                      }))
                                    }
                                    placeholder="Reason (R)..."
                                    className="w-full px-2.5 py-1.5 text-xs rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#131316] text-zinc-900 dark:text-zinc-100"
                                  />
                                </div>
                              ) : (
                                <textarea
                                  rows={2}
                                  value={item.prompt}
                                  onChange={(e) =>
                                    handleUpdateBulkItem(item.localId, (prev) => ({
                                      ...prev,
                                      prompt: e.target.value,
                                    }))
                                  }
                                  placeholder="Question statement..."
                                  className="w-full p-2 text-xs rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#131316] text-zinc-900 dark:text-zinc-100"
                                />
                              )}

                              {item.section !== 'liners' && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                  {item.options.map((opt, optIdx) => (
                                    <div key={optIdx} className="flex items-center gap-1.5">
                                      <span className="text-[11px] font-mono text-zinc-400 w-4">
                                        {OPTION_LETTERS[optIdx]}:
                                      </span>
                                      <input
                                        type="text"
                                        value={opt}
                                        onChange={(e) =>
                                          handleUpdateBulkItem(item.localId, (prev) => {
                                            const nextOpts = [...prev.options];
                                            nextOpts[optIdx] = e.target.value;
                                            return { ...prev, options: nextOpts };
                                          })
                                        }
                                        placeholder={`Option ${OPTION_LETTERS[optIdx]}`}
                                        className="flex-1 px-2 py-1 text-xs rounded border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#131316] text-zinc-900 dark:text-zinc-100"
                                      />
                                    </div>
                                  ))}
                                </div>
                              )}

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                <input
                                  type="text"
                                  value={item.ncertRef}
                                  onChange={(e) =>
                                    handleUpdateBulkItem(item.localId, (prev) => ({
                                      ...prev,
                                      ncertRef: e.target.value,
                                    }))
                                  }
                                  placeholder="NCERT Reference (optional)"
                                  className="px-2.5 py-1 text-xs rounded border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#131316] text-zinc-900 dark:text-zinc-100"
                                />
                                <input
                                  type="text"
                                  value={item.explanation}
                                  onChange={(e) =>
                                    handleUpdateBulkItem(item.localId, (prev) => ({
                                      ...prev,
                                      explanation: e.target.value,
                                    }))
                                  }
                                  placeholder="Explanation (optional)"
                                  className="px-2.5 py-1 text-xs rounded border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#131316] text-zinc-900 dark:text-zinc-100"
                                />
                              </div>
                            </div>
                          ) : (
                            <p className="text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 whitespace-pre-line leading-relaxed">
                              {item.section === 'ar' && (item.assertion || item.reason)
                                ? `Assertion (A): ${item.assertion || '—'}\nReason (R): ${
                                    item.reason || '—'
                                  }`
                                : item.prompt || '—'}
                            </p>
                          )}

                          {/* Quick Interactive Option Badges (tap to change correct answer key) */}
                          <div className="flex flex-wrap items-center gap-1.5">
                            {item.options.map((opt, optIdx) => {
                              const isCorrect = optIdx === item.correctIndex;
                              const badge =
                                item.section === 'liners'
                                  ? optIdx === 0
                                    ? 'True (T)'
                                    : 'False (F)'
                                  : `(${OPTION_LETTERS[optIdx] ?? optIdx + 1}) ${opt || '...'}`;
                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  onClick={() =>
                                    handleUpdateBulkItem(item.localId, (prev) => ({
                                      ...prev,
                                      correctIndex: optIdx,
                                    }))
                                  }
                                  title="Click to set as correct answer"
                                  className={`px-2 py-1 rounded-md text-xs transition-colors inline-flex items-center gap-1 max-w-full cursor-pointer ${
                                    isCorrect
                                      ? 'bg-emerald-600 text-white font-medium'
                                      : 'border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                                  }`}
                                >
                                  <span className="truncate max-w-[230px]">{badge}</span>
                                  {isCorrect && <CheckCircle2 className="w-3 h-3 shrink-0" />}
                                </button>
                              );
                            })}
                          </div>

                          {item.explanation && !isExpanded && (
                            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2">
                              <strong className="text-zinc-700 dark:text-zinc-300">Exp:</strong>{' '}
                              {item.explanation}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Bulk Action Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
                <button
                  type="button"
                  onClick={() => {
                    setBulkRawText('');
                    setBulkQueue([]);
                    setBulkParseError(null);
                    setFormError(null);
                  }}
                  disabled={bulkPublishing || (!bulkRawText && bulkQueue.length === 0)}
                  className="px-3 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Clear Batch</span>
                </button>

                <button
                  type="button"
                  onClick={handlePublishBulkQuestions}
                  disabled={bulkPublishing || validBulkItems.length === 0 || !isVerifiedAdmin}
                  className="px-4 py-2 text-xs sm:text-sm font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50"
                >
                  {bulkPublishing ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Layers className="w-4 h-4" />
                  )}
                  <span>
                    {bulkPublishing && bulkProgress
                      ? `Publishing ${bulkProgress.done} / ${bulkProgress.total}...`
                      : `Publish All ${validBulkItems.length} Question${
                          validBulkItems.length === 1 ? '' : 's'
                        } Live`}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Zone: Published Admin Questions List */}
        <div className="lg:col-span-5 p-5 sm:p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                Admin-Added Questions
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Synced live to every chapter, mock test, and student device.
              </p>
            </div>
            <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
              {filteredCustomQuestions.length}/{customQuestions.length}
            </span>
          </div>

          {/* Search & Subject Filter */}
          <div className="space-y-2.5">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search your added questions..."
                className="w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600"
              />
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
              {(
                [
                  ['all', 'All'],
                  ['zoology', 'Zoo'],
                  ['botany', 'Bot'],
                  ['chemistry', 'Chem'],
                ] as const
              ).map(([id, label]) => {
                const active = listSubjectFilter === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setListSubjectFilter(id)}
                    className={`relative flex-1 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'text-zinc-900 dark:text-zinc-100'
                        : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="admin-list-subject-pill"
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

          {/* List */}
          {filteredCustomQuestions.length === 0 ? (
            <div className="py-10 px-4 text-center rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 space-y-2">
              <BookOpen className="w-6 h-6 text-zinc-400 mx-auto" />
              <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                {customQuestions.length === 0
                  ? 'No custom questions added yet'
                  : 'No questions match your filter'}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {customQuestions.length === 0
                  ? 'Type your first question on the left and click Publish Question Live.'
                  : 'Try clearing the search query or switching subjects.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[680px] overflow-y-auto pr-1">
              <AnimatePresence initial={false}>
                {filteredCustomQuestions.map((item) => {
                  const ch = CHAPTER_BY_ID[item.chapterId];
                  const subjLabel = SUBJECT_LABELS[ch?.subject ?? 'zoology'];
                  const isBeingEdited = editingId === item.questionId;
                  const isJustPublished = recentlyPublishedId === item.questionId;
                  const isConfirmingDel = confirmDeleteId === item.questionId;
                  const isDeleting = deletingId === item.questionId;
                  const correctText =
                    item.section === 'liners'
                      ? item.options[item.correctIndex] ?? 'True (T)'
                      : `(${OPTION_LETTERS[item.correctIndex] ?? item.correctIndex + 1}) ${
                          item.options[item.correctIndex] ?? ''
                        }`;

                  return (
                    <motion.div
                      key={item.questionId}
                      layout
                      initial={{ opacity: 0, y: -12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 24, scale: 0.96 }}
                      transition={{ duration: 0.24, ease: MOTION_EASE }}
                      className={`p-3.5 rounded-xl border transition-colors space-y-2.5 ${
                        isJustPublished
                          ? 'animate-live-settle border-emerald-500 bg-emerald-500/[0.06]'
                          : isBeingEdited
                          ? 'border-emerald-500/60 bg-emerald-500/5'
                          : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-[#17171B]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                        <span className="inline-flex items-center gap-1.5">
                          <span>
                            {subjLabel} · {ch ? `Ch. ${ch.code}` : item.chapterId} ·{' '}
                            {SECTION_SHORT_LABELS[item.section]} · Q.{item.number}
                          </span>
                          {isJustPublished && (
                            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                              · Live
                            </span>
                          )}
                        </span>
                        {item.ncertRef && (
                          <span className="truncate max-w-[140px] text-zinc-400">
                            {item.ncertRef}
                          </span>
                        )}
                      </div>

                    <p className="text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 line-clamp-3 leading-relaxed whitespace-pre-line">
                      {item.section === 'ar' && item.assertion
                        ? `A: ${item.assertion}\nR: ${item.reason}`
                        : item.prompt}
                    </p>

                    <p className="text-xs text-emerald-700 dark:text-emerald-400 truncate">
                      <span className="font-medium">Ans:</span> {correctText}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-200/70 dark:border-zinc-800/80">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenQuestionInPractice(
                            item.chapterId,
                            item.section,
                            item.questionId
                          )
                        }
                        className="text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Play className="w-3 h-3" />
                        <span>Open in Practice</span>
                      </button>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleLoadForEdit(item)}
                          className="px-2 py-1 text-xs font-medium rounded-md border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Pencil className="w-3 h-3" />
                          <span>Edit</span>
                        </button>

                        {isConfirmingDel ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() => handleConfirmDelete(item.questionId)}
                              className="px-2 py-1 text-xs font-medium rounded-md bg-red-600 text-white hover:bg-red-700 inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                            >
                              {isDeleting && <Loader2 className="w-3 h-3 animate-spin" />}
                              <span>Delete</span>
                            </button>
                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2 py-1 text-xs rounded-md border border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
                            >
                              No
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(item.questionId)}
                            className="p-1.5 rounded-md border border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-red-500 hover:border-red-500/40 transition-colors cursor-pointer"
                            title="Delete custom question"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
